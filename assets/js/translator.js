(() => {
  const input = document.getElementById('lookup-input');
  const results = document.getElementById('results');
  if (!input || !results) return;

  const count = document.getElementById('result-count');
  const label = document.getElementById('search-label');
  const hint = document.getElementById('search-hint');
  const tabs = [...document.querySelectorAll('.tool-tab')];

  let mode = 'to-signs';
  let signs = [];
  let words = [];
  let research = {};

  function normalize(value) {
    return String(value || '').toLowerCase().normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[\u0302]/g, '')
      .replace(/ĝ/g, 'g')
      .replace(/ŋ/g, 'ng')
      .replace(/š/g, 'sh')
      .replace(/sh/g, 's')
      .replace(/ṣ/g, 's')
      .replace(/[₀-₉]/g, digit =>
        String('₀₁₂₃₄₅₆₇₈₉'.indexOf(digit))
      )
      .replace(/ʾ/g, '')
      .replace(/[^a-z0-9]/g, '');
  }

  function normalizeGlyph(value) {
    return String(value || '').replace(
      /[\uFE00-\uFE0F\u{E0100}-\u{E01EF}\s]/gu,
      ''
    );
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));
  }

  function list(items, formatter) {
    if (!Array.isArray(items) || !items.length) {
      return '';
    }

    return `<ul>${items.map(item =>
      `<li>${formatter(item)}</li>`
    ).join('')}</ul>`;
  }

  function section(title, content) {
    if (!content) return '';

    return `
      <section class="research-section">
        <h3>${escapeHtml(title)}</h3>
        ${content}
      </section>
    `;
  }

  function renderResearch(sign) {
    const record = research[sign.id];

    if (!record) {
      return `
        <p class="result-note">
          No extended research record available.
        </p>
      `;
    }

    const readings = list(record.readings, item => `
      <strong>${escapeHtml(item.form)}</strong>
      <span class="research-type">
        ${escapeHtml(item.type || '')}
      </span>
      ${item.gloss?.length
        ? `<span> — ${escapeHtml(item.gloss.join(', '))}</span>`
        : ''}
    `);

    const meanings = list(record.meanings, item => `
      <strong>${escapeHtml(item.lemma)}</strong>
      <span class="research-type">
        ${escapeHtml(item.part_of_speech || '')}
      </span>
      ${item.gloss?.length
        ? `<span> — ${escapeHtml(item.gloss.join(', '))}</span>`
        : ''}
      ${item.relationship
        ? `<p>${escapeHtml(item.relationship)}</p>`
        : ''}
    `);

    const functions = list(record.functions, item => `
      <strong>${escapeHtml(
        item.morpheme || item.type || 'Function'
      )}</strong>
      <p>${escapeHtml(item.description || '')}</p>
    `);

    const notes = list(
      record.verification_notes,
      item => escapeHtml(item)
    );

    const attestations = list(record.attestations, item => `
      <strong>${escapeHtml(
        item.form || item.transliteration || ''
      )}</strong>
      ${item.translation
        ? `<p>${escapeHtml(item.translation)}</p>`
        : ''}
      ${item.grammatical_note
        ? `<p>${escapeHtml(item.grammatical_note)}</p>`
        : ''}
    `);

    const sourceSet = new Set();

    [
      ...(record.readings || []),
      ...(record.meanings || []),
      ...(record.functions || [])
    ].forEach(item => {
      (item.sources || []).forEach(source => sourceSet.add(source));
      if (item.source) sourceSet.add(item.source);
    });

    (record.attestations || []).forEach(item => {
      if (item.source) sourceSet.add(item.source);
    });

    const sources = list(
      [...sourceSet],
      item => escapeHtml(item)
    );

    return `
      <div class="research-details">

        ${section('READINGS', readings)}

        ${section('MEANINGS', meanings)}

        ${section('FUNCTIONS', functions)}

        ${section('ATTESTATIONS', attestations)}

        ${section('ACADEMIC NOTES', notes)}

        ${section('SOURCES', sources)}

        <div class="research-unicode">
          ${escapeHtml(record.unicode.code_point)}
          · ${escapeHtml(record.unicode.unicode_name)}
        </div>

      </div>
    `;
  }

  function signCard(sign) {
    const record = research[sign.id];

    const title = sign.name;
    const status = record?.record_status ||
      sign.record_status || 'provisional';

    const summary = record
      ? (record.meanings || [])
          .filter(item => item.language === 'Sumerian')
          .flatMap(item => item.gloss || [])
          .slice(0, 5)
      : sign.glosses;

    return `
      <article class="result-card">

        <div class="result-glyph" lang="sux">
          ${escapeHtml(sign.unicode)}
        </div>

        <div class="result-content">

          <h2 class="result-title">
            ${escapeHtml(title)}
          </h2>

          <p class="result-gloss">
            ${escapeHtml([...new Set(summary)].join(' · '))}
          </p>

          <div class="result-meta-line">
            ${escapeHtml(sign.id)}
            · ${escapeHtml(sign.language)}
            · ${escapeHtml(status)}
          </div>

          ${renderResearch(sign)}

        </div>
      </article>
    `;
  }

  function render() {
    const rawQuery = input.value.trim();
    const query = normalize(rawQuery);
    const glyphQuery = normalizeGlyph(rawQuery);

    if (!rawQuery) {
      results.innerHTML =
        '<p class="empty-state">Enter a sign, reading or word to begin.</p>';

      count.textContent = '0 RESULTS';
      return;
    }

    const fieldsFor = sign => [
      sign.name,
      sign.id,
      ...sign.readings,
      ...sign.glosses
    ].map(normalize).filter(Boolean);

    let matchedSigns = [];

    if (mode === 'to-signs') {
      matchedSigns = signs.filter(sign =>
        fieldsFor(sign).includes(query)
      );

      if (matchedSigns.length === 0) {
        matchedSigns = signs.filter(sign =>
          fieldsFor(sign).some(value => value.startsWith(query))
        );
      }
    } else {
      matchedSigns = signs.filter(sign => {
        const glyphMatch =
          glyphQuery &&
          normalizeGlyph(sign.unicode) === glyphQuery;

        const fields = fieldsFor(sign);
        const exactMatch = fields.includes(query);

        return glyphMatch || exactMatch;
      });

      if (matchedSigns.length === 0 && query) {
        matchedSigns = signs.filter(sign =>
          fieldsFor(sign).some(value => value.startsWith(query))
        );
      }
    }

    results.innerHTML = matchedSigns.length
      ? matchedSigns.map(sign => signCard(sign)).join('')
      : '<p class="empty-state">No matching entry in the current dataset. Try AN, DINGIR, KI, LUGAL, URU, ŠE or A.</p>';

    count.textContent =
      `${matchedSigns.length} ${matchedSigns.length === 1 ? 'RESULT' : 'RESULTS'}`;
  }

  function setMode(next) {
    mode = next;

    tabs.forEach(tab => {
      const active = tab.dataset.mode === mode;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (mode === 'to-signs') {
      label.textContent =
        'Enter a Sumerian word or transliteration';

      input.placeholder = 'e.g. dingir, lugal, uru, še';

      hint.textContent =
        'Search with academic or simplified transliteration; common spelling variants are matched.';
    } else {
      label.textContent =
        'Enter a cuneiform sign, reading or sign name';

      input.placeholder = 'e.g. 𒀭, AN, DINGIR, LUGAL';

      hint.textContent =
        'Paste a Unicode cuneiform sign, or search by its conventional name or reading.';
    }

    render();
  }

  tabs.forEach(tab =>
    tab.addEventListener('click', () =>
      setMode(tab.dataset.mode)
    )
  );

  input.addEventListener('input', render);

  const clearButton = document.getElementById('clear-search');

  if (clearButton) {
    clearButton.addEventListener('click', () => {
      input.value = '';
      input.focus();
      render();
    });
  }

  Promise.all([
    fetch(`${window.SITE_BASEURL || ''}/data/sumerian-signs.json`)
      .then(r => {
        if (!r.ok) throw new Error('sign data unavailable');
        return r.json();
      }),

    fetch(`${window.SITE_BASEURL || ''}/data/sumerian-words.json`)
      .then(r => {
        if (!r.ok) throw new Error('word data unavailable');
        return r.json();
      }),

    fetch(`${window.SITE_BASEURL || ''}/data/cuneiform-research.json`)
      .then(r => {
        if (!r.ok) throw new Error('research data unavailable');
        return r.json();
      })
  ])
    .then(([records, w, researchData]) => {

      signs = records.map(sign => ({
        ...sign,

        name: (sign.names?.conventional || []).join(' / ') ||
          sign.names?.unicode ||
          sign.id,

        readings: (sign.readings || []).map(item => item.form),

        glosses: [...new Set(
          (sign.readings || []).flatMap(item =>
            item.meanings || []
          )
        )],

        language: [...new Set(
          (sign.readings || [])
            .map(item => item.language)
            .filter(Boolean)
        )].join(' / ') || 'Sumerian',

        note: (sign.verification?.notes || []).join(' '),

        record_status: sign.verification?.status || 'provisional'
      }));

      words = w;

      research = Object.fromEntries(
        (researchData.records || []).map(record => [
          record.sign_id,
          record
        ])
      );

      render();
    })
    .catch(error => {
      console.error('Cuneiform Explorer data error:', error);

      count.textContent = 'DATA UNAVAILABLE';

      results.innerHTML =
        '<p class="empty-state">The local datasets could not be loaded. Check that all three JSON files are published and valid.</p>';
    });

})();

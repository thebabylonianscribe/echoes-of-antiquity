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

  function humanize(value) {
    return String(value || '')
      .replace(/_/g, ' ')
      .replace(/\b\w/g, letter => letter.toUpperCase());
  }

  function list(items, formatter) {
    if (!Array.isArray(items) || !items.length) return '';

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

  function readingType(type) {
    const labels = {
      logographic: 'Logographic value',
      logographic_adjectival: 'Adjectival logographic use',
      logographic_lexical_value: 'Lexical logographic value',
      logographic_adjectival_value: 'Adjectival logographic value',
      phonetic_transliteration: 'Phonetic transliteration',
      phonetic_syllabic: 'Phonetic syllabic value',
      lexical_dialectal_variant: 'Lexical / dialectal variant',
      variant_reported_in_lexicon: 'Reported lexical variant',
      variant_form: 'Variant form'
    };

    return labels[type] || humanize(type);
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

    // READINGS

    const readings = list(record.readings, item => `
      <div class="research-entry">
        <strong>${escapeHtml(item.form)}</strong>

        <span class="research-type">
          ${escapeHtml(readingType(item.type))}
        </span>

        ${item.gloss?.length
          ? `<p>${escapeHtml(item.gloss.join(', '))}</p>`
          : ''}

        ${item.note
          ? `<p class="research-note">${escapeHtml(item.note)}</p>`
          : ''}
      </div>
    `);

    // MEANINGS

    const meanings = list(record.meanings, item => `
      <div class="research-entry">
        <strong>${escapeHtml(item.lemma)}</strong>

        <span class="research-type">
          ${escapeHtml(humanize(item.part_of_speech))}
        </span>

        ${item.gloss?.length
          ? `<p>${escapeHtml(item.gloss.join(', '))}</p>`
          : ''}

        ${item.relationship
          ? `<p class="research-note">${escapeHtml(item.relationship)}</p>`
          : ''}

        ${item.etymology
          ? `<p class="research-note">${escapeHtml(item.etymology)}</p>`
          : ''}
      </div>
    `);

    // FUNCTIONS

    const functions = list(record.functions, item => `
      <div class="research-entry">
        <strong>
          ${escapeHtml(item.morpheme || humanize(item.type))}
        </strong>

        <p>${escapeHtml(item.description || '')}</p>
      </div>
    `);

    // ATTESTATIONS

    const attestations = list(record.attestations, item => `
      <div class="research-entry">
        <strong>
          ${escapeHtml(item.form || item.transliteration || '')}
        </strong>

        ${item.translation
          ? `<p>${escapeHtml(item.translation)}</p>`
          : ''}

        ${item.grammatical_note
          ? `<p class="research-note">${escapeHtml(item.grammatical_note)}</p>`
          : ''}

        ${item.note
          ? `<p class="research-note">${escapeHtml(item.note)}</p>`
          : ''}

        ${item.artifact_id
          ? `<p class="research-type">${escapeHtml(item.artifact_id)}</p>`
          : ''}

        ${item.line
          ? `<p class="research-type">Line ${escapeHtml(item.line)}</p>`
          : ''}
      </div>
    `);

    // METROLOGY

    const metrology = list(record.metrology, item => `
      <div class="research-entry">
        <strong>${escapeHtml(item.unit)}</strong>

        <p>
          Reported equivalence:
          ${escapeHtml(item.relationship)}
        </p>

        ${item.approximate_mass_grams != null
          ? `<p>Approximate mass: ${escapeHtml(item.approximate_mass_grams)} g</p>`
          : ''}

        ${item.measure_type
          ? `<p class="research-type">${escapeHtml(humanize(item.measure_type))}</p>`
          : ''}

        ${item.note
          ? `<p class="research-note">${escapeHtml(item.note)}</p>`
          : ''}
      </div>
    `);

    // ACADEMIC NOTES

    const notes = list(
      record.verification_notes,
      item => escapeHtml(item)
    );

    // SOURCES: collect references from every relevant section.

    const sourceSet = new Set();

    function collectSources(items) {
      if (!Array.isArray(items)) return;

      items.forEach(item => {
        (item.sources || []).forEach(source => {
          if (source) sourceSet.add(source);
        });

        if (item.source) sourceSet.add(item.source);
      });
    }

    collectSources(record.readings);
    collectSources(record.meanings);
    collectSources(record.functions);
    collectSources(record.attestations);
    collectSources(record.metrology);

    const sources = list(
      [...sourceSet],
      item => escapeHtml(item)
    );

    const unicode = record.unicode || {};

    return `
      <div class="research-details">

        ${section('READINGS', readings)}

        ${section('MEANINGS', meanings)}

        ${section('FUNCTIONS', functions)}

        ${section('ATTESTATIONS', attestations)}

        ${section('METROLOGY', metrology)}

        ${section('ACADEMIC NOTES', notes)}

        ${section('SOURCES', sources)}

        <div class="research-unicode">
          ${escapeHtml(unicode.code_point || record.sign_id)}
          · ${escapeHtml(unicode.unicode_name || '')}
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

(() => {
  const input = document.getElementById('lookup-input');
  const results = document.getElementById('results');
  if (!input || !results) return;

  const count = document.getElementById('result-count');

  let signs = [];
  let words = [];
  let research = {};

  // Normalize Sumerian transliteration and simplified spelling.
  function normalize(value) {
    return String(value || '').toLowerCase()
      .replace(/ĝ/g, 'g')
      .replace(/ŋ/g, 'ng')
      .replace(/š/g, 'sh')
      .replace(/ṣ/g, 's')
      .replace(/ʾ/g, '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[₀-₉]/g, digit =>
        String('₀₁₂₃₄₅₆₇₈₉'.indexOf(digit))
      )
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
      .replace(/\b\w/g, c => c.toUpperCase());
  }

  function list(items, formatter) {
    if (!Array.isArray(items) || !items.length) return '';

    return `<ul>${items.map(item =>
      `<li>${formatter(item)}</li>`
    ).join('')}</ul>`;
  }

  function section(title, content, extraClass = '') {
    if (!content) return '';

    return `<section class="research-section ${extraClass}">
      <h3>${escapeHtml(title)}</h3>
      ${content}
    </section>`;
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
      'lexical/dialectal_variant': 'Lexical / dialectal variant',
      variant_reported_in_lexicon: 'Reported lexical variant',
      variant_form: 'Variant form'
    };

    return labels[type] || humanize(type);
  }

  function renderResearch(sign) {
    const record = research[sign.id];

    if (!record) {
      return '<p class="result-note">No extended research record available.</p>';
    }

    const readings = list(record.readings, item => `
      <div class="research-entry">
        <div class="research-entry-heading">
          <strong>${escapeHtml(item.form)}</strong>
          <span class="research-type">${escapeHtml(readingType(item.type))}</span>
        </div>
        ${item.gloss?.length
          ? `<p>${escapeHtml(item.gloss.join(', '))}</p>`
          : ''}
        ${item.note
          ? `<p class="research-note">${escapeHtml(item.note)}</p>`
          : ''}
      </div>`);

    const meanings = list(record.meanings, item => `
      <div class="research-entry">
        <div class="research-entry-heading">
          <strong>${escapeHtml(item.lemma)}</strong>
          <span class="research-type">${escapeHtml(humanize(item.part_of_speech))}</span>
          ${item.language && item.language !== 'Sumerian'
            ? `<span class="research-type">${escapeHtml(item.language)}</span>`
            : ''}
        </div>
        ${item.gloss?.length
          ? `<p>${escapeHtml(item.gloss.join(', '))}</p>`
          : ''}
        ${item.relationship
          ? `<p class="research-note">${escapeHtml(item.relationship)}</p>`
          : ''}
        ${item.etymology
          ? `<p class="research-note">${escapeHtml(item.etymology)}</p>`
          : ''}
      </div>`);

    const functions = list(record.functions, item => `
      <div class="research-entry">
        <strong>${escapeHtml(item.morpheme || humanize(item.type))}</strong>
        <p>${escapeHtml(item.description || '')}</p>
      </div>`);

    const attestations = list(record.attestations, item => `
      <div class="research-entry">
        <strong>${escapeHtml(item.form || item.transliteration || '')}</strong>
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
          ? `<span class="research-type">${escapeHtml(item.artifact_id)}</span>`
          : ''}
        ${item.line
          ? `<span class="research-type">Line ${escapeHtml(item.line)}</span>`
          : ''}
        ${item.source
          ? `<p class="research-citation">${escapeHtml(item.source)}</p>`
          : ''}
      </div>`);

    const metrology = list(record.metrology, item => `
      <div class="research-entry">
        <strong>${escapeHtml(item.unit)}</strong>
        <p>Reported equivalence: ${escapeHtml(item.relationship)}</p>
        ${item.approximate_mass_grams != null
          ? `<p>Approximate mass: ${escapeHtml(item.approximate_mass_grams)} g</p>`
          : ''}
        ${item.measure_type
          ? `<span class="research-type">${escapeHtml(humanize(item.measure_type))}</span>`
          : ''}
        ${item.note
          ? `<p class="research-note">${escapeHtml(item.note)}</p>`
          : ''}
        ${item.source
          ? `<p class="research-citation">${escapeHtml(item.source)}</p>`
          : ''}
      </div>`);

    const notes = list(
      record.verification_notes,
      item => escapeHtml(item)
    );

    const sourceSet = new Set();

    ['readings', 'meanings', 'functions', 'attestations', 'metrology']
      .forEach(key => {
        (record[key] || []).forEach(item => {
          (item.sources || []).forEach(source => {
            if (source) sourceSet.add(source);
          });

          if (item.source) sourceSet.add(item.source);
        });
      });

    const sources = list(
      [...sourceSet],
      item => escapeHtml(item)
    );

    const unicode = record.unicode || {};

    return `<div class="research-details">
      ${section('READINGS', readings)}
      ${section('MEANINGS', meanings)}
      ${section('FUNCTIONS', functions)}
      ${section('ATTESTATIONS', attestations)}
      ${section('METROLOGY', metrology)}
      ${section('ACADEMIC NOTES', notes, 'research-notes-section')}
      ${section('SOURCES', sources, 'research-sources-section')}
      <div class="research-unicode">
        ${escapeHtml(unicode.code_point || record.sign_id)} ·
        ${escapeHtml(unicode.unicode_name || '')}
      </div>
    </div>`;
  }

  function signCard(sign) {
    const record = research[sign.id];
    const title = sign.name;
    const status = record?.record_status ||
      sign.record_status ||
      'provisional';

    const summary = (sign.readings || [])
      .filter(item => item.is_indexable === true)
      .flatMap(item => item.meanings || [])
      .slice(0, 5);

    return `<article class="result-card">
      <div class="result-glyph" lang="sux">${escapeHtml(sign.unicode)}</div>
      <div class="result-content">
        <h2 class="result-title">${escapeHtml(title)}</h2>
        <p class="result-gloss">${escapeHtml([...new Set(summary)].join(' · '))}</p>
        <div class="result-meta-line">
          ${escapeHtml(sign.id)} ·
          ${escapeHtml(sign.language)} ·
          ${escapeHtml(status)}
        </div>
        ${renderResearch(sign)}
      </div>
    </article>`;
  }

  // Build searchable terms for the unified search.
  function searchTermsFor(sign) {
    const terms = new Set();

    const add = value => {
      const normalized = normalize(value);
      if (normalized) terms.add(normalized);
    };

    // Conventional names and Unicode identifiers are always searchable.
    (sign.names?.conventional || []).forEach(add);
    add(sign.names?.unicode);
    add(sign.id);

    // Only explicitly indexable readings enter lexical search.
    const indexableReadings = (sign.readings || [])
      .filter(item => item.is_indexable === true);

    indexableReadings.forEach(item => {
      add(item.form);

      (item.meanings || []).forEach(add);
      (item.alternatives || []).forEach(add);
    });

    // Supplement with introductory dictionary entries.
    if (indexableReadings.length) {
      words
        .filter(word =>
          (word.sign_ids || []).includes(sign.id)
        )
        .forEach(word => {
          add(word.lemma);
          add(word.normalized);

          (word.readings || []).forEach(add);
          (word.glosses || []).forEach(add);
        });
    }

    return [...terms];
  }

  // Rank lexical matches by relevance.
  function relevanceScore(sign, query) {
    const readings = (sign.readings || [])
      .filter(reading => reading.is_indexable === true);

    const exactReadings = readings.filter(reading =>
      normalize(reading.form) === query
    );

    const hasLogographicMatch = exactReadings.some(reading =>
      String(reading.type || '')
        .toLowerCase()
        .includes('logographic')
    );

    const hasEstablishedReading = exactReadings.some(reading =>
      reading.status === 'established'
    );

    const exactName = (sign.names?.conventional || [])
      .some(name => normalize(name) === query);

    let score = 0;

    if (exactReadings.length) score += 100;
    if (hasLogographicMatch) score += 40;
    if (hasEstablishedReading) score += 20;
    if (exactName) score += 30;

    return score;
  }

  function render() {
    const rawQuery = input.value.trim();
    const query = normalize(rawQuery);
    const glyphQuery = normalizeGlyph(rawQuery);

    if (!rawQuery) {
      results.innerHTML =
        '<p class="empty-state">Enter a word, reading or cuneiform sign to begin.</p>';

      if (count) count.textContent = '0 RESULTS';
      return;
    }

    let matchedSigns = [];
    let isGlyphSearch = false;

    // Direct cuneiform sign or sequence search.
    if (glyphQuery && /[\u{12000}-\u{1254F}]/u.test(glyphQuery)) {
      isGlyphSearch = true;

      const glyphs = [...new Set(Array.from(glyphQuery))];

      matchedSigns = glyphs
        .flatMap(glyph =>
          signs.filter(sign =>
            normalizeGlyph(sign.unicode) === glyph
          )
        )
        .filter((sign, index, array) =>
          array.findIndex(item => item.id === sign.id) === index
        );

    } else {
      // Lexical search: exact matches first, then prefix matches.
      const exact = signs.filter(sign =>
        searchTermsFor(sign).includes(query)
      );

      matchedSigns = exact.length
        ? exact
        : signs.filter(sign =>
            searchTermsFor(sign).some(value =>
              value.startsWith(query)
            )
          );
    }

    if (!matchedSigns.length) {
      results.innerHTML =
        '<p class="empty-state">No matching entry in the current dataset. Try AN, DINGIR, KI, LUGAL, URU, ŠE or A.</p>';

      if (count) count.textContent = '0 RESULTS';
      return;
    }

    // Direct glyph searches preserve the sequence order.
    if (isGlyphSearch) {
      results.innerHTML = matchedSigns
        .map(sign => signCard(sign))
        .join('');

    } else {
      // Sort lexical results by relevance.
      matchedSigns = matchedSigns
        .map((sign, index) => ({
          sign,
          index,
          score: relevanceScore(sign, query)
        }))
        .sort((a, b) =>
          (b.score - a.score) || (a.index - b.index)
        )
        .map(item => item.sign);

      const mainSign = matchedSigns[0];
      const relatedSigns = matchedSigns.slice(1);

      results.innerHTML = `
        <section class="main-result">
          <h3>Main Result</h3>
          ${signCard(mainSign)}
        </section>

        ${
          relatedSigns.length
            ? `
              <section class="related-signs">
                <h3>Related Signs</h3>
                ${relatedSigns.map(sign => signCard(sign)).join('')}
              </section>
            `
            : ''
        }
      `;
    }

    if (count) {
      count.textContent =
        `${matchedSigns.length} ${matchedSigns.length === 1 ? 'RESULT' : 'RESULTS'}`;
    }
  }

  // Unified search input.
  input.addEventListener('input', render);

  // Clear search.
  const clearButton = document.getElementById('clear-search');

  if (clearButton) {
    clearButton.addEventListener('click', () => {
      input.value = '';
      input.focus();
      render();
    });
  }

  // Load local datasets.
  const base = window.SITE_BASEURL || '';

  Promise.all([
    fetch(`${base}/data/sumerian-signs-v13.json`).then(r => {
      if (!r.ok) throw new Error('sign data unavailable');
      return r.json();
    }),

    fetch(`${base}/data/sumerian-words.json`).then(r => {
      if (!r.ok) throw new Error('word data unavailable');
      return r.json();
    }),

    fetch(`${base}/data/cuneiform-research.json`).then(r => {
      if (!r.ok) throw new Error('research data unavailable');
      return r.json();
    })
  ])
    .then(([records, wordRecords, researchData]) => {
      if (!Array.isArray(records)) {
        throw new Error('sign dataset must be a JSON array');
      }

      words = Array.isArray(wordRecords) ? wordRecords : [];

      signs = records.map(sign => ({
        ...sign,

        name:
          (sign.names?.conventional || []).join(' / ') ||
          sign.names?.unicode ||
          sign.id,

        glosses: [
          ...new Set(
            (sign.readings || [])
              .filter(item => item.is_indexable === true)
              .flatMap(item => item.meanings || [])
          )
        ],

        language: [
          ...new Set(
            (sign.readings || [])
              .map(item => item.language)
              .filter(Boolean)
          )
        ].join(' / ') || 'Sumerian',

        record_status:
          sign.verification?.status || 'provisional'
      }));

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

      if (count) count.textContent = 'DATA UNAVAILABLE';

      results.innerHTML =
        '<p class="empty-state">The local datasets could not be loaded. Check that all three JSON files are published and valid.</p>';
    });
})();

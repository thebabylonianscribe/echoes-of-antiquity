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

  function normalize(value) {
    return String(value || '').toLowerCase().normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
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
    return String(value).replace(/[&<>"']/g, c => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));
  }

  function signCard(sign, word) {
    const title = word ? word.lemma : sign.name;
    const reading = sign.readings.join(' · ');
    const glosses = (word ? word.glosses : sign.glosses).join(' · ');
    const note = word ? word.note : sign.note;

    return `<article class="result-card">
      <div class="result-glyph" lang="sux">${escapeHtml(sign.unicode)}</div>
      <div>
        <h2 class="result-title">${escapeHtml(title)}</h2>
        <div class="result-reading">${escapeHtml(reading)}</div>
        <p class="result-gloss">${escapeHtml(glosses)}</p>
        <p class="result-note">${escapeHtml(note)}</p>
        <div class="result-meta-line">${escapeHtml(sign.id)} · ${escapeHtml(sign.language)} · ${escapeHtml(sign.record_status)}</div>
      </div>
    </article>`;
  }

  function render() {
    const rawQuery = input.value.trim();
    const query = normalize(rawQuery);
    const glyphQuery = normalizeGlyph(rawQuery);

    if (!rawQuery) {
      results.innerHTML = '<p class="empty-state">Enter a sign, reading or word to begin.</p>';
      count.textContent = '0 RESULTS';
      return;
    }

    let html = '';

    if (mode === 'to-signs') {
      const matches = words.filter(w =>
        query && (
          normalize(w.lemma).includes(query) ||
          w.readings.some(r => normalize(r).includes(query)) ||
          w.glosses.some(g => normalize(g).includes(query))
        )
      );

      const ids = new Set(matches.flatMap(w => w.sign_ids));

      const matchedSigns = signs.filter(s =>
        ids.has(s.id) ||
        (query && (
          normalize(s.name).includes(query) ||
          s.readings.some(r => normalize(r).includes(query)) ||
          s.glosses.some(g => normalize(g).includes(query))
        ))
      );

      html = matchedSigns.map(s => {
        const word = matches.find(w => w.sign_ids.includes(s.id));
        return signCard(s, word);
      }).join('');
    } else {
      const matchedSigns = signs.filter(s => {
        const glyphMatch =
          glyphQuery &&
          normalizeGlyph(s.unicode).includes(glyphQuery);

        const textMatch = query && (
          normalize(s.name).includes(query) ||
          s.readings.some(r => normalize(r).includes(query)) ||
          s.glosses.some(g => normalize(g).includes(query))
        );

        return glyphMatch || textMatch;
      });

      html = matchedSigns.map(s => signCard(s, null)).join('');
    }

    results.innerHTML = html ||
      '<p class="empty-state">No matching entry in the current dataset. Try AN, DINGIR, KI, LUGAL, URU, ŠE or A.</p>';

    const total = (html.match(/result-card/g) || []).length;
    count.textContent = `${total} ${total === 1 ? 'RESULT' : 'RESULTS'}`;
  }

  function setMode(next) {
    mode = next;

    tabs.forEach(tab => {
      const active = tab.dataset.mode === mode;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (mode === 'to-signs') {
      label.textContent = 'Enter a Sumerian word or transliteration';
      input.placeholder = 'e.g. dingir, lugal, uru, še';
      hint.textContent = 'Search with academic or simplified transliteration; common spelling variants are matched.';
    } else {
      label.textContent = 'Enter a cuneiform sign, reading or sign name';
      input.placeholder = 'e.g. 𒀭, AN, DINGIR, LUGAL';
      hint.textContent = 'Paste a Unicode cuneiform sign, or search by its conventional name or reading.';
    }

    render();
  }

  tabs.forEach(tab =>
    tab.addEventListener('click', () => setMode(tab.dataset.mode))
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
      })
  ])
    .then(([records, w]) => {
      signs = records.map(sign => ({
        ...sign,
        name: (sign.names?.conventional || []).join(' / ') ||
          sign.names?.unicode ||
          sign.id,
        readings: (sign.readings || []).map(item => item.form),
        glosses: [...new Set(
          (sign.readings || []).flatMap(item => item.meanings || [])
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
      render();
    })
    .catch(() => {
      count.textContent = 'DATA UNAVAILABLE';
      results.innerHTML = '<p class="empty-state">The local dataset could not be loaded. Check the site base URL and that the JSON files are published.</p>';
    });
})();

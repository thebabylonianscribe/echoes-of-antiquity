(() => {
  "use strict";

  const input = document.getElementById("name-input");
  const button = document.getElementById("name-generate");
  const output = document.getElementById("name-output");
  const details = document.getElementById("name-details");
  if (!input || !button || !output || !details) return;

  const base = (window.SITE_BASEURL || "").replace(/\/$/, "");
  let signs = [];
  let readingsBySequence = new Map();

  function normalize(value) {
    return String(value || "").toLowerCase()
      .replace(/ĝ/g, "g").replace(/ŋ/g, "ng")
      .replace(/š/g, "sh").replace(/ṣ/g, "s")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z]/g, "");
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[c]);
  }

  function statusPriority(status) {
    return ({ established: 1, variant: 2, provisional: 3, contextual: 4 })[status] ?? 5;
  }

  function prepareReadings() {
    readingsBySequence = new Map();
    signs.forEach(sign => (sign.readings || []).forEach(reading => {
      if (reading.language !== "Sumerian" || reading.type !== "syllabic") return;
      const sequence = normalize(reading.form);
      if (sequence.length < 2) return;

      if (!readingsBySequence.has(sequence)) readingsBySequence.set(sequence, []);
      const list = readingsBySequence.get(sequence);
      if (!list.some(item => item.sign.id === sign.id)) {
        list.push({
          sequence,
          form: reading.form,
          sign,
          status: sign.verification?.status || "unclassified",
          note: reading.note || ""
        });
      }
    }));

    readingsBySequence.forEach(list => list.sort((a, b) =>
      statusPriority(a.status) - statusPriority(b.status) ||
      a.sign.id.localeCompare(b.sign.id)
    ));
  }

  // Find a transparent letter-by-letter segmentation. Only documented
  // multi-letter readings can receive signs; unmatched letters stay visible.
  function segmentName(name) {
    const best = Array(name.length + 1).fill(null);
    best[0] = { covered: 0, quality: 0, parts: [] };

    function isBetter(candidate, current) {
      if (!current) return true;
      if (candidate.covered !== current.covered) return candidate.covered > current.covered;
      if (candidate.quality !== current.quality) return candidate.quality > current.quality;
      return candidate.parts.filter(part => part.match).length <
        current.parts.filter(part => part.match).length;
    }

    for (let index = 0; index < name.length; index += 1) {
      const state = best[index];
      if (!state) continue;

      const unmatched = {
        covered: state.covered,
        quality: state.quality,
        parts: [...state.parts, { sequence: name[index], match: null }]
      };
      if (isBetter(unmatched, best[index + 1])) best[index + 1] = unmatched;

      readingsBySequence.forEach((options, sequence) => {
        if (!name.startsWith(sequence, index)) return;
        const match = options[0];
        const candidate = {
          covered: state.covered + sequence.length,
          quality: state.quality + sequence.length * sequence.length,
          parts: [...state.parts, { sequence, match, alternatives: options.slice(1) }]
        };
        if (isBetter(candidate, best[index + sequence.length])) {
          best[index + sequence.length] = candidate;
        }
      });
    }

    const rawParts = best[name.length]?.parts || [];
    return rawParts.reduce((parts, part) => {
      const previous = parts[parts.length - 1];
      if (!part.match && previous && !previous.match) previous.sequence += part.sequence;
      else parts.push({ ...part });
      return parts;
    }, []);
  }

  function renderDetails(results) {
    const matched = results.filter(result => result.match);
    const rows = matched.map(result => {
      const item = result.match;
      const alternatives = result.alternatives?.length
        ? '<p class="name-detail-note">Other signs with this same documented reading: ' +
          result.alternatives.map(option =>
            '<span lang="sux">' + escapeHtml(option.sign.unicode) + '</span> (' +
            escapeHtml(option.status) + ')').join(" · ") + '.</p>'
        : "";
      return '<li class="name-detail-item"><span class="name-detail-sign" lang="sux">' +
        escapeHtml(item.sign.unicode) + '</span><div class="name-detail-content">' +
        '<strong>' + escapeHtml(result.sequence.toUpperCase()) + '</strong>' +
        '<p class="name-detail-status">Dataset reading: ' + escapeHtml(item.form) +
        ' · Status: ' + escapeHtml(item.status) + '</p>' +
        (item.note ? '<p class="name-detail-note">' + escapeHtml(item.note.replace(/^Phonetic syllabogram/i, "Documented Sumerian syllabic value")) + '</p>' : "") +
        alternatives + '<a class="text-link" href="' + escapeHtml(base + "/transliterator/") +
        '">Compare documented readings in the Transliteration Converter →</a></div></li>';
    }).join("");

    const unmatched = results.filter(result => !result.match).map(result => result.sequence.toUpperCase());
    const note = unmatched.length
      ? '<p class="name-unmatched"><strong>Letters without a matching sequence:</strong> ' +
        escapeHtml(unmatched.join(" · ")) + '. No sign was assigned to these letters.</p>'
      : '<p class="name-unmatched">Every letter was included in a matched sequence. This does not establish an authentic ancient spelling.</p>';

    details.innerHTML = '<p class="name-details-heading">Documented Sumerian syllabic readings used</p>' +
      '<p class="name-sound-line"><strong>Letter groups checked:</strong> ' +
      escapeHtml(results.map(result => result.sequence.toUpperCase()).join(" · ")) + '</p>' +
      (rows ? '<ul class="name-detail-list">' + rows + '</ul>' : "") + note;
  }

  function createResult() {
    const original = input.value.trim();
    const name = normalize(original);
    if (!original || !name) {
      output.innerHTML = '<p class="name-placeholder">Please enter a name using the Latin alphabet.</p>';
      details.textContent = "";
      input.focus();
      return;
    }
    if (!readingsBySequence.size) {
      details.textContent = "The sign dataset is not available yet. Please try again.";
      return;
    }

    const results = segmentName(name);
    const matched = results.filter(result => result.match);
    const matchedLetters = matched.reduce((total, result) => total + result.sequence.length, 0);

    if (!matched.length) {
      output.innerHTML = '<p class="name-placeholder">No matching letter sequences were found in the current Sumerian syllabic-reading dataset. No signs have been assigned.</p>';
      renderDetails(results);
      return;
    }

    output.innerHTML = '<div class="name-result-signs" lang="sux">' +
      matched.map(result => escapeHtml(result.match.sign.unicode)).join("　") + '</div>' +
      '<p class="name-result-reading">' +
      matched.map(result => escapeHtml(result.sequence.toUpperCase())).join(" · ") + '</p>' +
      '<p class="name-match-context"><strong>Name entered:</strong> ' +
      escapeHtml(name.toUpperCase()) + '</p>' +
      '<p class="name-coverage"><strong>' + matchedLetters + ' of ' + name.length +
      ' letters</strong> appear in matched sequences.</p>' +
      '<p class="name-result-caution">This is a visual association between modern letter sequences and documented Sumerian syllabic readings. It does not convert modern pronunciation into Sumerian and is not a translation, an authentic ancient spelling, or a historical form of the name.</p>';
    renderDetails(results);
  }

  button.disabled = true;
  button.addEventListener("click", createResult);
  input.addEventListener("keydown", event => {
    if (event.key === "Enter" && !button.disabled) createResult();
  });

  async function loadData() {
    const response = await fetch(base + "/data/sumerian-signs.json");
    if (!response.ok) throw new Error("The Sumerian sign dataset could not be loaded.");
    signs = await response.json();
    prepareReadings();
    if (!readingsBySequence.size) throw new Error("No Sumerian syllabic readings were found.");
    button.disabled = false;
  }

  loadData().catch(error => {
    console.error("Name in Cuneiform:", error);
    details.textContent = "The cuneiform dataset could not be loaded. Please reload the page.";
    button.disabled = true;
  });
})();

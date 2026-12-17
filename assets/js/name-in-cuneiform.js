(() => {
  "use strict";

  const input = document.getElementById("name-input");
  const pronunciationInput = document.getElementById("name-pronunciation");
  const button = document.getElementById("name-generate");
  const output = document.getElementById("name-output");
  const details = document.getElementById("name-details");
  if (!input || !button || !output || !details) return;

  const base = (window.SITE_BASEURL || "").replace(/\/$/, "");
  let signs = [];
  let readings = [];

  function normalize(value) {
    return String(value || "").toLowerCase().normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]/g, "");
  }

  // A deliberately modest English spelling-to-sound approximation.
  // It is not a dictionary pronunciation engine or IPA transcription.
  function estimateEnglishSounds(value) {
    let s = normalize(value);
    const rules = [
      [/tion/g, "shun"], [/tch/g, "ch"], [/dge/g, "j"],
      [/igh/g, "eye"], [/eigh/g, "ay"], [/ough/g, "oh"],
      [/ph/g, "f"], [/sh/g, "sh"], [/ch/g, "ch"], [/th/g, "th"],
      [/wh/g, "w"], [/ck/g, "k"], [/qu/g, "kw"], [/x/g, "ks"],
      [/c(?=[eiy])/g, "s"], [/c/g, "k"], [/g(?=[eiy])/g, "j"]
    ];
    rules.forEach(([pattern, replacement]) => { s = s.replace(pattern, replacement); });
    // A final silent e is a common pattern, but not universal.
    s = s.replace(/([b-df-hj-np-tv-z])e$/, "$1");
    return s;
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
    const unique = new Map();
    signs.forEach(sign => (sign.readings || []).forEach(reading => {
      const form = reading.form || "";
      if (reading.language !== "Sumerian" || reading.type !== "syllabic" ||
          form.length < 2 || !/^[a-z]+$/i.test(form)) return;
      const key = form.toLowerCase();
      const candidate = {
        key, sign, status: sign.verification?.status || "unclassified",
        note: reading.note || ""
      };
      const id = sign.id + ":" + key;
      if (!unique.has(id)) unique.set(id, candidate);
    }));
    readings = [...unique.values()].sort((a, b) =>
      b.key.length - a.key.length ||
      statusPriority(a.status) - statusPriority(b.status) ||
      a.sign.id.localeCompare(b.sign.id)
    );
  }

  function findMatches(soundString) {
    const matched = [], unmatched = [];
    for (let position = 0; position < soundString.length;) {
      const candidates = readings.filter(item => soundString.startsWith(item.key, position));
      if (!candidates.length) {
        unmatched.push(soundString[position]);
        position++;
        continue;
      }
      const length = candidates[0].key.length;
      const options = candidates.filter(item => item.key.length === length)
        .sort((a, b) => statusPriority(a.status) - statusPriority(b.status) ||
          a.sign.id.localeCompare(b.sign.id));
      matched.push({ ...options[0], position, alternatives: options.slice(1) });
      position += length;
    }
    return { matched, unmatched };
  }

  function renderDetails(matched, unmatched, soundString) {
    const rows = matched.map(item => {
      const alternatives = item.alternatives.length
        ? '<p class="name-detail-note">Other signs with this same documented reading: ' +
          item.alternatives.map(option =>
            '<span lang="sux">' + escapeHtml(option.sign.unicode) + '</span> (' +
            escapeHtml(option.status) + ')').join(" · ") + '.</p>'
        : "";
      return '<li class="name-detail-item"><span class="name-detail-sign" lang="sux">' +
        escapeHtml(item.sign.unicode) + '</span><div class="name-detail-content">' +
        '<strong>' + escapeHtml(item.key.toUpperCase()) + '</strong>' +
        '<p class="name-detail-status">Dataset status: ' + escapeHtml(item.status) + '</p>' +
        (item.note ? '<p class="name-detail-note">' + escapeHtml(item.note) + '</p>' : "") +
        alternatives + '<a class="text-link" href="' + escapeHtml(base + "/transliterator/") +
        '">Compare documented readings in the Transliteration Converter →</a></div></li>';
    }).join("");

    const unmatchedText = unmatched.length
      ? '<p class="name-unmatched"><strong>Sound sequence not matched:</strong> ' +
        escapeHtml(unmatched.join(" · ").toUpperCase()) +
        '. No sign was assigned to these sounds.</p>'
      : '<p class="name-unmatched">All estimated sound letters were matched. This does not establish an authentic ancient spelling.</p>';

    details.innerHTML = '<p class="name-details-heading">Documented syllabic sign values</p>' +
      '<p class="name-sound-line"><strong>Sound sequence searched:</strong> ' +
      escapeHtml(soundString.toUpperCase().split("").join(" · ")) + '</p>' +
      '<ul class="name-detail-list">' + rows + '</ul>' + unmatchedText;
  }

  function createResult() {
    const original = input.value.trim();
    const spelling = normalize(original);
    const pronunciationHint = pronunciationInput ? pronunciationInput.value.trim() : "";
    const soundString = pronunciationHint ? normalize(pronunciationHint) : estimateEnglishSounds(original);

    if (!original || !spelling) {
      output.innerHTML = '<p class="name-placeholder">Please enter a name using the Latin alphabet.</p>';
      details.textContent = "";
      input.focus();
      return;
    }
    if (!soundString) {
      output.innerHTML = '<p class="name-placeholder">Please enter a pronunciation guide using Latin letters.</p>';
      details.textContent = "";
      return;
    }
    if (!readings.length) {
      details.textContent = "The sign dataset is not available yet. Please try again.";
      return;
    }

    const { matched, unmatched } = findMatches(soundString);
    const matchedLength = matched.reduce((total, item) => total + item.key.length, 0);
    const coverage = Math.round((matchedLength / soundString.length) * 100);
    if (!matched.length) {
      output.innerHTML = '<p class="name-placeholder">No direct match was found among the documented Sumerian syllabic readings for this estimated sound sequence.</p>';
      details.innerHTML = '<p class="name-unmatched">Sound sequence searched: ' +
        escapeHtml(soundString.toUpperCase().split("").join(" · ")) +
        '. No unrelated sign has been substituted.</p><a class="text-link" href="' +
        escapeHtml(base + "/transliterator/") + '">Open the Cuneiform Transliteration Converter →</a>';
      return;
    }

    output.innerHTML = '<div class="name-result-signs" lang="sux">' +
      matched.map(item => escapeHtml(item.sign.unicode)).join("　") + '</div>' +
      '<p class="name-result-reading">' +
      matched.map(item => escapeHtml(item.key.toUpperCase())).join(" · ") + '</p>' +
      '<p class="name-match-context"><strong>Rough English sound estimate:</strong> ' +
      escapeHtml(soundString.toUpperCase().split("").join(" · ")) + '</p>' +
      '<p class="name-coverage">Dataset coverage: <strong>' + coverage + '%</strong> of the estimated sound sequence matched.</p>' +
      '<p class="name-result-caution">This is an approximate sound-based association with documented Sumerian syllabic readings. English spelling does not determine pronunciation reliably, and this result is not a translation, an authentic Sumerian or Akkadian spelling, or a historical name form.</p>';
    renderDetails(matched, unmatched, soundString);
  }

  button.disabled = true;
  button.addEventListener("click", createResult);
  [input, pronunciationInput].filter(Boolean).forEach(field =>
    field.addEventListener("keydown", event => {
      if (event.key === "Enter" && !button.disabled) createResult();
    })
  );

  async function loadData() {
    const response = await fetch(base + "/data/sumerian-signs.json");
    if (!response.ok) throw new Error("The Sumerian sign dataset could not be loaded.");
    signs = await response.json();
    prepareReadings();
    if (!readings.length) throw new Error("No Sumerian syllabic readings were found.");
    button.disabled = false;
  }

  loadData().catch(error => {
    console.error("Name in Cuneiform:", error);
    details.textContent = "The cuneiform dataset could not be loaded. Please reload the page.";
    button.disabled = true;
  });
})();

(() => {
  "use strict";

  const input = document.getElementById("name-input");
  const pronunciationInput = document.getElementById("name-pronunciation");
  const button = document.getElementById("name-generate");
  const output = document.getElementById("name-output");
  const details = document.getElementById("name-details");
  if (!input || !button || !output || !details || !pronunciationInput) return;

  const base = (window.SITE_BASEURL || "").replace(/\/$/, "");
  let signs = [];
  let readings = [];

  function normalize(value) {
    return String(value || "").toLowerCase().normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]/g, "");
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
      const id = sign.id + ":" + key;
      if (!unique.has(id)) unique.set(id, {
        key, sign, status: sign.verification?.status || "unclassified",
        note: reading.note || ""
      });
    }));
    readings = [...unique.values()];
  }

  function matchUnits(units) {
    return units.map(unit => {
      const options = readings.filter(item => item.key === unit)
        .sort((a, b) => statusPriority(a.status) - statusPriority(b.status) ||
          a.sign.id.localeCompare(b.sign.id));
      return { unit, match: options[0] || null, alternatives: options.slice(1) };
    });
  }

  function renderDetails(results) {
    const matched = results.filter(result => result.match);
    const rows = matched.map(result => {
      const item = result.match;
      const alternatives = result.alternatives.length
        ? '<p class="name-detail-note">Other signs with this same documented reading: ' +
          result.alternatives.map(option =>
            '<span lang="sux">' + escapeHtml(option.sign.unicode) + '</span> (' +
            escapeHtml(option.status) + ')').join(" · ") + '.</p>'
        : "";
      return '<li class="name-detail-item"><span class="name-detail-sign" lang="sux">' +
        escapeHtml(item.sign.unicode) + '</span><div class="name-detail-content">' +
        '<strong>' + escapeHtml(result.unit.toUpperCase()) + '</strong>' +
        '<p class="name-detail-status">Dataset status: ' + escapeHtml(item.status) + '</p>' +
        (item.note ? '<p class="name-detail-note">' + escapeHtml(item.note) + '</p>' : "") +
        alternatives + '<a class="text-link" href="' + escapeHtml(base + "/transliterator/") +
        '">Compare documented readings in the Transliteration Converter →</a></div></li>';
    }).join("");

    const unmatched = results.filter(result => !result.match).map(result => result.unit.toUpperCase());
    const note = unmatched.length
      ? '<p class="name-unmatched"><strong>Units without a direct match:</strong> ' +
        escapeHtml(unmatched.join(" · ")) + '. No sign was assigned to these units.</p>'
      : '<p class="name-unmatched">Every supplied unit has a direct dataset match. This does not establish an authentic ancient spelling.</p>';

    details.innerHTML = '<p class="name-details-heading">Documented syllabic sign values</p>' +
      '<p class="name-sound-line"><strong>Units checked separately:</strong> ' +
      escapeHtml(results.map(result => result.unit.toUpperCase()).join(" · ")) + '</p>' +
      '<ul class="name-detail-list">' + rows + '</ul>' + note;
  }

  function createResult() {
    const original = input.value.trim();
    const guide = pronunciationInput.value.trim();
    if (!original || !normalize(original)) {
      output.innerHTML = '<p class="name-placeholder">Please enter a name using the Latin alphabet.</p>';
      details.textContent = "";
      input.focus();
      return;
    }
    if (!guide) {
      output.innerHTML = '<p class="name-placeholder">Your name is ready. To create a sound-based sign result, add a rough pronunciation guide above and click “Create signs” again. For example, you could enter “al-ex-an-der” as a guide for “Alexander”; the tool will check those units exactly as supplied.</p>';
      details.textContent = "The pronunciation guide is optional to enter, but required for sound-based matching. The tool deliberately does not guess how a modern name is pronounced.";
      return;
    }

    const units = guide.split(/[\s-]+/).map(normalize).filter(Boolean);
    if (!units.length) {
      output.innerHTML = '<p class="name-placeholder">Please enter sound units using Latin letters, separated by spaces or hyphens.</p>';
      details.textContent = "";
      return;
    }
    if (!readings.length) {
      details.textContent = "The sign dataset is not available yet. Please try again.";
      return;
    }

    const results = matchUnits(units);
    const matched = results.filter(result => result.match);
    if (!matched.length) {
      output.innerHTML = '<p class="name-placeholder">No exact unit matches were found among the documented Sumerian syllabic readings. Try adjusting the sound guide; no partial or unrelated signs have been substituted.</p>';
      renderDetails(results);
      return;
    }

    output.innerHTML = '<div class="name-result-signs" lang="sux">' +
      matched.map(result => escapeHtml(result.match.sign.unicode)).join("　") + '</div>' +
      '<p class="name-result-reading">' +
      matched.map(result => escapeHtml(result.unit.toUpperCase())).join(" · ") + '</p>' +
      '<p class="name-match-context"><strong>User-supplied sound units:</strong> ' +
      escapeHtml(units.map(unit => unit.toUpperCase()).join(" · ")) + '</p>' +
      '<p class="name-coverage"><strong>' + matched.length + ' of ' + units.length +
      ' supplied units</strong> have an exact documented syllabic-reading match.</p>' +
      '<p class="name-result-caution">This is a creative association based on the sound units you supplied. Each unit is checked separately against documented Sumerian syllabic readings; the tool does not infer or verify pronunciation. This is not a translation, an authentic Sumerian or Akkadian spelling, or a historical name form.</p>';
    renderDetails(results);
  }

  button.disabled = true;
  button.addEventListener("click", createResult);
  [input, pronunciationInput].forEach(field =>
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

(() => {
  "use strict";

  const input = document.getElementById("name-input");
  const button = document.getElementById("name-generate");
  const output = document.getElementById("name-output");
  const details = document.getElementById("name-details");
  const documentedModeButton = document.getElementById("name-mode-documented");
  const creativeModeButton = document.getElementById("name-mode-creative");
  const modeNote = document.getElementById("name-mode-note");
  if (!input || !button || !output || !details) return;

  const base = (window.SITE_BASEURL || "").replace(/\/$/, "");
  let signs = [];
  let readingsBySequence = new Map();
  let creativeReadings = new Map();
  let activeMode = "documented";

  function normalizeName(value) {
    return String(value || "").toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z]/g, "");
  }

  function normalizeReading(value) {
    let form = String(value || "").toLowerCase();
    if (/[0-9₀-₉\s-]/.test(form)) return null;
    form = form.replace(/ĝ/g, "g").replace(/ŋ/g, "ng").replace(/š/g, "sh");
    return /^[a-z]{2,}$/.test(form) ? form : null;
  }

  function normalizeCreativeReading(value) {
    let form = String(value || "").toLowerCase();
    if (/[0-9₀-₉\s-]/.test(form)) return null;
    form = form.replace(/ĝ/g, "g").replace(/ŋ/g, "ŋ");
    return /^[a-zšḫŋ]{1,3}$/.test(form) ? form : null;
  }

  function isCreativeSyllable(form) {
    const consonant = "[bcdfghjklmnprstvwxyzšḫŋ]";
    return /^[aeiu]$/.test(form) ||
      new RegExp("^" + consonant + "[aeiu]$").test(form) ||
      new RegExp("^[aeiu]" + consonant + "$").test(form) ||
      new RegExp("^" + consonant + "[aeiu]" + consonant + "$").test(form);
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[c]);
  }

  function statusPriority(status) {
    return ({ established: 1, variant: 2, provisional: 3, contextual: 4 })[status] ?? 99;
  }

  function prepareReadings() {
    readingsBySequence = new Map();
    creativeReadings = new Map();

    signs.forEach(sign => (sign.readings || []).forEach(reading => {
      if (reading.language !== "Sumerian" || reading.type !== "syllabic" ||
          reading.status !== "verified") return;

      const signStatus = sign.verification?.status || "unclassified";
      if (statusPriority(signStatus) === 99) return;

      const documentedSequence = normalizeReading(reading.form);
      if (documentedSequence) {
        if (!readingsBySequence.has(documentedSequence)) readingsBySequence.set(documentedSequence, []);
        const documentedList = readingsBySequence.get(documentedSequence);
        if (!documentedList.some(item => item.sign.id === sign.id)) {
          documentedList.push({
            sequence: documentedSequence,
            form: reading.form,
            sign,
            status: signStatus,
            note: reading.note || ""
          });
        }
      }

      const creativeSequence = normalizeCreativeReading(reading.form);
      if (creativeSequence && isCreativeSyllable(creativeSequence)) {
        if (!creativeReadings.has(creativeSequence)) creativeReadings.set(creativeSequence, []);
        const creativeList = creativeReadings.get(creativeSequence);
        if (!creativeList.some(item => item.sign.id === sign.id)) {
          creativeList.push({
            sequence: creativeSequence,
            form: reading.form,
            sign,
            status: signStatus,
            note: reading.note || ""
          });
        }
      }
    }));

    [readingsBySequence, creativeReadings].forEach(map => map.forEach(list => list.sort((a, b) =>
      statusPriority(a.status) - statusPriority(b.status) ||
      a.sign.id.localeCompare(b.sign.id)
    )));
  }

  function preferredOptions(options) {
    const topPriority = statusPriority(options[0].status);
    return {
      matches: options.filter(option => statusPriority(option.status) === topPriority),
      alternatives: options.filter(option => statusPriority(option.status) > topPriority)
    };
  }

  function mergeUnmatched(parts) {
    return parts.reduce((merged, part) => {
      const previous = merged[merged.length - 1];
      if (!part.matches && previous && !previous.matches) previous.sequence += part.sequence;
      else merged.push({ ...part });
      return merged;
    }, []);
  }

  // Maximize covered letters; on ties, prefer longer groups and stronger
  // verification status. Equally ranked signs remain visible as alternatives.
  function segmentName(name) {
    const best = Array(name.length + 1).fill(null);
    best[0] = { covered: 0, quality: 0, parts: [] };

    function isBetter(candidate, current) {
      if (!current) return true;
      if (candidate.covered !== current.covered) return candidate.covered > current.covered;
      if (candidate.quality !== current.quality) return candidate.quality > current.quality;
      return candidate.parts.filter(part => part.matches).length <
        current.parts.filter(part => part.matches).length;
    }

    for (let index = 0; index < name.length; index += 1) {
      const state = best[index];
      if (!state) continue;

      const unmatched = {
        covered: state.covered,
        quality: state.quality,
        parts: [...state.parts, { sequence: name[index], matches: null, alternatives: [] }]
      };
      if (isBetter(unmatched, best[index + 1])) best[index + 1] = unmatched;

      readingsBySequence.forEach((options, sequence) => {
        if (!name.startsWith(sequence, index)) return;
        const selected = preferredOptions(options);
        const candidate = {
          covered: state.covered + sequence.length,
          quality: state.quality + sequence.length * sequence.length * 10 +
            (5 - statusPriority(selected.matches[0].status)),
          parts: [...state.parts, { sequence, ...selected }]
        };
        if (isBetter(candidate, best[index + sequence.length])) {
          best[index + sequence.length] = candidate;
        }
      });
    }

    return mergeUnmatched(best[name.length]?.parts || []);
  }

  // Controlled English-oriented spelling adaptations. These rules do not
  // map letter groups directly to signs: the adapted text is still matched
  // against the Sumerian syllabic readings in the dataset below.
  const CREATIVE_SPELLING_RULES = [
    { pattern: /ph/g, replacement: "p", label: "PH simplification" },
    { pattern: /th/g, replacement: "t", label: "TH simplification" },
    { pattern: /gh/g, replacement: "", label: "GH omission" },
    { pattern: /wh/g, replacement: "w", label: "WH simplification" },
    { pattern: /qu/g, replacement: "kw", label: "QU simplification" },
    { pattern: /q/g, replacement: "k", label: "Q simplification" },
    { pattern: /x/g, replacement: "ks", label: "X expansion" },
    { pattern: /ck/g, replacement: "k", label: "CK simplification" },
    { pattern: /c(?=[eiy])/g, replacement: "s", label: "Soft C simplification" },
    { pattern: /c/g, replacement: "k", label: "C-to-K spelling approximation" },
    { pattern: /ee|ea|ie|ei/g, replacement: "i", label: "Long-E spelling simplification" },
    { pattern: /oo|ou|ew/g, replacement: "u", label: "U-like vowel spelling simplification" },
    { pattern: /ai|ay|au|aw/g, replacement: "a", label: "A-like vowel spelling simplification" },
    { pattern: /ow$/g, replacement: "u", label: "Final OW simplification" },
    { pattern: /ey$/g, replacement: "i", label: "Final EY simplification" },
    { pattern: /w(?![aeiu])/g, replacement: "", label: "Non-vocalic W omission" },
    { pattern: /(.)\1+/gu, replacement: match => match[0], label: "Repeated-letter simplification" }
  ];

  function adaptCreativeSpelling(name) {
    let value = name.toLowerCase();
    const adjustments = [];

    CREATIVE_SPELLING_RULES.forEach(rule => {
      value = value.replace(rule.pattern, match => {
        const replacement = typeof rule.replacement === "function"
          ? rule.replacement(match)
          : rule.replacement;
        if (replacement !== match) {
          adjustments.push({
            from: match.toUpperCase(),
            to: replacement ? replacement.toUpperCase() : "∅",
            label: rule.label
          });
        }
        return replacement;
      });
    });

    return { value, adjustments };
  }

  // Match one-, two- or three-character syllable shapes against the actual
  // Sumerian syllabic readings in our dataset; never invent a sign.
  function composeCreativeName(name) {
    const spelling = adaptCreativeSpelling(name);
    const adapted = spelling.value;
    const best = Array(adapted.length + 1).fill(null);
    best[0] = { covered: 0, quality: 0, parts: [] };

    function isBetter(candidate, current) {
      if (!current) return true;
      if (candidate.covered !== current.covered) return candidate.covered > current.covered;
      if (candidate.quality !== current.quality) return candidate.quality > current.quality;
      return candidate.parts.filter(part => part.matches).length <
        current.parts.filter(part => part.matches).length;
    }

    for (let index = 0; index < adapted.length; index += 1) {
      const state = best[index];
      if (!state) continue;

      const unmatched = {
        covered: state.covered,
        quality: state.quality,
        parts: [...state.parts, { sequence: adapted[index], matches: null, alternatives: [] }]
      };
      if (isBetter(unmatched, best[index + 1])) best[index + 1] = unmatched;

      for (let length = 1; length <= 3 && index + length <= adapted.length; length += 1) {
        const sequence = adapted.slice(index, index + length);
        // In this simplified spelling model, e in a consonant-vowel pair
        // may be represented by the documented i syllable value.
        const lookupSequence = length === 2 && sequence[1] === "e"
          ? sequence[0] + "i"
          : sequence;
        const options = creativeReadings.get(lookupSequence);
        if (!options) continue;
        const selected = preferredOptions(options);
        const candidate = {
          covered: state.covered + length,
          quality: state.quality + length * length * 10 +
            (5 - statusPriority(selected.matches[0].status)),
          parts: [...state.parts, { sequence, displaySequence: lookupSequence, ...selected }]
        };
        if (isBetter(candidate, best[index + length])) best[index + length] = candidate;
      }

      // If a consonant cannot form a documented syllable with the following
      // letters, allow a clearly disclosed supporting -a vowel. Only the
      // consonant from the user's spelling is counted as covered.
      const consonant = adapted[index];
      if (/[bcdfghjklmnprstvwxyzšḫŋ]/.test(consonant)) {
        const supportSequence = consonant + "a";
        const supportOptions = creativeReadings.get(supportSequence);
        if (supportOptions) {
          const selected = preferredOptions(supportOptions);
          const candidate = {
            covered: state.covered + 1,
            quality: state.quality + 10 +
              (5 - statusPriority(selected.matches[0].status)) - 15,
            parts: [...state.parts, {
              sequence: consonant,
              displaySequence: supportSequence,
              supportVowel: "a",
              ...selected
            }]
          };
          if (isBetter(candidate, best[index + 1])) best[index + 1] = candidate;
        }
      }
    }

    return {
      adapted,
      adjustments: spelling.adjustments,
      parts: mergeUnmatched(best[adapted.length]?.parts || [])
    };
  }

  function renderOptionSigns(options, highlightVariants = false) {
    return options.map((option, index) =>
      '<span lang="sux"' +
      (highlightVariants && index > 0
        ? ' class="name-option-variant" style="color: #8c573c !important;"'
        : '') +
      '>' + escapeHtml(option.sign.unicode) + '</span> (' +
      escapeHtml(option.status) + ')'
    ).join(highlightVariants ? " / " : " · ");
  }

  function renderDetails(results, heading, creative = false) {
    const matched = results.filter(result => result.matches);
    const rows = matched.map(result => {
      const preferredSigns = renderOptionSigns(result.matches, true);
      const forms = [...new Set(result.matches.map(option => option.form))];
      const notes = [...new Set(result.matches.map(option => option.note).filter(Boolean))];
      const lowerPriority = result.alternatives.length
        ? '<p class="name-detail-note">Other documented options with lower verification priority: ' +
          renderOptionSigns(result.alternatives) + '.</p>'
        : "";
      return '<li class="name-detail-item"><span class="name-detail-sign" lang="sux">' +
        escapeHtml(result.matches[0].sign.unicode) +
        '</span><div class="name-detail-content"><strong>' +
        escapeHtml(result.sequence.toUpperCase()) +
        (result.displaySequence && result.displaySequence !== result.sequence
          ? ' <span class="name-detail-note">→ ' + escapeHtml(result.displaySequence.toUpperCase()) + '</span>'
          : '') + '</strong>' +
        (result.supportVowel
          ? '<p class="name-detail-note">Supporting vowel added: ' + escapeHtml(result.sequence.toUpperCase()) +
            ' → ' + escapeHtml(result.displaySequence.toUpperCase()) +
            '. The vowel was added by the modern creative method; it is not part of the original name spelling.</p>'
          : result.displaySequence && result.displaySequence !== result.sequence
            ? '<p class="name-detail-note">Creative spelling segment: ' + escapeHtml(result.sequence.toUpperCase()) +
              ' · Matched using the documented reading ' + escapeHtml(result.displaySequence.toUpperCase()) + '.</p>'
            : '') +
        '<p class="name-detail-status">Dataset reading: ' + escapeHtml(forms.join(" / ")) +
        ' · Highest available status: ' + escapeHtml(result.matches[0].status) +
        (result.matches.length > 1 ? ' · ' + result.matches.length + ' equally ranked signs' : '') +
        '</p>' +
        (notes.length ? '<p class="name-detail-note">' +
          notes.map(escapeHtml).join(" ") + '</p>' : "") +
        '<p class="name-detail-note">Documented sign options at this status: ' +
        preferredSigns + '.</p>' + lowerPriority +
        '<a class="text-link" href="' + escapeHtml(base + "/transliterator/") +
        '">Compare documented readings in the Transliteration Converter →</a></div></li>';
    }).join("");

    const unmatched = results.filter(result => !result.matches).map(result => result.sequence.toUpperCase());
    const note = unmatched.length
      ? '<p class="name-unmatched"><strong>Unmatched parts:</strong> ' +
        escapeHtml(unmatched.join(" · ")) + '. No sign was assigned to these parts.</p>'
      : '<p class="name-unmatched">Every part received a dataset match. This does not establish an authentic ancient spelling.</p>';

    details.innerHTML = '<p class="name-details-heading">' + heading + '</p>' +
      '<p class="name-sound-line"><strong>' + (creative ? 'Simplified spelling segments:' : 'Sequence:') + '</strong> ' +
      escapeHtml(results.map(result => result.sequence.toUpperCase()).join(" · ")) + '</p>' +
      (rows ? '<ul class="name-detail-list">' + rows + '</ul>' : "") + note;
  }

  function renderDocumented(name) {
    const results = segmentName(name);
    const matched = results.filter(result => result.matches);
    const matchedLetters = matched.reduce((total, result) => total + result.sequence.length, 0);

    if (!matched.length) {
      output.innerHTML = '<p class="name-placeholder">No matching letter sequences were found in the current Sumerian syllabic-reading dataset. No signs have been assigned.</p>';
      renderDetails(results, "Documented Sumerian syllabic readings used");
      return;
    }

    output.innerHTML = '<div class="name-result-signs" lang="sux">' +
      matched.map(result => escapeHtml(result.matches[0].sign.unicode)).join(" ") + '</div>' +
      '<p class="name-result-reading">' +
      matched.map(result => escapeHtml(result.sequence.toUpperCase())).join(" · ") + '</p>' +
      '<p class="name-match-context"><strong>Name entered:</strong> ' +
      escapeHtml(name.toUpperCase()) + '</p>' +
      '<p class="name-coverage"><strong>' + matchedLetters + ' of ' + name.length +
      ' letters</strong> appear in matched sequences.</p>' +
      '<p class="name-result-caution">This is a visual association between modern letter sequences and documented Sumerian syllabic readings. It does not convert modern pronunciation into Sumerian and is not a translation, an authentic ancient spelling, or a historical form of the name.</p>';
    renderDetails(results, "Documented Sumerian syllabic readings used");
  }

  function renderCreative(name) {
    const composition = composeCreativeName(name);
    const results = composition.parts;
    const matched = results.filter(result => result.matches);
    const matchedLetters = matched.reduce((total, result) => total + result.sequence.length, 0);

    if (!composition.adapted || !matched.length) {
      output.innerHTML = '<p class="name-placeholder">No usable syllabic sign matches were found for this spelling in the current dataset. No signs have been invented.</p>';
      renderDetails(results, "Dataset matches used in the creative composition", true);
      return;
    }

    const visualSequence = results.map(result => result.matches
      ? '<span class="name-result-token' +
        (result.matches.length > 1 ? ' name-has-variants' : '') + '" lang="sux">' +
        '<span class="name-result-primary">' +
        escapeHtml(result.matches[0].sign.unicode) + '</span>' +
        (result.matches.length > 1
          ? '<span class="name-result-variants" aria-label="Alternative signs with the same reading">' +
            result.matches.slice(1).map(option =>
              '<span class="name-option-variant">' +
              escapeHtml(option.sign.unicode) + '</span>'
            ).join('') + '</span>'
          : '') +
        '</span>'
      : '<span class="name-result-token name-result-unmatched" title="No sign assigned">' +
        escapeHtml(result.sequence.toUpperCase()) + '</span>'
    ).join(" ");

    output.innerHTML = '<div class="name-result-signs">' + visualSequence + '</div>' +
      '<p class="name-result-reading">' +
      results.map(result => escapeHtml(
        (result.matches ? (result.displaySequence || result.sequence) : result.sequence).toUpperCase()
      )).join(" · ") + '</p>' +
      '<p class="name-match-context"><strong>Name entered:</strong> ' +
      escapeHtml(name.toUpperCase()) + '</p>' +
      '<p class="name-match-context"><strong>Simplified spelling used:</strong> ' +
      escapeHtml(composition.adapted.toUpperCase()) + '</p>' +
      '<p class="name-match-context"><strong>Spelling adjustments:</strong> ' +
      (composition.adjustments.length
        ? composition.adjustments.map(change =>
            escapeHtml(change.label + " (" + change.from + " → " + change.to + ")")
          ).join(" · ")
        : 'None') + '</p>' +
      (results.some(result => result.supportVowel)
        ? '<p class="name-match-context"><strong>Supporting vowels added:</strong> ' +
          results.filter(result => result.supportVowel).map(result =>
            escapeHtml(result.sequence.toUpperCase() + " → " + result.displaySequence.toUpperCase())
          ).join(" · ") + '</p>'
        : '') +
      '<p class="name-coverage"><strong>' + matchedLetters + ' of ' + composition.adapted.length +
      ' adapted letters</strong> received a syllabic sign match.</p>' +
      '<p class="name-result-caution">Creative spelling-based composition. Simplified, primarily English-oriented spelling rules were applied before matching syllable-shaped sequences to documented Sumerian readings. Where needed, the method may add a supporting vowel (shown separately) to a consonant so it can match a documented syllabic reading. Unmatched fragments remain visible and receive no sign. Added vowels are modern composition choices, not sounds established by the name or ancient spellings. This does not establish your name’s actual pronunciation, translate it into Sumerian, or reproduce an attested ancient spelling.</p>';
    renderDetails(results, "Documented Sumerian syllabic readings used in this creative composition", true);
  }

  function setMode(mode) {
    activeMode = mode;
    if (documentedModeButton) documentedModeButton.setAttribute("aria-pressed", String(mode === "documented"));
    if (creativeModeButton) creativeModeButton.setAttribute("aria-pressed", String(mode === "creative"));
    if (modeNote) {
      modeNote.textContent = mode === "creative"
        ? "Creative mode applies simplified, primarily English-oriented spelling rules before looking for syllable-shaped matches in the dataset."
        : "Documented mode checks the name’s written letter sequences directly. It does not infer pronunciation or create syllables.";
    }
    if (input.value.trim()) createResult();
  }

  function createResult() {
    const original = input.value.trim();
    const name = normalizeName(original);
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

    if (activeMode === "creative") renderCreative(name);
    else renderDocumented(name);
  }

  if (documentedModeButton) documentedModeButton.addEventListener("click", () => setMode("documented"));
  if (creativeModeButton) creativeModeButton.addEventListener("click", () => setMode("creative"));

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
    if (!readingsBySequence.size) throw new Error("No eligible Sumerian syllabic readings were found.");
    button.disabled = false;
  }

  loadData().catch(error => {
    console.error("Name in Cuneiform:", error);
    details.textContent = "The cuneiform dataset could not be loaded. Please reload the page.";
    button.disabled = true;
  });
})();
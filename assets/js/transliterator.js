(() => {
  "use strict";

  const input = document.getElementById("translit-input");
  const language = document.getElementById("translit-language");
  const convertButton = document.getElementById("translit-convert");
  const clearButton = document.getElementById("translit-clear");
  const copyButton = document.getElementById("translit-copy");
  const glyphOutput = document.getElementById("translit-glyph-output");
  const outputNote = document.getElementById("translit-output-note");
  const resultCount = document.getElementById("translit-result-count");
  const results = document.getElementById("translit-results");

  if (!input || !language || !convertButton || !results) return;

  let signIndex = new Map();
  let datasetReady = false;
  let currentOutput = "";
  const manualSelections = new Map();

  const baseUrl = (window.SITE_BASEURL || "").replace(/\/$/, "");
  const dataUrl = baseUrl + "/data/sumerian-signs.json";

  function normalize(value) {
    return String(value || "").normalize("NFC").toLocaleLowerCase("en");
  }

  function addReading(index, form, entry) {
    const key = normalize(form);
    if (!key) return;
    if (!index.has(key)) index.set(key, []);
    index.get(key).push(entry);
  }

  function buildIndex(signs) {
    const index = new Map();

    signs.forEach(sign => {
      if (!sign || !sign.unicode || !Array.isArray(sign.readings)) return;

      sign.readings.forEach(reading => {
        if (
          reading.language !== "Sumerian" ||
          reading.is_indexable !== true ||
          !["verified", "established"].includes(reading.status)
        ) return;

        addReading(index, reading.form, {
          unicode: sign.unicode,
          signName: sign.names && sign.names.unicode ? sign.names.unicode : sign.id,
          signId: sign.id,
          conventional: Array.isArray(sign.names && sign.names.conventional)
            ? sign.names.conventional.map(normalize)
            : [],
          exactConventionalName: (() => {
            const unicodeName = normalize(sign.names && sign.names.unicode || "");
            const signLabel = unicodeName.replace(/^cuneiform sign\s+/, "");
            const aliases = Array.isArray(sign.names && sign.names.conventional)
              ? sign.names.conventional.map(normalize)
              : [];
            return Boolean(signLabel) && !/[\s×]/u.test(signLabel) && aliases.includes(signLabel);
          })(),
          type: reading.type || "reading",
          status: reading.status,
          meanings: Array.isArray(reading.meanings) ? reading.meanings : []
        });
      });
    });

    // Safe simplified aliases: add only when the alias has no independent
    // indexed reading of its own in the dataset. Academic forms remain canonical.
    const simplifiedAliases = [
      { alias: "dingir", canonical: "diĝir" },
      { alias: "gesh", canonical: "ĝeš" }
    ];

    simplifiedAliases.forEach(({ alias, canonical }) => {
      const aliasKey = normalize(alias);
      const canonicalKey = normalize(canonical);
      if (index.has(aliasKey) || !index.has(canonicalKey)) return;
      index.set(aliasKey, index.get(canonicalKey).map(candidate => ({
        ...candidate,
        aliasFor: canonical
      })));
    });

    return index;
  }

  function uniqueSigns(readings) {
    const byUnicode = new Map();

    readings.forEach(candidate => {
      const current = byUnicode.get(candidate.unicode);
      const candidateIsLogogram = candidate.type === "logographic";
      const currentIsLogogram = current && current.type === "logographic";

      if (!current || (candidateIsLogogram && !currentIsLogogram)) {
        byUnicode.set(candidate.unicode, candidate);
      }
    });

    return Array.from(byUnicode.values());
  }

  function resolveMatches(token) {
    const all = uniqueSigns(signIndex.get(normalize(token)) || []);
    if (!all.length) return { selected: [], secondary: [] };

    // First prefer a sign whose Unicode name exactly matches the input.
    // This can be syllabic (e.g. NE) and should not be discarded merely
    // because other signs also carry logographic values for the same form.
    const tokenKey = normalize(token);
    const exactUnicodeName = all.filter(item => {
      const label = normalize(item.signName).replace(/^cuneiform sign\s+/, "");
      return label === tokenKey;
    });

    if (exactUnicodeName.length) {
      return {
        selected: exactUnicodeName,
        secondary: all.filter(item => !exactUnicodeName.some(match => match.unicode === item.unicode))
      };
    }

    // A unique conventional alias is useful when it identifies one sign
    // unambiguously (e.g. LIL2), even if the Unicode name is compound.
    const exactConventionalValue = all.filter(item =>
      Array.isArray(item.conventional) && item.conventional.includes(tokenKey)
    );
    if (exactConventionalValue.length === 1) {
      return {
        selected: exactConventionalValue,
        secondary: all.filter(item => item.unicode !== exactConventionalValue[0].unicode)
      };
    }

    // If no defensible single candidate exists, prefer logographic values
    // for lexical lookup while retaining the other documented values.
    const logograms = all.filter(item => item.type === "logographic");
    const primaryPool = logograms.length ? logograms : all;

    // Prefer a conventional sign-name match when the Unicode name is not exact.
    const canonical = primaryPool.filter(item => item.exactConventionalName);
    const preferred = canonical.length ? canonical : primaryPool;

    return {
      selected: preferred,
      secondary: all.filter(item => !preferred.some(match => match.unicode === item.unicode))
    };
  }

  function tokenize(text) {
    return text.match(/[\p{L}\p{M}\p{N}]+|[^\p{L}\p{M}\p{N}]+/gu) || [];
  }

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function renderCandidate(candidate, onSelect, isSelected) {
    const wrapper = createElement(
      "button",
      "translit-candidate translit-candidate-choice" + (isSelected ? " is-selected" : "")
    );
    wrapper.type = "button";
    wrapper.setAttribute("aria-label", "Select " + candidate.signName + " " + candidate.unicode + " for this transliteration token");
    wrapper.setAttribute("aria-pressed", String(Boolean(isSelected)));
    wrapper.addEventListener("click", onSelect);
    wrapper.appendChild(createElement("span", "translit-candidate-glyph", candidate.unicode));

    const detail = createElement("span", "translit-candidate-detail");
    detail.appendChild(createElement("strong", "", candidate.signName));

    const meaning = candidate.meanings.length
      ? candidate.meanings.slice(0, 3).join("; ")
      : candidate.type;
    detail.appendChild(document.createTextNode(meaning));
    wrapper.appendChild(detail);
    return wrapper;
  }

  function renderSecondaryCandidates(candidates, onSelect) {
    if (!candidates.length) return null;

    const details = createElement("details", "translit-secondary");
    details.appendChild(createElement(
      "summary",
      "",
      "Other documented sign values (" + candidates.length + ")"
    ));

    const list = createElement("div", "translit-secondary-list");
    candidates.forEach(candidate => {
      list.appendChild(renderCandidate(candidate, () => onSelect(candidate), false));
    });
    details.appendChild(list);
    return details;
  }

  function convert() {
    if (!datasetReady) return;

    const parts = tokenize(input.value);
    const outputParts = [];
    let matched = 0;
    let ambiguous = 0;
    let unknown = 0;
    let tokenCount = 0;

    results.replaceChildren();

    parts.forEach(part => {
      if (!/[\p{L}\p{M}\p{N}]/u.test(part)) {
        outputParts.push(part);
        return;
      }

      tokenCount += 1;
      const tokenIndex = tokenCount;
      const resolution = resolveMatches(part);
      const allCandidates = resolution.selected.concat(resolution.secondary);
      const manualUnicode = manualSelections.get(tokenIndex);
      const manuallyChosen = manualUnicode
        ? allCandidates.find(candidate => candidate.unicode === manualUnicode)
        : null;
      const matches = manuallyChosen ? [manuallyChosen] : resolution.selected;
      const remainingCandidates = manuallyChosen
        ? allCandidates.filter(candidate => candidate.unicode !== manuallyChosen.unicode)
        : resolution.secondary;
      const chooseCandidate = candidate => {
        manualSelections.set(tokenIndex, candidate.unicode);
        convert();
      };
      const row = createElement("div", "translit-token");
      const left = createElement("div", "translit-token-left");
      left.appendChild(createElement("div", "translit-token-form", part));

      const right = createElement("div", "translit-candidates");

      if (matches.length === 1) {
        matched += 1;
        outputParts.push(matches[0].unicode);
        left.appendChild(createElement(
          "span",
          "translit-token-status",
          manuallyChosen
            ? "Selected by you · confirm using context"
            : matches[0].aliasFor
              ? "Simplified alias for " + matches[0].aliasFor + " · preferred documented sign"
              : "Preferred documented sign"
        ));
        right.appendChild(renderCandidate(matches[0], () => chooseCandidate(matches[0]), true));
        const secondary = renderSecondaryCandidates(remainingCandidates, chooseCandidate);
        if (secondary) right.appendChild(secondary);
      } else if (matches.length > 1) {
        ambiguous += 1;
        outputParts.push("〔" + part + "?〕");
        left.appendChild(createElement("span", "translit-token-status", "Choose a candidate using the word and sentence context"));
        matches.concat(resolution.secondary).forEach(candidate => {
          right.appendChild(renderCandidate(candidate, () => chooseCandidate(candidate), false));
        });
      } else {
        unknown += 1;
        outputParts.push("⟨" + part + "⟩");
        left.appendChild(createElement("span", "translit-token-status", "No indexed match"));
        right.appendChild(createElement(
          "span",
          "translit-candidate-detail",
          "No matching Sumerian reading in the current dataset."
        ));
      }

      row.append(left, right);
      results.appendChild(row);
    });

    if (!tokenCount) {
      results.appendChild(createElement("p", "translit-empty", "Enter a transliteration above to begin."));
    }

    currentOutput = outputParts.join("");
    glyphOutput.textContent = currentOutput || "—";
    copyButton.disabled = !currentOutput;
    resultCount.textContent =
      tokenCount + " token" + (tokenCount === 1 ? "" : "s") +
      " · " + matched + " matched · " + ambiguous + " ambiguous · " + unknown + " unknown";

    const notes = [];
    if (ambiguous) notes.push(ambiguous + " ambiguous");
    if (unknown) notes.push(unknown + " without a match");
    outputNote.textContent = notes.length
      ? "Unresolved tokens are kept as placeholders. Review the documented candidate sign values below."
      : "Preferred sign values are shown first; other documented values remain available for review. This is a sign lookup, not a grammatical translation.";
    results.setAttribute("aria-busy", "false");
  }

  async function loadDataset() {
    try {
      const response = await fetch(dataUrl, { cache: "no-cache" });
      if (!response.ok) throw new Error("Dataset request failed: " + response.status);
      const signs = await response.json();
      if (!Array.isArray(signs)) throw new Error("Unexpected dataset format.");

      signIndex = buildIndex(signs);
      datasetReady = true;
      resultCount.textContent = signIndex.size + " indexed transliteration forms";
      convert();
    } catch (error) {
      resultCount.textContent = "Dataset unavailable";
      results.replaceChildren(createElement(
        "p",
        "translit-empty",
        "The Sumerian sign dataset could not be loaded. Check the page path and the data/sumerian-signs.json file."
      ));
      outputNote.textContent = "Unable to load the local dataset.";
      results.setAttribute("aria-busy", "false");
      console.error("Cuneiform converter:", error);
    }
  }

  convertButton.addEventListener("click", convert);
  input.addEventListener("input", () => manualSelections.clear());
  input.addEventListener("keydown", event => {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) convert();
  });

  clearButton.addEventListener("click", () => {
    input.value = "";
    convert();
    input.focus();
  });

  copyButton.addEventListener("click", async () => {
    if (!currentOutput) return;
    try {
      await navigator.clipboard.writeText(currentOutput);
      copyButton.textContent = "Copied";
      window.setTimeout(() => { copyButton.textContent = "Copy output"; }, 1400);
    } catch (error) {
      outputNote.textContent = "Clipboard access was blocked by the browser. Select and copy the output manually.";
    }
  });

  language.addEventListener("change", () => {
    if (language.value !== "Sumerian") {
      language.value = "Sumerian";
      outputNote.textContent = "Akkadian readings are not yet available in the repository dataset.";
    }
    convert();
  });

  loadDataset();
})();

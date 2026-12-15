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

  const baseUrl = (window.SITE_BASEURL || "").replace(/\/$/, "");
  const dataUrl = baseUrl + "/data/sumerian-signs.json";

  function normalize(value) {
    // NFC preserves scholarly distinctions: ĝ, ŋ, š, ṣ, ḫ and subscript digits.
    return String(value || "").normalize("NFC").toLocaleLowerCase("en");
  }

  function addReading(index, form, entry) {
    const key = normalize(form);
    if (!key) return;
    if (!index.has(key)) index.set(key, []);
    const list = index.get(key);
    if (!list.some(item => item.unicode === entry.unicode && item.form === form)) {
      list.push({ ...entry, form });
    }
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
          type: reading.type || "reading",
          status: reading.status,
          meanings: Array.isArray(reading.meanings) ? reading.meanings : []
        });
      });
    });

    return index;
  }

  function tokenize(text) {
    // Preserve separators exactly; tokens are sequences of letters/marks/digits.
    return text.match(/[\p{L}\p{M}\p{N}]+|[^\p{L}\p{M}\p{N}]+/gu) || [];
  }

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function renderCandidate(candidate) {
    const wrapper = createElement("div", "translit-candidate");
    wrapper.appendChild(createElement("span", "translit-candidate-glyph", candidate.unicode));

    const detail = createElement("span", "translit-candidate-detail");
    const title = createElement("strong", "", candidate.signName);
    detail.appendChild(title);

    const meaning = candidate.meanings.length
      ? candidate.meanings.slice(0, 3).join("; ")
      : candidate.type;
    detail.appendChild(document.createTextNode(meaning));
    wrapper.appendChild(detail);
    return wrapper;
  }

  function convert() {
    if (!datasetReady) return;

    const source = input.value;
    const parts = tokenize(source);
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
      const matches = signIndex.get(normalize(part)) || [];
      const row = createElement("div", "translit-token");
      const left = createElement("div", "translit-token-left");
      left.appendChild(createElement("div", "translit-token-form", part));

      const right = createElement("div", "translit-candidates");

      if (matches.length === 1) {
        matched += 1;
        outputParts.push(matches[0].unicode);
        left.appendChild(createElement("span", "translit-token-status", "One documented match"));
        right.appendChild(renderCandidate(matches[0]));
      } else if (matches.length > 1) {
        ambiguous += 1;
        outputParts.push("〔" + part + "?〕");
        left.appendChild(createElement("span", "translit-token-status", matches.length + " possible signs"));
        matches.forEach(candidate => right.appendChild(renderCandidate(candidate)));
      } else {
        unknown += 1;
        outputParts.push("⟨" + part + "⟩");
        left.appendChild(createElement("span", "translit-token-status", "No indexed match"));
        right.appendChild(createElement("span", "translit-candidate-detail", "No matching Sumerian reading in the current dataset."));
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
    resultCount.textContent = tokenCount + " token" + (tokenCount === 1 ? "" : "s") + " · " + matched + " matched · " + ambiguous + " ambiguous · " + unknown + " unknown";

    const notes = [];
    if (ambiguous) notes.push(ambiguous + " ambiguous");
    if (unknown) notes.push(unknown + " without a match");
    outputNote.textContent = notes.length
      ? "Placeholders are retained for " + notes.join(" and ") + ". Review the alternatives below."
      : "Each token has one indexed match. This output is a sign lookup, not a grammatical translation.";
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

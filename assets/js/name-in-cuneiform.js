(() => {
  "use strict";

  const input = document.getElementById("name-input");
  const button = document.getElementById("name-generate");
  const output = document.getElementById("name-output");
  const details = document.getElementById("name-details");

  if (!input || !button || !output || !details) return;

  const base = (window.SITE_BASEURL || "").replace(/\/$/, "");

  let signs = [];
  let research = {};
  let readings = [];

  function normalize(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/ĝ/g, "g")
      .replace(/ŋ/g, "ng")
      .replace(/š/g, "s")
      .replace(/ṣ/g, "s")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[₀-₉]/g, "")
      .replace(/[^a-z]/g, "");
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[c]);
  }

  function getSignName(sign) {
    return sign.names?.conventional?.[0] ||
      sign.names?.unicode ||
      sign.id;
  }

  function getGlosses(sign, record) {
    const researchMeanings = (record?.meanings || [])
      .filter(item => item.language === "Sumerian")
      .flatMap(item => item.gloss || []);

    if (researchMeanings.length) {
      return [...new Set(researchMeanings)].slice(0, 5);
    }

    return [...new Set(
      (sign.readings || []).flatMap(item => item.meanings || [])
    )].slice(0, 5);
  }

  function getReadingPriority(type) {
    const priorities = {
      logographic: 1,
      logographic_lexical_value: 1,
      logographic_adjectival: 2,
      logographic_adjectival_value: 2,
      phonetic_syllabic: 3,
      phonetic_transliteration: 4,
      lexical_dialectal_variant: 5,
      variant_form: 6,
      variant_reported_in_lexicon: 7
    };

    return priorities[type] ?? 8;
  }

  function prepareReadings() {
    const unique = new Map();

    signs.forEach(sign => {
      (sign.readings || []).forEach(item => {
        if (item.language !== "Sumerian" || !item.form) return;

        const key = normalize(item.form);

        if (key.length < 2 || key.length > 5) return;

        const candidate = {
          key,
          form: item.form,
          type: item.type || "unclassified",
          sign
        };

        const uniqueKey = `${sign.id}:${key}`;
        const existing = unique.get(uniqueKey);

        if (
          !existing ||
          getReadingPriority(candidate.type) <
          getReadingPriority(existing.type)
        ) {
          unique.set(uniqueKey, candidate);
        }
      });
    });

    readings = [...unique.values()].sort((a, b) =>
      b.key.length - a.key.length ||
      getReadingPriority(a.type) - getReadingPriority(b.type)
    );
  }

  function findMatches(name) {
    const matched = [];
    const unmatched = [];

    for (let position = 0; position < name.length;) {
      const candidates = readings.filter(item =>
        name.startsWith(item.key, position)
      );

      if (!candidates.length) {
        unmatched.push(name[position]);
        position++;
        continue;
      }

      const longestLength = candidates[0].key.length;
      const longest = candidates.filter(
        item => item.key.length === longestLength
      );

      const selected = longest[0];

      matched.push({
        ...selected,
        position,
        alternatives: longest
          .filter(item => item.sign.id !== selected.sign.id)
      });

      position += selected.key.length;
    }

    return { matched, unmatched };
  }

  function renderHighlightedName(name, matched) {
    let html = "";
    let cursor = 0;

    matched.forEach(item => {
      html += escapeHtml(
        name.slice(cursor, item.position).toUpperCase()
      );

      html += `<mark>${escapeHtml(
        name.slice(
          item.position,
          item.position + item.key.length
        ).toUpperCase()
      )}</mark>`;

      cursor = item.position + item.key.length;
    });

    html += escapeHtml(name.slice(cursor).toUpperCase());

    return html;
  }

  function renderDetails(matched, unmatched) {
    const parts = matched.map(item => {
      const sign = item.sign;
      const record = research[sign.id];
      const glosses = getGlosses(sign, record);
      const status =
        record?.record_status ||
        sign.verification?.status ||
        "provisional";

      const notes = sign.verification?.notes || [];
      const researchNotes = record?.verification_notes || [];
      const note = notes[0] || researchNotes[0] || "";

      const alternatives = item.alternatives.length
        ? `<p class="name-detail-note">
            Other signs in the dataset share this normalized reading:
            ${item.alternatives.map(option =>
              escapeHtml(getSignName(option.sign))
            ).join(", ")}.
          </p>`
        : "";

      return `
        <li class="name-detail-item">
          <span class="name-detail-sign" lang="sux">
            ${escapeHtml(sign.unicode)}
          </span>

          <div class="name-detail-content">
            <strong class="name-detail-reading">
              ${escapeHtml(item.form.toUpperCase())}
            </strong>

            <div class="name-detail-glosses">
              ${escapeHtml(glosses.join(" · ") || "No introductory gloss available")}
            </div>

            <p class="name-detail-status">
              ${escapeHtml(status)}
            </p>

            ${note
              ? `<p class="name-detail-note">${escapeHtml(note)}</p>`
              : ""}

            ${alternatives}

            <a class="text-link"
               href="${escapeHtml(base + "/transliterator/")}">
              Compare readings in the Transliteration Converter →
            </a>
          </div>
        </li>
      `;
    }).join("");

    const unmatchedMessage = unmatched.length
      ? `<p class="name-unmatched">
          <strong>Unmatched letters:</strong>
          ${escapeHtml(unmatched.join(" · ").toUpperCase())}.
          No matching Sumerian reading was found for these letters
          in the current introductory dataset.
        </p>`
      : `<p class="name-unmatched">
          All letters were covered by available reading matches.
          This does not make the result a historical spelling.
        </p>`;

    details.innerHTML = `
      <p class="name-details-heading">Possible sign associations</p>
      <ul class="name-detail-list">${parts}</ul>
      ${unmatchedMessage}
    `;
  }

  function createResult() {
    const original = input.value.trim();
    const name = normalize(original);

    if (!original || !name) {
      output.innerHTML =
        '<p class="name-placeholder">Please enter a name using the Latin alphabet.</p>';

      details.textContent = "";
      input.focus();
      return;
    }

    if (!readings.length) {
      details.textContent =
        "The sign dataset is not available yet. Please try again.";
      return;
    }

    const { matched, unmatched } = findMatches(name);

   
  if (!matched.length) {
    output.innerHTML = `
      <p class="name-placeholder">
        No matching sign reading was found for this name
        in our current introductory dataset.
      </p>
    `;
  
    details.innerHTML = `
      <div class="name-unmatched">
        <p>
          <strong>Letters not matched:</strong>
          ${escapeHtml(name.toUpperCase().split("").join(" · "))}
        </p>
  
        <p>
          This dataset contains a limited selection of Sumerian
          signs and readings. It does not yet cover every possible
          sound sequence.
        </p>
  
        <p>
          No match does not mean that your name could never be
          explored using cuneiform signs. It only means that
          our current dataset does not provide a suitable
          introductory match.
        </p>
  
        <p>
          Sumerian cuneiform was not an alphabet designed for
          modern names. Any result from this activity is an
          exploration of sign readings, not a historical spelling
          or a translation.
        </p>
  
        <a class="text-link"
           href="${escapeHtml(base + "/transliterator/")}">
          Open the Transliteration Converter →
        </a>
      </div>
    `;
  
    return;
  }

    output.innerHTML = `
      <div class="name-result-signs" lang="sux">
        ${matched.map(item =>
          escapeHtml(item.sign.unicode)
        ).join("　")}
      </div>

      <p class="name-result-reading">
        ${matched.map(item =>
          escapeHtml(item.form.toUpperCase())
        ).join(" · ")}
      </p>

      <p class="name-match-context">
        <strong>Matched sequences in your name:</strong>
        ${renderHighlightedName(name, matched)}
      </p>

      <p class="name-result-caution">
        These are approximate associations based on normalized
        Sumerian readings. They are not a translation, historical
        spelling or phonetic transcription of your name.
      </p>
    `;

    renderDetails(matched, unmatched);
  }

  button.disabled = true;

  button.addEventListener("click", createResult);

  input.addEventListener("keydown", event => {
    if (event.key === "Enter" && !button.disabled) {
      createResult();
    }
  });

  async function loadData() {
    const [signResponse, researchResponse] = await Promise.all([
      fetch(`${base}/data/sumerian-signs.json`),
      fetch(`${base}/data/cuneiform-research.json`)
    ]);

    if (!signResponse.ok || !researchResponse.ok) {
      throw new Error("Cuneiform datasets could not be loaded.");
    }

    const [signData, researchData] = await Promise.all([
      signResponse.json(),
      researchResponse.json()
    ]);

    signs = signData;

    research = Object.fromEntries(
      (researchData.records || []).map(record => [
        record.sign_id,
        record
      ])
    );

    prepareReadings();

    if (!readings.length) {
      throw new Error("No eligible Sumerian readings were found.");
    }

    button.disabled = false;
  }

  loadData().catch(error => {
    console.error("Name in Cuneiform:", error);

    details.textContent =
      "The cuneiform dataset could not be loaded. Please reload the page.";

    button.disabled = true;
  });
})();

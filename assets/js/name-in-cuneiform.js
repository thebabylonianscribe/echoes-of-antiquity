(() => {
  "use strict";

  const input = document.getElementById("name-input");
  const button = document.getElementById("name-generate");
  const output = document.getElementById("name-output");
  const details = document.getElementById("name-details");

  if (!input || !button || !output || !details) return;

  const base = (window.SITE_BASEURL || "").replace(/\/$/, "");
  let signs = [];
  let readings = [];

  // Normalize the visitor's modern name for a simple letter-sequence search.
  // This does not attempt to infer the name's actual pronunciation.
  function normalizeInput(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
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
    return sign.names?.conventional?.[0] || sign.names?.unicode || sign.id;
  }

  function statusPriority(status) {
    return ({
      established: 1,
      variant: 2,
      provisional: 3,
      contextual: 4
    })[status] ?? 5;
  }

  function prepareReadings() {
    const unique = new Map();

    signs.forEach(sign => {
      (sign.readings || []).forEach(reading => {
        // Only use readings explicitly classified as Sumerian syllabic values.
        // Exclude logograms, lexical meanings, numeric values and subscripted
        // forms rather than collapsing distinct scholarly readings together.
        if (
          reading.language !== "Sumerian" ||
          reading.type !== "syllabic" ||
          (reading.form || "").length < 2 || !/^[a-z]+$/i.test(reading.form || "")
        ) return;

        const key = reading.form.toLowerCase();
        const candidate = {
          key,
          form: reading.form,
          sign,
          status: sign.verification?.status || "unclassified",
          note: reading.note || ""
        };
        const uniqueKey = sign.id + ":" + key;
        if (!unique.has(uniqueKey)) unique.set(uniqueKey, candidate);
      });
    });

    readings = [...unique.values()].sort((a, b) =>
      b.key.length - a.key.length ||
      statusPriority(a.status) - statusPriority(b.status) ||
      a.sign.id.localeCompare(b.sign.id)
    );
  }

  function findMatches(name) {
    const matched = [];
    const unmatched = [];

    for (let position = 0; position < name.length;) {
      const candidates = readings.filter(item => name.startsWith(item.key, position));

      if (!candidates.length) {
        unmatched.push(name[position]);
        position++;
        continue;
      }

      const longestLength = candidates[0].key.length;
      const longest = candidates
        .filter(item => item.key.length === longestLength)
        .sort((a, b) =>
          statusPriority(a.status) - statusPriority(b.status) ||
          a.sign.id.localeCompare(b.sign.id)
        );

      matched.push({
        ...longest[0],
        position,
        alternatives: longest.slice(1)
      });
      position += longestLength;
    }

    return { matched, unmatched };
  }

  function renderHighlightedName(name, matched) {
    let html = "";
    let cursor = 0;

    matched.forEach(item => {
      html += escapeHtml(name.slice(cursor, item.position).toUpperCase());
      html += "<mark>" + escapeHtml(
        name.slice(item.position, item.position + item.key.length).toUpperCase()
      ) + "</mark>";
      cursor = item.position + item.key.length;
    });

    html += escapeHtml(name.slice(cursor).toUpperCase());
    return html;
  }

  function renderDetails(matched, unmatched) {
    const parts = matched.map((item, index) => {
      const alternatives = item.alternatives.length
        ? `<p class="name-detail-note">
            Other signs in the dataset with this same syllabic reading:
            ${item.alternatives.map(option =>
              `<span lang="sux">${escapeHtml(option.sign.unicode)}</span> (${escapeHtml(option.status)})`
            ).join(" · ")}.
          </p>`
        : "";

      return `
        <li class="name-detail-item">
          <span class="name-detail-sign" lang="sux">${escapeHtml(item.sign.unicode)}</span>
          <div class="name-detail-content">
            <strong class="name-detail-reading">${escapeHtml(item.key.toUpperCase())}</strong>
            <p class="name-detail-status">Dataset status: ${escapeHtml(item.status)}</p>
            ${item.note ? `<p class="name-detail-note">${escapeHtml(item.note)}</p>` : ""}
            ${alternatives}
            <a class="text-link" href="${escapeHtml(base + "/transliterator/")}">
              Compare documented readings in the Transliteration Converter →
            </a>
          </div>
        </li>
      `;
    }).join("");

    const unmatchedMessage = unmatched.length
      ? `<p class="name-unmatched">
          <strong>Letters without a direct match:</strong>
          ${escapeHtml(unmatched.join(" · ").toUpperCase())}.
          These letters were left out rather than assigned an unrelated sign.
        </p>`
      : `<p class="name-unmatched">
          Every letter was covered by a matching sequence in the dataset.
          This is not evidence of a historical spelling or exact pronunciation.
        </p>`;

    details.innerHTML = `
      <p class="name-details-heading">Matched sign readings</p>
      <ul class="name-detail-list">${parts}</ul>
      ${unmatchedMessage}
    `;
  }

  function createResult() {
    const original = input.value.trim();
    const name = normalizeInput(original);

    if (!original || !name) {
      output.innerHTML = '<p class="name-placeholder">Please enter a name using the Latin alphabet.</p>';
      details.textContent = "";
      input.focus();
      return;
    }

    if (!readings.length) {
      details.textContent = "The sign dataset is not available yet. Please try again.";
      return;
    }

    const { matched, unmatched } = findMatches(name);

    if (!matched.length) {
      output.innerHTML = `
        <p class="name-placeholder">
          No direct match was found in the current introductory set of Sumerian syllabic readings.
        </p>
      `;
      details.innerHTML = `
        <div class="name-unmatched">
          <p><strong>Letters searched:</strong> ${escapeHtml(name.toUpperCase().split("").join(" · "))}</p>
          <p>No sign has been assigned where the dataset provides no direct syllabic match.</p>
          <p>This activity is a visual exploration, not a translation or a conversion into an authentic ancient spelling.</p>
          <a class="text-link" href="${escapeHtml(base + "/transliterator/")}">Open the Cuneiform Transliteration Converter →</a>
        </div>
      `;
      return;
    }

    output.innerHTML = `
      <div class="name-result-signs" lang="sux">
        ${matched.map(item => escapeHtml(item.sign.unicode)).join("　")}
      </div>
      <p class="name-result-reading">
        ${matched.map(item => escapeHtml(item.key.toUpperCase())).join(" · ")}
      </p>
      <p class="name-match-context">
        <strong>Letter sequences matched:</strong>
        ${renderHighlightedName(name, matched)}
      </p>
      <p class="name-result-caution">
        This is a visual association of letter sequences with documented Sumerian syllabic readings.
        It does not convert modern pronunciation into Sumerian and is not a translation or historical spelling.
      </p>
    `;

    renderDetails(matched, unmatched);
  }

  button.disabled = true;
  button.addEventListener("click", createResult);
  input.addEventListener("keydown", event => {
    if (event.key === "Enter" && !button.disabled) createResult();
  });

  async function loadData() {
    const response = await fetch(`${base}/data/sumerian-signs.json`);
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

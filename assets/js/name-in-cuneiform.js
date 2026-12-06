(() => {
  "use strict";

  const input = document.getElementById("name-input");
  const button = document.getElementById("name-generate");
  const output = document.getElementById("name-output");
  const details = document.getElementById("name-details");

  if (!input || !button || !output || !details) return;

  const normalize = value => String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z]/g, "");

  const escapeHtml = value => String(value).replace(/[&<>"']/g, c =>
    ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[c]
  );

  let signs = [];

  function createResult() {
    const original = input.value.trim();
    const name = normalize(original);

    if (!original) {
      output.innerHTML = '<p class="name-placeholder">Please enter a name first.</p>';
      details.textContent = "";
      input.focus();
      return;
    }

    if (!signs.length) {
      details.textContent = "The sign dataset is still loading. Please try again.";
      return;
    }

    // Build sound matches from the central Explorer records.
    const readings = [];

    signs.forEach(sign => {
      (sign.readings || []).forEach(reading => {
        const key = normalize(reading);

        // Avoid isolated vowels and single-letter matches.
        if (key.length >= 2 && key.length <= 4) {
          readings.push({ key, reading, sign });
        }
      });
    });

    // Longest readings are matched first.
    readings.sort((a, b) => b.key.length - a.key.length);

    const matched = [];
    let remaining = "";

    for (let i = 0; i < name.length;) {
      const match = readings.find(item => name.startsWith(item.key, i));

      if (match) {
        matched.push(match);
        i += match.key.length;
      } else {
        remaining += name[i];
        i++;
      }
    }

    if (!matched.length) {
      output.innerHTML = '<p class="name-placeholder">No matching multi-letter sound sequence was found in this introductory dataset.</p>';
    } else {
      output.innerHTML = `
        <div class="name-result-signs" lang="sux">
          ${matched.map(item => escapeHtml(item.sign.unicode)).join("　")}
        </div>
        <p class="name-result-reading">
          ${matched.map(item => escapeHtml(item.reading.toUpperCase())).join(" · ")}
        </p>
      `;
    }

    const parts = matched.map(item => `
      <li>
        <span class="name-detail-sign" lang="sux">
          ${escapeHtml(item.sign.unicode)}
        </span>
        <span>
          <strong>${escapeHtml(item.reading.toUpperCase())}</strong>
          <small>${escapeHtml((item.sign.glosses || []).join(" · "))}</small>
          <small>${escapeHtml(item.sign.note || "")}</small>
          <small>${escapeHtml(item.sign.record_status || "")}</small>
        </span>
      </li>
    `).join("");

    const unmatched = remaining
      ? `<p class="name-unmatched">
          <strong>Unmatched letters:</strong>
          ${escapeHtml([...remaining].join(" · ").toUpperCase())}.
          They are not represented by a matching reading in this small dataset.
        </p>`
      : `<p class="name-unmatched">
          All letters were covered by available sound matches.
          This still does not make the result a historical spelling.
        </p>`;

    details.innerHTML =
      `${parts ? `<ul class="name-detail-list">${parts}</ul>` : ""}${unmatched}`;
  }

  button.disabled = true;

  if (!window.CuneiformLearning) {
    details.textContent = "Cuneiform Learning could not be initialized. Please reload the page.";
    return;
  }

  window.CuneiformLearning.ready.then(data => {
    if (!data) {
      details.textContent = "The sign dataset could not be loaded. Please try again later.";
      return;
    }

    signs = data.signs;
    button.disabled = false;
  });

  button.addEventListener("click", createResult);

  input.addEventListener("keydown", event => {
    if (event.key === "Enter") createResult();
  });
})();

(() => {
  "use strict";
  console.log("Name in Cuneiform — version 2");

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
      output.innerHTML =
        '<p class="name-placeholder">Please enter a name first.</p>';
      details.textContent = "";
      input.focus();
      return;
    }

    if (!signs.length) {
      details.textContent =
        "The sign dataset is still loading. Please try again.";
      return;
    }

    const readings = [];

    signs.forEach(sign => {
      (sign.readings || []).forEach(reading => {
        const key = normalize(reading);

        if (key.length >= 2 && key.length <= 4) {
          readings.push({ key, reading, sign });
        }
      });
    });

    readings.sort((a, b) => b.key.length - a.key.length);

    console.log("Original name:", original);
    console.log("Normalized name:", name);
    console.log("Available readings:", readings.map(item => item.key));

    const matched = [];
    let remaining = "";

    for (let i = 0; i < name.length;) {
      const match = readings.find(item => name.startsWith(item.key, i));

      if (match) {
        matched.push({
          ...match,
          position: i
        });

        i += match.key.length;
      } else {
        remaining += name[i];
        i++;
      }
    }

    const highlightedName = (() => {
      let result = "";
      let cursor = 0;

      matched.forEach(item => {
        result += escapeHtml(
          name.slice(cursor, item.position).toUpperCase()
        );

        result += `<mark>${escapeHtml(
          name.slice(
            item.position,
            item.position + item.key.length
          ).toUpperCase()
        )}</mark>`;

        cursor = item.position + item.key.length;
      });

      result += escapeHtml(name.slice(cursor).toUpperCase());

      return result;
    })();

    if (!matched.length) {
      output.innerHTML =
        '<p class="name-placeholder">No matching multi-letter sound sequence was found in this introductory dataset.</p>';

      details.innerHTML = `
        <p class="name-unmatched">
          <strong>Unmatched letters:</strong>
          ${escapeHtml([...name].join(" · ").toUpperCase())}.
          They are not represented by a matching reading in this small dataset.
        </p>
      `;
      return;
    }
  
    return;
  } else {
      output.innerHTML = `
        <div class="name-result-signs" lang="sux">
          ${matched.map(item => escapeHtml(item.sign.unicode)).join("　")}
        </div>
        <p class="name-result-reading">
          ${matched.map(item => escapeHtml(item.reading.toUpperCase())).join(" · ")}
        </p>
        <p class="name-match-context">
          <strong>Matched sequence in your name:</strong>
          ${highlightedName}
        </p>
        <p class="name-result-caution">
          These are partial reading associations, not a spelling or
          phonetic transcription of your name.
        </p>
      `;
    }

    const parts = matched.map(item => `
      <li class="name-detail-item">
        <span class="name-detail-sign" lang="sux">
          ${escapeHtml(item.sign.unicode)}
        </span>

        <div class="name-detail-content">
          <strong class="name-detail-reading">
            ${escapeHtml(item.reading.toUpperCase())}
          </strong>

          <div class="name-detail-glosses">
            ${escapeHtml((item.sign.glosses || []).join(" · "))}
          </div>

          <p class="name-detail-note">
            ${escapeHtml(item.sign.note || "")}
          </p>

          <p class="name-detail-status">
            ${escapeHtml(item.sign.record_status || "")}
          </p>
        </div>
      </li>
    `).join("");

    const unmatched = remaining
      ? `<p class="name-unmatched">
          <strong>Unmatched letters:</strong>
          ${escapeHtml([...remaining].join(" · ").toUpperCase())}.
          They are not represented by a matching reading in this small dataset.
        </p>`
      : `<p class="name-unmatched">
          All letters were covered by available reading matches.
          This does not make the result a historical spelling or a
          phonetic transcription.
        </p>`;

    details.innerHTML = `
      ${parts ? `
        <p class="name-details-heading">Possible sign associations</p>
        <ul class="name-detail-list">${parts}</ul>
      ` : ""}
      ${unmatched}
    `;
  }

  button.disabled = true;

  if (!window.CuneiformLearning) {
    details.textContent =
      "Cuneiform Learning could not be initialized. Please reload the page.";
    return;
  }

  window.CuneiformLearning.ready.then(data => {
    if (!data) {
      details.textContent =
        "The sign dataset could not be loaded. Please try again later.";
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

(() => {
  "use strict";

  const baseUrl = (window.SITE_BASEURL || "").replace(/\/$/, "");

  const data = {
    signs: [],
    words: []
  };

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }

  const ready = Promise.all([
    fetch(`${baseUrl}/data/sumerian-signs.json`).then(response => {
      if (!response.ok) {
        throw new Error("Could not load Sumerian sign data.");
      }
      return response.json();
    }),
    fetch(`${baseUrl}/data/sumerian-words.json`).then(response => {
      if (!response.ok) {
        throw new Error("Could not load Sumerian word data.");
      }
      return response.json();
    })
  ])
    .then(([signs, words]) => {
      data.signs = signs;
      data.words = words;
      return data;
    })
    .catch(error => {
      console.warn("Cuneiform Learning:", error);
      return null;
    });

  function getSign(id) {
    return data.signs.find(sign => sign.id === id) || null;
  }

  function getWord(lemma) {
    const query = String(lemma || "").toLowerCase();

    return data.words.find(word =>
      word.lemma.toLowerCase() === query
    ) || null;
  }

  function renderVocabulary(container, signIds) {
    if (!container) return;

    const selectedSigns = signIds
      .map(id => getSign(id))
      .filter(Boolean);

    if (!selectedSigns.length) return;

    container.innerHTML = selectedSigns.map(sign => `
      <article class="vocabulary-item">
        <div class="vocabulary-sign" lang="sux">${escapeHtml(sign.unicode)}</div>
        <strong>${escapeHtml(sign.name)}</strong>
        <span>
          ${escapeHtml(sign.readings.join(" · "))}
          ·
          ${escapeHtml(sign.glosses.join(" · "))}
        </span>
        <p class="vocabulary-note">${escapeHtml(sign.note)}</p>
        <small class="vocabulary-status">${escapeHtml(sign.record_status)}</small>
      </article>
    `).join("");
  }

  window.CuneiformLearning = {
    ready,
    getSign,
    getWord,
    renderVocabulary
  };

  // Automatically populate vocabulary panels marked in the HTML.
  ready.then(loadedData => {
    if (!loadedData) return;

    document.querySelectorAll("[data-cuneiform-vocabulary]")
      .forEach(container => {
        const signIds = (container.dataset.signIds || "")
          .split(",")
          .map(id => id.trim())
          .filter(Boolean);

        renderVocabulary(container, signIds);
      });
  });
})();

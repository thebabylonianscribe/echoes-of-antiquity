(() => {
  "use strict";

  const baseUrl = (window.SITE_BASEURL || "").replace(/\/$/, "");
  const data = { signs: [], words: [], sources: [] };

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function formatStatusLabel(status) {
    const map = {
      verified: "Verified introductory entry",
      partially_verified: "Introductory entry · under source review",
      provisional: "Provisional introductory entry"
    };
    return map[status] || "Introductory entry";
  }

  function toLegacySign(sign) {
    const readings = (sign.readings || []).map(item => item.form);
    const meanings = [...new Set((sign.readings || []).flatMap(item => item.meanings || []))];
    const conventional = sign.names?.conventional || [];
    return {
      ...sign,
      name: conventional.join(" / ") || sign.names?.unicode || sign.id,
      readings,
      language: [...new Set((sign.readings || []).map(item => item.language).filter(Boolean))].join(" / ") || "Sumerian",
      glosses: meanings,
      note: (sign.verification?.notes || []).join(" "),
      record_status: sign.verification?.status || "provisional"
    };
  }

  const ready = Promise.all([
    fetch(`${baseUrl}/data/sumerian-signs.json`).then(response => {
      if (!response.ok) throw new Error("Could not load Sumerian sign data.");
      return response.json();
    }),
    fetch(`${baseUrl}/data/sumerian-words.json`).then(response => {
      if (!response.ok) throw new Error("Could not load Sumerian word data.");
      return response.json();
    }),
    fetch(`${baseUrl}/data/sources.json`).then(response => {
      if (!response.ok) throw new Error("Could not load source catalogue.");
      return response.json();
    })
  ]).then(([signs, words, sources]) => {
    data.signs = signs.map(toLegacySign);
    data.words = words;
    data.sources = sources;
    return data;
  }).catch(error => {
    console.warn("Cuneiform Learning:", error);
    return null;
  });

  function getSign(id) {
    return data.signs.find(sign => sign.id === id) || null;
  }

  function getWord(lemma) {
    const query = String(lemma || "").toLowerCase();
    return data.words.find(word => word.lemma.toLowerCase() === query) || null;
  }

  function renderVocabulary(container, signIds) {
    if (!container) return;
    const selectedSigns = signIds.map(getSign).filter(Boolean);
    if (!selectedSigns.length) return;

    container.innerHTML = selectedSigns.map(sign => {
      const statusText = formatStatusLabel(sign.record_status);
      const noteBlock = sign.note
        ? `<details class="vocabulary-audit">
             <summary>Source &amp; verification note</summary>
             <p class="vocabulary-note">${escapeHtml(sign.note)}</p>
           </details>`
        : "";

      return `
        <article class="vocabulary-item">
          <div class="vocabulary-sign" lang="sux">${escapeHtml(sign.unicode)}</div>
          <div>
            <strong>${escapeHtml(sign.name)}</strong>
            <span>${escapeHtml(sign.readings.join(" · "))} · ${escapeHtml(sign.glosses.join(" · "))}</span>
            <small class="vocabulary-status">${escapeHtml(statusText)}</small>
            ${noteBlock}
          </div>
        </article>
      `;
    }).join("");
  }

  window.CuneiformLearning = { ready, getSign, getWord, renderVocabulary };

  ready.then(loadedData => {
    if (!loadedData) return;
    document.querySelectorAll("[data-cuneiform-vocabulary]").forEach(container => {
      const signIds = (container.dataset.signIds || "").split(",").map(id => id.trim()).filter(Boolean);
      renderVocabulary(container, signIds);
    });
  });
})();

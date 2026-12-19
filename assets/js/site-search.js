(function () {
  const input = document.getElementById("site-search-input");
  const results = document.getElementById("site-search-results");
  if (!input || !results) return;
  const base = (window.SITE_BASEURL || "").replace(/\/$/, "");
  let entries = [];
  let loaded = false;

  function normalize(value) {
    return String(value || "").toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  }

  function status(message) {
    results.replaceChildren();
    const p = document.createElement("p");
    p.className = "site-search-status";
    p.textContent = message;
    results.appendChild(p);
  }

  function render(query) {
    const terms = normalize(query).split(/\s+/).filter(Boolean);
    results.replaceChildren();
    if (!terms.length) return;
    if (terms.join(" ").length < 2) {
      status("Type at least two characters to search.");
      return;
    }
    const allMatches = entries.map(entry => {
      const title = normalize(entry.title);
      const description = normalize(entry.description);
      const content = normalize(entry.content);
      const all = title + " " + description + " " + content;
      if (!terms.every(term => all.includes(term))) return null;
      let score = 0;
      terms.forEach(term => {
        if (title.includes(term)) score += 8;
        if (description.includes(term)) score += 4;
        if (content.includes(term)) score += 1;
      });
      return {entry, score};
    }).filter(Boolean).sort((a,b) => b.score-a.score);
    const matches = allMatches.slice(0,8);

    if (!matches.length) {
      status("No matches found. Try “Sumer”, “writing” or “city”.");
      return;
    }
    const count = document.createElement("p");
    count.className = "site-search-status";
    count.textContent = allMatches.length > 8
      ? "Showing the 8 most relevant of " + allMatches.length + " results."
      : allMatches.length + " result" + (allMatches.length === 1 ? "" : "s") + " found.";
    results.appendChild(count);
    matches.forEach(({entry}) => {
      const link = document.createElement("a");
      link.className = "site-search-result";
      link.href = entry.url;
      const type = document.createElement("span");
      type.textContent = entry.type || "Resource";
      const title = document.createElement("strong");
      title.textContent = entry.title || "Untitled";
      const description = document.createElement("p");
      description.textContent = entry.description || "";
      link.append(type,title,description);
      results.appendChild(link);
    });
  }

  status("Loading the collection…");
  fetch(base + "/search.json")
    .then(response => { if (!response.ok) throw new Error("Search index unavailable"); return response.json(); })
    .then(data => {
      entries = Array.isArray(data) ? data : [];
      loaded = true;
      results.replaceChildren();
      if (input.value.trim()) render(input.value);
    })
    .catch(() => status("Search is temporarily unavailable. Please browse Explore, Learning Paths or Experiences."));
  input.addEventListener("input", function () {
    if (loaded) render(input.value);
  });
})();

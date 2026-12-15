---
layout: default
title: Sumerian Cuneiform Explorer
permalink: /translator/
translator: true
description: Explore Sumerian cuneiform signs, readings, transliterations and meanings in an introductory reference tool.
---

<section class="page-heading tool-heading">
  <p class="eyebrow">THE CUNEIFORM DESK · VERSION 0.1</p>

  <h1>Sumerian Cuneiform Explorer</h1>

  <p>
    Explore the signs, words and readings of the Sumerian writing system.
    Search across transliterations and cuneiform, and discover the meanings
    behind the signs.
  </p>
</section>

<section class="tool-shell" aria-label="Sumerian Cuneiform Explorer">

  <div class="tool-search">

    <label id="search-label" for="lookup-input">
      Search a Sumerian word, transliteration or cuneiform sign
    </label>

    <div class="search-row">
      <input
        id="lookup-input"
        type="search"
        value="dingir"
        autocomplete="off"
        spellcheck="false"
        placeholder="e.g. lugal, šar₃, 𒈗, 𒈗𒌷"
        aria-describedby="search-hint"
      >

      <button
        id="clear-search"
        type="button"
        aria-label="Clear search"
      >
        Clear
      </button>
    </div>

    <p class="search-hint" id="search-hint">
      Search by Sumerian reading, conventional sign name or Unicode cuneiform.
      Academic and simplified spellings are supported.
    </p>

    <div class="search-examples">
      <span>TRY:</span>
      <span>lugal</span>
      <span>·</span>
      <span>dingir</span>
      <span>·</span>
      <span>uru</span>
      <span>·</span>
      <span>𒈗</span>
    </div>

  </div>

  <div class="results-meta">
    <span id="result-count" aria-live="polite">Loading entries…</span>
    <span>INTRODUCTORY DATASET</span>
  </div>

  <div
    id="results"
    class="results-list"
    aria-live="polite"
    aria-busy="true"
  ></div>

  <noscript>
    <p class="empty-state">
      This tool requires JavaScript. Enable JavaScript to explore
      the local Sumerian sign and word datasets.
    </p>
  </noscript>

</section>

<section class="tool-disclaimer">
  <p class="eyebrow">A NOTE ON THE DATA</p>

  <p>
    <strong>Important:</strong> This is an introductory learning and
    reference tool, not a sentence translator. Cuneiform signs can have
    multiple readings and meanings depending on linguistic, historical
    and textual context. Entries include different levels of verification
    and should be checked against specialist publications before scholarly use.
  </p>
</section>

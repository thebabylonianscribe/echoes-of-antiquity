---
layout: default
title: Cuneiform Transliteration Converter
permalink: /transliterator/
transliterator: true
description: Convert documented Sumerian transliterations into cuneiform signs using the Echoes of Antiquity sign dataset.
---

<section class="page-heading translit-heading">
  <p class="eyebrow">THE CUNEIFORM DESK · CONVERSION TOOL</p>
  <h1>Cuneiform Transliteration Converter</h1>
  <p>
    Enter a Sumerian transliteration to find the cuneiform signs associated
    with each documented reading in the Echoes of Antiquity dataset.
  </p>
</section>

<section class="translit-shell" aria-label="Cuneiform transliteration converter">
  <div class="translit-controls">
    <div class="translit-language">
      <label for="translit-language">Language dataset</label>
      <select id="translit-language">
        <option value="Sumerian" selected>Sumerian · available</option>
        <option value="Akkadian" disabled>Akkadian · dataset not yet available</option>
      </select>
    </div>

    <div class="translit-input-wrap">
      <label for="translit-input">Transliteration</label>
      <textarea id="translit-input" rows="4" spellcheck="false" placeholder="e.g. lugal uru še a">lugal uru še a</textarea>
      <p class="translit-hint">
        Keep academic spellings such as ĝ, ŋ, š and ṣ. Spaces, hyphens and punctuation are preserved.
      </p>
    </div>

    <div class="translit-actions">
      <button id="translit-convert" type="button">Convert to cuneiform</button>
      <button id="translit-clear" class="translit-secondary" type="button">Clear</button>
    </div>
  </div>

  <div class="translit-output">
    <div class="translit-output-head">
      <span class="eyebrow">CUNEIFORM OUTPUT</span>
      <button id="translit-copy" class="translit-copy" type="button" disabled>Copy output</button>
    </div>
    <div id="translit-glyph-output" class="translit-glyph-output" aria-live="polite">𒈗 𒌷 𒊺 𒀀</div>
    <p id="translit-output-note" class="translit-output-note">Loading the Sumerian sign dataset…</p>
  </div>

  <div class="translit-results-head">
    <span id="translit-result-count" aria-live="polite">Loading dataset…</span>
    <span>READING-BY-READING MATCHES</span>
  </div>
  <div id="translit-results" class="translit-results" aria-live="polite" aria-busy="true">
    <p class="translit-empty">Preparing the local sign index…</p>
  </div>
</section>

<section class="translit-notes">
  <p class="eyebrow">SCOPE AND LIMITATIONS</p>
  <p><strong>This is a sign lookup tool, not a translator.</strong> It matches individual transliteration tokens to readings documented in the selected dataset. It does not analyze Sumerian grammar, determine context, or translate complete sentences.</p>
  <p>Some readings correspond to more than one sign. The converter does not guess: it displays the documented candidates and lets you select one using the surrounding context. A manual selection is not an automatic scholarly determination. Tokens without a documented match remain marked as unknown.</p>
  <p>The current repository dataset contains Sumerian and a small number of Elamite readings, but no verified Akkadian reading records. Akkadian conversion will remain unavailable until a separate, reviewed Akkadian dataset is added.</p>
</section>

---
layout: default
title: Explore Your Name Through Cuneiform
description: Create either a documented letter-sequence association or a clearly labelled creative name composition using Sumerian syllabic sign readings.
permalink: /experience/name-in-cuneiform/
---

<section class="page-heading experience-heading">
  <p class="eyebrow">EXPERIENCE · CREATIVE SIGN ACTIVITY</p>
  <h1>Explore Your Name<br><em>Through Cuneiform.</em></h1>
  <p class="hero-copy">Explore two different ways to associate a modern name with documented Sumerian syllabic signs — one direct, one creative.</p>
</section>

<section class="name-tool" aria-label="Name in cuneiform activity">
  <label for="name-input">Your name</label>
  <div class="name-input-row">
    <input id="name-input" type="text" maxlength="40" autocomplete="off" placeholder="e.g. Alexander" />
    <button id="name-generate" class="challenge-next" type="button">Create signs</button>
  </div>
  <p class="tablet-note">Enter a name using the Latin alphabet. You do not need to enter a pronunciation or divide your name into syllables.</p>

  <div class="name-mode-switch" role="group" aria-label="Choose a name activity method">
    <button id="name-mode-documented" class="name-mode-button" type="button" aria-pressed="true">Documented letter matches</button>
    <button id="name-mode-creative" class="name-mode-button" type="button" aria-pressed="false">Creative name composition</button>
  </div>
  <p id="name-mode-note" class="tablet-note">Documented mode checks the name’s written letter sequences directly. It does not infer pronunciation or create syllables.</p>

  <div id="name-output" class="name-output" aria-live="polite">
    <p class="name-placeholder">Enter your name to create a visual association with cuneiform signs.</p>
  </div>
  <div id="name-details" class="name-details" aria-live="polite"></div>
</section>

<section class="name-explainer">
  <p class="eyebrow">TWO METHODS · DIFFERENT PURPOSES</p>
  <h2>Documented matches and creative composition.</h2>
  <p><strong>Documented letter matches</strong> checks sequences of letters in the name as written against simple, non-numbered, non-compound forms of documented Sumerian syllabic readings. A few scholarly characters are represented by common Latin equivalents for matching. Only direct matches receive signs; unmatched letters remain visible.</p>
  <p><strong>Creative name composition</strong> first applies simplified spelling substitutions, then looks for one-, two- or three-character syllable-shaped patterns in the same Sumerian syllabic-reading dataset. The spelling rules are primarily English-oriented and may not reflect how a name is pronounced in its own language. The result is assembled from individual documented syllabic readings; spelling adjustments are shown, and unmatched fragments remain visible without a sign. Where a consonant cannot form a documented syllable with the following letters, the method may add a supporting vowel (currently -a), shown separately. This added vowel is a modern composition choice, not part of the original name or evidence of its pronunciation. This mode is a modern creative approximation, not a phonetic transcription.</p>
  <p>Both methods use signs and readings from our dataset rather than inventing new sign values. Where several signs share a reading, the activity displays all options at the highest available verification status and identifies lower-status alternatives separately.</p>
  <p>Neither method translates a modern name into Sumerian or Akkadian, establishes an authentic ancient spelling, or reproduces a historical form of the name. Ancient sign values depend on linguistic and historical context.</p>
  <p>To explore documented Sumerian readings in more depth, visit the <a class="text-link" href="{{ '/transliterator/' | relative_url }}">Cuneiform Transliteration Converter</a> or browse the resources on our <a class="text-link" href="{{ '/discover/' | relative_url }}">Discover page</a>.</p>
</section>

<script src="{{ '/assets/js/name-in-cuneiform.js' | relative_url }}?v=name-composition-20261219-10" defer></script>

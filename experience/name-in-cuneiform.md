---
layout: default
title: Explore Your Name Through Cuneiform
description: Create a playful visual association between a modern name and documented Sumerian syllabic sign values, with clear notes on its limits.
permalink: /experience/name-in-cuneiform/
---

<section class="page-heading experience-heading">
  <p class="eyebrow">EXPERIENCE · CREATIVE SIGN ACTIVITY</p>
  <h1>Explore Your Name<br><em>Through Cuneiform.</em></h1>
  <p class="hero-copy">Enter your name and discover letter sequences that can be visually associated with documented Sumerian syllabic signs.</p>
</section>

<section class="name-tool" aria-label="Name in cuneiform activity">
  <label for="name-input">Your name</label>
  <div class="name-input-row">
    <input id="name-input" type="text" maxlength="40" autocomplete="off" placeholder="e.g. Alexander" />
    <button id="name-generate" class="challenge-next" type="button">Create signs</button>
  </div>
  <p class="tablet-note">Enter a name using the Latin alphabet. The activity automatically looks for matching letter sequences in our Sumerian syllabic-reading dataset. You do not need to enter a pronunciation or divide your name into syllables.</p>
  <div id="name-output" class="name-output" aria-live="polite">
    <p class="name-placeholder">Enter your name to create a visual association with cuneiform signs.</p>
  </div>
  <div id="name-details" class="name-details" aria-live="polite"></div>
</section>

<section class="name-explainer">
  <p class="eyebrow">A NOTE ON ACCURACY</p>
  <h2>A visual association, not a translation.</h2>
  <p>This activity looks for sequences of letters in a modern name that match simple, non-numbered, non-compound forms of documented Sumerian syllabic readings. A few scholarly characters are represented by common Latin equivalents for matching. The matching process is automatic; it does not infer how your name is pronounced.</p>
  <p>Only matching sequences receive signs. Letters without a direct sequence match remain unmatched rather than being assigned unrelated signs. Where several signs share a reading, the activity displays all options at the highest available verification status and identifies lower-status alternatives separately.</p>
  <p>This is a creative visual exercise, not a phonetic conversion, translation, authentic Sumerian or Akkadian spelling, or historical form of a modern name. The same letters can represent different sounds in different languages, and ancient sign values depend on linguistic and historical context.</p>
  <p>To explore documented Sumerian readings in more depth, visit the <a class="text-link" href="{{ '/transliterator/' | relative_url }}">Cuneiform Transliteration Converter</a> or browse the resources on our <a class="text-link" href="{{ '/discover/' | relative_url }}">Discover page</a>.</p>
</section>

<script src="{{ '/assets/js/name-in-cuneiform.js' | relative_url }}?v=name-letter-matching-20261218-3" defer></script>

---
layout: default
title: Explore Your Name Through Cuneiform
description: Create a playful sound-based association between a modern name and documented Sumerian syllabic sign values, with clear notes on its limits.
permalink: /experience/name-in-cuneiform/
---

<section class="page-heading experience-heading">
  <p class="eyebrow">EXPERIENCE · CREATIVE SIGN ACTIVITY</p>
  <h1>Explore Your Name<br><em>Through Cuneiform.</em></h1>
  <p class="hero-copy">Explore how sound units in your name can be associated with documented Sumerian syllabic signs.</p>
</section>

<section class="name-tool" aria-label="Name in cuneiform activity">
  <label for="name-input">Your name</label>
  <div class="name-input-row">
    <input id="name-input" type="text" maxlength="40" autocomplete="off" placeholder="e.g. Alexander" />
    <button id="name-generate" class="challenge-next" type="button">Create signs</button>
  </div>
  <label for="name-pronunciation" class="name-pronunciation-label">Approximate pronunciation guide</label>
  <input id="name-pronunciation" class="name-pronunciation-input" type="text" maxlength="60" autocomplete="off" placeholder="Separate sound units, e.g. al-ex-an-der" />
  <p class="tablet-note">Enter your own rough sound guide using Latin letters. Separate each unit with a space or hyphen. The tool checks each complete unit separately against documented Sumerian syllabic readings; it does not automatically infer English pronunciation. This is not IPA, and the example is only an illustration of the input format.</p>
  <div id="name-output" class="name-output" aria-live="polite">
    <p class="name-placeholder">Enter your name and an approximate pronunciation guide to begin.</p>
  </div>
  <div id="name-details" class="name-details" aria-live="polite"></div>
</section>

<section class="name-explainer">
  <p class="eyebrow">A NOTE ON ACCURACY</p>
  <h2>A sound-based creative activity, not a translation.</h2>
  <p>Modern spelling does not reliably reveal pronunciation, so this activity asks you to supply a rough sound guide. The units you enter are checked one by one against documented Sumerian syllabic readings; the tool does not claim to verify how a name is pronounced.</p>
  <p>Only complete units with an exact documented reading are assigned signs. Units without a direct match are shown as unmatched rather than being broken into smaller fragments or assigned unrelated signs. Where several signs share a reading, alternatives are identified.</p>
  <p>This is not a full phonetic transcription, a translation, an authentic Sumerian or Akkadian spelling, or a historical form of a modern name. Sign values and their uses depend on linguistic and historical context.</p>
  <p>To explore documented Sumerian readings in more depth, visit the <a class="text-link" href="{{ '/transliterator/' | relative_url }}">Cuneiform Transliteration Converter</a> or browse the resources on our <a class="text-link" href="{{ '/discover/' | relative_url }}">Discover page</a>.</p>
</section>

<script src="{{ '/assets/js/name-in-cuneiform.js' | relative_url }}?v=name-units-20261217-2" defer></script>

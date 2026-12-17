---
layout: default
title: Explore Your Name Through Cuneiform
description: Explore an approximate English pronunciation of a modern name through documented Sumerian syllabic sign values, with clear notes on its limits.
permalink: /experience/name-in-cuneiform/
---

<section class="page-heading experience-heading">
  <p class="eyebrow">EXPERIENCE · CREATIVE SIGN ACTIVITY</p>
  <h1>Explore Your Name<br><em>Through Cuneiform.</em></h1>
  <p class="hero-copy">See how an approximate English pronunciation of your name can be associated with documented Sumerian syllabic signs.</p>
</section>

<section class="name-tool" aria-label="Name in cuneiform activity">
  <label for="name-input">Your name</label>
  <div class="name-input-row">
    <input id="name-input" type="text" maxlength="40" autocomplete="off" placeholder="e.g. Alexander" />
    <button id="name-generate" class="challenge-next" type="button">Create signs</button>
  </div>
  <label for="name-pronunciation" class="name-pronunciation-label">Pronunciation guide (optional)</label>
  <input id="name-pronunciation" class="name-pronunciation-input" type="text" maxlength="60" autocomplete="off" placeholder="Leave blank to use an approximate English reading" />
  <p class="tablet-note">English is the default. If the automatic estimate does not match how you pronounce your name, enter a simple sound guide using Latin letters. Separate syllables with spaces or hyphens if helpful.</p>
  <div id="name-output" class="name-output" aria-live="polite">
    <p class="name-placeholder">Your sign associations will appear here.</p>
  </div>
  <div id="name-details" class="name-details" aria-live="polite"></div>
</section>

<section class="name-explainer">
  <p class="eyebrow">A NOTE ON ACCURACY</p>
  <h2>A sound-based creative activity, not a translation.</h2>
  <p>The default mode makes a modest estimate from English spelling patterns. English spelling is irregular, so the estimate may not match a person's actual pronunciation. You can enter a pronunciation guide to adjust it.</p>
  <p>The activity then looks for matching values classified as Sumerian syllabic readings in our dataset. Where several signs share a reading, alternatives are identified. Sounds without a direct match are left out rather than assigned unrelated signs.</p>
  <p>This is not a full phonetic transcription, a translation, an authentic Sumerian or Akkadian spelling, or a historical form of a modern name. Sign values and their uses depend on linguistic and historical context.</p>
  <p>To explore documented Sumerian readings in more depth, visit the <a class="text-link" href="{{ '/transliterator/' | relative_url }}">Cuneiform Transliteration Converter</a> or browse the resources on our <a class="text-link" href="{{ '/discover/' | relative_url }}">Discover page</a>.</p>
</section>

<script src="{{ '/assets/js/name-in-cuneiform.js' | relative_url }}" defer></script>

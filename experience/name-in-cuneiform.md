---
layout: default
title: Explore Your Name Through Cuneiform
description: A creative name activity pairing letter sequences with documented Sumerian syllabic sign readings, with clear notes on its limits.
permalink: /experience/name-in-cuneiform/
---

<section class="page-heading experience-heading">
  <p class="eyebrow">EXPERIENCE · CREATIVE SIGN ACTIVITY</p>
  <h1>Explore Your Name<br><em>Through Cuneiform.</em></h1>
  <p class="hero-copy">Enter a name to see how parts of its written form can be paired with signs that have documented Sumerian syllabic readings.</p>
</section>

<section class="name-tool" aria-label="Name in cuneiform activity">
  <label for="name-input">Your name</label>
  <div class="name-input-row">
    <input id="name-input" type="text" maxlength="40" autocomplete="off" placeholder="e.g. Anna" />
    <button id="name-generate" class="challenge-next" type="button">Create signs</button>
  </div>
  <p class="tablet-note">Enter a name using the Latin alphabet. The activity looks for matching letter sequences in our Sumerian syllabic-reading dataset.</p>
  <div id="name-output" class="name-output" aria-live="polite">
    <p class="name-placeholder">Possible sign associations will appear here.</p>
  </div>
  <div id="name-details" class="name-details" aria-live="polite"></div>
</section>

<section class="name-explainer">
  <p class="eyebrow">A NOTE ON ACCURACY</p>
  <h2>A creative sign activity, not a translation.</h2>
  <p>This activity pairs letter sequences from a modern name with Sumerian signs that have documented syllabic readings. It uses the written form you enter; it does not determine how your name is pronounced or convert modern sounds into Sumerian.</p>
  <p>Only readings classified as syllabic in our dataset are considered. Where several signs share a reading, the activity identifies alternatives. Unmatched letters are left out rather than assigned an unrelated sign.</p>
  <p>The result is not an authentic Sumerian or Akkadian spelling, a historical name form, or a translation. Sign values and their uses depend on linguistic and historical context.</p>
  <p>To explore documented Sumerian readings in more depth, visit the <a class="text-link" href="{{ '/transliterator/' | relative_url }}">Cuneiform Transliteration Converter</a> or browse the resources on our <a class="text-link" href="{{ '/discover/' | relative_url }}">Discover page</a>.</p>
</section>

<script src="{{ '/assets/js/name-in-cuneiform.js' | relative_url }}" defer></script>

---
layout: default
title: Write Your Name in Cuneiform
description: Explore a playful sound-matching activity using signs from the site's introductory Sumerian cuneiform dataset.
permalink: /experience/name-in-cuneiform/
---

<section class="page-heading experience-heading">
  <p class="eyebrow">EXPERIENCE · SIGN EXPLORER</p>
  <h1>Explore Your Name<br><em>Through Cuneiform.</em></h1>
  <p class="hero-copy">Enter a name and discover possible associations with signs and readings from our introductory Sumerian dataset.</p>
</section>

<section class="name-tool" aria-label="Name in cuneiform activity">
  <label for="name-input">Your name</label>
  <div class="name-input-row">
    <input id="name-input" type="text" maxlength="40" autocomplete="off" placeholder="e.g. Anna" />
    <button id="name-generate" class="challenge-next" type="button">Create signs</button>
  </div>
  <p class="tablet-note">Use the Latin alphabet. The activity looks for sound sequences represented in our small sign dataset.</p>
  <div id="name-output" class="name-output" aria-live="polite">
    <p class="name-placeholder">Possible sign associations will appear here.</p>
  </div>
  <div id="name-details" class="name-details" aria-live="polite"></div>
</section>

<section class="name-explainer">
  <p class="eyebrow">A NOTE ON ACCURACY</p>
  <h2>An exploration of sign readings, not a historical spelling.</h2>
  <p>Sumerian cuneiform was not an alphabet designed to write modern English or Portuguese names. This activity identifies sequences that resemble readings found in a small introductory Sumerian dataset. A matching sign reading is not necessarily a phonetic equivalent of your name.</p>
  <p>Some letters may remain unmatched. The signs displayed are possible associations for exploration, not a translation, transliteration, or historically authentic spelling.</p>
  <p>Sign readings and meanings depend on context. Use the <a class="text-link" href="{{ '/translator/' | relative_url }}">Cuneiform Explorer</a> to inspect individual records and their verification status.</p>
</section>

<script src="{{ '/assets/js/cuneiform-learning.js' | relative_url }}" defer></script>
<script src="{{ '/assets/js/name-in-cuneiform.js' | relative_url }}" defer></script>

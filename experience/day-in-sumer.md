---
layout: default
title: A Day in Ancient Sumer
description: Explore a reconstructed day in a Sumerian city through the choices and work of different people.
permalink: /experience/day-in-sumer/
---

<section class="page-heading experience-heading">
  <p class="eyebrow">EXPERIENCE · INTERACTIVE STORY</p>
  <h1>A Day in<br><em>Ancient Sumer.</em></h1>
  <p class="hero-copy">Step into a Sumerian city and explore how work, resources and community shaped everyday life.</p>
</section>

<section class="day-intro">
  <p class="eyebrow">CHOOSE A PERSPECTIVE</p>
  <h2>Whose day will you explore?</h2>
  <p>This is an educational reconstruction, not the biography of a documented individual. Daily life differed across cities, periods, households and social positions.</p>
  <div class="day-role-grid" role="group" aria-label="Choose a role">
    <button class="day-role" type="button" data-role="farmer" aria-pressed="false"><span class="day-role-icon" aria-hidden="true">🌾</span><strong>Farmer</strong><span>Fields, canals and harvests</span></button>
    <button class="day-role" type="button" data-role="scribe" aria-pressed="false"><span class="day-role-icon" aria-hidden="true">𒁾</span><strong>Scribe apprentice</strong><span>Clay, signs and record-keeping</span></button>
    <button class="day-role" type="button" data-role="craftworker" aria-pressed="false"><span class="day-role-icon" aria-hidden="true">⚱</span><strong>Craftworker</strong><span>Materials, skill and exchange</span></button>
  </div>
</section>

<section class="day-journey" id="day-journey" hidden aria-live="polite">
  <div class="day-journey-heading"><p class="eyebrow">YOUR DAY IN THE CITY</p><h2 id="day-role-title">A farmer's day</h2></div>
  <div class="day-scenes" id="day-scenes"></div>
  <div class="day-ending" id="day-ending"></div>
  <button class="challenge-next" id="day-reset" type="button">Choose another perspective</button>
</section>

<section class="name-explainer">
  <p class="eyebrow">HISTORICAL CONTEXT</p>
  <h2>One city, many different lives.</h2>
  <p>Sumer was not a single uniform society. Its city-states changed over time, and people experienced their communities differently. Agriculture depended on managing water; scribes recorded information for institutions and households; and craftspeople worked with materials that could also move through regional trade networks.</p>
  <p>Explore more in <a class="text-link" href="{{ '/discover/sumerian-civilization/' | relative_url }}">Sumerian Civilization</a> and <a class="text-link" href="{{ '/discover/ancient-mesopotamia/' | relative_url }}">Ancient Mesopotamia</a>.</p>
</section>

<script src="{{ '/assets/js/day-in-sumer.js' | relative_url }}" defer></script>

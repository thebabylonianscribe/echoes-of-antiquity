---
layout: default
title: Ancient Message Challenge
description: Interpret a fictionalized administrative message inspired by the kinds of records kept in ancient Mesopotamia.
permalink: /experience/
---

<section class="page-heading experience-heading">
  <p class="eyebrow">EXPERIENCE · INTERACTIVE CHALLENGE</p>
  <h1>Ancient Message<br><em>Challenge.</em></h1>
  <p class="hero-copy">
    Step into the work of a Mesopotamian record keeper. Read a short,
    modern-language reconstruction of an ancient-style account and use
    the clues to discover what it tells us.
  </p>
</section>

<section class="message-intro">
  <p class="eyebrow">YOUR TASK</p>
  <h2>A delivery has been recorded.</h2>
  <p>
    Imagine that a clay tablet has arrived from a local storehouse.
    The text below is an educational reconstruction, not a real translated
    tablet or a direct quotation from an ancient source.
  </p>
</section>

<section class="message-tablet" aria-labelledby="tablet-title">
  <div class="tablet-label">
    <span>STOREHOUSE RECORD</span>
    <span>RECONSTRUCTED EXAMPLE</span>
  </div>
  <h2 id="tablet-title">A record from the storehouse</h2>
  <div class="tablet-text">
    <p>“The storehouse received 30 measures of barley from the fields.</p>
    <p>10 measures were issued to workers.</p>
    <p>The remaining barley was kept in storage.”</p>
  </div>
  <p class="tablet-note">A simplified modern-language scenario inspired by administrative record keeping in ancient Mesopotamia.</p>
</section>

<section class="challenge-panel" id="challenge" aria-labelledby="challenge-title">
  <div class="challenge-topline">
    <p class="eyebrow">TEST YOUR INTERPRETATION</p>
    <p id="question-counter" class="question-counter">Question 1 of 5</p>
  </div>
  <div class="challenge-progress" aria-hidden="true"><span id="challenge-progress-fill"></span></div>
  <h2 id="challenge-title">What was delivered to the storehouse?</h2>
  <div id="challenge-options" class="challenge-options">
    <button class="challenge-option" type="button" data-answer="0">Barley</button>
    <button class="challenge-option" type="button" data-answer="1">Copper</button>
    <button class="challenge-option" type="button" data-answer="2">Wool</button>
  </div>
  <p id="challenge-feedback" class="challenge-feedback" aria-live="polite">Choose the answer supported by the record.</p>
  <button id="challenge-next" class="challenge-next" type="button" disabled>Next question →</button>
</section>

<section id="challenge-result" class="challenge-result" hidden aria-live="polite">
  <p class="eyebrow">CHALLENGE COMPLETE</p>
  <h2 id="result-title">Well done.</h2>
  <p id="result-score" class="result-score"></p>
  <p id="result-message"></p>
  <button id="challenge-restart" class="challenge-next" type="button">Try again</button>
</section>

<section class="experience-context">
  <p class="eyebrow">WHY THESE RECORDS MATTER</p>
  <h2>Writing helped organize everyday life.</h2>
  <p>
    Many surviving Mesopotamian tablets are administrative documents:
    they record goods, labor, deliveries, rations and transactions.
    Such records reveal how institutions managed resources and how writing
    became part of ordinary economic activity.
  </p>
  <a class="text-link" href="{{ '/discover/before-books-clay-tablets/' | relative_url }}">Discover why clay tablets mattered →</a>
</section>

<script src="{{ '/assets/js/ancient-message.js' | relative_url }}" defer></script>

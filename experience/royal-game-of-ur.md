---
layout: default
title: The Royal Game of Ur Challenge
description: Explore the ancient Royal Game of Ur through an interactive learning challenge.
permalink: /experience/royal-game-of-ur/
---

<section class="page-heading experience-heading">
  <p class="eyebrow">EXPERIENCE · INTERACTIVE CHALLENGE</p>
  <h1>The Royal Game<br><em>of Ur.</em></h1>
  <p class="hero-copy">Step into the world of an ancient board game. Examine its objects, discover what archaeologists know, and test your knowledge.</p>
</section>

<section class="ur-intro">
  <p class="eyebrow">A GAME FROM ANCIENT MESOPOTAMIA</p>
  <h2>More than 4,000 years of play.</h2>
  <p>Game boards were found in royal burials at Ur in southern Mesopotamia. The best-known examples were excavated by Leonard Woolley in the 1920s. A later Babylonian cuneiform tablet, studied by Irving Finkel, preserves rules that help scholars understand how the game may have been played.</p>
  <p class="tablet-note">The exact rules used in every period are not known. Modern versions reconstruct the game from archaeological objects and later written evidence.</p>
</section>

<section class="ur-feature-grid" aria-label="Parts of the game">
  <article class="ur-feature"><div class="ur-feature-symbol" aria-hidden="true">▦</div><h3>The board</h3><p>A distinctive board of twenty squares, arranged in two larger groups joined by a narrow central section.</p></article>
  <article class="ur-feature"><div class="ur-feature-symbol" aria-hidden="true">◆</div><h3>The rosettes</h3><p>Some squares carry rosette designs. Their role in play is important in modern reconstructions.</p></article>
  <article class="ur-feature"><div class="ur-feature-symbol" aria-hidden="true">◈</div><h3>Dice and pieces</h3><p>Players moved small pieces using tetrahedral dice, which have four marked corners.</p></article>
</section>

<section class="ur-challenge" id="ur-challenge" aria-labelledby="ur-challenge-title">
  <div class="challenge-topline"><p class="eyebrow">TEST YOUR KNOWLEDGE</p><p id="ur-counter" class="question-counter">Question 1 of 5</p></div>
  <div class="challenge-progress" aria-hidden="true"><span id="ur-progress-fill"></span></div>
  <h2 id="ur-challenge-title">Where were famous Royal Game of Ur boards discovered?</h2>
  <div id="ur-options" class="challenge-options"></div>
  <p id="ur-feedback" class="challenge-feedback" aria-live="polite">Choose the best answer.</p>
  <button id="ur-next" class="challenge-next" type="button" disabled>Next question →</button>
</section>

<section id="ur-result" class="challenge-result" hidden aria-live="polite">
  <p class="eyebrow">CHALLENGE COMPLETE</p><h2 id="ur-result-title">Well played.</h2>
  <p id="ur-score" class="result-score"></p><p id="ur-result-message"></p>
  <button id="ur-restart" class="challenge-next" type="button">Play again</button>
</section>

<section class="experience-context">
  <p class="eyebrow">GO FURTHER</p><h2>Discover the history behind the game.</h2>
  <p>Read about the archaeological discoveries, the surviving board and the modern attempts to reconstruct its rules.</p>
  <a class="text-link" href="{{ '/discover/royal-game-of-ur/' | relative_url }}">Read: The Royal Game of Ur →</a>
</section>

<script src="{{ '/assets/js/royal-game-of-ur.js' | relative_url }}" defer></script>

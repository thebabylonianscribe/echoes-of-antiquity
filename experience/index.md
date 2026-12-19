---
layout: default
title: Experiences
description: Explore interactive activities inspired by ancient writing, daily life, games and the people of Mesopotamia.
permalink: /experience/
cuneiform_learning: true
---

<section class="page-heading experience-heading">
  <p class="eyebrow">INTERACTIVE EXPERIENCES</p>
  <h1>Explore the past.<br><em>Take part.</em></h1>
  <p class="hero-copy">Choose an activity to explore ancient writing, daily life and games. Each experience is designed to help you learn by taking part.</p>
</section>

<section class="experience-directory" aria-labelledby="experience-directory-title">
  <p class="eyebrow">FOUR WAYS TO EXPLORE</p>
  <h2 id="experience-directory-title">Choose an activity</h2>
  <div class="experience-directory-grid">
    <a class="experience-directory-card" href="#challenge">
      <span class="card-index">01 / READ THE SIGNS</span>
      <strong>Read the Signs</strong>
      <span>Interpret a short sequence using clues for four documented Sumerian sign values.</span>
      <span class="text-link">Start the sign challenge ↓</span>
    </a>
    <a class="experience-directory-card" href="{{ '/experience/name-in-cuneiform/' | relative_url }}">
      <span class="card-index">02 / EXPLORE YOUR NAME</span>
      <strong>Explore Your Name Through Cuneiform</strong>
      <span>Create a visual association with documented Sumerian syllabic signs, using either direct matches or a clearly labelled creative method.</span>
      <span class="text-link">Create sign associations →</span>
    </a>
    <a class="experience-directory-card" href="{{ '/experience/day-in-sumer/' | relative_url }}">
      <span class="card-index">03 / STEP INTO DAILY LIFE</span>
      <strong>A Day in Ancient Sumer</strong>
      <span>Explore a reconstructed day through the perspectives of a farmer, a scribe apprentice or a craftworker.</span>
      <span class="text-link">Choose a perspective →</span>
    </a>
    <a class="experience-directory-card" href="{{ '/experience/royal-game-of-ur/' | relative_url }}">
      <span class="card-index">04 / PLAY & DISCOVER</span>
      <strong>The Royal Game of Ur</strong>
      <span>Discover the archaeological evidence behind an ancient board game and test what is known about it.</span>
      <span class="text-link">Try the game challenge →</span>
    </a>
  </div>
</section>

<section class="experience-featured" aria-labelledby="featured-challenge-title">
  <div class="message-intro">
    <p class="eyebrow">FEATURED ACTIVITY · READ THE SIGNS</p>
    <h2 id="featured-challenge-title">Read the signs, one at a time.</h2>
    <p>This is a learning exercise built from individual Sumerian sign values in the site's introductory vocabulary. It is not a transcription of an ancient tablet, and the sequence should not be read as a grammatical Sumerian sentence.</p>
  </div>

  <section class="message-tablet" aria-labelledby="tablet-title">
    <div class="tablet-label"><span>SUMERIAN SIGN SEQUENCE</span><span>TEACHING EXERCISE</span></div>
    <h2 id="tablet-title">What do these signs mean?</h2>
    <div class="cuneiform-sequence" lang="sux" aria-label="Lugal, uru, she, a">𒈗　𒌷　𒊺　𒀀</div>
    <p class="tablet-transliteration">LUGAL · URU · ŠE · A</p>
    <p class="tablet-note">The signs are presented as a vocabulary sequence for practice, not as a continuous ancient inscription. Sign values can vary with context.</p>
  </section>

  <section class="vocabulary-panel" aria-labelledby="vocabulary-title">
    <p class="eyebrow">VOCABULARY GUIDE</p>
    <h2 id="vocabulary-title">Use these clues</h2>
    <div class="vocabulary-grid" data-cuneiform-vocabulary data-sign-ids="U+12217,U+12337,U+122BA,U+12000">
      <div class="vocabulary-item"><span class="vocabulary-sign" lang="sux">𒈗</span><div><strong>LUGAL</strong><span>king · ruler</span></div></div>
      <div class="vocabulary-item"><span class="vocabulary-sign" lang="sux">𒌷</span><div><strong>URU</strong><span>city · town</span></div></div>
      <div class="vocabulary-item"><span class="vocabulary-sign" lang="sux">𒊺</span><div><strong>ŠE</strong><span>barley · grain</span></div></div>
      <div class="vocabulary-item"><span class="vocabulary-sign" lang="sux">𒀀</span><div><strong>A</strong><span>water</span></div></div>
    </div>
    <p class="tablet-note">These are introductory glosses. A sign's reading and meaning depend on its use in a real text.</p>
  </section>

  <section class="challenge-panel" id="challenge" aria-labelledby="challenge-title">
    <div class="challenge-topline"><p class="eyebrow">TEST YOUR INTERPRETATION</p><p id="question-counter" class="question-counter">Question 1 of 4</p></div>
    <div class="challenge-progress" aria-hidden="true"><span id="challenge-progress-fill"></span></div>
    <h2 id="challenge-title">Which sign is read LUGAL?</h2>
    <div id="challenge-options" class="challenge-options"></div>
    <p id="challenge-feedback" class="challenge-feedback" aria-live="polite">Choose the matching cuneiform sign.</p>
    <button id="challenge-next" class="challenge-next" type="button" disabled>Next question →</button>
  </section>

  <section id="challenge-result" class="challenge-result" hidden aria-live="polite">
    <p class="eyebrow">CHALLENGE COMPLETE</p><h2 id="result-title">Well done.</h2>
    <p id="result-score" class="result-score"></p><p id="result-message"></p>
    <button id="challenge-restart" class="challenge-next" type="button">Try again</button>
    <a class="text-link" href="{{ '/transliterator/' | relative_url }}">Try the Cuneiform Transliteration Converter →</a>
  </section>
</section>

<section class="experience-context">
  <p class="eyebrow">RELATED READING</p>
  <h2>Writing helped organize everyday life.</h2>
  <p>Many surviving Mesopotamian tablets are administrative documents: they record goods, labor, deliveries, rations and transactions. Such records reveal how institutions managed resources and how writing became part of ordinary economic activity.</p>
  <a class="text-link" href="{{ '/discover/before-books-clay-tablets/' | relative_url }}">Discover why clay tablets mattered →</a>
  <span class="experience-more-link"><a class="text-link" href="{{ '/discover/' | relative_url }}">Browse all articles and topics →</a></span>
</section>

<script src="{{ '/assets/js/ancient-message.js' | relative_url }}" defer></script>

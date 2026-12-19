---
layout: default
title: Ancient Mesopotamia, Sumer & Cuneiform
description: Explore ancient Mesopotamia, Sumerian civilization, cuneiform writing, mythology and daily life through accessible articles, learning paths and interactive tools.
permalink: /
---

<section class="hero home-hero home-hero-dynamic" aria-labelledby="home-hero-title">
  <img
    class="home-hero-image"
    id="home-hero-image"
    src="{{ '/assets/images/babylon-day.webp' | relative_url }}"
    data-day="{{ '/assets/images/babylon-day.webp' | relative_url }}"
    data-night="{{ '/assets/images/babylon-night.webp' | relative_url }}"
    alt=""
    aria-hidden="true"
    fetchpriority="high"
    decoding="async">
  <div class="home-hero-content">
  <p class="eyebrow">A FIELD GUIDE TO THE ANCIENT WORLD</p>
  <h1 id="home-hero-title">Read the signs.<br><em>Discover the world.</em></h1>
  <p class="hero-copy">Have a question about the ancient world? Start here. Explore the people, ideas, writing and everyday lives behind the first civilizations.</p>
  <a class="button" href="#start-here">Find what you're curious about <span aria-hidden="true">↓</span></a>
  <p class="hero-note">No history background required. Just curiosity.</p>
  </div>
</section>

<script>
(function () {
  const image = document.getElementById("home-hero-image");
  if (!image) return;

  function setHeroTimeOfDay() {
    const hour = new Date().getHours();
    const isNight = hour >= 18 || hour < 6;
    const nextImage = isNight ? image.dataset.night : image.dataset.day;
    if (nextImage && image.getAttribute("src") !== nextImage) {
      image.setAttribute("src", nextImage);
    }
    document.documentElement.dataset.heroTime = isNight ? "night" : "day";
  }

  setHeroTimeOfDay();
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) setHeroTimeOfDay();
  });
})();
</script>

<section class="site-search" aria-labelledby="site-search-title">
  <div class="site-search-inner">
    <p class="eyebrow">SEARCH THE COLLECTION</p>
    <h2 id="site-search-title">Looking for something specific?</h2>
    <label class="visually-hidden" for="site-search-input">Search articles, lessons and experiences</label>
    <div class="site-search-control">
      <input id="site-search-input" type="search" placeholder="Try “Gilgamesh”, “cuneiform” or “daily life”" autocomplete="off">
      <span aria-hidden="true">⌕</span>
    </div>
    <p class="site-search-hint">Search articles, learning lessons, tools and experiences.</p>
    <div id="site-search-results" class="site-search-results" aria-live="polite" aria-atomic="true"></div>
  </div>
</section>

<section class="home-tablets" id="start-here" aria-labelledby="tablets-title">
  <div class="section-heading">
    <p class="eyebrow">EXPLORE THE ANCIENT WORLD</p>
    <h2 id="tablets-title">Choose a subject to explore.</h2>
    <p>Start with a topic and follow the evidence, stories and discoveries preserved from the ancient world.</p>
  </div>
  <div class="home-tablet-grid">
    <a class="home-clay-tablet" href="{{ '/discover/#civilizations' | relative_url }}">
      <span class="tablet-sign" aria-hidden="true">𒀭</span>
      <span class="tablet-label">PLACES &amp; PEOPLE</span>
      <strong>Mesopotamia &amp; Civilizations</strong>
      <span class="tablet-link">Explore this subject <span aria-hidden="true">→</span></span>
    </a>
    <a class="home-clay-tablet" href="{{ '/discover/#writing' | relative_url }}">
      <span class="tablet-sign" aria-hidden="true">𒁹</span>
      <span class="tablet-label">WRITING &amp; KNOWLEDGE</span>
      <strong>Cuneiform &amp; Writing</strong>
      <span class="tablet-link">Explore this subject <span aria-hidden="true">→</span></span>
    </a>
    <a class="home-clay-tablet" href="{{ '/discover/#stories' | relative_url }}">
      <span class="tablet-sign" aria-hidden="true">𒀭</span>
      <span class="tablet-label">MYTHS &amp; LITERATURE</span>
      <strong>Gods &amp; Mythology</strong>
      <span class="tablet-link">Explore this subject <span aria-hidden="true">→</span></span>
    </a>
    <a class="home-clay-tablet" href="{{ '/discover/#daily-life' | relative_url }}">
      <span class="tablet-sign" aria-hidden="true">𒂍</span>
      <span class="tablet-label">PEOPLE &amp; DAILY LIFE</span>
      <strong>Life in Ancient Sumer</strong>
      <span class="tablet-link">Explore this subject <span aria-hidden="true">→</span></span>
    </a>
    <a class="home-clay-tablet" href="{{ '/discover/#economy' | relative_url }}">
      <span class="tablet-sign" aria-hidden="true">𒊬</span>
      <span class="tablet-label">ECONOMY &amp; CONNECTIONS</span>
      <strong>Trade &amp; Exchange</strong>
      <span class="tablet-link">Explore this subject <span aria-hidden="true">→</span></span>
    </a>
    <a class="home-clay-tablet" href="{{ '/discover/#law' | relative_url }}">
      <span class="tablet-sign" aria-hidden="true">𒉈</span>
      <span class="tablet-label">LAW &amp; SOCIETY</span>
      <strong>Rules &amp; Society</strong>
      <span class="tablet-link">Explore this subject <span aria-hidden="true">→</span></span>
    </a>
  </div>
  <p class="home-tablets-more"><a class="text-link" href="{{ '/discover/' | relative_url }}">View all articles and topics →</a></p>
</section>

<section class="home-pathways" aria-labelledby="pathways-title">
  <div class="section-heading">
    <p class="eyebrow">CHOOSE YOUR NEXT STEP</p>
    <h2 id="pathways-title">How would you like to explore?</h2>
    <p>Once you have found a subject, choose the way you want to go deeper.</p>
  </div>
  <div class="home-pathway-grid">
    <article class="home-pathway-card">
      <p class="eyebrow">READ & DISCOVER</p><h3>Find a clear answer.</h3>
      <p>Browse articles organized by people, places, writing, stories, daily life, trade and law.</p>
      <a class="text-link" href="{{ '/discover/' | relative_url }}">Explore the subjects →</a>
    </article>
    <article class="home-pathway-card">
      <p class="eyebrow">TRY & INTERACT</p><h3>Learn by doing.</h3>
      <p>Explore cuneiform signs, try a name activity, interpret a teaching sequence or discover an ancient game.</p>
      <a class="text-link" href="{{ '/experience/' | relative_url }}">Open interactive experiences →</a>
      <a class="text-link pathway-secondary" href="{{ '/transliterator/' | relative_url }}">Use the Cuneiform Converter →</a>
    </article>
    <article class="home-pathway-card">
      <p class="eyebrow">STUDY STEP BY STEP</p><h3>Build your understanding.</h3>
      <p>Follow a beginner-friendly sequence from Mesopotamian geography to cities, writing and cultural legacy.</p>
      <a class="text-link" href="{{ '/learn/' | relative_url }}">Start a Learning Path →</a>
    </article>
  </div>
</section>

<section class="home-vocabulary-strip">
  <div><p class="eyebrow">A SMALL DAILY DISCOVERY</p><h2>One ancient word at a time.</h2></div>
  <p>Explore a featured word, cuneiform sign or historical term with context and source notes.</p>
  <a class="text-link" href="{{ '/vocabulary/' | relative_url }}">Visit Vocabulary of the Day →</a>
</section>

<section class="home-editorial-note">
  <div><p class="eyebrow">OUR APPROACH</p><h2>Curiosity first.<br><em>Context always.</em></h2></div>
  <div><p>Ancient words, signs and objects can carry different meanings depending on their context. We make the past approachable while distinguishing documented evidence, interpretation and learning activities.</p><a class="text-link" href="{{ '/about/' | relative_url }}">How we approach ancient history →</a></div>
</section>

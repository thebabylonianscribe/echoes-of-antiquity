---
layout: default
title: Explore
description: Find clear answers about ancient Mesopotamia, Sumerian civilization, the origins of writing, ancient stories and everyday life.
permalink: /discover/
---

<section class="page-heading">
  <p class="eyebrow">EXPLORE THE ANCIENT WORLD</p>
  <h1>Find an answer.<br><em>Follow your curiosity.</em></h1>
  <p class="hero-copy">
    Start with a question, explore a subject or follow a story.
    These introductions connect the people, places and ideas of the ancient world.
  </p>
</section>

<section class="home-tablets discover-start" aria-labelledby="explore-start-title">
  <div class="section-heading">
    <p class="eyebrow">EXPLORE BY SUBJECT</p>
    <h2 id="explore-start-title">Choose a subject to begin</h2>
    <p>Follow a topic through concise introductions, historical articles and interactive activities.</p>
  </div>
  <div class="home-tablet-grid">
    <a class="home-clay-tablet" href="#civilizations">
      <span class="tablet-sign" aria-hidden="true">𒆠</span>
      <span class="tablet-label">01 / PLACES & PEOPLE</span>
      <strong>Mesopotamia & Civilizations</strong>
      <span class="tablet-link">Explore this subject →</span>
    </a>
    <a class="home-clay-tablet" href="#writing">
      <span class="tablet-sign" aria-hidden="true">𒁹</span>
      <span class="tablet-label">02 / WRITING & KNOWLEDGE</span>
      <strong>Cuneiform & Writing</strong>
      <span class="tablet-link">Explore this subject →</span>
    </a>
    <a class="home-clay-tablet" href="#stories">
      <span class="tablet-sign" aria-hidden="true">𒀭</span>
      <span class="tablet-label">03 / MYTHS & LITERATURE</span>
      <strong>Gods & Mythology</strong>
      <span class="tablet-link">Explore this subject →</span>
    </a>
    <a class="home-clay-tablet" href="#daily-life">
      <span class="tablet-sign" aria-hidden="true">𒂍</span>
      <span class="tablet-label">04 / DAILY LIFE & GAMES</span>
      <strong>Life in Ancient Sumer</strong>
      <span class="tablet-link">Explore this subject →</span>
    </a>
    <a class="home-clay-tablet" href="#economy">
      <span class="tablet-sign" aria-hidden="true">𒊬</span>
      <span class="tablet-label">05 / ECONOMY & CONNECTIONS</span>
      <strong>Trade & Exchange</strong>
      <span class="tablet-link">Explore this subject →</span>
    </a>
    <a class="home-clay-tablet" href="#law">
      <span class="tablet-sign" aria-hidden="true">𒉈</span>
      <span class="tablet-label">06 / LAW & SOCIETY</span>
      <strong>Rules & Society</strong>
      <span class="tablet-link">Explore this subject →</span>
    </a>
  </div>
</section>

<nav class="explore-topic-nav" aria-label="Explore topics">
  <a href="#civilizations">Places & people</a>
  <a href="#writing">Writing</a>
  <a href="#stories">Stories & beliefs</a>
  <a href="#daily-life">Daily life</a>
  <a href="#economy">Trade</a>
  <a href="#law">Law & society</a>
</nav>

{% assign mesopotamia = site.posts | where: "url", "/discover/ancient-mesopotamia/" | first %}
{% assign sumer = site.posts | where: "url", "/discover/sumerian-civilization/" | first %}
{% assign king_list = site.posts | where: "url", "/discover/sumerian-king-list/" | first %}
{% assign city_government = site.posts | where: "url", "/discover/how-sumerian-cities-were-governed/" | first %}
{% assign eridu = site.posts | where: "url", "/discover/eridu-city-of-enki/" | first %}
<section class="discover-section" id="civilizations">
  <div class="section-heading">
    <p class="eyebrow">01 / PLACES & PEOPLE</p>
    <h2>Where did the first cities flourish?</h2>
    <p>Begin with the region and meet the people who built some of the ancient world's earliest urban societies.</p>
  </div>
  <div class="discover-grid">
    {% if mesopotamia %}
    <article class="discover-card">
      <span class="card-index">REGION & HISTORY</span>
      <h3><a href="{{ mesopotamia.url | relative_url }}">{{ mesopotamia.title }}</a></h3>
      <p>{{ mesopotamia.description }}</p>
      <a class="text-link" href="{{ mesopotamia.url | relative_url }}">Explore Mesopotamia →</a>
    </article>
    {% endif %}
    {% if sumer %}
    <article class="discover-card">
      <span class="card-index">CIVILIZATION</span>
      <h3><a href="{{ sumer.url | relative_url }}">{{ sumer.title }}</a></h3>
      <p>{{ sumer.description }}</p>
      <a class="text-link" href="{{ sumer.url | relative_url }}">Meet the Sumerians →</a>
    </article>
    {% endif %}
    {% if king_list %}
    <article class="discover-card">
      <span class="card-index">KINGS & POLITICAL HISTORY</span>
      <h3><a href="{{ king_list.url | relative_url }}">{{ king_list.title }}</a></h3>
      <p>{{ king_list.description }}</p>
      <a class="text-link" href="{{ king_list.url | relative_url }}">Explore the Sumerian King List →</a>
    </article>
    {% endif %}
    {% if city_government %}
    <article class="discover-card">
      <span class="card-index">CITY-STATES & GOVERNMENT</span>
      <h3><a href="{{ city_government.url | relative_url }}">{{ city_government.title }}</a></h3>
      <p>{{ city_government.description }}</p>
      <a class="text-link" href="{{ city_government.url | relative_url }}">Explore Sumerian government →</a>
    </article>
    {% endif %}
    {% if eridu %}
    <article class="discover-card">
      <span class="card-index">EARLY CITIES & RELIGION</span>
      <h3><a href="{{ eridu.url | relative_url }}">{{ eridu.title }}</a></h3>
      <p>{{ eridu.description }}</p>
      <a class="text-link" href="{{ eridu.url | relative_url }}">Discover ancient Eridu →</a>
    </article>
    {% endif %}
  </div>
</section>

{% assign tablets = site.posts | where: "url", "/discover/before-books-clay-tablets/" | first %}
{% assign cuneiform_guide = site.posts | where: "url", "/discover/how-cuneiform-writing-works/" | first %}
<section class="discover-section" id="writing">
  <div class="section-heading">
    <p class="eyebrow">02 / WRITING & KNOWLEDGE</p>
    <h2>How did people begin to write?</h2>
    <p>Explore the clay tablets and early record-keeping practices that changed how people organized and preserved information.</p>
  </div>
  <div class="discover-grid">
    {% if tablets %}
    <article class="discover-card">
      <span class="card-index">THE ORIGINS OF WRITING</span>
      <h3><a href="{{ tablets.url | relative_url }}">{{ tablets.title }}</a></h3>
      <p>{{ tablets.description }}</p>
      <a class="text-link" href="{{ tablets.url | relative_url }}">Discover the first tablets →</a>
    </article>
    {% endif %}
    {% if cuneiform_guide %}
    <article class="discover-card">
      <span class="card-index">HOW THE SCRIPT WORKS</span>
      <h3><a href="{{ cuneiform_guide.url | relative_url }}">{{ cuneiform_guide.title }}</a></h3>
      <p>{{ cuneiform_guide.description }}</p>
      <a class="text-link" href="{{ cuneiform_guide.url | relative_url }}">Understand cuneiform signs →</a>
    </article>
    {% endif %}
    <article class="discover-card explore-feature-card">
      <span class="card-index">INTERACTIVE TOOL</span>
      <h3>What do cuneiform signs represent?</h3>
      <p>Look up documented Sumerian readings and explore possible sign matches. This tool is a sign lookup, not a grammatical translator.</p>
      <a class="text-link" href="{{ '/transliterator/' | relative_url }}">Open the Cuneiform Converter →</a>
    </article>
  </div>
</section>

{% assign gilgamesh = site.posts | where: "url", "/discover/gilgamesh-humanitys-first-great-hero/" | first %}
{% assign sumerian_gods = site.posts | where: "url", "/discover/gods-of-ancient-sumer/" | first %}
<section class="discover-section" id="stories">
  <div class="section-heading">
    <p class="eyebrow">03 / MYTHS & LITERATURE</p>
    <h2>What stories did the ancient world tell?</h2>
    <p>Meet legendary figures and explore stories that preserved ancient ideas about friendship, power, loss and human life.</p>
  </div>
  <div class="discover-grid">
    {% if gilgamesh %}
    <article class="discover-card">
      <span class="card-index">ANCIENT LITERATURE</span>
      <h3><a href="{{ gilgamesh.url | relative_url }}">{{ gilgamesh.title }}</a></h3>
      <p>{{ gilgamesh.description }}</p>
      <a class="text-link" href="{{ gilgamesh.url | relative_url }}">Explore the Epic of Gilgamesh →</a>
    </article>
    {% endif %}
    {% if sumerian_gods %}
    <article class="discover-card">
      <span class="card-index">SUMERIAN RELIGION</span>
      <h3><a href="{{ sumerian_gods.url | relative_url }}">{{ sumerian_gods.title }}</a></h3>
      <p>{{ sumerian_gods.description }}</p>
      <a class="text-link" href="{{ sumerian_gods.url | relative_url }}">Meet the Sumerian gods →</a>
    </article>
    {% endif %}
  </div>
</section>

{% assign daily_life = site.posts | where: "url", "/discover/daily-life-in-ancient-sumer/" | first %}
<section class="discover-section" id="daily-life">
  <div class="section-heading">
    <p class="eyebrow">04 / DAILY LIFE & GAMES</p>
    <h2>How did people live and spend their time?</h2>
    <p>Look beyond palaces and monuments to discover recreation, ordinary activities and the objects people left behind.</p>
  </div>
  <div class="discover-grid">
    {% if daily_life %}
    <article class="discover-card">
      <span class="card-index">DAILY LIFE & SOCIETY</span>
      <h3><a href="{{ daily_life.url | relative_url }}">{{ daily_life.title }}</a></h3>
      <p>{{ daily_life.description }}</p>
      <a class="text-link" href="{{ daily_life.url | relative_url }}">Read about daily life in Sumer →</a>
    </article>
    {% endif %}
    <article class="discover-card explore-feature-card">
      <span class="card-index">INTERACTIVE GAME</span>
      <h3>The Royal Game of Ur</h3>
      <p>Explore an ancient board game through an interactive activity, then read about the surviving board and what is known about its rules.</p>
      <a class="text-link" href="{{ '/experience/royal-game-of-ur/' | relative_url }}">Try the Royal Game of Ur →</a>
      <a class="text-link" href="{{ '/discover/royal-game-of-ur/' | relative_url }}">Read its history →</a>
    </article>
    <article class="discover-card explore-feature-card">
      <span class="card-index">INTERACTIVE RECONSTRUCTION</span>
      <h3>A Day in Ancient Sumer</h3>
      <p>Explore a reconstructed day in a Sumerian city through the perspectives of different people and their work.</p>
      <a class="text-link" href="{{ '/experience/day-in-sumer/' | relative_url }}">Step into a Sumerian city →</a>
    </article>
  </div>
</section>

{% assign trade = site.posts | where: "url", "/discover/mesopotamian-trade-and-economy/" | first %}
<section class="discover-section" id="economy">
  <div class="section-heading">
    <p class="eyebrow">05 / ECONOMY & CONNECTIONS</p>
    <h2>How did Mesopotamian cities connect with the wider world?</h2>
    <p>Explore the resources, routes and economic relationships that linked local communities to distant regions.</p>
  </div>
  <div class="discover-grid">
    {% if trade %}
    <article class="discover-card">
      <span class="card-index">TRADE & ECONOMIC LIFE</span>
      <h3><a href="{{ trade.url | relative_url }}">{{ trade.title }}</a></h3>
      <p>{{ trade.description }}</p>
      <a class="text-link" href="{{ trade.url | relative_url }}">Explore Mesopotamian trade →</a>
    </article>
    {% endif %}
  </div>
</section>

{% assign hammurabi = site.posts | where: "url", "/discover/hammurabis-laws-explained/" | first %}
<section class="discover-section" id="law">
  <div class="section-heading">
    <p class="eyebrow">06 / LAW & SOCIETY</p>
    <h2>How did ancient Mesopotamians define justice?</h2>
    <p>Explore written law collections and the social values, obligations and hierarchies they reveal.</p>
  </div>
  <div class="discover-grid">
    {% if hammurabi %}
    <article class="discover-card">
      <span class="card-index">BABYLONIAN LAW</span>
      <h3><a href="{{ hammurabi.url | relative_url }}">{{ hammurabi.title }}</a></h3>
      <p>{{ hammurabi.description }}</p>
      <a class="text-link" href="{{ hammurabi.url | relative_url }}">Explore Hammurabi’s laws →</a>
    </article>
    {% endif %}
  </div>
</section>

<section class="discover-note">
  <p class="eyebrow">CHOOSE HOW TO CONTINUE</p>
  <h2>Would you like to go deeper?</h2>
  <p>Follow a guided introduction or try an interactive activity to explore the ancient world from another angle.</p>
  <div class="explore-next-links">
    <a class="text-link" href="{{ '/learn/' | relative_url }}">Follow a Learning Path →</a>
    <a class="text-link" href="{{ '/experience/' | relative_url }}">Explore interactive experiences →</a>
  </div>
</section>

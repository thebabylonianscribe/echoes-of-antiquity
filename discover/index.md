---
layout: default
title: Articles & Topics
description: Explore ancient Mesopotamia through accessible articles about its civilizations, writing, mythology, daily life, trade and society.
permalink: /discover/
---

<section class="page-heading">
  <p class="eyebrow">ARTICLES & TOPICS</p>
  <h1>Explore Ancient<br><em>Mesopotamia.</em></h1>
  <p class="hero-copy">
    Discover the people, ideas and achievements of the ancient world.
    Choose a subject to find articles, then explore related activities and tools separately.
  </p>
</section>

<section class="home-tablets discover-start" aria-labelledby="explore-start-title">
  <div class="section-heading">
    <p class="eyebrow">BROWSE THE ARTICLES</p>
    <h2 id="explore-start-title">Choose a subject</h2>
    <p>Start with one of these six topics. Each section below contains related reading.</p>
  </div>
  <div class="home-tablet-grid">
    <a class="home-clay-tablet" href="#civilizations">
      <span class="tablet-sign" aria-hidden="true">𒆠</span>
      <span class="tablet-label">01 / PLACES & PEOPLE</span>
      <strong>Civilizations & Cities</strong>
      <span class="tablet-link">Browse articles →</span>
    </a>
    <a class="home-clay-tablet" href="#writing">
      <span class="tablet-sign" aria-hidden="true">𒁹</span>
      <span class="tablet-label">02 / WRITING & KNOWLEDGE</span>
      <strong>Writing & Knowledge</strong>
      <span class="tablet-link">Browse articles →</span>
    </a>
    <a class="home-clay-tablet" href="#stories">
      <span class="tablet-sign" aria-hidden="true">𒀭</span>
      <span class="tablet-label">03 / MYTHS & LITERATURE</span>
      <strong>Gods, Myths & Literature</strong>
      <span class="tablet-link">Browse articles →</span>
    </a>
    <a class="home-clay-tablet" href="#daily-life">
      <span class="tablet-sign" aria-hidden="true">𒂍</span>
      <span class="tablet-label">04 / DAILY LIFE & CULTURE</span>
      <strong>Daily Life & Culture</strong>
      <span class="tablet-link">Browse articles →</span>
    </a>
    <a class="home-clay-tablet" href="#economy">
      <span class="tablet-sign" aria-hidden="true">𒊬</span>
      <span class="tablet-label">05 / ECONOMY & CONNECTIONS</span>
      <strong>Trade & Economy</strong>
      <span class="tablet-link">Browse articles →</span>
    </a>
    <a class="home-clay-tablet" href="#law">
      <span class="tablet-sign" aria-hidden="true">𒉈</span>
      <span class="tablet-label">06 / LAW & POWER</span>
      <strong>Law, Power & Society</strong>
      <span class="tablet-link">Browse articles →</span>
    </a>
  </div>
</section>

{% assign mesopotamia = site.posts | where: "url", "/discover/ancient-mesopotamia/" | first %}
{% assign sumer = site.posts | where: "url", "/discover/sumerian-civilization/" | first %}
{% assign eridu = site.posts | where: "url", "/discover/eridu-city-of-enki/" | first %}
<section class="discover-section" id="civilizations">
  <div class="section-heading">
    <p class="eyebrow">01 / CIVILIZATIONS & CITIES</p>
    <h2>Places and peoples of ancient Mesopotamia</h2>
    <p>Begin with the region, its earliest cities and the societies that developed there.</p>
  </div>
  <div class="discover-grid">
    {% if mesopotamia %}
    <article class="discover-card">
      <span class="card-index">REGION & HISTORY</span>
      <h3><a href="{{ mesopotamia.url | relative_url }}">{{ mesopotamia.title }}</a></h3>
      <p>{{ mesopotamia.description }}</p>
      <a class="text-link" href="{{ mesopotamia.url | relative_url }}">Read article →</a>
    </article>
    {% endif %}
    {% if sumer %}
    <article class="discover-card">
      <span class="card-index">CIVILIZATION</span>
      <h3><a href="{{ sumer.url | relative_url }}">{{ sumer.title }}</a></h3>
      <p>{{ sumer.description }}</p>
      <a class="text-link" href="{{ sumer.url | relative_url }}">Read article →</a>
    </article>
    {% endif %}
    {% if eridu %}
    <article class="discover-card">
      <span class="card-index">EARLY CITIES</span>
      <h3><a href="{{ eridu.url | relative_url }}">{{ eridu.title }}</a></h3>
      <p>{{ eridu.description }}</p>
      <a class="text-link" href="{{ eridu.url | relative_url }}">Read article →</a>
    </article>
    {% endif %}
  </div>
</section>

{% assign tablets = site.posts | where: "url", "/discover/before-books-clay-tablets/" | first %}
{% assign cuneiform_guide = site.posts | where: "url", "/discover/how-cuneiform-writing-works/" | first %}
<section class="discover-section" id="writing">
  <div class="section-heading">
    <p class="eyebrow">02 / WRITING & KNOWLEDGE</p>
    <h2>Writing, records and the cuneiform script</h2>
    <p>Discover how writing emerged, how scribes used clay tablets and how the cuneiform system worked.</p>
  </div>
  <div class="discover-grid">
    {% if tablets %}
    <article class="discover-card">
      <span class="card-index">THE ORIGINS OF WRITING</span>
      <h3><a href="{{ tablets.url | relative_url }}">{{ tablets.title }}</a></h3>
      <p>{{ tablets.description }}</p>
      <a class="text-link" href="{{ tablets.url | relative_url }}">Read article →</a>
    </article>
    {% endif %}
    {% if cuneiform_guide %}
    <article class="discover-card">
      <span class="card-index">HOW THE SCRIPT WORKS</span>
      <h3><a href="{{ cuneiform_guide.url | relative_url }}">{{ cuneiform_guide.title }}</a></h3>
      <p>{{ cuneiform_guide.description }}</p>
      <a class="text-link" href="{{ cuneiform_guide.url | relative_url }}">Read article →</a>
    </article>
    {% endif %}
  </div>
</section>

{% assign gilgamesh = site.posts | where: "url", "/discover/gilgamesh-humanitys-first-great-hero/" | first %}
{% assign sumerian_gods = site.posts | where: "url", "/discover/gods-of-ancient-sumer/" | first %}
<section class="discover-section" id="stories">
  <div class="section-heading">
    <p class="eyebrow">03 / GODS, MYTHS & LITERATURE</p>
    <h2>Ancient beliefs and enduring stories</h2>
    <p>Meet the gods worshipped in Sumer and explore some of the best-known stories preserved in Mesopotamian literature.</p>
  </div>
  <div class="discover-grid">
    {% if gilgamesh %}
    <article class="discover-card">
      <span class="card-index">ANCIENT LITERATURE</span>
      <h3><a href="{{ gilgamesh.url | relative_url }}">{{ gilgamesh.title }}</a></h3>
      <p>{{ gilgamesh.description }}</p>
      <a class="text-link" href="{{ gilgamesh.url | relative_url }}">Read article →</a>
    </article>
    {% endif %}
    {% if sumerian_gods %}
    <article class="discover-card">
      <span class="card-index">SUMERIAN RELIGION</span>
      <h3><a href="{{ sumerian_gods.url | relative_url }}">{{ sumerian_gods.title }}</a></h3>
      <p>{{ sumerian_gods.description }}</p>
      <a class="text-link" href="{{ sumerian_gods.url | relative_url }}">Read article →</a>
    </article>
    {% endif %}
  </div>
</section>

{% assign daily_life = site.posts | where: "url", "/discover/daily-life-in-ancient-sumer/" | first %}
{% assign ur_history = site.posts | where: "url", "/discover/royal-game-of-ur/" | first %}
<section class="discover-section" id="daily-life">
  <div class="section-heading">
    <p class="eyebrow">04 / DAILY LIFE & CULTURE</p>
    <h2>Everyday life in ancient Sumer</h2>
    <p>Look beyond palaces and monuments to explore homes, work, recreation and the routines of ordinary people.</p>
  </div>
  <div class="discover-grid">
    {% if daily_life %}
    <article class="discover-card">
      <span class="card-index">DAILY LIFE & SOCIETY</span>
      <h3><a href="{{ daily_life.url | relative_url }}">{{ daily_life.title }}</a></h3>
      <p>{{ daily_life.description }}</p>
      <a class="text-link" href="{{ daily_life.url | relative_url }}">Read article →</a>
    </article>
    {% endif %}
    {% if ur_history %}
    <article class="discover-card">
      <span class="card-index">GAMES & ARCHAEOLOGY</span>
      <h3><a href="{{ ur_history.url | relative_url }}">{{ ur_history.title }}</a></h3>
      <p>{{ ur_history.description }}</p>
      <a class="text-link" href="{{ ur_history.url | relative_url }}">Read article →</a>
    </article>
    {% endif %}
  </div>
</section>

{% assign trade = site.posts | where: "url", "/discover/mesopotamian-trade-and-economy/" | first %}
<section class="discover-section" id="economy">
  <div class="section-heading">
    <p class="eyebrow">05 / TRADE & ECONOMY</p>
    <h2>Resources, exchange and distant connections</h2>
    <p>Explore the goods, routes and economic relationships that linked Mesopotamian communities to distant regions.</p>
  </div>
  <div class="discover-grid">
    {% if trade %}
    <article class="discover-card">
      <span class="card-index">TRADE & ECONOMIC LIFE</span>
      <h3><a href="{{ trade.url | relative_url }}">{{ trade.title }}</a></h3>
      <p>{{ trade.description }}</p>
      <a class="text-link" href="{{ trade.url | relative_url }}">Read article →</a>
    </article>
    {% endif %}
  </div>
</section>

{% assign king_list = site.posts | where: "url", "/discover/sumerian-king-list/" | first %}
{% assign city_government = site.posts | where: "url", "/discover/how-sumerian-cities-were-governed/" | first %}
{% assign hammurabi = site.posts | where: "url", "/discover/hammurabis-laws-explained/" | first %}
<section class="discover-section" id="law">
  <div class="section-heading">
    <p class="eyebrow">06 / LAW, POWER & SOCIETY</p>
    <h2>Government, rulers and written laws</h2>
    <p>Explore political authority, city government and written law collections—and what they reveal about ancient society.</p>
  </div>
  <div class="discover-grid">
    {% if king_list %}
    <article class="discover-card">
      <span class="card-index">KINGS & POLITICAL HISTORY</span>
      <h3><a href="{{ king_list.url | relative_url }}">{{ king_list.title }}</a></h3>
      <p>{{ king_list.description }}</p>
      <a class="text-link" href="{{ king_list.url | relative_url }}">Read article →</a>
    </article>
    {% endif %}
    {% if city_government %}
    <article class="discover-card">
      <span class="card-index">CITY-STATES & GOVERNMENT</span>
      <h3><a href="{{ city_government.url | relative_url }}">{{ city_government.title }}</a></h3>
      <p>{{ city_government.description }}</p>
      <a class="text-link" href="{{ city_government.url | relative_url }}">Read article →</a>
    </article>
    {% endif %}
    {% if hammurabi %}
    <article class="discover-card">
      <span class="card-index">BABYLONIAN LAW</span>
      <h3><a href="{{ hammurabi.url | relative_url }}">{{ hammurabi.title }}</a></h3>
      <p>{{ hammurabi.description }}</p>
      <a class="text-link" href="{{ hammurabi.url | relative_url }}">Read article →</a>
    </article>
    {% endif %}
  </div>
</section>

<section class="discover-section discover-activities" id="experiences">
  <div class="section-heading">
    <p class="eyebrow">INTERACTIVE EXPERIENCES</p>
    <h2>Explore by taking part</h2>
    <p>These are activities and reconstructions, not articles. Try them after exploring a topic—or jump straight in.</p>
  </div>
  <div class="discover-grid">
    <article class="discover-card explore-feature-card">
      <span class="card-index">INTERACTIVE GAME</span>
      <h3>The Royal Game of Ur</h3>
      <p>Try an ancient board game and explore what surviving evidence can tell us about how it was played.</p>
      <a class="text-link" href="{{ '/experience/royal-game-of-ur/' | relative_url }}">Play the game →</a>
    </article>
    <article class="discover-card explore-feature-card">
      <span class="card-index">INTERACTIVE RECONSTRUCTION</span>
      <h3>A Day in Ancient Sumer</h3>
      <p>Explore a reconstructed day in a Sumerian city through the perspectives of different people and their work.</p>
      <a class="text-link" href="{{ '/experience/day-in-sumer/' | relative_url }}">Explore the experience →</a>
    </article>
    <article class="discover-card explore-feature-card">
      <span class="card-index">NAME ACTIVITY</span>
      <h3>Write Your Name in Cuneiform</h3>
      <p>Explore visual associations between modern letter sequences and documented Sumerian syllabic readings.</p>
      <a class="text-link" href="{{ '/experience/name-in-cuneiform/' | relative_url }}">Create sign associations →</a>
    </article>
    <article class="discover-card explore-feature-card">
      <span class="card-index">SIGN CHALLENGE</span>
      <h3>Read the Signs</h3>
      <p>Test your understanding of a short sequence of documented Sumerian sign values.</p>
      <a class="text-link" href="{{ '/experience/' | relative_url }}#challenge">Try the sign challenge →</a>
    </article>
  </div>
</section>

<section class="discover-section discover-tools" id="tools">
  <div class="section-heading">
    <p class="eyebrow">TOOLS</p>
    <h2>Look up and explore cuneiform</h2>
    <p>Use this reference tool to look up documented sign readings. It does not translate sentences or analyze grammar.</p>
  </div>
  <div class="discover-grid">
    <article class="discover-card explore-feature-card">
      <span class="card-index">SUMERIAN SIGN LOOKUP</span>
      <h3>Cuneiform Transliteration Converter</h3>
      <p>Enter a Sumerian transliteration to find the cuneiform signs associated with documented readings in the site's dataset.</p>
      <a class="text-link" href="{{ '/transliterator/' | relative_url }}">Open the converter →</a>
    </article>
  </div>
</section>

<section class="discover-note">
  <p class="eyebrow">KEEP EXPLORING</p>
  <h2>Prefer a guided route?</h2>
  <p>Learning paths bring related subjects together in a suggested order. Interactive experiences let you explore by taking part.</p>
  <div class="explore-next-links">
    <a class="text-link" href="{{ '/learn/' | relative_url }}">Explore Learning Paths →</a>
    <a class="text-link" href="{{ '/experience/' | relative_url }}">View all Experiences →</a>
  </div>
</section>

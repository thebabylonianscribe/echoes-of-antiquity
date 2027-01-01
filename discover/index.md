---
layout: default
title: Articles & Topics
description: Browse accessible articles about ancient Mesopotamia, early civilizations, cuneiform writing, mythology, daily life and society.
permalink: /discover/
---

<section class="page-heading">
  <p class="eyebrow">THE ARTICLE LIBRARY</p>
  <h1>Explore the Ancient<br><em>World.</em></h1>
  <p class="hero-copy">
    A clear starting point for discovering Mesopotamia and the people, writing,
    beliefs and societies of the ancient world. Begin with a suggested article
    or browse the four subjects below.
  </p>
</section>

<section class="discover-section" id="start-here">
  <div class="section-heading">
    <p class="eyebrow">NEW TO THE SUBJECT?</p>
    <h2>Start here</h2>
    <p>Three introductory reads to help you build a foundation before exploring individual topics.</p>
  </div>
  <div class="discover-grid">
    {% assign mesopotamia = site.posts | where: "url", "/discover/ancient-mesopotamia/" | first %}
    {% assign sumer = site.posts | where: "url", "/discover/sumerian-civilization/" | first %}
    {% assign tablets = site.posts | where: "url", "/discover/before-books-clay-tablets/" | first %}
    {% if mesopotamia %}
    <article class="discover-card">
      <span class="card-index">01 / THE REGION</span>
      <h3><a href="{{ mesopotamia.url | relative_url }}">{{ mesopotamia.title }}</a></h3>
      <p>{{ mesopotamia.description }}</p>
      <a class="text-link" href="{{ mesopotamia.url | relative_url }}">Start reading →</a>
    </article>
    {% endif %}
    {% if sumer %}
    <article class="discover-card">
      <span class="card-index">02 / A FIRST CIVILIZATION</span>
      <h3><a href="{{ sumer.url | relative_url }}">{{ sumer.title }}</a></h3>
      <p>{{ sumer.description }}</p>
      <a class="text-link" href="{{ sumer.url | relative_url }}">Start reading →</a>
    </article>
    {% endif %}
    {% if tablets %}
    <article class="discover-card">
      <span class="card-index">03 / THE FIRST WRITING</span>
      <h3><a href="{{ tablets.url | relative_url }}">{{ tablets.title }}</a></h3>
      <p>{{ tablets.description }}</p>
      <a class="text-link" href="{{ tablets.url | relative_url }}">Start reading →</a>
    </article>
    {% endif %}
  </div>
</section>

<section class="home-tablets discover-start" aria-labelledby="browse-subjects-title">
  <div class="section-heading">
    <p class="eyebrow">BROWSE THE LIBRARY</p>
    <h2 id="browse-subjects-title">Choose a subject</h2>
    <p>Every article belongs to one of four broad areas. Select a subject to jump to its reading list.</p>
  </div>
  <div class="home-tablet-grid">
    <a class="home-clay-tablet" href="#civilizations">
      <span class="tablet-sign" aria-hidden="true">𒆠</span>
      <span class="tablet-label">01 / PLACES & PEOPLE</span>
      <strong>Mesopotamia & Early Civilizations</strong>
      <span class="tablet-link">View 3 articles →</span>
    </a>
    <a class="home-clay-tablet" href="#writing">
      <span class="tablet-sign" aria-hidden="true">𒁹</span>
      <span class="tablet-label">02 / WRITING & KNOWLEDGE</span>
      <strong>Writing & Knowledge</strong>
      <span class="tablet-link">View 2 articles →</span>
    </a>
    <a class="home-clay-tablet" href="#stories">
      <span class="tablet-sign" aria-hidden="true">𒀭</span>
      <span class="tablet-label">03 / BELIEFS & STORIES</span>
      <strong>Gods, Myths & Literature</strong>
      <span class="tablet-link">View 2 articles →</span>
    </a>
    <a class="home-clay-tablet" href="#society">
      <span class="tablet-sign" aria-hidden="true">𒂍</span>
      <span class="tablet-label">04 / PEOPLE & SOCIETY</span>
      <strong>Life, Society & Power</strong>
      <span class="tablet-link">View 6 articles →</span>
    </a>
  </div>
</section>

{% assign eridu = site.posts | where: "url", "/discover/eridu-city-of-enki/" | first %}
<section class="discover-section" id="civilizations">
  <div class="section-heading">
    <p class="eyebrow">01 / MESOPOTAMIA & EARLY CIVILIZATIONS</p>
    <h2>Places, peoples and the first cities</h2>
    <p>Understand the region, the emergence of urban life and the communities that shaped early Mesopotamian history.</p>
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
      <span class="card-index">ANCIENT CITY</span>
      <h3><a href="{{ eridu.url | relative_url }}">{{ eridu.title }}</a></h3>
      <p>{{ eridu.description }}</p>
      <a class="text-link" href="{{ eridu.url | relative_url }}">Read article →</a>
    </article>
    {% endif %}
  </div>
</section>

<section class="discover-section" id="writing">
  <div class="section-heading">
    <p class="eyebrow">02 / WRITING & KNOWLEDGE</p>
    <h2>How writing changed the ancient world</h2>
    <p>Explore the first clay-tablet records, the cuneiform script and the work of ancient scribes.</p>
  </div>
  <div class="discover-grid">
    {% if tablets %}
    <article class="discover-card">
      <span class="card-index">ORIGINS OF WRITING</span>
      <h3><a href="{{ tablets.url | relative_url }}">{{ tablets.title }}</a></h3>
      <p>{{ tablets.description }}</p>
      <a class="text-link" href="{{ tablets.url | relative_url }}">Read article →</a>
    </article>
    {% endif %}
    {% assign cuneiform_guide = site.posts | where: "url", "/discover/how-cuneiform-writing-works/" | first %}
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

<section class="discover-section" id="stories">
  <div class="section-heading">
    <p class="eyebrow">03 / GODS, MYTHS & LITERATURE</p>
    <h2>Ancient beliefs and enduring stories</h2>
    <p>Meet Mesopotamian deities and discover literary traditions that have survived for thousands of years.</p>
  </div>
  <div class="discover-grid">
    {% assign sumerian_gods = site.posts | where: "url", "/discover/gods-of-ancient-sumer/" | first %}
    {% assign gilgamesh = site.posts | where: "url", "/discover/gilgamesh-humanitys-first-great-hero/" | first %}
    {% if sumerian_gods %}
    <article class="discover-card">
      <span class="card-index">SUMERIAN RELIGION</span>
      <h3><a href="{{ sumerian_gods.url | relative_url }}">{{ sumerian_gods.title }}</a></h3>
      <p>{{ sumerian_gods.description }}</p>
      <a class="text-link" href="{{ sumerian_gods.url | relative_url }}">Read article →</a>
    </article>
    {% endif %}
    {% if gilgamesh %}
    <article class="discover-card">
      <span class="card-index">ANCIENT LITERATURE</span>
      <h3><a href="{{ gilgamesh.url | relative_url }}">{{ gilgamesh.title }}</a></h3>
      <p>{{ gilgamesh.description }}</p>
      <a class="text-link" href="{{ gilgamesh.url | relative_url }}">Read article →</a>
    </article>
    {% endif %}
  </div>
</section>

<section class="discover-section" id="society">
  <div class="section-heading">
    <p class="eyebrow">04 / LIFE, SOCIETY & POWER</p>
    <h2>How people lived and organized their world</h2>
    <p>Explore everyday routines, political authority, economic life, law and recreation in ancient Mesopotamia.</p>
  </div>
  <div class="discover-grid">
    {% assign daily_life = site.posts | where: "url", "/discover/daily-life-in-ancient-sumer/" | first %}
    {% assign city_government = site.posts | where: "url", "/discover/how-sumerian-cities-were-governed/" | first %}
    {% assign king_list = site.posts | where: "url", "/discover/sumerian-king-list/" | first %}
    {% assign trade = site.posts | where: "url", "/discover/mesopotamian-trade-and-economy/" | first %}
    {% assign hammurabi = site.posts | where: "url", "/discover/hammurabis-laws-explained/" | first %}
    {% assign ur_history = site.posts | where: "url", "/discover/the-royal-game-of-ur/" | first %}
    {% if daily_life %}
    <article class="discover-card">
      <span class="card-index">EVERYDAY LIFE</span>
      <h3><a href="{{ daily_life.url | relative_url }}">{{ daily_life.title }}</a></h3>
      <p>{{ daily_life.description }}</p>
      <a class="text-link" href="{{ daily_life.url | relative_url }}">Read article →</a>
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
    {% if king_list %}
    <article class="discover-card">
      <span class="card-index">KINGS & POLITICAL HISTORY</span>
      <h3><a href="{{ king_list.url | relative_url }}">{{ king_list.title }}</a></h3>
      <p>{{ king_list.description }}</p>
      <a class="text-link" href="{{ king_list.url | relative_url }}">Read article →</a>
    </article>
    {% endif %}
    {% if trade %}
    <article class="discover-card">
      <span class="card-index">TRADE & ECONOMY</span>
      <h3><a href="{{ trade.url | relative_url }}">{{ trade.title }}</a></h3>
      <p>{{ trade.description }}</p>
      <a class="text-link" href="{{ trade.url | relative_url }}">Read article →</a>
    </article>
    {% endif %}
    {% if hammurabi %}
    <article class="discover-card">
      <span class="card-index">LAW & BABYLON</span>
      <h3><a href="{{ hammurabi.url | relative_url }}">{{ hammurabi.title }}</a></h3>
      <p>{{ hammurabi.description }}</p>
      <a class="text-link" href="{{ hammurabi.url | relative_url }}">Read article →</a>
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

<section class="discover-note">
  <p class="eyebrow">EXPLORE IN OTHER WAYS</p>
  <h2>Ready to go beyond reading?</h2>
  <p>Keep the article library focused on reading. Use the dedicated areas for guided study, interactive activities and cuneiform reference.</p>
  <div class="explore-next-links">
    <a class="text-link" href="{{ '/learn/' | relative_url }}">Learning Paths — study step by step →</a>
    <a class="text-link" href="{{ '/experience/' | relative_url }}">Experiences — explore interactively →</a>
    <a class="text-link" href="{{ '/transliterator/' | relative_url }}">Cuneiform Converter — look up signs →</a>
  </div>
</section>

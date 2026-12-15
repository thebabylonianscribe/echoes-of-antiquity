---
layout: default
title: Explore
description: Explore ancient civilizations, writing systems, myths, literature and everyday life in the ancient world.
permalink: /discover/
---

<section class="page-heading">
  <p class="eyebrow">EXPLORE THE ANCIENT WORLD</p>
  <h1>Find answers. Discover the past.</h1>
  <p class="hero-copy">
    Find clear introductions to the people, ideas, inventions and everyday experiences
    that shaped the earliest civilizations.
  </p>
</section>

<section class="discover-section">
  <div class="section-heading">
    <p class="eyebrow">01 / CIVILIZATIONS</p>
    <h2>People, cities and empires</h2>
    <p>Discover the societies that built the ancient world, from their first cities to their lasting legacies.</p>
  </div>

  <div class="discover-grid">
    {% assign civilization_articles = site.categories.discover | where_exp: "article", "article.tags contains 'civilizations'" | sort: "date" | reverse %}
    {% for article in civilization_articles %}
      <article class="discover-card">
        <span class="card-index">CIVILIZATIONS</span>
        <h3><a href="{{ article.url | relative_url }}">{{ article.title }}</a></h3>
        <p>{{ article.description }}</p>
        <a class="text-link" href="{{ article.url | relative_url }}">Read the article →</a>
      </article>
    {% endfor %}
  </div>
</section>

<section class="discover-section">
  <div class="section-heading">
    <p class="eyebrow">02 / WRITING & KNOWLEDGE</p>
    <h2>Ideas that changed the world</h2>
    <p>Explore the origins of writing, record keeping, learning and knowledge.</p>
  </div>

  <div class="discover-grid">
    {% assign writing_articles = site.categories.discover | where_exp: "article", "article.tags contains 'writing'" | sort: "date" | reverse %}
    {% for article in writing_articles %}
      <article class="discover-card">
        <span class="card-index">WRITING & KNOWLEDGE</span>
        <h3><a href="{{ article.url | relative_url }}">{{ article.title }}</a></h3>
        <p>{{ article.description }}</p>
        <a class="text-link" href="{{ article.url | relative_url }}">Read the article →</a>
      </article>
    {% endfor %}
  </div>
</section>

<section class="discover-section">
  <div class="section-heading">
    <p class="eyebrow">03 / MYTHS & LITERATURE</p>
    <h2>Stories that survived millennia</h2>
    <p>Meet ancient heroes, explore legendary journeys and discover the literature preserved on clay tablets.</p>
  </div>

  <div class="discover-grid">
    {% assign myth_articles = site.categories.discover | where_exp: "article", "article.tags contains 'myths'" | sort: "date" | reverse %}
    {% for article in myth_articles %}
      <article class="discover-card">
        <span class="card-index">MYTHS & LITERATURE</span>
        <h3><a href="{{ article.url | relative_url }}">{{ article.title }}</a></h3>
        <p>{{ article.description }}</p>
        <a class="text-link" href="{{ article.url | relative_url }}">Read the article →</a>
      </article>
    {% endfor %}
  </div>
</section>

<section class="discover-section">
  <div class="section-heading">
    <p class="eyebrow">04 / DAILY LIFE & GAMES</p>
    <h2>Life beyond the monuments</h2>
    <p>Discover how people worked, played, traded and spent their everyday lives.</p>
  </div>

  <div class="discover-grid">
    {% assign daily_articles = site.categories.discover | where_exp: "article", "article.tags contains 'daily-life'" | sort: "date" | reverse %}
    {% for article in daily_articles %}
      <article class="discover-card">
        <span class="card-index">DAILY LIFE & GAMES</span>
        <h3><a href="{{ article.url | relative_url }}">{{ article.title }}</a></h3>
        <p>{{ article.description }}</p>
        <a class="text-link" href="{{ article.url | relative_url }}">Read the article →</a>
      </article>
    {% endfor %}
  </div>
</section>

<section class="discover-note">
  <p class="eyebrow">A GROWING COLLECTION</p>
  <h2>There is always more to discover.</h2>
  <p>Our collection will continue to grow, exploring ancient civilizations across different regions and periods.</p>
</section>

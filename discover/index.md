---
layout: default
title: Discover
description: Explore stories, discoveries and everyday life in the ancient world.
permalink: /discover/
---

<section class="page-heading">
  <p class="eyebrow">DISCOVER THE ANCIENT WORLD</p>
  <h1>Stories from the past.</h1>
  <p class="hero-copy">
    Explore the people, ideas, inventions and everyday experiences
    that shaped the earliest civilizations.
  </p>
</section>

<section class="discover-grid">
  {% assign articles = site.categories.discover | sort: "date" | reverse %}

  {% for article in articles %}
    <article class="discover-card">
      <span class="card-index">
        {{ forloop.index | prepend: "0" | slice: -2, 2 }} / ARTICLE
      </span>

      <h2>
        <a href="{{ article.url | relative_url }}">
          {{ article.title }}
        </a>
      </h2>

      <p>{{ article.description }}</p>

      <a class="text-link" href="{{ article.url | relative_url }}">
        Read the article →
      </a>
    </article>
  {% endfor %}
</section>

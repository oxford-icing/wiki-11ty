---
title: 'Articles (A-Z)'
layout: 'layouts/default.html'
eleventyNavigation:
  key: 'Articles'
  parent: 'Home'
---

<ul data-article-list="true">
{%- for article in collections.article -%}
  <li data-article-list="true">
      <a href="{{ article.url }}">{{ article.data.title }}</a><br>
  </li>
{%- endfor -%}
</ul>

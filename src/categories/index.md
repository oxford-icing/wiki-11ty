---
title: 'Categories (A-Z)'
layout: 'layouts/default.html'
eleventyNavigation:
  key: 'Categories'
  parent: 'Home'
---

<ul data-article-list="true">
{%- for category in collections.category | reverse -%}
  <li data-article-list="true">
      <a href="{{ category.url }}">{{ category.data.title }}</a><br>
  </li>
{%- endfor -%}
</ul>

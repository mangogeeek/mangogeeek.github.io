---
layout: page
title: Topics
permalink: /topics/
---
{% assign tags = site.tags | sort %}
{% for tag in tags %}
<section class="topic" id="{{ tag[0] | slugify }}">
<h2>{{ tag[0] }}</h2>
<ul class="plain">
{% for post in tag[1] %}<li><a href="{{ post.url | relative_url }}">{{ post.title }}</a> <time datetime="{{ post.date | date: '%Y-%m-%d' }}">{{ post.date | date: '%-d %B %Y' }}</time></li>
{% endfor %}</ul>
</section>
{% endfor %}
{% assign other = site.posts | where_exp: "p", "p.tags.size == 0" %}
{% if other.size > 0 %}
<section class="topic" id="other">
<h2>Other</h2>
<ul class="plain">
{% for post in other %}<li><a href="{{ post.url | relative_url }}">{{ post.title }}</a> <time datetime="{{ post.date | date: '%Y-%m-%d' }}">{{ post.date | date: '%-d %B %Y' }}</time></li>
{% endfor %}</ul>
</section>
{% endif %}

---
layout: page
title: Map
eleventyNavigation:
  key: Map
  order: 3
---
{% from 'card-link.njk' import cardLink %}
{% from 'page-link.njk' import pageLink %}

This page is the map of maps. Each map represents a general type of topic that regroups several posts I wrote. They are compiled in a bottom-up approach by finding the common themes in what I've already written rather than in a top-down fashion where I try to guess what I'll be writing about.

Ideally, my goal is to provide as much guidance and context as possible. Unfortunately, that's a pretty time-consuming endeavor. So in the meantime, maps are simply categorized lists of posts alongside a general description of their common themes.

<!-- They contain a broad explanation of said topic as well as a short description of each post and how they may relate to one another. -->

Click on the following link to learn more about the underlying philosophy behind maps.

<div>
{{ pageLink(collections.all | getByURL('/maps/why/'), title = 'Why Maps?') }}
</div>

To get an idea of the unifying theme and guiding philosophy behind the blog, you can read more about universal agency below.

<div>
{{ pageLink(collections.all | getByURL('/about/universal-agency/')) }}
</div>

## Maps

These pages are works in progress. I may update and change them as my writings expand and evolve.

<div>
{{ pageLink(collections.all | getByURL('/maps/harmonious-dissent/')) }}
{{ pageLink(collections.all | getByURL('/maps/belief-doubt-and-spirituality/')) }}
{{ pageLink(collections.all | getByURL('/maps/inner-work-responsibility-and-growth/')) }}
{{ pageLink(collections.all | getByURL('/maps/semantic-squabbles/')) }}
</div>

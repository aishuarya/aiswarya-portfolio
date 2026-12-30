---
title: How to publish a post on this site
category: This site
date: 2026-12-29
summary: A sample that shows what a post looks like here. It is a draft, so the live site leaves it out.
tags: [sample]
draft: true
---

Every post on this site is one Markdown file. Add the file and build the site. The card, the full page, the search, the sitemap and the feed all pick it up.

## Create the file

Put it in `frontend/content/posts/`. The file name becomes the address, so `load-test-an-api.md` is published at `/posts/load-test-an-api`.

## Describe it at the top

```yaml
---
title: Load test an API before release
category: Performance testing
date: 2027-01-15
summary: One or two sentences for the card and for search results.
tags: [gatling, performance]
---
```

`category` can be any words you like. Each new category gets its own filter button on the posts page.

## Write

Use normal Markdown: headings, lists, links, images, tables and code blocks. Each `##` heading becomes a step in the contents list and on the card.

| Extra line | What it does |
| --- | --- |
| `cover: /post-images/name.png` | Shows a picture on the card instead of the steps |
| `draft: true` | Shows the post while you work, and leaves it out of the live site |
| `url: https://…` | Lists something you published elsewhere under Articles, and links to it |

## Add pictures

Put the files in `frontend/public/`. Pictures on lines next to each other become a swipeable row:

![KitchenMate start screen](/project-images/kitchenmate-1.webp)
![KitchenMate suggesting two recipes](/project-images/kitchenmate-2.webp)
![KitchenMate recipes opened](/project-images/kitchenmate-3.webp)

## Publish

Remove `draft: true` and build the site.

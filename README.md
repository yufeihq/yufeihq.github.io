# Personal website

A plain personal site with a blog, built with [Astro](https://astro.build) and hosted on GitHub Pages.

## Publishing

This copy is already configured for the GitHub Pages user site `https://yufeihq.github.io`
(repository `yufeihq/yufeihq.github.io`).

1. Use the public GitHub repo `yufeihq/yufeihq.github.io` (create it if it does not exist).
2. Push the contents of this folder to the repo's `main` branch. The repo currently contains only a
   README, so this first push replaces it.
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Every push to `main` then rebuilds and publishes the site at `https://yufeihq.github.io` within a couple of minutes. The "Last updated" date in the footer is the date of your latest push. If the GitHub username ever changes, update `site` in `astro.config.mjs` and the links in `src/site.config.ts` as well.

## Where things are

| To change… | Edit |
|---|---|
| Name, tagline, About text, e-mail, links, photo | `src/site.config.ts` |
| Papers, projects, presentations | `src/content/research.yaml` (one entry each; the file explains the fields) |
| Blog posts | `src/content/blog/` — one Markdown file per post |
| CV | `src/content/cv.yaml` — see [CV](#cv) |
| Which effects run, what can be copied, which crawlers are welcome | the switches at the end of `src/site.config.ts` |
| Colours, sizes, spacing | `src/styles/global.css` |

This copy has no portrait yet, so the header shows the template's empty photo box. If you add one, put a square crop in `public/` and set `photo` in `src/site.config.ts` to its path (for example `/photo.jpg`).

## Writing a post

Add `src/content/blog/my-post.md`; the file name becomes the address (`/blog/my-post/`).

```markdown
---
title: My post title
date: 2026-10-21
summary: Optional one-line description (used in the RSS feed and link previews).
draft: true      # optional — drafts are left out of the published site
---

Post body in Markdown. Math: $E = mc^2$ inline, or $$ ... $$ on its own lines.
```

Images can sit next to the post and be referenced as `![alt](./figure.png)`.
The repository is public, so a draft is hidden from the site but still readable on GitHub — keep private drafts outside the repo.

## Icons

Links in `site.config.ts` that have an `icon` are shown as that icon: `icon: 'code'` uses `src/icons/code.svg`. The icons are plain SVG files placed directly in the page — no icon font.

To use a different icon, save an SVG into `src/icons/` and refer to it by its file name. For it to follow the text colour (and dark mode), its shapes should use `fill="currentColor"` or `stroke="currentColor"` rather than a fixed colour. A company's own logo can be downloaded from its brand page and used the same way.

## CV

The CV page lives at `/cv/` and is **hidden by default**: it is not built into the public site, and "CV" does not appear in the bar at the top.

- **Write it.** Copy `src/content/cv.example.yaml` to `src/content/cv.yaml` and edit the copy. Publications and presentations are filled in from `research.yaml`.
- **Look at it.** Run `npm run dev` and open `http://localhost:4321/cv/`. "Print / save as PDF" on that page gives you a PDF.
- **Keep it private.** `cv.yaml` is listed in `.gitignore`, so git does not upload it. Because the repository is public, a committed file can be read by anyone, published page or not.
- **Publish it.** Delete the `src/content/cv.yaml` line from `.gitignore`, set `cv.published: true` in `src/site.config.ts`, commit and push. `cv.searchable` decides whether search engines may list the page.

## Crawlers, scraping and copying

A public web page can always be read by a program that behaves like a browser; nothing makes scraping impossible. What the site does:

- **`robots.txt`** asks AI-training and data-harvesting crawlers to stay out, by name (list: `src/data/ai-crawlers.txt`; replace it with a newer copy now and then).
- **Page tags** repeat the request: `noai`, `noimageai`, `noarchive`, and a text-and-data-mining reservation.
- **Your e-mail address** is shown as `you [at] example [dot] com` — text, not a link.
- **No sitemap**, and the RSS feed carries titles and summaries only.
- **Images** cannot be dragged out of the page or saved from the right-click menu (`protect.images`).
- **Text** can be made unselectable (`protect.text`, off by default: it also stops well-meaning readers from copying a paper title or your address).
- `crawlers.searchEngines: false` keeps the site off Google and Bing as well.

The last three only discourage a visitor working by hand. Crawlers that ignore the requests can only be turned away by a service in front of the site (for example Cloudflare with a custom domain); GitHub Pages cannot block visitors.

## Previewing on your own computer (optional)

Requires Node.js 22 or newer.

```sh
npm install
npm run dev       # http://localhost:4321 — live reload; drafts and the CV are visible
npm run build     # the published version, into dist/
```

## Layout

```
src/
  site.config.ts      everything about you, and all switches
  content/            research.yaml, cv.example.yaml, blog/*.md
  pages/              main page, blog index, post, CV, RSS feed, robots.txt
  layouts/Base.astro  the shell of every page: top bar, footer
  components/         one research entry; an icon
  lib/                small helpers: dates, posts, CV loading, typographic touches
  scripts/            what runs in the browser: background network, name scramble, light/dark
  styles/global.css   all styling
  fonts/              the typeface (a trimmed Source Serif 4)
  icons/              SVG icons for links
  data/               crawler names for robots.txt
public/               photo, favicon
.github/workflows/    deploys to GitHub Pages on every push
```

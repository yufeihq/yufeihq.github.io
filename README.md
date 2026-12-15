# USERNAME.github.io

Source of my personal website and blog — **<https://USERNAME.github.io>**

A small static site: one page about me and my research, and a blog. It is built with [Astro](https://astro.build) and published to GitHub Pages on every push.

## Design

- **Plain on purpose.** One column of text, one typeface, no colour.
- **Self-contained.** Nothing is loaded from other servers: no analytics, no trackers, no cookies, no font or script CDNs. The typeface is a trimmed copy of Source Serif 4 served from the site itself.
- **Content apart from layout.** Research entries live in one YAML file, posts in Markdown, and everything about me in a single config file; adding something never means touching a template.
- **Made for reading.** Real small capitals and old-style figures, balanced headings, math (KaTeX), highlighted code, footnotes, an RSS feed, and a print stylesheet.
- **Light and dark**, chosen by the reader. A faint network in the background reacts to the cursor; all motion is skipped for readers who ask for reduced motion.

## Structure

```
src/
  site.config.ts      everything about me, and all switches
  content/            research.yaml, blog/*.md
  pages/              main page, blog, RSS feed, robots.txt
  layouts/            the shell of every page
  components/  lib/   small building blocks and helpers
  scripts/            what runs in the browser
  styles/  fonts/  icons/
docs/maintaining.md   how the site is kept up to date
```

## Running it

Requires Node.js 22 or newer.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # the published version, into dist/
```

## Use

The writing, images and other content of this site are mine and are not offered for reuse, including as training data for machine-learning systems (see [`robots.txt`](src/pages/robots.txt.ts)). The code is published for reference.

Third-party material: the typeface is derived from [Source Serif 4](https://github.com/adobe-fonts/source-serif) (© Adobe, SIL Open Font License 1.1 — see [`src/fonts`](src/fonts)); the list of crawler names comes from [ai.robots.txt](https://github.com/ai-robots-txt/ai.robots.txt) (MIT License).


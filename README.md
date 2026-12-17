# Jiayue1030.github.io

Personal site with project demos. Built with [Astro](https://astro.build), deployed to GitHub Pages by `.github/workflows/deploy.yml`.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static files in dist/
```

## Add a project

1. Add an entry to `src/projects.ts` (`status: "soon"` shows a card without a link).
2. When the repo is public, set `status: "live"` and add `src/pages/projects/<slug>.md` (copy `dobby-log.md`).
3. Static demos go in `public/demos/<slug>/` and are linked from the page's `demo:` field.

## Rules

- Made-up data only in demos. No work data, names, clients or screenshots.
- No API keys in the site. Demos are static or run fully in the browser.

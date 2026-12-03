# Svyatoslav Varnitskyy's portfolio

A responsive portfolio built with React, TypeScript, Vite, and Mantine.

## Getting started

Use the Node version in `.nvmrc`, then install dependencies and start the development server:

```sh
nvm use
npm install
npm run dev
```

Open the local URL printed by Vite. The app uses `/Projects/` as its base path for GitHub Pages.

## GitHub Pages

In the repository's **Settings → Pages**, set **Source** to **GitHub Actions**. The deploy workflow publishes to GitHub Pages when changes reach `master`.

## Checks

```sh
npm test          # Type checking, formatting, linting, unit tests, and production build
npm run vitest    # Unit tests only
npm run build     # Production build in dist/
npm run preview   # Preview the production build locally
```

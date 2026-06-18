# Scripti Landing Page

A standalone, self-contained build of the Scripti marketing landing page. This repo contains **only** the landing page: no app code, no backend, no accounts, no API keys, no analytics, no customer data.

## What it is

The real Scripti landing page (hero, how-it-works, social proof, objection handling, pricing, FAQ, and CTAs) reproduced as a single static React page so it can run, build, and deploy on its own.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
```

Stack: React 18 + Vite + Tailwind CSS v4. Fonts: Instrument Serif, Manrope, DM Mono.

## Project structure

```
index.html              page shell + fonts
src/main.jsx            entry point
src/index.css           brand tokens, theme, animations
src/pages/Home.jsx      the full landing page
src/components/PricingGrid.jsx   static pricing section
```

## Notes for anyone working on this repo

- This is a deliberately isolated copy. It does not connect to any Scripti backend, auth, or analytics, and it holds no secrets.
- Two sections differ from the production site so the repo stays self-contained:
  - The scroll-driven product demo section is omitted.
  - The pricing grid is a static version, and the prices shown are illustrative placeholders, not live Scripti pricing.
- The hero product mockup, copy, brand colours, and layout match the live site.

## Redesign brief

Refresh and modernise this landing page while keeping the warm editorial brand (cream background, coral and orange accents, Instrument Serif display type). You can rework layout, hierarchy, spacing, and sections freely. Keep it a single self-contained static site that builds with `npm run build`.

# Zenvo Studio website

Multipage marketing site for Zenvo Studio, built with [Astro](https://astro.build). Theme: "Dark Mountains" — a night sky with twinkling stars, parallax mountain ranges and a lilac horizon.

Palette: `#0f1218` · `#1e2332` · `#373e57` · `#67698c` · `#b8a2c6`
Fonts: Big Shoulders Display (headings), Jost (body) via Google Fonts.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: hero, services, process, selected work, products, FAQ, contact |
| `/services` | Services overview |
| `/services/social-media-marketing` | Service detail |
| `/services/website-development` | Service detail |
| `/services/app-development` | Service detail |
| `/work` | Work grid with filters |
| `/products` | CodeUnpack and FinCalcPrime |
| `/about` | Story, values, process, FAQ |
| `/contact` | Contact details and enquiry form |
| `404` | Not-found page |

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview  # serve the build
```

## Edit content

Almost all text lives in `src/data/site.ts` — services, work, products, FAQs, values, email and Instagram handle. Pages in `src/pages/` assemble components from `src/components/`.

- Mountains are drawn at build time from `src/lib/ridge.ts` (change seeds to reshape them).
- Client-side effects (stars, parallax, process trail, reveal, magnetic buttons, work filter, form) are in `src/scripts/main.ts`.
- Styles: `src/styles/global.css` and `src/styles/pages.css`.

## Before going live

- The work projects are placeholder concepts — replace them with real case studies in `src/data/site.ts`.
- The contact form only validates and shows a message. Connect it to a form service (Formspree, Netlify Forms, Web3Forms) or your own API in `src/scripts/main.ts`.
- Set your real domain in `astro.config.mjs` (`site`).

## Deploy

The build is fully static, so it works on Netlify, Vercel, Cloudflare Pages or GitHub Pages. Build command `npm run build`, output folder `dist`.

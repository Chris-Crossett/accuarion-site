# Accuarion — Company Website

Single-page app for **accuarion.com**, the parent company of ArcaERP, ArcaTrust, ArcaTax and ArcaCore.

- **Stack:** React 18, Vite, Tailwind CSS, React Router (BrowserRouter)
- **Hosted:** GitHub Pages + Cloudflare DNS
- **Cost:** $0/mo

## Routes

- `/` — Home (hero, positioning, products)
- `/about` — Founder story & approach to AI
- `/products` — Product index
- `/products/arcaerp` — ArcaERP (live)
- `/products/arcatrust` — ArcaTrust (pre-launch, waitlist)
- `/products/arcatax` — ArcaTax (experimental; local-first plugin for Forms 1040, 1120-S and 1065)
- `/products/arcacore` — ArcaCore (early development; deliberately generic, see the note at the top of `src/pages/ArcaCore.jsx`)
- `/contact` — Email + LinkedIn

The build writes a real HTML file for every page (`scripts/prerender.mjs`), with its content, title and description from `src/seo.js`, plus `404.html` and `sitemap.xml`.

## Dev

```bash
npm install
npm run dev
```

Visit http://localhost:5173.

## Build

```bash
npm run build
```

Outputs to `dist/`.

## Deploy

Push to `main`. GitHub Actions builds and publishes to GitHub Pages.

## Custom domain

`public/CNAME` contains `accuarion.com`. After first deploy:

1. In the GitHub repo → Settings → Pages: confirm custom domain is `accuarion.com` and Enforce HTTPS is on.
2. In Cloudflare DNS for `accuarion.com`:
   - `A` record `@` → `185.199.108.153`
   - `A` record `@` → `185.199.109.153`
   - `A` record `@` → `185.199.110.153`
   - `A` record `@` → `185.199.111.153`
   - `CNAME` record `www` → `<your-github-username>.github.io`
3. Cloudflare SSL/TLS mode: **Full** (not strict — GitHub Pages serves its own cert).

## Content edits

All copy lives in `src/pages/`. Change words, keep the components. Headlines use the `hl-*` classes from `index.css`.

## Design tokens

- **Colors:** `tailwind.config.js` → `theme.extend.colors` (obsidian, spectrum, amber, ink)
- **Fonts:** Fraunces (display), Inter Tight (body), JetBrains Mono (eyebrows/labels)
- **Motion:** `aurora`, `fade-up`, `ticker` keyframes in `tailwind.config.js`

## Aesthetic direction

Editorial-tech: dark obsidian background, slow-animating aurora gradients, Fraunces serif headlines with italic gradient accents, mono eyebrow labels. Bold AI-forward feel without the purple-gradient-on-white cliché.

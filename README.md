# Suryansh Thakur — The Builder's Atlas

[![Live site](https://img.shields.io/badge/Live%20site-Open%20now-E9A13B?style=flat-square)](https://beingcrazyasalways.github.io/Suryansh-Portfolio/) [![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE) ![Last commit](https://img.shields.io/github/last-commit/beingcrazyasalways/Suryansh-Portfolio?style=flat-square)

A playable portfolio for **Suryansh Thakur** — front-end developer, AI-automation builder and cyber-security graduate based in Delhi NCR. Instead of a static CV page, the site is a map: explore zones, visit workshops, collect stamps and badges, and talk to **Shiv AI**, an animated virtual twin who answers questions about Suryansh's work in English and Japanese.

**Live:** https://beingcrazyasalways.github.io/Suryansh-Portfolio/

## Highlights

- **3D project globe hero** — "Real Work, In Orbit": 13 real projects as screenshot tiles on a draggable CSS-3D sphere (34 tiles on desktop). Drag to spin, tap a tile to dive into the live project. No WebGL, no libraries — pure CSS 3D transforms + vanilla JS, with a reduced-motion fallback.
- **Shiv AI** — animated companion on the homepage and a standalone app page (`shiv.html`): sprite-animation engine, Suryansh's own recorded voice with lip-sync, a scripted knowledge base of verified facts, and a hiring flow (call / WhatsApp / email). Repo: [shiv-ai](https://github.com/beingcrazyasalways/shiv-ai).
- **10 live workshops** — working front-end demos (AI assistant, SEO/GEO audit toolkit, phishing trainer, CRM dashboard, SOC log triage, a 3D endless-runner game and more), each in its own repository with a live GitHub Pages demo.
- **Client work** — ASN Finserv, a 15-page finance & loans website with EMI calculator, eligibility checker, booking flow and admin panel.
- **Fully bilingual** — English / 日本語 throughout: 608 i18n keys per language at exact parity, per-language meta/OG tags and JSON-LD (Person + FAQPage), `?lang=ja` deep links.
- **Dual themes** — "Midnight Atlas" dark (default) and "Daylight Atlas" light, persisted per visitor.
- **Game layer** — Press Start intro, explorer HUD (zones/workshops progress), 8 unlockable badges, VISITED stamps, keyboard shortcuts. All content remains plain HTML underneath: the site works with JS off.

## Tech

Static HTML/CSS/vanilla JavaScript on GitHub Pages. No frameworks, no build step, no tracking. Strict CSP (`script-src 'self'`), responsive from 360 px to ultrawide, `prefers-reduced-motion` respected.

Key files: `index.html` (Basecamp + zones), `globe.js` / `globe.css` (3D hero), `i18n.js` (EN/JA dictionaries + runtime), `main.js` (game layer), `shiv.html` (Shiv AI app), `hire-me.html`, `certificates.html`, `sitemap.xml`, `robots.txt`.

## Engineering notes

- The globe is a CSS-3D sphere: tiles are positioned with `rotateY/rotateX/translateZ` per ring, back-face culled by opacity, with depth shading computed per frame — chosen over WebGL for instant load and battery friendliness.
- Canonical IDs (zone names, badge IDs, workshop slugs) stay in English in `localStorage`; only display text localises, so language switching can never corrupt progress.
- Shiv's answers come from a rule-based knowledge base of verified CV facts first; a Gemini proxy fallback handles open questions, and sensitive topics (salary figures, personal documents) are deflected by design.
- Every project tile on the globe is a real screenshot of the live demo — the portfolio shows working software, not mock-ups.

## Licence

MIT — see [LICENSE](LICENSE). Shiv's voice recordings, likeness and character artwork are © Suryansh Thakur and not licensed for reuse.

## Contact

- Portfolio: https://beingcrazyasalways.github.io/Suryansh-Portfolio/
- LinkedIn: https://www.linkedin.com/in/suryanshthakur1811
- Email: suryanshthakurwk@gmail.com

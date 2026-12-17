# Suryansh Thakur — Portfolio v6 "The Builder's Atlas"

Playable portfolio: explore 8 zones, visit 10 workshops, collect stamps and badges. Dark "Midnight Atlas" by default, light "Daylight Atlas" alternate (◐ Theme in nav, persisted as `atlas-theme`). Bilingual English/Japanese (EN | 日本語 switcher in nav, persisted as `atlas-lang`; `?lang=ja` / `?lang=en` overrides).

## Files
- `index.html` — Basecamp + Zones 01–08 + Trailhead Café, Person/FAQPage/WebSite JSON-LD (EN + JA, swapped by `i18n.js`)
- `style.css?v=8` — dual-theme variables, responsive (360→2560+), reduced-motion, Japanese font fallbacks
- `i18n.js?v=8` — `window.AtlasI18n` runtime + EN/JA dictionaries (531 keys), meta/OG/Twitter + JSON-LD swap, hreflang-aware
- `main.js?v=7` — game layer: Press Start, HUD, badges, toasts, filters, shortcuts (dynamic strings via `AtlasI18n.t`)
- `hero.js?v=7` — Three.js thin-line ridge + compass rings + ember sun (drag to orbit)
- `theme-init.js?v=7` — pre-paint theme + language (`?lang=` → `atlas-lang` → browser language → English)
- `certificates.html`, `hire-me.html` — Atlas-styled subpages (bilingual, hreflang alternates)
- `sitemap.xml` (with `xhtml:link` hreflang alternates), `robots.txt`, `resume.pdf`, `assets/profile-v3.jpg`

## Notes
- All content is plain HTML; the game is a layer on top (works with JS off, in English).
- Canonical game IDs (zone names, badge IDs, workshop slugs) stay in English in localStorage; only display text localizes.
- Inspection Post scores (SEO 95 / GEO 91) reflect the bilingual release: hreflang + per-language JSON-LD removed the former single-locale deduction.
- Demos are honest front-end demos with sample data.
- Live: https://beingcrazyasalways.github.io/Suryansh-Portfolio/

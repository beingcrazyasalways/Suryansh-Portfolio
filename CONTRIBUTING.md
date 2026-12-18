# Contributing to The Builder's Atlas

Suryansh Thakur's playable portfolio. Contributions that keep it fast,
honest and bilingual are welcome.

## Ground rules

- **Honest content only.** Every claim on the site (metrics, projects,
  experience) must be verifiable. Demo projects are labelled as demos.
- **EN/JA parity.** Every user-facing string lives in `i18n.js` with both
  English and Japanese entries. A PR that adds a key in one language only
  will be asked to complete the pair. Keep the key counts equal.
- **No salary figures.** Shiv (the on-site assistant) never states a salary
  figure; he deflects to discussing expectations in conversation. Do not
  add figures anywhere.
- **CSP-safe.** The site ships a strict Content-Security-Policy. No inline
  event handlers, no `eval`, no external scripts. DOM + CSSOM only.
- **Performance and motion.** Respect `prefers-reduced-motion`, keep the
  hero smooth on mid-range phones, and check 390 / 768 / 1024 / 1280 px
  widths — no horizontal scrolling at any size.

## Running locally

Any static server works, e.g. `python3 -m http.server`. Test: both themes,
both languages, keyboard navigation, the globe (drag, tap a tile, Esc),
and the Shiv chat.

## Pull requests

One change per PR; include before/after screenshots for visual work and
note which widths/themes/languages you checked.

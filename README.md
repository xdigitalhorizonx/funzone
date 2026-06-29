# FunZone USA — Reno

Static marketing website for **FunZone USA**, a family arcade, indoor mini-golf,
and birthday-party venue inside Meadowood Mall in Reno (Grand Opening 2026).

## Contents

- [`home-v2/`](home-v2/) — the homepage (`home-v2` design iteration)
  - `index.html` — page markup (SEO `<head>`, JSON-LD: AmusementPark + FAQPage)
  - `styles.css` — all styles
  - `app.js` — nav state, mobile menu, scroll reveals, Konami "FREE PLAY" easter egg
  - `assets/` — images, icons, favicons, Open Graph image
  - `_preview/` — design preview screenshots (desktop / tablet / mobile / hero)
  - `SUMMARY.md` — design notes and the pre-publish TODO list

## Viewing locally

It's a static site — no build step. Serve the folder with any static server:

```bash
cd home-v2
python3 -m http.server 8000
# then open http://localhost:8000
```

## Pre-publish notes

The site ships with deliberate, clearly-marked placeholders (phone number,
hours, confirmed open date, real venue photos, party pricing, map embed). See
[`home-v2/SUMMARY.md`](home-v2/SUMMARY.md) for the full list before going live.

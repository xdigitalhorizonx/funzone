# FunZone USA — Reno

Static marketing website for **FunZone USA**, a family arcade, indoor mini-golf,
and birthday-party venue inside Meadowood Mall in Reno (Grand Opening 2026).

Deployed on Vercel as a zero-config static site — the site files live at the
repository root so the domain root serves `index.html` directly.

## Structure

- `index.html` — page markup (SEO `<head>`, JSON-LD: AmusementPark + FAQPage)
- `styles.css` — all styles
- `app.js` — nav state, mobile menu, scroll reveals, Konami "FREE PLAY" easter egg
- `assets/` — images, icons, favicons, Open Graph image
- `design/` — non-deployed design notes
  - `SUMMARY.md` — design rationale and the pre-publish TODO list
  - `preview/` — design preview screenshots (desktop / tablet / mobile / hero)

## Viewing locally

It's a static site — no build step. Serve the repository root with any static
server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Pre-publish notes

The site ships with deliberate, clearly-marked placeholders (phone number,
hours, confirmed open date, real venue photos, party pricing, map embed). See
[`design/SUMMARY.md`](design/SUMMARY.md) for the full list before going live.

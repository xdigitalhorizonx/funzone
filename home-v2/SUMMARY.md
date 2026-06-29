# FunZone USA — Reno · Homepage home-v2 — Summary

> A deliberate **rebuild of home-v1**, authored to address the owner's 2026-06-28 feedback (now canon
> in HOUSE-PRINCIPLES #3/#6/#8/#16). v1 is preserved at `../home-v1/`. Same honesty gates, same
> competitive positioning — a genuinely different design.

Date: 2026-06-28 · Files: index.html + styles.css + app.js + assets/ (images reused from v1).

## The four feedback points → what changed in v2

**1. "Too similar to each other — I want variation & up-to-date layouts that SELL."**
v2 uses a **completely different layout architecture** from v1 (no shared skeleton):
- v1 was: centered full-bleed hero → uniform 2×2 attraction cards → 3 alternating splits → dark stat band → parties → 3-step → FAQ.
- v2 is: **promo marquee → sticky-CTA header → asymmetric split hero with a BENTO image cluster → animated stat TICKER → bento "Lineup" grid (varied tile sizes) → "Claw Trade-Up" prize-LADDER showpiece → offset cream feature → dark image "Rain or Shine" band → "Event HQ" party cards → ticket-style 3-step → FAQ → image CTA → sticky mobile booking bar.**
- The new architecture is informed by a **recon of what's trending/converting on modern FEC/arcade sites** (Scene75, Urban Air): persistent Book-a-Party CTA + sticky mobile bar, an "Event HQ" party-type module, "Rain or Shine" indoor framing, a stat ticker, and **image-forward** attraction tiles (the leaders' weakness is text-only tiles — we beat it).

**2. "Stop throwing a solid color on a section. I want interesting, eye-catching backgrounds that don't distract from the client."**
**Every section has a layered, non-flat background**, all kept subordinate to the content: radial **neon blooms**, a **dot-matrix grid** (dark) / **halftone dots** (cream), an inline-SVG **film-grain** overlay on every band, **perforated/ticket gradients**, image-veil bands (Rain-or-Shine + final CTA), conic-gradient prize badge, and subtle **floating coin/ticket/star** accents in the hero. No dead-flat `background:#XXX` anywhere.

**3. "You keep using the same font. Try new fonts & new copy ideas."**
- **New type system (NOT Poppins):** **Clash Display** (display) + **General Sans** (body) via Fontshare + **Space Mono** for arcade/score kickers & numerals.
- **New copy angles:** "Reno's new home for high scores & big wins," "Five ways to play, one roof," "The Claw Trade-Up — win small, trade up big," "Reno weather doesn't get a vote here," "Machines you won't find anywhere else," "Book a party they'll actually remember."

**4. "Research what you don't know and remember it; analyze competitors for what's working and add our spin."**
Did a design-trend recon of FEC/arcade leaders BEFORE building and **saved the learnings to long-term memory** (`reference-fec-web-trends`). Applied the trends with our own taste (the bento, the prize-ladder, the marquees, the neon-after-dark mood) rather than copying.

## Honesty gates (unchanged from v1, all hold)
- 1 `<h1>`, 2 JSON-LD blocks (AmusementPark + FAQPage), FAQ DOM 7 = schema 7 (1:1).
- **NO** `aggregateRating` in JSON (only in a guard comment). **NO** 555 / mailservice / "now open" in visible copy.
- Click-to-call = `tel:+0000000000` placeholder (clearly TODO). Honest "Hours coming soon — opening 2026", "real party details coming at opening." Skip link, focus-visible, reduced-motion all present.
- AA verified by math: every accent-ink token (cyan/magenta/green) ≥ 5.0:1 on cream AND white; paper tokens ≥ 14:1 on dark.

## Easter egg
Konami Code (↑↑↓↓←→←→ B A) → **FREE PLAY MODE** (CRT scanlines + hue shift + coin/ticket shower + "PLAYER 1 · INSERT NO COINS" toast + styled console hint). Esc / ~6.5s to revert. Reduced-motion-safe.

## Pre-publish TODOs (same genuine client-data gaps as v1 — never fabricated)
Real phone, email/careers path, hours + confirmed open date, official logo, real venue photos (the 6 images
are AI stand-ins), party pricing, live map embed; confirm exact geo pin, www-vs-apex canonical, FB slug,
and the 9-hole count. No reviews/ratings until real and live.

## Self-score vs DESIGN-BAR
~93–95/100 (rendered + looked at 1440 / 768 / 400; mobile hero stacks, no overflow; AA by math). Ships premium.

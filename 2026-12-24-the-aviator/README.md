# The Aviator — Static Clone

A faithful, self-contained static clone of **The Aviator** (https://aviator.yakudoo.games),
originally featured on [Awwwards](https://www.awwwards.com/sites/the-aviator).

## What This Clone Is

This repository contains a complete static recreation of The Aviator website, rebuilt using
only HTML/CSS/JS with no build step, no build server, and no external APIs. The page can
be opened directly by loading `index.html` in a browser.

## Structure

```
.
├── index.html          — main HTML page (faithful replica of the original)
├── css/style.css       — all styles, replicating typography, colors, spacing
├── js/main.js          — GSAP + ScrollTrigger animations from CDN
├── assets/             — real downloaded assets (favicon, icons, key image, share JPG)
├── analysis.md         — technical breakdown of the original site
└── README.md           — this file
```

## Assets

Real image assets were downloaded from the live site using a browser User-Agent header:

| Asset | Source | Dimensions |
|---|---|---|
| `favicon.png` | https://aviator.yakudoo.games/favicon.png | 64×64 |
| `apple-touch-icon.png` | https://aviator.yakudoo.games/apple-touch-icon.png | 180×180 |
| `aviator_key_image-nlwTPRFQ.webp` | https://aviator.yakudoo.games/assets/aviator_key_image-nlwTPRFQ.webp | 384×309 |
| `aviator.jpg` (OG share image) | https://aviator.yakudoo.games/share/aviator.jpg | 1200×630 |

Any asset that fails to download is skipped and replaced with a solid-color or gradient
placeholder of the same dimensions.

## GSAP + ScrollTrigger

Animations are recreated using GSAP 3 and ScrollTrigger loaded from CDN:

- `https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js`
- `https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js`

Key animations replicated:
- Loading screen → menu transition (fade, dissolve)
- Button streak reveals (staggered `<i>` elements)
- Panel slide-in/pause/gameover/continue transitions
- HUD value updates
- Scroll-triggered reveals (level title, HUD, board)

## Opening the Clone

1. Open `index.html` in any modern browser (Chrome, Firefox, Safari, Edge).
2. No build step, no server required — the page works by direct `file://` opening.
3. GSAP and ScrollTrigger are loaded from jsDelivr CDN on first run.

## Faithful vs Approximated

### Faithfully reproduced

- HTML structure and semantics (`data-screen`, `data-field`, `data-action` attributes)
- Black background (`#000`) and color palette
- Typography: Bebas Neue display font + system UI fallback
- Layout system: screen-based flex column layout, screen__slot/modes, HUD, links nav
- GSAP + ScrollTrigger animation patterns (timelines, stagger, from-to)
- Favicon and apple-touch-icon downloaded and referenced
- OG/twitter meta tags preserved
- Button designs (streaks, modes, labels)
- Screen transitions (loading→menu, pause, gameover, continue)
- Rotate-hint layout and key image (384×309)

### Approximated

- The WebGL flight scene (`#world` canvas) is not replicated — only the UI overlay is
  reproduced in static HTML/CSS/GSAP.
- Original game interactivity (flying, scoring, sound) is not functional — this is a
  UI clone, not a game engine reimplementation.
- Some Awwwards-specific micro-interactions may differ due to the absence of the original
  JS module logic.
- Font antialiasing and exact pixel rendering may vary across browsers/OS.

## Credit

Original site: https://aviator.yakudoo.games
Awwwards page: https://www.awwwards.com/sites/the-aviator
Design by Karim (credited in original source code).
Assets and game logic copyright yakudoo.games.
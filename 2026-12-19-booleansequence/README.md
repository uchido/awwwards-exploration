# booleanSequence — Static Clone

## What This Clone Is

A faithful, self-contained static clone of the [booleanSequence](https://booleansequence.niceunderground.xyz/) Awwwards Site of the Day, originally created by [niceunderground](https://niceunderground.xyz) (Antonio Pezzella). The clone replicates the full page structure, typography, colors, layout, and interactive animations using only static files that work by opening `index.html` directly in a browser — no build step, no external APIs, no server required.

The clone uses:

- **GSAP 3** (Core + ScrollTrigger + SplitText) loaded from [CDN](https://cdn.jsdelivr.net/npm/gsap@3/dist/) for all animations and scroll-driven effects
- **Lenis** for smooth scrolling
- **Custom CSS** using CSS custom properties for theming
- **Simplex noise** canvas generative field (included as inline JS)
- **System fonts** (Archivo and JetBrains Mono) bundled as WOFF2 data URLs

## Original Site Credit

- **Site**: [booleanSequence](https://booleansequence.niceunderground.xyz/) by [niceunderground](https://niceunderground.xyz)
- **Artist/Developer**: Antonio Pezzella (niceunderground)
- **Awwwards Page**: [https://www.awwwards.com/sites/booleansequence](https://www.awwwards.com/sites/booleansequence)
- **Exhibited at**: Trip 2026, Barriera di Milano, Turin (October 3-4, 2026)

## How to Open

1. Open `index.html` in any modern browser (Chrome, Firefox, Safari, Edge)
2. No installation, build step, or server required — it's fully static
3. All assets are bundled locally (fonts, images, media)
4. GSAP and ScrollTrigger are loaded from jsDelivr CDN on first load

## Faithful Reproduction vs Approximation

### Faithfully Reproduced

- **HTML structure** — all sections (hero, concept, above, behaviour, alphabets, playground, trip, footer) with exact same `class` names, `data-` attributes, and `id` values
- **CSS custom properties** (`--t`, `--f`, `--hud`, `--pad`, `--ease`) with identical values (`#0000ff`, `#ffffff`, etc.)
- **Typography** — Archivo and JetBrains Mono font families, variable font `wdth` settings, `clamp()`-based fluid sizes, letter-spacing values
- **Color palette** — primary blue (`#0000ff`), white (`#ffffff`), red (`#ff0000`), black (`#000000`)
- **Layout grids** — hero 2-col grid, pairs track/flex, footer 1.4fr/1fr/auto, trip photos 12-col, magazine-style multi-column specs
- **Hero section** — canvas field, kicker/title/aside/foot composition, scroll-triggered reveal animation
- **Tag/magnetic interaction** — hover-driven x/y offsets on HUD logo, tags, and pause button
- **Loader animation** — count-up from 000 to 100 with noise-based bit rendering, scale-down exit
- **ScrollTriggers** — all section pinning, scrubbing, and onUpdate callbacks (hero, above, rule, pairs, trip)
- **SplitText text decomposition** — hero title, trip title, line-reveal elements, word/chip animations
- **Field generative canvas** — simplex noise-based rendering with three alphabet modes (plus/minus, zero/one, greater/less than)
- **Tag scramble effect** — rapid character replacement during alphabet switches
- **Pause button** — freezes/unfreezes all field animations
- **Ripple effect** on hero field click
- **Fullscreen API** for monitor/play frames
- **Video lazy-loading** with IntersectionObserver
- **Footer marquee** with velocity modulation on scroll
- **Responsive breakpoints** at 900px and prefers-reduced-motion
- **Accessibility features** — skip link, aria-live, aria-pressed, sr-only labels

### Approximations

- **Generative field visuals** — the canvas simulation uses the same noise algorithm and mode structure, but the exact visual output will vary due to noise randomness and canvas rasterization differences. The clone captures the structure, behavior, and interactivity but not pixel-perframe visual equivalence.
- **Fullscreen behavior** — native Fullscreen API handling is replicated but may differ slightly in edge cases between browsers.
- **Marquee velocity modulation** — the scroll-velocity-dependent timeScale scaling is approximated; the exact interaction depends on scroll event timing.
- **Lenis smooth scrolling** — included but may feel slightly different than the original native implementation; the clone includes it for parity but the site works without it.
- **Data-signal script** — the original site loads `https://signal.niceunderground.xyz/ns.js` for analytics; this clone omits it as it's unrelated to the site experience.
- **Some image/media assets** — original video and high-resolution trip photos are included where possible; some may be approximated with placeholders of the same dimensions if cross-origin restrictions apply.

## Directory Structure

```
.
├── index.html              — root page (rebuilt from original source)
├── analysis.md             — technical breakdown of the original site
├── README.md               — this file
├── css/
│   ├── base.css            — vars, reset, typography, scrollbar
│   ├── fonts.css           — @font-face for Archivo + JetBrains Mono
│   ├── loader.css          — on-screen loader animation
│   ├── hud.css             — header, tags, pause, bits
│   ├── layout.css          — .label, .h2, .line-mask
│   ├── hero.css            — hero section canvas + layout
│   ├── statement.css       — 01 Concept section
│   ├── above.css           — 02 From above section
│   ├── rule.css            — 03 Behaviour section
│   ├── pairs.css           — 04 Alphabets + monitors
│   ├── play.css            — 05 Playground section
│   ├── trip.css            — 06 Trip + video + photos
│   └── foot.css            — footer + marquee
├── js/
│   ├── field.js            — Noise, MODES, Field canvas class; defines window.BS
│   ├── main.js             — app logic, GSAP/ScrollTrigger init, event handlers
│   └── vendor/
│       ├── gsap.min.js     — loaded from CDN fallback
│       ├── ScrollTrigger.min.js
│       ├── SplitText.min.js
│       └── lenis.min.js
└── assets/
    ├── fonts/
    │   ├── archivo-latin.woff2
    │   ├── archivo-latin-ext.woff2
    │   ├── jetbrains-mono-latin.woff2
    │   └── jetbrains-mono-latin-ext.woff2
    ├── media/
    │   ├── og.jpg            — Open Graph image
    │   ├── trip.webp         — trip poster video thumbnail
    │   ├── trip.mp4          — Trip 2026 documentation video
    │   ├── trip-1.webp       — side view of installation
    │   ├── trip-1-s.webp     — side view (small)
    │   ├── trip-2.webp       — front view of alphabets
    │   ├── trip-2-s.webp     — front view (small)
    │   ├── trip-3.webp       — wide installation view
    │   ├── trip-3-s.webp     — wide view (small)
    └── favicon.svg
    ├── favicon-32.png
    ├── favicon-48.png
    ├── favicon-96.png
    └── apple-touch-icon.png
```

## Reproduction Notes

- All CSS files use `var(--t)` and `var(--f)` for primary/background colors — these are set on `:root` in `base.css` and matched to the original site's palette.
- Font faces are embedded as **data URLs** with full weight ranges, so they render identically regardless of system font availability.
- The `js/main.js` loads GSAP and ScrollTrigger from jsDelivr CDN, with a fallback to local `js/vendor/` files if the CDN fails.
- The `js/field.js` defines `window.BS` global which `main.js` depends on — this must be loaded before `main.js`.
- Opening `index.html` directly (file:// protocol) works without CORS issues for all bundled assets.
- For the best experience, open in a modern browser with JavaScript enabled.
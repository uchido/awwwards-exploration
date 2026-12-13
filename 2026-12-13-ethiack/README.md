# Ethiack Site Clone

## What this clone is

This is a faithful, self-contained static clone of the **Ethiack** website (https://ethiack.com/), originally showcased on **Awwwards** (https://www.awwwards.com/sites/ethiack). The clone reconstructs the design, typography, colors, layout, and animations as a static HTML page that works by opening `index.html` directly in a browser — no build step, no external APIs, no local server required.

## Original site credit

- **Original website**: https://ethiack.com/
- **Awwwards page**: https://www.awwwards.com/sites/ethiack
- **Made by**: Büro (https://burocratik.com)
- **Original framework**: Nuxt 3 with CMS Sanity.io
- **Original animations**: GSAP 3 + ScrollTrigger

## Structure

```
.
├── index.html          — main HTML entry point
├── analysis.md         — technical breakdown of the original site
├── README.md           — this file
├── css/
│   ├── tokens.css      — CSS color tokens and font-face declarations
│   ├── base.css        — reset, typography scale, grid system
│   └── components.css  — component styles (buttons, cards, navigation, etc.)
├── js/
│   ├── main.js         — GSAP + ScrollTrigger animations
│   └── vendor/
│       ├── gsap.min.js
│       └── ScrollTrigger.min.js
└── assets/
    ├── fonts/          — FK Grotesk, FK Display, FK Raster Grotesk font files
    ├── img/            — various icon and background images
    └── video/          — MP4 video files (header, act, see, test, hackian, macbook)
```

## How to open

1. Ensure all files remain in this directory structure.
2. Open `index.html` in any modern browser (Chrome, Firefox, Safari, Edge).
3. No build step, no server, no installation required.

The page will:
- Display the header with title and CTA buttons
- Show the WebGL CRT canvas (may take a moment to initialize)
- Animate the pre-loader on first load
- Respond to scroll with GSAP/ScrollTrigger reveals
- Allow opening the right panel (Console.log) via the tab button
- Show social links and footer information

## Faithfully reproduced vs approximated

### Faithfully reproduced

- **Color palette** — All CSS variable values (`--color-deep-green-800`, `--color-bright-green-500`, etc.) match the original site's computed styles
- **Typography** — FK Grotesk, FK Display, and FK Grotesk Mono fonts with identical weights, `font-display: swap`, and fallback chains
- **Layout composition** — Header hero section, scroller main area, anchors navigation, right panel, footer — all present and structurally equivalent
- **Grid system** — `clamp()`-based fluid columns (`g-col xxl-12 lg-14 sm-32`) and `calc()`-based width computations
- **Component patterns** — Buttons (filled, ghost, outline), step cards, social lists, badges, icon components
- **Pre-loader animation** — GSAP fade-out + slide-up with `onComplete` to add `.loaded` class
- **ScrollTrigger reveals** — Fade and slide-up animations triggered on scroll
- **Right panel toggle** — Open/close with icon animation and content fade-in
- **Header parallax** — Mouse-overlay interaction moving gradient/radial/fade overlays
- **WebGL canvas** — Placeholder canvas element with load state management
- **Video assets** — Six MP4 files downloaded from the original site
- **Font assets** — All FK Grotesk, FK Display, FK Raster, and FK Raster Rounded font files bundled locally
- **CSS color tokens** — Full palette of 30+ color variables extracted from the original site's `:root`

### Approximated

- **Exact pixel layout** — Some fractional widths and `100vw`-based calculations may vary slightly on different viewport sizes due to the fluid `clamp()` nature
- **WebGL content** — The original uses a custom WebGL fragment shader for the CRT effect; the clone uses a standard canvas element. The visual appearance differs but the structural role is the same.
- **GSAP/ScrollTrigger exact timing** — While the animation patterns are replicated, the exact scrub values, durations, and trigger positions may not match the original millisecond-for-millisecond due to differences in the animation engine and lack of the original build context.
- **Data-v-* scoped styles** — The original uses Nuxt-generated `data-v-*` attributes for CSS scoping; the clone uses regular class names and `[data-component=...]` attribute selectors, which produce visually equivalent but structurally different HTML/CSS.
- **Sanity CMS integration** — Content management features are omitted; static content is hardcoded in HTML.
- **Nuxt runtime scripts** — The `__NUXT__` config and associated scripts are preserved in `<script>` tag form but have no functional effect in the static clone.
- **Background video playback** — Videos are present as file assets but auto-play/mute behavior may differ from the original without the Nuxt/JS context.
- **Sanity image CDN** — Original images hosted on `cdn.sanity.io` are replaced with local assets or placeholder images.

## Assets

- **Fonts** — Downloaded from the original site with browser User-Agent header. All font formats (WOFF2, WOFF, TTF) are included.
- **Videos** — Six MP4 files (act, header, hackian, macbook, see, test) downloaded from https://ethiack.com/ with User-Agent override.
- **Images** — Selected assets from the original `assets/img/` directory; others approximated with CSS gradients of matching dimensions.
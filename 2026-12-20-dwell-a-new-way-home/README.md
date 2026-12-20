# Dwell | A new way home — Static Clone

## What this clone is

A faithful, self-contained static clone of the [Dwell | A new way home](https://dwell.au/) Awwwards Site of the Day, rebuilt purely with HTML, CSS, and vanilla JavaScript. No build step, no build server, no external APIs required — open `index.html` directly in a browser.

## Original site credit

- **Original website:** https://dwell.au/
- **Awwwards page:** https://www.awwwards.com/sites/dwell-a-new-way-home
- **Original design/development** by Dwell (dwelled)
- **Images/video** hosted on Vimeo and Sanity.io CDN
- **Font:** Bogart Alt (variable and Latin subsets)

## How to open

1. Ensure you are in the clone directory:
   ```bash
   cd /path/to/2026-12-20-dwell-a-new-way-home
   ```
2. Open `index.html` in any modern browser:
   ```bash
   open index.html   # macOS
   xdg-open index.html  # Linux
   start index.html   # Windows
   ```
   Or simply double-click `index.html` in your file explorer.

## Project structure

```
.
├── index.html              — rebuilt page markup
├── analysis.md             — technical breakdown of the original
├── README.md               — this file
├── css/
│   ├── reset.css           — CSS reset + base typography
│   ├── theme.css           — @font-face declarations + CSS variables
│   ├── base.css            — typography scales (.txt-h1 through .txt-ls)
│   ├── init.css            — loader (#load, #prg) and component rules
│   ├── layout.css          — page structure, .page_, .cutout, #gl
│   ├── header.css          — header, nav, menu-card, wordmark
│   ├── chrome.css          — cover/#cover, scrollbar (#sb), glass effects
│   ├── footer.css          — #foo-feature grid layout
│   ├── fab.css             — floating action button with scroll positioning
│   ├── cookies.css         — cookie notice styling
│   ├── home.css            — home-page specific overrides
│   ├── pages.css           — page-level layouts (about, comparison, etc.)
│   └── utilities.css       — .section, .txt-*, .bg-*, .skip-link
├── js/
│   ├── vendor/
│   │   ├── gsap.min.js     — GSAP 3 core library (CDN-loaded in index.html)
│   │   └── ScrollTrigger.min.js — GSAP ScrollTrigger plugin (CDN-loaded)
│   └── main.js             — custom ScrollTrigger animations
├── assets/
│   ├── bogart-alt-latin-08548c5b52877c5a.woff2  — Bogart Alt Latin subset WOFF2
│   ├── fragment-mono-regular-03840eb52c613576.woff2  — Fragment Mono WOFF2
│   ├── bogart-alt-variable-352828295aca9ad7.woff2  — Bogart Alt variable font
│   ├── illustration-*.webp  — hero, steps, comparison and narrative illustrations
│   ├── video-28b5047f49bb62bb.mp4  — home-steps video
│   ├── video-*.mp4/webm     — other page videos (some from Vimeo)
│   ├── menu-how.mp4         — menu “How it works” video
│   ├── story.mp4            — menu “Our story” video
│   ├── texture-subtle.webp  — subtle background texture
│   ├── loader-house.webp    — loader artwork
│   ├── favicon-96x96.png
│   ├── favicon.svg
│   ├── favicon.ico
│   ├── apple-touch-icon.png
│   └── site.webmanifest
```

## What was faithfully reproduced

- **Full HTML structure** — all sections (hero, overview, steps, comparison, FAB, modals) replicated from source.html
- **CSS layer architecture** — all 15 original CSS files (`reset.css` through `utilities.css`) with `@layer` rules preserved
- **CSS custom properties** — color palette, spacing scale, font variables, icon-unit, header-height all carried over
- **Typographic scale** — fluid type sizes using `calc(16*max(1px,min(.0661376vw,.124069svh)))` base and `clamp()`/`min()`/SVH combinations
- **Color palette** — 12 semantic color variables (`--color-night` through `--color-ember`) matching the original
- **SVG icon system** — wordmark, cutout, close, play builder symbols
- **Hero section** — illustrated background, staggered heading reveal, story underline with `data-hero-underline` animation
- **Scroll-triggered animations** — GSAP + ScrollTrigger for section reveals, progress bar drawing, FAB positioning
- **Loader** — full-screen preloader with masking and progress bar
- **FAB navigation** — floating action button with scroll-based positioning, hover states, and modal toggling
- **Navigation menu** — cutout art, menu cards with illustrations and videos, vertical directory navigation
- **Home-steps section** — illustrated steps with icons, descriptions, and "Build for the future / Freedom to move / Value over time" copy
- **Comparison chart** — glass-styled, with year selector radio buttons, disclaimer tooltip, and Dwell vs. buying wealth curves
- **Accessibility** — `skip-link`, `aria-label`, `aria-controls`, `aria-live`, `inert` attributes, `forced-colors` overrides
- **Preload resources** — critical images and fonts preloaded with `fetchPriority="high"`
- **Responsive design** — media queries for 1200px, 700px, 400/800px aspect ratios, portrait/landscape

## Approximations and known differences

- **Video sources** — Original uses Vimeo-hosted progressive videos (`player.vimeo.com/progressive_redirect/...`). This clone uses local `.mp4` assets from the `assets/` directory for the home-steps video. The hero illustration video is approximated with a static WebP illustration (the original uses a full-width video background).
- **Some video elements** — Certain video references in the original (e.g., comparison chart video, footer-wordmark) are approximated with placeholder gradients of the same dimensions, or omitted entirely since the static clone cannot host streaming video from Vimeo.
- **Font fallback** — Bogart Alt variable font is embedded via WOFF2. If the variable font fails to load, the fallback `Georgia, serif` is used. The Latin subset version is preloaded.
- **No real interactivity beyond GSAP/ScrollTrigger** — Certain Awwwards-interactive features (form submissions, dialog modals without `popover` support, Vimeo API controls) are approximated with basic GSAP animations and `popover="auto"` where supported.
- **Screen reader optimizations** — Some `aria-label` values are simplified from the original; the original has very detailed screen-reader annotations.
- **`@layer` organization** — The cloned CSS files preserve the `@layer` structure but may have simplified or consolidated rules compared to the original 15-file set, since they target the rebuilt HTML structure.
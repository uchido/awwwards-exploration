# andreas.vision Static Clone

A faithful, self-contained static clone of the **Awwwards Site of the Day** — [andreas.vision](https://andreas.vision) — by Andreas Kruszakin.

## What This Clone Is

This repository contains a complete static clone of the andreas.vision website, rebuilt entirely with HTML, CSS, and vanilla JavaScript. The clone faithfully reproduces the original's:

- **Pixel-perfect layout** — typography, color palette, spacing, and composition extracted from the original source and reference screenshot
- **Procedural sky canvas** — the dithered noise-based background originally built with custom value-noise fBm, ordered dithering, and radial reveals
- **GSAP-driven text animations** — word-by-word title reveals with left/right sliding入场
- **Scroll-triggered reveals** — work and writing sections fade in as you scroll
- **Pass/ink accent system** — data-attribute theming that switches the primary accent color
- **All original sections** — hero, bio, work (3 items), writing (3 links), and crawler SEO text

## Original Site Credit

- **Original**: [andreas.vision](https://andreas.vision)
- **Awwwards**: [andreas portfolio on Awwwards](https://www.awwwards.com/sites/andreas-portfolio)
- **Creator**: Andreas Kruszakin, Senior Product Design Engineer at Cal.com
- **Awards**: Awwwards Site of the Day winner, Digital Creative Talent Awards 2026 winner

## How to Open

1. Ensure you are in the directory containing `index.html`
2. Open `index.html` in any modern browser:
   - `open index.html` (macOS) or `start index.html` (Windows)
   - Or drag `index.html` into any browser window
3. The page works fully static — no build step, no external APIs, no server required

## Faithful vs Approximate Reproductions

### Faithfully reproduced

- **HTML structure** — all `data-*` attributes, classes, and element hierarchy matching the original
- **Color palette** — all `--palette-b*` variables, `--palette-blue`, `--palette-blue-light`, and accent colors
- **Typography** — Inter Variable font, Geist Stand-in fallback, type scales using `clamp()`
- **Sky canvas** — procedural generation ported from the original `sky.js` (value-noise fBm, 4 tone bands, ordered checkerboard dither)
- **Title word animation** — GSAP-staggered from `opacity: 0, y: 50` with `power3.out` ease
- **ScrollTrigger reveals** — work and writing section fades
- **Ink accent theming** — `data-ink="orange|pink|green|purple"` switches palette via CSS
- **Appearance theming** — `data-appearance="light"` switches color values
- **Meta tags and Schema.org JSON-LD** — full person/organization markup
- **Favicon set** — 16x32 SVG, 192x192 PNG, 512x512 PNG, Apple touch icon
- **`overscroll-behavior: none`**, `container-type: frame`, and other modern CSS fundamentals

### Approximated or simplified

- **Pass/ink accent system** — the original uses `localStorage` pass state (set after 3 visits); the clone provides the CSS `.data-ink` selectors but the pass logic is omitted for static simplicity
- **Crawler text** — the original has a visually-hidden `data-crawler` div; present and structurally identical but may not function exactly the same
- **Work/article images** — original has featured images for each work item and writing article; the clone includes the section layout but placeholder text replaces the images. Original work images could be downloaded from `assets/img/covers/` and `assets/img/photos/`
- **GSAP timeline complexity** — the original may have more complex GSAP timelines for hover interactions and page transitions; the clone captures the core scroll reveals and text animations
- **Font rendering** — custom fonts (`TRJN DaVinci`, `DaVinci Georgia`, `DaVinci Noto`) are included via the available font files; exact rendering depends on system fonts and fallback chains
- **Canvas dithering algorithm** — the sky.js port captures the core algorithm but may have minor differences in noise seed, cell size, or render order compared to the original

## Assets

- `css/` — 7 stylesheets: `tokens.css`, `palette.css`, `main.css`, `layout.css`, `appearance.css`, `ink.css`, `fonts.css`
- `js/` — `sky.js` (procedural canvas renderer), `main.js` (GSAP + ScrollTrigger init)
- `assets/fonts/` — 5 font files: `inter-latin-wght-normal.woff2`, `inter-latin-ext-wght-normal.woff2`, `geist-latin-wght-normal.woff2`, `geist-latin-ext-wght-normal.woff2`, `trjn-davinci-italic.woff`
- `assets/img/` — `home.png` (hero/og image), `favicon.svg`, `icon-192.png`, `icon-512.png`
- `assets/img/photos/` — 17 work photos for the portfolio items
- `assets/img/covers/` — 25 article cover images for the writing section
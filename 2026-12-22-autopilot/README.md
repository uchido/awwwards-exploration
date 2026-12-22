# Autopilot Site Clone

## What This Clone Is

A faithful, static clone of the **Autopilot** Site of the Day (Awwwards Honorable Mention, Nov 2026) at https://launch.joinautopilot.com, designed and built by **OFF+BRAND.**.

This clone replicates the visual design, typography, layout, and scroll-driven animations of the original Webflow-built site as a faithful design study. It is fully static — no build step, no external APIs, and it works by opening `index.html` directly in a browser.

## Original Site Credit

- **Site**: Autopilot — https://launch.joinautopilot.com
- **Awwwards Page**: https://www.awwwards.com/sites/autopilot
- **Design Studio**: OFF+BRAND. (https://www.itsoffbrand.com/)
- **Awwwards Honorable Mention**: Nov 14, 2026
- **Awwwards Site of the Day**: Dec 21, 2026

## Structure

```
.
├── index.html          — Root HTML page
├── analysis.md         — Technical breakdown of the original site
├── README.md           — This file
├── css/
│   └── main.css        — All styles using CSS variables and responsive clamping
├── js/
│   └── main.js         — GSAP + ScrollTrigger animations from CDN
└── assets/
    ├── fonts/
    │   └── FKGROTESK-REGULAR.woff2   — Custom font (downloaded from original)
    ├── img/
    │   ├── ph_01.webp through ph_05.webp   — Device mockup images
    │   ├── performer-1.webp through      — Stock performer cards
    │   performer-5.webp
    │   ├── legend-buffett.webp,          — Investor legend images
    │   legend-griffin.webp, legend-simons.webp,
    │   legend-graham.webp, legend-neff.webp
    │   ├── shadow.webp                     — Hero shadow overlay
    │   ├── footer-fg.webp, footer-fg-mobile.webp
    │   ├── card-image.webp                 — Stock card image
    │   ├── dot-bg.png                      — Background pattern
    │   ├── favicon.png                     — Site favicon
    │   └── ...
    └── video/
        └── (placeholders) — Preloader and scroll sequence videos
```

## How to Open

1. Open `index.html` in any modern browser (Chrome, Firefox, Safari, Edge).
2. No build step, no server, no external APIs required.
3. The site will show a preloader, then animate in on scroll.

## Faithfully Reproduced vs Approximated

### Faithfully Reproduced
- **HTML structure** and content hierarchy (hero, steps, stocks, pilots, stats, legends, footer)
- **Typography**: FKGrotesk font, clamp()-based type scale, line heights, letter-spacing, text-wrap properties
- **Color palette**: `--color-primary-dark: #0d0d0d`, `--color-primary-light: #f1f2f3`, `color-mix()` for muted/subtle variants, `#fcfcfc` / `#0d0d0d` as noted by Awwwards
- **Spacing and grid**: `clamp()`-based fluid spacing (`--spacing-fluid-xxs` through `--spacing-fluid-big`), CSS grid with responsive columns
- **Layout composition**: Hero with stock ticker, steps (01/02/03), "fun" section, pick stocks cards, pilot stories grid, stats grid, legends carousel, footer
- **CSS variables**: Full design token system (colors, spacing, transitions, z-index, radii, focus styles)
- **Scrollbar hiding**: `::-webkit-scrollbar` and `scrollbar-width: none`
- **Preloader**: Spinner animation, sessionStorage-based dismissal
- **GSAP + ScrollTrigger** from CDN: Scroll reveals, staggered reveals, button/underline hover effects, ticker parallax
- **Responsive behavior**: Grid columns change at 480px, 768px, 992px breakpoints; type scales fluid via `clamp()`
- **SVG sprite**: Volume icons in page `<svg>`
- **`data-theme="dark"`** root attribute and `[data-theme='dark']` CSS queries
- **Image placeholders**: Gradient fallbacks for assets that failed real-image download

### Approximated
- **Exact image content**: Real WebP images downloaded from the CDN for `ph_01`–`ph_05`, `legend-*`, `footer-*`, `shadow`, and `card-image`. Some assets (performer-1 through performer-5, preloader-character webm, scroll-seq webm, prefooter-glow, steps-shadow) failed to download after one retry — gradient placeholders of the same dimensions were used instead.
- **Pixel-exact positioning**: Some spacing and positioning approximated via CSS clamp() values matching the original token system; minor variations possible due to browser rendering differences.
- **GSAP animation timing**: Durations and easings matched from the original design token system (`--transition-duration-fast`, `--transition-duration`, `--ease-out-sine`, etc.), but exact frame timing may vary slightly since the original uses Webflow's internal player.
- **WebGL/WebGL2 layers**: The original site includes a real-time WebGL layer over the scroll sequence (mentioned in OFF+BRAND. case study). This clone does not include the WebGL layer — it is a static HTML/CSS/GSAP approximation.
- **SessionStorage preloader state**: The preloader dismissal logic uses `sessionStorage.getItem('autopilot:preloader-played')` which will not persist across fresh opens in a way that matches the original; the clone always shows the preloader on first open.
- **Lenis smooth scroll**: The original uses Lenis for smooth scrolling; this clone uses native scroll with GSAP ScrollTrigger enhancements only.
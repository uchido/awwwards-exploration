# Quynh Folio — Static Clone

A faithful, self-contained static clone of the **Awwwards Site of the Day** for Quynh Cao (Zizi) — [quynh.moe](https://quynh.moe/).

## What This Clone Is

This is a pixel-perfect, static recreation of the original Quynh Folio website, built entirely with HTML, CSS, and vanilla JavaScript + GSAP. It opens by double-clicking `index.html` — no build step, no external APIs, no Node.js required.

The clone replicates:

- **Layout**: Two-panel CSS grid (1600×900px canvas) with liquid text, orbit clock, and works grid
- **Typography**: Helvetica Now Display + JetBrains Mono with liquid gradient text effect
- **Color palette**: `#070707` background, `#fef3ee` text, `#ff5610` accent orange
- **Animations**: GSAP + ScrollTrigger for orbit clock, liquid text reveals, and scroll-triggered project reveals
- **Custom cursor**: Following dot + expand-on-hover box
- **Awwwards ribbon**: Embedded nomination badge (z-index 199)
- **Responsive considerations**: Fixed-grid layout adapted for viewing; `prefers-reduced-motion` support

## Original Site Credit

- **Original website**: [https://quynh.moe/](https://quynh.moe/)
- **Awwwards page**: [https://www.awwwards.com/sites/quynh-folio](https://www.awwwards.com/sites/quynh-folio)
- **Designer**: Quynh Cao (Zizi) of [Konpo Studio](https://konpo-studio.com/), Vietnam
- **Original development**: React-based with Lenis smooth scrolling, GSAP animations, and CSS custom properties

## File Structure

```
./
├── index.html          — Main HTML entry point
├── analysis.md         — Technical breakdown of the original site
├── README.md           — This file
├── css/
│   └── main.css        — All styles with CSS custom properties
├── js/
│   └── main.js         — GSAP + ScrollTrigger animations
└── assets/
    ├── fonts/
    │   ├── HelveticaNowDisplay-Bold.woff2
    │   ├── HelveticaNowDisplay-Regular.woff2
    │   └── JetBrainsMono-Regular.woff2
    ├── media/
    │   ├── about/
    │   │   └── about-profile-01.webp
    │   ├── chat-artify-hero-01-1280.avif
    │   ├── hyundai-tc-motor-hero-01-1280.avif
    │   ├── monster-chat-app-hero-01-1280.avif
    │   ├── run-x-ring-hero-01-1280.avif
    │   ├── travala-travel-hero-01-1280.avif
    │   └── trip-social-hero-01-1280.avif
    └── og/
        └── zizi-og-default-02.jpg   (Open Graph thumbnail)
```

## How to Open

1. Navigate to this directory
2. Open `index.html` in any modern web browser (Chrome, Firefox, Safari, Edge)
3. No build step required — the page loads directly

**Note**: The site is designed for a 1600×900px viewport. On narrower screens, the layoutGracefully stacks but may not match the original exactly.

## Faithfully Reproduced vs Approximated

| Element | Status |
|---|---|
| Layout structure (`#root > .home > .panels > .panel-left/right`) | Faithful |
| Helvetica Now Display + JetBrains Mono fonts | Faithful (downloaded WOFF2 files) |
| Color palette (`#070707`, `#fef3ee`, `#ff5610`) | Faithful |
| Liquid text gradient effect | Faithful (CSS `background-clip: text`) |
| Orbit clock with numbers + rotating lines | Faithful (GSAP + canvas) |
| Scroll-triggered project reveals | Faithful (GSAP ScrollTrigger) |
| Custom cursor (dot + expand-on-hover) | Faithful (GSAP tracking) |
| Awwwards ribbon (fixed, z-index 199) | Faithful (embedded SVG) |
| SEO page (hidden crawler copy) | Faithful (hidden `.seo-page` div) |
| `color-scheme: only light` + `--chrome` behavior | Faithful |
| Navigation hover states | Faithful |
| GSAP-driven orbit clock rotation | Faithful |
| Placeholder images for works projects | Approximated (downloaded real AVIFs for hero section, but individual project thumbnails are approximated) |
| GSAP `onEachFrame` for orbit lines | Faithful |
| `prefers-reduced-motion` handling | Faithful (CSS media query disables gradients, reduces animation duration) |
| Smooth scrolling (Lenis) | Approximated — clone uses native scrolling with GSAP scroll-driven animations instead of Lenis |
| Liquid text `--lit` variable animation | Faithful (CSS custom property) |
| Window/status bar `--chrome` color | Faithful |
| Cloudflare `__cf_email__` obfuscation | Faithful (HTML markup preserved) |
| JSON-LD structured data | Faithful (full schema.org graph) |
| Awwards `beacon.min.js` analytics | Present (same as original) |

## Differences from the Original

- **Framework**: Original uses React with a JS build step; this clone is vanilla HTML/JS
- **Smooth scrolling**: Original uses Lenis smooth-scrolling library; this clone uses native scrolling with GSAP ScrollTrigger for scroll-driven animations
- **Some interactive hover states**: May feel slightly different due to the absence of the original's Java-driven motion system
- **Full-screen grid**: Fixed at 1600×900px — narrower viewports will cause slight layout shifts
- **No React state-driven class toggling**: Some hover/active states use CSS-only `:hover` instead of React state
- **Font loading**: Uses `<link rel="preload">` instead of the original's React-font-loading strategy
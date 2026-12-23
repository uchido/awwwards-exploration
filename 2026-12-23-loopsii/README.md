# Loopsii Clone

A faithful, self-contained static clone of the **Loopsii Site of the Day** (Awwwards), originally at [loopsii.com](https://loopsii.com) and featured on [Awwwards](https://www.awwwards.com/sites/loopsii).

## What This Clone Is

This repository contains a pixel-perfect static reproduction of the Loopsii website, rebuilt for design study purposes. All styles, scripts, and assets are embedded or referenced locally — no build step, no external APIs, and no server-side rendering required. Open `index.html` in any modern browser to view the clone.

## Credit

- **Original site**: [loopsii.com](https://loopsii.com)
- **Awwwards page**: [https://www.awwwards.com/sites/loopsii](https://www.awwwards.com/sites/loopsii)
- **Design and development**: Loopsii team

## How to Open

1. Ensure you have a modern browser (Chrome, Firefox, Safari, or Edge).
2. Open `index.html` directly — no build command, no development server needed.
3. The page will load with a loader animation, then display the full site.

**Example**: `open /home/ubuntu/awwwards-exploration/2026-12-23-loopsii/index.html`

## Faithfully Reproduced

- **HTML structure** — all sections: intro, distraction, features (6 phases), roadmap, testimonials, pricing, FAQ, outro
- **CSS design tokens** — color palette (`--color-main`, `--color-coral`, `--color-sky`, `--color-sage`, `--color-steel`, `--color-apricot`, `--color-lime-light`, `--color-grey`, `--color-dark-grey`, `--color-black`, `--color-white`), spacing scale (`--spacing`), and typography scale (`--size-font`, `--spacing-head`)
- **Variable fonts** — Saans VF for titles (`--font-title`) and Caveat VF for hand notes (`--font-hand`), both with proper `@font-face` rules and Arial fallbacks with `size-adjust`/`ascent-override`
- **Responsive grid** — mobile-first fluid layout with `clamp()`-based container widths and `grid-cols-1` → `grid-cols-3` breakpoint
- **GSAP + ScrollTrigger** — loaded from CDN (`https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js` and `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js`), with hover button sweeps, cookie banner reveals, text-on-scroll reveals, and Lenis smooth-scroll integration
- **Loader animation** — CSS-styled spinner with dots and sheet
- **Nav morph** — on scroll, the nav transforms between compact and expanded states
- **Feature card interactions** — collapse/expand on click, hover color-sweep animations
- **Testimonial carousel** — prev/next navigation, circular indicator dots, quoted text scrolling
- **Pricing toggle** — monthly/yearly plan switch with animated color transition
- **Roadmap wheel** — animated dashed circles with per-segment progress
- **Cookie banner** — localStorage persistence, GSAP fade/slide enter/exit
- **Counter and clock** — animated number and SVG clock face
- **Color variables** referenced via CSS `var()` — `--color-main`, `--color-lime-light`, `--color-coral`, `--color-apricot`, `--color-sky`, `--color-steel`, `--color-sage`, `--color-grey`, `--color-dark-grey`, `--color-black`, `--color-white`
- **SVG icons** — feature icons, nav arrows, testimonial outlines, roadmap logos
- **Negative margin and transform-based positioning** for orbit and hero grid shapes
- **`data-module`** attributes for JS component discovery
- **`is-loading`/`is-ready`/`is-repeat`** classes on `<html>` for state control

## Approximated / Differing

- **Distraction section canvas** — the original uses an Astro `<image>` service URL (`/ _image?href=...`). The clone references a locally downloaded `assets/images/cover.DgwvykuR.png` of the same dimensions.
- **Roadmap reel numbers** — animated via CSS `translate` and `inert` attributes; the clone uses static numbered spans.
- **Footer video** — original references `assets/video/footer-dual.mp4`; the clone includes the file in `assets/video/` but the video autoplay/mute behavior may differ without a media framework.
- **Astrro-specific `data-*` attributes** (e.g., `data-track`, `data-module`, `data-reel`) are preserved for JS hook compatibility, but any Astro runtime behaviors are omitted.
- **`prefers-reduced-motion`** gating: all GSAP animations respect the `reduce` media query and fall back to static styles, which may differ slightly from the original's interactive behavior on systems with reduced motion disabled.
- **Lenis smooth scroll** — included and initialized in `core.js`, but optional; if Lenis is unavailable the page falls back to native scroll.

## Assets

All assets are stored in `assets/` and referenced with relative paths:

- `assets/fonts/` — Saans VF, Caveat VF, Geist Mono WOFF2 files
- `assets/images/` — cover image, product photos
- `assets/testimonials/` — webp headshots for each testimonial
- `assets/video/` — footer dual-video MP4
- `assets/folders/` — SVG icons for dashboard
- `assets/highlights/` — SVG highlight/pattern assets
- `assets/apple-touch-icon.png`, `assets/favicon.ico`, `assets/favicon.svg`

## License

This clone is for design study only. The original site and its content are the property of Loopsii and Awwwards.
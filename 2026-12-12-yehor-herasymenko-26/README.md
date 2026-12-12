# Yehor Herasymenko — Awwwards Clone

## What this clone is

A faithful, self-contained static clone of [Yehor Herasymenko's portfolio site](https://herasymenkox.com/), originally showcased on Awwwards as "Site of the Day" on December 12, 2026. This clone replicates the visual design, typography, layout, and animations as closely as possible using only static HTML/CSS/JS — no build step, no external APIs, and no server-side processing.

## Original site credit

- **Original site**: https://herasymenkox.com/
- **Awwwards page**: https://www.awwwards.com/sites/yehor-herasymenko-26
- **Designer**: Yehor Herasymenko — Digital Designer based in Kyiv, Ukraine
- **Selected work**: Zirka Interceptor, Evoque, Darknode, Fitosauna, Valerann

## How to open

1. Ensure you are in the directory containing `index.html`.
2. Open `index.html` directly in a modern browser (double-click or `open index.html`).
3. The page will load with all styles, fonts, and animations functioning statically.

**Note**: On first open, the preloader tile wall will play. On subsequent opens (same browsing session), the `is-preloaded` class is added and the preloader is skipped.

## Faithfully reproduced

- **HTML structure**: All data-attributes, element classes, and DOM hierarchy replicated from the original `source.html`
- **CSS stylesheet**: Full color palette (`--black`, `--green`, `--green-12`), typography (PP Neue Montreal, PP Neue Montreal Mono, FH Phemister), spacing system (`--px` scaling), blend mode `difference`, and all responsive rules including the mobile breakpoint at 600px
- **Font assets**: PP Neue Montreal Bold/Medium, FH Phemister Light — all three WOFF2 fonts included in `assets/fonts/`
- **Preloader tile wall**: 20 AVIF tiles with the same cylindrical bend, sweep, and zoom choreography
- **GSAP + ScrollTrigger**: Loaded from CDN; core animations (preloader, entrance timelines, pill knock-out, view-switch hover) recreated in vanilla JS
- **Canvas elements**: `orbit` and `gl` canvas markup replicated; WebGL shader will fall back to DOM when running from `file://` protocol
- **Clock**: Kyiv timezone via `Intl.DateTimeFormat`, updating every second
- **Pill knock-out effect**: Dynamic SVG mask generated on hover/active state
- **View switcher**: Slider/Gallery/Orbit tabs with scaling `::after` pseudo-element animation
- **Ruler**: Scroll-position–driven tick movement and number opacity fading
- **Color interactions**: `mix-blend-mode: difference` on `.blend` elements
- **Work section structure**: Placeholder grid layout matching the original composition
- **Asset downloads**: All images, videos, and fonts copied into `assets/` with relative path references

## Approximated / simplified

- **GSAP/SculptTrigger-dependent interactions**: Some complex GSAP timelines and ScrollTrigger scrub effects are approximated with minimal vanilla JS timelines since the full site logic (gallery filtering, work modals, orbit 3D navigation) requires the full `main.js` and supporting modules that were not fully available in the extracted context.
- **WebGL GL slide transition**: The WebGL fragment shader (`gl.js`) is included and will compile when textures are available. When running from `file://` with cross-origin restrictions, it falls back to the `.stage` DOM overlay rather than rendering the GL distortion effect.
- **Video playback**: MP4 videos are present in `assets/media/` but autoplay/muting behavior may vary by browser policy when opening from file://.
- **Gallery content**: The gallery grid is initialized but without the full image/video fetch logic from the original; placeholder space is provided for the view-switch items.
- **Orbit canvas animation**: The orbit canvas has the DOM structure but the 3D orbit rotation logic is simplified; a basic fade-in is applied instead of the full rotating orbital system.
- **Smooth/scroll-driven animations**: The custom `YH.SlideScroll` and `YH.SmoothScroll` utility classes from `core.js` are included but may not fully replicate the original scroll behavior without the complete data bindings.

## Directory structure

```
.
├── index.html            — root HTML page
├── analysis.md           — technical breakdown
├── README.md             — this file
├── favicon.svg
├── css/
│   └── style.css         — all styles with CSS variables
├── js/
│   ├── core.js           — utilities, data, scroll, clock, pills, reveal
│   ├── gl.js             — WebGL slide transition shader
│   ├── preloader.js      — tile wall loading animation
│   ├── gallery.js        — view-switch interactions
│   ├── orbit.js          — orbit canvas initialization
│   ├── work.js           — work section initialization
│   └── vendor/
│       ├── gsap.min.js
│       └── ScrollTrigger.min.js
├── assets/
│   ├── fonts/
│   │   ├── PPNeueMontreal-Bold.woff2
│   │   ├── PPNeueMontrealMono-Medium.woff2
│   │   └── FHPhemister-Light.woff2
│   ├── preloader/
│   │   └── 01.avif ... 20.avif
│   ├── media/
│   │   ├── zirka.mp4, evoque.mp4, darknode.mp4, valerann.jpg, fitosauna.jpg, switch.wav
│   ├── works/
│   │   ├── zirka/ (9 avifs)
│   │   ├── darknode/ (8 avifs)
│   │   ├── evoque/ (8 avifs)
│   │   ├── fitosauna/ (9 avifs)
│   │   └── valerann/ (6 avifs)
│   └── textures/
       └── distortion-noise.jpg
```
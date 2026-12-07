# Monet 100 — Static Clone

A faithful, self-contained static clone of the Awwwards Site of the Day **100yearsmonet.com**, rebuilt for design study.

## Original Site
- **Live site**: https://100yearsmonet.com
- **Awwwards page**: https://www.awwwards.com/sites/monet-100
- **Description**: A hundred years after Claude Monet’s death: walk on water through his paintings into the room of Water Lilies. An immersive 3D tribute with 1,247 works.

## Clone Structure

```
.
├── index.html          — main HTML entry point
├── analysis.md         — technical breakdown of the original site
├── README.md           — this file
├── css/
│   └── style.css       — typography, colors, layout, font-face rules
├── js/
│   └── main.js         — GSAP + ScrollTrigger animations
└── assets/
    ├── fonts/
    │   ├── quelleia.woff2
    │   └── manrope.woff2
    ├── garden/
    │   └── (11 WebP images)
    ├── prologue/
    │   └── (15 WebP images)
    └── works/
        └── (6 JPG images)
```

## Opening the Clone

No build step, no external APIs. Simply open `index.html` in a modern browser:

```bash
open index.html
# or
google-chrome index.html
# or just double-click the file
```

The page requires JavaScript and WebGL for the 3D scene. A `<noscript>` fallback shows a text-only summary.

## Faithful Reproduction vs Approximation

### Faithfully reproduced
- **HTML structure**: header, footer, journey scroll container, canvas, caption, nav buttons
- **Typography**: Quelia and Manrope font families, Georgia fallback for caption, Arial for body
- **Color palette**: `#000` background, `#FCF4E9` cream, `#282B36` ink, `#15141f` night
- **Layout**: fixed header/footer, `height: 2000vh` journey container, responsive 600px breakpoint
- **Color CSS variables**: `--mui-cream`, `--mui-ink`, `--mui-night`, `--mui-serif`, `--mui-sans`
- **GSAP + ScrollTrigger**: scroll-based fades, header entrance, caption reveals, button hover transitions
- **Awwwards ribbon**: fixed position, semi-transparent backdrop, link to original Awwwards page
- **Font preloading**: `quelia.woff2` and `manrope.woff2` preloaded with `crossorigin`
- **Schema.org JSON-LD** structure preserved (empty object placeholder)
- **`scrollRestoration: 'manual'`** and `scrollTo(0,0)` on load
- **`viewport-fit: cover`** meta tag
- **`prefers-reduced-motion`** respect
- **Noscript fallback** text styling

### Approximated
- **WebGL 3D scene**: The original uses Three.js for a full particle/3D gallery experience. The clone has a placeholder canvas with GSAP particle effects but does not replicate the full Three.js rendering pipeline.
- **1,247 painting data**: The original loads `works-data.js` with full painting metadata and interactive gallery. The clone does not load or display individual works.
- **Video background**: Original may have video elements; clone has no video.
- **Audio**: Original has ambient sound logic; clone has a basic sound hint.
- **Dynamic section content**: Original journey sections change content based on scroll; clone uses static faded sections.
- **Cursor/pointer effects**: Original has custom cursor and pointer-event handling; clone approximates with basic mousemove parallax.
- **Responsive images**: Original serves WebP/WebM assets with modern formats; clone references the same assets but without format negotiation.
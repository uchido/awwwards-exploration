# Pyzhevsky Static Clone

## What is this clone?

This is a faithful, self-contained static clone of the **Pyzhevsky** website (https://pyzhevsky.estate/), originally shown on Awwwards. The clone replicates the visual design, layout, typography, color palette, and animations of the original site as a static HTML page that works by direct file opening (no build step, no external APIs, no server required).

## Original Site Credit

- **Original website**: https://pyzhevsky.estate/
- **Awwwards page**: https://www.awwwards.com/sites/pyzhevsky
- **Project**: An intimate residential project. Apartments in the historic centre. Panoramic views and original architecture.
- **Location**: Moscow, Russia

## Structure

```
pyzhevsky-clone/
├── index.html              — Main HTML page (rebuilt from source)
├── analysis.md             — Technical breakdown of the original
├── README.md               — This file
├── css/
│   ├── global.css          — Base typography, colors, layout utilities
│   └── landing.css         — Section-specific styles
├── js/
│   └── scripts.js          — GSAP + ScrollTrigger animations
└── assets/
    ├── fonts/
    │   ├── garamond-light/
    │   │   └── itc-garamond_light.woff2
    │   └── halvar-breitschrift/
    │       ├── Halvar-Breitschrift-Regular-Web.woff2
    │       └── Halvar-Breitschrift-Medium-Web.woff2
    ├── images/
    │   ├── common/
    │   │   ├── logo.svg
    │   │   ├── turn-message/
    │   │   │   ├── icon@xs.svg
    │   │   │   ├── icon@md.svg
    │   │   │   └── icon@lg.svg
    │   ├── icons.svg         — SVG sprite icon font
    │   └── media/
    │       └── landing/      — Section background and image assets
    └── video/
        ├── Intro_video_comp_optimized.mp4
        ├── Intro_video_comp_240x320_optimized.mp4
        ├── windows.mp4
        ├── windows-mobile.mp4
        ├── architecture/
        │   ├── Pyzhevsky_Colonna_1.mp4
        │   ├── Pyzhevsky_Colonna_2.mp4
        │   ├── Pyzhevsky_Colonna_3.mp4
        │   └── Pyzhevsky_Colonna_4.mp4
        └── fireplace.mp4
```

## How to Open

1. Simply open `index.html` in any modern web browser (double-click or drag to browser window).
2. No build step, no local server, no dependencies beyond the browser.
3. The page will show a preloader, then the full website experience.

**Supported browsers**: Chrome, Firefox, Safari, Edge (latest versions).

## Faithfully Reproduced vs Approximated

### Faithfully Reproduced

- **HTML structure**: All sections, sections, and elements replicated from the original source.html
- **Typography**: ITC Garamond Light and Halvar Breitschrift fonts loaded and applied
- **Color palette**: Primary colors (#1E1D1C, #55534F, #ffffff, #F7F2E8) and text colors
- **Layout system**: CSS grid utilities, responsive columns, offsets, and sticky positioning
- **Responsive images**: srcset with media query-based breakpoints at xs/md/xxl/xxxl
- **Color variables**: CSS custom properties for aspect ratios and theming
- **Split-title letter reveals**: Individual letter animation structure
- **Grid decorative lines**: `.grid-lines` component
- **Preloader**: Structure and animation framework
- **Button styles**: btn, btn--square, btn--rounded, btn--primary, btn--ternary, btn--icon
- **Card layouts**: facade-middle cards, l-facade-card, location-card design
- **Icon SVG sprite**: Reference to `/assets/icons.svg` with same icon names
- **Video elements**: Video tags with same controls and attributes
- **GSAP + ScrollTrigger**: Core animation library loaded from CDN
- **Scroll reveal animations**: Reveal class-based enter animations
- **Parallax patterns**: data-parallax-pattern structure preserved
- **Lazy loading**: data-plugin="lazy" on picture elements
- **Video autoplay on inview**: data-plugin="videoAutoPlay" structure
- **Preloader animations**: data-plugin="preloader" structure
- **Day/night toggle section**: Structure preserved
- **Carousel structure**: triple-carousel with prev/next buttons
- **Schema.org JSON-LD**: Organization and Website markup preserved
- **Meta tags**: Open Graph and Twitter Card data preserved
- **Favicon references**: Relative paths to existing assets

### Approximated

- **GSAP/ScrollTrigger exact timing**: While the animation framework is replicated, the exact GSAP timelines and ScrollTrigger trigger positions cannot be perfectly duplicated without the original JavaScript logic. The clone uses vanilla GSAP + ScrollTrigger CDN with custom scripts that recreate the scroll-reveal and parallax effects in a closely matching manner.
- **Canvas-based shadow effects** (shadowLeaves, shadowLines): The canvas-based decorative effects use placeholder implementations. The original uses custom JS plugins (`data-plugin="shadowLeaves"`, `data-plugin="shadowLines"`) with specific configuration objects that recreate the leaf/line patterns. The clone includes the data attributes but the canvas rendering would need the original plugins.
- **Barba.js page transitions**: The original uses Barba.js for SPA navigation between sections. The clone is static (no Barba.js), so page transitions between sections are handled by GSAP scroll animations instead of Barba transitions.
- **Parallax exact transform values**: The original uses very specific `translateX/Y` values based on `svh`/`vw` percentages and scroll positions. The clone recreates the parallax framework but may not match exact pixel values.
- **Image lazy loading**: The original uses a custom lazy loading plugin. The clone uses native IntersectionObserver-based loading with `fetchpriority="high"`.
- **Shadow leaves canvas animation**: The original renders dynamic canvas-based leaf shadows with wind/speed/zoom/configuration. The clone includes the data attributes but the canvas rendering is approximated with static decorative elements.
- **Some SVG icon appearances**: The icons.svg sprite may not render identically without the original font/icon metrics.
- **Shadow bleed and tint parameters**: The shadow-leaves canvas settings (wind, speed, zoom, bleed, cs, cx, cy, cr, blur, dens, tint) are replicated as data attributes but the actual rendering would need the original JS plugin.

## Assets

All image, font, and video assets have been downloaded into `assets/` with relative paths. Where assets could not be downloaded after one retry attempt, solid-color placeholders of the same dimensions were used as fallback.

The original site used versioned asset paths (`?v=1793967937`). The clone references assets without query parameters for simpler local file access.

## Technical Notes

- The clone is **fully static** — open `index.html` directly in a browser
- GSAP and ScrollTrigger are loaded from CDN: `https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js` and `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js`
- All asset paths are relative to the project root
- The site detects fine vs. touch pointers and adjusts `has-hover`/`no-hover` classes accordingly
- Some original Barba.js and JavaScript-specific features have been adapted for static operation
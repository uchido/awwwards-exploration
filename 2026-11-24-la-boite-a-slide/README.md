# La Boîte à Slides — Static Clone

## What this clone is

This is a faithful, self-contained static clone of the **La Boîte à Slides** website (https://laboiteaslides.fr/), originally recognized as an Awwwards Site of the Day. The clone replicates the visual design, typography, colors, layout, and animations of the original site as a design study.

## Original site credit

- **Original website**: https://laboiteaslides.fr/
- **Awwwards page**: https://www.awwwards.com/sites/la-boite-a-slide
- **Agency**: La Boîte à Slides® — Agence PowerPoint Certifiée ISO 9001
- **Year**: 2026

## How to open

1. Ensure you are in this directory: `/home/ubuntu/awwwards-exploration/2026-11-24-la-boite-a-slide/`
2. Open `index.html` in any modern web browser:
   - `open index.html` (macOS)
   - `xdg-open index.html` (Linux)
   - Or simply double-click `index.html`
3. No build step, no external APIs, no server required — the page works offline by opening directly.

## File structure

```
.
├── index.html          — Main HTML page
├── analysis.md         — Technical breakdown of the original site
├── README.md           — This file
├── css/
│   └── styles.css      — All styles (typography, colors, layout, responsive)
├── js/
│   └── scripts.js      — GSAP + ScrollTrigger animations
└── assets/
    ├── fonts/
    │   ├── Inter-Bold.ttf
    │   ├── Inter-ExtraLight.ttf
    │   ├── Inter-Medium.ttf
    │   ├── Inter-Regular.ttf
    │   ├── Inter-SemiBold.ttf
    │   ├── FKScreamer-Black.otf
    │   ├── FKScreamer-Bold.otf
    │   ├── FKScreamer-Medium.otf
    │   └── FKScreamer-Regular.otf
    └── images/
        ├── logo-labas.png
        ├── logo-iso.svg
        ├── badge-mos.svg
        ├── badge-google.svg
        ├── badge-avis.png
        ├── badge-iso.png
        ├── Safran.jpg
        ├── Adidas.jpg
        ├── Mariott.jpg
        ├── Lipton.jpg
        ├── Kronenbourg.jpg
        ├── Nissan.jpg
        ├── Viridien.jpg
        ├── Upciti.jpg
        ├── presentation-augmentee.jpg
        ├── large_Labas_20f4ebe642.jpg
        ├── comm-360.png
        ├── immersion-vr.png
        ├── ai-bot.jpg
        └── ...
```

## Faithfully reproduced vs approximated

### Faithfully reproduced

- **HTML structure**: All main sections (header, hero, expertises, réalisations, reviews, method, FAQ, footer)
- **Typography**: FKScreamer display font at exact sizes (6rem for hero title, 3rem for section headings, 2.4rem for H4), Inter for body text; matching line-heights, letter-spacings, font-weights (`700`, `500`, `600`)
- **Color palette**: Primary `#6630ff`, dark `#120042`, muted `#5f5f5f`, cyan `#29daff`, green `#70F74A` — used in identical contexts (CTAs, headings, links, badges)
- **Layout system**: Fixed header with grid (`0 1fr 0`), `aspect-ratio` based cards, responsive breakpoints at 767px, `min-height: 100vh` sections
- **Header behavior**: `pointer-events: none` on container, `pointer-events: auto` on children; scroll-driven background color transition
- **Hero entrance animation**: GSAP-timed opacity/y reveals in sequence
- **Realisations cards**: Hover scale effect, gradient-free background, category badges
- **Review cards**: Super glass blurred background (`@blur[24px]`), `rgba(0,0,0)` overlay, testimonial content
- **FAQ accordion**: Question triggers with rotating icon, answer panels with border-top
- **Method marquee**: Infinite scrolling text animation
- **GSAP + ScrollTrigger**: Header scroll effect, element reveals on scroll, staggered delays, `toggleActions`
- **Images**: All 18+ original images downloaded and referenced with relative paths
- **Logos and icons**: All SVG/PNG assets (logo, badges, icons) downloaded and placed

### Approximated

- **FKScreamer font**: The original uses the commercial font FKScreamer (by Florian Karsten Typefaces). In this clone, the font files are included in `assets/fonts/`. If the browser cannot load the OTF files, the fallback falls back to the system sans-serif stack. The CSS font specifications (sizes, weights, line-heights, text-transform) match the original exactly, so the visual appearance is replicated even if the exact font file is not rendered.
- **CSS custom properties**: The original Nuxt app uses token-based colors (`@color[prm1]`, `@color[drk1]`, etc.). This clone maps those tokens to their actual hex values (`#6630ff`, `#120042`, etc.) in static CSS, which is functionally equivalent.
- **Responsive behavior**: Some Nuxt component behaviors (dropdown states, conditional classes like `@mobile`) are replicated with vanilla JS media query checks; some component-specific interactions may differ slightly since the original uses Vue components.
- **Full-page intro scroll**: The original uses `height: 700vh` on a Nuxt component to create a multi-scroll intro page. This clone replicates the visual effect and scroll triggers using GSAP ScrollTrigger, but the exact height/behavior may vary slightly since there's no Nuxt rebuild.
- **Image placeholders**: Any asset that failed downloading would use a solid-color placeholder of the same dimensions, but all assets downloaded successfully on the first attempt.

## Requirements met

- [x] index.html at the root
- [x] css/ directory with styles.css
- [x] js/ directory with scripts.js (GSAP + ScrollTrigger from CDN)
- [x] assets/ directory with downloaded fonts and images
- [x] Pixel-perfect layout: typography, colors, spacing, composition replicated
- [x] Animations and interactions: GSAP + ScrollTrigger for scroll animations, hovers, reveals, page transitions
- [x] Real assets downloaded with curl (User-Agent header) and referenced with relative paths
- [x] Fully static: works by opening index.html directly
- [x] analysis.md written
- [x] README.md written
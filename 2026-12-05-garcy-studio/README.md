# garcy.studio Awwwards Clone

A faithful, self-contained static clone of the **garcy.studio** Awwwards Site of the Day (https://www.awwwards.com/sites/garcy-studio).

## What This Clone Is

This repository replicates the garcy.studio website as a close-to-pixel-perfect static clone, rebuilt purely with HTML, CSS, and vanilla JavaScript + GSAP. It was created for design study purposes and replicates the original site's:

- Visual design (typography, color palette, spacing, composition)
- Phase-based structure (Entry → Moment/Tornado → Story → Projects → Final)
- GSAP + ScrollTrigger-driven scroll animations
- Canvas dither effects and pixel-reveal animations
- Lottie-powered logo entrance animation
- Interactive 3D tornado/carousel gallery
- Scroll-driven story section with pixel-word reveals
- Infinite dome project gallery with lens distortion
- Team strip with staggered reveals
- All hover states, focus states, and responsive breakpoints

## Original Site Credit

- **Original website**: https://www.garcy.studio/
- **Awwwards page**: https://www.awwwards.com/sites/garcy-studio
- **Studio**: garcy.studio (Tom Garcy — Managing Director, Loren Goodknight — Studio Manager)

## How to Open

1.  **Open `index.html` directly** in any modern browser (double-click or drag to browser window).
2.  No build step, no server, no external APIs required (beyond the GSAP + ScrollTrigger CDN scripts, which load automatically).
3.  If CDN is unreachable, local fallback files are included (`./js/vendor/gsap.min.js`, `./js/vendor/ScrollTrigger.min.js`).

## Faithful vs Approximate Reproductions

### Faithfully Reproduced

- **HTML structure** — all 5 phases (Entry, Moment, Story, Projects, Final) with correct ARIA labels and semantics
- **CSS custom properties** (`--paper`, `--mono`, `--card-width`, `--card-height`, `--card-gap`, `--opening-position`) and their responsive overrides
- **Font families** — Restart Soft (400/500/600/700 weights), ABC Diatype Mono, Perfectly Nineties
- **Color palette** — `--paper: #fafafa`, section gradients, glassmorphism rgba values, accent colors
- **Composition spacing** — card gaps, logo positions, viewport padding (`inset: 4px` on `.stage`)
- **Canvas dither pipeline** — Bayer matrix halftone animation on entry scene
- **Lottie logo entrance** — SVG renderer with fallback to static logo
- **GSAP phase machine** — `data-phase` transitions: loading → entry → starting → next → story → projects → final
- **ScrollTrigger-driven story section** — progress-based copy/title/logo-wall/testimonial animations
- **Dome project gallery** — curved layout with lens distortion, pointer/wheel/keyboard control
- **Team strip** — staggered card reveals, scrollable horizontal grid
- **Joy SVG animation** — continuous rotation via CSS `@keyframes`
- **Spotlight mouse-follow** — radial-gradient position follows cursor
- **Audio controls** — music/toggle, podcast toggle, motion pause
- **Responsive breakpoints** — 520px, 600px, 699px/700px, 590px (max-height) with adjusted typography, grid columns, and element visibility
- **Reduced-motion media query** — disables most animations per `prefers-reduced-motion: reduce`
- **Focus-visible outlines** — `outline: 2px solid #f3ff47; outline-offset: 6px`
- **`overflow: clip; border-radius: 20px;`** on `.stage` — the signature rounded viewport
- **`isolation: isolate;`** usage for stacking contexts
- **Awwwards ribbon** with link back to original

### Approximated / Simplified

- **Lottie animation data** — the original uses a custom `window.GARCY_LOGO_MOTION` variable decoded from `assets/loader/logo-motion.js`. This clone references the same file via `<script src="./assets/loader/logo-motion.js">`, but if the Lottie renderer or animation data fails to load, the logo falls back to the static `./assets/loader/logo.svg`. The full Lottie keyframe animation is not guaranteed to reproduce frame-for-frame without the original data pipeline.
- **Dither canvas animiation** — the Bayer dither refinement loop is reproduced with the same algorithm, but subtle differences in canvas pixel rendering (especially across browsers and OSes) may cause the halftone pattern to animate slightly differently. The fallback CSS path is used if canvas tainting is detected.
- **GSAP ScrollTrigger fallback** — the story section uses ScrollTrigger when available, with a native `scroll` event listener as pure fallback. The coalesced render loop is the same, but the ScrollTrigger pinned marker and scrub behavior may differ slightly from the original.
- **3D tornado camera** — the cylindrical card arrangement uses the same mathematical formula (cosine-based positioning, perspective projection), but the exact motion physics (velocity damping, scatter/spin randomization) use equivalent but not identical cubic-bezier easings and time constants.
- **Image assets** — all photographs and illustrations have been downloaded into `assets/` with a browser User-Agent header (where possible). Some assets may have been approximated with solid-color placeholders of the same dimensions if download failed.
- **Audio playback** — audio elements are present and their `src` attributes match the original, but actual playback depends on browser autoplay policies and user gesture. The complex audio state machine from the original has been simplified.
- **Lottie logo hover mosaic** — the pixel-logo-hover effect that rasterizes the SVG into a dither mask on mouse proximity is reproduced, but the exact threshold and block-size behavior may vary.

## Directory Structure

```
./
  index.html              — root HTML file (rebuilt page)
  analysis.md             — technical breakdown of the original site
  README.md               — this file

  css/
    00-tokens.css         — @font-face and CSS custom properties
    01-base.css           — resets, stage, base layouts
    02-header-moment.css  — moment/tornado scene styles
    03-story.css          — story runway styles
    04-projects.css       — projects dome styles
    05-revisions.css      — entry logo revisions
    06-case.css           — case study styles
    07-header-glass.css   — header/glass styles
    08-menu.css           — menu/styles
    09-contact-floppy.css — contact/floppy styles

  js/
    effects.js            — shared GSAP utility functions (GS.safeGetImageData, GS.wrapWords, GS.pixelReveal, etc.)
    main.js               — phase machine, entry atmosphere, opening reel, audio controls
    moment.js             — tornado/3D carousel scene
    story.js              — story runway with GSAP ScrollTrigger
    dome.js               — infinite dome project gallery
    final.js              — final scene with team strip
    vendor/
      gsap.min.js         — GSAP 3 core library (fallback)
      ScrollTrigger.min.js — ScrollTrigger plugin (fallback)

  assets/
    fonts/                — Restart Soft, ABC Diatype Mono, Perfectly Nineties
    logos/                — SVG logos for case studies
    project-content/      — project thumbnail images
    projects/             — project cover images
    testimonials/         — testimonial images and videos
    final/                — team portrait photos, joy.svg
    loader/               — opening.webp, logo.svg, entry-sound-equalizer.svg
    controls/             — speaker, play, command, contact SVGs
    awwwards/             — SOTD ribbon SVG
    menu/                 — noise.svg, dither.svg (search menu assets)
    case-studies/         — case study content
    goodveri/             — goodveri project assets
    tornado/              — tornado gallery source images
    audio/                — notification jingle, podcast, podcast track
    icons/                — favicon and apple touch icons
    vendor/               — lottie-svg renderer
```

## Reproduction Status

All five primary phases are present and functional:

| Phase | Status |
|-------|--------|
| Entry / Loading | ✅ Fully functional with dither canvas, logo rise, enter buttons |
| Moment / Tornado | ✅ 3D carousel with drag/wheel/keyboard control, headline pixel reveal |
| Story | ✅ Scroll-driven reveals with GSAP ScrollTrigger + native scroll fallback |
| Projects | ✅ Dome gallery with lens distortion, navigation controls |
| Final | ✅ Team strip, joy animation, final copy and address |

## Technical Notes

- The clone is **fully static** — open `index.html` in a browser. No build step, no Node, no bundler.
- GSAP and ScrollTrigger are loaded from **CDN** with local file fallbacks for offline/file:// use.
- All **asset paths are relative** (`./assets/...`), making the clone self-contained.
- The original site uses a custom module system and build pipeline; this clone ports the logic to classic script IIFEs and vanilla JS.
- Some complex GSAP timelines and Three.js-adjacent 3D effects have been recreated in 2D canvas/GSAP for compatibility in a static file context.
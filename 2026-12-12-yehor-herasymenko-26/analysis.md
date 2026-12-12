# Technical Analysis — Yehor Herasymenko Clone

## Stack

- **HTML5** with semantic data-attributes for JS hooks (`data-ui`, `data-swap`, `data-ruler`, `data-work`, `data-load`, etc.)
- **CSS** with custom properties (CSS variables) as the design scale unit (`--px = calc(var(--container) / var(--design-width))`, where `--design-width: 1440`)
- **GSAP 3** (Core + ScrollTrigger) loaded from CDN for all animations and scroll triggers
- **Vanilla JS** for core logic: clock, scroll handling, pill knock-out, preloader, ruler updates
- **WebGL 2** (fallback to WebGL 1) for the GL canvas and slide transition shader
- **Font face rules** for three custom fonts: *PP Neue Montreal*, *PP Neue Montreal Mono*, *FH Phemister*
- **SVG masks** for the pill knockout effect
- **Image assets** in AVIF format (works, preloader tiles) and MP4 video

## Layout System

- **Fixed positioning**: Almost all UI elements (`orbit`, `gl`, `blend`, `menu`, `view-switch`, `corner`, `ruler`, `cursor`, `load`, `veil`, `work`) are `position: fixed` with `inset: 0` or explicit offsets. This creates a layered composition where elements are stacked by `z-index`.
- **CSS variable scaling**: The fundamental unit is `--px = calc(var(--container) / var(--design-width))` where `--design-width: 1440` and `--container: clamp(1440px, 100vw, 2560px)`. All widths, margins, paddings, font-sizes, and positions are expressed as `calc(N * var(--px))`. This enables fluid scaling between 1440px and 2560px container widths.
- **Mobile breakpoint**: `@media (max-width: 600px)` reduces the design width to 375px, switches the menu to bottom-fixed, hides the ruler/cursor/gallery-view-orbit, and recalculates typography sizes with a different formula (`--fs: calc((100vw - 32 * var(--px)) / 6.6006)`).
- **Flexbox** for horizontal layouts: menu pills (`justify-content: space-between`), view-switch, progress rows, work-info rows.
- **Grid-like positioning**: Elements positioned via `top`, `left`, `right`, `bottom` calculations using `var(--px)`. The ruler uses a polar coordinate system (`rotateY`, `translate3d`, `rotateY`) around a computed radius.
- **Blend mode `difference`**: Applied to `.blend` elements to create the distinctive hue-inverted mixing between layered elements.

## Typography

- **Font families**:
  - `.h3`, `.work-title`, `.work-about-label`, `.overview`: `'PP Neue Montreal', sans-serif` (weight 700)
  - `.mono`, `.pill`, `.pill-count`, `.ruler-number`: `'PP Neue Montreal Mono', monospace` (weight 500, features `'ss02' 1, 'zero' 1`)
  - `.pill-dot` path, `.ruler-tick`: uses system font for the SVG path text
  - `.work-about-text`: `'FH Phemister', sans-serif` (weight 300)
- **Font sizes** (base/1440px): `h3: 14px`, `mono: 10px`, `pill-label: 10px`, `pill-count: 6px`, `slide-title: 112px`, `slide-meta: 10px`, `work-overview: 24px`, `work-row-label: 14px`
- **Line heights**: `h3: 0.8`, `mono: 1`, `pill: 1`, `slide-meta: 1`
- **Letter spacing**: `-0.01em` (h3), `-0.04em` (slide-title, work-title), `-0.01em` (slide-meta, work-row-label)
- **Text transform**: `uppercase` on h3, .mono, pills, view-switch, work-about, work-row
- **Mobile**: Conditional font sizes with adjusted `--px` multiplier (1.2x) and a fluid slide-title size function

## Color Palette

| Variable | Value | Usage |
|---|---|---|
| `--black` | `#0b0b0b` | Background, ruler ticks overlay |
| `--green` | `#cee49f` | Primary accent, pill hover, ruler ticks, work progress fill |
| `--green-12` | `rgba(206, 228, 159, 0.12)` | Pill background, work-rule-in overlay |
| Overlay color | `rgb(11/255, 11/255, 11/255)` | Very dark near-black used in GL fragment shader and preloader fade |

All text renders in `--green` on `--black`. The `difference` blend mode inverts hues between the green accent and black background, creating the visual dynamic.

## Animation Techniques (GSAP Usage)

The site relies heavily on GSAP 3 for all animation. Key patterns:

- **GSAP from/to/timeline**: Used for entrance animations of corners, menu, view-switch, ruler, work area. Timelines stagger elements with `ease: 'power2.out'`.
- **ScrollTrigger**: Integrated via `gsap.registerPlugin(ScrollTrigger)`. Though the original site has custom scroll handling (`YH.SlideScroll`, `YH.SmoothScroll`), ScrollTrigger is loaded from CDN and used for scroll-based scrubbing/reveals.
- **Preloader tile wall animation** (`js/preloader.js`): A timeline animates 16×5 tile grid:
  - Tiles fade in/out with bezier easing (`YH.bezier`)
  - Centre tile scales open from 0.18 to 1 (zoom)
  - Wall bends via `rotateY` + `translate3d` on column elements
  - Non-centre tiles fade to black (`YH.OVERLAY.opacity`)
  - Timeline duration: 2.2s, with cues for title/UI/unlock
- **Pill knockout effect** (`js/core.js`): On hover/active state, an SVG mask is dynamically built matching the pill's text bounding box, creating a "knocked-out" text reveal.
- **Ruler update** (`js/core.js`): On scroll, ruler ticks move via `transform: translate3d(..., calc((i - position) * PITCH))` and numbers fade in/out based on position proximity (`numberOpacity`).
- **Clock**: `Intl.DateTimeFormat` with `Europe/Kyiv` timezone, updated every second. The `is-preloaded` class (added on first navigation) hides the preloader.
- **View switcher**: On tab click, the active state animates a `::after` pseudo-element scaling from `scaleX(0)` to `scaleX(1)` with `cubic-bezier(0.625, 0.05, 0, 1)` easing. Hover reverses the origin.
- **Rgb shift / distortion shader** (`js/gl.js`): The GL fragment shader applies displacement mapping, rgb offset, and zoom progression across slides. When WebGL is unavailable (file://), a DOM fallback with `.stage` layers replicates the transition.
- **ScrubText** (`js/core.js`): A custom class that scrubs characters through lines based on scroll position, using kerning data and `translate3d` transforms.

## Notable Implementation Details

- **`--px` scaling system**: The entire typography and spacing system hinges on a single CSS variable ratio. Changing `--design-width` from 1440 to 375 completely re-scales the layout for mobile, without media query overrides for most properties.
- **`is-preloaded` class**: Added on first visit (not reload, not back/forward cache). When present, the `.load` preloader is hidden via `display: none`, bypassing the tile wall animation.
- **`blend: difference` + fixed positioning**: Creates a layered, hue-shifting visual language where elements interact through the blend mode rather than compositing directly.
- **SVG pill knock-out**: Dynamically generates a mask SVG rectangle that clips the pill's text to its shape. Uses `document.createRange().getBoundingClientRect()` for pixel-perfect mask sizing.
- **`data-swap` and `data-view`**: Custom data attributes drive the view-switcher UI. The `data-swap` attribute on the nav triggers `visibility: hidden` on non-active elements during view transitions.
- **`data-ui` mask pattern**: Elements with `data-ui` have a `.ui-mask` clip-path `inset(-0.15em 0)` and child `.ui-in` padding of `±0.15em`. This creates a subtle "reveal" effect when elements animate in from outside the viewport.
- **`data-clock`**: Clock updates via `Intl.DateTimeFormat` with explicit `timeZone: 'Europe/Kyiv'`. The script runs after DOMContentLoad and then on `setInterval(1000)`.
- **Favicon preload**: `<link rel="preload" href="favicon.svg?v=7" ...>` with cache-busting query parameter.
- **Three canvas elements**: `orbit` (transparent, orbit animation via JS), `gl` (WebGL slide transition), and an implicit third for the three.js-like stage.
- **`preload` + `crossorigin` on fonts**: Ensures WOFF2 fonts load without CORS errors even when serving from file:// after local clone.
- **Passive event listeners**: `{ passive: false }` on wheel/touch listeners to allow `e.preventDefault()` for scroll/gallery control.
- **Reduced motion**: `window.matchMedia('(prefers-reduced-motion: reduce)')` gates the GL shader motion strength (`motion` variable = 0 when reduced motion is preferred).
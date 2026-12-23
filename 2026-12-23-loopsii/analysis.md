# Analysis: Loopsii Site Clone

## Stack

- **HTML5** with custom properties (CSS variables) for design tokens
- **CSS** using a fluid typography scale based on `clamp()` and viewport-relative units (`lvh`, `vw`)
- **JavaScript** (vanilla) with GSAP 3 for animations and ScrollTrigger for scroll-driven triggers
- **Lenis** for smooth scroll (optional, gated by `prefers-reduced-motion`)
- No build step — fully static, works by opening `index.html` directly

## Layout System

- **CSS Custom Properties** as the core design token system
  - `--spacing`: base unit derived from font size (`var(--size-font) / var(--size-unit)`)
  - `--size-font`: `clamp(var(--size-container-min), 100vw, var(--size-container-max)) / (var(--size-container-ideal) / var(--size-unit))`
  - `--screen-h`: `100lvh` (full viewport height)
  - Container width: `clamp(min, 100vw, max)` with breakpoints at 1024px, 768px, 480px, 375px
- **Grid-based layout** using `clamp()` and `minmax()` for responsive columns
- **CSS `clamp()`** for fluid typography and spacing that scales with viewport
- **Two-column grid** on desktop (`grid-cols-3`), single column on mobile
- **Sticky elements** for navigation and roadmap pin
- **Negative margins and transform-based positioning** for orbit shapes and hero grid

## Typography

- **Font families** from CSS `@font-face` rules:
  - **Saans VF** (`--font-title`): variable font weight 300-900, used for display titles
  - **Caveat VF** (`--font-hand`): variable font weight 400-700, used for notes/labels
  - **Geist Mono**: monospace, used in code/pre contexts
- **Variable font weight** controlled via `font-variation-settings`
- **Fluid type scale**:
  - `.display`: `font-size: calc(164 * var(--spacing))`, `font-variation-settings: "wght" 600`
  - `.h1`: `calc(100 * var(--spacing))`, line-height 1
  - `.h2`: `calc(82 * var(--spacing))` (≤1023px) or `calc(100 * var(--spacing-head))`
  - `.h3`: `calc(34 * var(--spacing))`
  - `.counter`: `calc(270 * var(--spacing))`
  - Text size: `calc(var(--size-container) / (var(--size-container-ideal) / var(--size-unit)))`
- **Leading** and **letter-spacing** scaled via the `--spacing` variable
- **Fallback**: Arial/Helvetica-size-adjust for each variable font

## Color Palette

| Variable | Color | Hex | Usage |
|---|---|---|---|
| `--color-grey` | light grey | `#f0f0f0` | background |
| `--color-dark-grey` | medium grey | `#c5c5c5` | subtle dividers |
| `--color-black` | black | `#000` | text, icons |
| `--color-white` | white | `#fff` | text on dark |
| `--color-main` | lime green | `#c4f041` | primary accent, CTA |
| `--color-lime-light` | lighter lime | `#e0f661` | hover highlights, orbit shapes |
| `--color-coral` | coral/orange | `#fa8e66` | accent, badges |
| `--color-apricot` | warm orange | `#f3bd77` | accent, notes |
| `--color-sky` | light blue | `#bce6fa` | backgrounds, accents |
| `--color-steel` | muted blue-grey | `#9ec3d5` | secondary accents |
| `--color-sage` | muted green | `#aac2aa` | backgrounds, notes |

## Animation Techniques (GSAP)

- **GSAP 3** loaded from CDN with ScrollTrigger plugin
- **ScrollTrigger** drives scroll-linked animations (enter/exit animations with `once: true`)
- **Lenis smooth scroll** integration: `lenis.on('scroll', () => ScrollTrigger.update())`
- **Hover button animations**: gradient sweep using CSS custom properties (`--progress`, `--next`) animated via `gsap.to()`
- **Ring CTA color animation**: morphing `--p1`/`--p2`/`--p3`/`--p4` on mouseenter/leave
- **Cookie banner**: `gsap.fromTo()` entry, `gsap.to()` exit
- **Text reveal**: `gsap.from()` with ScrollTrigger (`start: 'top 88%'`, `once: true`)
- **Reduced motion**: `LS.reduced` flag gates all GSAP animations; fallbacks to static/styles-only
- **Button hover**: animates `--progress` on `.btn_bg-item` elements, moves arrow icon, shifts text wrap clip-path
- **Feature cards**: collapse/expand via CSS grid `grid-template-rows` transition, toggle button rotates `::before`/`::after`

## Notable Implementation Details

- **`--spacing` variable** is the foundational unit — all spacing, typography, and sizing derive from it, making the layout truly fluid
- **`--nav-height` and `--nav-offset`** dynamically computed from the nav element’s `getBoundingClientRect()` on load
- **`data-module` attributes** used throughout for the JS namespace (`LS`) to find and initialize components
- **`is-loading` / `is-repeat` / `is-ready`** classes on `<html>` control loader state and reduced-motion behavior
- **`data-src`** on `<canvas class="distraction_photo">` points to an Astro image service URL; the clone references a local `assets/images/cover.DgwvykuR.png`
- **`data-footer-video`** on a `<section>` references `assets/video/footer-dual.mp4` for a video fallback
- **`data-transition`** attributes (`wrapper`, `container`) for Awwards transition effects
- **`data-scrollbar`** and **`data-scrollbar-dark`** attributes for custom scrollbar styling
- **Orbit shapes** in the intro section use `calc(var(--spacing) * N)` for positioning, creating a dynamic grid based on the fluid scale
- **Roadmap wheel** uses CSS `stroke-dasharray` with variable `--arc` values per segment
- **Pricing toggle** uses CSS custom properties (`--sheet`, `--sheet-next`) with GSAP morph tweening
- **Testimonial carousel** is a flex slideshow with prev/next arrows, manual slide navigation, and circular indicator strips
- **Cookies banner** uses `localStorage` to persist dismissal, with GSAP fade/slide animation
- **Counter numbers** use a `data-module="Counter"` element with GSAP-driven counting
- **Clock element** is an SVG with individual `<line>` elements for hands, CSS-driven rotation
# Technical Analysis: Dwell | A new way home

## Stack

- **HTML5** with semantic elements (`header`, `section`, `nav`, `main`, `figure`, `figcaption`, `fieldset`, `legend`, `dialog`, `summary`)
- **CSS** with custom properties (CSS variables) at root level, organized using `@layer` rules (reset, theme, base, components, utilities)
- **JavaScript** — GSAP 3 (CDN: `https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js`) and ScrollTrigger plugin (CDN: `https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js`)
- **Assets** — WebP images, MP4/WebM videos, WOFF2 fonts, SVG icons, favicons, subtle texture background
- **Backend/CMS** — Sanity.io (inferred from `/assets/` path structure and `cdn.sanity.io` CDN for hero video/images)
- **Video hosting** — Vimeo (hero and menu videos use `player.vimeo.com/progressive_redirect/playback/` URLs)
- **Icon system** — SVG symbols (`#s-wordmark`, `#s-cutout`, `#s-close`, `#s-play`, `#s-builder-info`) referenced via `<use href="#s-xxx">`

## Layout System

- **CSS Grid** for major sections: `#home-steps .home-steps-copy` uses `grid-template-columns: minmax(0,410fr) minmax(0,616.47fr)`; `#foo-feature` uses similar fr-based columns
- **CSS Custom Properties** for spacing: `--space-xs`, `--space-sm`, `--space-md`, `--space-lg` (all based on `calc(8*max(1px,min(.0661376vw,.124069svh)))` etc.)
- **Flexbox** for FAB navigation (`#fab`) and header layout
- **Position: fixed/sticky** for header (`#h`), FAB (`#fab`), and loader (`#load`, `#prg`)
- **`overscroll-behavior: none`** on `html` to prevent bounce scrolling
- **`scroll-padding-block-start: var(--header-height)`** on `.page_` for header offset
- **`block-size: 100%` / `inline-size: 100%`** for full-viewport elements
- **Aspect-ratio aware** designs: media queries like `(max-width: 1200px) and (min-aspect-ratio:400/800)` and `(max-height:500px) and (orientation:landscape)`
- **`position: absolute`** with `inset: 0` for full-cover elements (#gl, #load, #cover)
- **`shape-rendering: geometricPrecision`** on cutout/svg elements

## Typography

- **Font family** — `var(--font-serif): "bo", Georgia, serif` (Bogart Alt variable font); `var(--font-mono): "fr", monospace` (Fragment Mono)
- **Variable font** — Bogart Alt (`bo`) with weight 100-900 and stretch 75%-100%, loaded via `@font-face` with `font-stretch` range
- **Font sizes** — `calc(160*max(1px,min(.0661376vw,.124069svh)))` for `txt-h1` (fluid between 16px and ~10px); `calc(48*max(1px,min(.0661376vw,.124069svh)))` for `txt-h2`; `calc(24*max(1px,min(.0661376vw,.124069svh)))` for `txt-h3`; `calc(12*max(1px,min(.0661376vw,.124069svh)))` for `txt-lm`
- **Line heights** — `0.92` for `txt-h1`/`txt-h2l`; `0.95` for `txt-h2`; `1.1` for `txt-h3`/`txt-h4`; `1` for `txt-ll`/`txt-lm`/`txt-ls`
- **Letter spacing** — `-0.03em` on serif texts; `-0.03em` on `txt-h1`/`txt-h2l`; uppercase tracking on `txt-ll`/`txt-lm`/`txt-ls` (100% font-stretch)
- **Text transform** — none (normal capitalization used)
- **`text-size-adjust: 100%`** and `-webkit-text-size-adjust: 100%` set in reset

## Color Palette

| Variable | Value | Usage |
|---|---|---|
| `--color-night` | `#161605` | Background color (body bg) |
| `--color-shade` | `#1d1f11` | Loader background |
| `--color-bark` | `#373710` | Text in dark mode, sidebar accents |
| `--color-slate` | `#30301a` | Cutout color (overview), muted text |
| `--color-moss` | `#5d5d49` | Muted secondary text |
| `--color-stone` | `#dad9d2` | Comparison chart lines, disabled labels |
| `--color-chalk` | `#f5f4ed` | Light mode text, card backgrounds |
| `--color-cloud` | `#d1e5f4` | Subtle accents |
| `--color-mist` | `#c4dcee` | Subtle accents |
| `--color-sky` | `#aad1ee` | FAB color, comparison dwell curve |
| `--color-fern` | `#37a46d` | Success/positive state |
| `--color-ember` | `#c32e2e` | Error/danger state, links |

- **`currentColor`** extensively used in SVGs to inherit text color
- **`rgba()`/`transparent`** for overlays and glass effects
- **`@supports`** queries for forced-colors mode

## Animation Techniques (GSAP + ScrollTrigger)

The site heavily leverages GSAP for animation and ScrollTrigger for scroll-triggered sequences. Key patterns:

### Loader animation (`#load` / `#prg`)
- Fixed position, full-cover canvas
- Loading mask with fluid typography (`min(19.965vw, 37svh)`)
- Progress bar with `transform: translate()` and `background` animation
- Artwork element with `translate` and `opacity` animation
- `prefers-reduced-motion` override: opacity goes to 1, transitions simplify

### Scroll-triggered section reveals
- `gsap.from()` + `scrollTrigger` combinations with `start: "top 80%"` / `"top 85%"`
- `toggleActions: "play reverse play reverse"` for repeatable animations
- `once: true` on some triggers to fire only once
- Staggered element reveals (`.home-steps-item`, `.menu-card-link`)
- Progress bar drawing via `stroke-dasharray` / `stroke-dashoffset`

### FAB (Floating Action Button) interaction
- Fixed position, transforms based on scroll position
- CSS custom properties: `--fab-scroll`, `--fab-shift`, `--fab-rest`, `--fab-bottom`, `--fab-scrolled`
- `translate(-50%)` positioning
- Hover states: `--a-y: -100%`, `--r-y: -100%` on link focus
- Dynamic width/height changes based on `--fab-unit`
- State classes: `fab-menu-transition`, `fab-ask`, `fab-primary`

### Header/interaction animations
- Menu card hover: `y: -4px` lift effect
- Story underline animation: `data-hero-underline` with `transform: translate3d()` for growing/shrinking underline
- `--u-a` / `--u-b` CSS custom properties controlling underline width
- Hover resets the underline animation early

### Comparison chart curves
- SVG path animations via `stroke-dashoffset` for drawing curves
- Two curves: Dwell (sky/blue) and Property (stone/gray)
- Mobile vs desktop path differences

### Video handling
- `playsInline`, `preload="none"`, `muted` on all video elements
- `disablePictureInPicture` on main hero video
- Vimeo videos use `crossorigin="anonymous"` with `progressive_redirect` URLs
- Home-steps video uses local MP4 asset

## Notable Implementation Details

1. **`--icon-unit` CSS variable** — `calc(1*max(1px,min(.0661376vw,.124069svh)))` — fluid icon sizing based on viewport, used throughout for scalable SVGs

2. **`--header-height` variable** — `calc(108*max(1px,min(.0661376vw,.124069svh)))` — used for scroll padding, dynamically computed

3. **`@layer` rule organization** — styles partitioned into reset, theme (fonts + variables), base (typography), components (layout objects), utilities (helpers). This modular architecture allows opt-in layer inclusion.

4. **`@supports (text-box: trim-both cap alphabetic)`** — modern text wrapping feature for heading control

5. **`overscroll-behavior: none`** on `<html>` — prevents pull-to-bounce on mobile, crucial for smooth ScrollTrigger behavior

6. **`user-select: none`** on `body` — prevents text selection, common in Awwwards showcase sites

7. **`@media print`** rules — hides loader, adjusts loader mask typography, switches background to solid chalk, hides scrollbar

8. **`forced-colors: active`** overrides — ensures accessibility in Windows High Contrast Mode: simplifies transitions, removes background images, adjusts colors to system defaults

9. **`preload` with `fetchPriority="high"`** — critical images and fonts preloaded in `<head>`

10. **`aria-label` and `aria-controls`** — comprehensive accessibility attributes across navigation, modals, and interactive elements

11. **`data-*` attributes** for JS hooks: `data-header`, `data-glass-bounds`, `data-hero-cue`, `data-house-art`, `data-fab-page`, `popoverTarget`, etc.

12. **`popover="auto"`** — native dialog modals for comparison disclaimer and FAB register modal

13. **`inert`** attribute used on `#h`, `#main` during loading/overlay states to prevent background interaction
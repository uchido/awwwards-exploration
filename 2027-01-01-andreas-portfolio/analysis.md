# Technical Analysis: andreas.vision Clone

## Stack

- **HTML5** with `data-appearance`, `data-ink`, and `data-stage` custom data attributes
- **CSS custom properties** (CSS variables) for theming, spacing, radii, and motion values
- **Vanilla JavaScript** for the sky canvas renderer (`js/sky.js`) — a custom noise-based procedural generation system
- **GSAP 3** + **ScrollTrigger** via CDN for scroll animations, reveals, and pinning
- **Schema.org JSON-LD** for person/organization markup
- **Responsive viewport** meta tag, `overscroll-behavior: none`

## Layout System

- **Fixed header/hidden crawler** at top of body (`data-crawler` element), absolutely positioned and clipped off-screen
- **`#root` > `.css-1tfitv5.eaerzwr1` > `.site-card`** as the main container, `position: relative; height: 100vh;`
- **Hero block** (`.block.hero`) fills the viewport, with a `.tight` inner container using CSS custom properties `--screens`, `--peek`, `--word`, `--stagger`, `--delay`
- **Sky canvas** (`<canvas.sky>`) rendered via the `HeroSky` class in `sky.js` — value-noise fBm with ordered dithering across 4 tone bands between `--sky-deep`, `--sky-mid`, and `--sky-pale`
- **`.sticky` div** contains the canvas and `.copy`; the canvas width is tied to the sticky container's `clientWidth`
- **Work and writing sections** use `var(--page-margin)` and `var(--page-gutter)` clamp-based spacing tokens
- **Page max width** `1264px` with `cqi` (clamp-friendly intrinisc) units for fluid margins
- **Scroll overflow** clipped: `overflow-x: clip` on `.css-rrza55`

## Typography

- **Sans-serif**: `"Inter Variable", -apple-system, BlinkMacSystemFont, system-ui, "Helvetica Neue", Segoe UI, Roboto` with `font-feature-settings: "liga", "kern"`
- **Serif fallback**: `Georgia, "Times New Roman", serif`
- **Custom fonts** via `@font-face`:
  - `"TRJN DaVinci"` — italic, used for meta timestamps
  - `"DaVinci Georgia"` — italic with size-adjust/descent overrides
  - `"DaVinci Noto"` — italic with size-adjust
  - `"Geist Stand-in"` — Arial/Liberation Sans/Roboto fallback
  - `"Inter Variable"` — variable font `woff2` with extended unicode ranges
- **Type scales** from `layout.css` using `clamp()`:
  - `--type-display: clamp(44px, 8.2cqi + 18px, 132px)`
  - `--type-title: clamp(56px, 7cqi + 4px, 112px)`
  - `--type-statement: clamp(36px, 2.8cqi + 20px, 64px)`
  - `--type-lead: clamp(20px, 1.8cqi + 12px, 36px)`
  - `--type-sm: clamp(14px, 1.2cqi + 8px, 16px)`
- **Title word animation**: `<h1 class="title">` with `<span class="word" data-side="left|right">` each animated via GSAP from `y: 50` to `opacity: 1` with `stagger: 0.08s`

## Color Palette

| Variable | Value | Usage |
|---|---|---|
| `--palette-b0` | `#FFF` | Background white |
| `--palette-b10` | `#F8F8F8` | Light surface |
| `--palette-b20` | `#CACACA` | Mid gray |
| `--palette-b40` | `#9B9B9B` | Subtle gray |
| `--palette-b60` | `#646464` | Muted text |
| `--palette-b80` | `#333333` | Dense text |
| `--palette-b100` | `#000` | Dark text |
| `--palette-blue` | `#0AF` | Primary accent |
| `--palette-blue-light` | `#7CF` | Hover/inactive accent |
| `--palette-yellow` | `#FA0` | Action/alert |
| `--palette-orange` | `#F90` | Ink accent variant |
| `--palette-purple` | `#80F` | Ink accent variant |
| `--palette-green` | `#4C8` | Ink accent variant |
| `--button-primary-background` | `color-mix(in srgb, var(--palette-b100) 8%, var(--palette-b0))` | Primary button |
| `--focus-ring-color` | `color-mix(in srgb, var(--palette-b100) 44%, transparent)` | Focus ring |

## Animation Techniques (GSAP Usage)

- **Sky canvas animation** (`HeroSky` class in `sky.js`):
  - Noise-based fBm terrain with 4 tone bands
  - Radial reveal order from center point
  - Horizon line that follows scroll position
  - `tick()` loop driven by `requestAnimationFrame` at 24fps
  - Reduced-motion media query respect
  - `kick()` method to manually restart render
  - `start()/stop()` lifecycle methods

- **Text reveals**: GSAP `from()` animations on `.title .word` elements — opacity from 0, y from 50, with `power3.out` ease, staggered by 80ms

- **Scroll-triggered work/writing reveals**:
  - `ScrollTrigger` with `start: "top 80%"`
  - `toggleActions: "play none none none"`
  - `gsap.from()` on list items with `y: 20` stagger
  - Pinning not used; animations trigger on enter/leave

- **Pass/ink accent system**:
  - `localStorage` holds `{ink: "orange"|"pink"|"green"|"purple"}`
  - `document.documentElement.dataset.ink` switches color scheme via CSS `.data-ink` selectors in `ink.css`
  - Accent swaps `--palette-blue`, `--palette-blue-light`, and link colors
  - Set after first paint so returning visitors see their saved accent

- **`.data-appearance="light"`** switches color palette via `appearance.css` — light mode uses `--palette-b0: #FFF` etc.

## Notable Implementation Details

- **`data-crawler` element**: Absolutely positioned, `width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)` — used for SEO crawler text only, visually hidden but screen-reader accessible
- **`data-stage="true"`** on the inner `.css-1dpka1y` div
- **`data-appearance`** and **`data-ink`** data attributes for theming toggle
- **Pass system** via `localStorage` (`pass:pass`, `pass:visits`) — sets `data-ink` after 3 visits; not active since 04-12-2026
- **Preload links** for critical fonts and module scripts
- **Favicon set**: 16x32 SVG, 192x192 PNG, 512x512 PNG, Apple touch icon
- **`overscroll-behavior: none`** on body to prevent pull-to-slide on mobile
- **`contain: layout paint`** on `.site-card` for performance
- **SVG mask** for time icons in work metadata
- **`--screens:1.8`** and **`--peek:80px`** custom props controlling hero layout — screen ratio and the peek height of the bio under the canvas

## GSAP + Sky Integration

The sky canvas is independent of GSAP scroll triggers. The `HeroSky` class animates based on `performance.now()` elapsed time and a `wind` parameter, not scroll position. ScrollTrigger is used only for section reveals and the pass/ink accent system interacts with CSS custom properties, not the canvas directly.
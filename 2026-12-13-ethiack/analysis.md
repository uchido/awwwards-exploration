# Ethiack Site Clone — Technical Analysis

## Original Site: https://ethiack.com/
## Awwwards Page: https://www.awwwards.com/sites/ethiack

## Stack

The original site is built on **Nuxt 3** (Vue framework) with **CSS-in-JS** styling using `data-v-*` scoped attributes. It connects to a **Sanity.io** CMS backend for content management. The site uses **CDN-driven assets** with `window.__NUXT__` configuration for Nuxt runtime scripts and og-image generation.

Key technologies identified:
- **Nuxt 3** — the framework (evidenced by `__NUXT__` config, `<main data-component="scroller">`, page-component structure)
- **Sanity CMS** — content management (projectId: `ah5kp358`, dataset: `production`)
- **GSAP + ScrollTrigger** — animation library and scroll-based triggers
- **WebGL** — via `#webgl-canvas` for the CRT canvas visual effect
- **Font CDN** — FK Grotesk, FK Display, FK Grotesk Mono, FK Raster Grotesk font families
- **Responsive design** — using `clamp()` for fluid typography and `100vw`-based grid calculations

## Layout System

The layout is a **mixed fixed/fluid system**:

- **Fixed header** (`height: 100vh; height: 100svh`) with overflow-clip on x-axis
- **Fixed scroller/main area** positioned as the primary viewport
- **Fixed anchors navigation** at top of viewport, hidden below 1023px
- **Fixed right panel** (console.log panel) that slides open, with responsive width calculations: `calc((100vw - 2*var(--grid-padding))/8 - var(--grid-gap) + var(--grid-margin))` on wide screens, switching to `calc((100vw - 2*var(--grid-padding))/4 - var(--grid-gap)` on narrower screens
- **Grid-based column system** using `g-col xxl-12 lg-14 sm-32` class system with fractional widths
- **Sticky top-container** on step cards: `position: sticky; top: calc(60px + var(--card-index, 0)*(var(--top-container-height)))`
- **Full-height viewport sections** using `100vh` and `100svh` with gradient overlays and radial backgrounds
- **Pre-loader** covering full viewport with `height: 200vh; height: 200svh`
- **Page transition** via pre-loader fade-out on DOMContentLoaded

The grid system uses `clamp()` functions for fluid typography/sizing, e.g.:
- `clamp(14px, 13.33px + 100vw * .001, 16px)` for button text
- `clamp(64px, 55.81px + 100vw * .021, 92px)` for step-selector text
- `clamp(10px, 9.22px + 100vw * .002, 12px)` for mono font sizing

## Typography

**Primary font families** (all with `font-display: swap`):

- **FK Grotesk Light** (weight 500) — used for main titles `. -title-1`
- **FK Grotesk Regular** (weight 400) — body/text font
- **FK Grotesk Medium** (weight 500) — for interactive labels and buttons
- **FK Grotesk Mono** — for code snippets and mono-text
- **FK Grotesk Mono Light** (weight 300, `font-feature-settings: "ss14" on`) — mono light variant
- **FK Display Regular Alt** — display/font-size emphasis

**Font fallback chains** are extensive, covering Segoe UI, Helvetica Neue, Arial, Noto Sans, and Liberation Sans as fallbacks with `size-adjust` and `ascent-override`/`descent-override` metrics for cross-font consistency.

**Key typography scales**:
- Headings use `white-space: pre-wrap` or `white-space: pre`
- Mono code elements use `font-family: fk-grotesk-mono` with `line-height: .88em` / `line-height: 1.5em` and `text-wrap: balance`
- Button text: `clamp(14px, 13.33px + 100vw * .001, 16px)`
- Large display text: `clamp(64px, 55.81px + 100vw * .021, 92px)`
- Step card text: `clamp(14px, 13.33px + 100vw * .001, 16px)`

## Color Palette

The original site uses a **dark green theme** with bright green accents. The CSS `:root` variables span 3+ pages of color definitions, organized into these groups:

| Category | Values |
|---|---|
| **Base** | `--color-black: #000`, `--color-white: #fff`, `--color-geral-black: #000`, `--color-geral-white: #fff`, `--color-geral-yellow: #ffdea6`, `--color-geral-red: #7c2329` |
| **Semantic Informative** | `--color-semantic-informative-800: #1e40af`, `--color-semantic-informative-200: #bfdbfe` |
| **Semantic Danger** | `--color-semantic-danger-200: #fec8cc`, `--color-semantic-danger-500: #de2d3b`, `--color-semantic-danger-600: #d12332` |
| **Semantic Warning** | `--color-semantic-warning-600: #fbbf24` |
| **Infection** | `--color-infection-detected: #ff0015`, `--color-infection-identified: #f90` |
| **Muted Green** (50-900 scale) | `--color-muted-green-50: #e8ecea` through `--color-muted-green-900: #1e2c23` |
| **Bright Green** (25-900 scale) | `--color-bright-green-25: #e7ffed` through `--color-bright-green-900: #154d32` |
| **Deep Green** (50-900 scale) | `--color-deep-green-50: #e6ebec` through `--color-deep-green-900: #050c0d` |
| **Light Grey** (50-900 scale) | `--color-light-grey-50: #f4fbfb` through `--color-light-grey-900: #3a555a` |
| **Code Syntax** | `--color-code-syntax-method: #569cd6`, `--color-code-syntax-function: #dfc5a4`, `--color-code-syntax-string: #f7a881`, `--color-code-syntax-control-keyboard: #fff34a` |

**Usage patterns**:
- Backgrounds: `--color-deep-green-800` (`#061217`) for dark areas, `--color-deep-green-50` (`#e6ebec`) for light areas
- Accents: `--color-bright-green-500` (`#5eff88`) for interactive elements, `--color-bright-green-100` (`#c8ffd9`) for hover states
- Text: `--color-bright-green-500` for primary text on dark, `--color-muted-green-300` / `--color-muted-green-500` for secondary text
- Overlays: gradients with `rgba()` stops, radial gradients with transparency
- Borders: `var(--color-geral-white) / var(--color-geral-black)` with low opacity

## Animation Techniques (GSAP Usage)

The site heavily uses **GSAP 3** with **ScrollTrigger** for scroll-based animations. Key animation patterns:

### 1. Pre-loader Animation
- The pre-loader (`data-component=pre-loader`) covers the full viewport with a large title text (`font-size: 500px`)
- On load, the title fades out and moves up: `gsap.fromTo('.pre-loader .title', {opacity: 1, y: 0}, {opacity: 0, y: -50, duration: 1.5, delay: 2, onComplete: () => preLoader.classList.add('loaded')})`
- After loading, the pre-loader is hidden (`display: none; height: 0; visibility: hidden; width: 0`)

### 2. Scroll-Based Animations (ScrollTrigger)
- Elements are revealed on scroll with `gsap.fromTo()` + `scrollTrigger`
- Trigger elements and start/end positions vary by section
- `scrub` is used to sync animation progress with scroll position (e.g., `scrub: 0.5`, `scrub: 0.3`)
- Common pattern: `opacity: 0` → `opacity: 1` and `y: -20` / `y: 40` → `y: 0`
- Stagger animations for lists of items (social links, steps, features)

### 3. Right Panel Toggle
- The console.log right panel can be opened/closed
- When open: `pointer-events: auto; transform: translate(0)` with `opacity` transitions
- Icon animation: first child SVG fades out, last child fades in with delay
- Content opacity transitions: `opacity: 1; transition: opacity .5s cubic-bezier(.23,1,.32,1) .3s`

### 4. Header Parallax Effect
- On mousemove, overlays (`fade-overlay`, `radial-overlay`, `gradient-overlay`) receive `transform: translate(${mouseX * speed}px, ${mouseY * speed}px)`
- Speed varies by overlay layer (10px, 20px, 30px ranges)

### 5. Number/Content Counters
- Numbers animate via `gsap.fromTo()` with `stagger: 0.05` on span elements
- Triggered at `start: 'top 80%'` with `scrub: 0.5`

### 6. Button Hover States
- Filled buttons: `transform: scale(1.15)` on hover with `transition: transform 1s cubic-bezier(.23,1,.32,1) .1s`
- Background color transitions with `cubic-bezier(.23,1,.32,1)`
- Ghost/transparent buttons have `backdrop-filter: blur(10px)` and background gradient transitions

### 7. CRT Canvas WebGL
- WebGL canvas starts with `opacity: 0` and animates to `opacity: 1` after loading
- Transition: `transition: opacity 2s cubic-bezier(.23,1,.32,1)`
- Controlled by a separate script that loads WebGL content

### 8. Keyframe Animations
- Looping carousel animation: `animation: loop var(--loop-duration, 60s) linear infinite` with `transform: translate(-50%)`
- Fade-out overlay: `animation: fadeOutOverlay-9eba207c 1s ease-out 2s forwards`

## Notable Implementation Details

1. **`data-v-*` CSS Scoping** — The original uses Nuxt single-file component styling with uniquely generated `data-v-*` attributes for deep selector scoping. The clone replaces these with regular class names and `[data-component=...]` attribute selectors.

2. **`clamp()` fluid typography** — All text sizing uses `clamp(min, base + 1vw * factor, max)` pattern for responsive font sizes that work from mobile to 4K+ displays.

3. **`100svh` usage** — The site uses both `100vh` and `100svh` (safe area viewport height) for full-height sections, accommodating iPhone notch/indicator areas.

4. **SVG inline icons** — All icons are inline SVGs with fill colors controlled via `var(--icon-color)` CSS variables or direct `#` values.

5. **Background video / CRT overlay** — The header area has a `.header-video` element (WebGL/canvas) with overlay gradients and radial backgrounds creating a distinctive visual aesthetic.

6. **Responsive breakpoint strategy** — Multiple breakpoints: 1023px, 743px, 410px, 1440px, 2000px. The design progressively simplifies on narrower screens (navigation hides, columns stack, widths adjust).

7. **SVG mask for pre-footer** — The pre-footer section uses a data URL SVG mask: `-webkit-mask-image: url('data:image/svg+xml;utf8,...')` to create a masked content area with a gradient reveal.

8. **Font feature settings** — FK Grotesk Mono Light uses `font-feature-settings: "ss14" on` for stylistic set 14 rendering.

9. **Intersection Observer** — Used for element reveal animations on scroll, with `opacity: 0` / `transform: translateY(20px)` initial states and `.5s` transition.

10. **Cross-origin asset handling** — The site uses `cdn.sanity.io` for images, `cdn.jsdelivr.net` for GSAP, and custom font endpoints. The clone bundles fonts locally and uses CDN for GSAP/ScrollTrigger.

11. **Nuxt og-image configuration** — Meta tags for `og:image` with configured width/height (1200x600) and emoji default, though browser-enabled is false in the config.

12. **Client-only patterns** — Several components rely on `window` availability and Nuxt-global state (e.g., `window.__NUXT__.config`, `data-menu-theme="light"` on the header).
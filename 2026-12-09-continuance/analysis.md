# Continuance Awwwards Clone - Technical Analysis

## Stack

- **Framework**: Next.js 14 (React-based) - identified from HTML source with `_next/static` asset paths
- **Fonts**: "Inter Tight" variable font (loaded from Awwwards CDN: `https://assets.awwwards.com/assets/fonts/inter-tight/InterTight-VariableFont_wght.ttf`), "Roboto Mono" variable font for monospace needs
- **Animation Engine**: GSAP 3 (GreenSock Animation Platform) via CDN (`https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js`)
- **Scroll Animations**: ScrollTrigger plugin for GSAP (`https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js`)
- **Lottie Animations**: lottie-web 5.12.1 via CDN (`https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js`) and custom web component (`@lottiefiles/lottie-player`)
- **Icons**: SVG elements with CSS styling
- **Build**: Next.js webpack build (original); static clone uses vanilla JS and CDN assets only

## Layout System

- **CSS Grid**: Primary layout system using the `.grid` helper with `grid-template-columns: repeat(var(--grid-columns, 12), 1fr)` and named grid columns (`grid__col-1` through `grid__col-12`)
- **Responsive Breakpoints**: Mobile-first approach with breakpoints at 576px and 768px
- **Max-Width Containers**: `.container` class limits width to 78ch for optimal line length
- **Variable Grid Gutters**: Gutters use clamp() function for fluid scaling: `clamp(16rem, calc(16rem/var(--fz-base)), 32rem/var(--fz-base))`
- **Positioning**: Absolute positioning for background ornaments and relative positioning for nested elements
- **Hero Section**: Full-height viewport section (`min-height: 100vh`) with centered flex layout

## Typography

- **Primary Font**: "Inter Tight" variable font (100–900 weight range) loaded from Awwwards CDN
  - Fallback: system-ui, -apple-system, sans-serif
  - Used for all headings, labels, and main text
- **Monospace Font**: "Roboto Mono" variable font (100–700 weight) for code/display elements
  - Latin-only subsets embedded via `@font-face` with unicode-range optimization
  - Used for secondary display text
- **Font Sizing**: Fluid typography using `clamp()` function with 375px as the base breakpoint
  - Hero H1: `clamp(4.8rem, 4.8rem + 9.424 * (100vw - 375px) / 100, 8.8rem)`
  - Body copy: `clamp(1rem, 1rem + 0.554 * (100vw - 375px) / 100, 1.25rem)`
  - Section headings: `clamp(2rem, 2rem + 1.784 * (100vw - 375px) / 100, 3rem)`
- **Line Heights**: 1.05 for headings, 1.7 for body text
- **Letter Spacing**: -0.04em on hero H1, 0.04em on uppercase body text, 0.05em on element labels

## Color Palette

| Variable | Value | Usage |
|---|---|---|
| `--c-bg-tertiary` | `#f4f4f4` | Page background (from `style` attribute on `<html>`) |
| `--nf-bg-1` | `#ededed` | Light gray surface |
| `--nf-bg-2` | `#f8f8f8` | Footer background |
| `--nf-bg-3` | `#fff` | Section backgrounds |
| `--nf-bg-count` | `#FF9667` | Accent/orange count badge |
| `--c-brand-secondary` | `#6947ab` | Primary brand purple; used for buttons, links, icons |
| `--c-brand-primary` | `#6947ab` | Same as secondary; primary brand color |
| `--c-font-primary` | `#111111` | Main text color (dark charcoal) |
| `--c-font-tertiary` | `#a7a7a7` | Secondary text/gray |
- **Gradients**: Radial gradient used on code background `rgba(255,255,255,0) to rgba(105,71,171,0.63)` and on background ornament `rgba(217,217,217,0.15)`
- **Color Application**: Brand purple as primary accent color; dark charcoal for primary text; medium gray for secondary text; orange for count/emphasis elements

## Animation Techniques

### GSAP + ScrollTrigger

- **Page Load Reveals**: Hero text and CTA button fade-in with `gsap.from()` on `DOMContentLoaded`
- **Scroll-Triggered Staggered Reveals**: Six elements grid items animate in sequence as they scroll into view
  - Trigger: `.six-elements` section
  - Start: `top 80%`, End: `bottom 20%`
  - `toggleActions: 'play reverse play reverse'`
  - Stagger: 0.1s between each grid column
- **Envelope Section Reveal**: Similar scroll-triggered fade-up animation for the envelope section
- **Smoothness**: `cubic-bezier(0.22, 1, 0.36, 0.1)` easing curve used consistently for all reveal animations

### Lottie Animations

- **Envelope Animation**: 122-frame Lottie animation (376×112px) using the `.lottie` binary format, loaded via the `<envelope-player>` web component from `@lottiefiles/lottie-player`
  - `loop: true`, `autoplay: true`
  - Loaded from `assets/lottie/envelope.lottie`
  - Composition data sourced from the original Next.js `window.LOTTIE_DATA["envelope"]` JSON
- **Six Element Icons**: Five Lottie icons (56×16, 14×14, 16×16, 21×17 pixel dimensions) representing the "six elements" of the experience
  - Data sourced from `window.LOTTIE_DATA["six-one"]` through `window.LOTTIE_DATA["six-six"]`
  - Formats: JSON-based Lottie animations
  - Used in the original site's interactive six-elements display

### Hover Interactions

- CTA button: `opacity` transition on hover (0.2s)
- Link underlines and form states for interactive elements

### CSS-Based Animations

- `.reveal` class: `opacity` and `transform` transitions for scroll-triggered reveals
- `.bg-ornament`: `will-change: transform` for GPU-accelerated movement on scroll
- Button hover states with `transition: opacity 0.2s`

## Notable Implementation Details

1. **CSS Custom Properties**: Extensive use of `:root` variables for colors, spacing, and typography (`--nf-bg-1`, `--nf-bg-2`, `--nf-bg-3`, `--nf-bg-count`, `--c-brand-secondary`, `--c-font-tertiary`, etc.) enabling theming and dark mode variants

2. **Variable Fonts**: Inter Tight loaded as a variable font with full 100–900 weight range in a single file, enabling fluid font weight adjustments via `font-weight` without multiple file requests

3. **Fluid Typography**: `clamp()`-based fluid sizing that scales smoothly between mobile and desktop breakpoints without media query switching points

4. **Responsive Grid**: Mobile-first CSS Grid system that switches to columnar `flex-direction: column` layout below 576px, maintaining readability across all screen sizes

5. **Image/Asset Optimization**: Original site uses Next.js image optimization with preloaded fonts and assets; static clone downloads and references all assets with relative paths for offline working

6. **Lottie Integration**: Binary `.lottie` files used directly with the lottie-player web component, avoiding the need for JavaScript initialization for the envelope animation

7. **GSAP Configuration**: All animations registered with `gsap.registerPlugin(ScrollTrigger)` at `DOMContentLoaded`; scroll-triggered animations use consistent start/end points (`top 80%` / `bottom 20%`) for predictable behavior

8. **Cross-Browser Compatibility**: `--nf-bg-count: #FF9667` (Awwwards theme orange) used for count badges; `@font-face` with `font-display: swap` ensures text visibility during font loading

9. **Meta Structure**: Original site has `theme-color: #3ea094` (teal green) matching the Awwwards SOTD theme; clone preserves this meta tag
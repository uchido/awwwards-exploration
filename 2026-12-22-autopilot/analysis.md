# Analysis: Autopilot Site Clone

## Original Site
- **URL**: https://launch.joinautopilot.com
- **Awwwards Page**: https://www.awwwards.com/sites/autopilot
- **Honorable Mention**: Nov 14, 2026
- **Developer Award**: SOTD (Site of the Day) Dec 21, 2026
- **Design Studio**: OFF+BRAND. (https://www.itsoffbrand.com/)

## Stack
- **Framework**: Webflow (powered by)
- **CSS**: Custom properties (CSS variables), responsive clamping, grid-based layout
- **JS**: GSAP 3 (GreenSock Animation Platform) + ScrollTrigger for scroll animations
- **Preloader**: Custom HTML video/Webflow preloader
- **Scrollbar**: Hidden (`scrollbar-width: none`, `::-webkit-scrollbar { display: none }`)
- **Lenis smooth scroll**: Not used in clone; native scroll with GSAP ScrollTrigger enhancements
- **Font**: FKGrotesk (Webflow font), preloaded via `<link rel="preload">`
- **Icons**: SVG sprite for navigation icons
- **Responsive**: Mobile-first with clamp()-based fluid typography and spacing

## Layout System
- **Container**: `.o-container` with max-width and horizontal padding via `--grid-margin`
- **Grid**: `.o-grid` with responsive columns (`--grid-columns`: 4 on mobile, 8 on tablet, 12 on desktop)
- **Grid gutters**: `var(--grid-gutter)` using clamp() for fluid spacing
- **Grid columns breakpoints**:
  - `4` columns < 480px
  - `6` columns ≥ 480px
  - `8` columns ≥ 768px
  - `12` columns ≥ 992px
- **Grid subgrid**: Used for nested layouts
- **Container max-width**: 90rem (1440px at 16px root font)
- **Primary layout**: Flex-based for hero, grid-based for sections

## Typography
- **Font family**: FKGrotesk (Webfont: `FKGROTESK-REGULAR.woff2`)
- **Font weight**: 400 (regular) for most text
- **Type scale** (clamp-based, responsive):
  - `h1`: clamp(5.75rem, 4.63571rem + 4.57143vw, 8.75rem) — ~97px at 390px, ~8.75rem at 1440px
  - `h2`: clamp(3.5rem, 2.94286rem + 2.28571vw, 5rem) — ~57px at 390px, 5rem at 1440px
  - `h3`: clamp(1.75rem, 1.1rem + 2.66667vw, 3.5rem)
  - Body: clamp(.875rem, .828571rem + .190476vw, 1rem) — ~16px at 390px, ~1rem at 1440px
  - Body small: clamp(.875rem, .875rem + 0vw, .875rem) — fixed at 14px
  - Body xs: clamp(.75rem, .726786rem + .095238vw, .8125rem)
- **Line heights**: 1 (h1), 1.02 (h2), 1.1 (h3), 1.3 (body), 1.2 (body-small)
- **Letter spacing**: Negative values for headlines (e.g., -.06em for h1)
- **Text transform**: None (uppercase handled via `text-transform: uppercase` on buttons)
- **Theme**: `data-theme="dark"` with `#0d0d0d` background and `#fcfcfc` text

## Color Palette
- `--color-primary-dark: #0d0d0d` — main background
- `--color-primary-light: #f1f2f3` — light accent/gray
- `--color-primary-light-muted: color-mix(in srgb, var(--color-primary-light) 60%, transparent)`
- `--color-primary-light-subtle: color-mix(in srgb, var(--color-primary-light) 40%, transparent)`
- `--color-primary-dark-muted: color-mix(in srgb, var(--color-primary-dark) 60%, transparent)`
- `--color-primary-dark-subtle: color-mix(in srgb, var(--color-primary-dark) 35%, transparent)`
- `--color-fg: #fcfcfc` — primary text on dark
- `--color-fg-muted: color-mix(in srgb, var(--color-fg) 60%, transparent)`
- `--color-fg-subtle: color-mix(in srgb, var(--color-fg) 40%, transparent)`
- `--color-border: #ffffff26` — subtle borders on dark
- `--color-border-subtle: #ffffff1a`
- `--color-green: #3b8847` — success/positive state
- **Awwwards-noted palette**: `#fcfcfc` (light bg), `#0d0d0d` (dark bg)

## Animation Techniques (GSAP)
- **GSAP 3** loaded from CDN: `https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js`
- **ScrollTrigger** loaded from CDN: `https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js`
- **Preloader animation**: `.preloader` element with `animation: spin 0.8s linear infinite` (CSS keyframes)
- **Scroll reveal**: Elements with `[data-reveal]` fade in (`opacity: 0` → `1`) and translate Y (`50` → `0`) over 0.8s, triggered at `top 85%` with `toggleActions: play reverse play reverse`
- **Staggered reveals**: `.stock-card, .pilot-card, .legend-item` staggered by 0.1s, 30px vertical offset, 0.6s duration
- **Nav link underline**: Hover animation expanding width from 0 to 100% over 0.3s
- **Button hover**: Background gradient shim slides from left (`transform: translateX(-100%)` → `translateX(100%)`) over 0.5s
- **Hero stock ticker**: Infinite left-to-right scroll (`x: -(tickerWidth - containerWidth)` over 20s, `ease: 'none'`, `repeat: -1`, `yoyo: true`)
- **Mouse parallax on hero image**: `mousemove` event moves image by `±20px` with 1s smoothed GSAP tween
- **Scroll progress bar**: Header background opacity changes based on scroll percent (`gsap.update` on each scroll trigger update)
- **Smooth scroll to anchors**: `gsap.to(window, { duration: 1, scrollTo: { y: target, autoKill: true }, ease: 'power2.inOut' })`
- **Image on-load/t-error handling**: GSAP opacity transitions for lazy-loaded images

## Notable Implementation Details
- **Hidden scrollbars**: `html::-webkit-scrollbar, body::-webkit-scrollbar { width: 0; height: 0; display: none }` — native scrollbar hidden but scrollable
- **Preloader**: Full-screen overlay with spinners; hidden via `sessionStorage.getItem('autopilot:preloader-played')` check; removed via CSS `display: none` when `has-preloader-played` class added
- **SVG sprite**: Inline `<svg>` with `<symbol>` definitions for volume icons; referenced potentially via `<use xlink:href>` or CSS `background-image`
- **`data-start='hidden'` elements**: CSS-based staggered entrance; hidden initially, revealed when `html.is-ready` class added
- **`data-theme="dark"`**: Root-level theme attribute used for CSS `[data-theme='dark']` queries
- **`overflow-x: hidden`** on body to prevent horizontal scroll
- **`min-block-size: 100svh`** on body for viewport-relative minimum height
- **`text-wrap: balance`** on headings for improved typography
- **`text-wrap: pretty`** on body text
- **z-index stacking**: `--z-index-below: -1`, `--z-index: 0`, `--z-index-header: 100`, `--z-index-menu: 200`, `--z-index-modal: 302`
- **Responsive images**: `max-width: 100%; height: auto` on all `img` and `video` elements
- **CSS `color-mix()`** for muted/ subtle color variations (modern CSS color function)
- **`clamp()`** throughout for fluid typography, spacing, and grid columns — no media query breakpoints needed for type scale
- **`aspect-ratio: 16/9`** on stock cards and pilot cards
- **`object-fit: cover`** on all card images
- **`font-smoothing: antialiased`** on body for crisp text rendering
- **`scrollbar-gutter: stable`** on html for scrollbar width animation stability
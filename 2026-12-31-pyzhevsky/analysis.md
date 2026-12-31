# Pyzhevsky Clone — Technical Analysis

## Original Site: https://pyzhevsky.estate/
## Awwwards Page: https://www.awwwards.com/sites/pyzhevsky

## Stack

The original site is a fully static, single-page CSS/JS website with the following technology stack:

- **HTML5** with semantic markup and Barba.js for SPA page transitions
- **CSS3** with custom properties (CSS variables) for theming, spacing, and responsiveness
- **JavaScript** (vanilla) for interactions, with GSAP 3 + ScrollTrigger for scroll animations
- **No external APIs** — fully client-side
- **Barba.js** for page container transitions (navigate between sections without full reload)
- **Lazy Loading** for images via `data-plugin="lazy"` and native `loading="lazy"`
- **SVG** for icons and graphics (`assets/images/icons.svg` with `v=` cache-bust parameter)
- **Web fonts**: ITC Garamond Light and Halvar Breitschrift (both WOFF2)
- **WebP images** for all raster graphics with responsive srcset breakpoints
- **Video** (MP4) for background and intro sections
- **Box-shadow** and **canvas-based effects** (shadowLeaves, shadowLines) for decorative visuals

## Layout System

The layout is based on a **custom CSS grid utility system** with the following characteristics:

- **Responsive columns**: `col--xs-4` (25%), `col--xs-6` (50%), `col--md-4` (33.33%), `col--md-6` (50%), `col--md-12` (100%)
- **Offsets**: `offset--xs-1`, `offset--md-1`, `offset--md-8`
- **Responsive breakpoints**: `sm-down` (<768px), `md-up` (≥768px), `md-down` (<768px), `xl-up` (≥1440px)
- **CSS custom properties** for aspect ratios: `--aspect-ratio`, `--ratio`, `--n-xxxl`, `--n-xxl`, `--n-md`
- **Grid lines** decorative element via `.grid-lines` CSS grid with `grid-template-columns: repeat(4, 1fr)`
- **Sticky positioning** with variant classes: `sticky--full-height`, `sticky--under-next`, `sticky--under-previous`, `sticky--no-overflow`, `sticky--overflow`
- **Row/gap** system: `.row` with `flex-wrap: wrap` and `gap: 20px`
- **Padding utilities**: `pt-10`, `pt-9:md`, `pb-8`, `mb-6:md`, `px-3.5:md`
- **z-index and theming**: `data-themed-class` attribute switches between `ui-light`, `ui-dark`, `ui-darker`
- **Split-title typography**: letters revealed individually via `data-reveal="split-title"` with `data-reveal-group`

The site uses a **mobile-first approach** with media query modifiers appended to class names (`:md`, `:xl`, etc.), allowing per-breakpoint styling without media query blocks in CSS.

## Typography

- **Primary font: ITC Garamond Light** — used for all heading text, split-title letters, and prominent display text. Loaded as `itc-garamond_light.woff2` with `crossorigin` and preloaded in `<head>`.
- **Secondary font: Halvar Breitschrift** — used for body text, captions, and secondary content. Loaded as Regular and Medium weights (`Halvar-Breitschrift-Regular-Web.woff2`, `Halvar-Breitschrift-Medium-Web.woff2`).
- **Font sizes** derived from the source `style` attributes and CSS custom properties:
  - `h1`: approx. 3rem (split-title) with `line-height: 1.1`
  - `text-lead`: 1.25rem
  - `text-lead-lg`: 1.5rem
  - `text-small`: 0.875rem
  - `text-small-t`: 0.75rem
- **Line-height**: `leading-trim` class uses `line-height: 1.1`; body text uses variable line-heights (1.4–1.6)
- **Text colors**: `text-color-primary` (white), `text-color-small` (rgba(255,255,255,0.7)), `text-color-heading` (white), `text-color-secondary` (rgba(255,255,255,0.7))
- **Text transformation**: `text-uppercase` on cards, split-titles, and card titles
- **Letter-spacing**: Inherited from Garamond font; split-title uses `gap: 4px` between letters

## Color Palette

| Color | Value | Usage |
|-------|-------|-------|
| Background | `#ffffff` | Body background |
| Primary text | `#ffffff` | Main text on dark backgrounds |
| Secondary text | `rgba(255,255,255, 0.7)` | Subtle text |
| Muted text | `rgba(255,255,255, 0.5)` | Caption/text |
| Dark facade | `#1E1D1C` | Facade middle background start |
| Dark accent | `#55534F` | Facade middle background gradient end |
| Theme (light) | `#F7F2E8` | Meta theme-color |
| Card background (dark) | `rgba(30,29,28, 0.8)` | Facade cards on dark |
| Card background (light) | `rgba(255,255,255, 0.9)` | Facade card layout on light |
| Decorative shadow | `rgba(0,0,0, 0.3)` | flicker-fix overlays |

The site uses a **dark mode** primary palette (`#1E1D1C` → `#55534F`) with white text, and a **light mode** secondary palette for specific sections (facade card layout, location cards in dark variant).

## Animation Techniques (GSAP Usage)

The site relies heavily on **GSAP 3** with **ScrollTrigger** for all animation effects. Key animation patterns:

### 1. GSAP Timeline & Stagger Animations
- Split-title letter reveals: each letter (`F`, `a`, `c`, `a`, `d`, `e`) is revealed via GSAP timeline with individual `data-reveal="split-title"` and `data-reveal-distance="0px"`/`data-reveal-threshold="1"`
- Character-by-character title reveal in intro section: 9 characters (`PYZHEVSKY`) with parallax data attributes `data-parallax-0svh`/`data-parallax-100svh`
- Card stagger reveals on fade-in/out

### 2. ScrollTrigger Scroll Animations
- **Pinning**: Sections with `data-plugin="reveal"` are pinned via ScrollTrigger
- **Progress-based animations**: `data-parallax-pattern` attributes drive transform values based on scroll position (e.g., `data-parallax--150-0='{"transform": "translateY(0svh)"}'` / `data-parallax--250-0='{"transform": "translateY(50svh)"}'`)
- **Threshold-based triggers**: Enter/leave thresholds control when animations start/stop
- **Location text reveals**: `data-reveal="text"` with `data-reveal-distance` and `data-reveal-threshold`
- **Split-title staggered**: Letters animate in sequence as user scrolls past each section

### 3. Parallax Effects
- **CSS transform parallax**: `data-plugin="parallax"` with `data-parallax-pattern` and measure selectors
- **Transform values** based on `svh` (viewport height percentages) and `vw` (viewport width percentages)
- Examples: `translateY(0svh)` to `translateY(-650%)` for intro title letters; `translateX(-35vw)` to `translateX(30vw)` for territory title split-letters
- **Clamping**: `data-parallax-clamp="true"` limits transform range
- **Easing**: `easeSection`, `easeSectionInverse`, `easeOutQuad`

### 4. Video Animation
- `data-plugin="videoAutoPlay"`: Muted loop videos that play when entering viewport
- `loopVideo` pattern for continuous background video motion
- `data-video-auto-play-inview="true"` triggers playback on view

### 5. Preloader Animations
- `data-plugin="preloader"` with `data-preloader-animation-name-in="preloader-in"` and `data-preloader-animation-name-out="preloader-out"`
- Grid lines animation during preloader phase
- Landing preloader with fade-in/fade-out

### 6. Lazy Loading
- `data-plugin="lazy"` on `<picture>` and `<img>` elements
- IntersectionObserver-based loading with `fetchpriority="high"` for above-the-fold images
- `srcset` with media query-based breakpoints (`@xs`, `@md`, `@xxl`, `@xxxl`)

### 7. Hover/Interactions
- `has-hover` / `no-hover` class detection based on pointer type (fine vs touch)
- `is-win` class for Windows platform detection
- Button hover states, card hover transforms (`transform: scale(1.02)`)
- Carousel navigation with prev/next buttons

## Notable Implementation Details

1. **Barba.js SPA transitions**: The page uses `data-barba="wrapper"` on body and `data-barba="container"` on the main content wrapper. Each section has `data-barba-namespace="page"`. Page transitions are handled by Barba.js fade/slide transitions without full reloads.

2. **Responsive image srcset**: Extremely granular breakpoints — 5 size variants per image (`@xs`, `@md`, `@xxl`, `@xxxl`, plus `@xxxl` for 1920px+). Media queries combine width and aspect-ratio conditions uniquely per image.

3. **Canvas-based decorative effects**: 
   - `shadowLeaves`: Canvas-rendered leaf shadows with configurable wind/speed/zoom/bleed/tint parameters
   - `shadowLines`: Similar canvas-based decorative shadows for section backgrounds

4. **Smooth scroll**: `vig-smooth-scroll` custom element on the page content wrapper (`vig-smooth-scroll root class="js-page-content"`)

5. **Preloader transitions**: Two preloader phases — `preloader-page-transition` (grid lines) before landing, then `preloader-landing` (fade). Controlled via `data-plugin="preloader"` and `data-plugin="preloaderLanding"`.

6. **Day/night toggle**: `l-facade-day-night` section with parallax patterns `facadeDayNightMovement` and `facadeDayNightImage` — day/night image swap based on scroll position or time.

7. **Carousel with cursor**: `.triple-carousel` with `data-plugin="cursor"` on the navigation buttons, and `data-carousel-centered="true"`, `data-carousel-loop="true"`, `data-carousel-slides-per-view="3"`.

8. **Flicker fix**: `.flicker-fix` class on card elements with `*-webkit-animation:flickerfix 1ms` to prevent CSS flicker on transform.

9. **Schema.org markup**: Two JSON-LD blocks for Organization and WebSite, plus BreadcrumbList. All with full address, contact point, and logo data.

10. **Conditional class removal**: JavaScript removes `has-hover` and adds `no-hover` if pointer is not fine; adds `is-win` for Windows platform.

11. **Video placeholders**: Picture elements with WebP placeholders that swap to actual video elements on load. Three video sizes: full (240×320), medium (120×160), and small.

12. **Icon system**: Single `icons.svg` sprite file with `#icon-name` xlink:href references. All icons use `viewBox="0 0 16 16"` or `"0 0 20 20"` or `"0 0 44 44"`.

13. **Responsive image aspect ratios**: CSS custom property `--aspect-ratio` with `var()` fallbacks for responsive images, e.g.: `--aspect-ratio: var(--xxxl, auto 2563 / 1565) var(--n-xxxl, var(--xxl, auto 2016 / 1231) var(--n-xxl, var(--md, auto 1440 / 879) var(--n-md, auto 720 / 940)))`.

14. **Mobile scrollable carousel**: `data-mobile-scrollable-enable-mq="sm-down"` enables swipe scrolling on mobile, `data-carousel-slides-per-view="3"` desktops show 3 slides.

15. **Position: sticky layout**: Multiple sticky sections with layered `sticky__layer` children, each with `data-plugin="calculateStickySize"` to recalculate size based on target elements.
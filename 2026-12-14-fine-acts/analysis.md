# Fine Acts Clone — Technical Analysis

## Original Site
- **URL**: https://fineacts.co/
- **Awwwards page**: https://www.awwwards.com/sites/fine-acts
- **Original technology**: WordPress + custom theme (`wp-theme-fine-acts`)

## Layout System

The site uses a **custom CSS-based layout system** with a focus on CSS `clamp()` fluid typescale and CSS Grid. Key aspects:

- **Root-level CSS variables** define the entire design system: colors, spacing type scale, breakpoints, and grid values
- **Fluid typescale**: All typography uses `clamp(min, vw + base, max)` functions for responsive scaling between breakpoint widths
- **Spacing scale**: `--s-5` through `--s-300` plus `--gutter` and `--section-padding`, all using `clamp()`
- **Grid system**: The site uses a 20-column grid with `grid-template-columns: repeat(20, minmax(0, 1fr))` and `grid-column-gap: var(--gutter)`
- **Breakpoints**: xs(380px), sm(480px), sm-md(640px), md(800px), md-lg(960px), lg(1140px), lg-xl(1280px), xl(1920px), xxl-xxxl(1920px-3840px)
- **Aspect ratios**: The `.fa-rm__inner` component supports multiple predefined aspect ratios (1-1, 2-1, 1-2, 3-2, 3-4, etc.) via custom CSS custom properties

## Typography

- **Primary font**: `GT-Walsheim` with 4 `@font-face` rules:
  - Regular (weight 400)
  - Regular Oblique (weight 400, italic)
  - Black (weight 800)
  - Black Oblique (weight 800, italic)
- **Font stacking**: `"GT-Walsheim", sans-serif` as the font-family
- **Text smoothing**: `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale`
- **Letter spacing**: Negative tracking on headings (`letter-spacing: -0.03em` to `-0.04em`)
- **Line height**: `130%` on body, `90%` on titles, `100%` on swap items

### Type scale (clamp-based):

| Variable | Formula | Example at 1920px |
|----------|---------|-------------------|
| `--h1` | `clamp(5rem, 22.22vw - 1.67rem, 25rem)` | ~25rem |
| `--h2` | `clamp(4rem, 9.44vw + 1.17rem, 12.5rem)` | ~12.5rem |
| `--h3` | `clamp(3rem, 5.56vw + 1.33rem, 8rem)` | ~8rem |
| `--h4` | `clamp(1.625rem, 4.86vw + 0.17rem, 6rem)` | ~6rem |
| `--h5` | `clamp(2rem, 2.22vw + 1.33rem, 4rem)` | ~4rem |
| `--p1` | `clamp(2.25rem, 0.83vw + 2rem, 3rem)` | ~3rem |
| `--p2` | `clamp(1.5rem, 0.56vw + 1.33rem, 2rem)` | ~2rem |
| `--p3` | `clamp(1.125rem, 0.14vw + 1.08rem, 1.25rem)` | ~1.25rem |
| `--p4` | `1rem` fixed | 1rem |
| `--p5` | `clamp(0.75rem, 0.07vw + 0.73rem, 0.8125rem)` | ~0.8125rem |

## Color Palette

Defined in `:root` as CSS custom properties:

| Variable | Hex | Usage |
|----------|-----|-------|
| `--color-white` | `#ffffff` | Backgrounds, text |
| `--color-cream` | `#f5f5e9` | Card backgrounds |
| `--color-gray` | `#afafaf` | Default text color |
| `--color-light-gray` | `#f2f2f2` | Misc backgrounds |
| `--color-medium-gray` | `#dddddd` | Borders, subtle backgrounds |
| `--color-black` | `#000000` | Text on light backgrounds |
| `--color-green` | `#00bb88` | Accent, success |
| `--color-yellow` | `#ffff50` | Accent, nav background |
| `--color-orange` | `#ff8341` | Highlights |
| `--color-red` | `#ff0000` | Error/invalid states |
| `--color-pink` | `#ffb8f9` | Accent, contact section |
| `--color-light-blue` | `#b8e4ff` | Accent, light blue section |

## Animation Techniques (GSAP)

The site heavily uses **GSAP 3** with **ScrollTrigger** for scroll-based animations. Key implementations:

### 1. Scroll-triggered reveals (`.js-on-scroll-item`)
- Elements start with `opacity: 0; transform: translateY(30px)`
- Animated on scroll with `power3.out` easing
- Trigger: `start: 'bottom 80%'`
- `toggleActions: 'play reverse play reverse'`

### 2. Hero text swap (`fa-hhm__swap-item`)
- GSAP timeline animates 6 swap items cyclically
- Each item fades in/out with slight stagger
- On mobile/loading, intro script controls `.has-intro` class

### 3. Lazy load image reveals (`.js-lazy-load`)
- Images start with `opacity: 0`
- When `.IntersectionObserver` triggers, `src` is set and `is-loaded` class adds
- Animation: `image-reveal .667s cubic-bezier(0.33, 0, 0, 1) forwards`
- From: `transform: translateY(115%) rotate(5deg) scale(1.1)` → to: `translateY(0) rotate(0) scale(1)`

### 4. Custom cursor (`.c-custom-cursor`)
- Follows mouse with smooth damping (`0.15` factor)
- Expands on hover links/buttons
- Color changes: yellow on drag, green on zoom
- Labels animate with `rotate-label 6s linear infinite`

### 5. Link hover sweep (`fa-lnk`)
- Background sweep animation using `link-hover-sweep` keyframes
- Controlled via `--link-y-percent` CSS variable
- On hover: `background-size: 100% 100%`
- Outro: `background-size: 0 100%` sweeping from right to left

### 6. View transitions
- `::view-transition` with `navigation:auto`
- Page-enter animation: `transform: translateY(100%)` → `translateY(0)`
- Navigation view transition with custom keyframes `fa-nav-old` / `fa-nav-new`

### 7. Marquee animation (`.fa-mq`)
- Infinite horizontal scrolling marquee
- `animation: animate-marquee var(--marquee-speed) infinite linear`
- Speed: 30s full traversal

## Notable Implementation Details

1. **`has-intro` class logic**: JavaScript checks `localStorage` for intro visibility and `document.referrer` to determine if the intro animation should show on first visit

2. **`fa-io` wordmark**: Fixed position "FINE" + "ARTS" logo with individual letter animations, `will-change: transform, opacity` on letter elements

3. **`fa-hhm` hero header**: 
   - CSS Grid with `grid-template-columns: 1fr; grid-template-rows: 1fr`
   - Background stack with 6 gradient slides (`--bg-index: 0` through `5`)
   - Text swap mask with `overflow: hidden` and absolutely positioned swap items
   - Scroll-triggered scroll icon reveal

4. **Responsive nav**: 
   - Desktop: `.fa-nav__list` displayed as flex, hidden below 800px
   - Mobile: `.fa-mn` becomes fixed full-screen, toggled by `.fa-nav__toggle`
   - `clip-path: inset(0 0 100% 0)` initially closes mobile nav

5. **Image loading**: 
   - All images use `js-lazy-load` class with `data-src` attributes
   - `picture` element with media-query-based `srcset` for responsive images
   - WebP format with 1x/2x density descriptors

6. **Focus indicators**: 
   - `outline: 0; box-shadow: 0 0 0 2px var(--focus-indicator-divider-color), 0 0 0 4px var(--focus-indicator-color)`
   - Applied on `a:focus-visible` and `button:focus-visible`

7. **`overscroll-behavior: none`**: Prevents bounce/scroll chaining on the body

8. **`text-rendering: optimizeSpeed`**: Set on `body` for performance

9. **`scroll-behavior: smooth`**: On `body`, but `overscroll-behavior: none` prevents double-smooth

10. **`font-display: swap`**: All `@font-face` rules use this for fallback rendering
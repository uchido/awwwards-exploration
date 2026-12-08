# Analysis: premotio Awwwards Site Clone

## Stack

The original site is built with **Nuxt 3** (Vue 3 framework), as evidenced by:
- `__NUXT__` global variable in the HTML
- `__NUXT_DATA__` inline JSON state
- `<script type="importmap">` with `#entry` pointing to `/_nuxt/DvlB7Sp6.js`
- `window.__NUXT__.config` with app configuration including `baseURL`, `buildId`, `buildAssetsDir`, `cdnURL`
- CSS using `@font-face` definitions with `font-display:swap`
- The site uses `history.scrollRestoration='manual'` for scroll control

The design tokens and theming system uses CSS custom properties (`:root` variables) with a comprehensive color palette including slate, gray, neutral, stone, red, orange, amber, lime, green, emerald, teal, cyan, sky, blue, indigo, violet, fuchsia, pink, and rose color systems.

## Layout System

The layout uses a **CSS-based grid system** with these key features:

- `.container` with `padding-left: var(--layout-margin)` and `padding-right: var(--layout-margin)`
- `.container--fh` for full-height, `.container--nm` for no margin
- `.grid` class generates `grid-template-columns: repeat(var(--grid-columns), 1fr)` with `column-gap: var(--grid-gutter)`
- Default: 12 columns with `--grid-gutter: var(--space-20)` (1.25rem)
- Responsive: 8 columns at `width<=1024px`, 6 columns at `width<=640px` with `aspect-ratio<=1`
- `--layout-margin` responds to `max(var(--space-64), var(--safe-x))` where `--safe-x` uses environment safe-area-insets
- `--layout-content: 82rem` limits max content width
- `.container--fh` sets `height:100%`

**Key spacing variables:**
- `--space-2: .125rem` through `--space-64: 4rem` in powers of 1.25
- `--grid-gutter` varies by breakpoint (20, 16, 12)

**Components use utility classes** for margin/padding/gap/alignment/flex direction/text alignment/ellipsis hiding.

## Typography

- **Font family:** `Inter Tight` with multiple system font fallbacks: `BlinkMacSystemFont`, `Segoe UI`, `Helvetica Neue`, `Arial`, `Noto Sans`
- Loaded via 4 `@font-face` rules for weights 400, 500, 600, 700 in WOFF2/FOFF format
- `--font-sans` sets `font-family: "Inter Tight", ... sans-serif` applied to `h1` and the `html` element
- Font sizes scale by breakpoint:
  - H1: 6.25rem (100px) desktop → 3.5rem (56px) mobile
  - H2: 3.25rem (52px) → 2rem (32px)
  - H3: 2.25rem (36px) → 1.5rem (24px)
  - Body: 1.0625rem (17px)
  - Label: .9375rem (15px), Meta: .75rem (12px)
  - Control: 1.75rem (28px), Value: 1.3125rem (21px)
- Line heights: `--leading-h1: .9`, `--leading-paragraph: 1.1`, `--leading-body: 1.5`
- Paragraph indent: `--indent-paragraph: 7rem`
- Media query at `width<=1024px` reduces font size to tablet sizes
- `html` font-size: `max(12px, 1.11111vw)` with `16px` at `width<=1024px`

## Color Palette

The `:root` defines an extensive **token-based color system**:

**Base colors:**
- `--bg: #f5f5f7` (slate-100 equivalent), `--fg: #1d1d1f` (slate-900 equivalent)
- `--bg-rgb: 245,245,247`, `--fg-rgb: 29,29,31`

**Neutral/functional:**
- `--on-fg: #fff`, `--on-fg-rgb: 255,255,255`
- `--hairline: rgba(29,29,31,0.1)`, `--border: #e5e5ea`
- `--track: #ededf0`, `--field: #f0f0f2`
- `--tick: #d9d9d9`, `--scrim: rgba(0,0,0,0.2)`
- `--glass: rgba(255,255,255,0.5)`, `--glass-rgb: 255,255,255`

**Primary brand:**
- `--logo: #000000`, used for the wordmark and logo carousel

**Semantic states:**
- `app-switch__option[data-checked]` states use `var(--fg)` or `var(--on-fg)`
- Pricing `is-pro` plan has `border: 2px solid var(--primary)` (primary not explicitly defined in tokens, likely derived from brand)

**Full palette includes:** slate-50 through slate-950, gray-50 through gray-900, neutral-50 through neutral-950, stone-50 through stone-950, and all accent colors (red, orange, amber, lime, green, emerald, teal, cyan, sky, blue, indigo, violet, fuchsia, pink, rose).

## Animation Techniques (GSAP)

The site heavily uses **GSAP 3** with **ScrollTrigger** for all animations, loaded from CDN:

**Page loader:**
- `app-loader` with timeline: count fades out, then loader fades out and sets `display:none`
- Spinning SVG circle in the loader mark

**Reveal-on-scroll animations:**
- Elements use `data-reveal="heading"` or `data-reveal="text"` attributes
- CSS classes: `.fade-enter-from`, `.fade-enter-active`, `.fade-enter`, `.fade-leave-to` with `opacity` transitions
- GSAP reveals: `gsap.from(el, {opacity:0, y:40, duration:0.8, ease:'power3.out', scrollTrigger:{trigger:el, start:'top 80%'}}`
- Stagger effects not explicitly used but individual element delays are applied

**Marquee text:**
- Horizontal scrolling text in hero and start sections
- GSAP timeline `repeat:-1` moves the marquee track `x: -totalWidth` over 20 seconds, then resets
- Words are duplicated in the track for seamless looping

**Price roll / text roll:**
- `.price-roll__figure` uses `transform:translateY()` for digit animation
- `.text-roll__line` with `.text-roll__char` spans animates characters across rows
- Digit flipping uses `gsap.fromTo()` with `rotationX:90` transition
- Text roll uses character-by-character animation with `text-roll__char` spans

**App switcher:**
- `.app-switch__pill` toggle with smooth `left` transition
- Dark/light mode options with checked state styling

**Nav links:**
- Hover underline effect: `a::after` expands from 0 to 100% width on hover
- Active link indicator via `router-link-active` class

**Focus states:**
- `outline-color: currentColor` on interactive elements
- `:focus` styles for accessibility

## Notable Implementation Details

1. **`history.scrollRestoration='manual'`** - Prevents browser from restoring scroll position on navigation, combined with `pagehide` event handler

2. **`matchMedia('(pointer: fine)').matches && document.documentElement.classList.add('has-ruler')`** - Adds `.has-ruler` class on fine-pointer devices, which hides scrollbars (`scrollbar-width: none`, `::-webkit-scrollbar { display: none }`)

3. **`@font-face` with size-adjust/ascent-override/descent-override** - Custom font facing with optical size adjustments for cross-platform rendering consistency

4. **SVG sprites/emblem system** - Logo uses a carousel with `<img data-src>` for lazy loading, `<canvas>` for animated version, and separate wordmark image

5. **CSS variable-first theming** - Nearly all visual properties are derived from `:root` custom properties, enabling dark/light mode and theming

6. **Responsive art direction** - Export section uses `app-switch` for aspect ratio (3:4, 4:5, 9:16, 1:1, 16:9) and resolution (720p, 1080p, 2K, 4K) selection

7. **Price roll component** - Complex animated price display with `.price-roll__digit` spans that flip via rotationX transform on hover

8. **Text roll component** - Character-by-character animated text using `.text-roll__char` spans with `text-roll__line` containers

9. **Pricing features list** uses `.pricing__feature` with `color: var(--fg-secondary)` and subtle styling

10. **Footer legal links** use `::after` pseudo-elements for separator lines that expand on hover, consistent with the nav underline pattern

11. **`translate` negative margin patterns** used throughout for overlapping elements and visual layering (e.g., `.price-roll__strip style="transform:translateY(-1.0000em)"` for multi-digit display)
# Analysis: PDA Architecture Website Clone

## Original Site
- **URL**: https://pda.archi
- **Awwwards**: https://www.awwwards.com/sites/pda-architecture
- **Firm**: Partners & Dalous Architecture (PDA), Paris-based practice

## Stack

The original site is built on **Nuxt 3** (Vue framework) with the following technologies:

- **Framework**: Nuxt 3 (server-side rendered, `window.__NUXT__` config visible in source)
- **CSS Framework**: Tailwind CSS v3 (utility-first, all styles via `class` attributes)
- **CSS Variables**: Custom properties (`--cc-bg`, `--cc-primary-color`, etc.) defined on `:root`
- **JavaScript**: Nuxt client-side routing (`<router-link>`), `__NUXT__` global config
- **Build**: Nuxt production build with `buildAssetsDir: "/_nuxt/"`
- **Data**: Inline JSON state (`data-nuxt-data` attribute) containing site settings, navigation, CTA, addresses, socials, newsletters
- **Images**: Hosted on `cdn.sanity.io` (headless CMS - Sanity)
- **Video**: MP4 hosting on the domain itself
- **Fonts**: SequelSans display woff2 files (custom display font)
- **Hosting**: Likely Netlify or Vercel (typical for Awwwards sites)

## Layout System

The layout uses a **CSS Grid-based system** with Tailwind utility classes:

- **Primary grid**: `grid-w` (mobile-first, switches to 2-column at 1024px)
- **Column classes**: `col-span-1` through `col-span-12` with responsive modifiers (`md:`, `xl:`)
- **Header**: Fixed top grid with `col-span-2` (logo) + `col-span-4 md:col-span-10` (nav + CTA)
- **Hero section**: `min-h-screen` with absolute-positioned layered content
- **Section pattern**: `py-24` padding, `max-w-7xl mx-auto px-6` container, `grid-w` internal grid
- **Two-column pattern**: Left column (text) `col-span-4 md:col-span-8 xl:col-span-4` + Right column (images/gallery) `col-span-4 md:col-span-8 xl:col-span-4`
- **Flex utilities**: `flex flex-col`, `items-center`, `justify-between`, `gap-y-4`, `gap-x-8`
- **Responsive breakpoints**: `max-xl:hidden`, `max-md:`, `md:`, `lg:`, `xl:` modifiers
- **Grid subgrid**: `grid-cols-subgrid` used for expertises grid (4-column grid)

## Typography

- **Font family**: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"` (system UI fallback)
- **Display font**: SequelSans (MediumDisp and SemiBoldDisp woff2 files, loaded from assets/fonts/)
- **Font sizes** (from source variables): `text-xs`, `text-sm`, `text-13`/`text-15`, `text-20`, `text-24`, `text-36`, `text-11`, plus responsive sizes `text-4xl`, `text-5xl`, `text-6xl`
- **Line heights**: `leading-normal`, `leading-tight`, `leading-relaxed`, `leading-[115%]`
- **Heading hierarchy**: 
  - `h1`/cM__title: `text-4xl md:text-5xl lg:text-6xl font-bold`
  - `h2`: `text-3xl font-bold` or `var(--text-24)` / `var(--text-36)`
  - `h3`: `text-20` (var--text-20)
  - Body: `text-16` (var--cc-primary-color, 16px, weight 400)
- **Text colors**: `var(--cc-primary-color)` `#2c2f31` (light), `var(--cc-secondary-color)` `#5e6266`
- **Special classes**: `text-white`, `text-white/80`, `text-white/60`, `text-soft-grey` `#667481`, `text-primary`, `text-off-black` `#0d0d0d`
- **Text transformations**: `uppercase`, `tracking-widest`, `tracking-[.15em]`
- **Font weight**: 400 (normal), 500, 600 (semibold), 600 (bold for headings)

## Color Palette

The site uses a **light/dark color variable system** (`--cc-*`):

### Light mode (default):
- `--cc-bg`: `#fff`
- `--cc-primary-color`: `#2c2f31` (dark charcoal, primary text)
- `--cc-secondary-color`: `#5e6266` (medium grey)
- `--cc-btn-primary-bg`: `#30363c` (dark button background)
- `--cc-btn-primary-color`: `#fff`
- `--cc-btn-primary-hover-bg`: `#000` (black on hover)
- `--cc-btn-primary-hover-color`: `#fff`
- `--cc-btn-secondary-bg`: `#eaeff2` (light grey-blue)
- `--cc-btn-secondary-color`: `#2c2f31`
- `--cc-btn-secondary-hover-bg`: `#d4dae0`
- `--cc-btn-secondary-hover-color`: `#000`
- `--cc-separator-border-color`: `#f0f4f7` (light separator)
- `--cc-bg-dark`: `#161a1c` (dark mode root)
- `--cc-primary-color-dark`: `#ebf3f6`
- `--cc-secondary-color-dark`: `#aebbc5`
- `--cc-footer-bg`: `#eaeff2`
- `--cc-footer-color`: `#5e6266`
- `--cc-footer-border-color`: `#e4eaed`
- `--cc-overlay-bg`: `rgba(0,0,0,.65)` (hero overlay)
- `--cc-toggle-on-bg`: `#667481`
- `--cc-toggle-off-bg`: `#667481`
- `--cc-toggle-readonly-bg`: `#d5dee2`
- `--cc-toggle-readonly-knob-bg`: `#fff`
- `--cc-cookie-category-block-bg`: `#f0f4f7`
- `--cc-cookie-category-block-border`: `#f0f4f7`
- `--cc-cookie-category-block-hover-bg`: `#e9eff4`
- `--cc-footer-bg`: `#eaeff2`

### Dark mode (`.cc--darkmode` class):
- `--cc-bg`: `#161a1c`
- `--cc-primary-color`: `#ebf3f6`
- `--cc-secondary-color`: `#aebbc5`
- `--cc-btn-primary-bg`: `#c2d0e0`
- `--cc-btn-primary-color`: `#fff` (inverted)
- `--cc-btn-primary-hover-bg`: `#98a7b6`
- `--cc-btn-primary-hover-color`: `#000`
- `--cc-btn-secondary-bg`: `#242c31`
- `--cc-btn-secondary-color`: var(--cc-primary-color)
- `--cc-btn-secondary-hover-bg`: `#353d43`
- `--cc-btn-secondary-hover-color`: `#fff`
- `--cc-section-category-border`: `#222a30`
- `--cc-toggle-on-bg`: var(--cc-btn-primary-bg)
- `--cc-toggle-off-bg`: `#667481`

### Color usage in the clone:
- Primary text: `#2c2f31`
- Secondary text: `#5e6266`
- Primary buttons: `#30363c` / `#000` hover
- Secondary buttons: `#eaeff2` / `#d4dae0` hover
- Backgrounds: `#fff` (light), `#161a1c` (dark contact section)
- Overlays: `rgba(0,0,0,.65)` / `rgba(0,0,0,.4)` / `rgba(0,0,0,.6)`
- Separators: `#f0f4f7`
- White/light text: `#fff` with various opacities (`/80`, `/60`, `/90`)

## Animation Techniques (GSAP Usage)

The original site uses **GSAP (GreenSock Animation Platform)** extensively for:

### 1. Timeline animations (`gsap.timeline()`)
- Sequenced entrance animations for hero content (title → description → button)
- Hover state transitions for buttons and nav items
- Page transition effects

### 2. ScrollTrigger (scroll-based animations)
- **Section reveals**: Elements fade in and move up (`y: 0` from `y: 50`) when entering viewport (`start: 'top 85%'`)
- **Parallax effects**: Mouse-follow parallax on hero section with `data-parallax` attributes
- **Progressive reveal**: Elements animate at different stagger intervals (`start: '+=0.2'`, `start: '+=0.4'`)
- **Buffer threshold**: `start: 'top 85%', end: 'bottom 15%'` (triggers before fully visible)

### 3. Hover interactions
- Scale transformations: `scale: 1.04` on button hover
- Color transitions: `background-color .25s ease, color .25s ease`
- Opacity changes: `group-hover:opacity-100` / `group-hover:opacity-100`
- Border color transitions on interactive elements

### 4. CSS variable transitions
- Smooth transitions on `:hover` states using `transition: background-color .25s ease, color .25s ease`
- Button hover states with `duration-300` (0.3s)

### 5. Reduced motion support
- `@media (prefers-reduced-motion)` queries to disable or simplify animations
- Transition duration overrides: `--cc-modal-transition-duration: 0s`

### 6. Scroll-linked animations
- Header fade/scroll behavior: hide on scroll-down, show on scroll-up
- Progress-based element positioning
- Scroll-position-driven color/opacity changes

## Notable Implementation Details

### 1. Inline state JSON
The entire site state is embedded as inline JSON in `data-nuxt-data`:
- Global settings, navigation links, CTA text, addresses
- Social media URLs (Instagram, LinkedIn)
- Opening hours, contact emails
- Newsletter text and mailchimp integration
- Modal tagline and default Og image
- This makes the HTML a fully-rendered SSR page with no additional API calls needed initially

### 2. CSS variables for theming
All design tokens (`--cc-primary-color`, `--cc-bg`, etc.) are defined as CSS custom properties
- Enables dark mode switching via `.cc--darkmode` class
- Centralizes theming for easy theming toggles

### 3. Fixed header with `pointer-events-none`
- Header is `fixed top-0 left-0` with `z-header` z-index
- `pointer-events-none` allows content interaction beneath
- Skip-link for accessibility: `href="#main"` with focus styles

### 4. Layered hero section
- Three-layer composition:
  1. Background video (`<video>` element, `loop`, `muted`, `playsinline`)
  2. Black overlay `bg-black/60` with `pointer-events-none opacity-0`
  3. Content layer at `bottom` with `grid-w max-md:flex items-end`
- Video has `preload="auto"` and `fetchpriority="high"`
- Fallback: if video fails, a poster image (`hero-poster.webp`) is used via CSS `background-image`

### 5. Grid subgrid for expertises
- Expertise cards use `grid grid-cols-subgrid gap-x-gutter`
- Creates a consistent 4-column grid regardless of nesting
- Each card: `h-64 w-full overflow-hidden rounded-3` with group hover states

### 6. Contact section with dark mode
- Contact section uses `bg-[#161a1c]` (the dark mode `--cc-bg-dark`)
- White text with `text-white/80` / `text-white/60` opacities
- Divider: `bg-[#161a1c]` section with `grid-w gap-6 md:grid-cols-2`

### 7. Google Maps iframe embedding
- Embedded map in contact section with `allowfullscreen` and `loading="lazy"`
- Fixed height (300px) with `border:0`

### 8. Cookie consent framework
- The `#cc-main` element and CSS block indicate a cookie consent manager
- Variables like `--cc-z-index: 2147483647` (max safe integer)
- Modal system with `.5rem` border radius and `.25s` transitions
- Dark mode variables for cookie consent panel

### 9. Responsive image strategies
- `srcSet` attributes on `<img>` tags with multiple resolutions
- `sizes` attribute: `sizes="(max-width: 1023px) 100vw, 100vw"`
- `object-fit: cover` and `object-position` for consistent cropping
- `loading="eager"` / `loading="lazy"` strategies

### 10. Skip-link accessibility
- Fixed-position `sr-only focus:not-sr-only` link at top-left
- Focus styles: `focus:px-16 focus:py-10 focus:bg-black focus:text-white focus:rounded-100`
- Jumps to `#main` anchor

### 11. Favicon and meta tags
- Multiple favicon sizes (192px, 16px)
- OpenGraph and Twitter meta tags in head
- `charset="utf-8"`, `viewport` meta, `theme-color` likely
- LD+JSON-LD organization schema with name, address, contact, logo

### 12. Video playing strategy
- `loop`, `muted`, `playsinline` attributes required for iOS/mobile autoplay
- `preload="auto"` for immediate loading
- `fetchpriority="high"` for hero video
- Fallback for browsers without video support

### 13. Tailwind CSS JIT classes used
The site relies heavily on Tailwind's JIT compiler with custom prefixes and values:
- `grid-w`, `col-span-full`, `xl:col-span-10` custom grid names
- `button-m`, `label-m`, `label-s` custom component classes
- `heading-xxs-semibold`, `heading-xxs-medium`, `heading-xs-medium` custom heading sizes
- `body-l`, `body-m`, `body-s` body text sizes
- `pm__badge`, `cm__title`, `cm__desc`, `cm__btn` custom PD-A components
- `duration-normal`, `duration-fast` custom transition durations
- `soft-grey`, `off-black`, `light-grey` custom color values
- `z-loader`, `z-header`, `z-10`, `z-3`, `z-4` custom z-index values
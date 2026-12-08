# premotio Static Clone

A faithful, self-contained static clone of the [premotio](https://premotio.com/) Awwwards Site of the Day, rebuilt for design study purposes.

## What This Clone Is

This is a static HTML/CSS/JS clone of the premotio website (https://premotio.com/), which was named Awwwards Site of the Day. The clone replicates the visual design, typography, color palette, layout, and animations of the original site using only vanilla HTML, CSS, and JavaScript — no build step, no build framework, and no external APIs required.

The original site is built with **Nuxt 3** (Vue 3) and uses GSAP for all animations. This clone recreates those animations using GSAP loaded from CDN, making it fully functional when opened directly in a browser.

## Original Site Credit

- **Original website:** https://premotio.com/
- **Awwwards page:** https://www.awwwards.com/sites/premotio
- **Design & development by:** premotio
- **Website by:** emotion (https://emotion-agency.com/?utm_source=premotio-website)

## How to Open

1. Ensure you have a modern web browser (Chrome, Firefox, Safari, Edge)
2. Open `index.html` directly by double-clicking it or dragging it into your browser window
3. No installation, build step, or server required — it's fully static

**File structure:**
- `index.html` — main HTML page with all sections
- `css/styles.css` — all design styles using CSS custom properties
- `js/main.js` — GSAP + ScrollTrigger animations
- `assets/` — images, fonts, and media:
  - `assets/fonts/` — Inter Tight webfont files (Regular, Medium, SemiBold, Bold)
  - `assets/images/` — SVG logos, icons, and reference images

## Faithfully Reproduced vs Approximated

### Faithfully reproduced:
- **Layout structure** — All sections (hero, devices, export, pricing, start, footer) with correct hierarchy
- **CSS custom properties** — Color tokens, spacing scale, border radii, shadows, font sizes all replicated
- **Typography** — Inter Tight font with all weights at matching sizes and line heights
- **Grid system** — 12-column responsive grid with proper gutter and margin logic
- **Color palette** — All base colors, neutrals, and semantic colors from the original `:root` tokens
- **App loader animation** — GSAP timeline with count fade-out and loader fade-out
- **Scroll reveal animations** — GSAP-powered fade-up reveals on headings and text elements
- **Marquee text animation** — Horizontal scrolling text with seamless loop
- **Price roll digit flip** — GSAP rotationX flip animation on hover
- **Nav hover underlines** — Expanding `::after` pseudo-element on link hover
- **App switcher toggles** — Dark/light mode pill with checked state
- **Footer layout** — Brand, links (Product/Socials/Legal), logo carousel, bottom credits
- **Responsive behavior** — Breakpoint transitions at 1024px and 640px

### Approximated:
- **Price roll number animation** — The rolling digit effect is recreated but the actual roll-up counting sequence from the original is approximated with a hover-triggered flip animation
- **Text roll character animation** — Character-by-character animation is approximated with CSS/GSAP reveals
- **Export section app-switcher** — Aspect ratio and resolution toggles have the same visual appearance but the Vue state management is replaced with static CSS
- **MCP/integration references** — Any external service integrations (AI apps, signup flows) are represented as static links
- **Nuxt-specific meta and state** — `__NUXT__` config, `importmap`, and server-rendered state are not included since this is static

## Assets

All assets have been downloaded into `assets/` with a browser User-Agent. Where original assets could not be retrieved, solid-color or gradient placeholders of the same dimensions are used instead.

## Dependencies

This clone uses GSAP and ScrollTrigger from CDN:
- `https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js`
- `https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js`

No other external dependencies or build tools are required.
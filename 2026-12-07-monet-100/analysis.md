# Technical Analysis: 100yearsmonet.com (Awwwards Site of the Day)

## Stack

- **HTML5** with minimal semantic structure; heavy use of `<div>` and `<canvas>`
- **CSS3** with inline `<style>` blocks and `@font-face` font loading; CSS custom properties (var()) for color tokens
- **JavaScript** (ES modules) — GSAP 3 + ScrollTrigger via CDN; one external module `app.js` (type=module)
- **WebGL / Three.js** — the 3D gallery is rendered via a WebGL canvas (`<canvas id="scene">`) using Three.js under the hood
- **Data-driven works** — `works-data.js` contains the array of 1,247 painting objects with titles, dates, images, and descriptions
- **Build step** — the live site uses Vite (`app.js?v=20261013-v29` chunks); this clone is fully static, no build required
- **Cloudflare analytics** — `static.cloudflareinsights.com/beacon.min.js`

## Layout System

- **Fixed-position layout**: header and footer are `position: fixed`, removing them from the normal flow. The `#journey` div has `height: 2000vh` to create an ultra-tall scroll container for section-based animations.
- **Viewport-relative units**: `clamp(16px, 2.8vw, 40px)` for gutter, `viewport-fit: cover` meta tag
- **CSS custom properties** root-level theming: `--mui-cream: #FCF4E9`, `--mui-ink: #282B36`, `--mui-night: #15141f`
- **Responsive breakpoints**: max-width 600px media query that switches footer to column layout, reduces header/nav padding, and adjusts caption font size
- **Pointer-events:none** on header/journey so mouse events pass through to the WebGL canvas underneath
- **`background: #000`** on both `html` and `body` with `overflow-x: hidden` to prevent horizontal scrolling

## Typography

| Element         | Font                   | Size   | Weight | Notes                        |
|-----------------|------------------------|--------|--------|------------------------------|
| Body copy       | Arial, sans-serif      | 12px   | —      | Fallback for main text       |
| Caption         | Georgia, serif         | 22px   | —      | Serif display text           |
| Caption small   | Arial                  | 11px   | —      | Letter-spaced, muted         |
| Header text     | Quelia (web font)      | 12px   | 100–900| Letter-spaced `.2em`, italic/styles available |
| UI/Sans         | Manrope (web font)     | 11–16px| 200–800| Default UI font              |
| JSON-ld         | N/A                    | —      | —      | Inline schema.org data       |

**Font loading**: `@font-face` rules for Quelia (display, wide weight range 100–900, italic) and Manrope (swap display, 200–800 weight). Preloaded via `<link rel="preload">` with `as="font"`.

## Color Palette

| Token           | Hex        | Usage                    |
|-----------------|------------|--------------------------|
| `--mui-cream`   | #FCF4E9    | Background accents, text |
| `--mui-ink`     | #282B36    | Primary text color       |
| `--mui-night`   | #15141f    | Alternative dark text    |
| —               | #000000    | Global page background   |
| —               | #e5dce9    | Body text color (light on dark) |
| —               | #777       | Secondary text (buttons) |
| —               | #111       | Active/selected state    |
| —               | #FBF4E6    | Hover state on links/buttons |

All colors are dark-mode oriented (`#000` background), with cream tint for contrast and Georgia serif for art-history credibility.

## Animation Techniques (GSAP)

The site is heavily driven by GSAP (GreenSock Animation Platform) with ScrollTrigger. Key patterns:

- **Timeline-based scroll animations** — `#journey` sections fade/slide in as the user scrolls, scrubbed to scroll position
- **`gsap.from()` on load** — header fades in from `y: -30`, captions stagger from offset
- **`gsap.to()` on interaction** — button hover color transitions, particle float animations
- **Mouse parallax** — mousemove event adjusts canvas Three.js camera position via GSAP
- **Reduced motion media query** — `prefers-reduced-motion` disables all GSAP animations
- **`toggleActions: 'play reverse pause reverse'`** — scroll-triggered elements reverse on scroll back
- **`scrub: 0.3`** — animation progress is tied to scroll progress smoothly
- **`stagger`** — sequential reveal of caption elements

## Notable Implementation Details

- **`scrollRestoration: 'manual'`** — visit always restarts from top via `scrollTo(0,0)` on load
- **`history.scrollRestoration`** — prevents browser from restoring previous scroll position
- **`viewport-fit: cover`** — iOS Safari edge-to-edge support
- **`max-image-preview: large`** robots meta; CDN CF-beacon for analytics
- **`writing-mode: vertical-rl`** on the Awwwards ribbon `#dl-project`; rotated `transform: rotate(180deg)`
- **Conditional WebGL**: `<noscript>` fallback shows a Georgia/serif text block for non-JS users
- **Awwards ribbon** — fixed `position: fixed`, `z-index: 999`, semi-transparent `background: rgb(10 10 12 / .55)` with `backdrop-filter: blur(8px)`
- **Preconnect / preload** — fonts and critical assets preloaded; `crossorigin` on font links
- **Schema.org JSON-LD** embedded in `<script type="application/ld+json">` for rich search results
- **Cloudflare Turnstile / bot detection** — hidden link element with `display: none` for fingerprinting/analytics
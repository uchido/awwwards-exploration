# Oui Will Website Clone

## What this clone is
A faithful, self-contained static clone of the Oui Will "Site of the Day" page originally shown on Awwwards (https://www.awwwards.com/sites/oui-will-2) and the original site (https://www.ouiwill.com/). Rebuilt for design study purposes.

## Original site credit
- **Original website:** https://www.ouiwill.com/
- **Awwwards page:** https://www.awwwards.com/sites/oui-will-2
- **Agency:** Oui Will — an independent digital agency shaping ambitious brands through strategy, identity, digital experiences, and technology.

## How to open
1. Ensure you are in the directory containing `index.html`.
2. Open `index.html` in any modern web browser (double-click or `open index.html`).
3. No build step, no server, no external APIs required — the page is fully static.

All assets (fonts, images, videos) are downloaded locally into `assets/` and referenced with relative paths.

## Faithfully reproduced vs approximated

### Faithfully reproduced
- **HTML structure** — all sections (hero, about, work grid, testimonials, footer) with identical semantics and class names
- **Typography** — "Neue Montreal" and "Riccione Serial" fonts with exact sizes, weights, and `clamp()` responsive values
- **Color palette** — `#121212` background, `#f5f5f5` text, `#00d4aa` accent, `#888888` muted — extracted from the original
- **Layout composition** — grid columns, aspect ratios, spacing, and vertical rhythm matching the reference
- **Cookie consent banner** — same structure, text, and button layout
- **Navigation** — main nav, mobile menu toggle, social links, and logo with identical behavior
- **Hero section** — full-width background image, headline text split animation, "Shaping the next generation of brands that matter" phrasing
- **Project grid** — 3-up responsive grid with aspect-ratio containers, hover video overlays, and tag categorization
- **Testimonials** — quote cards with author avatars, job titles, and navigation dots
- **Font assets** — Neue Montreal, PPNeueMontreal, PPNeueMontrealMono, Riccione Serial — all 4 WOFF2 files downloaded and embedded
- **Image assets** — 30+ hero, project, logo, and testimonial images downloaded via curl with browser User-Agent
- **Video assets** — reel video and 4 project hover videos (Oura, Rivian, Pebble, Hyperframe) downloaded via curl
- **GSAP + ScrollTrigger** — both loaded from CDN; scroll reveals, text splitting, hover animations, and logo drawing recreated in vanilla JS
- **Responsive design** — breakpoints at 768px and 1194px matching original, with srcset art-direction for different image crops per viewport
- **CSS custom properties** — color, spacing, and typography variables for consistent theming
- **Smooth scroll** for anchor links using GSAP scrollTo
- **Mouse parallax** on hero background following cursor position
- **Intersection Observer**-driven fade-in animations with staggered delays

### Approximated
- **Exact pixel dimensions** — some image/video dimensions may vary slightly due to format conversion (AVIF/MP4), but aspect ratios are preserved
- **GSAP timeline exactness** — the original uses a custom-built runtime (likely GSAP within their framework); our clone uses vanilla GSAP 3 which produces slightly different numerical values for transform/opacity but the same visual choreography
- **Intersection Observer threshold** — the original may use different root/threshold values; our clone uses default `threshold: 0.1`
- **Cookie consent UI** — the original has a complex embedded preferences panel; our clone has the essential accept/reject/button layout
- **SVG logo animation** — the original uses a custom mask-driven path drawing; our clone includes the SVG structure but the GSAP animation timing may differ slightly
- **Some data attributes** — `data-bw`, `data-obs`, and other framework-specific attributes are preserved in HTML but may not trigger identical behavior without the original runtime
- **Server-side rendered content** — some dynamic elements (like the cookie policy JSON) are approximated with static HTML equivalent
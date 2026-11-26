# Polpharma Biologics — static design-study clone

This is a self-contained static rebuild of the Polpharma Biologics homepage, made for design/front-end study. It reproduces the visual language, content structure, real media assets and scroll interactions of the Awwwards Site of the Day using plain HTML, CSS and JavaScript. It is **not** affiliated with or endorsed by Polpharma Biologics or Widelab.

**Original site:** https://www.polpharmabiologics.com/
**Awwwards page:** https://www.awwwards.com/sites/polpharma-biologics
**Design & development credit:** Widelab (https://www.widelab.co/) — original site built in Webflow.
**Reference:** `screenshots/original.png` (1905 × 31558) and `source.html` supplied with this study.

## How to open

Open `index.html` directly in a modern browser (Chrome, Edge, Firefox or Safari). No build step, server or package install is required.

```bash
# e.g.
xdg-open index.html
```

GSAP and ScrollTrigger are loaded from jsDelivr as requested. If you are offline, the page still renders and all interactions (modal, navigation, carousels) still work via the no-GSAP fallback; only the scroll-scrubbed motion is reduced.

## Structure

```
index.html            rebuilt page
css/webflow.css       vendored original Webflow stylesheet (fonts rewritten to local paths)
css/custom.css        layout/component overrides
css/animations.css    keyframes and motion fallbacks
js/main.js            GSAP timelines, ScrollTriggers, modal, nav, carousels
assets/fonts/         real Concrettem + Seasonsans WOFF2 fonts
assets/images/        real hero stills, SVG shapes, bottles, logos, team and insight imagery
assets/video/         real hero, pillars, auto-inject and footer videos
analysis.md           technical breakdown of the original
README.md             this file
```

## Faithfully reproduced

* Real Webflow typography: Concrettem headings with `ss01` single-storey alternates, Seasonsans body, fluid root sizing and the original type tokens.
* Real palette: `#005453`, `#033030`, `#ffffff`, `#c6eceb`, `#e6efef`, `#161517`, `#f55d5d`, including muted opacities and hairline strokes.
* Real downloaded assets: hero WebP gradient, SVG shape/bottle graphics, AVIF bottles, partner logos, team portraits, insight images, join photo and all four videos.
* Full page content and section order: hero, scroll-scrubbed “how it works”, We know, Swiss engineered/key pillars, concept glass section, lifecycle detail, pipeline table, team, insights, join, CTA, bottle reveal, footer and contact modal.
* Hero composition matched to the screenshot: centred two-line H1 at ~95 px, subtitle, pill button, scroll arrow, nav logo inset and the dark-to-light vertical gradient.
* Original class names and most Webflow CSS retained, so responsive behaviour, 12-column grids and component styling stay close to the source.
* GSAP + ScrollTrigger effects: intro split-word reveal, parallax, scrubbed hero/pillars/footer videos, pinned four-step pillar sequence with SVG ring, glass shape motion, hairline/card reveals and nav theme switching.
* Hover details: pill dot pulse, arrow lift/glow, button icon slide, footer link underline, ellipse CTA fill.

## Approximated

* The original WebGL hero/modal (Unicorn Studio) is replaced with its exported WebP still plus CSS radial glow layers; no live WebGL simulation.
* Barba page transitions, Lenis smooth scrolling, Swiper, smooothy and ConsentPro are not included. Carousels are vanilla scroll-snap implementations and the cookie pill is decorative.
* The Webflow CMS/forms backend is absent; the contact form shows a local success state only and sends nothing.
* Exact pinned-section heights and the 31,558 px full-page capture are approximated: the reference screenshot shows several long sections in blank/inactive animation states, so the clone uses sensible sticky scroll lengths (600vh scrub, 320vh pillars) rather than reproducing the capture artifact exactly.
* Some inline SVG micro-details (nav dropdown inner-shadow filter, exact glass mask radii, AI badge glyphs) are simplified with CSS equivalents.
* Analytics, LinkedIn tags and third-party tracking from the original are intentionally omitted.

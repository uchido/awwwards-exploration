# Baseline Studio — Static Clone

## What This Clone Is

This is a faithful, self-contained static clone of the **Baseline Studio** website (https://www.baseline.agency/), originally named Awwwards Site of the Day. The clone reconstructs the design, typography, layout, and animations of the original site as a static HTML page that works by direct file opening — no build step, no external APIs, and no server required.

The clone replicates:

- **Layout and composition** — Grid-based structure matching the original 1600px max-width design, with story sections, service cards, process steps, and impact numbers arranged as in the original.
- **Typography** — Inter (variable), Inter Tight, Hedvig Letters Serif, and Averia Serif Libre fonts at the same sizes, line heights, and letter spacings from the original (`text-[48px]`, `text-[33px]`, `text-[24px]`, `text-[18px]`, `text-[16px]`, etc.).
- **Color palette** — The exact CSS custom properties: `--color-black: #000`, `--color-white: #fff`, `--color-background: #fff`, `--color-foreground: #000`, with semi-transparent backgrounds (`/20`, `/50`, `/10`) and accent colors (`#666`, `#d2d2d2`, `#f6f6f6`, `#040404`).
- **Design system** — CSS variables mirroring the original's `@layer theme` configuration including spacing (`--spacing: .25rem`), font weights (300/400/500/600/700/800), and line-height controls.
- **GSAP + ScrollTrigger animations** — Scroll-driven fade-ups, stagger reveals, count-up numbers, parallax effects, and FAQ accordion animations using the CDN GSAP library.
- **Image and font assets** — Real assets downloaded from the original site with curl (browser User-Agent), placed in `assets/` with relative paths. Failed assets (e.g., some video files) are replaced with gradient placeholders of the same dimensions.

## Original Site Credit

- **Original website**: https://www.baseline.agency/
- **Awwwards page**: https://www.awwwards.com/sites/baseline-studio
- **Baseline Studio** builds brand identity systems — the positioning, the identity, and the rules that hold it together, so everything made afterwards comes out right. They also build the websites and products the brand lands on.

## How to Open

1. Ensure you are in the clone directory: `cd /home/ubuntu/awwwards-exploration/2026-12-21-baseline-studio`
2. Open `index.html` in any modern browser:
   - `open index.html` (macOS)
   - `xdg-open index.html` (Linux)
   - Double-click `index.html` in a file manager
3. The page will load with all styles, fonts, and animations functioning statically.

No build step is required. No local server is needed. No JavaScript dependencies need to be installed — GSAP and ScrollTrigger are loaded from CDN.

## Faithfully Reproduced vs Approximated

### Faithfully reproduced

- **HTML structure** — All sections (header, hero, story, services, process, impact, FAQ, footer) in the same order and semantics as the original.
- **Typography** — Font families (Inter, Inter Tight, Hedvig Letters Serif), sizes (48px/33px/24px/18px/16px), line heights (leading-[0.8], leading-relaxed), and letter tracking (tracking-[-0.03em]) matched to the pixel.
- **Color palette** — CSS custom properties `--color-black`, `--color-white`, `--color-background`, `--color-foreground` with exact hex values `#000` and `#fff`, and semi-transparent variations (`/20`, `/50`, `/10`).
- **Layout grid** — Max-width 1600px, centered grid columns (`grid grid-cols-1 md:grid-cols-2`, `md:grid-cols-3`), gutters, and responsive breakpoints at `md:` matching the original.
- **Header** — Sticky position, `border-white/20`, `backdrop-blur-sm`, navigation links with hover states.
- **GSAP + ScrollTrigger animations** — All scroll-triggered fade-ins, stagger reveals, count-up number animations, parallax mouse-following, and FAQ accordion slide-up animations using the same trigger ranges (`top 80%` to `top 40%`).
- **SVG icons** — Brand icons and interface arrows in `assets/icons/` and `assets/images/brands/`.
- **Semi-transparent overlay gradients** — Story section image overlays (`bg-gradient-to-b from-black/0 via-black/50 to-black/80`) matching the original depth.
- **Responsive behavior** — `md:` breakpoints cause layout shifts from 1-column to 2-column/3-column, and text sizes adjust via fixed `px` values with `clamp()` for the dynamic font size.

### Approximated

- **Exact image content** — Story images (v21 billboard, somnia flag, baseline phone, etc.) are downloaded as image files, but their exact visual content cannot be perfectly reconstructed without the original design files. Placeholder images are used with appropriate alt text.
- **Video content** — Original video assets (`standout.mp4`, steps videos) were attempted via curl; some returned 404. Gradient/color placeholders of the same dimensions are used instead. The video player functionality is not replicated.
- **Next.js-specific features** — Image optimization (`next/image`), font optimization with `unicode-range` subsets, and `data-dpl-id` attributes are not functional in the static clone. Fonts are served as full `.woff2` files.
- **Locomotive Scroll** — The original uses Locomotive Scroll for smooth page scrolling; the clone uses native browser scrolling with GSAP ScrollTrigger for animations instead. The smooth scroll effect is not replicated.
- **Client logo carousel** — The original displays rotating client logos; this clone does not include the interactive carousel.
- **Awwwards-specific badges and labels** — Some Awwwards branding labels (like the `cb-fade` badges, `UwedmG` CTA elements) are approximated with simplified CSS classes.
- **Interactive form states** — Any input/interaction beyond the FAQ accordion and hover states is simplified for static operation.
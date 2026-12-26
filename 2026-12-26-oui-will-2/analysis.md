# Analysis: Oui Will Website Clone

## URL
- Original: https://www.ouiwill.com/
- Awwwards: https://www.awwwards.com/sites/oui-will-2

## Stack
- **HTML5** with semantic structure (nav, main, section, footer)
- **CSS3** with custom properties (colors, spacing, typography)
- **Vanilla JS** with GSAP 3 + ScrollTrigger for animations
- No build step, no frameworks — fully static
- Fonts loaded via preload + `@font-face` with WOFF2 format
- Images in AVIF/WebP format with fallback `<source>` elements
- SVG for logo animation and cookie icons
- Data attributes for GSAP-targeted text splitting and scroll animations

## Layout System
- **CSS Grid** for main content grids (project cards, testimonials, footer links)
- **CSS Flexbox** for navigation, about section, and component layout
- **Position: fixed** for cookie banner, navigation, and loader
- **Aspect-ratio** utility for responsive images and video containers
- **CSS Custom Properties** (variables) for color theming: `--bg: #121212`, `--accent: #00d4aa`, etc.
- **Mobile-first** responsive design with media queries at 768px and 1194px breakpoints
- **Grid template columns** auto-fit/minmax for responsive project grid: `repeat(auto-fit, minmax(280px, 1fr))`
- **Image preloading** with `srcset` and `media` media queries for art-directed assets (different sizes per breakpoint: lg/sm/xs)

## Typography
- **Primary font:** "Neue Montreal" (WOFF2) — used for all headings and UI text
- **Secondary font:** "Riccione Serial" (WOFF2) — used for accent/text elements
- **Mono font:** "PPNeueMontrealMono" (WOFF2) — for code/logotype elements
- Font sizes use `clamp()` for responsive scaling (e.g., `clamp(4rem, 15vw, 12rem)` for h-xxl)
- Text splitting via `data-split` attribute: `words:{wrap:clip}` — GSAP animates individual spans
- Color: `WT` class uses `-webkit-text-stroke: 1px var(--accent)` with `color: transparent` for outlined text
- Heading hierarchy: h-xxl (hero), h-xxs (section subheads), h-l (large testimonial p), h-s (small titles)

## Color Palette
- `--bg: #121212` — primary background (very dark charcoal)
- `--text: #f5f5f5` — primary text (light gray)
- `--text-muted: #888888` — secondary text (medium gray)
- `--accent: #00d4aa` — accent color (cyan-teal)
- `--accent-hover: #00f5bb` — accent hover (lighter cyan-teal)
- `--card: #252525` — card/panel backgrounds
- `--border: #333333` — border dividers
- Used consistently across: hero background, navigation, cards, footers, buttons

## Animation Techniques (GSAP)
- **GSAP 3** loaded from CDN: `https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js`
- **ScrollTrigger** loaded from CDN: `https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js` — registered via `gsap.registerPlugin(ScrollTrigger)`
- **Loader animation:** `.waiter` fades out, `#intro` expands to full width — uses `gsap.timeline()` with `power3.out` easing
- **Text split animation:** Headline "Shaping the next generation of brands that matter" splits into individual spans animated with `stagger: 0.1` and `y: 30` opacity reveal
- **Mobile menu:** Hamburger icon transforms with `rotate(45deg)` / `rotate(-45deg)` and opacity animation on span children
- **Cookie consent banner:** Fade/slide up from bottom on page load
- **Project grid items:** Staggered reveal from `y: 50` with scale transition on scroll intersection (Intersection Observer + GSAP)
- **Testimonial cards:** Staggered x-offset reveal (alternating left/right) on scroll
- **Video reel:** Fixed-position video player with play button, pause/sound toggles, and seek bar
- **Hover videos:** Each project item (`aPrj`) has a muted `<video>` element with `loading="none"` that plays on mouse enter, pauses on mouse leave — CSS `opacity: 0` → `1` transition on hover `.resplg` div
- **Smooth scroll** for anchor links using `gsap.to(window, { scrollTo: { y: target, autoKill: true } })`
- **Mouse parallax** on hero background: `mousemove` event moves background gradient/element based on cursor position (`clientX/clientY` relative to window center)
- **Intersection Observer** used for fade-in-up animations on section entries, with `data-delay` staggering
- **Timeline coordination:** Cookie banner, loader, and headline animations sequenced with specific delays (1s, 1.5s, 1.8s, etc.)

## Notable Implementation Details
- **Cookie consent management** embedded as JSON data in `<script id="sty-read">` — includes Google Analytics tracking, GPC signal handling, and preference persistence
- **Logo animation:** SVG path-drawing of "ouiwill" word using mask-driven stroke animation with `pathLength=1` and `stroke-dashoffset` from 1→0 — controlled via JS/GSAP
- **Preload scanner:** `<link rel="preload">` elements for fonts, images, and stylesheet with `as=` attribute and `crossorigin="anonymous"` — enables browser prefetching
- **Responsive art direction:** Different image crops per breakpoint using `<picture>` element with `media` queries for portrait/landscape ratios (2160/1350 lg, 1080/674 sm, XS variants)
- **Data-attribute-driven animations:** `data-auto`, `data-srcsm`, `data-srclg`, `data-target`, `data-split`, `data-idx`, `data-bw` — all consumed by GSAP or vanilla JS
- **`data-bw="1"`** on Hyperframe project link — triggers black-and-white filter variant
- **`aria-label`** and **`aria-controls`/`aria-expanded`** attributes for accessibility throughout navigation, menu, and dialog elements
- **Canvas elements** (`#webgpu`, generic canvas) present but not functionally used in the clone
- **Hidden `div#app`** root container — all content rendered inside, enabling SPA-like transitions without page reload
- **Button styling:** `.aLnk` / `.aLnk-t` / `.aLnk-arr` classes with inline SVG arrows, hover color transitions, and `data-id`/`data-url` for modal/contact linking
- **Footer clock/calendar widget** using SVG paths for dial, hand, and minute indicators — purely decorative, no JS interaction
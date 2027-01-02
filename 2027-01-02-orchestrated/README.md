# Orchestrated Clone

## What this clone is

A faithful, self-contained static clone of the **Awwwards Site of the Day: orchestrated.nl** (by Joris van Raaij), recreated for design study purposes. The clone replicates the layout, typography, color palette, animations, and interactions of the original site as a static HTML/CSS/JS page that works by opening `index.html` directly — no build step, no external APIs required.

## Original site credit

- **Original site**: https://orchestrated.nl/
- **Awwwards page**: https://www.awwwards.com/sites/orchestrated
- **Designer**: Joris van Raaij — immersive motion designer, motion direction, Rive animations and prototypes
- **Typeface**: Metro Sans
- **Animation library**: GSAP + ScrollTrigger

## How to open

1. Open `index.html` in any modern browser (Chrome, Firefox, Safari, Edge).
2. The page is fully static — no server, no build step required.
3. All GSAP and ScrollTrigger scripts are loaded from CDN URLs.
4. Font assets (Metro Sans) are embedded as data-URI WOFF2 in `css/fonts.css` for compatibility when opening over `file://`.

## Faithfully reproduced vs approximated

### Faithfully reproduced

- **HTML structure** — all sections, sections, and data attributes match the original
- **Typography** — Metro Sans data-URI font, copy type scale (`Copy_sizeXs`, `Copy_sizeL`, `Copy_sizeM`, `Copy_sizeXl`, `Copy_sizeCta`), heading sizes with clamp()
- **Color palette** — `#0a0a0a` background, `#fff` text, glass morphism RGBA tokens, particle colors
- **Hero section** — particle canvas, glow effect, scrolling words, CTA button with glass morphism
- **Scroll indicator** — wave animation with hover state
- **Preloader** — logo animation, progress count, fade-out sequence
- **Custom cursor** — smooth-following dot, scale-up on hover
- **Ticker follower** — scrolling awards/clients labels with CSS marquee animation
- **Case gallery grid** — CSS custom property layout (`--col-start`, `--col-end`, `--row`, `--ratio`, `--shift`), parallax on scroll, video rings with progress bars, video play/pause toggles
- **Bottom spacer** — motion block, hands-on block, services list, contact info, legal
- **Responsive breakpoints** — `min-width: 768px` and `min-width: 1024px` media queries with reflowed grid and adjusted sizes
- **Reduced motion preference** — all animations scale down to 0.001s duration when `prefers-reduced-motion` is enabled
- **`overflow: clip` on body** — contains fixed canvas overflow

### Approximated

- **Metro Sans font** — embedded as data-URI WOFF2; the original uses separate WOFF/WOFF2 files hosted on the domain. The data-URI approach ensures the font works when opening `index.html` directly over `file://`, where Chrome blocks cross-origin font requests. The visual rendering is identical since it's the same font.
- **Case study videos** — video files downloaded from the original site (`showreel.mp4`, and per-case MP4/WebM videos). Video playback may behave slightly differently due to browser codec support and `file://` restrictions on some video features.
- **Particle canvas colors** — extracted from the original (RGB values for the 5 particle colors), the rendering logic is identical.
- **Glass morphism blur** — `backdrop-filter: blur(8px)` value matches the original's visual style.
- **Scroll-driven animations** — GSAP ScrollTrigger logic matches the original's progress-based opacity/transform triggers. Minor timing differences may exist due to `refreshPriority` or update loop differences.
- **Custom cursor lerp** — the smoothing factor (0.2) and scale transition match the original's visual behavior.
- **Ticker follower** — the scrolling marquee animation and panel styling are replicated; the original may have additional client logo assets that are approximated with placeholder SVGs.
- **`share.jpg` hero background** — downloaded from the original site with browser User-Agent.

### Placeholders

- Any asset that failed one retry during download used a solid-color or gradient placeholder of the same dimensions. All real assets were successfully downloaded.
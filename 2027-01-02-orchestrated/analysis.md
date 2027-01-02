# Orchestrated Clone — Analysis

## Technical Stack

- **HTML5** with semantic markup, data attributes for JS hooks, and `noscript` fallback
- **CSS** organized into 4 files: `base.css` (reset, tokens, typography), `components.css` (preloader, header, hero, indicators, overlays, cursor), `sections.css` (about, collaborations, cases gallery, bottom spacer, case overlay), `fonts.css` (Metro Sans data-URI fonts)
- **JavaScript** vanilla ES5 (IIFE patterns), GSAP 3 (CDN) + ScrollTrigger (CDN) for all animations and scroll-driven effects
- **Fonts**: Metro Sans embedded as data-URI WOFF2 in `fonts.css` for `file://` compatibility (Chrome blocks cross-origin font fetches from null origins)
- **Assets**: images, videos, and share.jpg downloaded from original site with browser User-Agent; Metro Sans WOFF/WOFF2 files retained in `assets/fonts/`

## Layout System

- **Fixed-height hero** (`100svh`) with `position: fixed` canvas container behind all content
- **`data-hero-canvas`** div contains the particle canvas and glow overlay
- **`contentVeil`** fixed cover that fades in as the About section takes over the viewport
- **Negative margin sections** (`margin-block-start: -110vh`, `margin-block-start: -65vh`) pull sections "under" the fixed hero, creating a seamless transition
- **CSS custom properties** (tokens) for glass morphism: `--glass-bg`, `--glass-bg-hover`, `--glass-outline`, `--glass-outline-hover`, `--glass-blur`
- **Grid-based case gallery** using CSS custom properties: `--col-start`, `--col-end`, `--row`, `--ratio`, `--shift`
- **Flex-column layout** for most sections with `gap` spacing based on `vh`/`vw` clamp values
- **`overflow: clip`** on `body` to contain the fixed canvas and prevent scroll overflow

## Typography

- **Font family**: "Metro Sans", sans-serif — embedded as data-URI WOFF2
- **Type scale** (from `base.css` copy classes):
  - `.Copy_sizeXl__gRL3h`: 3.125rem, 120% lh, uc
  - `.Copy_sizeL__qiLnx`: clamp(1.5rem, ..., 2.5rem), 120% lh, ls -0.05em
  - `.Copy_sizeM__o6bFu`: clamp(1.25rem, ..., 1.875rem), 120% lh, ls -0.05em
  - `.Copy_sizeS__NJFjl`: clamp(1rem, ..., 1.25rem), 120% lh, ls -0.05em
  - `.Copy_sizeXs__fSPI_`: 0.9375rem, weight 500, lh 120%, uc
  - `.Copy_sizeCta__ugj87`: clamp(0.75rem, ..., 0.9375rem), weight 500, lh 120%, uc, center
- **Body**: 16px default (implied), #fff, antialiased
- **Headings**: clamp-based fluid sizes (e.g., `.CasesGallery_title__zHYFF`: clamp(3rem, 11vw, 9rem); `.BottomSpacer_eyebrow__QTSQN`: 13px, uc, ls 0.08em)
- **Text wrapping**: `text-wrap: balance` on about text, `text-wrap: pretty` on descriptions

## Color Palette

- **Background**: `#0a0a0a` (near-black)
- **Text**: `#fff` (white), with `hsla(0, 0%, 100%, 0.3-0.55)` for muted/secondary text
- **Glass morphism**: `rgba(28, 28, 28, 0.6)` (glass-bg), `rgba(48, 48, 48, 0.6)` (glass-bg-hover), `rgba(255, 255, 255, 0.14)` (glass-outline), `rgba(255, 255, 255, 0.22)` (glass-outline-hover)
- **Accent/orange particles**: RGB values from particle field (255, 214, 165), (255, 178, 214), (206, 178, 255), (255, 244, 232), (255, 236, 196)
- **Scroll wave**: `rgba(255, 255, 255, 0.9)`
- **Borders/accents**: `#fff` for selection, focus rings, cursor dot; `hsla(0, 0%, 100%, 0.45)` for secondary text

## Animation Techniques (GSAP + ScrollTrigger)

All animations are GSAP-driven. Key patterns:

- **Timeline sequencing** (`gsap.timeline()`) for preloader, hero intro, and overlay transitions
- **`fromTo`** for entrance animations (opacity + translateY/scale with `stagger` and `ease: "power3.out"`)
- **`scrollTrigger`** for scroll-driven animations:
  - **Hero words fade/translate** based on scroll position (`y: -24` above 200px, restore below 100px)
  - **Header bar hide/show** on scroll (y: -16 / opacity 0, restore with ease "power3.out")
  - **Scene + veil fade** as About section enters (`onUpdate` progress-based opacity changes with cubic ease)
  - **Case frame reveals** (`once: true`, `enter` triggers opacity + y animation)
  - **Progress bar** on reel video (`--progress` property animation)
- **`gsap.set`** for initial states (opacity: 0, y: 44 on case frames, autoAlpha on preloader elements)
- **`overwrite: true`** to avoid animation conflicts
- **`prefers-reduced-motion`** media query: reduces all animations to 0.001s duration
- **`document.fonts.ready`** + `OS.ST.refresh()` to refresh ScrollTrigger after fonts load
- **`lerp`** for smooth cursor following (0.2 factor)
- **Canvas animations** (particles, scroll wave) driven by `requestAnimationFrame` with independent timers
- **Hover-dependent color changes** on CTA button, credits button, linkedIn label (scale transform on hover)
- **`autoAlpha`** (GSAP) which toggles both `opacity` and `visibility`
- **Delay staging** (`delay: 0.12`, `0.25`, `0.6`) for sequential reveals

## Notable Implementation Details

- **`data-` attributes** everywhere for JS targeting — no CSS selectors based on component structure
- **`js .no-gsap`** class guards: if GSAP fails to load, all GSAP animations fall back to immediate style changes; `.no-gsap .CasesGallery_frame__V0_K6` stays `opacity: 1`
- **`data-done`** attribute on preloader to signal completion and hide the preloader
- **`data-pointer-seen`** on `<html>` to toggle custom cursor visibility
- **`data-reel-open` / data-case-open / data-credits-open** toggle states for overlays
- **`skip-link`** fixed at top-left for keyboard accessibility
- **`preloader`** sequence: particle scale/y animation, progress count, logo fade-out, sound line fade-in
- **`hero words`** split by child `div` (Orchestrated / Immersive / Motion / Design) with proximity-based color highlighting on pointer move
- **`scene + veil`** ScrollTrigger: as About section scrolls into view, veil opacity animates from 0 to 1, scene canvas fades out
- **`cases gallery`** parallax: `data-depth` attribute on each frame controls y-offset of media (scale + translate3d)
- **`video rings`** — progress circle uses `stroke-dasharray` / `stroke-dashoffset` calculated from `2 * PI * radius`
- **`custom cursor`** — `position: fixed` dot with lerp-smoothed following, scale-up on hover of interactive elements
- **`ticker follower`** — marquee-style scrolling awards/clients labels in fixed sidebar, CSS `animation: tickerScroll`
- **`sound line`** click — dismisses sound line, starts ambient oscillator, shows scroll indicator if conditions met
- **`reel overlay`** — modal video player with progress bar, seek knob, play/pause, ESC to close
- **`credits overlay`** — simple fade-in grid of typography information (typeface, motion library, contact)
- **`case overlay`** — dynamic inner content from clicked case figure, supports image or video
- **`meta viewport`**: `width=device-width, initial-scale=1`
- **`noscript` fallback**: reveals `.pageRoot`, sets hero canvas background image, shows preloader logo background
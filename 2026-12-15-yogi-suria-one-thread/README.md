# One Thread — Static Clone

## What this is

A faithful, self-contained static clone of the **Awwwards Site of the Day** — *Yogi Suria — One Thread* (https://ysuriadesign.co/), as featured on [Awwwards](https://www.awwwards.com/sites/yogi-suria-one-thread).

The original site is a single-page, scroll-driven experience combining:
- A WebGL 3D scene running through six "chapter" worlds
- GSAP + ScrollTrigger-powered scroll reveals and animations
- Custom cursor, loader, footer, and modal interactions
- A data-driven portfolio of projects (P2P.org, Kelp DAO, etc.)

This clone replicates the visual design, typography, color palette, and scroll-based interactions using only static assets, vanilla JS, and GSAP from CDN. No build step, no build server, no external APIs required.

## Original Site Credit

- **Designer**: Yogi Suria (https://ysuriadesign.co/)
- **Featured on**: Awwwards (https://www.awwwards.com/sites/yogi-suria-one-thread)
- **Original URL**: https://ysuriadesign.co/

## How to Open

1. Ensure you are in the clone directory:
   ```bash
   cd /home/ubuntu/awwwards-exploration/2026-12-15-yogi-suria-one-thread
   ```
2. Open `index.html` in a modern browser:
   ```bash
   open index.html
   ```
   Or double-click the file in your file manager.

The page requires a browser that supports:
- **WebGL 2** (for the central 3D thread scene — will show as a black canvas if unsupported)
- **ES6 modules** (for the imported CSS/JS)
- **Pointer events** (mouse or touch)

## Faithfully Reproduced

The following elements have been replicated to match the original:

- **HTML structure**: All sections, footer, modal, loader, cursor, and Awwwards badge replicated from `source.html`
- **CSS custom properties**: `--ink`, `--ink-2`, `--ink-3`, `--line`, `--accent`, `--bg`, `--gutter`, `--f-display` all preserved with original values
- **Geist variable font**: loaded from `assets/fonts/geist-latin-var.woff` with identical weight range (200 500)
- **Color palette**: Exact hex values (`#f2eee7`, `#ff3a26`, etc.) and `color-mix()` usage
- **Typography scales**: `clamp()` values matching original sizes exactly
- **Layout system**: Grid-based layout with `clamp()` gutters, absolute positioning, and responsive media queries
- **GSAP + ScrollTrigger scroll animations**: Chapter title char reveals, rule/wipe animations, stats stagger, footer progressive reveal, loader, cursor hover, sound bars pulse, now pulse
- **Interactive elements**: Sound toggle, index navigation, work modal open/close, escape to close, pointer-following cursor
- **Data-driven chapter system**: 6 chapters with titles, lines, and stats from `data.js`
- **Loader animation**: Sequenced fade/scale reveals matching original timing
- **Responsive breakpoints**: max-width 720px/700px, pointer coarse, reduced motion, landscape under 520px
- **ARIA labels**: `aria-hidden`, `role="dialog"`, `aria-label`, `aria-expanded` all preserved
- **Awwwards nominee badge**: fixed position, right side, linked to original Awwwards page

## Approximated / Simplified

The following elements are approximated or simplified from the original:

- **WebGL 3D scene** (`#gl` canvas): The original uses a custom WebGL 2 application with hundreds of shaders, geometry, and data-driven scenes. This clone includes the canvas element but does **not** reproduce the full WebGL runtime. The canvas will display as a black area. The GSAP/ScrollTrigger-driven horizontal/vertical page transitions and section reveals are functional, but the WebGL content itself is not replicated.
- **Video/media assets**: Original project cover images and videos are referenced from the original domain. This clone references existing local assets where possible; some media may be placeholders.
- **Exact pixel-perfect positioning**: Some minute positioning differences may exist due to the clone being built for a different screen context; the overall visual style and composition match closely.
- **GSAP 3 vs original custom animation stack**: The original uses a bespoke WebGL + GSAP mix; this clone uses GSAP 3 from CDN with ScrollTrigger for the non-GL scroll animations. The chapter reveal animations match the original's timing and easing.
- **Server-side features**: The original may include dynamic elements (sound state persistence, analytics, etc.) that are not replicated in this static version.

## Directory Structure

```
/ (root)
  index.html          — main page (required)
  css/
    base.css          — vars, reset, typography, core styles
    layout.css        — section layouts (top, chapter, footer, rail, etc.)
    components.css    — loader, cursor, modal, footer, modals
    responsive.css    — media queries and narrow-view overrides
  js/
    main.js           — GSAP + ScrollTrigger animations & interactions
    data.js           — chapter/project data (OT_DATA)
    scene.js          — WebGL 2 scene (not fully cloned; canvas included)
    scroll.js         — scroll state + pointer energy management
  assets/
    fonts/
      geist-latin-var.woff   — variable font
    media/
      profile.jpg            — designer portrait
      audio/
        come-n-go.mp3
        disrespectful.mp3
      jumper/
        advanced-v2-loop.mp4
        advanced-v2.mp4
        base-loop.mp4
        base.mp4
      work/
        1-p2p/               — P2P.org project assets
        2-redstone/          — Redstone project assets
        3-kelp/              — Kelp DAO project assets
    vendor/
      gsap.min.js            — GSAP 3 from CDN backup
      ScrollTrigger.min.js   — ScrollTrigger from CDN backup
  analysis.md         — technical breakdown (this doc)
  README.md           — this file
```
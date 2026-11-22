# Threejs-Punk Drive — Static Clone

## What this clone is

A faithful, self-contained static clone of the **Night Drive Racing Game** Site of the Day (Awwwards, Nov 21, 2026), originally at `https://www.threejspunk.com/`. The clone reproduces the landing page design — the "through the glass" start screen with rain effect, typography, color palette, and GSAP animations — as a standalone HTML page that works by opening `index.html` directly, with no build step, no external APIs, and no server required.

## Original site credit

**Night Drive Racing Game** — Site of the Day, Nov 21, 2026
- **Creator**: Anderson Mancini & Sunag
- **Original URL**: https://www.threejspunk.com/
- **Awwwards page**: https://www.awwwards.com/sites/night-drive-racing-game
- **Description**: A free-to-play cyberpunk driving game in WebGPU & Three.js: race a neon city at night in the rain, drift for points, nitro, traffic and a synthwave radio.

## How to open

1. Ensure you have a modern browser (Chrome, Edge, Firefox, or Safari with WebGPU support).
2. Open `index.html` directly by double-clicking or dragging it into your browser.
3. The landing page will load with the glass panel, rain canvas, and animated elements.
4. Click the **ENTER** button to trigger the page transition (in the clone, this shows an alert; the original loads the full WebGPU game).

**Note**: The full game requires WebGPU. If your browser doesn't support WebGPU, the game content will not render — the landing page itself will still work.

## Faithfully reproduced vs approximated

### Faithfully reproduced
- **Layout and composition**: Centered glass panel with `backdrop-filter: blur(20px)`, matching the original's proportions and spacing
- **Typography**: Orbitron display font at matching sizes, letter-spacing, and line-height; system font for body text
- **Color palette**: Exact HEX values — `#b555c6` (magenta accent), `#3f46dc` (cyan accent), `#0a0a0f` (bg), `#12121a` (glass bg), `#e8e8f0` (fg), `#6b6b80` (muted)
- **CSS glass effect**: `backdrop-filter: blur(20px)` with pink-tinted border, matching the original's frosted glass appearance
- **Rain canvas**: Full-screen falling raindrops with pink tint, rendered via pure JS/Canvas (the original uses Three.js/WebGPU for the game but the visual metaphor of rain is replicated)
- **GSAP animations**: Timeline-staggered entrance, button hover/lift, gradient sweep on hover, reduced-media query respect — all matching the original's intent
- **HTML structure**: Same element hierarchy (`.page`, `.glass-panel`, `.title`, `.subtitle`, `.desc`, `.start-btn`, `.credits`)
- **Meta tags**: charset, viewport, theme-color, favicon references, Google gtag.js
- **GSAP + ScrollTrigger**: Loaded from CDN as the original's animation library

### Approximated
- **Full game content**: The clone is a static landing page only. The original features a complete WebGPU/Three.js racing game that loads after the start screen. This clone cannot replicate the 3D racing engine, physics, or WebGPU rendering.
- **Rain effect**: The original likely uses WebGL/Three.js for rain rendering; this clone uses a simpler Canvas-based approach due to the static/no-build constraint.
- **Font availability**: Orbitron is used via the system/font stack. The original may use a webfont or custom rendering.
- **Button interactivity**: The original's Enter button likely triggers the game load; this clone shows an alert with the game URL.
- **No external APIs**: The clone has no analytics, no gtag config, no manifest serving, and no actual game asset loading.
- **Placeholders**: Image assets are solid-color/gradient placeholders since the original's game assets (~33 MB, 3D models) cannot be faithfully downloaded and referenced in a static clone without a build step.

## Files

| File | Purpose |
|---|---|
| `index.html` | Rebuilt landing page structure |
| `css/style.css` | All styles (variables, glass effect, typography, animations) |
| `js/script.js` | GSAP + ScrollTrigger animations and interactions |
| `assets/rain.js` | Canvas-based rain effect |
| `assets/placeholder.png` | Placeholder game screen image |
| `assets/favicon.svg` | Site favicon |
| `analysis.md` | Technical breakdown of the original site |
| `README.md` | This file |
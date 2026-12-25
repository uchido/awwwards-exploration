# Surya Aditya — Static Clone

## What This Clone Is

A faithful, self-contained static clone of the **Surya Aditya — Web Developer** website (Awwwards Site of the Day, Dec 24, 2026). The clone replicates the layout, typography, color palette, animations, and interactions of the original site as a static page that works by opening `index.html` directly — no build step, no external APIs, no server required.

## Original Site

- **Original**: https://surya-aditya.com/
- **Awwwards SOTD**: https://www.awwwards.com/sites/surya-aditya-2
- **Designer/Developer**: Surya Aditya (independent web developer, based in Bali, Indonesia)
- **Design Agency**: Obys PRO
- **Year**: 2026

## Directory Structure

```
/              → index.html
/css/          → clone.css (all styles, organized)
/js/           → clone.js (GSAP + ScrollTrigger initialization)
/assets/fonts/ → Plakat Grotesk (regular + bold, woff2)
/assets/images/→ ho.webp (hero portrait illustration)
/favicon/      → (favicon files — not copied from original)
```

## Faithfully Reproduced

- **HTML structure**: All sections (hero, works grid, about, footer) with original element IDs and `data-gl-text` attributes
- **CSS custom properties**: `--b` (#000), `--w` (#fff), `--a` (#75fe4f), `--g` (gutter), `--col` (column width), easing functions (`--o1`, `--o3`, `--o6`, `--io6`)
- **Typography**: Plakat Grotesk font (regular & bold, self-hosted woff2), responsive clamp() sizes, letter-spacing, line-height
- **Color palette**: Exact `#000`, `#fff`, `#75fe4f` values from the original
- **Layout system**: CSS grid with `var(--g)` gutter, `var(--col)` column formulas, responsive breakpoints at 768px/769px
- **Preloader animation**: Progress bar growth, logo mark fade/scale out, SVG path reveal with `prefers-reduced-motion` support
- **ScrollTrigger animations**: Hero section class toggles, section fade-ins on scroll
- **Project grid hover effects**: Background color toggle on mouseenter/mouseleave
- **Nav link hover states**: GSAP color tweens on hover
- **Email copy functionality**: `navigator.clipboard.writeText()` with "Copied" visual feedback
- **Accolades grid**: 6 `.ct` award marks in about section
- **SVG logos**: Both hero (`#ho-he-0-fo-lg`) and footer (`#ho-fo-lg`) logo shapes
- **Skip link** for keyboard accessibility
- **Meta tags**: Open Graph and Twitter Card data
- **Favicon preload links** and font preload hints

## Approximated / Missing

- **GSAP SplitText plugin**: The original uses `data-gl-text` attributes likely with SplitText for character-by-character animation. The clone preserves these attributes but animates text as regular block elements. Full SplitText recreation would require the commercial/community plugin.
- **WebGL/shader effects**: The original references GPU binary files (`/gpu/gl.e188a73b56eda4c6.bin`, `/gpu/gpu.c3040f928b5e4ffc.bin`) for a WebGL canvas (`#gl`). The clone keeps the canvas element but does not include shader code — the page remains fully functional without it.
- **About modal dialog** (`#ab`): The original has a modal about page with additional interaction. The clone preserves the markup but does not replicate the full modal behavior.
- **Dynamic project links**: The original links to `/work/obys`, `/work/dwell`, etc. which load dynamic content. The clone has static project cards with the same names and years.
- **Favicon files**: Original uses `/favicon/favicon-96x96.png`, `/favicon/favicon.svg`, `/favicon/favicon.ico`, `/favicon/apple-touch-icon.png`. These were not downloaded; placeholder favicons may render.

## How to Open

1. Ensure you are in the clone directory:
   ```bash
   cd /path/to/2026-12-25-surya-aditya-2
   ```

2. Open `index.html` in a modern browser:
   ```bash
   open index.html
   ```
   Or double-click `index.html` in your file explorer.

3. The page will load with:
   - Preloader animation
   - Hero section with name and description
   - Projects grid with hover effects
   - About section with accolades
   - Footer with social links and email copy
   - GSAP/ScrollTrigger-based scroll animations

## Controls & Interactions

- **Scroll** down the page → sections fade in via ScrollTrigger
- **Hover** over project items → background toggles between black and aqua accent
- **Hover** over navigation links → aqua color transition
- **Click** the email address (`hello@surya-aditya.com`) → copies to clipboard with visual feedback
- **Reduce motion**: Respects `prefers-reduced-motion` — preloader animations simplify, SVG paths render immediately

## Credits

- **Original design**: Surya Aditya by Obys Agency
- **Awwwards Site of the Day**: Dec 24, 2026
- **Color palette extracted** from the original source and Awwwards page
- **Font**: Plakat Grotesk, self-hosted via woff2 files
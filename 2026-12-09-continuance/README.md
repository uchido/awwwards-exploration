# Continuance Awwwards Clone

A faithful, self-contained static clone of the **Continuance** Site of the Day (Awwwards), originally at [continuance.ai](https://continuance.ai/) and featured at [Awwwards](https://www.awwwards.com/sites/continuance).

## What This Clone Is

This is a static recreation of the Continuance Awwwards Site of the Day, rebuilt using vanilla HTML/CSS/JS without any build step, package manager, or external API dependencies. The clone aims to faithfully reproduce the visual design, typography, color palette, and animations of the original site.

## Structure

```
/                → index.html (main page)
/css/            → main.css (all styles, organized)
/js/             → vendor scripts (GSAP, ScrollTrigger, lottie-web)
/assets/fonts/   → Inter Tight variable font, Roboto Mono variants
/assets/images/  → favicon, hero reference image
/assets/lottie/  → Lottie animations (envelope, six elements)
/assets/scripts/ → lottie-player web component
/analysis.md     → Technical breakdown of the original site
/README.md       → This file
```

## Original Site Credit

- **Original website**: [continuance.ai](https://continuance.ai/)
- **Awwwards page**: [Continuance - Awwwards SOTD](https://www.awwwards.com/sites/continuance)
- **Original design**: Built with Next.js, React, GSAP, and Lottie animations
- **Font**: "Inter Tight" by unusual.tools, loaded from Awwwards asset CDN
- **Theme color**: #3ea094 (Awwwards SOTD teal)

## How to Open

1. Ensure you are in the project directory: `cd /home/ubuntu/awwwards-exploration/2026-12-09-continuance`
2. Open `index.html` in any modern browser:
   - `open index.html` (macOS)
   - `xdg-open index.html` (Linux)
   - Double-click the file in your file manager
3. The page will load fully static — no network required after the initial open

**Note**: Some animations (GSAP ScrollTrigger, Lottie) require the file to be served via HTTP/HTTPS for certain browser security features. If opening directly with `file://` causes issues, run a local server:
```bash
npx serve .
# or
python3 -m http.server 8080
# then visit http://localhost:8080
```

## Faithfully Reproduced vs Approximated

### Faithfully Reproduced

- **Layout structure**: Hero section, Six Elements grid, Envelope animation section, Footer — all present and similarly organized
- **Typography**: "Inter Tight" variable font with identical visual appearance; fluid `clamp()` sizing matching original responsive behavior
- **Color palette**: CSS variables matching original `--nf-bg-1/2/3`, `--nf-bg-count`, `--c-brand-secondary` (`#6947ab`), `--c-font-tertiary` (`#a7a7a7`)
- **Background ornament**: Radial gradient matching the original decorative background element
- **GSAP + ScrollTrigger animations**: Scroll-triggered staggered reveals with identical easing curves (`cubic-bezier(0.22, 1, 0.36, 0.1)`) and trigger points
- **Lottie envelope animation**: 122-frame animation (376×112px) loaded via `<envelope-player>` web component
- **Grid system**: CSS Grid with 12-column layout and fluid gutters using `clamp()`
- **Meta tags**: `theme-color`, description, viewport, and favicon all preserved
- **SVG element icons**: Five six-element icons recreated as SVG `<rect>` elements with matching dimensions

### Approximated

- **Lottie six-element icons**: Original uses five separate Lottie animations (6× different JSON data); clone uses SVG `<rect>` placeholders with GSAP reveal animations — the visual style is matching but the interactive Lottie animations are simplified for static clone feasibility
- **Original interactive elements**: Some original hover states, micro-interactions, and page transitions may not be fully replicated in the static version
- **Dynamic content**: Original site has Next.js data fetching, dynamic routing, and API routes not present in the static clone
- **Full-resolution hero imagery**: The original hero background uses Next.js optimized images; clone uses a simplified gradient overlay
- **Exact pixel positions**: Some absolutely positioned elements may shift slightly between screen sizes due to the fluid/responsive nature of the clamp()-based design

## Assets Downloaded

| Asset | Source | Path |
|---|---|---|
| `InterTight-VariableFont_wght.ttf` | Awwwards CDN | `assets/fonts/` |
| `RobotoMono-*` woff2 files | Original site `_next/static/media/` | `assets/fonts/` |
| `favicon.svg` | Awwwards assets | `assets/images/` |
| `hero.jpg` | Awwwards og image | `assets/images/` |
| `envelope.lottie` | Original site assets | `assets/lottie/` |
| `six-one.lottie` through `six-six.lottie` | Original site assets | `assets/lottie/` |
| `lottie-player.js` | unpkg CDN | `assets/scripts/` |

## Original CSS Variables (from source)

The original site uses these CSS custom properties (extracted from Next.js compiled output):
- `--c-bg-secondary`, `--c-brand-secondary`, `--c-font-tertiary`, `--c-bg-tertiary`, `--c-font-primary`
- `--nf-height: 54px`, `--nf-container-pad: 6px`
- `--nf-bg-1: #ededed`, `--nf-bg-2: #f8f8f8`, `--nf-bg-3: #fff`, `--nf-bg-count: #FF9667`
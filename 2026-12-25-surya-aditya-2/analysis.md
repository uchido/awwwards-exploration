# Technical Analysis: Surya Aditya Personal Website

## Stack

- **HTML5** with inline `<style>` tag and `<script>` modules
- **CSS** with custom properties (CSS variables) for theming and spacing
- **Vanilla JavaScript** with GSAP 3 (GreenSock Animation Platform) and ScrollTrigger from CDN
- **WebGL** via `<canvas id="gl"` for potential shader effects (GPU binaries referenced but not included in static clone)
- **SVG** for logos and decorative elements
- **Google-font-style self-hosted** Plakat Grotesk (regular + bold, woff2 format)
- **No build step** — the site works by opening `index.html` directly

## Layout System

- **CSS-based grid/layout** using custom properties:
  - `--g`: gutter size, responsive via `max(1.6rem, env(safe-area-inset-left), env(safe-area-inset-right))`
  - `--col`: column width calculation based on viewport and gutter
  - At `min-width: 769px`: `--g` fixed to `1.6rem`, `--col` uses 12-column formula
  - At `max-width: 768px`: font size reduces to `1.2rem` with `line-height: 1.2`
- **Fixed/fixed-position elements** for preloader, background, and avatar logo
- **`position: fixed`** with `inset: 0` for `#lo`, `#lo-bg`, `#ho-wo-bg`, `#ho-wo-route-bg`, `#ho-wo-im`
- **`display: grid`** for project grid (`#ho-wo-l`) and accolades (`#ho-he-1-aw`): `grid-template-columns: repeat(auto-fit, minmax(0, 1fr))` with gutter via `var(--g)`
- **`grid-template-columns: repeat(6, 1fr)`** for the about section's award marks
- **`overflow: hidden`** on `html`; `overflow-y: auto` on `body`
- **`overscroll-behavior: none`** to prevent bounce scrolling
- **`clip-path: inset(50%)`** sr-only technique for visually hidden but accessible content

## Typography

- **Font family: "Plakat Grotesk"** (self-hosted, woff2)
  - Regular (400) and Bold (700)
  - Defined via `@font-face` with `font-display: swap`
  - Fallback: `monospace`
  - `font-family: p, monospace` where `p` is the `@font-face` name
- **Responsive font size**: `clamp(10px, 2.54453vw, 12px)` for `html`, `clamp(2.5rem, 10vw, 8rem)` for hero `h1`
- **Line heights**: `1.04` globally, `1.2` for mobile, `1.6` for about section paragraphs
- **Letter spacing**: `.02em` on body, `.2em` on uppercase nav items, `.3em` on headings
- **Text transform**: `uppercase` on nav labels and year spans
- **`font-weight: 700`** for the hero name, `font-weight: 400` for body text
- **`text-transform: uppercase`** on `.la` spans (labels), though `.la` is set to `display: none` in the CSS — likely used for icon fonts or SSR

## Color Palette

| Variable | Value | Usage |
|---|---|---|
| `--b` | `#000` | Black — backgrounds, footers, project backgrounds |
| `--w` | `#fff` | White — foreground text, contrast against `--b` |
| `--a` | `#75fe4f` | Aqua/chartreuse accent — focus states, hover, active links, highlights |
| `--g` | `max(1.6rem, ...)` | Gutter/spacing unit, also used in `clamp()` calculations |
| `--col` | Fluid column formula | Controls max width of grid columns |

- **High contrast**: `--b` on `--w` or inverted ensures readable text
- **Accent `--a`** (`#75fe4f`) used sparingly for: focus outlines, active links, hover states, accent bars, SVG fills
- **`#ffffff26**` (26% white overlay) used in preloader progress bar background
- **`currentColor`** in SVG paths to inherit from the current text color, enabling white/accent toggling based on context

## Animation Techniques (GSAP + ScrollTrigger)

The site relies heavily on GSAP for all animations. Key implementations:

### 1. Preloader (`#lo`)
- **Progress bar animation**: `gsap.fromTo(loPr.firstElementChild, { scaleX: 0 }, { scaleX: 1, duration: 1.5, ease: "power2.in" })`
- **Logo mark fade/scale out**: `gsap.fromTo(loMark, { scale: 1, opacity: 1 }, { scale: 0.8, opacity: 0, duration: 1, ease: "power2.in", delay: 0.5 })`
- **SVG path reveal**: Staggered animation of `#lo-mark-svg` path/rect elements
- **Reduced motion media query**: `@media (prefers-reduced-motion: reduce)` disables transitions on `#lo-pr>div` and makes SVG paths visible immediately

### 2. Scroll-Based Sections (ScrollTrigger)
- **Hero section**: `ScrollTrigger.create({ trigger: hoHe, start: "top top", end: "bottom bottom" })` adds/removes `list-intro` and `gpu-pending` classes on `html`
- **Section fades**: Each `section` triggers fade-in from `opacity: 0, y: 20` to `opacity: 1, y: 0` as they enter the viewport
- **Progressive reveal** as user scrolls down the page

### 3. Hover Interactions
- **Project items** (`#ho-wo-l a.ho-wo-r`): `mouseenter`/`mouseleave` toggles background from `--a` (`#75fe4f`) to `--b` (`#000`), with a semi-transparent overlay `::after`
- **Nav links** (`.ho-fo-nav a`, `.ho-he-0-me-nav a`): `mouseenter`/`mouseleave` GSAP color tweens (`color: var(--a)` / `color: var(--w)`)
- **Email copy button** (`#ho-fo-copy`): On click, copies `hello@surya-aditya.com` to clipboard via `navigator.clipboard.writeText()`, then shows "Copied" label with a 2-second auto-reset

### 4. State Classes
- `list-intro`: Added to `html` when hero section enters viewport; controls `#gl` z-index, `#lo-bg` opacity, `#lo-mark` visibility
- `gpu-pending`: Added immediately on page load; triggers GPU class styling
- `project-intro`: Added when `location.pathname.startsWith("/work/")` — not applicable in the static clone (stays at `/`)

### 5. Email Copy Interaction
- `click` event on `.copy-email` button
- Uses `navigator.clipboard.writeText()` to copy `hello@surya-aditya.com`
- Updates `data-copy-status` and `data-gl-text` attributes on the label for visual feedback
- Auto-resets after 2 seconds

## Notable Implementation Details

1. **`data-gl-text` attributes** throughout the HTML — appears to be a GSAP text animation plugin (SplitText or similar) that targets these attributes for character-by-character animation. The clone preserves these attributes but does not include the SplitText plugin; text animates as regular block elements.

2. **`#s` element** (`position: absolute; width: 0; height: 0`) — likely for skip-link targeting or hidden interactive element, preserved in markup.

3. **`#ho-he-0-fo-lg` and `#ho-fo-lg` SVGs** — decorative logo shapes (hexagon-like forms) used as visual accents. The clone includes the full SVG paths from the original.

4. **`#ho-wo-l` project grid** uses `data-i` (0-14), `data-background` (`#000000`), and inner spans with `data-gl-text` for project name, year, and tags. The clone replicates the structure with static text content.

5. **`#ab` about dialog** — modal dialog with `inert` attribute on parent, `tabindex="-1"`, `role="dialog"`. Not fully interactive in the static clone but markup preserved.

6. **`#ho-he-1-aw` accolades grid** — 6 `.ct` (circle) elements arranged in a `grid-template-columns: repeat(6, 1fr)`, likely representing awards/recognitions. The clone includes this structure.

7. **`#lo-pr>div`** animation — a single `div` inside the progress bar that scales from `scaleX: 0` to `scaleX: 1` to show loading progress. The easing is `.18s linear`.

8. **WebGL canvas** (`#gl`) — present in the markup but the GPU binaries (`/gpu/gl.e188a73b56eda4c6.bin`, `/gpu/gpu.c3040f928b5e4ffc.bin`) are not included in the static clone. The clone keeps the canvas element for completeness.

9. **Responsive behavior**: The layout shifts from a fluid gutter (`max(1.6rem, env(...))`) on mobile to a fixed `1.6rem` gutter at `min-width: 769px`. Column count adapts from auto-fit to a 12-column grid at wider widths.

10. **Favicon preloads** and **font preloads** in `<head>` ensure the Plakat Grotesk fonts load early. The clone includes these same preload links.
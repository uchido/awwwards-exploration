# Technical Analysis: Quynh Folio (Awwwards Site of the Day)

## Stack

- **HTML5** with CSS custom properties (CSS variables) for theming
- **Vanilla JS** for all interactions — no framework (the original uses React internally, but the clone is static)
- **GSAP 3** (GreenSock Animation Platform) + **ScrollTrigger** for all scroll animations and timing
- **Lenis** for smooth scrolling (observed in the original via `class=lenis` on html element)
- **CSS Grid** and **Flexbox** for layout composition
- **SVG masks and clipping** for text gradient effects
- **CSS `color-scheme: only light`** — the site is dark-only despite the light scheme meta tag
- **Font preloading** via `<link rel="preload">` with `crossorigin` for custom fonts
- **JSON-LD** for SEO and schema.org structured data
- **Cloudflare analytics beacon** (`beacon.min.js`)
- **Email protection** via Cloudflare `__cf_email__` obfuscation

## Layout System

The page uses a **fixed-size grid** of 1600 × 900px (the `--chrome` viewport), with the panels constrained to 884px height. The core layout structure is:

```
#root > .home > .panels > .panel-left + .panel-right
```

- **`.panels`**: CSS Grid `grid: 659.469px 916.531px / 884px` — a two-column grid with asymmetric widths that sum to the total, and a fixed grid row height of 884px
- **`.panel-left`** (659.469px wide): Contains the "Nam Dinh, Vietnam" liquid text, the orbit clock canvas, and the footer controls
- **`.panel-right`** (916.531px wide): Contains the site header (nav + email), and the works scroll area
- **Left panel sections**:
  - `.pl-top`: Liquid-rendered text "Nam Dinh, Vietnam" using CSS `background-clip: text` with a multi-stop gradient
  - `.pl-clock`: Orbit clock with canvas element + CSS custom properties for font size and animation
  - `.pl-foot`: Grid of control buttons (Invert, Sound, etc.)
- **Right panel sections**:
  - `.site-header`: Fixed-position header with navigation links and email link
  - `.pr-scroll`: Scrollable area containing the works/projects grid with reveal animations

Key implementation detail: the grid layout is **pure CSS** with no JavaScript-driven repositioning. The `grid` property on `.panels` sets explicit column widths and row height. All panels have `position: relative` with `background: rgb(7, 7, 7)` (the `--chrome` dark color).

## Typography

- **Font family**: `"Helvetica Now Display", "Helvetica Neue", Helvetica, system-ui, sans-serif` — used for all headings, hero text, and the liquid text effect
- **Mono font**: `"JetBrains Mono", ui-monospace, SFMono-Regular, monospace` — used for navigation, year display, and code-like text
- **Font weights**: 400 (regular), 500 (medium), 600 (semibold) — Helvetica Now Display is available in Regular and Bold weights
- **Sizes and line-heights**:
  - H1: clamp(40px, 28.7px + 3.01vw, 72px), 1.2 line-height
  - H2: clamp(34px, 26.3px + 2.07vw, 56px), 1.2 line-height
  - Body: 16px / 22.4px line-height
  - Mono: 12px / 15.6px line-height, uppercase letter-spacing
- **Liquid text effect**: CSS-only using `background-clip: text`, `-webkit-background-clip: text`, and `-webkit-text-fill-color: transparent`. The gradient is defined via `--liquid-gradient` custom property with 6 color stops (color → color → highlight → invert → highlight-invert → color → color). The `var(--lit)` control point determines the gradient position offset.
- **Text selection**: The original has `::selection` styles that invert colors on selection

## Color Palette

| Variable | Value | Usage |
|---|---|---|
| `--chrome` | `#070707` | Page background; also sets browser UI chrome color via `style` attr on `<html>` |
| `--color-body` | `#fef3ee` | Primary text color |
| `--color-title` | `#fef3ee` | Heading/title color |
| `--color-highlight` | `#ff5610` | Accent/orange highlight; used for liquid gradient third stop, cursor, Awwwards ribbon |
| `--color-highlight-invert` | `#f3682e` | Liquid gradient fourth stop; hover states |
| `--color-bg` | `#070707` | Alias for `--chrome` |
| `--color-disable` | rgba(26, 9, 2, .3) | Disabled/interactive-off states |

The site uses `color-scheme: only light` combined with `style="--chrome: #070707"` on the `<html>` tag. This prevents browser auto-darkening (which would recolor text but not images). The `--chrome` variable is set on the html element and read by CSS as `html, body { background: var(--chrome); }`.

## Animation Techniques (GSAP Usage)

The clone relies heavily on **GSAP 3** for all animation. Key GSAP patterns observed:

### Orbit Clock (`.orbit-center`)
- `gsap.fromTo()` to animate the center numbers (0-9) with `will-change: transform, opacity`
- `gsap.to()` with `onEachFrame` to rotate orbit lines continuously (`rotation += .01rad`)
- Inline SVGs for each digit (0-9) with `position: relative; display: inline-block`
- Colon blinks via class toggling (`is-colon`)
- Canvas-based orbit lines drawn via WebGL fragment shader (`aps-canvas`)

### Liquid Text (`.liquid-word` / `.liquid-grad`)
- CSS-driven with `background-clip: text` and `background-image: var(--liquid-gradient)`
- JS can animate the `--lit` variable to shift the gradient position across the text
- `prefers-reduced-motion` media query disables the gradient animation

### Scroll Reveals (ScrollTrigger)
- `gsap.from()` with `scrollTrigger` on each `.ws` (works section)
- `start: "top center"` — triggers when the section enters the viewport
- `toggleActions: "play reverse play reverse"` — play on enter, reverse on exit
- `scrub: 0.3` — animations sync with scroll position
- Staggered reveals for idx, category, ticks, names, year elements
- `will-change: transform, opacity` set on elements before animation

### Custom Cursor
- `gsap.set()` on `mousemove` to smoothly track the cursor position
- `gsap.to()` on hover to animate cursor box opacity (expand on hover)
- Separate `cursor-dot` (1px) and `cursor-box` (24px rounded) elements

### Page Transition / Loader
- `gsap.fromTo()` on `html` to transition `--chrome` from `#070707` to `#000` over 1s
- After transition, `.panels` fades in from `opacity: 0; y: 20`
- `prefers-reduced-motion` respected via CSS `display: none` on animated elements

### SVG/Mask Effects
- `clip-path: inset(0 calc((1 - var(--lit)) * 100%) 0 0)` for the liquid text clip path
- `clip-path: inset(50%)` for `.aps-sr` (screen reader clip)
- SVG ribbon from Awwwards embedded with `z-index: 199`

## Notable Implementation Details

1. **Loader / "First paint" behavior**: The HTML sets `--chrome` via the `style` attribute on `<html>`. Browsers' auto-darkening feature is disabled by `color-scheme: only light`. The loader animates `--chrome` from black to the final dark color over ~1s, then reveals the content. Without this, a flash of unstyled text could appear.

2. **`seo-page` div**: Hidden `position: absolute; width: 1px; height: 1px; clip: rect(0,0,0,0)` — contains crawlable HTML for search engines and link previews. Visually invisible but stays in the DOM. Without JS, a `<noscript>` version reveals it.

3. **`viewport-fit=cover`**: Meta tag ensuring the viewport extends behind notches/cutouts, allowing the dark background to bleed to the edges.

4. **Awwwards ribbon**: Fixed `position: fixed; z-index: 199; top: 50%` — above the loader (z-index: 50) and page transition (z-index: 100), below the custom cursor (z-index: 200). Embedded SVG with fill color controlled via `var(--color-highlight, #ff5610)`.

5. **Email protection**: Cloudflare `__cf_email__` obfuscation with `data-cfemail` attribute. The email is decoded via `cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js`.

6. **Smooth scrolling**: The original uses Lenis (SmoothElement). The clone relies on native scrolling with GSAP ScrollTrigger for scroll-driven animations. The `panels` grid has `overflow: visible` on the container and `overflow: auto` on `.pr-scroll`.

7. **Image loading**: Hero images use `preload` with `imagesrcset` and `fetchpriority="high"`. The `viewport-fit=cover` combined with `width: 100%` and `height: 100%` ensures images fill the viewport.

8. **Responsive behavior**: The grid layout uses fixed widths (659.469px / 916.531px) — the site is designed for a 1600px wide canvas and doesn't fluidly respond to narrower viewports. The `max-width: 640px` on the noscript SEO page is the only responsive breakpoint.

9. **`position: static` on some elements**: Several sections (`header`, `nav`, `email`) use `position: static` despite being inside a `position: relative` container, which is valid CSS but unusual. Likely a byproduct of the React component tree.

10. **`will-change` usage**: Extensively used on orbit lines (`will-change: transform,opacity`), liquid gradient elements, and cursor elements to optimize GPU-accelerated animation.

11. **`container-type: size`**: Used on `.mo` (moon) elements in the original — not present in this clone since we're not replicating the moon animation.

12. **`touch-action: none`**: Set on `.aps-stage` to prevent touch scrolling from interfering with the orbit clock canvas interactions.
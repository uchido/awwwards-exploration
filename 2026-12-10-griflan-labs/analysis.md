# Technical Analysis: Griflan Labs Clone

## Stack

- **HTML5** with inline CSS and JavaScript — fully static, no build step required
- **CSS** — custom properties (--dim, --calm, --bg, --fg, --accent), font-face rules for Helvetica Neue, TANMEMORIES, and Roboto Mono
- **JavaScript** — GSAP 3 (CDN) + ScrollTrigger plugin (CDN) for all animations and scroll interactions
- **Fonts** — Helvetica Neue LT Pro (sans, regular & medium weights), TANMEMORIES (serif), Roboto Mono (mono, Google Fonts)
- **SVG** — logo path data embedded directly in HTML; fill color `#FFFDDB`
- **No build step** — opens directly by loading `index.html`

## Layout System

- **Fixed grid overlay** — `pointer-events-none fixed inset-0 z-[101] grid grid-rows-[minmax(0,1fr)_auto_minmax(0,1fr)] justify-items-center px-20`
- Background: full-screen fixed `div` with `#181616`
- SVG logo centered in the grid, with responsive sizing `w-150 s:w-300 row-start-2 block h-auto`
- `px-20` padding (20px horizontal) on the grid container
- Text color uses CSS variable `var(--dim)` = `rgb(64 63 55)`, reduced-motion variant `var(--calm)` = `rgb(93 91 81)`
- No CSS framework — all layout built with CSS Grid and custom properties

## Typography

- **Sans-serif**: Helvetica Neue LT Pro (font-display: swap), fallback: system UI
- **Serif**: TANMEMORIES (font-display: block), used for special display text
- **Monospace**: Roboto Mono (Google Fonts, weight 500)
- Base font size: fluid/responsive via `max-width:640px {font-size:90%}`
- Text color: `var(--dim)` = `rgb(64 63 55)` for normal, `var(--calm)` = `rgb(93 91 81)` for motion-reduce
- Link color: accent `#FF3831` (from Awwwards SOTD palette)

## Color Palette

| Variable | Value | Usage |
|---|---|---|
| `--bg` | `#181616` | Page background |
| `--dim` | `rgb(64 63 55)` | Primary text color |
| `--calm` | `rgb(93 91 81)` | Reduced-motion text color |
| `--fg` | `#FFFDDB` | Light foreground/accent |
| `--accent` | `#FF3831` | Hover states, active elements |

The Awwwards SOTD page confirms this as a 2-color palette: `#181616` and `#FF3831`.

## Animation Techniques (GSAP + ScrollTrigger)

- **Loading screen** — spinner animation with GSAP (`opacity: 0` to visible, 1s spin animation)
- **Scroll reveals** — elements fade in and shift up (`y: 40` → `0`) as they enter the viewport viewport, staggered by 0.15s
- **Hover interactions** — links change to accent color `#FF3831` on mouse enter, fade back on leave
- **SVG subtle rotation** — logo continuously rotates 360° over 20s, paused on mouse enter/leave
- **ScrollTrigger** — all scroll-based animations use ScrollTrigger for scrubbed, trigger-based playback
- `motion-reduce` class respected for `text-color` variable — reduces motion for accessibility

## Notable Implementation Details

1. **Nuxt.js under the hood** — the original site uses `__nuxt`, `__boot`, `__faces` data attributes and runtime client-side routing, but the clone is fully static
2. **Preconnect + preload** — Google Fonts and font JSON assets are preloaded in the head for fastest font rendering
3. **`data-gpu` attribute** — detects `gpu` in navigator to set `data-gpu='gpu'` or `data-gpu='none'`
4. **`data-boot` attribute** — error handler with exponential backoff reload strategy
5. **`pointer-events-none`** — the entire overlay grid has `pointer-events-none` so it doesn't intercept mouse events
6. **SVG as direct embed** — logo path data embedded inline; uses `fill="currentColor"` so it inherits the CSS `color` variable context
7. **Meta viewport** — `width=device-width, initial-scale=1, maximum-scale=1` — iOS maximum-scale restriction
8. **Cross-origin font loading** — all font `link` and `src` requests use `crossorigin="anonymous"`
9. **Responsive breakpoints** — `s:w-300` suggests a smaller logo at 300px width on small screens, `max-width:640px` media query for font-size adjustment
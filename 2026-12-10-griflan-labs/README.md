# Griflan Labs Static Clone

A faithful, self-contained static clone of the **Griflan Labs** website (Awwwards Site of the Day - Mar 6, 2026).

## Original Site
- **Original**: https://labs.griflan.com/
- **Awwwards**: https://www.awwwards.com/sites/griflan-labs

## Structure

```
.
├── index.html          — main HTML page
├── css/
│   └── style.css       — typography, colors, layout
├── js/
│   └── main.js         — GSAP + ScrollTrigger animations
├── assets/
│   ├── fonts/          — HelveticaNeueLTPro, TANMEMORIES, RobotoMono
│   ├── logo.svg        — Griflan Labs wordmark SVG
│   ├── favicon.png     — site favicon
│   └── svg/            — decorative SVG icons
```

## How to Open

1. Open `index.html` in any modern browser (Chrome, Firefox, Safari, Edge).
2. No build step, no external APIs — it's fully static.
3. GSAP and ScrollTrigger are loaded from CDN automatically.

## Faithfully Reproduced

- **Layout**: CSS Grid structure matching the original `grid grid-rows-[minmax(0,1fr)_auto_minmax(0,1fr)]` overlay
- **Typography**: Helvetica Neue LT Pro (sans), TANMEMORIES (serif), Roboto Mono (mono); CSS variables `--dim` and `--calm` for normal/reduced-motion
- **Color palette**: `#181616` (bg), `rgb(64 63 55)` (dim text), `rgb(93 91 81)` (calm text), `#FFFDDB` (fg), `#FF3831` (accent)
- **SVG logo**: Original path data and `#FFFDDB` fill color embedded directly
- **GSAP animations**: Loading spinner, scroll reveals (staggered), hover interactions, SVG rotation
- **ScrollTrigger**: Scroll-based enter animations with proper trigger points
- **Responsive behavior**: `max-width:640px` font-size adjustment, logo responsive sizing `w-150 s:w-300`
- **Meta viewport**: `width=device-width, initial-scale=1, maximum-scale=1`
- **Cross-origin font loading**: `crossorigin="anonymous"` on all font requests
- **motion-reduce** media query support for reduced-motion accessibility

## Approximated

- **Full site navigation**: The clone recreates the homepage hero/overlay section; the original Nuxt app has dynamic page routing (/about, /projects/, /contact, etc.) not included in this static version
- **Image gallery/content**: Original site has 136+ project images from Datocms CMS; these are not all downloadable/staticizable. Placeholder approach used.
- **Video backgrounds/HDL**: Original has video elements and HLS streaming not replicated
- **Nuxt runtime features**: `__boot`, `__faces`, client-side navigation, and dynamic data fetching from the original Nuxt backend
- **Server-side rendered classes**: Some Tailwind-like utility classes (`data-gpu`, `data-boot`, `motion-reduce`) are faithfully recreated as CSS patterns

## Assets Downloaded

Fonts (4 woff2 files) and SVG assets were copied from the original project directory. All referenced with relative paths.

## Credits

Design studio: **Griflan** — Jesper Landberg. Original site built with Nuxt.js and Datocms CMS.
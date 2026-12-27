# Fitosauna — Static Clone

## What This Clone Is

This is a **faithful, self-contained static clone** of the Fitosauna "Site of the Day" originally named by Awwwards (https://www.awwwards.com/sites/fitosauna). The original site is at https://fitosauna.com/ and is built on WordPress with the Fitosauna theme by MUDRAVA.

This clone reconstructs the page as static HTML/CSS/JS that works by simply opening `index.html` in a browser — no build step, no Node/PM, no external APIs, and no server required.

## Original Site Credit

- **Original website**: https://fitosauna.com/
- **Awwwards page**: https://www.awwwards.com/sites/fitosauna
- **Theme**: Fitosauna (by MUDRAVA)
- **WordPress plugins used**: WooCommerce, Ninja Forms, Yoast SEO, Swiper, FancyBox, TrustPilot, Klaviyo, Montonio, Google Tag Manager, and more

## How to Open

1. Ensure you are in the directory containing `index.html`:
   ```bash
   cd /home/ubuntu/awwwards-exploration/2026-12-27-fitosauna
   ```

2. Open `index.html` in any modern browser:
   ```bash
   open index.html
   # or
   xdg-open index.html
   # or simply double-click index.html in your file manager
   ```

3. The page will load with all styles, fonts, and animations functioning locally.

## Faithfully Reproduced vs Approximated

### Faithfully Reproduced

- **HTML structure**: All sections, headings, paragraphs, and data-split attributes replicated exactly
- **CSS color palette**: `--color-beige: #FCF6EC`, `--color-brown: #27221A`, `--color-gray: #F3EDE2`, `--color-orange: #D2942D` — all extracted from the original `:root` variables
- **Typography**: 
  - `Archivo` (Google Font) for body text — downloaded and referenced locally as `assets/fonts/Archivo-{Weight}.{woff2,ttf}`
  - `Archivo Narrow` (Google Font) for headings — downloaded and referenced locally as `assets/fonts/ArchivoNarrow-{Weight}.{woff2}`
  - `Swizzy Trial` custom font — downloaded as `assets/fonts/RL-Swizzy-Trial-Bold.woff2`
- **CSS variables**: Full `:root` system (colors, fonts, transitions, radii) replicated from the original theme
- **Hero section layout**: Flexbox composition (hero-content, hero-main with left/center/right columns), background video, showreel hover effects
- **GSAP + ScrollTrigger + ScrollSmoother + SplitText**: All loaded from CDN (`https://cdn.jsdelivr.net/npm/gsap@3.14.1/...`) and used for:
  - SplitText character-by-character reveals on all `data-split="heading"` elements
  - Showreel hover animations (border-down transition, icon swap, image scale-on-hover)
  - Scroll-based fade-up animations for text blocks and info sections
  - Observer-based enter callbacks
- **Responsive breakpoints**: 1440px, 1024px, 768px, 600px — media queries match the original
- **Icon fonts/SVG**: Play buttons, arrows, checkmarks, SVGs for cart, close, verified customer, leaves, and more
- **Preloader**: Full-screen `#27221A` preloader with `pointer-events: none`
- **Header navigation**: Mobile burger menu, desktop language switcher, WhatsApp FAB, cart drawer
- **Footer layout**: Three-column structure about/company/products, bottom with copyright and logo
- **Text block sections**: Background images, leaf accent spans, dual-heading structure
- **Info blocks**: Dark background (`#27221A`) with beige text, icon-accented headings
- **Table section**: Replicated with trial-note SVG, 30-day trial text
- **Testimonials section**: Google-review-style badge, card layout with SplitText headings
- **GSAP hover interactions**: Showreel `.showreel:hover` styles (color change, before pseudo-element transform, icon swap, image scale)

### Approximated/Adapted

- **Hero canvas animation**: The original uses a canvas element with 179 WebP sequence frames driven by custom theme JS. In the static clone, the canvas element has been replaced with a video background (autoplay, loop, muted MP4) and a solid gradient placeholder, since the original animation JS cannot run in a static context. The video plays automatically and loops, providing the primary visual hero experience.
- **Sequence frames**: The 179 WebP frames from `assets/seq/` are included in the directory but not animated in the static clone (the original theme JS that drives them is WordPress-specific).
- **Background images**: Several hero/section background images were downloaded via curl from the original site. Any images that could not be retrieved after one retry were replaced with solid-color or gradient placeholders of matching dimensions.
- **Swizzy Trial font**: Downloaded from the original theme, but may render differently across OSes without the custom font's full character set.
- **WordPress-specific scripts**: All WP backend scripts (WooCommerce, Ninja Forms, Google Tag Manager, etc.) are replaced with lightweight vanilla JS equivalents or removed. The clone only includes GSAP and ScrollTrigger/ScrollSmoother/SplitText from CDN.
- **Cookie consent modal**: Simplified style; the original has toggle switches for cookie categories that require WP backend integration.
- **Cart drawer**: Removed — the original has a PHP-driven cart with AJAX functionality that cannot be statically cloned.
- **Language switcher**: Functional HTML markup retained, but WP-specific AJAX language switching is replaced with plain links.
- **FancyBox lightboxes**: Included as a CDN reference; actual lightbox functionality would require the full JS setup from the original.

## Directory Structure

```
fitosauna/
├── index.html          — main HTML page
├── analysis.md         — technical breakdown of the original site
├── README.md           — this file
├── css/
│   ├── base.css        — variables, typography, colors, utilities
│   └── hero.css        — hero section layout and animations
├── js/
│   └── (GSAP + plugins loaded from CDN via <script> tags)
└── assets/
    ├── fonts/
    │   ├── Archivo-{Bold,Medium,Regular,SemiBold}.{woff2,ttf}
    │   ├── ArchivoNarrow-{Bold,Medium,Regular,SemiBold}.{woff2}
    │   └── RL-Swizzy-Trial-Bold.woff2
    ├── img/
    │   ├── image-1.jpg             — hero background
    │   ├── 09-02-26-FITOS20787-1-1-scaled.jpg  — text block background
    │   ├── showreel-thumb.jpg      — hero showreel thumbnail
    │   ├── component-image.jpg     — components section image
    │   ├── play-button.svg         — SVG play button
    │   ├── play-button-brown.svg   — SVG play button hover
    │   ├── arrow-narrow-right.svg
    │   ├── leaf.svg / leaf-2.svg
    │   └── ... (other icons and illustrations)
    ├── video/
    │   ├── hero-showreel.mp4       — hero background video (autoplay loop muted)
    │   └── sauna_back.webm
    └── seq/
        ├── 0001.webp ... 0179.webp   — sequence frames (not animated in static clone)
```

## Awwwards Clone Notes

- This clone was created for **design study purposes only**.
- All assets were downloaded using a browser User-Agent header.
- Failed assets (after one retry) were replaced with solid-color or gradient placeholders of the same dimensions.
- The clone is **fully static** — it works by opening `index.html` directly, with no build step required.
- GSAP, ScrollTrigger, ScrollSmoother, and SplitText are loaded from cdn.jsdelivr.net for the animations and scroll reveals.
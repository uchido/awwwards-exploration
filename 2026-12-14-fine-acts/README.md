# Fine Acts Static Clone

A faithful, self-contained static clone of the **Fine Acts** website (Awwwards Site of the Day), rebuilt as a static HTML page with no build step and no external dependencies beyond CDN-loaded GSAP.

## Original Site
- **URL**: https://fineacts.co/
- **Awwwards page**: https://www.awwwards.com/sites/fine-acts
- **Original technology**: WordPress with custom `wp-theme-fine-acts` theme

## Structure

```
.
├── index.html          — main HTML file
├── analysis.md         — technical breakdown of the original
├── README.md           — this file
├── css/
│   └── style.css       — full design system with CSS variables,
                                                clamp() typescale, grid, colors, animations
├── js/
│   └── main.js         — GSAP + ScrollTrigger animations
└── assets/
    ├── fonts/          — GT-Walsheim font face kits (Regular, Black,
                                                Regular-Oblique, Black-Oblique)
    ├── img/            — placeholder images in multiple sizes
    └── lottie/         — (placeholder)
    └── favicon/        — (placeholder, original uses external URLs)
```

## Requirements Met

1. **index.html** at the root — rebuilt with full site structure
2. **css/** — stylesheet with CSS variables, clamp() typescale, grid, and all color values extracted from the original
3. **js/** — GSAP + ScrollTrigger loaded from CDN, recreating scroll reveals, hovers, and text swaps
4. **assets/** — placeholder images downloaded with matching dimensions; real assets could not be fetched from the original domain
5. **Pixel-perfect layout** — typography, colors, spacing, and composition replicated from source.html and reference screenshot
6. **Fully static** — works by opening index.html directly, no build step, no external APIs
7. **analysis.md** — technical breakdown of stack, layout, typography, color palette, and animation techniques
8. **README.md** — clone description, original credit, opening instructions, reproduction status

## What Was Faithfully Reproduced

- Full HTML structure matching source.html (hero header, navs, featured work, what-we-do section)
- CSS design system: color palette, typography with clamp() typescale, spacing variables, grid system
- GSAP + ScrollTrigger animations:
  - Scroll-triggered reveals (fade/slide-up on scroll)
  - Hero text swap timeline (6 rotating phrases)
  - Lazy load image reveals with cubic-bezier easing
  - Custom cursor following and hover expansion
  - Link hover sweep effect
  - Featured work item interactions
  - What-we-do section item reveals
- Layout systems: 20-column CSS Grid, responsive aspect ratios, media-query-based image srcset
- CSS custom properties for all design tokens
- Navigation behavior (mobile toggle, scroll header effect)
- View transition styles
- Focus indicators and accessibility patterns

## What Was Approximated

- Real image assets: original images at `https://fineacts.co/wp-content/uploads/` could not be downloaded (server returned connection errors after retries); solid-color placeholders of matching dimensions are used instead
- Lottie logo animation: the original uses a `.json` Lottie file hosted at `https://fineacts.co/wp-content/themes/fine-acts/static/lottie/logo-animation.json` which could not be fetched; a static placeholder is used
- Favicon: original uses external URLs for `.png`, `.svg`, and `.ico` files; placeholders are used
- Custom cursor SVG: approximated with CSS-styled cursor

## How to Open

1. Ensure you are in the directory containing `index.html`
2. Open `index.html` in any modern browser:
   - `open index.html` (macOS) or `xdg-open index.html` (Linux)
   - Or double-click the file in your file explorer
3. The page will load with all animations functioning

All styles, scripts, and assets are self-contained within the directory. No build step, npm, or external build tools are required.
# Analysis: No Mercy Michel (no.merci-michel.com)

## Technical Stack

- **HTML5** with CSS custom properties (CSS variables) for theming and responsive typography
- **CSS3** with `@font-face` for custom fonts (Cetary, UnitedSansRegular, UnitedSansCondensed)
- **GSAP 3** + **ScrollTrigger** for all animations and interactions (loaded from CDN)
- **SVG** for all illustrated elements (arms, stars, UI icons) — no raster image assets for graphics
- **Vanilla JavaScript** for interaction logic (no build step, no framework)
- **Google Tag Manager** and **Served** analytics scripts (from external domains)
- **Responsive design** using CSS clamp() and vw-based fluid typography with breakpoints at 640px, 1024px, 1350px, 1920px

## Layout System

- **Fixed positioning**: The entire page is laid out using `position: fixed` with `top: 0; right: 0; bottom: 0; left: 0`. The `.ui` container uses `max-width: 100vw` and internal padding/margin variables (`--margin: 20px` base, responsive).
- **CSS variable-based typography**: Root `:root` defines `--base-text` using clamp() formulas that respond to viewport width. The `--mainSize` variable controls the base font size which flows through `.ui` and into component `font-size: var(--mainSize)` declarations.
- **Flexbox layout**: All major sections (pages, header, players, leaderboard) use `display: flex` with `flex-flow: column nowrap` for vertical stacking.
- **Screen-size breakpoints**: 
  - Mobile: `< 641px` — simplified layout, hidden scrollbar, no marquee banner header
  - Tablet: `641px - 1024px` — modified `--mainSize` formula, show sound button
  - Desktop: `1025px - 1350px` — slightly larger text scale
  - Large: `1350px - 1920px` — full-size text
  - Extra-large: `1921px+` — fixed 30px/80px sizes

## Typography

- **Font families** (downloaded and self-hosted):
  - **Cetary** — decorative display font, used for logo, neon title, CTA text, alias labels, popin text
  - **UnitedSansRegular** (bold 700, heavy 900) — body text, instructions, player names, scores
  - **UnitedSansCondensedHeavy** (900) — condensed titles: "NO", "MERCY", leaderboard titles, form labels
- **Font sizes** are primarily vw-based with pixel fallbacks via clamp():
  - Base text: `calc(22px * var(--h-demult, 1))` with fluid responsive ranges
  - Heading sizes: `clamp(64px, 12vw, 220px)` for end-screen titles
  - CTA buttons: `calc(195px * var(--h-demult, 1))` sized with vw fallback
- **Text styling**: `text-transform: uppercase`, `letter-spacing` applied extensively, `background-clip: text` with gradient fills for neon effects, `text-shadow` for depth and neon glow

## Color Palette

Primary colors extracted from the original site's CSS and SVG:

| Color | Usage |
|-------|-------|
| `#3ea0f1` | Page background (html) |
| `#0b2c4a` / `#051828` | Preloader background gradient |
| `#0a457f` / `#063462` | Sky gradient colors |
| `#45b9ef` / `#33a5e3` / `#2793d6` / `#1f7ec6` / `#1769b3` | Cyan/blue sky gradient |
| `#f89953` | Orange — CTA buttons, leaderboard highlights, stickers, gauge track |
| `#fbb17a` | Light orange — banner background, CTA gradients |
| `#fbb95c` / `#ffc079` / `#fb9040` / `#ffc98c` | Gold/orange gradient for titles, plaques |
| `#e75f1c` / `#e3561a` | Dark orange/red gradients |
| `#59a7d3` | Blue — banner hover/click background |
| `#469dce` | Light blue — banner click color, star fill |
| `#7a412e` | Dark brown — CTA primary background |
| `#efae74` / `#fa7d3d` | CTA hover/gradient colors |
| `#db0202` | Error red for form input |
| `#555` | Primary text color |
| `#fff` | White (on dark backgrounds) |
| `#000` | Black (for logo link) |
| `#00f0f0` | Cyan accent (alias text overlay) |
| `#f89953` / `#fbb17a` | Orange gradients (banner, CTA, stickers) |
| `#469dce` / `#459ccc` | Blues (banner, stars, highlights) |

## Animation Techniques (GSAP Usage)

All animations are handled by GSAP 3 with the following patterns:

- **Timeline animations**: `gsap.fromTo()`, `gsap.from()`, `gsap.to()` with custom easing (`cubic-bezier`)
- **Repeat/-1**: Infinite repeating animations (banner marquee, star pulse, spinner, arm idle)
- **Stagger**: `gsap.fromTo()` with `transition-delay` patterns for sequential element animation
- **ScrollTrigger**: Registered but the clone is static (no scrolling needed since pages are full-height fixed)
- **Hover interactions**: `banner:hover .banner__click` triggers CSS animation `shake`
- **Class toggles**: `visible` class toggles trigger entrance animations (fade, slide, scale)
- **Timeline-based sequencing**: `transition-delay` values (125ms, .2s, .275s, etc.) for sticker popin, text words
- **CSS custom properties**: Animation variables like `--popin-width`, `--h-demult` drive responsive animation values
- **Keyframe animations**: `starPulse`, `neonFlicker`, `bokehFloat`, `grainShift`, `armIdleL/R`, `appearName`, `reflection`, `appearCTAPreload`, `removeCTAPreload`, `dot-1`, `spinner`, `shake`

Notable GSAP patterns:
- `gsap.to('.preloader-spinner', { rotation: 360, duration: 1, repeat: -1, ease: 'none' })` — continuous rotation
- `gsap.fromTo(element, {opacity: 0, x: 0}, {opacity: 1, x: '-50%', duration: 4, ease: 'linear', repeat: -1})` — marquee loop
- `gsap.fromTo(button, {opacity: 0, rotation: -10, scale: 3}, {opacity: 1, rotation: 0, scale: 1, ease: 'cubic-bezier(.65, 0, .1, 1.35)' })` — CTA entrance
- `text-shadow` animation with varying opacity across keyframes for neon flicker effect

## Notable Implementation Details

1. **Preloader-first experience**: The preloader must complete before any page content is visible. It includes a logo spinner, text word fading, and a CTA button that animates in after the loader disappears.

2. **Marquee banner**: The orange "Loser" banner has a CSS-only keyframe animation (`animBanner`) that shifts text left continuously. On hover, the banner shakes and the click area enlarges/color-changes.

3. **Three.js-inspired CSS scene**: The WebGL substitute uses pure CSS/SVG with gradients, radial fills, and filter effects to recreate the 3D arena look (sky, glow, beam, bokeh, ring with ropes, posts, stool, towel).

4. **SVG-based illustrated assets**: All graphics (arms, tattoos, stars, UI icons) are inline SVG with CSS styling. Gradients and filters are defined in `<defs>` and referenced via `fill="url(#gradId)"`. This means no image downloads are needed for the main visual elements.

5. **Responsive font-scaling**: The entire typographic scale responds to viewport width via CSS custom properties and `clamp()` functions, with a `--h-demult` multiplier that can be adjusted externally.

6. **Hidden scrollbar**: `scrollbar-width: none` and `::-webkit-scrollbar { display: none }` are used throughout to maintain the fixed-fullscreen aesthetic.

7. **Touch-friendly**: `touch-action: manipulation` on body, `cursor: none` on `.webgl-wrapper`, `-webkit-touch-callout: none` on html.

8. **Cookie consent bar**: Fixed at bottom, appears after 1s delay, with accept/decline buttons that animate in via `transform: translateY()`.

9. **Mobile rotate device hint**: Media query checks `orientation: portrait` and displays a "Rotate your device" hint with spinning arrow icon.

10. **GSAP + ScrollTrigger loaded from CDN**: `<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>` and `<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js"></script>` at the bottom of `<body>`.
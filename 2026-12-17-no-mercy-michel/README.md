# No Mercy Michel — Static Clone

## What This Clone Is

This is a faithful, self-contained static clone of the **No Mercy Michel** "Site of the Day" originally published on Awwwards (https://www.awwwards.com/sites/no-mercy-michel) and the live site (https://no.merci-michel.com).

The clone replicates the full interactive experience as a static HTML/CSS/JS page that works by simply opening `index.html` in a browser — no build step, no external APIs, no node_modules required.

## Original Site Credit

- **Original site**: https://no.merci-michel.com
- **Awwwards page**: https://www.awwwards.com/sites/no-mercy-michel
- **Designer/Studio**: Merci-Michel
- **Fonts used**: Cetary, UnitedSansCondensed, UnitedSansRegular (downloaded and self-hosted)

## Structure

```
.
├── index.html          — main rebuilt page
├── css/
│   ├── base.css        — fonts, variables, layout frame, WebGL scene substitute
│   ├── reset.css       — normalized reset mirroring the original
│   ├── preloader.css   — preloader animation and metrics
│   ├── home.css        — header, banner, form, leaderboard
│   ├── components.css  — name display, sticker popin, cookie consent, rotate hint
│   ├── game.css        — lobby, versus, game screen, end screens
│   └── cursors.css     — cursor variable overrides
├── js/
│   └── main.js         — GSAP + ScrollTrigger interactions, page logic
└── assets/
    ├── fonts/          — Cetary.woff2, UnitedSansCondensedHeavy.woff2,
    │                   UnitedSansRegularBold.woff2, UnitedSansRegularHeavy.woff2
    ├── svg/            — logo-full, logo, merci-michel, stars, arrows,
    │                   versus-outter, and other SVG assets
    ├── sound-btn-on.png
    ├── sound-btn-off.png
    └── images/         (empty — no raster image assets needed for core experience)
```

## How to Open

1. Open `index.html` in any modern browser (Chrome, Firefox, Safari, Edge).
2. The page will show a preloader, then transition into the arena experience.
3. Click "Entre dans l'arene'" on the preloader button to begin.
4. Enter a nickname (max 10 characters) and click "Fight" to start the game.
5. Navigate through the lobby, versus screen, arm-wrestle game, and end screens.

## Faithfully Reproduced vs Approximated

### Faithfully reproduced (pixel-close match):

- **HTML structure**: All pages (preloader, home, lobby, game, end-win, end-lose), header with banner, mm-link, sound button, popin/sticker form, cookie consent, rotate device hint
- **CSS typography**: All font-face rules, variable formulas, clamp() responsive sizes, gradient text fills, text-shadow effects
- **CSS colors**: Full color palette extracted from the original (oranges, blues, browns, blacks, cyans)
- **WebGL scene substitute**: CSS/SVG recreation of the three.js arena (sky gradient, glow, beam, bokeh stars, ring with ropes/posts/towel/stool, title plaque, neon "Michel" text, animated arms with tattoos)
- **SVG assets**: All logo, star, arrow, versus, and sticker SVG graphics
- **GSAP animations**: Preloader spinner, marquee banner, CTA entrance, star pulse, neon flicker, arm idle, shake on hover
- **Interactions**: Preloader dismiss, banner toggle, mm-link hover toggle, sound button mute, cookie consent, popin open/close, page transitions (home↔lobby↔game), leaderboard open/close, form submission
- **Responsive breakpoints**: Same viewport width breakpoints (641px, 1024px, 1350px, 1921px) with modified typography scale
- **Cursor variables**: `--cursor-auto`, `--cursor-pointer`, `--cursor-on`, `--cursor-off`

### Approximated (close visual match, not exact):

- **Exact pixel positions**: Some absolute positions and dimensions use `clamp()` formulas that will differ slightly from the original at non-standard viewport widths, but match at the declared breakpoints
- **WebGL three.js port**: The CSS scene is a close visual approximation using SVG/CSS — it does not use WebGL or three.js and cannot exactly replicate the 3D lighting/positioning, but captures the overall composition and color scheme
- **GSAP ScrollTrigger**: Loaded from CDN and registered, but not actively used in the static clone (the original site used ScrollTrigger with genuine three.js/WebGL scrolling)
- **Server-side scripts**: The original uses `https://u.served.page/script.js` for analytics/consent and has a language-redirect `<script>` — these are external services that cannot be fully replicated statically; the clone includes the HTML structure but the scripts will run with limited functionality
- **Form submission**: The original form submissions go to external endpoints; the clone's form has `action=""` and `novalidate` for local-only use
- **Marquee animation**: The CSS `animBanner` keyframe shifts text by -50% while the original may use a slightly different transform or three.js motion, but the visual result is very similar

## Assets Downloaded

Fonts were downloaded using a browser User-Agent header and placed in `assets/fonts/`:
- Cetary.woff2
- UnitedSansCondensedHeavy.woff2
- UnitedSansRegularBold.woff2
- UnitedSansRegularHeavy.woff2

SVG assets from the original site are in `assets/svg/`.
Sound button PNGs are in `assets/`.
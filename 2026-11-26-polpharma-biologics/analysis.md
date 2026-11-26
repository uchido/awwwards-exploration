# Technical analysis — Polpharma Biologics (Awwwards Site of the Day study)

## 1. Stack

The original homepage is a **Webflow** site (page id `6a55f3be4b824306906ca2f0`, site id `6a55f3bb4b824306906ca274`, last published 20 Nov 2026). It is a staging/xwide build with a `@widelab.co` design credit in the footer and an Odyn staging bundle.

Libraries detected in `source.html`:

| Library | Role |
| --- | --- |
| Webflow runtime (`webflow.b83eefd1.85f9385abb2e0be4.js`) | CMS lists, forms, variants, interactions |
| GSAP 3 + CustomEase + ScrollTrigger + SplitText + Flip | Timeline animation, split text, scroll-scrubbed and pinned sequences |
| Barba.js + prefetch | AJAX page transitions (`data-barba="wrapper"`, `.transition__dark`) |
| Lenis 1.0.23 | Smooth scrolling (`data-lenis-scroll-to`, `.lenis` classes) |
| Swiper 12 | Team and insights carousels |
| Unicorn Studio 2.2.8 | WebGL hero background and modal background (project ids in `data-us-project`) |
| smooothy | Additional parallax/slider behaviour |
| ConsentPro / Finsweet consent | Cookie preference component |
| LinkedIn Insight + ads pixel | Analytics (removed from the clone) |

The clone keeps only the presentational layer and re-implements behaviour in vanilla JS with GSAP + ScrollTrigger from jsDelivr.

## 2. Layout system

* `.page-wrapper` → `.main-wrapper` → `.section` blocks.
* `.container` / `.container.is-grow` uses `--_🟢-layout-and-spacing---container-width: 120rem`; at the 1905 px reference width the container is effectively full-bleed with 2 rem inline section padding (≈38 px, matching the logo inset in the reference).
* `.grid-custom` is a 12-column CSS grid with `--grid-gap: 1.25rem`; section subgrids are assigned explicit spans (`how_grid_col1` span 5, `how_grid_col2` 7/span 6, etc.).
* Long-scroll choreography: `.section.is-home-how-it-works` is 600–800vh, `.section.is-home-we-know` overlaps it with a negative top margin, and several blocks use `position: sticky` / `position: fixed` pinning driven by ScrollTrigger.
* Reference screenshot: **1905 × 31558 px**. Its first viewport fades from `#012727` at the top to `#d0e1e9` at the bottom — the same gradient as the exported Unicorn hero still (`Hero (Unicorn Studio) 1.webp`, 1200×622), which is used as the static hero background in the clone.
* Visible hero text bounds from the screenshot: nav logo x≈38–248/y≈37–69; heading x≈606–1304/y≈174–343 (two centred lines); subtitle x≈712–1194/y≈380–459.

## 3. Typography

Two locally hosted Webflow fonts:

* **Concrettem** (`ConcretteM-Regular.woff2`) — display/heading family, weight 400. Used for `.is-h-l`, `.is-h-m`, `.is-h-s`.
* **Seasonsans** (`SeasonSans-Medium.woff2`, weight 500) — body, title, caption and button family.

Original CSS applies `font-feature-settings: "ss01"; font-variant-alternates: stylistic(ss01)` to headings only, giving the single-storey “a”. Numeric UI uses `tnum`/`lnum`.

Type scale from `:root` (rem units, fluid root below):

| Token | Size | Line height | Letter spacing |
| --- | --- | --- | --- |
| heading large | 5rem | 1 | −.04em |
| heading medium | 3.75rem | 1.08 | −.04em |
| heading small | 2.5rem | 1.12 | −.04em |
| title large / medium / small | 2 / 1.5 / 1.25rem | 1.16 / 1.24 / 1.32 | −.03 / −.01 / 0em |
| body large / medium / small | 1.125 / 1 / .875rem | 1.44 | 0em |
| caption | .75rem | 1 | .01em, uppercase |

Fluid root font size: 16→19 px between 1440→1889 px viewport width (13→16 px for 991–1440, 12→14 px for 479–991, 16 px below 479). At the 1905 px reference width 1 rem ≈ 19.1 px, so the hero heading renders at ≈95 px.

## 4. Colour palette

| Token | Value | Use |
| --- | --- | --- |
| deep green | `#005453` | primary brand, dark sections, headings, rings |
| deep dark | `#033030` | concept/CTA backgrounds, hero gradient start |
| lab white | `#ffffff` | headings on dark, section backgrounds |
| light green | `#c6eceb` | join section, glass glows |
| mist | `#e6efef` | team section, muted copy |
| black / ink | `#161517` | body text on light |
| red | `#f55d5d` | primary pill/contact button |
| muted text | `rgba(22,21,23,.5)` / `#fff9` | opacity utility classes `.is-text-o50`, `.is-text-o40` |
| hairlines | `rgba(0,84,83,.15–.3)` / `#ffffff1f` | dividers, borders, brackets |

Footer background samples from the screenshot match `#103938` / `#113b3a`.

## 5. Animation techniques

* **Loader**: two captions (“Impact-driven” / “Biosimilars”), an animated square fill and a logo; dismissed after load with an opacity/visibility fade.
* **Intro**: SplitText-style word wrapping of the hero H1, staggered `yPercent` reveal, then subtitle, pill, arrow and nav.
* **Hero**: Unicorn WebGL project over a static WebP fallback; parallax on `.home-hero_background` and radial blob layers; hover glow on the scroll arrow; pulsing four-dot pill buttons (CSS keyframes with staggered delays).
* **HIW scrub**: a muted 5.6 MB desktop video inside a diamond/rounded mask; ScrollTrigger maps section progress to `video.currentTime`, while stats and bracket-framed heading reveal on entry.
* **Nav theme swap**: attributes `dark-s-nav` / `light-s-nav` toggle white vs. deep-green navigation as sections scroll past.
* **Pinned key pillars**: 320vh stage with 4 steps; ScrollTrigger progress switches copy items, arrows, dots and an SVG ring (`stroke-dasharray: 1922.65`), and scrubs a second diamond-masked video.
* **Glass morph**: `.home-concept_square-glass` and `.home-concept_circle` use backdrop filters, gradient masks and scrubbed rotation/translation; the hero-to-WeKnow transition uses a rotating SVG “shape” with four rotated bottle cut-outs.
* **Reveals**: horizontal hairline dividers (`hkp-line`), category rows, pipeline rows, logos and carousel cards animate with `y`/opacity on `top 92%`.
* **Carousels**: Swiper instances with custom pagination dots; the clone uses a small vanilla scroll-snap carousel with drag support.
* **Footer**: bottle/image with a clipped video reveal scrubbed against viewport progress; footer links animate an `scaleX` underline on hover.
* **Modal**: full-screen dark overlay, two-panel glass/unicorn form, radio subject selector, success state.

## 6. Notable implementation details

* The hero fallback image is a **vertical colour ramp**, not an object: the clone stretches it with `object-fit: cover` and adds a faint top scrim to reproduce the screenshot ramp.
* `font-feature-settings` for single-storey headings is scoped to headings only; body copy keeps Seasonsans’ default forms.
* The original ships many inline `<style>` embeds inside Webflow `w-embed` blocks (nav SVG shadow filter, dot pulse, team diamond rotation, glass mask, pipeline tablet grid). The essential ones are reproduced in `css/custom.css`.
* Diamond video masks are implemented by rotating a square container 45° and counter-rotating an oversized (141%) video.
* The original loads analytics and third-party CDNs; the clone removes them and substitutes local assets so `index.html` works offline except for the two requested GSAP CDN scripts (with a graceful no-GSAP fallback).

## 7. Clone asset map

* `assets/fonts/` — the two real Webflow WOFF2 fonts.
* `assets/images/` — real hero WebP stills, SVG shapes/logo, AVIF bottles and partner logos, team portraits, insight images, join photo.
* `assets/video/` — real MP4/WebM hero, pillars, auto-inject and footer videos.
* `css/webflow.css` — the published Webflow stylesheet vendored locally with font URLs rewritten; `css/custom.css` and `css/animations.css` hold the clone-specific overrides and motion primitives.
* `js/main.js` — all behaviour in vanilla JS.

# Analysis — The Aviator (yakudoo.games)

## Stack

- **HTML5** with semantic `data-screen`, `data-field`, and `data-action` attributes for
  state-driven UI.
- **CSS** — minimal inline `<style>` block on the original page; the bulk of styling is
  handled by the JS module (`main-DTzzA8U_.js`). The clone uses an external `css/style.css`.
- **JavaScript** — the core app is a [ES module](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
  loaded via `<script type="module" crossorigin>`. The entry point is
  `./assets/main-DTzzA8U_.js` (original) / `js/main.js` (clone). GSAP + ScrollTrigger
  are loaded from CDN.
- **GSAP 3** — GreenSock Animation Platform for all animation/tweening.
- **ScrollTrigger** — GSAP plugin for scroll-linked animations.
- **WebGL** — via the `#world` canvas for the flight scene (not replicated in this static
  clone; only the UI overlay is reproduced).
- **Service Worker / Worker-mediated rewriting** — og/ twitter metadata and challenge links
  are rewritten by a script worker (not part of the static clone).

## Layout System

- **Viewport-relative fixed container**: `.app` is `position: fixed` with `100vw`/`100vh`,
  ensuring the fill the viewport regardless of device. `base href="/"` is set for asset
  resolution.
- **Screen-based layout**: The UI is partitioned into named `<div class="screen">`
  elements, each keyed by `data-screen` (`loading`, `menu`, `paused`, `continue`,
  `gameover`). Only one screen is active at a time (`hidden` attribute, `screen--active`
  class in the clone).
- **Flex column layout**: Each `.screen` uses `flex-direction: column` with
  `align-items: center` / `justify-content: center` to stack content vertically.
- **Screen__slot / screen__modes**: Buttons are arranged in `.screen__slot` containers,
  with `.screen__modes` holding paired mode buttons (Chill/Kill). The slot pattern allows
  dynamic reflow (e.g., nickname field replacing the mode pair).
- **HUD at bottom**: `.hud` is fixed at `bottom: 0` with a gradient veil (`--gradient`),
  stats on the left, mute/paise buttons on the right.
- **Links navigation**: Fixed-position `.links` in the top-right with `.links__item`
  buttons and `.links__text` labels. A `.board` element provides the leaderboard overlay.
- **Rotate hint**: Full-screen `.rotate-hint` centered on mobile reorientation prompts.
- **Menu toggle**: `.menu-toggle` absolute top-left; toggles `app--menu-open` on `<body>`,
  showing/hiding `.menu-toggle__open` / `.menu-toggle__close`.

## Typography

- **Display font**: *Bebas Neue* (loaded from Google Fonts). Used for headlines, level title,
  rotate-hint title, and button labels. Characterized by tall, condensed letterforms suited
  to an aviation aesthetic.
- **UI font**: System stack (`system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI",
  Roboto, Helvetica, Arial, sans-serif`). Used for body text, input fields, and secondary
  labels.
- **Sizes**: `clamp()` is used for scalable titles (`clamp(1rem, 4vw, 2rem)` on `.app` font-size).
- **Letter-spacing**: Consistent `0.15em`–`0.3em` tracking on uppercase text for legibility
  against the black background.
- **Hierarchy**: `h2`/`h1`-level screen titles (~1.5rem), value fields at 2rem–4rem for
  distance/score, and smaller-muted text at 0.7rem–0.85rem for labels/descriptions.

## Color Palette

- **Background**: `#000` (solid black) across the entire app. No gradient on the main bg;
  the `#000` base is set in the inline `<style>` and reiterated in CSS.
- **UI accent colors**:
  - *Chill mode*: green (`#0f0`) — used on the mode button and HUD distance when in chill.
  - *Kill mode*: red (`#f00`) — used on the mode button and HUD when in kill.
- **Text**: `#fff` (white) as the primary color; `rgba(255,255,255,0.6)` for muted/secondary
  text; `rgba(255,255,255,0.1)`–`0.3` for borders and overlays.
- **Veil/overlay**: `rgba(0,0,0,0.8)` for screen panels, `linear-gradient(to top,
  rgba(0,0,0,0.8), transparent)` for the HUD veil, `rgba(0,0,0,0.9)` for the board/
  continue/paused backgrounds.
- **Borders**: `1px solid rgba(255,255,255,0.3)` on buttons, inputs, and panels for subtle
  separation against the black bg.

## Animation Techniques (GSAP Usage)

All animations are handled by GSAP 3 (loaded from CDN). The clone replicates the
following patterns:

- **Timeline sequencing**: `gsap.timeline()` is used for ordered animations (loading → menu
  transition, stat reveals, verdict appearance).
- **Stagger effects**: `.screen__button-streaks` contains 9 `<i>` elements that fade in
  with individual `transition-delay` values; the clone uses `stagger: 0.05` on
  `gsap.fromTo()` to replicate this.
- **From/To state animation**: `gsp.fromTo()` animates properties from one state to another
  (e.g., `opacity: 0` → `1`, `y: 20` → `0`).
- **Easing**: `power2.out` is the default easing for most entrance animations; `power2.in`
  for exit effects.
- **Class-based state toggling**: `gsap.set()` + `gsap.to()` for adding/removing classes
  (`app--menu-open`, `hud--visible`).
- **Screen transitions**:
  - *Loading → menu*: loading text fades out + y-offset, then the menu screen fades in.
    Title (`level-title`) dissolves in after the loading screen fully clears.
  - *Pause/Gameover/Continue*: panels slide in with scale-up from 0.95 to 1.0.
  - *Button hover*: color/border transitions on `:hover` and `:focus-visible`.
- **ScrollTrigger**: used for scroll-linked reveals (level title fade-in, HUD visibility,
  board entry). Each `ScrollTrigger.create()` ties an animation to a scroll position
  breakpoint (`start: "top 80%"`, `"top 90%"`).
- **Reduced motion**: `@media (prefers-reduced-motion: reduce)` disables all JS transitions
  and relies on CSS-only fallback.

## Notable Implementation Details

- **`data-` attribute state machine**: Every UI state (screen, button mode, entry field) is
  driven by `data-*` attributes. The JS module reads/writes these instead of managing own
  state — the HTML is the source of truth.
- **`transition: none !important` on `.app` load**: The inline `<style>` block sets
  `.app:not(.app--styled) * { transition: none !important }` to prevent flash-of-unstyled-content
  before the stylesheet loads. The clone adds this pattern via CSS custom properties.
- **Base tag**: `<base href="/">` ensures relative paths resolve correctly from the site root.
- **Modulepreload polyfill**: The page loads `modulepreload-polyfill`, `options`, and
  `preload-helper` scripts for early resource loading optimization.
- **Cross-originasset loading**: The main script uses `crossorigin` attribute, indicating
  assets are served from a different domain/origin with CORS headers.
- **Responsive viewport**: `<meta name="viewport" content="width=device-width,
  initial-scale=1, viewport-fit=cover">` ensures the layout reflows on mobile. The
  `viewport-fit=cover` allows edge-to-edge content (used by the rotate-hint and HUD).
- **Favicon & Apple touch icons**: PNG sizes `64x64` and `180x180` respectively, hosted at
  the root. Downloaded into `assets/` for the clone.
- **OG/twitter meta**: Open Graph and Twitter Card metadata are fully populated (`og:image` at
  1200×630, `og:title`, `og:description`). The share worker rewrites these dynamically;
  the clone preserves the static meta tags.
- **No CSS framework**: The original uses zero external CSS frameworks — all styling is
  inline or module-scoped. The clone mirrors this with a hand-written stylesheet.
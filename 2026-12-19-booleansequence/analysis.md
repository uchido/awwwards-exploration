# booleanSequence — Technical Analysis

## Stack

- **HTML5** with semantic markup and microdata (Schema.org `WebSite`, `WebPage`, `VisualArtwork`, `Person`, `ExhibitionEvent`)
- **CSS3** using custom properties (`:root` vars for `--t`, `--f`, `--err`, `--fd`, `--fm`, `--pad`, `--hud`, `--ease`)
- **Vanilla JS** for all interactivity — no framework runtime
- **GSAP 3** (Core + ScrollTrigger + SplitText) loaded from CDN for animations and scroll-driven effects
- **Lenis** smooth scrolling library
- **Noise** simplex noise algorithm for generative field rendering (canvas-based)
- **Intersection Observer** for element visibility tracking
- **ResizeObserver** for responsive layout updates
- **CSS `color-mix()`** for tinted colors and overlays

## Layout System

- **CSS custom properties** as the primary theming mechanism: `--t` (text/primary, `#0000ff`), `--f` (background/secondary, `#ffffff`), `--hud` (height variable), `--pad` (padding clamp), `--ease` (cubic-bezier)
- **CSS Grid** for major page sections: hero (2-col grid), pairs (track + items), footer grid (1.4fr 1fr auto), trip photos (12-col)
- **CSS Flexbox** for horizontal/inline layouts: HUD, tags, pause button, marquee, form controls
- **`clamp()`** for fluid typography and spacing that responds to viewport width
- **`100svh`** units for full-viewport-height elements (hero, above, rule pin)
- **Position-fixed elements** for HUD, bits, navigation (layered above main content)
- **`aspect-ratio`** for video/play canvas containers (16/10, 9/16, 4/5)
- **`color-mix()`** for disabled/secondary text states and ph photo overlays
- Mobile-first media queries at 900px breakpoint for major layout switches

## Typography

- **Font families** (CSS custom properties `--fd` and `--fm`):
  - **Archivo** (`--fd`): `"Archivo", "Helvetica Neue", Arial, sans-serif` — wide weight range 300-900, condensed-stretched 62%-125%. Used for all headline/large text. Font faces embedded as data URLs with full unicode-range coverage.
  - **JetBrains Mono** (`--fm`): `"JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, monospace` — weights 400-800 with variable axes. Used for monospace text: loader, code snippets, controls, labels.
- **Variable font `wdth`** settings applied via `font-variation-settings` for condensed widths (100-125%) across both families.
- **Size scaling**: 
  - Base: 16px with 1.4 line-height
  - Headline: `clamp(2.4rem, 6.2vw, 7.6rem)` for h2, `clamp(3rem, 8.4vw, 10rem)` for h2--xl, `clamp(7rem, 36vw, 52rem)` for trip title
  - Body: `clamp(16px, 1.25vw, 20px)` for paragraph text
  - Small: 10px-12px for meta, tags, labels
- **Letter-spacing** used deliberately: tight negative spacing for headlines (-.045 to -.015em), uppercase tracking for UI labels (.08-.14em)
- **`text-transform: uppercase`** for tag labels and kicker text
- **`will-change: transform`** on animated text elements (hero words, trip title chars, pair glyphs)

## Color Palette

- **`--t: #0000ff`** — primary blue (used for text on white, accent, borders)
- **`--f: #ffffff`** — background/field color (used on blue, as base bg)
- **`--err: #ff0000`** — error/red accent (trip recognition blink)
- **Accent colors per alphabet**:
  - **Plus/Minus**: `--tc: #ff0000` (red), `--fc: #000000` (black)
  - **Zero/One**: `--tc: #ffffff` (white), `--fc: #000000` (black)
  - **Greater/Less Than**: `--tc: #0000ff` (blue), `--fc: #ffffff` (white)
- **`color-mix(in srgb, var(--t) N%, transparent)`** for overlay tints (e.g., ph__in background, step dividers, border tops)
- **Selection**: `::selection { background: var(--t); color: var(--f) }`

## Animation Techniques (GSAP Usage)

### Core GSAP Patterns

- **`gsap.to()`** for property tweens (color shifts, transforms, opacity)
- **`gsap.from()/gsap.fromTo()`** for entrance animations
- **`gsap.timeline()`** for sequenced animation groups
- **`gsap.quickTo()`** for magnetic pointer tracking on tags/pause/button
- **`gsap.matchMedia()`** for conditional animation groups at breakpoints

### ScrollTriggers (gsap.scrollTrigger)

- **Pin-driven scroll sections**: `.hero` (pin top, scrub 0.6), `.above` (pin pin, scrub true), `.rule` (pin pin, scrub true), `.pairs` (x-scroll track with pinned pairs)
- **`start: 'top top'` / `end: '+=75%'` / `end: '+=160%' / `end: '+=280%' / `end: '+=' + lead() + distance()`** — scroll trigger start/end points
- **`scrub: true/false/0.6`** — scrub binds animation progress to scroll position; `true` = smooth sync, `false` = immediate jumps, number = relaxed sync
- **`pin: true/'.above__pin'/.rule__pin'`** — elements pinned during scroll
- **`onUpdate` callbacks** — sync custom properties (`heroCells.scroll`), update UI (`syncAbove`), trigger state changes
- **`pinSpacing: false`** implicitly disabled since pin targets often have their own positioning

### Specific Scroll Animations

| Section | Trigger | Animation |
|---|---|---|
| **Hero** | `top top` to `+=75%` | Pin, heroCells scroll progress, line x-percent shifts, aside/kicker/foot fade + translate-y, loader count-up |
| **Above** | `top top` to `+=160%` | Pin, aboveField cell progression, alt text updates (`1200 m` → reduced), clip-path entrance on copy |
| **Rule** | `top top` to `+=280%` | Pin, step activation cycling, rule verb scramble, rule canvas drawing progress, glyph bar fill |
| **Alphabets (Pairs)** | Track x-scroll with pinned containers | Pair activation sequencing, glyph y-percent/opacity reveals, meta x-percent slides, frame rotations |
| **Trip** | Various start/end points | Title char y-percent fade-up with scramble, title x-percent slow drift, sub y-percent fade, film clip-clip unclip + video scale, photo mask fade + y-slide, specs list y-fade, label clip-in, word fade-in, chip scramble on enter, footer grid y-fade |
| **Foot Marquee** | Continuous | `gsap.to(row, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 })` with velocity-modulated timeScale |

### Text Reveal Animations

- **SplitText** for decomposing headings into chars/lines/words
- **`clipPath: 'inset(0 100% 0 0)'`** → animate to `inset(0 0 0 0)` for entrance wipes
- **`yPercent: 115` → 0** or **`y: 30` → 0** for slide-up reveals
- **`opacity: 0.18` → 1** for fade-ins with stagger
- **`clipPath: 'inset(0 0 100% 0)'`** reverse for exit animations

### Magnetic/Hover Effects

- **`gsap.quickTo()`** on `.hud__logo`, `.tag`, `.pause` elements — mouse position drives quick x/y offsets with `power3.out` ease
- `pointerleave` resets to `0/0`
- `pointerdown` on hero field triggers ripple animation via `field.ripple()`

### Loader Animation

- **Two-stage count-up**: `gsap.to(pct, { p: 72, ... })` then `gsap.to(pct, { p: 100, ... })` with delay
- **Loader bit rendering**: Noise-based bitmap drawn into `pre.loader__bits` on every tick
- **Scale-down exit**: `.loader__core` scales to 0, then `.loader` scales down x/y to zero

### State-Managed Animations

- **`paused` state** toggles all field animations freeze/unfreeze
- **`heroActive`** IntersectionObserver controls whether hero field is running
- **`reduced`** `(prefers-reduced-motion)` shortcuts: skips complex animations, uses instant transitions, disables scramble replacements with text content only

## Notable Implementation Details

### Generative Field (canvas)

- **Simplex noise** based on a seeded permutation table (`window.BS.Noise`)
- Three modes (`plus/bin/cmp`) each with distinct color pairs and cell-scale parameters
- `t` (time variable) animates continuously, driving noise evolution
- **Cell grid** calculated from `--pad` and viewport dimensions; canvas resized via `ResizeObserver`
- **Ripple effect** on hero field click — propagates outward, inverting cells in a band
- **Lens effect** — circular area inverts colors (driven by `lens` object, currently not interactive in clone)
- **Field rendering** uses pre-rendered tile caches (20x20 or 30x30 pixel cells) drawn via `drawImage` for performance

### Fullscreen API

- **Native `requestFullscreen()` / `webkitRequestFullscreen()`** for monitor/play frames
- **`fsEl` tracking** — keeps reference to fullscreen element to avoid re-entry
- **`data-fs` / `data-fs-exit`** attributes on buttons control fullscreen state
- **`is-fs` class** on body and target element for styling differences

### Magnetic Pointer Effect

- `gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' })` creates spring-like tracking
- Applied to `.hud__logo`, `.tag` buttons, `.pause` button on fine-pointer/non-reduced media queries
- Movement offset: `clientX - r.left - r.width / 2) * 0.25` (x) and `(e.clientY - r.top - r.height / 2) * 0.35` (y)

### Scroll-Paused Video

- **`IntersectionObserver`** with `rootMargin: '25% 0px'` on all `video[data-src]` elements
- When video enters viewport: `target.src = target.dataset.src` (lazy load), then `play()` if not paused
- When exits: `pause()`
- Controls paused state globally via `state.paused` and pause button

### Marquee (footer)

- **Infinite horizontal scroll** of site name + alphabet tags
- `gsap.to(row, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 })` continuous loop
- Velocity modulation on scroll: `timeScale: (v < 0 ? -1 : 1) * (1 + Math.min(Math.abs(v) * 0.12, 6))`
- Paused when `state.paused` is true

### Chip/Tag Scramble Effect

- **`scramble()` function** rapidly replaces text content with random charset characters, then settles to final
- Used for alphabet switches (`tag` clicks), rule verbs, chip words, trip title chars
- Honor reduced-motion by skipping and setting text content directly

### Data Attributes as Configuration

- Extensive use of `data-` attributes for:
  - Mode sets (`data-set="plus"`, `data-set="bin"`, `data-set="cmp"`)
  - Field identifiers (`data-field="plus"`, `data-field="bin"`, `data-field="cmp"`)
  - Fullscreen targets (`data-fs-target`, `data-fs-exit`)
  - Animation triggers (`data-reveal`, `data-words`, `data-lines`, `data-chips`, `data-glyph`, `data-mode`, `data-rule-verb`, `data-chip`, `data-ph`, `data-play-sig`)
  - User preferences (`data-pause`, `aria-pressed`)

### Responsive Breakpoints

- **900px** — major layout switch (pairs track becomes block, pairs stack vertically, hero aside reflows, footer grid collapses to 1col)
- **Prefers-reduced-motion** — simplifies all animations, disables magnetic effect, skips scramble, reduces loader complexity
- **Fine pointer vs coarse** — magnetic effect only on hover-fine pointers; touch devices get full-width touch targets

### Accessibility

- `skip` link for `#concept` navigation
- `sr-only` class for visually hidden labels
- `aria-label`, `aria-pressed` on tags, pause, magnetic elements
- `data-live` polite live region for status updates
- `color-contrast` via `--t`/`--f` vars ensures WCAG-compliant foreground/background
- `prefers-reduced-motion` media query respects user preferences
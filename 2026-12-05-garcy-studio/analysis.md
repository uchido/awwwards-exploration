# garcy.studio Clone — Analysis

## Stack

- **HTML5** with semantic sectioning (`header`, `section`, `div`, `canvas`, `video`, `audio`, `dialog`)
- **CSS3** with custom properties (CSS variables), `calc()`, `clamp()`, `min()`, `max()`, `var()`, `rgba()`, `linear-gradient()`, `radial-gradient()`, `conic-gradient()`, `image-rendering: pixelated`, `backdrop-filter`, `filter`, `aspect-ratio`
- **GSAP 3** (GreenSock Animation Platform) via CDN + **ScrollTrigger** plugin via CDN, with local fallbacks (`./js/vendor/gsap.min.js`, `./js/vendor/ScrollTrigger.min.js`)
- **Lottie SVG** renderer (`assets/vendor/lottie-svg-5.13.0.min.js`) for the entry logo animation
- **Modern JavaScript** (ES modules not used; classic IIFE pattern throughout)
- **No build step** — all scripts load directly, all CSS is hand-authored

## Layout System

The site is a **single-page, phase-based experience** with 5 primary stages controlled by a phase machine in `main.js`:

1. **Loading/Entry** — fixed-stage overlay (`data-phase="loading"` → `data-phase="entry"` → `data-phase="starting"`)
2. **Moment/Tornado** — 3D carousel / cylindrical gallery (`data-phase="next"`)
3. **Story runway** — native scroll-driven reveal with pinned compositions (`data-phase="story"`)
4. **Projects** — infinite curved dome/grid gallery (`data-phase="projects"`)
5. **Final** — team strip + final copy + joy animation (`data-phase="final"`)

**Key layout mechanisms:**

- **`position: fixed; inset: 4px; border-radius: 20px; overflow: clip;`** on `.stage` — creates a padded "stage" viewport with rounded clipping
- **`position: absolute; inset: 0`** on all scene sections — each scene fills the stage absolutely
- **`overflow: hidden; overscroll-behavior: none;`** on `html, body` — prevents native scroll bleed
- **`isolation: isolate;`** and `background: #080808` — contains stacking contexts
- **CSS custom properties** (`--paper`, `--mono`, `--card-width`, `--card-height`, `--card-gap`, `--opening-position`, `--light-x`, `--light-y`) — typography and spacing tokens maintained in `css/00-tokens.css`
- **Responsive media queries** for:
  - Max-width 520px — reduces card gap, Logo repositioning, portrait size
  - Max-height 590px — reduces card height/gap
  - Max-width 699px — rearranges logo wall, testimonials, story copy, final scene
  - `prefers-reduced-motion: reduce` — disables most animations, simplifies transitions
- **`position: sticky; top: 0`** on `.story-viewport` — creates the scroll-pinned viewport for the story section
- **`scrollbar-width: none;`** and **`::-webkit-scrollbar { display: none; }`** — hides scrollbars where intended

## Typography

- **Font family**: `"Restart Soft", Arial, sans-serif` (loaded from `./assets/fonts/RestartSoft-Regular.woff2` and variants)
- **Mono font**: `"ABC Diatype Mono", "SFMono-Regular", Consolas, monospace` (loaded from `./assets/fonts/ABCDiatypeMono-Regular.woff2`)
- **Accent display font**: `"Perfectly Nineties", serif` (loaded from `./assets/fonts/PerfectlyNineties-SemiboldItalic.woff2`) — used for headline emphasis
- **Font loading**: `@font-face` rules in `<style data-site-styles>` (source.html) and in `css/00-tokens.css` (clone)
- **`font-synthesis: none;`** — prevents synthetic bold/italic
- **Variable sizes from CSS custom properties** and explicit pixel values:
  - `font-size: 33.91px` for story copy
  - `font-size: 24.615px` for story titles / final titles
  - `font-size: 19.362px` for final copy
  - `font-size: 16px` for various body text
  - `font-size: 14px` for project services / entry intro
  - `font-size: 11px` for entry actions / project controls
  - `font-size: 10px` for notification metadata / timestamps
  - `font-size: 9px` for person labels / tags
  - `line-height: 1` — tight leading throughout
  - `letter-spacing: -.04em` to `-.7745px` — deliberate tracking adjustments
- **`font-weight`**: 400 (regular), 500, 600, 700 (bold) across font faces
- **`font-style: italic`** for `Perfectly Nineties` and `em` elements
- **`text-transform: uppercase`** for many metadata labels, timestamps, and tags
- **`text-wrap: pretty`** on `.message` notifications

## Color Palette

- **`--paper: #fafafa`** — light off-white (body background in light mode)
- **`--card-width: 414px`** / **`--card-height: 103.142px`** — default card dimensions
- **`--card-gap: 12px`** / `10px` (mobile) / `7px` (short height)
- **`--opening-position: 50%`** / `65%` (mobile) — entry logo anchor point
- **`#080808`** — very dark background for `.stage`, `.next-scene`, `.final-scene`
- **`#141414`** — theme-color meta, used for dark mode color hint
- **`#f3ff47`** — pale yellow (profile button background, hover states)
- **`#646464`** / `#626262` — muted gray (testimonial tags, copyright text)
- **`#9d9d9d`** — soft dark gray (story copy, final copy, addresses)
- **`#e7e7e7`** — light gray (moment title color)
- **`#ffffff`** / **`#ffffffxx`** variants — white with various alpha opacities for glasses, borders, shadows
- **`#000000`** / **`#000101`** / **`#000808`** — pure/near-black gradients
- **`rgba()` values** throughout for glassmorphism effects:
  - `rgba(255,255,255,.2)` — entry action glass
  - `rgba(34,34,34,.88)` — site menu background
  - `rgba(48,48,48,.52)` — notification glass
  - `rgba(255,255,255,.08)` — various overlay layers
- **`linear-gradient(145deg, #262626 4%, #000101 91%)`** — dominant section background gradient (story, projects, final)
- **`radial-gradient(circle 360px at var(--light-x,50%) var(--light-y,45%), transparent 0%, #00000006 35%, #00000028 100%)`** — spotlight glow
- **`linear-gradient(135deg, #ffffff08, #ffffff00 45%, #ffffff03)`** — glass frost effect
- **`#f3ff4740`**, **`#40404066`** — tinted blacks for final section

## Animation Techniques (GSAP Usage)

The site uses **GSAP 3** extensively, loaded from CDN with local fallback. The animation architecture is built around a **phase machine** that drives scene transitions:

### GSAP Core Usage

- **`gsap.createTimeline()` / `gsap.timeline()`** patterns via helper functions
- **`GS.createMomentScene()`** — creates the tornado/3D carousel with GSAP `ticker` loop (`GS.createFrameLoop`), rendering cards in a cylindrical arrangement with perspective projection
- **`GS.createStory()`** — scroll-driven narrative; originally uses **ScrollTrigger** to drive progress, with a native `scroll` listener as fallback. Both collapse into a single `requestAnimationFrame` render loop
- **`GS.createDome()`** — infinite curved gallery with pointer/keyboard/wheel interaction, lens distortion effect, and card warp
- **`GS.createFinal()`** — team strip reveal with staggered pixel-reveal animations, joy SVG rotation
- **`GS.setupButtonPixels()`** — canvas-based button hover effect (rasterizes button content into a pixel mask)
- **`GS.setupSpotlight()`** — mouse-follow radial-gradient spotlight (`--light-x`, `--light-y` CSS variables)
- **`GS.setupArrowReveals()`** — continuation arrows that "materialize" via pixel animation
- **`GS.pixelReveal()`** — word-by-word pixel-dissolve reveal using canvas `getImageData`
- **`GS.pixelCard()`** — cached mosaic snapshot for project cards during resolution
- **`GS.flyAwayInPixels()`** / **`GS.scatterInPixels()`** — dither-based exit animations
- **`GS.departStory()`** — coordinated text/card departure when leaving story section
- **`GS.setupPixelPlay()`** — pixel-reveal play button glyph over testimonial videos
- **`GS.wrapWords()`** — splits text nodes into `<span data-pixel-word>` elements for pixel reveals
- **`GS.ease = n => n * n * (3 - 2 * n)`** — custom cubic ease (identical to `cubic-bezier(0.45, 0, 0.55, 1)`)
- **`GS.mod()` / `GS.wrapPosition()`** — modular arithmetic for grid/toroidal positioning

### Entry Phase Animations

- **Dither canvas animation** — the `entry-dither` canvas uses a Bayer dither pattern that slowly animates/refines over the opening.webp, creating a halftone morph effect
- **`animateEntryLogo()`** — Lottie SVG animation of the garcy.studio logo, followed by a **pixel-logo-hover** effect where mouse proximity triggers a dither-mask rasterization of the SVG
- **`animateEntryBackground()`** — the `entry-spotlight` canvas slowly coarsens/refines the dither pattern, creating a living-halftone atmosphere
- **`logo-rise`** keyframe animation on `.entry-logo` — `opacity: 0 → 1; transform: translateY(20px) → translateY(0)` over 1100ms
- **`clip-path`** animation on `.entry-logo-fill` — reveals the logo proportionally to loading progress

### Phase Transition Animations

- **`exitIntro()`** — coordinated exit: cards drop in staggered arcs, the opening reel slides up and fades out. Uses `element.animate()` with custom cubic-bezier easings
- **`continuePortfolio()`** — transitions from moment to projects: moment cards fly outward, dome gallery enters
- **`continueFinal()`** — transitions from story to final: story leaves, finale enters with title reveal and joy animation
- **`returnToMoment()` / `returnToPortfolioFromStory()`** — reverse transitions
- **`replay()`** — full reset/recycle of the experience, re-randomizing portraits and restarting the phase machine

### Scroll Animations (Story Section)

- **Native scroll** (`root.addEventListener('scroll', scheduleRender, { passive: true })`) drives the primary render loop
- **GSAP ScrollTrigger** (when available) attaches to `.story-runway` with `start: 'top top'` / `end: 'bottom bottom'`, calling the same `scheduleRender` on `onUpdate`/`onRefresh`
- **Progress-based CSS transformations** — `progress` (scroll ratio) drives:
  - Copy opacity and vertical translation
  - Title opacity and vertical shift (`--title-shift`)
  - Logo wall vertical movement and fade
  - Testimonials slider fade/inert toggle
  - Pixel-word color highlighting (first N words turn `#eee`)
  - Card horizontal slide-in
  - Grain opacity

### Key Implementation Details

1. **Phase machine** (`main.js`) — single source of truth for `data-phase` on `.stage`. Transitions are `setPhase(value)` + async await on scene leave/promise chains. Ordered stages: `loading` → `entry` → `starting` → `next` → `story` → `story-transition` → `projects` → `projects-transition` → `final`

2. **Audio handling** — subtle audio (music, podcast, notifications) with user-gesture unlocking. `unlockAudio()` / `ping()` functions. Audio resume after phase transitions. File:// audio restrictions handled gracefully.

3. **Dither/t canvas pipeline** — the entry scene uses `canvas.getContext('2d')` with `willReadFrequently: true` to avoid tainting from file:// images. A Bayer dither matrix (`[0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]`) is applied to the opening.webp and slowly refined. Fallback path: if canvas tainting is detected, switches to an inline data URL copy or CSS opacity fade.

4. **Lottie logo** — the entry logo uses `window.lottie` renderer with `renderer: 'svg'`. Animation data is loaded from `window.GARCY_LOGO_MOTION` (decoded from `logo-motion.js`). On failure, falls back to the static `logo.svg`.

5. **Scroll-triggered media** — testimonial videos are paused/played based on scroll progress within the story section. `media()` function checks viewport visibility and scroll progress.

6. **Responsive design** — the site serves different layouts via `@media` queries at breakpoints: 520px, 600px, 699px, 700px, 1000px, 590px (height). Font sizes, card dimensions, grid columns, and element visibility all adjust.

7. **Progressive enhancement** — core layout and interactions work without JS (static page), but all animations, transitions, and interactive Galleries require GSAP. Reduced-motion media query strips almost all animations.

8. **Touch support** — pointer events (`pointerdown`, `pointermove`, `pointerup`, `pointercancel`, `lostpointercapture`) for drag-to-rotate (tornado), swipe (team strip, testimonials), and scroll handling. Distinguishes mouse vs. touch behavior where appropriate.

9. **Canvas safety** — `GS.safeGetImageData()` wraps `ctx.getImageData()` in try/catch to handle file:// tainting. If tainted, falls back to CSS-based opacity transitions instead of pixel effects.

10. **MutationObserver** — used for `setupArrowReveals` to watch `disabled` and `class` changes on continuation buttons, re-syncing the materialize animation state.

## Notable Implementation Details

- The entire experience is **one HTML file** with **absolute-positioned scenes** that swap via CSS `visibility`/`opacity` and `data-phase` class changes
- **No React/Vue/Angular** — vanilla JS, IIFE modules, and GSAP
- **`<style data-site-styles>`** in the head contains all `@font-face` rules and CSS custom properties
- **`overflow: clip`** on `.stage` with `inset: 4px` creates the padded rounded rectangle viewport — a key visual characteristic
- **`isolation: isolate;`** is widely used to create new stacking contexts for glass/backdrop-filter effects
- **`overscroll-behavior: none;`** prevents "bounce" scroll effects that would break the carefully-timed phase transitions
- **`scroll-snap-type: none;`** and `scroll-behavior: auto` — no native scroll snapping; all scroll is GSAP-/program-driven
- **`touch-action: pan-y;`** on `.notifications` and `.team-strip` / `.testimonials` — prevents accidental horizontal scrolling when the intent is vertical
- **`scroll-behavior: auto`** on `.team-strip, .testimonials` — instant scroll, no animated scroll padding
- The **Awwwards ribbon** is a fixed positioned element (`position: fixed; z-index: 9; right: 4px; top: 50%; transform: translateY(-50%);`)
- **`<base href="/">`** — enables relative asset paths throughout
- All **asset paths are relative** (`./assets/...`, `../assets/...`) making the clone self-contained
- The **Lottie animation data** is embedded as a JS variable (`window.GARCY_LOGO_MOTION`) extracted from the original `logo-motion.js`
- **Notification portraits** are randomly selected from 16 pre-rendered WebP faces, each with a message text, creating a dynamic "social" atmosphere during the entry phase
- The **tornado 3D gallery** uses real image dimensions from the asset files; if an image fails to load, it's hidden (`card.style.visibility = 'hidden'`) but the layout continues
- **`data-defer-src`** pattern for lazy-loading images — initial `src` is set only when the scene becomes active (story, final, dome)
- The **joy SVG** in the final scene rotates continuously via `@keyframes joy-turn` (45s linear infinite), enabled/disabled via `animation-play-state`
- **`color-scheme: dark;`** in `:root` — signals dark mode to the OS/browser
- **`font-synthesis: none;`** prevents browser-synthetic font styles, ensuring exact rendering match
- The site relies on **`pointerType`** checks (`event.pointerType === 'mouse'`) to distinguish mouse vs. touch behavior
- **`will-change: transform;`** on notification cards and dome tiles for GPU-accelerated animation
- **`image-rendering: pixelated;`** on `.entry-dither`, `.headline-pixels`, `.logo-pixels` — intentional pixel-art aesthetic
- **`contain: style`** or similar containment is not used; the site depends on explicit `var()` substitutions and DOM hierarchy for layout
# Technical Analysis: Yogi Suria — "One Thread" (Awwwards Site of the Day)

## Stack

- **HTML5** with semantic structure and ARIA labels
- **CSS3** using CSS custom properties (variables) for theming, `clamp()` for fluid typography, and `color-mix()` for color blending
- **Vanilla JavaScript** for core interactions, with **GSAP 3** and **ScrollTrigger** loaded from CDN for scroll-based animations
- **WebGL 2** for the central 3D thread scene (`scene.js`) — custom shader-based rendering with ribbon, dust, monoliths, panels, dune terrain, portal, cables, and post-processing FBO pipeline
- **Data-driven architecture**: chapter data, project data, origins, yaws, keys, and env configs stored in `data.js` and consumed by `scene.js`

## Layout System

- **Fixed-positioned body** with `inset: 0`; all content laid out absolutely relative to `#ui`
- **CSS custom properties** (`--gutter`, `--ink`, `--accent`, etc.) defined on `:root`, with `.light` variant for day mode
- **Grid-based layout** using `display: grid` with `clamp()`-based gutters (`--gutter: clamp(16px, 3.2vw, 48px)`)
- **Key layout patterns**:
  - `header.top`: grid with 3 columns (mark/counter/actions)
  - `section.chapter`: absolute positioned with `left`/`bottom` margins
  - `section.finale`: absolute, full-viewport flex column
  - `nav.rail`: absolute right side with vertical fill
  - `footer.ft-bar`: grid with left/right split, progressive reveal on scroll
- **Media queries** for: reduced motion, pointer coarse (touch), max-width 720px/700px, landscape orientation under 520px height
- `pointer-events:none` on `#ui`; interactive elements (`a`, `button`) set `pointer-events:auto`

## Typography

- **Primary font**: Geist (variable font), loaded via `@font-face` from `assets/fonts/geist-latin-var.woff` with `font-weight: 200 500`
- **Font stacks**:
  - `--f-display: "Geist", "Helvetica Neue", sans-serif` (headings, titles)
  - `--f-serif: var(--f-display)` (serif fallback, actually sans)
  - `--f-mono: var(--f-display)` (monospace alias)
- **Size scales using `clamp()`**:
  - `clamp(16px, 3.2vw, 48px)` — gutter
  - `clamp(26px, 3.3vw, 52px)` — intro title
  - `clamp(34px, 5vw, 80px)` — chapter title
  - `clamp(38px, 6vw, 96px)` — finale title
  - `clamp(15px, 1.15vw, 17px)` — modal description
- **Letter-spacing**: tight control (`-.01em` to `+.06em`) for optical compensation
- **Text shadow**: `0 0 24px #0000008c` on chapter/intro/finale/telemetry for depth against dark background

## Color Palette

| Variable | Value | Usage |
|---|---|---|
| `--ink` | `#f2eee7` | Primary text on dark background |
| `--ink-2` | `#f2eee79e` | Secondary text, muted |
| `--ink-3` | `#f2eee747` | Tertiary text, very muted |
| `--line` | `#f2eee72e` | Underlines, rules, dividers |
| `--accent` | `#ff3a26` | Accent color (highlights, pulses, links on hover) |
| `--bg` | `#000` | Page background |

- `body.light` variant swaps `--ink` to `#141312` with adjusted `--ink-2`/`--ink-3`/`--line`
- Accent used sparingly for emphasis: chapter numbers, cursor ring, loader bar, pulse animations, footer rule reveal
- `color-mix()` used for pill backgrounds and hover states (e.g., `color-mix(in srgb, var(--ink) 6%, transparent)`)

## Animation Techniques (GSAP + ScrollTrigger)

The site relies heavily on GSAP for all animations. Key patterns:

- **ScrollTrigger** drives scene progression: chapters fade in/out as sections enter/leave the viewport
- **Chapter title reveal**: `ch-title .ch-char` elements stagger in with `y: '.35em', opacity: 0, filter: 'blur(10px)'`, delayed by `index * 28ms`
- **Rule animation**: `ch-rule` width animates from 0 to full width on chapter entry
- **Chapter line**: `ch-line` fades out/in and translates Y on scroll
- **Stats stagger**: `ch-stats div` fade/scale in with `calc(.45s + var(j) * .12s)` delay per item
- **Footer progressive reveal**: `.ft-bar > *` fade + translate Y with `transition-delay` sequence (80ms, 160ms)
- **Loader**: `.loader-bar i` scales from 0; `.loader-k` and `.loader-p` fade in
- **Cursor**: follows pointer with `pointer-events:none`; `.c-ring` expands on hover (`width: 48px, height: 48px`)
- **Work modal**: slides in from scaled-down position (`transform: translateY(18px) scale(.985)`) to full state
- **Sound bars animation** on `.sound-btn.on`: infinite keyframes animating `background-size`
- **Now pulse** on `.intro-now i`: `2.4s ease-in-out infinite` fade
- **Footer-on class**: adds `opacity: 0!important` to chapter/rail/telemetry/finale/basic elements when scrolled past

## Notable Implementation Details

- **Data-driven chapters** (`data.js`): 6 chapters with IDs, titles, lines, and stats. Each chapter has associated project data (P2P.org, Kelp DAO, etc.) with colors, cover images, and media.
- **WebGL 2 scene** (`scene.js`): A single glowing thread runs through six chapter worlds. The camera follows the thread along a Catmull-Rom curve driven by scroll progress. Features:
  - Custom shaders for sky, ribbon thread (core + glow), dust particles, solid objects, lines, panels, dune terrain, portal, and radial glow
  - Landmarks (monoliths, glass frame, work panels) positioned via yaw/rotations around origins
  - FBO-based post-processing: vignette, grain, chromatic aberration, flash exposure
  - Fog, noise, and per-chapter environment settings (sky colors, nebula, fog density)
  - Cursor interaction point on the threshold dune (chapter 4)
  - Seasonal/finale camera positions for the final segment ( chapters 51+ )
- **Chapter/environment mapping**: `floorsByEnv[]`, `envA/`/`envB` lerp objects for smooth transitions between chapters
- **Keyframe data** (`keys[]`): scroll keyframes with `u` (curve position) and `f` (fraction), driving camera Chase logic
- **Chase function**: calculates camera position/look/up from curve point + offset vectors, with exponential damping (`1 - Math.exp(-7 * dt)`)
- **Pointer energy system** (`scroll.js`): pointer movement feeds an `energy` value that influences scene behavior; `ndc` (normalized device position) dampened for mild parallax on camera forward/up vectors
- **Mobile/coarse pointer** adaptations: cursor visible, link cursor styles, simplified modals
- **`data-jump` attributes** on navigation elements: allow jumping back to chapter 0 (home)
- **`aria-hidden`/`role` patterns**: WebGL canvas, scroll div, and decorative elements marked `aria-hidden`; main content has proper ARIA labels
- **`viewpoint-fit: cover`** meta tag and `html{overflow-x:hidden}` to prevent horizontal scrolling
- **`cursor: none`** on body with custom cursor overlay; `cursor: auto` on coarse pointer devices
- **Loader + enter sound/mute**: `.loader.done` fades out; enter buttons toggle sound state
- **`data-enter` buttons** on loader: `sound` or `mute` mode for page entry
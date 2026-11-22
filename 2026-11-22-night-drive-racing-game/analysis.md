# Night Drive Racing Game — Static Clone Analysis

## Original Site
- **URL**: https://www.threejspunk.com/
- **Awwwards Page**: https://www.awwwards.com/sites/night-drive-racing-game
- **SOTD Date**: Nov 21, 2026
- **Designer**: Anderson Mancini & Sunag
- **Genre**: Free-to-play cyberpunk racing game in WebGPU & Three.js

## Stack
- **Frontend**: Static HTML/CSS/JS (no build step)
- **Game Engine**: Three.js r186 + WebGPU renderer
- **Shading**: TSL (Three Shading Language) by Sunag
- **Physics**: Rapier physics engine
- **Rendering extensions**: FSR 1, SMAA, GTAO, KTX2, Draco
- **Audio**: Web Audio API (sampled V8 engine sounds)
- **Communication**: WebSocket for multiplayer (added post-launch)
- **CSS/JS**: GSAP 3 + ScrollTrigger via CDN for landing page animations
- **Fonts**: Orbitron (display), system UI (body)
- **Assets**: ~33 MB total (19.4 MB 3D models) hosted on Vercel (`threejspunkdrive.vercel.app`)

## Layout System
- **Viewport**: `width=device-width, initial-scale=1, viewport-fit=cover` — forces cover mode, no scaling
- **Color scheme**: Black background (`#0a0a0f`), dark UI overlay (`#12121a`)
- **Structure**: Centered "glass panel" with blurred background (`backdrop-filter: blur(20px)`), bordered with pink accent
- **Breakpoints**: Uses `clamp()` for typography sizing — `clamp(3rem, 12vw, 8rem)` for title, `clamp(1rem, 4vw, 1.5rem)` for subtitle
- **Glass panel**: Max width 420px, centered with auto margins, rounded corners (12px), semi-transparent background with pink border glow
- **Rain canvas**: Fixed full-screen canvas behind all content, `pointer-events: none` so it doesn't intercept clicks

## Typography
- **Display**: `Orbitron`, a geometric cyberpunk-style sans-serif, used for the `THREEJS PUNK` title and `THROUGH THE GLASS` subtitle
- **Body/text**: System font stack (`Segoe UI`, Roboto, Helvetica, Arial, sans-serif)
- **Weights**: Title uses 900 (Bold), UI elements use 700 for buttons
- **Letter-spacing**: Tight tracking on uppercase elements (`0.3em` on title, `0.15em` on button, `0.1em` on credits)
- **Text-shadow**: Title has a glow shadow with `var(--accent-glow)` (pink accent at 40% opacity) to simulate neon

## Color Palette
| Variable | HEX | Usage |
|---|---|---|
| `--bg` | `#0a0a0f` | Main page background |
| `--bg-secondary` | `#12121a` | Glass panel background |
| `--fg` | `#e8e8f0` | Primary foreground text |
| `--muted` | `#6b6b80` | Subtext, hints |
| `--accent1` | `#b555c6` | Magenta/pink — primary accent, start button background |
| `--accent2` | `#3f46dc` | Cyan/blue — secondary accent, focus outline |
| `--accent-glow` | `rgba(181,85,198,0.4)` | Neon glow around title text |

## Animation Techniques (GSAP)
The landing page uses GSAP 3 for:

1. **Timeline-staggered entrance** (`DOMContentLoaded`):
   - Glass panel fades in and moves up from `y: 40`
   - Title, subtitle, and description stagger in with `x: -30` offset
   - Start button scales in with `back.out(1.7)` easing
   - Credits fade in at the end

2. **Button hover interaction**:
   - On `mouseenter`: button lifts `y: -4px` with `power2.out`
   - On `mouseleave`: returns to `y: 0` with `power2.out`
   - On `click`: page fades out over 0.8s, then navigates (or shows alert in static clone)

3. **Gradient text reveal** (via `::before` pseudo-element on start button):
   - Horizontal gradient bar (`transparent` → `rgba(255,255,255,0.3)` → `transparent`) sweeps across button on hover

4. **Respect for `prefers-reduced-motion`**:
   - Hover/click animations are disabled when the user prefers reduced motion

5. **ScrollTrigger usage** (registered but minimal on the single-page landing):
   - Hooked up to `.reveal` elements for future scroll-based reveals
   - Set up with `start: "top 80%"` — typical for about/feature sections

## Notable Implementation Details
- **“Through the glass” concept**: The landing page visualizes the game's core metaphor — the player views the neon city through a rain-slicked glass pane. The CSS `backdrop-filter: blur(20px)` simulates the frosted glass, while the JS rain canvas adds falling droplets.
- **Color-coded accents**: The two accent colors (`#b555c6` magenta, `#3f46dc` cyan) mirror the game's neon palette and appear in the CSS glass border, title glow, start button, and focus state.
- **No JavaScript game logic**: The original `source.html` is a minimal shell — it only loads the game bundle (`/assets/index-BF0aHqAk.js`) and shows a `<noscript>` message. The actual WebGPU rendering lives in the external bundle.
- **Meta heavily optimized for sharing**: Open Graph and Twitter cards with precise image dimensions (1672 × 941), descriptions, and game metadata.
- **Structured data**: JSON-LD `VideoGame` schema with full metadata (authors, price, OS requirements, keywords).
- **Manifest + favicons**: Site-installable web app with Android fullscreen manifest and Apple touch icons.
- **Google gtag.js**: Integrated for analytics (`G-VXM57B70QM`).
- **Viewport strictness**: `user-scalable=no, minimum-scale=1.0, maximum-scale=1.0` — prevents pinch-to-zoom on mobile, typical for game landings.
- **Favicon/manifest**: Standard progressive web app setup for adding to home screen.
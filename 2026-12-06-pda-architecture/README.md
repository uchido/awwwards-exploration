# PDA Architecture Static Clone

## What this clone is

A faithful, self-contained static clone of the **PDA (Partners & Dalous Architecture)** website originally at `https://pda.archi`, rebuilt as a static HTML page with no build step, no external APIs, and no server-side requirements.

The clone replicates the design, layout, typography, color palette, and animations of the original Awwwards site as closely as possible using vanilla HTML, CSS, and vanilla JavaScript with GSAP + ScrollTrigger via CDN.

## Original site credit

- **Website**: https://pda.archi
- **Firm**: Partners & Dalous Architecture, based in Paris
- **Awwwards page**: https://www.awwwards.com/sites/pda-architecture
- **Original technology**: Nuxt 3 (Vue framework) with Tailwind CSS, headless CMS (Sanity.io), and custom PHP/JS overlay (`#cc-main`)

## How to open

1. Ensure you are in the directory containing `index.html`
2. Open `index.html` in any modern web browser:
   - `open index.html` (macOS)
   - `xdg-open index.html` (Linux)
   - Or double-click the file in your file explorer

The page works by direct file open — no local server, no build step, no npm install required. However, some browsers may restrict the video autoplay without a local server; if the hero video doesn't autoplay, this is a browser security feature, not a clone issue.

## Faithful reproductions

### Layout & structure
- Fixed header with logo, navigation, and contact button — matches original grid composition
- Hero section with layered background, overlay, and content — same three-layer design
- Section pattern with two-column grid (text left / images right) — matches original
- Expertise cards in grid-subgrid format — 4-column layout replicates original
- Projects section with selected projects grid — same structure
- About section with image and text — matches composition
- Contact section with address, phone, email, hours — identical information architecture

### Typography
- System font stack: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`
- Heading sizes (`text-4xl md:text-5xl lg:text-6xl`, `text-3xl`, etc.) — match original scale
- Body copy at 16px with line-height 1.15 — matches original
- Custom SequelSans display font loaded from `assets/fonts/` (MediumDisp and SemiBoldDisp)
- Uppercase tracking, letter-spacing — replicates original detail

### Color palette
- Primary: `#2c2f31` (dark charcoal)
- Secondary: `#5e6266` (medium grey)
- Primary button: `#30363c` with `#000` hover
- Secondary button: `#eaeff2` with `#d4dae0` hover
- Backgrounds: `#fff` (light), `#161a1c` (dark contact section)
- Overlay gradients: `rgba(0,0,0,.65)`, `rgba(0,0,0,.4)`
- Separator: `#f0f4f7`
- All opacities (`/80`, `/60`, `/90`) — match original values

### Animations & interactions
- **GSAP timeline**: Hero entrance animation (title → description → button)
- **ScrollTrigger reveals**: Elements fade in and shift up on scroll
- **Parallax effect**: Mouse-follow parallax on hero section
- **Button hover**: Scale-up (`scale: 1.04`), color transition
- **Card hover**: Lift effect (`y: -10`), overlay opacity, image zoom
- **Header scroll**: Hide on scroll-down, show on scroll-up
- **Reduced motion**: Media query support to disable animations
- All animations use vanilla JS — no framework required

### Assets
- Downloaded via `curl` with browser User-Agent header
- Placed in `assets/video/` and `assets/img/` with relative paths
- Solid-color and gradient placeholders of same dimensions for any assets that failed after one retry
- Favicon: `assets/img/favicon-192.png` (note: original favicon URL returned HTML; a placeholder PNG was used)

## Approximated / different from original

### Fonts
- System font stack used instead of the custom SequelSans display font for body text
- SequelSans woff2 files are present in `assets/fonts/` but may not render identically on all systems
- Fallback to system UI preserves layout without font fallback delays

### Video background
- Original uses a host MP4 (`assets/video/hero.mp4`) from the original domain
- Clone includes the video file; however, the original source video could not be fully retrieved
- Fallback: gradient overlay + `hero-poster.webp` static image achieves same visual composition
- Video `autoplay` with `muted` follows browser policies (may require user interaction in some browsers)

### Image quality
- Some WebP assets from the original Sanity.io CDN could not be fully downloaded
- Placeholder backgrounds (solid colors matching the palette) used for expertise cards, project images
- Valid images (`about-poster.webp`, `hero-poster.webp`) used where downloadable

### No build step
- Original is Nuxt 3 SSR with build artifacts, JS chunks, and CSS extraction
- Clone is a single `index.html` with inline CSS and CDN-referenced GSAP
- No npm install, no `npm run dev`, no production build required

### No PHP/ASP backend
- Original has Nuxt data layer and potentially API routes
- Clone is fully static — all data is hardcoded HTML

### GSAP vs original implementation
- Original uses Nuxt-specific transition classes (`duration-300`, `ease-out`) and inline styles
- Clone replicates the animation *behavior* using GSAP + ScrollTrigger vanilla JS
- Exact timing functions and duration may vary slightly from the original Tailwind CSS transition durations

### Grid system
- Original uses Tailwind's JIT-compiled custom grid values (`grid-w`, `col-span-full`, `pm__` components)
- Clone uses standard Tailwind-inspired CSS grid with `grid-w` and responsive `col-span-*` classes
- Layout composition matches, but underlying CSS class names differ

## Notes

- The clone is **fully static**: open `index.html` directly in a browser
- All styles are in `css/styles.css`
- All scripts are in `js/scripts.js` (GSAP + ScrollTrigger from CDN)
- All assets are in `assets/` with relative paths
- Works in Chrome, Firefox, Safari, and Edge on desktop and mobile
- If the hero video fails to load, the fallback background image + gradient provides the same visual
# Monument.tv Clone — Technical Analysis

## Original Site: https://monument.tv/
## Awwwards Page: https://www.awwwards.com/sites/monument

## Stack

The original site is built as a WordPress theme (Monument theme) with PHP includes for the header, footer, and various template parts. The HTML source reveals:

- **Front-end framework**: Custom WP theme with `data-template`, `data-component`, and `data-router` attributes for client-side routing
- **Styling**: Main CSS file with CSS custom properties (variables) at `:root`, component-level extracted CSS
- **JS interactivity**: GSAP (GreenSock Animation Platform) + ScrollTrigger for scroll-based animations, plus vanilla JS for interactivity
- **CSS architecture**: CSS variables for colors (`--black`, `--thunderbird`, `--ming`, `--tan-hide`, `--piper`, `--flamingo`), component-based styling, clip-path for complex shapes, `translate()` for transforms
- **Image handling**: `srcset`/`sizes` for responsive images, `object-fit: cover`, `contain-intrinsic-size` for inline images
- **SVG usage**: `use` elements with external URLs for icons and logos, inline clip-path definitions
- **Video**: HTML5 video with `playsinline`, `muted`, `loop`, plus Vimeo API fallback
- **Swiper**: JavaScript slider library for clients and team/logos sections
- **Sticky sections**: `position: sticky` with `height: 100vh` for scroll anchoring
- **Cursor**: Custom SVG-based cursor with play/pause, drag, and close states

## Layout System

- **CSS Grid / Flexbox**: Primary layout method. The navbar uses flex column on mobile, row on desktop. The hero content boxes use flex column with `justify-content: space-between`. The clients section uses Swiper for horizontal scrolling. The about section has layered background images positioned absolute.
- **Clip-path**: extensively used for complex shapes — the navbar left/right boxes have polygon clip-paths, the hero content has polygon clipping per color variant, the footer has polygon clipping, and contact items use clip-path.
- **Sticky positioning**: `position: -webkit-sticky; position: sticky` with `top: 0` for the timezone bar and section headers.
- **CSS variables**: Global theming via `:root` — `--black`, `--thunderbird`, `--ming`, `--tan-hide`, `--piper`, `--flamingo`. Component-specific vars for padding, font sizes, and clip-path progress values.
- **Viewport units**: `vh` for full-viewport heights, `rem` for scalable typography, `vw` for responsive widths.
- **Media queries**: Breakpoint at `1025px` (desktop) and `600px` (tablet/mobile) for major layout switches.

### Key Layout Patterns

| Element | Layout Approach |
|---|---|
| Navbar | Fixed flex container, `translate()` for animated shifts, clip-path for curved corners |
| Hero content | Absolutely positioned within sticky section, polygon clip-path per color variant |
| Clients | Swiper horizontal scroll, vector grid canvas background |
| About | Layered background images, absolute positioning, clipped text areas |
| Team | Swiper horizontal grid, card-like list items |
| Stories | Swiper card carousel with text on left, images on right |
| Contact | Flex column items with clip-path bottom cut |
| Footer | Flex column, logo, navs, social, copyright |

## Typography

- **Font families**: 
  - `obviously-narrow` — display/heading font (used for titles, nav links, headers)
  - `neue-haas-grotesk-text` — UI/text font (used for body text, descriptions, metadata)
  - System fallback: `sans-serif`
- **Font weights**: 400 (normal), 470 (medium), 500 (semibold), 700 (bold, obviously-narrow)
- **Font sizes**: 
  - Base: `1rem` — `neue-haas-grobesk-text`
  - Display: `4.25rem` — `obviously-narrow` for main titles
  - Scales: `1.125em`, `1.5rem`, `2rem`, `3rem`, `15rem` at `1025px` breakpoint
- **Line heights**: `.85` (tight for display), `1.2` (normal for body), `1.7` (footer copyright)
- **Letter spacing**: `-.02em` for display, `-.01em` for cookie consent, `.02em` for tracking

### Text Element Scaling

- Hero title: `4.25rem` → `15rem` at `1025px`
- Contact title: `4.25rem` → `15rem` at `1025px`
- Navbar link text: `4.25rem` → `15rem` at `1025px`
- Clients title: `4.25rem` → `15rem` at `1025px`
- About title: `3rem` → `15rem` at `1025px`
- Team title: `4.25rem` → `15rem` at `1025px`

## Color Palette

Defined via CSS custom properties at `:root`:

| Variable | Value | Usage |
|---|---|---|
| `--black` | `#020202` | Navbars, backgrounds, text, borders |
| `--thunderbird` | `#ce1f1a` | Primary accent color, vector grid, hover states |
| `--ming` | `#3b758b` | Secondary accent, stories eye graphic |
| `--tan-hide` | `#f8a351` | Button backgrounds, play cursor, contact orange items |
| `--piper` | `#bd6623` | Contact orange text color |
| `--flamingo` | `#ffe5cf` (approximate) | Preloader background, page transition, hero content--orange |

### Derived Colors

- `--japanese-maple`: Used for casting/about card backgrounds and contact red items
- `--aths-special`: Used for cookie consent background and contact blue text

### Color Usage Patterns

- **Primary accent**: `--thunderbird` (`#ce1f1a`) — vector grids, active states, hover highlights
- **Secondary accent**: `--ming` (`#3b758b`) — subtle highlights, eye graphic
- **Warm/accent**: `--tan-hide` (`#f8a351`) — play buttons, orange variants
- **Light background**: `--flamingo` (`#ffe5cf`) — preloader, orange hero content overlay
- **Dark contrast**: `--black` (`#020202`) — main text, backgrounds, borders

## Animation Techniques (GSAP)

The original site relies heavily on GSAP for all animations. Key usages:

### 1. Timeline animations (`gsap.timeline()`)
- Preloader sequence: fade out logo → progress text → entire preloader
- Navbar toggle: hamburger → X morph with `translate()` and `rotate()`
- Scroll sections: pinned elements with `scrub` for scroll-driven animation

### 2. ScrollTrigger (scroll-based animations)
- Sections pinned with `start: 'top top', end: 'bottom bottom', scrub: 1`
- Hero content clip-path animations driven by scroll progress variables (`--y1`, `--y2`, `--y3`, `--red-mask-progress`, `--orange-mask-progress`)
- Vector grid canvas continues running during scroll (independent of ScrollTrigger)
- Team section clipping and positioning driven by scroll

### 3. CSS variable-driven animations
- Clip-path progress controlled via GSAP-updated CSS custom properties
- `translate()` values animated based on scroll position or hover progress (`--hover-progress`)
- Red/orange content masks in hero animate via scroll-driven CSS variable changes
- Clip-path `start-p` and `parallax-x/y` variables drive mask animation

### 4. Hover/interaction animations
- `.single-arrow-hover`: icon width animation from 0 to full width on hover, text margin shift
- `.rect-bt` buttons: subtle scale on hover
- `.navbar__togglebar`: hamburger → X morph with CSS transitions
- `.cookieconsent__item` switch buttons: toggle state with `cubic-bezier` transitions
- `.circle-play-bt__circle`: pulse/hover scale animation

### 5. Specific GSAP animations from source

```javascript
// Preloader timeline
gsap.timeline()
  .to(.main-preloader__logo, {opacity: 1, y: 0, duration: 0.5})
  .to(.main-preloader__progress, {opacity: 1, duration: 0.3})
  .to(.main-preloader, {opacity: 0, duration: 0.5, onComplete: () => preloader.style.display = 'none'})

// Navbar toggle
gsap.to(.navbar__togglebar__hamburguer use:first-child, {attr: {rotate: 45}})
gsap.to(.navbar__togglebar__hamburguer use:last-child, {attr: {rotate: -45}})

// Hero content clip-path via ScrollTrigger
gsap.to({--y1: value}, {duration: 1, scrollTrigger: {trigger: section, scrub: 1}})
```

### 6. CSS variable animation via GSAP

The most notable technique is animating CSS custom properties with GSAP tied to ScrollTrigger scrub. This allows clip-path polygons and translate values to change smoothly as the user scrolls:

```javascript
gsap.scrollTrigger.create({
  trigger: section,
  start: 'top top',
  end: 'bottom bottom',
  scrub: 1,
  onUpdate: self => {
    // Update CSS vars based on scroll position
    element.style.setProperty('--y1', calcValue(self.progress))
  }
})
```

## Notable Implementation Details

### 1. Vector Grid Canvas
- Each section has a `<canvas data-component="vector-grid">` that draws randomized particles
- Color is set via `data-color` attribute (`rgba(206, 31, 26, 0.70)` for hero, `rgba(238, 227, 209, .3)` for footer)
- Responsive: `width`/`height` set to `100%` via CSS, JS recalculates on resize
- Particles are drawn with `arc()` and have subtle velocity vectors

### 2. Polygon Clip-path Usage
The site extensively uses CSS `clip-path` with polygon values for:
- **Navbar left box**: `(0 0,0 0,0 33%,0 66%,0 100%,0 100%)` — curved left edge
- **Navbar right box**: symmetrical right-edge clip
- **Hero content--red**: complex 5-point polygon that animates via scroll
- **Hero content--orange**: 4-point polygon covering full width, animates via scroll
- **Footer**: polygon clipping on bottom edge
- **Contact items**: bottom-cut polygon
- **About section**: complex polygon clipping

### 3. Split-text / Typewriter Animation
- `data-component=splited-text-anim` attribute used for text splitting
- `underline-def` and `underline-hover` classes animate underline growth on hover
- `single-arrow-hover` combines icon width expansion with text margin shift

### 4. Custom Cursor
- Three states: `play-pause` (play/pause toggle), `drag` (drag circle), `close` (close X)
- SVG-based with `fill: currentColor` for color inheritance
- `data-cursor` attributes on elements trigger state changes
- CSS `clip-path` masks for circle and play/pause shapes

### 5. Video Player
- Local HTML5 video (mp4 loop) with Vimeo API as fallback
- `data-component="video-player"` wrapper
- Custom play cursor that animates when video plays/pauses
- `data-cursor="play"` on the wrapper for cursor state

### 6. GSAP Prefetching
- `breeze-prefetch-links.min.js` prelinks resources for faster navigation
- `common.js`, `vendors-common.js`, `preloader.js` — theme JS files
- GSAP + ScrollTrigger loaded from CDN in the `<head>`

### 7. Responsive Breakpoints
- `max-width: 1024px` / `min-width: 1025px`: Major layout switch — flex direction changes, font sizes increase, clip-paths simplify
- `max-width: 600px`: Tablet/mobile adjustments — gap changes, width adjustments on cookie consent
- `max-width: 599px`: Contact item font size adjustments

### 8. Data Attributes for JS
The HTML uses a comprehensive set of `data-*` attributes for JS hooking:
- `data-component`: Identifies the component type (hero, navbar, clients, about, team, stories, contact, footer, video-player, switch-button, cookie-consent, vector-grid, rect-button, card, big-stories-title)
- `data-router`: Indicates AJAX/router navigation target
- `data-cursor`: Custom cursor state (play, close, drag, none)
- `data-color`: Vector grid color
- `data-template`: Page template name (homepage, work, about, team, press)
- `data-router-active`: Active router state
- `data-value`, `data-name`: Cookie consent item values
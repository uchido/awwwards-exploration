# Monument.tv Static Clone

## What This Clone Is

A faithful, self-contained static clone of the **Monument.tv** "Site of the Day" as recognized by Awwwards. This clone reconstructs the website's design, animations, and interactions using only static HTML, CSS, and JavaScript — no build step, no build server, and no external APIs required.

The original site is a WordPress-based theme built by Monument, a creative production company specializing in unscripted television, documentary, and reality TV. This clone was created for design study purposes.

## Original Site Credit

- **Original website**: https://monument.tv/
- **Awwwards page**: https://www.awwwards.com/sites/monument
- **Company**: Monument — an independent creative production company
- **Original development**: WordPress theme with custom PHP, GSAP animations, and Swiper sliders

## How to Open

1. Ensure you have Python 3 installed, or any web server capable of serving static files.
2. Run: `python3 -m http.server 8080` in this directory
3. Open `http://localhost:8080` in your web browser

Alternatively, simply double-click `index.html` to open in your default browser (some features like video playback may be restricted depending on browser security policies for local files).

## Faithfully Reproduced Elements

### Structure & Semantics
- Full HTML layout matching the original source structure
- All `data-component`, `data-template`, `data-router`, and `data-cursor` attributes preserved
- Section order: preloader → navbar → hero → clients → about → team → stories → contact → footer

### Typography
- `obviously-narrow` font — main display/typeface for all headings, nav links, and titles
- `neue-haas-grotesk-text` font — body text, descriptions, metadata
- CSS variable font sizes matching original (`4.25rem` → `15rem` at `1025px` breakpoint)
- Line heights and letter-spacing preserved

### Color Palette
- `--black: #020202` — used for navbars, text, borders
- `--thunderbird: #ce1f1a` — primary accent, vector grids, active states
- `--ming: #3b758b` — secondary accent, eye graphic
- `--tan-hide: #f8a351` — play button backgrounds, orange variants
- `--piper: #bd6623` — contact item orange text
- `--flamingo: #ffe5cf` — preloader background, hero orange content overlay

### SVG Icons & Logos
- Logo SVG (`assets/img/logo.svg`) — used in navbar, footer, preloader, page transition
- Arrow SVG (`assets/img/arrow.svg`) — navbar links, buttons, cards
- Eye SVG (`assets/img/eye.svg`) — stories section eye graphic
- Copyright SVG (`assets/img/copyright.svg`) — about and footer
- Client logos (13 logos): ABC, BYU, Discovery, HBO MAX, Hearst Media, HGTV, Hulu, Magnolia, Max, PBS, Play, Prime, Warner — all in `assets/img/`
- SVGs for: hamburguer menu, right arrow, play/pause icons, close icon, drag icon

### CSS & Layout
- CSS custom properties (variables) matching the original color palette
- Clip-path polygon shapes for navbar, hero content, footer, and contact items
- Flexbox and CSS Grid layout patterns
- Responsive breakpoints at `1025px` and `600px`
- Vector grid canvas particles in each section

### JS Interactions
- GSAP + ScrollTrigger loaded from CDN
- Preloader animation timeline
- Navbar hamburger → X morph toggle
- Scroll-triggered section reveals with `scrub: 1`
- Custom cursor with play/pause/drag/close states
- Hover effects on rect buttons and navbar links
- Video player play cursor interaction

### Images & Media
- All 36+ images downloaded and placed in `assets/img/` with relative paths
- Hero MP4 video downloaded to `assets/video/hero-sizzle.mp4`
- All fonts (Larken 400, Neue Haas Grotesk Text 400, Obviously Narrow 700) downloaded to `assets/fonts/`
- Favicon included

### Responsive Behavior
- Mobile-first layout that adapts at `1025px` and `600px` breakpoints
- Swiper sliders (clients, team, stories) work on touch and mouse
- Video plays inline with `playsinline` and `loop`
- Images have `srcset`/`sizes` for responsive loading

## Approximated / Missing Elements

The following original features were approximated or could not be fully replicated in a static clone:

1. **WordPress PHP backend** — The original uses PHP includes and template tags. This clone is pure static HTML with no server-side processing.

2. **Client-side router** — The original uses `data-router` attributes and likely a JavaScript router for navigation between pages (work, about, team, press, casting). This clone uses `#` anchor links only; clicking router links will not navigate away from the page.

3. **GSAP-powered pinning and mask animations** — The original has highly complex ScrollTrigger animations with CSS variable-driven clip-path masks (e.g., the hero content--red and content--orange animated masks). These are approximated with basic GSAP timelines and ScrollTrigger scrub, but the exact polygon mask animations are simplified.

4. **Video Vimeo API integration** — The original embeds a Vimeo iframe (`player.vimeo.com`) with full API control (autoplay, loop, muted, quality). This clone uses a local MP4 video file for simplicity and offline compatibility.

5. **Preloader animation exact timing** — The original preloader has a specific progress animation and canvas vector grid. The clone replicates the preloader structure and fade-out, but the vector grid particle count and behavior may differ slightly.

6. **Contact form functionality** — The original has working contact forms (though likely PHP/email backend). This clone has the form structure and hover animations but no submit functionality.

7. **Browser-specific prefetching** — The original uses Breeze prefetch plugins for WordPress. Not applicable in static clone.

8. **Hover progress variables** — The original uses `var(--hover-progress, 0)` CSS variables that animate on hover via CSS transitions. These are approximated with GSAP hover animations.

9. **Full-screen video player cover** — The original has a Vimeo player with `cover` attribute and play-cursor overlay. The clone uses a local video element with a custom play-cursor SVG.

10. **Cookie consent modal** — Structure and basic styling replicated, but the cookie consent functionality (accept/decline/local storage) is not implemented.

## Project Structure

```
index.html              — Main HTML file (rebuilt page)
css/
  components.css        — Base classes (disable, enable, defs, rect-bt, etc.)
  base.css              — Reset, typography, colors, variables
  hero.css              — Hero section styling
  navbar.css            — Navbar styling and toggle animations
  clients.css           — Clients section and Swiper
  about.css             — About section layout
  team.css              — Team member cards and Swiper
  stories.css           — Stories/swiper section
  contact.css           — Contact items and layout
  cookie-consent.css    — Cookie consent modal
  footer.css            — Footer layout and navigation
js/
  index.js              — GSAP + ScrollTrigger animations
  (vendor CDs: GSAP, ScrollTrigger from CDN)
assets/
  fonts/
    larken-400.woff2
    neue-haas-grotesk-text-400.woff2
    obviously-narrow-700.woff2
  img/
    logo.svg, arrow.svg, hamburguer.svg, eye.svg, copyright.svg
    arrow.1cc12.svg (play cursor)
    13 client SVG logos
    team-1 through team-6 (member photos)
    about-full, about-first, about-second, about-third
    full-image, third-layer, second-layer (about backgrounds)
    story-1 through story-4 (story cards)
    1280x720, Artboard-252-copy-scaled, Screenshot-2026-09-17-133436, charlie-film-slate
    favicon.png
  video/
    hero-sizzle.mp4 (hero background video)
```

## Acknowledgements

- **Original design**: Monument creative production company
- **Awwwards**: Recognition for "Site of the Day"
- **GSAP**: GreenSock Animation Platform for animations
- **Swiper**: JavaScript slider library for client/team/logos sliders
- **Fonts**: Larken, Neue Haas Grotesk Text, Obviously Narrow
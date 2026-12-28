# Adam Perlis — Static Clone

A faithful, self-contained static clone of [adamperlis.com](https://adamperlis.com) (Awwwards Site of the Day: https://www.awwwards.com/sites/adam-perlis), rebuilt for design/engineering study.

## What this is
- A single-page static recreation of the original portfolio homepage.
- Built with plain HTML, CSS, and vanilla JS.
- Uses GSAP + ScrollTrigger from CDN for scroll/motion behavior.

## How to open
1. Open `index.html` directly in a browser (no build step, no server required).
2. For best results (video playback policies vary by browser), you can also serve the folder locally:
   - `python3 -m http.server 8000` then visit `http://localhost:8000`

## Project structure
- `index.html` — rebuilt page
- `css/style.css` — styles
- `js/main.js` — interactions/animations
- `assets/` — localized images, videos, audio, brand/client assets
- `source.html` — captured original source (reference)
- `screenshots/original.png` — full-page reference screenshot
- `analysis.md` — technical/design breakdown

## Faithfully reproduced
- Overall information architecture and section order (intro, hero, film, client dial, logo train, testimonials, explore, CTA/footer)
- Typography feel, neutral color palette, spacing, and card-based layout language
- Hero composition with portrait, headline, Buddy quips, CTA, and press cards
- Scroll-driven "Select client work" dial interaction (sticky stage, rotating wheel, active logo/detail/card swap)
- Infinite client logo marquee
- Testimonial carousel with auto-advance and manual controls
- Academy reel and explore cards
- Magnetic CTA hover, reveal-on-scroll animations, and reduced-motion fallback
- Localized assets with relative paths

## Approximated / simplified
- **Buddy character system**: original includes a richer interactive/voice/3D mascot behavior; clone uses static Buddy copy/visual cues.
- **Liquid metal shader**: original uses a more advanced shader/WebGL treatment; clone approximates with original liquid PNG assets + CSS/GSAP motion.
- **Exact motion timing/easing**: matched in spirit, not frame-perfect to production scripts.
- **Some media/cards**: a few interactive/subpage behaviors link out to the original site; the clone focuses on the homepage experience.
- **Fonts**: uses a close system/Inter-style stack rather than the exact proprietary/runtime font delivery.

## Credits
All design/content credit belongs to **Adam Perlis** and the original site authors.
- Original site: https://adamperlis.com
- Awwwards page: https://www.awwwards.com/sites/adam-perlis

This clone is for educational/design study purposes only.

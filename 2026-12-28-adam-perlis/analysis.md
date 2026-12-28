# Analysis — Adam Perlis (adamperlis.com)

## Overview
- **Original**: https://adamperlis.com
- **Awwwards**: https://www.awwwards.com/sites/adam-perlis (Site of the Day)
- **Type**: Personal portfolio / studio site for designer-builder Adam Perlis
- **Core narrative**: "I design and build apps" — blends credibility (big-name clients), personality (Buddy mascot voice), and craft (motion-heavy, polished interactions)

## Stack (original)
- **Framework**: Astro (v5-era build output visible in `source.html`, hashed `/_astro/*` assets)
- **Styling**: Tailwind CSS v4 utilities + component-scoped styles (Astro scoped CSS attributes like `data-astro-cid-*`)
- **Animation/Motion**: GSAP 3 + ScrollTrigger, plus custom script modules for intro, dial, carousel, and the Buddy character
- **Media/3D feel**: "Liquid metal" shader-like visuals (PNG/WebGL-driven in production), inline videos, lazy-loaded imagery
- **Fonts**: System/SF/Inter-style sans stack and a mono stack (Geist Mono/SF Mono fallback in source)
- **Analytics/infra**: GA4 snippet present in source; static hosting/CDN delivery

## Page Structure
1. **Intro gate / terminal boot**
   - Full-screen overlay with terminal-style typed command (`npx start @adamperlis`)
   - Staged output lines (designer/shipped/skills)
   - Sound toggle (On/Off) and Skip intro affordance
   - Respects reduced-motion intent in original behavior (progressive enhancement)

2. **Fixed header**
   - Minimal centered control cluster: home, sound toggle, skip-intro pill
   - Glassmorphism treatment (translucent white, blur, subtle border/shadow)

3. **Hero**
   - Left: portrait + headline ("Hello, I'm Adam. / I design and build apps.") + Buddy quip
   - Center: liquid-metal "A" / icon visual (signature motif)
   - Right: bio, CTA buttons ("Contact", "See the work")
   - Bottom: press cards (Codrops feature, X article) and another Buddy line

4. **Apps in motion film**
   - Full-bleed autoplaying (muted) showreel/video module with poster

5. **Select client work (scroll-driven dial)**
   - Sticky stage with a giant circular dial/wheel
   - Client names/ticks arranged around the dial
   - Needle + knob indicate active selection
   - Central card/image swaps per client (Google, Verizon, Time Inc., Microsoft, Amazon, Airbnb, LG, Working Not Working, Wish, Chief)
   - Logo + role/detail caption update with active item

6. **Logo train**
   - "Everyone I've worked with" marquee of 34 client logos
   - Infinite loop via duplicated track; edge fade mask

7. **What people say**
   - Quote carousel with portrait visuals and testimonial copy
   - Manual prev/next + auto-advance
   - Followed by Academy reel video and caption/link

8. **Explore**
   - Four cards linking to Work / Resources / Services / About
   - Image/media thumbnail, description, tags, arrow CTA

9. **Closing CTA + footer**
   - "Let's build your app." contact prompt
   - Footer with legal/process links, GitHub, replay command

## Typography
- **Primary**: Inter / SF Pro / system-ui sans (`--font`)
- **Mono**: ui-monospace / SF Mono / Menlo (`--mono`) for terminal/replay/details
- **Scale/style cues**:
  - Hero headline: large, tight tracking, medium weight
  - Body: ~15-16px with generous line-height (1.6-1.7)
  - Eyebrows/meta: small (0.8-0.95rem), muted gray
  - Buddy lines: conversational sentence fragments, inline spans

## Color Palette (extracted/approximated)
- Canvas/background: `#F7F7F5`
- Ink/primary text: `#18181B`
- Muted text: `#71717A` / `#7A7A7F`
- Faint/meta: `#8A8A8E` / `#A1A1AA`
- Lines/borders: `rgba(0,0,0,0.06)`
- Card/chip: `#FFFFFF`, `#F0F0EE`, `#ECECEA`
- Awwwards ribbon: `#E73C37`
- Dark UI accent/button: `#2D3139`

## Animation & Interaction Techniques
- **GSAP + ScrollTrigger** (CDN in clone): hero reveal timeline, scroll-triggered section reveals, dial progress scrub.
- **Intro sequence**: typed command + timed line reveals; skip/replay controls; fallback timeout to avoid trapping users.
- **Magnetic CTA**: pointer-position-based button translation (disabled for reduced motion/coarse pointers).
- **Scroll-driven dial**: sticky section maps scroll progress to active client index; wheel rotation + card/logo/detail swaps.
- **Infinite marquee**: GSAP linear tween translating duplicated logo row.
- **Carousel**: testimonial crossfade with auto-advance, arrows, and pointer swipe.
- **Media behavior**: videos lazy-play/pause via IntersectionObserver; poster-first loading.
- **Hover micro-interactions**: card lift, image zoom, link color shifts, button scale.

## Notable Implementation Details
- Original uses Astro islands/modules for component-specific behavior (dial, train, carousel, buddy). The clone consolidates this into vanilla JS (`js/main.js`) while preserving the same section structure and interactions.
- The "liquid metal" hero is shader-driven in the original; clone uses the original liquid PNG assets with CSS composition + GSAP float/swap for a static-friendly approximation.
- Accessibility considerations carried over: semantic sections, aria labels, reduced-motion fallback, keyboard-focusable controls, sr-only dial list.
- Assets are localized under `assets/` and referenced with relative paths for offline/static use.

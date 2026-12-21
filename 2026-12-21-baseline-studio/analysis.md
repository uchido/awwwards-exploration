# Analysis: Baseline Studio (Awwwards Site of the Day)

## Stack

The original site is built with **Next.js** (React framework) and uses **Tailwind CSS** for styling. The source HTML reveals Next.js-specific data attributes (`data-dpl-id`), `_next/static` asset paths, and Next.js image optimization (`next/image`). The site uses CSS custom properties (CSS variables) for theming, with a centralized theme layer (`@layer theme`) defining the design system. Fonts are optimized via Next.js font loading with `font-display: swap` and `unicode-range` subsets for Inter, Inter Tight, Hedvig Letters Serif, Averia Serif Libre, and Geist families.

## Layout System

The layout is **12-column grid-adjacent** with `max-width: 1600px` and `mx-auto` centering. Key layout patterns:

- **Hero section**: Full-width background with `absolute inset-0`, gradient overlay from transparent to black, and content aligned `items-end` on a `min-h-[600px]` flex container
- **Story sections**: CSS grid `grid grid-cols-1 gap-12 md:grid-cols-2` with image on one side, text on the other. Images use `aspect-[16/10]` or `aspect-[4/3]` with gradient overlays (`bg-gradient-to-b from-black/0 via-black/50 to-black/80`)
- **Service cards**: `grid grid-cols-1 gap-6 md:grid-cols-3` three-column layout at medium width
- **Process/impact sections**: `grid grid-cols-1 gap-12 md:grid-cols-2` two-column layout
- **FAQ section**: `grid grid-cols-1 gap-12 md:grid-cols-2` with accordion interaction

The site uses `sticky` positioning for the header with `backdrop-blur-sm`, and borders with `border-white/20` (20% opacity white) for subtle separation. Backgrounds use `bg-black/20` and `bg-white/20` semi-transparent layers.

## Typography

**Font family system** (from CSS custom properties and `@font-face` rules):

- **"Inter"** — Primary UI font, variable weight 100-900, with extensive unicode-range subsets. Used for body text and general UI.
- **"Inter Tight"** — Condensed variant, weight 600, used for headings and accents.
- **"Hedvig Letters Serif"** — Serif display font, weight 400, used for occasional display text.
- **"Averia Serif Libre"** — Alternative serif, weights 400 and 700.
- **"Geist"** — Sans-serif variable font, weights 100-900, likely used for code or display.
- **"DM Mono"** — Monospace, likely used for code snippets.

**Font sizes** observed in source:
- `text-[48px]` — Hero main headline
- `text-[33px]` — Section subheadings (md: 33px)
- `text-[24px]` — Section headings, service cards
- `text-[22px]` — Impact section
- `text-[18px]` — Body text, about text
- `text-[16px]` — Paragraph text, FAQ questions
- `text-[14px]` — Footer links, metadata
- `text-[13.3px]` — Border-text inside rounded corners
- `text-[10px]` — Impact number sublabels
- `font-semibold text-[16px] leading-[1.2]` — Navigation links
- `clamp(1.25rem, 1.736vw, 1.875rem)` — Dynamic font size for "Who's actually doing the work?"

**Color system**:
- `--color-black: #000`
- `--color-white: #fff`
- `--color-background: #fff`
- `--color-foreground: #000`
- Text colors: `text-white`, `text-black`, `text-white/80`, `text-white/60`, `text-black/50`, `text-[#6b6b6b]`, `text-[#040404]`
- Border colors: `border-[#d2d2d2]`, `border-[#666]`, `border-[#f6f6f6]`
- Background: `bg-white`, `bg-black/10`, `bg-black/20`, `bg-white/20`, `bg-[#f6f6f6]/50`

**Spacing system** from CSS vars: `--spacing: .25rem` base unit, with responsive gaps (`gap-4`, `gap-6`, `gap-8`, `gap-12`).

## Animation Techniques (GSAP)

The site heavily uses **GSAP 3** with **ScrollTrigger** for scroll-driven animations. Key animation patterns:

- **Hero section**: Elements fade up and slide in from sides, staggered with `duration: 1` and `ease: "power3.out"`. Triggered between `top 80%` and `top 40%` of viewport.
- **Story sections**: Cards fade in from `y: 40` with stagger `0.2s` between elements, triggered `top 80%` to `top 40%`.
- **Service cards**: Fade in with `y: 30`, stagger `0.15s`, same trigger range.
- **Process steps**: Slide in from `x: -30`, stagger `0.15s`.
- **Impact numbers**: Count-up animation from 0 to target number over `duration: 1` with `power2.out` ease, triggered on enter.
- **FAQ accordion**: Slide-up content animation, `maxHeight` transition over `0.45s cubic-bezier(0.165, 0.84, 0.44, 1)`.
- **Parallax**: `data-parallax` elements follow mouse movement with `gsap.to(el, { x: x * 20, y: y * 20 })`.
- **Header shadow**: Box-shadow animates on scroll past 100px.
- **Reduced motion support**: `@media (prefers-reduced-motion: reduce)` zeroes out all animations/transitions.

**ScrollTrigger markers** are disabled in production (the original site likely enables them only in development).

## Notable Implementation Details

1. **Image optimization**: Uses Next.js `next/image` with `fill` prop and `sizes` attributes for responsive images. Preload links for all image assets in the head.

2. **Font loading**: `@font-face` definitions with `font-display: swap` ensure text is immediately visible while fonts load. Each font has `unicode-range` subsets for efficient loading.

3. **Smooth scrolling**: The site uses Locomotive Scroll (` LocomotiveScroll`) for smooth scrolling with `class: "is-compensating"`, compensated by ScrollTrigger's `onUpdate` callbacks.

4. **SVG sprites**: Multiple SVG icons (`arrow-right-up-badge.svg`, `arrow-right-up.svg`, `chevron-down-20.svg`, etc.) used as inline icons with `width`/`height` attributes and `currentColor` fill.

5. **Mobile-first**: `md:` breakpoints throughout for responsive changes. `whitespace-nowrap`, `tracking-[-0.03em]` typographic controls are consistent across breakpoints.

6. **FAQ accordion**: Details/summary pattern implemented with `button` elements toggling `max-height` and `aria-expanded` attributes, animated with GSAP `cubic-bezier` timing.

7. **Color transparency**: Heavy use of CSS `rgb()` with alpha channels (`/20`, `/50`, `/10`) and `color-mix(in lab, ...)` for modern fallbacks.

8. **Responsive image overlays**: Story sections use `absolute inset-0` bg gradients on images to create depth, with the gradient transitioning from transparent to fully opaque downward.
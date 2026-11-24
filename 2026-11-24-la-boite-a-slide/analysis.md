# Analysis: La Boîte à Slides (laboiteaslides.fr)

## Technical Stack

- **Framework**: Nuxt.js (Vue.js-based SSR framework) with inline `<style>` blocks and `<script type="importmap">`
- **Build**: Static HTML generation with Vue components (`<app-container>`, `<app-swiper>`, `<app-dropdown>`, `<app-tag>`, `<app-dropdown>`, `<router-view>`)
- **Stylus-like CSS**: Component-scoped CSS with custom properties (`@family`, `@color`, `@size`, `@weight`, `@transform`)
- **Fonts**: 
  - `FKScreamer` (display/display font, condensed sans-serif, designer: Květoslav Bartoš / Florian Karsten) - used for headings, hero title, card titles
  - `Inter` (system UI sans-serif) - used for body text, menus, buttons
- **Colors (palette extracted from computed styles)**:
  - `#6630ff` - Primary action color (CTAs, links, header background)
  - `#120042` - Dark primary text (headings, body text)
  - `#5f5f5f` - Medium gray (muted text, borders)
  - `#ffffff` / `#fff` - White/light backgrounds
  - `#29daff` - Cyan accent
  - `#70F74A` / `#62f740` - Green accents
  - `#080808` - Very dark background (sections)
  - `#fff3` - Light off-white
- **Layout system**: CSS Grid (header: `grid-template-columns: 0 1fr 0`), CSS custom properties for theming, responsive breakpoints at 767px, aspect-ratio based cards (569/542)
- **Image handling**: Lazy-loaded images with `srcset` for thumbnails, primary images served from `/sk/uploads/` path
- **Interactions**: GSAP + ScrollTrigger for scroll animations, hover reveals, marquee scrolling, IntersectionObserver for scroll-triggered animations

## Layout System

- **Fixed header**: `position: fixed; top: 0; left: 0; z-index: 6; isolation: isolate; pointer-events: none` - the header container has `pointer-events: none` but children have `pointer-events: auto`, enabling hit-targeting on links while allowing background effects
- **Grid header layout**: `grid-template-columns: 0 1fr 0` - left and right columns are empty grid tracks, centering the middle content; mobile version uses `grid-template-columns: auto auto` with space-between
- **Full-height sections**: `min-height: 100vh; min-height: 100svh` with `height: 700vh` on intro/header section for scroll-driven intro animation
- **Card aspects**: `aspect-ratio: 569/542` for realization cards, `aspect-ratio: 448/556` for resource cards
- **Responsive**: Mobile-first with max-width 767px breakpoints, grid columns adjust from multi-column to single column

## Typography

- **Display font**: `FKScreamer` with the font stack `"FKScreamer","sans-serif",arial`
  - Headings: `font-size: 6rem; font-weight: 700; line-height: 1; text-transform: uppercase`
  - H3: `font-size: 3rem; font-weight: 500; line-height: 1.1;`
  - H4: `font-size: 2.4rem; font-weight: 500; letter-spacing: .02em; line-height: 130%;`
- **Body font**: `Inter` with font stack `"Inter","sans-serif",arial`
  - Body text: `font-size: 1rem; line-height: 1.6;`
  - Paragraphs: `font-size: 18px;` (from source `.content h2` rule)
  - Small text: `font-size: 12px; font-weight: 600; letter-spacing: .3em; text-transform: uppercase` (FAQ ontitle)
- **Link styling**: `color: #6630ff; font-weight: 500; text-decoration: underline`
- **Letter-spacing**: Used consistently on uppercase text (`.02em`, `.05em`, `.3em`)

## Color Palette

| Usage | Hex Color |
|-------|-----------|
| Primary action / CTA / Links | `#6630ff` |
| Primary headings / Body text | `#120042` |
| Muted text / Secondary text | `#5f5f5f` |
| White / light backgrounds | `#ffffff`, `#fff` |
| Cyan accent | `#29daff` |
| Green accent | `#70F74A`, `#62f740` |
| Very dark / section bg | `#080808` |
| Light off-white | `#fff3` |

## Animation Techniques (GSAP Usage)

The site heavily uses GSAP (GreenSock Animation Platform) with ScrollTrigger for scroll-based animations:

### Scroll-driven animations
- Header background color transition on scroll (`rgba(18,0,66,0.8)` appearing on down-scroll)
- Section elements fading/animating based on scroll position
- `height: 700vh` on intro section enabling extended scroll journey
- `ScrollTrigger` with `start: "top top"`, `end: "bottom bottom"` for full-page scroll effects

### Element entrance animations
- Hero tagline, title, description, CTA phrased in sequence with `opacity` and `y` transforms
- `ease: "power3.out"` as the primary easing function
- Staggered delays (0.2s between elements)

### Hover interactions
- Realisation cards: `scale` transform on mouseenter/mouseleave (1.02x)
- Review cards: `y: -10px` lift on mouseenter
- All hover animations use `duration: 0.3s` with `power2.out` easing

### Marquee/scrolling text
- Continuous left-to-right scrolling in the "Méthode" section
- Clone node technique for infinite loop
- `duration: 30s`, `ease: "linear"`, `repeat: -1`

### Scroll-triggered animations
- `IntersectionObserver` + `ScrollTrigger` for sections fading in
- `toggleActions: "play reverse reverse play"` for enter/leave animations
- Staggered delays based on item index (0.1s increments)

## Notable Implementation Details

1. **Header hit-area trick**: The header container has `pointer-events: none` but all children have `pointer-events: auto`, allowing the full-width header to be clickable while maintaining the fixed positioning and grid layout

2. **Color via CSS custom properties**: The Nuxt app uses a token-based color system (`@color[prm1]`, `@color[drk1]`, etc.) which maps to actual hex values in the compiled CSS - these tokens allow theming without hardcoding hex values

3. **`transform: translate3d`**: Used for hardware-accelerated animations (e.g., `._scroll_i0x4i_47{transform:translate3d(0,2rem,0)}`)

4. **`isolation: isolate`** on header to create a new stacking context, preventing z-index conflicts with page content

5. **Custom properties for spacing/palette**: `@spacing-unit`, `@header-height`, `--radius`, `--transition-fast` etc. used consistently throughout the CSS

6. **Background gradient on hero**: `linear-gradient(135deg, #6630ff 0%, #29daff 100%)` covering the full viewport

7. **`superGlass` effect**: Review cards use `@blur[24px]` and `@background[drk]` for the blurred dark glass effect

8. **Condensed font pairing**: FKScreamer (condensed display) paired with Inter (regular sans-serif) - the contrast in x-height and stroke weight creates visual hierarchy

9. **`@media (max-height: 434.9px), (max-width: 767.9px)`** media queries for mobile adjustments to icon sizes and layout

10. **SVG icons inline**: Menu icon and disclosure triangles drawn as SVG path within the HTML, styled with `currentColor` for theme consistency
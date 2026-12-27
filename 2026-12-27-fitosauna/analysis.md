# Fitosauna — Technical Analysis & Clone Report

## Original Site: https://fitosauna.com/
## Awwwards Page: https://www.awwwards.com/sites/fitosauna

## 1. Stack

The original site is built on **WordPress** with the **Fitosauna theme** (by MUDRAVA). Key technologies:

- **WordPress core** with WooCommerce for e-commerce
- **Ninja Forms** for contact/lead generation
- **Yoast SEO** for meta optimization
- **Advanced Custom Fields (ACF)** for content management
- **Swiper.js** for sliders/carousels
- **FancyBox** for image modals
- **Google Tag Manager** for tracking
- **Google Analytics** / Gatosphere
- ** Klaviyo** for email marketing
- **TrustPilot** for reviews integration
- **Montonio** for payment/orders

### CSS Architecture
The original uses a **combined approach**:

- `base.css` — global variables, typography, colors, utilities
- `hero.css` — hero section specific styles
- `components.css` — reusable UI components
- `fonts.css` — `@font-face` definitions
- Multiple granular CSS files (accordion, certificates, comparison, CTA, footer, header, info-blocks, text-blocks, testimonials, UI, video-block)

All styles are **compounded** via SiteGround optimizer into a single combined CSS file in production. The `:root` custom property system is used for the design system (colors, fonts, transitions, radii).

### JavaScript Architecture
 Numerous script files loaded from CDN and local paths:

- **GSAP 3.14.1** + `ScrollTrigger.min.js` + `ScrollSmoother.min.js` + `SplitText.min.js` + `Observer.min.js` — all from cdn.jsdelivr.net
- **Swiper 11** — for carousels and sliders
- **FancyBox 5** — for image/video lightboxes
- **JQuery 3.7.1** + migrate — for legacy WP functionality
- **WooCommerce frontend** — for cart and e-commerce
- **Ninja Forms** — for form handling
- **Custom theme scripts** — `utils.js`, `pf-video-player.js`, `global.js`, `app.js`, `page-transition.js`, `cart-drawer.js`

### Layout System

The layout is based on **CSS Flexbox** with some **CSS Grid** implicit usage:

- **Hero section**: `display: flex` with `flex-direction: column` on mobile, `flex-wrap: wrap` below 768px. Three-column layout within hero-main (left/center/right). Background is `position: absolute` with `background-size: cover` and `background-position: center`.

- **Text blocks**: `max-width: 1200px` centered with `margin: 0 auto`. Background images positioned absolutely.

- **Info blocks**: Full-width sections with dark background (`#27221A`) and beige text (`#FCF6EC`).

- **Components section**: Centered max-width container with image centering.

- **Responsive breakpoints**: 1440px, 1024px, 768px, 600px. Font-size scaling via `1.1111111111vw` between 769-1439px.

### Typography

- **Font family system**:
  - `--font-body: 'Archivo', sans-serif` — body text
  - `--font-heading: 'Archivo Narrow', sans-serif` — all headings
  - `--font-display: 'Swizzy Trial', sans-serif` — display/header accent

- **Archivo** (Google Font): Regular weight for body text, 400/500/600/700 for various elements
- **Archivo Narrow** (Google Font): 400/500/600/700/bold for headings and accents — condensed width for tight tracking
- **Swizzy Trial** — custom font (RL-Swizzy-Trial-Bold.woff2) used for display headlines

- **Font sizes** (from source inspection):
  - Headings: `clamp`/viewport-relative sizes with max-width constraints
  - Body: `1.1111111111vw` on medium screens (equivalent to 16px at 1440px)
  - Buttons: `0.875rem` padding with `1.125em` font size

- **Line heights**: `1.45` for trial note, `1.6` for body, `1.3` for headings

- **Letter tracking**: `.04em` on Archivo Narrow elements, `.04em` on testimonials-google

### Color Palette

Defined in `:root` variables:

| Variable | Value | Usage |
|---|---|---|
| `--color-beige` | `#FCF6EC` | Background, button base, text |
| `--color-brown` | `#27221A` | Primary dark background, footers, hover states |
| `--color-gray` | `#F3EDE2` | Subtle backgrounds, borders |
| `--color-orange` | `#D2942D` | Primary accent color, buttons |

- **rgba variants**: `--color-brown-20` (`rgba(39,34,26,0.2)`), `--color-beige-20` (`rgba(252,246,236,0.2)`)
- **Hover transitions**: beige buttons turn `#b56d00` (darkened orange)
- **Showreel hover**: text changes from `#FCF6EC` to `#27221A`, border highlights

### Animation Techniques (GSAP Usage)

The site heavily leverages **GSAP 3.14.1** with the following plugins:

- **SplitText** — splits headings (`data-split="heading"`) into characters/words for staggered reveals. Headings start with `visibility: hidden` and are revealed on scroll/enter.
- **ScrollTrigger** — scroll-driven animations including:
  - Element reveals as they enter the viewport
  - Progress-based animations tied to scroll position
  - Pinning effects on certain sections
- **ScrollSmoother** — smooth scrolling with locomotive-scroll-like behavior
- **Observer** — intersection-based enter/enter-back callbacks for triggering animations

### Notable Implementation Details

1. **Preloader**: Fixed full-screen preloader with `#27221A` background. Uses `pointer-events: none` to allow interaction after fade-out.

2. **Hero section**: 
   - Background video (`mp4`) with `autoplay loop muted`
   - Canvas element for sequence animation (179 frames from WebP sequence)
   - Three-column content layout (heading, description, CTA button / showreel / scroll prompt)
   - Showreel items with hover animations (border-down effect, icon swap, image scale)
   - `data-split="heading"` on all headings for SplitText reveals

3. **Scroll reveals**: 
   - Text block headings fade up with staggered character animation
   - Info blocks fade in sequence
   - Testimonial cards trigger on scroll

4. **Cookie consent**: Custom-styled modal with toggle switches for necessary/analytics/marketing categories.

5. **WhatsApp floating action**: Fixed bottom-right button with WhatsApp deep link and SVG icon.

6. **Language switcher**: Desktop dropdown with LV/RU language options.

7. **Cart drawer**: Mini-cart with persistent state, product recommendations.

8. **Responsive image handling**: `srcset`/`sizes` not explicitly used in the HTML; instead, CSS media queries switch between img/video display based on viewport width.

9. **Favicon & OG tags**: Proper meta tags including Open Graph image (`Opengraph.jpg`), Twitter card, and multiple favicon sizes.

10. **Font loading**: `@font-face` definitions for Archivo and Archivo Narrow with `font-display: swap` for FOIT/FOUT mitigation.

## 2. Clone Status

This section will be moved to README.md — see below for what was reproduced.
# Route 66 Centennial - Static Clone

## What This Clone Is

This is a faithful, self-contained static clone of the **Expedia Route 66 Centennial** website, originally named Awwwards Site of the Day. The clone replicates the design, typography, colors, layout, and animations of the original site as a static HTML page that works by simply opening `index.html` in any browser — no build step, no external APIs, and no server required.

## Original Site Credits

- **Original website**: https://www.expedia.com/route66/
- **Awwwards page**: https://www.awwwards.com/sites/route-66-centennial
- **Original technology**: React + TypeScript + GSAP + ScrollTrigger + Expedia UITK design system
- **Design system colors**: Expedia's light_1 theme with primary blue #1668E3

## How to Open

1. Open `index.html` in any modern browser (Chrome, Firefox, Safari, Edge)
2. No build step required, no development server needed
3. All assets are locally referenced with relative paths

## Faithfully Reproduced Elements

### HTML Structure
- Page container with header and main content sections
- Global navigation header with brand logo
- Hero section with headline and call-to-action
- Features section with 3-column grid layout
- Interactive map section
- CTA section with gradient background
- Site footer with links

### Typography
- **Display font**: "Reckless XPD", "Centra No2", sans-serif
- **Headline/Body font**: "Centra No2", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif
- All heading sizes (h1-h8), paragraph sizes (1-3), and subheading styles replicated from original CSS custom properties
- Text colors: #191E3B (on surface), #676A7D (muted), #818494 (outline)

### Color Palette
- Primary blue: #1668E3 (Expedia brand blue)
- On surface: #191E3B (dark charcoal for body text)
- Muted: #676A7D
- Surface: #FFFFFF
- Featured cyan: #6AE0EB (CTA accents)
- Critical red: #A7183C (error/alert states)
- Positive green: #227950 (success states)
- All CSS custom properties replicated from the original `style id="css-vars"` tag

### Layout System
- Flexbox-based layout using `uitk-layout-flex` classes
- Spacing scale: 0.25rem increments from 0px to 4rem
- Responsive grid: 1 column mobile, 3 columns desktop (min-width 48rem)
- Fixed header with shadow on scroll
- Max-width container: 78rem

### Component Styles
- Card components with proper border radii, shadows, and backgrounds
- Buttons (primary, secondary, tertiary) with hover states
- Navigation bar structure
- Section separators and dividers

### Animations (via GSAP + ScrollTrigger)
- Hero title/subtitle reveal on page load
- Feature cards stagger animation with ScrollTrigger
- CTA section animation triggered at 80% viewport
- Navigation scroll hide/show effect
- Intersection Observer fade-in for section content
- Mouse parallax effect on hero section
- Smooth reveal-on-scroll animations

## Approximated Elements

### Font Loading
- "Reckless XPD" font is not freely available system font
- Using system fallback stack: `"Reckless XPD", "Centra No2", sans-serif`
- In browsers without Reckless XPD, falls back to "Centra No2" or system sans-serif

### Image Assets
- Original site uses dynamic Expeda DMS images served from `c.travel-assets.com`
- Clone uses locally downloaded SVG assets (expedia-logo.svg, exepdia-favicon.svg)
- Some original hero background images could not be directly replicated; gradient placeholders used

### Interactive Features
- Original has dynamic content loading, trip planner forms, and interactive map
- Clone provides static equivalents with GSAP animations
- Form interactions and map interactivity are approximated, not fully functional

### Awwwards-Specific Effects
- Some advanced Awwwards-native transitions and micro-interactions
- These are approximated with vanilla GSAP; some original effect may differ

## Assets Directory Structure

```
assets/
├── images/
│   ├── exepdia-favicon.svg  (downloaded from original)
│   └── exepdia-logo.svg     (downloaded from original)
└── fonts/                   (empty/placeholder - custom fonts not included)
```

## Technical Notes

- **Fully static**: Works by opening `index.html` directly, no build step required
- **GSAP from CDN**: Loading GSAP 3 and ScrollTrigger from https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js and https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js
- **CSS variables**: All colors, typography, and spacing replicated from original CSS custom properties
- **No external APIs**: 100% client-side, no API calls
- **Responsive**: Adapts from mobile (320px) to desktop (1400px+)
- **Accessibility**: Uses the original color palette with proper contrast ratios
- **Reduced motion**: Media query supports `prefers-reduced-motion`

## What's Missing vs Original

- ❌ Dynamic trip planner forms and form submissions
- ❌ Interactive Route 66 map with clickable landmarks
- ❌ Real-time availability checking and booking integration
- ❌ User accounts and personalized itineraries
- ❌ Dynamic image loading from Expedia DMS
- ❌ Awwwards-native page transition effects
- ❌ Bernie federated module loading system
- ❌ Captcha/challenge protection (static clone doesn't need it)
- ❌ Full React component hierarchy and state management
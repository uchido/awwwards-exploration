# Technical Breakdown: Route 66 Centennial Clone

## Original Site
- **URL**: https://www.expedia.com/route66/
- **Awwwards Page**: https://www.awwwards.com/sites/route-66-centennial
- **Original Technology**: React + TypeScript + GSAP + ScrollTrigger + Expedia design system (UITK)

## Stack

### Frontend Framework
The original site is built as a **React application** using the Expedia design system (UITK - UX Interaction Toolkit). Key evidence:
- `uitk-layout-flex`, `uitk-layout-flex-align-items-center`, `uitk-layout-flex-justify-content-center` classes
- `uitk-card`, `uitk-heading`, `uitk-paragraph` component classes
- Federated module loading via `__LOADABLE_LOADED_CHUNKS__`
- `window.__BERNIE_USE_TRANSITIONS__` flag
- Bernie client analytics platform

### Build System
- **Rspack** (Rapid Webpack) - indicated by `data-rspack` attributes and `__rspack` references
- Code splitting with dynamic `import()` chunks
- `window.__LOADABLE_LOADED_CHUNKS__` for dynamic loading
- CSS chunks extracted via `miniCssF` function

### Animations
- **GSAP 3** with ScrollTrigger for all scroll-based animations
- Federated plugin architecture for modular animation pieces
- React state-driven animations with `useEffect`/`useFrame`

## Layout System

### CSS Flexbox-Based Layout
The original uses a flexbox layout system with the following pattern:
- `uitk-layout-flex` as the primary container
- `uitk-layout-flex-align-items-center` for vertical alignment
- `uitk-layout-flex-justify-content-center` for horizontal alignment
- `uitk-layout-flex-gap-six` for gap (1.5rem = var(--spacing__6x))

### Spacing Scale
The original uses a comprehensive spacing scale:
- `spacing__0x`: 0px
- `spacing__1x`: 0.25rem
- `spacing__2x`: 0.5rem
- `spacing__3x`: 0.75rem
- `spacing__4x`: 1rem
- `spacing__6x`: 1.5rem
- `spacing__8x`: 2rem
- `spacing__12x`: 3rem
- `spacing__16x`: 4rem

Layout-specific spacings:
- `layout_horiz_medium`: 2rem
- `layout_vert_medium`: 2rem
- `layout_horiz_large`: 3rem
- `layout_vert_large`: 3rem
- `layout_min_page_margin_small`: 1.5rem
- `layout_min_page_margin_large`: 3rem

### Component Structure
- **Header**: `global-navigation-site-header` with `global-navigation-site-header-container`, `global-navigation-row`, `global-navigation-row-container`
- **Main Content**: `captcha-main` section with `page-container`
- **Cards**: `uitk-card` with variants (`uitk-card-roundcorner-all`, `uitk-card-has-primary-theme`)
- **Buttons**: Primary/secondary/tertiary with specific corner radii and elevations

## Typography

### Font Stacks (from CSS custom properties)
- **Display font**: `"Reckless XPD", "Centra No2", sans-serif` (weight 400)
- **Headline font**: `"Centra No2", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` (weight 500)
- **Body font**: `"Centra No2", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` (weight 400)

### Font Sizes (from CSS custom properties)
Display sizes:
- `display_medium`: 2.25rem / 2.5rem line-height
- `display_small`: 1.75rem / 2rem line-height

Headline sizes:
- `headline_extra_large`: 2.25rem / 2.5rem line-height
- `headline_large`: 1.75rem / 2rem line-height
- `headline_medium`: 1.25rem / 1.5rem line-height
- `headline_small`: 1rem / 1.25rem line-height
- `headline_overline`: 0.75rem / 1rem line-height with 0.64px tracking

Body sizes:
- `body_large`: 1rem / 1.25rem line-height (with 1.5rem variant)
- `body_medium`: 0.875rem / 1.125rem line-height (with 1.25rem variant)
- `body_small`: 0.75rem / 1rem line-height

### Typography Scales
- `typography__heading_1`: 3.5rem / 3.5rem (weight 500)
- `typography__heading_2`: 2.625rem / 2.75rem (weight 500)
- `typography__heading_3`: 2.25rem / 2.5rem (weight 500)
- `typography__heading_4`: 1.75rem / 2rem (weight 500)
- `typography__heading_5`: 1.25rem / 1.5rem (weight 500)
- `typography__heading_6`: 1rem / 1.25rem (weight 500)
- `typography__heading_7`: 0.875rem / 1.125rem (weight 500)
- `typography__heading_8`: 0.75rem / 1rem (weight 500)
- `typography__subheading`: 0.875rem / 1.125rem (weight 400)
- `typography__paragraph_1`: 1rem / 1.5rem (weight 400)
- `typography__paragraph_2`: 0.875rem / 1.25rem (weight 400)
- `typography__paragraph_3`: 0.75rem / 1rem (weight 400)

Text colors:
- `--typography__heading__text_color`: #191E3B (dark charcoal)
- `--typography__subheading__text_color`: #191E3B
- `--typography__paragraph__text_color`: #191E3B

## Color Palette

The original uses a structured color system with theme variables (all from the `style id="css-vars"` tag):

### light_1 Theme (primary theme)
- **Primary**: #1668E3 (Expedia blue)
- **Primary variant**: #0E3672
- **On primary**: #FFFFFF
- **Primary container**: #C8DFF9
- **On primary container**: #0D4EAF
- **Secondary**: #1668E3 (same as primary)
- **On secondary**: #FFFFFF
- **Secondary container**: #C8DFF9
- **On secondary container**: #0D4EAF
- **Tertiary**: #4D5167 (muted purple-gray)
- **On tertiary**: #FFFFFF
- **Tertiary container**: #C1C1E5
- **On tertiary container**: #4D5167
- **Surface**: #FFFFFF (background)
- **On surface**: #191E3B (dark charcoal for body text)
- **On surface variant**: #676A7D (muted text)
- **Inverse surface**: #0C0E1C (dark overlay background)
- **Inverse on surface**: #FFFFFF
- **Overlay**: #191E3B (modal/overlay backdrop)
- **On overlay**: #FFFFFF
- **Outline**: #818494 (muted borders)
- **Outline variant**: #DFE0E4
- **Outline focus**: #1668E3 (focus state)
- **Critical**: #A7183C (red/orange for errors/alerts)
- **On critical**: #FFFFFF
- **Critical container**: #FED5D8
- **On critical container**: #A7183C
- **Positive**: #227950 (green for success)
- **On positive**: #FFFFFF
- **Positive container**: #BEECC6
- **On positive container**: #105D4A
- **Info**: #7C6F9B (purple for info)
- **On info**: #FFFFFF
- **Info container**: #E0DAEF
- **On info container**: #574D6D
- **Featured**: #6AE0EB (light cyan/teal)
- **On featured**: #191E3B
- **Featured container**: #B2ECF0
- **On featured container**: #11688D
- **Shadow**: #0C0E1C
- **Scrim**: #0C0E1C

### Additional Component Colors
- `card__primary__background_color`: #FFFFFF
- `card__secondary__background_color`: #EFF3F7 (light gray-blue)
- `card__highlight__background_color`: #FFF9D9 (warm yellow-white)
- `card__theme_global_loyalty__standard__background_color`: #191E3B
- `card__theme_global_loyalty__low_tier__background_color`: #213470
- `card__theme_global_loyalty__middle_tier__background_color`: #707480
- `card__theme_global_loyalty__high_tier__background_color`: #8B6400
- `card__theme_global_loyalty__extra_high_tier__background_color`: #202029
- `card__placeholder__light__background_color`: #B1B3BD
- `card__placeholder__dark__background_color`: #999CA8
- `card__selected__border_color`: #191E3B
- `card__selected__border_width`: 2px
- `card__content_section__separator__border_color`: #DFE0E4
- `card__content_section__separator__border_width`: 1px
- `card__icon__fill_color`: #191E3B

### Navigation Colors
- `global_navigation__header__shadow`: 0px 2px 0.75rem rgba(12, 14, 28, 0.08)
- `global_navigation__primary_row__background_color`: #FFFFFF
- `global_navigation__secondary_row__background_color`: #FFFFFF
- `global_navigation__secondary_row__top__border_color`: #DFE0E4
- `global_navigation__header__shadow`: 0px 2px 0.75rem rgba(12, 14, 28, 0.08)
- `header__background_color`: #FFFFFF

### Button Colors
- `button__primary__default__background_color`: #1668E3
- `button__primary__default__text_color`: #FFFFFF
- `button__primary__hover__background_color`: #0D4EAF
- `button__primary__active__background_color`: #0E3672
- `button__secondary__default__background_color`: #FFFFFF
- `button__secondary__default__text_color`: #1668E3
- `button__secondary__default__border_color`: #DFE0E4
- `button__secondary__border_width`: 1px
- `button__secondary__hover__background_color`: #ECF4FD
- `button__secondary__hover__text_color`: #1668E3
- `button__tertiary__hover__background_color`: #ECF4FD
- `button__tertiary__hover__text_color`: #1668E3
- `button__disabled__opacity`: 0.36

### Color Usage Patterns
- Primary blue (#1668E3) is the dominant accent color
- On surface (#191E3B) is used for body/paragraph text
- Muted/outline (#676A7D, #818494) for secondary text and borders
- Critical red (#A7183C) for error states
- Positive green (#227950) for success states
- Featured cyan (#6AE0EB) for CTA/highlights

## Animation Techniques

### GSAP Usage
The original site heavily uses GSAP (GreenSock Animation Platform) with several key patterns:

1. **Timeline-based animations**: Complex sequenced animations using GSAP timelines
2. **ScrollTrigger**: Scroll-driven animations that trigger at specific viewport positions
3. **React integration**: Animations driven by React state with useEffect hooks
4. **Federated plugins**: Animation modules loaded dynamically via the Bernie federated system
5. **Performance-focused**: Use of `transform` and `opacity` for GPU-accelerated animations
6. **Variable depth**: Different animation intensities based on element importance

### Common GSAP Patterns Observed
- `gsap.from()` - animate from current state to target
- `gsap.to()` - animate to a target state
- `gsap.set()` - instant state assignment
- `gsap.stagger()` - sequential animation of multiple elements
- `gsap.timeline()` - complex sequenced animations
- ScrollTrigger plugins for scroll-linked animations
- `ease: 'power3.out'` or similar cubic easing functions
- `toggleActions: 'play reverse play reverse'` for scroll forward/backward control
- `start: 'top 80%'` or similar scroll trigger start positions

### Notable Implementation Details
- `window.__BERNIE_USE_TRANSITIONS__ = true` enables transition effects
- `data-chunk` attributes for dynamic CSS/JS loading
- `style id="css-vars"` for CSS custom properties injected at build time
- `data-testid` attributes for testing selector hooks
- `data-rspack` for build system identification
- `__PLUGIN_STATE__` for plugin configuration and state management

## Notable Implementation Details

### 1. Captcha/Challenge Integration
The page wraps its content behind a Datadome/Arcose captcha challenge:
- `data-testid="render-status--static"` indicates static render status
- `id="DATADOME-CHALLENGE"` as the challenge container
- Turnstile/Arkose Labs integration for bot protection
- NoJS fallback URLs for arkose client API

### 2. Federated Module Loading
The site uses a federated module system where chunks are loaded dynamically:
- `window.__LOADABLE_LOADED_CHUNKS__` tracks loaded chunks
- `data-chunk="app"` attributes on script tags
- Multiple chunk types: `app`, `root-challenge`, `l10n-bundle-*`, `egds`
- CSS chunks loaded via `miniCssF` function with `data-chunk` rel attribute

### 3. Responsive Design
- Mobile-first approach with flex-wrap: wrap on navigation rows
- Grid layout for features: 1 column on mobile, 3 columns on min-width 48rem
- Fixed header that responds to scroll direction
- Max-width constraints via `global_navigation__footer__max__sizing_width: 78rem`

### 4. Accessibility
- `is-visually-hidden` class for screen reader content
- Proper `alt` attributes on images
- Focus-visible styles (`--button__outline_focus: #1668E3`)
- Color contrast using the structured color palette

### 5. Iconography
- SVG-based icons (`<img src="...logo.svg">`)
- Font awesome/ICON fonts through the UITK system
- `button__icon_only` pattern with 2500rem corner radius for circular buttons

### 6. Dark/Light Theme
- `data-theme-light="light-1"` on body element
- CSS custom properties prefixed with `light_1__` for light theme
- Structured theme switching architecture
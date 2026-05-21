---
name: ArcticFlow Premium
colors:
  surface: '#fcf8fa'
  surface-dim: '#dcd9db'
  surface-bright: '#fcf8fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f5'
  surface-container: '#f0edef'
  surface-container-high: '#eae7e9'
  surface-container-highest: '#e4e2e4'
  on-surface: '#1b1b1d'
  on-surface-variant: '#45464d'
  inverse-surface: '#303032'
  inverse-on-surface: '#f3f0f2'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#006591'
  on-secondary: '#ffffff'
  secondary-container: '#39b8fd'
  on-secondary-container: '#004666'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#001f25'
  on-tertiary-container: '#0091a5'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#c9e6ff'
  secondary-fixed-dim: '#89ceff'
  on-secondary-fixed: '#001e2f'
  on-secondary-fixed-variant: '#004c6e'
  tertiary-fixed: '#a2eeff'
  tertiary-fixed-dim: '#2fd9f4'
  on-tertiary-fixed: '#001f25'
  on-tertiary-fixed-variant: '#004e5a'
  background: '#fcf8fa'
  on-background: '#1b1b1d'
  surface-variant: '#e4e2e4'
  slate-blue: '#334155'
  arctic-white: '#F8FAFC'
  frost-gray: '#E2E8F0'
  success-azure: '#0284C7'
typography:
  headline-xl:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  headline-xl-mobile:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 40px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

This design system blends high-end climate technology with professional service-oriented clarity. The brand personality is **authoritative, cold, and precise**, evoking a sense of technical mastery and environmental responsibility. It targets high-value residential and commercial clients who prioritize reliability and technical expertise.

The aesthetic follows a **Corporate / Modern** style with a focus on "Climate-Tech" sophistication. It utilizes heavy whitespace, crisp structural alignment, and subtle atmospheric blurs to maintain a premium feel. The visual language is defined by structured content blocks and service grids that communicate competence, moving away from decorative elements toward a functional, trust-based hierarchy.

## Colors

The palette is rooted in "Arctic Cold" tonalities to reinforce the brand name and the climate-tech sector. 

- **Primary (Slate Navy):** Used for typography and deep backgrounds to provide an authoritative, grounded foundation.
- **Secondary (Azure Blue):** The primary action color, signifying professional service and reliability.
- **Tertiary (Cyan):** Used sparingly for high-visibility accents and "active" tech indicators.
- **Neutral (Arctic White/Slate):** A scale of cool grays that maintain a clean, clinical environment.

Surface colors should prioritize `arctic-white` for background clarity, with `frost-gray` used for subtle structural containment.

## Typography

The typographic system is built for legibility and technical authority. **Manrope** provides a modern, geometric feel for headlines, conveying a sense of engineering precision. **Inter** is used for body copy to ensure maximum readability in dense service descriptions and technical specifications.

**JetBrains Mono** is introduced for small labels, data points, and technical metadata (e.g., service hours, unit IDs), reinforcing the "Tech" aspect of the brand. Headers should utilize tight letter spacing and bold weights to establish a strong visual hierarchy.

## Layout & Spacing

This design system utilizes a **Fixed Grid** approach for desktop to maintain the "premium" centered focus, transitioning to a fluid layout for mobile devices. 

- **Grid:** 12-column structure with 24px gutters. Content is strictly aligned to the grid to project order and reliability.
- **Rhythm:** An 8px spacing system guides vertical flow, ensuring consistent "breathing room" between service categories.
- **Adaptation:** On mobile, margins reduce to 16px, and 3-column service grids reflow into a single-column vertical stack. Section padding should be generous (80px+ on desktop) to preserve the high-end feel.

## Elevation & Depth

Hierarchy is established through **Tonal Layers** rather than heavy shadows. The background is a clean `arctic-white`, with primary content sections sitting on `frost-gray` or semi-transparent "glass" surfaces when appearing over imagery.

- **Surface Tiering:** Use subtle, 1px borders in `frost-gray` to define service containers.
- **Soft Depth:** When elevation is required (e.g., on hover for service cards), use a very large, ultra-soft blue-tinted shadow (e.g., `0 20px 40px rgba(15, 23, 42, 0.05)`) to create a "floating" effect without breaking the clean aesthetic.
- **Glassmorphism:** Apply high-blur backdrops (20px+) to navigation headers and hero callouts to maintain legibility over photography.

## Shapes

The shape language is **Rounded**, favoring 8px to 16px corners to soften the industrial nature of HVAC services. This approach makes the brand feel more approachable and modern.

- **Base Components:** 8px (0.5rem) for inputs and small buttons.
- **Containers:** 16px (1rem) for service cards and testimonial blocks.
- **Interactive Elements:** Buttons should never be sharp; use consistent 8px radii to maintain the "service-oriented" softness.

## Components

- **Buttons:** Use high-contrast Slate Navy for primary actions and Azure Blue for secondary actions. Text should be uppercase `label-sm` for a more technical feel.
- **Service Cards:** Large, white containers with 16px rounded corners. Include a clear icon, a `headline-md` title, and a structured list of capabilities. Hover states should trigger a subtle blue-tinted shadow.
- **Trust Grids:** Dedicated layout blocks for "11 Years Experience" or "Quality Guaranteed" badges, using `jetbrainsMono` for the data values.
- **Input Fields:** Flat design with 1px `frost-gray` borders. Focus states should transition the border to `secondary_color_hex` with a subtle outer glow.
- **Contact Chips:** Floating or fixed utility components for "WhatsApp" and "Call Now," using the `success-azure` color to distinguish them from standard UI actions.
- **Status Indicators:** Small, circular dots in Azure or Cyan to indicate system health or "Quick Fix" availability.
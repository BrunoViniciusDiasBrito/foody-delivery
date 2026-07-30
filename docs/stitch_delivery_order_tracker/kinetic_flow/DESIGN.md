---
name: Kinetic Flow
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#5a403f'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#8e706f'
  outline-variant: '#e2bebc'
  surface-tint: '#b52330'
  primary: '#b52330'
  on-primary: '#ffffff'
  primary-container: '#ff5a5f'
  on-primary-container: '#61000e'
  inverse-primary: '#ffb3b0'
  secondary: '#586062'
  on-secondary: '#ffffff'
  secondary-container: '#dae1e3'
  on-secondary-container: '#5d6466'
  tertiary: '#0060a9'
  on-tertiary: '#ffffff'
  tertiary-container: '#3497f7'
  on-tertiary-container: '#002e55'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad8'
  primary-fixed-dim: '#ffb3b0'
  on-primary-fixed: '#410007'
  on-primary-fixed-variant: '#92001b'
  secondary-fixed: '#dde4e6'
  secondary-fixed-dim: '#c1c8ca'
  on-secondary-fixed: '#161d1f'
  on-secondary-fixed-variant: '#41484a'
  tertiary-fixed: '#d3e4ff'
  tertiary-fixed-dim: '#a2c9ff'
  on-tertiary-fixed: '#001c38'
  on-tertiary-fixed-variant: '#004881'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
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
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
---

## Brand & Style

The design system is engineered for a high-velocity delivery tracking environment where clarity and speed are paramount. The brand personality is dependable yet energetic, balancing the urgency of logistics with a friendly, approachable interface. 

The design style follows a **Modern Minimalist** aesthetic with a focus on functional clarity. It utilizes generous white space to reduce cognitive load during high-stress tracking moments. To ensure the interface feels "human," the system employs soft, oversized rounded corners and subtle depth markers, avoiding the clinical coldness of traditional logistics software. The emotional response should be one of calm assurance and precision.

## Colors

The color palette is led by a vibrant Coral-Orange (`#FF5A5F`), used strategically for primary actions, active status indicators, and branding elements. This color represents energy and the heat of fresh delivery. 

A Deep Slate (`#2D3436`) serves as the foundation for structural elements and high-contrast typography, providing a grounded, professional feel. 

The background architecture relies on a series of neutral grays:
- **Surface:** White (`#FFFFFF`) for primary content cards.
- **Background:** Soft Gray (`#F5F6F7`) to differentiate the canvas from interactive elements.
- **Borders:** Light Neutral (`#E2E8F0`) for low-noise containment.

Success states should use a crisp emerald, while alerts utilize the primary coral to maintain brand consistency.

## Typography

This design system utilizes **Inter** exclusively to leverage its exceptional legibility and systematic weights. The typographic hierarchy is designed for "glanceability"—the ability for users to extract delivery status, ETA, and order details in seconds.

- **Headlines:** Use Semi-Bold and Bold weights with slight negative letter spacing to create a compact, modern feel.
- **Body Text:** Standardizes on a 16px base for optimal readability across various lighting conditions (e.g., couriers outdoors).
- **Labels:** Uppercase styles are reserved for `label-sm` to denote secondary status indicators or metadata without competing with primary headings.

## Layout & Spacing

The layout philosophy follows a **Fluid Grid** system based on an 8px square baseline. 

- **Desktop:** A 12-column grid with 24px gutters. Content is primarily centered in a 1280px container to prevent excessive eye travel on ultra-wide monitors.
- **Mobile:** A single-column flow with 16px side margins. Key tracking components (like maps or status cards) should bleed to the edge or maintain a consistent 12px internal padding.
- **Rhythm:** Vertical rhythm is maintained by using multiples of 8px (16, 24, 32, 48, 64) for section spacing, ensuring a structured and predictable flow.

## Elevation & Depth

To convey hierarchy without clutter, the design system utilizes **Ambient Shadows** and **Tonal Layers**. 

1.  **Level 0 (Base):** The neutral background (`#F5F6F7`).
2.  **Level 1 (Cards/Surface):** White surfaces with a very soft, diffused shadow (`0px 4px 20px rgba(45, 52, 70, 0.05)`). This is the default for tracking cards and list items.
3.  **Level 2 (Active/Floating):** Elements like "Track Live" buttons or active floating action buttons (FABs) use a more pronounced shadow with a slight primary color tint (`0px 8px 24px rgba(255, 90, 95, 0.15)`) to pull them toward the user.
4.  **Interactive States:** On hover or press, cards should slightly lift (increase shadow spread) or depress (reduce shadow) to provide tactile feedback.

## Shapes

The shape language is defined by **Rounded** geometry. This reinforces the friendly and accessible nature of the delivery service.

- **Standard Elements:** Buttons, input fields, and small cards use a 0.5rem (8px) radius.
- **Container Elements:** Large tracking modules and modal sheets use a 1rem (16px) radius to create a soft, modern frame.
- **Status Indicators:** Pills and tags should use a fully rounded (pill-shaped) radius to distinguish them from interactive buttons.

## Components

### Buttons
- **Primary:** Solid Coral (`#FF5A5F`) with white text. High-contrast, 0.5rem radius, 16px horizontal padding.
- **Secondary:** Transparent background with a Slate (`#2D3436`) border. For neutral actions like "View Receipt."

### Cards
Tracking cards are the core of the experience. They feature a white background, 1rem radius, and 24px internal padding. Information is grouped logically: Status at the top-right, Hero info (ETA) at the top-left, and progress bar below.

### Progress Indicators (The "Stepper")
A vertical or horizontal line using the primary color for completed stages and a light gray for pending stages. Active stages should feature a pulsing Coral dot.

### Input Fields
Minimalist design with a 1px border (`#E2E8F0`). On focus, the border transitions to Primary Coral with a subtle 2px outer glow.

### Chips/Tags
Used for order categories (e.g., "Express," "Grocery"). These should have a subtle background tint of the primary color at 10% opacity with bold primary color text for high legibility without the weight of a button.
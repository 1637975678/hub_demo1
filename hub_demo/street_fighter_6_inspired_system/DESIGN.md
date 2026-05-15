---
name: Street Fighter 6 Inspired System
colors:
  surface: '#111318'
  surface-dim: '#111318'
  surface-bright: '#37393e'
  surface-container-lowest: '#0c0e12'
  surface-container-low: '#1a1c20'
  surface-container: '#1e2024'
  surface-container-high: '#282a2e'
  surface-container-highest: '#333539'
  on-surface: '#e2e2e8'
  on-surface-variant: '#cac8aa'
  inverse-surface: '#e2e2e8'
  inverse-on-surface: '#2f3035'
  outline: '#939277'
  outline-variant: '#484831'
  surface-tint: '#cdcd00'
  primary: '#ffffff'
  on-primary: '#323200'
  primary-container: '#eaea00'
  on-primary-container: '#686800'
  inverse-primary: '#626200'
  secondary: '#ffabf3'
  on-secondary: '#5b005b'
  secondary-container: '#fe00fe'
  on-secondary-container: '#500050'
  tertiary: '#ffffff'
  on-tertiary: '#003737'
  tertiary-container: '#00fbfb'
  on-tertiary-container: '#007070'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#eaea00'
  primary-fixed-dim: '#cdcd00'
  on-primary-fixed: '#1d1d00'
  on-primary-fixed-variant: '#494900'
  secondary-fixed: '#ffd7f5'
  secondary-fixed-dim: '#ffabf3'
  on-secondary-fixed: '#380038'
  on-secondary-fixed-variant: '#810081'
  tertiary-fixed: '#00fbfb'
  tertiary-fixed-dim: '#00dddd'
  on-tertiary-fixed: '#002020'
  on-tertiary-fixed-variant: '#004f4f'
  background: '#111318'
  on-background: '#e2e2e8'
  surface-variant: '#333539'
typography:
  display-lg:
    fontFamily: Anybody
    fontSize: 72px
    fontWeight: '900'
    lineHeight: '1.0'
    letterSpacing: -0.04em
  headline-xl:
    fontFamily: Anybody
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Anybody
    fontSize: 32px
    fontWeight: '800'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Anybody
    fontSize: 24px
    fontWeight: '800'
    lineHeight: '1.2'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.05em
spacing:
  base: 8px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  angle-offset: 12px
---

## Brand & Style

This design system translates the raw, kinetic energy of modern street culture into a professional-grade gaming interface. It is built for a target audience of competitive gamers, content creators, and fans who demand high-performance tools that reflect the "World Warrior" aesthetic.

The visual style is a hybrid of **High-Contrast / Bold** and **Brutalism**, infused with urban graffiti accents. The design focuses on "Dynamic Momentum"—utilizing slanted lines, aggressive geometry, and high-energy color pops to evoke a sense of action and precision. It avoids the polished sterility of traditional tech interfaces in favor of a "gritty-professional" look, using textured overlays and glowing accents to simulate the vibrant atmosphere of an urban battleground.

## Colors

The palette is anchored in a dark, high-contrast environment to prioritize focus and legibility during intense gameplay or data review.

*   **Foundation:** Deep Navy (`#050608`) and Charcoal (`#1a1d23`) serve as the primary canvas, providing a "heavy" industrial feel.
*   **Accents:** Vibrant Yellow (`#ffff00`), Magenta (`#ff00ff`), and Cyan (`#00ffff`) are used as "Energy Colors." They represent character drive gauges and neon city lights.
*   **Usage:** Yellow is the primary action color for critical CTAs. Magenta and Cyan are used for secondary indicators, status states, and decorative "spray paint" highlights.
*   **Contrast:** High-value white or light-gray text is used exclusively on dark backgrounds to maintain an aggressive, readable edge.

## Typography

The typography strategy emphasizes speed and impact.

*   **Headlines:** **Anybody** is utilized in its Bold Italic (slanted) variations. This creates a sense of forward motion and athletic aggression. For "Display" sizes, use extremely tight letter spacing to mimic street posters.
*   **Body Text:** **Hanken Grotesk** provides a clean, modern, and highly legible counterpoint to the aggressive headlines. It ensures that complex game data and documentation remain accessible.
*   **Technical Labels:** **JetBrains Mono** is used for small metadata, frame data, or input sequences, reinforcing the "gaming tool" and "technical mastery" aspect of the system.

## Layout & Spacing

This design system uses a **Fluid Grid** with a distinctive "Angled Alignment" philosophy.

*   **Grid Model:** A 12-column grid for desktop with wide 24px gutters. Elements should often overlap or break the grid slightly using absolute-positioned "graffiti" decorative elements.
*   **The Slant:** A consistent 8-degree slant is applied to container edges and section dividers.
*   **Navigation:** The top navigation bar is sticky, featuring a `background-image` linear gradient that transitions from a semi-transparent charcoal at the top to 0% opacity at the bottom, allowing content to slide "underneath" the UI frame.
*   **Breakpoints:** 
    *   **Mobile (<768px):** 4-column grid. Margins shrink to 20px. Angled offsets are reduced to 6px to preserve horizontal space.
    *   **Desktop (>1200px):** Full 12-column span. Max-width container of 1440px to ensure legibility on ultra-wide gaming monitors.

## Elevation & Depth

Hierarchy is established through **Tonal Layers** and **Glows** rather than traditional shadows.

*   **Layering:** Backgrounds use a true black/deep navy. Surface containers use a lighter charcoal. 
*   **Glows:** Instead of drop shadows, active or "high-tier" elements use outer glows (drop-shadow filter) in the accent colors (Yellow or Cyan). This mimics the neon "Drive Impact" effects from the game.
*   **Gritty Textures:** High-elevation cards feature a subtle noise or "concrete" texture overlay at low opacity (3-5%) to add tactile grit.
*   **Transparency:** Use backdrop-filters (blur 10px) on floating menus and the navigation bar to maintain context of the layer below while ensuring readability.

## Shapes

The shape language is **Sharp and Aggressive**. 

*   **Corner Radius:** All primary UI elements (buttons, inputs, cards) have a 0px radius. 
*   **Angled Cuts:** Instead of rounded corners, use CSS `clip-path` to create "chamfered" corners or diagonal cuts on the top-right and bottom-left of major containers.
*   **Borders:** Use consistent 2px solid borders for containers. For active states, these borders should transition into a "glowing" gradient stroke.

## Components

### Buttons
*   **Base:** Rectangular, sharp corners, solid background (Yellow for Primary, Charcoal for Secondary).
*   **Hover State:** Intense color shift (e.g., Yellow to White) with a slight "skew" transform and a thick 4px offset border (the "shadow" becomes a solid block of color).
*   **Text:** Bold Italic Anybody, all-caps.

### Cards
*   **Structure:** No rounded corners. 2px Cyan border. A subtle "half-tone" dot pattern or concrete texture applied to the background.
*   **Header:** An angled color block behind the title to separate it from the card body.

### Inputs & Selects
*   **Style:** Underline-only or full-border with a 15-degree angled right edge. 
*   **Focus:** Border color flashes Magenta, accompanied by a subtle outer glow.

### Chips & Tags
*   **Style:** Monospaced text (JetBrains Mono). Small, sharp-edged boxes.
*   **Colors:** Use the accent palette to categorize content (e.g., Cyan for "Pro," Magenta for "Guide").

### Progress Bars (Health/Drive Gauges)
*   **Style:** Segmented bars with a slanted orientation. Use "energy" gradients (e.g., Cyan to Deep Blue).
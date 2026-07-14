# Lighting System Specification

This document defines the rules for lighting, glows, and atmospheric reflections to ensure consistent depth across the entire portfolio layout.

---

## 1. Global Light Vector

All shadows, gradients, and highlights must behave as if illuminated by a single primary light source.

* **Primary Light Coordinate**: `X: 80vw, Y: -10vh` (Top-Right, slightly in front of the screen plane).
* **Primary Light Intensity**: `30%` luminosity base.
* **Secondary Ambient Fill**: `X: 10vw, Y: 110vh` (Bottom-Left).
* **Secondary Light Color**: Deep Electric Blue (`#1697F6` at `8%` opacity).
* **Primary Light Color**: Sky Blue (`#38AFFF` at `25%` opacity).

---

## 2. Atmospheric Glow Rules

Atmospheric glows are large, soft blurred background nodes placed behind headings and content:

* **Hero Center Glow**:
  - Position: Placed directly behind the main H1 heading node.
  - Blur Radius: `180px`
  - Dimensions: `600px` x `600px` circle.
  - Color: `#A7D8FF` at `15%` opacity.
  - Mix Blend Mode: `screen`
* **Section Transitions**:
  - Position: Placed at transition bounds between sections (e.g. between Hero and About).
  - Blur Radius: `240px`
  - Color: `#1697F6` at `5%` opacity.

---

## 3. Shadow Elevation Scale

Shadows are configured with multiple layers to create soft penumbras matching our light direction:

```css
/* Elevation 1: Buttons, tags, and micro-elevation */
box-shadow: 0 4px 12px rgba(22, 151, 246, 0.04), 0 2px 4px rgba(0, 0, 0, 0.04);

/* Elevation 2: Standard cards and main content elements */
box-shadow: 0 12px 32px rgba(0, 0, 0, 0.05), 0 4px 12px rgba(0, 0, 0, 0.03);

/* Elevation 3: Hover states and floating dialog overlays */
box-shadow: 0 24px 64px rgba(22, 151, 246, 0.08), 0 8px 24px rgba(0, 0, 0, 0.04);
```

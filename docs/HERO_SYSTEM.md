# Volumetric Hero System Specification

This document defines the visual layout, structural layering, and layout parameters of the flagship portfolio Hero section.

---

## 1. Visual Composition Layers (9-Layer Stack)

The Hero section is assembled as a strict 3D sandwich structure:

```text
[Viewport Front]
  │
  ├── Layer 9: Global Navigation Overlay (Header & Mobile Drawer)
  ├── Layer 8: Semantic Hero Content (Heading, Paragraph, Button CTAs)
  ├── Layer 7: Interactive Mouse Parallax Coordinator
  ├── Layer 6: Dynamic Glassmorphic Floating Cards
  ├── Layer 5: Light Rays & Volumetric Glow Overlay
  ├── Layer 4: Floating Atmospheric Clouds (Left & Right WebP masks)
  ├── Layer 3: Vector Sky Horizon Grid Lines
  ├── Layer 2: Shifting Radial Mesh Gradient
  ├── Layer 1: Solid Base (#FFFFFF)
  │
[Viewport Back]
```

---

## 2. Layer Specifications

### **Layer 1: Solid Base**
* **Background Color**: `#FFFFFF` (White)
* **CSS Class**: `bg-white`
* **Z-Index**: `z-[-10]`
* **Responsibility**: Prevents visual glitching during initial rendering before resources load.

### **Layer 2: Mesh Gradient**
* **Z-Index**: `z-[-9]`
* **CSS Class**: `bg-gradient-to-br from-[#EAF7FF] via-[#9DD7FF]/30 to-white`
* **Composition**: Radial gradients centered at `X: 70%, Y: 20%`.
* **GSAP Animation**: Translates `±5%` on the X and Y axes depending on mouse coordinates.

### **Layer 3: Sky Horizon Grid**
* **Z-Index**: `z-[-8]`
* **Responsibility**: Establishes visual perspective.
* **Vector Lines**: Thin, 1px horizontal lines spaced exponentially to create receding depth:
  $$Y_n = Y_{horizon} + A \cdot r^n$$
  where $A = 20px$, $r = 1.3$, rendering a clean horizon layout grid.

### **Layer 4: Volumetric Shifting Clouds**
* **Z-Index**: `z-[-7]`
* **Left Cloud**: Positioned at `Top: 10%, Left: -10%`. Size: `600px` x `200px`. Blur: `60px`. Opacity: `35%`.
* **Right Cloud**: Positioned at `Top: 40%, Right: -5%`. Size: `800px` x `300px`. Blur: `80px`. Opacity: `20%`.
* **GSAP Loop**: Moves Left Cloud by `+15%` and Right Cloud by `-10%` on the X-axis over a repeating 30-40s timeline.

### **Layer 5: Light Rays & Hero Glow**
* **Z-Index**: `z-[-6]`
* **Primary Light Source**: Top-Right corner. Color: `#38AFFF` with `opacity-40` and blur `180px`.
* **Secondary Light Source**: Bottom-Left corner. Color: `#1697F6` with `opacity-10` and blur `120px`.

### **Layer 6: Floating Cards**
* **Z-Index**: `z-[1]`
* **Composition**: Dynamic glassmorphic panels containing tech tags and project snapshots.
* **GSAP Mouse Parallax**:
  $$X_{offset} = \frac{X_{mouse} - W_{half}}{W_{half}} \cdot 15px$$
  $$Y_{offset} = \frac{Y_{mouse} - H_{half}}{H_{half}} \cdot 15px$$

### **Layer 7: Interactive Mouse Parallax**
* **Z-Index**: `z-[5]`
* **Responsibility**: Tracks mouse coordinates globally and updates CSS variables using a custom GSAP tick loop.

### **Layer 8: Semantic Hero Content**
* **Z-Index**: `z-[10]`
* **Font Specs**: Title uses `Outfit` (Bold, `text-7xl lg:text-9xl`, line-height `0.95`, letter-spacing `-2px`).
* **Content Padding**: `pt-[120px] pb-[48px]`.

### **Layer 9: Global Navigation**
* **Z-Index**: `z-[50]`
* **Navbar**: Translucent glassmorphic header, fixed positioned.

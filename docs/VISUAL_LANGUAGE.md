# Visual Language Specification

This document defines the visual design standards and aesthetic principles of the portfolio. Our aesthetic is inspired by the clean, physical, micro-detailed layouts of **Linear, Stripe, Raycast, and Vercel**, avoiding flat material presets or heavy neo-brutalist designs.

---

## 1. Aesthetic Core: Floating & Soft

We create a sense of physical layering on the screen:

* **Layering & Depth**: Elements must feel like they are floating above a soft volumetric sky. This is achieved by combining backdrop blur filters (`backdrop-blur-md`) with multi-layered shadows.
* **Borders (Micro-Borders)**: Cards do not use hard, high-contrast borders. Instead, we use thin `1px` translucent borders (`border-white/50` or `border-black/5`) that act as subtle light-refracting edges.
* **Rounded Corners**: A uniform radius of `28px` (`--radius-card`) is applied to all main cards, creating a friendly, modern tech appearance.

---

## 2. Glassmorphic Specifications

All translucent interfaces (glass panels) must adhere to these precise values:

### **Light Glass Elements**
* **Background**: `rgba(255, 255, 255, 0.7)` (`bg-white/70`)
* **Border**: `rgba(255, 255, 255, 0.8)` (`border-white/80`)
* **Backdrop Blur**: `12px` (`backdrop-blur-md`)
* **Base Shadow**: `--shadow-level-1`

### **Dark Glass Elements**
* **Background**: `rgba(17, 17, 17, 0.9)` (`bg-surface-dark/90`)
* **Border**: `rgba(255, 255, 255, 0.1)` (`border-white/10`)
* **Backdrop Blur**: `16px` (`backdrop-blur-lg`)
* **Base Shadow**: `--shadow-level-3`

---

## 3. Light, Texture, and Contrast

1. **Light Reflection**:
   Every card element should simulate physical lighting. Top borders represent a "highlight edge" and should have slightly higher opacity than bottom borders.
2. **Textured Grain**:
   Large card containers must incorporate a very subtle static grain noise overlay (`hero-noise.webp` at `opacity-5`) to break up sterile digital gradients and mimic premium print materials.
3. **Contrast Targets**:
   - Dark body text: `#111111` on `#FFFFFF` (Contrast: `21:1`)
   - Muted secondary text: `#757575` on `#FFFFFF` (Contrast: `4.6:1` - meets WCAG AA contrast guidelines)

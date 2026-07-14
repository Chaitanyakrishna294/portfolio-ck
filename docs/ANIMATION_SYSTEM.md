# Motion & Animation System Specification

This document defines the animation guidelines, easing structures, and ScrollTrigger patterns for the portfolio website to ensure a premium, unified user experience.

---

## 1. Global Easing Profiles

Every animation in the codebase must map to one of the following five standardized easing curves:

| Profile Name | Easing Curve (GSAP) | CSS Equivalent | Best Used For |
| :--- | :--- | :--- | :--- |
| **Volumetric Rise** | `power4.out` | `cubic-bezier(0.25, 1, 0.5, 1)` | Large entrance animations, page loader sweeps, full screen reveals. |
| **Snappy Snap** | `power3.out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Micro-interactions, hover states, cards elevations, button clicks. |
| **Smooth Drift** | `sine.inOut` | `cubic-bezier(0.445, 0.05, 0.55, 0.95)` | Infinite repeating background drifts, floating cards loops. |
| **Elastic pop** | `back.out(1.7)` | `cubic-bezier(0.175, 0.885, 0.32, 1.275)`| Accent badges entry, tag pop-ins, success icons indicators. |
| **Linear Loop** | `none` | `linear` | Endless marquee scrolls, rotating particle swarms. |

---

## 2. ScrollTrigger Reveal Configurations

All on-scroll reveal animations must be throttled and coordinated to prevent rendering lag:

* **Reveal Stagger Interval**: Standardized at `0.1s` (maximum `0.15s`). Large lists (like tech categories) must cap stagger offsets at `0.05s`.
* **Viewport Trigger Points**:
  - `start: 'top 80%'` (standard reveals)
  - `start: 'top 70%'` (complex stats groups or cards grids)
* **CSS properties allowed to animate**: `opacity`, `transform` (translates and scales). Avoid animating layout-triggering properties like `height`, `width`, `margin`, or `padding` to prevent main-thread layout recalculations.

---

## 3. Smooth Scroll Synchronization (Lenis)

The smooth scroll engine is connected to GSAP's rendering ticks:

1. **Duration**: Set to `1.2s` for standard mice and trackpads.
2. **Lerp factor**: Set to `0.08` to balance response latency and scroll fluidness.
3. **Integration**:
   ```javascript
   lenis.on('scroll', ScrollTrigger.update);
   gsap.ticker.add((time) => {
     lenis.raf(time * 1000);
   });
   ```
4. **GSAP lagSmoothing**: Must be explicitly disabled (`gsap.ticker.lagSmoothing(0)`) to maintain exact synchronization between ScrollTrigger indicators and the Lerp-scrolled viewport.

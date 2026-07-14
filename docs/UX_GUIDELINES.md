# UX Guidelines & Philosophy

This document defines the UX principles and rationale behind the design system, outlining the *why* behind layout choices.

---

## 1. Core Principles

```text
  ┌─────────────────────────────────────────────────────────┐
  │                   UX Philosophy Core                    │
  ├───────────────┬─────────────────────────┬───────────────┤
  │   Whitespace  │   Reduce Cognitive Load  │ Space to breathe│
  ├───────────────┼─────────────────────────┼───────────────┤
  │   Card Grids  │   Visual Hierarchy      │ Group elements│
  ├───────────────┼─────────────────────────┼───────────────┤
  │   Animations  │   Guide Attention       │ Avoid noise   │
  ├───────────────┼─────────────────────────┼───────────────┤
  │   Glassmorphic│   Create Spatial Depth  │ Physical feel │
  └───────────────┴─────────────────────────┴───────────────┘
```

---

## 2. Rationale Breakdown

### **A. Whitespace System**
* **Why**: High-density layouts cause visual fatigue. Large vertical paddings (`120px` to `160px`) act as breathing room, allowing users to consume one section completely before moving to the next.
* **Rule**: Maintain a minimum vertical separation of `120px` on desktop and `80px` on mobile viewports.

### **B. Structural Cards Grid**
* **Why**: Card structures group related data chunk-by-chunk. This helps users scan the page and understand project scopes, tags, and categories at a glance.
* **Rule**: Place secondary info (like tags and category pills) at the top of cards, and keep call-to-actions at the bottom.

### **C. Meaningful Animations**
* **Why**: Overuse of scroll-linked animations distracts the user and degrades scroll performance. Animations must only be used to reveal incoming content or provide feedback on hover.
* **Rule**: Stagger reveals quickly. Easing should feel snappy on hover (`0.3s`) and smooth on scroll (`0.8s`).

### **D. Spatial Layering (Glass)**
* **Why**: Using glass panels with backdrop blur filters creates clear spatial hierarchy. It separates interactive floating controls from static background elements, mimicking physical overlays.
* **Rule**: Active navigation and hover cards must utilize backdrop blurs to stand out over background elements.

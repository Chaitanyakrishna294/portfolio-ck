# CK Portfolio Design System (Single Source of Truth)

This document defines the complete Design System for the portfolio project. It serves as the single source of truth for design tokens, component primitives, spacing hierarchies, motion parameters, and code conventions.

---

## 1. Design Tokens Strategy (Tailwind CSS v4)

Declare these design tokens in your root CSS file under the `@theme` section.

```css
@theme {
  /* ==========================================
     COLOR TOKENS
     ========================================== */
  --color-primary: #1697F6;           /* Electric Blue (Brand CTA) */
  --color-hero-sky: #38AFFF;          /* Accent light sky */
  --color-cloud-blue: #A7D8FF;        /* Shading cloud layers */
  --color-bg-primary: #FFFFFF;        /* Pure white base */
  --color-bg-secondary: #F8F8F8;      /* Warm white contrast */
  --color-surface-dark: #111111;      /* Charcoal black for dark blocks */
  --color-text-primary: #111111;      /* Solid dark text */
  --color-text-secondary: #757575;    /* Subdued grey body text */
  --color-accent-blue: #1697F6;       /* Focus and action highlights */
  --color-accent-lime: #DFFF49;       /* Bright lime accent highlight */
  --color-border-subtle: #ECECEC;     /* Soft dividing lines */
  --color-glass-border: rgba(255, 255, 255, 0.8);
  --color-glass-bg: rgba(255, 255, 255, 0.7);

  /* ==========================================
     TYPOGRAPHY TOKENS
     ========================================== */
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Outfit", ui-sans-serif, system-ui, sans-serif;

  /* Font Sizes */
  --text-hero: 96px;
  --text-hero-mobile: 48px;
  --text-section-heading: 40px;
  --text-section-heading-mobile: 28px;
  --text-subheading: 20px;
  --text-body: 18px;
  --text-label: 12px;

  /* Line Heights & Letter Spacings */
  --leading-hero: 0.95;
  --leading-heading: 1.05;
  --leading-body: 1.7;
  --tracking-hero: -2px;
  --tracking-label: 2px;

  /* ==========================================
     SPACING & LAYOUT TOKENS
     ========================================== */
  --spacing-section-y: 120px;         /* Standard section vertical margin */
  --spacing-section-y-mobile: 80px;   /* Compressed mobile vertical margin */
  --spacing-grid-gap: 32px;           /* Default grid spacing */
  --spacing-grid-gap-mobile: 16px;    /* Mobile grid spacing */

  /* ==========================================
     RADIUS TOKENS
     ========================================== */
  --radius-btn: 9999px;               /* Fully rounded buttons */
  --radius-card: 28px;                /* Large cards */
  --radius-img: 20px;                 /* Nested media */
  --radius-tag: 16px;                 /* Category pills */

  /* ==========================================
     SHADOW TOKENS
     ========================================== */
  --shadow-level-1: 0 4px 12px rgba(0, 0, 0, 0.08);   /* Micro elevation */
  --shadow-level-2: 0 8px 24px rgba(0, 0, 0, 0.08);   /* Card hovers */
  --shadow-level-3: 0 16px 48px rgba(0, 0, 0, 0.12);  /* Focus containers */
}
```

---

## 2. Component Specifications

### **A. Core Layout Grid**
* **Desktop (1280px Max Width)**: 12-column grid system with 32px gaps.
* **Mobile (Fluid)**: Single column with 16px horizontal margins.
* **Containers**: Every section wrapper must align to:
  ```html
  <section class="py-[var(--spacing-section-y-mobile)] lg:py-[var(--spacing-section-y)] px-6">
    <div class="max-w-[1280px] mx-auto w-full">
      <!-- Section Content -->
    </div>
  </section>
  ```

### **B. Card Primitives**
* **Base Card (`.card-base`)**:
  - Class styling: `bg-bg-primary border border-border-subtle/50 rounded-[var(--radius-card)] p-8 shadow-[var(--shadow-level-1)] transition-all duration-350`
  - Hover state: `hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[var(--shadow-level-2)]`
* **Glass Card (`.glass`)**:
  - Class styling: `bg-[var(--color-glass-bg)] backdrop-blur-md border border-[var(--color-glass-border)] rounded-[var(--radius-card)] p-8 shadow-[var(--shadow-level-2)]`

### **C. Button Primitives**
* **Primary Button (`.btn-primary`)**:
  - Class styling: `h-[60px] bg-surface-dark text-white rounded-[var(--radius-btn)] px-7 font-semibold flex items-center justify-center gap-2 transition-all duration-350`
  - Hover state: `hover:-translate-y-1 hover:shadow-[var(--shadow-level-2)]`
* **Secondary Button (`.btn-secondary`)**:
  - Class styling: `h-[60px] bg-bg-primary text-text-primary border border-border-subtle rounded-[var(--radius-btn)] px-7 font-semibold flex items-center justify-center gap-2 transition-all duration-350`
  - Hover state: `hover:-translate-y-1 hover:bg-bg-secondary hover:shadow-[var(--shadow-level-1)]`

---

## 3. Special Theme Systems

### **A. Hero Sky & Background System**
To build a premium volumetric sky without loading heavy assets:
* **Background Gradient**:
  ```css
  background: radial-gradient(circle at 70% 20%, rgba(87, 184, 255, 0.4) 0%, rgba(157, 215, 255, 0.2) 40%, rgba(255, 255, 255, 1) 100%);
  ```
* **Interactive Sky Drift**: A GSAP mouse listener shifts the background position coordinates (`xPos * 5`, `yPos * 5`) dynamically to create atmospheric depth.
* **Shifting Clouds**: Two overlapping layout divs with absolute positions, blurred to `blur-[60px]` and `blur-[80px]`, drift horizontally on a repeating GSAP timeline.

### **B. Glassmorphic Rules**
Glass structures must adhere to:
* **Light Panels**: `bg-white/70 backdrop-blur-md border border-white/80`
* **Dark Panels**: `bg-surface-dark/90 backdrop-blur-md border border-white/10`
* Always include a solid fallback color for browsers that do not support backdrop filter properties.

---

## 4. Motion & Animation Standards

To ensure a premium feel, all animations must align to standard easing profiles:

* **Easing Curves**:
  - Main Entrance / Fast reveals: `power4.out` or `cubic-bezier(0.25, 1, 0.5, 1)`
  - Standard micro-interactions: `power3.out` or `cubic-bezier(0.16, 1, 0.3, 1)`
  - Drifting / Loop animations: Easing type `none` (linear) or `sine.inOut`
* **Reveal Delays**: Reveal items on scroll using a maximum stagger interval of `0.1s` to ensure page loads feel snappy.

---

## 5. Accessibility (a11y) Protocols

1. **Custom Cursor Fallback**: Since the default OS cursor is hidden, keyboard users must see standard outline focus rings when focus changes. Never style focus events to hide rings when using `cursor: none`.
2. **Reduced Motion Query**: Wrap GSAP timelines in media query checks:
   ```js
   const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   if (!prefersReducedMotion) {
     // Run scroll reveal timelines
   }
   ```
3. **Screen Reader Tags**: All icon buttons (like Lucide icons inside button wrappers) must feature an adjacent `.sr-only` descriptive label wrapper.

---

## 6. Coding & Development Conventions

1. **Zero Hardcoded Values**: Do not write arbitrary layout values like `h-[120px]` or `py-[160px]`. Map them directly to theme design tokens.
2. **Semantic Elements**: Layout segments must declare semantic elements (`header`, `main`, `section`, `footer`) instead of simple generic `div` selectors.
3. **GSAP Context Wrapper**: Every component declaring GSAP timelines must instantiate `gsap.context()` inside `useEffect` and invoke `ctx.revert()` in the cleanup callback to avoid memory leaks.

# Development Rules & Coding Conventions

This document outlines the strict development rules, directory structure rules, and coding conventions to keep the codebase clean, maintainable, and type-safe.

---

## 1. Tailwind CSS v4 Rules

1. **No Arbitrary Spacing Classes**: Never write arbitrary class overrides like `py-[160px]` or `gap-[32px]`. Always use standard spacing variables or global design tokens.
2. **Semantic Utilities**: Custom utility classes (like `.glass` or `.card-base`) must be defined in `index.css` using Tailwind `@utility` rules rather than repeated inline classes.
3. **Responsive Breakpoints**: Always design mobile-first. Tailwind breakpoint modifiers (`md:`, `lg:`, `xl:`) should only be applied to scale up layouts.

---

## 2. React 19 & TypeScript Guidelines

1. **Explicit Type Declarations**: Avoid using `any` type fallbacks. Props interfaces and callback arguments must be explicitly typed.
2. **Route Splitting (Lazy Load)**: Dynamic pages and heavy sub-routes must be loaded asynchronously using React's `lazy` and `Suspense` components.
3. **Semantic Markup**: Wrap layout components in semantic HTML5 elements:
   - Homepage: `<main>`
   - Sections: `<section>`
   - Navbars: `<header>`
   - Footers: `<footer>`

---

## 3. GSAP Animation Lifecycle Rules

To prevent animations from overlapping and causing memory leaks:

1. **Gsap Context Allocation**: Wrap GSAP timelines in `gsap.context()` inside a React `useEffect` hook.
2. **Revert on Unmount**: Always return `ctx.revert()` in the hook's cleanup callback:
   ```typescript
   useEffect(() => {
     const ctx = gsap.context(() => {
       // GSAP animations here
     }, containerRef);
     return () => ctx.revert();
   }, []);
   ```
3. **No Direct DOM Selection**: Avoid using direct document selectors like `document.querySelector`. Always reference DOM nodes using React's `useRef` hook.

# Asset Manifest Specification

This document lists the required static visual assets for the portfolio, specifying filenames, formats, visual design guidelines, and compression rules to ensure fast loading times.

---

## 1. Asset Directory Structure

All visual media assets must live in:
```text
portfolio/public/
└── images/
    ├── hero/               # Background graphics and illustrations
    └── projects/           # Case study mockups and screenshots
```

---

## 2. Core Asset List & File Specs

| Filename | Directory | Format | Target Size | Purpose | Visual Requirements |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`hero-sky.webp`** | `/images/hero/` | `WebP` | `< 40kb` | Radial mesh base layer | Soft blue/white mesh gradient with lighting source top-right. |
| **`hero-cloud-left.webp`** | `/images/hero/` | `WebP` | `< 30kb` | Left atmospheric blur | Translucent volumetric cloud shape, alpha transparency, `blur-60` mask. |
| **`hero-cloud-right.webp`** | `/images/hero/` | `WebP` | `< 35kb` | Right atmospheric blur | Translucent volumetric cloud shape, alpha transparency, `blur-80` mask. |
| **`hero-noise.webp`** | `/images/hero/` | `WebP` | `< 15kb` | Premium card texture | Repeating 128x128px grayscale grain noise tile. |
| **`sst-reconstruction.png`** | `/images/projects/` | `PNG` | `< 800kb` | Showcase thumbnail | SST reconstruction model outputs, high contrast, dark frame boundary. |
| **`apple-disease.png`** | `/images/projects/` | `PNG` | `< 700kb` | Showcase thumbnail | Apple leaves with bounding box YOLO classifications, high contrast. |
| **`genai-review.png`** | `/images/projects/` | `PNG` | `< 700kb` | Showcase thumbnail | Google Play Store reviews dashboard graphs, clean white theme. |

---

## 3. Mandatory Visual Guidelines

Every graphic asset added to the portfolio must adhere to the following rules:

1. **Light & Shadow Mapping**:
   - **Light Source direction**: Always originates from the **Top-Right** of the image frame.
   - **Shadow direction**: cast towards the **Bottom-Left** with smooth, soft penumbras.
2. **Perspective Consistency**:
   - Flat interfaces (like project screenshots) should be presented as **Isometric mockups** rotated at `30°` or `45°` angles, or presented as clean flat vectors with uniform 1px borders.
3. **Palette Saturation**:
   - Limit saturation to a premium tone. Background meshes must use pastel shades (`5-15%` saturation max). Accents (primary blue) can reach `85%` saturation but must be isolated.
4. **Contrast Rules**:
   - Text overlay areas on top of background images must have at least `4.5:1` contrast to meet WCAG AA requirements.

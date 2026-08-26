# Hand Sewn Clothing

A simple, accessible website for a small handmade clothing business. Built with vanilla HTML, CSS, and a small script for scroll effects — no frameworks or build tools required.

---

## Project Structure

```
/
├── index.html        # Main landing page (quilt splash + hero + about + swatches + signup)
├── shop.html         # Shop placeholder page
├── styles.css        # Global stylesheet
├── site.js           # Scroll-driven quilt animation + sticky header state
├── hero-image.jpg     # Hero section image (bring your own — not included here)
└── favicon.ico        # Site favicon (bring your own — not included here)
```

---

## The quilt splash

The homepage opens with a full-screen "quilt" made of 24 colored fabric patches
(one per thread color in the palette) with the site name stitched across the
middle. As the visitor scrolls, the patches scatter outward and fade, unstitching
the quilt to reveal the page underneath.

How it works:

- `#quiltWrapper` is a tall container (`220vh`) that gives the scroll gesture
  room to run.
- `.quilt-stage` is `position: sticky; top: 0;` inside that wrapper, so it
  stays pinned to the viewport for the whole scroll range.
- Each `.patch` has its own `--tx`, `--ty`, and `--tr` custom properties (how
  far it flies, and how much it spins). `site.js` measures scroll progress
  through the wrapper (0 → 1) and writes it to `--quilt-progress` on
  `<html>`. Every patch's `transform` and `opacity` reference that one
  variable, so the whole effect is driven by a single number and stays pure
  CSS for the actual animation.
- `prefers-reduced-motion: reduce` disables the effect entirely — the patches
  are hidden and the title is simply shown at rest.

To change the quilt: edit the `--tx` / `--ty` / `--tr` values on `.patch`
spans in `index.html`, or add/remove `.patch--<color>` classes to change which
thread colors appear where.

---

## Design

Palette, type, and layout are all built around the idea of a garment tag —
dashed "stitch" seams between sections, mono-spaced "care tag" labels, and
fabric-swatch cards in the gallery.

| Role                    | Color                  | Variable          |
| ----------------------- | ---------------------- | ------------------ |
| Primary accent (rose)   | `#c1584b`              | `--color-rose`      |
| Headings / secondary    | `#2f5240`              | `--color-green`     |
| Gold thread             | `#cf9a3a`              | `--color-gold`       |
| Denim thread            | `#3f6280`              | `--color-denim`      |
| Plum thread             | `#7a4f68`               | `--color-plum`       |
| Page background (linen) | `#f3edE1`               | `--color-page-bg`   |

All colors are CSS custom properties in `:root` at the top of `styles.css`,
with a matching dark-mode set under `@media (prefers-color-scheme: dark)`.

**Type:**

- **Fraunces** — display serif for headings and the quilt title
- **Inter** — body copy
- **Space Mono** — small-caps "care tag" eyebrows and labels

Fonts load from Google Fonts via `<link>` tags in the `<head>` of each page.

---

## Accessibility

- Semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- Skip-to-content link for keyboard users
- The quilt's decorative patches are `aria-hidden`; the real `<h1>` is not
- All images include descriptive `alt` text
- All form inputs have associated `<label>` elements
- Visible `:focus-visible` styles for keyboard navigation
- `prefers-reduced-motion: reduce` turns off the quilt animation
- Color contrast targets WCAG AA throughout

---

## Responsive Design

Mobile-friendly layout with a max content width of `1280px`. Fluid type sizes
use `clamp()` so headings scale smoothly instead of jumping at breakpoints.
Key breakpoints in `styles.css`:

- **≤ 1280px** — Reduced horizontal padding
- **≤ 900px** — Hero and about grids stack to a single column
- **≤ 768px** — Condensed section padding, wrapping nav
- **≤ 640px** — Quilt grid reflows from 6×4 to 4×6

---

## Getting Started

No build tools or dependencies are needed. Just open `index.html` in a
browser, or serve the folder with any static file server:

```bash
# Using Python
python3 -m http.server 8000

# Using Node.js (npx)
npx serve .
```

Then visit `http://localhost:8000` in your browser.

---

## Customization

- **Colors** — Edit the CSS variables in the `:root` block at the top of `styles.css`
- **Quilt motion** — Edit `--tx` / `--ty` / `--tr` on `.patch` elements in `index.html`
- **Max width** — Change `--max-width` in `:root` (currently `1280px`)
- **Fonts** — Swap the Google Fonts `<link>` and the `--font-display` / `--font-body` / `--font-mono` variables
- **Content** — Edit text directly in `index.html` / `shop.html`

---

## License

© 2026 Hand Sewn Clothing. All rights reserved.

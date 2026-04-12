# Hand Sewn Clothing

A simple, accessible website for a small handmade clothing business. Built with vanilla HTML and CSS — no frameworks or dependencies required.

---

## Project Structure

```
/
├── index.html        # Main landing page
├── shop.html         # Shop page
├── styles.css        # Global stylesheet
├── hero-image.jpg    # Hero section image
└── favicon.ico       # Site favicon
```

---

## Pages

- **Home (`index.html`)** — Landing page with a hero section, about us blurb, team listing, and email signup form
- **Shop (`shop.html`)** — Product listing page (linked from the nav)

---

## Design

The site uses a warm, handcrafted aesthetic with a pink pastel and jungle green color palette.

| Role               | Color                    | Variable            |
| ------------------ | ------------------------ | ------------------- |
| Buttons & accents  | Dusty rose `#d4736a`     | `--color-primary`   |
| Headings           | Jungle green `#3d6b4f`   | `--color-secondary` |
| Header & footer bg | Blush pink `#f7dde0`     | `--color-header-bg` |
| Hero bg            | Lightest blush `#fceef0` | `--color-hero-bg`   |

All colors are defined as CSS custom properties in `:root` at the top of `styles.css`, making them easy to update in one place.

---

## Accessibility

This site is built with accessibility in mind:

- Semantic HTML5 elements (`<header>`, `<nav>`, `<section>`, `<footer>`)
- All images include descriptive `alt` text
- All form inputs have associated `<label>` elements
- Visible `:focus-visible` styles for keyboard navigation
- Color contrast meets WCAG AA standards throughout
- Navigation has an `aria-label` for screen reader context

---

## Responsive Design

The layout is mobile-friendly with a max content width of `1280px`. Breakpoints are defined in `styles.css`:

- **≤ 1280px** — Reduced horizontal padding
- **≤ 768px** — Smaller font sizes, condensed section padding, wrapping nav

---

## Getting Started

No build tools or dependencies are needed. Just open `index.html` in a browser, or serve the folder with any static file server:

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
- **Max width** — Change `--max-width` in `:root` (currently `1280px`)
- **Fonts** — Update the `--font-family` variable; currently uses `Georgia` with a serif fallback
- **Content** — Edit text directly in `index.html`

---

## License

© 2026 Hand Sewn Clothing. All rights reserved.

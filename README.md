# Pawesome CookBook

A simple, chef-friendly React SOP & Menu Reference built from `SOP & Price - Sheet1.pdf`.

## Features
- Visual card grid across 6 categories (**Hot Beverages**, **Cold Beverages**, **Hojicha & Matcha**, **Cakes**, **Sandwiches**, **Burger**)
- Custom self-contained SVG food illustrations for every item
- Click any dish to open its interactive SOP card with:
  - Tap-to-check ingredient checklist & progress bar
  - Batch multiplier (`1×`, `2×`, `3×`, `5×`, or `−` / `+`) with automatic quantity scaling
  - Multi-section breakdown (e.g., **Tres Leches** sponge vs. milk soak)
  - Optional beverage add-on toggles (`Extra Milk +₹50`, `Extra Chocolate +₹50`)
  - Printable SOP view & collapsible original PDF reference note
- Search by dish name or ingredient, plus category filter pills

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Free Hosting
Ready to deploy as a static Vite site on **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages** (`dist/` output).

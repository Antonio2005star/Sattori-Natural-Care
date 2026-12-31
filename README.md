# Sattori Natural Care — React Rebuild

Clean, modern rebuild of the Sattori Natural Care storefront.

## Stack
- Vite + React 19
- React Router
- Tailwind CSS v4
- Component-based architecture

## Pages
- `/` — Home (hero, featured products, collections, Why Sattori, story teaser)
- `/shop` — Shop with category filters
- `/about` — Our Story + Why Sattori
- `/contact` — Contact form

## Getting started

```bash
cd sattori-react
npm install
npm run dev
```

Open http://localhost:5173

## Project structure

```
src/
  components/
    Header.jsx
    Footer.jsx
    Layout.jsx
    ProductCard.jsx
  pages/
    Home.jsx
    Shop.jsx
    About.jsx
    Contact.jsx
  data/
    products.js      # products, collections, whySattori content
  App.jsx
  main.jsx
  index.css
```

## Notes
- All Shopify scripts, tracking, and cart logic have been removed.
- Product images currently point to the original CDN (with fallback placeholders).
- Contact form is front-end only (logs to console). Connect to a form service or backend as needed.
- Styling uses the original brand palette (soft off-white `#f6f5f4`, green `#08772e`) and fonts (Questrial + Archivo).

## Next steps you can take
- Add individual product detail pages
- Connect a real cart / checkout (Shopify Storefront API, Stripe, etc.)
- Replace remote images with local assets
- Add a blog or ingredients section

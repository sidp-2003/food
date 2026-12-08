# Larder — Food & Grocery E-Commerce Template

Pure HTML / CSS / vanilla JS. No build step, no dependencies (only Google Fonts). Matte, calm, olive-and-cream palette.

## Pages
index · shop · product (`?id=`) · cart (promo `FRESH10`, free delivery over $50) · about · contact

## Food-specific features
- **Grocery-style shop page:** delivery-postcode strip, big search bar, round category icon rail, sidebar filters, products grouped into aisles, inline Add → − 1 + stepper on every card, and a live basket panel (floating basket bar on mobile)
- Filters: diet (Organic / Vegan / Gluten-free, with counts), price range (preset radios + custom Min / Max — edit presets in `shop.html`), "On offer", "4.5★ & above"
- Deep links: `shop.html?cat=bakery`, `?diet=Vegan`, `?max=10`
- Pack-size options per product (`opts` in `js/products.js`)
- "Subscribe & save 10%" option on every product
- Nutrition / ingredients / storage tabs and a delivery-postcode checker

## Customise
- **Colours / fonts:** `:root` tokens at the top of `css/style.css`
- **Brand, nav, footer, promo code, delivery fee/threshold:** top of `js/main.js`
- **Products, categories, diets:** `js/products.js`. Food art is generated SVG; swap for `<img>` when using photos
- **Checkout:** hook your payment gateway in `initCart` (`#checkout` handler)

Cart and favourites persist in `localStorage`. Animations respect `prefers-reduced-motion`.
Run: open `index.html`, or `python3 -m http.server 8000`.

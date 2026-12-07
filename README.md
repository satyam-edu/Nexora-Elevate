# Gearloft

A responsive store website for a fictional electronics and gaming brand, built as the practical assessment for Nexora Elevate.

![Gearloft on desktop](docs/desktop.png)

<img src="docs/mobile.png" alt="Gearloft on a phone" width="260">

## Requirements covered
| Requirement | Where |
|---|---|
| Homepage | Interactive hero where visitors switch the featured product, plus "Why us" |
| Navigation bar | Frosted floating bar on scroll and a full-screen menu on small screens |
| 6+ products | 10 products with category filters, a browsable quick view, and a cart drawer |
| Contact section | Validated form that saves to MySQL and accepts cart enquiries |
| Responsive design | Checked at 320, 375, 768, 1024 and 1440px |
| Backend / database | Node.js, Express REST API, MySQL |

## Stack
- **Frontend:** HTML, CSS and vanilla JavaScript, with GSAP for motion (CDN, no build step)
- **Backend:** Node.js and Express
- **Database:** MySQL

## Run it
Needs Node.js 18+ and, for persistence, a running MySQL server.

```bash
npm install
cp .env.example .env   # set DB_PASSWORD
npm run db:setup       # creates the `gearloft` database and tables, adds missing products
npm start              # http://localhost:3000
```

**No MySQL?** Skip `db:setup` and run `npm start`. The site uses built-in sample data, and contact messages are held in memory only (lost on restart).

For an existing database, rerun `npm run db:setup` to add missing catalog items while preserving existing rows.

For a hosted MySQL-compatible database, set `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, and `DB_SSL` as needed. The root `index.js` exports the Express app for Vercel.

## API
| Method | Route | Notes |
|---|---|---|
| GET | `/api/products` | Optional `?category=gaming\|audio\|peripherals\|smart` |
| POST | `/api/contact` | JSON `{name, email, message}`, validated on the server |
| GET | `/api/health` | Health check |

## Structure
```
server/   index.js, routes.js, db.js, schema.sql, setup.js, products.js
public/   index.html, css/style.css, js/, img/
test/     cart.test.js
```

## Design
- **Colour (60 / 30 / 10)** — Powder Blue `#8DB9F0`, Soft Lavender `#E9E8F8`, and Warm Sunset Peach `#F5B69E`, with navy text and icons.
- **Typography and branding** — Inter throughout, with the same navy gear in the navbar and browser tab.
- **Imagery** — Optimized WebP assets for the product cards, blue headphone hero, and landscape “Why us” photo. [Image credits](public/img/CREDITS.md)
- **Accessibility** — Keyboard-friendly dialogs, visible focus, labelled form fields, and reduced-motion support.

The cart persists in the browser. Refreshing the page restores the last section and shop filter in the same tab.

## Test
```bash
npm test
```

## Scope
This is a demo: there is no sign-in, payment or checkout. "Enquire about this order" passes the cart to the contact form.

# Gearloft

A responsive store website for a fictional electronics and gaming brand, built as the practical assessment for Nexora Elevate.

![Gearloft on desktop](docs/desktop.png)

<img src="docs/mobile.png" alt="Gearloft on a phone" width="260">

## Requirements covered
| Requirement | Where |
|---|---|
| Homepage | Interactive hero where visitors switch the featured product, plus "Why us" |
| Navigation bar | Clear at the top, becomes a floating bar on scroll; full-screen menu on small screens |
| 6+ products | 8 products served from MySQL, with category filters, product view and cart |
| Contact section | Validated form that saves to MySQL |
| Responsive design | Checked at 320, 375, 768, 1024 and 1440px |
| Backend / database | Node.js, Express REST API, MySQL |

## Stack
- **Frontend:** HTML, CSS and vanilla JavaScript, with GSAP and Lenis for motion (CDN, no build step)
- **Backend:** Node.js and Express
- **Database:** MySQL

## Run it
Needs Node.js 18+ and, for persistence, a running MySQL server.

```bash
npm install
cp .env.example .env   # set DB_PASSWORD
npm run db:setup       # creates the `gearloft` database and tables, seeds 8 products
npm start              # http://localhost:3000
```

**No MySQL?** Skip `db:setup` and run `npm start`. The site uses built-in sample data, and contact messages are held in memory only (lost on restart).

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
- **Colour (60 / 30 / 10):** Porcelain Bone `#ECE7DD`, Mallard Green `#16403D`, Kumquat Flash `#FF6A14`
- **Type:** Archivo, wide and heavy for headlines, normal width for text
- **Photos:** transparent product images, WebP in two sizes ([credits](public/img/CREDITS.md)). Brands visible on the hardware belong to their owners; Gearloft and its product names are fictional.
- **Accessibility:** keyboard-friendly dialogs, visible focus, readable contrast, motion switched off for `prefers-reduced-motion`

## Test
```bash
npm test
```

## Scope
This is a demo: there is no sign-in, payment or checkout. "Enquire about this order" passes the cart to the contact form.

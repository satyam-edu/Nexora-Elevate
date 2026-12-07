# Gearloft

Responsive electronics & gaming store. Built for the Nexora Elevate assessment.

**Stack:** HTML, CSS, vanilla JS (GSAP, Lenis) · Node.js + Express · MySQL

## Run
```bash
npm install
cp .env.example .env   # fill in DB credentials
npm run db:setup       # creates the `gearloft` DB, tables, and seeds 8 products
npm start              # http://localhost:3000
```

MySQL must be running (`brew services start mysql` on macOS). If it isn't reachable,
the API falls back to in-memory sample data so the site still works.

## Test
```bash
npm test               # cart logic
```

## API
| Method | Route | Notes |
|---|---|---|
| GET | `/api/products` | Optional `?category=gaming\|audio\|peripherals\|smart` |
| POST | `/api/contact` | JSON `{name, email, message}`, validated server-side |
| GET | `/api/health` | Health check |

## Motion
GSAP + ScrollTrigger and Lenis (CDN). Disabled for users who prefer reduced motion.

## Build phases
1. Project foundation
2. Design system + page structure
3. Database + API
4. Products section
5. Interactions & animation
6. Contact form
7. Responsive + polish

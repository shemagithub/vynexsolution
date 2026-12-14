# EMBEDIXE

Technology company site and CMS — web development, mobile apps, SEO, hosting, payment gateways, SMS/email notifications, embedded systems, and automation.

## Stack

| Layer | Tech |
|-------|------|
| Frontend | Remix 2, React 18, Vite (static SPA for Vercel / cPanel) |
| Backend | Express, MySQL, JWT auth |
| Admin | `/admin` portal |
| Hosting | Frontend → Vercel · Backend → cPanel (`backend.peniel-quetravels.com`) |

## Contact

- Email: embedixe@korasmart.com
- Phone / WhatsApp: +2507889888268
- Instagram: [embedixe](https://www.instagram.com/embedixe)

## Quick start

### Backend

```bash
cd backend
cp .env.example .env
npm install
npm run db:setup
npm run seed   # or FORCE_RESEED=1 npm run seed
npm run dev    # http://localhost:4000
```

cPanel package:

```bash
npm run build:backend:cpanel
# Upload deploy/embedixe-backend-cpanel.zip → extract → follow CPANEL-SETUP.txt
```

### Frontend

```bash
cp .dev.vars.example .dev.vars
# API_URL=http://localhost:4000
npm install
npm run dev    # http://localhost:7777
```

Production API:

```bash
API_URL=https://backend.peniel-quetravels.com
```

Vercel deploy uses `npm run build:cpanel` → `build/client`.

## License

Private — EMBEDIXE.

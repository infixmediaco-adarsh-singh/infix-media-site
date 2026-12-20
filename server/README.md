# Infix Media — REST API

Node.js + Express + MongoDB (Mongoose) REST API powering the Infix Media website: public enquiry intake with email notifications, JWT-protected admin endpoints, stats, and CSV export.

## Features

- `POST /api/enquiries` — public, rate-limited (5 per 15 min / IP), zod-validated, triggers two emails (agency notification + client auto-reply)
- `GET /api/enquiries` — admin-only, paginated, searchable, filterable, sortable
- `GET /api/enquiries/:id` — admin-only
- `PATCH /api/enquiries/:id` — admin-only, updates status and appends internal notes
- `DELETE /api/enquiries/:id` — admin-only
- `GET /api/enquiries/export/csv` — admin-only, streams all enquiries as CSV
- `GET /api/stats` — admin-only summary (total, new this week, conversion rate, status breakdown, daily counts)
- `POST /api/auth/login` — bcrypt + JWT; returns the token as a JSON body **and** sets an httpOnly cookie
- `GET /api/health` — hosting health check (`{ status: "ok" }`)
- `GET /health` — legacy uptime probe

## Project structure

```
server/
├── src/
│   ├── config/env.js          # env loading + defaults
│   ├── controllers/           # enquiry, auth, stats
│   ├── middleware/            # auth (JWT), error handler, rate limiters
│   ├── models/                # Enquiry (Mongoose), Admin
│   ├── routes/index.js        # route table
│   ├── services/mailer.js     # nodemailer templates
│   ├── validators/            # zod schemas
│   ├── seed.js                # seeds the admin user on first boot
│   └── server.js              # app entry: helmet, cors, sanitize, routes
└── .env.example
```

## Setup

```bash
cd server
npm install
cp .env.example .env   # then edit the values
npm run dev            # or: npm start
```

The API runs on `http://localhost:5000` by default.

### Environment variables

| Variable | Required | Description |
|---|---|---|
| `MONGO_URI` | Yes | MongoDB connection string (Atlas or local) |
| `JWT_SECRET` | Yes | Long random string used to sign admin tokens |
| `CLIENT_URL` | Yes | Primary frontend origin allowed by CORS |
| `CLIENT_URLS` | No | Comma-separated additional allowed origins (www domain, Vercel URL, local dev URLs) |
| `ADMIN_EMAIL` | Yes | Login email for the seeded admin user |
| `ADMIN_PASSWORD` | Yes | Strong login password for the seeded admin user (6+ chars) |
| `SMTP_HOST` | For email | e.g. `smtp.gmail.com` or a Resend/Postmark/SES SMTP host |
| `SMTP_PORT` | For email | Usually `587` (or `465` for secure) |
| `SMTP_SECURE` | For email | `true` for port 465, else omit |
| `SMTP_USER` | For email | SMTP username |
| `SMTP_PASS` | For email | SMTP password or app password |
| `SMTP_FROM_NAME` | No | Display name on outgoing mail (default: Infix Media) |
| `AGENCY_EMAIL` | No | Where enquiry notifications are sent (defaults to `ADMIN_EMAIL`) |
| `PORT` | No | Defaults to `5000` |
| `NODE_ENV` | No | `production` enables secure cookies |

The admin user is created automatically on first boot from `ADMIN_EMAIL` / `ADMIN_PASSWORD`. If SMTP variables are missing, the API still accepts enquiries but skips email delivery (logged as a warning).

## Security

- `helmet` security headers on every response
- CORS locked to `CLIENT_URL` (credentials enabled for the cookie)
- `express-rate-limit`: 5 enquiries / 15 min per IP on the public POST, 10 logins / 15 min per IP
- `mongo-sanitize` strips `$`/`.` operators from body, query, and params
- `zod` validation on every write endpoint
- JWT in an httpOnly cookie (`sameSite: none; secure` in production) — bearer tokens also accepted

## Deployment (Render)

1. Push the `server/` folder to its own Git repo (or use this monorepo and set Root Directory to `server`).
2. Create a **Web Service** → connect the repo.
3. Settings:
   - Runtime: **Node**
   - Build command: `npm install`
   - Start command: `npm start`
   - Health check path: `/api/health`
4. Add all required environment variables from `.env.example` in the dashboard. Set `NODE_ENV=production`, and set `CLIENT_URL` / `CLIENT_URLS` to your exact frontend origins.
   For Render/Railway, trust-proxy is already enabled so `express-rate-limit` sees real client IPs.
5. Deploy. On first boot the admin user is seeded automatically.

## Deployment (Railway)

1. New Project → Deploy from GitHub repo (Root Directory: `server`).
2. Add a MongoDB (Atlas) URI as `MONGO_URI`, or provision Railway's MongoDB plugin and reference it.
3. Add the remaining environment variables in **Variables**.
4. Railway auto-detects `npm start`. Health check: `/health`.

## Notes

- MongoDB Atlas free tier works fine; allow the host's IPs (or `0.0.0.0/0` with a strong DB password).
- For Gmail SMTP, create an App Password (2FA required) — regular passwords are rejected.
- Set `CLIENT_URL` to the primary deployed frontend origin and `CLIENT_URLS` to any additional exact origins (comma-separated, scheme + host, no trailing slash), or CORS will block the browser. Set the frontend build variable `VITE_API_URL` to the deployed backend base URL.

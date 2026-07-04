# Prime Star Furniture Trading

Custom metal-furniture website + quote platform. Single Next.js app covering all
8 planned modules. **Modules 1 & 2 are built** (public website + admin dashboard
foundation with authentication).

## Stack

- **Next.js 16** (App Router, Turbopack) · React 19
- **PostgreSQL** + **Prisma 7** (driver adapter `@prisma/adapter-pg`)
- **Tailwind CSS v4** — brand theme (charcoal `#1e2a38` + gold `#bf933a`)
- Auth: signed JWT session cookies (`jose`) + `bcryptjs`

## Getting started

```bash
# 1. Install
npm install

# 2. Configure environment — see .env (already created for local dev)
#    DATABASE_URL, AUTH_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD

# 3. Apply the database schema
npx prisma migrate dev

# 4. Seed the admin account
npm run db:seed

# 5. Run
npm run dev            # http://localhost:3000
```

## Routes

| Path            | Module | Description                                  |
| --------------- | ------ | -------------------------------------------- |
| `/`             | M1     | Home                                         |
| `/about`        | M1     | About                                        |
| `/contact`      | M1     | Contact form (validated; email wiring in M5) |
| `/admin/login`  | M2     | Admin login                                  |
| `/admin`        | M2     | Admin dashboard (auth-guarded)               |

## Admin credentials (local)

Set in `.env` and applied by `npm run db:seed`:

- **Email:** `admin@primestarfurniture.com`
- **Password:** `ChangeMe123!` — change this before any real deployment.

## Data model

Full schema in `prisma/schema.prisma` — `User`, `Quote`, `QuoteLineItem`,
`RateCard`, `StatusEvent`, `Notification`, `ZohoSync`. All 8 modules share this
model; later modules populate tables that already exist.

## Auth

- `proxy.ts` — optimistic cookie check keeps unauthenticated users off `/admin`.
- `src/lib/auth.ts` — real verification (`requireAdmin`) runs in the `/admin`
  layout on the server. Sessions are signed JWTs in an httpOnly cookie.

## Build order (remaining)

M3 Quote configurator → M4 Pricing engine + admin panel (needs rate table) →
M5 AI descriptions + email → M6 Customer accounts → M7 WhatsApp → M8 Zoho.

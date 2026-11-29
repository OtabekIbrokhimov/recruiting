# Prime Recruiting Solution

Premium dark marketing site for a recruiting service that places drivers with truck and logistics companies — plus a password-protected admin inbox.

## Stack

- **Next.js** (App Router) + **React** + **TypeScript**
- **Tailwind CSS** v4
- Fonts: **Syne** (display) + **Outfit** (body)
- **Postgres** on Cursor hosting (`DATABASE_URL`); local preview uses in-memory **PGlite**
- Driver leads: `POST /api/leads`
- Contact messages: `POST /api/messages`
- Admin: `/admin` (cookie session; requires `ADMIN_PASSWORD`)

## Run locally

```bash
npm install
# unset any inherited DATABASE_URL so local uses PGlite
# set ADMIN_PASSWORD in your shell (never commit it)
export ADMIN_PASSWORD='your-local-password'
env -u DATABASE_URL npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Admin: [http://localhost:3000/admin](http://localhost:3000/admin).

Production:

```bash
export ADMIN_PASSWORD='your-local-password'
env -u DATABASE_URL npm run build
env -u DATABASE_URL npm start
```

## Admin

1. Open `/admin` on the live site.
2. Sign in with the `ADMIN_PASSWORD` Cursor Secret bound to the app.
3. Review **Driver leads** and **Messages**; mark read or archive.

If `ADMIN_PASSWORD` is unset, admin login is disabled (no fallback credential).

## Placeholders

Contact email, phone, and location on the Contact section are clearly marked for later swap. Brand uses a **PR** monogram until a real logo is provided.

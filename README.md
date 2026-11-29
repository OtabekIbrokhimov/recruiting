# Prime Recruiting Solution

Premium dark marketing site for a recruiting service that places drivers with truck and logistics companies.

## Stack

- **Next.js** (App Router) + **React** + **TypeScript**
- **Tailwind CSS** v4
- Fonts: **Syne** (display) + **Outfit** (body)
- Driver leads via `POST /api/leads` → JSON file on disk

## Run locally

```bash
cd prime-recruiting
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production:

```bash
npm run build
npm start
```

## Driver lead form

Fields: full name, phone (required), email (optional), CDL/experience, preferred region (optional).

Client-side validation runs first; the API re-validates and appends to:

```
data/leads.json
```

Each lead includes `id`, `createdAt`, and the submitted fields. Successful saves are also logged to the server console as `[lead] saved`.

### How to retrieve leads

1. Open `data/leads.json` on the machine running the app, or
2. Watch the Node process logs for `[lead] saved` lines.

This file is gitignored so submissions are not committed. The `data/` folder is kept via `.gitkeep`.

## Placeholders

Contact email, phone, and location on the Contact section are clearly marked for later swap. Brand uses a **PR** monogram until a real logo is provided.

## Design notes

Deep charcoal base with a single warm metal/amber accent. Full-bleed hero with truck imagery. Single-page sections: Home, For companies, For drivers (form), About, Contact.

## Motion

Uses the **Motion** library (`motion/react`) with `useReducedMotion` throughout:

- Hero staggered entrance + subtle parallax
- Scroll reveals / staggered section items
- Magnetic CTAs on fine pointers (disabled on touch)
- Form focus underline, validation shake, success transition
- Animated mobile nav

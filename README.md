# Sri Revathi Pollybags – Corporate Website

Corporate website for **Sri Revathi Pollybags** (a subsidiary of Sri Revathi Enterprises), a PP woven bag manufacturer in Chittoor, Andhra Pradesh.

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion** and **Lucide icons**.

## Quick start

Requires **Node.js 18.18+** (Node 22 LTS recommended) on macOS, Windows or Linux.

```bash
npm install
cp .env.local.example .env.local   # Windows PowerShell: Copy-Item .env.local.example .env.local
# edit .env.local with real values
npm run dev                         # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |

> Windows tip: if PowerShell blocks `npm` with an execution-policy error, use `npm.cmd` instead.

## Configuration (`.env.local`)

All business contact details live in environment variables — see `.env.local.example` for the full list.

- **No fake fallbacks.** If a value (phone, WhatsApp, email, a social link) is empty, that item is hidden. In development a yellow banner reminds you when no contact details are set.
- **Contact form** emails are sent through [Resend](https://resend.com). Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` (on a domain verified in Resend).
  - Not configured in **development** → the message is printed in the terminal and the form says so.
  - Not configured in **production** → the form shows "temporarily unavailable" and points visitors to phone/WhatsApp/email. Visitors are never told a message was sent when it wasn't.
- Restart `npm run dev` after editing `.env.local`.

## Project structure

```
├─ public/images/          # Site images (WebP), og-image.jpg (1200×630 share image), logo.png
├─ src/
│  ├─ app/                 # Routes (server components) + metadata per page
│  │  ├─ api/contact/      # POST /api/contact – validation, honeypot, rate limit, email via Resend
│  │  ├─ sitemap.ts, robots.ts, not-found.tsx
│  │  └─ about/ products/ manufacturing/ gallery/ contact/
│  ├─ components/          # UI; only interactive pieces are client components
│  ├─ data/testimonials.ts # Real client testimonials (section hidden while empty)
│  └─ lib/
│     ├─ site.ts           # Single source of truth: business details, stats, env config
│     └─ contact-schema.ts # Shared form validation (browser + server)
├─ docs/implementation_plan.md
└─ .github/workflows/ci.yml  # lint + typecheck + build on every push/PR
```

## Before going live — owner checklist

- [ ] Fill in real contact details and social links in `.env.local` (and in your hosting provider's env settings).
- [ ] Set up Resend and the three contact-form variables; send a test enquiry.
- [ ] Replace the **AI-generated placeholder images** in `public/images/` with real photos, then set `USING_PLACEHOLDER_IMAGES = false` in `src/lib/site.ts`.
- [ ] Add a real founder photo on the About page (currently a monogram card).
- [ ] Add real, permitted client testimonials to `src/data/testimonials.ts`.
- [ ] Confirm the headline figures in `src/lib/site.ts` (`stats`) and the founder quote on the About page.
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real domain.

## Deployment

Works on any Next.js host (Vercel, Netlify, a Node server). Set the same environment variables there. The contact form's rate limit is in-memory per server instance; for multi-instance hosting, swap it for a shared store (e.g. Upstash Redis).

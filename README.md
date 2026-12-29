<div align="center">

# 🛍️ Sri Revathi Pollybags

### Quality packaging, woven in Chittoor

The website of a PP woven bag manufacturer, where you can **watch a bag being made**, from fabric roll to customer.

![Next.js](https://img.shields.io/badge/Next.js_15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)

<img src="docs/screenshots/home.jpg" alt="Home page" width="100%">

</div>

## ✨ Highlights

- 🏭 **Animated production line:** a PP fabric roll is cut, printed, stitched, inspected, boxed, trucked and unpacked across nine steps.
- 📱 **Built for every screen:** layouts for phone, tablet and desktop.
- ✉️ **Working enquiry form:** validation, spam trap, rate limiting and email delivery.
- 📍 **Easy to reach:** tap-to-call numbers, a pinned factory map and one-tap directions.
- ♿ **Considerate:** keyboard friendly, with reduced-motion support and a pause button on the animation.
- 🔎 **Search ready:** page metadata, sitemap, robots file and share image.

## 👀 A closer look

**The production line**

<img src="docs/screenshots/flow.jpg" alt="Animated nine-step production line" width="100%">

**Contact page**

<img src="docs/screenshots/contact.jpg" alt="Contact page with call and quote cards" width="100%">

**On a phone**

<img src="docs/screenshots/mobile.jpg" alt="Home page on a phone" width="300">

## 🧰 Tech stack

| Area | Technology |
|---|---|
| Framework | [Next.js 15](https://nextjs.org) (App Router), [React 19](https://react.dev) |
| Language | [TypeScript](https://www.typescriptlang.org) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) |
| Animation | [Framer Motion](https://motion.dev), hand-drawn SVG |
| Icons | [Lucide](https://lucide.dev) |
| Email | [Resend](https://resend.com) HTTP API |
| Maps | Google Maps embed |

## 🛠️ Tools

| Purpose | Tool |
|---|---|
| Hosting | [Cloudflare Workers](https://workers.cloudflare.com), using the [OpenNext](https://opennext.js.org/cloudflare) adapter |
| Continuous integration | [GitHub Actions](.github/workflows/ci.yml): lint, typecheck and build |
| Code quality | ESLint, TypeScript compiler |
| Package manager | npm |
| Editor and AI pair programmer | VS Code with [Claude Code](https://claude.com/claude-code) |

## ⚙️ How an enquiry travels

```mermaid
flowchart LR
  A[Visitor fills in the form] --> B["/api/contact"]
  B --> C{Valid and not spam?}
  C -- No --> D[Error shown to visitor]
  C -- Yes --> E[Resend]
  E --> F[Owner's inbox]
```

## 🚀 Run it locally

Needs **Node.js 18.18+** (22 LTS recommended).

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |

## 🔧 Configuration

The site runs without any configuration. To override defaults, copy `.env.local.example` to `.env.local`.

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | **Required to send enquiries.** Keep it secret. |
| `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Change the recipient or sender |
| `NEXT_PUBLIC_SITE_URL` | Address used in the sitemap and share previews |
| `NEXT_PUBLIC_*` | Phone, WhatsApp, address, map and social links |

Without a verified domain, Resend delivers only to the address that owns the Resend account.

## ☁️ Deployment

Every merge into `main` deploys through Cloudflare Workers Builds.

| Setting | Value |
|---|---|
| Root directory | `/` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

Add `RESEND_API_KEY` under **Settings → Variables and secrets** as a **Secret**, and `NEXT_PUBLIC_*` values under **Settings → Builds**.

## 🗂️ Project structure

```
├─ public/images/      Site images
├─ src/
│  ├─ app/             Pages and the /api/contact route
│  ├─ components/      UI, including the animated production line
│  ├─ data/            Testimonials (section hidden while empty)
│  └─ lib/             Business details and form validation
├─ docs/               Plan and screenshots
└─ .github/workflows/  CI
```

## 📝 Still to do

- [ ] Replace the AI-generated placeholder images with real photos
- [ ] Add a founder photo and genuine client testimonials
- [ ] Confirm the headline figures in `src/lib/site.ts`
- [ ] Connect a custom domain

---

<div align="center">

**Sri Revathi Pollybags**, a subsidiary of Sri Revathi Enterprises · Chittoor, Andhra Pradesh

</div>

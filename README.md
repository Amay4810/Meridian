# Meridian Global Resources — Corporate Website

Production-ready light-theme corporate website for **Meridian Global Resources L.L.C-FZ** (Dubai, United Arab Emirates), built with Next.js (App Router), TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger, Lenis, Framer Motion, lucide-react, `cmdk`, `react-hook-form`, and `zod`.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables (optional for local preview)
cp .env.example .env.local

# 3. Start development server
npm run dev
```

Open `http://localhost:3000`.

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Next.js development server |
| `npm run typecheck` | Runs strict TypeScript validation (`tsc --noEmit`) |
| `npm run lint` | Runs ESLint (`next lint`) |
| `npm run build` | Creates production build |
| `npm run start` | Serves production build |

## Routes

- `/` — Home (hero with scroll-expanding media, trust strip, four sector cards, choose-your-path, scroll-filled statement & About, four-step pinned process sequence, market snapshot, latest news, global markets map, compliance preview, closing CTA)
- `/about` — About Meridian (overview, vision, mission, values, why work with Meridian, partner with us)
- `/commodities` — Our Markets & Commodities (sticky glass tabs, live search filter, two-column lists with `Enquire` deep links, verbatim disclaimer)
- `/market-indices-insights` — Market Indices & Insights (provider-backed dashboard or static editorial empty state, news & commentary templates, safeguards & governance)
- `/trading-capabilities` — Trading & Commercial Capabilities (pinned six-step scroll story)
- `/global-markets` — Global Markets & Operations (server-projected Natural Earth SVG world map highlighting verified locations only + text fallback)
- `/compliance` — Compliance, Due Diligence & Risk + Responsible Business
- `/contact` — Commercial Enquiry (three-step form with URL pre-fill, session draft persistence, validation, and `/api/enquiry` backend)
- `/privacy-policy` — Draft scaffolding pending legal review (`noindex`)
- `/terms-of-use` — Draft scaffolding pending legal review (`noindex`)

## Environment Variables

See `.env.example`. All verified contact details (`CONTACT_EMAIL`, `CONTACT_PHONE`) and `SITE_URL` are omitted from the live UI if left blank.

To preview the market dashboard layout in development only (never production):

```env
NEXT_PUBLIC_ENABLE_SAMPLE_MARKET_DATA=true
```

Sample fixtures are visibly watermarked **SAMPLE DATA**.

## Deployment

Deploy to Vercel, Netlify, or any Node.js hosting environment supporting Next.js App Router:

1. Set verified environment variables in your host dashboard (see `.env.example`).
2. Confirm `SITE_URL` is set so canonical URLs, `sitemap.xml`, `robots.txt`, and `Organization` JSON-LD include the live domain.
3. Configure `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL`, and `ENQUIRY_TO_EMAIL` so `/api/enquiry` delivers enquiries to a monitored corporate mailbox.
4. Run `npm run build` and `npm run start`.

## Documentation

See [`HANDOVER.md`](./HANDOVER.md) for assumptions, pre-launch items required from the business, the image replacement guide, CMS migration instructions, and the full compliance checklist.

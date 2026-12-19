# Meridian Global Resources — Developer & Launch Handover

This document records implementation assumptions, outstanding items required before public launch, image replacement steps, headless CMS migration guidance, and the compliance pre-launch checklist derived from `meridian-content.md`.

---

## 1. Assumptions Recorded

1. **Source of truth location**: The approved brief (`meridian-content.md`) resides at the repository root rather than `/docs/meridian-content.md`. It was kept in place unmodified and treated as the verbatim source of truth.
2. **Hero & headline casing**: Section 01 uses sentence case (`Global resources. Structured trade. Trusted execution.`). Section 01 was followed verbatim, while the first paragraph sits above the fold and paragraphs 2–3 form the scroll-filled company statement so zero approved copy is dropped while keeping above-the-fold clarity within five seconds.
3. **Why Work With Meridian & Partner With Us placement**: Placed on `/about` (in addition to the Home closing CTA and choose-your-path cards) so the Home page preserves the exact requested flow (`hero → trust strip → four sector cards → choose your path → about → pinned sequence → market snapshot → latest news → global markets → compliance → closing CTA → footer`) while retaining 100% of the approved copy verbatim.
4. **Navigation breakpoint**: To prevent line wrapping or cramped text across the eight primary nav links plus the wordmark and persistent `Commercial Enquiries` CTA, the full inline navigation bar displays from `1280px` (`xl:`) upward, while `360px–1279px` uses the full-screen frosted mobile/tablet menu drawer with staggered links alongside the visible `Search` and `Commercial Enquiries` actions.
5. **Imagery**: Six high-key daylight architectural images were generated for pre-launch preview (`hero-port-terminal.jpg`, `sector-fertilisers.jpg`, `sector-agriculture.jpg`, `sector-energy.jpg`, `about-logistics.jpg`, `capabilities-shipping.jpg`). Three slots (`sector-metals.svg`, `dubai-coast-trade.svg`, `compliance-inspection.svg`) use bespoke pale silver-blue geometric SVG placeholders because image-generation quota was exhausted during the build. Every asset is catalogued in `/content/images.json` with status `"replace with licensed photo"`.
6. **World map**: Generated server-side via `d3-geo` (`geoNaturalEarth1`) + `topojson-client` + `world-atlas/countries-110m.json` (`lib/world-map.ts`), shipping zero map-library JS to the client. Only Dubai HQ (`verified: true` in `/content/regions.ts`) is highlighted. Antarctica is omitted for clean framing.
7. **Market data & news**: Both ship empty (`[]`) with zero fabricated quotes, articles, or metrics. A development-only fixture provider exists strictly behind `NEXT_PUBLIC_ENABLE_SAMPLE_MARKET_DATA=true` and `NODE_ENV !== "production"`, visibly watermarked `SAMPLE DATA`.
8. **Enquiry backend**: `/api/enquiry` validates with Zod, enforces a honeypot field and basic in-memory IP rate limiting (5 requests / 10 min per IP), and integrates with the Resend HTTP API via environment variables. Without mail credentials configured, it returns HTTP `503` with a graceful user message. Attachment uploads remain disabled behind `NEXT_PUBLIC_ENABLE_ENQUIRY_ATTACHMENTS=false`.
9. **Cookie consent & analytics**: No analytics scripts are loaded. The consent banner stores user choice (`essential`, optional `analytics`) in `localStorage` and emits a `meridian:consent` window event so an approved analytics snippet can mount strictly after opt-in.
10. **Legal routes**: `/privacy-policy` and `/terms-of-use` render neutral structural outlines with visible `"Draft – pending legal review"` notices and `noindex, nofollow` robots metadata.

---

## 2. Items Required From You Before Launch

- **Verified domain (`SITE_URL`)**: Required for canonical tags, `sitemap.xml`, `robots.txt`, and `Organization` JSON-LD URL.
- **Verified contact details (`CONTACT_EMAIL`, `CONTACT_PHONE`)**: Intentionally omitted from the live UI until confirmed.
- **Registered legal entity details & jurisdictional wording**: Confirm `Meridian Global Resources L.L.C-FZ`, trade licence reference (if to be shown), and registered office address.
- **Licensed industrial photography**: Replace all 9 entries tracked in `/content/images.json`.
- **Market data provider agreement**: Confirm commercial licence, source attribution wording, API credentials, permitted display, update frequency, time zone, caching rules, and outage fallback before connecting a live `MarketDataProvider`.
- **Legal-reviewed Privacy Policy & Terms of Use**: Replace draft scaffolding on `/privacy-policy` and `/terms-of-use`, remove `noindex`, and update the form privacy notice/consent copy.
- **Confirmed commercial regions**: Update `verified: true` in `/content/regions.ts` only for regions with substantiated commercial activity. Do not mark offices, warehouses, ports, or vessels unless verified.
- **Confirmed commodity list & ore descriptors**: Verify all 34 listed products reflect active or intended commercial interest; supply specific ore descriptors under `Ores & Mineral Concentrates` only once confirmed.
- **Mail delivery credentials**: Provision Resend (or swap to SMTP with `nodemailer`), set `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL`, and `ENQUIRY_TO_EMAIL` pointing to a monitored corporate mailbox/CRM.
- **Shared rate limiter (recommended on serverless)**: Replace the in-memory `Map` in `app/api/enquiry/route.ts` with Upstash Redis or equivalent durable rate limiter before high-traffic deployment.
- **Weekly Market Brief mailing process** (optional): Keep `NEXT_PUBLIC_ENABLE_WEEKLY_BRIEF_SIGNUP=false` until a compliant mailing provider and opt-in flow are in place.
- **Attachment uploads** (optional): Keep `NEXT_PUBLIC_ENABLE_ENQUIRY_ATTACHMENTS=false` until backed by encrypted object storage (S3/R2) with MIME validation, size limits, and malware scanning.

---

## 3. Image Replacement Guide (`/content/images.json`)

Every visual asset used across the site is listed in `/content/images.json` with:
- `key` (lookup key used by `getImageByKey`)
- `filename` & `path` (file in `/public/images/`)
- `intendedUse` (exact page/component slot)
- `alt` (accessibility alt text)
- `aspectRatio` (`16:9` or `4:3`)
- `status` (`"replace with licensed photo"`)

### How to swap an image
1. Place the licensed high-key daylight photograph inside `/public/images/` (e.g. `sector-metals.jpg`).
2. Open `/content/images.json`, update `filename`, `path`, `alt` (accurately describing the new photograph), and update `status` / `notes` to record licence credit & expiry date.
3. For SVG placeholders replaced with raster `.jpg`/`.webp` photos, Next.js image optimization activates automatically (the `.endsWith(".svg")` unoptimized guard stops applying).
4. Verify aspect ratio and framing at `360px`, `768px`, and `1440px`.

---

## 4. Headless CMS Connection Plan

All content reads go through one typed abstraction: **`/lib/content.ts`**, validated by Zod schemas in **`/content/schemas.ts`**. Components never import raw JSON files directly.

### Recommended CMS
- **Sanity** (managed SaaS, strong editorial preview, structured schemas, built-in RBAC & workflow actions, image CDN) **or**
- **Payload CMS** (self-hosted TypeScript/Next.js native, Postgres/MongoDB, strong editorial roles & draft/publish versions, data residency control).

### Required Collections (matching `content/schemas.ts`)
1. `Commodities` — category, product name, short description, `visibilityStatus` (`published | draft | hidden`), optional internal note.
2. `Market Data` — benchmark, product, sector, region, value, change, unit, currency, delivery basis, source, timestamp, timezone, delay status (`indicative | delayed | real-time`), methodology link.
   - **Governance rule**: Do not permit CMS editors to type arbitrary prices into a public "live index" view unless source, timestamp, and update process are recorded. Prefer a server-side licensed feed implementing `MarketDataProvider` in `/lib/market-data/provider.ts`.
3. `News Articles` — headline, summary, body, publisher/source, canonical source URL, optional verified author, `publishedAt`, `updatedAt`, tags, image credit/rights, status.
4. `Meridian Insights` — title, summary, body, editor, `publishedAt`, `updatedAt`, `periodCovered`, commodity tags, references, source notes, status.
5. `Static Pages` — route, SEO title, SEO description, structured copy blocks, `noindex` flag.

### Role-Based Access & Approval Workflow
Configure minimum three roles before handover:
- **Contributor / Writer**: Create & edit drafts only. Cannot publish.
- **Compliance / Legal Reviewer**: Approve or request revisions on claims, disclaimers, sanctions/AML language, and market commentary.
- **Publisher / Admin**: Publish approved revisions, schedule/unpublish articles, manage user access. Enable MFA/SSO on all accounts and retain audit logs.

### Steps to Connect
1. Mirror schemas from `/content/schemas.ts` in Sanity/Payload.
2. Seed initial documents from `/content/*.json`.
3. Replace the internal reads inside `/lib/content.ts` (`getCommoditiesData`, `getPublishedNews`, `getPublishedInsights`, `getSiteCopy`, etc.) with async CMS SDK fetches validated through the existing Zod schemas, using Next.js `revalidateTag` / ISR webhooks.
4. Transfer CMS admin credentials strictly via a secure password manager / vault and conduct staff training on drafting, review, scheduling, unpublishing, and correction workflows.

---

## 5. Pre-Launch Checklist (from `meridian-content.md`)

- [ ] Legal company name, registered address, licence details, and jurisdictional wording confirmed.
- [ ] Only substantiated commercial markets/locations marked `verified: true` in `/content/regions.ts`.
- [ ] Verified `CONTACT_EMAIL`, `CONTACT_PHONE`, and `SITE_URL` set in production environment variables.
- [ ] Every listed commodity confirmed against active or intended business activity; `Ores & Mineral Concentrates` note resolved if needed.
- [ ] Zero unsupported claims (turnover, annual volumes, supplier counts, exclusive allocations, owned infrastructure, offices, certifications, awards, or rankings).
- [ ] No implication that Meridian owns, stores, ships, finances, inspects, or guarantees commodities unless factually accurate.
- [ ] Final copy reviewed by legal/compliance (especially AML, KYC, sanctions, responsible sourcing, and inspection statements).
- [ ] Privacy Policy & Terms of Use approved by counsel, draft notices removed, `noindex` removed, sitemap updated.
- [ ] Cookie consent connected to any optional analytics strictly post-consent.
- [ ] Enquiry form mail delivery tested end-to-end (valid submit, invalid validation, honeypot, rate limit, monitored mailbox routing).
- [ ] If Market Indices & Insights feed is enabled: provider licence, attribution, update frequency, benchmark definitions, time zone, delayed labels, caching, outage fallback, and correction process documented.
- [ ] All 9 assets in `/content/images.json` replaced with licensed photography and rights recorded.
- [ ] CMS access, MFA, role-based approval workflow, backups/recovery, and staff handover completed.
- [ ] Lighthouse audit verified on production URL (Performance, Accessibility, Best Practices, SEO) across desktop & mobile.
- [ ] Zero console errors and responsive layout verified across `360`, `768`, `1024`, `1440`, and `1920` px.

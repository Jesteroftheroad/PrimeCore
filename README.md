# PrimeCore Facility Services: website

Marketing and lead-generation site for **PRIMECORE Facility Services**, a commercial cleaning and janitorial company serving Metro Vancouver, BC.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4, Framer Motion, Lucide and Geist.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Deploying to Cloudflare Workers

The site deploys to Cloudflare Workers through the [OpenNext adapter](https://opennext.js.org/cloudflare), which keeps server features such as the `/api/quote` route. Configuration lives in `wrangler.jsonc` and `open-next.config.ts`.

```bash
npm run preview   # build and run locally in workerd (no account needed)
npm run deploy    # build and deploy (needs Cloudflare auth)
```

`npm run build` runs the OpenNext build (it calls `next build` via `npm run build:next`), so Cloudflare Workers Builds works with its defaults: build command `npm run build`, deploy command `npx wrangler deploy`.

```bash
```

Authentication: run `npx wrangler login`, or set `CLOUDFLARE_API_TOKEN` (and optionally `CLOUDFLARE_ACCOUNT_ID`). An API token created from the **Edit Cloudflare Workers** template is enough.

After the first deploy:
1. Set the quote delivery secret(s): `npx wrangler secret put QUOTE_WEBHOOK_URL` (or `RESEND_API_KEY` and `QUOTE_TO_EMAIL`).
2. Update `NEXT_PUBLIC_SITE_URL` in `wrangler.jsonc` to your workers.dev URL or custom domain, then deploy again.
3. Optionally attach a custom domain under Workers → your worker → Settings → Domains & Routes.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Homepage: hero, PrimeCore Standard, services, interactive Method timeline, industries, quality checklist concept, service-area map, final CTA |
| `/services` | All services |
| `/services/[slug]` | Six static service pages (scope, considerations, delivery method, related services) |
| `/industries` | Industry showcase with anchors (`#offices`, `#healthcare-dental`, …) |
| `/approach` | Standard, Method and Quality in depth |
| `/about` | Positioning, values, service area |
| `/contact` | Multi-step quote request (`?service=<slug>` preselects a service) |
| `/privacy`, `/terms` | Legal templates (have them reviewed by counsel) |

SEO: per-page metadata, canonical URLs, JSON-LD (`ProfessionalService`, `Service`), `sitemap.xml`, `robots.txt` and a generated Open Graph image. Set `NEXT_PUBLIC_SITE_URL` in production.

## Quote form integration

The form posts to `app/api/quote/route.ts`, which validates input on the server (shared rules in `lib/quote.ts`), applies a honeypot and basic rate limiting, then delivers to **one or both** of:

- `QUOTE_WEBHOOK_URL`: JSON POST to any endpoint (Zapier, Make, a CRM, a Slack workflow).
- `RESEND_API_KEY` + `QUOTE_TO_EMAIL` (+ optional `QUOTE_FROM_EMAIL`): notification email via [Resend](https://resend.com).

See `.env.example`. **If neither is configured, production submissions return 503** and the form shows the phone number, so leads are never silently dropped. In development the enquiry is only logged.

## Content and brand

- Contact details, navigation and service areas: `lib/site.ts`. The phone number is `250-608-7356` (`tel:+12506087356`) everywhere. No email address or street address is published.
- Services: `lib/services.ts`. Industries: `lib/industries.ts`. Method stages: `lib/method.ts`.
- Design tokens (palette, type scale, grid utilities): `app/globals.css`.

## Photography

No photography is bundled. Every image slot falls back to an original, code-drawn architectural visual (floor plans, isometric building, schematic map). To add real photos, see [`docs/PHOTOGRAPHY.md`](docs/PHOTOGRAPHY.md).

## Design notes

See [`docs/DESIGN.md`](docs/DESIGN.md) for the design analysis, design system and QA checklist.

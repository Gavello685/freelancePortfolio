# Hayden Kelly · freelance portfolio

Personal site and lead magnet. One visitor, one job: decide whether this person can actually build and ship the thing they need.

Live tools (not screenshots):

- [Site Health Check](/labs/health)
- [Scope Builder](/labs/scope)
- [Congressional Trade Tracker](/labs/trades)

Stack: Next.js App Router, TypeScript, Tailwind CSS. Hosted on Vercel, $0/month runtime.

---

## Launch checklist (blockers)

A public, SEO-indexed site that describes cleared work is not the same as a resume emailed to a recruiter. **Do not point a domain at this until the following are done.**

- [ ] Employer outside-employment policy reviewed
- [ ] Facility security officer sign-off on the public description of cleared work
- [ ] Final read of every page for anything that should not be indexed
- [ ] Contact email replaced in `src/content/site.ts` (use a domain mailbox, not Gmail or school mail)
- [ ] Headline approved (`TODO(hayden)` in DESIGN.md)
- [ ] Starting price set (`services.startingPrice`)
- [ ] City confirmed or kept off the site
- [ ] Headshot added (currently a typographic HK mark)
- [ ] Spider's Web metrics and source-repo URL
- [ ] Resume redaction sign-off (`src/content/resume.ts`)
- [ ] `PAGESPEED_API_KEY` set in Vercel so Site Health Check can run
- [ ] `NEXT_PUBLIC_SITE_URL` set to the production domain

Copy review notes live in `COPY.md`.

---

## Architecture

See `ARCHITECTURE.md` and `DESIGN.md` for the Phase 0 plan. Short version:

| Path | What it is |
|------|------------|
| `/` | Positioning, featured work, ship log, services, contact |
| `/work`, `/work/[slug]` | MDX case studies |
| `/labs/*` | Playable tools |
| `/about` | Bio |
| `/resume` | Client-facing HTML resume + PDF |
| `/services` | What I take on, how I work, starting price |
| `/api/health` | PageSpeed Insights proxy (key stays server-side) |

There is no blog, no CMS, no database, no auth, no contact form. Email is assembled in JS on mount, with a `noscript` fallback.

### Content

Case studies are `content/work/*.mdx`. Front matter drives `/work`, featured cards, and the ship log. Adding a file is the only step required for a new case study and log entry.

### Labs

**Site Health Check.** `POST /api/health` with `{ url }`. Normalizes to the origin, rate-limits by IP (in-memory, 5/hour), caches PSI by fetch revalidate 24h, translates Lighthouse into Fix now / Worth fixing / Fine. Mailto prefills domain and score.

**Scope Builder.** Fully client-side. Draft in `sessionStorage`. PDF via `@react-pdf/renderer`.

**Congressional Trade Tracker.** Build-time ingest (`npm run ingest:trades`) into `public/data/trades.json`. The house-stock-watcher S3 dump is currently 403, so the snapshot joins three public compilations (see the lab methodology). Filter state is the URL. The list is virtualized.

### Resume

`src/content/resume.ts` is the only source. HTML and PDF both render from it. Agency customers are role-level. No phone. No city until confirmed. Clearance is the phrase "Top Secret clearance" and nothing else.

---

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Optional:

```bash
npm run ingest:trades   # refresh STOCK Act snapshot
PAGESPEED_API_KEY=...   # required for a live health check
```

```bash
npm run build
npm run start
```

## Deploy

Connect this GitHub repo to Vercel (free tier). Set:

- `NEXT_PUBLIC_SITE_URL`
- `PAGESPEED_API_KEY` (Google Cloud, PageSpeed Insights API)
- `CRON_SECRET` (optional; the weekly cron currently reports snapshot metadata, because the JSON is a committed file)

Attach the domain in Vercel. Then replace `site.email` with the domain mailbox.

## Dependencies beyond the obvious

| Package | Why |
|---------|-----|
| `next-mdx-remote` | Case studies |
| `gray-matter` | Front matter for the index |
| `@react-pdf/renderer` | Resume PDF and Scope Builder |
| `@tanstack/react-virtual` | Trade list |
| `@vercel/analytics` | Cookieless, named in the spec |
| `zod` | Health-check request validation |

No component library. No animation library. No cookies, so no cookie banner.

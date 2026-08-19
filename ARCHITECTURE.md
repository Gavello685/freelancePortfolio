# Architecture

Written before any component code. This is the map for Phases 1 through 4. If a later phase wants to add a database, a CMS, auth, a blog, or a paid API, the answer is no.

## Stack

- Next.js App Router, TypeScript, Tailwind CSS v4 or v3 (whichever `create-next-app` pins; tokens come from `DESIGN.md` either way)
- Hosting: Vercel free tier
- Runtime cost: $0/month
- Content: MDX files committed to the repo
- Node 22

### Dependencies, and why each one exists

Allowed by the brief without extra justification: `next`, `react`, `react-dom`, `tailwindcss`, `next-mdx-remote`, `lucide-react`, plus one PDF library.

| Package | Why it is here |
|---------|----------------|
| `next-mdx-remote` | Case studies and the ship log. Adding a new `.mdx` file creates both, with zero other code changes. |
| `gray-matter` | Front matter parsing for the content index. Small, boring, one job. |
| `lucide-react` | Icons (external-link, copy, filters). Used in more than three places. |
| `@react-pdf/renderer` | Lab 2. Real typography, page wrapping, signature block. Chosen over `jspdf` (manual layout, easy to ship an ugly PDF) and `pdf-lib` (too low-level for a form-driven document). |
| `@tanstack/react-virtual` | Lab 3. Tens of thousands of rows, filtered instantly, list virtualized. Justified: the brief requires it and rolling our own would be worse. |
| `@vercel/analytics` | Cookieless, free tier, named in the brief. No cookie banner because we set no cookies. |
| `zod` | Shared validation for the health-check URL and the scope-builder document. Tiny, used in two labs plus the route handler. Flagged: not on the default list; cheaper than hand-rolling URL and form schemas in three files. |

Not added: component libraries, animation libraries, databases, auth, CMS, i18n, MDX blogs, Redis, Edge Config (the in-memory rate limiter is enough to protect PSI quota).

## Routes

| Path | Kind | Data |
|------|------|------|
| `/` | Static | MDX index + site copy |
| `/work` | Static | All case studies |
| `/work/[slug]` | Static, `generateStaticParams` | One MDX file |
| `/labs` | Static | Lab registry (code, not MDX) |
| `/labs/health` | Static shell, client tool | PSI via `/api/health` |
| `/labs/scope` | Fully client | `sessionStorage` only |
| `/labs/trades` | Static + client filter | Build-time JSON |
| `/about` | Static | Site copy |
| `/resume` | Static HTML + PDF download | Same typed resume module |
| `/services` | Static | Site copy |
| `/api/health` | Route handler | PageSpeed Insights, cached 24h |
| `/api/revalidate/trades` | Route handler, cron | Rebuilds trade data |
| `/opengraph-image` | `next/og` | Shared template |
| `/sitemap.xml` | Generated | App Router `sitemap.ts` |
| `/robots.txt` | Generated | App Router `robots.ts` |

No `/blog`. No `/contact` form. Contact is a `mailto` from every surface.

404 and `error.tsx` are designed pages, not the Next default.

## Content model

One folder: `content/work/*.mdx`.

Front matter (required):

```yaml
title: string
slug: string                    # filename wins if they disagree; keep them identical
summary: string                 # under 20 words
stack: string[]
liveUrl: string                 # always present
sourceUrl: string               # always present
featured: boolean
shipped: string | null          # ISO date. null + TODO(hayden) is allowed
order: number                   # featured sort; Spider's Web is 1
ogTitle: string                 # short, for OG image
```

Body uses a fixed MDX structure, enforced by convention and a small set of components (`Problem`, `Built`, `Decisions`, `Change`, `Outcome`). The eight sections from the brief, in order:

1. One line summary (front matter `summary`, also rendered under the title)
2. Stack (front matter)
3. Links (front matter)
4. The problem
5. What I built
6. Key technical decisions (`chose X over Y because Z`)
7. What I'd change
8. Outcome

The ship log is not a second content source. `getShipLog()` reads the same front matter, drops entries with `shipped: null`, sorts descending by date. Adding a case study with a `shipped` date is the only step required for a log entry.

Labs also get a case study in this folder. The live tool lives under `/labs/[tool]`. The case study lives under `/work/[slug]`. They point at each other.

Site-wide copy (name, headline, email parts, nav, services, resume) lives in `src/content/site.ts` and `src/content/resume.ts`. Not MDX. Those pages are not editorial documents; they are typed so a missing `TODO(hayden)` is obvious in review.

## Data flow

### Site Health Check (Lab 1)

```
browser  --POST {url}-->  /api/health
                            | validate + normalize URL
                            | rate limit by IP (in-memory, per instance)
                            | cache key = registrable domain, 24h
                            | PageSpeed Insights API (key stays server-side)
                            v
                         translator  -->  { scores, buckets, business copy }
browser  <--- JSON -----/
```

- `PAGESPEED_API_KEY` is a server env var. Never `NEXT_PUBLIC_`.
- Cache: `unstable_cache` / fetch `revalidate: 86400`, keyed by domain plus strategy (`mobile` is the one that matters for the report; desktop is skipped to save quota).
- Rate limit: 5 requests per IP per hour, Map in module scope. This is per lambda instance, which is the point: stop a single visitor from burning the quota, not to build a distributed counter. No Redis.
- Failures map to specific copy, not a generic 500:
  - invalid URL
  - host does not resolve / not http(s)
  - PSI cannot fetch the origin (bot wall, timeout)
  - quota / 429 from Google
  - key missing in this environment (dev-friendly message)
- CTA: `mailto` with subject `Site health: {domain} ({score})` and a body that lists the Fix-now items.

The homepage hero mounts the same form component, compact. Submit goes to `/labs/health?url=...` so the report is a shareable URL.

### Scope Builder (Lab 2)

All client. No route handler.

```
form state  -->  sessionStorage (key: scope-builder-draft)
            -->  live preview (right column / below on mobile)
            -->  @react-pdf/renderer  -->  blob download
```

Project types, deliverable catalogs, and exclusion clauses are typed modules in `src/lib/scope/catalog.ts`. They are the product. Do not fetch them.

### Congressional Trade Tracker (Lab 3)

Build-time ingest, client-side filter.

```
scripts/ingest-trades.ts
    |  House:  house-stock-watcher public JSON (S3)
    |  Senate: senate-stock-watcher public JSON
    |  Members: unitedstates/congress-legislators (party, chamber, bioguide)
    |  normalize, drop unusable rows, compact field names
    v
src/data/trades.json          <-- committed snapshot, so a failed fetch cannot ship empty
src/data/trades-meta.json     <-- generatedAt, source URLs, row counts, methodology hash
```

At request time the JSON is imported by the client bundle (or fetched once from `/data/trades.json` if the bundle would exceed a sensible size; decide at ingest time, threshold ~1.5 MB gzipped). Filters run in memory. The list is virtualized. Filter state is the URL search params (`member`, `chamber`, `party`, `ticker`, `from`, `to`, `band`) so a view is deep-linkable.

Weekly refresh: `vercel.json` cron hits `/api/revalidate/trades`, which re-runs ingest if a `CRON_SECRET` matches and then `revalidatePath('/labs/trades')`. If ingest cannot parse cleanly, keep the last committed snapshot and surface a "data as of {date}" notice. Do not ship a broken explorer.

**Fallback, decided in this doc so Phase 3 does not stall:** if both watcher datasets are unreachable or too dirty to normalize, swap Lab 3 for a **Federal Register recent-rules explorer** (build-time fetch of the Federal Register API, also public, also $0, comparable filtering and virtualization). Tell Hayden in the PR. Do not invent a third idea mid-build.

**What actually shipped:** the house-stock-watcher S3 JSON is HTTP 403 (August 2026). Lab 3 ships as a Congressional Trade Tracker using three public compilations (kadoa monitor for recent House+Senate, capitol-gains for historical House PTRs, senate-stock-watcher for historical Senate). Coverage gaps are documented on the lab page. Federal Register fallback was not needed.

Presentation rules, enforced in copy and UI:

- Neutral. No "insider trading" language, no implied wrongdoing.
- Every row links to the source PTR filing.
- Methodology note is on the page: disclosures are value *ranges*, not exact amounts; reporting lags the trade, often by weeks.

## Contact

Single address, assembled in `EmailLink` on mount from `localPart` + `domain` in `src/content/site.ts`. `<noscript>` renders `localPart [at] domain` as readable text.

`TODO(hayden): public contact email.` Until a domain address exists, the config will hold a clearly marked placeholder. Do not publish a Gmail or a school address as the primary CTA. Recommend `hello@yourdomain.com` once the Vercel domain is live.

Every `mailto` gets a subject that names the surface:

| Surface | Subject |
|---------|---------|
| Header / footer | `Project inquiry` |
| Homepage hero | `Project inquiry from haydenkelly.dev` |
| Services | `Services: {specialty or 'general'}` |
| Health report | `Site health: {domain} ({score})` |
| Scope builder | `Statement of work: {project type}` |
| Trades | `Project inquiry (Trade Tracker)` |
| Resume | `Resume inquiry` |

No form. No newsletter. No chat. No cookies, so no cookie banner.

## Resume, two artifacts, one source

`src/content/resume.ts` is the source of truth. `/resume` renders it as HTML. The PDF download is generated from the same module with `@react-pdf/renderer` (the same library as Lab 2, so the extra PDF dep is used in two places).

Redaction rules (from the brief, not optional):

- No phone number.
- No city until `TODO(hayden)` is resolved. The source resume says Huntsville, AL; other context suggests northern Virginia. Do not guess. Omit.
- Employer names stay. Agency customers and end clients become role-level descriptions ("federal law enforcement customer", "national laboratory", "county public safety agency").
- Clearance: the words "Top Secret clearance" and nothing about programs, locations, or systems.
- Drop operational detail about access control, patching cadence, and who could reach what.
- Translate every bullet into a capability a shop owner recognizes.
- The Spider's Web goes near the top. It is missing from the federal resume and it is the item freelance clients care about.

## SEO and metadata

- `generateMetadata` on every route. Unique title and description. Title pattern: `{Page} · Hayden Kelly`.
- OG image: one `next/og` template, page title plus the recommended headline, `paper` background, Sora / Plex. Built at build time for static routes.
- `sitemap.ts` emits every static path including each `/work/[slug]` and `/labs/[tool]`.
- `robots.ts` allows all, points at the sitemap.
- JSON-LD:
  - `Person` on `/about`
  - `SoftwareApplication` on each lab
  - `BreadcrumbList` on `/work/[slug]` and `/labs/[tool]`
- Canonical URL from `site.url` (`TODO(hayden)` until the domain is attached). Use a Vercel preview URL as the fallback so OG tags are still absolute.

## Images

- `next/image`, AVIF + WebP.
- Headshot: `TODO(hayden)`. Until then, a typographic HK monogram (inline SVG, no raster placeholder of a fake person).
- Explicit width/height everywhere. No layout shift from chrome.

## Environment

| Name | Where | Required in prod |
|------|-------|------------------|
| `PAGESPEED_API_KEY` | server | Yes, for Lab 1 to be useful. Site still deploys without it; the tool explains the miss. |
| `CRON_SECRET` | server | For the weekly trades ingest. |
| `NEXT_PUBLIC_SITE_URL` | public | Canonical / OG. |

No other secrets. No database URLs.

## Folder map

```
content/work/*.mdx          case studies (the only editorial collection)
scripts/ingest-trades.ts
src/app/...                 routes as in the table above
src/components/             chrome, ship log, email, labs UI
src/content/site.ts         name, headline, email parts, nav, services
src/content/resume.ts       redacted client-facing resume
src/lib/mdx.ts              index + getBySlug + getShipLog
src/lib/health/             PSI proxy helpers + translator
src/lib/scope/              catalogs + PDF document
src/lib/trades/             types, filter, bands
src/data/trades.json        committed snapshot
```

## Phase acceptance (how we know to move on)

- **Phase 0:** this file and `DESIGN.md` committed. No components.
- **Phase 1:** `/`, `/about`, `/resume`, `/services` exist, tokens match `DESIGN.md`, email works with noscript fallback, keyboard nav, Lighthouse 95+ on those routes. Deployed to Vercel if credentials exist; otherwise the project is Vercel-ready (`vercel.json`, README deploy steps).
- **Phase 2:** a new MDX file appears in `/work`, `/work/[slug]`, and the ship log with no other code changes. Spider's Web case study written.
- **Phase 3:** each lab ships complete (mobile, every error state, case study, homepage link) before the next lab starts.
- **Phase 4:** metadata, OG, JSON-LD, analytics, README, Lighthouse on every route, launch checklist at the top of the README.

## Launch blockers (do not treat as build blockers)

A public, SEO-indexed site that describes cleared work is not the same as a resume emailed to a recruiter.

1. Employer outside-employment policy reviewed.
2. Facility security officer sign-off on the public description of cleared work.
3. Final read of every page for anything that should not be indexed.
4. Hayden's outstanding copy items (`TODO(hayden)` in code): email, city, headline, headshot, Spider's Web metrics, testimonials, starting price, resume redaction sign-off, LinkedIn URL.

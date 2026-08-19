# Design plan

Written before any component code. This is Pass 1 (the plan) plus Pass 2 (the self-critique). Tokens in this file are the source of truth for Tailwind in Phase 1.

## Job in 30 seconds

A stranger lands here from a cold email or a Fiverr link. They need to decide whether to hand a solo engineer admin access to their site, payments, and customer data. The page has to prove two things without chest-beating: this person ships complete products alone, and he comes from systems that are not allowed to fail.

The site itself is the proof. Everything they can click is a working product.

## Headline

**Recommended:** "Cleared federal engineer. Independent product builder. Same person, same standards."

`TODO(hayden): approve this headline, or pick one of the other two candidates.`

**Why this one.** The trust decision happens before the technical one. Leading with clearance puts the strongest signal above the fold. The second clause is the solo-ship claim. The third clause is the whole pitch: it is the same person, held to the same standard. It is matter of fact, not a slogan.

**Not recommended without edits:**

- "I build complete products solo. My day job is cloud infrastructure that isn't allowed to go down." True, but it leads with the claim every freelancer makes.
- "Small business software, built to federal standards." Reads like a compliance certification he does not hold. Too easy to over-promise.

Until approved, the recommended line is what ships, marked in copy as pending approval.

---

## Color

Six named values. Cool daylight, not cream, not near-black.

| Token     | Hex       | Role                                      | Why this, specifically |
|-----------|-----------|-------------------------------------------|------------------------|
| `paper`   | `#F2F5F8` | Page background                           | A well-lit operations floor. Cool gray-blue, not the `#F4F1EA` cream cluster. |
| `surface` | `#FFFFFF` | Cards, the live tool, the resume          | The work sits on a brighter plane than the page. Quiet lift, no shadow theater. |
| `ink`     | `#17324D` | Body text, headings, chrome               | Deep marine, not fashion-black. Reads as records and infrastructure, not a theme toggle. |
| `muted`   | `#4E6274` | Secondary text, captions, chips           | Recalibrated to clear WCAG AA (4.5:1+) on both `paper` and `surface`. |
| `signal`  | `#0E7C7B` | Live indicators, links, primary buttons   | A teal "system is live" light. Not acid green, not vermilion, not terracotta. |
| `ochre`   | `#B45309` | Ship-log dates, "Fix now", attention      | Warm on purpose, used rarely. Distinct from the `#D97757` terracotta default. |

Derived, not named as tokens: hairlines are `ink` at 12% (`#17324D1F`). Focus rings are `signal` at 2px offset. "Fine" / passing scores reuse `signal`. "Worth fixing" reuses `ochre` at reduced weight, never a third accent.

No dark mode. Doing it properly means a second pass on every lab surface, every PDF-adjacent preview, and every chart. A half toggle would undercut the "this is a finished product" claim. Light only.

---

## Type

Self-hosted through `next/font/google`. No render-blocking external requests. Three faces, paired on purpose.

| Role    | Face                     | Weights | Where it shows |
|---------|--------------------------|---------|----------------|
| Display | **Sora**                 | 600, 700 | Name, page titles, the email in the contact block |
| Body    | **Atkinson Hyperlegible** | 400, 700 | Everything a human reads. Paragraphs, nav, forms, case studies. |
| Mono    | **IBM Plex Mono**        | 400, 500 | Dates, scores, tickers, stack chips, ship-log timestamps, code |

**Why this pairing.** Atkinson Hyperlegible was drawn so letterforms stay distinct under bad conditions. That is a values choice, not a vibe choice, and it is the right body face for a site whose lead magnet is an accessibility and speed report. Sora is geometric and a little wide, so the name has presence without dropping a high-contrast serif on a cream page (the default this brief forbids). Plex Mono is the instrument-panel face: dates and scores should look measured, not decorative.

Scale (px / line-height), mobile first:

- Display / name: 40 / 1.1, desktop 64 / 1.05
- Page title: 32 / 1.15, desktop 44 / 1.1
- Section: 22 / 1.25
- Body: 18 / 1.55
- Small / chips / ship-log meta: 14 / 1.4
- Micro (captions, legal): 13 / 1.4, only where AA still holds

Body never goes below 18 on paragraphs. Display is reserved for the name, the contact email, and page titles. If a section heading wants to shout, it is wrong; the ship log and the live tool do the shouting.

---

## Layout

Max content width: 72rem. Body column inside that: 42rem for prose (about, case studies, services). Full width for the labs and the featured grid.

Radius: 10px on cards and inputs. Not zero (broadsheet tell), not 24px (SaaS tell).

Spacing rhythm: 8px base. Section padding 64px mobile / 96px desktop. No full-bleed gradients. No hero numbers.

### Homepage wireframe

```
+------------------------------------------------------------------+
|  HK    Work   Labs   Services   About   Resume          Email    |
+------------------------------------------------------------------+
|                                                                  |
|  HAYDEN KELLY                                                    |
|  Cleared federal engineer. Independent product builder.          |
|  Same person, same standards.                                    |
|                                                                  |
|  [ Email me ]                                                    |
|                                                                  |
|  +------------------------------------------------------------+  |
|  |  SITE HEALTH CHECK                     live, in the page   |  |
|  |  yoursite.com                         [ Run the check ]    |  |
|  |  A 20-second report card on speed, mobile, SEO, a11y.      |  |
|  +------------------------------------------------------------+  |
|                                                                  |
+------------------------------------------------------------------+
|  4 yrs federal  |  Top Secret  |  Cloud infra  |  Degree in      |
|  contracts      |  clearance   |  (day job)    |  progress       |
+------------------------------------------------------------------+
|  FEATURED WORK                                                   |
|  +------------------+ +------------------+ +------------------+  |
|  | Spider's Web     | | Site Health      | | Scope Builder    |  |
|  | one line         | | one line         | | one line         |  |
|  | [chips]          | | [chips]          | | [chips]          |  |
|  | Live  Source     | | Live  Source     | | Live  Source     |  |
|  +------------------+ +--------+---------+ +------------------+  |
|                       | Trades  |                                |
|                       +---------+                                |
+------------------------------------------------------------------+
|  SHIP LOG                              <-- the signature         |
|  |  19 Aug 2026   Site Health Check                              |
|  |  19 Aug 2026   Scope Builder                                  |
|  |  19 Aug 2026   Trade Tracker                                  |
|  o  TODO(date)    The Spider's Web                               |
+------------------------------------------------------------------+
|  SERVICES          complete products, then the rest              |
|  Projects start at $TODO(hayden)                                 |
+------------------------------------------------------------------+
|  ABOUT   two sentences + monogram (headshot TODO)   [ More ]     |
+------------------------------------------------------------------+
|  hkelly...           GitHub    LinkedIn                          |
|  (email, large)                                                  |
+------------------------------------------------------------------+
```

### Case study wireframe

```
+------------------------------------------------------------------+
|  Work  /  The Spider's Web                                       |
+------------------------------------------------------------------+
|  TITLE                                                           |
|  One line summary, under 20 words.                               |
|  [ Live demo ]  [ Source ]                                       |
|  Next.js  TypeScript  Stripe  ...                                |
|                                                                  |
|  The problem        (prose column, 42rem)                        |
|  What I built                                                    |
|  Key technical decisions   chose X over Y because Z              |
|  What I'd change             a real mistake                      |
|  Outcome                     metrics or TODO(hayden)             |
+------------------------------------------------------------------+
```

Labs get a different frame: short intro, the tool is the page, methodology / caveats in a footer region. No marketing hero on a tool page.

---

## Signature

**The ship log.** A dated vertical timeline of things actually shipped, most recent first, generated from case-study MDX front matter. No hand-maintained parallel list.

Why this is the signature, not a flourish:

- The positioning is "ships complete products." Dates are the only honest proof of that claim.
- Numbered or dated markers are justified only when order carries information. Here it does.
- It is generated from the same files that drive `/work`, so the log cannot drift from the work.

Restraint around it: quiet type, `ochre` dates in Plex Mono, a single `signal` spine. No animated counters, no gradient numerals, no "stats" row pretending to be this.

The hero is allowed one other live thing: a working miniature of Site Health Check, interactive on first paint. That is product, not illustration. It is not the signature. The signature is the log, because it is the thing you remember after you leave.

---

## Motion

Almost none. What exists must respect `prefers-reduced-motion`.

Allowed:

- `:focus-visible` rings.
- Instant filter updates in the trade tracker (no transition on the list).
- A 150ms color change on buttons, disabled when reduced-motion is on.

Forbidden: page-load fades, number tickers, parallax, scroll-jacking, hero canvas animation.

---

## Pass 2: critique against the brief

The first draft of this plan was a dark navy page, a single bright accent, Inter, and a big "04" years counter in the hero. That is default #2 with a stats widget glued on. It was thrown out.

What changed after the critique:

1. **Light, not dark.** Dark plus one accent is the current AI-portfolio cluster. Daylight ops is rarer and closer to the actual job (people read this on a phone between meetings).
2. **No hero metric.** "Four years" belongs in the quiet credibility strip, set small, not as a gradient numeral.
3. **Body face is Atkinson, not Inter or a display serif.** Inter is the invisible default. A high-contrast serif on warm paper is default #1. Atkinson is a specific choice that matches the lead magnet.
4. **Teal signal, ochre only for dates and "fix now."** Two-color discipline so the ship log can be the thing that is remembered.
5. **Live tool in the hero instead of a diagram.** The brief asked for something from the actual work, running. A stock illustration of "cloud plus product" would have been the template answer.

What was considered and rejected:

- Broadsheet / hairline / zero radius. Forbidden default #3, and it fights the live-tool surfaces.
- Embedding the trade tracker in the hero. It is the most impressive engineering, but it is not the lead magnet. A stranger with a business site should type their URL, not inspect congressional filings.
- A custom illustrated headshot placeholder. Too much personality in the chrome. A typographic HK monogram is quieter until the real photo lands.

If this still reads like "any competent developer portfolio" after Phase 1, the fix is not more decoration. The fix is to make the health-check miniature and the ship log denser and more specific.

---

## Component inventory (no code yet)

Phase 1: `SiteHeader`, `SiteFooter`, `EmailLink` (JS-assembled address, `noscript` fallback, per-surface subject lines), `CredibilityStrip`, `Prose`.

Phase 2: `ShipLog` (reads MDX front matter), `WorkCard`, `CaseStudyLayout`, MDX components for the eight-section template.

Phase 3: `HealthCheckForm` (also the hero miniature), `HealthReport`, `ScopeBuilder` (form + live preview + PDF), `TradeExplorer` (filters, virtualized list, leaderboard, timeline).

Phase 4: OG image template, JSON-LD helpers, 404 / error views (designed, not default).

---

## Accessibility notes that affect design

- Visible focus on every interactive element (`signal` ring, 2px, 2px offset).
- Contrast: `muted` on `paper` was the risk. `#4E6274` on `#F2F5F8` is the floor. Do not lighten `muted` later to "soften" the UI.
- Ship-log spine is decorative. Dates are in the DOM as text, not color alone.
- Form errors are text, not color alone. Health-check buckets (Fix now / Worth fixing / Fine) use label words plus color.
- Hit targets 44px on nav and the email CTA.
- Keyboard: skip link, landmark nav, labs fully operable without a pointer (filter controls included).

# Copy review

Notes for Hayden. Not customer-facing. The public pages still contain
`TODO(hayden)` markers where a number or a fact is missing.

## Headline

Ships as: "Cleared federal engineer. Independent product builder. Same person, same standards."

Leads with clearance because the trust decision happens before the technical one. The other two candidates are in the spec and in DESIGN.md. Approve, or send the replacement sentence.

## Starting price

Services page currently prints `Projects start at $TODO(hayden).`

Four years of professional engineering plus a Top Secret clearance supports a materially higher floor than a typical Fiverr rate. Pricing at the bottom of the market undercuts the credibility the rest of the page is building. Put the number in `src/content/site.ts` (`services.startingPrice`).

## Email

`src/content/site.ts` currently assembles `hello@haydenkelly.dev`. That mailbox is a placeholder so the mailto wiring is real. Recommend a domain address once the Vercel domain is attached. Do not publish a Gmail or a school address as the primary CTA.

## Resume redactions

The HTML resume and the PDF come from `src/content/resume.ts`. Agency customers are role-level ("federal law enforcement customer", "national laboratory", "county public safety agency"). Phone and city are omitted. Clearance is the two-word phrase only.

Sign off on that line before indexing. FSO and outside-employment policy are launch blockers.

## Metrics

No user counts, revenue, or testimonials are on the site. Spider's Web is described as live, free-plus-Pro at $10/month, because that is on the public product page. Everything else waits on you.

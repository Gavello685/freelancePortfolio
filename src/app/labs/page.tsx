import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Labs",
  description:
    "Interactive tools: Site Health Check, Scope Builder, and Congressional Trade Tracker. Each one is playable.",
  path: "/labs",
});

const labs = [
  {
    href: "/labs/health",
    title: "Site Health Check",
    body: "Paste a URL. Get a business-language report on speed, mobile, SEO, and accessibility.",
  },
  {
    href: "/labs/scope",
    title: "Scope Builder",
    body: "Assemble a statement of work, including the exclusions that prevent scope creep, and export a PDF.",
  },
  {
    href: "/labs/trades",
    title: "Congressional Trade Tracker",
    body: "Filter STOCK Act disclosures by member, ticker, party, and size. Neutral presentation, source filings linked.",
  },
];

export default function LabsIndexPage() {
  return (
    <main id="main" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-[44px]">
        Labs
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        Tools, not toys. Each one is finished enough to use on a real job.
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {labs.map((lab) => (
          <li
            key={lab.href}
            className="rounded-[10px] border border-ink/10 bg-surface p-6"
          >
            <h2 className="font-display text-lg font-semibold">
              <a href={lab.href} className="hover:text-signal">
                {lab.title}
              </a>
            </h2>
            <p className="mt-2 text-base text-muted">{lab.body}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

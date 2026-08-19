import type { Metadata } from "next";
import { TradeExplorer } from "@/components/trades/TradeExplorer";
import meta from "@/data/trades-meta.json";
import { pageMetadata } from "@/lib/metadata";
import { getSiteUrl } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Congressional Trade Tracker",
  description:
    "Explore public STOCK Act periodic transaction reports. Filter by member, chamber, party, ticker, date, and size band. Neutral, sourced, no editorializing.",
  path: "/labs/trades",
});

export default function TradesLabPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Congressional Trade Tracker",
    applicationCategory: "ReferenceApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    url: `${getSiteUrl()}/labs/trades`,
    description:
      "A client-side explorer for public U.S. congressional STOCK Act disclosures.",
  };
  return (
    <main id="main" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <p className="font-mono text-sm text-signal">Lab</p>
      <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-[44px]">
        Congressional Trade Tracker
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Public periodic transaction reports filed under the STOCK Act. This
        page reports what was disclosed. It does not infer motive, legality, or
        performance.
      </p>
      <p className="mt-3 font-mono text-sm text-muted">
        {meta.rowCount.toLocaleString()} rows · {meta.dateMin} to {meta.dateMax}{" "}
        · snapshot {meta.generatedAt.slice(0, 10)}
      </p>
      <section className="prose-site mt-10">
        <h2>Methodology</h2>
        <p>
          Members of Congress must disclose certain securities transactions
          under the STOCK Act. Those filings report a <strong>value range</strong>,
          not an exact dollar amount, and they often arrive weeks after the
          trade. A late filing is still just a filing. Nothing on this page is
          an allegation of insider trading or any other wrongdoing.
        </p>
        <p>
          The snapshot is built at ingest time from public sources: recent
          House and Senate PTRs compiled by{" "}
          <a href="https://github.com/kadoa-org/congress-trading-monitor">
            congress-trading-monitor
          </a>
          , historical House line items from{" "}
          <a href="https://github.com/sourcesync/capitol-gains">capitol-gains</a>
          , and historical Senate eFD-derived rows from{" "}
          <a href="https://github.com/timothycarambat/senate-stock-watcher-data">
            senate-stock-watcher-data
          </a>
          . Party is joined where possible from the unitedstates/congress-legislators
          dataset. House PDF links point at the Clerk of the House PTR archive.
          Senate links point at the official eFD viewer when the source included
          one.
        </p>
        <p>
          Coverage is uneven. Senate historical rows largely stop around 2020.
          House historical rows run through mid-2024. Recent months come from
          the monitor feed and include both chambers. If a ticker is missing,
          the filer reported an asset without a symbol. Refresh the snapshot
          with <code>npm run ingest:trades</code> and a new deploy.
        </p>
      </section>
      <div className="mt-10 min-h-[1200px]">
        <TradeExplorer />
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import { HealthCheck } from "@/components/health/HealthCheck";
import { pageMetadata } from "@/lib/metadata";
import { getSiteUrl } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Site Health Check",
  description:
    "Paste a business website URL. Get a plain-English report card on speed, mobile, SEO, and accessibility. Then email me if you want it fixed.",
  path: "/labs/health",
});

function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Site Health Check",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    url: `${getSiteUrl()}/labs/health`,
    description:
      "A free site health report that translates Lighthouse metrics into business consequences.",
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Labs",
        item: `${getSiteUrl()}/labs`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Site Health Check",
        item: `${getSiteUrl()}/labs/health`,
      },
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }}
      />
    </>
  );
}

export default async function HealthLabPage({
  searchParams,
}: {
  searchParams: Promise<{ url?: string }>;
}) {
  const { url } = await searchParams;
  return (
    <main id="main" className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <JsonLd />
      <p className="font-mono text-sm text-signal">Lab</p>
      <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-[44px]">
        Site Health Check
      </h1>
      <p className="mt-4 text-lg text-muted">
        Paste a business URL. I will load it the way Google loads it on a phone,
        then translate the result into what it means for a customer who has
        three seconds of patience.
      </p>
      <div className="mt-10 rounded-[10px] border border-ink/10 bg-surface p-6">
        <HealthCheck initialUrl={url ?? ""} />
      </div>
      <p className="mt-8 text-sm text-muted">
        Powered by the Google PageSpeed Insights API. Results are cached by
        domain for 24 hours. This is not a full accessibility audit or a legal
        opinion. It is a fast, honest first pass.
      </p>
    </main>
  );
}

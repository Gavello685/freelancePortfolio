import type { Metadata } from "next";
import { ScopeBuilder } from "@/components/scope/ScopeBuilder";
import { pageMetadata } from "@/lib/metadata";
import { getSiteUrl } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Scope Builder",
  description:
    "Assemble a professional statement of work, including the exclusions that prevent scope creep, and export a PDF. Runs entirely in your browser.",
  path: "/labs/scope",
});

export default function ScopeLabPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Scope Builder",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    url: `${getSiteUrl()}/labs/scope`,
    description:
      "Client-side statement of work builder with curated exclusions and PDF export.",
  };
  return (
    <main id="main" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <p className="font-mono text-sm text-signal">Lab</p>
      <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-[44px]">
        Scope Builder
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Pick a project type, toggle what is in, keep the exclusions that save
        the job, and export a statement of work you could actually send. The
        draft stays in this browser tab.
      </p>
      <div className="mt-10">
        <ScopeBuilder />
      </div>
    </main>
  );
}

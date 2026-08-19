import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description:
    "Case studies: a live TTRPG product, a site health check, a statement-of-work builder, and a congressional trade explorer.",
  path: "/work",
});

export default function WorkIndexPage() {
  return (
    <main id="main" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-[44px]">
        Work
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        Case studies live here. Each one follows the same structure: problem,
        what shipped, decisions, a real regret, and outcome.
      </p>
      <p className="mt-6 font-mono text-sm text-ochre">
        Index fills from MDX in content/work. Adding a file is enough.
      </p>
    </main>
  );
}

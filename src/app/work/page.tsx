import type { Metadata } from "next";
import { WorkCard } from "@/components/WorkCard";
import { pageMetadata } from "@/lib/metadata";
import { getAllWork } from "@/lib/mdx";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description:
    "Case studies: a live TTRPG product, plus the tools built into this site.",
  path: "/work",
});

export default function WorkIndexPage() {
  const items = getAllWork();
  return (
    <main id="main" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-[44px]">
        Work
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        Each case study uses the same structure: problem, what shipped,
        decisions in the form chose X over Y because Z, a real regret, and
        outcome. Adding a new MDX file is enough to appear here and in the ship
        log.
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <WorkCard key={item.slug} item={item} />
        ))}
      </ul>
    </main>
  );
}

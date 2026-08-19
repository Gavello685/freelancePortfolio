import Link from "next/link";
import { formatShipDate, getShipLog } from "@/lib/mdx";

export function ShipLog() {
  const { dated, undated } = getShipLog();

  return (
    <section className="border-y border-ink/10 bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="font-display text-[22px] font-semibold">Ship log</h2>
        <p className="mt-2 max-w-xl text-base text-muted">
          Things actually shipped, most recent first. Dates come from the same
          MDX files as the case studies. If a date is missing, it is missing on
          purpose.
        </p>
        <ol className="relative mt-10 border-l-2 border-signal/40 pl-6">
          {dated.map((item) => (
            <li key={item.slug} className="relative mb-8 last:mb-0">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-signal"
              />
              <p className="font-mono text-sm text-ochre">
                {formatShipDate(item.shipped!)}
              </p>
              <p className="mt-1 font-display text-lg font-semibold">
                <Link href={`/work/${item.slug}`} className="hover:text-signal">
                  {item.title}
                </Link>
              </p>
              <p className="mt-1 text-base text-muted">{item.summary}</p>
            </li>
          ))}
          {undated.map((item) => (
            <li key={item.slug} className="relative mb-8 last:mb-0">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-ink/20"
              />
              <p className="font-mono text-sm text-muted">
                Date: TODO(hayden)
              </p>
              <p className="mt-1 font-display text-lg font-semibold">
                <Link href={`/work/${item.slug}`} className="hover:text-signal">
                  {item.title}
                </Link>
              </p>
              <p className="mt-1 text-base text-muted">{item.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

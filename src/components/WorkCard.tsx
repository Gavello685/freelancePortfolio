import Link from "next/link";
import type { WorkIndexItem } from "@/lib/mdx";

function isInternal(href: string) {
  return href.startsWith("/");
}

export function WorkCard({ item }: { item: WorkIndexItem }) {
  return (
    <li className="flex flex-col rounded-[10px] border border-ink/10 bg-surface p-6">
      <h3 className="font-display text-lg font-semibold">
        <Link href={`/work/${item.slug}`} className="hover:text-signal">
          {item.title}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-base text-muted">{item.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {item.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-full bg-paper px-2.5 py-1 font-mono text-xs text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>
      <p className="mt-4 flex gap-4 text-sm">
        {isInternal(item.liveUrl) ? (
          <Link href={item.liveUrl} className="text-signal">
            Live
          </Link>
        ) : (
          <a href={item.liveUrl} className="text-signal">
            Live
          </a>
        )}
        {item.sourceUrl.startsWith("http") ? (
          <a href={item.sourceUrl} className="text-signal">
            Source
          </a>
        ) : (
          <span className="text-muted">Source: {item.sourceUrl}</span>
        )}
      </p>
    </li>
  );
}

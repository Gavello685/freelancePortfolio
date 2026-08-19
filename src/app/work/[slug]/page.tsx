import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import { EmailLink } from "@/components/EmailLink";
import { mdxComponents } from "@/components/mdx-components";
import { mailtoSubjects, site } from "@/content/site";
import { getAllWork, getWorkSource, type WorkFrontmatter } from "@/lib/mdx";
import { getSiteUrl } from "@/lib/utils";

export function generateStaticParams() {
  return getAllWork().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const source = getWorkSource(slug);
  if (!source) return {};
  const title = source.title;
  const description = source.summary;
  const url = `${getSiteUrl()}/work/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} · ${site.name}`,
      description,
      url,
      type: "article",
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const source = getWorkSource(slug);
  if (!source) notFound();

  const { content } = await compileMDX<WorkFrontmatter>({
    source: source.content,
    components: mdxComponents,
    options: { parseFrontmatter: false },
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Work",
        item: `${getSiteUrl()}/work`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: source.title,
        item: `${getSiteUrl()}/work/${source.slug}`,
      },
    ],
  };

  const sourceIsUrl = source.sourceUrl.startsWith("http");

  return (
    <main id="main" className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <p className="font-mono text-sm text-muted">
        <Link href="/work" className="text-signal">
          Work
        </Link>
        {" / "}
        {source.title}
      </p>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-[44px]">
        {source.title}
      </h1>
      <p className="mt-4 text-lg text-muted">{source.summary}</p>
      <p className="mt-6 flex flex-wrap gap-4 text-sm">
        {source.liveUrl.startsWith("/") ? (
          <Link href={source.liveUrl} className="text-signal">
            Live demo
          </Link>
        ) : (
          <a href={source.liveUrl} className="text-signal">
            Live demo
          </a>
        )}
        {sourceIsUrl ? (
          <a href={source.sourceUrl} className="text-signal">
            Source
          </a>
        ) : (
          <span className="text-muted">Source: {source.sourceUrl}</span>
        )}
      </p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {source.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-full bg-surface px-2.5 py-1 font-mono text-xs text-muted ring-1 ring-ink/10"
          >
            {tech}
          </li>
        ))}
      </ul>
      <article className="mt-4">{content}</article>
      <p className="mt-16">
        <EmailLink
          subject={`${mailtoSubjects.work}: ${source.title}`}
          className="inline-flex min-h-11 items-center rounded-[10px] bg-signal px-5 font-medium text-paper no-underline hover:no-underline"
        >
          Email me about work like this
        </EmailLink>
      </p>
    </main>
  );
}

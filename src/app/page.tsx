import type { Metadata } from "next";
import Link from "next/link";
import { CredibilityStrip } from "@/components/CredibilityStrip";
import { EmailLink } from "@/components/EmailLink";
import { Monogram } from "@/components/Monogram";
import { about, mailtoSubjects, services, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Home",
  description: `${site.headline} Complete products, built solo. Federal cloud infrastructure by day.`,
  path: "/",
});

const featured = [
  {
    title: "The Spider's Web",
    summary: "TTRPG relationship maps for dungeon masters who have lost the plot.",
    stack: ["TypeScript", "React", "Stripe"],
    live: site.spidersWeb,
    source: null as string | null,
    href: "/work/the-spiders-web",
  },
  {
    title: "Site Health Check",
    summary: "A plain-English report card on speed, mobile, SEO, and accessibility.",
    stack: ["Next.js", "PageSpeed Insights"],
    live: "/labs/health",
    source: site.githubRepo,
    href: "/work/site-health-check",
  },
  {
    title: "Scope Builder",
    summary: "Assemble a statement of work and export a clean PDF.",
    stack: ["React", "PDF"],
    live: "/labs/scope",
    source: site.githubRepo,
    href: "/work/scope-builder",
  },
  {
    title: "Congressional Trade Tracker",
    summary: "Explore STOCK Act disclosures. Neutral, sourced, filterable.",
    stack: ["TypeScript", "Build-time data"],
    live: "/labs/trades",
    source: site.githubRepo,
    href: "/work/congressional-trade-tracker",
  },
];

export default function HomePage() {
  return (
    <main id="main">
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,28rem)] lg:items-end lg:py-24">
        <div>
          <p className="font-mono text-sm tracking-wide text-signal uppercase">
            {site.name}
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-6xl sm:leading-[1.05]">
            {site.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            You get one person who owns the whole build. The standard is the one
            I am already held to.
          </p>
          <div className="mt-8">
            <EmailLink
              subject={mailtoSubjects.hero}
              className="inline-flex min-h-11 items-center rounded-[10px] bg-signal px-5 font-medium text-paper no-underline hover:bg-signal/90 hover:no-underline"
            >
              Email me
            </EmailLink>
          </div>
        </div>
        <div className="rounded-[10px] border border-ink/10 bg-surface p-6">
          <p className="font-mono text-xs tracking-wide text-ochre uppercase">
            Live on this site
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold">
            Site Health Check
          </h2>
          <p className="mt-2 text-base text-muted">
            Type a business URL. Get a report card in plain English: what to fix
            now, what is worth fixing, and what is fine. Then email me the
            report if you want it handled.
          </p>
          <Link
            href="/labs/health"
            className="mt-5 inline-flex min-h-11 items-center rounded-[10px] border border-ink/15 px-4 font-medium hover:border-signal hover:text-signal"
          >
            Run the check
          </Link>
        </div>
      </section>

      <CredibilityStrip />

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-[22px] font-semibold">
            Featured work
          </h2>
          <Link href="/work" className="text-sm text-signal">
            All case studies
          </Link>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {featured.map((item) => (
            <li
              key={item.title}
              className="flex flex-col rounded-[10px] border border-ink/10 bg-surface p-6"
            >
              <h3 className="font-display text-lg font-semibold">
                <a href={item.href} className="hover:text-signal">
                  {item.title}
                </a>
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
                <a href={item.live} className="text-signal">
                  Live
                </a>
                {item.source ? (
                  <a href={item.source} className="text-signal">
                    Source
                  </a>
                ) : (
                  <span className="text-muted">
                    Source: TODO(hayden)
                  </span>
                )}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-ink/10 bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="font-display text-[22px] font-semibold">Ship log</h2>
          <p className="mt-2 max-w-xl text-base text-muted">
            Dated proof of things actually shipped, generated from the same
            case-study files as the work pages. Empty dates stay off this list
            on purpose.
          </p>
          <p className="mt-6 font-mono text-sm text-ochre">
            Log fills in as case studies land. No invented dates.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="font-display text-[22px] font-semibold">Services</h2>
        <p className="mt-4 max-w-2xl text-lg">{services.specialty.body}</p>
        <p className="mt-4 font-mono text-sm text-ochre">
          Projects start at ${services.startingPrice}.
        </p>
        <Link href="/services" className="mt-6 inline-block text-signal">
          What I take on, and how I work
        </Link>
      </section>

      <section className="border-y border-ink/10 bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-20 sm:flex-row sm:items-center sm:px-6">
          <Monogram size="lg" />
          <div>
            <h2 className="font-display text-[22px] font-semibold">About</h2>
            <p className="mt-4 max-w-xl">{about.home}</p>
            <Link href="/about" className="mt-4 inline-block text-signal">
              Full background
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="font-display text-[22px] font-semibold">Contact</h2>
        <p className="mt-3 max-w-xl text-muted">
          One email. Tell me what you need built, or send a URL. I read
          everything that lands here.
        </p>
        <p className="mt-8 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
          <EmailLink
            subject={mailtoSubjects.hero}
            revealAddress
            className="text-signal no-underline hover:underline"
          />
        </p>
        <div className="mt-6 flex gap-6 text-sm">
          <a href={site.github} className="text-ink hover:text-signal">
            GitHub
          </a>
          <a href={site.linkedin} className="text-ink hover:text-signal">
            LinkedIn
          </a>
        </div>
      </section>
    </main>
  );
}

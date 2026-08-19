import type { Metadata } from "next";
import { EmailLink } from "@/components/EmailLink";
import { howIWork, mailtoSubjects, services } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Complete products built solo, plus cloud infrastructure, data pipelines, conversion-focused sites, LLM integration, and rescue work.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main id="main" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="max-w-3xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-[44px]">
          Services
        </h1>
        <p className="mt-6 text-lg">{services.specialty.body}</p>
        <p className="mt-6 font-display text-2xl font-semibold text-ink">
          Projects start at ${services.startingPrice}.
        </p>
        <p className="mt-3 max-w-xl text-base text-muted">
          That is a floor, not a menu. It filters out work I should not take,
          without locking a rate before I have seen the job. If the number looks
          like a TODO, it is: I will not invent a price.
        </p>
      </div>

      <ol className="mt-16 grid gap-4 lg:grid-cols-2">
        <li className="rounded-[10px] border border-signal/30 bg-surface p-6 lg:col-span-2">
          <p className="font-mono text-xs tracking-wide text-signal uppercase">
            Specialty
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold">
            {services.specialty.title}
          </h2>
          <p className="mt-2 text-muted">{services.specialty.body}</p>
        </li>
        {services.secondary.map((item) => (
          <li
            key={item.title}
            className="rounded-[10px] border border-ink/10 bg-surface p-6"
          >
            <h2 className="font-display text-lg font-semibold">{item.title}</h2>
            <p className="mt-2 text-base text-muted">{item.body}</p>
          </li>
        ))}
      </ol>

      <section className="mt-20 max-w-3xl">
        <h2 className="font-display text-[22px] font-semibold">How I work</h2>
        <p className="mt-3 text-muted">
          Small business clients hire a process as much as a person. This is
          the process.
        </p>
        <dl className="mt-8 space-y-8">
          {howIWork.map((item) => (
            <div key={item.title}>
              <dt className="font-display text-lg font-semibold">
                {item.title}
              </dt>
              <dd className="mt-2 text-base text-muted">{item.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <p className="mt-16">
        <EmailLink
          subject={mailtoSubjects.services}
          className="inline-flex min-h-11 items-center rounded-[10px] bg-signal px-5 font-medium text-paper no-underline hover:no-underline"
        >
          Email me about a project
        </EmailLink>
      </p>
    </main>
  );
}

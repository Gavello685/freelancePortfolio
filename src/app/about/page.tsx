import type { Metadata } from "next";
import Link from "next/link";
import { EmailLink } from "@/components/EmailLink";
import { Monogram } from "@/components/Monogram";
import { about, mailtoSubjects, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { getSiteUrl } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: `Background, clearance, and how ${site.name} works with small businesses and product teams.`,
  path: "/about",
});

function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: getSiteUrl(),
    jobTitle: "Software engineer",
    description: site.headline,
    sameAs: [site.github, site.linkedin],
    email: `mailto:${site.email.local}@${site.email.domain}`,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function AboutPage() {
  return (
    <main id="main" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <PersonJsonLd />
      <div className="grid gap-10 lg:grid-cols-[16rem_minmax(0,42rem)]">
        <div>
          <Monogram size="lg" />
          <p className="mt-4 font-mono text-sm text-muted">
            Headshot: TODO(hayden). Typographic mark until the photo lands.
          </p>
        </div>
        <article className="prose-site">
          <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-[44px]">
            About
          </h1>
          <p className="mt-6 text-lg">{about.lead}</p>
          {about.background.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h2>How I work</h2>
          <p>
            I scope in writing, communicate over email, and ship things you can
            click. The longer version (timelines, exclusions, what happens after
            launch) is on the{" "}
            <Link href="/services">services</Link> page.
          </p>
          <h2>Clearance</h2>
          <p>
            Top Secret clearance. That is the whole public sentence. No
            programs, locations, or systems on this site.
          </p>
          <h2>Location</h2>
          <p>
            TODO(hayden): current city, and whether to display it. Omitted until
            you confirm. Do not assume Huntsville or northern Virginia from
            older paperwork.
          </p>
          <p className="mt-10">
            <EmailLink
              subject={mailtoSubjects.about}
              className="inline-flex min-h-11 items-center rounded-[10px] bg-signal px-5 font-medium text-paper no-underline hover:no-underline"
            >
              Email me
            </EmailLink>
          </p>
        </article>
      </div>
    </main>
  );
}

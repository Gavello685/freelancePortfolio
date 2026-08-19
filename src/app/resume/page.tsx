import type { Metadata } from "next";
import { ResumeDownload } from "@/components/ResumeDownload";
import { EmailLink } from "@/components/EmailLink";
import { mailtoSubjects, site } from "@/content/site";
import { resume } from "@/content/resume";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Resume",
  description: `Client-facing resume for ${site.name}: independent product work, federal cloud infrastructure, Top Secret clearance. Email only.`,
  path: "/resume",
});

export default function ResumePage() {
  return (
    <main id="main" className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="font-display text-4xl font-semibold tracking-tight">
            {resume.name}
          </h1>
          <p className="mt-3 max-w-xl text-lg text-muted">{resume.tagline}</p>
          <p className="mt-3 font-mono text-sm text-signal">
            {resume.clearance}
          </p>
        </div>
        <ResumeDownload />
      </div>

      <p className="mt-10">{resume.summary}</p>

      <section className="mt-12">
        <h2 className="font-display text-[22px] font-semibold">
          Independent product
        </h2>
        <RoleBlock role={resume.independent} />
      </section>

      <section className="mt-12">
        <h2 className="font-display text-[22px] font-semibold">
          Professional experience
        </h2>
        <div className="space-y-10">
          {resume.roles.map((role) => (
            <RoleBlock key={role.org + role.title} role={role} />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-[22px] font-semibold">Education</h2>
        <p className="mt-3 font-medium">{resume.education.title}</p>
        <p className="mt-1 text-muted">{resume.education.detail}</p>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-[22px] font-semibold">Skills</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {resume.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full bg-surface px-3 py-1 font-mono text-sm text-muted ring-1 ring-ink/10"
            >
              {skill}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 rounded-[10px] border border-ochre/30 bg-surface p-5">
        <h2 className="font-display text-base font-semibold">
          Publication note
        </h2>
        <p className="mt-2 text-sm text-muted">
          This is a client-facing resume, not the federal contracting version.
          Agency customers are described at role level. Operational security
          detail is omitted. Phone number omitted on purpose. Location omitted
          until TODO(hayden) is confirmed. FSO and outside-employment sign-off
          are launch blockers, not build blockers.
        </p>
      </section>

      <p className="mt-10">
        <EmailLink
          subject={mailtoSubjects.resume}
          revealAddress
          className="text-signal"
        />
      </p>
    </main>
  );
}

function RoleBlock({
  role,
}: {
  role: {
    org: string;
    title: string;
    dates: string;
    bullets: string[];
  };
}) {
  return (
    <article className="mt-6">
      <h3 className="font-display text-lg font-semibold">
        {role.title}
        <span className="text-muted"> · {role.org}</span>
      </h3>
      <p className="mt-1 font-mono text-sm text-ochre">{role.dates}</p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-base">
        {role.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </article>
  );
}

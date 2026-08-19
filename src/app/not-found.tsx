import Link from "next/link";
import { EmailLink } from "@/components/EmailLink";
import { mailtoSubjects } from "@/content/site";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
      <p className="font-mono text-sm text-ochre">404</p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">
        This page is not here.
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        The URL may be old, or it never existed. The work, the labs, and the
        resume are still on this site.
      </p>
      <ul className="mt-8 flex flex-wrap gap-4 text-signal">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/work">Work</Link>
        </li>
        <li>
          <Link href="/labs">Labs</Link>
        </li>
        <li>
          <EmailLink subject={mailtoSubjects.header}>Email me</EmailLink>
        </li>
      </ul>
    </main>
  );
}

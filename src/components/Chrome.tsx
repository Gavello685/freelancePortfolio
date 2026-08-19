import Link from "next/link";
import { nav, site, mailtoSubjects } from "@/content/site";
import { EmailLink } from "@/components/EmailLink";

export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-[10px] focus:bg-signal focus:px-4 focus:py-2 focus:text-paper"
    >
      Skip to content
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="border-b border-ink/10 bg-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="font-display text-base font-semibold tracking-tight text-ink"
        >
          {site.name}
        </Link>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-6 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-ink hover:text-signal">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden md:block">
          <EmailLink
            subject={mailtoSubjects.header}
            className="inline-flex min-h-11 items-center rounded-[10px] bg-signal px-4 font-medium text-paper no-underline hover:bg-signal/90 hover:no-underline"
          >
            Email me
          </EmailLink>
        </div>
        <details className="relative md:hidden">
          <summary className="flex min-h-11 min-w-11 cursor-pointer list-none items-center justify-end font-medium text-ink">
            Menu
          </summary>
          <div className="absolute right-0 z-40 mt-2 w-56 rounded-[10px] border border-ink/10 bg-surface p-3 shadow-sm">
            <ul className="flex flex-col gap-1 text-base">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-[10px] px-3 py-2 hover:bg-paper"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <EmailLink
                  subject={mailtoSubjects.header}
                  className="block rounded-[10px] px-3 py-2 text-signal no-underline hover:bg-paper"
                >
                  Email me
                </EmailLink>
              </li>
            </ul>
          </div>
        </details>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-ink/10 bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="font-display text-lg font-semibold text-ink">
          {site.name}
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <EmailLink subject={mailtoSubjects.footer} className="text-signal">
            Email
          </EmailLink>
          <a href={site.github} className="text-ink hover:text-signal">
            GitHub
          </a>
          <a href={site.linkedin} className="text-ink hover:text-signal">
            LinkedIn
          </a>
          <Link href="/resume" className="text-ink hover:text-signal">
            Resume
          </Link>
        </div>
        <p className="font-mono text-xs text-muted">
          Source is public on GitHub. Treat the repo as part of the work.
        </p>
      </div>
    </footer>
  );
}

"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";
import {
  assembleEmail,
  cx,
  formatObfuscatedEmail,
  mailtoHref,
} from "@/lib/utils";

type EmailLinkProps = {
  subject: string;
  body?: string;
  className?: string;
  children?: React.ReactNode;
  /** When true, reveal the assembled address as the visible label. */
  revealAddress?: boolean;
};

function subscribe() {
  return () => {};
}

function getEmailSnapshot() {
  return assembleEmail(site.email.local, site.email.domain);
}

function getEmailServerSnapshot() {
  return null;
}

export function EmailLink({
  subject,
  body,
  className,
  children,
  revealAddress = false,
}: EmailLinkProps) {
  const email = useSyncExternalStore(
    subscribe,
    getEmailSnapshot,
    getEmailServerSnapshot,
  );

  const href = email ? mailtoHref(email, subject, body) : undefined;
  const label =
    children ??
    (revealAddress && email
      ? email
      : revealAddress
        ? "Email"
        : "Email me");

  return (
    <>
      <a
        href={href}
        className={cx(
          "underline-offset-4 hover:underline",
          !href && "pointer-events-none",
          className,
        )}
      >
        {label}
      </a>
      <noscript>
        <span className="block font-mono text-sm text-muted">
          {formatObfuscatedEmail(site.email.local, site.email.domain)}
        </span>
      </noscript>
    </>
  );
}

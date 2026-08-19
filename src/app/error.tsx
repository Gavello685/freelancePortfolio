"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
      <p className="font-mono text-sm text-ochre">Error</p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">
        Something broke on this page.
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        That is on me, not on you. Try again, or go back home. If it keeps
        happening, email me with the URL.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-11 items-center rounded-[10px] bg-signal px-4 font-medium text-paper"
        >
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-[10px] border border-ink/15 px-4 font-medium"
        >
          Home
        </Link>
      </div>
    </main>
  );
}

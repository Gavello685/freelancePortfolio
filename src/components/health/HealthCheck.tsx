"use client";

import { useEffect, useId, useState } from "react";
import { useRouter } from "next/navigation";
import { EmailLink } from "@/components/EmailLink";
import type { HealthReport, HealthResponse } from "@/lib/health/types";
import { bucketLabel, categoryLabel } from "@/lib/health/types";
import { cx } from "@/lib/utils";

type HealthCheckProps = {
  compact?: boolean;
  initialUrl?: string;
};

export function HealthCheck({ compact = false, initialUrl = "" }: HealthCheckProps) {
  const inputId = useId();
  const router = useRouter();
  const [url, setUrl] = useState(initialUrl);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<HealthReport | null>(null);

  async function run(target: string) {
    setBusy(true);
    setError(null);
    setReport(null);
    try {
      const res = await fetch("/api/health", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: target }),
      });
      const data = (await res.json()) as HealthResponse;
      if (!data.ok) {
        setError(data.message);
        return;
      }
      setReport(data.report);
    } catch {
      setError(
        "The check did not reach the server. Check your connection and try once more.",
      );
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (compact) return;
    const shared = new URLSearchParams(window.location.search).get("url") || initialUrl;
    if (!shared) return;
    let cancelled = false;
    async function load() {
      setBusy(true);
      setError(null);
      setReport(null);
      try {
        const res = await fetch("/api/health", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: shared }),
        });
        const data = (await res.json()) as HealthResponse;
        if (cancelled) return;
        if (!data.ok) {
          setError(data.message);
          return;
        }
        setReport(data.report);
      } catch {
        if (!cancelled) {
          setError(
            "The check did not reach the server. Check your connection and try once more.",
          );
        }
      } finally {
        if (!cancelled) setBusy(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [compact, initialUrl]);

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const target = url.trim();
    if (!target) {
      setError("Enter a website URL, like example.com.");
      return;
    }
    if (compact) {
      router.push(`/labs/health?url=${encodeURIComponent(target)}`);
      return;
    }
    const next = new URL(window.location.href);
    next.searchParams.set("url", target);
    window.history.replaceState({}, "", next);
    void run(target);
  }

  return (
    <div>
      <form onSubmit={onSubmit} className="space-y-3">
        <label htmlFor={inputId} className="block text-sm font-medium">
          Business website URL
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id={inputId}
            type="text"
            inputMode="url"
            autoComplete="url"
            placeholder="example.com"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            className="min-h-11 w-full rounded-[10px] border border-ink/15 bg-surface px-3 text-base text-ink"
          />
          <button
            type="submit"
            disabled={busy}
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-[10px] bg-signal px-5 font-medium text-paper disabled:opacity-60"
          >
            {busy ? "Checking…" : "Run the check"}
          </button>
        </div>
      </form>
      {busy ? (
        <p className="mt-4 text-sm text-muted" aria-live="polite">
          This usually takes 15 to 30 seconds. Google is loading the site on a
          simulated phone.
        </p>
      ) : null}
      {error ? (
        <p className="mt-4 text-sm text-ochre" role="alert">
          {error}
        </p>
      ) : null}
      {!compact && report ? <HealthReportView report={report} /> : null}
    </div>
  );
}

function HealthReportView({ report }: { report: HealthReport }) {
  const groups = {
    now: report.findings.filter((item) => item.bucket === "now"),
    soon: report.findings.filter((item) => item.bucket === "soon"),
    fine: report.findings.filter((item) => item.bucket === "fine"),
  };
  const scoreLabel = report.overall == null ? "n/a" : String(report.overall);
  const subject = `Site health: ${report.domain} (${scoreLabel})`;
  const body = [
    `I ran the Site Health Check on ${report.domain}.`,
    report.headline,
    "",
    "Fix now:",
    ...groups.now.map((item) => `- ${item.title}`),
    groups.now.length === 0 ? "- None" : "",
    "Can you take this on?",
  ].join("\n");

  return (
    <div className="mt-10 space-y-8">
      <div>
        <p className="font-mono text-xs tracking-wide text-ochre uppercase">
          Report for {report.domain}
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold">
          {report.headline}
        </h2>
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {report.scores.map((score) => (
          <li
            key={score.id}
            className="rounded-[10px] border border-ink/10 bg-paper p-4"
          >
            <p className="text-sm text-muted">{score.label}</p>
            <p className="mt-1 font-mono text-2xl font-medium">
              {score.score == null ? "n/a" : score.score}
            </p>
          </li>
        ))}
      </ul>
      {(["now", "soon", "fine"] as const).map((bucket) => (
        <section key={bucket}>
          <h3
            className={cx(
              "font-display text-lg font-semibold",
              bucket === "now" && "text-ochre",
              bucket === "fine" && "text-signal",
            )}
          >
            {bucketLabel(bucket)}
          </h3>
          {groups[bucket].length === 0 ? (
            <p className="mt-2 text-sm text-muted">Nothing in this bucket.</p>
          ) : (
            <ul className="mt-3 space-y-3">
              {groups[bucket].map((item) => (
                <li
                  key={item.id}
                  className="rounded-[10px] border border-ink/10 bg-paper p-4"
                >
                  <p className="font-mono text-xs text-muted">
                    {categoryLabel(item.category)}
                  </p>
                  <p className="mt-1 font-medium">{item.title}</p>
                  <p className="mt-2 text-sm text-muted">{item.detail}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
      <div className="rounded-[10px] border border-signal/30 bg-surface p-6">
        <h3 className="font-display text-xl font-semibold">
          Want these fixed?
        </h3>
        <p className="mt-2 text-muted">
          Email me this report. The subject line already has the domain and the
          score.
        </p>
        <p className="mt-5">
          <EmailLink
            subject={subject}
            body={body}
            className="inline-flex min-h-11 items-center rounded-[10px] bg-signal px-5 font-medium text-paper no-underline hover:no-underline"
          >
            Email me the report
          </EmailLink>
        </p>
      </div>
    </div>
  );
}

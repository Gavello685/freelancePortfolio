"use client";

import { useEffect, useId, useMemo, useState, useSyncExternalStore } from "react";
import {
  deliverables,
  exclusions,
  paymentTerms,
  projectTypes,
  timelineOptions,
  type ProjectTypeId,
} from "@/lib/scope/catalog";
import {
  getDraftServerSnapshot,
  getDraftSnapshot,
  hydrateDraftFromStorage,
  subscribeDraft,
  writeDraft,
  type ScopeDraft,
} from "@/lib/scope/draft";
import { EmailLink } from "@/components/EmailLink";
import { mailtoSubjects } from "@/content/site";

export function ScopeBuilder() {
  const draft = useSyncExternalStore(
    subscribeDraft,
    getDraftSnapshot,
    getDraftServerSnapshot,
  );
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    hydrateDraftFromStorage();
  }, []);

  function update<K extends keyof ScopeDraft>(key: K, value: ScopeDraft[K]) {
    writeDraft({ ...draft, [key]: value });
  }

  function toggle(list: string[], id: string) {
    return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
  }

  async function onExport() {
    setBusy(true);
    setPdfError(null);
    try {
      const [{ pdf }, { ScopeDocument }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("@/lib/scope/ScopeDocument"),
      ]);
      const blob = await pdf(<ScopeDocument draft={draft} />).toBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const slug = (draft.projectTitle || "statement-of-work")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      a.href = url;
      a.download = `${slug || "statement-of-work"}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      setPdfError("The PDF did not generate. Try again, or email me the draft.");
    } finally {
      setBusy(false);
    }
  }

  const type = projectTypes.find((item) => item.id === draft.projectType);
  const payment = paymentTerms.find((item) => item.id === draft.payment);
  const selectedDeliverables = deliverables[draft.projectType].filter((item) =>
    draft.selected.includes(item.id),
  );
  const selectedExclusions = exclusions.filter((item) =>
    draft.exclusionIds.includes(item.id),
  );

  const mailtoBody = useMemo(() => {
    return [
      `I used the Scope Builder for a ${type?.label ?? "project"}.`,
      draft.projectTitle ? `Title: ${draft.projectTitle}` : "",
      "Can we talk about this as a real engagement?",
    ]
      .filter(Boolean)
      .join("\n");
  }, [draft.projectTitle, type?.label]);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
      <form
        className="space-y-8"
        onSubmit={(event) => {
          event.preventDefault();
          void onExport();
        }}
      >
        <Field label="Prepared for" htmlFor="client">
          <input
            id="client"
            value={draft.clientName}
            onChange={(event) => update("clientName", event.target.value)}
            className="input"
            placeholder="Acme Bakery"
          />
        </Field>
        <Field label="Project title" htmlFor="title">
          <input
            id="title"
            value={draft.projectTitle}
            onChange={(event) => update("projectTitle", event.target.value)}
            className="input"
            placeholder="New marketing site"
          />
        </Field>
        <fieldset>
          <legend className="text-sm font-medium">Project type</legend>
          <ul className="mt-3 space-y-2">
            {projectTypes.map((item) => (
              <li key={item.id}>
                <label className="flex cursor-pointer items-start gap-2">
                  <input
                    type="radio"
                    name="type"
                    className="mt-1"
                    checked={draft.projectType === item.id}
                    onChange={() => {
                      update("projectType", item.id as ProjectTypeId);
                      update("selected", []);
                    }}
                  />
                  <span>
                    <span className="block font-medium">{item.label}</span>
                    <span className="block text-sm text-muted">{item.blurb}</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
        <Field label="Overview" htmlFor="overview">
          <textarea
            id="overview"
            value={draft.overview}
            onChange={(event) => update("overview", event.target.value)}
            className="input min-h-28"
            placeholder="What has to be true when we are done."
          />
        </Field>
        <fieldset>
          <legend className="text-sm font-medium">Deliverables</legend>
          <ul className="mt-3 space-y-2">
            {deliverables[draft.projectType].map((item) => (
              <li key={item.id}>
                <label className="flex cursor-pointer items-start gap-2">
                  <input
                    type="checkbox"
                    className="mt-1"
                    checked={draft.selected.includes(item.id)}
                    onChange={() =>
                      update("selected", toggle(draft.selected, item.id))
                    }
                  />
                  <span>{item.label}</span>
                </label>
              </li>
            ))}
          </ul>
          <input
            value={draft.customDeliverable}
            onChange={(event) => update("customDeliverable", event.target.value)}
            className="input mt-3"
            placeholder="Add a custom deliverable"
          />
        </fieldset>
        <fieldset>
          <legend className="text-sm font-medium">Timeline</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {timelineOptions.map((weeks) => (
              <label
                key={weeks}
                className={`cursor-pointer rounded-full px-3 py-1 font-mono text-sm ring-1 ${
                  draft.weeks === weeks
                    ? "bg-ink text-paper ring-ink"
                    : "ring-ink/15"
                }`}
              >
                <input
                  type="radio"
                  name="weeks"
                  className="sr-only"
                  checked={draft.weeks === weeks}
                  onChange={() => update("weeks", weeks)}
                />
                {weeks} wk
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-medium">Payment</legend>
          <ul className="mt-3 space-y-2">
            {paymentTerms.map((item) => (
              <li key={item.id}>
                <label className="flex cursor-pointer items-start gap-2">
                  <input
                    type="radio"
                    name="payment"
                    className="mt-1"
                    checked={draft.payment === item.id}
                    onChange={() => update("payment", item.id)}
                  />
                  <span>
                    <span className="block font-medium">{item.label}</span>
                    <span className="block text-sm text-muted">{item.body}</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-medium">Not included</legend>
          <p className="mt-1 text-sm text-muted">
            These clauses are the difference between a clean project and a
            six-month argument. Leave them on unless you mean to eat the cost.
          </p>
          <ul className="mt-3 space-y-3">
            {exclusions.map((item) => (
              <li key={item.id}>
                <label className="flex cursor-pointer items-start gap-2">
                  <input
                    type="checkbox"
                    className="mt-1"
                    checked={draft.exclusionIds.includes(item.id)}
                    onChange={() =>
                      update(
                        "exclusionIds",
                        toggle(draft.exclusionIds, item.id),
                      )
                    }
                  />
                  <span>
                    <span className="block font-medium">{item.label}</span>
                    <span className="block text-sm text-muted">{item.body}</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
          <input
            value={draft.customExclusion}
            onChange={(event) => update("customExclusion", event.target.value)}
            className="input mt-3"
            placeholder="Add a custom exclusion"
          />
        </fieldset>
        <div className="flex flex-col gap-3">
          <button
            type="submit"
            disabled={busy}
            className="inline-flex min-h-11 items-center justify-center rounded-[10px] bg-ink px-5 font-medium text-paper disabled:opacity-60"
          >
            {busy ? "Building PDF…" : "Export PDF"}
          </button>
          {pdfError ? (
            <p className="text-sm text-ochre" role="alert">
              {pdfError}
            </p>
          ) : null}
        </div>
      </form>

      <aside className="rounded-[10px] border border-ink/10 bg-surface p-6 lg:sticky lg:top-6 lg:self-start">
        <p className="font-mono text-xs tracking-wide text-signal uppercase">
          Live preview
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold">
          {draft.projectTitle.trim() || "Statement of work"}
        </h2>
        <p className="mt-2 text-sm text-muted">
          Prepared for {draft.clientName.trim() || "the client"} ·{" "}
          {type?.label} · {draft.weeks} weeks
        </p>
        <PreviewSection title="Overview">
          {draft.overview.trim() || type?.blurb}
        </PreviewSection>
        <PreviewSection title="Deliverables">
          {selectedDeliverables.length === 0 && !draft.customDeliverable ? (
            "Select deliverables on the left. They will land here."
          ) : (
            <ul className="list-disc pl-5">
              {selectedDeliverables.map((item) => (
                <li key={item.id}>{item.label}</li>
              ))}
              {draft.customDeliverable.trim() ? (
                <li>{draft.customDeliverable.trim()}</li>
              ) : null}
            </ul>
          )}
        </PreviewSection>
        <PreviewSection title="Payment">{payment?.body}</PreviewSection>
        <PreviewSection title="Not included">
          <ul className="space-y-2">
            {selectedExclusions.map((item) => (
              <li key={item.id}>
                <span className="font-medium">{item.label}. </span>
                {item.body}
              </li>
            ))}
          </ul>
        </PreviewSection>
        <div className="mt-8 grid grid-cols-2 gap-6">
          <div>
            <div className="border-b border-ink pt-10" />
            <p className="mt-2 text-xs text-muted">Client signature</p>
          </div>
          <div>
            <div className="border-b border-ink pt-10" />
            <p className="mt-2 text-xs text-muted">{draft.preparedBy}</p>
          </div>
        </div>
        <p className="mt-8 text-sm">
          <EmailLink
            subject={`${mailtoSubjects.scope}: ${type?.label ?? "project"}`}
            body={mailtoBody}
            className="text-signal"
          >
            Email me this scope
          </EmailLink>
        </p>
      </aside>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  const fallbackId = useId();
  return (
    <div>
      <label htmlFor={htmlFor || fallbackId} className="text-sm font-medium">
        {label}
      </label>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function PreviewSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-6">
      <h3 className="font-display text-sm font-semibold">{title}</h3>
      <div className="mt-2 text-sm text-muted">{children}</div>
    </section>
  );
}

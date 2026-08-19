"use client";

import { useState } from "react";

export function ResumeDownload() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onDownload() {
    setBusy(true);
    setError(null);
    try {
      const [{ pdf }, { ResumeDocument }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("@/components/pdf/ResumeDocument"),
      ]);
      const blob = await pdf(<ResumeDocument />).toBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Hayden-Kelly-resume.pdf";
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      setError("The PDF did not generate. Email me and I will send the file.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={onDownload}
        disabled={busy}
        className="inline-flex min-h-11 items-center rounded-[10px] bg-ink px-4 font-medium text-paper disabled:opacity-60"
      >
        {busy ? "Building PDF…" : "Download resume"}
      </button>
      {error ? (
        <p className="mt-2 text-sm text-ochre" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

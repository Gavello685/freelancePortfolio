type LighthouseAudit = {
  id?: string;
  title?: string;
  description?: string;
  score?: number | null;
  displayValue?: string;
  numericValue?: number;
  scoreDisplayMode?: string;
};

type LighthouseCategory = {
  id?: string;
  title?: string;
  score?: number | null;
};

type LighthouseResult = {
  requestedUrl?: string;
  finalUrl?: string;
  runtimeError?: { code?: string; message?: string };
  audits?: Record<string, LighthouseAudit>;
  categories?: Record<string, LighthouseCategory>;
};

type PsiResponse = {
  error?: { code?: number; message?: string; status?: string };
  lighthouseResult?: LighthouseResult;
};

export type PsiFetchResult =
  | { ok: true; lighthouse: LighthouseResult }
  | {
      ok: false;
      kind: "quota" | "blocked" | "upstream" | "missing_key";
      detail?: string;
    };

export async function fetchPagespeed(url: string): Promise<PsiFetchResult> {
  const key = process.env.PAGESPEED_API_KEY;
  if (!key) {
    return { ok: false, kind: "missing_key" };
  }

  const endpoint = new URL(
    "https://www.googleapis.com/pagespeedonline/v5/runPagespeed",
  );
  endpoint.searchParams.set("url", url);
  endpoint.searchParams.set("strategy", "mobile");
  endpoint.searchParams.set("key", key);
  for (const category of [
    "PERFORMANCE",
    "ACCESSIBILITY",
    "BEST_PRACTICES",
    "SEO",
  ]) {
    endpoint.searchParams.append("category", category);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);

  try {
    const res = await fetch(endpoint.toString(), {
      signal: controller.signal,
      next: { revalidate: 86400 },
    });

    if (res.status === 429) {
      return { ok: false, kind: "quota" };
    }

    const data = (await res.json()) as PsiResponse;

    if (!res.ok || data.error) {
      const message = data.error?.message || `HTTP ${res.status}`;
      const status = data.error?.status || "";
      if (
        res.status === 429 ||
        status.includes("RESOURCE_EXHAUSTED") ||
        /quota|rate/i.test(message)
      ) {
        return { ok: false, kind: "quota", detail: message };
      }
      if (/unavailable|ERR_|FAILED_DOCUMENT_REQUEST|NO_FCP/i.test(message)) {
        return { ok: false, kind: "blocked", detail: message };
      }
      return { ok: false, kind: "upstream", detail: message };
    }

    const lighthouse = data.lighthouseResult;
    if (!lighthouse) {
      return { ok: false, kind: "upstream", detail: "No Lighthouse result." };
    }

    if (lighthouse.runtimeError?.code) {
      return {
        ok: false,
        kind: "blocked",
        detail: lighthouse.runtimeError.message,
      };
    }

    return { ok: true, lighthouse };
  } catch (error) {
    const name = error instanceof Error ? error.name : "";
    if (name === "AbortError") {
      return {
        ok: false,
        kind: "upstream",
        detail: "The check timed out waiting on Google.",
      };
    }
    return {
      ok: false,
      kind: "upstream",
      detail: error instanceof Error ? error.message : "Unknown error",
    };
  } finally {
    clearTimeout(timeout);
  }
}

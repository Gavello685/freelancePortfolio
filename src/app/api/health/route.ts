import { NextResponse } from "next/server";
import { fetchPagespeed } from "@/lib/health/psi";
import { clientIp, rateLimit } from "@/lib/health/rate-limit";
import { healthRequestSchema, type HealthResponse } from "@/lib/health/types";
import { translateLighthouse } from "@/lib/health/translate";
import { normalizeSiteUrl } from "@/lib/health/url";

export const maxDuration = 60;

const ERRORS = {
  invalid_url: "invalid_url",
  blocked: "blocked",
  quota: "quota",
  missing_key: "missing_key",
  upstream: "upstream",
  rate_limited: "rate_limited",
} as const;

export async function POST(request: Request) {
  const ip = clientIp(request.headers);
  const limit = rateLimit(ip);
  if (!limit.ok) {
    const body: HealthResponse = {
      ok: false,
      code: ERRORS.rate_limited,
      message:
        "This checker has a free quota. You have hit the limit for this hour. Email me the URL and I will run it by hand, or try again later.",
    };
    return NextResponse.json(body, {
      status: 429,
      headers: { "Retry-After": String(limit.retryAfterSec) },
    });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    const body: HealthResponse = {
      ok: false,
      code: ERRORS.invalid_url,
      message: "Send a JSON body with a url field.",
    };
    return NextResponse.json(body, { status: 400 });
  }

  const parsed = healthRequestSchema.safeParse(json);
  if (!parsed.success) {
    const body: HealthResponse = {
      ok: false,
      code: ERRORS.invalid_url,
      message:
        "Enter a website URL, like example.com or https://example.com.",
    };
    return NextResponse.json(body, { status: 400 });
  }

  const normalized = normalizeSiteUrl(parsed.data.url);
  if (!normalized.ok) {
    const body: HealthResponse = {
      ok: false,
      code: ERRORS.invalid_url,
      message: normalized.message,
    };
    return NextResponse.json(body, { status: 400 });
  }

  const psi = await fetchPagespeed(normalized.href);
  if (!psi.ok) {
    if (psi.kind === "missing_key") {
      const body: HealthResponse = {
        ok: false,
        code: ERRORS.missing_key,
        message:
          "The PageSpeed key is not configured on this deployment yet. Email me the URL and I will run the check and send you the report.",
      };
      return NextResponse.json(body, { status: 503 });
    }
    if (psi.kind === "quota") {
      const body: HealthResponse = {
        ok: false,
        code: ERRORS.quota,
        message:
          "Google's free tester is at its quota for now. Email me the URL. I will run it and reply with the report.",
      };
      return NextResponse.json(body, { status: 503 });
    }
    if (psi.kind === "blocked") {
      const body: HealthResponse = {
        ok: false,
        code: ERRORS.blocked,
        message:
          "Google's tester could not load that site. Common causes: a bot wall, a login gate, or the server blocking data-center IPs. Temporarily allow PageSpeed (it identifies as Chrome / Lighthouse), then try again.",
      };
      return NextResponse.json(body, { status: 422 });
    }
    const body: HealthResponse = {
      ok: false,
      code: ERRORS.upstream,
      message:
        "The check did not finish. Google's tester timed out or failed. Try once more, or email me the URL and I will run it.",
    };
    return NextResponse.json(body, { status: 502 });
  }

  const report = translateLighthouse(
    psi.lighthouse,
    normalized.href,
    normalized.domain,
  );
  const body: HealthResponse = { ok: true, report };
  return NextResponse.json(body);
}

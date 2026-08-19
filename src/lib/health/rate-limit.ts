type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();
const LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000;

export function rateLimit(ip: string) {
  const now = Date.now();
  const current = buckets.get(ip);
  if (!current || current.resetAt <= now) {
    buckets.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true as const, remaining: LIMIT - 1 };
  }
  if (current.count >= LIMIT) {
    const retryAfterSec = Math.max(1, Math.ceil((current.resetAt - now) / 1000));
    return { ok: false as const, remaining: 0, retryAfterSec };
  }
  current.count += 1;
  return { ok: true as const, remaining: LIMIT - current.count };
}

export function clientIp(headers: Headers) {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return headers.get("x-real-ip") || "unknown";
}

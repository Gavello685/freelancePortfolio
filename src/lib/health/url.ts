const BLOCKED_HOSTS = new Set([
  "localhost",
  "127.0.0.1",
  "0.0.0.0",
  "::1",
]);

export type NormalizedUrl =
  | { ok: true; href: string; domain: string }
  | { ok: false; message: string };

export function normalizeSiteUrl(input: string): NormalizedUrl {
  const trimmed = input.trim();
  if (!trimmed) {
    return {
      ok: false,
      message:
        "Enter a website URL, like example.com or https://example.com.",
    };
  }

  let href = trimmed;
  if (!/^https?:\/\//i.test(href)) {
    href = `https://${href}`;
  }

  let parsed: URL;
  try {
    parsed = new URL(href);
  } catch {
    return {
      ok: false,
      message:
        "That does not look like a website URL. Include the domain, like example.com.",
    };
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return {
      ok: false,
      message: "Only public http and https sites can be checked.",
    };
  }

  const hostname = parsed.hostname.toLowerCase();
  if (BLOCKED_HOSTS.has(hostname) || hostname.endsWith(".local")) {
    return {
      ok: false,
      message: "That address is local to your machine. I can only check a public site.",
    };
  }

  if (!hostname.includes(".")) {
    return {
      ok: false,
      message:
        "That does not look like a website URL. Include the domain, like example.com.",
    };
  }

  parsed.hash = "";
  parsed.search = "";
  parsed.pathname = "/";
  parsed.username = "";
  parsed.password = "";

  const domain = hostname.replace(/^www\./, "");
  return { ok: true, href: parsed.toString(), domain };
}

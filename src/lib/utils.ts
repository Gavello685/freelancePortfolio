export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "https://haydenkelly.dev";
}

export function assembleEmail(local: string, domain: string) {
  return `${local}@${domain}`;
}

export function mailtoHref(
  email: string,
  subject: string,
  body?: string,
) {
  const params = new URLSearchParams({ subject });
  if (body) params.set("body", body);
  return `mailto:${email}?${params.toString()}`;
}

export function formatObfuscatedEmail(local: string, domain: string) {
  const dotted = domain.replace(/\./g, " [dot] ");
  return `${local} [at] ${dotted}`;
}

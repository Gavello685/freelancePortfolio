import { credibility } from "@/content/site";

export function CredibilityStrip() {
  return (
    <section
      aria-label="Credentials"
      className="border-y border-ink/10 bg-surface"
    >
      <ol className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-ink/10 sm:grid-cols-4">
        {credibility.map((item) => (
          <li
            key={item.label}
            className="bg-surface px-4 py-5 sm:px-6 sm:py-6"
          >
            <p className="font-display text-sm font-semibold text-ink">
              {item.label}
            </p>
            <p className="mt-1 text-sm text-muted">{item.detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

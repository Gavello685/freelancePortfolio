import type { Metadata } from "next";
import { site } from "@/content/site";
import { getSiteUrl } from "@/lib/utils";

export const defaultTitle = `${site.name} · ${site.headline}`;

export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = new URL(input.path, getSiteUrl()).toString();
  const fullTitle = `${input.title} · ${site.name}`;
  return {
    title: fullTitle,
    description: input.description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description: input.description,
      url,
      siteName: site.name,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: input.description,
    },
  };
}

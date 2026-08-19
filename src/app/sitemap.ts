import type { MetadataRoute } from "next";
import { getAllWork } from "@/lib/mdx";
import { getSiteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const staticPaths = [
    "/",
    "/about",
    "/resume",
    "/services",
    "/work",
    "/labs",
    "/labs/health",
    "/labs/scope",
    "/labs/trades",
  ];
  const work = getAllWork().map((item) => `/work/${item.slug}`);
  return [...staticPaths, ...work].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : path.startsWith("/labs") ? 0.8 : 0.7,
  }));
}

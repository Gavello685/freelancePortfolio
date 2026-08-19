import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const CONTENT_DIR = path.join(process.cwd(), "content/work");

export const workFrontmatterSchema = z.object({
  title: z.string(),
  slug: z.string(),
  summary: z.string(),
  stack: z.array(z.string()),
  liveUrl: z.string(),
  sourceUrl: z.string(),
  featured: z.boolean(),
  shipped: z.string().nullable(),
  order: z.number(),
  ogTitle: z.string(),
});

export type WorkFrontmatter = z.infer<typeof workFrontmatterSchema>;

export type WorkIndexItem = WorkFrontmatter & {
  file: string;
};

function parseWorkFile(file: string) {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const parsed = workFrontmatterSchema.parse(data);
  if (parsed.slug !== file.replace(/\.mdx$/, "")) {
    throw new Error(
      `Slug mismatch in ${file}: front matter is "${parsed.slug}".`,
    );
  }
  return { ...parsed, file, content };
}

function listWorkFiles() {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".mdx"));
}

export function getAllWork(): WorkIndexItem[] {
  return listWorkFiles()
    .map((file) => {
      const parsed = parseWorkFile(file);
      return {
        title: parsed.title,
        slug: parsed.slug,
        summary: parsed.summary,
        stack: parsed.stack,
        liveUrl: parsed.liveUrl,
        sourceUrl: parsed.sourceUrl,
        featured: parsed.featured,
        shipped: parsed.shipped,
        order: parsed.order,
        ogTitle: parsed.ogTitle,
        file: parsed.file,
      };
    })
    .sort((a, b) => a.order - b.order);
}

export function getFeaturedWork(): WorkIndexItem[] {
  return getAllWork().filter((item) => item.featured);
}

export function getWorkSource(slug: string) {
  const file = `${slug}.mdx`;
  if (!listWorkFiles().includes(file)) return null;
  return parseWorkFile(file);
}

export function getShipLog() {
  const dated = getAllWork()
    .filter((item) => item.shipped)
    .sort((a, b) => (a.shipped! < b.shipped! ? 1 : -1));
  const undated = getAllWork().filter((item) => !item.shipped);
  return { dated, undated };
}

export function formatShipDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

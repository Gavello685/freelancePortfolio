import { z } from "zod";

export const healthRequestSchema = z.object({
  url: z.string().min(1).max(2048),
});

export type FindingBucket = "now" | "soon" | "fine";
export type FindingCategory = "speed" | "mobile" | "seo" | "accessibility";

export type Finding = {
  id: string;
  bucket: FindingBucket;
  category: FindingCategory;
  title: string;
  detail: string;
};

export type CategoryScore = {
  id: FindingCategory;
  label: string;
  score: number | null;
};

export type HealthReport = {
  url: string;
  domain: string;
  fetchedAt: string;
  scores: CategoryScore[];
  headline: string;
  findings: Finding[];
  overall: number | null;
};

export type HealthErrorCode =
  | "invalid_url"
  | "blocked"
  | "quota"
  | "missing_key"
  | "upstream"
  | "rate_limited";

export type HealthError = {
  ok: false;
  code: HealthErrorCode;
  message: string;
};

export type HealthSuccess = {
  ok: true;
  report: HealthReport;
};

export type HealthResponse = HealthSuccess | HealthError;

export function bucketLabel(bucket: FindingBucket) {
  if (bucket === "now") return "Fix now";
  if (bucket === "soon") return "Worth fixing";
  return "Fine";
}

export function categoryLabel(category: FindingCategory) {
  if (category === "speed") return "Speed";
  if (category === "mobile") return "Mobile";
  if (category === "seo") return "SEO";
  return "Accessibility";
}

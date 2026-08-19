import { notFound } from "next/navigation";
import { getAllWork, getWorkSource } from "@/lib/mdx";
import { ogImage, size } from "@/lib/og";

export const contentType = "image/png";
export { size };

export function generateStaticParams() {
  return getAllWork().map((item) => ({ slug: item.slug }));
}

export default async function WorkOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const source = getWorkSource(slug);
  if (!source) notFound();
  return ogImage(source.ogTitle || source.title, "Case study");
}

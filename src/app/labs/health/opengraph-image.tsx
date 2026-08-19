import { ogImage, size } from "@/lib/og";

export const alt = "Site Health Check";
export const contentType = "image/png";
export { size };

export default function Image() {
  return ogImage("Site Health Check", "Lab");
}

import { ogImage, size } from "@/lib/og";

export const alt = "Scope Builder";
export const contentType = "image/png";
export { size };

export default function Image() {
  return ogImage("Scope Builder", "Lab");
}

import { ogImage, size } from "@/lib/og";

export const alt = "About Hayden Kelly";
export const contentType = "image/png";
export { size };

export default function Image() {
  return ogImage("About", "Hayden Kelly");
}

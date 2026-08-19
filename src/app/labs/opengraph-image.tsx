import { ogImage, size } from "@/lib/og";

export const alt = "Labs";
export const contentType = "image/png";
export { size };

export default function Image() {
  return ogImage("Labs", "Hayden Kelly");
}

import { ogImage, size } from "@/lib/og";

export const alt = "Services";
export const contentType = "image/png";
export { size };

export default function Image() {
  return ogImage("Services", "Hayden Kelly");
}

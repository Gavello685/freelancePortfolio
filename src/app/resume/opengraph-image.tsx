import { ogImage, size } from "@/lib/og";

export const alt = "Resume";
export const contentType = "image/png";
export { size };

export default function Image() {
  return ogImage("Resume", "Hayden Kelly");
}

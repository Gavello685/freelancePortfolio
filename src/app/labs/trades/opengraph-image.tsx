import { ogImage, size } from "@/lib/og";

export const alt = "Congressional Trade Tracker";
export const contentType = "image/png";
export { size };

export default function Image() {
  return ogImage("Congressional Trade Tracker", "Lab");
}

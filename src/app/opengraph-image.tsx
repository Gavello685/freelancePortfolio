import { site } from "@/content/site";
import { ogImage, size } from "@/lib/og";

export const alt = site.headline;
export { size };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return ogImage(site.headline);
}

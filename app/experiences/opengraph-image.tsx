import { renderOg, ogSize } from "@/lib/og";
import { site } from "@/data/site";

export const alt = `${site.brandName} — The fleet`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg("Every truck has", "its own personality.", "The fleet");
}

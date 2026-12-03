import { renderOg, ogSize } from "@/lib/og";
import { site } from "@/data/site";

export const alt = `${site.brandName} — Gallery`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg("Nights the family", "still talks about.", "Gallery");
}

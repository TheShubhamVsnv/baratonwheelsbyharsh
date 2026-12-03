import { renderOg, ogSize } from "@/lib/og";
import { site } from "@/data/site";

export const alt = `${site.brandName} — The man behind the truck`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg("Meet", "Harsh.", "The man behind the truck");
}

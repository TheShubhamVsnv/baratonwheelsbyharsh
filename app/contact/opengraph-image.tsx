import { renderOg, ogSize } from "@/lib/og";
import { site } from "@/data/site";

export const alt = `${site.brandName} — Contact`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg("Let's plan", "your entry.", "Contact");
}

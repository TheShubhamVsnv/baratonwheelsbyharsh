import { renderOg, ogSize } from "@/lib/og";
import { site } from "@/data/site";

export const alt = `${site.brandName} — LED baraat trucks & DJ on wheels`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg("Your baraat deserves a stage.", "We bring it to your gate.", `Baraat trucks · ${site.city}`);
}

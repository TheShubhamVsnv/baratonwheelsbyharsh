import { site } from "./site";

// TODO(Harsh): replace with 20–40 real photos in /public/images/gallery and update alt text.
export type GalleryImage = { src: string; alt: string; size?: "tall" | "wide" | "big" };

const kinds = [
  "double decker baraat truck at night",
  "LED baraat truck with name board",
  "live dhol players in the baraat",
  "groom entry with cold pyros",
  "crowd dancing behind the DJ truck",
  "CO2 jets on the beat",
];

const sizes: GalleryImage["size"][] = ["big", undefined, "tall", undefined, "wide", undefined, undefined, "tall", undefined, "wide", "big", undefined];

// Harsh's real photos first; placeholders fill the rest until more arrive.
const real: GalleryImage[] = [
  { src: "/images/trucks/double-decker-night.jpg", alt: `${site.brandName} double decker baraat truck lit up at night in ${site.city}`, size: "big" },
  { src: "/images/trucks/double-decker-day.jpg", alt: `${site.brandName} double decker DJ truck with LED name board, Rajasthan`, size: "wide" },
  { src: "/images/gallery/poster.jpg", alt: `${site.brandName} — Baraat on Wheels by ${site.ownerFullName}`, size: "tall" },
];

const placeholders: GalleryImage[] = Array.from({ length: 9 }, (_, i) => ({
  src: `/images/gallery/g-${(i % 8) + 1}.svg`,
  alt: `${site.brandName} ${kinds[i % kinds.length]} in ${site.city}`,
  size: sizes[i + 3],
}));

export const gallery: GalleryImage[] = [...real, ...placeholders];

// Coverflow skips the poster (its text would be cut off in the 4:3 frame).
export const coverflow = gallery.filter((g) => !g.src.includes("poster")).slice(0, 8);

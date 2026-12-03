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

export const gallery: GalleryImage[] = Array.from({ length: 12 }, (_, i) => ({
  src: `/images/gallery/g-${(i % 8) + 1}.svg`,
  alt: `${site.brandName} ${kinds[i % kinds.length]} in ${site.city}`,
  size: sizes[i],
}));

export const coverflow = gallery.slice(0, 8);

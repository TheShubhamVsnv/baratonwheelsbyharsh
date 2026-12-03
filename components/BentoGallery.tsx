"use client";

import { useState } from "react";
import type { GalleryImage } from "@/data/gallery";
import Photo from "./Photo";
import Reveal from "./Reveal";
import Lightbox from "./Lightbox";

const span: Record<string, string> = {
  big: "col-span-2 row-span-2",
  tall: "row-span-2",
  wide: "col-span-2",
};

export default function BentoGallery({ images }: { images: GalleryImage[] }) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <div className="grid auto-rows-[160px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[200px] md:grid-cols-4 md:gap-4">
        {images.map((img, i) => (
          <Reveal key={i} delay={(i % 4) * 0.06} className={img.size ? span[img.size] : ""}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Open photo: ${img.alt}`}
              className="group frame relative block h-full w-full transition-colors duration-500 hover:border-accent"
            >
              <Photo src={img.src} alt={img.alt} fill sizes="(max-width:768px) 50vw, 25vw" className="object-cover !rounded-none transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105" />
            </button>
          </Reveal>
        ))}
      </div>
      <Lightbox images={images} index={index} setIndex={setIndex} />
    </>
  );
}

"use client";

import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryImage } from "@/data/gallery";
import Photo from "./Photo";
import Portal from "./Portal";
import { useFocusTrap } from "./TruckModal";

export default function Lightbox({ images, index, setIndex }: { images: GalleryImage[]; index: number | null; setIndex: (i: number | null) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setIndex(null), [setIndex]);
  useFocusTrap(index !== null, ref, close);
  const n = images.length;
  const go = useCallback((d: number) => index !== null && setIndex((index + d + n) % n), [index, n, setIndex]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, go]);

  return (
    <Portal>
    <AnimatePresence>
      {index !== null && (
        <motion.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
          data-lenis-prevent
        >
          <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <X size={20} />
          </button>
          <p className="absolute left-5 top-6 text-[13px] font-semibold tracking-[0.2em] text-white/70" aria-live="polite">
            {index + 1} / {n}
          </p>
          <button type="button" onClick={(e) => (e.stopPropagation(), go(-1))} aria-label="Previous photo" className="absolute left-3 z-10 hidden h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:grid">
            <ChevronLeft size={22} />
          </button>
          <button type="button" onClick={(e) => (e.stopPropagation(), go(1))} aria-label="Next photo" className="absolute right-3 z-10 hidden h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:grid">
            <ChevronRight size={22} />
          </button>
          <motion.div
            key={index}
            className="relative h-[75vh] w-[92vw] max-w-6xl"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, i) => {
              if (i.offset.x < -50) go(1);
              if (i.offset.x > 50) go(-1);
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <Photo src={images[index].src} alt={images[index].alt} fill sizes="92vw" className="pointer-events-none object-contain" draggable={false} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </Portal>
  );
}

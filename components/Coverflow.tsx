"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryImage } from "@/data/gallery";
import Photo from "./Photo";

export default function Coverflow({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState(Math.floor(images.length / 2) - 1);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const wheelLock = useRef(0);
  const n = images.length;

  const go = useCallback((d: number) => setActive((a) => (a + d + n) % n), [n]);

  useEffect(() => {
    if (reduce || paused) return;
    const t = setInterval(() => go(1), 4500);
    return () => clearInterval(t);
  }, [go, reduce, paused]);

  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) < Math.abs(e.deltaY) || Math.abs(e.deltaX) < 12) return;
    const now = Date.now();
    if (now - wheelLock.current < 450) return;
    wheelLock.current = now;
    go(e.deltaX > 0 ? 1 : -1);
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onWheel={onWheel}
      role="region"
      aria-roledescription="carousel"
      aria-label="Recent baraats"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <motion.div
        className="relative mx-auto h-[300px] cursor-grab touch-pan-y select-none sm:h-[400px] lg:h-[480px] [perspective:1400px] active:cursor-grabbing"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.15}
        onDragEnd={(_, info) => {
          if (info.offset.x < -50) go(1);
          else if (info.offset.x > 50) go(-1);
        }}
      >
        {images.map((img, i) => {
          let off = i - active;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const abs = Math.abs(off);
          const visible = abs <= 3;
          return (
            <motion.button
              type="button"
              key={i}
              onClick={() => (off === 0 ? null : go(off))}
              aria-label={off === 0 ? img.alt : `Show image ${i + 1}`}
              aria-hidden={!visible}
              tabIndex={visible ? 0 : -1}
              className="frame absolute left-1/2 top-1/2 aspect-[4/3] w-[72%] max-w-[640px] -translate-x-1/2 -translate-y-1/2 bg-[#0d0508] sm:w-[58%]"
              style={{ zIndex: 10 - abs, transformStyle: "preserve-3d" }}
              animate={{
                x: `${off * 52}%`,
                rotateY: off === 0 ? 0 : off > 0 ? -30 : 30,
                scale: off === 0 ? 1 : 0.78 - abs * 0.04,
                opacity: visible ? (off === 0 ? 1 : 1 - abs * 0.28) : 0,
                filter: off === 0 ? "brightness(1)" : `brightness(${0.55 - abs * 0.08})`,
              }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <Photo src={img.src} alt={img.alt} fill sizes="(max-width: 640px) 75vw, 640px" className="pointer-events-none object-cover !rounded-none" draggable={false} />
            </motion.button>
          );
        })}
      </motion.div>
      <div className="mt-10 flex items-center justify-center gap-4">
        <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="grid h-11 w-11 place-items-center rounded-[12px] border border-line text-ink hover:border-accent">
          <ChevronLeft size={18} />
        </button>
        <div className="flex gap-1.5" aria-hidden="true">
          {images.map((_, i) => (
            <span key={i} className={`h-1 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-accent" : "w-1.5 bg-line"}`} />
          ))}
        </div>
        <button type="button" onClick={() => go(1)} aria-label="Next image" className="grid h-11 w-11 place-items-center rounded-[12px] border border-line text-ink hover:border-accent">
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

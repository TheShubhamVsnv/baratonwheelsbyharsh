"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, X } from "lucide-react";
import type { Truck } from "@/data/trucks";
import { waLink, waMessages } from "@/lib/whatsapp";
import Photo from "./Photo";
import Portal from "./Portal";
import { WhatsAppIcon } from "./BrandIcons";
import { EASE } from "./Reveal";

function useFocusTrap(open: boolean, ref: React.RefObject<HTMLElement | null>, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const el = ref.current;
    const sel = 'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])';
    el?.querySelector<HTMLElement>(sel)?.focus();
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !el) return;
      const f = Array.from(el.querySelectorAll<HTMLElement>(sel));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lenis?.start();
      prev?.focus();
    };
  }, [open, ref, onClose]);
}

export { useFocusTrap };

export default function TruckModal({ truck, onClose }: { truck: Truck | null; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  // Slide index is tied to the truck it was set for, so a newly opened truck starts at photo 1.
  const [pos, setPos] = useState<{ slug?: string; i: number }>({ i: 0 });
  const slide = pos.slug === truck?.slug ? pos.i : 0;
  const setSlide = (fn: number | ((s: number) => number)) =>
    setPos({ slug: truck?.slug, i: typeof fn === "function" ? fn(slide) : fn });
  const close = useCallback(() => onClose(), [onClose]);
  useFocusTrap(!!truck, ref, close);

  return (
    <Portal>
    <AnimatePresence>
      {truck && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 backdrop-blur-md md:items-center md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
          data-lenis-prevent
        >
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby="truck-modal-title"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="card relative flex h-[100svh] w-full max-w-5xl flex-col overflow-y-auto md:grid md:h-auto md:max-h-[90vh] md:grid-cols-2 max-md:!rounded-none"
          >
            <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-black/50 text-white backdrop-blur hover:bg-black/70">
              <X size={18} />
            </button>

            {/* Slider */}
            <div className="relative aspect-[4/3] shrink-0 overflow-hidden bg-[#0d0508] md:aspect-auto md:min-h-[520px] md:rounded-l-[6px]">
              <motion.div
                className="flex h-full"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_, i) => {
                  if (i.offset.x < -40) setSlide((s) => Math.min(s + 1, truck.images.length - 1));
                  if (i.offset.x > 40) setSlide((s) => Math.max(s - 1, 0));
                }}
                animate={{ x: `-${slide * 100}%` }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                {truck.images.map((src, i) => (
                  <div key={i} className="relative h-full w-full shrink-0">
                    <Photo src={src} alt={`${truck.name} photo ${i + 1}`} fill sizes="(max-width:768px) 100vw, 512px" className="pointer-events-none object-cover !rounded-none" draggable={false} />
                  </div>
                ))}
              </motion.div>
              <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
                {truck.images.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSlide(i)}
                    aria-label={`Photo ${i + 1}`}
                    aria-current={i === slide}
                    className={`h-2 rounded-full transition-all ${i === slide ? "w-6 bg-white" : "w-2 bg-white/50"}`}
                  />
                ))}
              </div>
            </div>

            {/* Details */}
            <div className="flex flex-col p-7 md:p-10">
              <p className="eyebrow !text-[11px]">{truck.tag}</p>
              <h2 id="truck-modal-title" className="mt-2 font-serif text-[40px] font-semibold leading-tight text-ink">{truck.name}</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-body">{truck.description}</p>
              <p className="eyebrow mt-8">What&apos;s included</p>
              <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                {truck.included.map((x) => (
                  <li key={x} className="flex items-start gap-2.5 text-[15px] text-body">
                    <Check size={17} className="mt-0.5 shrink-0 text-accent" />
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-3 pt-10 sm:flex-row">
                <button type="button" onClick={close} className="btn btn-outline">Close</button>
                <a href={waLink(waMessages.truck(truck.name))} target="_blank" rel="noopener noreferrer" className="btn btn-primary sm:flex-1">
                  <WhatsAppIcon size={18} /> Book This Truck on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </Portal>
  );
}

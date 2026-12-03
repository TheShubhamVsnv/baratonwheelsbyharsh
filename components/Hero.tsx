"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Truck } from "lucide-react";
import { site } from "@/data/site";
import { waLink, waMessages } from "@/lib/whatsapp";
import Photo from "./Photo";
import HeroSparks from "./HeroSparks";
import { EASE } from "./Reveal";

const up = (i: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: EASE, delay: 0.5 + i * 0.12 },
});

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-bg">
      {/* Harsh's double decker truck at night. Swap for a muted <video> loop later if wanted. */}
      <motion.div className="absolute inset-0" initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 2, ease: EASE }}>
        <Photo src="/images/trucks/double-decker-night.jpg" alt="" fill priority quality={80} sizes="100vw" className="object-cover object-[75%_center] !rounded-none" />
      </motion.div>
      {/* Scrims follow the theme: wine-black at night, warm cream by day, so text always reads */}
      <div className="hero-scrim absolute inset-0" />
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-bg to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
      <HeroSparks />

      <div className="container-x relative z-10 pb-24 pt-32">
        <h1 className="sr-only">
          {site.brandName} — Premium LED Baraat Truck &amp; DJ on Wheels in {site.city}
        </h1>
        <motion.p {...up(0)} className="mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-[var(--glow)] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-accent backdrop-blur">
          <Truck size={14} strokeWidth={1.6} /> Harsh&apos;s Baraat Trucks — {site.city}
        </motion.p>
        <p className="h1 max-w-4xl">
          <motion.span {...up(1)} className="block">Your baraat deserves a stage.</motion.span>
          <motion.span {...up(2)} className="grad-text block">We bring it to your gate.</motion.span>
        </p>
        <motion.p {...up(3)} className="mt-7 max-w-[56ch] text-[17px] leading-relaxed text-body md:text-[19px]">
          LED trucks, double-decker DJ stages, live dhol and cold pyros. One moving celebration that follows the groom from the gate to the mandap.
        </motion.p>
        <motion.div {...up(4)} className="mt-10 flex flex-wrap gap-3">
          <Link href="/experiences" className="btn btn-outline">Explore the Fleet</Link>
          <a href={waLink(waMessages.general())} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Check My Date <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-muted" aria-hidden="true">
        <span className="text-[10px] font-semibold tracking-[0.4em]">SCROLL</span>
        <span className="relative h-12 w-px overflow-hidden bg-white/10">
          <span className="scroll-line absolute inset-0 bg-accent" />
        </span>
      </div>
    </section>
  );
}

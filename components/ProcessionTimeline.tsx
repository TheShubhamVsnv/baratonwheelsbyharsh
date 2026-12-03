"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { Crown, Flame, Music, Truck } from "lucide-react";
import { procession } from "@/data/procession";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const icons = { truck: Truck, music: Music, flame: Flame, crown: Crown };

/** "How the night unfolds": a road that lights up as you scroll, with a truck driving along it. */
export default function ProcessionTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const fill = useTransform(progress, [0, 1], reduce ? [1, 1] : [0, 1]);
  const truckTop = useTransform(progress, (v) => `${(reduce ? 1 : v) * 100}%`);

  return (
    <section className="section bg-band border-y border-line overflow-hidden">
      <div className="container-x">
        <SectionHeading eyebrow="The night, step by step" line1="How the night" line2="unfolds." />

        <ol ref={ref} className="relative mx-auto mt-16 max-w-4xl md:mt-20">
          {/* Road */}
          <div className="absolute bottom-2 left-[19px] top-2 w-[2px] bg-line md:left-1/2 md:-translate-x-1/2" aria-hidden="true">
            <motion.div className="absolute inset-0 origin-top bg-[linear-gradient(180deg,#ff4d8d,#ff8a00)]" style={{ scaleY: fill }} />
          </div>
          {/* Truck rides above the stop icons */}
          <div className="pointer-events-none absolute bottom-2 left-[19px] top-2 z-10 w-[2px] md:left-1/2 md:-translate-x-1/2" aria-hidden="true">
            <motion.div
              className="absolute left-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full [background:var(--btn-grad)] text-[var(--btn-text)] shadow-[0_0_24px_rgba(255,77,141,.6)]"
              style={{ top: truckTop }}
            >
              <Truck size={18} strokeWidth={1.8} />
            </motion.div>
          </div>

          {procession.map((step, i) => {
            const Icon = icons[step.icon];
            const right = i % 2 === 1;
            return (
              <li key={step.title} className={`relative pb-14 pl-16 last:pb-0 md:w-1/2 md:pl-0 ${right ? "md:ml-auto md:pl-14" : "md:pr-14 md:text-right"}`}>
                <span
                  className={`absolute top-1 grid h-10 w-10 place-items-center rounded-full border border-line bg-bg text-accent left-0 ${right ? "md:-left-5" : "md:left-auto md:-right-5"}`}
                  aria-hidden="true"
                >
                  <Icon size={17} strokeWidth={1.6} />
                </span>
                <Reveal delay={0.05}>
                  <p className="caps text-marigold">{step.time}</p>
                  <h3 className="mt-2 font-serif text-[28px] font-semibold leading-tight text-ink md:text-[32px]">{step.title}</h3>
                  <p className={`mt-2 max-w-[40ch] text-[15px] leading-relaxed text-body ${right ? "" : "md:ml-auto"}`}>{step.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

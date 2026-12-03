"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Sparkles } from "lucide-react";
import Photo from "./Photo";
import Reveal from "./Reveal";

export default function QuoteBand({ line1, line2, attribution, image = "/images/quote-band.svg" }: { line1: string; line2: string; attribution: string; image?: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-12%", "12%"]);

  return (
    <section ref={ref} className="theme-dark-band relative overflow-hidden bg-[#0d0508] py-36 md:py-48">
      <motion.div className="absolute -inset-y-[15%] inset-x-0" style={{ y }}>
        <Photo src={image} alt="" fill sizes="100vw" className="object-cover !rounded-none" />
      </motion.div>
      <div className="absolute inset-0 bg-[#0d0508]/80" />
      <Reveal className="container-x relative text-center">
        <Sparkles size={26} strokeWidth={1.3} className="mx-auto mb-8 text-marigold" aria-hidden="true" />
        <blockquote className="h2 !text-[clamp(2.4rem,5.5vw,4.5rem)]">
          <span className="block">{line1}</span>
          <span className="grad-text block">{line2}</span>
        </blockquote>
        <p className="caps mt-10 text-muted">— {attribution}</p>
      </Reveal>
    </section>
  );
}

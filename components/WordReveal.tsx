"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

function Word({ children, progress, range, className }: { children: string; progress: MotionValue<number>; range: [number, number]; className?: string }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className={className}>
      {children}{" "}
    </motion.span>
  );
}

/** Each word lights up from ~15% opacity as the section scrolls through the viewport. */
export default function WordReveal({ line1, line2 }: { line1: string; line2: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = [...line1.split(" ").map((w) => ({ w, l: 1 })), ...line2.split(" ").map((w) => ({ w, l: 2 }))];

  if (reduce) {
    return (
      <h2 ref={ref} className="h2 !text-[clamp(2.6rem,6vw,5rem)]">
        <span className="block">{line1}</span>
        <span className="grad-text block">{line2}</span>
      </h2>
    );
  }

  return (
    <h2 ref={ref} className="h2 !text-[clamp(2.6rem,6vw,5rem)]" aria-label={`${line1} ${line2}`}>
      {[1, 2].map((l) => (
        <span key={l} className="block" aria-hidden="true">
          {words.map((x, i) =>
            x.l === l ? (
              <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} className={l === 2 ? "grad-text" : ""}>
                {x.w}
              </Word>
            ) : null,
          )}
        </span>
      ))}
    </h2>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import type { Stat } from "@/data/stats";

function Counter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);
  const target = stat.value ?? 0;

  useEffect(() => {
    if (!inView || stat.value === null || reduce) return;
    const c = animate(0, target, { duration: 1.5, ease: [0.22, 1, 0.36, 1], onUpdate: setVal });
    return () => c.stop();
  }, [inView, target, reduce, stat.value]);

  const shown = reduce ? target : val;
  return (
    <span ref={ref} className="font-serif text-[clamp(3rem,6vw,4.5rem)] font-semibold leading-none text-accent tabular-nums">
      {stat.value === null ? "—" : `${shown.toFixed(stat.decimals ?? 0)}${stat.suffix ?? ""}`}
    </span>
  );
}

export default function StatsCounter({ stats }: { stats: Stat[] }) {
  return (
    <dl className="grid grid-cols-2 gap-y-12 md:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col-reverse items-center gap-3 text-center">
          <dt className="caps text-muted">{s.label}</dt>
          <dd>
            <Counter stat={s} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

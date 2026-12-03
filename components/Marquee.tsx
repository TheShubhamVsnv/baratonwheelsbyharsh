import { Sparkles } from "lucide-react";
import { marquee } from "@/data/copy";

export default function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="marquee relative overflow-hidden border-y border-line py-5" aria-label={marquee.join(", ")}>
      <div className="marquee-track flex w-max" aria-hidden="true">
        {[0, 1].map((g) => (
          <div key={g} className="flex shrink-0 items-center">
            {items.map((m, i) => (
              <span key={`${g}-${i}`} className="flex items-center gap-4 px-5 text-[13px] font-semibold uppercase tracking-[0.26em] text-accent">
                <Sparkles size={14} strokeWidth={1.6} className="text-marigold" />
                {m}
                <span className="text-muted">•</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

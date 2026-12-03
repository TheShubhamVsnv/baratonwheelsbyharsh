import { Star } from "lucide-react";
import type { Review } from "@/data/reviews";
import Photo from "./Photo";
import Reveal from "./Reveal";

export default function Testimonials({ reviews }: { reviews: Review[] }) {
  return (
    <div className="no-scrollbar -mx-5 mt-16 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 pt-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-1">
      {reviews.map((r, i) => (
        <Reveal key={i} delay={i * 0.1} className="card flex w-[85%] shrink-0 snap-center flex-col p-8 md:w-auto">
          <div className="flex gap-1 text-accent" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, k) => (
              <Star key={k} size={16} fill="currentColor" strokeWidth={0} />
            ))}
          </div>
          <blockquote className="mt-6 flex-1 font-serif text-[23px] italic leading-snug text-ink">&ldquo;{r.quote}&rdquo;</blockquote>
          <div className="mt-8 flex items-center gap-3 border-t border-line pt-6">
            {r.photo ? (
              <Photo src={r.photo} alt={r.names} width={44} height={44} className="h-11 w-11 !rounded-full object-cover" />
            ) : (
              <span className="grid h-11 w-11 place-items-center rounded-full [background:var(--btn-grad)] font-serif text-lg font-semibold text-[var(--btn-text)]" aria-hidden="true">
                {r.names.replace(/[^A-Za-z]/g, "").charAt(0) || "♥"}
              </span>
            )}
            <div>
              <p className="text-[15px] font-semibold text-ink">{r.names}</p>
              <p className="text-[13px] text-muted">{r.city}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

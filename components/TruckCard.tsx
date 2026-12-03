"use client";

import { ArrowRight } from "lucide-react";
import type { Truck } from "@/data/trucks";
import { waLink, waMessages } from "@/lib/whatsapp";
import Photo from "./Photo";

/** Dark: tall image card with text on the photo. Light: photo on top, text below on the white card. */
export default function TruckCard({ truck, onDetails, priority }: { truck: Truck; onDetails: () => void; priority?: boolean }) {
  const buttons = (
    <div className="mt-6 flex gap-3">
      <button type="button" onClick={onDetails} className="btn btn-outline btn-sm flex-1" aria-haspopup="dialog">
        Details
      </button>
      <a href={waLink(waMessages.truck(truck.name))} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm flex-1">
        Ask Price <ArrowRight size={16} />
      </a>
    </div>
  );

  const text = (
    <>
      <p className="eyebrow !text-[11px]">{truck.tag}</p>
      <h3 className="mt-2 font-serif text-[30px] font-semibold leading-tight text-ink">{truck.name}</h3>
      <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-body">{truck.description}</p>
    </>
  );

  return (
    <article className="card card-hover group h-full overflow-hidden">
      {/* Dark theme layout */}
      <div className="relative hidden aspect-[3/4] dark:block">
        <Photo src={truck.images[0]} alt={`${truck.name} baraat truck`} fill priority={priority} sizes="(max-width:768px) 100vw, 400px" className="object-cover !rounded-[6px] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105" />
        <div className="absolute inset-0 rounded-[6px] bg-gradient-to-t from-[#0d0508] via-[#0d0508]/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
          {text}
          {buttons}
        </div>
      </div>
      {/* Light theme layout */}
      <div className="flex h-full flex-col dark:hidden">
        <div className="relative m-[6px] mb-0 aspect-[4/3] overflow-hidden rounded-[4px]">
          <Photo src={truck.images[0]} alt={`${truck.name} baraat truck`} fill sizes="(max-width:768px) 100vw, 400px" className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105" />
        </div>
        <div className="flex flex-1 flex-col p-6 md:p-7">
          {text}
          <div className="mt-auto">{buttons}</div>
        </div>
      </div>
    </article>
  );
}

"use client";

import { useState } from "react";
import type { Truck } from "@/data/trucks";
import TruckCard from "./TruckCard";
import TruckModal from "./TruckModal";
import Reveal from "./Reveal";

export default function FleetGrid({ trucks }: { trucks: Truck[] }) {
  const [open, setOpen] = useState<Truck | null>(null);
  return (
    <>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {trucks.map((t, i) => (
          <Reveal key={t.slug} delay={(i % 3) * 0.1}>
            <TruckCard truck={t} onDetails={() => setOpen(t)} />
          </Reveal>
        ))}
      </div>
      <TruckModal truck={open} onClose={() => setOpen(null)} />
    </>
  );
}

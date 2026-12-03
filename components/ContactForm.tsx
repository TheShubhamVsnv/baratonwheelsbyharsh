"use client";

import { useState } from "react";
import { WhatsAppIcon } from "./BrandIcons";
import { waLink, waMessages } from "@/lib/whatsapp";

export default function ContactForm({ truckNames }: { truckNames: string[] }) {
  const [errors, setErrors] = useState<{ name?: string; date?: string }>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const d = {
      name: String(f.get("name") || "").trim(),
      date: String(f.get("date") || ""),
      city: String(f.get("city") || "").trim(),
      truck: String(f.get("truck") || ""),
      notes: String(f.get("notes") || "").trim(),
    };
    const errs: typeof errors = {};
    if (!d.name) errs.name = "Please tell us your name.";
    if (!d.date) errs.date = "Please pick your wedding date.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      (e.currentTarget.elements.namedItem(errs.name ? "name" : "date") as HTMLElement)?.focus();
      return;
    }
    const pretty = new Date(d.date + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
    window.open(waLink(waMessages.contact({ ...d, date: pretty })), "_blank", "noopener,noreferrer");
  }

  const label = "eyebrow mb-2 block !text-[11px]";
  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-6 p-7 md:p-10">
      <div>
        <label htmlFor="name" className={label}>Your Name</label>
        <input id="name" name="name" autoComplete="name" className="field" placeholder="e.g. Rahul Sharma" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
        {errors.name && <p id="name-err" className="mt-2 text-[13px] text-accent-strong">{errors.name}</p>}
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="date" className={label}>Wedding Date</label>
          <input id="date" name="date" type="date" className="field" aria-invalid={!!errors.date} aria-describedby={errors.date ? "date-err" : undefined} />
          {errors.date && <p id="date-err" className="mt-2 text-[13px] text-accent-strong">{errors.date}</p>}
        </div>
        <div>
          <label htmlFor="city" className={label}>City / Venue</label>
          <input id="city" name="city" className="field" placeholder="e.g. Pushkar, XYZ Resort" />
        </div>
      </div>
      <div>
        <label htmlFor="truck" className={label}>Truck</label>
        <select id="truck" name="truck" className="field" defaultValue="Not sure yet">
          {truckNames.map((t) => (
            <option key={t}>{t}</option>
          ))}
          <option>Not sure yet</option>
        </select>
      </div>
      <div>
        <label htmlFor="notes" className={label}>Tell us about your baraat</label>
        <textarea id="notes" name="notes" rows={4} className="field resize-y" placeholder="Route length, number of guests, add-ons you like…" />
      </div>
      <p className="text-[13px] text-muted">This opens WhatsApp with your details filled in.</p>
      <button type="submit" className="btn btn-primary w-full">
        <WhatsAppIcon size={18} /> Send on WhatsApp
      </button>
    </form>
  );
}

import type { Metadata } from "next";
import { MapPin, Phone, Route } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { InstagramIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { site } from "@/data/site";
import { trucks } from "@/data/trucks";
import { waLink, waMessages } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: `Check your wedding date for a baraat truck in ${site.city}. Send Harsh your details on WhatsApp and get a full plan with price in 24 hours.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const rows = [
    { Icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
    { Icon: InstagramIcon, label: "Instagram", value: site.instagramHandle, href: site.instagramUrl },
    { Icon: MapPin, label: "Address", value: site.address, href: site.mapsUrl },
    { Icon: Route, label: "Service Area", value: `${site.serviceCities.join(" · ")} · ${site.serviceArea}` },
  ];
  return (
    <>
      <PageHero eyebrow="Contact" line1="Let's plan" line2="your entry." sub="Fill this in and Harsh will reply on WhatsApp with a full plan and price within 24 hours." />
      <section className="pb-24 md:pb-32">
        <div className="container-x grid items-start gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <ContactForm truckNames={trucks.map((t) => t.name)} />
          </Reveal>
          <Reveal delay={0.12} className="card p-7 md:p-10">
            <h2 className="font-serif text-[34px] font-semibold leading-tight text-ink">In a hurry?</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-body">Skip the form. Message Harsh directly and you&apos;ll usually hear back within a few hours.</p>
            <a href={waLink(waMessages.general())} target="_blank" rel="noopener noreferrer" className="btn btn-green mt-7 w-full">
              <WhatsAppIcon size={20} /> Chat on WhatsApp
            </a>
            <ul className="mt-9 space-y-6 border-t border-line pt-8">
              {rows.map(({ Icon, label, value, href }) => (
                <li key={label} className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-accent">
                    <Icon size={17} strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="caps text-muted">{label}</p>
                    {href ? (
                      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="mt-1 block text-[15px] text-ink hover:text-accent">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-1 text-[15px] text-ink">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FleetGrid from "@/components/FleetGrid";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { trucks } from "@/data/trucks";
import { addons } from "@/data/addons";
import { site } from "@/data/site";
import { waLink, waMessages } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Experiences",
  description: `Compare our LED baraat trucks, double decker DJ truck and DJ on wheels packages in ${site.city}. See what's included and book on WhatsApp.`,
  alternates: { canonical: "/experiences" },
};

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        eyebrow="The fleet"
        line1="Every truck has"
        line2="its own personality."
        sub="Pick a truck to start with. Harsh's team will shape the music, lights and entry around your wedding."
      />
      <section className="pb-24 md:pb-32">
        <div className="container-x">
          <FleetGrid trucks={trucks} />
        </div>
      </section>

      <section className="section bg-band border-y border-line">
        <div className="container-x grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <SectionHeading eyebrow="Extras" line1="Add a little" line2="more magic." align="left">
            <p className="mt-6 max-w-[48ch] text-[17px] leading-relaxed text-body">
              Stack any of these on top of your truck. Tell us the vibe and we&apos;ll time each one to the beat.
            </p>
            <a href={waLink(waMessages.addons())} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-9">
              <WhatsAppIcon size={18} /> Plan My Add-ons on WhatsApp
            </a>
          </SectionHeading>
          <Reveal className="card p-7 md:p-10">
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {addons.map((a) => (
                <li key={a} className="flex items-start gap-3 text-[16px] text-body">
                  <span className="mt-0.5 text-marigold" aria-hidden="true">✦</span>
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}

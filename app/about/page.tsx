import type { Metadata } from "next";
import { Clock, ShieldCheck, Users } from "lucide-react";
import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import Ornament from "@/components/Ornament";
import SectionHeading from "@/components/SectionHeading";
import QuoteBand from "@/components/QuoteBand";
import { InstagramIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { site } from "@/data/site";
import { values } from "@/data/copy";
import { waLink, waMessages } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About",
  description: `Meet Harsh, the founder behind ${site.brandName} — LED baraat trucks and DJ on wheels in ${site.city}.`,
  alternates: { canonical: "/about" },
};

const icons = { clock: Clock, users: Users, shield: ShieldCheck };

export default function AboutPage() {
  return (
    <>
      <section className="pb-20 pt-36 md:pb-28 md:pt-44">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <Reveal>
            <Ornament align="left" />
            <p className="eyebrow mb-5">The man behind the truck</p>
            <h1 className="h1">
              <span className="block">Meet</span>
              <span className="grad-text block">{site.ownerName}.</span>
            </h1>
            <div className="mt-8 max-w-[56ch] space-y-5 text-[17px] leading-relaxed text-body md:text-[18px]">
              <p>{site.founderStory[0]}</p>
              <p>
                {site.founderStory[1]} Follow the latest baraats on{" "}
                <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline-offset-4 hover:underline">
                  {site.instagramHandle}
                </a>
                .
              </p>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <InstagramIcon size={18} /> Instagram
              </a>
              <a href={waLink(waMessages.general())} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <WhatsAppIcon size={18} /> Talk to Harsh
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="card overflow-hidden">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[6px] bg-[#0e162c]">
              {site.founderPhoto ? (
                <Photo src={site.founderPhoto} alt={`${site.ownerFullName}, founder of ${site.brandName}`} fill priority sizes="(max-width:1024px) 100vw, 480px" className="object-cover" />
              ) : (
                // Until Harsh's portrait arrives, the brand logo fills the card on its own navy.
                <Photo src={site.logoFull} alt={`${site.brandName} logo`} fill priority sizes="(max-width:1024px) 100vw, 480px" className="object-contain !rounded-none pb-24" />
              )}
              <div className="absolute inset-x-0 bottom-0 rounded-b-[6px] bg-gradient-to-t from-black/85 to-transparent p-7 pt-24">
                <p className="caps text-[#ff8fb8]">Founder</p>
                <p className="mt-1 font-serif text-[34px] font-semibold leading-tight text-white">{site.ownerFullName}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-band border-y border-line">
        <div className="container-x">
          <SectionHeading eyebrow="What we care about" line1="Three things we" line2="never compromise on." />
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {values.map((v, i) => {
              const Icon = icons[v.icon];
              return (
                <Reveal key={v.title} delay={i * 0.1} className="card card-hover p-8">
                  <Icon size={30} strokeWidth={1.3} className="text-accent" aria-hidden="true" />
                  <h3 className="mt-8 font-serif text-[28px] font-semibold leading-tight text-ink">{v.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-body">{v.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <QuoteBand line1={site.founderQuote.line1} line2={site.founderQuote.line2} attribution={site.ownerFullName.toUpperCase()} />
    </>
  );
}

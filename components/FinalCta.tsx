import { site } from "@/data/site";
import { waLink, waMessages } from "@/lib/whatsapp";
import { InstagramIcon, WhatsAppIcon } from "./BrandIcons";
import Ornament from "./Ornament";
import Reveal from "./Reveal";

export default function FinalCta() {
  return (
    <section className="section relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--glow),transparent_65%)] blur-2xl" />
      <Reveal className="container-x relative text-center">
        <Ornament />
        <h2 className="h1">
          <span className="block">The muhurat is fixed.</span>
          <span className="grad-text block">Let&apos;s lock the truck.</span>
        </h2>
        <p className="mx-auto mt-7 max-w-[52ch] text-[17px] leading-relaxed text-body md:text-[19px]">
          Send Harsh your wedding date on WhatsApp and get a full plan with pricing in 24 hours.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <InstagramIcon size={18} /> See Our Reels
          </a>
          <a href={waLink(waMessages.general())} target="_blank" rel="noopener noreferrer" className="btn btn-green">
            <WhatsAppIcon size={20} /> Send My Date on WhatsApp
          </a>
        </div>
      </Reveal>
    </section>
  );
}

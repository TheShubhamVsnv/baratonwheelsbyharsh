import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { nav, site } from "@/data/site";
import { footerDescription } from "@/data/copy";
import Image from "next/image";
import Marquee from "./Marquee";
import { InstagramIcon } from "./BrandIcons";
import CopyrightYear from "./CopyrightYear";

export default function Footer() {
  return (
    <footer className="relative z-10 mt-auto">
      <Marquee />
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1.3fr]">
        <div>
          <Link href="/" aria-label={`${site.brandName} — home`} className="block w-full max-w-[280px] overflow-hidden rounded-[8px] shadow-[0_0_0_1px_rgba(212,175,55,.3)]">
            <Image src={site.logoFull} alt={`${site.brandName} logo`} width={512} height={286} className="h-auto w-full" />
          </Link>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-body">{footerDescription}</p>
          <div className="mt-6 flex gap-3">
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-full border border-line text-accent transition-colors hover:border-accent">
              <InstagramIcon size={18} />
            </a>
            <a href={site.phoneHref} aria-label={`Call ${site.phone}`} className="grid h-11 w-11 place-items-center rounded-full border border-line text-accent transition-colors hover:border-accent">
              <Phone size={18} strokeWidth={1.6} />
            </a>
          </div>
        </div>

        <div>
          <p className="eyebrow mb-5">Explore</p>
          <ul className="space-y-3">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-[15px] text-body transition-colors hover:text-accent">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-5">Contact</p>
          <ul className="space-y-3 text-[15px] text-body">
            <li>
              <a href={site.phoneHref} className="hover:text-accent">{site.phone}</a>
            </li>
            <li>
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent">{site.instagramHandle}</a>
            </li>
            <li>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-2 hover:text-accent">
                <MapPin size={16} strokeWidth={1.6} className="mt-1 shrink-0 text-accent" />
                {site.address}
              </a>
            </li>
            <li className="text-muted">Serving {site.serviceCities.join(" · ")} and {site.serviceArea.toLowerCase()}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-2 py-6 text-[13px] text-muted md:flex-row md:items-center md:justify-between">
          <p>© <CopyrightYear /> {site.brandName}. All rights reserved.</p>
          <p>Built for loud nights and on-time entries. 🥁</p>
        </div>
      </div>
    </footer>
  );
}

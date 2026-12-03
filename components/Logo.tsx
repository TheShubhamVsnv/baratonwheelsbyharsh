import Link from "next/link";
import Image from "next/image";
import { site } from "@/data/site";

/** Emblem badge from Harsh's logo + a text wordmark that matches it ("Luxury Baraat / by Harsh"). */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-3 ${className}`} aria-label={`${site.brandName} — home`}>
      <Image
        src={site.logo}
        alt=""
        width={44}
        height={44}
        priority
        className="h-11 w-11 rounded-[10px] shadow-[0_0_0_1px_rgba(212,175,55,.35),0_6px_18px_-8px_rgba(0,0,0,.5)]"
      />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[22px] font-semibold text-ink">Luxury Baraat</span>
        <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.34em] text-accent">by {site.ownerName}</span>
      </span>
    </Link>
  );
}

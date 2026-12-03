import Link from "next/link";
import Image from "next/image";
import { site } from "@/data/site";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex flex-col leading-none ${className}`} aria-label={`${site.brandName} — home`}>
      {site.logo ? (
        <Image src={site.logo} alt={site.brandName} width={140} height={40} unoptimized />
      ) : (
        <>
          <span className="font-serif text-[26px] font-semibold text-ink">{site.ownerName}</span>
          <span className="mt-1 text-[8.5px] font-semibold uppercase tracking-[0.34em] text-accent">Baraat on Wheels</span>
        </>
      )}
    </Link>
  );
}

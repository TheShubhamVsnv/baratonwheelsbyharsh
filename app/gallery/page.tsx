import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import BentoGallery from "@/components/BentoGallery";
import Reveal from "@/components/Reveal";
import { InstagramIcon } from "@/components/BrandIcons";
import { gallery } from "@/data/gallery";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Photos of our LED baraat trucks, double decker DJ trucks, live dhol and cold pyro groom entries in ${site.city} and nearby cities.`,
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="From the road" line1="Nights the family" line2="still talks about." />
      <section className="pb-24 md:pb-32">
        <div className="container-x">
          <BentoGallery images={gallery} />
          <Reveal className="mt-24 text-center">
            <h2 className="h2">
              <span className="block">Want to see it</span>
              <span className="grad-text block">moving?</span>
            </h2>
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-9">
              <InstagramIcon size={18} /> Watch the Reels
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}

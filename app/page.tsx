import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import Coverflow from "@/components/Coverflow";
import SectionHeading from "@/components/SectionHeading";
import WordReveal from "@/components/WordReveal";
import FeatureCards from "@/components/FeatureCards";
import StatsCounter from "@/components/StatsCounter";
import FleetGrid from "@/components/FleetGrid";
import QuoteBand from "@/components/QuoteBand";
import Testimonials from "@/components/Testimonials";
import FaqAccordion from "@/components/FaqAccordion";
import FinalCta from "@/components/FinalCta";
import NameInLights from "@/components/NameInLights";
import ProcessionTimeline from "@/components/ProcessionTimeline";
import Ornament from "@/components/Ornament";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { seoTitle, site } from "@/data/site";
import { coverflow } from "@/data/gallery";
import { stats } from "@/data/stats";
import { trucks } from "@/data/trucks";
import { reviews } from "@/data/reviews";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: { absolute: seoTitle("Home") },
  alternates: { canonical: "/" },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  return (
    <>
      <JsonLd data={faqLd} />
      <Hero />

      {/* 2. Coverflow */}
      <section className="section overflow-hidden">
        <SectionHeading eyebrow="Recent baraats" line1="Swipe through the celebrations" />
        <div className="mt-14">
          <Coverflow images={coverflow} />
        </div>
      </section>

      {/* 3. Why Harsh */}
      <section className="section">
        <div className="container-x">
          <Reveal>
            <Ornament align="left" />
            <p className="eyebrow mb-6">Why Harsh</p>
          </Reveal>
          <WordReveal line1="Others play music." line2="We move the whole party." />
          <Reveal className="mt-10 max-w-[60ch]">
            <p className="text-[18px] leading-relaxed text-body md:text-[20px]">
              The baraat lasts an hour, but the video stays in the family forever. Every truck is built and run by Harsh&apos;s own team in {site.city}, so the lights, sound and dhol hit exactly when the groom steps out.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 4. Features */}
      <section className="section pt-0 lg:pt-0">
        <div className="container-x">
          <SectionHeading eyebrow="What you get" line1="Everything a baraat needs." line2="All on one truck." align="left" />
          <FeatureCards />
        </div>
      </section>

      {/* 4b. Interactive LED name board */}
      <NameInLights />

      {/* 5. Stats */}
      <section className="bg-band border-y border-line py-20 md:py-24">
        <div className="container-x">
          <StatsCounter stats={stats} />
        </div>
      </section>

      {/* 5b. Procession timeline */}
      <ProcessionTimeline />

      {/* 6. Fleet preview */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Choose your ride" line1="Five trucks." line2="One for every kind of groom." align="left">
            <Link href="/experiences" className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-accent underline-offset-4 hover:underline">
              Compare all trucks <ArrowRight size={16} />
            </Link>
          </SectionHeading>
          <div className="mt-14">
            <FleetGrid trucks={trucks} />
          </div>
        </div>
      </section>

      {/* 7. Quote band */}
      <QuoteBand line1="Nobody remembers the menu." line2="Everyone remembers the entry." attribution="What families tell us after every wedding" />

      {/* 8. Testimonials */}
      <section className="section overflow-hidden">
        <div className="container-x">
          <SectionHeading eyebrow="Straight from the families" line1="Kind words" line2="from our grooms." />
          <Testimonials reviews={reviews} />
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="section bg-band border-y border-line">
        <div className="container-x">
          <SectionHeading eyebrow="Before you book" line1="Got questions?" line2="We've got answers." />
          <FaqAccordion faqs={faqs} />
        </div>
      </section>

      {/* 10. Final CTA */}
      <FinalCta />
    </>
  );
}

import SectionHeading from "./SectionHeading";

export default function PageHero({ eyebrow, line1, line2, sub }: { eyebrow: string; line1: string; line2: string; sub?: string }) {
  return (
    <section className="pb-12 pt-40 md:pb-16 md:pt-48">
      <div className="container-x">
        <SectionHeading as="h1" eyebrow={eyebrow} line1={line1} line2={line2}>
          {sub && <p className="mx-auto mt-7 max-w-[56ch] text-[17px] leading-relaxed text-body md:text-[19px]">{sub}</p>}
        </SectionHeading>
      </div>
    </section>
  );
}

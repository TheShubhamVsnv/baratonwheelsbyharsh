import { Crown, Flame, Music, Truck } from "lucide-react";
import Reveal from "./Reveal";

const features = [
  { Icon: Truck, title: "Two-Floor DJ Stage", text: "DJ on the top deck, dancers below, LED panels on every side. Guests can see the show from the back of the crowd too." },
  { Icon: Flame, title: "Cold Pyros & CO2 Blasts", text: "Sparkler fountains, CO2 bursts and confetti, all fired on the beat. Safe, smokeless, and great on camera." },
  { Icon: Music, title: "Dhol Meets DJ", text: "Real dholis play live over the DJ mix, so the energy never drops. No recorded beats, ever." },
  { Icon: Crown, title: "Your Name in Lights", text: "A big LED board with “RAHUL KI BARAAT” or any name you want, glowing on top of the truck the whole way." },
];

export default function FeatureCards() {
  return (
    <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      {features.map(({ Icon, title, text }, i) => (
        <Reveal key={title} delay={i * 0.1} className="card card-hover p-7 md:p-8">
          <Icon size={30} strokeWidth={1.3} className="text-accent" aria-hidden="true" />
          <h3 className="mt-8 font-serif text-[28px] font-semibold leading-tight text-ink">{title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-body">{text}</p>
        </Reveal>
      ))}
    </div>
  );
}

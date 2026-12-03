import { site } from "./site";

export const marquee = [
  `Made in ${site.city}`,
  "Real Dhol, Real DJ",
  "Sparks on the Drop",
  "Two-Floor Stage",
  "Your Name in Lights",
  "Every Entry, On Time",
];

export const footerDescription =
  "Harsh's team builds and runs every truck. Music, lights, dhol and pyros, planned around your entry so the family talks about it for years.";

// TODO(Harsh): replace with Harsh's own three values.
export const values = [
  { icon: "clock", title: "On time, every time", text: "The muhurat doesn't wait, so neither do we. The truck is at your gate, set up and tested, before the groom is ready." },
  { icon: "users", title: "Our own team", text: "No sub-contracting. The same crew that builds the truck runs it on your night." },
  { icon: "shield", title: "Safe by default", text: "Cold pyros, checked wiring and a crew that keeps guests at a safe distance from every effect." },
] as const;

import { site } from "./site";

// TODO(Harsh): confirm every answer, especially prices and timelines.
export const faqs: { q: string; a: string }[] = [
  {
    q: "What is a baraat truck, exactly?",
    a: "It's a moving stage. A truck fitted with sound, DJ, lights, LED panels and space for dhol and dancers, that drives slowly ahead of the groom from the gate to the venue so the whole procession dances behind it.",
  },
  {
    q: "Do you do DJ for the full wedding or only the baraat?",
    a: "[ Harsh to confirm ] Our trucks are built for the baraat, but we can also set up DJ for the sangeet, haldi or reception. Ask us on WhatsApp and we'll plan it together.",
  },
  {
    q: "Are cold pyros safe at indoor venues?",
    a: "Cold pyros are smokeless and don't burn like fireworks, so most venues allow them. We always check the venue's rules first and keep a safe distance from guests and décor.",
  },
  {
    q: "How early should we book?",
    a: "[ Harsh to confirm ] Peak wedding dates go fast, so 1–3 months ahead is ideal. Send us your date anyway, even last-minute — we'll tell you straight away if a truck is free.",
  },
  {
    q: `Do you travel outside ${site.city}?`,
    a: `Yes. We regularly cover ${site.serviceCities.join(", ")} and travel across Rajasthan. Message us your venue and we'll share a plan including travel.`,
  },
  {
    q: "How do we get the price?",
    a: "Send your wedding date, venue and the truck you like on WhatsApp. Harsh replies with a full plan and price within 24 hours.",
  },
  {
    q: 'Is "DJ on wheels" the same as your LED truck?',
    a: "Pretty much. \"DJ on wheels\" is what many people call a baraat truck. Our LED trucks add full LED walls and concert lighting on top of the DJ setup.",
  },
  {
    q: "Are the dholis live or recorded?",
    a: "Live, every time. Real dholis play over the DJ mix. No recorded beats.",
  },
  {
    q: `What does a baraat truck cost in ${site.city}?`,
    a: "[ Harsh to add a starting price range here, e.g. “Packages start from ₹__ and go up to ₹__ depending on truck, add-ons and route.” ]",
  },
  {
    q: "What's included in a package?",
    a: "Each truck comes with its own setup — sound, DJ, dhol, lights, name board, genset and crew. Open “Details” on any truck to see the full list, and add extras like pyros or CO2 if you want more.",
  },
];

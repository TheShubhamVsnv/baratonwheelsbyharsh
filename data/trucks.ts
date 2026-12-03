// TODO(Harsh): replace names, descriptions, inclusions and photos with the real packages.
// The Double Decker uses Harsh's real truck photos; the rest still use placeholders.
export type Truck = {
  slug: string;
  tag: string;
  name: string;
  description: string;
  included: string[];
  images: string[];
};

const img = (n: number) => `/images/trucks/truck-${n}.svg`;

export const trucks: Truck[] = [
  {
    slug: "double-decker-thunder",
    tag: "Our flagship",
    name: "Double Decker Baraat on Wheels",
    description:
      "Two floors, DJ booth on top, LED walls all around and pyros on the drop. The tallest stage on the road.",
    included: [
      "Two-floor stage truck",
      "DJ booth on the top deck",
      "LED walls on all sides",
      "4 live dholis",
      "6 cold fire guns",
      "2 CO2 guns",
      "Name LED screen",
      "Genset",
    ],
    images: ["/images/trucks/double-decker-night.jpg", "/images/trucks/double-decker-day.jpg", img(3)],
  },
  {
    slug: "rajwada-classic",
    tag: "Old-school royal",
    name: "Rajwada Classic",
    description:
      "Vintage look, brass band feel and live dhol. Made for grooms who want a proper royal entry.",
    included: [
      "Royal vintage truck décor",
      "Sound system",
      "2 live dholis",
      "Brass band style set",
      "Warm stage lighting",
      "Name board",
      "Genset",
      "Trained crew",
    ],
    images: [img(1), img(4), img(2)],
  },
  {
    slug: "shahi-darbar",
    tag: "Go big",
    name: "Shahi Darbar",
    description:
      "Huge sound, cold pyros, dhol plus DJ and stage lights. For a baraat the whole colony will hear.",
    included: [
      "Line-array sound system",
      "DJ with console",
      "3 live dholis",
      "4 cold fire guns",
      "Moving-head stage lights",
      "Name LED screen",
      "Genset",
      "Trained crew",
    ],
    images: [img(2), img(5), img(3)],
  },
  {
    slug: "royal-single-deck",
    tag: "Most booked",
    name: "Royal Single Deck",
    description:
      "Single-deck truck with electric dhol, 4 dancers and a lit-up name board. Easy to fit in narrow lanes.",
    included: [
      "Single-deck stage truck",
      "Sound system",
      "Electric dhol",
      "4 dancers",
      "Lit-up name board",
      "Stage lighting",
      "Genset",
      "Trained crew",
    ],
    images: [img(4), img(2), img(1)],
  },
  {
    slug: "led-360-show",
    tag: "Full LED",
    name: "LED 360 Show",
    description:
      "Full HD LED screens on all sides, concert lighting, CO2 smoke and a high-energy DJ set.",
    included: [
      "Full HD LED on all sides",
      "Concert lighting rig",
      "DJ with console",
      "2 CO2 guns",
      "Low-fog / smoke",
      "Custom name visuals",
      "Genset",
      "Trained crew",
    ],
    images: [img(5), img(3), img(4)],
  },
];

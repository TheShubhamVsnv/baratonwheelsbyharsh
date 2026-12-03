import { site } from "@/data/site";

export function waLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const waMessages = {
  general: () =>
    `Hi Harsh! I'm planning a baraat and want to check if you're free on my wedding date. Date: ____ , Venue: ____`,
  truck: (truck: string) =>
    `Hi Harsh! I'm interested in the "${truck}" truck for my baraat. Can you share the price and availability? Date: ____ , Venue: ____`,
  addons: () =>
    `Hi Harsh! I'd like to plan some add-ons for my baraat (pyros, CO2, name board, dhol etc.). Date: ____ , Venue: ____`,
  nameBoard: (text: string, style: string) =>
    `Hi Harsh! I designed my LED name board on your website: "${text}" (${style} style). I'd like it on the truck for my baraat. Date: ____ , Venue: ____`,
  contact: (d: { name: string; date: string; city: string; truck: string; notes: string }) =>
    [
      `Hi Harsh! New baraat enquiry from the website:`,
      ``,
      `Name: ${d.name}`,
      `Wedding date: ${d.date}`,
      `City / Venue: ${d.city || "-"}`,
      `Truck: ${d.truck || "Not sure yet"}`,
      `Notes: ${d.notes || "-"}`,
    ].join("\n"),
};

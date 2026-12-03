import { waLink, waMessages } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./BrandIcons";

export default function FloatingWhatsApp() {
  return (
    <a
      href={waLink(waMessages.general())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Harsh on WhatsApp"
      className="wa-pulse fixed bottom-5 right-5 z-50 isolate grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,.45)] transition-transform hover:scale-105 md:bottom-7 md:right-7"
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}

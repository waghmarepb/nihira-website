import { siteConfig } from "@/lib/site";
import { Icon } from "@/components/Icon";

export function WhatsAppFab() {
  return (
    <a
      href={siteConfig.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-4 bottom-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 active:scale-95 md:right-6 md:bottom-6"
      aria-label="Chat on WhatsApp"
    >
      <Icon name="chat" className="text-2xl" filled />
    </a>
  );
}

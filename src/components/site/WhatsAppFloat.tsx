import { WHATSAPP_MESSAGES } from "@/lib/site";
import { WhatsAppIcon } from "./icons";
import { WhatsAppLink } from "./WhatsAppLink";

/** Always-visible WhatsApp button in the bottom-right corner. */
export function WhatsAppFloat() {
  return (
    <div className="group fixed bottom-5 right-5 z-40 flex items-center gap-3">
      <span
        role="tooltip"
        className="pointer-events-none hidden rounded-full bg-forest px-4 py-2 text-sm font-medium text-forest-foreground opacity-0 shadow-soft transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100 sm:block"
      >
        Fale conosco
      </span>
      <WhatsAppLink
        message={WHATSAPP_MESSAGES.general}
        ariaLabel="Fale conosco pelo WhatsApp"
        className="relative inline-flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lift transition-transform duration-200 hover:scale-110 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
      >
        <span
          className="animate-pulse-ring absolute inset-0 rounded-full bg-whatsapp"
          aria-hidden="true"
        />
        <WhatsAppIcon className="relative size-8" />
      </WhatsAppLink>
    </div>
  );
}

import type { ReactNode } from "react";

import { whatsappLink } from "@/lib/site";

/** Opens a WhatsApp conversation with the shop, with the message already written. */
export function WhatsAppLink({
  message,
  className,
  children,
  ariaLabel,
  onClick,
}: {
  message: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      {children}
    </a>
  );
}

import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import logo from "@/assets/logo-cantinho-garden.webp.asset.json";
import { ALL_CATEGORIES } from "@/data/catalog";
import { HELP_POPUP_DELAY_MS, HELP_POPUP_STORAGE_KEY, WHATSAPP_MESSAGES } from "@/lib/site";
import { WhatsAppIcon } from "./icons";
import { WhatsAppLink } from "./WhatsAppLink";

/**
 * "Estamos online!" card shown once per session, 15 seconds after the visitor arrives.
 * It only points to WhatsApp and the catalog; it never simulates a live chat.
 */
export function HelpPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (window.sessionStorage.getItem(HELP_POPUP_STORAGE_KEY)) return;
    const timer = window.setTimeout(() => {
      window.sessionStorage.setItem(HELP_POPUP_STORAGE_KEY, "shown");
      setOpen(true);
    }, HELP_POPUP_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const close = () => setOpen(false);

  return (
    <AnimatePresence>
      {open ? (
        <motion.aside
          role="dialog"
          aria-label="Atendimento Cantinho Garden"
          data-testid="help-popup"
          initial={{ opacity: 0, y: 30, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-24 right-4 z-40 w-[min(21rem,calc(100vw-2rem))] rounded-3xl border-2 border-primary/25 bg-background p-5 shadow-lift"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Fechar atendimento"
            className="absolute right-3 top-3 inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
          >
            <X className="size-5" />
          </button>

          <div className="flex items-center gap-3 pr-8">
            <span className="relative shrink-0">
              <img
                src={logo.url}
                alt=""
                width={56}
                height={56}
                className="size-14 rounded-full object-cover ring-2 ring-primary/40"
              />
              <span className="absolute bottom-0 right-0 size-4 rounded-full border-2 border-background bg-whatsapp" />
            </span>
            <div>
              <p className="font-display text-lg font-semibold text-primary">Estamos online!</p>
              <p className="text-xs text-muted-foreground">Atendimento pelo WhatsApp</p>
            </div>
          </div>

          <p className="mt-4 rounded-2xl rounded-tl-sm bg-secondary px-4 py-3 text-sm leading-relaxed text-secondary-foreground">
            Olá! Seja bem-vindo(a) ao Cantinho Garden. Posso te ajudar a encontrar o presente
            perfeito?
          </p>

          <div className="mt-4 grid gap-2">
            <WhatsAppLink
              message={WHATSAPP_MESSAGES.help}
              onClick={close}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold uppercase tracking-wide text-primary-foreground transition hover:brightness-110"
            >
              <WhatsAppIcon className="size-5" />
              Sim, quero ajuda!
            </WhatsAppLink>
            <Link
              to="/produtos"
              search={{ categoria: ALL_CATEGORIES }}
              onClick={close}
              className="inline-flex min-h-11 items-center justify-center rounded-full border-2 border-primary/40 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-primary transition-colors hover:bg-secondary"
            >
              Ver produtos
            </Link>
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}

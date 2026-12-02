import { Link } from "@tanstack/react-router";
import { Heart, Leaf } from "lucide-react";

import logo from "@/assets/logo-cantinho-garden.webp.asset.json";
import { ALL_CATEGORIES } from "@/data/catalog";
import { SITE, WHATSAPP_MESSAGES } from "@/lib/site";
import { btnAccent } from "./buttons";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { WhatsAppLink } from "./WhatsAppLink";

const linkClass = "text-forest-foreground/85 transition-colors hover:text-gold";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest text-forest-foreground">
      <div className="gold-line" aria-hidden="true" />
      <Leaf
        className="pointer-events-none absolute -right-10 -top-6 size-56 rotate-12 text-leaf/15"
        aria-hidden="true"
      />
      <Leaf
        className="pointer-events-none absolute -left-12 bottom-10 size-48 -rotate-45 text-leaf/10"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <img
            src={logo.url}
            alt="Logo Cantinho Garden"
            loading="lazy"
            width={112}
            height={112}
            className="size-28 rounded-full object-cover ring-2 ring-gold"
          />
          <p className="mt-4 text-sm uppercase tracking-[0.2em] text-gold">{SITE.tagline}</p>
          <p className="mt-2 font-script text-2xl leading-snug">“{SITE.slogan}”</p>
        </div>

        <nav aria-label="Navegação do rodapé">
          <h2 className="text-lg font-semibold text-gold">Navegação</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/" className={linkClass}>
                Início
              </Link>
            </li>
            <li>
              <Link to="/sobre" className={linkClass}>
                Sobre nós
              </Link>
            </li>
            <li>
              <Link to="/produtos" search={{ categoria: ALL_CATEGORIES }} className={linkClass}>
                Produtos
              </Link>
            </li>
            <li>
              <Link to="/produtos" search={{ categoria: "cestas" }} className={linkClass}>
                Cestas personalizadas
              </Link>
            </li>
            <li>
              <Link to="/produtos" search={{ categoria: "decoracao" }} className={linkClass}>
                Decoração
              </Link>
            </li>
            <li>
              <Link to="/produtos" search={{ categoria: "lembrancinhas" }} className={linkClass}>
                Lembrancinhas
              </Link>
            </li>
            <li>
              <Link to="/contato" className={linkClass}>
                Contato
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-lg font-semibold text-gold">Atendimento</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <WhatsAppLink
                message={WHATSAPP_MESSAGES.general}
                className={`${linkClass} inline-flex items-center gap-2`}
              >
                <WhatsAppIcon className="size-4" />
                WhatsApp: {SITE.whatsappDisplay}
              </WhatsAppLink>
            </li>
            <li>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkClass} inline-flex items-center gap-2`}
              >
                <InstagramIcon className="size-4" />
                Instagram: {SITE.instagramHandle}
              </a>
            </li>
          </ul>
          <WhatsAppLink message={WHATSAPP_MESSAGES.general} className={`${btnAccent} mt-5`}>
            Fale conosco
          </WhatsAppLink>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gold">Informações</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/politica-de-privacidade" className={linkClass}>
                Política de Privacidade
              </Link>
            </li>
            <li>
              <Link to="/termos-de-uso" className={linkClass}>
                Termos de Uso
              </Link>
            </li>
            <li>
              <Link to="/contato" className={linkClass}>
                Informações de atendimento
              </Link>
            </li>
          </ul>
          <div className="mt-6 flex gap-3">
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram do Cantinho Garden"
              className="inline-flex size-11 items-center justify-center rounded-full border border-gold/60 text-gold transition-colors hover:bg-gold hover:text-forest"
            >
              <InstagramIcon className="size-5" />
            </a>
            <WhatsAppLink
              message={WHATSAPP_MESSAGES.general}
              ariaLabel="WhatsApp do Cantinho Garden"
              className="inline-flex size-11 items-center justify-center rounded-full border border-gold/60 text-gold transition-colors hover:bg-gold hover:text-forest"
            >
              <WhatsAppIcon className="size-5" />
            </WhatsAppLink>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="gold-line" aria-hidden="true" />
        <p className="flex items-center justify-center gap-2 py-5 text-center font-script text-xl text-gold">
          Mais que presentes, criamos momentos inesquecíveis
          <Heart className="size-4" aria-hidden="true" />
        </p>
        <div className="gold-line" aria-hidden="true" />
        <p className="py-6 pb-24 text-center text-xs text-forest-foreground/75 sm:pb-6">
          © 2026 Cantinho Garden — Presentes & Personalizados. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

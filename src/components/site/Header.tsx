import { Link, useRouterState } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import logo from "@/assets/logo-cantinho-garden.webp.asset.json";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ALL_CATEGORIES } from "@/data/catalog";
import { SITE, WHATSAPP_MESSAGES } from "@/lib/site";
import { btnPrimary } from "./buttons";
import { WhatsAppIcon } from "./icons";
import { WhatsAppLink } from "./WhatsAppLink";

type NavItem =
  { label: string; to: "/" | "/sobre" | "/contato" } | { label: string; categoria: string };

export const NAV_ITEMS: NavItem[] = [
  { label: "Início", to: "/" },
  { label: "Sobre nós", to: "/sobre" },
  { label: "Produtos", categoria: ALL_CATEGORIES },
  { label: "Cestas personalizadas", categoria: "cestas" },
  { label: "Decoração para eventos", categoria: "decoracao" },
  { label: "Lembrancinhas", categoria: "lembrancinhas" },
  { label: "Contato", to: "/contato" },
];

export function NavLink({
  item,
  className,
  activeClassName,
  onNavigate,
}: {
  item: NavItem;
  className: string;
  activeClassName: string;
  onNavigate?: () => void;
}) {
  const click = onNavigate ? { onClick: onNavigate } : {};
  const location = useRouterState({ select: (state) => state.location });
  if ("categoria" in item) {
    const current = new URLSearchParams(location.searchStr).get("categoria") ?? ALL_CATEGORIES;
    const active = location.pathname === "/produtos" && current === item.categoria;
    return (
      <Link
        to="/produtos"
        search={{ categoria: item.categoria }}
        className={active ? `${className} ${activeClassName}` : className}
        aria-current={active ? "page" : undefined}
        {...click}
      >
        {item.label}
      </Link>
    );
  }
  return (
    <Link
      to={item.to}
      className={className}
      activeProps={{ className: activeClassName }}
      activeOptions={{ exact: true }}
      {...click}
    >
      {item.label}
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gold/40 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
        <Link
          to="/"
          className="flex min-w-0 items-center gap-3"
          aria-label="Cantinho Garden — início"
        >
          <img
            src={logo.url}
            alt="Logo Cantinho Garden"
            width={56}
            height={56}
            className="size-14 shrink-0 rounded-full object-cover shadow-soft ring-2 ring-gold/70"
          />
          <span className="min-w-0 leading-none">
            <span className="block truncate font-script text-2xl font-bold text-primary">
              Cantinho <span className="text-accent">Garden</span>
            </span>
            <span className="hidden whitespace-nowrap text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:block xl:hidden 2xl:block">
              {SITE.tagline}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center xl:flex" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.label}
              item={item}
              className="whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-medium text-foreground/80 2xl:px-3 2xl:text-sm transition-colors hover:bg-secondary hover:text-primary"
              activeClassName="bg-secondary text-primary"
            />
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <WhatsAppLink
            message={WHATSAPP_MESSAGES.general}
            className={`${btnPrimary} hidden min-h-11 whitespace-nowrap px-4 py-2 normal-case tracking-normal sm:inline-flex`}
          >
            <WhatsAppIcon />
            Fale pelo WhatsApp
          </WhatsAppLink>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full border bg-card text-primary xl:hidden"
              aria-label="Abrir menu"
            >
              <Menu className="size-6" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-[min(22rem,88vw)] flex-col gap-6 bg-background"
            >
              <div className="flex items-center gap-3">
                <img
                  src={logo.url}
                  alt=""
                  width={48}
                  height={48}
                  className="size-12 rounded-full object-cover ring-2 ring-gold/70"
                />
                <div>
                  <SheetTitle className="font-script text-2xl text-primary">
                    Cantinho Garden
                  </SheetTitle>
                  <SheetDescription>{SITE.tagline}</SheetDescription>
                </div>
              </div>
              <nav className="flex flex-col gap-1" aria-label="Menu">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.label}
                    item={item}
                    onNavigate={() => setOpen(false)}
                    className="rounded-2xl px-4 py-3 text-base font-medium text-foreground transition-colors hover:bg-secondary"
                    activeClassName="bg-secondary text-primary"
                  />
                ))}
              </nav>
              <WhatsAppLink
                message={WHATSAPP_MESSAGES.general}
                className={`${btnPrimary} mt-auto`}
                onClick={() => setOpen(false)}
              >
                <WhatsAppIcon />
                Fale pelo WhatsApp
              </WhatsAppLink>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

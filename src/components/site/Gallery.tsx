import { useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { gallery, galleryGroups, type GalleryItem } from "@/data/catalog";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

const ALL = "Todos";

export function Gallery() {
  const [group, setGroup] = useState(ALL);
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const items = group === ALL ? gallery : gallery.filter((item) => item.group === group);

  return (
    <div>
      <div
        className="mt-8 flex flex-wrap justify-center gap-2"
        role="group"
        aria-label="Filtrar galeria"
      >
        {[ALL, ...galleryGroups].map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setGroup(name)}
            aria-pressed={group === name}
            className={cn(
              "min-h-11 cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              group === name
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-card text-foreground hover:bg-secondary",
            )}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {items.map((item, index) => (
          <Reveal key={item.image + item.group} delay={index * 0.05}>
            <button
              type="button"
              onClick={() => setSelected(item)}
              aria-label={`Ampliar foto: ${item.alt}`}
              className="group relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-3xl bg-muted shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="size-full object-cover transition duration-700 group-hover:scale-110"
              />
              <span className="absolute left-3 top-3 rounded-full bg-card/95 px-3 py-1 text-xs font-semibold text-primary">
                {item.real ? "Trabalho realizado" : "Imagem ilustrativa"}
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <Dialog open={selected !== null} onOpenChange={(isOpen) => !isOpen && setSelected(null)}>
        <DialogContent className="max-h-[92vh] w-[min(56rem,94vw)] max-w-none overflow-hidden rounded-3xl border-gold/50 p-3 sm:rounded-3xl">
          <DialogTitle className="sr-only">Foto ampliada</DialogTitle>
          <DialogDescription className="sr-only">{selected?.alt ?? ""}</DialogDescription>
          {selected ? (
            <img
              src={selected.image}
              alt={selected.alt}
              className="max-h-[84vh] w-full rounded-2xl object-contain"
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}

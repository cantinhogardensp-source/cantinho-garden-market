import { categoryName, type Product } from "@/data/catalog";
import { WHATSAPP_MESSAGES } from "@/lib/site";
import { btnPrimary } from "./buttons";
import { WhatsAppIcon } from "./icons";
import { WhatsAppLink } from "./WhatsAppLink";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border bg-card shadow-soft transition duration-300 hover:-translate-y-2 hover:shadow-lift">
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={1152}
          height={1440}
          className="size-full object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-card/95 px-3 py-1 text-xs font-semibold text-primary shadow-soft">
          {categoryName(product.category)}
        </span>
        {product.illustrative ? (
          <span className="absolute bottom-3 right-3 rounded-full bg-forest/80 px-2.5 py-1 text-[11px] font-medium text-forest-foreground">
            Imagem ilustrativa
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-xl font-semibold text-primary">{product.name}</h3>
        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
          {product.description}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-semibold text-foreground">
            {product.price ?? "Preço sob consulta"}
          </span>
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
            {product.availability}
          </span>
        </div>
        <WhatsAppLink
          message={WHATSAPP_MESSAGES.product(product.name)}
          className={`${btnPrimary} w-full`}
          ariaLabel={`Solicitar ${product.name} pelo WhatsApp`}
        >
          <WhatsAppIcon />
          Solicitar pelo WhatsApp
        </WhatsAppLink>
      </div>
    </article>
  );
}

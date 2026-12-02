import { createFileRoute, Link, stripSearchParams } from "@tanstack/react-router";

import { btnPrimary } from "@/components/site/buttons";
import { WhatsAppIcon } from "@/components/site/icons";
import { PageIntro } from "@/components/site/PageIntro";
import { ProductCard } from "@/components/site/ProductCard";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { ALL_CATEGORIES, categories, productsByCategory } from "@/data/catalog";
import { WHATSAPP_MESSAGES } from "@/lib/site";
import { cn } from "@/lib/utils";

type ProductsSearch = { categoria: string };

const TITLE = "Catálogo de Produtos | Cantinho Garden";
const DESCRIPTION =
  "Cestas personalizadas, buquês, presentes criativos, lembrancinhas e decoração para eventos. Escolha o seu e solicite pelo WhatsApp.";

export const Route = createFileRoute("/produtos")({
  validateSearch: (search: Record<string, unknown>): ProductsSearch => {
    const value = search["categoria"];
    return { categoria: typeof value === "string" ? value : ALL_CATEGORIES };
  },
  search: { middlewares: [stripSearchParams({ categoria: ALL_CATEGORIES })] },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { categoria } = Route.useSearch();
  const active = categories.some((c) => c.slug === categoria) ? categoria : ALL_CATEGORIES;
  const items = productsByCategory(active);
  const filters = [{ slug: ALL_CATEGORIES, name: "Todos" }, ...categories];

  return (
    <>
      <PageIntro eyebrow="Nosso catálogo" title="Produtos Cantinho Garden">
        <p>
          Escolha uma categoria, conheça as nossas sugestões e solicite o seu presente pelo
          WhatsApp. Os valores são informados no atendimento, de acordo com a personalização.
        </p>
      </PageIntro>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <nav className="flex flex-wrap justify-center gap-2" aria-label="Filtrar por categoria">
          {filters.map((filter) => (
            <Link
              key={filter.slug}
              to="/produtos"
              search={{ categoria: filter.slug }}
              resetScroll={false}
              aria-current={active === filter.slug ? "true" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                active === filter.slug
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card text-foreground hover:bg-secondary",
              )}
            >
              {filter.name}
            </Link>
          ))}
        </nav>

        <p className="mt-6 text-center text-sm text-muted-foreground" aria-live="polite">
          {items.length} {items.length === 1 ? "produto" : "produtos"}
        </p>

        <div
          className="mt-6 grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          data-testid="product-grid"
        >
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-2xl rounded-3xl border border-gold/50 bg-card p-8 text-center shadow-soft">
          <h2 className="text-2xl font-semibold text-primary">Não encontrou o que procurava?</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Montamos presentes sob medida. Conte a sua ideia e criamos algo único para você.
          </p>
          <WhatsAppLink message={WHATSAPP_MESSAGES.custom} className={`${btnPrimary} mt-6`}>
            <WhatsAppIcon />
            Quero personalizar meu presente
          </WhatsAppLink>
        </div>
      </section>
    </>
  );
}

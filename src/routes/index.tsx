import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Heart, Leaf, ShieldCheck, Sparkles, Star, Truck } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import chamadaFinal from "@/assets/chamada-final.webp.asset.json";
import feitoComCarinho from "@/assets/feito-com-carinho.webp.asset.json";
import hero from "@/assets/hero.webp.asset.json";
import { btnAccent, btnLight, btnPrimary } from "@/components/site/buttons";
import { Gallery } from "@/components/site/Gallery";
import { GiftBox3D } from "@/components/site/GiftBox3D";
import { InstagramIcon, WhatsAppIcon } from "@/components/site/icons";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import {
  ALL_CATEGORIES,
  categories,
  instagramPosts,
  occasions,
  products,
  testimonials,
} from "@/data/catalog";
import { SITE, WHATSAPP_MESSAGES } from "@/lib/site";

const TITLE = "Cantinho Garden | Cestas, Presentes e Personalizados";
const DESCRIPTION =
  "Encontre cestas personalizadas, presentes criativos, lembrancinhas e decoração para ocasiões especiais. Fale com o Cantinho Garden pelo WhatsApp!";

// The home route ships no og:image, so hosting can inject the project's social preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Store",
          name: "Cantinho Garden — Presentes & Personalizados",
          description: DESCRIPTION,
          slogan: SITE.slogan,
          telephone: "+55 11 92731-3654",
          sameAs: [SITE.instagramUrl],
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: "+55 11 92731-3654",
            availableLanguage: "Portuguese",
          },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Categories />
      <Featured />
      <MadeWithCare />
      <Occasions />
      <GallerySection />
      <Testimonials />
      <InstagramSection />
      <FinalCall />
    </>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const decorY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);

  return (
    <section ref={ref} className="bg-garden relative overflow-hidden">
      <motion.div
        style={{ y: decorY }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <Leaf className="animate-float absolute left-[1%] top-4 hidden size-9 text-leaf lg:block" />
        <Heart className="animate-float-slow absolute left-[46%] top-8 hidden size-6 text-accent/70 sm:block" />
        <Sparkles className="animate-float absolute bottom-24 left-[8%] size-7 text-gold" />
        <Leaf className="animate-float-slow absolute right-[3%] top-24 hidden size-14 rotate-45 text-leaf/70 lg:block" />
      </motion.div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pb-24 lg:pt-16">
        <div className="text-center lg:text-left">
          <p className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both font-script text-3xl text-accent duration-700">
            Presentes que encantam!
          </p>
          <h1 className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both mt-2 text-4xl font-semibold leading-tight text-primary delay-100 duration-700 sm:text-5xl lg:text-6xl">
            Transforme momentos em lembranças especiais!
          </h1>
          <p className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground delay-200 duration-700 lg:mx-0">
            Presentes personalizados, cestas especiais e detalhes preparados com carinho para
            surpreender quem você ama.
          </p>
          <div className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both mt-8 flex flex-col items-stretch gap-4 delay-300 duration-700 sm:flex-row sm:justify-center lg:justify-start">
            <Link to="/produtos" search={{ categoria: ALL_CATEGORIES }} className={btnAccent}>
              Conheça nossos produtos
              <ArrowRight />
            </Link>
            <WhatsAppLink message={WHATSAPP_MESSAGES.general} className={btnPrimary}>
              <WhatsAppIcon />
              Fale conosco pelo WhatsApp
            </WhatsAppLink>
          </div>
        </div>

        <div className="animate-in fade-in zoom-in-95 fill-mode-both relative mx-auto w-full max-w-xl delay-200 duration-1000">
          <div
            className="absolute -inset-3 rotate-2 rounded-[2.75rem] border-2 border-gold/60"
            aria-hidden="true"
          />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] shadow-lift">
            <motion.img
              style={{ y: imageY }}
              src={hero.url}
              alt="Cesta de presentes com ursinho de pelúcia, rosas vermelhas, chocolates e caixa com laço laranja"
              fetchPriority="high"
              width={1400}
              height={1050}
              className="size-full scale-110 object-cover"
            />
          </div>
          <GiftBox3D size={64} className="animate-float absolute -left-3 -top-6 sm:-left-8" />
          <div className="animate-float-slow absolute -bottom-5 right-4 flex items-center gap-2 rounded-full border border-gold/60 bg-card px-4 py-2 shadow-soft">
            <Heart className="size-4 fill-accent text-accent" aria-hidden="true" />
            <span className="font-script text-xl text-primary">Feito com carinho</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustStrip() {
  const items = [
    { icon: ShieldCheck, label: "Qualidade garantida" },
    { icon: Star, label: "Atendimento especializado" },
    { icon: Truck, label: "Entrega rápida" },
  ];
  return (
    <section className="bg-forest text-forest-foreground" aria-label="Nossos diferenciais">
      <div className="gold-line" aria-hidden="true" />
      <ul className="mx-auto grid max-w-7xl gap-4 px-4 py-6 sm:grid-cols-3 sm:px-6">
        {items.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center justify-center gap-3 text-sm font-medium">
            <Icon className="size-6 text-gold" aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
      <SectionHeading
        eyebrow="Escolha com o coração"
        title="Nossas categorias"
        text="Do mimo delicado à surpresa completa: encontre o presente certo para cada pessoa."
      />
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => (
          <Reveal key={category.slug} delay={(index % 3) * 0.08}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-card shadow-soft transition duration-300 hover:-translate-y-2 hover:shadow-lift">
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="size-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <h3 className="text-xl font-semibold text-primary">{category.name}</h3>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                  {category.description}
                </p>
                <Link
                  to="/produtos"
                  search={{ categoria: category.slug }}
                  aria-label={`Ver produtos de ${category.name}`}
                  className="inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-secondary px-5 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  Ver produtos
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Featured() {
  const featured = products.filter((product) => product.featured);
  return (
    <section className="bg-secondary/50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionHeading
          eyebrow="Os queridinhos"
          title="Produtos em destaque"
          text="Algumas das nossas sugestões mais pedidas. Tudo pode ser personalizado para você."
        />
        <div className="mt-10 grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {featured.map((product, index) => (
            <Reveal key={product.id} delay={index * 0.08}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/produtos" search={{ categoria: ALL_CATEGORIES }} className={btnAccent}>
            Ver catálogo completo
            <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}

function MadeWithCare() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:gap-16">
      <Reveal className="relative">
        <div
          className="absolute -inset-3 -rotate-2 rounded-[2.5rem] bg-leaf/30"
          aria-hidden="true"
        />
        <img
          src={feitoComCarinho.url}
          alt="Mãos finalizando uma caixa de presente com laço de cetim laranja"
          loading="lazy"
          width={1400}
          height={1050}
          className="relative aspect-[4/3] w-full rounded-[2.25rem] object-cover shadow-lift"
        />
        <GiftBox3D
          size={52}
          className="animate-float-slow absolute -bottom-6 -right-2 sm:right-6"
        />
      </Reveal>
      <Reveal delay={0.1} className="text-center lg:text-left">
        <p className="font-script text-2xl text-accent">Presentes feitos com carinho</p>
        <h2 className="mt-1 text-3xl font-semibold text-primary sm:text-4xl">
          Mais que presentes, criamos momentos inesquecíveis!
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          Cada detalhe é pensado para tornar seus momentos ainda mais especiais. Escolha seu
          presente, personalize sua surpresa e encante quem você ama.
        </p>
        <WhatsAppLink message={WHATSAPP_MESSAGES.custom} className={`${btnPrimary} mt-8`}>
          <WhatsAppIcon />
          Quero personalizar meu presente
        </WhatsAppLink>
      </Reveal>
    </section>
  );
}

function Occasions() {
  return (
    <section className="bg-secondary/50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionHeading
          eyebrow="Para cada momento"
          title="Ocasiões especiais"
          text="Conte para a gente o que você vai celebrar e nós ajudamos a escolher."
        />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {occasions.map((occasion, index) => (
            <Reveal key={occasion.name} delay={(index % 4) * 0.06}>
              <article className="group relative aspect-[3/4] overflow-hidden rounded-3xl shadow-soft transition duration-300 hover:-translate-y-2 hover:shadow-lift sm:aspect-square">
                <img
                  src={occasion.image}
                  alt={occasion.name}
                  loading="lazy"
                  className="size-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-forest via-forest/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-2 p-4">
                  <h3 className="text-lg font-semibold leading-tight text-forest-foreground">
                    {occasion.name}
                  </h3>
                  <WhatsAppLink
                    message={WHATSAPP_MESSAGES.occasion(occasion.name)}
                    ariaLabel={`Consultar presentes para ${occasion.name} pelo WhatsApp`}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-semibold uppercase tracking-wide text-accent-foreground transition hover:brightness-110"
                  >
                    <WhatsAppIcon className="size-4" />
                    Consultar
                  </WhatsAppLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
      <SectionHeading
        eyebrow="Nosso trabalho"
        title="Galeria de fotos"
        text="Um pouquinho do que já preparamos. Toque em uma foto para ampliar."
      />
      <Gallery />
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-secondary/50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionHeading eyebrow="Avaliações dos clientes" title="Quem compra, recomenda!" />
        {testimonials.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <Reveal key={item.name + item.comment}>
                <figure className="flex h-full flex-col gap-4 rounded-3xl border bg-card p-6 shadow-soft">
                  <div className="flex gap-1" aria-label={`${item.rating} de 5 estrelas`}>
                    {Array.from({ length: item.rating }, (_, star) => (
                      <Star key={star} className="size-5 fill-gold text-gold" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="flex-1 leading-relaxed text-foreground">
                    “{item.comment}”
                  </blockquote>
                  <figcaption className="font-semibold text-primary">{item.name}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="mx-auto mt-10 max-w-2xl rounded-3xl border border-gold/50 bg-card p-8 text-center shadow-soft">
            <div className="flex justify-center gap-1" aria-hidden="true">
              {Array.from({ length: 5 }, (_, star) => (
                <Star key={star} className="size-6 fill-gold text-gold" />
              ))}
            </div>
            <p className="mt-4 text-lg leading-relaxed text-foreground">
              Estamos reunindo os depoimentos dos nossos clientes para mostrar aqui. Já comprou no
              Cantinho Garden? Conte para a gente como foi a sua experiência!
            </p>
            <WhatsAppLink message={WHATSAPP_MESSAGES.review} className={`${btnPrimary} mt-6`}>
              <WhatsAppIcon />
              Enviar minha avaliação
            </WhatsAppLink>
          </Reveal>
        )}
      </div>
    </section>
  );
}

function InstagramSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
      <SectionHeading
        eyebrow="Siga a gente"
        title={SITE.instagramHandle}
        text="Novidades, encomendas e inspirações todos os dias no nosso Instagram."
      />
      <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-5">
        {instagramPosts.map((post, index) => (
          <Reveal key={post.image} delay={index * 0.06}>
            <a
              href={post.href ?? SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver no Instagram: ${post.alt}`}
              className="group relative block aspect-square overflow-hidden rounded-2xl bg-muted shadow-soft sm:rounded-3xl"
            >
              <img
                src={post.image}
                alt={post.alt}
                loading="lazy"
                className="size-full object-cover transition duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-forest/0 text-forest-foreground opacity-0 transition duration-300 group-hover:bg-forest/50 group-hover:opacity-100 group-focus-visible:bg-forest/50 group-focus-visible:opacity-100">
                <InstagramIcon className="size-9" />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
      <div className="mt-10 text-center">
        <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className={btnAccent}>
          <InstagramIcon />
          Seguir no Instagram
        </a>
      </div>
    </section>
  );
}

function FinalCall() {
  return (
    <section className="relative isolate overflow-hidden bg-forest text-forest-foreground">
      <img
        src={chamadaFinal.url}
        alt=""
        loading="lazy"
        width={1400}
        height={788}
        className="absolute inset-0 -z-10 size-full object-cover object-right opacity-70"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-forest via-forest/85 to-forest/20" />
      <div className="gold-line" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <Reveal className="max-w-xl text-center sm:text-left">
          <p className="font-script text-2xl text-gold">Vamos conversar?</p>
          <h2 className="mt-1 text-3xl font-semibold sm:text-5xl">
            Está procurando um presente especial?
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-forest-foreground/90">
            Vamos criar juntos algo único para surpreender alguém especial!
          </p>
          <WhatsAppLink
            message={WHATSAPP_MESSAGES.general}
            className={`${btnLight} mt-8 min-h-14 px-8 text-base`}
          >
            <WhatsAppIcon />
            Fale com o Cantinho Garden
          </WhatsAppLink>
        </Reveal>
      </div>
      <div className="gold-line" aria-hidden="true" />
    </section>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { Gem, HandHeart, Heart, Palette, ShieldCheck } from "lucide-react";

import logo from "@/assets/logo-cantinho-garden.webp.asset.json";
import { btnAccent, btnPrimary } from "@/components/site/buttons";
import { WhatsAppIcon } from "@/components/site/icons";
import { PageIntro } from "@/components/site/PageIntro";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { ALL_CATEGORIES } from "@/data/catalog";
import { WHATSAPP_MESSAGES } from "@/lib/site";

const TITLE = "Sobre nós | Cantinho Garden";
const DESCRIPTION =
  "Conheça o Cantinho Garden: presentes personalizados, cestas e lembrancinhas preparados com carinho, criatividade e qualidade.";

export const Route = createFileRoute("/sobre")({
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
  component: AboutPage,
});

const values = [
  {
    icon: HandHeart,
    title: "Carinho",
    text: "Cada presente é preparado como se fosse para alguém da nossa família.",
  },
  {
    icon: Palette,
    title: "Criatividade",
    text: "Ideias diferentes para surpreender de um jeito só seu.",
  },
  {
    icon: Gem,
    title: "Exclusividade",
    text: "Personalizamos os detalhes para que nenhum presente seja igual a outro.",
  },
  {
    icon: ShieldCheck,
    title: "Confiança e qualidade",
    text: "Capricho na montagem, do primeiro contato até a entrega.",
  },
];

function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="Muito prazer!" title="Sobre o Cantinho Garden">
        <p>Presentes & Personalizados feitos para transformar momentos em lembranças especiais.</p>
      </PageIntro>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[auto_1fr] lg:gap-16">
        <Reveal className="mx-auto">
          <img
            src={logo.url}
            alt="Logo Cantinho Garden — Presentes & Personalizados"
            width={320}
            height={320}
            className="size-64 rounded-full object-cover shadow-lift ring-4 ring-gold/70 sm:size-80"
          />
        </Reveal>
        <Reveal delay={0.1} className="text-center lg:text-left">
          <h2 className="text-3xl font-semibold text-primary sm:text-4xl">
            Mais que presentes, criamos momentos inesquecíveis
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            No Cantinho Garden, acreditamos que presentear é uma forma de dizer o que as palavras
            nem sempre conseguem. Por isso preparamos cestas especiais, buquês, lembrancinhas e
            presentes personalizados com atenção a cada detalhe.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Você conta a ocasião e quem vai receber, e nós ajudamos a montar uma surpresa com a sua
            cara. Todo o atendimento é feito de pertinho, pelo WhatsApp.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <WhatsAppLink message={WHATSAPP_MESSAGES.general} className={btnPrimary}>
              <WhatsAppIcon />
              Fale conosco
            </WhatsAppLink>
            <Link to="/produtos" search={{ categoria: ALL_CATEGORIES }} className={btnAccent}>
              Ver produtos
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <h2 className="text-center text-3xl font-semibold text-primary sm:text-4xl">
            O que nos move
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 0.08}>
                <article className="h-full rounded-3xl border bg-card p-6 text-center shadow-soft transition duration-300 hover:-translate-y-2 hover:shadow-lift">
                  <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-secondary text-primary">
                    <Icon className="size-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-primary">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 flex items-center justify-center gap-2 text-center font-script text-3xl text-accent">
            Transforme momentos em lembranças especiais!
            <Heart className="size-6 fill-accent" aria-hidden="true" />
          </p>
        </div>
      </section>
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { MessageCircleHeart, PackageCheck, Sparkles } from "lucide-react";

import { btnAccent, btnPrimary } from "@/components/site/buttons";
import { InstagramIcon, WhatsAppIcon } from "@/components/site/icons";
import { PageIntro } from "@/components/site/PageIntro";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { SITE, WHATSAPP_MESSAGES } from "@/lib/site";

const TITLE = "Contato | Cantinho Garden";
const DESCRIPTION =
  "Fale com o Cantinho Garden pelo WhatsApp (11) 92731-3654 ou pelo Instagram @Cantinho.Garden e encomende o seu presente personalizado.";

export const Route = createFileRoute("/contato")({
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
  component: ContactPage,
});

const steps = [
  {
    icon: MessageCircleHeart,
    title: "1. Chame no WhatsApp",
    text: "Conte a ocasião, quem vai receber e a sua ideia de presente.",
  },
  {
    icon: Sparkles,
    title: "2. Personalize",
    text: "Ajudamos você a escolher os itens, as cores e os detalhes.",
  },
  {
    icon: PackageCheck,
    title: "3. Combine a entrega",
    text: "Valores, prazos, entrega e pagamento são combinados no atendimento.",
  },
];

function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="Vamos conversar?" title="Fale com o Cantinho Garden">
        <p>O nosso atendimento é feito pelo WhatsApp e pelo Instagram. Será um prazer ajudar!</p>
      </PageIntro>

      <section className="mx-auto grid max-w-5xl gap-6 px-4 py-14 sm:px-6 sm:py-20 md:grid-cols-2">
        <Reveal>
          <article className="flex h-full flex-col items-center gap-4 rounded-3xl border bg-card p-8 text-center shadow-soft">
            <span className="inline-flex size-16 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground">
              <WhatsAppIcon className="size-9" />
            </span>
            <h2 className="text-2xl font-semibold text-primary">WhatsApp</h2>
            <p className="text-xl font-semibold text-foreground">{SITE.whatsappDisplay}</p>
            <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
              Pedidos, orçamentos e dúvidas em uma conversa direta com a gente.
            </p>
            <WhatsAppLink message={WHATSAPP_MESSAGES.general} className={`${btnPrimary} w-full`}>
              <WhatsAppIcon />
              Chamar no WhatsApp
            </WhatsAppLink>
          </article>
        </Reveal>
        <Reveal delay={0.1}>
          <article className="flex h-full flex-col items-center gap-4 rounded-3xl border bg-card p-8 text-center shadow-soft">
            <span className="inline-flex size-16 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <InstagramIcon className="size-9" />
            </span>
            <h2 className="text-2xl font-semibold text-primary">Instagram</h2>
            <p className="text-xl font-semibold text-foreground">{SITE.instagramHandle}</p>
            <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
              Acompanhe as novidades e veja as encomendas que preparamos.
            </p>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btnAccent} w-full`}
            >
              <InstagramIcon />
              Seguir no Instagram
            </a>
          </article>
        </Reveal>
      </section>

      <section className="bg-secondary/50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <h2 className="text-center text-3xl font-semibold text-primary sm:text-4xl">
            Informações de atendimento
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 0.08}>
                <article className="h-full rounded-3xl border bg-card p-6 text-center shadow-soft">
                  <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-secondary text-primary">
                    <Icon className="size-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-primary">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

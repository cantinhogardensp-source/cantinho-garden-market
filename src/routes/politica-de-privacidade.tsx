import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { SITE } from "@/lib/site";

const TITLE = "Política de Privacidade | Cantinho Garden";
const DESCRIPTION =
  "Saiba como o site do Cantinho Garden trata as suas informações e como falar com a gente.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage
      title="Política de Privacidade"
      intro="A sua privacidade é importante para o Cantinho Garden. Veja de forma simples como este site funciona."
      sections={[
        {
          title: "Informações que este site coleta",
          body: (
            <p>
              Este site é um catálogo. Ele não possui cadastro, formulários ou área de compra, e
              não solicita os seus dados pessoais para ser navegado.
            </p>
          ),
        },
        {
          title: "Atendimento pelo WhatsApp e Instagram",
          body: (
            <p>
              Ao clicar nos botões de contato, você é direcionado(a) ao WhatsApp ou ao Instagram.
              As informações que você enviar nessas conversas são usadas apenas para atender o seu
              pedido e ficam sujeitas também às políticas dessas plataformas.
            </p>
          ),
        },
        {
          title: "Armazenamento no seu navegador",
          body: (
            <p>
              Guardamos no seu navegador, somente durante a visita, a informação de que a janela
              de atendimento já foi exibida, para que ela não apareça repetidamente. Esse registro
              é apagado quando você fecha a aba.
            </p>
          ),
        },
        {
          title: "Dúvidas",
          body: (
            <p>
              Para qualquer dúvida sobre esta política, fale com a gente pelo WhatsApp{" "}
              {SITE.whatsappDisplay}.
            </p>
          ),
        },
      ]}
    />
  );
}

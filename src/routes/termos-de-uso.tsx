import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { SITE } from "@/lib/site";

const TITLE = "Termos de Uso | Cantinho Garden";
const DESCRIPTION =
  "Condições de uso do site e do catálogo do Cantinho Garden — Presentes & Personalizados.";

export const Route = createFileRoute("/termos-de-uso")({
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
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage
      title="Termos de Uso"
      intro="Ao navegar neste site, você concorda com as condições abaixo."
      sections={[
        {
          title: "Sobre o catálogo",
          body: (
            <p>
              Este site apresenta os produtos e serviços do Cantinho Garden. As fotos marcadas
              como “Imagem ilustrativa” servem de referência: cada presente é montado sob
              encomenda e pode variar em itens, cores e embalagens.
            </p>
          ),
        },
        {
          title: "Pedidos, valores e disponibilidade",
          body: (
            <p>
              Os pedidos não são feitos pelo site. Valores, disponibilidade, prazos, entrega e
              pagamento são informados e combinados diretamente no atendimento pelo WhatsApp{" "}
              {SITE.whatsappDisplay}.
            </p>
          ),
        },
        {
          title: "Conteúdo do site",
          body: (
            <p>
              A marca, a logo, os textos e as imagens deste site pertencem ao Cantinho Garden e
              não podem ser reproduzidos sem autorização.
            </p>
          ),
        },
        {
          title: "Alterações",
          body: (
            <p>
              Estes termos e o conteúdo do catálogo podem ser atualizados a qualquer momento, sem
              aviso prévio.
            </p>
          ),
        },
      ]}
    />
  );
}

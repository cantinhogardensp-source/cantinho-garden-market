// Single source of truth for the shop's contact channels and WhatsApp messages.
export const SITE = {
  name: "Cantinho Garden",
  tagline: "Presentes & Personalizados",
  slogan: "Transforme momentos em lembranças especiais!",
  whatsappNumber: "5511927313654",
  whatsappDisplay: "(11) 92731-3654",
  instagramHandle: "@Cantinho.Garden",
  instagramUrl: "https://www.instagram.com/cantinho.garden/",
} as const;

/** Milliseconds before the "Estamos online!" help pop-up appears. */
export const HELP_POPUP_DELAY_MS = 15_000;
export const HELP_POPUP_STORAGE_KEY = "cantinho-garden:help-popup";

export function whatsappLink(message: string): string {
  const text = encodeURIComponent(message).replace(/!/g, "%21");
  return `https://wa.me/${SITE.whatsappNumber}?text=${text}`;
}

export const WHATSAPP_MESSAGES = {
  general: "Olá! Gostaria de conhecer os produtos do Cantinho Garden.",
  help: "Olá! Entrei no site Cantinho Garden e gostaria de atendimento.",
  custom: "Olá! Vi o site Cantinho Garden e quero personalizar um presente.",
  review: "Olá! Comprei no Cantinho Garden e gostaria de deixar minha avaliação.",
  product: (name: string) =>
    `Olá! Vi o produto ${name} no site Cantinho Garden e gostaria de mais informações.`,
  occasion: (name: string) =>
    `Olá! Estou procurando um presente para ${name} e vi o site Cantinho Garden. Pode me ajudar?`,
} as const;

/**
 * CATÁLOGO DO CANTINHO GARDEN — tudo o que aparece no site é editado aqui.
 *
 * Para adicionar um produto: copie um bloco de `products`, troque os textos e a foto.
 * - `price` é opcional: sem ele o site mostra "Preço sob consulta" (nunca invente valores).
 * - `illustrative: true` mostra o selo "Imagem ilustrativa"; use `false` para fotos reais.
 * - `featured: true` coloca o produto na vitrine da página inicial.
 */
import buqueRosas from "@/assets/buque-rosas.webp.asset.json";
import caixaPresente from "@/assets/caixa-presente.webp.asset.json";
import cestaCafe from "@/assets/cesta-cafe.webp.asset.json";
import cestaRomantica from "@/assets/cesta-romantica.webp.asset.json";
import cestaUrsinho from "@/assets/cesta-ursinho.webp.asset.json";
import decoracaoEventos from "@/assets/decoracao-eventos.webp.asset.json";
import kitEspecial from "@/assets/kit-especial.webp.asset.json";
import lembrancinhas from "@/assets/lembrancinhas.webp.asset.json";
import ocAniversario from "@/assets/oc-aniversario.webp.asset.json";
import ocCasamento from "@/assets/oc-casamento.webp.asset.json";
import ocCorporativo from "@/assets/oc-corporativo.webp.asset.json";
import ocDatas from "@/assets/oc-datas.webp.asset.json";
import ocMaes from "@/assets/oc-maes.webp.asset.json";
import ocNamorados from "@/assets/oc-namorados.webp.asset.json";
import ocPais from "@/assets/oc-pais.webp.asset.json";
import ocSurpresa from "@/assets/oc-surpresa.webp.asset.json";
import presentesCriativos from "@/assets/presentes-criativos.webp.asset.json";
import realCaixaParabens from "@/assets/real-caixa-parabens.webp.asset.json";
import realFloresAniversario from "@/assets/real-flores-aniversario.webp.asset.json";
import realUrsinhoCoracao from "@/assets/real-ursinho-coracao.webp.asset.json";

export const ALL_CATEGORIES = "todos";

export type Category = {
  slug: string;
  name: string;
  description: string;
  image: string;
};

export const categories: Category[] = [
  {
    slug: "cestas",
    name: "Cestas Personalizadas",
    description: "Cestas montadas com carinho, do café da manhã ao presente romântico.",
    image: cestaRomantica.url,
  },
  {
    slug: "flores",
    name: "Buquês e Flores",
    description: "Arranjos e buquês delicados para emocionar em qualquer ocasião.",
    image: buqueRosas.url,
  },
  {
    slug: "criativos",
    name: "Presentes Criativos",
    description: "Caixas e mimos personalizados, com a cara de quem vai receber.",
    image: presentesCriativos.url,
  },
  {
    slug: "decoracao",
    name: "Decoração para Eventos",
    description: "Detalhes que deixam a sua festa ainda mais encantadora.",
    image: decoracaoEventos.url,
  },
  {
    slug: "lembrancinhas",
    name: "Lembrancinhas Personalizadas",
    description: "Pequenas lembranças para os seus convidados guardarem com afeto.",
    image: lembrancinhas.url,
  },
  {
    slug: "datas",
    name: "Presentes para Datas Comemorativas",
    description: "Kits especiais para celebrar as datas mais importantes do ano.",
    image: kitEspecial.url,
  },
];

export type Product = {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  /** Ex.: "R$ 150,00". Deixe sem preço para mostrar "Preço sob consulta". */
  price?: string;
  availability: string;
  featured?: boolean;
  illustrative: boolean;
};

export const products: Product[] = [
  {
    id: "cesta-romantica",
    name: "Cesta Romântica",
    description: "Rosas, chocolates e detalhes escolhidos para uma declaração inesquecível.",
    category: "cestas",
    image: cestaRomantica.url,
    availability: "Sob encomenda",
    featured: true,
    illustrative: true,
  },
  {
    id: "cesta-ursinho-chocolates",
    name: "Cesta com Ursinho e Chocolates",
    description: "Um ursinho de pelúcia fofo acompanhado de chocolates e flores.",
    category: "cestas",
    image: cestaUrsinho.url,
    availability: "Sob encomenda",
    featured: true,
    illustrative: true,
  },
  {
    id: "cesta-cafe-da-manha",
    name: "Cesta de Café da Manhã",
    description: "Um despertar especial com delícias selecionadas e montagem caprichada.",
    category: "cestas",
    image: cestaCafe.url,
    availability: "Sob encomenda",
    featured: true,
    illustrative: true,
  },
  {
    id: "buque-de-rosas",
    name: "Buquê de Rosas",
    description: "Rosas frescas em embalagem elegante, finalizadas com laço de cetim.",
    category: "flores",
    image: buqueRosas.url,
    availability: "Sob encomenda",
    featured: true,
    illustrative: true,
  },
  {
    id: "caixa-presente-personalizada",
    name: "Caixa Presente Personalizada",
    description: "Você escolhe os itens e nós montamos uma caixa única, do seu jeito.",
    category: "criativos",
    image: caixaPresente.url,
    availability: "Sob encomenda",
    illustrative: true,
  },
  {
    id: "presente-criativo",
    name: "Presente Criativo Personalizado",
    description: "Mimos personalizados para surpreender com criatividade e afeto.",
    category: "criativos",
    image: presentesCriativos.url,
    availability: "Sob encomenda",
    illustrative: true,
  },
  {
    id: "kit-presente-especial",
    name: "Kit Presente Especial",
    description: "Um kit completo e delicado para celebrar datas que merecem carinho.",
    category: "datas",
    image: kitEspecial.url,
    availability: "Sob encomenda",
    illustrative: true,
  },
  {
    id: "lembrancinhas-personalizadas",
    name: "Lembrancinhas Personalizadas",
    description: "Lembrancinhas feitas sob medida para aniversários, casamentos e eventos.",
    category: "lembrancinhas",
    image: lembrancinhas.url,
    availability: "Sob encomenda",
    illustrative: true,
  },
  {
    id: "decoracao-de-mesa",
    name: "Decoração de Mesa para Eventos",
    description: "Composições de mesa com flores e detalhes que encantam os convidados.",
    category: "decoracao",
    image: decoracaoEventos.url,
    availability: "Sob consulta",
    illustrative: true,
  },
];

export type Occasion = { name: string; image: string };

export const occasions: Occasion[] = [
  { name: "Aniversários", image: ocAniversario.url },
  { name: "Dia dos Namorados", image: ocNamorados.url },
  { name: "Dia das Mães", image: ocMaes.url },
  { name: "Dia dos Pais", image: ocPais.url },
  { name: "Casamentos", image: ocCasamento.url },
  { name: "Datas comemorativas", image: ocDatas.url },
  { name: "Surpresas românticas", image: ocSurpresa.url },
  { name: "Presentes corporativos", image: ocCorporativo.url },
];

export type GalleryItem = {
  image: string;
  alt: string;
  group: string;
  /** Foto real de um trabalho do Cantinho Garden (false = imagem ilustrativa). */
  real: boolean;
};

export const galleryGroups = ["Cestas e caixas", "Flores", "Eventos", "Lembrancinhas"];

export const gallery: GalleryItem[] = [
  {
    image: realUrsinhoCoracao.url,
    alt: "Caixa com ursinho, balão de coração e chocolates",
    group: "Cestas e caixas",
    real: true,
  },
  {
    image: realFloresAniversario.url,
    alt: "Caixas com flores, chocolates e balões de aniversário",
    group: "Flores",
    real: true,
  },
  {
    image: realCaixaParabens.url,
    alt: "Caixa presente com balão de parabéns, ursinho e rosa",
    group: "Cestas e caixas",
    real: true,
  },
  {
    image: decoracaoEventos.url,
    alt: "Mesa decorada com flores para evento",
    group: "Eventos",
    real: false,
  },
  {
    image: buqueRosas.url,
    alt: "Buquê de rosas com laço laranja",
    group: "Flores",
    real: false,
  },
  {
    image: lembrancinhas.url,
    alt: "Lembrancinhas personalizadas com fitas",
    group: "Lembrancinhas",
    real: false,
  },
];

/**
 * Fotos de publicações do Instagram, inseridas manualmente (não é um feed automático).
 * Para trocar: substitua as imagens e, se quiser, coloque o link da publicação em `href`.
 */
export type InstagramPost = { image: string; alt: string; href?: string };

export const instagramPosts: InstagramPost[] = [
  { image: realUrsinhoCoracao.url, alt: "Caixa com ursinho e balão de coração" },
  { image: realCaixaParabens.url, alt: "Caixa presente com balão de parabéns" },
  { image: realFloresAniversario.url, alt: "Caixas com flores e balões de aniversário" },
];

/**
 * Depoimentos reais e autorizados de clientes. Deixe vazio até ter avaliações de verdade:
 * o site mostra um convite para avaliar em vez de inventar comentários.
 */
export type Testimonial = { name: string; comment: string; rating: 1 | 2 | 3 | 4 | 5 };

export const testimonials: Testimonial[] = [];

export function categoryName(slug: string): string {
  return categories.find((c) => c.slug === slug)?.name ?? "Presentes";
}

export function productsByCategory(slug: string): Product[] {
  if (slug === ALL_CATEGORIES || !categories.some((c) => c.slug === slug)) return products;
  return products.filter((p) => p.category === slug);
}

import type { BlogArticle } from "@/lib/blog/articles";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_OG_IMAGE,
  SITE_URL,
} from "./site";

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}${SITE_OG_IMAGE}`,
    description: SITE_DESCRIPTION,
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    // SearchAction removido: não há endpoint de busca com {search_term_string}.
  };
}

export function buildSoftwareApplicationJsonLd() {
  const imageUrl = `${SITE_URL}${SITE_OG_IMAGE}`;
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "CalculaSolar — Simulador de Energia Solar Gratuito",
    alternateName: "Calculadora solar grátis",
    headline: "Calculadora Solar Grátis | Simule Placas e Economia 2026",
    description:
      "Calculadora solar grátis: calcule placas, geração em kWh, economia e payback com tarifa e irradiação da sua cidade.",
    url: `${SITE_URL}/simulador`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
    dateModified: "2026-06-16",
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: imageUrl,
      },
    },
    image: imageUrl,
  };
}

/** Fonte única do FAQ do simulador — HTML visível e JSON-LD usam estes itens. */
export function getSimuladorFaqItems(): { question: string; answer: string }[] {
  return [
    {
      question: "O simulador do CalculaSolar é gratuito?",
      answer:
        "Sim. A CalculaSolar é uma calculadora solar grátis para residências e comércios no Brasil: não pede cadastro nem telefone para ver o resultado.",
    },
    {
      question: "O que a calculadora solar calcula?",
      answer:
        "A ferramenta estima quantas placas você precisa, a geração em kWh, a economia na conta de luz e um payback ilustrativo, usando irradiação e tarifa da sua cidade.",
    },
    {
      question: "Quais dados preciso para simular energia solar?",
      answer:
        "Informe cidade, consumo mensal em kWh, tipo de imóvel, orientação do telhado e módulo fotovoltaico. A calculadora estima quantidade de placas, geração, economia e payback.",
    },
    {
      question: "O simulador considera a tarifa da minha região?",
      answer:
        "Sim. É possível selecionar a concessionária e utilizar tarifas regionais para estimar a economia financeira com maior precisão.",
    },
    {
      question: "Quantos kWh gera uma placa solar de 550W por mês?",
      answer:
        "A geração depende da irradiação da cidade, da inclinação e da orientação do telhado. No CalculaSolar você escolhe o módulo de 550W e a cidade para obter a estimativa em kWh — sem usar faixas genéricas de outras regiões.",
    },
    {
      question: "Como descobrir o preço da energia solar para minha casa?",
      answer:
        "O preço varia conforme potência, cidade e equipamentos. No CalculaSolar você simula o tamanho do sistema e estima investimento, economia anual e payback gratuitamente.",
    },
  ];
}

export function buildSimuladorFaqJsonLd() {
  return buildFaqPageJsonLd(getSimuladorFaqItems());
}

export function buildArticleJsonLd(article: BlogArticle, pageUrl: string) {
  const imageUrl = `${SITE_URL}${SITE_OG_IMAGE}`;
  const headline = article.seoTitle ?? article.title;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description: article.description,
    url: pageUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
    datePublished: article.publishedAt ?? "2026-01-01",
    dateModified:
      article.updatedAt ?? article.publishedAt ?? "2026-06-16",
    image: imageUrl,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: imageUrl,
      },
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; item?: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      ...(entry.item && { item: entry.item }),
    })),
  };
}

export function buildCollectionPageJsonLd(input: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: input.name,
    description: input.description,
    url: input.url,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
  };
}

export function buildFaqPageJsonLd(
  items: { question: string; answer: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/** Schema WebPage para páginas de município (energia-solar-em). */
export function buildMunicipioWebPageJsonLd(input: {
  nome: string;
  uf: string;
  pageUrl: string;
  headline: string;
  description: string;
  latitude: number;
  longitude: number;
  dateModified?: string;
}) {
  const imageUrl = `${SITE_URL}${SITE_OG_IMAGE}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: input.headline,
    headline: input.headline,
    description: input.description,
    url: input.pageUrl,
    dateModified: input.dateModified ?? "2026-06-16",
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: imageUrl,
      },
    },
    about: {
      "@type": "Place",
      name: input.nome,
      address: {
        "@type": "PostalAddress",
        addressRegion: input.uf,
        addressCountry: "BR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: input.latitude,
        longitude: input.longitude,
      },
    },
    mainEntity: {
      "@type": "SoftwareApplication",
      name: `${SITE_NAME} — Simulador de Energia Solar`,
      url: `${SITE_URL}/simulador`,
      applicationCategory: "UtilitiesApplication",
      offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
    },
  };
}

/** @deprecated Prefer buildMunicipioWebPageJsonLd */
export function buildMunicipioArticleJsonLd(input: {
  nome: string;
  uf: string;
  pageUrl: string;
  description: string;
  latitude: number;
  longitude: number;
}) {
  return buildMunicipioWebPageJsonLd({
    ...input,
    headline: `Energia Solar em ${input.nome} — ${input.uf}`,
  });
}

/** @deprecated Prefer buildMunicipioLocalFaq com preview real da cidade. */
export function buildMunicipioFaqItems(nome: string, uf: string) {
  return [
    {
      question: `Vale a pena instalar energia solar em ${nome}?`,
      answer: `Sim. ${nome}-${uf} possui potencial solar viável para residências e comércios. Use o simulador gratuito do CalculaSolar para estimar geração, economia e payback com dados locais.`,
    },
    {
      question: `Quantas placas solares preciso em ${nome}?`,
      answer: `O número de placas depende do consumo mensal em kWh e da irradiação de ${nome}. No simulador você informa o consumo e calcula o dimensionamento ideal.`,
    },
    {
      question: "Quantos kWh gera uma placa solar de 550W por mês?",
      answer:
        "A geração varia conforme a cidade. Use o simulador do CalculaSolar com o módulo de 550W para obter a estimativa local — não use faixas genéricas de outras regiões.",
    },
    {
      question: `Como calcular o preço da energia solar em ${nome}?`,
      answer: `O preço da energia solar varia com o tamanho do sistema. Simule em ${nome}-${uf} para ver estimativa de investimento, economia anual e tempo de retorno.`,
    },
  ];
}

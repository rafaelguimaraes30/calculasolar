import type { Metadata } from "next";
import {
  SITE_LOCALE,
  SITE_NAME,
  SITE_OG_IMAGE,
  SITE_OG_IMAGE_ALT,
  SITE_URL,
} from "./site";

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  /** Incluir imagens em Open Graph e Twitter */
  socialImages?: boolean;
  /**
   * Quando true, usa o title exatamente como enviado (já otimizado para CTR).
   * Útil para títulos de 50–60 caracteres com CTA embutido.
   */
  absoluteTitle?: boolean;
  /** Sobrescreve a URL canônica (ex.: consolidar páginas canibalizadas). */
  canonicalPath?: string;
}

/** Finaliza title para SERP: evita brand duplicado e respeita CTR absoluto. */
export function finalizePageTitle(raw: string, absolute = false): string {
  const title = raw.trim().replace(/\s+/g, " ");
  if (absolute || title.includes("|") || title.includes(SITE_NAME)) {
    return title;
  }
  return `${title} | ${SITE_NAME}`;
}

export function buildPageMetadata(input: PageSeoInput): Metadata {
  const path = input.canonicalPath ?? input.path;
  const url = `${SITE_URL}${path}`;
  const title = finalizePageTitle(input.title, input.absoluteTitle === true);
  const includeSocialImages = input.socialImages !== false;

  const ogImages = [
    {
      url: SITE_OG_IMAGE,
      width: 1200,
      height: 630,
      alt: SITE_OG_IMAGE_ALT,
    },
  ];

  return {
    title,
    description: input.description,
    keywords: input.keywords,
    alternates: {
      canonical: url,
      types: {
        "application/rss+xml": [{ url: "/feed.xml", title: `RSS ${SITE_NAME}` }],
      },
    },
    openGraph: {
      title,
      description: input.description,
      // Alinha OG URL com a canônica (importante em páginas com canonicalPath).
      url,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      type: input.type ?? "website",
      ...(includeSocialImages && { images: ogImages }),
    },
    twitter: {
      card: includeSocialImages ? "summary_large_image" : "summary",
      title,
      description: input.description,
      ...(includeSocialImages && { images: [SITE_OG_IMAGE] }),
    },
    robots: { index: true, follow: true },
  };
}

export function defaultSiteMetadata(): Metadata {
  return buildPageMetadata({
    title: "CalculaSolar | Calculadora Solar Grátis e Economia 2026",
    description:
      "Calculadora solar grátis: descubra quantas placas precisa, quantos kWh gera e quanto economiza na conta de luz com dados reais da sua cidade.",
    path: "/",
    absoluteTitle: true,
    keywords: [
      "calculadora solar grátis",
      "calculadora solar",
      "simulador solar",
      "energia solar",
      "energia solar preço",
      "painéis solares",
      "placa solar 550w",
      "simulador gratuito",
      "fotovoltaico",
    ],
  });
}

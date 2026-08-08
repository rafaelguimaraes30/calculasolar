import { Footer } from "@/components/home/Footer";
import { Navbar } from "@/components/home/Navbar";
import { MunicipioSeoContent } from "@/components/municipio/MunicipioSeoContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMunicipioLocalFaq } from "@/lib/seo/municipioContent";
import {
  buildBreadcrumbJsonLd,
  buildFaqPageJsonLd,
  buildMunicipioWebPageJsonLd,
} from "@/lib/seo/jsonLd";
import {
  buildMunicipioCtrDescription,
  buildMunicipioCtrTitle,
} from "@/lib/seo/ctrCopy";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { SITE_URL } from "@/lib/seo/site";
import {
  calculateMunicipioSolarPreview,
  formatMunicipioPreview,
} from "@/lib/solar/municipioPreview";
import {
  findMunicipioBySlug,
  getPriorityMunicipioSlugs,
  isMunicipioPageExcluded,
} from "@/lib/solar/municipiosData";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** ISR: páginas geradas sob demanda e mantidas em cache (24 h) */
export const revalidate = 86400;
export const dynamicParams = true;

export async function generateStaticParams() {
  return getPriorityMunicipioSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  if (isMunicipioPageExcluded(slug)) return {};
  const municipio = findMunicipioBySlug(slug);
  if (!municipio) return {};

  const preview = calculateMunicipioSolarPreview(municipio.nome, municipio.uf);
  const fmt = formatMunicipioPreview(preview);
  const title = buildMunicipioCtrTitle(municipio.nome, municipio.uf);
  const description = buildMunicipioCtrDescription(
    municipio.nome,
    municipio.uf,
    fmt.geracaoAnual,
    fmt.economiaAnual,
  );

  return buildPageMetadata({
    title,
    description,
    path: `/energia-solar-em/${slug}`,
    absoluteTitle: true,
    keywords: [
      `energia solar em ${municipio.nome}`,
      "energia solar",
      "energia solar preço",
      "calculadora solar",
      "simulador solar",
      "placa solar 550w",
      municipio.nome,
      municipio.uf,
      "painéis solares",
      "fotovoltaico",
    ],
  });
}

export default async function MunicipioSolarPage({ params }: PageProps) {
  const { slug } = await params;
  if (isMunicipioPageExcluded(slug)) notFound();
  const municipio = findMunicipioBySlug(slug);
  if (!municipio) notFound();

  const preview = calculateMunicipioSolarPreview(municipio.nome, municipio.uf);
  const fmt = formatMunicipioPreview(preview);
  const pageUrl = `${SITE_URL}/energia-solar-em/${slug}`;
  const headline = buildMunicipioCtrTitle(municipio.nome, municipio.uf);
  const description = buildMunicipioCtrDescription(
    municipio.nome,
    municipio.uf,
    fmt.geracaoAnual,
    fmt.economiaAnual,
  );
  const faqItems = buildMunicipioLocalFaq(
    municipio.nome,
    municipio.uf,
    preview,
    fmt,
  );

  const jsonLd = buildMunicipioWebPageJsonLd({
    nome: municipio.nome,
    uf: municipio.uf,
    pageUrl,
    headline,
    description,
    latitude: municipio.latitude,
    longitude: municipio.longitude,
    dateModified: "2026-06-16",
  });

  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Início", item: SITE_URL },
    { name: "Simulador", item: `${SITE_URL}/simulador` },
    { name: `Energia Solar em ${municipio.nome}`, item: pageUrl },
  ]);

  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd data={buildFaqPageJsonLd(faqItems)} />
      <JsonLd data={breadcrumbLd} />
      <Navbar />
      <main>
        <MunicipioSeoContent municipio={municipio} faqItems={faqItems} />
      </main>
      <Footer />
    </>
  );
}

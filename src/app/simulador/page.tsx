import { Footer } from "@/components/home/Footer";
import { Navbar } from "@/components/home/Navbar";
import { SimuladorClient } from "@/components/simulador/SimuladorClient";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildSimuladorFaqJsonLd,
  buildSoftwareApplicationJsonLd,
  getSimuladorFaqItems,
} from "@/lib/seo/jsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { SITE_URL } from "@/lib/seo/site";
import { toMunicipioSlug } from "@/lib/seo/slug";
import { getModuleById } from "@/lib/solar/modulesData";
import { isMunicipioPageExcluded } from "@/lib/solar/municipiosData";
import type { RoofOrientation, RoofTiltChoice } from "@/types/solar";

const ORIENTACOES: readonly RoofOrientation[] = [
  "norte",
  "nordeste",
  "noroeste",
  "leste",
  "oeste",
  "sudeste",
  "sudoeste",
  "sul",
];

const INCLINACOES: readonly RoofTiltChoice[] = [
  "nao_sei",
  "5",
  "10",
  "15",
  "20",
  "25",
  "30",
  "35",
];

interface PageProps {
  searchParams: Promise<{
    cidade?: string;
    uf?: string;
    consumo?: string;
    modulo?: string;
    orientacao?: string;
    inclinacao?: string;
  }>;
}

export const metadata = buildPageMetadata({
  title: "Calculadora Solar Grátis | Simule Placas e Economia 2026",
  description:
    "Calculadora solar grátis: veja quantas placas precisa, quantos kWh gera e quanto economiza na conta de luz com irradiação da sua cidade. Sem cadastro.",
  path: "/simulador",
  absoluteTitle: true,
  keywords: [
    "calculadora solar grátis",
    "calculadora solar",
    "simulador solar",
    "simulador energia solar gratuito",
    "energia solar preço",
    "placa solar 550w",
    "quantos kwh gera uma placa solar de 550w por mês",
    "painéis fotovoltaicos",
  ],
});

export default async function SimuladorPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const cidade = params.cidade?.trim() ?? "";
  const estado = params.uf?.trim().toUpperCase() ?? "SP";
  const consumo = params.consumo?.trim();
  const moduloId =
    params.modulo && getModuleById(params.modulo.trim())
      ? params.modulo.trim()
      : undefined;
  const orientacaoRaw = params.orientacao?.trim().toLowerCase();
  const orientacao = ORIENTACOES.includes(orientacaoRaw as RoofOrientation)
    ? (orientacaoRaw as RoofOrientation)
    : undefined;
  const inclinacaoRaw = params.inclinacao?.trim().toLowerCase();
  const inclinacao = INCLINACOES.includes(inclinacaoRaw as RoofTiltChoice)
    ? (inclinacaoRaw as RoofTiltChoice)
    : undefined;

  const breadcrumbItems: BreadcrumbItem[] = [{ label: "Início", href: "/" }];
  if (cidade && estado) {
    const municipioSlug = toMunicipioSlug(cidade, estado);
    breadcrumbItems.push({
      label: `Energia Solar em ${cidade}`,
      href: isMunicipioPageExcluded(municipioSlug)
        ? undefined
        : `/energia-solar-em/${municipioSlug}`,
    });
  }
  breadcrumbItems.push({ label: "Simulador" });

  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Início", item: SITE_URL },
    ...(cidade && estado ? [{ name: `Energia Solar em ${cidade}` }] : []),
    { name: "Simulador", item: `${SITE_URL}/simulador` },
  ]);
  const faqItems = getSimuladorFaqItems();

  return (
    <>
      <JsonLd data={buildSoftwareApplicationJsonLd()} />
      <JsonLd data={buildSimuladorFaqJsonLd()} />
      <JsonLd data={breadcrumbLd} />
      <Navbar />
      <main>
        <div className="bg-background pt-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs className="mb-4" items={breadcrumbItems} />
            <h1 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Calculadora solar grátis
            </h1>
            <p className="mt-3 max-w-3xl text-lg text-navy-700/70">
              Calcule quantas placas sua casa precisa, quantos kWh o sistema gera
              e quanto você pode economizar na conta de luz. Informe cidade e
              consumo — sem cadastro.
            </p>
          </div>
        </div>
        <SimuladorClient
          initial={{
            cidade,
            estado,
            consumo,
            moduloId,
            orientacao,
            inclinacao,
          }}
        />
        <section
          aria-labelledby="simulador-faq-heading"
          className="bg-background pb-16 sm:pb-24"
        >
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2
              id="simulador-faq-heading"
              className="text-xl font-bold text-navy-900"
            >
              Perguntas frequentes
            </h2>
            <div className="mt-6 space-y-4">
              {faqItems.map((item) => (
                <div
                  key={item.question}
                  className="rounded-xl border border-navy-800/10 bg-white p-4"
                >
                  <h3 className="font-semibold text-navy-900">{item.question}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-700/70">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

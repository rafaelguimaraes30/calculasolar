import { Footer } from "@/components/home/Footer";
import { Navbar } from "@/components/home/Navbar";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { PERFORMANCE_RATIO } from "@/lib/solar/constants";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { SITE_NAME, SITE_URL } from "@/lib/seo/site";
import Link from "next/link";

export const metadata = buildPageMetadata({
  title: "Metodologia | Como o CalculaSolar Calcula",
  description:
    "Entenda como o CalculaSolar estima geração solar: GHI por cidade, HSP efetivo, tarifa por UF, performance ratio e payback. Premissas transparentes.",
  path: "/metodologia",
  absoluteTitle: true,
  keywords: [
    "metodologia calculadora solar",
    "como calcular energia solar",
    "GHI",
    "HSP",
    "performance ratio",
  ],
});

export default function MetodologiaPage() {
  const pageUrl = `${SITE_URL}/metodologia`;
  const prPercent = Math.round(PERFORMANCE_RATIO * 100);
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Início", item: SITE_URL },
    { name: "Metodologia", item: pageUrl },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <Navbar />
      <main className="bg-background">
        <article className="py-16 sm:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              className="mb-6"
              items={[{ label: "Início", href: "/" }, { label: "Metodologia" }]}
            />
            <h1 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Metodologia de cálculo do {SITE_NAME}
            </h1>
            <p className="mt-4 text-lg text-navy-700/70">
              Esta página descreve, de forma transparente, as premissas usadas no
              simulador. Os resultados são estimativas educativas — não substituem
              projeto elétrico ou visita técnica.
            </p>

            <div className="mt-10 space-y-8 text-base leading-relaxed text-navy-700/80">
              <section>
                <h2 className="text-xl font-bold text-navy-900">Fluxo do cálculo</h2>
                <p className="mt-3">
                  Em resumo: cidade → latitude e coordenadas → irradiação (GHI) →
                  inclinação e orientação do telhado → HSP efetivo → geração com
                  Performance Ratio → dimensionamento de módulos → economia com tarifa →
                  payback estimado.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-navy-900">Irradiação (GHI)</h2>
                <p className="mt-3">
                  Usamos um banco interno de GHI (Global Horizontal Irradiance) por
                  município. Quando a cidade não possui registro completo, há fallback
                  para média estadual / HSP de referência do próprio projeto. Não
                  atribuímos aqui uma fonte externa específica além desse banco interno —
                  a página será atualizada quando a procedência for documentada de forma
                  definitiva.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-navy-900">
                  Transposição e HSP efetivo
                </h2>
                <p className="mt-3">
                  A irradiação horizontal é ajustada pela latitude, pela inclinação
                  escolhida (ou inclinação automática próxima à latitude) e pela
                  orientação do telhado (Norte é a referência mais favorável no Brasil).
                  O resultado é o HSP efetivo usado na geração mensal.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-navy-900">Performance Ratio</h2>
                <p className="mt-3">
                  Aplicamos um Performance Ratio padrão de {prPercent}% para representar
                  perdas típicas (inversor, temperatura, cabos, sujeira e outras). Projetos
                  reais podem ter eficiência diferente conforme equipamentos e instalação.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-navy-900">Tarifas e economia</h2>
                <p className="mt-3">
                  A economia financeira usa tarifa em R$/kWh. Você pode informar a tarifa
                  manualmente, escolher concessionária quando disponível, ou usar a média
                  estadual de referência do projeto. Valores de mercado mudam com o tempo;
                  trate a economia como ordem de grandeza.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-navy-900">
                  Disponibilidade (ANEEL)
                </h2>
                <p className="mt-3">
                  O motor considera o custo mínimo de disponibilidade da rede conforme o
                  tipo de ligação (mono, bi ou trifásica), alinhado às regras usuais de
                  faturamento mínimo da ANEEL para consumidores conectados à rede.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-navy-900">Páginas de município</h2>
                <p className="mt-3">
                  As páginas `/energia-solar-em/[cidade]` mostram uma referência de sistema
                  de 5 kWp com telhado ao Norte e inclinação ideal local. A geração de uma
                  placa de 550W nessas páginas é proporcional a esse sistema de referência
                  — não é uma faixa genérica inventada.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-navy-900">Limitações</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  <li>Não modela sombreamento detalhado nem microclima de rua.</li>
                  <li>Não substitui orçamento de instalador ou engenheiro.</li>
                  <li>Investimento e payback são estimativas, não proposta comercial.</li>
                </ul>
              </section>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/simulador"
                className="inline-flex rounded-full bg-gradient-to-r from-solar-500 to-solar-400 px-6 py-2.5 text-sm font-bold text-navy-900 transition-all hover:scale-105"
              >
                Simular agora
              </Link>
              <Link
                href="/sobre"
                className="inline-flex rounded-full border border-navy-800/15 px-6 py-2.5 text-sm font-semibold text-navy-800 transition-colors hover:border-solar-500/40"
              >
                Sobre o CalculaSolar
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

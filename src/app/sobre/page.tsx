import { Footer } from "@/components/home/Footer";
import { Navbar } from "@/components/home/Navbar";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { SITE_NAME, SITE_URL } from "@/lib/seo/site";
import Link from "next/link";

export const metadata = buildPageMetadata({
  title: "Sobre o CalculaSolar | Simulador Solar Gratuito",
  description:
    "Conheça o CalculaSolar: simulador gratuito de energia solar no Brasil. Sem cadastro, com dados de cidade, tarifa e dimensionamento fotovoltaico.",
  path: "/sobre",
  absoluteTitle: true,
  keywords: ["CalculaSolar", "sobre", "simulador solar", "calculadora solar"],
});

export default function SobrePage() {
  const pageUrl = `${SITE_URL}/sobre`;
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Início", item: SITE_URL },
    { name: "Sobre", item: pageUrl },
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
              items={[{ label: "Início", href: "/" }, { label: "Sobre" }]}
            />
            <h1 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Sobre o {SITE_NAME}
            </h1>
            <p className="mt-4 text-lg text-navy-700/70">
              O CalculaSolar é um simulador gratuito de energia solar para residências e
              comércios no Brasil. Nosso objetivo é ajudar você a entender quantas placas
              precisa, quanto pode gerar e qual a economia estimada — sem cadastro e sem
              compromisso.
            </p>

            <div className="mt-10 space-y-8 text-base leading-relaxed text-navy-700/80">
              <section>
                <h2 className="text-xl font-bold text-navy-900">O que fazemos</h2>
                <p className="mt-3">
                  A partir da cidade, do consumo mensal em kWh e das características do
                  telhado, o simulador estima potência do sistema, quantidade de módulos,
                  geração, economia e payback. Os números são ilustrativos e dependem de
                  análise técnica no local.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-navy-900">Transparência</h2>
                <p className="mt-3">
                  Publicamos a{" "}
                  <Link href="/metodologia" className="font-medium text-solar-600 hover:text-solar-600/80">
                    metodologia de cálculo
                  </Link>{" "}
                  com as premissas usadas (irradiação, tarifa, performance ratio e
                  transposição). Não inventamos certificações ou credenciais: o produto é
                  uma ferramenta educativa de dimensionamento preliminar.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-navy-900">Conteúdo e cidades</h2>
                <p className="mt-3">
                  Além do simulador, mantemos um{" "}
                  <Link href="/blog" className="font-medium text-solar-600 hover:text-solar-600/80">
                    blog
                  </Link>{" "}
                  com guias e notícias do setor, e páginas de energia solar por município
                  com estimativas locais. Autoria editorial do conteúdo é do projeto
                  CalculaSolar (organização).
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-navy-900">Contato</h2>
                <p className="mt-3">
                  Dúvidas, sugestões ou correções:{" "}
                  <a
                    href="mailto:contato@calculasolar.com.br"
                    className="font-medium text-solar-600 hover:text-solar-600/80"
                  >
                    contato@calculasolar.com.br
                  </a>
                  .
                </p>
              </section>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/simulador"
                className="inline-flex rounded-full bg-gradient-to-r from-solar-500 to-solar-400 px-6 py-2.5 text-sm font-bold text-navy-900 transition-all hover:scale-105"
              >
                Ir para o simulador
              </Link>
              <Link
                href="/metodologia"
                className="inline-flex rounded-full border border-navy-800/15 px-6 py-2.5 text-sm font-semibold text-navy-800 transition-colors hover:border-solar-500/40"
              >
                Ver metodologia
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

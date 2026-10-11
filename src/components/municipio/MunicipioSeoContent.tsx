import { TrackedCtaLink } from "@/components/analytics/TrackedCtaLink";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { renderBlogParagraph } from "@/lib/blog/format";
import {
  buildMunicipioLocalFaq,
  buildMunicipioRelatedBlogLinks,
  buildMunicipioSeoSections,
} from "@/lib/seo/municipioContent";
import { buildSimuladorUrl } from "@/lib/seo/simuladorUrl";
import {
  calculateMunicipioSolarPreview,
  formatMunicipioPreview,
} from "@/lib/solar/municipioPreview";
import type { MunicipioSearchResult } from "@/lib/solar/municipiosData";
import Link from "next/link";

interface MunicipioSeoContentProps {
  municipio: MunicipioSearchResult;
  faqItems?: { question: string; answer: string }[];
}

export function MunicipioSeoContent({
  municipio,
  faqItems,
}: MunicipioSeoContentProps) {
  const preview = calculateMunicipioSolarPreview(municipio.nome, municipio.uf);
  const fmt = formatMunicipioPreview(preview);
  const sections = buildMunicipioSeoSections(municipio, preview, fmt);
  const simuladorUrl = buildSimuladorUrl(municipio.nome, municipio.uf);
  const resolvedFaq =
    faqItems && faqItems.length > 0
      ? faqItems
      : buildMunicipioLocalFaq(municipio.nome, municipio.uf, preview, fmt);
  const relatedBlog = buildMunicipioRelatedBlogLinks();

  const stats = [
    { label: "GHI médio", value: fmt.ghi },
    { label: "HSP efetivo", value: fmt.hsp },
    { label: "Geração 5 kWp/ano", value: fmt.geracaoAnual },
    { label: "Geração 5 kWp/mês", value: fmt.geracaoMensal },
    { label: "Economia anual est.", value: fmt.economiaAnual },
    { label: "Inclinação ideal", value: `${preview.tiltIdeal.toFixed(1)}°` },
  ];

  return (
    <section className="bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <Breadcrumbs
            className="mb-6"
            items={[
              { label: "Início", href: "/" },
              { label: "Simulador", href: "/simulador" },
              { label: `Energia Solar em ${municipio.nome}` },
            ]}
          />

          <h1 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Energia Solar em {municipio.nome} — {municipio.uf}
          </h1>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-navy-800/10 bg-white p-4 shadow-sm"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-navy-700/50">
                  {item.label}
                </p>
                <p className="mt-1 text-lg font-bold text-navy-900">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 space-y-8">
            {sections.map((section, i) => (
              <section key={i}>
                {section.heading && (
                  <h2 className="text-xl font-bold text-navy-900">{section.heading}</h2>
                )}
                {section.paragraphs.map((p, j) => (
                  <p
                    key={j}
                    className="mt-3 text-base leading-relaxed text-navy-700/80"
                  >
                    {renderBlogParagraph(p)}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {resolvedFaq.length > 0 && (
            <section className="mt-10 space-y-6">
              <h2 className="text-xl font-bold text-navy-900">
                Perguntas frequentes sobre energia solar em {municipio.nome}
              </h2>
              {resolvedFaq.map((item) => (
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
            </section>
          )}

          <nav
            aria-label="Links relacionados"
            className="mt-10 rounded-2xl border border-navy-800/10 bg-white p-6"
          >
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy-900">
              Continue explorando
            </h2>
            <ul className="mt-4 flex flex-wrap gap-4 text-sm">
              <li>
                <TrackedCtaLink
                  href={simuladorUrl}
                  location="municipio_related"
                  className="font-medium text-solar-600 hover:text-solar-600/80"
                >
                  Calculadora Solar
                </TrackedCtaLink>
              </li>
              <li>
                <Link href="/blog" className="font-medium text-solar-600 hover:text-solar-600/80">
                  Blog
                </Link>
              </li>
              {relatedBlog.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-medium text-solar-600 hover:text-solar-600/80"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/metodologia"
                  className="font-medium text-solar-600 hover:text-solar-600/80"
                >
                  Metodologia
                </Link>
              </li>
            </ul>
          </nav>

          <div className="mt-8 rounded-2xl border border-solar-500/20 bg-solar-500/8 p-8 text-center">
            <p className="text-lg font-bold text-navy-900">
              Simule energia solar em {municipio.nome}
            </p>
            <p className="mt-2 text-sm text-navy-700/70">
              Informe o consumo da conta na calculadora solar grátis para estimar
              placas, geração e economia em {municipio.nome}.
            </p>
            <TrackedCtaLink
              href={simuladorUrl}
              location="municipio_cta"
              className="mt-5 inline-flex rounded-full bg-gradient-to-r from-solar-500 to-solar-400 px-8 py-3 text-sm font-bold text-navy-900 shadow-lg shadow-solar-500/25 transition-all hover:scale-105"
            >
              Simular grátis agora
            </TrackedCtaLink>
          </div>
        </div>
      </div>
    </section>
  );
}

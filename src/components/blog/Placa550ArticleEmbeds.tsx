import { TrackedCtaLink } from "@/components/analytics/TrackedCtaLink";
import { SolarProductionTable } from "@/components/interactive/SolarProductionTable";
import type { BlogSectionEmbed } from "@/lib/blog/articles";
import {
  DEFAULT_550_MODULE_ID,
  FEATURED_EXAMPLE_CITIES,
} from "@/lib/solar/interactiveCalc";
import Link from "next/link";

const KW_ROWS = [
  { placas: 1, watts: "550 W", kwp: "0,55 kWp" },
  { placas: 4, watts: "2.200 W", kwp: "2,20 kWp" },
  { placas: 8, watts: "4.400 W", kwp: "4,40 kWp" },
  { placas: 10, watts: "5.500 W", kwp: "5,50 kWp" },
  { placas: 20, watts: "11.000 W", kwp: "11,00 kWp" },
] as const;

function Placa550KwpTable() {
  return (
    <section className="my-8 overflow-hidden rounded-2xl border border-navy-800/10 bg-white">
      <div className="border-b border-navy-800/10 px-4 py-3 sm:px-6">
        <h3 className="text-base font-bold text-navy-900">
          Potência instalada com módulos de 550W
        </h3>
        <p className="mt-1 text-xs text-navy-700/60">
          Conta de potência: quantidade × 550 W. Isso não é geração mensal em
          kWh — a energia depende da cidade e das condições do sistema.
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wider text-navy-700/55">
            <tr>
              <th className="px-4 py-3 font-semibold">Módulos de 550W</th>
              <th className="px-4 py-3 font-semibold">Potência</th>
              <th className="px-4 py-3 font-semibold">Potência instalada</th>
            </tr>
          </thead>
          <tbody>
            {KW_ROWS.map((row) => (
              <tr
                key={row.placas}
                className="border-t border-navy-800/8"
              >
                <td className="px-4 py-3 font-medium text-navy-900">
                  {row.placas} {row.placas === 1 ? "módulo" : "módulos"}
                </td>
                <td className="px-4 py-3 text-navy-800">{row.watts}</td>
                <td className="px-4 py-3 text-navy-800">{row.kwp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Placa550ContextualCta() {
  return (
    <div className="mt-6 rounded-2xl border border-solar-500/20 bg-solar-500/8 p-6 text-center">
      <p className="font-semibold text-navy-900">
        Quer saber quantas placas solares sua casa precisa?
      </p>
      <p className="mt-2 text-sm text-navy-700/70">
        Informe o consumo da conta na calculadora solar grátis para estimar a
        potência do sistema e a quantidade de módulos de 550W na sua cidade.
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <TrackedCtaLink
          href="/simulador"
          location="blog_550_embed"
          className="inline-flex rounded-full bg-gradient-to-r from-solar-500 to-solar-400 px-6 py-2.5 text-sm font-bold text-navy-900 transition-all hover:scale-105"
        >
          Calcular minhas placas
        </TrackedCtaLink>
        <Link
          href="/metodologia"
          className="inline-flex rounded-full border border-navy-800/15 px-6 py-2.5 text-sm font-semibold text-navy-800 transition-colors hover:border-solar-500/40"
        >
          Como calculamos
        </Link>
      </div>
    </div>
  );
}

/** Blocos específicos do artigo 550W — outras páginas não passam `embed`. */
export function Placa550ArticleEmbed({ embed }: { embed?: BlogSectionEmbed }) {
  if (embed === "placa-550w-geracao") {
    return (
      <SolarProductionTable
        moduloId={DEFAULT_550_MODULE_ID}
        cities={FEATURED_EXAMPLE_CITIES}
        title="Estimativa de geração mensal de um módulo de 550W"
      />
    );
  }

  if (embed === "placa-550w-kwp") {
    return <Placa550KwpTable />;
  }

  if (embed === "placa-550w-cta") {
    return <Placa550ContextualCta />;
  }

  return null;
}

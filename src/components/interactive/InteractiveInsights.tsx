import { formatInteger } from "@/lib/solar/format";
import {
  DEFAULT_550_MODULE_ID,
  estimatePanelGeneration,
} from "@/lib/solar/interactiveCalc";
import { PERFORMANCE_RATIO } from "@/lib/solar/constants";

export interface InsightItem {
  title: string;
  body: string;
}

export interface InteractiveInsightsProps {
  title?: string;
  items: InsightItem[];
}

/** Blocos Você sabia? / Mitos / Erros — conteúdo alimentado por dados reais. */
export function InteractiveInsights({
  title = "Você sabia?",
  items,
}: InteractiveInsightsProps) {
  return (
    <section className="my-8 rounded-2xl border border-navy-800/10 bg-white p-4 sm:p-6">
      <h3 className="text-lg font-bold text-navy-900">{title}</h3>
      <ul className="mt-4 space-y-4">
        {items.map((item) => (
          <li key={item.title} className="rounded-xl border border-navy-800/8 bg-slate-50/70 p-4">
            <h4 className="font-semibold text-navy-900">{item.title}</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-navy-700/75">
              {item.body}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Gera insights 550W com números do motor (sem inventar valores). */
export function build550Insights(cidade = "Goiânia", uf = "GO"): InsightItem[] {
  const estimate = estimatePanelGeneration({
    cidade,
    uf,
    moduloId: DEFAULT_550_MODULE_ID,
  });

  return [
    {
      title: "550W não gera 550 watts o tempo todo",
      body: `Os ${estimate.modulo.potenciaW}W são a potência de pico em condições de teste. Em ${cidade}, a geração média calculada é cerca de ${formatInteger(estimate.geracaoMensalKwh)} kWh por mês por placa.`,
    },
    {
      title: "O Performance Ratio importa",
      body: `O CalculaSolar usa PR = ${PERFORMANCE_RATIO.toFixed(2)} para perdas de inversor, cabeamento e sujeira. Sem esse fator, a geração seria superestimada.`,
    },
    {
      title: "Erro comum: copiar kWh de outra cidade",
      body: `A mesma placa de ${estimate.modulo.potenciaW}W muda de produção conforme o GHI local. Em ${cidade} o HSP efetivo calculado é ${estimate.hspEfetivo.toFixed(2)}.`,
    },
    {
      title: "Mito: “mais watts = sempre mais economia”",
      body: "Módulos maiores reduzem a quantidade de placas, mas a economia depende do consumo, da tarifa e da irradiação. Compare potências no comparador desta página.",
    },
  ];
}

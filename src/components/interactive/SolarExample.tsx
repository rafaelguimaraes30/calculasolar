import { TrackedCtaLink } from "@/components/analytics/TrackedCtaLink";
import { formatCurrency, formatInteger } from "@/lib/solar/format";
import {
  DEFAULT_550_MODULE_ID,
  estimatePanelGeneration,
} from "@/lib/solar/interactiveCalc";
import { getModuleById } from "@/lib/solar/modulesData";
import { buildSimuladorUrl } from "@/lib/seo/simuladorUrl";

export interface SolarExampleProps {
  cidade: string;
  uf: string;
  consumoKwh: number;
  moduloId?: string;
  quantidadePlacas?: number;
  title?: string;
}

/** Bloco "Simule este exemplo" — números do motor oficial + CTA pré-preenchido. */
export function SolarExample({
  cidade,
  uf,
  consumoKwh,
  moduloId = DEFAULT_550_MODULE_ID,
  quantidadePlacas = 1,
  title,
}: SolarExampleProps) {
  const modulo = getModuleById(moduloId);
  const estimate = estimatePanelGeneration({
    cidade,
    uf,
    moduloId,
    quantidade: quantidadePlacas,
  });
  const potenciaLabel = modulo?.potenciaW ?? estimate.modulo.potenciaW;
  const href = buildSimuladorUrl(cidade, uf, {
    consumo: consumoKwh,
    moduloId,
    orientacao: "norte",
    inclinacao: "nao_sei",
  });

  return (
    <aside className="my-8 rounded-2xl border border-solar-500/25 bg-solar-500/8 p-6">
      <p className="text-xs font-bold uppercase tracking-wider text-solar-600">
        Simule este exemplo
      </p>
      <h3 className="mt-2 text-lg font-bold text-navy-900">
        {title ??
          (quantidadePlacas === 1
            ? `Uma placa de ${potenciaLabel}W`
            : `${quantidadePlacas} placas de ${potenciaLabel}W`)}
      </h3>
      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-navy-700/55">Cidade</dt>
          <dd className="font-semibold text-navy-900">
            {cidade} — {uf}
          </dd>
        </div>
        <div>
          <dt className="text-navy-700/55">Consumo</dt>
          <dd className="font-semibold text-navy-900">{consumoKwh} kWh/mês</dd>
        </div>
        <div>
          <dt className="text-navy-700/55">Geração estimada</dt>
          <dd className="font-semibold text-navy-900">
            {formatInteger(estimate.geracaoMensalKwh)} kWh/mês
          </dd>
        </div>
        <div>
          <dt className="text-navy-700/55">Economia anual est.</dt>
          <dd className="font-semibold text-navy-900">
            {formatCurrency(estimate.economiaAnualReais)}
          </dd>
        </div>
      </dl>
      <TrackedCtaLink
        href={href}
        location="blog_550_example"
        className="mt-5 inline-flex rounded-full bg-gradient-to-r from-solar-500 to-solar-400 px-6 py-2.5 text-sm font-bold text-navy-900 transition-all hover:scale-105"
      >
        Simular este exemplo
      </TrackedCtaLink>
    </aside>
  );
}

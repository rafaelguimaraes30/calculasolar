import { formatCurrency, formatInteger } from "@/lib/solar/format";
import {
  DEFAULT_550_MODULE_ID,
  estimatePanelGeneration,
  FEATURED_EXAMPLE_CITIES,
  type InteractiveLocation,
} from "@/lib/solar/interactiveCalc";

export interface GenerationComparisonProps {
  cities?: InteractiveLocation[];
  moduloId?: string;
  title?: string;
}

/** Cards "Exemplo em Salvador / Curitiba / …" gerados pelo motor. */
export function GenerationComparison({
  cities = FEATURED_EXAMPLE_CITIES.slice(0, 4),
  moduloId = DEFAULT_550_MODULE_ID,
  title = "Exemplos reais por cidade",
}: GenerationComparisonProps) {
  const rows = cities.map((c) =>
    estimatePanelGeneration({
      cidade: c.cidade,
      uf: c.uf,
      moduloId,
    }),
  );

  return (
    <section className="my-8">
      <h3 className="text-lg font-bold text-navy-900">{title}</h3>
      <p className="mt-1 text-sm text-navy-700/65">
        Produção de 1 placa calculada automaticamente para cada cidade (sem
        números manuais).
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {rows.map((row) => (
          <article
            key={`${row.cidade}-${row.uf}`}
            className="rounded-2xl border border-navy-800/10 bg-white p-4"
          >
            <h4 className="font-bold text-navy-900">
              Exemplo em {row.cidade}
            </h4>
            <p className="mt-1 text-xs text-navy-700/55">
              {row.modulo.potenciaW}W · HSP efetivo {row.hspEfetivo.toFixed(2)}
            </p>
            <dl className="mt-3 space-y-1 text-sm">
              <div className="flex justify-between gap-2">
                <dt className="text-navy-700/60">Mensal</dt>
                <dd className="font-semibold text-navy-900">
                  {formatInteger(row.geracaoMensalKwh)} kWh
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-navy-700/60">Anual</dt>
                <dd className="font-semibold text-navy-900">
                  {formatInteger(row.geracaoAnualKwh)} kWh
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-navy-700/60">Economia/ano</dt>
                <dd className="font-semibold text-navy-900">
                  {formatCurrency(row.economiaAnualReais)}
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}

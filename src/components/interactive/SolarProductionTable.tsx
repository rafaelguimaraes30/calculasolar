import { TrackedCtaLink } from "@/components/analytics/TrackedCtaLink";
import { formatCurrency, formatInteger } from "@/lib/solar/format";
import {
  DEFAULT_550_MODULE_ID,
  estimatePanelGenerationTable,
  type InteractiveLocation,
} from "@/lib/solar/interactiveCalc";
import { getModuleById } from "@/lib/solar/modulesData";
import { buildSimuladorUrl } from "@/lib/seo/simuladorUrl";

export interface SolarProductionTableProps {
  cities: InteractiveLocation[];
  moduloId?: string;
  title?: string;
}

/** Tabela dinâmica de produção — 100% via calculateSolarSimulation. */
export function SolarProductionTable({
  cities,
  moduloId = DEFAULT_550_MODULE_ID,
  title,
}: SolarProductionTableProps) {
  const modulo = getModuleById(moduloId);
  const rows = estimatePanelGenerationTable(cities, moduloId);
  const potencia = modulo?.potenciaW ?? rows[0]?.modulo.potenciaW ?? 550;

  return (
    <section className="my-8 overflow-hidden rounded-2xl border border-navy-800/10 bg-white">
      <div className="border-b border-navy-800/10 px-4 py-3 sm:px-6">
        <h3 className="text-base font-bold text-navy-900">
          {title ?? `Produção estimada de uma placa de ${potencia}W`}
        </h3>
        <p className="mt-1 text-xs text-navy-700/60">
          Valores calculados com o mesmo motor do simulador (GHI local, orientação
          Norte e Performance Ratio 0,80).
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wider text-navy-700/55">
            <tr>
              <th className="px-4 py-3 font-semibold">Cidade</th>
              <th className="px-4 py-3 font-semibold">Produção mensal</th>
              <th className="px-4 py-3 font-semibold">Produção anual</th>
              <th className="px-4 py-3 font-semibold">Economia anual</th>
              <th className="px-4 py-3 font-semibold"> </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={`${row.cidade}-${row.uf}`}
                className="border-t border-navy-800/8"
              >
                <td className="px-4 py-3 font-medium text-navy-900">
                  {row.cidade} — {row.uf}
                </td>
                <td className="px-4 py-3 text-navy-800">
                  {formatInteger(row.geracaoMensalKwh)} kWh
                </td>
                <td className="px-4 py-3 text-navy-800">
                  {formatInteger(row.geracaoAnualKwh)} kWh
                </td>
                <td className="px-4 py-3 text-navy-800">
                  {formatCurrency(row.economiaAnualReais)}
                </td>
                <td className="px-4 py-3">
                  <TrackedCtaLink
                    href={buildSimuladorUrl(row.cidade, row.uf, {
                      consumo: 400,
                      moduloId,
                      orientacao: "norte",
                      inclinacao: "nao_sei",
                    })}
                    location="blog_550_table"
                    className="text-xs font-semibold text-solar-600 hover:text-solar-600/80"
                  >
                    Simular
                  </TrackedCtaLink>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

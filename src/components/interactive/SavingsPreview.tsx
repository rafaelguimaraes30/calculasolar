import { formatCurrency, formatInteger } from "@/lib/solar/format";
import {
  DEFAULT_550_MODULE_ID,
  estimatePanelGeneration,
  runProbeSimulation,
} from "@/lib/solar/interactiveCalc";

export interface SavingsPreviewProps {
  cidade: string;
  uf: string;
  consumoKwh: number;
  moduloId?: string;
}

/** Preview compacto de economia — motor oficial. */
export function SavingsPreview({
  cidade,
  uf,
  consumoKwh,
  moduloId = DEFAULT_550_MODULE_ID,
}: SavingsPreviewProps) {
  const full = runProbeSimulation({
    cidade,
    uf,
    moduloId,
    consumoMensalKwh: consumoKwh,
  });
  const panel = estimatePanelGeneration({
    cidade,
    uf,
    moduloId,
    quantidade: 1,
  });

  return (
    <aside className="my-8 rounded-2xl border border-navy-800/10 bg-white p-5">
      <h3 className="text-base font-bold text-navy-900">
        Preview de economia — {cidade}
      </h3>
      <ul className="mt-3 space-y-2 text-sm text-navy-800">
        <li>
          1 placa de {panel.modulo.potenciaW}W:{" "}
          <strong>{formatInteger(panel.geracaoMensalKwh)} kWh/mês</strong>
        </li>
        <li>
          Para {consumoKwh} kWh/mês:{" "}
          <strong>{full.quantidadeModulos} módulos</strong> (
          {formatInteger(full.geracaoMensalKwh)} kWh/mês)
        </li>
        <li>
          Economia anual estimada:{" "}
          <strong>{formatCurrency(full.financeiro.economiaAnualReais)}</strong>
        </li>
      </ul>
    </aside>
  );
}

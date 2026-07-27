"use client";

import { formatCurrency, formatInteger } from "@/lib/solar/format";
import {
  DEFAULT_550_MODULE_ID,
  estimatePanelGeneration,
} from "@/lib/solar/interactiveCalc";
import { useMemo, useState } from "react";

const DEFAULT_COUNTS = [1, 2, 4, 6, 8, 10, 12, 20] as const;

export interface ConsumptionExamplesProps {
  cidade?: string;
  uf?: string;
  moduloId?: string;
  counts?: readonly number[];
  title?: string;
}

/** Blocos "Quanto gera N placas" — recalcula ao clicar, sem trocar de página. */
export function ConsumptionExamples({
  cidade = "Vitória da Conquista",
  uf = "BA",
  moduloId = DEFAULT_550_MODULE_ID,
  counts = DEFAULT_COUNTS,
  title,
}: ConsumptionExamplesProps) {
  const [selected, setSelected] = useState(counts[0] ?? 1);

  const estimate = useMemo(
    () =>
      estimatePanelGeneration({
        cidade,
        uf,
        moduloId,
        quantidade: selected,
      }),
    [cidade, uf, moduloId, selected],
  );

  return (
    <section className="my-8 rounded-2xl border border-navy-800/10 bg-white p-4 sm:p-6">
      <h3 className="text-lg font-bold text-navy-900">
        {title ?? `Quanto gera em ${cidade}?`}
      </h3>
      <p className="mt-1 text-sm text-navy-700/65">
        Clique na quantidade de placas. Os valores usam o motor oficial do
        CalculaSolar para {cidade}—{uf}.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {counts.map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setSelected(n)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
              selected === n
                ? "bg-solar-500 text-navy-900"
                : "border border-navy-800/15 text-navy-700 hover:border-solar-500/40"
            }`}
          >
            {n} {n === 1 ? "placa" : "placas"}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-navy-800/10 bg-slate-50/80 p-4">
          <p className="text-[10px] font-medium uppercase tracking-wider text-navy-700/50">
            Geração mensal
          </p>
          <p className="mt-1 text-xl font-bold text-navy-900">
            {formatInteger(estimate.geracaoMensalKwh)} kWh
          </p>
        </div>
        <div className="rounded-xl border border-navy-800/10 bg-slate-50/80 p-4">
          <p className="text-[10px] font-medium uppercase tracking-wider text-navy-700/50">
            Geração anual
          </p>
          <p className="mt-1 text-xl font-bold text-navy-900">
            {formatInteger(estimate.geracaoAnualKwh)} kWh
          </p>
        </div>
        <div className="rounded-xl border border-navy-800/10 bg-slate-50/80 p-4">
          <p className="text-[10px] font-medium uppercase tracking-wider text-navy-700/50">
            Economia anual est.
          </p>
          <p className="mt-1 text-xl font-bold text-navy-900">
            {formatCurrency(estimate.economiaAnualReais)}
          </p>
        </div>
      </div>
    </section>
  );
}

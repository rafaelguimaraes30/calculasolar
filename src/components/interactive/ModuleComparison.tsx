"use client";

import { formatAreaM2, formatCurrency, formatInteger, formatKwp } from "@/lib/solar/format";
import {
  COMPARABLE_WATTAGES,
  compareModulesByWattage,
} from "@/lib/solar/interactiveCalc";
import { useMemo, useState } from "react";

export interface ModuleComparisonProps {
  cidade?: string;
  uf?: string;
  consumoKwh?: number;
  potencias?: readonly number[];
}

/** Comparador de módulos — cada linha = calculateSolarSimulation. */
export function ModuleComparison({
  cidade = "Goiânia",
  uf = "GO",
  consumoKwh = 400,
  potencias = COMPARABLE_WATTAGES,
}: ModuleComparisonProps) {
  const [selected, setSelected] = useState<number[]>([...potencias.slice(0, 4)]);

  const rows = useMemo(
    () =>
      compareModulesByWattage({
        cidade,
        uf,
        consumoMensalKwh: consumoKwh,
        potencias: selected,
      }),
    [cidade, uf, consumoKwh, selected],
  );

  function toggle(watt: number) {
    setSelected((prev) => {
      if (prev.includes(watt)) {
        if (prev.length === 1) return prev;
        return prev.filter((w) => w !== watt);
      }
      return [...prev, watt].sort((a, b) => a - b);
    });
  }

  const baseline = rows[0];

  return (
    <section className="my-8 rounded-2xl border border-navy-800/10 bg-white p-4 sm:p-6">
      <h3 className="text-lg font-bold text-navy-900">Comparar módulos</h3>
      <p className="mt-1 text-sm text-navy-700/65">
        Mesmo consumo ({consumoKwh} kWh/mês) em {cidade}—{uf}. Selecione as
        potências (catálogo CalculaSolar — 450W não disponível).
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {potencias.map((watt) => {
          const active = selected.includes(watt);
          return (
            <button
              key={watt}
              type="button"
              onClick={() => toggle(watt)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? "bg-solar-500 text-navy-900"
                  : "border border-navy-800/15 bg-white text-navy-700 hover:border-solar-500/40"
              }`}
            >
              {watt}W
            </button>
          );
        })}
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wider text-navy-700/55">
            <tr>
              <th className="px-3 py-2.5 font-semibold">Módulo</th>
              <th className="px-3 py-2.5 font-semibold">Qtd.</th>
              <th className="px-3 py-2.5 font-semibold">kWp</th>
              <th className="px-3 py-2.5 font-semibold">Geração/mês</th>
              <th className="px-3 py-2.5 font-semibold">Economia/ano</th>
              <th className="px-3 py-2.5 font-semibold">Área</th>
              <th className="px-3 py-2.5 font-semibold">Diferença</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const deltaModulos = baseline
                ? row.quantidadeModulos - baseline.quantidadeModulos
                : 0;
              return (
                <tr key={row.moduloId} className="border-t border-navy-800/8">
                  <td className="px-3 py-2.5 font-medium text-navy-900">
                    {row.potenciaW}W
                  </td>
                  <td className="px-3 py-2.5">{row.quantidadeModulos}</td>
                  <td className="px-3 py-2.5">{formatKwp(row.potenciaInstaladaKwp)}</td>
                  <td className="px-3 py-2.5">
                    {formatInteger(row.geracaoMensalKwh)} kWh
                  </td>
                  <td className="px-3 py-2.5">
                    {formatCurrency(row.economiaAnualReais)}
                  </td>
                  <td className="px-3 py-2.5">
                    {formatAreaM2(row.areaNecessariaM2)} m²
                  </td>
                  <td className="px-3 py-2.5 text-navy-700/70">
                    {deltaModulos === 0
                      ? "referência"
                      : `${deltaModulos > 0 ? "+" : ""}${deltaModulos} módulos`}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

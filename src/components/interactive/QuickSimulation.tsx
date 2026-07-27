"use client";

import { formatCurrency, formatInteger } from "@/lib/solar/format";
import {
  COMPARABLE_WATTAGES,
  estimatePanelGeneration,
  getModuleIdForWattage,
  runProbeSimulation,
} from "@/lib/solar/interactiveCalc";
import { useMemo, useState } from "react";

const UF_OPTIONS = [
  "AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MG","MS","MT",
  "PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO",
] as const;

export interface QuickSimulationProps {
  defaultCidade?: string;
  defaultUf?: string;
  defaultConsumo?: number;
  defaultPotenciaW?: number;
}

/** Simulador rápido inline — recalcula na página sem redirecionar. */
export function QuickSimulation({
  defaultCidade = "Salvador",
  defaultUf = "BA",
  defaultConsumo = 400,
  defaultPotenciaW = 550,
}: QuickSimulationProps) {
  const [cidade, setCidade] = useState(defaultCidade);
  const [uf, setUf] = useState(defaultUf);
  const [consumo, setConsumo] = useState(String(defaultConsumo));
  const [potenciaW, setPotenciaW] = useState(defaultPotenciaW);
  const [submitted, setSubmitted] = useState({
    cidade: defaultCidade,
    uf: defaultUf,
    consumo: defaultConsumo,
    potenciaW: defaultPotenciaW,
  });

  const result = useMemo(() => {
    const moduloId = getModuleIdForWattage(submitted.potenciaW);
    if (!moduloId || !submitted.cidade.trim()) return null;

    const full = runProbeSimulation({
      cidade: submitted.cidade,
      uf: submitted.uf,
      moduloId,
      consumoMensalKwh: submitted.consumo,
    });
    const panel = estimatePanelGeneration({
      cidade: submitted.cidade,
      uf: submitted.uf,
      moduloId,
      quantidade: 1,
    });

    return { full, panel };
  }, [submitted]);

  function handleCalculate(e: React.FormEvent) {
    e.preventDefault();
    const consumoNum = Number(consumo.replace(",", "."));
    if (!Number.isFinite(consumoNum) || consumoNum <= 0) return;
    setSubmitted({
      cidade: cidade.trim(),
      uf,
      consumo: consumoNum,
      potenciaW,
    });
  }

  return (
    <section className="my-8 rounded-2xl border border-navy-800/10 bg-white p-4 sm:p-6">
      <h3 className="text-lg font-bold text-navy-900">Simulador rápido</h3>
      <p className="mt-1 text-sm text-navy-700/65">
        Calcule na hora com o mesmo motor da calculadora principal.
      </p>

      <form
        onSubmit={handleCalculate}
        className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-navy-800">Cidade</span>
          <input
            value={cidade}
            onChange={(e) => setCidade(e.target.value)}
            className="w-full rounded-xl border border-navy-800/15 bg-white px-3 py-2 text-sm outline-none focus:border-solar-500/50"
            required
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-navy-800">UF</span>
          <select
            value={uf}
            onChange={(e) => setUf(e.target.value)}
            className="w-full rounded-xl border border-navy-800/15 bg-white px-3 py-2 text-sm outline-none focus:border-solar-500/50"
          >
            {UF_OPTIONS.map((code) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-navy-800">Consumo (kWh)</span>
          <input
            type="number"
            min={50}
            step={10}
            value={consumo}
            onChange={(e) => setConsumo(e.target.value)}
            className="w-full rounded-xl border border-navy-800/15 bg-white px-3 py-2 text-sm outline-none focus:border-solar-500/50"
            required
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-navy-800">Potência</span>
          <select
            value={potenciaW}
            onChange={(e) => setPotenciaW(Number(e.target.value))}
            className="w-full rounded-xl border border-navy-800/15 bg-white px-3 py-2 text-sm outline-none focus:border-solar-500/50"
          >
            {COMPARABLE_WATTAGES.map((w) => (
              <option key={w} value={w}>
                {w}W
              </option>
            ))}
          </select>
        </label>
        <div className="sm:col-span-2 lg:col-span-4">
          <button
            type="submit"
            className="rounded-full bg-gradient-to-r from-solar-500 to-solar-400 px-6 py-2.5 text-sm font-bold text-navy-900 transition-all hover:scale-105"
          >
            Calcular
          </button>
        </div>
      </form>

      {result && (
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <ResultCard
            label="1 placa / mês"
            value={`${formatInteger(result.panel.geracaoMensalKwh)} kWh`}
          />
          <ResultCard
            label="Módulos necessários"
            value={String(result.full.quantidadeModulos)}
          />
          <ResultCard
            label="Geração do sistema / mês"
            value={`${formatInteger(result.full.geracaoMensalKwh)} kWh`}
          />
          <ResultCard
            label="Economia anual"
            value={formatCurrency(result.full.financeiro.economiaAnualReais)}
          />
        </div>
      )}
    </section>
  );
}

function ResultCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-navy-800/10 bg-slate-50/80 p-3">
      <p className="text-[10px] font-medium uppercase tracking-wider text-navy-700/50">
        {label}
      </p>
      <p className="mt-1 text-lg font-bold text-navy-900">{value}</p>
    </div>
  );
}

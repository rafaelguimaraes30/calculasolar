"use client";

import type { SolarSimulatorInitialValues } from "@/hooks/useSolarSimulator";
import { Calculator, Loader2 } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";

const EmbeddedCalculator = dynamic(
  () =>
    import("@/components/interactive/EmbeddedCalculator").then((m) => ({
      default: m.EmbeddedCalculator,
    })),
  {
    loading: () => (
      <div className="flex min-h-[200px] items-center justify-center rounded-2xl border border-navy-800/10 bg-white py-12">
        <div className="flex flex-col items-center gap-3 text-navy-700/60">
          <Loader2 className="h-7 w-7 animate-spin text-solar-500" />
          <p className="text-sm font-medium">Carregando calculadora completa…</p>
        </div>
      </div>
    ),
    ssr: false,
  },
);

export interface DeferredEmbeddedCalculatorProps {
  initial?: SolarSimulatorInitialValues;
  title?: string;
  ctaLabel?: string;
}

/**
 * Só carrega a calculadora completa (e o bundle pesado) após clique.
 * Reduz JS inicial nas suites interativas do blog.
 */
export function DeferredEmbeddedCalculator({
  initial,
  title = "Calculadora embutida — mesma do CalculaSolar",
  ctaLabel = "Abrir calculadora completa",
}: DeferredEmbeddedCalculatorProps) {
  const [open, setOpen] = useState(false);

  if (open) {
    return <EmbeddedCalculator initial={initial} title={title} />;
  }

  return (
    <section className="my-10 rounded-2xl border border-dashed border-navy-800/20 bg-white px-4 py-8 text-center sm:px-6">
      <Calculator className="mx-auto h-8 w-8 text-solar-500" aria-hidden />
      <h3 className="mt-3 text-base font-bold text-navy-900">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-navy-700/65">
        Mesma calculadora do site — carregada sob demanda para manter a página
        leve. Use o simulador rápido acima se quiser um resultado imediato.
      </p>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-5 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-solar-500 to-solar-400 px-6 py-2.5 text-sm font-bold text-navy-900 shadow-md shadow-solar-500/20 transition-transform hover:scale-105"
      >
        {ctaLabel}
      </button>
    </section>
  );
}

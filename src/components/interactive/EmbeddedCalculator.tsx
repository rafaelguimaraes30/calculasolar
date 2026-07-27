"use client";

import type { SolarSimulatorInitialValues } from "@/hooks/useSolarSimulator";
import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

const SolarSimulation = dynamic(
  () =>
    import("@/components/home/SolarSimulation").then((m) => ({
      default: m.SolarSimulation,
    })),
  {
    loading: () => (
      <div className="flex min-h-[360px] items-center justify-center rounded-2xl border border-navy-800/10 bg-white py-16">
        <div className="flex flex-col items-center gap-3 text-navy-700/60">
          <Loader2 className="h-7 w-7 animate-spin text-solar-500" />
          <p className="text-sm font-medium">Carregando calculadora...</p>
        </div>
      </div>
    ),
    ssr: false,
  },
);

export interface EmbeddedCalculatorProps {
  initial?: SolarSimulatorInitialValues;
  title?: string;
}

/** Calculadora embutida — reutiliza SolarSimulation (sem segunda calculadora). */
export function EmbeddedCalculator({
  initial = {},
  title = "Calcule agora na página",
}: EmbeddedCalculatorProps) {
  return (
    <section className="my-10 overflow-hidden rounded-2xl border border-navy-800/10 bg-background">
      <div className="border-b border-navy-800/10 bg-white px-4 py-3 sm:px-6">
        <h3 className="text-base font-bold text-navy-900">{title}</h3>
        <p className="mt-1 text-xs text-navy-700/60">
          Mesma calculadora do CalculaSolar — lazy load, sem duplicar lógica.
        </p>
      </div>
      <SolarSimulation initial={initial} />
    </section>
  );
}

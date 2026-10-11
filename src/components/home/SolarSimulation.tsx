"use client";

import {
  useSolarSimulator,
  type SolarSimulatorInitialValues,
} from "@/hooks/useSolarSimulator";
import { trackEvent } from "@/lib/analytics/ga";
import { usePathname } from "next/navigation";
import { Results } from "./Results";
import { Simulator } from "./Simulator";

/** Evita duplicar o enter no mesmo path; permite novo enter após navegação SPA. */
let lastSimulatorEnterPath: string | null = null;

function resolveEntryPoint(
  pathname: string | null,
): "simulador_page" | "home" | "embedded" {
  if (pathname?.startsWith("/simulador")) return "simulador_page";
  if (pathname === "/") return "home";
  return "embedded";
}

function trackSimulatorEnter(pathname: string | null): void {
  const pathKey = pathname ?? "";
  if (lastSimulatorEnterPath === pathKey) return;
  lastSimulatorEnterPath = pathKey;
  trackEvent("simulator_enter", {
    entry_point: resolveEntryPoint(pathname),
  });
}

interface SolarSimulationProps {
  initial?: SolarSimulatorInitialValues;
}

export function SolarSimulation({ initial }: SolarSimulationProps) {
  const simulator = useSolarSimulator(initial);
  const pathname = usePathname();
  const isSimuladorPage = pathname?.startsWith("/simulador") === true;

  return (
    <>
      <Simulator
        simulator={simulator}
        onFormInteract={() => trackSimulatorEnter(pathname)}
        headingAs="h2"
        heading={
          isSimuladorPage
            ? "Informe cidade e consumo"
            : "Calcule placas, geração e economia"
        }
        intro={
          isSimuladorPage
            ? "A calculadora usa irradiação e tarifa da sua cidade para estimar placas, geração e payback."
            : "Informe a cidade e o consumo da conta de luz para estimar módulos, geração e payback com dados da sua região."
        }
        compactTop={isSimuladorPage}
      />
      <Results
        result={simulator.result}
        loading={simulator.loading}
        hasSimulated={simulator.hasSimulated}
        animationKey={simulator.animationKey}
      />
    </>
  );
}

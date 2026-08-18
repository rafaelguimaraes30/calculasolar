"use client";

import {
  useSolarSimulator,
  type SolarSimulatorInitialValues,
} from "@/hooks/useSolarSimulator";
import { trackEvent } from "@/lib/analytics/ga";
import { usePathname } from "next/navigation";
import { Results } from "./Results";
import { Simulator } from "./Simulator";

let simulatorEnterTracked = false;

function resolveEntryPoint(
  pathname: string | null,
): "simulador_page" | "home" | "embedded" {
  if (pathname?.startsWith("/simulador")) return "simulador_page";
  if (pathname === "/") return "home";
  return "embedded";
}

function trackSimulatorEnter(pathname: string | null): void {
  if (simulatorEnterTracked) return;
  simulatorEnterTracked = true;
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

  return (
    <>
      <Simulator
        simulator={simulator}
        onFormInteract={() => trackSimulatorEnter(pathname)}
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

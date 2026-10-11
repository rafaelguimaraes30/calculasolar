import { calculateSolarSimulation } from "@/lib/solar/calculate";
import {
  getModuleById,
  SOLAR_MODULES,
  type SolarModuleRecord,
} from "@/lib/solar/modulesData";
import { lookupTariff } from "@/lib/solar/tariffData";
import type {
  RoofOrientation,
  RoofTiltChoice,
  SimulationResult,
} from "@/types/solar";

export interface InteractiveLocation {
  cidade: string;
  uf: string;
}

export interface PanelGenerationEstimate {
  cidade: string;
  uf: string;
  modulo: SolarModuleRecord;
  geracaoMensalKwh: number;
  geracaoAnualKwh: number;
  economiaAnualReais: number;
  tarifaKwh: number;
  hspEfetivo: number;
  ghi: number;
  result: SimulationResult;
}

const DEFAULT_ORIENTATION: RoofOrientation = "norte";
const DEFAULT_TILT: RoofTiltChoice = "nao_sei";

/** Consumo de referência só para obter HSP/geração via o motor oficial. */
const PROBE_CONSUMO_KWH = 400;

/**
 * Preferência de módulo por potência (W).
 * Usa genérico quando existir; senão o primeiro do catálogo.
 */
export function getModuleIdForWattage(potenciaW: number): string | undefined {
  const generic = getModuleById(`generic-${potenciaW}`);
  if (generic) return generic.id;

  const match = SOLAR_MODULES.find((m) => m.potenciaW === potenciaW);
  return match?.id;
}

/** Potências disponíveis no catálogo para o comparador. */
export const COMPARABLE_WATTAGES = [500, 550, 585, 610, 620, 650, 700] as const;

export function runProbeSimulation(input: {
  cidade: string;
  uf: string;
  moduloId: string;
  consumoMensalKwh?: number;
  orientacao?: RoofOrientation;
  inclinacao?: RoofTiltChoice;
}): SimulationResult {
  return calculateSolarSimulation({
    cidade: input.cidade.trim(),
    estado: input.uf.trim().toUpperCase(),
    consumoMensalKwh: input.consumoMensalKwh ?? PROBE_CONSUMO_KWH,
    tipoLigacao: "monofasica",
    tipoImovel: "residencial",
    orientacaoTelhado: input.orientacao ?? DEFAULT_ORIENTATION,
    moduloId: input.moduloId,
    inclinacaoEscolha: input.inclinacao ?? DEFAULT_TILT,
  });
}

/**
 * Geração por placa — reutiliza calculateSolarSimulation e escala
 * pela quantidade de módulos dimensionada (sem duplicar fórmula).
 */
export function estimatePanelGeneration(input: {
  cidade: string;
  uf: string;
  moduloId: string;
  quantidade?: number;
  orientacao?: RoofOrientation;
  inclinacao?: RoofTiltChoice;
}): PanelGenerationEstimate {
  const quantidade = Math.max(1, input.quantidade ?? 1);
  const result = runProbeSimulation(input);
  const perPanelMensal = result.geracaoMensalKwh / result.quantidadeModulos;
  const perPanelAnual = result.geracaoAnualKwh / result.quantidadeModulos;
  const geracaoMensalKwh = perPanelMensal * quantidade;
  const geracaoAnualKwh = perPanelAnual * quantidade;
  const tarifaKwh =
    result.financeiro.tarifaKwh > 0
      ? result.financeiro.tarifaKwh
      : lookupTariff(input.uf).tarifaKwh;

  return {
    cidade: input.cidade,
    uf: input.uf.toUpperCase(),
    modulo: result.modulo,
    geracaoMensalKwh,
    geracaoAnualKwh,
    economiaAnualReais: geracaoAnualKwh * tarifaKwh,
    tarifaKwh,
    hspEfetivo: result.hspEfetivo,
    ghi: result.ghi,
    result,
  };
}

export function estimatePanelGenerationTable(
  cities: InteractiveLocation[],
  moduloId: string,
): PanelGenerationEstimate[] {
  return cities.map((c) =>
    estimatePanelGeneration({
      cidade: c.cidade,
      uf: c.uf,
      moduloId,
    }),
  );
}

export interface ModuleComparisonRow {
  potenciaW: number;
  moduloId: string;
  modulo: SolarModuleRecord;
  quantidadeModulos: number;
  potenciaInstaladaKwp: number;
  geracaoMensalKwh: number;
  geracaoAnualKwh: number;
  economiaAnualReais: number;
  areaNecessariaM2: number;
  investimentoEstimadoReais: number;
  paybackAnos: number;
}

/**
 * Compara potências para o mesmo consumo/cidade —
 * cada linha é um calculateSolarSimulation completo.
 */
export function compareModulesByWattage(input: {
  cidade: string;
  uf: string;
  consumoMensalKwh: number;
  potencias: readonly number[];
  orientacao?: RoofOrientation;
  inclinacao?: RoofTiltChoice;
}): ModuleComparisonRow[] {
  const rows: ModuleComparisonRow[] = [];

  for (const potenciaW of input.potencias) {
    const moduloId = getModuleIdForWattage(potenciaW);
    if (!moduloId) continue;

    const result = runProbeSimulation({
      cidade: input.cidade,
      uf: input.uf,
      moduloId,
      consumoMensalKwh: input.consumoMensalKwh,
      orientacao: input.orientacao,
      inclinacao: input.inclinacao,
    });

    rows.push({
      potenciaW,
      moduloId,
      modulo: result.modulo,
      quantidadeModulos: result.quantidadeModulos,
      potenciaInstaladaKwp: result.potenciaInstaladaKwp,
      geracaoMensalKwh: result.geracaoMensalKwh,
      geracaoAnualKwh: result.geracaoAnualKwh,
      economiaAnualReais: result.financeiro.economiaAnualReais,
      areaNecessariaM2: result.areaNecessariaM2,
      investimentoEstimadoReais: result.investimentoEstimadoReais,
      paybackAnos: result.financeiro.paybackSimplesAnos,
    });
  }

  return rows;
}

export const FEATURED_EXAMPLE_CITIES: InteractiveLocation[] = [
  { cidade: "Salvador", uf: "BA" },
  { cidade: "Curitiba", uf: "PR" },
  { cidade: "Brasília", uf: "DF" },
  { cidade: "Porto Alegre", uf: "RS" },
  { cidade: "Vitória da Conquista", uf: "BA" },
  { cidade: "Goiânia", uf: "GO" },
  { cidade: "Fortaleza", uf: "CE" },
  { cidade: "Manaus", uf: "AM" },
];

export const DEFAULT_550_MODULE_ID = "jinko-tiger-neo-550";

import {
  ConsumptionExamples,
  DeferredEmbeddedCalculator,
  GenerationComparison,
  InteractiveInsights,
  build550Insights,
  ModuleComparison,
  QuickSimulation,
  SavingsPreview,
  SolarExample,
  SolarProductionTable,
} from "@/components/interactive";
import {
  DEFAULT_550_MODULE_ID,
  FEATURED_EXAMPLE_CITIES,
} from "@/lib/solar/interactiveCalc";
import Link from "next/link";

const MAIN_550_SLUG = "quantos-kwh-gera-uma-placa-solar-de-550w-por-mes";

/** Suite interativa do artigo principal de placa 550W. */
export function Placa550InteractiveSuite() {
  return (
    <div className="space-y-2">
      <SolarExample
        cidade="Vitória da Conquista"
        uf="BA"
        consumoKwh={400}
        moduloId={DEFAULT_550_MODULE_ID}
      />

      <SolarProductionTable
        moduloId={DEFAULT_550_MODULE_ID}
        cities={FEATURED_EXAMPLE_CITIES}
        title="Produção estimada de uma placa de 550W"
      />

      <GenerationComparison
        moduloId={DEFAULT_550_MODULE_ID}
        cities={FEATURED_EXAMPLE_CITIES.slice(0, 4)}
        title="Exemplos reais: quanto uma placa de 550W gera"
      />

      <ConsumptionExamples
        cidade="Vitória da Conquista"
        uf="BA"
        moduloId={DEFAULT_550_MODULE_ID}
        title="Quanto gera: 1 a 20 placas de 550W"
      />

      <ModuleComparison
        cidade="Goiânia"
        uf="GO"
        consumoKwh={400}
      />

      <QuickSimulation
        defaultCidade="Salvador"
        defaultUf="BA"
        defaultConsumo={400}
        defaultPotenciaW={550}
      />

      <SavingsPreview
        cidade="Brasília"
        uf="DF"
        consumoKwh={400}
        moduloId={DEFAULT_550_MODULE_ID}
      />

      <InteractiveInsights
        title="Você sabia? Mitos e erros comuns"
        items={build550Insights("Goiânia", "GO")}
      />

      <DeferredEmbeddedCalculator
        title="Calculadora embutida — mesma do CalculaSolar"
        initial={{
          cidade: "Vitória da Conquista",
          estado: "BA",
          consumo: "400",
          moduloId: DEFAULT_550_MODULE_ID,
          orientacao: "norte",
          inclinacao: "nao_sei",
        }}
      />
    </div>
  );
}

/** Páginas satélite 550W: apontam para a URL principal + exemplo vivo. */
export function Thin550InteractiveSuite() {
  return (
    <div className="space-y-4">
      <aside className="rounded-2xl border border-solar-500/25 bg-solar-500/8 p-5 text-sm text-navy-800">
        <p className="font-semibold text-navy-900">
          Conteúdo completo e interativo consolidado
        </p>
        <p className="mt-2 text-navy-700/75">
          Para responder com precisão a consultas como “quantos kWh gera uma placa
          solar de 550W por mês”, “painel solar de 550W” e “uma placa de 550W gera
          quanto”, use o guia principal com tabelas dinâmicas, comparador e
          calculadora embutida:
        </p>
        <Link
          href={`/blog/${MAIN_550_SLUG}`}
          className="mt-3 inline-flex font-bold text-solar-600 hover:text-solar-600/80"
        >
          Quantos kWh gera uma placa solar de 550W por mês →
        </Link>
      </aside>
      <SolarExample
        cidade="Goiânia"
        uf="GO"
        consumoKwh={400}
        moduloId={DEFAULT_550_MODULE_ID}
      />
      <GenerationComparison
        moduloId={DEFAULT_550_MODULE_ID}
        cities={FEATURED_EXAMPLE_CITIES.slice(0, 4)}
      />
    </div>
  );
}

export function BlogInteractiveSuite({
  suite,
}: {
  suite?: "placa-550w" | "comparador-modulos" | "economia-solar" | "placa-550w-satelite";
}) {
  if (suite === "placa-550w") return <Placa550InteractiveSuite />;
  if (suite === "placa-550w-satelite") return <Thin550InteractiveSuite />;
  if (suite === "comparador-modulos") {
    return (
      <div className="space-y-2">
        <ModuleComparison cidade="São Paulo" uf="SP" consumoKwh={450} />
        <QuickSimulation defaultCidade="São Paulo" defaultUf="SP" />
      </div>
    );
  }
  if (suite === "economia-solar") {
    return (
      <div className="space-y-2">
        <QuickSimulation defaultCidade="Curitiba" defaultUf="PR" />
        <DeferredEmbeddedCalculator
          initial={{ cidade: "Curitiba", estado: "PR", consumo: "350" }}
        />
      </div>
    );
  }
  return null;
}

export { MAIN_550_SLUG };

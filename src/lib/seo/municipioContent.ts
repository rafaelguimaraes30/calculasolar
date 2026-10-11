import type { MunicipioSearchResult } from "@/lib/solar/municipiosData";
import type { MunicipioSolarPreview } from "@/lib/solar/municipioPreview";
import { formatDecimal } from "@/lib/solar/format";

type SolarTier = "excelente" | "bom" | "moderado";

function classifySolarPotential(ghiMedio: number): SolarTier {
  if (ghiMedio >= 5.5) return "excelente";
  if (ghiMedio >= 5.0) return "bom";
  return "moderado";
}

const SOLAR_INTRO: Record<SolarTier, string> = {
  excelente:
    "apresenta excelente potencial para sistemas fotovoltaicos de alta performance",
  bom: "oferece condições favoráveis para geração de energia solar, com bom retorno sobre investimento",
  moderado:
    "possui potencial solar viável, especialmente com orientação e inclinação adequadas do telhado",
};

const REGION_LABELS: Record<string, string> = {
  AC: "Norte", AL: "Nordeste", AP: "Norte", AM: "Norte", BA: "Nordeste",
  CE: "Nordeste", DF: "Centro-Oeste", ES: "Sudeste", GO: "Centro-Oeste",
  MA: "Nordeste", MG: "Sudeste", MS: "Centro-Oeste", MT: "Centro-Oeste",
  PA: "Norte", PB: "Nordeste", PR: "Sul", PE: "Nordeste", PI: "Nordeste",
  RJ: "Sudeste", RN: "Nordeste", RS: "Sul", RO: "Norte", RR: "Norte",
  SC: "Sul", SP: "Sudeste", SE: "Nordeste", TO: "Norte",
};

export interface MunicipioSeoSection {
  heading?: string;
  paragraphs: string[];
}

export function buildMunicipioSeoSections(
  municipio: MunicipioSearchResult,
  preview: MunicipioSolarPreview,
  fmt: {
    geracaoAnual: string;
    geracaoMensal: string;
    economiaAnual: string;
    ghi: string;
    hsp: string;
    geracaoPainel550Mensal: string;
  },
): MunicipioSeoSection[] {
  const tier = classifySolarPotential(preview.ghiMedio);
  const regiao = REGION_LABELS[municipio.uf] ?? "Brasil";
  const tilt = formatDecimal(preview.tiltIdeal, 1);
  const ghiValue = formatDecimal(preview.ghiMedio, 1);
  const hspValue = formatDecimal(preview.hspEfetivo, 1);

  return [
    {
      paragraphs: [
        `Energia solar em ${municipio.nome}-${municipio.uf}: a cidade, localizada na região ${regiao}, ${SOLAR_INTRO[tier]}. ` +
          `O CalculaSolar usa a irradiação local (GHI médio de ${ghiValue} kWh/m²/dia) e a tarifa média de ${municipio.uf} para estimar geração e economia.`,
        `Para referência, um sistema residencial de 5 kWp instalado em ${municipio.nome} — com telhado voltado ao Norte ` +
          `e inclinação ideal de ${tilt}° — pode gerar cerca de ${fmt.geracaoAnual} ` +
          `(${fmt.geracaoMensal} em média), com HSP efetivo estimado de ${hspValue} h/dia.`,
      ],
    },
    {
      heading: `Quanto uma placa de 550W gera por mês em ${municipio.nome}?`,
      paragraphs: [
        `Com os dados de ${municipio.nome}-${municipio.uf} usados no simulador, uma placa de 550W (proporcional a um sistema de 5 kWp orientado ao Norte) gera cerca de ${fmt.geracaoPainel550Mensal}. ` +
          `O valor muda se a orientação, a inclinação ou o sombreamento forem diferentes.`,
        `Para o número exato no seu telhado, informe o consumo e a cidade no [simulador gratuito](/simulador) ou veja o guia [quantos kWh gera uma placa solar de 550W por mês](/blog/quantos-kwh-gera-uma-placa-solar-de-550w-por-mes).`,
      ],
    },
    {
      heading: `Quantas placas solares preciso em ${municipio.nome}?`,
      paragraphs: [
        `O número de painéis depende do seu consumo mensal em kWh e do potencial solar de ${municipio.nome}-${municipio.uf} (GHI ${fmt.ghi}). ` +
          `Residências com consumo médio costumam precisar de sistemas entre 3 kWp e 6 kWp, o que equivale a várias placas de 550W.`,
        `Veja também [como calcular quantos painéis solares](/blog/como-calcular-quantos-paineis-solares) e use o [simulador](/simulador) com o histórico da conta de luz.`,
      ],
    },
    {
      heading: "Economia e viabilidade",
      paragraphs: [
        `Considerando a tarifa média de R$ ${formatDecimal(preview.tarifaKwh, 2)}/kWh em ${municipio.uf}, ` +
          `a economia anual estimada com 5 kWp é de ${fmt.economiaAnual}. ` +
          `Valores reais variam conforme consumo, sombreamento e equipamentos escolhidos.`,
        `A orientação recomendada para máxima eficiência no Brasil é o telhado voltado ao Norte. ` +
          `Inclinações próximas à latitude local (${tilt}° em ${municipio.nome}) maximizam a captura solar ao longo do ano. ` +
          `Leia também [energia solar vale a pena em 2026?](/blog/vale-a-pena-energia-solar-2026) e [quanto custa instalar](/blog/quanto-custa-instalar-energia-solar-2026).`,
      ],
    },
    {
      heading: `Por que instalar energia solar em ${municipio.nome}?`,
      paragraphs: [
        tier === "excelente"
          ? `${municipio.nome}-${municipio.uf} está entre os municípios com maior potencial solar do Brasil no banco do CalculaSolar (GHI ${ghiValue} kWh/m²/dia), ` +
            "o que favorece o retorno do investimento em painéis fotovoltaicos."
          : `${municipio.nome}-${municipio.uf} conta com potencial suficiente (GHI ${ghiValue} kWh/m²/dia) para atender residências e pequenos comércios ` +
            "com sistemas bem dimensionados.",
        `Use o [simulador CalculaSolar](/simulador) para informar seu consumo mensal em kWh e obter o dimensionamento personalizado ` +
          `para ${municipio.nome}-${municipio.uf}, com tarifa e módulos atualizados.`,
      ],
    },
  ];
}

/** FAQ municipal alinhado aos números reais do preview (sem faixas inventadas). */
export function buildMunicipioLocalFaq(
  nome: string,
  uf: string,
  preview: MunicipioSolarPreview,
  fmt: {
    geracaoPainel550Mensal: string;
    economiaAnual: string;
  },
) {
  const ghi = formatDecimal(preview.ghiMedio, 1);
  return [
    {
      question: `Vale a pena instalar energia solar em ${nome}?`,
      answer: `Em ${nome}-${uf}, o GHI médio usado no CalculaSolar é de ${ghi} kWh/m²/dia. Com um sistema de 5 kWp, a economia anual estimada fica em torno de ${fmt.economiaAnual}, variando conforme consumo e telhado. Simule com seus dados para ver o payback.`,
    },
    {
      question: `Quantas placas solares preciso em ${nome}?`,
      answer: `O número de placas depende do consumo mensal em kWh e da irradiação de ${nome}-${uf}. No simulador você informa o consumo e calcula o dimensionamento ideal com módulos de 550W ou outras potências.`,
    },
    {
      question: `Quantos kWh gera uma placa solar de 550W por mês em ${nome}?`,
      answer: `Com os dados de ${nome}-${uf} e telhado ao Norte, a estimativa do CalculaSolar é cerca de ${fmt.geracaoPainel550Mensal} por placa de 550W (proporcional a um sistema de 5 kWp). Oriente e incline diferentes alteram o resultado.`,
    },
    {
      question: `Como calcular o preço da energia solar em ${nome}?`,
      answer: `O preço varia com o tamanho do sistema. Em ${nome}-${uf}, a tarifa média de referência no simulador é R$ ${formatDecimal(preview.tarifaKwh, 2)}/kWh. Simule para ver estimativa de investimento, economia anual e tempo de retorno.`,
    },
  ];
}

export function buildMunicipioRelatedBlogLinks() {
  return [
    {
      href: "/blog/quantos-kwh-gera-uma-placa-solar-de-550w-por-mes",
      label: "Geração placa 550W",
    },
    {
      href: "/blog/quanto-custa-instalar-energia-solar-2026",
      label: "Preço energia solar",
    },
    {
      href: "/blog/como-calcular-quantos-paineis-solares",
      label: "Quantas placas preciso",
    },
    {
      href: "/blog/vale-a-pena-energia-solar-2026",
      label: "Energia solar vale a pena?",
    },
  ] as const;
}

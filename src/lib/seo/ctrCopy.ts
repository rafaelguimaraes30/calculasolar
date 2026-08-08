/**
 * Helpers para títulos e descriptions otimizados para CTR no Google.
 * Alvos: title 50–60 chars | description 140–160 chars.
 */

export const TITLE_MIN = 50;
export const TITLE_MAX = 60;
export const DESCRIPTION_MIN = 140;
export const DESCRIPTION_MAX = 160;

export function clampSeoText(text: string, max: number): string {
  const trimmed = text.trim().replace(/\s+/g, " ");
  if (trimmed.length <= max) return trimmed;
  const cut = trimmed.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

/**
 * Monta title de município entre 50 e 60 caracteres com CTA de CTR.
 * Sempre inclui a UF para diferenciar homônimos entre estados (ex.: Bom Jesus).
 */
export function buildMunicipioCtrTitle(nome: string, uf: string): string {
  const candidates = [
    `${nome}, ${uf}: Energia Solar, Preço e Economia`,
    `Energia Solar em ${nome}-${uf} | Simule Grátis`,
    `Solar em ${nome}-${uf} | Preço, Economia e Simulador`,
    `Solar em ${nome}-${uf} | Calcule Economia 2026`,
    `Energia Solar ${nome}-${uf} | Simule Grátis 2026`,
    `${nome}-${uf}: Energia Solar | Simule Economia`,
  ];

  const ideal = candidates.find(
    (t) => t.length >= TITLE_MIN && t.length <= TITLE_MAX,
  );
  if (ideal) return ideal;

  const underMax = candidates.find((t) => t.length <= TITLE_MAX);
  if (underMax) {
    if (underMax.length >= TITLE_MIN) return underMax;
    const padded = `${underMax} 2026`;
    return padded.length <= TITLE_MAX ? padded : underMax;
  }

  return clampSeoText(`Solar em ${nome}-${uf} | Simule Economia`, TITLE_MAX);
}

/** Meta description única de município (140–160 chars) com CTA. */
export function buildMunicipioCtrDescription(
  nome: string,
  uf: string,
  geracaoAnual: string,
  economiaAnual: string,
): string {
  const candidates = [
    `Descubra o potencial solar em ${nome}-${uf}: geração de ${geracaoAnual} com 5 kWp e economia de ${economiaAnual}. Simule grátis em 1 minuto.`,
    `Calcule energia solar em ${nome}-${uf}. Geração estimada de ${geracaoAnual} e economia de ${economiaAnual}. Simule seu sistema fotovoltaico grátis.`,
    `Energia solar em ${nome}-${uf}: veja geração (${geracaoAnual}), economia (${economiaAnual}) e simule placas solares gratuitamente agora.`,
    `Energia solar em ${nome}-${uf}: geração ${geracaoAnual}, economia ${economiaAnual}. Descubra quantas placas precisa e simule grátis agora.`,
    `Potencial solar em ${nome}-${uf} com geração de ${geracaoAnual} e economia de ${economiaAnual}. Calcule placas solares e simule gratuitamente hoje.`,
  ];

  const ideal = candidates.find(
    (d) => d.length >= DESCRIPTION_MIN && d.length <= DESCRIPTION_MAX,
  );
  if (ideal) return ideal;

  const underMax = [...candidates]
    .filter((d) => d.length <= DESCRIPTION_MAX)
    .sort((a, b) => b.length - a.length)[0];

  if (underMax) {
    if (underMax.length >= DESCRIPTION_MIN) return underMax;
    const pad = " Simule agora.";
    const padded = `${underMax}${pad}`;
    if (padded.length <= DESCRIPTION_MAX) return padded;
    return clampSeoText(`${underMax} Simule.`, DESCRIPTION_MAX);
  }

  return clampSeoText(candidates[0], DESCRIPTION_MAX);
}

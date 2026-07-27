/** Monta URL do simulador com parâmetros pré-preenchidos. */
export function buildSimuladorUrl(
  cidade: string,
  uf: string,
  options?: {
    consumo?: string | number;
    moduloId?: string;
    orientacao?: string;
    inclinacao?: string;
  },
): string {
  const params = new URLSearchParams({
    cidade: cidade.trim(),
    uf: uf.trim().toUpperCase(),
  });

  const consumo =
    options?.consumo !== undefined ? String(options.consumo).trim() : "";
  if (consumo) params.set("consumo", consumo);
  if (options?.moduloId?.trim()) params.set("modulo", options.moduloId.trim());
  if (options?.orientacao?.trim()) {
    params.set("orientacao", options.orientacao.trim());
  }
  if (options?.inclinacao?.trim()) {
    params.set("inclinacao", options.inclinacao.trim());
  }

  return `/simulador?${params.toString()}`;
}

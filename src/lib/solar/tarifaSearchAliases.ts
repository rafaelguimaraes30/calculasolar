/**
 * Aliases comerciais para busca de concessionárias.
 * Não altera os nomes regulatórios em tarifas_cursor.json.
 */
const DISTRIBUIDORA_ALIASES: Record<string, readonly string[]> = {
  // Energisa
  EMT: ["Energisa", "Energisa MT"],
  EMS: ["Energisa", "Energisa MS"],
  EMR: ["Energisa", "Energisa MT", "Energisa Minas Rio"],
  ENF: ["Energisa", "Energisa MS"],
  EPB: ["Energisa", "Energisa PB"],
  ESE: ["Energisa", "Energisa SE", "Energisa Sul Sudeste"],
  ETO: ["Energisa", "Energisa TO"],

  // Neoenergia
  COELBA: ["Neoenergia", "Neoenergia Coelba", "Coelba"],
  COSERN: ["Neoenergia", "Neoenergia Cosern", "Cosern"],
  "Neoenergia PE": ["Neoenergia", "Neoenergia Pernambuco", "Pernambuco"],
  "Neoenergia Brasília": ["Neoenergia", "Neoenergia Brasília", "Brasília"],
  ELEKTRO: ["Neoenergia", "Neoenergia Elektro", "Elektro"],

  // Equatorial
  "EQUATORIAL AL": ["Equatorial", "Equatorial Alagoas", "Equatorial AL"],
  "EQUATORIAL GO": ["Equatorial", "Equatorial Goiás", "Equatorial GO"],
  "EQUATORIAL MA": ["Equatorial", "Equatorial Maranhão", "Equatorial MA"],
  "EQUATORIAL PA": ["Equatorial", "Equatorial Pará", "Equatorial PA"],
  "EQUATORIAL PI": ["Equatorial", "Equatorial Piauí", "Equatorial PI"],

  // CPFL
  "CPFL-PAULISTA": ["CPFL", "CPFL Paulista", "Paulista"],
  "CPFL-PIRATINING": ["CPFL", "CPFL Piratininga", "Piratininga"],
  "CPFL Santa Cruz": ["CPFL", "CPFL Santa Cruz", "Santa Cruz"],
  "CPFL SANTA CRUZ": ["CPFL", "CPFL Santa Cruz", "Santa Cruz"],
  "CPFL JAGUARI": ["CPFL", "CPFL Jaguari"],
  "CPFL LESTE PAULI": ["CPFL", "CPFL Leste Paulista", "Leste Paulista"],
  "CPFL MOCOCA": ["CPFL", "CPFL Mococa"],
  "CPFL SUL PAULIST": ["CPFL", "CPFL Sul Paulista", "Sul Paulista"],

  // Enel
  "ENEL CE": ["Enel", "Enel CE", "Enel Ceará"],
  "ENEL RJ": ["Enel", "Enel RJ", "Enel Rio de Janeiro"],
  ELETROPAULO: ["Enel", "Enel SP", "Enel São Paulo", "Eletropaulo"],

  // Outros grupos frequentes
  "CEMIG-D": ["CEMIG", "CEMIG D", "Cemig Distribuição"],
  "COPEL-DIS": ["COPEL", "COPEL Distribuição", "Copel DIS"],
  "LIGHT SESA": ["Light", "Light Rio", "Light SESA"],
  RGE: ["RGE", "RGE Sul"],
  "RGE SUL": ["RGE", "RGE Sul"],
  CELESC: ["Celesc", "Celesc Distribuição"],
  "CEEE-D": ["CEEE", "CEEE Distribuição"],
  "EDP SP": ["EDP", "EDP São Paulo", "EDP SP"],
  "EDP ES": ["EDP", "EDP Espírito Santo", "EDP ES"],
  CHESP: ["Chesp", "Equatorial Goiás", "Equatorial CHESP"],
};

export function getSearchAliasesForDistribuidora(
  distribuidora: string,
): readonly string[] {
  return DISTRIBUIDORA_ALIASES[distribuidora] ?? [];
}

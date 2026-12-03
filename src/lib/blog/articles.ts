import { calculateMunicipioSolarPreview, formatMunicipioPreview } from "@/lib/solar/municipioPreview";
import { DEFAULT_MODULE_ID, getModuleById } from "@/lib/solar/modulesData";
import { calculateSolarSimulation } from "@/lib/solar/calculate";
import { PERFORMANCE_RATIO } from "@/lib/solar/constants";
import { formatCurrency, formatDecimal, formatInteger } from "@/lib/solar/format";
import { isMunicipioPageExcluded } from "@/lib/solar/municipiosData";
import {
  DEFAULT_550_MODULE_ID,
  estimatePanelGeneration,
} from "@/lib/solar/interactiveCalc";

export type BlogCategory = "guia" | "cidade" | "equipamento" | "noticias" | "economia" | "solar";

export interface BlogFaqItem {
  question: string;
  answer: string;
}

/** Widgets opcionais renderizados após a seção — uso pontual por artigo. */
export type BlogSectionEmbed =
  | "placa-550w-geracao"
  | "placa-550w-kwp"
  | "placa-550w-cta";

export interface BlogArticle {
  slug: string;
  title: string;
  /** Title otimizado para SERP (50–60 chars). Se omitido, usa `title`. */
  seoTitle?: string;
  description: string;
  keywords: string[];
  category: BlogCategory;
  /** ISO 8601 — usado para ordenação na listagem (mais recente primeiro) */
  publishedAt?: string;
  /** ISO 8601 — atualização editorial (JSON-LD dateModified). */
  updatedAt?: string;
  /** Bullets exibidos em box de resumo após a introdução */
  summary?: string[];
  /** Perguntas frequentes — renderizadas no artigo e no schema FAQPage */
  faq?: BlogFaqItem[];
  /**
   * Quando definido, a página aponta canonical para outro slug
   * (consolidação de canibalização SEO).
   */
  canonicalSlug?: string;
  /** Ativa suite interativa de widgets no artigo */
  interactiveSuite?:
    | "placa-550w"
    | "placa-550w-satelite"
    | "comparador-modulos"
    | "economia-solar";
  /** Conteúdo em parágrafos; suporta links markdown [texto](/url) */
  sections: { heading?: string; paragraphs: string[]; embed?: BlogSectionEmbed }[];
}

const CATEGORY_LABELS: Record<BlogCategory, string> = {
  guia: "guia",
  cidade: "cidade",
  equipamento: "equipamento",
  noticias: "Notícias do Setor",
  economia: "Economia de Energia",
  solar: "Energia Solar",
};

export function getBlogCategoryLabel(category: BlogCategory): string {
  return CATEGORY_LABELS[category];
}

function painel550Simulation() {
  const modulo = getModuleById("jinko-tiger-neo-550") ?? getModuleById(DEFAULT_MODULE_ID)!;
  const result = calculateSolarSimulation({
    cidade: "Goiânia",
    estado: "GO",
    consumoMensalKwh: 220,
    tipoLigacao: "monofasica",
    tipoImovel: "residencial",
    orientacaoTelhado: "norte",
    moduloId: modulo.id,
    inclinacaoEscolha: "nao_sei",
  });
  const geracaoPainel = result.geracaoMensalKwh / result.quantidadeModulos;
  return { modulo, geracaoPainel, result };
}

function sistema5KwpFor(cidade: string, uf: string) {
  const preview = calculateMunicipioSolarPreview(cidade, uf);
  const fmt = formatMunicipioPreview(preview);
  return {
    preview,
    fmt,
    economiaMensal: formatCurrency(preview.economiaAnualReais / 12),
    tarifaKwh: `R$ ${formatDecimal(preview.tarifaKwh, 2)}/kWh`,
  };
}

const painel550 = painel550Simulation();
const painel550Curitiba = estimatePanelGeneration({
  cidade: "Curitiba",
  uf: "PR",
  moduloId: DEFAULT_550_MODULE_ID,
});
const oitoPlacas550Goiania = estimatePanelGeneration({
  cidade: "Goiânia",
  uf: "GO",
  moduloId: DEFAULT_550_MODULE_ID,
  quantidade: 8,
});
const sistema5 = sistema5KwpFor("Goiânia", "GO");
const sistema5Campinas = sistema5KwpFor("Campinas", "SP");
const sistema5Salvador = sistema5KwpFor("Salvador", "BA");
const prPercent = Math.round(PERFORMANCE_RATIO * 100);

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "leilao-de-baterias-no-brasil-2026",
    title:
      "Leilão de baterias no Brasil contrata 2,17 GW e estreia o armazenamento em grande escala",
    seoTitle: "Leilão de Baterias no Brasil Contrata 2,17 GW em 2026",
    description:
      "O primeiro leilão de baterias no Brasil contratou 2.172,6 MW em 69 projetos, com investimento de R$ 14,9 bilhões. Veja preços, estados e o efeito na energia solar.",
    keywords: [
      "leilão de baterias no Brasil",
      "leilão de armazenamento de energia",
      "armazenamento de energia solar",
      "baterias para energia solar",
      "sistemas BESS",
      "armazenamento de energia por baterias",
      "mercado de energia solar no Brasil",
      "primeiro leilão de baterias",
      "investimento em armazenamento de energia",
      "armazenamento de energia",
      "energia solar",
    ],
    category: "noticias",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    summary: [
      "O leilão de 2 de dezembro contratou 2.172,6 MW de disponibilidade de potência, em 69 projetos.",
      "O deságio médio foi de 53,58% sobre o teto de R$ 1,76 milhão por MW ao ano. O investimento estimado é de R$ 14,9 bilhões.",
      "Os contratos duram 15 anos, com início de suprimento em 1º de agosto de 2028. O resultado ainda passa pela habilitação da ANEEL.",
      "O Nordeste ficou com 1.353,5 MW, 62,3% do total. Um segundo leilão, sem exigência de conteúdo nacional, ocorre em 4 de dezembro.",
    ],
    faq: [
      {
        question: "Qual foi o resultado do leilão de baterias?",
        answer:
          "Em 2 de dezembro de 2026, o primeiro leilão de baterias do Brasil contratou 2.172,6 MW de disponibilidade de potência, em 69 projetos, com deságio médio de 53,58% e investimento estimado de R$ 14,9 bilhões. O resultado divulgado na noite do certame é provisório e ainda depende da habilitação da ANEEL.",
      },
      {
        question: "Quanto foi contratado no leilão de armazenamento?",
        answer:
          "Foram contratados 2.172,6 MW de disponibilidade de potência, o equivalente a 2,17 GW. A potência instalada dos mesmos projetos, informada no resultado da CCEE, soma 2.629,1 MW. A receita fixa é de cerca de R$ 1,94 bilhão por ano, durante 15 anos, reajustada pelo IPCA.",
      },
      {
        question: "Quais empresas ganharam o leilão de baterias?",
        answer:
          "A nota do Ministério de Minas e Energia cita 17 empresas vencedoras. O detalhamento associado ao resultado da CCEE lista 24 proponentes para 69 projetos. Entre os grupos citados na cobertura do resultado estão CPFL Energia, Delta Energia, EDF, Neoenergia, Cobra e Bessin. A lista completa ainda pode ser ajustada na habilitação da ANEEL.",
      },
      {
        question: "Como funciona o armazenamento de energia solar?",
        answer:
          "Um sistema BESS carrega as baterias quando há energia disponível, em geral nos horários de maior geração solar e eólica, e devolve eletricidade à rede quando o Operador Nacional do Sistema Elétrico determina. No leilão, cada projeto precisa sustentar a potência contratada por pelo menos quatro horas por ciclo.",
      },
      {
        question: "Quando as baterias do leilão começam a operar?",
        answer:
          "O início do suprimento está marcado para 1º de agosto de 2028. Os contratos de reserva de capacidade na forma de potência vão até 31 de julho de 2043.",
      },
      {
        question: "O que muda no leilão de baterias de 4 de dezembro?",
        answer:
          "O certame de 4 de dezembro negocia o produto Potência Armazenamento 2028 B, sem exigência de conteúdo nacional. Os projetos vencedores de 2 de dezembro não concorrem de novo. Ainda não há resultado desse segundo leilão: a disputa começa às 10h.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "O Brasil contratou, em 2 de dezembro de 2026, a primeira leva de baterias de grande porte para o Sistema Interligado Nacional. O leilão de reserva de capacidade realizado na Câmara de Comercialização de Energia Elétrica (CCEE), em São Paulo, fechou 2.172,6 MW de disponibilidade de potência — 2,17 GW — em 69 projetos, com investimento estimado em R$ 14,9 bilhões.",
          "O deságio médio ficou em 53,58% sobre o preço-teto de R$ 1,76 milhão por megawatt ao ano. A receita fixa dos vencedores soma cerca de R$ 1,94 bilhão por ano. O suprimento começa em 1º de agosto de 2028, em contratos de 15 anos. Os números da noite do certame ainda são provisórios e podem mudar na habilitação da Agência Nacional de Energia Elétrica (ANEEL).",
          "O certame não instala bateria em telhado residencial. Ele compra, de usinas novas, a disponibilidade de potência para o operador do sistema guardar energia renovável e devolvê-la quando a rede precisa.",
        ],
      },
      {
        heading: "O que aconteceu no primeiro leilão de baterias do Brasil?",
        paragraphs: [
          "O leilão de baterias no Brasil desta quarta-feira foi o Leilão de Reserva de Capacidade na forma de Potência dedicado a sistemas novos de armazenamento. Na agenda da CCEE, é o 6º leilão dessa modalidade. No edital da ANEEL, é o Leilão nº 05/2026. O produto negociado se chama Potência Armazenamento 2028 A.",
          "A reserva de capacidade, prevista no Decreto nº 10.707/2021, serve para o sistema ter potência disponível quando a demanda sobe ou quando a geração variável cai. Neste certame, essa potência vem só de sistemas de armazenamento de energia em baterias, os chamados BESS ou SAEs. O vencedor não vende uma quantidade fechada de energia em megawatt-hora. Recebe uma receita fixa para manter a potência à disposição do Operador Nacional do Sistema Elétrico (ONS).",
          "Esta etapa exigia conteúdo nacional, comprovado pelo Banco Nacional de Desenvolvimento Econômico e Social (BNDES) no credenciamento Finame. O [Ministério de Minas e Energia](https://www.gov.br/mme/pt-br/assuntos/noticias/dezembro-26/leilao-inedito-de-baterias-contrata-para-modernizar-o-setor-eletrico) definiu, entre as condições, montagem eletromecânica e testes no Brasil, com equipe técnica local. Para pacotes de baterias fabricados no país, a taxa do Fundo Clima foi reduzida de 6,5% para 3% ao ano. O leilão integra o Novo PAC.",
          "As regras técnicas, publicadas pelo ministério, valem para cada empreendimento contratado:",
          "• disponibilidade mínima de 30 MW;",
          "• pelo menos 4 horas de operação contínua por ciclo;",
          "• no máximo 2 ciclos completos por dia e 366 ciclos por ano;",
          "• recarga completa em até 6 horas;",
          "• eficiência mínima de 85% no ciclo de carga e descarga;",
          "• função grid-forming, para ajudar a sustentar o comportamento elétrico da rede;",
          "• carga e descarga somente sob comando do ONS, na programação do dia e em tempo real.",
          "A sessão abriu às 10h e foi interrompida minutos depois. Participantes relataram dificuldade de acesso à plataforma. A [CCEE confirmou a retomada às 12h15](https://www.ccee.org.br/pt/web/guest/-/co-leilao-de-armazenamento-suspenso-temporariamente), com os lances já feitos preservados e a etapa inicial recomeçada por 30 minutos. A disputa seguiu até 19h52.",
          "Antes do pregão, o interesse era muito maior do que a contratação. O ministério informou 6.091 projetos cadastrados nas duas modalidades — a de conteúdo nacional e a geral —, somando 296.807 MW. Esse cadastro é anterior à habilitação técnica e reúne os dois leilões. Não é o volume que foi a lance nem o que foi contratado. Na abertura, o ministro Alexandre Silveira disse que os projetos com garantia depositada passavam de 25 GW. A quantidade que o governo pretendia comprar ficou sigilosa, para preservar a disputa.",
          "Houve também quem ficasse de fora antes do início. A cobertura do certame registrou que a EDP não participaria, por falta de clareza sobre o pagamento do encargo, e que a Taesa não entrou por incerteza quanto ao tratamento da receita no caso de transmissoras.",
        ],
      },
      {
        heading: "Quais foram os resultados do leilão de armazenamento?",
        paragraphs: [
          "O resultado lido na plataforma ao fim da sessão, e reprisado de forma convergente pela imprensa setorial com base na CCEE, é o seguinte:",
          "• disponibilidade de potência contratada: 2.172,6 MW (2,17 GW);",
          "• potência instalada dos projetos: 2.629,1 MW;",
          "• potência de injeção na rede: 2.508,3 MW;",
          "• projetos: 69, com contratos entre 30 MW e 60,06 MW;",
          "• preço-teto: R$ 1,76 milhão por MW ao ano;",
          "• preço médio dos lances: R$ 817.035,79 por MW ao ano;",
          "• deságio médio: 53,58%;",
          "• maior preço atendido: R$ 826.363,68 por MW ao ano;",
          "• receita fixa: cerca de R$ 1,94 bilhão por ano e R$ 29,08 bilhões em 15 anos, em valores do certame;",
          "• diferença calculada pela CCEE em relação ao preço-teto: R$ 33,57 bilhões ao longo do contrato;",
          "• investimento estimado: R$ 14,92 bilhões, arredondados para R$ 14,9 bilhões na nota do ministério;",
          "• tecnologia: baterias de lítio-ferro-fosfato (LFP) em todos os projetos.",
          "A potência contratada, a instalada e a de injeção não são o mesmo número. O contrato paga a disponibilidade de potência. A potência instalada é o tamanho do equipamento. A de injeção é o que o projeto pode entregar à rede. A nota do ministério escreveu “2.172 gigawatts”; o valor compatível com o resultado da CCEE é 2.172,6 MW, ou 2,17 GW.",
          "Os R$ 33,57 bilhões são a distância entre o teto do edital e o preço saído da disputa, na conta divulgada pela CCEE. Não são um desconto já aplicado na conta de luz. A receita que de fato remunera os projetos é a contratada — cerca de R$ 1,94 bilhão ao ano —, reajustada pelo IPCA e sujeita a redução se o desempenho operativo ficar abaixo do compromisso.",
          "Parte dessa diferença entre lance e receita vem do bônus de localização. Projetos ligados a barramentos prioritários concorreram com o lance multiplicado por 0,9, um desconto de 10% usado só para ordenar as ofertas. O contrato paga a receita ofertada, sem esse desconto. No resultado, 57 dos 69 projetos usaram o bônus e responderam por 1.807,9 MW, cerca de 83% da potência. Por isso a receita média por megawatt fica acima da média dos lances.",
          "A geografia segue essa lógica. Dos 129 barramentos com bônus, definidos com metodologia da Empresa de Pesquisa Energética (EPE), 111 ficam no Nordeste. O resultado provisório distribui os 69 projetos assim:",
          "• Bahia: 600 MW, 18 projetos;",
          "• Minas Gerais: 544,4 MW, 18 projetos;",
          "• Piauí: 270 MW, 9 projetos;",
          "• Ceará: 212 MW, 7 projetos;",
          "• Pernambuco: 180,1 MW, 5 projetos;",
          "• Mato Grosso do Sul: 154,3 MW, 5 projetos;",
          "• Paraíba: 91,4 MW, 3 projetos;",
          "• Santa Catarina: 90 MW, 3 projetos;",
          "• São Paulo: 30,4 MW, 1 projeto.",
          "O Nordeste ficou com 1.353,5 MW em 42 projetos, 62,3% do total. O Sudeste, somando Minas Gerais e São Paulo, ficou com 574,8 MW em 19 projetos. O Centro-Oeste, com Mato Grosso do Sul, levou 154,3 MW em cinco projetos. O Sul, restrito a Santa Catarina, levou 90 MW em três. Alagoas e Rio Grande do Norte tinham pontos com bônus e não aparecem entre os vencedores.",
          "O número de vencedores ainda não está conciliado nos comunicados. A [nota do MME](https://www.gov.br/mme/pt-br/assuntos/noticias/dezembro-26/leilao-inedito-de-baterias-contrata-para-modernizar-o-setor-eletrico) fala em 17 empresas. O detalhamento do resultado da CCEE lista 24 proponentes para os mesmos 69 projetos. Entre os grupos citados na apuração estão CPFL Energia, Delta Energia, EDF, Neoenergia, Cobra e Bessin. Não há, nesta noite, um ranking oficial público com a potência de cada um. A habilitação da ANEEL pode alterar o resultado provisório.",
        ],
      },
      {
        heading: "Como funcionam os sistemas de armazenamento de energia por baterias (BESS)?",
        paragraphs: [
          "Um sistema de armazenamento de energia por baterias recebe eletricidade, guarda essa energia em forma química e a devolve à rede como eletricidade outra vez. No jargão do setor, o conjunto — baterias, inversores, controle e conexão — é um BESS, de Battery Energy Storage System.",
          "O ciclo tem duas etapas. Na carga, o sistema absorve energia da rede, em geral quando há sobra de geração. Na descarga, os inversores convertem a energia das baterias e entregam potência ao sistema. A regra deste leilão exige eficiência mínima de 85%: de cada 100 unidades carregadas, pelo menos 85 precisam voltar à rede.",
          "Quatro horas é a autonomia mínima de cada ciclo. Se os 2.172,6 MW contratados fossem despachados juntos por essas quatro horas, o volume de um ciclo completo seria de cerca de 8,7 GWh. Esse número é uma conta do CalculaSolar sobre a potência contratada. Não é uma cota de energia que o governo tenha comprado, nem uma obrigação de usar os dois ciclos todos os dias.",
          "Quem decide o momento é o ONS. As empresas não escolhem a hora de carregar ou descarregar para arbitrar preço no mercado. Elas ficam disponíveis, dentro do limite de ciclos, e recebem a receita fixa em 12 parcelas mensais. Se a entrega ficar aquém do contratado, a parcela pode ser reduzida.",
          "A função grid-forming diferencia esses equipamentos de um inversor que apenas acompanha a rede. O sistema precisa contribuir para o desempenho dinâmico da rede, algo relevante num país em que boa parte da geração nova entra por inversores solares e eólicos, e não por máquinas girantes de hidrelétricas e térmicas.",
          "Isso é outra escala em relação à bateria residencial. O menor projeto do leilão tem 30 MW. Uma casa com energia solar trabalha, em geral, com alguns quilowatts. O produto contratado aqui é infraestrutura do sistema elétrico, operada de forma centralizada.",
        ],
      },
      {
        heading: "Por que o armazenamento de energia é importante para a energia solar?",
        paragraphs: [
          "A geração fotovoltaica entrega a maior parte da energia no meio do dia. O consumo residencial e parte do comercial sobem no fim da tarde e à noite, quando o sol já caiu. Eólica e solar também variam com o tempo. Sem flexibilidade, o operador precisa cortar geração, acionar outras usinas ou reforçar a transmissão para não perder o equilíbrio da rede.",
          "Esse descompasso já apareceu na operação brasileira. Em junho de 2026, o ONS acionou um [plano emergencial para excedente de energia](/blog/ons-plano-emergencial-excedente-energia). A ABSOLAR tratou o episódio como sinal de [gargalo de infraestrutura](/blog/absolar-alerta-gargalos-sistema-eletrico-excesso-energia-solar), não como defeito da fonte solar. O [armazenamento em baterias](/blog/armazenamento-de-energia-baterias-solar-brasil-2026) é uma das respostas: guarda o excedente do meio do dia e devolve potência no horário em que a curva de carga sobe.",
          "O desenho do leilão aponta para onde esse serviço faz mais falta agora. O bônus de localização concentrou a disputa em subestações indicadas pela EPE e pelo ONS, a maior parte no Nordeste e no norte de Minas Gerais — regiões de muita geração solar e eólica e de restrição para escoar ou absorver essa energia em certos horários. Uma nota técnica do ONS, da ANEEL e da EPE, de 30 de setembro de 2026, já havia apontado limites de conexão em subestações de cinco estados, entre eles Bahia, Ceará e Pernambuco.",
          "Quatro horas de descarga não transformam a solar em fonte 24 horas. Cobrem uma janela do dia, típica da rampa do fim da tarde, e podem ser chamadas duas vezes. Também não eliminam, sozinhas, o curtailment — o corte de geração renovável quando a rede não consegue aproveitar tudo o que está sendo produzido. Reduzem a pressão sobre esse corte à medida que entram em operação, a partir de 2028, e na medida em que o ONS de fato as despachar.",
          "Para a usina solar ou eólica, o efeito é indireto e operativo. A bateria contratada neste leilão é um empreendimento próprio, com medição e contrato separados, mesmo quando divide o terreno ou a subestação com uma geradora. Ela não é um acessório automático de cada parque fotovoltaico.",
        ],
      },
      {
        heading: "O que muda para o mercado de energia solar no Brasil?",
        paragraphs: [
          "Para investidores e empresas de energia, o leilão de armazenamento de energia cria um produto que o Brasil ainda não tinha em escala: receita fixa de longo prazo, corrigida pelo IPCA, em troca de potência disponível. O risco principal deixa de ser o preço de curto prazo da energia e passa a ser construir no prazo, manter a disponibilidade e obedecer ao despacho. O investimento associado aos 69 projetos é da ordem de R$ 14,9 bilhões.",
          "Para fabricantes e integradores de baterias, a etapa de conteúdo nacional é uma encomenda com regra industrial explícita. Montagem, testes e engenharia precisam ocorrer no Brasil, com certificação do BNDES. O financiamento mais barato do Fundo Clima vale para quem usar pacotes produzidos no país. O leilão de sexta-feira, sem essa trava, mede o preço da rota com equipamento importado. Os dois resultados, lado a lado, vão mostrar quanto a cadeia local precisa aproximar do custo internacional para continuar competitiva.",
          "Para usinas solares e eólicas, a contratação não garante fim de corte nem nova margem de escoamento em 2026. O que ela faz é colocar, no planejamento da operação, 2,17 GW capazes de absorver energia em um horário e entregá-la em outro, com prioridade geográfica onde a rede já está mais apertada. É um passo de flexibilidade. Transmissão, gerenciamento da demanda e a própria expansão dos parques continuam sendo outras peças.",
          "O custo desta contratação, pelas regras do edital aprovado pela ANEEL, é rateado entre os geradores, não lançado diretamente na tarifa do consumidor cativo. A forma exata de dividir esse encargo ainda não estava fechada às vésperas do leilão. A CNN relatou que o diretor da ANEEL Gentil Nogueira indicou a deliberação do rateio para 2027. Até lá, o efeito sobre cada gerador — inclusive quem não vendeu bateria e quem nem participou — permanece em aberto.",
          "Para quem tem ou planeja energia solar no telhado, a conta de luz não muda por causa deste resultado. A compensação da geração distribuída, o dimensionamento do sistema e o retorno do investimento seguem as regras e as tarifas de sempre. Bateria residencial continua sendo outra decisão, hoje bem mais cara do que o módulo fotovoltaico. O contexto de médio prazo é outro: um sistema que consegue guardar energia renovável tem mais espaço para continuar recebendo solar, inclusive a distribuída. Para estimar geração e economia da sua casa, o caminho segue sendo a [simulação com a tarifa da sua cidade](/simulador) e a leitura de [se a energia solar vale a pena em 2026](/blog/vale-a-pena-energia-solar-2026).",
        ],
      },
      {
        heading: "O que esperar do próximo leilão de baterias em 4 de dezembro?",
        paragraphs: [
          "A ANEEL marcou para sexta-feira, 4 de dezembro de 2026, às 10h, o segundo certame, também na sede da CCEE, na Avenida Paulista. Na agenda da câmara, é o 7º Leilão de Reserva de Capacidade. No edital, é o Leilão nº 06/2026. O produto é o Potência Armazenamento 2028 B.",
          "A diferença relevante em relação a esta quarta é a origem do equipamento. O produto de 2 de dezembro exigia conteúdo nacional. O de 4 de dezembro não restringe a nacionalidade das baterias. Contrato, prazo e início de suprimento seguem o mesmo desenho: 15 anos, de 1º de agosto de 2028 a 31 de julho de 2043, com receita fixa mensal.",
          "Os projetos que venderam na quarta-feira não voltam a competir na sexta. A regra separa os empreendimentos, não necessariamente os grupos econômicos: a apuração do primeiro dia registrou que as empresas podem entrar com outros projetos. Quem já tem um contrato não empilha o mesmo ativo nos dois produtos.",
          "Ainda não existe volume contratado nem deságio do segundo leilão, porque a disputa não ocorreu. O desconto de 53,58% e os 2,17 GW valem só para o produto com conteúdo nacional. Usar esses números como previsão de sexta seria antecipar o certame. O que já se sabe é que o cadastro conjunto das duas modalidades foi amplo e que mais de 25 GW chegaram a depositar garantia, segundo o ministro na abertura.",
          "Os dois editais foram aprovados pela ANEEL em 27 de outubro de 2026. Naquela decisão, a agência atualizou o investimento de referência com base no PDE 2035, de R$ 9,8 milhões para R$ 6 milhões por MW, e reduziu a garantia de proposta para R$ 60 mil por MW e a de fiel cumprimento para R$ 600 mil por MW. Foi um ajuste de barreira de entrada, feito antes do leilão — não um preço de venda.",
        ],
      },
      {
        heading: "Conclusão",
        paragraphs: [
          "O primeiro leilão de baterias tira o armazenamento de energia do campo da experiência isolada e o coloca dentro da contratação regular do sistema elétrico. São 2,17 GW de disponibilidade, R$ 14,9 bilhões em investimento associado e uma receita previsível por 15 anos, com as baterias entrando em operação em agosto de 2028 — se a habilitação confirmar o resultado provisório desta noite.",
          "Para a energia solar, o significado é direto: a matriz ganha um instrumento para usar, em outro horário, parte da eletricidade que hoje sobra ao meio-dia. Não substitui transmissão, não zera cortes e não altera a conta de quem gera no telhado. Muda a infraestrutura em volta dessa geração.",
          "Sexta-feira mostra o preço da mesma função sem a exigência de conteúdo nacional. A comparação entre os dois leilões de armazenamento de energia vai dizer, com número, quanto custa começar uma cadeia de baterias no Brasil e quanto o sistema paga para ter flexibilidade. Quem quer estimar o próprio sistema fotovoltaico, com a irradiação e a tarifa da sua cidade, pode [simular gratuitamente no CalculaSolar](/simulador).",
        ],
      },
      {
        heading: "Fontes",
        paragraphs: [
          "Os números de contratação, preço, receita e investimento foram confrontados com a nota do Ministério de Minas e Energia publicada em 2 de dezembro de 2026 e com o resultado provisório da CCEE divulgado ao fim da sessão. Onde a nota ministerial e o detalhamento da CCEE divergem — a unidade de 2.172 GW no texto do ministério e a contagem de 17 empresas contra 24 proponentes — o artigo registra as duas informações. A distribuição por estado e o bônus de localização saem do detalhamento desse resultado provisório e podem ser ajustados na habilitação.",
          "[Ministério de Minas e Energia — resultado do leilão de 2 de dezembro de 2026](https://www.gov.br/mme/pt-br/assuntos/noticias/dezembro-26/leilao-inedito-de-baterias-contrata-para-modernizar-o-setor-eletrico)",
          "[ANEEL — leilões de reserva de capacidade de 2 e 4 de dezembro de 2026](https://www.gov.br/aneel/pt-br/assuntos/noticias/2026/aneel-realiza-leiloes-de-reserva-de-capacidade-para-armazenamento-de-energia-nos-dias-2-e-4-de-dezembro)",
          "[ANEEL — aprovação dos editais nº 05/2026 e nº 06/2026](https://www.gov.br/aneel/pt-br/assuntos/noticias/2026/editais-no-05-2026-e-no-06-2026-dos-leiloes-de-armazenamento-de-energia-sao-aprovados-pela-aneel)",
          "[CCEE — retomada do leilão às 12h15 de 2 de dezembro de 2026](https://www.ccee.org.br/pt/web/guest/-/co-leilao-de-armazenamento-suspenso-temporariamente)",
          "[CCEE — agenda do 6º e do 7º leilões de reserva de capacidade](https://www.ccee.org.br/pt/web/guest/mercado/leilao-mercado)",
          "[ONS](https://www.ons.org.br/)",
          "[EPE](https://www.epe.gov.br/)",
        ],
      },
    ],
  },
  {
    slug: "vale-a-pena-energia-solar-2026",
    title: "Vale a pena instalar energia solar em 2026?",
    seoTitle: "Vale a Pena Energia Solar em 2026? Custos e Payback",
    description:
      "Descubra se vale a pena instalar energia solar em 2026: custos estimados, economia, payback e quando o investimento faz sentido. Simule grátis.",
    keywords: [
      "vale a pena energia solar 2026",
      "energia solar vale a pena",
      "custo energia solar",
      "payback energia solar",
      "economia conta de luz",
      "lei 14300",
      "compensação de energia",
      "instalação energia solar residencial",
    ],
    category: "guia",
    publishedAt: "2026-08-08",
    interactiveSuite: "economia-solar",
    summary: [
      "Em muitos casos residenciais, ainda vale a pena em 2026 — sobretudo com consumo relevante e tarifa elevada.",
      "O retorno depende de consumo, tarifa, irradiação da cidade, custo do sistema e qualidade da instalação.",
      "Estimativas de preço e payback no mercado residencial costumam variar bastante; use o simulador com seus dados.",
      "A compensação na rede e as regras da geração distribuída influenciam a economia ao longo do tempo.",
    ],
    faq: [
      {
        question: "Ainda vale a pena instalar energia solar em 2026?",
        answer:
          "Na maioria dos casos residenciais com consumo relevante e boa área de telhado, sim. O retorno depende da tarifa, da irradiação da cidade e do custo do sistema — simule no CalculaSolar com seu consumo e localização.",
      },
      {
        question: "Quanto custa um sistema de energia solar residencial?",
        answer:
          "No conteúdo editorial do CalculaSolar, a faixa citada para residências de pequeno e médio porte fica em torno de R$ 8.000 a R$ 25.000, conforme potência, equipamentos, mão de obra e região. São estimativas de conteúdo — orçamentos reais e o investimento calculado no simulador podem divergir.",
      },
      {
        question: "Em quanto tempo o investimento pode se pagar?",
        answer:
          "Estimativas comuns no projeto apontam payback na faixa de cerca de 3 a 6 anos, conforme tarifa e perfil de consumo. Depois do retorno, a economia tende a continuar por muitos anos de vida útil do sistema.",
      },
      {
        question: "Como a Lei 14.300 afeta quem instala agora?",
        answer:
          "A Lei 14.300 reorganizou regras da geração distribuída no Brasil, incluindo a forma como créditos e encargos são tratados ao longo do tempo. O impacto no seu caso depende do enquadramento do projeto — use a simulação e uma análise técnica local como referência, não como parecer jurídico.",
      },
      {
        question: "Como saber se vale a pena no meu caso?",
        answer:
          "Informe cidade, consumo mensal em kWh e características do telhado no simulador gratuito do CalculaSolar. Você vê dimensão do sistema, geração estimada e economia projetada sem cadastro.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "Sim: para muita gente, ainda vale a pena instalar energia solar em 2026 — principalmente quem tem conta de luz elevada, pretende ficar no imóvel por vários anos e tem telhado com boa exposição ao sol.",
          "A resposta definitiva, porém, não é universal. O retorno muda com o consumo mensal, a tarifa que você paga, a irradiação da cidade, o preço do kit e da instalação, e com as condições do telhado (orientação, inclinação e sombreamento).",
          "Neste guia você vê custos e economia em faixas estimativas já usadas no CalculaSolar, o que é payback, o papel da compensação de energia, o que mudou em linhas gerais com a Lei 14.300, para quem faz mais sentido — e quando talvez não valha a pena. No fim, dá para [simular o seu caso](/simulador) com dados da sua cidade.",
        ],
      },
      {
        heading: "Ainda vale a pena instalar energia solar em 2026?",
        paragraphs: [
          "De forma objetiva: sim, continua sendo uma das opções mais usadas no Brasil para reduzir a conta de luz no médio e longo prazo. Módulos ficaram mais eficientes, o mercado de instalação amadureceu e a tarifa elétrica segue sendo um custo sensível no orçamento familiar.",
          "O que mudou em relação a anos anteriores é menos o “se vale” e mais o “quanto vale no meu perfil”. Quem instala hoje precisa olhar com calma:",
          "• consumo médio em kWh (histórico da fatura);",
          "• tarifa efetiva em R$/kWh;",
          "• potencial solar da cidade (irradiação);",
          "• custo total instalado (equipamentos + mão de obra);",
          "• regras de compensação na rede para o seu projeto;",
          "• qualidade da instalação e manutenção básica.",
          "Se esses fatores se alinham, o investimento costuma se pagar em poucos anos e continuar gerando economia por décadas. Se o consumo é muito baixo ou o telhado é inadequado, o payback pode alongar — e aí a conta muda. Para uma leitura complementar de preço, veja [quanto custa instalar energia solar em 2026](/blog/quanto-custa-instalar-energia-solar-2026).",
        ],
      },
      {
        heading: "Quanto custa instalar energia solar em 2026?",
        paragraphs: [
          "O preço de um sistema residencial depende da potência (kWp), da marca e eficiência dos módulos e do inversor, da estrutura de fixação, da complexidade do telhado e da região (frete e mão de obra).",
          "No CalculaSolar, a referência editorial já publicada no artigo de custos para residências de pequeno e médio porte fica em torno de R$ 8.000 a R$ 25.000. Trate esses números como estimativas usadas no conteúdo do site — não como tabela oficial, resultado do motor de cálculo nem proposta comercial. Sistemas maiores, telhados complexos ou equipamentos premium podem sair desse intervalo.",
          "O que mais empurra o custo para cima ou para baixo:",
          "• quantidade de placas necessárias para o seu consumo;",
          "• escolha do módulo (por exemplo, potências como 550W são comuns em projetos residenciais — veja [quantos kWh gera uma placa de 550W por mês](/blog/quantos-kwh-gera-uma-placa-solar-de-550w-por-mes));",
          "• inversor, string ou microinversores;",
          "• reforço estrutural, cabeamento e proteção;",
          "• homologação e acompanhamento junto à distribuidora.",
          "Antes de fechar orçamento, dimensionar bem o sistema evita pagar por potência ociosa ou ficar curto de geração. O passo a passo está em [como calcular quantos painéis solares](/blog/como-calcular-quantos-paineis-solares).",
        ],
      },
      {
        heading: "Quanto é possível economizar?",
        paragraphs: [
          "A economia mensal estimada segue, em linhas gerais, a energia que o sistema gera (e que você deixa de comprar da rede ou compensa com créditos) multiplicada pela sua tarifa em R$/kWh — descontando o que ainda precisa pagar à distribuidora (disponibilidade, impostos e encargos conforme o caso).",
          "Exemplo didático (ilustrativo, sem valor fixo de mercado): se o consumo mensal for relevante e o sistema cobrir boa parte desse consumo, a redução na fatura tende a ser maior em reais. Com consumo baixo, a economia absoluta também fica menor — e o payback tende a alongar.",
          `O CalculaSolar estima geração e economia com irradiação e tarifa de referência da localização informada. Em Goiânia-GO, por exemplo, a referência interna de um sistema de 5 kWp aponta geração da ordem de ${sistema5.fmt.geracaoMensal} (${sistema5.fmt.geracaoAnual}) e economia anual estimada em torno de ${sistema5.fmt.economiaAnual} — valores de simulação do motor do site, não garantia de resultado no seu telhado.`,
          "Para o mecanismo de créditos e abatimento na conta, leia também [como funciona a energia solar e a economia na conta de luz](/blog/como-funciona-energia-solar-economia-conta-luz).",
        ],
      },
      {
        heading: "Em quanto tempo o sistema se paga?",
        paragraphs: [
          "Payback simples é o tempo até a economia acumulada na conta se aproximar do valor investido no sistema. Nos textos do CalculaSolar, a faixa citada com frequência é cerca de 3 a 6 anos — sempre como estimativa, pois tarifa, consumo e preço instalado mudam o resultado.",
          "Fatores que costumam acelerar o retorno:",
          "• tarifa alta e consumo estável ou crescente;",
          "• boa irradiação local e telhado favorável (no Brasil, Norte costuma ser a melhor orientação);",
          "• sistema bem dimensionado, sem sobredimensionar à toa;",
          "• orçamento competitivo com equipamentos adequados.",
          "Fatores que costumam atrasar o retorno:",
          "• sombreamento, orientação ruim ou inclinação muito inadequada;",
          "• consumo muito baixo;",
          "• custo de instalação elevado para a potência contratada;",
          "• mudanças no perfil de uso (pessoas saindo de casa, troca de hábitos).",
          "Depois do payback, o CalculaSolar projeta economia em um horizonte de 25 anos no resultado financeiro do simulador — isso não é garantia de vida útil nem de desempenho do equipamento no seu telhado. Orçamento real e visita técnica continuam indispensáveis.",
        ],
      },
      {
        heading: "Como funciona a compensação de energia?",
        paragraphs: [
          "Na geração distribuída conectada à rede, o sistema injeta o excedente quando produz mais do que a casa consome naquele momento. Esse excedente vira crédito energético que pode abater consumo em outros horários ou períodos, conforme as regras da distribuidora e o enquadramento do consumidor.",
          "Na prática: de dia o telhado gera; à noite você usa a rede; na fatura, créditos e consumo se encontram. Ainda assim, normalmente permanece um custo mínimo de disponibilidade e outros itens da conta — por isso a economia raramente é “zerar 100% para sempre”, e sim reduzir de forma relevante o que se paga de energia.",
          "O detalhamento conceitual está no guia [como funciona a energia solar](/blog/como-funciona-energia-solar-economia-conta-luz). Para números no seu CEP e consumo, use o [simulador](/simulador).",
        ],
      },
      {
        heading: "O que mudou com a Lei 14.300?",
        paragraphs: [
          "A Lei 14.300 é o marco legal da geração distribuída no Brasil. Em linguagem simples, ela organizou regras para quem gera a própria energia e injeta na rede, inclusive aspectos de compensação e encargos ao longo do tempo.",
          "Para o consumidor residencial que avalia instalar em 2026, o ponto prático é: o retorno financeiro precisa ser calculado com as regras vigentes do seu enquadramento, e não com expectativa de “crédito ilimitado sem custo nenhum”. Transições e detalhes regulatórios existem — este artigo não substitui parecer jurídico nem a análise da distribuidora.",
          "O que você pode fazer com segurança: simular geração e economia com seus dados, comparar orçamentos e pedir ao instalador que explique claramente o enquadramento do projeto e o impacto esperado na fatura.",
        ],
      },
      {
        heading: "Quando energia solar vale mais a pena?",
        paragraphs: [
          "O investimento tende a fazer mais sentido quando:",
          "• o consumo mensal é médio ou alto (ar-condicionado, chuveiro elétrico, home office, família maior);",
          "• a tarifa local é elevada;",
          "• há área de telhado (ou solo) com pouco sombreamento;",
          "• a orientação e a inclinação são razoáveis ou podem ser otimizadas;",
          "• você pretende permanecer no imóvel por vários anos;",
          "• há disciplina para comparar propostas e exigir projeto técnico sério.",
          "Também ajuda olhar a página da sua cidade, quando disponível — por exemplo [energia solar em Salvador](/energia-solar-em/salvador-ba) ou [energia solar em Campinas](/energia-solar-em/campinas-sp) — para ter uma noção do potencial local antes da simulação completa.",
        ],
      },
      {
        heading: "Quando pode não valer a pena?",
        paragraphs: [
          "Energia solar não é obrigatória para todo mundo. Pode fazer menos sentido quando:",
          "• o consumo é muito baixo e a economia em reais não cobre o investimento em prazo aceitável;",
          "• há sombreamento intenso (prédios, árvores, caixas d’água) sem solução viável;",
          "• o telhado é inadequado estruturalmente ou a área útil é insuficiente;",
          "• o orçamento de instalação fica muito acima da média para a potência necessária;",
          "• a ideia é vender o imóvel em prazo curto e o comprador pode não valorizar o sistema;",
          "• não há interesse em acompanhar homologação e manutenção mínima.",
          "Nesses casos, às vezes vale esperar, melhorar eficiência energética da casa primeiro, ou reavaliar com novos orçamentos. O [simulador](/simulador) ajuda a enxergar se o cenário atual já fecha a conta.",
        ],
      },
      {
        heading: "Como saber se vale a pena no meu caso?",
        paragraphs: [
          "A forma mais direta no CalculaSolar é:",
          "1. Abrir o [simulador gratuito](/simulador) (sem cadastro).",
          "2. Informar cidade, consumo mensal em kWh e dados do telhado/módulo.",
          "3. Comparar potência sugerida, geração estimada, economia e payback ilustrativo.",
          "4. Conferir a [metodologia](/metodologia) para entender premissas (GHI, performance ratio, tarifas de referência).",
          "5. Usar o resultado como base para conversar com instaladores — não como contrato.",
          "Se ainda estiver na fase de pesquisa de equipamentos, combine com [quantas placas preciso](/blog/como-calcular-quantos-paineis-solares) e com o guia da [placa 550W](/blog/quantos-kwh-gera-uma-placa-solar-de-550w-por-mes).",
        ],
      },
      {
        heading: "Conclusão",
        paragraphs: [
          "Instalar energia solar em 2026 ainda vale a pena para grande parte das residências com consumo relevante, boa exposição solar e horizonte de permanência no imóvel. Custo, economia e payback variam — por isso estimativas genéricas nunca substituem a simulação com seus dados e um projeto técnico local.",
          "Se a dúvida é “vale no meu caso?”, o próximo passo é prático: [simule agora no CalculaSolar](/simulador) e, se quiser aprofundar preço, leia [quanto custa instalar energia solar em 2026](/blog/quanto-custa-instalar-energia-solar-2026).",
        ],
      },
    ],
  },
  {
    slug: "quantos-kwh-gera-uma-placa-solar-de-550w-por-mes",
    title: "Quantos kWh gera uma placa solar de 550W por mês?",
    seoTitle: "Quantos kWh Gera uma Placa Solar de 550W por Mês?",
    description: `Uma placa solar de 550W gera cerca de ${formatInteger(painel550Curitiba.geracaoMensalKwh)} a ${formatInteger(painel550.geracaoPainel)} kWh/mês conforme a cidade — não é um valor único. 8 placas = 4.400 W (4,4 kWp). Veja a tabela e simule grátis.`,
    keywords: [
      "quantos kwh gera uma placa solar de 550w por mês",
      "placa solar 550w",
      "painel solar 550w",
      "placa fotovoltaica 550w",
      "módulo fotovoltaico 550w",
      "quantos kwh produz um painel solar de 550w",
      "8 placas de 550w",
      "8 placa solar de 550w gera quantos watts",
      "quantas placas solares",
      "geração mensal kwh",
      "energia solar",
    ],
    category: "solar",
    publishedAt: "2026-06-16",
    updatedAt: "2026-10-10",
    interactiveSuite: "placa-550w",
    summary: [
      `Em Goiânia-GO, com telhado ao Norte, o CalculaSolar estima cerca de ${formatInteger(painel550.geracaoPainel)} kWh/mês por módulo de 550W — não é um valor nacional.`,
      `Nas cidades de exemplo desta página, a geração mensal de uma placa fica em torno de ${formatInteger(painel550Curitiba.geracaoMensalKwh)} a ${formatInteger(painel550.geracaoPainel)} kWh, conforme a irradiação.`,
      "550W é potência de pico (W). A energia no mês é kWh. A potência do sistema é kWp.",
      "8 placas de 550W = 4.400 W = 4,4 kWp de potência instalada — não geração contínua.",
      "Para saber quantos módulos sua casa precisa, informe o consumo no simulador.",
    ],
    faq: [
      {
        question: "Quantos kWh gera uma placa solar de 550W por mês?",
        answer: `Não há um único valor para o Brasil. No motor do CalculaSolar, em Goiânia-GO com orientação Norte, a estimativa é cerca de ${formatInteger(painel550.geracaoPainel)} kWh/mês por placa. Em Curitiba-PR, a mesma placa fica em torno de ${formatInteger(painel550Curitiba.geracaoMensalKwh)} kWh/mês. Use a tabela e o simulador desta página para a sua cidade.`,
      },
      {
        question: "Uma placa de 550W gera quanto?",
        answer: `A potência de pico é 550W, só em condições ideais de teste. Em operação, o CalculaSolar estima a energia em kWh — por exemplo cerca de ${formatInteger(painel550.geracaoPainel)} kWh/mês em Goiânia-GO. Simule sua cidade nos widgets desta página.`,
      },
      {
        question: "Uma placa de 550W gera 550 watts o tempo todo?",
        answer:
          "Não. Os 550W são a potência de pico em condições de teste (STC). Ao longo do dia a potência instantânea sobe e desce com o sol, nuvens e temperatura. A energia acumulada no mês é expressa em kWh, não em W.",
      },
      {
        question: "Quantos kWh uma placa de 550W gera por dia?",
        answer: `Em Goiânia-GO, a média estimada pelo CalculaSolar fica em torno de ${formatDecimal(painel550.geracaoPainel / 30, 1)} kWh/dia (cerca de ${formatInteger(painel550.geracaoPainel)} kWh/mês). Em outras cidades o valor muda com o GHI local.`,
      },
      {
        question: "8 placas de 550W geram quantos watts?",
        answer: `8 × 550 W = 4.400 W, ou 4,4 kWp de potência instalada. Isso não significa que o sistema entrega 4.400 W o tempo todo. Em Goiânia-GO, oito módulos nessa referência geram cerca de ${formatInteger(oitoPlacas550Goiania.geracaoMensalKwh)} kWh/mês — energia ao longo do tempo, não potência contínua.`,
      },
      {
        question: "Quantas placas de 550W eu preciso para minha casa?",
        answer:
          "Depende do consumo mensal em kWh e da irradiação da cidade. Cada módulo de 550W equivale a 0,55 kWp. Informe o consumo no simulador do CalculaSolar para estimar a quantidade — não use só a potência em watts.",
      },
      {
        question: "Quantas placas de 550W são necessárias para gerar 500 kWh por mês?",
        answer:
          "Depende da cidade. Use o simulador rápido ou a calculadora embutida abaixo informando 500 kWh de consumo para obter a quantidade de módulos na sua localização.",
      },
      {
        question: "Vale a pena comprar placas de 550W?",
        answer:
          "São módulos amplamente utilizados em projetos residenciais. Compare 500W a 700W no comparador desta página para ver quantidade, área e economia no mesmo consumo.",
      },
    ],
    sections: [
      {
        paragraphs: [
          `Não existe um único número válido para todo o Brasil. Uma placa solar de 550W — o mesmo que um painel solar ou módulo fotovoltaico de 550W — gera quantidades diferentes de energia conforme a cidade, a orientação, a inclinação, a temperatura, o sombreamento e as perdas do sistema.`,
          `No motor do CalculaSolar, com telhado voltado ao Norte, um módulo de 550W em Goiânia-GO gera cerca de ${formatInteger(painel550.geracaoPainel)} kWh por mês (cerca de ${formatDecimal(painel550.geracaoPainel / 30, 1)} kWh por dia). Em Curitiba-PR, a mesma placa fica em torno de ${formatInteger(painel550Curitiba.geracaoMensalKwh)} kWh/mês. São estimativas educativas, não garantia de produção no seu telhado.`,
          "Os 550W são a potência de pico do módulo em condições de teste. A energia gerada ao longo do tempo se mede em kWh. A potência instalada de um sistema solar se mede em kW ou kWp. Confundir essas unidades é o erro mais comum nessa busca.",
          "Abaixo você vê a geração por dia e por mês, o que significa uma placa de 550W, quantos watts representam 8 placas, e como estimar quantos módulos uma casa precisa — com o mesmo cálculo da [calculadora solar](/simulador).",
        ],
      },
      {
        heading: "Quanto uma placa solar de 550W gera por mês?",
        embed: "placa-550w-geracao",
        paragraphs: [
          `Resposta objetiva, com as condições à vista: em Goiânia-GO, orientação Norte e Performance Ratio de ${prPercent}%, o CalculaSolar estima cerca de ${formatInteger(painel550.geracaoPainel)} kWh/mês por placa de 550W.`,
          `Isso equivale a cerca de ${formatDecimal(painel550.geracaoPainel / 30, 1)} kWh por dia e ${formatInteger(painel550.result.geracaoAnualKwh / painel550.result.quantidadeModulos)} kWh por ano nesse cenário. Mude a cidade e o resultado muda, porque a irradiação (GHI) e o HSP efetivo não são os mesmos.`,
          "A tabela a seguir usa o motor oficial do site — GHI local, telhado ao Norte e as mesmas perdas do simulador. Os valores são estimativas e dependem também da instalação real (inclinação, sombra, sujeira, temperatura).",
        ],
      },
      {
        heading: "Quantos kWh uma placa de 550W gera por dia?",
        paragraphs: [
          `A geração diária também muda com a cidade. Em Goiânia-GO, o CalculaSolar estima cerca de ${formatDecimal(painel550.geracaoPainel / 30, 1)} kWh/dia por módulo de 550W. Em Curitiba-PR, a média mensal de ${formatInteger(painel550Curitiba.geracaoMensalKwh)} kWh equivale a cerca de ${formatDecimal(painel550Curitiba.geracaoMensalKwh / 30, 1)} kWh/dia.`,
          "Esses números são médias educativas (geração mensal ÷ 30). Dias nublados geram menos; dias de céu limpo, mais. O dimensionamento e a conta de luz usam kWh mensal e anual — não um único dia de sol.",
        ],
      },
      {
        heading: "O que significa uma placa solar de 550W?",
        paragraphs: [
          "Uma placa fotovoltaica de 550W foi medida em laboratório (condições STC) e alcançou 550 watts de potência máxima. No telhado, ela quase nunca opera nesse ponto o dia inteiro: de manhã e no fim da tarde a potência instantânea é menor; com nuvens, ainda mais.",
          "Três unidades que não devem ser misturadas:",
          "• W (watt) — potência instantânea. 550W é o pico do módulo.",
          "• kW ou kWp — potência instalada do sistema. Um módulo de 550W = 0,55 kWp.",
          "• kWh (quilowatt-hora) — energia gerada ou consumida em um período. É o que aparece na conta de luz e na geração mensal.",
          "Por isso a pergunta “quantos kWh gera uma placa de 550W?” não se responde com “550”. 550 é potência; kWh é energia. O detalhe está em [diferença entre kWh e kWp](/blog/diferenca-kwh-kwp).",
        ],
      },
      {
        heading: "Como o CalculaSolar estima a geração?",
        paragraphs: [
          `O simulador não inventa um fator genérico para o Brasil. O fluxo é o mesmo da [metodologia](/metodologia): cidade → GHI → latitude → inclinação e orientação → HSP efetivo → geração com Performance Ratio de ${prPercent}%.`,
          "Em linguagem simples, a energia mensal de um módulo de 0,55 kWp é:",
          "kWh/mês ≈ 0,55 × 30 × HSP efetivo × 0,80",
          "Uma forma didática equivalente, usando a potência em watts, é:",
          "Energia por dia ≈ (550 W ÷ 1000) × horas de sol pleno × 0,80",
          "Exemplo só para entender a conta — não use como valor universal: com HSP de 5,5 h/dia, 550 W × 5,5 × 0,80 ≈ 2,4 kWh/dia, cerca de 72 kWh/mês. Esse HSP de 5,5 h é próximo da referência de Goiânia no motor; em Curitiba o HSP efetivo é menor, e a geração cai.",
          "Inclinação diferente da automática, orientação fora do Norte, sombreamento ou sujeira alteram o resultado. Por isso a tabela por cidade e o simulador valem mais do que qualquer regra única.",
        ],
      },
      {
        heading: "Quantos watts geram 8 placas de 550W?",
        paragraphs: [
          "A conta de potência é direta: 8 × 550 W = 4.400 W. Em quilowatt-pico, 4.400 W ÷ 1000 = 4,4 kWp de potência instalada.",
          "Isso responde à dúvida “8 placas de 550W geram quantos watts?”: o sistema tem 4.400 W (4,4 kWp) de capacidade. Não significa que ele entregue 4.400 W de forma contínua, o dia todo, todos os dias.",
          "A potência instantânea no inversor sobe e desce com o sol. A energia que realmente entra na conta ao longo do mês é kWh. São grandezas diferentes.",
          `Exemplo de energia — ainda como estimativa, em Goiânia-GO, orientação Norte: oito módulos de 550W geram cerca de ${formatInteger(oitoPlacas550Goiania.geracaoMensalKwh)} kWh/mês no motor do CalculaSolar. Em outra cidade, com o mesmo kit, o kWh mensal muda; os 4,4 kWp de potência instalada continuam os mesmos.`,
        ],
      },
      {
        heading: "Quantas placas solares de 550W eu preciso?",
        embed: "placa-550w-kwp",
        paragraphs: [
          "Quantidade de módulos e geração mensal não são a mesma coisa. Primeiro você define a potência instalada (kWp); depois a cidade e as condições do telhado transformam essa potência em kWh.",
          "Com módulos de 550W, a potência instalada é simplesmente número de placas × 0,55 kWp:",
          "• 1 módulo de 550W = 0,55 kWp;",
          "• 4 módulos = 2,20 kWp;",
          "• 8 módulos = 4,40 kWp;",
          "• 10 módulos = 5,50 kWp;",
          "• 20 módulos = 11,00 kWp.",
          "Uma casa que consome cerca de 400 kWh/mês frequentemente cai na faixa de 6 a 8 placas de 550W — mas isso muda com a irradiação local, o histórico da fatura e perdas da instalação. Não copie a quantidade do vizinho de outro estado.",
          "O passo a passo de dimensionamento está em [como calcular quantos painéis solares](/blog/como-calcular-quantos-paineis-solares). O atalho com o seu consumo é o simulador, na seção seguinte.",
        ],
      },
      {
        heading: "A geração varia de acordo com a cidade?",
        paragraphs: [
          "Sim. Norte, Nordeste e Centro-Oeste costumam ter irradiação mais alta e, com isso, mais kWh por kWp ao longo do ano. No Sul, o inverno reduz a produção — o que não impede o sistema de ser viável, só muda o dimensionamento.",
          `Por isso o mesmo painel de 550W pode gerar cerca de ${formatInteger(painel550.geracaoPainel)} kWh/mês em Goiânia e cerca de ${formatInteger(painel550Curitiba.geracaoMensalKwh)} kWh/mês em Curitiba, na referência do CalculaSolar. A tabela desta página também inclui Salvador, Brasília, Porto Alegre e Vitória da Conquista.`,
          "Se você já sabe a cidade, vale abrir a página local — por exemplo [energia solar em Fortaleza](/energia-solar-em/fortaleza-ce), [energia solar em Manaus](/energia-solar-em/manaus-am), [energia solar em Salvador](/energia-solar-em/salvador-ba) ou [energia solar em Brasília](/energia-solar-em/brasilia-df) — e em seguida simular o consumo da sua conta.",
        ],
      },
      {
        heading: "O que influencia a geração?",
        paragraphs: [
          "Além da cidade, estes fatores pesam na geração de energia de um módulo de 550W:",
          "• irradiação solar (GHI) e HSP efetivo;",
          "• orientação das placas (no Brasil, Norte costuma ser a melhor);",
          "• inclinação do telhado;",
          "• temperatura;",
          "• sombreamento;",
          "• sujeira sobre os módulos;",
          "• eficiência do inversor e demais perdas (o CalculaSolar usa PR de 0,80).",
          "Mesmo uma sombra pequena em parte do arranjo pode reduzir bastante a produção. Visita técnica continua sendo necessária antes de fechar o projeto.",
        ],
      },
      {
        heading: "Calcule quantas placas sua casa precisa",
        embed: "placa-550w-cta",
        paragraphs: [
          "Depois de ver o que uma placa de 550W gera, a pergunta natural é: e a minha casa, quantos módulos precisa?",
          "A CalculaSolar estima a potência do sistema e a quantidade de módulos a partir do consumo mensal em kWh, da cidade e das características do telhado — o mesmo motor desta página, sem cadastro.",
          "Se ainda estiver comparando investimento, o guia [quanto custa instalar energia solar em 2026](/blog/quanto-custa-instalar-energia-solar-2026) e o artigo [vale a pena energia solar em 2026](/blog/vale-a-pena-energia-solar-2026) completam o raciocínio depois do dimensionamento.",
        ],
      },
      {
        heading: "Conclusão",
        paragraphs: [
          `Uma placa solar de 550W não tem um kWh mensal único. Na referência do CalculaSolar, em Goiânia-GO com orientação Norte, a estimativa é cerca de ${formatInteger(painel550.geracaoPainel)} kWh/mês; em Curitiba-PR, cerca de ${formatInteger(painel550Curitiba.geracaoMensalKwh)} kWh/mês. 8 placas somam 4,4 kWp de potência instalada — a energia em kWh continua dependendo da localidade.`,
          "O próximo passo é personalizar: use a [calculadora solar grátis](/simulador) com o consumo da sua conta ou confira as premissas na [metodologia](/metodologia).",
        ],
      },
    ],
  },
  {
    slug: "quanto-gasta-um-ar-condicionado-por-mes",
    title:
      "Quanto Gasta um Ar-Condicionado por Mês? Veja o Consumo Real e Como Economizar",
    seoTitle: "Quanto Gasta um Ar-Condicionado por Mês? Economia",
    description:
      "Saiba quanto um ar-condicionado consome em kWh e quanto pesa na conta de luz. Veja dicas de economia e descubra se a energia solar compensa agora.",
    keywords: [
      "quanto gasta um ar-condicionado por mês",
      "consumo do ar-condicionado",
      "quanto consome ar-condicionado 12000 BTUs",
      "economizar energia",
      "conta de luz",
      "energia solar",
      "ar-condicionado inverter",
      "consumo energia elétrica",
    ],
    category: "economia",
    publishedAt: "2026-06-15",
    sections: [
      {
        paragraphs: [
          "O ar-condicionado deixou de ser um item de luxo e passou a fazer parte da rotina de milhões de brasileiros. No entanto, junto com o conforto térmico surge uma dúvida muito comum: quanto ele realmente aumenta a conta de luz?",
          "A resposta depende da potência do equipamento, da quantidade de horas de uso por dia, da eficiência energética e da temperatura configurada. Mesmo assim, é possível fazer uma boa estimativa do consumo mensal.",
        ],
      },
      {
        heading: "Quanto consome um ar-condicionado?",
        paragraphs: [
          "Veja uma média aproximada para um aparelho de 12.000 BTUs.",
          "• 4 horas por dia: entre 45 e 70 kWh por mês.",
          "• 8 horas por dia: entre 90 e 140 kWh por mês.",
          "• 12 horas por dia: entre 135 e 210 kWh por mês.",
          "Esses valores podem variar conforme o modelo do equipamento, a tecnologia utilizada (Inverter ou convencional), a temperatura ambiente e a eficiência do aparelho.",
        ],
      },
      {
        heading: "Quanto isso representa na conta de luz?",
        paragraphs: [
          "Considerando uma tarifa média de R$ 1,00 por kWh, um ar-condicionado pode representar aproximadamente:",
          "• Uso leve: R$ 45 a R$ 70 por mês.",
          "• Uso moderado: R$ 90 a R$ 140 por mês.",
          "• Uso intenso: acima de R$ 200 por mês.",
          "Em regiões mais quentes, onde o equipamento permanece ligado por muitas horas diariamente, esse valor pode ser ainda maior.",
        ],
      },
      {
        heading: "Ar-condicionado Inverter realmente economiza?",
        paragraphs: [
          "Sim.",
          "Os aparelhos Inverter ajustam continuamente a potência do compressor, evitando desligamentos constantes. Isso reduz o consumo de energia e melhora a eficiência do sistema.",
          "Dependendo do perfil de utilização, a economia pode chegar a dezenas de por cento em comparação aos modelos convencionais.",
        ],
      },
      {
        heading: "Como reduzir o consumo?",
        paragraphs: [
          "Algumas medidas simples ajudam bastante:",
          "• manter filtros limpos;",
          "• evitar portas e janelas abertas;",
          "• utilizar temperatura entre 23°C e 24°C;",
          "• escolher aparelhos com Selo Procel A;",
          "• fazer manutenção periódica.",
        ],
      },
      {
        heading: "Energia solar pode compensar esse consumo?",
        paragraphs: [
          "Sim.",
          "Uma das maiores vantagens da energia solar é justamente reduzir o impacto de equipamentos de alto consumo, como o ar-condicionado.",
          "Quanto maior o consumo mensal de energia, maior tende a ser a economia proporcionada por um sistema fotovoltaico corretamente dimensionado.",
          "Se o ar-condicionado eleva a fatura no verão, vale cruzar esse consumo com o [simulador gratuito](/simulador) e com o guia [energia solar vale a pena em 2026](/blog/vale-a-pena-energia-solar-2026).",
        ],
      },
      {
        heading: "Como descobrir quanto você pode economizar?",
        paragraphs: [
          "Cada residência possui um perfil diferente de consumo.",
          "Por isso, a forma mais precisa de saber quanto um sistema solar pode reduzir sua conta é utilizar o [simulador do CalculaSolar](/simulador), que considera:",
          "• cidade;",
          "• consumo mensal;",
          "• tarifa da concessionária;",
          "• irradiação solar da região.",
          "Assim é possível estimar a economia anual, o tamanho do sistema e o tempo aproximado de retorno do investimento. Para preço de instalação, veja também [quanto custa instalar energia solar em 2026](/blog/quanto-custa-instalar-energia-solar-2026).",
        ],
      },
      {
        heading: "Conclusão",
        paragraphs: [
          "O ar-condicionado pode representar uma parcela importante da conta de energia, principalmente durante o verão ou em regiões de clima quente.",
          "Conhecer o consumo do equipamento é o primeiro passo para controlar os gastos e avaliar alternativas capazes de reduzir o valor pago mensalmente, como a adoção da energia solar.",
          "Quando estiver pronto para números do seu imóvel, [simule agora](/simulador) com o consumo médio da conta de luz.",
        ],
      },
    ],
  },
  {
    slug: "conta-de-luz-vai-subir-em-2026",
    title:
      "Conta de Luz Vai Subir em 2026? Entenda os Motivos e Veja Como Reduzir o Impacto na Sua Conta",
    seoTitle: "Conta de Luz Vai Subir em 2026? Veja Como Economizar",
    description:
      "A conta de luz pode subir acima da inflação em 2026. Entenda bandeiras tarifárias, reajustes e como reduzir seus gastos com energia solar hoje.",
    keywords: [
      "conta de luz",
      "conta de luz 2026",
      "aumento tarifa energia",
      "bandeira amarela",
      "ANEEL",
      "reajuste energia elétrica",
      "economia de energia",
      "energia solar",
      "tarifa de energia",
      "reduzir conta de luz",
    ],
    category: "economia",
    publishedAt: "2026-06-14",
    sections: [
      {
        paragraphs: [
          "A conta de energia elétrica continua sendo uma das maiores preocupações dos brasileiros em 2026. Após anos de reajustes acima da inflação em diversas regiões do país, novas projeções indicam que a tarifa de energia pode continuar pressionando o orçamento de famílias e empresas ao longo deste ano.",
          "Além dos reajustes anuais das distribuidoras, os consumidores também estão sentindo o impacto das bandeiras tarifárias, mecanismo criado para refletir os custos de geração de energia no país.",
        ],
      },
      {
        heading: "Bandeira Amarela Continua em Junho",
        paragraphs: [
          "A Agência Nacional de Energia Elétrica (ANEEL) confirmou a manutenção da bandeira tarifária amarela para junho de 2026.",
          "Segundo a ANEEL, a decisão foi motivada pelo período seco em várias regiões do Brasil, que reduz a geração hidrelétrica e aumenta a necessidade de acionamento de usinas termelétricas, mais caras para o sistema elétrico.",
        ],
      },
      {
        heading: "Conta de Luz Pode Subir Acima da Inflação",
        paragraphs: [
          "Outra preocupação é a previsão de aumento médio das tarifas de energia elétrica em 2026. Estimativas divulgadas recentemente apontam reajustes superiores à inflação projetada para o período, o que pode representar um impacto significativo para consumidores residenciais, comerciais e industriais.",
          "Embora os percentuais variem entre distribuidoras e regiões do país, especialistas alertam que os custos do setor elétrico continuam pressionados por fatores como:",
          "• Crescimento da demanda por energia;",
          "• Necessidade de investimentos em transmissão e distribuição;",
          "• Acionamento de termelétricas durante períodos de seca;",
          "• Encargos setoriais que compõem a tarifa final.",
        ],
      },
      {
        heading: "Quanto o Aumento Pode Impactar uma Residência?",
        paragraphs: [
          "Uma residência que consome cerca de 300 kWh por mês pode sentir o efeito tanto dos reajustes tarifários quanto das bandeiras. Mesmo pequenas variações percentuais podem representar centenas de reais ao longo de um ano.",
          "Por isso, muitos consumidores estão buscando alternativas para reduzir a dependência da energia da concessionária e proteger o orçamento contra futuros aumentos.",
        ],
      },
      {
        heading: "Energia Solar Ganha Destaque Como Alternativa",
        paragraphs: [
          "Com a perspectiva de tarifas mais altas, cresce o interesse pela energia solar fotovoltaica.",
          "Ao produzir sua própria energia, o consumidor reduz a quantidade de eletricidade comprada da distribuidora, diminuindo a exposição aos reajustes tarifários e às bandeiras de energia.",
          "Além da economia mensal, a energia solar também oferece:",
          "• Maior previsibilidade de gastos;",
          "• Proteção contra aumentos futuros da tarifa;",
          "• Valorização do imóvel;",
          "• Redução da emissão de gases de efeito estufa.",
        ],
      },
      {
        heading: "Como Saber Quanto Você Pode Economizar?",
        paragraphs: [
          "Cada imóvel possui um perfil de consumo diferente. Por isso, a melhor forma de avaliar o potencial de economia é realizar uma simulação no [CalculaSolar](/simulador) considerando:",
          "• Consumo médio mensal;",
          "• Cidade de instalação;",
          "• Tarifa da concessionária local;",
          "• Irradiação solar da região.",
          "Com essas informações, é possível estimar o tamanho do sistema necessário, o investimento aproximado e a economia projetada ao longo dos anos. Confira também se [energia solar vale a pena em 2026](/blog/vale-a-pena-energia-solar-2026).",
        ],
      },
      {
        heading: "Vale a Pena se Preocupar com os Próximos Reajustes?",
        paragraphs: [
          "Os sinais do mercado indicam que a energia elétrica continuará sendo um dos principais custos das famílias brasileiras em 2026. A manutenção da bandeira amarela e as projeções de reajustes acima da inflação reforçam a importância de acompanhar o consumo e buscar alternativas para reduzir despesas.",
          "Para quem deseja entender o impacto desses aumentos no próprio imóvel, use o [simulador gratuito](/simulador) para comparar o custo atual da conta de luz com o potencial de economia proporcionado pela energia solar.",
        ],
      },
    ],
  },
  {
    slug: "geracao-distribuida-energia-solar-brasil-crescimento-2026",
    title:
      "Geração distribuída bate recordes no Brasil e acelera a transformação do setor elétrico",
    seoTitle: "Geração Distribuída no Brasil | Economia Solar 2026",
    description:
      "A geração distribuída acelera no Brasil. Entenda os impactos da energia solar para consumidores e simule grátis quanto você pode economizar.",
    keywords: [
      "geração distribuída",
      "energia solar",
      "microgeração",
      "fotovoltaica",
      "sistema elétrico",
      "infraestrutura elétrica",
      "créditos de energia",
      "matriz elétrica",
      "transição energética",
      "economia de energia",
    ],
    category: "solar",
    publishedAt: "2026-06-13",
    sections: [
      {
        paragraphs: [
          "Nos últimos anos, a geração distribuída de energia se consolidou como uma das principais transformações do setor elétrico brasileiro. Impulsionada pela energia solar fotovoltaica, essa modalidade permite que consumidores produzam parte da própria eletricidade por meio de sistemas instalados em telhados de residências, empresas, propriedades rurais e indústrias.",
          "O crescimento acelerado dessa tecnologia vem mudando a forma como a energia é produzida e consumida no país, trazendo benefícios econômicos, ambientais e desafios para a infraestrutura elétrica. Para entender o funcionamento prático dos sistemas, leia [como a energia solar funciona e gera economia](/blog/como-funciona-energia-solar-economia-conta-luz) na conta de luz.",
        ],
      },
      {
        heading: "O que é geração distribuída?",
        paragraphs: [
          "A geração distribuída é o modelo em que a energia é produzida próxima ao local de consumo, reduzindo a dependência das grandes usinas centralizadas.",
          "No Brasil, a maior parte dessa expansão ocorre através de sistemas fotovoltaicos conectados à rede elétrica, permitindo que o excedente produzido seja convertido em créditos de energia.",
          "Essa modalidade tem atraído consumidores interessados em reduzir despesas com eletricidade e aumentar sua independência energética.",
        ],
      },
      {
        heading: "Crescimento da energia solar no Brasil",
        paragraphs: [
          "O Brasil possui um dos maiores potenciais solares do mundo e continua registrando expansão significativa na instalação de sistemas fotovoltaicos.",
          "A redução dos custos dos equipamentos, linhas de financiamento específicas e o aumento das tarifas de energia contribuíram para acelerar a adoção da tecnologia por famílias e empresas.",
          "Além da economia financeira, a energia solar também contribui para a redução das emissões de gases de efeito estufa e para a diversificação da matriz elétrica nacional.",
          "Para avaliar se o investimento faz sentido no seu caso, confira se [energia solar vale a pena em 2026](/blog/vale-a-pena-energia-solar-2026) e [quanto custa instalar energia solar](/blog/quanto-custa-instalar-energia-solar-2026) na sua região.",
        ],
      },
      {
        heading: "Desafios para a infraestrutura elétrica",
        paragraphs: [
          "O avanço da geração distribuída exige modernização das redes elétricas.",
          "Com milhares de novos sistemas sendo conectados anualmente, operadores e distribuidoras precisam adaptar a infraestrutura para lidar com fluxos bidirecionais de energia e maior variabilidade na geração.",
          "Especialistas apontam que investimentos em redes inteligentes, armazenamento por baterias e ampliação da capacidade de transmissão serão fundamentais para sustentar o crescimento do setor nos próximos anos.",
          "Acompanhe o debate sobre esses temas nas [últimas notícias](/ultimas-noticias) sobre energia solar e o setor elétrico brasileiro.",
        ],
      },
      {
        heading: "O que muda para quem deseja instalar energia solar?",
        paragraphs: [
          "Para consumidores residenciais e comerciais, o cenário continua favorável.",
          "A geração distribuída segue sendo uma alternativa eficiente para reduzir gastos com energia elétrica e proteger o orçamento contra futuros reajustes tarifários, incluindo o impacto das [bandeiras tarifárias na conta de luz](/blog/bandeira-tarifaria-como-funciona-conta-de-luz-2026).",
          "Além disso, sistemas fotovoltaicos possuem vida útil superior a 25 anos e podem proporcionar economia significativa ao longo do tempo.",
        ],
      },
      {
        heading: "Perspectivas para os próximos anos",
        paragraphs: [
          "A expectativa do mercado é que a energia solar continue liderando a expansão das fontes renováveis no Brasil.",
          "O desenvolvimento de novas tecnologias, aliado à modernização da infraestrutura elétrica, deverá ampliar ainda mais a participação da geração distribuída na matriz energética nacional.",
          "Esse movimento fortalece a transição para um sistema elétrico mais sustentável, resiliente e descentralizado.",
        ],
      },
      {
        heading: "Conclusão",
        paragraphs: [
          "A geração distribuída representa uma das maiores transformações do setor elétrico brasileiro nas últimas décadas. O crescimento contínuo da energia solar demonstra que consumidores e empresas estão cada vez mais interessados em produzir a própria energia e reduzir custos de longo prazo.",
          "Se você deseja descobrir quanto poderia economizar com energia solar na sua cidade, utilize gratuitamente o [simulador do CalculaSolar](/simulador) e obtenha uma estimativa personalizada de geração, economia anual e tempo de retorno do investimento. Você também pode começar pela [página inicial](/).",
        ],
      },
    ],
  },
  {
    slug: "bandeira-tarifaria-como-funciona-conta-de-luz-2026",
    title:
      "Bandeira tarifária: como funciona e quanto ela pode aumentar sua conta de luz em 2026",
    seoTitle: "Bandeira Tarifária 2026 | Como Afeta sua Conta de Luz",
    description:
      "Entenda bandeira verde, amarela e vermelha da ANEEL em 2026 e descubra como a energia solar reduz o impacto na sua conta de luz. Simule grátis.",
    keywords: [
      "bandeira tarifária",
      "bandeira verde",
      "bandeira amarela",
      "bandeira vermelha",
      "ANEEL",
      "conta de luz",
      "tarifa de energia",
      "energia solar",
      "economia de energia",
      "custo energia elétrica",
    ],
    category: "economia",
    publishedAt: "2026-06-13",
    sections: [
      {
        paragraphs: [
          "As bandeiras tarifárias são um mecanismo criado para indicar o custo de geração de energia elétrica no Brasil. Dependendo das condições do sistema elétrico, elas podem aumentar ou manter o valor da conta de luz dos consumidores.",
          "Entender como funciona esse sistema é importante para quem deseja economizar energia e avaliar alternativas como a [geração própria por meio da energia solar](/blog/como-funciona-energia-solar-economia-conta-luz). Para acompanhar o contexto do setor elétrico, confira também as [últimas notícias](/ultimas-noticias) sobre energia e tarifas.",
        ],
      },
      {
        heading: "O que são as bandeiras tarifárias?",
        paragraphs: [
          "As bandeiras tarifárias foram criadas pela Agência Nacional de Energia Elétrica (ANEEL) para informar aos consumidores o custo real da geração de energia elétrica no país.",
          "Quando há necessidade de utilizar usinas mais caras, principalmente termelétricas, um valor adicional é cobrado na conta de luz.",
          "Já quando as condições são favoráveis, não existe cobrança extra.",
          "O sistema busca dar mais transparência aos custos do setor elétrico e incentivar o consumo consciente.",
        ],
      },
      {
        heading: "Bandeira Verde",
        paragraphs: [
          "Na bandeira verde não existe cobrança adicional.",
          "Ela indica que as condições de geração são favoráveis e que a matriz elétrica consegue atender à demanda com menor custo.",
        ],
      },
      {
        heading: "Bandeira Amarela",
        paragraphs: [
          "A bandeira amarela representa um aumento moderado no custo de geração.",
          "Nesse caso, ocorre uma cobrança adicional proporcional ao consumo mensal de energia elétrica.",
        ],
      },
      {
        heading: "Bandeira Vermelha Patamar 1",
        paragraphs: [
          "Quando o sistema elétrico exige maior utilização de usinas térmicas, pode ser acionada a bandeira vermelha patamar 1, elevando ainda mais o custo da energia.",
        ],
      },
      {
        heading: "Bandeira Vermelha Patamar 2",
        paragraphs: [
          "É o nível mais elevado do sistema de bandeiras tarifárias.",
          "Ela indica condições mais críticas de geração e resulta no maior acréscimo na conta de luz.",
        ],
      },
      {
        heading: "Por que as bandeiras mudam?",
        paragraphs: [
          "As alterações dependem principalmente das condições do sistema elétrico brasileiro.",
          "Entre os principais fatores estão o nível dos reservatórios das hidrelétricas, o regime de chuvas, a necessidade de acionamento de termelétricas, o crescimento do consumo nacional e o equilíbrio entre oferta e demanda de energia.",
          "Eventos climáticos extremos podem influenciar diretamente essas mudanças.",
        ],
      },
      {
        heading: "Como a energia solar reduz o impacto das bandeiras?",
        paragraphs: [
          "Quem produz parte da própria energia por meio de painéis solares reduz significativamente a quantidade de energia comprada da distribuidora.",
          "Com isso, o impacto financeiro das bandeiras tarifárias tende a ser muito menor.",
          "Quanto maior a geração própria, menor costuma ser o valor final pago na conta de luz.",
          "Essa é uma das razões pelas quais a [energia solar continua crescendo no Brasil](/blog/vale-a-pena-energia-solar-2026). Entenda em detalhes [como a energia solar funciona e gera economia](/blog/como-funciona-energia-solar-economia-conta-luz) na prática.",
        ],
      },
      {
        heading: "Vale a pena investir em energia solar por causa das bandeiras?",
        paragraphs: [
          "Embora as bandeiras tarifárias sejam temporárias, o histórico brasileiro mostra que períodos de custos elevados podem durar vários meses.",
          "Por isso, muitos consumidores enxergam a energia solar como uma forma de reduzir a exposição aos aumentos tarifários e obter maior previsibilidade nos gastos com eletricidade.",
          "Além da economia mensal, um sistema fotovoltaico pode gerar retorno financeiro ao longo dos anos e reduzir significativamente o impacto de reajustes futuros.",
          "Para avaliar o investimento no seu caso, veja se [energia solar vale a pena em 2026](/blog/vale-a-pena-energia-solar-2026) e [quanto custa instalar energia solar](/blog/quanto-custa-instalar-energia-solar-2026) na sua região.",
        ],
      },
      {
        heading: "Conclusão",
        paragraphs: [
          "As bandeiras tarifárias são um importante mecanismo do setor elétrico brasileiro e influenciam diretamente o valor pago pelos consumidores na conta de energia.",
          "Compreender seu funcionamento ajuda no planejamento financeiro e mostra por que a geração própria de energia vem ganhando cada vez mais espaço no país.",
          "Se você deseja descobrir quanto poderia economizar instalando energia solar, utilize gratuitamente o [simulador do CalculaSolar](/simulador) e obtenha uma estimativa personalizada de geração, economia anual e tempo de retorno do investimento utilizando dados reais da sua cidade. Você também pode começar pela [página inicial](/).",
        ],
      },
    ],
  },
  {
    slug: "armazenamento-de-energia-baterias-solar-brasil-2026",
    title:
      "Armazenamento de energia ganha protagonismo e pode reduzir cortes na geração solar no Brasil",
    seoTitle: "Baterias Solares no Brasil | Economia e Cortes 2026",
    description:
      "Armazenamento por baterias pode reduzir cortes na geração solar. Veja benefícios, desafios e simule energia solar gratuitamente para sua casa.",
    keywords: [
      "armazenamento de energia",
      "baterias solares",
      "energia solar",
      "ONS",
      "ANEEL",
      "transição energética",
      "geração distribuída",
      "sistema elétrico brasileiro",
      "baterias fotovoltaicas",
    ],
    category: "noticias",
    publishedAt: "2026-06-12",
    summary: [
      "O armazenamento por baterias pode reduzir desperdícios de energia solar.",
      "A tecnologia ajuda a equilibrar oferta e demanda no sistema elétrico.",
      "Especialistas apontam que baterias serão fundamentais para a expansão da geração distribuída.",
      "O Brasil já iniciou projetos regulatórios para integração dessa tecnologia.",
    ],
    faq: [
      {
        question: "As baterias podem evitar novos cortes na geração solar?",
        answer:
          "Elas ajudam significativamente a reduzir excedentes de geração, armazenando energia para utilização em horários de maior demanda. Entretanto, também são necessários investimentos em transmissão e modernização das redes elétricas.",
      },
      {
        question: "Vale a pena instalar baterias residenciais hoje?",
        answer:
          "Para a maioria das residências brasileiras, as baterias ainda possuem custo elevado. Porém, a tendência é de redução gradual dos preços nos próximos anos.",
      },
      {
        question: "A energia solar continuará crescendo no Brasil?",
        answer:
          "Sim. O Brasil possui excelente potencial solar e continua ampliando sua capacidade instalada, devendo permanecer entre os principais mercados mundiais de energia fotovoltaica.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "Após os recentes episódios de gerenciamento emergencial da geração renovável pelo Operador Nacional do Sistema Elétrico (ONS), o debate sobre armazenamento de energia ganhou ainda mais importância no setor elétrico brasileiro.",
        ],
      },
      {
        paragraphs: [
          "Especialistas apontam que o uso de baterias em larga escala pode representar uma das principais soluções para equilibrar oferta e demanda, armazenando energia produzida durante os horários de maior geração solar para utilização em momentos de maior consumo.",
          "A própria ANEEL vem avançando na regulamentação dessa tecnologia e autorizou projetos que integram sistemas de armazenamento a usinas fotovoltaicas, reforçando a tendência de modernização da matriz elétrica nacional. Para entender o contexto recente, leia também sobre o [plano emergencial do ONS](/blog/ons-plano-emergencial-excedente-energia) e o [posicionamento da ABSOLAR sobre gargalos no sistema](/blog/absolar-alerta-gargalos-sistema-eletrico-excesso-energia-solar).",
        ],
      },
      {
        heading: "Por que as baterias são importantes?",
        paragraphs: [
          "A geração solar apresenta uma característica natural: concentra grande parte da produção durante o meio do dia.",
          "Em períodos de baixa demanda, principalmente finais de semana e feriados, pode ocorrer excesso de geração em determinadas regiões, exigindo ações operacionais do sistema elétrico para manter a estabilidade da rede.",
          "Com baterias, essa energia excedente pode ser armazenada e utilizada posteriormente, reduzindo desperdícios e diminuindo a necessidade de cortes temporários de geração. Quem planeja um sistema pode aprender a [calcular quantas placas solares](/blog/como-calcular-quantos-paineis-solares) são necessárias antes de avaliar o armazenamento.",
        ],
      },
      {
        heading: "Benefícios para o setor elétrico",
        paragraphs: [
          "Entre as principais vantagens do armazenamento de energia estão a maior estabilidade do sistema elétrico, o melhor aproveitamento da geração solar, a redução do acionamento de usinas térmicas e o aumento da flexibilidade operacional das distribuidoras.",
          "A tecnologia também abre caminho para a integração de volumes ainda maiores de fontes renováveis sem sobrecarregar a infraestrutura existente.",
          "A expectativa do mercado é que, com a redução dos custos das baterias e a evolução regulatória, essa solução se torne cada vez mais comum nos próximos anos — assim como ocorreu com os painéis fotovoltaicos, cujo investimento pode ser avaliado em [quanto custa instalar energia solar em 2026](/blog/quanto-custa-instalar-energia-solar-2026).",
        ],
      },
      {
        heading: "Impacto para quem possui energia solar",
        paragraphs: [
          "Para consumidores residenciais e comerciais, o cenário continua favorável.",
          "O crescimento do armazenamento tende a fortalecer a expansão da [energia solar no Brasil](/blog/vale-a-pena-energia-solar-2026) e aumentar a capacidade do sistema elétrico de absorver novos geradores distribuídos.",
          "Embora as baterias ainda representem um investimento elevado para muitos consumidores, especialistas acreditam que a popularização da tecnologia deverá reduzir custos e ampliar sua adoção ao longo da próxima década.",
          "Quem já possui ou planeja instalar painéis pode entender melhor a [economia de energia residencial](/blog/como-funciona-energia-solar-economia-conta-luz) e como os créditos de compensação funcionam na prática.",
        ],
      },
      {
        heading: "O futuro da energia solar",
        paragraphs: [
          "O Brasil possui uma das maiores disponibilidades de irradiação solar do mundo e continua ampliando sua capacidade instalada ano após ano.",
          "O avanço do armazenamento de energia deverá ser um dos pilares para sustentar esse crescimento, permitindo que a transição energética ocorra com mais segurança e eficiência operacional.",
          "Mais do que uma solução tecnológica, as baterias tendem a se tornar um componente estratégico para a expansão sustentável das energias renováveis no país.",
          "Em 2 de dezembro de 2026, essa contratação saiu do papel: o primeiro [leilão de baterias no Brasil](/blog/leilao-de-baterias-no-brasil-2026) fechou 2,17 GW de disponibilidade de potência para entrar em operação em 2028.",
        ],
      },
      {
        heading: "Conclusão",
        paragraphs: [
          "O avanço do armazenamento por baterias representa um dos próximos grandes passos da transição energética brasileira. Ao permitir melhor aproveitamento da geração solar e aumentar a flexibilidade operacional do sistema elétrico, essa tecnologia tende a acelerar ainda mais a expansão da energia fotovoltaica no país.",
          "Embora ainda existam desafios regulatórios e econômicos, especialistas apontam que baterias, redes inteligentes e novas tecnologias de armazenamento serão fundamentais para garantir um sistema elétrico mais eficiente, sustentável e preparado para o crescimento contínuo das fontes renováveis.",
          "Para descobrir quanto você pode economizar com energia solar utilizando dados reais da sua cidade, utilize gratuitamente o [simulador do CalculaSolar](/simulador) ou comece pela [página inicial](/).",
        ],
      },
    ],
  },
  {
    slug: "absolar-alerta-gargalos-sistema-eletrico-excesso-energia-solar",
    title:
      "Absolar alerta para gargalos no sistema elétrico após corte emergencial na geração solar",
    seoTitle: "ABSOLAR: Gargalos Elétricos e Energia Solar em 2026",
    description:
      "A ABSOLAR alerta para gargalos no sistema elétrico após corte solar. Entenda o impacto e descubra como a energia solar ainda vale a pena hoje.",
    keywords: [
      "ABSOLAR",
      "ONS",
      "energia solar",
      "gargalos sistema elétrico",
      "geração distribuída",
      "transição energética",
      "excedente de energia",
      "infraestrutura elétrica",
      "armazenamento de energia",
    ],
    category: "noticias",
    publishedAt: "2026-06-10",
    faq: [
      {
        question: "O ONS desligou a energia solar residencial?",
        answer:
          "Não. O corte emergencial atingiu parte da geração coordenada pelo sistema elétrico nacional e não desligou automaticamente sistemas fotovoltaicos residenciais.",
      },
      {
        question: "Quem possui energia solar perdeu créditos?",
        answer:
          "Não. O sistema de compensação de energia continua funcionando normalmente para consumidores enquadrados na geração distribuída.",
      },
      {
        question: "Vale a pena instalar energia solar após esse episódio?",
        answer:
          "Sim. O episódio evidencia desafios da infraestrutura elétrica brasileira, mas não reduz o potencial econômico da energia solar para residências, empresas e propriedades rurais.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "Em 10 de junho de 2026, o Operador Nacional do Sistema Elétrico (ONS) precisou reduzir temporariamente parte da geração renovável conectada às redes de distribuição. O motivo foi um excesso momentâneo de oferta de energia em horários de baixa demanda, cenário que exigiu ações para preservar a estabilidade da rede elétrica nacional.",
          "Na sequência do episódio, a Associação Brasileira de Energia Solar Fotovoltaica (ABSOLAR) publicou posicionamento afirmando que o caso evidencia gargalos estruturais do sistema elétrico brasileiro — e não um problema da tecnologia solar em si. Para quem acompanha o setor ou planeja instalar painéis, entender o contexto ajuda a separar fatos de alarmismo.",
        ],
      },
      {
        heading: "O que aconteceu?",
        paragraphs: [
          "O sistema elétrico precisa manter, a todo instante, um equilíbrio fino entre a energia produzida e a energia consumida. Quando a geração supera a demanda em determinado período, o operador do sistema precisa ajustar a produção para evitar oscilações de frequência que podem comprometer equipamentos e o fornecimento.",
          "No episódio recente, houve excesso momentâneo de geração combinado com baixa demanda — situação comum em certos horários do dia, quando o consumo cai mas a produção solar e outras fontes renováveis continuam elevadas.",
          "Inicialmente o ONS reduziu a geração das grandes usinas do Sistema Interligado Nacional. Como a medida não foi suficiente, foi acionado um plano emergencial aprovado pela ANEEL para limitar temporariamente parte da geração renovável conectada às distribuidoras.",
          "A atuação teve caráter preventivo: o objetivo foi preservar a estabilidade operacional da rede, não punir consumidores ou produtores de energia solar. Para mais detalhes sobre a operação do ONS nesse contexto, confira nosso artigo sobre o [plano emergencial para excedente de energia](/blog/ons-plano-emergencial-excedente-energia).",
        ],
      },
      {
        heading: "Por que isso aconteceu?",
        paragraphs: [
          "O Brasil vive um crescimento acelerado da energia solar, especialmente na modalidade de geração distribuída — sistemas instalados em telhados de residências, comércios e propriedades rurais. Esse avanço é positivo para a matriz energética, mas coloca pressão sobre uma infraestrutura que foi dimensionada décadas atrás para um modelo centralizado de geração.",
          "Ao mesmo tempo, outras fontes renováveis também expandiram sua participação. O resultado é que, em determinados momentos do dia, a oferta de energia pode superar o consumo imediato — especialmente quando a demanda industrial e residencial está reduzida.",
          "Entre os fatores que contribuem para esse descompasso estão a falta de investimentos proporcionais em linhas de transmissão, a ausência de armazenamento de energia em larga escala (como baterias e hidrogênio) e a necessidade de modernizar a operação das redes de distribuição para lidar com geração descentralizada.",
          "Em outras palavras: o problema não é a energia solar em si, mas a velocidade com que o país adotou fontes renováveis em comparação com a velocidade de adaptação da infraestrutura elétrica.",
        ],
      },
      {
        heading: "Isso é ruim para quem tem energia solar?",
        paragraphs: [
          "Para a grande maioria dos consumidores residenciais e comerciais com sistemas fotovoltaicos, a resposta prática é: não.",
          "Os cortes emergenciais coordenados pelo ONS atingiram geradores conectados em escala que exigem coordenação centralizada. Consumidores com placas no telhado não tiveram seus equipamentos desligados remotamente nem perderam o direito de usar a energia que produzem.",
          "O mecanismo de compensação de energia — que permite abater o consumo da rede com os créditos gerados pelo excedente solar — continua funcionando normalmente. Quem já instalou ou pretende instalar pode seguir contando com esse benefício regulatório.",
          "O episódio reforça, sim, que o país precisa evoluir sua infraestrutura. Mas isso não diminui o potencial econômico da energia solar para residências e empresas. Para avaliar o retorno do investimento no seu caso, veja se [energia solar vale a pena em 2026](/blog/vale-a-pena-energia-solar-2026) e [quanto custa instalar um sistema residencial](/blog/quanto-custa-instalar-energia-solar-2026).",
        ],
      },
      {
        heading: "O que a ABSOLAR defende?",
        paragraphs: [
          "A ABSOLAR classificou o episódio como um sinal de alerta para a necessidade de modernização do setor elétrico brasileiro, e não como motivo para desacelerar a energia solar.",
          "Entre as propostas defendidas pela entidade estão a expansão da capacidade de transmissão entre regiões, investimentos em tecnologias de armazenamento de energia, a modernização do marco regulatório para acomodar a geração distribuída e maior flexibilidade operacional nas redes de distribuição.",
          "A associação também destaca a importância de fortalecer as redes elétricas locais para que consigam absorver volumes crescentes de geração descentralizada sem depender exclusivamente de cortes emergenciais.",
          "O posicionamento converge com o que especialistas do setor vêm alertando há anos: a transição energética brasileira é irreversível, mas precisa caminhar junto com investimentos em infraestrutura, regulação e inovação tecnológica.",
        ],
      },
      {
        heading: "O que esperar para os próximos anos?",
        paragraphs: [
          "A tendência é que a geração distribuída continue crescendo. Custos de equipamentos seguem competitivos, a conscientização ambiental aumenta e a economia na conta de luz permanece como principal motivador para residências e pequenos negócios.",
          "Para acomodar esse volume sem repetir episódios de excesso de oferta, o Brasil precisará acelerar investimentos em transmissão, armazenamento, redes inteligentes (Smart Grids) e novos modelos de gestão da demanda — como tarifas que incentivem o consumo em horários de maior geração solar.",
          "Reguladores, operadores e distribuidoras já discutem mecanismos mais sofisticados de integração de fontes renováveis. A expectativa é que, nos próximos anos, o sistema ganhe mais ferramentas para equilibrar oferta e demanda sem intervenções emergenciais.",
          "Para o consumidor, o cenário continua favorável: quem investe em energia solar hoje colhe economia imediata na fatura e participa de uma matriz energética em transformação. Entenda melhor [como a energia solar funciona e gera economia](/blog/como-funciona-energia-solar-economia-conta-luz) na prática.",
        ],
      },
      {
        heading: "Conclusão",
        paragraphs: [
          "Episódios como o corte emergencial do ONS fazem parte da transição energética brasileira — um processo que envolve crescimento acelerado de fontes limpas e a necessidade de adaptar uma infraestrutura histórica a um novo paradigma de geração descentralizada.",
          "O alerta da ABSOLAR não deve ser lido como um sinal de que a energia solar perdeu atratividade. Pelo contrário: reforça que o país precisa investir na rede elétrica para sustentar o potencial que a tecnologia já demonstrou em escala.",
          "Para quem considera instalar painéis, o momento continua sendo de oportunidade. Use o [simulador gratuito do CalculaSolar](/simulador) para estimar geração, economia e payback com dados da sua cidade, ou comece pela [página inicial](/) para conhecer todas as ferramentas disponíveis.",
        ],
      },
      {
        heading: "Fontes",
        paragraphs: [
          "Este conteúdo foi elaborado com base em informações públicas divulgadas por órgãos e entidades do setor elétrico brasileiro.",
          "Fontes consultadas:",
          "[Operador Nacional do Sistema Elétrico (ONS)](https://www.ons.org.br/)",
          "[Agência Nacional de Energia Elétrica (ANEEL)](https://www.gov.br/aneel/)",
          "[Associação Brasileira de Energia Solar Fotovoltaica (ABSOLAR)](https://www.absolar.org.br/)",
        ],
      },
    ],
  },
  {
    slug: "ons-plano-emergencial-excedente-energia",
    title:
      "ONS aciona plano emergencial inédito: entenda por que o Brasil precisou reduzir a geração de energia",
    seoTitle: "ONS e Excesso Solar | Plano Emergencial Atualizado",
    description:
      "Entenda o plano emergencial do ONS para excedente de energia solar, impactos na rede e como o consumidor residencial continua economizando hoje.",
    keywords: [
      "ONS",
      "ANEEL",
      "apagão",
      "energia solar",
      "excedente de energia",
      "geração distribuída",
      "sistema elétrico brasileiro",
      "energia renovável",
    ],
    category: "noticias",
    publishedAt: "2026-06-09",
    sections: [
      {
        paragraphs: [
          "O Operador Nacional do Sistema Elétrico (ONS) acionou pela primeira vez um plano emergencial para gerenciamento de excedentes de energia elétrica, após identificar um cenário de elevada geração combinada com baixo consumo em determinadas regiões do país.",
          "A medida chamou atenção porque demonstra um novo desafio enfrentado pelo sistema elétrico brasileiro: integrar um volume cada vez maior de fontes renováveis, especialmente a [energia solar](/blog/vale-a-pena-energia-solar-2026), mantendo a estabilidade da rede.",
        ],
      },
      {
        heading: "O que aconteceu?",
        paragraphs: [
          "Durante um período de baixa demanda, a produção de energia prevista superou significativamente o consumo esperado.",
          "Inicialmente o ONS reduziu a geração das grandes usinas conectadas ao Sistema Interligado Nacional.",
          "Como essa redução não foi suficiente para equilibrar oferta e demanda, foi necessário acionar um plano emergencial aprovado pela ANEEL para limitar temporariamente parte da geração conectada às redes de distribuição.",
          "A medida teve caráter preventivo e buscou preservar a estabilidade operacional do sistema elétrico.",
        ],
      },
      {
        heading: "O Brasil quase teve um apagão?",
        paragraphs: [
          "Não exatamente.",
          "O problema não foi falta de energia, mas sim excesso de geração em relação ao consumo naquele momento.",
          "Em sistemas elétricos modernos, tanto a falta quanto o excesso de geração podem provocar instabilidades na frequência da rede.",
          "Por isso o operador realiza cortes temporários de geração para manter o equilíbrio entre produção e consumo.",
        ],
      },
      {
        heading: "Qual a relação com a energia solar?",
        paragraphs: [
          "A energia solar vem crescendo rapidamente no Brasil, principalmente através da geração distribuída instalada em residências, empresas e propriedades rurais.",
          "Esse crescimento é extremamente positivo para a matriz energética nacional, mas exige investimentos em infraestrutura, armazenamento e redes inteligentes para administrar períodos de grande produção.",
          "Situações semelhantes já ocorrem em diversos países com alta participação de fontes renováveis. Para entender melhor os benefícios da tecnologia, leia nosso guia sobre [como a energia solar reduz a conta de luz](/blog/como-funciona-energia-solar-economia-conta-luz).",
        ],
      },
      {
        heading: "O consumidor será afetado?",
        paragraphs: [
          "Na prática, consumidores residenciais normalmente não percebem essas operações.",
          "As ações são coordenadas pelo ONS e pelas distribuidoras para preservar a estabilidade do Sistema Interligado Nacional e evitar interrupções no fornecimento de energia.",
        ],
      },
      {
        heading: "O futuro da energia solar continua positivo",
        paragraphs: [
          "O episódio demonstra que a transição energética exige modernização constante da infraestrutura elétrica brasileira.",
          "O avanço de baterias, Smart Grids e novos mecanismos regulatórios permitirá integrar volumes ainda maiores de geração distribuída sem comprometer a segurança do sistema.",
          "A energia solar continua sendo uma das alternativas mais econômicas e sustentáveis para consumidores residenciais e empresas. Veja também [quanto custa instalar energia solar em 2026](/blog/quanto-custa-instalar-energia-solar-2026).",
        ],
      },
      {
        heading: "Faça uma simulação gratuita",
        paragraphs: [
          "Quer saber quanto você pode economizar instalando energia solar?",
          "Utilize gratuitamente o [simulador do CalculaSolar](/simulador) para estimar geração, economia anual, payback e dimensionamento ideal do seu sistema fotovoltaico. Você também pode começar pela [página inicial](/) ou aprender [como calcular quantos painéis solares](/blog/como-calcular-quantos-paineis-solares) você precisa.",
        ],
      },
    ],
  },
  {
    slug: "energia-solar-vale-a-pena-2026",
    title: "Energia solar vale a pena em 2026?",
    seoTitle: "Energia Solar Vale a Pena em 2026? Simule Economia",
    description:
      "Descubra se energia solar vale a pena em 2026: payback, economia na conta e preço. Simule grátis o retorno do investimento na sua cidade hoje.",
    keywords: [
      "energia solar vale a pena",
      "energia solar 2026",
      "painéis solares",
      "economia conta de luz",
      "investimento solar",
    ],
    category: "guia",
    canonicalSlug: "vale-a-pena-energia-solar-2026",
    interactiveSuite: "economia-solar",
    sections: [
      {
        paragraphs: [
          "Sim — em muitos casos residenciais a energia solar ainda vale a pena em 2026, sobretudo com consumo relevante e tarifa elevada. O retorno depende da cidade, do consumo e do custo do sistema.",
          "Para o guia completo (custos estimados, payback, Lei 14.300, quando faz ou não sentido e simulador), leia: [vale a pena instalar energia solar em 2026?](/blog/vale-a-pena-energia-solar-2026).",
        ],
      },
      {
        heading: "Estimativa rápida",
        paragraphs: [
          "No CalculaSolar, faixas publicadas apontam sistemas residenciais de pequeno e médio porte em torno de R$ 8.000 a R$ 25.000 e payback ilustrativo de cerca de 3 a 6 anos — sempre como estimativa.",
          "Use o [simulador](/simulador) ou o [guia completo sobre se vale a pena em 2026](/blog/vale-a-pena-energia-solar-2026) para aprofundar.",
        ],
      },
    ],
  },
  {
    slug: "quanto-gera-placa-solar-550w",
    title: "Quanto gera uma placa solar de 550W?",
    seoTitle: "Quanto Gera Placa Solar 550W? kWh por Mês Atualizado",
    description:
      "Saiba quanto gera uma placa solar de 550W por dia e por mês no Brasil. Veja exemplos práticos e calcule a produção na sua cidade gratuitamente.",
    keywords: [
      "placa solar 550W",
      "geração painel solar",
      "kWh painel fotovoltaico",
      "módulo 550 watts",
    ],
    category: "equipamento",
    canonicalSlug: "quantos-kwh-gera-uma-placa-solar-de-550w-por-mes",
    interactiveSuite: "placa-550w-satelite",
    sections: [
      {
        paragraphs: [
          `Uma placa solar de 550W, no motor do CalculaSolar, gera cerca de ${formatInteger(painel550.geracaoPainel)} kWh por mês em Goiânia-GO (orientação Norte). O valor muda por cidade conforme o GHI.`,
          "Para a resposta completa — tabela dinâmica por cidade, comparador de módulos, simulador rápido e calculadora embutida — consulte o guia principal: [quantos kWh gera uma placa solar de 550W por mês](/blog/quantos-kwh-gera-uma-placa-solar-de-550w-por-mes).",
        ],
      },
      {
        heading: "Geração mensal no Brasil",
        paragraphs: [
          "Não use faixas genéricas copiadas de outras cidades. A produção mensal deve ser calculada com irradiação local, inclinação e Performance Ratio — exatamente o que o simulador do CalculaSolar faz.",
          "Abra o guia principal para ver exemplos em Salvador, Curitiba, Brasília e Porto Alegre gerados automaticamente.",
        ],
      },
      {
        heading: "Conclusão",
        paragraphs: [
          "A placa de 550W continua sendo uma das mais usadas em projetos residenciais. Para saber quanto ela gera na sua cidade, use o [cálculo completo e interativo](/blog/quantos-kwh-gera-uma-placa-solar-de-550w-por-mes) ou o [simulador](/simulador).",
        ],
      },
    ],
  },
  {
    slug: "diferenca-kwh-kwp",
    title: "Diferença entre kWh e kWp: o que cada um significa na energia solar",
    seoTitle: "Diferença entre kWh e kWp | Calcule Energia Solar Já",
    description:
      "Entenda a diferença entre kWh e kWp em energia solar de forma simples e descubra como calcular geração, consumo e o tamanho do sistema agora.",
    keywords: [
      "kWh kWp diferença",
      "quilowatt hora",
      "quilowatt pico",
      "energia solar",
      "dimensionamento fotovoltaico",
    ],
    category: "guia",
    faq: [
      {
        question: "Qual a diferença entre kWh e kWp?",
        answer:
          "kWp é a potência máxima do sistema (capacidade). kWh é a energia gerada ou consumida ao longo do tempo — o que aparece na conta de luz.",
      },
      {
        question: "Um sistema de 5 kWp gera quantos kWh?",
        answer: `Depende da cidade. Em Goiânia-GO, a referência do CalculaSolar para 5 kWp aponta cerca de ${sistema5.fmt.geracaoMensal}. Use o simulador com sua localização para um número personalizado.`,
      },
      {
        question: "Preciso saber kWh ou kWp para simular?",
        answer:
          "Para dimensionar, informe o consumo mensal em kWh (da conta). O simulador estima a potência em kWp e a geração correspondente.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "Uma das dúvidas mais comuns em energia solar é a diferença entre kWh e kWp. Confundir os dois termos atrapalha o dimensionamento e a leitura de propostas comerciais.",
          "Em resumo: kWp descreve o tamanho (potência) do sistema; kWh descreve a energia que ele produz ou que você consome.",
        ],
      },
      {
        heading: "O que é kWh?",
        paragraphs: [
          "kWh (quilowatt-hora) representa o consumo ou a geração de energia ao longo do tempo. É a unidade que aparece na sua conta de luz e nos medidores.",
          "Exemplo prático: se um ar-condicionado consome 100 kWh em um mês, esse é o volume de energia faturado — independentemente da potência instantânea do aparelho.",
        ],
      },
      {
        heading: "O que é kWp?",
        paragraphs: [
          "kWp (quilowatt-pico) representa a potência máxima que um sistema fotovoltaico pode gerar em condições de teste padronizadas (STC).",
          "Um sistema de 5 kWp, por exemplo, é composto por vários módulos cuja potência nominal soma cerca de 5.000 W — tipicamente cerca de 9 placas de 550W.",
        ],
      },
      {
        heading: "Capacidade vs. energia produzida",
        paragraphs: [
          "Em outras palavras, kWp é a capacidade do sistema, enquanto kWh é a energia realmente consumida ou produzida.",
          `Exemplo com o motor do CalculaSolar: em Goiânia-GO, um sistema de referência de 5 kWp gera em média ${sistema5.fmt.geracaoMensal} (${sistema5.fmt.geracaoAnual}), com economia anual estimada de ${sistema5.fmt.economiaAnual}. Em cidades com GHI diferente, esses kWh mudam — a potência em kWp permanece a mesma.`,
          "Por isso propostas que só citam kWp sem estimar kWh na sua cidade são incompletas.",
        ],
      },
      {
        heading: "Como usar isso no seu projeto",
        paragraphs: [
          "1. Pegue o consumo médio mensal em kWh na conta de luz.",
          "2. Use o [simulador](/simulador) para estimar a potência em kWp necessária e a geração esperada.",
          "3. Compare com guias como [quanto gera um sistema de 5 kWp](/blog/quanto-gera-um-sistema-de-5-kwp) e [como calcular quantos painéis solares](/blog/como-calcular-quantos-paineis-solares).",
        ],
      },
      {
        heading: "Conclusão",
        paragraphs: [
          "Entender a diferença entre kWh e kWp é essencial para dimensionar corretamente um sistema solar e avaliar se o investimento faz sentido.",
          "Quando tiver o consumo em mãos, [simule grátis](/simulador) ou leia se [energia solar vale a pena em 2026](/blog/vale-a-pena-energia-solar-2026).",
        ],
      },
    ],
  },
  {
    slug: "como-funciona-energia-solar-economia-conta-luz",
    title: "Como funciona a energia solar e quanto você pode economizar na conta de luz",
    seoTitle: "Como Funciona Energia Solar | Economia na Conta 2026",
    description:
      "Veja como a energia solar funciona e quanto você pode economizar na conta de luz. Descubra créditos, geração e simule seu sistema gratuitamente.",
    keywords: [
      "energia solar",
      "economia conta de luz",
      "fotovoltaico",
      "créditos energéticos",
    ],
    category: "guia",
    sections: [
      {
        paragraphs: [
          "A energia solar fotovoltaica funciona a partir da conversão da luz do sol em eletricidade por meio de módulos solares instalados no telhado ou em áreas abertas. Esses módulos captam a radiação solar e a transformam em energia elétrica utilizável em residências, comércios e indústrias.",
          "Para ver o impacto na sua conta, use o [simulador](/simulador) ou páginas locais como [energia solar em Porto Alegre](/energia-solar-em/porto-alegre-rs).",
        ],
      },
      {
        heading: "Economia na conta de luz",
        paragraphs: [
          "No Brasil, um dos principais atrativos da energia solar é a redução significativa na conta de luz. Em muitos casos, é possível reduzir até 90% do valor mensal da fatura, dependendo do consumo e do dimensionamento do sistema.",
          "Veja também [se vale a pena energia solar em 2026](/blog/vale-a-pena-energia-solar-2026) e [quanto custa instalar](/blog/quanto-custa-instalar-energia-solar-2026).",
        ],
      },
      {
        heading: "Créditos energéticos",
        paragraphs: [
          "O sistema é conectado à rede elétrica, permitindo que o excedente de energia seja injetado na rede e convertido em créditos energéticos. Esses créditos podem ser usados para abater o consumo em meses seguintes.",
        ],
      },
      {
        heading: "Sustentabilidade",
        paragraphs: [
          "Além da economia, a energia solar também contribui para a sustentabilidade, reduzindo a emissão de gases poluentes e diminuindo a dependência de fontes não renováveis.",
        ],
      },
    ],
  },
  {
    slug: "quanto-custa-instalar-energia-solar-2026",
    title: "Quanto custa instalar energia solar em casa em 2026?",
    seoTitle: "Quanto Custa Energia Solar em 2026? Preço e Economia",
    description:
      "Descubra quanto custa instalar energia solar em 2026, faixas de preço por kWp e como simular gratuitamente o investimento na sua casa agora.",
    keywords: [
      "custo energia solar",
      "preço painéis solares 2026",
      "sistema fotovoltaico residencial",
      "payback solar",
    ],
    category: "guia",
    faq: [
      {
        question: "Quanto custa instalar energia solar em casa em 2026?",
        answer:
          "Sistemas residenciais no Brasil costumam variar entre cerca de R$ 8.000 e R$ 25.000 para residências de pequeno e médio porte, conforme consumo, região e equipamentos. O valor exato depende do dimensionamento — simule no CalculaSolar.",
      },
      {
        question: "O que mais influencia o preço da energia solar?",
        answer:
          "A quantidade de módulos necessária para o consumo mensal, além de inversores, estrutura de fixação e mão de obra. Cidade e tarifa local também afetam o retorno financeiro.",
      },
      {
        question: "Em quanto tempo o investimento se paga?",
        answer:
          "O sistema costuma se pagar em cerca de 3 a 6 anos, conforme tarifa e perfil de consumo. Depois disso, a geração tende a reduzir fortemente a conta por décadas.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "O custo de um sistema de energia solar residencial varia de acordo com o consumo de energia, a região e o tipo de equipamento utilizado. Em média, sistemas residenciais no Brasil podem variar entre R$ 8.000 e R$ 25.000 para residências de pequeno e médio porte.",
          "Para uma estimativa alinhada ao seu consumo, use a [calculadora solar grátis](/simulador) ou veja o potencial local em páginas como [energia solar em Fortaleza](/energia-solar-em/fortaleza-ce), [energia solar em Manaus](/energia-solar-em/manaus-am) e [energia solar em Campinas](/energia-solar-em/campinas-sp).",
        ],
      },
      {
        heading: "Faixas de custo por kWp usadas no CalculaSolar",
        paragraphs: [
          "O simulador estima o investimento com faixas de custo por kWp alinhadas a médias de mercado brasileiras (valores ilustrativos, não orçamento comercial):",
          "• Até 3 kWp: cerca de R$ 4.800 por kWp.",
          "• De 4 a 8 kWp: cerca de R$ 4.200 por kWp.",
          "• Acima de 8 kWp: cerca de R$ 3.700 por kWp.",
          `Exemplo: um sistema de 5 kWp na faixa intermediária fica na ordem de R$ 21.000 de investimento estimado. Em Goiânia-GO, a referência interna de geração para 5 kWp é ${sistema5.fmt.geracaoMensal}, com economia anual estimada de ${sistema5.fmt.economiaAnual} — números do motor do site, sujeitos a telhado, sombreamento e tarifa real.`,
        ],
      },
      {
        heading: "Fatores que influenciam o custo",
        paragraphs: [
          "O principal fator que determina o custo é a quantidade de módulos fotovoltaicos necessários para suprir o consumo mensal da residência. Outros fatores incluem inversores, estrutura de fixação e mão de obra especializada.",
          "Se a dúvida é dimensionamento, leia [como calcular quantos painéis solares](/blog/como-calcular-quantos-paineis-solares) e [se vale a pena energia solar em 2026](/blog/vale-a-pena-energia-solar-2026).",
        ],
      },
      {
        heading: "Retorno do investimento",
        paragraphs: [
          "Apesar do investimento inicial, o sistema costuma se pagar em um período de 3 a 6 anos, dependendo da tarifa de energia local e do perfil de consumo.",
          "O payback exibido no [simulador](/simulador) é ilustrativo: compare sempre com orçamentos locais e confira as premissas na [metodologia](/metodologia).",
        ],
      },
      {
        heading: "Vida útil do sistema",
        paragraphs: [
          "Após o retorno do investimento, a energia gerada passa a representar praticamente custo zero por muitos anos. Fabricantes tipicamente oferecem garantias longas de desempenho; a vida útil prática costuma se estender por décadas com manutenção mínima.",
        ],
      },
      {
        heading: "Próximo passo",
        paragraphs: [
          "Para sair da faixa genérica e ver potência, geração e economia com a sua cidade, use a [calculadora solar grátis](/simulador). Se ainda está decidindo se faz sentido, leia o hub [energia solar vale a pena em 2026](/blog/vale-a-pena-energia-solar-2026).",
        ],
      },
    ],
  },
  {
    slug: "como-calcular-quantos-paineis-solares",
    title: "Como calcular quantos painéis solares você precisa para sua casa",
    seoTitle: "Quantas Placas Solares Preciso? Calcule Grátis 2026",
    description:
      "Aprenda a calcular quantos painéis solares sua casa precisa. Veja a fórmula, exemplos práticos e simule o dimensionamento gratuito agora mesmo.",
    keywords: [
      "quantos painéis solares",
      "dimensionamento fotovoltaico",
      "cálculo energia solar",
      "simulador solar",
    ],
    category: "guia",
    faq: [
      {
        question: "Como calcular quantos painéis solares minha casa precisa?",
        answer:
          "Converta o consumo mensal em consumo diário e divida pela geração estimada de cada painel (potência × horas de sol pleno × eficiência do sistema). O simulador do CalculaSolar faz esse cálculo com irradiação da sua cidade.",
      },
      {
        question: "Quais dados preciso para o dimensionamento?",
        answer:
          "Consumo médio mensal em kWh, potência dos módulos, irradiação (GHI/HSP) da cidade e perdas do sistema (performance ratio). Orientação e inclinação do telhado também importam.",
      },
      {
        question: "Posso calcular online de forma gratuita?",
        answer:
          "Sim. No CalculaSolar você informa cidade e consumo e obtém quantidade de módulos, geração e economia estimada, sem cadastro.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "O cálculo da quantidade de painéis solares depende do consumo médio mensal de energia, da potência dos módulos fotovoltaicos e da irradiação solar da região onde o sistema será instalado.",
          "Comece pela [calculadora solar grátis](/simulador) ou veja o potencial da sua cidade, por exemplo em [energia solar em Fortaleza](/energia-solar-em/fortaleza-ce), [energia solar em Manaus](/energia-solar-em/manaus-am) e [energia solar em Brasília](/energia-solar-em/brasilia-df).",
        ],
      },
      {
        heading: "Passo a passo do dimensionamento",
        paragraphs: [
          "De forma simplificada, o primeiro passo é converter o consumo mensal em consumo diário. Em seguida, estima-se a geração diária de energia de cada painel com base na sua potência nominal, nas horas de sol pleno (HSP) da região e na eficiência média do sistema, que considera perdas por inversor, temperatura, cabos e outros fatores.",
          "Na prática, a geração de energia não depende apenas da potência do módulo, mas também das condições climáticas locais e da eficiência global do sistema, que geralmente varia entre 75% e 85%.",
        ],
      },
      {
        heading: "Fórmula simplificada",
        paragraphs: [
          "Consumo diário ÷ (Potência do painel × Horas de sol pleno × eficiência do sistema) = quantidade de módulos necessários",
          "Exemplo ilustrativo: consumo de 300 kWh/mês ≈ 10 kWh/dia. Com painéis de 0,55 kWp, HSP efetivo de 4,5 h/dia e eficiência (PR) de 0,80, a conta aponta para cerca de 5 módulos — na prática o [simulador](/simulador) aplica irradiação e perdas da sua cidade e arredonda para um sistema coerente.",
        ],
      },
      {
        heading: "Fatores fundamentais",
        paragraphs: [
          "Por isso, dois fatores são fundamentais no dimensionamento: o consumo energético da residência e as condições solares da região onde o sistema será instalado.",
          "Se você usa módulos de 550W, veja também [quantos kWh gera uma placa solar de 550W por mês](/blog/quantos-kwh-gera-uma-placa-solar-de-550w-por-mes). Para entender unidades, leia a [diferença entre kWh e kWp](/blog/diferenca-kwh-kwp).",
        ],
      },
      {
        heading: "Simulação online",
        paragraphs: [
          "Ferramentas online de simulação tornam esse processo mais preciso ao considerar automaticamente variáveis como localização geográfica, irradiação solar média e perdas do sistema, facilitando o dimensionamento correto do sistema fotovoltaico. Detalhes das premissas estão na página de [metodologia](/metodologia).",
          "Quando tiver o consumo médio da conta, [abra a calculadora solar](/simulador) para dimensionar o cenário inicial e compare o resultado com o guia [quanto custa instalar energia solar em 2026](/blog/quanto-custa-instalar-energia-solar-2026).",
        ],
      },
    ],
  },
  {
    slug: "quanto-gera-um-painel-de-550w",
    title: "Quanto gera um painel de 550W?",
    seoTitle: "Painel Solar 550W: Quantos kWh por Mês? Descubra Já",
    description:
      "Veja quantos kWh um painel solar de 550W gera por mês com dados reais. Compare a produção e simule energia solar na sua cidade gratuitamente.",
    keywords: ["painel 550W", "geração solar", "módulo fotovoltaico", "kWh"],
    category: "equipamento",
    canonicalSlug: "quantos-kwh-gera-uma-placa-solar-de-550w-por-mes",
    interactiveSuite: "placa-550w-satelite",
    sections: [
      {
        paragraphs: [
          `Um módulo ${painel550.modulo.fabricante} ${painel550.modulo.modelo} (${painel550.modulo.potenciaW} W), em condições típicas de Goiânia-GO com telhado ao Norte, gera aproximadamente ${formatInteger(painel550.geracaoPainel)} kWh por mês.`,
          "Para tabelas por cidade, comparador de potências e calculadora embutida, veja o guia canônico: [quantos kWh gera uma placa solar de 550W por mês](/blog/quantos-kwh-gera-uma-placa-solar-de-550w-por-mes).",
        ],
      },
      {
        heading: "Fatores que influenciam",
        paragraphs: [
          "Orientação do telhado: Norte é a mais eficiente no Brasil.",
          "Inclinação: próxima à latitude local maximiza a captura.",
          "Localização: o potencial solar varia significativamente entre regiões — por isso o CalculaSolar calcula cidade a cidade.",
        ],
      },
    ],
  },
  {
    slug: "quanto-gera-um-sistema-de-5-kwp",
    title: "Quanto gera um sistema de 5 kWp? Geração, economia e quantas placas",
    seoTitle: "Quanto Gera um Sistema de 5 kWp? Geração Mensal kWh",
    description:
      "Descubra quanto gera um sistema solar de 5 kWp por mês e por ano. Veja a economia estimada e simule agora o tamanho ideal para sua residência.",
    keywords: ["5 kWp", "geração solar", "sistema fotovoltaico", "economia"],
    category: "guia",
    faq: [
      {
        question: "Quanto gera um sistema de 5 kWp por mês?",
        answer: `Em Goiânia-GO, a referência do CalculaSolar para 5 kWp é cerca de ${sistema5.fmt.geracaoMensal}. O valor muda com a irradiação da cidade, orientação e sombreamento.`,
      },
      {
        question: "Quantas placas tem um sistema de 5 kWp?",
        answer:
          "Com módulos de 550W, cerca de 9 placas (5.000 W ÷ 550 W). Potências diferentes alteram a quantidade.",
      },
      {
        question: "5 kWp é o tamanho certo para minha casa?",
        answer:
          "Depende do consumo mensal em kWh. Use o simulador com a sua cidade e a média da conta de luz para ver a potência sugerida.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "Um sistema de 5 kWp é uma referência comum para residências de consumo médio no Brasil. Serve como ponto de partida para comparar geração e economia — mas o tamanho ideal sempre depende do seu kWh mensal e da cidade.",
          `No motor do CalculaSolar, em Goiânia-GO com telhado ao Norte, 5 kWp gera em média ${sistema5.fmt.geracaoMensal} (${sistema5.fmt.geracaoAnual}), com economia anual estimada de ${sistema5.fmt.economiaAnual} na tarifa de referência da região.`,
        ],
      },
      {
        heading: "O que significa 5 kWp na prática",
        paragraphs: [
          "5 kWp é a potência pico do conjunto de módulos — não a energia mensal em kWh. Para a diferença entre as unidades, veja [kWh vs kWp](/blog/diferenca-kwh-kwp).",
          "Com placas de 550W, um sistema de 5 kWp costuma ter cerca de 9 módulos. Cada placa, na mesma referência de Goiânia-GO, gera aproximadamente " +
            `${sistema5.fmt.geracaoPainel550Mensal} — detalhe no guia da [placa solar 550W](/blog/quantos-kwh-gera-uma-placa-solar-de-550w-por-mes).`,
        ],
      },
      {
        heading: "Geração e economia de referência",
        paragraphs: [
          `• Geração mensal estimada (Goiânia-GO): ${sistema5.fmt.geracaoMensal}.`,
          `• Geração anual estimada: ${sistema5.fmt.geracaoAnual}.`,
          `• Economia anual estimada: ${sistema5.fmt.economiaAnual}.`,
          "Esses números são estimativas do simulador/preview municipal do site, não garantia de resultado no seu telhado. Inclinação, orientação, sombreamento e tarifa real alteram o retorno.",
          "Se a dúvida principal é o valor em reais na fatura, leia [quanto economiza 5 kWp de energia solar por mês](/blog/quanto-economiza-5-kwp-energia-solar).",
        ],
      },
      {
        heading: "5 kWp atende qual consumo?",
        paragraphs: [
          "Como regra prática, a geração mensal estimada precisa ficar próxima do consumo médio da conta (em kWh). Se a casa consome bem acima da geração de 5 kWp na sua cidade, o sistema precisará ser maior; se consome bem menos, pode sobrar potência.",
          "O caminho correto é informar o consumo no [simulador](/simulador) e deixar o dimensionamento sugerir a potência — 5 kWp é só um exemplo de referência.",
        ],
      },
      {
        heading: "Como calcular para sua cidade",
        paragraphs: [
          "Cada município possui potencial solar diferente. Use o [simulador CalculaSolar](/simulador) informando sua cidade para obter números personalizados.",
          "Compare também páginas locais como [energia solar em Salvador](/energia-solar-em/salvador-ba) e [energia solar em Campinas](/energia-solar-em/campinas-sp). Para preço e payback, veja [quanto custa instalar energia solar em 2026](/blog/quanto-custa-instalar-energia-solar-2026) e [se vale a pena](/blog/vale-a-pena-energia-solar-2026).",
        ],
      },
    ],
  },
  {
    slug: "quanto-economiza-5-kwp-energia-solar",
    title: "Quanto economiza 5 kWp de energia solar por mês?",
    seoTitle: "Quanto Economiza 5 kWp de Energia Solar por Mês?",
    description:
      "Veja quanto 5 kWp de energia solar pode economizar por mês na conta de luz, com exemplos do CalculaSolar e fatores que mudam o valor. Simule grátis.",
    keywords: [
      "quanto economiza 5 kWp",
      "economia 5 kWp por mês",
      "5 kWp",
      "economia conta de luz",
      "sistema fotovoltaico 5 kWp",
    ],
    category: "guia",
    publishedAt: "2026-08-18",
    interactiveSuite: "economia-solar",
    summary: [
      "Não existe uma economia mensal única de 5 kWp para o Brasil inteiro: geração e tarifa mudam com a cidade.",
      "No CalculaSolar, a economia de referência de 5 kWp vem da geração média vezes a tarifa da UF — são estimativas, não garantia de fatura.",
      "O simulador completo ainda considera o custo de disponibilidade da ligação, então o valor na conta pode ser menor do que a conta simples geração × tarifa.",
      "Para um número alinhado ao seu kWh mensal, informe cidade e consumo no simulador gratuito.",
    ],
    faq: [
      {
        question: "Quanto gera um sistema de 5 kWp por mês?",
        answer: `Depende da cidade. Em Goiânia-GO, a referência do CalculaSolar para 5 kWp é cerca de ${sistema5.fmt.geracaoMensal}. Em Campinas-SP, cerca de ${sistema5Campinas.fmt.geracaoMensal}; em Salvador-BA, cerca de ${sistema5Salvador.fmt.geracaoMensal}. Use o simulador com a sua localização.`,
      },
      {
        question: "Quanto economiza 5 kWp de energia solar?",
        answer: `Também depende da geração e da tarifa. Na referência municipal do CalculaSolar, 5 kWp em Goiânia-GO aponta cerca de ${sistema5.economiaMensal} por mês (${sistema5.fmt.economiaAnual} ao ano). Campinas-SP fica em torno de ${sistema5Campinas.economiaMensal}/mês e Salvador-BA, ${sistema5Salvador.economiaMensal}/mês. São estimativas, não valor de fatura.`,
      },
      {
        question: "5 kWp é suficiente para uma casa?",
        answer: `Só se a geração estimada na sua cidade ficar próxima do consumo da conta. Em Goiânia-GO, 5 kWp gera em média ${sistema5.fmt.geracaoMensal} — casas bem acima disso tendem a precisar de mais potência; casas bem abaixo podem ficar superdimensionadas.`,
      },
      {
        question: "Quantas placas são necessárias para 5 kWp?",
        answer:
          "Com módulos de 550W, cerca de 9 placas (5.000 W ÷ 550 W). Módulos de outra potência alteram a quantidade; a potência pico do sistema é que permanece em 5 kWp.",
      },
      {
        question: "A geração de 5 kWp é igual em todas as cidades?",
        answer: `Não. A potência em kWp é a mesma, mas os kWh mudam com irradiação, HSP efetivo, orientação, inclinação e perdas. Por isso a economia em reais também muda — compare Goiânia-GO (${sistema5.fmt.geracaoMensal}) com Campinas-SP (${sistema5Campinas.fmt.geracaoMensal}) e Salvador-BA (${sistema5Salvador.fmt.geracaoMensal}).`,
      },
    ],
    sections: [
      {
        paragraphs: [
          `Não existe um valor único de quanto economiza 5 kWp de energia solar por mês no Brasil. A economia acompanha a energia gerada e a tarifa local — e a geração de um mesmo 5 kWp muda de cidade para cidade.`,
          `Na referência interna do CalculaSolar (sistema de 5 kWp, telhado ao Norte, preview municipal), Goiânia-GO aponta cerca de ${sistema5.fmt.geracaoMensal} e economia da ordem de ${sistema5.economiaMensal} por mês (${sistema5.fmt.economiaAnual} ao ano) na tarifa de referência de Goiás. Campinas-SP e Salvador-BA, com irradiação e tarifa diferentes, não repetem esse número.`,
          `Esses valores são estimativas educativas do motor do site, não uma promessa de fatura. O simulador completo ainda desconta o custo de disponibilidade da ligação. Para o seu caso, o caminho mais confiável é [calcular a economia solar gratuitamente](/simulador) com cidade e consumo. A geração em kWh está detalhada em [quanto gera um sistema de 5 kWp](/blog/quanto-gera-um-sistema-de-5-kwp); as premissas, na [metodologia](/metodologia).`,
        ],
      },
      {
        heading: "Quanto gera um sistema de 5 kWp?",
        paragraphs: [
          "5 kWp é a potência pico do conjunto de módulos — a capacidade em condições padronizadas de teste — e não a energia que aparece na conta. Energia é kWh; potência é kWp. A diferença está no guia [kWh × kWp](/blog/diferenca-kwh-kwp).",
          `Com placas de 550W, 5 kWp costuma equivaler a cerca de 9 módulos. Cada placa, na referência de Goiânia-GO, gera aproximadamente ${sistema5.fmt.geracaoPainel550Mensal}; o detalhamento está em [quantos kWh gera uma placa solar de 550W por mês](/blog/quantos-kwh-gera-uma-placa-solar-de-550w-por-mes).`,
          `No preview municipal do CalculaSolar, a geração média mensal de 5 kWp é estimada como potência × 30 dias × HSP efetivo × performance ratio (${prPercent}%). O HSP efetivo parte do GHI da cidade e da transposição para o plano do telhado (orientação Norte e inclinação de referência). Perdas de inversor, cabeamento, sujeira e temperatura entram nesse PR. Meses de chuva ou de céu mais aberto fazem a geração real oscilar em torno dessa média.`,
          `Exemplos do mesmo motor: Goiânia-GO, ${sistema5.fmt.geracaoMensal} (GHI ${sistema5.fmt.ghi}, HSP efetivo ${sistema5.fmt.hsp}); Campinas-SP, ${sistema5Campinas.fmt.geracaoMensal}; Salvador-BA, ${sistema5Salvador.fmt.geracaoMensal}. Orientação ruim, sombreamento ou inclinação distante da ideal reduzem esses kWh.`,
        ],
      },
      {
        heading: "Quanto 5 kWp pode economizar por mês?",
        paragraphs: [
          "A cadeia é direta: geração estimada → energia que deixa de ser comprada da rede ou que vira crédito de compensação → tarifa em R$/kWh → economia em reais. Sem geração, não há economia; tarifa mais alta aumenta o valor em reais da mesma quantidade de kWh.",
          `No preview usado nas páginas municipais, a economia anual de 5 kWp é geração anual × tarifa de referência da UF. A conta mensal equivalente é essa economia anual dividida por 12. Em Goiânia-GO, isso resulta em cerca de ${sistema5.economiaMensal}/mês, com tarifa de referência ${sistema5.tarifaKwh}. Em Campinas-SP, ${sistema5Campinas.economiaMensal}/mês (${sistema5Campinas.tarifaKwh}). Em Salvador-BA, ${sistema5Salvador.economiaMensal}/mês (${sistema5Salvador.tarifaKwh}).`,
          "O simulador completo do site não para nessa conta. Ele estima a fatura com e sem o sistema e considera o custo de disponibilidade da ligação elétrica — por isso a economia na tela do simulador pode ser menor do que geração × tarifa. Sombreamento, telhado fora do Norte e tarifa real da fatura também afastam o resultado da referência.",
          "Nenhum desses exemplos é garantia de desconto na sua conta. São recortes do mesmo banco e das mesmas premissas do CalculaSolar, úteis para comparar cidades — não para fechar orçamento.",
        ],
      },
      {
        heading: "Por que a economia muda de uma cidade para outra?",
        paragraphs: [
          "Irradiação: o GHI e o HSP efetivo definem quantos kWh o mesmo 5 kWp produz. Mais sol no plano do módulo, mais energia a compensar.",
          `Tarifa: a referência do projeto varia por UF. Goiás usa ${sistema5.tarifaKwh}, São Paulo ${sistema5Campinas.tarifaKwh} e Bahia ${sistema5Salvador.tarifaKwh} no banco interno — por isso a mesma geração não vale o mesmo em reais.`,
          "Orientação e inclinação: o preview assume telhado ao Norte e inclinação de referência. Leste, oeste ou sul, e telhados muito planos ou muito inclinados, mudam o HSP efetivo.",
          `Perdas: o performance ratio de ${prPercent}% já está na geração de referência. Sujeira extra, sombreamento ou inversor mal dimensionado puxam o resultado para baixo.`,
          "Consumo: se a casa consome menos do que o sistema gera, parte da energia vira crédito; se consome mais, continua comprando kWh da rede. A economia em reais acompanha o que de fato é compensado, não um 5 kWp “genérico”.",
          "Compensação: no Brasil a geração injetada na rede vira crédito na fatura, com regras da geração distribuída. O mecanismo está em [como a energia solar reduz a conta de luz](/blog/como-funciona-energia-solar-economia-conta-luz); o enquadramento do seu projeto deve ser confirmado com o instalador, não com este texto.",
        ],
      },
      {
        heading: "5 kWp é suficiente para qual consumo?",
        paragraphs: [
          `A regra prática do próprio site é aproximar a geração mensal estimada do consumo médio da conta. Em Goiânia-GO, 5 kWp gera cerca de ${sistema5.fmt.geracaoMensal}: imóveis com consumo bem acima disso tendem a precisar de mais kWp; imóveis bem abaixo podem não justificar 5 kWp. Em Campinas-SP a geração de referência é ${sistema5Campinas.fmt.geracaoMensal}; em Salvador-BA, ${sistema5Salvador.fmt.geracaoMensal} — o “tamanho certo” muda com a cidade.`,
          "Por isso 5 kWp não é um pacote residencial universal. O dimensionamento correto parte do kWh da fatura, não do inverso. O passo a passo está em [como calcular quantos painéis solares](/blog/como-calcular-quantos-paineis-solares); o atalho é informar o consumo no [simulador](/simulador).",
        ],
      },
      {
        heading: "5 kWp vale a pena?",
        paragraphs: [
          "Não automaticamente. Vale a pena quando a economia estimada na sua tarifa e na sua irradiação se paga em um prazo aceitável, o telhado comporta os módulos e você pretende permanecer no imóvel tempo suficiente para colher o retorno.",
          "No CalculaSolar, 5 kWp cai na faixa de investimento de 4 a 8 kWp (cerca de R$ 4.200 por kWp), o que coloca o sistema na ordem de R$ 21.000 — valor ilustrativo das faixas internas, não orçamento comercial. Os textos do projeto citam payback frequentemente na faixa de cerca de 3 a 6 anos, sempre como estimativa.",
          "Faz menos sentido quando o consumo é baixo demais para a potência, o telhado é muito sombreado, a permanência no imóvel é curta ou a economia em reais não cobre o investimento no prazo que você aceita. A leitura equilibrada está em [vale a pena instalar energia solar em 2026](/blog/vale-a-pena-energia-solar-2026) e em [quanto custa instalar energia solar em 2026](/blog/quanto-custa-instalar-energia-solar-2026).",
        ],
      },
      {
        heading: "Como calcular quanto você pode economizar",
        paragraphs: [
          "Pegue a média de kWh da conta de luz, informe a cidade e as condições do telhado. O CalculaSolar usa GHI, HSP efetivo, performance ratio e tarifa de referência para estimar geração, potência e economia — as mesmas premissas descritas na [metodologia](/metodologia).",
          "Se você está comparando um kit de 5 kWp, use o simulador mesmo assim: ele pode sugerir uma potência diferente da referência de 5 kWp, o que é o resultado mais útil. Para o potencial local, veja também [energia solar em Campinas](/energia-solar-em/campinas-sp) e [energia solar em Salvador](/energia-solar-em/salvador-ba).",
          "[Calcule sua economia solar gratuitamente](/simulador) — sem cadastro, com dados da sua cidade.",
        ],
      },
      {
        heading: "Conclusão",
        paragraphs: [
          "5 kWp não gera a mesma quantidade de energia em todos os lugares, e por isso não economiza o mesmo valor em todas as contas de luz. Irradiação, tarifa, telhado, perdas e consumo mudam o resultado.",
          `Use os exemplos de Goiânia-GO, Campinas-SP e Salvador-BA só como referência do motor do CalculaSolar. O cálculo personalizado — cidade + consumo — continua sendo a estimativa mais confiável: [simule grátis](/simulador).`,
        ],
      },
      {
        heading: "Próximo passo",
        paragraphs: [
          "Se a dúvida era geração em kWh, volte a [quanto gera um sistema de 5 kWp](/blog/quanto-gera-um-sistema-de-5-kwp). Se era preço, abra [quanto custa instalar](/blog/quanto-custa-instalar-energia-solar-2026). Para ver o seu número, [calcule sua economia solar gratuitamente](/simulador).",
        ],
      },
    ],
  },
];

export function getBlogArticle(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}

export function getAllBlogSlugs(): string[] {
  return BLOG_ARTICLES.map((a) => a.slug);
}

/** Artigos ordenados por data de publicação (mais recente primeiro). */
export function getBlogArticles(): BlogArticle[] {
  return BLOG_ARTICLES.map((article, index) => ({ article, index })).sort(
    (a, b) => {
      const dateA = a.article.publishedAt;
      const dateB = b.article.publishedAt;
      if (dateA && dateB) return dateB.localeCompare(dateA);
      if (dateA) return -1;
      if (dateB) return 1;
      return a.index - b.index;
    },
  ).map(({ article }) => article);
}

/** Artigos mais recentes para a central de notícias e destaques na home. */
export function getRecentNewsArticles(limit = 12): BlogArticle[] {
  return getBlogArticles()
    .filter((article) => !article.canonicalSlug)
    .slice(0, limit);
}

function relatedArticleScore(current: BlogArticle, candidate: BlogArticle): number {
  let score = 0;
  if (current.category === candidate.category) score += 3;
  const sharedKeywords = current.keywords.filter((kw) =>
    candidate.keywords.some((c) => c.toLowerCase() === kw.toLowerCase()),
  );
  score += sharedKeywords.length * 2;
  // Diversifica o cluster: evita puxar sempre o hub 550W para guias comerciais.
  if (
    candidate.slug === "quantos-kwh-gera-uma-placa-solar-de-550w-por-mes" &&
    current.category !== "equipamento" &&
    current.category !== "solar"
  ) {
    score -= 2;
  }
  return score;
}

/** Artigos relacionados por categoria e palavras-chave (exclui satélites canônicos). */
export function getRelatedArticles(slug: string, limit = 3): BlogArticle[] {
  const current = getBlogArticle(slug);
  if (!current) return [];

  return getBlogArticles()
    .filter(
      (article) =>
        article.slug !== slug &&
        !article.canonicalSlug &&
        article.slug !== current.canonicalSlug,
    )
    .map((article) => ({ article, score: relatedArticleScore(current, article) }))
    .sort((a, b) => b.score - a.score || a.article.title.localeCompare(b.article.title, "pt-BR"))
    .slice(0, limit)
    .map(({ article }) => article);
}

type ExploreLink = { href: string; label: string };

/** Links de exploração por cluster (simulador, hubs, notícias) — sem forçar 550W em tudo. */
export function getClusterExploreLinks(slug: string): ExploreLink[] {
  const article = getBlogArticle(slug);
  const links: ExploreLink[] = [
    { href: "/simulador", label: "Calculadora solar grátis" },
  ];

  if (!article) {
    links.push({ href: "/ultimas-noticias", label: "Últimas notícias" });
    return links;
  }

  const is550Cluster =
    article.interactiveSuite === "placa-550w" ||
    article.interactiveSuite === "placa-550w-satelite" ||
    article.slug.includes("550") ||
    article.canonicalSlug === "quantos-kwh-gera-uma-placa-solar-de-550w-por-mes";

  const is5KwpCluster = article.slug.includes("5-kwp");

  if (is550Cluster) {
    links.push({
      href: "/blog/quantos-kwh-gera-uma-placa-solar-de-550w-por-mes",
      label: "Guia placa 550W",
    });
    links.push({
      href: "/blog/como-calcular-quantos-paineis-solares",
      label: "Quantas placas preciso",
    });
  } else if (is5KwpCluster) {
    links.push({
      href: "/blog/quanto-gera-um-sistema-de-5-kwp",
      label: "Quanto gera 5 kWp",
    });
    links.push({
      href: "/blog/quanto-economiza-5-kwp-energia-solar",
      label: "Quanto economiza 5 kWp",
    });
    links.push({
      href: "/blog/como-calcular-quantos-paineis-solares",
      label: "Quantas placas preciso",
    });
    links.push({
      href: "/blog/quanto-custa-instalar-energia-solar-2026",
      label: "Preço energia solar",
    });
  } else if (article.category === "economia" || article.slug.includes("custa") || article.slug.includes("vale-a-pena")) {
    links.push({
      href: "/blog/quanto-custa-instalar-energia-solar-2026",
      label: "Custo energia solar",
    });
    links.push({
      href: "/blog/vale-a-pena-energia-solar-2026",
      label: "Vale a pena?",
    });
  } else if (article.category === "noticias") {
    links.push({ href: "/ultimas-noticias", label: "Últimas notícias" });
    links.push({
      href: "/blog/como-funciona-energia-solar-economia-conta-luz",
      label: "Como funciona",
    });
  } else {
    links.push({
      href: "/blog/como-calcular-quantos-paineis-solares",
      label: "Quantas placas preciso",
    });
    links.push({
      href: "/blog/quanto-custa-instalar-energia-solar-2026",
      label: "Preço energia solar",
    });
  }

  links.push({ href: "/metodologia", label: "Metodologia" });
  return links.filter(
    (link, index, arr) =>
      !link.href.endsWith(`/${slug}`) &&
      arr.findIndex((x) => x.href === link.href) === index,
  );
}

const MUNICIPIO_LINK_POOL: { slug: string; label: string }[] = [
  { slug: "salvador-ba", label: "Energia solar em Salvador" },
  { slug: "vitoria-da-conquista-ba", label: "Energia solar em Vitória da Conquista" },
  { slug: "campinas-sp", label: "Energia solar em Campinas" },
  { slug: "sao-paulo-sp", label: "Energia solar em São Paulo" },
  { slug: "brasilia-df", label: "Energia solar em Brasília" },
  { slug: "fortaleza-ce", label: "Energia solar em Fortaleza" },
  { slug: "manaus-am", label: "Energia solar em Manaus" },
  { slug: "porto-alegre-rs", label: "Energia solar em Porto Alegre" },
  { slug: "recife-pe", label: "Energia solar em Recife" },
];

/** Municípios em destaque para cluster blog → local (rotaciona por slug do artigo). */
export function getRelatedMunicipioLinks(
  articleSlug: string,
  limit = 3,
): ExploreLink[] {
  const hash = [...articleSlug].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const start = hash % MUNICIPIO_LINK_POOL.length;
  const picked: ExploreLink[] = [];
  for (let i = 0; i < MUNICIPIO_LINK_POOL.length && picked.length < limit; i++) {
    const item = MUNICIPIO_LINK_POOL[(start + i) % MUNICIPIO_LINK_POOL.length];
    if (isMunicipioPageExcluded(item.slug)) continue;
    picked.push({
      href: `/energia-solar-em/${item.slug}`,
      label: item.label,
    });
  }
  return picked;
}

import type { Edicao } from "./types";
import retratos from "@/assets/roda-legado-retratos-limpos.png";
import giuliano from "@/assets/roda-giuliano.png";
import daniela from "@/assets/roda-daniela.png";
import luiz from "@/assets/roda-luiz.png";
import dupla from "@/assets/roda-alugueis-dupla.jpg";


export const edicoes: Edicao[] = [
  {
    titulo: "Split Payment: os impactos no caixa e na rotina das empresas",
    slug: "split-payment",
    numero: 1,
    tema: "Split Payment",
    resumo:
      "Como a nova forma de recolhimento de tributos poderá impactar o fluxo de caixa, a operação financeira e a rotina das empresas.",
    descricao:
      "Uma conversa entre a SMR Assessoria Contábil, a Dra. Daniela Marinho e aproximadamente 50 empresários sobre uma das principais mudanças trazidas pela Reforma Tributária. O encontro foi marcado por perguntas, interação e troca de experiências sobre o que muda no dia a dia das empresas.",
    dataISO: "2026-08-06T16:00:00-03:00",
    horario: "16h",
    formato: "Híbrido",
    plataforma: "Transmissão ao vivo e presencial no escritório SMR",
    status: "gravacao-disponivel",
    participantes: 50,
    imagemCapa: undefined,
    thumbnail: undefined,

    youtubeId: "5FkBCk15g54",
    statusVideo: "disponivel",
    linkInscricao: "",
    typeformAvaliacao: "",
    aprendizados: [
      {
        titulo: "Impacto no fluxo de caixa",
        descricao:
          "O Split Payment poderá alterar o momento em que parte dos tributos sai do caixa da empresa.",
      },
      {
        titulo: "Processos financeiros",
        descricao:
          "Empresas precisarão revisar sistemas, recebimentos, conciliações e rotinas administrativas.",
      },
      {
        titulo: "Preparação antecipada",
        descricao:
          "Entender as mudanças antes da implantação ajuda a reduzir riscos e decisões de última hora.",
      },
      {
        titulo: "Visão contábil e jurídica",
        descricao:
          "A integração entre contabilidade, gestão e orientação jurídica será essencial durante a transição.",
      },
    ],
    perguntasFrequentes: [
      {
        pergunta: "O que é o Split Payment?",
        resposta:
          "É uma forma de recolhimento em que parte do valor pago em uma operação é direcionada diretamente ao pagamento dos tributos, em vez de transitar integralmente pelo caixa da empresa.",
      },
      {
        pergunta: "Isso muda alguma coisa hoje na minha empresa?",
        resposta:
          "A mudança acontece de forma gradual, junto com a implantação da Reforma Tributária. O que já vale a pena fazer agora é revisar sistemas, prazos de recebimento e projeções de caixa.",
      },
      {
        pergunta: "Como a SMR pode ajudar nessa transição?",
        resposta:
          "Acompanhando as mudanças, traduzindo o que afeta a sua operação e ajustando rotinas contábeis e financeiras antes que a mudança chegue.",
      },
    ],
    materiais: [],
    convidados: ["daniela-marinho"],
    categoria: "Tributário",
    seoTitulo: "Split Payment: veja a primeira Roda de Conversa SMR",
    seoDescricao:
      "Assista à conversa da SMR com a Dra. Daniela Marinho sobre os impactos do Split Payment no caixa e na rotina das empresas.",
    publicadoEm: "2026-08-06",
  },
  {
    titulo:
      "Gestão Trabalhista Estratégica e Proteção para Empresas",
    slug: "gestao-trabalhista",
    numero: 2,
    tema: "Gestão Trabalhista Estratégica e Proteção para Empresas",
    resumo:
      "Como estruturar rotinas de gestão de pessoas que reduzem passivo trabalhista e sustentam a operação no dia a dia.",
    descricao:
      "Segunda edição da Roda de Conversa SMR, com o Dr. Leandro Jesuíno, advogado empresarial trabalhista de atuação patronal. A conversa passou por eSocial, PGR com foco em saúde mental, os limites entre contrato PJ e CLT e o que a fiscalização do trabalho tem cobrado das empresas.",
    dataISO: "2026-08-19T16:00:00-03:00",
    horario: "16h",
    formato: "Online",
    plataforma: "Transmissão ao vivo",
    status: "gravacao-disponivel",
    participantes: null,
    imagemCapa: null,
    thumbnail: null,
    youtubeId: "8NMO8BuEfGo",
    statusVideo: "disponivel",
    linkInscricao: "",
    typeformAvaliacao: "",
    aprendizados: [
      {
        titulo: "eSocial sem sustos",
        descricao:
          "Consistência das informações enviadas evita autuações e retrabalho na folha.",
      },
      {
        titulo: "PGR e saúde mental",
        descricao:
          "A avaliação de riscos psicossociais passou a ser obrigação prática das empresas.",
      },
      {
        titulo: "Contrato PJ x CLT",
        descricao:
          "Onde está a linha entre contratação legítima e reconhecimento de vínculo.",
      },
      {
        titulo: "Fiscalização do trabalho",
        descricao:
          "O que os auditores têm priorizado e como se preparar antes da visita.",
      },
    ],
    perguntasFrequentes: [],
    materiais: [],
    convidados: ["leandro-jesuino"],
    categoria: "Trabalhista",
    seoTitulo:
      "Gestão trabalhista estratégica | 2ª Roda de Conversa SMR",
    seoDescricao:
      "Segunda edição da Roda de Conversa SMR com o Dr. Leandro Jesuíno sobre eSocial, PGR, contrato PJ x CLT e fiscalização do trabalho.",
    publicadoEm: "2026-08-19",
  },
  {
    titulo:
      "As mudanças no Simples Nacional na Reforma Tributária",
    slug: "simples-nacional-reforma",
    numero: 3,
    tema: "As mudanças no Simples Nacional na Reforma Tributária",
    resumo:
      "O que muda para as empresas do Simples com a Reforma Tributária e como recalcular margens e imposto antes que o caixa sinta.",
    descricao:
      "Encontro com a Dra. Daniela Marinho sobre as novas regras que atingem as empresas optantes pelo Simples Nacional: o que muda na apuração, como recalcular margens, o que decidir ainda em 2026 e espaço aberto para perguntas.",
    dataISO: "2026-09-03T16:00:00-03:00",
    horario: "16h",
    formato: "Online",
    plataforma: "Transmissão ao vivo",
    status: "gravacao-disponivel",
    participantes: null,
    imagemCapa: null,
    thumbnail: null,
    youtubeId: "IVex-RRcP0E",
    statusVideo: "disponivel",
    linkInscricao: "",
    typeformAvaliacao: "",
    aprendizados: [
      {
        titulo: "As novas regras antes que afetem o caixa",
        descricao:
          "Entenda o que muda na tributação das empresas do Simples Nacional.",
      },
      {
        titulo: "Margens e imposto de 2026",
        descricao:
          "Como recalcular preços, margens e projeções diante do novo cenário.",
      },
      {
        titulo: "Perguntas ao vivo",
        descricao:
          "Espaço interativo para tirar dúvidas diretamente com a especialista.",
      },
    ],
    perguntasFrequentes: [],
    materiais: [],
    convidados: ["daniela-marinho"],
    categoria: "Tributário",
    seoTitulo:
      "Simples Nacional na Reforma Tributária | Roda de Conversa SMR",
    seoDescricao:
      "Encontro gratuito e online em 3 de setembro com a Dra. Daniela Marinho sobre as mudanças do Simples Nacional na Reforma Tributária.",
    publicadoEm: "2026-09-03",
  },
  {
    titulo: "Escala 6x1: quem se preparar antes paga menos",
    slug: "escala-6x1-reducao-jornada",
    numero: 4,
    tema: "Escala 6x1 e redução da jornada",
    resumo:
      "O que muda na escala, na folha e no domingo da sua empresa — e o que dá para resolver antes da promulgação.",
    descricao:
      "A PEC que acaba com a escala 6x1 já passou pela Câmara e pela CCJ do Senado. Falta uma votação. Nesta conversa, o que muda na sua escala, na sua folha e no seu domingo — e o que dá para resolver antes da promulgação.",
    dataISO: "2026-09-17T16:00:00-03:00",
    horario: "16h",
    formato: "Online",
    plataforma: "Transmissão ao vivo",
    status: "gravacao-disponivel",
    participantes: null,
    imagemCapa: null,
    thumbnail: null,
    youtubeId: "oa141COxmD0",
    statusVideo: "disponivel",
    linkInscricao: "",
    typeformAvaliacao: "",
    aprendizados: [
      { titulo: "Em que etapa a proposta está", descricao: "O que já foi aprovado, o que falta e o prazo real de adaptação." },
      { titulo: "O impacto na folha", descricao: "Efeito sobre o valor da hora, sobre a hora extra e sobre a necessidade de recompor equipe." },
      { titulo: "A segunda folga e o domingo", descricao: "O que significa “preferencialmente aos domingos” e como fica a cobertura do fim de semana." },
      { titulo: "Alternativas de jornada", descricao: "12x36, meio período e intermitente: o que continua valendo." },
      { titulo: "O risco da pejotização", descricao: "Por que trocar CLT por CNPJ é especialmente arriscado neste momento." },
      { titulo: "Passivo e prazos", descricao: "Quanto custa errar a escala e o que fazer nos próximos 30 dias." },
    ],
    perguntasFrequentes: [],
    materiais: [],
    convidados: ["leandro-jesuino"],
    categoria: "Trabalhista",
    tags: ["Escala 6x1", "Redução de jornada", "Contrato PJ x CLT", "Escalas e banco de horas"],
    seoTitulo: "Escala 6x1: quem se preparar antes paga menos | SMR",
    seoDescricao:
      "Assista à Roda de Conversa SMR sobre escala 6x1 com Dr. Leandro Jesuíno: impactos na escala, na folha e na rotina das empresas.",
    publicadoEm: "2026-09-17",
  },
  {
    titulo: "Da Empresa ao Legado: como proteger o patrimônio e preparar a sucessão familiar",
    slug: "da-empresa-ao-legado",
    numero: 5,
    tema: "Da Empresa ao Legado",
    resumo: "Como proteger o patrimônio e preparar a sucessão familiar. Planejamento hoje para dar segurança ao patrimônio e continuidade para o futuro.",
    descricao: "Roda de Conversa SMR com a advogada convidada Dra. Maria Fiorini e Sueli Rocha. Uma conversa sobre proteção patrimonial e preparação da sucessão familiar.",
    dataISO: "2026-10-01T16:00:00-03:00",
    horario: "16h",
    formato: "Online",
    plataforma: "Transmissão online",
    status: "gravacao-disponivel",
    participantes: null,
    imagemCapa: retratos,
    thumbnail: null,
    youtubeId: "WRxDBz9P53Y",
    statusVideo: "disponivel",
    linkInscricao: "",
    typeformAvaliacao: "",
    aprendizados: [
      { titulo: "Proteger o patrimônio", descricao: "Planejamento para a segurança do patrimônio." },
      { titulo: "Preparar a sucessão familiar", descricao: "Como pensar a continuidade da empresa e da família." },
      { titulo: "Planejar hoje", descricao: "Conversar agora sobre decisões que impactam o futuro." },
    ],
    perguntasFrequentes: [],
    materiais: [],
    convidados: ["maria-fiorini"],
    categoria: "Patrimônio e sucessão",
    tags: ["Proteção patrimonial", "Sucessão familiar"],
    seoTitulo: "Da Empresa ao Legado | 5ª Roda de Conversa SMR",
    seoDescricao: "Roda de Conversa SMR com a Dra. Maria Fiorini e Sueli Rocha sobre proteção patrimonial e sucessão familiar.",
    publicadoEm: "2026-10-01",
  },
  {
    titulo: "O Fim da Escala 6x1 na Prática: o que muda, quais impactos e como se preparar?",
    slug: "fim-escala-6x1-na-pratica",
    numero: 6,
    tema: "O Fim da Escala 6x1 na Prática",
    resumo: "O que muda na rotina, quais impactos chegam à folha e à operação e como preparar a sua empresa com antecedência.",
    descricao: "Roda de Conversa SMR com o Dr. Giuliano Tovo Di Ramo, advogado da área de Direito do Trabalho Empresarial. Uma conversa prática sobre o fim da escala 6x1: o que muda, quais impactos e como se preparar.",
    dataISO: "2026-10-22T16:00:00-03:00",
    horario: "16h",
    formato: "Online",
    plataforma: "Transmissão online",
    status: "gravacao-disponivel",
    participantes: null,
    imagemCapa: giuliano,
    thumbnail: null,
    youtubeId: "xFDs-0zKfF0",
    statusVideo: "disponivel",
    linkInscricao: "",
    typeformAvaliacao: "",
    aprendizados: [
      { titulo: "O que muda", descricao: "Jornada, folgas e escalas: o que a mudança representa na rotina da empresa." },
      { titulo: "Quais impactos", descricao: "Efeitos sobre folha, custos, contratos e cobertura da operação." },
      { titulo: "Como se preparar", descricao: "Os passos para revisar escalas e decidir com antecedência." },
    ],
    perguntasFrequentes: [
      { pergunta: "A participação é gratuita?", resposta: "Sim. A Roda de Conversa SMR é gratuita; basta fazer a inscrição." },
      { pergunta: "Onde acontece o encontro?", resposta: "É 100% online. Após a inscrição, você recebe as informações de acesso." },
      { pergunta: "Para quem é esta conversa?", resposta: "Para empresários, gestores e responsáveis por RH e departamento pessoal que precisam entender o impacto do fim da escala 6x1 na empresa." },
      { pergunta: "Posso fazer perguntas ao convidado?", resposta: "Sim. A Roda de Conversa tem espaço para dúvidas durante o encontro." },
      { pergunta: "Haverá gravação?", resposta: "Quando a gravação for publicada, ela ficará disponível no acervo da Roda de Conversa." },
    ],
    materiais: [],
    convidados: ["giuliano-di-ramo"],
    categoria: "Trabalhista",
    tags: ["Escala 6x1", "Jornada de trabalho", "Direito do Trabalho"],
    seoTitulo: "O Fim da Escala 6x1 na Prática | 6ª Roda de Conversa SMR",
    seoDescricao: "22 de outubro, às 16h, online e gratuito: Dr. Giuliano Di Ramo explica o que muda, os impactos e como sua empresa pode se preparar para o fim da escala 6x1.",
    publicadoEm: null,
  },
  {
    titulo: "Transações e oportunidades tributárias",
    slug: "transacoes-oportunidades-tributarias",
    numero: 7,
    tema: "Transações e oportunidades tributárias",
    resumo: "Transações internacionais, oportunidades tributárias e abertura de empresas no exterior: o que observar, quais os riscos e como agir com mais segurança.",
    descricao: "Roda de Conversa SMR com a Dra. Daniela Marinho, da Marinho Advogados Associados, sobre transações, oportunidades tributárias e abertura de empresas no exterior.",
    dataISO: "2026-11-05T16:00:00-03:00",
    horario: "16h",
    formato: "Online",
    plataforma: "Transmissão online",
    status: "realizado",
    participantes: null,
    imagemCapa: daniela,
    thumbnail: null,
    youtubeId: "",
    statusVideo: "em-preparacao",
    linkInscricao: "",
    typeformAvaliacao: "",
    aprendizados: [
      { titulo: "A estrutura tributária", descricao: "Como a operação é organizada e tributada." },
      { titulo: "Obrigações legais e fiscais", descricao: "O que precisa ser cumprido em cada etapa." },
      { titulo: "Custos, riscos e oportunidades", descricao: "O que é real na conta antes de decidir." },
    ],
    perguntasFrequentes: [
      { pergunta: "A participação é gratuita?", resposta: "Sim. A Roda de Conversa SMR é gratuita; basta fazer a inscrição." },
      { pergunta: "Onde acontece o encontro?", resposta: "É 100% online. Após a inscrição, você recebe as informações de acesso." },
      { pergunta: "Para quem é esta conversa?", resposta: "Para empresários e gestores que avaliam transações internacionais ou a abertura de uma empresa no exterior." },
      { pergunta: "Posso fazer perguntas à convidada?", resposta: "Sim. A Roda de Conversa tem espaço para dúvidas durante o encontro." },
      { pergunta: "Haverá gravação?", resposta: "Quando a gravação for publicada, ela ficará disponível no acervo da Roda de Conversa." },
    ],
    materiais: [],
    convidados: ["daniela-marinho"],
    categoria: "Tributário",
    tags: ["Transações internacionais", "Empresa no exterior", "Planejamento tributário"],
    seoTitulo: "Transações e oportunidades tributárias | 7ª Roda de Conversa SMR",
    seoDescricao: "05/11, quinta, às 16h, online e gratuito: a Dra. Daniela Marinho fala sobre transações, oportunidades tributárias e abertura de empresas no exterior.",
    publicadoEm: null,
  },
  {
    titulo: "Holdings e aluguel: o que muda com a Reforma Tributária?",
    slug: "holdings-aluguel-reforma-tributaria",
    numero: 8,
    tema: "Holdings e aluguel",
    resumo: "As holdings continuam vantajosas para o planejamento tributário e sucessório? E quais são os impactos da Reforma Tributária sobre os aluguéis?",
    descricao: "Roda de Conversa SMR com o Dr. Luiz Otávio Benedito, da Marinho Advogados, sobre holdings, aluguéis e a Reforma Tributária.",
    dataISO: "2026-11-19T15:00:00-03:00",
    horario: "15h",
    formato: "Online",
    plataforma: "Transmissão online",
    status: "gravacao-disponivel",
    participantes: null,
    imagemCapa: luiz,
    thumbnail: null,
    youtubeId: "4QsjLXWHSpA",
    statusVideo: "disponivel",
    linkInscricao: "",
    typeformAvaliacao: "",
    aprendizados: [
      { titulo: "Holdings", descricao: "Se continuam vantajosas no planejamento tributário e sucessório." },
      { titulo: "Aluguéis", descricao: "Os impactos da Reforma Tributária sobre a renda de aluguel." },
    ],
    perguntasFrequentes: [
      { pergunta: "A participação é gratuita?", resposta: "Sim. A Roda de Conversa SMR é gratuita; basta fazer a inscrição." },
      { pergunta: "Qual o horário?", resposta: "Quinta-feira, 19 de novembro, às 15h. Por causa do feriado, começaremos 1 hora mais cedo que o habitual." },
      { pergunta: "Onde acontece o encontro?", resposta: "É 100% online. Após a inscrição, você recebe as informações de acesso." },
      { pergunta: "Para quem é esta conversa?", resposta: "Para empresários e proprietários de imóveis que têm ou avaliam uma holding, ou que recebem aluguéis." },
      { pergunta: "Haverá gravação?", resposta: "Quando a gravação for publicada, ela ficará disponível no acervo da Roda de Conversa." },
    ],
    materiais: [],
    convidados: ["luiz-otavio-benedito"],
    categoria: "Tributário",
    tags: ["Holdings", "Aluguel", "Reforma Tributária"],
    seoTitulo: "Holdings e aluguel | 8ª Roda de Conversa SMR",
    seoDescricao: "19/11, quinta, às 15h, online e gratuito: o Dr. Luiz Otávio Benedito explica o que muda para holdings e aluguéis com a Reforma Tributária.",
    publicadoEm: null,
  },
  {
    titulo: "Tenho imóveis alugados! O que preciso saber e fazer em 2027?",
    slug: "imoveis-alugados-2027",
    numero: 9,
    tema: "Imóveis alugados e a Reforma Tributária",
    resumo: "Entenda os impactos da Reforma Tributária sobre os aluguéis, quais cuidados você precisa tomar e como preparar seu patrimônio para as novas regras.",
    descricao: "Roda de Conversa SMR com o Dr. Leandro Jesuíno e a anfitriã Sueli Rocha sobre os impactos da Reforma Tributária nos aluguéis e o que fazer em 2027.",
    dataISO: "2026-12-03T16:00:00-03:00",
    horario: "16h",
    formato: "Online",
    plataforma: "Transmissão online",
    status: "inscricoes-abertas",
    participantes: null,
    imagemCapa: dupla,
    thumbnail: null,
    youtubeId: "",
    statusVideo: "em-preparacao",
    linkInscricao: "",
    typeformAvaliacao: "",
    aprendizados: [
      { titulo: "Impactos nos aluguéis", descricao: "O que a Reforma Tributária muda para quem recebe aluguel." },
      { titulo: "Cuidados necessários", descricao: "O que observar antes das novas regras." },
      { titulo: "Preparar o patrimônio", descricao: "Como se organizar para 2027." },
    ],
    perguntasFrequentes: [
      { pergunta: "A participação é gratuita?", resposta: "Sim. A Roda de Conversa SMR é gratuita; basta fazer a inscrição." },
      { pergunta: "Quando e onde acontece?", resposta: "Quinta-feira, 3 de dezembro, às 16h, 100% online. Após a inscrição, você recebe as informações de acesso." },
      { pergunta: "Preciso ter empresa para participar?", resposta: "Não. A conversa é para quem possui imóveis alugados, seja como pessoa física ou por meio de uma empresa." },
      { pergunta: "Tenho só um imóvel alugado. Vale a pena?", resposta: "Sim. O encontro é para quem possui imóveis alugados e quer entender o que muda com as novas regras." },
      { pergunta: "Posso tirar minhas dúvidas?", resposta: "Sim. A Roda de Conversa tem espaço para perguntas ao Dr. Leandro durante o encontro." },
      { pergunta: "Haverá gravação?", resposta: "Quando a gravação for publicada, ela ficará disponível no acervo da Roda de Conversa." },
      { pergunta: "Posso convidar outras pessoas?", resposta: "Pode e deve. Compartilhe com quem também possui imóveis alugados; cada pessoa faz sua própria inscrição." },
    ],
    materiais: [],
    convidados: ["leandro-jesuino"],
    categoria: "Tributário",
    tags: ["Aluguel", "Imóveis", "Reforma Tributária"],
    seoTitulo: "Tenho imóveis alugados! | 9ª Roda de Conversa SMR",
    seoDescricao: "03/12, quinta, às 16h, online e gratuito: o Dr. Leandro Jesuíno explica o que muda nos aluguéis com a Reforma Tributária e o que fazer em 2027.",
    publicadoEm: null,
  },
];

// Sem horário de término divulgado: o encontro passa ao acervo no dia seguinte.
export const RODA_EVENTO_FIM_ISO = "2026-12-04T00:00:00-03:00";
const edicaoAtualSlug = "imoveis-alugados-2027";

export const rodaEventoEncerrado = (agora = Date.now()) =>
  agora >= new Date(RODA_EVENTO_FIM_ISO).getTime();

const edicoesNoMomento = (agora = Date.now()) =>
  edicoes.map((edicao) =>
    edicao.slug === edicaoAtualSlug && rodaEventoEncerrado(agora)
      ? { ...edicao, status: "realizado" as const }
      : edicao
  );

export const getEdicao = (slug: string, agora = Date.now()) =>
  edicoesNoMomento(agora).find((e) => e.slug === slug);

const statusRealizados: Edicao["status"][] = [
  "realizado",
  "gravacao-disponivel",
];

const maisRecentePrimeiro = (a: Edicao, b: Edicao) =>
  new Date(b.dataISO ?? 0).getTime() - new Date(a.dataISO ?? 0).getTime();

export const getEdicoesRealizadas = (agora = Date.now()) => edicoesNoMomento(agora)
  .filter((e) => statusRealizados.includes(e.status))
  .sort(maisRecentePrimeiro);

export const getProximasEdicoes = (agora = Date.now()) => edicoesNoMomento(agora)
  .filter((e) => !statusRealizados.includes(e.status))
  .sort((a, b) => -maisRecentePrimeiro(a, b));

export const edicoesRealizadas = getEdicoesRealizadas();
export const proximasEdicoes = getProximasEdicoes();

export const edicaoMaisRecente = edicoesRealizadas[0] ?? null;

/** Próxima edição em destaque (a mais próxima ainda por acontecer). */
export const proximaEdicao = proximasEdicoes[0] ?? null;
export const getProximaEdicao = (agora = Date.now()) =>
  getProximasEdicoes(agora)[0] ?? null;

/** Categorias presentes no acervo, para os filtros. */
export const categoriasEdicoes = Array.from(
  new Set(edicoes.map((e) => e.categoria).filter(Boolean))
);

export const rotuloStatus: Record<Edicao["status"], string> = {
  "inscricoes-abertas": "Inscrições abertas",
  "data-confirmada": "Data confirmada",
  "convidado-confirmado": "Convidado confirmado",
  "em-breve": "Em breve",
  "tema-em-votacao": "Tema em votação",
  "acontecendo-agora": "Acontecendo agora",
  realizado: "Encontro realizado",
  "gravacao-disponivel": "Gravação disponível",
};

export const formatarData = (iso: string | null, texto?: string) => {
  if (!iso) return texto ?? "Data a definir";
  return new Date(iso).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  });
};

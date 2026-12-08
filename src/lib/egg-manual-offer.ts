export interface ManualChapter {
  number: string;
  title: string;
  summary: string;
  highlights: string[];
  icon:
    | "compass"
    | "award"
    | "search"
    | "wheat"
    | "shield"
    | "clipboard"
    | "egg"
    | "refresh"
    | "leaf"
    | "coins"
    | "help"
    | "check"
    | "video";
}

export interface PainPointItem {
  title: string;
  description: string;
  icon: "home" | "wheat" | "syringe" | "calendar" | "map" | "alert";
}

export interface ConsequenceItem {
  title: string;
  description: string;
}

export interface BenefitItem {
  title: string;
  description: string;
}

export interface ObjectionItem {
  question: string;
  answer: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface VerifiedTestimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
}

export const EGG_MANUAL_OFFER = {
  title: "Manual de Criação de Galinhas Poedeiras e Produção de Ovos",
  shortTitle: "Manual de Galinhas Poedeiras",
  coverSubtitle: "Em Moçambique",
  publisher: "AgroManuais",
  market: "Moçambique",
  format: "Produto digital em PDF",
  pageCount: 62,
  chapterCount: 12,
  currentPriceMt: 197,
  currency: "MZN",
  priceLabel: "197 MT",
  checkoutUrl: "https://checkout.escalepay.com/2281193",
  metaPixelId: "1517184270443666",
  supportEmail: "manuaisdeavicultura@gmail.com",
  seoTitle: "Manual de Criação de Galinhas Poedeiras e Produção de Ovos",
  seoDescription:
    "Conheça um manual digital sobre criação de galinhas poedeiras, alimentação, instalações, vacinação, manejo e produção de ovos em Moçambique.",
} as const;

export const HERO_HIGHLIGHTS: string[] = [
  "62 páginas em formato PDF digital",
  "12 capítulos adaptados a Moçambique",
  "9 doenças comuns e calendário de vacinação",
  "Lista extra de vídeos recomendados",
];

export const PAIN_POINTS: PainPointItem[] = [
  {
    icon: "home",
    title: "Dúvidas sobre o espaço e o galinheiro",
    description:
      "Não saber quantas aves cabem por metro quadrado, como manter a ventilação ou que materiais simples usar na realidade local.",
  },
  {
    icon: "wheat",
    title: "Incerteza sobre a alimentação e água",
    description:
      "Ficar sem saber a diferença entre ração comercial e alimentos locais, quanto oferecer ou como evitar carências nutricionais.",
  },
  {
    icon: "syringe",
    title: "Falta de preparação para vacinação e doenças",
    description:
      "Não reconhecer os sinais das doenças mais frequentes em Moçambique nem ter clareza sobre o calendário básico de vacinação.",
  },
  {
    icon: "calendar",
    title: "Dificuldades no manejo diário",
    description:
      "Não ter uma rotina simples de tarefas diárias e semanais, recolha de ovos, limpeza e controlo de roedores e insectos.",
  },
  {
    icon: "map",
    title: "Falta de planeamento inicial",
    description:
      "Começar sem estimar os custos básicos em meticais, sem escolher bem a raça ou sem conhecer as regras locais de licenciamento.",
  },
  {
    icon: "alert",
    title: "Receio de cometer erros que geram prejuízos",
    description:
      "Investir dinheiro e tempo em aves e ração sem orientação clara, correndo o risco de perder aves ou desperdiçar recursos.",
  },
];

export const PROBLEM_CONSEQUENCES: ConsequenceItem[] = [
  {
    title: "Desperdício de ração e custos evitáveis",
    description:
      "Uma alimentação desequilibrada ou mal gerida aumenta despesas sem apoiar a saúde nem a postura das aves.",
  },
  {
    title: "Maior vulnerabilidade a doenças",
    description:
      "Sem higiene regular, isolamento adequado e atenção à vacinação, surtos podem afectar rapidamente todo o plantel.",
  },
  {
    title: "Baixa produção ou ovos mal conservados",
    description:
      "Stress, falta de iluminação adequada ou armazenamento incorrecto em climas quentes reduzem o aproveitamento dos ovos.",
  },
  {
    title: "Escolha inadequada das aves",
    description:
      "Comprar raças ou pintos sem observar critérios básicos de saúde e adaptação dificulta o arranque da criação.",
  },
  {
    title: "Decisões tomadas no improviso",
    description:
      "Quando surgem problemas no dia a dia, a falta de um guia de consulta leva a tentativas incertas que podem agravar a situação.",
  },
];

export const MANUAL_CHAPTERS: ManualChapter[] = [
  {
    number: "01",
    title: "Introdução à Criação em Moçambique",
    summary:
      "Contextualização da criação de galinhas poedeiras no país: segurança alimentar, geração de rendimento e resiliência.",
    highlights: ["Papel das poedeiras", "Vantagens do manejo organizado"],
    icon: "compass",
  },
  {
    number: "02",
    title: "Principais Raças e Escolha Adequada",
    summary:
      "Comparação entre Isa Brown, Lohmann Brown, Rhode Island Red, Sussex, Hy-Line Brown e galinhas locais/indígenas.",
    highlights: ["Foco comercial vs. resistência", "Vantagens e desafios locais"],
    icon: "award",
  },
  {
    number: "03",
    title: "Recomendações Gerais e Selecção de Aves",
    summary:
      "Critérios práticos para escolher boas galinhas poedeiras e identificar pintos saudáveis na hora da compra.",
    highlights: ["Crista, plumagem e olhos", "Sinais de pintos vigorosos"],
    icon: "search",
  },
  {
    number: "04",
    title: "Alimentação e Nutrição",
    summary:
      "Nutrientes essenciais, ração comercial vs. alimentos locais, importância da água limpa (200–300 ml/dia) e suplementação.",
    highlights: ["Milho, mandioca, sorgo e soja", "Sinais de carências nutricionais"],
    icon: "wheat",
  },
  {
    number: "05",
    title: "Saúde, 9 Doenças Comuns e Vacinação",
    summary:
      "Newcastle, Coccidiose, Varíola, Coriza, Bronquite, Verminoses, Piolhos/Ácaros, Gumboro e Salmonelose, além de calendário simplificado.",
    highlights: ["Conservação de vacinas (2–8 °C)", "Cuidados tradicionais auxiliares"],
    icon: "shield",
  },
  {
    number: "06",
    title: "Manejo Diário e Controlo de Pragas",
    summary:
      "Rotinas diárias e semanais de limpeza, desinfecção, recolha de ovos, observação do plantel e controlo de roedores e insectos.",
    highlights: ["Recolha 2× por dia", "Redes, armadilhas e manutenção"],
    icon: "clipboard",
  },
  {
    number: "07",
    title: "Produção e Armazenamento de Ovos",
    summary:
      "Boas práticas para apoiar a postura (incluindo luz 14–16 h/dia) e conservar ovos em locais quentes sem refrigeração imediata.",
    highlights: ["Iluminação natural e artificial", "Conservação em clima quente"],
    icon: "egg",
  },
  {
    number: "08",
    title: "Renovação do Plantel e Reprodução",
    summary:
      "Quando e como renovar 20–25% das aves após o pico de postura, compra de frangas (16–20 semanas) e reprodução natural opcional.",
    highlights: ["Planeamento da substituição", "Incubação natural (~21 dias)"],
    icon: "refresh",
  },
  {
    number: "09",
    title: "Sustentabilidade, Espaço e Bem-Estar",
    summary:
      "Boas práticas éticas, espaço mínimo recomendado (1 m² por 5 galinhas), ventilação, cama limpa e reaproveitamento de resíduos.",
    highlights: ["1 m² por 5 galinhas", "Compostagem e adubo orgânico"],
    icon: "leaf",
  },
  {
    number: "10",
    title: "Custos em MZN, Venda e Legislação Local",
    summary:
      "Estimativas indicativas de arranque e manutenção em meticais, materiais locais, canais de venda e noções de legislação em Moçambique.",
    highlights: ["Licenciamento e zonas urbanas", "Venda directa, feiras e restaurantes"],
    icon: "coins",
  },
  {
    number: "11",
    title: "Perguntas Mais Frequentes",
    summary:
      "12 respostas directas dentro do manual sobre gaiolas vs. criação solta, início de postura, espaço, ração e convivência com outros animais.",
    highlights: ["Início às 16–20 semanas", "Dúvidas práticas do dia a dia"],
    icon: "help",
  },
  {
    number: "12",
    title: "Conclusão + Vídeos Recomendados",
    summary:
      "Síntese final do percurso de aprendizagem acompanhada de uma página extra com 8 títulos e ligações de vídeos recomendados.",
    highlights: ["Resumo de encerramento", "Página extra de vídeos (p. 61)"],
    icon: "video",
  },
];

export const EDUCATIONAL_BENEFITS: BenefitItem[] = [
  {
    title: "Maior clareza antes de investir",
    description:
      "Compreenda primeiro os custos básicos, o espaço necessário e a escolha das aves antes de comprometer as suas poupanças.",
  },
  {
    title: "Linguagem simples e acessível",
    description:
      "Conteúdo explicado de forma directa em português, sem termos técnicos desnecessários, pensado tanto para iniciantes como para quem já cria.",
  },
  {
    title: "Adaptado à realidade de Moçambique",
    description:
      "Aborda raças disponíveis, ingredientes locais, armazenamento de ovos em climas quentes, estimativas em meticais e noções da legislação local.",
  },
  {
    title: "Prevenção e atenção à saúde das aves",
    description:
      "Fique a conhecer os sinais de 9 doenças comuns, cuidados de higiene e o calendário simplificado de vacinação para dialogar melhor com um veterinário.",
  },
  {
    title: "Rotina de manejo mais organizada",
    description:
      "Tenha à mão uma referência clara das tarefas diárias e semanais para manter o galinheiro limpo, seguro e bem acompanhado.",
  },
  {
    title: "Consulta rápida no telemóvel",
    description:
      "Por ser um ficheiro PDF digital, pode guardar no seu smartphone, tablet ou computador e consultar sempre que precisar.",
  },
];

export const FOR_WHO_YES: string[] = [
  "Quer começar uma criação de galinhas poedeiras do zero e precisa de um guia organizado.",
  "É pequeno produtor e deseja rever práticas de alimentação, higiene e manejo diário.",
  "Tem interesse em aprender como armazenar e comercializar ovos na realidade de Moçambique.",
  "Procura compreender as doenças mais comuns e a importância da vacinação antes de expandir.",
  "Prefere um material directo em PDF para ler com calma no telemóvel ou computador.",
];

export const FOR_WHO_NO: string[] = [
  "Procura promessas de dinheiro rápido ou lucros garantidos sem trabalho e dedicação.",
  "Espera um livro físico entregue em casa pelos correios (este produto é 100% digital em PDF).",
  "Procura um projecto arquitectónico detalhado de engenharia para grandes aviários industriais.",
  "Pretende substituir o acompanhamento de um médico veterinário em casos clínicos graves.",
];

export const OBJECTIONS: ObjectionItem[] = [
  {
    question: "Preciso de experiência para entender o manual?",
    answer:
      "Não. O manual foi elaborado com linguagem simples e prática para criadores de todos os níveis — desde quem está a dar os primeiros passos até quem já tem alguma prática e quer aprofundar conhecimentos.",
  },
  {
    question: "Posso ler no meu telemóvel?",
    answer:
      "Sim. O manual é entregue em formato PDF digital, compatível com telemóveis Android, iPhone, tablets e computadores.",
  },
  {
    question: "Preciso de internet para estudar?",
    answer:
      "Precisa de internet apenas para fazer a compra e descarregar o ficheiro PDF. Depois de guardado no seu dispositivo, pode ler offline sempre que quiser (apenas os vídeos recomendados da p. 61 requerem internet).",
  },
  {
    question: "Como recebo o manual?",
    answer:
      "A compra é feita na plataforma oficial EscalePay. Após a confirmação do pagamento, o acesso e as instruções de entrega do PDF são disponibilizados conforme indicado no próprio checkout.",
  },
  {
    question: "Este manual garante que vou ganhar dinheiro?",
    answer:
      "Não. Nenhum material educativo pode garantir resultados financeiros. O manual oferece informações e orientações práticas; os resultados dependem da dedicação, manejo, custos locais, saúde das aves e condições de mercado.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "o-que-e",
    question: "1. O que é este manual?",
    answer:
      "É um guia educativo digital em PDF (62 páginas, edição AgroManuais) dedicado à criação de galinhas poedeiras e produção de ovos em Moçambique, organizado em 12 capítulos práticos e uma página extra com vídeos recomendados.",
  },
  {
    id: "formato",
    question: "2. Em que formato vou receber o produto?",
    answer:
      "O manual é um produto 100% digital em formato PDF. Não é enviado nenhum livro físico pelo correio.",
  },
  {
    id: "telemovel",
    question: "3. Posso ler no telemóvel ou computador?",
    answer:
      "Sim. Depois de descarregar o PDF, pode abri-lo na maioria dos telemóveis (Android e iOS), tablets e computadores, utilizando um leitor de PDF padrão.",
  },
  {
    id: "iniciantes",
    question: "4. Serve para quem nunca criou galinhas poedeiras?",
    answer:
      "Sim. Conforme indicado na nota inicial do próprio manual, o conteúdo foi pensado para criadores de todos os níveis, começando pelos fundamentos até aos cuidados de rotina, custos e legislação local.",
  },
  {
    id: "mocambique",
    question: "5. O conteúdo é adequado para Moçambique?",
    answer:
      "Sim. Todo o guia foi estruturado considerando o contexto moçambicano: raças comuns no país, alternativas locais de alimentação, doenças frequentes, conservação de ovos em clima quente, estimativas em meticais (MZN) e noções de legislação local.",
  },
  {
    id: "como-comprar",
    question: "6. Como faço para comprar?",
    answer:
      "Clique em qualquer botão de compra desta página para abrir o checkout oficial da EscalePay. Siga os passos apresentados na página de pagamento para concluir o seu pedido de 197 MT.",
  },
  {
    id: "metodos-pagamento",
    question: "7. Quais são os métodos de pagamento disponíveis?",
    answer:
      "Os métodos de pagamento disponíveis são apresentados directamente na página oficial de checkout da EscalePay no momento da compra.",
  },
  {
    id: "entrega",
    question: "8. Como e quando recebo o manual após o pagamento?",
    answer:
      "As instruções de acesso e entrega digital do ficheiro PDF são geridas e confirmadas através da plataforma EscalePay após a validação do pagamento.",
  },
  {
    id: "veterinario",
    question: "9. O manual substitui um médico veterinário?",
    answer:
      "Não. O próprio manual destaca (na página 4) que é um guia educativo e não substitui o acompanhamento técnico profissional. Em casos de dúvidas clínicas, vacinação específica ou surtos de doenças, consulte sempre um veterinário.",
  },
  {
    id: "suporte",
    question: "10. Como posso tirar dúvidas se precisar de apoio?",
    answer:
      "Pode entrar em contacto através do e-mail oficial indicado no manual: manuaisdeavicultura@gmail.com.",
  },
];

/**
 * Secção 11 (Prova Social): mantida oculta automaticamente enquanto não existirem
 * depoimentos reais e verificados. Adicione objectos aqui apenas quando tiver
 * autorização e relatos verdadeiros de compradores.
 */
export const VERIFIED_TESTIMONIALS: VerifiedTestimonial[] = [];

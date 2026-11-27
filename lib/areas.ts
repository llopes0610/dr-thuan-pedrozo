/**
 * Conteúdo das áreas de atuação.
 * Cada área gera automaticamente uma página em /areas/[slug],
 * entra no sitemap e recebe dados estruturados (Service + FAQPage).
 */

export type Faq = { q: string; a: string };
export type Service = { title: string; text: string };

export type Area = {
  slug: string;
  name: string;
  short: string;
  featured?: boolean;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  /** Frase curta da imagem de compartilhamento (padrão: h1). */
  ogTitle?: string;
  intro: string;
  services: Service[];
  faqs: Faq[];
  whatsMessage: string;
  keywords: string[];
};

export const criminalServices: Service[] = [
  {
    title: "Prisão em flagrante",
    text: "Atendimento na delegacia, acompanhamento do auto de prisão e orientação imediata ao preso e à família.",
  },
  {
    title: "Audiência de custódia",
    text: "Atuação para questionar a legalidade da prisão e pedir liberdade provisória ou medidas alternativas.",
  },
  {
    title: "Habeas corpus",
    text: "Medida urgente contra prisões ilegais, excesso de prazo ou constrangimento indevido à liberdade.",
  },
  {
    title: "Inquérito policial",
    text: "Acompanhamento de depoimentos e diligências desde a investigação, quando a defesa pode evitar uma denúncia.",
  },
  {
    title: "Lei de Drogas",
    text: "Defesa em acusações de tráfico e porte, com análise da abordagem, da apreensão e da prova pericial.",
  },
  {
    title: "Crimes patrimoniais",
    text: "Furto, roubo, receptação, estelionato e golpes, com análise individual da prova e da dosimetria.",
  },
  {
    title: "Violência doméstica",
    text: "Defesa em processos da Lei Maria da Penha e atuação em pedidos e revogação de medidas protetivas.",
  },
  {
    title: "Tribunal do Júri",
    text: "Defesa em crimes dolosos contra a vida, da fase de pronúncia ao plenário.",
  },
  {
    title: "Crimes de trânsito",
    text: "Embriaguez ao volante, lesão corporal e homicídio culposo no trânsito.",
  },
  {
    title: "Recursos e execução penal",
    text: "Apelações, revisão criminal, progressão de regime, livramento condicional e demais benefícios.",
  },
];

export const areas: Area[] = [
  {
    slug: "penal",
    name: "Direito Criminal",
    short:
      "Defesa técnica em todas as fases: flagrante, custódia, inquérito, processo, júri e recursos.",
    featured: true,
    seoTitle: "Advogado Criminalista em Praia Grande e Baixada Santista",
    seoDescription:
      "Advogado criminalista em Praia Grande, Santos e região. Flagrante, audiência de custódia, habeas corpus, inquérito e defesa em processo penal. Atendimento pelo WhatsApp.",
    h1: "Advogado criminalista em Praia Grande e na Baixada Santista",
    ogTitle: "Flagrante, custódia, habeas corpus e defesa criminal",
    intro:
      "Em um caso criminal, as primeiras horas fazem diferença. A atuação começa no atendimento da prisão em flagrante e segue por todas as fases do processo, com estratégia definida a partir da prova e comunicação clara com o cliente e a família.",
    services: criminalServices,
    faqs: [
      {
        q: "Meu familiar foi preso em flagrante. O que devo fazer?",
        a: "Entre em contato com um advogado o quanto antes e informe a delegacia onde ele está. O advogado pode acompanhar a lavratura do flagrante, conversar reservadamente com o preso e preparar a defesa para a audiência de custódia, que normalmente acontece em até 24 horas.",
      },
      {
        q: "O que acontece na audiência de custódia?",
        a: "O juiz verifica se a prisão foi legal e se houve abusos, e decide se a pessoa responderá em liberdade, com ou sem medidas cautelares, ou se a prisão será convertida em preventiva. A atuação da defesa nesse momento é decisiva.",
      },
      {
        q: "Recebi uma intimação para depor na delegacia. Preciso de advogado?",
        a: "É altamente recomendável. Você tem o direito de ser acompanhado por advogado e de permanecer em silêncio. A orientação prévia evita declarações que possam ser usadas contra você no futuro.",
      },
      {
        q: "Quando cabe habeas corpus?",
        a: "Sempre que alguém sofre ou está ameaçado de sofrer prisão ou restrição ilegal da liberdade: prisão sem fundamentação, excesso de prazo, falta de justa causa, entre outras situações.",
      },
      {
        q: "O atendimento é sigiloso?",
        a: "Sim. O sigilo profissional é dever do advogado previsto no Estatuto da Advocacia. Tudo o que for relatado é tratado com absoluta confidencialidade.",
      },
    ],
    whatsMessage:
      "Olá, Dr. Thauan. Vim pelo site e preciso de atendimento em um caso criminal.",
    keywords: [
      "advogado criminalista Praia Grande",
      "advogado criminal Santos",
      "advogado flagrante Baixada Santista",
      "audiência de custódia",
      "habeas corpus",
    ],
  },
  {
    slug: "trabalhista",
    name: "Direito do Trabalho",
    short:
      "Rescisão, verbas não pagas, horas extras, assédio e acidentes de trabalho.",
    seoTitle: "Advogado Trabalhista em Praia Grande e Baixada Santista",
    seoDescription:
      "Advogado trabalhista em Praia Grande e região. Rescisão, verbas rescisórias, horas extras, vínculo empregatício, assédio moral e acidente de trabalho.",
    h1: "Advogado trabalhista em Praia Grande e região",
    intro:
      "Com pós-graduação em Direito do Trabalho, a atuação trabalhista é feita com análise documental cuidadosa e cálculo dos valores envolvidos antes de qualquer medida, para que você saiba exatamente o que está em jogo.",
    services: [
      { title: "Rescisão e verbas rescisórias", text: "Conferência de cálculos, multa de 40% do FGTS, aviso prévio e verbas não pagas." },
      { title: "Horas extras e jornada", text: "Horas extras, intervalo, adicional noturno e banco de horas irregular." },
      { title: "Reconhecimento de vínculo", text: "Trabalho sem registro em carteira, \"pejotização\" e informalidade." },
      { title: "Assédio moral e sexual", text: "Indenização por danos morais decorrentes de abusos no ambiente de trabalho." },
      { title: "Acidente e doença ocupacional", text: "Estabilidade, indenizações e responsabilidade do empregador." },
      { title: "Rescisão indireta", text: "Quando a falta grave é do empregador e o trabalhador pode encerrar o contrato com todos os direitos." },
    ],
    faqs: [
      {
        q: "Qual o prazo para entrar com uma ação trabalhista?",
        a: "Até 2 anos após o fim do contrato, podendo cobrar direitos dos últimos 5 anos trabalhados.",
      },
      {
        q: "Trabalhei sem carteira assinada. Tenho direitos?",
        a: "Sim. Comprovado o vínculo de emprego, é possível pedir o registro e o pagamento de todos os direitos do período, como férias, 13º e FGTS.",
      },
    ],
    whatsMessage:
      "Olá, Dr. Thauan. Vim pelo site e preciso de orientação em uma questão trabalhista.",
    keywords: ["advogado trabalhista Praia Grande", "advogado trabalhista Santos", "rescisão indireta", "horas extras"],
  },
  {
    slug: "familia",
    name: "Família e Sucessões",
    short:
      "Divórcio, pensão alimentícia, guarda, união estável, inventário e testamento.",
    seoTitle: "Advogado de Família em Praia Grande | Divórcio, Pensão e Inventário",
    seoDescription:
      "Advogado de família em Praia Grande e Baixada Santista. Divórcio, pensão alimentícia, guarda, união estável, inventário e partilha de bens.",
    h1: "Advogado de família e sucessões na Baixada Santista",
    intro:
      "Questões familiares pedem técnica e sensibilidade. Sempre que possível, a solução é buscada por acordo, com menos desgaste e mais rapidez; quando não é, a defesa dos seus interesses é conduzida com firmeza.",
    services: [
      { title: "Divórcio", text: "Consensual ou litigioso, judicial ou em cartório, com partilha de bens." },
      { title: "Pensão alimentícia", text: "Fixação, revisão, exoneração e execução de alimentos." },
      { title: "Guarda e convivência", text: "Guarda compartilhada ou unilateral e regulamentação de visitas." },
      { title: "União estável", text: "Reconhecimento e dissolução, com divisão de bens." },
      { title: "Inventário e partilha", text: "Judicial ou extrajudicial, com orientação sobre custos e prazos." },
      { title: "Testamento e planejamento", text: "Organização patrimonial para evitar conflitos futuros." },
    ],
    faqs: [
      {
        q: "Posso me divorciar em cartório?",
        a: "Sim, quando há consenso entre o casal. Com a assistência de advogado, o divórcio extrajudicial costuma ser bem mais rápido que o judicial.",
      },
      {
        q: "A pensão alimentícia pode ser revista?",
        a: "Sim. Se houver mudança na necessidade de quem recebe ou na possibilidade de quem paga, é possível pedir a revisão do valor.",
      },
    ],
    whatsMessage:
      "Olá, Dr. Thauan. Vim pelo site e preciso de orientação em uma questão de família.",
    keywords: ["advogado de família Praia Grande", "divórcio Praia Grande", "pensão alimentícia", "inventário"],
  },
  {
    slug: "civel",
    name: "Cível e Consumidor",
    short:
      "Indenizações, contratos, cobranças, negativação indevida e problemas com empresas.",
    seoTitle: "Advogado Cível e do Consumidor em Praia Grande e Região",
    seoDescription:
      "Advogado cível e do consumidor em Praia Grande e Baixada Santista. Indenização por danos morais, negativação indevida, contratos, cobranças e golpes bancários.",
    h1: "Advogado cível e do consumidor em Praia Grande e região",
    intro:
      "Da negativação indevida ao descumprimento de contrato, a atuação cível busca reparar prejuízos e resolver conflitos com a menor demora possível, inclusive por meio de acordos.",
    services: [
      { title: "Danos morais e materiais", text: "Indenizações por prejuízos causados por terceiros ou empresas." },
      { title: "Negativação indevida", text: "Retirada do nome dos cadastros de inadimplentes e indenização." },
      { title: "Golpes e fraudes bancárias", text: "Pix, empréstimos não contratados e responsabilidade do banco." },
      { title: "Contratos", text: "Elaboração, revisão e ações por descumprimento contratual." },
      { title: "Cobranças e execuções", text: "Cobrança de valores devidos e defesa em execuções." },
      { title: "Direito do consumidor", text: "Produtos com defeito, serviços mal prestados e cobranças abusivas." },
    ],
    faqs: [
      {
        q: "Meu nome foi negativado sem dívida. O que fazer?",
        a: "Reúna os comprovantes e procure orientação. É possível pedir a retirada imediata do nome dos cadastros e, em muitos casos, indenização por danos morais.",
      },
      {
        q: "Caí em um golpe pelo Pix. O banco pode ser responsabilizado?",
        a: "Depende do caso. Quando há falha na segurança do serviço bancário, a instituição pode ser responsabilizada pelo prejuízo.",
      },
    ],
    whatsMessage:
      "Olá, Dr. Thauan. Vim pelo site e preciso de orientação em uma questão cível/consumidor.",
    keywords: ["advogado cível Praia Grande", "advogado do consumidor Santos", "negativação indevida", "golpe do Pix"],
  },
];

export function getArea(slug: string) {
  return areas.find((a) => a.slug === slug);
}

/** Perguntas frequentes da página inicial. */
export const homeFaqs: Faq[] = [
  areas[0].faqs[0],
  areas[0].faqs[1],
  areas[0].faqs[2],
  {
    q: "O escritório atende apenas casos criminais?",
    a: "O foco é a advocacia criminal, mas o escritório também atua em Direito do Trabalho, Família e Sucessões e Direito Cível e do Consumidor.",
  },
  {
    q: "Quais cidades são atendidas?",
    a: "Praia Grande, Santos, São Vicente, Guarujá, Cubatão, Mongaguá, Itanhaém, Peruíbe e Bertioga. Também há atendimento online para outras cidades.",
  },
  areas[0].faqs[4],
];

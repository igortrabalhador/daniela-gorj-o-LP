/**
 * Configuração central da Landing Page — Dra. Daniela Soares Gorjão
 *
 * Todos os textos oficiais vieram do documento LP-Dra-Daniela-Gorjao-estrutura-visual.pdf
 * e seguem a Resolução CFM nº 2.336/2023.
 *
 * ITENS MARCADOS COMO [CONFIRMAR] NO BRIEFING:
 * Ajuste aqui assim que a Dra. Daniela e a NOVVA validarem:
 * - whatsappNumber: confirmar qual número recebe as pacientes (Google vs site atual)
 * - clinicAddress / googleMapsEmbedUrl: confirmar Edifício ITC (STIEP) vs CEO Salvador Shopping
 * - rqeSecondaryArea: confirmar área do RQE 8264 antes de incluí-lo na faixa do hero
 * - googleReviews: colar aqui avaliações reais e aprovadas pelo compliance da NOVVA
 * - consultationExtraNote: duração da consulta, eletrocardiograma no consultório e retorno
 * - healthPlansAnswer: particular, convênios e reembolso
 */

export interface GoogleReview {
  author: string;
  text: string;
  dateLabel: string;
}

export type StackCardTheme = 'alabastro' | 'borgonha' | 'champagne' | 'carmim';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  detail: string;
  icon: 'prevencao' | 'menopausa' | 'hormonal' | 'pressao' | 'metabolismo' | 'preop';
  theme: StackCardTheme;
  illustration:
    | 'coracao-circulacao'
    | 'ritmo-arco'
    | 'prancheta-checklist'
    | 'vaso-pressao'
    | 'medidor-pressao'
    | 'caminho-s';
  pendingConfirmation?: boolean;
}

export interface ConsultationStep {
  number: string;
  title: string;
  description: string;
  icon: 'conversa' | 'avaliacao' | 'exames' | 'plano';
}

export interface InstagramVideoItem {
  id: string;
  title: string;
  caption: string;
  topic: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  instagramUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  doctor: {
    displayName: 'Dra. Daniela Gorjão',
    fullName: 'Dra. Daniela Soares Gorjão',
    role: 'Médica Cardiologista',
    descriptor: 'Cardiologista da mulher · Salvador',
    crm: 'CRM-BA 18342',
    rqePrimary: 'RQE 13529',
    rqeFull: 'RQE 13529 | 8264',
    sbc: 'Especialista SBC',
    yearsExperience: 29,
    instagramHandle: '@danielagorjao',
    instagramUrl: 'https://www.instagram.com/danielagorjao/',
    googleBusinessUrl:
      'https://www.google.com/search?q=Dra.+Daniela+Gorj%C3%A3o+Cardiologista+Salvador',
  },

  contact: {
    // [CONFIRMAR] Substituir pelo número oficial validado pela doutora (formato 55719XXXXXXXX)
    whatsappNumber: '5571999999999',
    whatsappMessage:
      'Olá! Vim pelo site da Dra. Daniela e gostaria de agendar uma consulta.',
    ctaLabel: 'Agendar consulta',
    headerCtaLabel: 'Agendar',
  },

  clinic: {
    // [CONFIRMAR] Edifício ITC (STIEP) conforme ficha do Google vs CEO Salvador Shopping (Torre Nova Iorque)
    addressTitle: 'Edifício ITC, STIEP',
    addressLine: 'Rua Arthur de Azevêdo Machado, 1459, sala 2512, STIEP, Salvador, BA',
    hours: 'Segunda a sexta, das 7h às 18h',
    arrivalNote: 'Atendimento presencial com hora marcada. Confirme estacionamento e acesso ao agendar.',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=Rua+Arthur+de+Azevedo+Machado+1459+Salvador+BA&output=embed',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Rua+Arthur+de+Azevedo+Machado+1459+Salvador+BA',
  },

  hero: {
    eyebrow: 'Cardiologia · Saúde do coração da mulher · Salvador, BA',
    h1Line1: 'Cardiologista da',
    h1Line2: 'mulher em Salvador',
    subtitle:
      'A Dra. Daniela Gorjão acompanha a saúde do coração da mulher a partir dos 35 anos, com atenção às mudanças da menopausa. São 29 anos de medicina dedicados à prevenção e ao cuidado próximo.',
    image: './images/daniela-hero.webp',
    imageWidth: 762,
    imageHeight: 986,
    imageAlt: 'Dra. Daniela Gorjão, cardiologista da mulher em Salvador, no consultório',
    trustBadges: [
      'CRM-BA 18342',
      'RQE 13529',
      'Título de especialista pela SBC',
      '29 anos de experiência',
    ],
  },

  identification: {
    eyebrow: 'Talvez você se reconheça',
    headingUpper: 'O CORAÇÃO DA MULHER',
    headingLower: 'fala diferente',
    body: 'Os sinais do coração na mulher nem sempre são os mesmos dos homens, e muitas vezes se misturam com o cansaço do dia a dia ou com as mudanças hormonais. Por isso, vale ter uma cardiologista que olhe para a sua fase de vida.',
    signals: [
      'A pressão começou a subir e antes era sempre boa.',
      'O colesterol mudou nos últimos exames.',
      'Palpitações ou calorões que deixam dúvida se é hormônio ou coração.',
      'Vontade de entender se a reposição hormonal é segura para você.',
      'Histórico de doença do coração na família.',
    ],
    // Um ícone por sinal, na mesma ordem da lista acima
    signalIcons: ['pressao', 'colesterol', 'palpitacao', 'hormonio', 'familia'],
  },

  menopause: {
    eyebrow: 'A fase que pede atenção',
    headingLine1: 'Menopausa e saúde',
    headingLine2Upper: 'DO CORAÇÃO',
    body: 'Com a menopausa, o corpo perde parte da proteção que o estrogênio dava ao sistema cardiovascular. Pressão, colesterol, glicemia e peso podem mudar, e o acompanhamento ajuda a agir cedo.',
    quote:
      'Hormônio não é vilão nem milagre: é uma decisão que precisa considerar a saúde do seu coração.',
    quoteAttribution: 'Dra. Daniela Gorjão · Cardiologia clínica e preventiva',
    image: './images/daniela-menopausa.webp',
    imageWidth: 819,
    imageHeight: 1024,
    imageAlt: 'Dra. Daniela Gorjão em escuta atenta durante atendimento cardiológico',
  },

  services: {
    eyebrow: 'Atendimentos',
    heading: 'Como a cardiologista pode cuidar de você em Salvador',
    items: [
      {
        id: 'prevencao-checkup',
        number: '01',
        title: 'Prevenção e check-up cardiológico da mulher',
        description:
          'Avaliação do risco do coração de acordo com a sua idade e o seu histórico.',
        detail:
          'Mapeamento individualizado de pressão arterial, perfil metabólico, rotina e histórico familiar, pensando na proteção cardiovascular a partir dos 35 anos.',
        icon: 'prevencao',
        theme: 'alabastro',
        illustration: 'coracao-circulacao',
      },
      {
        id: 'coracao-menopausa',
        number: '02',
        title: 'Coração na menopausa',
        description:
          'Acompanhamento das mudanças de pressão, colesterol e metabolismo nessa fase.',
        detail:
          'Olhar atento às alterações silenciosas do climatério e da menopausa, ajudando a diferenciar sintomas hormonais de sinais que pedem investigação cardiológica.',
        icon: 'menopausa',
        theme: 'borgonha',
        illustration: 'ritmo-arco',
      },
      {
        id: 'avaliacao-reposicao-hormonal',
        number: '03',
        title: 'Avaliação antes da reposição hormonal',
        description:
          'Olhar cardiológico para ajudar na decisão com o seu ginecologista.',
        detail:
          'Análise do risco cardiovascular global para oferecer segurança clínica na conversa integrada com o acompanhamento ginecológico.',
        icon: 'hormonal',
        theme: 'champagne',
        illustration: 'prancheta-checklist',
        pendingConfirmation: true,
      },
      {
        id: 'pressao-alta',
        number: '04',
        title: 'Pressão alta',
        description: 'Diagnóstico e acompanhamento contínuo.',
        detail:
          'Investigação cuidadosa da hipertensão arterial, ajuste de hábitos e acompanhamento regular sem pressa.',
        icon: 'pressao',
        theme: 'alabastro',
        illustration: 'vaso-pressao',
      },
      {
        id: 'colesterol-diabetes',
        number: '05',
        title: 'Colesterol e diabetes',
        description: 'Controle dos fatores que mais pesam no coração.',
        detail:
          'Acompanhamento integrado de dislipidemia, resistência insulínica e diabetes com foco na prevenção de longo prazo.',
        icon: 'metabolismo',
        theme: 'carmim',
        illustration: 'medidor-pressao',
      },
      {
        id: 'avaliacao-pre-operatoria',
        number: '06',
        title: 'Avaliação pré-operatória',
        description: 'Liberação cardiológica antes de cirurgias.',
        detail:
          'Avaliação clínica estruturada do risco cirúrgico e orientações claras para o seu procedimento.',
        icon: 'preop',
        theme: 'borgonha',
        illustration: 'caminho-s',
      },
    ] as ServiceItem[],
  },

  about: {
    eyebrow: 'A médica',
    heading: 'Dra. Daniela Gorjão, cardiologista em Salvador',
    body: 'Médica pela Universidade Federal do Ceará, com pós-graduação pela UFPR e título de especialista em Cardiologia pela Sociedade Brasileira de Cardiologia. São 29 anos de medicina, hoje dedicados ao cuidado do coração da mulher em Salvador.',
    credentials: [
      { label: 'Graduação', value: 'Universidade Federal do Ceará (UFC)', icon: 'graduacao' },
      { label: 'Pós-graduação', value: 'Universidade Federal do Paraná (UFPR)', icon: 'posgraduacao' },
      {
        label: 'Título de especialista',
        value: 'Sociedade Brasileira de Cardiologia (SBC)',
        icon: 'especialista',
      },
    ],
    image: './images/daniela-consultorio.webp',
    imageWidth: 819,
    imageHeight: 1024,
    imageAlt: 'Dra. Daniela Gorjão de jaleco branco em seu consultório de cardiologia em Salvador',
  },

  consultation: {
    eyebrow: 'Primeira consulta',
    heading: 'Como funciona a consulta com a cardiologista',
    // [CONFIRMAR] Incluir detalhes de duração, eletrocardiograma no consultório e retorno quando validados
    note: 'Atendimento presencial em Salvador, com tempo dedicado à escuta e sem pressa.',
    image: './images/daniela-consulta-acolhimento.webp',
    imageWidth: 1024,
    imageHeight: 1024,
    imageAlt: 'Dra. Daniela Gorjão em ambiente acolhedor e sereno',
    steps: [
      {
        number: '01',
        title: 'Conversa',
        description:
          'Sua história, seus sintomas, sua fase de vida e seu histórico familiar.',
        icon: 'conversa',
      },
      {
        number: '02',
        title: 'Avaliação',
        description: 'Exame físico e análise do seu risco cardiovascular.',
        icon: 'avaliacao',
      },
      {
        number: '03',
        title: 'Exames',
        description: 'Pedidos só quando indicados para o seu caso.',
        icon: 'exames',
      },
      {
        number: '04',
        title: 'Plano e acompanhamento',
        description: 'Orientações claras e retornos combinados.',
        icon: 'plano',
      },
    ] as ConsultationStep[],
  },

  socialProof: {
    eyebrow: 'Pacientes',
    heading: 'O que as pacientes dizem',
    googleRating: '5,0',
    googleLabel: '5,0 no Google',
    googleNote:
      'Avaliações reais registradas diretamente na ficha oficial do Google Meu Negócio, sempre sobre atendimento e acolhimento.',
    // [CONFIRMAR] Adicionar aqui avaliações literais do Google após validação do compliance da NOVVA.
    // Mantido vazio intencionalmente para nunca fabricar depoimentos.
    googleReviews: [] as GoogleReview[],
    instagramEyebrow: 'Da doutora, no Instagram',
    videos: [
      {
        id: 'coracao-mulher',
        title: 'Coração de mulher fala diferente',
        topic: 'Sinais e prevenção 35+',
        caption:
          'Por que sintomas cardiovasculares femininos muitas vezes se misturam ao cansaço e às oscilações hormonais, e quando vale investigar com calma.',
        image: './images/daniela-insta-coracao.webp',
        imageWidth: 819,
        imageHeight: 1024,
        imageAlt: 'Dra. Daniela Gorjão falando sobre saúde do coração da mulher',
        instagramUrl: 'https://www.instagram.com/danielagorjao/',
      },
      {
        id: 'obesidade-coracao',
        title: 'Obesidade pesa no coração?',
        topic: 'Metabolismo e menopausa',
        caption:
          'Como o ganho de peso, a pressão e o metabolismo se conectam na fase da menopausa e por que o cuidado contínuo faz diferença.',
        image: './images/daniela-insta-obesidade.webp',
        imageWidth: 819,
        imageHeight: 1024,
        imageAlt: 'Dra. Daniela Gorjão explicando a relação entre metabolismo e coração',
        instagramUrl: 'https://www.instagram.com/danielagorjao/',
      },
    ] as InstagramVideoItem[],
  },

  faq: {
    eyebrow: 'Dúvidas',
    heading: 'Dúvidas sobre cardiologista da mulher em Salvador',
    items: [
      {
        id: 'idade-cardiologista',
        question: 'Com que idade a mulher deve ir ao cardiologista?',
        answer:
          'Não existe uma idade única. Uma avaliação a partir dos 35 anos ajuda a conhecer o seu risco, e ela fica ainda mais importante com a chegada da menopausa ou quando há histórico familiar.',
      },
      {
        id: 'menopausa-risco',
        question: 'A menopausa aumenta o risco de doenças do coração?',
        answer:
          'Com a queda do estrogênio, fatores como pressão e colesterol tendem a mudar. Por isso, a fase pede acompanhamento mais próximo.',
      },
      {
        id: 'reposicao-hormonal',
        question: 'A cardiologista pode avaliar se posso fazer reposição hormonal?',
        answer:
          'A cardiologista avalia a saúde do seu coração para ajudar nessa decisão, junto com o seu ginecologista.',
      },
      {
        id: 'palpitacao-calorao',
        question: 'Palpitação e calorão na menopausa são do coração?',
        answer:
          'Podem ser hormonais, mas só uma avaliação mostra a causa. Vale investigar.',
      },
      {
        id: 'exames-primeira-consulta',
        question: 'Quais exames são feitos na primeira consulta?',
        answer:
          'Depende da sua história. Os exames são pedidos quando há indicação.',
      },
      {
        id: 'plano-de-saude',
        question: 'Atende plano de saúde?',
        answer:
          'As condições de atendimento particular, convênios e documentação para reembolso são confirmadas diretamente pela nossa equipe no WhatsApp antes do agendamento.',
      },
      {
        id: 'onde-fica-consultorio',
        question: 'Onde fica o consultório?',
        answer:
          'O atendimento é presencial em Salvador, BA. Você pode conferir o mapa abaixo e confirmar o endereço completo e orientações de chegada ao agendar pelo WhatsApp.',
      },
    ] as FaqItem[],
  },

  location: {
    eyebrow: 'Consultório',
    heading: 'Consultório de cardiologia em Salvador',
  },

  closingCta: {
    eyebrow: 'Agendamento presencial · Salvador, BA',
    headingLine1: 'Cuide do seu ritmo',
    headingLine2: 'com escuta e clareza',
    body: 'Para marcar sua avaliação cardiológica com a Dra. Daniela Gorjão, fale diretamente com a equipe pelo WhatsApp.',
  },

  footer: {
    responsibleLabel: 'Responsável técnica',
    responsibleValue:
      'Dra. Daniela Soares Gorjão · Médica Cardiologista · CRM-BA 18342 · RQE 13529 | 8264',
    disclaimer: 'Conteúdo informativo. Não substitui consulta médica.',
  },
} as const;

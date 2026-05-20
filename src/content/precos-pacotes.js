/** @typedef {'hourglass' | 'sparkle' | 'moon-stars' | 'crown'} PrecoPacoteIcone */

export const PRECOS_HEADER = {
  overline: 'Pacotes de consulta',
  titleLine1: 'Escolha o tempo ideal para obter',
  titleLine2BeforeEm: 'as respostas que ',
  titleEm: 'você precisa!',
  subtitle: 'Cada pacote é para consulta única, por voz ou texto.',
};

/** Índice inicial central (30 min — destaque) */
export const PRECOS_CAROUSEL_INITIAL_INDEX = 1;

/**
 * Links secundários (card “mais opções”).
 * Troque por rotas reais quando existirem páginas.
 */
export const PRECOS_MAIS_OPCOES = [
  {
    slug: 'video',
    href: '#pacotes-video',
    title: 'Pacotes por vídeo',
    description: 'A partir de R$ 159,90 — veja a taróloga ao vivo',
    icon: 'video',
  },
  {
    slug: 'todos',
    href: '#todos-pacotes',
    title: 'Ver todos os pacotes',
    description: 'Todas as opções: voz, texto, vídeo e 1ª consulta',
    icon: 'grid',
  },
];

export const PRECOS_PACOTES = [
  {
    slug: '20min',
    minutesLabel: '20 minutos',
    iconKind: /** @type {PrecoPacoteIcone} */ ('hourglass'),
    priceMain: '79',
    priceCents: ',90',
    pricePerMin: 'R$ 3,99 / minuto',
    copy: 'Ideal para abrir o jogo e perguntas pontuais.',
    featured: false,
  },
  {
    slug: '30min',
    minutesLabel: '30 minutos',
    iconKind: 'sparkle',
    priceMain: '110',
    priceCents: ',90',
    pricePerMin: 'R$ 3,69 / minuto',
    copy: 'Abordagem mais detalhada das suas questões.',
    featured: true,
    badge: '✦ o mais escolhido',
  },
  {
    slug: '40min',
    minutesLabel: '40 minutos',
    iconKind: 'moon-stars',
    priceMain: '139',
    priceCents: ',90',
    pricePerMin: 'R$ 3,49 / minuto',
    copy: 'Para você explorar vários assuntos.',
    featured: false,
  },
  {
    slug: '60min',
    minutesLabel: '60 minutos',
    iconKind: 'crown',
    priceMain: '199',
    priceCents: ',90',
    pricePerMin: 'R$ 3,33 / minuto',
    copy: 'Consulta completa, vários temas com profundidade.',
    featured: false,
  },
];

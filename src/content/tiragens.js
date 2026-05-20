/** Catálogo — alinhado a html/tiragem_desktop.html */

export const TIRAGENS_HEADER = {
  subtitle: 'Escolha a opção ideal para o seu momento',
};

/**
 * Opcionalmente adicione `thumbnailSrc` e `imageSrc` (URLs em `/...`) quando houver arte.
 * @typedef {{ slug: string; name: string; description: string; thumbnailSrc?: string; imageSrc?: string; mobileNameLines?: string[] }} TiragemCatalogItem
 * @type {TiragemCatalogItem[]}
 */
export const TIRAGENS_ITEMS = [
  {
    slug: 'cruz-celta',
    name: 'Cruz Celta',
    description: 'Questão em profundidade',
  },
  {
    slug: 'jogo-relacionamento',
    name: 'Jogo do Relacionamento',
    description: 'Sentimentos e futuro',
    /** html/tiragem_mobile.html quebra para caber na card */
    mobileNameLines: ['Jogo do', 'Relacionamento'],
  },
  {
    slug: 'mesa-real',
    name: 'Mesa Real',
    description: '36 cartas, visão geral',
  },
  {
    slug: 'mandala-astrologica',
    name: 'Mandala Astrológica',
    description: '12 áreas da vida',
    mobileNameLines: ['Mandala', 'Astrológica'],
  },
  {
    slug: 'caminho-coracao',
    name: 'Caminho do Coração',
    description: 'Decisões afetivas',
  },
  {
    slug: 'espelho-alma',
    name: 'Espelho da Alma',
    description: 'Autoconhecimento profundo',
  },
];

/** Mandala Astrológica inicial — igual ao desktop HTML */
export const TIRAGEM_INITIAL_INDEX = 3;

export const TIRAGEM_ROTATE_INTERVAL_MS = 10000;

/** Mobile (html/tiragem_mobile.html): carrossel inicia só com os 4 primeiros */
export const TIRAGEM_MOBILE_PREVIEW_COUNT = 4;

/** Card central inicial = Jogo do Relacionamento (índice 1 no protótipo) */
export const TIRAGEM_MOBILE_INITIAL_INDEX = 1;

/**
 * Lista exibida no carrossel: preview (4 itens) ou catálogo completo após "Ver todas".
 * @param {boolean} expanded
 */
export function getTiragensForMobileCarousel(expanded) {
  if (expanded) return TIRAGENS_ITEMS;
  return TIRAGENS_ITEMS.slice(0, TIRAGEM_MOBILE_PREVIEW_COUNT);
}

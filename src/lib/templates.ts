// 18 张 16×16 原创可编辑免费像素画与拼豆底图模板（零 DOM 依赖，供 /pixel-art-templates 与 /perler-bead-patterns 复用）。
import type { Locale } from '@/lib/i18n';
import type { PixelGrid } from '@/lib/pixel-editor';

export type TemplateCategory = 'cute' | 'gaming' | 'food' | 'seasonal';
export type TemplateDifficulty = 'easy' | 'medium';

export type TemplateId =
  | 'heart'
  | 'sword'
  | 'cat'
  | 'mushroom'
  | 'ghost'
  | 'tree'
  | 'frog'
  | 'panda'
  | 'duck'
  | 'butterfly'
  | 'potion'
  | 'crown'
  | 'cherry'
  | 'cupcake'
  | 'star'
  | 'rainbow'
  | 'snowman'
  | 'pumpkin';

export type PixelTemplateDef = {
  id: TemplateId;
  category: TemplateCategory;
  difficulty: TemplateDifficulty;
  legend: Record<string, string>;
  rows: readonly string[];
  copy: Record<Locale, { title: string; summary: string }>;
};

export const TEMPLATE_CATEGORIES = [
  'all',
  'cute',
  'gaming',
  'food',
  'seasonal',
] as const;

export type TemplateCategoryFilter = (typeof TEMPLATE_CATEGORIES)[number];

export const PIXEL_TEMPLATES: readonly PixelTemplateDef[] = [
  {
    id: 'cat',
    category: 'cute',
    difficulty: 'easy',
    legend: {
      B: '#18191d',
      O: '#f27824',
      C: '#f7d6a1',
      W: '#f4f5f2',
      P: '#f3a2be',
      E: '#1aa259',
    },
    rows: [
      '................',
      '..BB........BB..',
      '.BPPB......BPPB.',
      '.BOOBBBBBBBBOOB.',
      '.BOOOOOOOOOOOOB.',
      'BOOOOOOOOOOOOOOB',
      'BOOEBOOOOOOOBEOB',
      'BOOOBOOOOOOBOOOB',
      'BOOOOOOPOOOOOOOB',
      'BOOOOWWWWWBOOOOB',
      '.BOCCCCCCCCCCOB.',
      '..BBBBBBBBBBBB..',
      '..BOOOCCCCOOOB..',
      '..BOOOCCCCOOOB..',
      '...BBBBBBBBBB...',
      '................',
    ],
    copy: {
      en: { title: 'Orange Kitty Sprite', summary: 'Cute 16×16 cat face with green eyes and pink nose.' },
      ja: { title: '茶トラ猫ドット絵', summary: '緑の瞳がかわいい16×16の子猫アイコン・ビーズ図案。' },
      ko: { title: '치즈 고양이 도안', summary: '초록 눈망울이 귀여운 16×16 아기 고양이 도트·비즈.' },
      es: { title: 'Gatito Naranja', summary: 'Carita de gato 16×16 con ojos verdes y nariz rosa.' },
      'pt-BR': { title: 'Gatinho Laranja', summary: 'Rostinho de gato 16×16 com olhos verdes e nariz rosa.' },
      de: { title: 'Rotes Kätzchen', summary: 'Niedliches 16×16-Katzengesicht mit grünen Augen und rosa Nase.' },
      fr: { title: 'Petit Chat Roux', summary: 'Mignon minois de chat 16×16 aux yeux verts et nez rose.' },
    },
  },
  {
    id: 'frog',
    category: 'cute',
    difficulty: 'easy',
    legend: {
      B: '#18191d',
      G: '#1aa259',
      L: '#8bd448',
      W: '#f4f5f2',
      P: '#f3a2be',
    },
    rows: [
      '................',
      '..BBBB....BBBB..',
      '.BWWWWB..BWWWWB.',
      '.BWBBWB..BWBBWB.',
      '.BWWWWBBBBWWWWB.',
      'BGGGGGGGGGGGGGGB',
      'BGGGGGGGGGGGGGGB',
      'BGPGGGGGGGGGGPGB',
      'BGGGGGBBBBGGGGGB',
      '.BGGGLLLLLLGGGB.',
      '.BGGLLLLLLLLGGB.',
      '..BBLLLLLLLLBB..',
      '..BGGLLLLLLGGB..',
      '.BGBB......BBGB.',
      '.BBB........BBB.',
      '................',
    ],
    copy: {
      en: { title: 'Happy Froggy', summary: 'Smiling bright-green frog with rosy cheeks, great for 1×1 pegboards.' },
      ja: { title: 'にっこりカエル', summary: 'ほっぺがピンクの明るい緑のカエル図案。' },
      ko: { title: '웃는 개구리', summary: '발그레한 볼이 포인트인 16×16 초록 개구리 도안.' },
      es: { title: 'Ranita Feliz', summary: 'Rana sonriente con mejillas rosas ideal para placa 29×29.' },
      'pt-BR': { title: 'Sapinho Feliz', summary: 'Sapo sorridente com bochechas rosadas para placa 29×29.' },
      de: { title: 'Fröhlicher Frosch', summary: 'Lächelnder grüner Frosch mit rosa Wangen, ideal für 1×1-Steckplatten.' },
      fr: { title: 'Grenouille Joyeuse', summary: 'Petite grenouille verte souriante aux joues roses pour plaque 29×29.' },
    },
  },
  {
    id: 'panda',
    category: 'cute',
    difficulty: 'easy',
    legend: {
      B: '#18191d',
      W: '#f4f5f2',
      G: '#89909a',
      P: '#f3a2be',
    },
    rows: [
      '.BBBB......BBBB.',
      'BBBBBB....BBBBBB',
      'BBBBBBBBBBBBBBBB',
      'BBWWWWWWWWWWWWBB',
      'BWWWWWWWWWWWWWWB',
      'BWWBBBWWWWBBBWWB',
      'BWWBWBWWWWBWBWWB',
      'BWWBBBWWWWBBBWWB',
      'BWPWWWWBBWWWWPWB',
      'BWWWWWWBBWWWWWWB',
      '.BWWWWBBBBWWWWB.',
      '..BBBBWWWWBBBB..',
      '..BWWBBBBBBWWB..',
      '..BBBWWWWWWBBB..',
      '...BBBBBBBBBB...',
      '................',
    ],
    copy: {
      en: { title: 'Chibi Panda', summary: 'Beginner-friendly black-and-white panda using only 4 colors.' },
      ja: { title: 'ミニパンダ', summary: '4色だけで作れる初心者向けの白黒パンダ図案。' },
      ko: { title: '아기 판다', summary: '4가지 색으로 간단히 만드는 흑백 판다 도트·비즈.' },
      es: { title: 'Panda Kawaii', summary: 'Panda fácil de solo 4 colores en cuadrícula 16×16.' },
      'pt-BR': { title: 'Panda Fofo', summary: 'Panda simples de apenas 4 cores em grade 16×16.' },
      de: { title: 'Süßer Panda', summary: 'Schlichter 16×16-Panda mit nur 4 Farben für schnelle Projekte.' },
      fr: { title: 'Panda Mignon', summary: 'Panda simple en 4 couleurs sur grille 16×16.' },
    },
  },
  {
    id: 'duck',
    category: 'cute',
    difficulty: 'easy',
    legend: {
      B: '#18191d',
      Y: '#f6d636',
      O: '#f27824',
      W: '#f4f5f2',
      C: '#45b7d1',
    },
    rows: [
      '................',
      '.....BBBBBB.....',
      '....BYYYYYYB....',
      '...BYYYYYYYYB...',
      '...BYYBYYYYYYB..',
      '...BYYYYYYBBBBO.',
      '....BYYYYBOOOOB.',
      '.....BYYYBBBB...',
      '...BBBYYYYYB....',
      '..BYYYYYYYYYYB..',
      '.BYYYYWWYYYYYYB.',
      '.BYYYYYYYYYYYYB.',
      '..BYYYYYYYYYYB..',
      '...BBBBBBBBBB...',
      '..CCCCCCCCCCCC..',
      '................',
    ],
    copy: {
      en: { title: 'Yellow Duckling', summary: 'Plump yellow duck floating on blue water pixels.' },
      ja: { title: 'あひるちゃん', summary: '青い水面に浮かぶ黄色いアヒルの簡単ドット図案。' },
      ko: { title: '노란 아기 오리', summary: '물 위에 둥실 뜬 노란 오리 캐릭터 도안.' },
      es: { title: 'Patito Amarillo', summary: 'Patito clásico de 16×16 con agua azul debajo.' },
      'pt-BR': { title: 'Patinho Amarelo', summary: 'Patinho amarelo simples sobre faixa de água azul.' },
      de: { title: 'Gelbes Entchen', summary: 'Kleines gelbes Entchen auf blauem Wasserstreifen.' },
      fr: { title: 'Petit Canard Jaune', summary: 'Caneton jaune simple flottant sur une bande d’eau bleue.' },
    },
  },
  {
    id: 'butterfly',
    category: 'cute',
    difficulty: 'medium',
    legend: {
      B: '#18191d',
      M: '#9c52b0',
      P: '#f3a2be',
      C: '#45b7d1',
      Y: '#f6d636',
    },
    rows: [
      '....B......B....',
      '.....B....B.....',
      '.BBBB.B..B.BBBB.',
      'BMMMMBB..BBMMMMB',
      'BMMPMMBBBBMMPMMB',
      'BMYYMMBBBBMMYYMB',
      'BMMMMMBBBBMMMMMB',
      '.BBBBBBBBBBBBBB.',
      '..BCCBBBBBBCCB..',
      '.BCCCCBBBBCCCCB.',
      '.BCCYCBBBBCCYCB.',
      '..BBBB.BB.BBBB..',
      '.......BB.......',
      '.......BB.......',
      '................',
      '................',
    ],
    copy: {
      en: { title: 'Symmetric Butterfly', summary: 'Purple and teal wings ideal for Mirror X symmetry practice.' },
      ja: { title: '対称バタフライ', summary: '左右対称機能の練習にもぴったりな紫×水色の蝶図案。' },
      ko: { title: '대칭 나비 도안', summary: '좌우 대칭 그리기로 쉽게 다듬을 수 있는 보라·하늘 나비.' },
      es: { title: 'Mariposa Simétrica', summary: 'Alas violeta y turquesa perfectas para practicar simetría.' },
      'pt-BR': { title: 'Borboleta Simétrica', summary: 'Asas roxas e azul-turquesa ótimas para modo espelho.' },
      de: { title: 'Symmetrischer Schmetterling', summary: 'Lila-türkisfarbene Flügel, perfekt zum Spiegeln.' },
      fr: { title: 'Papillon Symétrique', summary: 'Ailes violettes et turquoise idéales pour le mode miroir.' },
    },
  },
  {
    id: 'heart',
    category: 'gaming',
    difficulty: 'easy',
    legend: {
      B: '#18191d',
      R: '#c7242b',
      P: '#f3a2be',
      W: '#f4f5f2',
    },
    rows: [
      '................',
      '..BBBB....BBBB..',
      '.BRRRRB..BRRRRB.',
      'BRWWRRRBBRRRRRRB',
      'BRWRRRRRRRRRRRRB',
      'BRRRRRRRRRRRRRRB',
      'BRRRRRRRRRRRRPRB',
      'BRRRRRRRRRRRPRRB',
      '.BRRRRRRRRRPRRB.',
      '..BRRRRRRRPRRB..',
      '...BRRRRRPRRB...',
      '....BRRRPRRB....',
      '.....BRPRRB.....',
      '......BRRB......',
      '.......BB.......',
      '................',
    ],
    copy: {
      en: { title: 'Retro 8-Bit Heart', summary: 'Classic shiny red pixel heart with glossy highlight corner.' },
      ja: { title: 'レトロ8bitハート', summary: '光沢ハイライト入りの王道8bit赤いハート図案。' },
      ko: { title: '8비트 하트', summary: '광택 하이라이트가 들어간 클래식 픽셀 하트 도안.' },
      es: { title: 'Corazón Retro 8-Bit', summary: 'Corazón rojo clásico con brillo blanco y contorno oscuro.' },
      'pt-BR': { title: 'Coração Retrô 8-Bit', summary: 'Coração clássico brilhante com contorno preto nítido.' },
      de: { title: '8-Bit-Retro-Herz', summary: 'Klassisches rotes Pixel-Herz mit klarem schwarzem Rand.' },
      fr: { title: 'Cœur Rétro 8-Bit', summary: 'Cœur pixel classique rouge vif avec contour noir net.' },
    },
  },
  {
    id: 'sword',
    category: 'gaming',
    difficulty: 'medium',
    legend: {
      B: '#18191d',
      L: '#f4f5f2',
      C: '#45b7d1',
      D: '#1d4f91',
      G: '#f6d636',
      Y: '#f27824',
      H: '#99552b',
    },
    rows: [
      '............BBBB',
      '...........BLLCB',
      '..........BLLCCB',
      '.........BLLCCB.',
      '........BLLCCB..',
      '.......BLLCCB...',
      '..BB..BLLCCB....',
      '.BGGGBLLCCB.....',
      '..BGGDLLCB......',
      '...BGGGCB.......',
      '..BHHBGYB.......',
      '.BHHB.BGB.......',
      'BHHB...BB.......',
      'BGBB............',
      '.BB.............',
      '................',
    ],
    copy: {
      en: { title: 'Crystal Pixel Sword', summary: 'Diagonal RPG blade with cyan edge and golden hilt.' },
      ja: { title: 'ダイヤの剣アイコン', summary: '水色の刃と金の柄が映えるRPGドット絵の剣。' },
      ko: { title: '크리스탈 픽셀 검', summary: '하늘색 칼날과 황금 손잡이가 돋보이는 RPG 검 도트.' },
      es: { title: 'Espada de Cristal RPG', summary: 'Espada diagonal de 16×16 con filo turquesa y pomo dorado.' },
      'pt-BR': { title: 'Espada de Cristal', summary: 'Espada diagonal 16×16 estilo RPG com cabo dourado.' },
      de: { title: 'Kristallschwert', summary: 'Diagonales 16×16-RPG-Schwert mit goldenem Griff.' },
      fr: { title: 'Épée de Cristal', summary: 'Épée diagonale 16×16 style RPG avec garde dorée.' },
    },
  },
  {
    id: 'mushroom',
    category: 'gaming',
    difficulty: 'easy',
    legend: {
      B: '#18191d',
      R: '#c7242b',
      W: '#f4f5f2',
      C: '#f7d6a1',
    },
    rows: [
      '.....BBBBBB.....',
      '...BBRRRRRRBB...',
      '..BRWWRRRRWWB...',
      '.BRWWWRRRWWWWRB.',
      '.BRWWRRRRRRWWRB.',
      'BRRRRRWWWRRRRRRB',
      'BRRRRWWWWWRRRRRB',
      'BRRRRRWWWRRRRRRB',
      'BRRRRRRRRRRRRRRB',
      '.BBBBBBBBBBBBBB.',
      '...BCCCCCCCCB...',
      '...BCBCCCCBCB...',
      '...BCCCCCCCCB...',
      '...BCCCCCCCCB...',
      '....BBBBBBBB....',
      '................',
    ],
    copy: {
      en: { title: '1-Up Pixel Mushroom', summary: 'Iconic spotted red toadstool using just 4 Perler colors.' },
      ja: { title: 'ゲーム風キノコ', summary: '4色だけで作れる定番のドット模様キノコ図案。' },
      ko: { title: '레트로 픽셀 버섯', summary: '4가지 색상으로 완성되는 게임 스타일 버섯 도안.' },
      es: { title: 'Seta Retro Clásica', summary: 'Champiñón rojo con lunares blancos en solo 4 colores.' },
      'pt-BR': { title: 'Cogumelo Retrô', summary: 'Cogumelo vermelho clássico com apenas 4 cores.' },
      de: { title: 'Retro-Pilz', summary: 'Klassischer roter Arcade-Pilz mit nur 4 Farben.' },
      fr: { title: 'Champignon Rétro', summary: 'Champignon rouge classique d’arcade en seulement 4 couleurs.' },
    },
  },
  {
    id: 'potion',
    category: 'gaming',
    difficulty: 'medium',
    legend: {
      B: '#18191d',
      H: '#99552b',
      W: '#f4f5f2',
      C: '#45b7d1',
      D: '#1d4f91',
    },
    rows: [
      '......BBBB......',
      '.....BHHHHB.....',
      '.....BHHHHB.....',
      '....BBBBBBBB....',
      '.....BWWWWB.....',
      '.....BWWWWB.....',
      '....BWWWWWWB....',
      '...BWWCCCCWWB...',
      '..BWWCCCCCCWWB..',
      '..BWCCCCCCCCWB..',
      '..BWCCWWCCCCWB..',
      '..BWCCWDDDDDWB..',
      '...BWWDDDDDWB...',
      '....BBBBBBBB....',
      '................',
      '................',
    ],
    copy: {
      en: { title: 'Mana Potion Flask', summary: 'Glass bottle filled with glowing blue RPG mana potion.' },
      ja: { title: '魔法のマナポーション', summary: '青い魔法薬が光るRPG風ガラス瓶のドット絵。' },
      ko: { title: '마나 포션 물약', summary: '파란 물약이 담긴 유리병 RPG 도트 아이콘.' },
      es: { title: 'Poción de Maná', summary: 'Frasco de cristal con líquido azul brillante estilo RPG.' },
      'pt-BR': { title: 'Poção de Mana', summary: 'Frasco de vidro RPG com líquido azul brilhante.' },
      de: { title: 'Manatrank', summary: 'RPG-Glasfläschchen mit leuchtend blauer Flüssigkeit.' },
      fr: { title: 'Potion de Mana', summary: 'Fiole en verre style RPG remplie de liquide bleu lumineux.' },
    },
  },
  {
    id: 'crown',
    category: 'gaming',
    difficulty: 'easy',
    legend: {
      B: '#18191d',
      Y: '#f6d636',
      O: '#f27824',
      R: '#c7242b',
      C: '#45b7d1',
    },
    rows: [
      '................',
      '..BB...BB...BB..',
      '.BYYB.BYYB.BYYB.',
      '.BYYB.BYYB.BYYB.',
      '.BYYBBYYYYBBYYB.',
      '.BYYYYYYYYYYYYB.',
      '.BYYRYYCCYYRYYB.',
      '.BYYYYYYYYYYYYB.',
      '.BOOOOOOOOOOOOB.',
      '.BYYYYYYYYYYYYB.',
      '.BBBBBBBBBBBBBB.',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
    copy: {
      en: { title: 'Royal Pixel Crown', summary: 'Jeweled gold crown badge, super quick to bead in under 100 beads.' },
      ja: { title: '宝石付き王冠', summary: '100粒未満でサクッと作れる金の王冠アイコン。' },
      ko: { title: '보석 왕관 배지', summary: '100알 미만으로 빠르게 완성하는 황금 왕관 도안.' },
      es: { title: 'Corona Real Pixelada', summary: 'Corona dorada con gemas ideal para llaveros rápidos.' },
      'pt-BR': { title: 'Coroa Real Pixel', summary: 'Coroa dourada com joias, rápida de montar com miçangas.' },
      de: { title: 'Königskrone', summary: 'Goldene Pixel-Krone mit Edelsteinen, schnell gesteckt.' },
      fr: { title: 'Couronne Royale Pixel', summary: 'Couronne dorée ornée de gemmes, rapide à perler.' },
    },
  },
  {
    id: 'cherry',
    category: 'food',
    difficulty: 'easy',
    legend: {
      B: '#18191d',
      G: '#1aa259',
      L: '#8bd448',
      R: '#c7242b',
      W: '#f4f5f2',
    },
    rows: [
      '........BBBB....',
      '.......BLLLGB...',
      '......BGGGBGB...',
      '......BG...B....',
      '.....BG....BG...',
      '....BG......BG..',
      '...BG........BG.',
      '..BBBBB....BBBB.',
      '.BRWWWRB..BRWWWB',
      'BRWRRRRB.BRWRRRB',
      'BRRRRRRB.BRRRRRB',
      'BRRRRRRB.BRRRRRB',
      '.BRRRRB...BRRRB.',
      '..BBBB.....BBB..',
      '................',
      '................',
    ],
    copy: {
      en: { title: 'Twin Cherries', summary: 'Glossy red cherries with green stem and leaf.' },
      ja: { title: 'さくらんぼペア', summary: 'つやのある真っ赤な双子のさくらんぼ図案。' },
      ko: { title: '쌍둥이 체리', summary: '초록 잎사귀가 달린 반짝이는 빨간 체리 도안.' },
      es: { title: 'Cerezas Dobles', summary: 'Par de cerezas rojas brillantes con hoja verde.' },
      'pt-BR': { title: 'Cerejas Duplas', summary: 'Duas cerejas vermelhas brilhantes com folha verde.' },
      de: { title: 'Doppelkirschen', summary: 'Zwei leuchtend rote Kirschen mit grünem Blatt.' },
      fr: { title: 'Cerises Doubles', summary: 'Deux cerises rouge vif reliées par une feuille verte.' },
    },
  },
  {
    id: 'cupcake',
    category: 'food',
    difficulty: 'medium',
    legend: {
      B: '#18191d',
      R: '#c7242b',
      P: '#f3a2be',
      W: '#f4f5f2',
      Y: '#f6d636',
      C: '#45b7d1',
      H: '#99552b',
    },
    rows: [
      '......BBB.......',
      '.....BRWRB......',
      '.....BRRRB......',
      '....BBPPPBB.....',
      '...BPPPPPPPB....',
      '..BPPPYPPPPPB...',
      '.BPPPPPCPPPPPB..',
      '.BWWWWWWWWWWWB..',
      '.BBBBBBBBBBBBB..',
      '..BHHHHHHHHHB...',
      '..BHHBHHHBHHB...',
      '...BHBHHHBHB....',
      '...BHHHHHHHHB...',
      '....BBBBBBBB....',
      '................',
      '................',
    ],
    copy: {
      en: { title: 'Strawberry Cupcake', summary: 'Pink-frosted cupcake with sprinkles and cherry on top.' },
      ja: { title: 'いちごカップケーキ', summary: 'チェリーとカラースプレーが乗ったピンクのカップケーキ。' },
      ko: { title: '딸기 컵케이크', summary: '체리와 스프링클이 올라간 핑크 프로스팅 컵케이크.' },
      es: { title: 'Cupcake de Fresa', summary: 'Cupcake con glaseado rosa, chispas y guinda arriba.' },
      'pt-BR': { title: 'Cupcake de Morango', summary: 'Cupcake com cobertura rosa, confeitos e cereja.' },
      de: { title: 'Erdbeer-Cupcake', summary: 'Cupcake mit rosa Glasur, Streuseln und Kirsche.' },
      fr: { title: 'Cupcake à la Fraise', summary: 'Cupcake au glaçage rose avec vermicelles et cerise.' },
    },
  },
  {
    id: 'star',
    category: 'food',
    difficulty: 'easy',
    legend: {
      B: '#18191d',
      Y: '#f6d636',
      O: '#f27824',
      W: '#f4f5f2',
    },
    rows: [
      '.......BB.......',
      '......BYYB......',
      '.....BYYYYB.....',
      '.....BYYYYB.....',
      '.BBBBYYWWYYBBBB.',
      'BYYYYYYWWYYYYYYB',
      '.BYYYYYYYYYYYYB.',
      '..BYYBYYYYBYYB..',
      '...BYBYYYYBYB...',
      '...BYYYYYYYYB...',
      '..BYYYYOOYYYYB..',
      '..BYYYB..BYYYB..',
      '.BYYBB....BBYYB.',
      '.BBB........BBB.',
      '................',
      '................',
    ],
    copy: {
      en: { title: 'Smiling Pixel Star', summary: 'Bright golden power star with cute pixel eyes.' },
      ja: { title: 'おほしさまスター', summary: '元気な目つきの金色スター。キーホルダー向き図案。' },
      ko: { title: '반짝 픽셀 별', summary: '귀여운 눈이 달린 황금빛 픽셀 별 도안.' },
      es: { title: 'Estrella Dorada', summary: 'Estrella luminosa con ojos pixelados, ideal para principiantes.' },
      'pt-BR': { title: 'Estrela Dourada', summary: 'Estrela amarela brilhante com olhinhos retrô.' },
      de: { title: 'Goldener Stern', summary: 'Strahlend gelber Pixel-Stern mit niedlichen Retro-Augen.' },
      fr: { title: 'Étoile Dorée', summary: 'Étoile jaune vif avec petits yeux rétro.' },
    },
  },
  {
    id: 'rainbow',
    category: 'food',
    difficulty: 'easy',
    legend: {
      B: '#18191d',
      R: '#c7242b',
      O: '#f27824',
      Y: '#f6d636',
      G: '#1aa259',
      C: '#45b7d1',
      M: '#9c52b0',
      W: '#f4f5f2',
    },
    rows: [
      '................',
      '....BBBBBBBB....',
      '..BBRRRRRRRRBB..',
      '.BROOOOOOOOOORB.',
      '.BOYYYYYYYYYYOB.',
      'BOYGGGGGGGGGGYOB',
      'BYGCCBBBBBBCCGYB',
      'BYGCMBBBBBBMCGYB',
      'BBBBBBBBBBBBBBBB',
      'BWWWWB....BWWWWB',
      'WWWWWW....WWWWWW',
      'BWWWWB....BWWWWB',
      '.BBBB......BBBB.',
      '................',
      '................',
      '................',
    ],
    copy: {
      en: { title: 'Cloud & Rainbow', summary: 'Vibrant 6-band rainbow arc resting on fluffy white clouds.' },
      ja: { title: '虹と白い雲', summary: '7色の虹にふわふわ雲を合わせた明るいミニ図案。' },
      ko: { title: '무지개와 구름', summary: '하얀 구름 위에 뜬 선명한 무지개 도안.' },
      es: { title: 'Arcoíris y Nubes', summary: 'Arcoíris colorido sobre dos nubes blancas.' },
      'pt-BR': { title: 'Arco-Íris e Nuvens', summary: 'Arco-íris vibrante apoiado em duas nuvens brancas.' },
      de: { title: 'Regenbogen & Wolken', summary: 'Farbenfroher Regenbogen über zwei weißen Wolken.' },
      fr: { title: 'Arc-en-Ciel & Nuages', summary: 'Arc-en-ciel coloré posé sur deux nuages blancs.' },
    },
  },
  {
    id: 'tree',
    category: 'seasonal',
    difficulty: 'easy',
    legend: {
      B: '#18191d',
      G: '#136d45',
      L: '#1aa259',
      T: '#99552b',
      Y: '#f6d636',
    },
    rows: [
      '.......YY.......',
      '......YYYY......',
      '.......YY.......',
      '......BGGB......',
      '.....BGLGGB.....',
      '....BGLLLGG.....',
      '.....BGGGGGB....',
      '...BBGLLLLGGBB..',
      '..BGLLGGGLLLGB..',
      '...BGGGGGGGGB...',
      '.BBGGLLLLLLGGBB.',
      'BGLLLLGGGGLLLLGB',
      '.BBBBBBBBBBBBBB.',
      '......BTTB......',
      '......BTTB......',
      '.....BBBBBB.....',
    ],
    copy: {
      en: { title: 'Holiday Pine Tree', summary: 'Festive evergreen Christmas tree topped with a gold star.' },
      ja: { title: 'クリスマスツリー', summary: '金の星を飾ったもみの木のクリスマス向け図案。' },
      ko: { title: '크리스마스 트리', summary: '노란 별이 달린 귀여운 겨울 트리 도안.' },
      es: { title: 'Árbol de Navidad', summary: 'Pino navideño pixelado con estrella dorada en la cima.' },
      'pt-BR': { title: 'Árvore de Natal', summary: 'Pinheiro natalino com estrela amarela no topo.' },
      de: { title: 'Weihnachtsbaum', summary: 'Festliche Tanne mit gelbem Stern an der Spitze.' },
      fr: { title: 'Sapin de Noël', summary: 'Sapin festif surmonté d’une étoile jaune.' },
    },
  },
  {
    id: 'ghost',
    category: 'seasonal',
    difficulty: 'easy',
    legend: {
      B: '#18191d',
      C: '#45b7d1',
      L: '#f4f5f2',
      D: '#1d4f91',
    },
    rows: [
      '.....BBBBBB.....',
      '...BBCCCCCCBB...',
      '..BCCCCCCCCCCB..',
      '.BCCCCCCCCCCCCB.',
      '.BCLLCCCCCCLLCB.',
      'BCLDDCCCCCLDDCBB',
      'BCLDDCCCCCLDDCCB',
      'BCCLLCCCCCCLLCCB',
      'BCCCCCCCCCCCCCCB',
      'BCCCCCCCCCCCCCCB',
      'BCCCCCCCCCCCCCCB',
      'BCCCCCCCCCCCCCCB',
      'BCCBCCCCCCCCBCCB',
      'BCBB.BCCCCB.BBCB',
      '.BB...BBBB...BB.',
      '................',
    ],
    copy: {
      en: { title: 'Arcade Blue Ghost', summary: 'Retro Halloween & arcade ghost using only 4 clean shades.' },
      ja: { title: 'ドット絵おばけ', summary: '4色で作りやすいハロウィン＆ゲーム風のおばけ図案。' },
      ko: { title: '아케이드 꼬마 유령', summary: '4가지 색상으로 완성되는 귀여운 할로윈·아케이드 유령.' },
      es: { title: 'Fantasma Arcade', summary: 'Fantasmita retro de 4 colores para Halloween o arcade.' },
      'pt-BR': { title: 'Fantasma Arcade', summary: 'Fantasminha retrô de 4 cores para Halloween ou decoração.' },
      de: { title: 'Arcade-Geist', summary: 'Kleiner 4-Farben-Retro-Geist für Halloween oder Deko.' },
      fr: { title: 'Fantôme d’Arcade', summary: 'Petit fantôme rétro 4 couleurs pour Halloween ou déco.' },
    },
  },
  {
    id: 'snowman',
    category: 'seasonal',
    difficulty: 'easy',
    legend: {
      B: '#18191d',
      W: '#f4f5f2',
      R: '#c7242b',
      O: '#f27824',
      C: '#45b7d1',
    },
    rows: [
      '.....BBBBBB.....',
      '.....BWWWWB.....',
      '....BBBBBBBB....',
      '....BWWWWWWB....',
      '....BWBWWBWB....',
      '....BWWOOOWB....',
      '.....BBBBBB.....',
      '....BRRRRRRB....',
      '...BWWWRRWWWB...',
      '..BWWWWWWBWWWB..',
      '..BWWWWWWBWWWB..',
      '..BWWWWWWWWWWB..',
      '...BWWWWWWWWB...',
      '....BBBBBBBB....',
      '..CCCCCCCCCCCC..',
      '................',
    ],
    copy: {
      en: { title: 'Cozy Scarf Snowman', summary: 'Winter snowman with top hat, carrot nose, and red scarf.' },
      ja: { title: 'マフラー雪だるま', summary: '赤いマフラーと人参鼻の冬向け雪だるま図案。' },
      ko: { title: '목도리 눈사람', summary: '빨간 목도리와 당근 코가 귀여운 겨울 눈사람 도안.' },
      es: { title: 'Muñeco de Nieve', summary: 'Muñeco invernal con sombrero, zanahoria y bufanda roja.' },
      'pt-BR': { title: 'Boneco de Neve', summary: 'Boneco de neve com cartola e cachecol vermelho.' },
      de: { title: 'Schneemann', summary: 'Winter-Schneemann mit Zylinder und rotem Schal.' },
      fr: { title: 'Bonhomme de Neige', summary: 'Bonhomme de neige d’hiver avec chapeau haut-de-forme et écharpe rouge.' },
    },
  },
  {
    id: 'pumpkin',
    category: 'seasonal',
    difficulty: 'easy',
    legend: {
      B: '#18191d',
      G: '#1aa259',
      O: '#f27824',
      Y: '#f6d636',
    },
    rows: [
      '.......BB.......',
      '......BGGB......',
      '......BGGB......',
      '...BBBBBBBBBB...',
      '..BOOOOOOOOOOB..',
      '.BOOOOOOOOOOOOB.',
      '.BOYYOOOOOOYYOB.',
      '.BOYYOOOOOOYYOB.',
      '.BOOOOOYYOOOOOB.',
      '.BOOOOOOOOOOOOB.',
      '.BOYOOOOOOOOYOB.',
      '.BOOYYYYYYYYOOB.',
      '..BOOOOOOOOOOB..',
      '...BBBBBBBBBB...',
      '................',
      '................',
    ],
    copy: {
      en: { title: 'Glowing Jack-o’-Lantern', summary: 'Halloween pumpkin with bright yellow carved eyes and grin.' },
      ja: { title: 'ハロウィンかぼちゃ', summary: '黄色く光る目と口がかわいいジャックオーランタン図案。' },
      ko: { title: '할로윈 호박 랜턴', summary: '노란 불빛이 켜진 클래식 할로윈 잭오랜턴 도안.' },
      es: { title: 'Calabaza de Halloween', summary: 'Calabaza iluminada con ojos y sonrisa amarillos.' },
      'pt-BR': { title: 'Abóbora de Halloween', summary: 'Abóbora iluminada com olhos e sorriso amarelos.' },
      de: { title: 'Halloween-Kürbis', summary: 'Leuchtender Kürbis mit gelben Augen und Grinsen.' },
      fr: { title: 'Citrouille d’Halloween', summary: 'Citrouille lumineuse avec yeux et sourire jaunes.' },
    },
  },
];

const TEMPLATE_BY_ID = new Map<TemplateId, PixelTemplateDef>(
  PIXEL_TEMPLATES.map((t) => [t.id, t]),
);

export function isTemplateId(value: string): value is TemplateId {
  return TEMPLATE_BY_ID.has(value as TemplateId);
}

export function getTemplateById(id: string): PixelTemplateDef | null {
  return TEMPLATE_BY_ID.get(id as TemplateId) ?? null;
}

export function decodeTemplateToGrid(id: string): PixelGrid | null {
  const tpl = getTemplateById(id);
  if (!tpl) return null;
  const height = tpl.rows.length;
  const width = tpl.rows[0]?.length ?? 16;
  const cells = new Array<string | null>(width * height).fill(null);

  for (let y = 0; y < height; y += 1) {
    const row = tpl.rows[y] ?? '';
    for (let x = 0; x < width; x += 1) {
      const ch = row[x];
      if (ch && ch !== '.' && tpl.legend[ch]) {
        cells[y * width + x] = tpl.legend[ch];
      }
    }
  }
  return { width, height, cells };
}

function parseHexRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const r = Number.parseInt(clean.slice(0, 2), 16);
  const g = Number.parseInt(clean.slice(2, 4), 16);
  const b = Number.parseInt(clean.slice(4, 6), 16);
  return [
    Number.isFinite(r) ? r : 0,
    Number.isFinite(g) ? g : 0,
    Number.isFinite(b) ? b : 0,
  ];
}

// 1:1 居中平铺到 29×29 标准拼豆板上，不做小数缩放，保证每个像素恰好对应 1 颗拼豆。
export function decodeTemplateToPerlerBoard(
  id: string,
  boardWidth = 29,
  boardHeight = 29,
): { width: number; height: number; rgba: Uint8ClampedArray } | null {
  const grid = decodeTemplateToGrid(id);
  if (!grid) return null;

  const rgba = new Uint8ClampedArray(boardWidth * boardHeight * 4);
  const offsetX = Math.max(0, Math.floor((boardWidth - grid.width) / 2));
  const offsetY = Math.max(0, Math.floor((boardHeight - grid.height) / 2));

  for (let y = 0; y < grid.height; y += 1) {
    for (let x = 0; x < grid.width; x += 1) {
      const hex = grid.cells[y * grid.width + x];
      if (!hex) continue;
      const dx = x + offsetX;
      const dy = y + offsetY;
      if (dx < 0 || dx >= boardWidth || dy < 0 || dy >= boardHeight) continue;
      const [r, g, b] = parseHexRgb(hex);
      const i = (dy * boardWidth + dx) * 4;
      rgba[i] = r;
      rgba[i + 1] = g;
      rgba[i + 2] = b;
      rgba[i + 3] = 255;
    }
  }

  return { width: boardWidth, height: boardHeight, rgba };
}

export function getTemplateStats(template: PixelTemplateDef): {
  width: number;
  height: number;
  filledPixels: number;
  colorCount: number;
  colors: string[];
} {
  const height = template.rows.length;
  const width = template.rows[0]?.length ?? 16;
  const used = new Set<string>();
  let filledPixels = 0;

  for (const row of template.rows) {
    for (const ch of row) {
      if (ch !== '.' && template.legend[ch]) {
        filledPixels += 1;
        used.add(template.legend[ch]);
      }
    }
  }

  return {
    width,
    height,
    filledPixels,
    colorCount: used.size,
    colors: Array.from(used),
  };
}

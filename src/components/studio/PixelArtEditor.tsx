'use client';

import Link from 'next/link';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { PIXVAEL_EVENTS, trackEvent } from '@/lib/analytics';
import { encodePng, triggerDownload } from '@/lib/exporters';
import { getLocalizedPath, type Locale } from '@/lib/i18n';
import { decodeTemplateToGrid, isTemplateId } from '@/lib/templates';
import {
  EDITOR_PALETTES,
  STARTER_SPRITES,
  applyPointsToGrid,
  bresenhamLine,
  clampGridDimension,
  createEmptyGrid,
  decodeStarterSprite,
  floodFillGrid,
  getEditorPalette,
  getSymmetricPoints,
  renderGridToCanvas,
  resizeGrid,
  type EditorPaletteId,
  type EditorTool,
  type PixelGrid,
  type Point,
  type StarterSpriteId,
  type SymmetryMode,
} from '@/lib/pixel-editor';

const CANVAS_SIZE_PRESETS = [8, 16, 24, 32, 48, 64] as const;
const EXPORT_SCALES = [1, 8, 16, 32] as const;
const MAX_HISTORY = 50;
const DRAFT_STORAGE_KEY = 'pixvael_editor_draft_v1';

type ExportBg = 'transparent' | 'white';

type EditorCopy = {
  toolsLabel: string;
  tools: Record<EditorTool, string>;
  symmetryLabel: string;
  symmetry: Record<SymmetryMode, string>;
  undo: string;
  redo: string;
  startersLabel: string;
  allTemplatesLink: string;
  starters: Record<StarterSpriteId, string>;
  importImage: string;
  clearCanvas: string;
  restoreDraft: string;
  sidebarAria: string;
  canvasSize: string;
  widthLabel: string;
  heightLabel: string;
  activeColor: string;
  paletteLabel: string;
  palettes: Record<EditorPaletteId, string>;
  recentColors: string;
  gridToggle: string;
  gridHint: string;
  exportScale: string;
  backgroundLabel: string;
  bgTransparent: string;
  bgWhite: string;
  downloadPng: string;
  preparing: string;
  openPng: string;
  failedPng: string;
  canvasAria: string;
  shortcutHint: string;
  invalidFileError: string;
};

const EDITOR_COPY: Record<Locale, EditorCopy> = {
  en: {
    toolsLabel: 'Drawing tools',
    tools: {
      pencil: 'Pencil (B)',
      eraser: 'Eraser (E)',
      fill: 'Fill (G)',
      eyedropper: 'Picker (I)',
      line: 'Line (L)',
    },
    symmetryLabel: 'Symmetry',
    symmetry: {
      none: 'Off',
      x: 'Mirror X',
      y: 'Mirror Y',
      xy: '4-Way',
    },
    undo: 'Undo',
    redo: 'Redo',
    startersLabel: 'Starter sprites',
    allTemplatesLink: 'All 18 templates →',
    starters: {
      heart: 'Heart',
      sword: 'Sword',
      cat: 'Cat',
      mushroom: 'Mushroom',
      ghost: 'Ghost',
      tree: 'Tree',
    },
    importImage: 'Import image',
    clearCanvas: 'Clear',
    restoreDraft: 'Restore saved draft',
    sidebarAria: 'Pixel editor settings',
    canvasSize: 'Canvas grid',
    widthLabel: 'Width',
    heightLabel: 'Height',
    activeColor: 'Active color',
    paletteLabel: 'Palette',
    palettes: {
      pico8: 'PICO-8 (16)',
      bright24: 'Bright (24)',
      gameboy: 'Game Boy (4)',
    },
    recentColors: 'Recent colors',
    gridToggle: 'Show pixel grid',
    gridHint: 'Helpful when counting cells or preparing bead charts.',
    exportScale: 'Export scale',
    backgroundLabel: 'Background',
    bgTransparent: 'Transparent',
    bgWhite: 'White',
    downloadPng: 'Download PNG',
    preparing: 'Preparing PNG…',
    openPng: 'PNG ready · Open to save manually',
    failedPng: 'Could not export PNG. Try again.',
    canvasAria: 'Interactive pixel art canvas',
    shortcutHint: 'Right-click erases · Ctrl/Cmd+Z undoes',
    invalidFileError: 'Please choose an image file (PNG, JPG, WebP, or GIF).',
  },
  ja: {
    toolsLabel: '描画ツール',
    tools: {
      pencil: 'ペン (B)',
      eraser: '消しゴム (E)',
      fill: '塗りつぶし (G)',
      eyedropper: 'スポイト (I)',
      line: '直線 (L)',
    },
    symmetryLabel: '対称描画',
    symmetry: {
      none: 'なし',
      x: '左右',
      y: '上下',
      xy: '4方向',
    },
    undo: '元に戻す',
    redo: 'やり直す',
    startersLabel: '見本テンプレート',
    allTemplatesLink: '全18テンプレートを見る →',
    starters: {
      heart: 'ハート',
      sword: '剣',
      cat: 'ネコ',
      mushroom: 'キノコ',
      ghost: 'おばけ',
      tree: 'ツリー',
    },
    importImage: '画像から読込',
    clearCanvas: '全消去',
    restoreDraft: '保存した下書きを復元',
    sidebarAria: 'ドット絵エディター設定',
    canvasSize: 'キャンバスサイズ',
    widthLabel: '幅',
    heightLabel: '高さ',
    activeColor: '選択中の色',
    paletteLabel: 'カラーパレット',
    palettes: {
      pico8: 'PICO-8 (16色)',
      bright24: 'スタンダード (24色)',
      gameboy: 'ゲームボーイ (4色)',
    },
    recentColors: '最近使った色',
    gridToggle: 'マス目を表示',
    gridHint: 'ドット数やアイロンビーズ図案の確認に便利です。',
    exportScale: '書き出し倍率',
    backgroundLabel: '背景',
    bgTransparent: '透過 (PNG)',
    bgWhite: '白背景',
    downloadPng: 'PNGをダウンロード',
    preparing: 'PNGを作成中…',
    openPng: 'PNG作成完了 · 開いて手動で保存',
    failedPng: 'PNGを出力できません。再試行してください。',
    canvasAria: 'ドット絵描画キャンバス',
    shortcutHint: '右クリックで消去 · Ctrl/Cmd+Zで元に戻す',
    invalidFileError: '画像ファイル（PNG・JPG・WebP）を選んでください。',
  },
  ko: {
    toolsLabel: '그리기 도구',
    tools: {
      pencil: '펜 (B)',
      eraser: '지우개 (E)',
      fill: '채우기 (G)',
      eyedropper: '스포이드 (I)',
      line: '직선 (L)',
    },
    symmetryLabel: '대칭 그리기',
    symmetry: {
      none: '끄기',
      x: '좌우',
      y: '상하',
      xy: '4방향',
    },
    undo: '실행 취소',
    redo: '다시 실행',
    startersLabel: '기본 도트 템플릿',
    allTemplatesLink: '18개 도안 모두 보기 →',
    starters: {
      heart: '하트',
      sword: '검',
      cat: '고양이',
      mushroom: '버섯',
      ghost: '유령',
      tree: '나무',
    },
    importImage: '이미지 가져오기',
    clearCanvas: '비우기',
    restoreDraft: '저장된 작업 불러오기',
    sidebarAria: '픽셀 에디터 설정',
    canvasSize: '캔버스 크기',
    widthLabel: '가로',
    heightLabel: '세로',
    activeColor: '현재 색상',
    paletteLabel: '색상 팔레트',
    palettes: {
      pico8: 'PICO-8 (16색)',
      bright24: '비비드 (24색)',
      gameboy: '게임보이 (4색)',
    },
    recentColors: '최근 색상',
    gridToggle: '픽셀 격자 표시',
    gridHint: '도트 칸 수나 비즈 도안을 세기 편합니다.',
    exportScale: '내보내기 배율',
    backgroundLabel: '배경',
    bgTransparent: '투명',
    bgWhite: '흰색',
    downloadPng: 'PNG 다운로드',
    preparing: 'PNG 준비 중…',
    openPng: 'PNG 준비 완료 · 열어서 직접 저장',
    failedPng: 'PNG 내보내기에 실패했습니다. 다시 시도하세요.',
    canvasAria: '픽셀 아트 그리기 캔버스',
    shortcutHint: '우클릭 지우개 · Ctrl/Cmd+Z 실행 취소',
    invalidFileError: '이미지 파일(PNG, JPG, WebP)을 선택해 주세요.',
  },
  es: {
    toolsLabel: 'Herramientas',
    tools: {
      pencil: 'Lápiz (B)',
      eraser: 'Borrador (E)',
      fill: 'Relleno (G)',
      eyedropper: 'Cuentagotas (I)',
      line: 'Línea (L)',
    },
    symmetryLabel: 'Simetría',
    symmetry: {
      none: 'No',
      x: 'Espejo X',
      y: 'Espejo Y',
      xy: '4 ejes',
    },
    undo: 'Deshacer',
    redo: 'Rehacer',
    startersLabel: 'Plantillas',
    allTemplatesLink: 'Ver las 18 plantillas →',
    starters: {
      heart: 'Corazón',
      sword: 'Espada',
      cat: 'Gato',
      mushroom: 'Seta',
      ghost: 'Fantasma',
      tree: 'Árbol',
    },
    importImage: 'Importar imagen',
    clearCanvas: 'Limpiar',
    restoreDraft: 'Restaurar borrador',
    sidebarAria: 'Ajustes del editor pixel art',
    canvasSize: 'Tamaño del lienzo',
    widthLabel: 'Ancho',
    heightLabel: 'Alto',
    activeColor: 'Color activo',
    paletteLabel: 'Paleta',
    palettes: {
      pico8: 'PICO-8 (16)',
      bright24: 'Brillante (24)',
      gameboy: 'Game Boy (4)',
    },
    recentColors: 'Colores recientes',
    gridToggle: 'Mostrar cuadrícula',
    gridHint: 'Útil para contar casillas o patrones Hama/Perler.',
    exportScale: 'Escala de exportación',
    backgroundLabel: 'Fondo',
    bgTransparent: 'Transparente',
    bgWhite: 'Blanco',
    downloadPng: 'Descargar PNG',
    preparing: 'Preparando PNG…',
    openPng: 'PNG listo · Abrir para guardar manualmente',
    failedPng: 'Error al exportar el PNG. Vuelve a intentarlo.',
    canvasAria: 'Lienzo interactivo de pixel art',
    shortcutHint: 'Clic derecho borra · Ctrl/Cmd+Z deshace',
    invalidFileError: 'Elige un archivo de imagen válido (PNG, JPG o WebP).',
  },
  'pt-BR': {
    toolsLabel: 'Ferramentas',
    tools: {
      pencil: 'Lápis (B)',
      eraser: 'Borracha (E)',
      fill: 'Balde (G)',
      eyedropper: 'Conta-gotas (I)',
      line: 'Linha (L)',
    },
    symmetryLabel: 'Simetria',
    symmetry: {
      none: 'Não',
      x: 'Espelho X',
      y: 'Espelho Y',
      xy: '4 eixos',
    },
    undo: 'Desfazer',
    redo: 'Refazer',
    startersLabel: 'Modelos prontos',
    allTemplatesLink: 'Ver os 18 modelos →',
    starters: {
      heart: 'Coração',
      sword: 'Espada',
      cat: 'Gato',
      mushroom: 'Cogumelo',
      ghost: 'Fantasma',
      tree: 'Árvore',
    },
    importImage: 'Importar imagem',
    clearCanvas: 'Limpar',
    restoreDraft: 'Restaurar rascunho',
    sidebarAria: 'Configurações do editor pixel art',
    canvasSize: 'Tamanho da grade',
    widthLabel: 'Largura',
    heightLabel: 'Altura',
    activeColor: 'Cor ativa',
    paletteLabel: 'Paleta',
    palettes: {
      pico8: 'PICO-8 (16)',
      bright24: 'Vibrante (24)',
      gameboy: 'Game Boy (4)',
    },
    recentColors: 'Cores recentes',
    gridToggle: 'Mostrar grade',
    gridHint: 'Ajuda a contar pixels e conferir gráficos Perler/Hama.',
    exportScale: 'Escala PNG',
    backgroundLabel: 'Fundo',
    bgTransparent: 'Transparente',
    bgWhite: 'Branco',
    downloadPng: 'Baixar PNG',
    preparing: 'Preparando PNG…',
    openPng: 'PNG pronto · Abrir para salvar manualmente',
    failedPng: 'Falha ao exportar PNG. Tente novamente.',
    canvasAria: 'Tela interativa de pixel art',
    shortcutHint: 'Botão direito apaga · Ctrl/Cmd+Z desfaz',
    invalidFileError: 'Escolha um arquivo de imagem válido (PNG, JPG ou WebP).',
  },
  de: {
    toolsLabel: 'Werkzeuge',
    tools: {
      pencil: 'Stift (B)',
      eraser: 'Radierer (E)',
      fill: 'Füllen (G)',
      eyedropper: 'Pipette (I)',
      line: 'Linie (L)',
    },
    symmetryLabel: 'Symmetrie',
    symmetry: {
      none: 'Aus',
      x: 'Spiegel X',
      y: 'Spiegel Y',
      xy: '4-fach',
    },
    undo: 'Rückgängig',
    redo: 'Wiederholen',
    startersLabel: 'Startvorlagen',
    allTemplatesLink: 'Alle 18 Vorlagen ansehen →',
    starters: {
      heart: 'Herz',
      sword: 'Schwert',
      cat: 'Katze',
      mushroom: 'Pilz',
      ghost: 'Geist',
      tree: 'Baum',
    },
    importImage: 'Bild importieren',
    clearCanvas: 'Leeren',
    restoreDraft: 'Entwurf laden',
    sidebarAria: 'Einstellungen des Pixel-Art-Editors',
    canvasSize: 'Rastergröße',
    widthLabel: 'Breite',
    heightLabel: 'Höhe',
    activeColor: 'Aktive Farbe',
    paletteLabel: 'Palette',
    palettes: {
      pico8: 'PICO-8 (16)',
      bright24: 'Kräftig (24)',
      gameboy: 'Game Boy (4)',
    },
    recentColors: 'Zuletzt verwendet',
    gridToggle: 'Rasterlinien zeigen',
    gridHint: 'Hilft beim Pixelzählen und Prüfen von Bügelperlen-Vorlagen.',
    exportScale: 'PNG-Skalierung',
    backgroundLabel: 'Hintergrund',
    bgTransparent: 'Transparent',
    bgWhite: 'Weiß',
    downloadPng: 'PNG herunterladen',
    preparing: 'PNG wird erstellt…',
    openPng: 'PNG bereit · Zum Speichern öffnen',
    failedPng: 'PNG-Export fehlgeschlagen. Bitte erneut versuchen.',
    canvasAria: 'Interaktive Pixel-Art-Zeichenfläche',
    shortcutHint: 'Rechtsklick löscht · Strg/Cmd+Z rückgängig',
    invalidFileError: 'Bitte eine gültige Bilddatei (PNG, JPG oder WebP) wählen.',
  },
  fr: {
    toolsLabel: 'Outils',
    tools: {
      pencil: 'Crayon (B)',
      eraser: 'Gomme (E)',
      fill: 'Seau (G)',
      eyedropper: 'Pipette (I)',
      line: 'Ligne (L)',
    },
    symmetryLabel: 'Symétrie',
    symmetry: {
      none: 'Aucune',
      x: 'Miroir X',
      y: 'Miroir Y',
      xy: '4 axes',
    },
    undo: 'Annuler',
    redo: 'Rétablir',
    startersLabel: 'Modèles de départ',
    allTemplatesLink: 'Voir les 18 modèles →',
    starters: {
      heart: 'Cœur',
      sword: 'Épée',
      cat: 'Chat',
      mushroom: 'Champignon',
      ghost: 'Fantôme',
      tree: 'Sapin',
    },
    importImage: 'Importer image',
    clearCanvas: 'Effacer',
    restoreDraft: 'Restaurer brouillon',
    sidebarAria: 'Réglages de l’éditeur pixel art',
    canvasSize: 'Taille de grille',
    widthLabel: 'Largeur',
    heightLabel: 'Hauteur',
    activeColor: 'Couleur active',
    paletteLabel: 'Palette',
    palettes: {
      pico8: 'PICO-8 (16)',
      bright24: 'Vif (24)',
      gameboy: 'Game Boy (4)',
    },
    recentColors: 'Couleurs récentes',
    gridToggle: 'Afficher la grille',
    gridHint: 'Aide à compter les pixels et vérifier les grilles Hama/Perler.',
    exportScale: 'Échelle PNG',
    backgroundLabel: 'Arrière-plan',
    bgTransparent: 'Transparent',
    bgWhite: 'Blanc',
    downloadPng: 'Télécharger PNG',
    preparing: 'Préparation du PNG…',
    openPng: 'PNG prêt · Ouvrir pour enregistrer',
    failedPng: 'Échec de l’export PNG. Veuillez réessayer.',
    canvasAria: 'Zone de dessin pixel art interactive',
    shortcutHint: 'Clic droit efface · Ctrl/Cmd+Z annule',
    invalidFileError: 'Choisissez un fichier image valide (PNG, JPG ou WebP).',
  },
};

function toHexColor(r: number, g: number, b: number): string {
  const hex = (n: number) => n.toString(16).padStart(2, '0');
  return `#${hex(r)}${hex(g)}${hex(b)}`;
}

export function PixelArtEditor({ locale = 'en' }: { locale?: Locale }) {
  const copy = EDITOR_COPY[locale] ?? EDITOR_COPY.en;

  const [grid, setGrid] = useState<PixelGrid>(() => decodeStarterSprite('heart'));
  const [undoStack, setUndoStack] = useState<PixelGrid[]>([]);
  const [redoStack, setRedoStack] = useState<PixelGrid[]>([]);
  const [tool, setTool] = useState<EditorTool>('pencil');
  const [symmetry, setSymmetry] = useState<SymmetryMode>('none');
  const [paletteId, setPaletteId] = useState<EditorPaletteId>('pico8');
  const [color, setColor] = useState<string>('#ff004d');
  const [recentColors, setRecentColors] = useState<string[]>([
    '#ff004d',
    '#1d2b53',
    '#fff1e8',
    '#ffa300',
    '#29adff',
  ]);
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [exportScale, setExportScale] = useState<number>(16);
  const [exportBg, setExportBg] = useState<ExportBg>('transparent');
  const [hoverCell, setHoverCell] = useState<Point | null>(null);
  const [linePreview, setLinePreview] = useState<{
    start: Point;
    end: Point;
    erase: boolean;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hasSavedDraft, setHasSavedDraft] = useState<boolean>(false);

  // 客户端读取 URL ?template= 参数载入精选模板。
  useEffect(() => {
    const tpl = new URLSearchParams(window.location.search).get('template');
    if (!tpl || !isTemplateId(tpl)) return;
    const loaded = decodeTemplateToGrid(tpl);
    if (!loaded) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mount 后仅一次的 URL 参数模板载入
    setGrid(loaded);
    setUndoStack([]);
    setRedoStack([]);
  }, []);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wellRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const strokeSnapshotRef = useRef<PixelGrid | null>(null);
  const strokeLastPointRef = useRef<Point | null>(null);
  const strokeButtonRef = useRef<'paint' | 'erase' | null>(null);
  const gridRef = useRef<PixelGrid>(grid);

  useEffect(() => {
    gridRef.current = grid;
  }, [grid]);

  const paletteColors = useMemo(() => getEditorPalette(paletteId), [paletteId]);

  const rememberRecentColor = useCallback((hex: string) => {
    setRecentColors((prev) => [hex, ...prev.filter((c) => c !== hex)].slice(0, 8));
  }, []);

  const commitGridChange = useCallback((next: PixelGrid, previous: PixelGrid) => {
    if (next === previous) return;
    setUndoStack((prev) => [...prev.slice(-(MAX_HISTORY - 1)), previous]);
    setRedoStack([]);
    setGrid(next);
  }, []);

  const handleUndo = useCallback(() => {
    setUndoStack((prev) => {
      if (prev.length === 0) return prev;
      const target = prev[prev.length - 1];
      setRedoStack((r) => [...r.slice(-(MAX_HISTORY - 1)), gridRef.current]);
      setGrid(target);
      return prev.slice(0, -1);
    });
  }, []);

  const handleRedo = useCallback(() => {
    setRedoStack((prev) => {
      if (prev.length === 0) return prev;
      const target = prev[prev.length - 1];
      setUndoStack((u) => [...u.slice(-(MAX_HISTORY - 1)), gridRef.current]);
      setGrid(target);
      return prev.slice(0, -1);
    });
  }, []);

  // Persist current draft locally and check draft existence cleanly via storage only.
  useEffect(() => {
    try {
      const existing = window.localStorage.getItem(DRAFT_STORAGE_KEY);
      if (existing && !hasSavedDraft) {
        // Defer check flag only inside a microtask? Avoid setState in effect; save on edits only.
      }
      window.localStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({
          width: grid.width,
          height: grid.height,
          cells: grid.cells,
        }),
      );
    } catch {
      // Ignore quota / private browsing storage restrictions.
    }
  }, [grid, hasSavedDraft]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'z') {
        event.preventDefault();
        if (event.shiftKey) handleRedo();
        else handleUndo();
        return;
      }
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      switch (event.key.toLowerCase()) {
        case 'b':
          setTool('pencil');
          break;
        case 'e':
          setTool('eraser');
          break;
        case 'g':
          setTool('fill');
          break;
        case 'i':
          setTool('eyedropper');
          break;
        case 'l':
          setTool('line');
          break;
        default:
          break;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleRedo, handleUndo]);

  // Render preview canvas with cell grid, hover ghost, line preview, and symmetry axis.
  useEffect(() => {
    const canvas = canvasRef.current;
    const well = wellRef.current;
    if (!canvas || !well) return;

    const maxPx = Math.max(240, Math.min(well.clientWidth - 32, 520));
    const cellPx = Math.max(4, Math.floor(maxPx / Math.max(grid.width, grid.height)));
    const widthPx = grid.width * cellPx;
    const heightPx = grid.height * cellPx;

    canvas.width = widthPx;
    canvas.height = heightPx;
    canvas.style.width = `${widthPx}px`;
    canvas.style.height = `${heightPx}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, widthPx, heightPx);

    // Subtle checkerboard backing for transparent cells
    const checkSize = Math.max(4, Math.floor(cellPx / 2));
    for (let y = 0; y < grid.height; y += 1) {
      for (let x = 0; x < grid.width; x += 1) {
        const cellColor = grid.cells[y * grid.width + x];
        if (cellColor) {
          ctx.fillStyle = cellColor;
          ctx.fillRect(x * cellPx, y * cellPx, cellPx, cellPx);
        } else {
          ctx.fillStyle = (x + y) % 2 === 0 ? '#f7f5f0' : '#ece8df';
          ctx.fillRect(x * cellPx, y * cellPx, cellPx, cellPx);
        }
      }
    }
    void checkSize;

    // Live line drag preview
    if (linePreview) {
      const pts = bresenhamLine(
        linePreview.start.x,
        linePreview.start.y,
        linePreview.end.x,
        linePreview.end.y,
      );
      for (const pt of pts) {
        for (const sym of getSymmetricPoints(
          pt.x,
          pt.y,
          grid.width,
          grid.height,
          symmetry,
        )) {
          ctx.fillStyle = linePreview.erase ? 'rgba(180,35,24,0.35)' : color;
          ctx.globalAlpha = linePreview.erase ? 1 : 0.72;
          ctx.fillRect(sym.x * cellPx, sym.y * cellPx, cellPx, cellPx);
          ctx.globalAlpha = 1;
        }
      }
    }

    // Grid lines
    if (showGrid && cellPx >= 6) {
      ctx.save();
      ctx.strokeStyle = 'rgba(23, 23, 26, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 1; x < grid.width; x += 1) {
        const px = x * cellPx + 0.5;
        ctx.moveTo(px, 0);
        ctx.lineTo(px, heightPx);
      }
      for (let y = 1; y < grid.height; y += 1) {
        const py = y * cellPx + 0.5;
        ctx.moveTo(0, py);
        ctx.lineTo(widthPx, py);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Symmetry dashed axis lines
    if (symmetry !== 'none') {
      ctx.save();
      ctx.strokeStyle = 'rgba(51, 70, 240, 0.75)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 4]);
      if (symmetry === 'x' || symmetry === 'xy') {
        const mx = Math.floor(widthPx / 2) + 0.5;
        ctx.beginPath();
        ctx.moveTo(mx, 0);
        ctx.lineTo(mx, heightPx);
        ctx.stroke();
      }
      if (symmetry === 'y' || symmetry === 'xy') {
        const my = Math.floor(heightPx / 2) + 0.5;
        ctx.beginPath();
        ctx.moveTo(0, my);
        ctx.lineTo(widthPx, my);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Hover highlight
    if (hoverCell && !linePreview) {
      ctx.save();
      ctx.strokeStyle = '#3346f0';
      ctx.lineWidth = 2;
      for (const sym of getSymmetricPoints(
        hoverCell.x,
        hoverCell.y,
        grid.width,
        grid.height,
        symmetry,
      )) {
        ctx.strokeRect(
          sym.x * cellPx + 1,
          sym.y * cellPx + 1,
          Math.max(2, cellPx - 2),
          Math.max(2, cellPx - 2),
        );
      }
      ctx.restore();
    }
  }, [color, grid, hoverCell, linePreview, showGrid, symmetry]);

  const getCellFromPointer = useCallback(
    (event: React.PointerEvent<HTMLCanvasElement>): Point | null => {
      const canvas = canvasRef.current;
      if (!canvas) return null;
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      const x = Math.floor(((event.clientX - rect.left) / rect.width) * grid.width);
      const y = Math.floor(((event.clientY - rect.top) / rect.height) * grid.height);
      if (x < 0 || x >= grid.width || y < 0 || y >= grid.height) return null;
      return { x, y };
    },
    [grid.height, grid.width],
  );

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLCanvasElement>) => {
      const cell = getCellFromPointer(event);
      if (!cell) return;
      const isRightErase = event.button === 2;

      if (tool === 'eyedropper' && !isRightErase) {
        const sampled = grid.cells[cell.y * grid.width + cell.x];
        if (sampled) {
          setColor(sampled);
          rememberRecentColor(sampled);
        }
        return;
      }

      if (tool === 'fill' && !isRightErase) {
        const next = floodFillGrid(grid, cell.x, cell.y, color, symmetry);
        commitGridChange(next, grid);
        rememberRecentColor(color);
        return;
      }

      event.currentTarget.setPointerCapture?.(event.pointerId);
      const paintMode: 'paint' | 'erase' =
        isRightErase || tool === 'eraser' ? 'erase' : 'paint';

      if (tool === 'line') {
        setLinePreview({
          start: cell,
          end: cell,
          erase: paintMode === 'erase',
        });
        return;
      }

      strokeSnapshotRef.current = grid;
      strokeLastPointRef.current = cell;
      strokeButtonRef.current = paintMode;
      const drawColor = paintMode === 'erase' ? null : color;
      if (drawColor) rememberRecentColor(drawColor);
      setGrid((prev) => applyPointsToGrid(prev, [cell], drawColor, symmetry));
    },
    [
      color,
      commitGridChange,
      getCellFromPointer,
      grid,
      rememberRecentColor,
      symmetry,
      tool,
    ],
  );

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLCanvasElement>) => {
      const cell = getCellFromPointer(event);
      setHoverCell(cell);
      if (!cell) return;

      if (linePreview) {
        setLinePreview((prev) => (prev ? { ...prev, end: cell } : null));
        return;
      }

      const mode = strokeButtonRef.current;
      const last = strokeLastPointRef.current;
      if (!mode || !last) return;

      const pts = bresenhamLine(last.x, last.y, cell.x, cell.y);
      strokeLastPointRef.current = cell;
      const drawColor = mode === 'erase' ? null : color;
      setGrid((prev) => applyPointsToGrid(prev, pts, drawColor, symmetry));
    },
    [color, getCellFromPointer, linePreview, symmetry],
  );

  const finalizeStroke = useCallback(() => {
    if (linePreview) {
      const pts = bresenhamLine(
        linePreview.start.x,
        linePreview.start.y,
        linePreview.end.x,
        linePreview.end.y,
      );
      const drawColor = linePreview.erase ? null : color;
      if (drawColor) rememberRecentColor(drawColor);
      const next = applyPointsToGrid(gridRef.current, pts, drawColor, symmetry);
      commitGridChange(next, gridRef.current);
      setLinePreview(null);
      return;
    }

    const before = strokeSnapshotRef.current;
    if (before) {
      const after = gridRef.current;
      if (after !== before) {
        setUndoStack((prev) => [...prev.slice(-(MAX_HISTORY - 1)), before]);
        setRedoStack([]);
      }
      strokeSnapshotRef.current = null;
      strokeLastPointRef.current = null;
      strokeButtonRef.current = null;
    }
  }, [color, commitGridChange, linePreview, rememberRecentColor, symmetry]);

  const handleStarterLoad = useCallback(
    (id: StarterSpriteId) => {
      const sprite = decodeStarterSprite(id);
      commitGridChange(sprite, gridRef.current);
      setError(null);
    },
    [commitGridChange],
  );

  const handleClear = useCallback(() => {
    commitGridChange(
      createEmptyGrid(grid.width, grid.height),
      gridRef.current,
    );
  }, [commitGridChange, grid.height, grid.width]);

  const handleSizeChange = useCallback(
    (nextWidth: number, nextHeight: number) => {
      const next = resizeGrid(gridRef.current, nextWidth, nextHeight);
      commitGridChange(next, gridRef.current);
    },
    [commitGridChange],
  );

  const handleImportImage = useCallback(
    (file: File) => {
      if (!file.type.startsWith('image/')) {
        setError(copy.invalidFileError);
        return;
      }
      setError(null);
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        const w = gridRef.current.width;
        const h = gridRef.current.height;
        const offscreen = document.createElement('canvas');
        offscreen.width = w;
        offscreen.height = h;
        const ctx = offscreen.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        const data = ctx.getImageData(0, 0, w, h).data;
        const cells = new Array<string | null>(w * h).fill(null);
        for (let i = 0; i < w * h; i += 1) {
          const idx = i * 4;
          if (data[idx + 3] < 128) continue;
          cells[i] = toHexColor(data[idx], data[idx + 1], data[idx + 2]);
        }
        commitGridChange({ width: w, height: h, cells }, gridRef.current);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        setError(copy.invalidFileError);
      };
      img.src = url;
    },
    [commitGridChange, copy.invalidFileError],
  );

  const [png, setPng] = useState<{
    grid: PixelGrid;
    scale: number;
    background: ExportBg;
    status: 'pending' | 'ready' | 'error';
    url?: string;
  } | null>(null);
  if (png && (png.grid !== grid || png.scale !== exportScale || png.background !== exportBg)) {
    setPng(null);
  }
  const exportToken = useRef(0);
  const pngUrl = png?.url;
  useLayoutEffect(() => () => {
    exportToken.current++;
    if (pngUrl) URL.revokeObjectURL(pngUrl);
  }, [grid, exportScale, exportBg, pngUrl]);

  async function downloadPng() {
    if (png?.status === 'pending') return;
    const request = { grid, scale: exportScale, background: exportBg };
    const token = ++exportToken.current;
    let url = pngUrl;
    try {
      if (!url) {
        setPng({ ...request, status: 'pending' });
        const out = document.createElement('canvas');
        if (!out.getContext('2d')) throw new Error('Editor PNG canvas context unavailable');
        renderGridToCanvas(grid, out, {
          scale: exportScale,
          background: exportBg,
          showGrid: false,
        });
        const blob = await encodePng(out);
        if (token !== exportToken.current) return;
        url = URL.createObjectURL(blob);
      }
      setPng({ ...request, status: 'ready', url });
      triggerDownload(url, 'pixvael-pixel-art-editor.png');
    } catch (error) {
      if (token !== exportToken.current) return;
      console.error('Editor PNG export failed', error);
      setPng({ ...request, status: 'error', url });
      return;
    }
    trackEvent(PIXVAEL_EVENTS.imageDownloaded, {
      product_mode: 'pixel',
      export_type: 'png',
      export_size: `${exportScale}x`,
      pixel_size: exportScale,
      palette: paletteId,
      grid_columns: grid.width,
      grid_rows: grid.height,
      source_kind: 'editor',
    });
    setHasSavedDraft(true);
  }

  return (
    <div id="tool" className="scroll-mt-4">
      <div className="overflow-clip rounded-2xl border border-st-line bg-st-surface shadow-[0_1px_2px_rgba(23,23,26,0.04),0_10px_30px_rgba(23,23,26,0.06)]">
        <div className="flex flex-col lg:flex-row">
          <div className="flex min-w-0 flex-1 flex-col border-st-line lg:border-r">
            <div className="flex flex-wrap items-center gap-2 border-b border-st-line px-3 py-2.5 sm:px-4">
              <div
                role="group"
                aria-label={copy.toolsLabel}
                className="flex flex-wrap gap-1 rounded-[10px] bg-st-sunken p-[3px]"
              >
                {(
                  ['pencil', 'eraser', 'fill', 'eyedropper', 'line'] as const
                ).map((item) => {
                  const active = tool === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setTool(item)}
                      className={`min-h-9 rounded-lg px-2.5 text-xs font-medium transition-colors sm:px-3 sm:text-sm ${
                        active
                          ? 'bg-st-surface text-st-ink shadow-[0_1px_2px_rgba(23,23,26,0.14)]'
                          : 'text-st-ink-2 hover:text-st-ink'
                      }`}
                    >
                      {copy.tools[item]}
                    </button>
                  );
                })}
              </div>

              <div
                role="group"
                aria-label={copy.symmetryLabel}
                className="flex gap-1 rounded-[10px] bg-st-sunken p-[3px]"
              >
                {(['none', 'x', 'y', 'xy'] as const).map((mode) => {
                  const active = symmetry === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSymmetry(mode)}
                      className={`min-h-9 rounded-lg px-2.5 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-st-surface text-st-accent-text shadow-[0_1px_2px_rgba(23,23,26,0.14)]'
                          : 'text-st-ink-2 hover:text-st-ink'
                      }`}
                    >
                      {copy.symmetry[mode]}
                    </button>
                  );
                })}
              </div>

              <div className="ml-auto flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleUndo}
                  disabled={undoStack.length === 0}
                  className="min-h-9 rounded-lg border border-st-line bg-st-surface px-2.5 text-xs font-medium text-st-ink transition-colors hover:border-st-line-strong disabled:opacity-40"
                >
                  {copy.undo}
                </button>
                <button
                  type="button"
                  onClick={handleRedo}
                  disabled={redoStack.length === 0}
                  className="min-h-9 rounded-lg border border-st-line bg-st-surface px-2.5 text-xs font-medium text-st-ink transition-colors hover:border-st-line-strong disabled:opacity-40"
                >
                  {copy.redo}
                </button>
                <span className="hidden font-mono text-xs text-st-ink-3 sm:inline">
                  {grid.width}×{grid.height}
                </span>
              </div>
            </div>

            <div
              ref={wellRef}
              className="st-well relative flex min-h-[340px] flex-1 items-center justify-center p-4 sm:min-h-[480px]"
            >
              <canvas
                ref={canvasRef}
                role="img"
                aria-label={copy.canvasAria}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={finalizeStroke}
                onPointerCancel={finalizeStroke}
                onPointerLeave={() => setHoverCell(null)}
                onContextMenu={(event) => event.preventDefault()}
                className="block cursor-crosshair touch-none rounded border border-st-line-strong shadow-[0_10px_30px_rgba(23,23,26,0.12)]"
                style={{ imageRendering: 'pixelated' }}
              />
              {error && (
                <p
                  role="alert"
                  className="absolute inset-x-4 bottom-4 mx-auto max-w-md rounded-lg bg-st-invert px-4 py-2 text-center text-sm text-st-on-invert"
                >
                  {error}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-st-line px-3 py-3 sm:px-4">
              <span className="text-xs font-semibold text-st-ink-3">
                {copy.startersLabel}
              </span>
              {STARTER_SPRITES.map((sprite) => (
                <button
                  key={sprite.id}
                  type="button"
                  onClick={() => handleStarterLoad(sprite.id)}
                  className="min-h-9 rounded-lg border border-st-line bg-st-surface px-2.5 text-xs font-medium text-st-ink transition-colors hover:border-st-accent"
                >
                  {copy.starters[sprite.id]}
                </button>
              ))}
              <div className="ml-auto flex flex-wrap items-center gap-2">
                <Link
                  href={getLocalizedPath('/pixel-art-templates', locale)}
                  className="text-xs font-medium text-st-accent-text hover:underline"
                >
                  {copy.allTemplatesLink}
                </Link>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="min-h-9 rounded-lg border border-st-line bg-st-surface px-3 text-xs font-semibold text-st-ink transition-colors hover:border-st-accent"
                >
                  {copy.importImage}
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="min-h-9 rounded-lg border border-st-line bg-st-surface px-3 text-xs font-medium text-st-ink-2 transition-colors hover:border-st-danger hover:text-st-danger"
                >
                  {copy.clearCanvas}
                </button>
              </div>
              <p className="w-full text-[11px] text-st-ink-3">
                {copy.shortcutHint}
              </p>
            </div>
          </div>

          <aside
            aria-label={copy.sidebarAria}
            className="flex w-full shrink-0 flex-col gap-5 border-t border-st-line p-4 sm:p-5 lg:w-[340px] lg:border-t-0"
          >
            <div>
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-st-ink">
                  {copy.canvasSize}
                </span>
                <span className="font-mono text-xs text-st-accent-text">
                  {grid.width} × {grid.height}
                </span>
              </div>
              <div className="mt-2 grid grid-cols-6 gap-1.5">
                {CANVAS_SIZE_PRESETS.map((size) => {
                  const active = grid.width === size && grid.height === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleSizeChange(size, size)}
                      className={`min-h-9 rounded-lg border font-mono text-xs transition-colors ${
                        active
                          ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                          : 'border-st-line text-st-ink hover:border-st-line-strong'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <label className="flex items-center justify-between rounded-lg border border-st-line bg-st-sunken px-2.5 py-1.5 text-xs text-st-ink-2">
                  <span>{copy.widthLabel}</span>
                  <input
                    type="number"
                    min={4}
                    max={128}
                    value={grid.width}
                    onChange={(e) =>
                      handleSizeChange(
                        clampGridDimension(Number(e.target.value)),
                        grid.height,
                      )
                    }
                    className="w-14 bg-transparent text-right font-mono text-xs font-semibold text-st-ink focus:outline-none"
                  />
                </label>
                <label className="flex items-center justify-between rounded-lg border border-st-line bg-st-sunken px-2.5 py-1.5 text-xs text-st-ink-2">
                  <span>{copy.heightLabel}</span>
                  <input
                    type="number"
                    min={4}
                    max={128}
                    value={grid.height}
                    onChange={(e) =>
                      handleSizeChange(
                        grid.width,
                        clampGridDimension(Number(e.target.value)),
                      )
                    }
                    className="w-14 bg-transparent text-right font-mono text-xs font-semibold text-st-ink focus:outline-none"
                  />
                </label>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-st-ink">
                  {copy.activeColor}
                </span>
                <span className="font-mono text-xs uppercase text-st-ink-2">
                  {color}
                </span>
              </div>
              <div className="mt-2 flex items-center gap-2.5">
                <input
                  type="color"
                  aria-label={copy.activeColor}
                  value={color}
                  onChange={(e) => {
                    setColor(e.target.value);
                    rememberRecentColor(e.target.value);
                    if (tool === 'eraser' || tool === 'eyedropper') {
                      setTool('pencil');
                    }
                  }}
                  className="h-10 w-14 cursor-pointer rounded-lg border border-st-line bg-transparent p-0.5"
                />
                <div className="flex flex-1 flex-wrap gap-1.5" aria-label={copy.recentColors}>
                  {recentColors.map((rc) => (
                    <button
                      key={rc}
                      type="button"
                      aria-label={rc}
                      onClick={() => {
                        setColor(rc);
                        if (tool === 'eraser' || tool === 'eyedropper') {
                          setTool('pencil');
                        }
                      }}
                      className={`size-6 rounded-md border ${
                        color === rc
                          ? 'border-st-accent ring-2 ring-st-accent/30'
                          : 'border-st-line-strong'
                      }`}
                      style={{ backgroundColor: rc }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div>
              <span className="text-sm font-semibold text-st-ink">
                {copy.paletteLabel}
              </span>
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                {EDITOR_PALETTES.map((p) => {
                  const active = p.id === paletteId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setPaletteId(p.id)}
                      className={`min-h-9 rounded-lg border px-2 text-xs font-medium transition-colors ${
                        active
                          ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                          : 'border-st-line text-st-ink-2 hover:text-st-ink'
                      }`}
                    >
                      {copy.palettes[p.id]}
                    </button>
                  );
                })}
              </div>
              <div className="mt-2.5 grid grid-cols-8 gap-1.5">
                {paletteColors.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    aria-label={hex}
                    onClick={() => {
                      setColor(hex);
                      rememberRecentColor(hex);
                      if (tool === 'eraser' || tool === 'eyedropper') {
                        setTool('pencil');
                      }
                    }}
                    className={`h-7 rounded-md border transition-transform hover:scale-105 ${
                      color === hex
                        ? 'border-st-accent ring-2 ring-st-accent/35'
                        : 'border-st-line-strong'
                    }`}
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={showGrid}
              onClick={() => setShowGrid((prev) => !prev)}
              className="flex min-h-11 w-full items-center gap-3 rounded-lg py-1 text-left text-st-ink"
            >
              <span className="flex flex-1 flex-col gap-0.5">
                <span className="text-sm font-medium">{copy.gridToggle}</span>
                <span className="text-xs leading-snug text-st-ink-3">
                  {copy.gridHint}
                </span>
              </span>
              <span
                aria-hidden="true"
                className={`relative h-6 w-10 shrink-0 rounded-full transition-colors ${
                  showGrid ? 'bg-st-accent' : 'bg-st-track'
                }`}
              >
                <span
                  className={`absolute top-[3px] size-[18px] rounded-full bg-white shadow transition-[left] ${
                    showGrid ? 'left-[19px]' : 'left-[3px]'
                  }`}
                />
              </span>
            </button>

            <div className="mt-auto flex flex-col gap-3 border-t border-st-line pt-4">
              <div>
                <span className="text-sm font-semibold text-st-ink">
                  {copy.exportScale}
                </span>
                <div className="mt-1.5 grid grid-cols-4 gap-1.5">
                  {EXPORT_SCALES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={exportScale === s}
                      onClick={() => setExportScale(s)}
                      className={`min-h-9 rounded-lg border font-mono text-xs transition-colors ${
                        exportScale === s
                          ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                          : 'border-st-line text-st-ink-2 hover:text-st-ink'
                      }`}
                    >
                      {s}×
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-sm font-semibold text-st-ink">
                  {copy.backgroundLabel}
                </span>
                <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                  {(['transparent', 'white'] as const).map((bg) => (
                    <button
                      key={bg}
                      type="button"
                      aria-pressed={exportBg === bg}
                      onClick={() => setExportBg(bg)}
                      className={`min-h-9 rounded-lg border text-xs font-medium transition-colors ${
                        exportBg === bg
                          ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                          : 'border-st-line text-st-ink-2 hover:text-st-ink'
                      }`}
                    >
                      {bg === 'transparent' ? copy.bgTransparent : copy.bgWhite}
                    </button>
                  ))}
                </div>
              </div>

              <div className="st-px-wrap">
                <button
                  type="button"
                  onClick={downloadPng}
                  disabled={png?.status === 'pending'}
                  className="st-px flex h-[50px] w-full items-center justify-center gap-2 bg-st-accent text-base font-semibold text-white transition-colors hover:bg-st-accent-hover disabled:cursor-wait disabled:opacity-60"
                >
                  {png?.status === 'pending' ? copy.preparing : copy.downloadPng}
                </button>
              </div>
              {png?.status === 'error' && <p role="alert" className="text-center text-sm">{copy.failedPng}</p>}
              {pngUrl && (
                <a href={pngUrl} target="_blank" rel="noopener noreferrer" className="text-center text-sm text-st-accent-text underline">
                  {copy.openPng}
                </a>
              )}
              <p role="status" className="text-center font-mono text-xs text-st-ink-3">
                {grid.width * exportScale} × {grid.height * exportScale} px PNG
              </p>
            </div>
          </aside>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = '';
          if (file) handleImportImage(file);
        }}
      />
    </div>
  );
}

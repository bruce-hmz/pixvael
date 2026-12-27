import { normalizeBaseRoute, type Locale } from '@/lib/i18n';
import { PALETTES } from '@/lib/palettes';

const KEY = 'pixvael:studio-language';
const FAILURE: Record<Locale, string> = {
  en: 'Could not switch languages. Your work is still here. Wait for the image to load or try a smaller image.',
  ja: '言語を切り替えられませんでした。作業内容は保持されています。読み込みを待つか、小さい画像をお試しください。',
  ko: '언어를 변경하지 못했습니다. 작업은 그대로 유지됩니다. 이미지 로딩을 기다리거나 더 작은 이미지를 사용하세요.',
  es: 'No se pudo cambiar el idioma. Tu trabajo sigue aquí. Espera a que cargue la imagen o prueba una más pequeña.',
  'pt-BR': 'Não foi possível mudar o idioma. Seu trabalho continua aqui. Aguarde o carregamento ou tente uma imagem menor.',
  de: 'Sprache konnte nicht gewechselt werden. Deine Arbeit bleibt erhalten. Warte kurz oder nutze ein kleineres Bild.',
  fr: 'Impossible de changer de langue. Votre travail est conservé. Patientez ou essayez une image plus petite.',
};

export type StudioTransfer = {
  source: { id: string; label: string; png?: string };
  pixelSize: number;
  paletteId: string;
  dither: boolean;
  showGrid: boolean;
  view: 'pixel' | 'compare' | 'original';
  split: number;
  exportSize: 'source' | 'grid' | 'double';
};

// The language controls and studio share a document, but locale changes can reload it.
let readStudio: (() => StudioTransfer | null) | undefined;

export function registerStudio(read: () => StudioTransfer | null) {
  readStudio = read;
  return () => {
    if (readStudio === read) readStudio = undefined;
  };
}

export function prepareLanguageSwitch(target: string, locale: Locale) {
  if (!readStudio) return true;
  try {
    const state = readStudio();
    if (state) {
      sessionStorage.setItem(KEY, JSON.stringify({ target, time: Date.now(), state }));
      return true;
    }
  } catch (error) {
    console.warn('Could not transfer the current studio session', error);
  }
  window.alert(FAILURE[locale]);
  return false;
}

export function takeStudioTransfer(): StudioTransfer | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    sessionStorage.removeItem(KEY);
    const { target, time, state } = JSON.parse(raw);
    if (normalizeBaseRoute(location.pathname) !== normalizeBaseRoute(target) ||
        !Number.isFinite(time) || Math.abs(Date.now() - time) > 60_000 ||
        typeof state?.source?.id !== 'string' || typeof state.source.label !== 'string' ||
        (state.source.png !== undefined && !/^data:image\/png;base64,/.test(state.source.png)) ||
        !Number.isInteger(state.pixelSize) || state.pixelSize < 2 || state.pixelSize > 32 ||
        !PALETTES.some(({ id }) => id === state.paletteId) ||
        typeof state.dither !== 'boolean' || typeof state.showGrid !== 'boolean' ||
        !Number.isInteger(state.split) || state.split < 0 || state.split > 100 ||
        !['pixel', 'compare', 'original'].includes(state.view) ||
        !['grid', 'source', 'double'].includes(state.exportSize)) return null;
    return state;
  } catch (error) {
    console.warn('Could not read the studio language switch', error);
    return null;
  }
}

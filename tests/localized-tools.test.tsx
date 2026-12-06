// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MinecraftBannerLetters } from '../src/components/MinecraftBannerLetters';
import { CraftPatternStudio } from '../src/components/studio/CraftPatternStudio';
import { PixelArtEditor } from '../src/components/studio/PixelArtEditor';
import { TemplateGallery } from '../src/components/studio/TemplateGallery';

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
    {
      clearRect: () => {},
      fillRect: () => {},
      beginPath: () => {},
      moveTo: () => {},
      lineTo: () => {},
      arc: () => {},
      fill: () => {},
      stroke: () => {},
      strokeRect: () => {},
      fillText: () => {},
      save: () => {},
      restore: () => {},
      setLineDash: () => {},
    } as unknown as CanvasRenderingContext2D,
  );
  window.history.replaceState({}, '', '/');
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  window.history.replaceState({}, '', '/');
});

describe('Localized tools and ?template= handoff', () => {
  it('CraftPatternStudio renders Japanese Perler controls and loads ?template=cat', () => {
    window.history.replaceState({}, '', '/ja/perler-bead-pattern-maker?template=cat');
    render(<CraftPatternStudio mode="perler" locale="ja" />);
    expect(screen.getByText('1. 元画像を選択')).toBeInTheDocument();
    expect(screen.getByText('読込中: template-cat.png')).toBeInTheDocument();
    expect(screen.getByText('29×29プレートへ等倍配置済み')).toBeInTheDocument();
    expect(screen.getByText('印刷用図案 PNG を保存')).toBeInTheDocument();
  });

  it('MinecraftBannerLetters renders Korean Loom and dye controls', () => {
    render(<MinecraftBannerLetters locale="ko" />);
    expect(screen.getByText('/ 마크 현수막 글자 조합기')).toBeInTheDocument();
    expect(screen.getByText('전체 단어 PNG 저장')).toBeInTheDocument();
    expect(screen.getByText('하얀색')).toBeInTheDocument();
  });

  it('PixelArtEditor loads ?template=frog without throwing', () => {
    window.history.replaceState({}, '', '/ja/pixel-art-editor?template=frog');
    render(<PixelArtEditor locale="ja" />);
    expect(screen.getByText('全18テンプレートを見る →')).toBeInTheDocument();
    expect(screen.getByLabelText('ドット絵描画キャンバス')).toBeInTheDocument();
  });

  it('TemplateGallery filters by category and generates ?template= links', () => {
    render(<TemplateGallery mode="pixel" locale="en" />);
    expect(screen.getByText('18 free editable templates')).toBeInTheDocument();
    const editLinks = screen.getAllByRole('link', { name: 'Edit in Pixel Editor' });
    expect(editLinks.some((a) => a.getAttribute('href')?.includes('/pixel-art-editor?template='))).toBe(true);

    fireEvent.click(screen.getByRole('button', { name: 'Holiday & Seasonal' }));
    expect(screen.getByText('4 free editable templates')).toBeInTheDocument();
  });
});

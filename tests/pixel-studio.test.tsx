// @vitest-environment jsdom
// 新版转换器 PixelStudio 的界面契约。和 pixel-converter.test 一样不跑真实转换
// (jsdom 没有 canvas 和 Worker),只验证控件、状态切换和锚点。

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { PixelStudio } from '../src/components/studio/PixelStudio';
import { prepareLanguageSwitch, takeStudioTransfer } from '../src/lib/studio-language';
import { isStudioPath } from '../src/lib/studio';

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
    {} as unknown as CanvasRenderingContext2D,
  );
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe('PixelStudio', () => {
  it('keeps the #tool anchor and the shared file input id', () => {
    const { container } = render(<PixelStudio />);
    expect(container.querySelector('#tool')).not.toBeNull();
    expect(container.querySelector('#pixvael-image-input')).not.toBeNull();
  });

  it('shows upload, samples and download controls before any conversion', () => {
    render(<PixelStudio />);
    expect(screen.getByRole('button', { name: /upload your image/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Portrait' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /download png/i })).toBeDisabled();
    expect(screen.getByText('Loading sample…')).toBeInTheDocument();
  });

  it('discards old PNGs and pending exports when switching sizes and back', async () => {
    vi.useFakeTimers();
    vi.stubGlobal('Image', class {
      naturalWidth = 24;
      naturalHeight = 12;
      onload?: () => void;
      set src(value: string) { if (value) this.onload?.(); }
    });
    vi.stubGlobal('Worker', class {
      onmessage?: (event: { data: { result: { width: number; height: number } } }) => void;
      postMessage() { this.onmessage?.({ data: { result: { width: 2, height: 1 } } }); }
      terminate() {}
    });
    vi.mocked(HTMLCanvasElement.prototype.getContext).mockReturnValue({
      drawImage: vi.fn(),
      putImageData: vi.fn(),
      getImageData: () => ({ data: new Uint8ClampedArray(24 * 12 * 4) }),
    } as unknown as CanvasRenderingContext2D);
    const callbacks: BlobCallback[] = [];
    vi.spyOn(HTMLCanvasElement.prototype, 'toBlob').mockImplementation((callback) => { callbacks.push(callback); });
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    const revoke = vi.fn();
    vi.stubGlobal('URL', class extends URL {
      static createObjectURL() { return 'blob:preview'; }
      static revokeObjectURL = revoke;
    });
    render(<PixelStudio />);
    act(() => { vi.advanceTimersByTime(70); });
    const download = screen.getByRole('button', { name: 'Download PNG' });
    const switchBack = () => {
      fireEvent.click(screen.getByRole('button', { name: '2×' }));
      fireEvent.click(screen.getByRole('button', { name: 'Full size' }));
    };
    fireEvent.click(download);
    expect(download).toBeDisabled();
    switchBack();
    expect(download).toBeEnabled();
    fireEvent.click(download);
    await act(async () => callbacks[1](new Blob(['PNG'])));
    await act(async () => callbacks[0](null));
    expect(click).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/Open to save manually/)).toHaveAttribute('href', 'blob:preview');
    switchBack();
    expect(revoke).toHaveBeenCalledWith('blob:preview');
    expect(screen.queryByText(/Open to save manually/)).toBeNull();
    expect(download).toBeEnabled();
  });

  it('starts in compare view with the default palette selected', () => {
    render(<PixelStudio defaultPaletteId="retro" />);
    expect(screen.getByRole('button', { name: 'Compare' })).toHaveAttribute('aria-pressed', 'true');
    const retro = screen.getAllByRole('button', { name: /PICO-8/ });
    expect(retro[0]).toHaveAttribute('aria-pressed', 'true');
  });

  it('switches palette, block size and view from the controls', () => {
    render(<PixelStudio />);
    fireEvent.click(screen.getAllByRole('button', { name: /Game Boy/ })[0]);
    expect(screen.getAllByRole('button', { name: /Game Boy/ })[0]).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(screen.getByRole('button', { name: '24 pixel blocks' }));
    expect(screen.getByText('24 px')).toBeInTheDocument();
    expect(screen.getByLabelText('Block size')).toHaveValue('24');

    fireEvent.click(screen.getByRole('button', { name: 'Original' }));
    expect(screen.getByRole('button', { name: 'Original' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('toggles dithering and the preview grid as switches', () => {
    render(<PixelStudio />);
    const dither = screen.getByRole('switch', { name: /dithering/i });
    expect(dither).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(dither);
    expect(dither).toHaveAttribute('aria-checked', 'true');
  });

  it('rejects files that are not images', () => {
    const { container } = render(<PixelStudio />);
    const input = container.querySelector('#pixvael-image-input') as HTMLInputElement;
    const file = new File(['hello'], 'notes.txt', { type: 'text/plain' });
    fireEvent.change(input, { target: { files: [file] } });
    expect(screen.getByRole('alert')).toHaveTextContent(/image file/i);
  });

  it('sets data-pixvael-import-ready for the Chrome extension while mounted', () => {
    render(<PixelStudio />);
    expect(document.documentElement.dataset.pixvaelImportReady).toBe('true');
    cleanup();
    expect(document.documentElement.dataset.pixvaelImportReady).toBeUndefined();
  });
});

describe('PixelStudio language switch', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.mocked(HTMLCanvasElement.prototype.getContext).mockReturnValue({
      drawImage: vi.fn(),
    } as unknown as CanvasRenderingContext2D);
    vi.stubGlobal('Image', class {
      naturalWidth = 1280;
      naturalHeight = 680;
      onload?: () => void;
      set src(value: string) { if (value) this.onload?.(); }
    });
  });

  afterEach(() => {
    sessionStorage.clear();
    history.replaceState(null, '', '/');
  });

  it('restores the selected sample and controls exactly once on the target route', () => {
    render(<PixelStudio />);
    fireEvent.click(screen.getByRole('button', { name: 'Cat' }));
    fireEvent.click(screen.getByRole('button', { name: '24 pixel blocks' }));
    fireEvent.click(screen.getAllByRole('button', { name: /Game Boy/ })[0]);
    fireEvent.click(screen.getByRole('button', { name: '2×' }));
    fireEvent.change(screen.getByRole('slider', { name: /Drag to compare/ }), { target: { value: '73' } });
    fireEvent.click(screen.getByRole('button', { name: 'Original' }));
    for (const toggle of screen.getAllByRole('switch')) fireEvent.click(toggle);
    expect(prepareLanguageSwitch('/ja', 'en')).toBe(true);
    cleanup();
    history.pushState(null, '', '/ja/');
    render(<PixelStudio locale="ja" />);
    for (const name of ['ネコ', '元画像', '2×']) {
      expect(screen.getByRole('button', { name })).toHaveAttribute('aria-pressed', 'true');
    }
    expect(screen.getByLabelText('ドットサイズ')).toHaveValue('24');
    expect(screen.getAllByRole('button', { name: /ゲームボーイ/ })[0]).toHaveAttribute('aria-pressed', 'true');
    for (const toggle of screen.getAllByRole('switch')) expect(toggle).toBeChecked();
    fireEvent.click(screen.getByRole('button', { name: '比較' }));
    expect(screen.getByRole('slider', { name: /スライダー/ })).toHaveValue('73');
    expect(takeStudioTransfer()).toBeNull();
    cleanup();
    render(<PixelStudio locale="ja" />);
    expect(screen.getByLabelText('ドットサイズ')).toHaveValue('12');
  });

  it('leaves the original session intact when storage is full and rejects other routes', () => {
    render(<PixelStudio />);
    const alert = vi.spyOn(window, 'alert').mockImplementation(() => {});
    vi.spyOn(Storage.prototype, 'setItem').mockImplementationOnce(() => {
      throw new DOMException('Full', 'QuotaExceededError');
    });
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    expect(prepareLanguageSwitch('/es', 'en')).toBe(false);
    expect(alert).toHaveBeenCalledOnce();
    expect(prepareLanguageSwitch('/es', 'en')).toBe(true);
    history.pushState(null, '', '/es/pixel-art-converter');
    expect(takeStudioTransfer()).toBeNull();
    expect(sessionStorage.length).toBe(0);
  });
});

describe('isStudioPath', () => {
  it('matches migrated pages with or without a trailing slash', () => {
    expect(isStudioPath('/image-to-pixel-art')).toBe(true);
    expect(isStudioPath('/image-to-pixel-art/')).toBe(true);
    expect(isStudioPath('/')).toBe(true);
    expect(isStudioPath('/tutorials')).toBe(true);
    expect(isStudioPath('/minecraft-pixel-art')).toBe(true);
    expect(isStudioPath(null)).toBe(false);
  });
});

describe('PixelLanding variants', () => {
  it('renders the studio converter for pixel pages', async () => {
    const { PixelLanding } = await import('../src/components/PixelLanding');
    const { container } = render(
      <PixelLanding eyebrow="/ test" title="Test page" description="Desc" />,
    );
    expect(container.querySelector('[data-theme="studio"]')).not.toBeNull();
    expect(screen.getByRole('heading', { level: 1, name: 'Test page' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /upload your image/i })).toBeInTheDocument();
  });

  it('renders the studio shell and Minecraft converter for Minecraft pages', async () => {
    const { PixelLanding } = await import('../src/components/PixelLanding');
    const { container } = render(
      <PixelLanding
        mode="minecraft"
        minecraftTool="generator"
        eyebrow="/ test"
        title="Test page"
        description="Desc"
      />,
    );
    expect(container.querySelector('[data-theme="studio"]')).not.toBeNull();
    expect(screen.getByRole('heading', { level: 1, name: 'Test page' })).toBeInTheDocument();
    expect(screen.getAllByText('Choose a build image').length).toBeGreaterThanOrEqual(1);
  });
});

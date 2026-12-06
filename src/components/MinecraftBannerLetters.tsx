'use client';

import { useMemo, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import {
  BANNER_GLYPHS,
  DYE_BY_ID,
  MINECRAFT_DYES,
  buildBannerGiveCommand,
  calculateWordMaterials,
  drawBanner20x40,
  normalizeBannerWord,
  patternShapes20x40,
  resolveBannerLayers,
  type GiveCommandFormat,
  type MinecraftDyeId,
  type ResolvedBannerLayer,
} from '@/lib/minecraft-banners';
import { BANNER_LETTERS_COPY, DYE_NAMES } from '@/lib/tool-i18n';

const WORD_PRESETS = ['MINECRAFT', 'WELCOME', 'SHOP', 'SPAWN', 'HOME', 'PVP'] as const;

function BannerSvg({
  bgColor,
  layers,
  className = 'w-16 h-32',
  title,
}: {
  bgColor: MinecraftDyeId;
  layers: ResolvedBannerLayer[];
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 20 40"
      className={`${className} block border border-black/80 shadow-sm`}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      shapeRendering="crispEdges"
    >
      <rect x={0} y={0} width={20} height={40} fill={DYE_BY_ID[bgColor].hex} />
      {layers.map((layer, index) => (
        <g key={`${layer.pattern}-${layer.color}-${index}`} fill={layer.hex}>
          {patternShapes20x40(layer.pattern).map((shape, shapeIndex) => {
            if (shape.kind === 'rect') {
              return (
                <rect
                  key={shapeIndex}
                  x={shape.x}
                  y={shape.y}
                  width={shape.w}
                  height={shape.h}
                />
              );
            }
            if (shape.kind === 'border') {
              const t = shape.thickness;
              return (
                <g key={shapeIndex}>
                  <rect x={0} y={0} width={20} height={t} />
                  <rect x={0} y={40 - t} width={20} height={t} />
                  <rect x={0} y={0} width={t} height={40} />
                  <rect x={20 - t} y={0} width={t} height={40} />
                </g>
              );
            }
            return <polygon key={shapeIndex} points={shape.points} />;
          })}
        </g>
      ))}
    </svg>
  );
}

function DyePicker({
  label,
  value,
  dyeNames,
  onChange,
}: {
  label: string;
  value: MinecraftDyeId;
  dyeNames: Record<MinecraftDyeId, string>;
  onChange: (dye: MinecraftDyeId) => void;
}) {
  const active = DYE_BY_ID[value];
  const activeName = dyeNames[value] ?? active.name;
  return (
    <div>
      <div className="flex items-center justify-between font-mono text-xs">
        <span className="uppercase text-st-ink">{label}</span>
        <span className="text-st-accent-text">{activeName}</span>
      </div>
      <div className="mt-2 grid grid-cols-8 gap-1.5" role="radiogroup" aria-label={label}>
        {MINECRAFT_DYES.map((dye) => {
          const selected = dye.id === value;
          const localizedDyeName = dyeNames[dye.id] ?? dye.name;
          return (
            <button
              key={dye.id}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={`${label}: ${localizedDyeName}`}
              title={localizedDyeName}
              onClick={() => onChange(dye.id)}
              className={`h-7 w-full cursor-pointer border transition-transform ${
                selected
                  ? 'scale-105 border-2 border-st-accent ring-1 ring-st-accent'
                  : 'border-white/25 hover:scale-105 hover:border-white/80'
              }`}
              style={{ backgroundColor: dye.hex }}
            />
          );
        })}
      </div>
    </div>
  );
}

export function MinecraftBannerLetters({ locale = 'en' }: { locale?: Locale }) {
  const copy = BANNER_LETTERS_COPY[locale] ?? BANNER_LETTERS_COPY.en;
  const dyeNames = DYE_NAMES[locale] ?? DYE_NAMES.en;

  const [rawWord, setRawWord] = useState('MINECRAFT');
  const [fgColor, setFgColor] = useState<MinecraftDyeId>('white');
  const [bgColor, setBgColor] = useState<MinecraftDyeId>('black');
  const [selectedChar, setSelectedChar] = useState('M');
  const [commandFormat, setCommandFormat] = useState<GiveCommandFormat>('1.20.5+');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const normalizedWord = useMemo(() => normalizeBannerWord(rawWord, 20), [rawWord]);
  const activeChar = useMemo(() => {
    if (selectedChar && BANNER_GLYPHS.some((g) => g.char === selectedChar)) {
      return selectedChar;
    }
    return normalizedWord[0] ?? 'A';
  }, [normalizedWord, selectedChar]);

  const activeLayers = useMemo(
    () => resolveBannerLayers(activeChar, fgColor, bgColor),
    [activeChar, fgColor, bgColor],
  );

  const materials = useMemo(
    () => calculateWordMaterials(normalizedWord, fgColor, bgColor),
    [normalizedWord, fgColor, bgColor],
  );

  const activeCommand = useMemo(
    () => buildBannerGiveCommand(activeChar, fgColor, bgColor, commandFormat),
    [activeChar, fgColor, bgColor, commandFormat],
  );

  const allWordCommands = useMemo(
    () =>
      Array.from(normalizedWord)
        .map((ch) => buildBannerGiveCommand(ch, fgColor, bgColor, commandFormat))
        .join('\n'),
    [normalizedWord, fgColor, bgColor, commandFormat],
  );

  async function copyText(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 1800);
    } catch {
      setCopiedKey(null);
    }
  }

  function downloadWordPng() {
    const chars = Array.from(normalizedWord);
    if (chars.length === 0) return;
    const bannerW = 80;
    const bannerH = 160;
    const gap = 16;
    const pad = 28;
    const labelH = 26;
    const canvas = document.createElement('canvas');
    canvas.width = pad * 2 + chars.length * bannerW + (chars.length - 1) * gap;
    canvas.height = pad * 2 + bannerH + labelH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#0a0f0c';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    chars.forEach((ch, index) => {
      const bx = pad + index * (bannerW + gap);
      const by = pad;
      const layers = resolveBannerLayers(ch, fgColor, bgColor);
      drawBanner20x40(ctx, bx, by, bannerW, bannerH, bgColor, layers);
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, bannerW, bannerH);
      ctx.fillStyle = '#d7e2d9';
      ctx.font = 'bold 16px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(ch === ' ' ? 'SPACE' : ch, bx + bannerW / 2, by + bannerH + 20);
    });

    const link = document.createElement('a');
    const safeName = normalizedWord.replace(/[^A-Z0-9]+/g, '-').toLowerCase() || 'banners';
    link.download = `minecraft-banner-${safeName}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  const letters = BANNER_GLYPHS.filter((g) => g.category === 'letter');
  const digitsAndSymbols = BANNER_GLYPHS.filter((g) => g.category !== 'letter' && g.char !== ' ');

  return (
    <div id="tool" className="rounded-2xl border border-st-line bg-st-surface overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-st-line bg-st-sunken px-4 py-3 sm:px-6">
        <div>
          <p className="font-mono text-xs uppercase text-st-accent-text">
            {copy.eyebrow}
          </p>
          <h2 className="mt-1 text-lg font-bold text-st-ink sm:text-xl">
            {copy.heading}
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-full border border-st-line bg-st-surface px-3 py-1.5 text-sm text-st-ink-2">{copy.badgePatterns}</span>
          <span className="rounded-full border border-st-line bg-st-surface px-3 py-1.5 text-sm text-st-ink-2">{copy.badgeEditions}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="grid gap-5 border-b border-st-line bg-st-sunken p-4 sm:p-6 lg:grid-cols-[1.15fr_1fr_1fr]">
        <div>
          <div className="flex items-center justify-between font-mono text-xs">
            <label htmlFor="banner-word-input" className="uppercase text-st-ink">
              {copy.wordLabel}
            </label>
            <span className="text-st-ink-2">{normalizedWord.length}/20</span>
          </div>
          <input
            id="banner-word-input"
            type="text"
            maxLength={20}
            value={rawWord}
            onChange={(event) => {
              const next = event.target.value;
              setRawWord(next);
              const cleaned = normalizeBannerWord(next, 20);
              if (cleaned.length > 0 && !cleaned.includes(activeChar)) {
                setSelectedChar(cleaned[0]);
              }
            }}
            placeholder={copy.wordPlaceholder}
            className="rounded-lg border border-st-line bg-st-surface text-st-ink focus-visible:border-st-accent focus-visible:outline-none mt-2 w-full px-3 py-2.5 font-mono text-base uppercase tracking-[0.14em]"
          />
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {WORD_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  setRawWord(preset);
                  setSelectedChar(preset[0]);
                }}
                className="cursor-pointer border border-st-line-strong bg-st-sunken px-2.5 py-1 font-mono text-[11px] text-st-ink-2 transition-colors hover:border-st-accent hover:text-st-accent-text"
              >
                {preset}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setFgColor(bgColor);
                setBgColor(fgColor);
              }}
              className="cursor-pointer border border-st-accent/50 bg-st-accent-tint px-2.5 py-1 font-mono text-[11px] text-st-accent-text transition-colors hover:border-st-accent"
            >
              {copy.swapColors}
            </button>
          </div>
        </div>

        <DyePicker label={copy.letterDye} value={fgColor} dyeNames={dyeNames} onChange={setFgColor} />
        <DyePicker label={copy.bgBanner} value={bgColor} dyeNames={dyeNames} onChange={setBgColor} />
      </div>

      {/* Word Banner Strip */}
      <div className="st-well border-b border-st-line p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs uppercase text-st-ink-2">
            {copy.previewHint}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={downloadWordPng}
              disabled={normalizedWord.length === 0}
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-st-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-st-accent-hover cursor-pointer px-3 py-1.5 text-xs disabled:opacity-40"
            >
              {copy.downloadWordPng}
            </button>
            <button
              type="button"
              onClick={() => copyText(allWordCommands, 'all-cmds')}
              disabled={normalizedWord.length === 0}
              className="cursor-pointer border rounded-xl border-st-line-strong bg-st-surface px-3 py-1.5 font-mono text-xs text-st-ink transition-colors hover:border-st-accent hover:text-st-accent-text disabled:opacity-40"
            >
              {copiedKey === 'all-cmds' ? copy.copiedAll : copy.copyAllCmds(normalizedWord.length)}
            </button>
          </div>
        </div>

        {normalizedWord.length === 0 ? (
          <p className="py-10 text-center font-mono text-sm text-st-ink-2">
            {copy.emptyWordHint}
          </p>
        ) : (
          <div className="mt-4 flex flex-wrap items-end justify-center gap-3 py-2">
            {Array.from(normalizedWord).map((ch, index) => {
              const layers = resolveBannerLayers(ch, fgColor, bgColor);
              const isSelected = ch === activeChar;
              return (
                <button
                  key={`${ch}-${index}`}
                  type="button"
                  onClick={() => setSelectedChar(ch)}
                  aria-pressed={isSelected}
                  className={`group flex cursor-pointer flex-col items-center p-1.5 transition-all ${
                    isSelected
                      ? 'bg-st-accent-tint ring-2 ring-st-accent'
                      : 'hover:bg-st-sunken'
                  }`}
                >
                  <span className="h-1.5 w-[70px] rounded-xs bg-[#8a6843]" aria-hidden="true" />
                  <BannerSvg
                    bgColor={bgColor}
                    layers={layers}
                    className="h-32 w-16"
                    title={`Minecraft banner for ${ch === ' ' ? copy.spaceLabel : ch}`}
                  />
                  <span className="mt-1.5 font-mono text-xs font-bold text-st-ink group-hover:text-st-accent-text">
                    {ch === ' ' ? copy.spaceLabel : ch}
                  </span>
                  <span className="font-mono text-[10px] text-st-ink-2">
                    {copy.stepUnit(layers.length)}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Step-by-Step Loom Recipe + Word Survival Materials */}
      <div className="grid gap-6 border-b border-st-line p-4 sm:p-6 lg:grid-cols-[1.55fr_1fr]">
        <div className="rounded-2xl border border-st-line bg-st-surface p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-xs uppercase text-st-accent-text">
                {copy.loomStepsEyebrow}
              </p>
              <h3 className="mt-1 text-xl font-bold text-st-ink">
                {copy.letterHeading(activeChar === ' ' ? copy.spaceLabel : activeChar, activeLayers.length)}
              </h3>
            </div>
            <span className="rounded-full border border-st-line bg-st-surface px-3 py-1.5 text-sm text-st-ink-2">
              {copy.baseBadge(dyeNames[bgColor])}
            </span>
          </div>

          <ol className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            <li className="flex items-center gap-3 border border-st-line bg-st-sunken p-2.5">
              <BannerSvg bgColor={bgColor} layers={[]} className="h-16 w-8 shrink-0" />
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-st-accent-text">{copy.step0Base}</p>
                <p className="text-xs font-bold text-st-ink">
                  {copy.baseBannerLabel(dyeNames[bgColor])}
                </p>
                <p className="text-[11px] text-st-ink-2">{copy.baseRecipe}</p>
              </div>
            </li>
            {activeLayers.map((layer, index) => (
              <li
                key={`${layer.pattern}-${index}`}
                className="flex items-center gap-3 border border-st-line bg-st-sunken p-2.5"
              >
                <BannerSvg
                  bgColor={bgColor}
                  layers={activeLayers.slice(0, index + 1)}
                  className="h-16 w-8 shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-st-accent-text">
                    {copy.stepPrefix} {index + 1}
                  </p>
                  <p className="truncate text-xs font-bold text-st-ink" title={layer.loomName}>
                    {layer.shortLabel}
                  </p>
                  <p className="truncate text-[11px] text-st-ink-2" title={layer.loomName}>
                    {dyeNames[layer.color]} {copy.dyeSuffix} · {layer.loomName.split(' (')[0]}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          {/* /give command box */}
          <div className="mt-5 border-t border-st-line pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs uppercase text-st-ink">
                {copy.javaGiveLabel}
              </p>
              <div className="flex gap-1.5 font-mono text-[11px]">
                {(['1.20.5+', 'legacy'] as const).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    aria-pressed={commandFormat === fmt}
                    onClick={() => setCommandFormat(fmt)}
                    className={`cursor-pointer border px-2 py-0.5 ${
                      commandFormat === fmt
                        ? 'border-st-accent bg-st-accent-tint text-st-accent-text'
                        : 'border-st-line-strong text-st-ink-2 hover:text-st-ink'
                    }`}
                  >
                    {fmt === '1.20.5+' ? '1.20.5 – 1.21+' : '1.13 – 1.20.4'}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              <code className="block flex-1 overflow-x-auto border rounded-lg border-st-line bg-st-sunken px-3 py-2 font-mono text-xs text-st-accent-text">
                {activeCommand}
              </code>
              <button
                type="button"
                onClick={() => copyText(activeCommand, 'single-cmd')}
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-st-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-st-accent-hover shrink-0 cursor-pointer px-3 py-2 text-xs"
              >
                {copiedKey === 'single-cmd' ? copy.copied : copy.copyGive}
              </button>
            </div>
          </div>
        </div>

        {/* Survival Materials Summary */}
        <div className="rounded-2xl border border-st-line bg-st-surface p-4 sm:p-5">
          <p className="font-mono text-xs uppercase text-st-accent-text">
            {copy.materialsEyebrow}
          </p>
          <h3 className="mt-1 text-xl font-bold text-st-ink">
            {copy.materialsHeading(normalizedWord || '—')}
          </h3>
          <dl className="mt-4 space-y-2.5 text-sm">
            <div className="flex items-center justify-between border-b border-st-line pb-2">
              <dt className="text-st-ink-2">{copy.baseBannersRow(dyeNames[bgColor])}</dt>
              <dd className="font-mono font-bold text-st-ink">{materials.bannerCount}</dd>
            </div>
            <div className="flex items-center justify-between border-b border-st-line pb-2">
              <dt className="text-st-ink-2">{copy.woolRow(dyeNames[bgColor])}</dt>
              <dd className="font-mono font-bold text-st-ink">{materials.woolCount}</dd>
            </div>
            <div className="flex items-center justify-between border-b border-st-line pb-2">
              <dt className="text-st-ink-2">{copy.sticksRow}</dt>
              <dd className="font-mono font-bold text-st-ink">{materials.stickCount}</dd>
            </div>
            {materials.dyeCounts.map((dye) => (
              <div key={dye.color} className="flex items-center justify-between border-b border-st-line pb-2">
                <dt className="flex items-center gap-2 text-st-ink-2">
                  <span
                    className="inline-block size-3.5 border border-white/30"
                    style={{ backgroundColor: dye.hex }}
                    aria-hidden="true"
                  />
                  {dyeNames[dye.color]} {copy.dyeSuffix}
                </dt>
                <dd className="font-mono font-bold text-st-accent-text">{dye.count}</dd>
              </div>
            ))}
            <div className="flex items-center justify-between pt-1">
              <dt className="text-st-ink-2">{copy.totalStepsRow}</dt>
              <dd className="font-mono font-bold text-st-ink">{materials.totalSteps}</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs leading-5 text-st-ink-2">
            {copy.duplicateTip(dyeNames[bgColor])}
          </p>
        </div>
      </div>

      {/* Full A–Z and 0–9 Interactive Alphabet Grid */}
      <div className="p-4 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="font-mono text-xs uppercase text-st-accent-text">
              {copy.alphabetEyebrow}
            </p>
            <h3 className="mt-1 text-xl font-bold text-st-ink">
              {copy.alphabetHeading}
            </h3>
          </div>
          <p className="font-mono text-xs text-st-ink-2">
            {copy.alphabetHint}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-4 gap-2.5 sm:grid-cols-6 md:grid-cols-9 lg:grid-cols-13">
          {letters.map((glyph) => {
            const layers = resolveBannerLayers(glyph.char, fgColor, bgColor);
            const selected = glyph.char === activeChar;
            return (
              <button
                key={glyph.char}
                type="button"
                aria-label={`Inspect banner letter ${glyph.char}`}
                aria-pressed={selected}
                onClick={() => setSelectedChar(glyph.char)}
                className={`flex cursor-pointer flex-col items-center border p-2 transition-colors ${
                  selected
                    ? 'border-st-accent bg-st-accent-tint'
                    : 'border-st-line bg-st-sunken hover:border-st-accent'
                }`}
              >
                <BannerSvg bgColor={bgColor} layers={layers} className="h-20 w-10" />
                <span className="mt-1.5 font-mono text-xs font-bold text-st-ink">
                  {glyph.char}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 grid grid-cols-4 gap-2.5 sm:grid-cols-6 md:grid-cols-13">
          {digitsAndSymbols.map((glyph) => {
            const layers = resolveBannerLayers(glyph.char, fgColor, bgColor);
            const selected = glyph.char === activeChar;
            return (
              <button
                key={glyph.char}
                type="button"
                aria-label={`Inspect banner character ${glyph.char}`}
                aria-pressed={selected}
                onClick={() => setSelectedChar(glyph.char)}
                className={`flex cursor-pointer flex-col items-center border p-2 transition-colors ${
                  selected
                    ? 'border-st-accent bg-st-accent-tint'
                    : 'border-st-line bg-st-sunken hover:border-st-accent'
                }`}
              >
                <BannerSvg bgColor={bgColor} layers={layers} className="h-20 w-10" />
                <span className="mt-1.5 font-mono text-xs font-bold text-st-ink">
                  {glyph.char}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

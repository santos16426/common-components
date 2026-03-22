"use client";

import { useCallback, useMemo, useState } from "react";
import { Countdown } from "@/components/countdown/Countdown";
import type {
  CountdownLabels,
  CountdownSeparatorVariant,
  CountdownVisualStyle,
} from "@/components/countdown/types";
import {
  ConfigContainer,
  LivePreviewContainer,
  ShowcaseLayout,
  ShowcaseSectionTitle,
  useShowcaseView,
} from "@/components/showcase";
import { useCopySnippet } from "@/hooks/use-copy-snippet";

const FONT_STACKS = [
  { label: "Inter", value: "var(--font-inter), ui-sans-serif, sans-serif" },
  {
    label: "Geist",
    value: "var(--font-geist-sans), ui-sans-serif, sans-serif",
  },
  { label: "System UI", value: "ui-sans-serif, system-ui, sans-serif" },
  { label: "Courier New", value: "'Courier New', Courier, monospace" },
] as const;

const DEFAULT_LABELS: CountdownLabels = {
  days: "Days",
  hours: "Hours",
  minutes: "Minutes",
  seconds: "Seconds",
};

export default function CountdownShowcasePage() {
  const { view } = useShowcaseView();
  const [targetDateIso, setTargetDateIso] = useState("2026-03-29T12:01");
  const [expiredMessage, setExpiredMessage] = useState("Time's Up!");
  const [labels, setLabels] = useState<CountdownLabels>(DEFAULT_LABELS);
  const [gapPx, setGapPx] = useState(8);
  const [showDays, setShowDays] = useState(true);
  const [showHours, setShowHours] = useState(true);
  const [showMinutes, setShowMinutes] = useState(true);
  const [showSeconds, setShowSeconds] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [showSeparator, setShowSeparator] = useState(false);
  const [separatorVariant, setSeparatorVariant] =
    useState<CountdownSeparatorVariant>("colon");
  const [visualStyle, setVisualStyle] = useState<CountdownVisualStyle>("cards");
  const [fontKey, setFontKey] =
    useState<(typeof FONT_STACKS)[number]["label"]>("Inter");
  const [fontWeight, setFontWeight] = useState(700);
  const [wrapperBackground, setWrapperBackground] = useState("transparent");
  const [cardBackground, setCardBackground] = useState("#111111");
  const [numberColor, setNumberColor] = useState("#FFFFFF");
  const [labelColor, setLabelColor] = useState("#888888");
  const [accentColor, setAccentColor] = useState("#FF00CC");
  const [numberSizePx, setNumberSizePx] = useState(48);
  const [labelSizePx, setLabelSizePx] = useState(12);
  const [borderRadiusPx, setBorderRadiusPx] = useState(12);
  const [wrapperPaddingPx, setWrapperPaddingPx] = useState(40);

  const fontFamily = useMemo(() => {
    const f = FONT_STACKS.find((x) => x.label === fontKey);
    return f?.value ?? FONT_STACKS[0].value;
  }, [fontKey]);

  const copySnippet = useCallback(() => {
    const labelsLiteral = JSON.stringify(labels, null, 2);
    return [
      `import { Countdown } from "@/components/countdown/Countdown";`,
      `import type { CountdownLabels } from "@/components/countdown/types";`,
      ``,
      `const labels: CountdownLabels = ${labelsLiteral};`,
      ``,
      `export function Example() {`,
      `  return (`,
      `    <Countdown`,
      `      targetDateIso="${targetDateIso}"`,
      `      expiredMessage={${JSON.stringify(expiredMessage)}}`,
      `      labels={labels}`,
      `      gapPx={${gapPx}}`,
      `      showDays={${showDays}}`,
      `      showHours={${showHours}}`,
      `      showMinutes={${showMinutes}}`,
      `      showSeconds={${showSeconds}}`,
      `      showLabels={${showLabels}}`,
      `      showSeparator={${showSeparator}}`,
      `      separatorVariant="${separatorVariant}"`,
      `      visualStyle="${visualStyle}"`,
      `      fontFamily={${JSON.stringify(fontFamily)}}`,
      `      fontWeight={${fontWeight}}`,
      `      wrapperBackground="${wrapperBackground}"`,
      `      cardBackground="${cardBackground}"`,
      `      numberColor="${numberColor}"`,
      `      labelColor="${labelColor}"`,
      `      accentColor="${accentColor}"`,
      `      numberSizePx={${numberSizePx}}`,
      `      labelSizePx={${labelSizePx}}`,
      `      borderRadiusPx={${borderRadiusPx}}`,
      `      wrapperPaddingPx={${wrapperPaddingPx}}`,
      `    />`,
      `  );`,
      `}`,
    ].join("\n");
  }, [
    targetDateIso,
    expiredMessage,
    labels,
    gapPx,
    showDays,
    showHours,
    showMinutes,
    showSeconds,
    showLabels,
    showSeparator,
    separatorVariant,
    visualStyle,
    fontFamily,
    fontWeight,
    wrapperBackground,
    cardBackground,
    numberColor,
    labelColor,
    accentColor,
    numberSizePx,
    labelSizePx,
    borderRadiusPx,
    wrapperPaddingPx,
  ]);

  const { copy, isCopied } = useCopySnippet(copySnippet);
  const codeExample = useMemo(() => copySnippet(), [copySnippet]);

  function toggleRow(
    label: string,
    value: boolean,
    onToggle: () => void,
  ) {
    return (
      <label className="flex items-center justify-between gap-3">
        <span className="text-sm text-zinc-400">{label}</span>
        <button
          type="button"
          role="switch"
          aria-checked={value}
          onClick={onToggle}
          className={`relative h-7 w-12 rounded-full transition-colors ${value ? "bg-pink-600" : "bg-zinc-700"}`}
        >
          <span
            className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white transition-transform ${value ? "translate-x-5" : ""}`}
          />
        </button>
      </label>
    );
  }

  const countdownProps = {
    targetDateIso,
    expiredMessage,
    labels,
    gapPx,
    showDays,
    showHours,
    showMinutes,
    showSeconds,
    showLabels,
    showSeparator,
    separatorVariant,
    visualStyle,
    fontFamily,
    fontWeight,
    wrapperBackground,
    cardBackground,
    numberColor,
    labelColor,
    accentColor,
    numberSizePx,
    labelSizePx,
    borderRadiusPx,
    wrapperPaddingPx,
  };

  const inputClass =
    "w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white outline-none focus:border-pink-500/60";
  const isWrapperTransparent =
    wrapperBackground.trim().toLowerCase() === "transparent";

  return (
    <ShowcaseLayout>
      <ConfigContainer className="order-1 min-h-0 lg:order-2">
        <div className="space-y-3">
          <ShowcaseSectionTitle>Content</ShowcaseSectionTitle>
          <label className="block space-y-1">
            <span className="text-sm text-zinc-400">Target date</span>
            <input
              type="datetime-local"
              value={targetDateIso}
              onChange={(e) => setTargetDateIso(e.target.value)}
              className={inputClass}
            />
          </label>
          <label className="block space-y-1">
            <span className="text-sm text-zinc-400">Expired message</span>
            <input
              className={inputClass}
              value={expiredMessage}
              onChange={(e) => setExpiredMessage(e.target.value)}
            />
          </label>
          <div className="grid gap-2 sm:grid-cols-2">
            {(
              [
                ["days", labels.days, "Days label"] as const,
                ["hours", labels.hours, "Hours label"] as const,
                ["minutes", labels.minutes, "Minutes label"] as const,
                ["seconds", labels.seconds, "Seconds label"] as const,
              ] as const
            ).map(([key, val, title]) => (
              <label key={key} className="block space-y-1">
                <span className="text-sm text-zinc-400">{title}</span>
                <input
                  className={inputClass}
                  value={val}
                  onChange={(e) =>
                    setLabels((prev) => ({ ...prev, [key]: e.target.value }))
                  }
                />
              </label>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <ShowcaseSectionTitle>Layout</ShowcaseSectionTitle>
          <label className="block space-y-1">
            <span className="flex justify-between text-sm text-zinc-400">
              <span>Gap</span>
              <span className="font-mono text-zinc-300">{gapPx}px</span>
            </span>
            <input
              type="range"
              min={0}
              max={48}
              step={1}
              value={gapPx}
              onChange={(e) => setGapPx(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
          </label>
          {toggleRow("Show days", showDays, () => setShowDays((v) => !v))}
          {toggleRow("Show hours", showHours, () => setShowHours((v) => !v))}
          {toggleRow("Show minutes", showMinutes, () =>
            setShowMinutes((v) => !v),
          )}
          {toggleRow("Show seconds", showSeconds, () =>
            setShowSeconds((v) => !v),
          )}
          {toggleRow("Show labels", showLabels, () =>
            setShowLabels((v) => !v),
          )}
          {toggleRow("Show separator", showSeparator, () =>
            setShowSeparator((v) => !v),
          )}
          {showSeparator ? (
            <label className="block space-y-1">
              <span className="text-sm text-zinc-400">Separator style</span>
              <select
                value={separatorVariant}
                onChange={(e) =>
                  setSeparatorVariant(
                    e.target.value as CountdownSeparatorVariant,
                  )
                }
                className={inputClass}
              >
                <option value="colon">Colon</option>
                <option value="pipe">Pipe</option>
              </select>
            </label>
          ) : null}
        </div>

        <div className="space-y-3">
          <ShowcaseSectionTitle>Style</ShowcaseSectionTitle>
          <label className="block space-y-1">
            <span className="text-sm text-zinc-400">Style</span>
            <select
              value={visualStyle}
              onChange={(e) =>
                setVisualStyle(e.target.value as CountdownVisualStyle)
              }
              className={inputClass}
            >
              <option value="cards">Cards</option>
              <option value="minimal">Minimal</option>
            </select>
          </label>
          <label className="block space-y-1">
            <span className="text-sm text-zinc-400">Font</span>
            <select
              value={fontKey}
              onChange={(e) =>
                setFontKey(e.target.value as (typeof FONT_STACKS)[number]["label"])
              }
              className={inputClass}
            >
              {FONT_STACKS.map((f) => (
                <option key={f.label} value={f.label}>
                  {f.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-1">
            <span className="flex justify-between text-sm text-zinc-400">
              <span>Font weight</span>
              <span className="font-mono text-zinc-300">{fontWeight}</span>
            </span>
            <input
              type="range"
              min={400}
              max={900}
              step={100}
              value={fontWeight}
              onChange={(e) => setFontWeight(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
          </label>
          <div className="space-y-2">
            <span className="text-sm text-zinc-400">Background</span>
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <input
                type="color"
                aria-label="Background color"
                disabled={isWrapperTransparent}
                title={
                  isWrapperTransparent
                    ? "Set a solid value in the field or use a preset below"
                    : undefined
                }
                value={
                  isWrapperTransparent ? "#000000" : wrapperBackground
                }
                onChange={(e) => setWrapperBackground(e.target.value)}
                className="h-9 w-12 shrink-0 cursor-pointer rounded border border-zinc-700 bg-zinc-900 disabled:cursor-not-allowed disabled:opacity-40"
              />
              <input
                className="min-w-0 flex-1 rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 font-mono text-xs text-white outline-none focus:border-pink-500/60"
                value={wrapperBackground}
                onChange={(e) => setWrapperBackground(e.target.value)}
                placeholder="transparent or #hex"
                spellCheck={false}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setWrapperBackground("transparent")}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                  isWrapperTransparent
                    ? "border-pink-500 bg-pink-500/20 text-pink-200"
                    : "border-zinc-600 text-zinc-300 hover:border-zinc-500"
                }`}
              >
                Transparent
              </button>
              <button
                type="button"
                onClick={() => setWrapperBackground("#050505")}
                className="rounded-md border border-zinc-600 px-2.5 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-500"
              >
                Solid #050505
              </button>
            </div>
          </div>
          <label className="flex items-center justify-between gap-3">
            <span className="text-sm text-zinc-400">Card background</span>
            <span className="flex min-w-0 shrink-0 items-center gap-2">
              <input
                type="color"
                value={cardBackground}
                onChange={(e) => setCardBackground(e.target.value)}
                className="h-9 w-12 cursor-pointer rounded border border-zinc-700 bg-zinc-900"
              />
              <input
                className="w-20 rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 font-mono text-xs text-white outline-none focus:border-pink-500/60 sm:w-24"
                value={cardBackground}
                onChange={(e) => setCardBackground(e.target.value)}
              />
            </span>
          </label>
          <label className="flex items-center justify-between gap-3">
            <span className="text-sm text-zinc-400">Number color</span>
            <span className="flex min-w-0 shrink-0 items-center gap-2">
              <input
                type="color"
                value={numberColor}
                onChange={(e) => setNumberColor(e.target.value)}
                className="h-9 w-12 cursor-pointer rounded border border-zinc-700 bg-zinc-900"
              />
              <input
                className="w-20 rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 font-mono text-xs text-white outline-none focus:border-pink-500/60 sm:w-24"
                value={numberColor}
                onChange={(e) => setNumberColor(e.target.value)}
              />
            </span>
          </label>
          <label className="flex items-center justify-between gap-3">
            <span className="text-sm text-zinc-400">Label color</span>
            <span className="flex min-w-0 shrink-0 items-center gap-2">
              <input
                type="color"
                value={labelColor}
                onChange={(e) => setLabelColor(e.target.value)}
                className="h-9 w-12 cursor-pointer rounded border border-zinc-700 bg-zinc-900"
              />
              <input
                className="w-20 rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 font-mono text-xs text-white outline-none focus:border-pink-500/60 sm:w-24"
                value={labelColor}
                onChange={(e) => setLabelColor(e.target.value)}
              />
            </span>
          </label>
          <label className="flex items-center justify-between gap-3">
            <span className="text-sm text-zinc-400">Accent color</span>
            <span className="flex min-w-0 shrink-0 items-center gap-2">
              <input
                type="color"
                value={accentColor}
                onChange={(e) => setAccentColor(e.target.value)}
                className="h-9 w-12 cursor-pointer rounded border border-zinc-700 bg-zinc-900"
              />
              <input
                className="w-20 rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 font-mono text-xs text-white outline-none focus:border-pink-500/60 sm:w-24"
                value={accentColor}
                onChange={(e) => setAccentColor(e.target.value)}
              />
            </span>
          </label>
          <label className="block space-y-1">
            <span className="flex justify-between text-sm text-zinc-400">
              <span>Number size</span>
              <span className="font-mono text-zinc-300">{numberSizePx}px</span>
            </span>
            <input
              type="range"
              min={24}
              max={96}
              step={1}
              value={numberSizePx}
              onChange={(e) => setNumberSizePx(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
          </label>
          <label className="block space-y-1">
            <span className="flex justify-between text-sm text-zinc-400">
              <span>Label size</span>
              <span className="font-mono text-zinc-300">{labelSizePx}px</span>
            </span>
            <input
              type="range"
              min={8}
              max={24}
              step={1}
              value={labelSizePx}
              onChange={(e) => setLabelSizePx(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
          </label>
          <label className="block space-y-1">
            <span className="flex justify-between text-sm text-zinc-400">
              <span>Border radius</span>
              <span className="font-mono text-zinc-300">
                {borderRadiusPx}px
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={32}
              step={1}
              value={borderRadiusPx}
              onChange={(e) => setBorderRadiusPx(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
          </label>
          <label className="block space-y-1">
            <span className="flex justify-between text-sm text-zinc-400">
              <span>Wrapper padding</span>
              <span className="font-mono text-zinc-300">
                {wrapperPaddingPx}px
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={80}
              step={2}
              value={wrapperPaddingPx}
              onChange={(e) => setWrapperPaddingPx(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
          </label>
        </div>
      </ConfigContainer>

      <LivePreviewContainer
        className="order-2 min-h-0 lg:order-1"
        headerActions={
          <button
            type="button"
            onClick={() => void copy()}
            className="rounded-md border border-blue-600/80 bg-blue-600/20 px-3 py-1.5 text-xs font-medium text-blue-200 transition-colors hover:bg-blue-600/30"
          >
            {isCopied ? "Copied!" : "Copy to Clipboard"}
          </button>
        }
      >
        {view === "preview" ? (
          <Countdown {...countdownProps} />
        ) : (
          <pre className="max-h-full w-full overflow-auto text-left font-mono text-xs leading-relaxed tracking-tight text-zinc-300 [overflow-wrap:anywhere] whitespace-pre-wrap">
            {codeExample}
          </pre>
        )}
      </LivePreviewContainer>
    </ShowcaseLayout>
  );
}

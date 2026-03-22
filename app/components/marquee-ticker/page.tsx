"use client";

import { useCallback, useMemo, useState } from "react";

import { MarqueeTicker } from "@/components/marquee-ticker/MarqueeTicker";
import type { MarqueeAnimationDirection } from "@/components/marquee-ticker/types";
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
] as const;

const DEFAULT_ITEMS: string[] = [
  "Launch Offer: 50% OFF",
  "New Features Added",
  "Join the Community",
  "Subscribe Now",
  "Limited Time Deal",
  "Check out the Guide",
];

export default function MarqueeTickerShowcasePage() {
  const { view } = useShowcaseView();
  const [items, setItems] = useState<string[]>(DEFAULT_ITEMS);
  const [separator, setSeparator] = useState("•");
  const [durationSeconds, setDurationSeconds] = useState(100);
  const [animationDirection, setAnimationDirection] =
    useState<MarqueeAnimationDirection>("normal");
  const [textColor, setTextColor] = useState("#ffffff");
  const [separatorColor, setSeparatorColor] = useState("#ffffff");
  const [edgeGradientColor, setEdgeGradientColor] = useState("#000000");
  const [edgeFadeStart, setEdgeFadeStart] = useState(5);
  const [edgeFadeEnd, setEdgeFadeEnd] = useState(95);
  const [fontKey, setFontKey] =
    useState<(typeof FONT_STACKS)[number]["label"]>("Inter");
  const [fontWeight, setFontWeight] = useState(600);
  const [fontSizePx, setFontSizePx] = useState(16);
  const [lineHeight, setLineHeight] = useState(1.2);
  const [groupGapPx, setGroupGapPx] = useState(20);
  const [separatorMarginLeftPx, setSeparatorMarginLeftPx] = useState(20);
  const [paddingBlockPx, setPaddingBlockPx] = useState(20);
  const [pauseOnHover, setPauseOnHover] = useState(true);
  const [showEdgeGradient, setShowEdgeGradient] = useState(true);

  const fontFamily = useMemo(() => {
    const f = FONT_STACKS.find((x) => x.label === fontKey);
    return f?.value ?? FONT_STACKS[0].value;
  }, [fontKey]);

  const copySnippet = useCallback(() => {
    const itemsLiteral = JSON.stringify(items, null, 2);
    return [
      `import { MarqueeTicker } from "@/components/marquee-ticker/MarqueeTicker";`,
      ``,
      `const items = ${itemsLiteral} as const;`,
      ``,
      `export function Example() {`,
      `  return (`,
      `    <MarqueeTicker`,
      `      items={items}`,
      `      separator={${JSON.stringify(separator)}}`,
      `      durationSeconds={${durationSeconds}}`,
      `      animationDirection="${animationDirection}"`,
      `      textColor="${textColor}"`,
      `      separatorColor="${separatorColor}"`,
      `      edgeGradientColor="${edgeGradientColor}"`,
      `      edgeFadeInnerStartPercent={${edgeFadeStart}}`,
      `      edgeFadeInnerEndPercent={${edgeFadeEnd}}`,
      `      fontFamily={${JSON.stringify(fontFamily)}}`,
      `      fontWeight={${fontWeight}}`,
      `      fontSizePx={${fontSizePx}}`,
      `      lineHeight={${lineHeight}}`,
      `      groupGapPx={${groupGapPx}}`,
      `      separatorMarginLeftPx={${separatorMarginLeftPx}}`,
      `      paddingBlockPx={${paddingBlockPx}}`,
      `      pauseOnHover={${pauseOnHover}}`,
      `      showEdgeGradient={${showEdgeGradient}}`,
      `    />`,
      `  );`,
      `}`,
    ].join("\n");
  }, [
    items,
    separator,
    durationSeconds,
    animationDirection,
    textColor,
    separatorColor,
    edgeGradientColor,
    edgeFadeStart,
    edgeFadeEnd,
    fontFamily,
    fontWeight,
    fontSizePx,
    lineHeight,
    groupGapPx,
    separatorMarginLeftPx,
    paddingBlockPx,
    pauseOnHover,
    showEdgeGradient,
  ]);

  const { copy, isCopied } = useCopySnippet(copySnippet);
  const codeExample = useMemo(() => copySnippet(), [copySnippet]);

  function updateItem(index: number, value: string) {
    setItems((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  }

  function removeItem(index: number) {
    setItems((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((_, i) => i !== index);
    });
  }

  function addItem() {
    setItems((prev) => [...prev, `New line ${prev.length + 1}`]);
  }

  return (
    <ShowcaseLayout>
      <LivePreviewContainer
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
          <div className="w-full bg-black">
            <MarqueeTicker
              items={items}
              separator={separator}
              durationSeconds={durationSeconds}
              animationDirection={animationDirection}
              textColor={textColor}
              separatorColor={separatorColor}
              edgeGradientColor={edgeGradientColor}
              edgeFadeInnerStartPercent={edgeFadeStart}
              edgeFadeInnerEndPercent={edgeFadeEnd}
              fontFamily={fontFamily}
              fontWeight={fontWeight}
              fontSizePx={fontSizePx}
              lineHeight={lineHeight}
              groupGapPx={groupGapPx}
              separatorMarginLeftPx={separatorMarginLeftPx}
              paddingBlockPx={paddingBlockPx}
              pauseOnHover={pauseOnHover}
              showEdgeGradient={showEdgeGradient}
            />
          </div>
        ) : (
          <pre className="max-h-full w-full overflow-auto text-left font-mono text-xs leading-relaxed tracking-tight text-zinc-300 [overflow-wrap:anywhere] whitespace-pre-wrap">
            {codeExample}
          </pre>
        )}
      </LivePreviewContainer>

      <ConfigContainer>
        <div className="space-y-3">
          <ShowcaseSectionTitle>Content</ShowcaseSectionTitle>
          <p className="text-xs text-zinc-500">
            Lines ({items.length} phrases)
          </p>
          <ul className="space-y-2">
            {items.map((line, index) => (
              <li key={index} className="flex gap-2">
                <input
                  className="min-w-0 flex-1 rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 text-sm text-white"
                  value={line}
                  onChange={(e) => updateItem(index, e.target.value)}
                  placeholder={`Line ${index + 1}`}
                />
                <button
                  type="button"
                  onClick={() => removeItem(index)}
                  className="shrink-0 text-zinc-500 hover:text-red-400"
                  aria-label={`Remove line ${index + 1}`}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={addItem}
            className="w-full rounded-lg border border-dashed border-zinc-600 py-2 text-sm font-medium text-pink-400 hover:border-pink-500/60"
          >
            + Add line
          </button>

          <label className="block">
            <span className="mb-1 block text-xs text-zinc-500">Separator</span>
            <input
              className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 text-sm text-white"
              value={separator}
              onChange={(e) => setSeparator(e.target.value)}
            />
          </label>
        </div>

        <div className="mt-8 space-y-3">
          <ShowcaseSectionTitle>Motion</ShowcaseSectionTitle>
          <label className="block">
            <span className="mb-1 block text-xs text-zinc-500">
              Duration (seconds, full loop)
            </span>
            <input
              type="number"
              min={5}
              max={600}
              className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 text-sm text-white"
              value={durationSeconds}
              onChange={(e) =>
                setDurationSeconds(Number(e.target.value) || 100)
              }
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs text-zinc-500">Direction</span>
            <select
              className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 text-sm text-white"
              value={animationDirection}
              onChange={(e) =>
                setAnimationDirection(
                  e.target.value as MarqueeAnimationDirection,
                )
              }
            >
              <option value="normal">Left (normal)</option>
              <option value="reverse">Right (reverse)</option>
            </select>
          </label>
          <label className="flex items-center justify-between gap-3">
            <span className="text-sm text-zinc-400">Pause on hover</span>
            <button
              type="button"
              role="switch"
              aria-checked={pauseOnHover}
              onClick={() => setPauseOnHover((v) => !v)}
              className={`relative h-7 w-12 rounded-full transition-colors ${pauseOnHover ? "bg-pink-600" : "bg-zinc-700"}`}
            >
              <span
                className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white transition-transform ${pauseOnHover ? "translate-x-5" : ""}`}
              />
            </button>
          </label>
        </div>

        <div className="mt-8 space-y-3">
          <ShowcaseSectionTitle>Colors</ShowcaseSectionTitle>
          <label className="block">
            <span className="mb-1 block text-xs text-zinc-500">Text</span>
            <input
              type="color"
              className="h-9 w-full cursor-pointer rounded-md border border-zinc-700 bg-zinc-900"
              value={textColor}
              onChange={(e) => setTextColor(e.target.value)}
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs text-zinc-500">Separator</span>
            <input
              type="color"
              className="h-9 w-full cursor-pointer rounded-md border border-zinc-700 bg-zinc-900"
              value={separatorColor}
              onChange={(e) => setSeparatorColor(e.target.value)}
            />
          </label>
          <label className="flex items-center justify-between gap-3">
            <span className="text-sm text-zinc-400">Edge fade</span>
            <button
              type="button"
              role="switch"
              aria-checked={showEdgeGradient}
              onClick={() => setShowEdgeGradient((v) => !v)}
              className={`relative h-7 w-12 rounded-full transition-colors ${showEdgeGradient ? "bg-pink-600" : "bg-zinc-700"}`}
            >
              <span
                className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white transition-transform ${showEdgeGradient ? "translate-x-5" : ""}`}
              />
            </button>
          </label>
          {showEdgeGradient ? (
            <>
              <label className="block">
                <span className="mb-1 block text-xs text-zinc-500">
                  Fade edge (solid)
                </span>
                <input
                  type="color"
                  className="h-9 w-full cursor-pointer rounded-md border border-zinc-700 bg-zinc-900"
                  value={edgeGradientColor}
                  onChange={(e) => setEdgeGradientColor(e.target.value)}
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-xs text-zinc-500">
                  Inner start %
                </span>
                <input
                  type="number"
                  min={0}
                  max={50}
                  className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 text-sm text-white"
                  value={edgeFadeStart}
                  onChange={(e) =>
                    setEdgeFadeStart(Number(e.target.value) || 0)
                  }
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-xs text-zinc-500">
                  Inner end %
                </span>
                <input
                  type="number"
                  min={50}
                  max={100}
                  className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 text-sm text-white"
                  value={edgeFadeEnd}
                  onChange={(e) =>
                    setEdgeFadeEnd(Number(e.target.value) || 100)
                  }
                />
              </label>
            </>
          ) : null}
        </div>

        <div className="mt-8 space-y-3">
          <ShowcaseSectionTitle>Typography</ShowcaseSectionTitle>
          <label className="block">
            <span className="mb-1 block text-xs text-zinc-500">Font</span>
            <select
              className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 text-sm text-white"
              value={fontKey}
              onChange={(e) =>
                setFontKey(e.target.value as (typeof FONT_STACKS)[number]["label"])
              }
            >
              {FONT_STACKS.map((f) => (
                <option key={f.label} value={f.label}>
                  {f.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-xs text-zinc-500">Weight</span>
            <input
              type="number"
              min={100}
              max={900}
              step={100}
              className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 text-sm text-white"
              value={fontWeight}
              onChange={(e) => setFontWeight(Number(e.target.value) || 600)}
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs text-zinc-500">
              Size (px)
            </span>
            <input
              type="number"
              min={10}
              max={48}
              className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 text-sm text-white"
              value={fontSizePx}
              onChange={(e) => setFontSizePx(Number(e.target.value) || 16)}
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs text-zinc-500">
              Line height
            </span>
            <input
              type="number"
              min={1}
              max={2}
              step={0.05}
              className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 text-sm text-white"
              value={lineHeight}
              onChange={(e) => setLineHeight(Number(e.target.value) || 1.2)}
            />
          </label>
        </div>

        <div className="mt-8 space-y-3">
          <ShowcaseSectionTitle>Spacing</ShowcaseSectionTitle>
          <label className="block">
            <span className="mb-1 block text-xs text-zinc-500">
              Gap between phrases (px)
            </span>
            <input
              type="number"
              min={0}
              max={80}
              className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 text-sm text-white"
              value={groupGapPx}
              onChange={(e) => setGroupGapPx(Number(e.target.value) || 0)}
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs text-zinc-500">
              Space before separator (px)
            </span>
            <input
              type="number"
              min={0}
              max={80}
              className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 text-sm text-white"
              value={separatorMarginLeftPx}
              onChange={(e) =>
                setSeparatorMarginLeftPx(Number(e.target.value) || 0)
              }
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs text-zinc-500">
              Vertical padding (px)
            </span>
            <input
              type="number"
              min={0}
              max={80}
              className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 text-sm text-white"
              value={paddingBlockPx}
              onChange={(e) =>
                setPaddingBlockPx(Number(e.target.value) || 0)
              }
            />
          </label>
        </div>
      </ConfigContainer>
    </ShowcaseLayout>
  );
}

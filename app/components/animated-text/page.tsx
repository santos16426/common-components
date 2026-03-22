"use client";

import { useCallback, useMemo, useState } from "react";
import { AnimatedText } from "@/components/animated-text/AnimatedText";
import { useCopySnippet } from "@/hooks/use-copy-snippet";
import {
  ConfigContainer,
  LivePreviewContainer,
  ShowcaseLayout,
  ShowcaseSectionTitle,
  useShowcaseView,
} from "@/components/showcase";
import type {
  AnimationKind,
  EasingPreset,
  TextAlignment,
} from "@/components/animated-text/types";

const EASING_OPTIONS: { label: string; value: EasingPreset }[] = [
  { label: "Linear", value: "linear" },
  { label: "Ease", value: "ease" },
  { label: "Ease in", value: "ease-in" },
  { label: "Ease out", value: "ease-out" },
  { label: "Ease in out", value: "ease-in-out" },
  {
    label: "Spring (bounce)",
    value: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  },
];

const FONT_OPTIONS = [
  { label: "Inter", value: "var(--font-inter), ui-sans-serif, sans-serif" },
  {
    label: "Geist",
    value: "var(--font-geist-sans), ui-sans-serif, sans-serif",
  },
  { label: "Roboto", value: "var(--font-roboto), ui-sans-serif, sans-serif" },
  {
    label: "Montserrat",
    value: "var(--font-montserrat), ui-sans-serif, sans-serif",
  },
  {
    label: "DM Sans",
    value: "var(--font-dm-sans), ui-sans-serif, sans-serif",
  },
  {
    label: "Open Sans",
    value: "var(--font-open-sans), ui-sans-serif, sans-serif",
  },
  { label: "Lora", value: "var(--font-lora), ui-serif, Georgia, serif" },
  {
    label: "JetBrains Mono",
    value: "var(--font-jetbrains-mono), ui-monospace, monospace",
  },
  { label: "System UI", value: "ui-sans-serif, system-ui, sans-serif" },
] as const;

const DEFAULT_WORDS = ["fast", "reliable", "beautiful", "secure"];

export default function AnimatedTextShowcasePage() {
  const [prefix, setPrefix] = useState("We build");
  const [suffix, setSuffix] = useState("websites.");
  const [words, setWords] = useState<string[]>(DEFAULT_WORDS);
  const [textColor, setTextColor] = useState("#ffffff");
  const [highlightColor, setHighlightColor] = useState("#ff72e3");
  const [alignment, setAlignment] = useState<TextAlignment>("center");
  const [animationType, setAnimationType] = useState<AnimationKind>(
    "typewriter",
  );
  const [cycleIntervalS, setCycleIntervalS] = useState(2.5);
  const [animationDurationS, setAnimationDurationS] = useState(0.5);
  const [easing, setEasing] = useState<EasingPreset>("ease-in-out");
  const [fontFamilyKey, setFontFamilyKey] = useState<
    (typeof FONT_OPTIONS)[number]["label"]
  >("Inter");
  const [fontWeight, setFontWeight] = useState(700);
  const [fontSizePx, setFontSizePx] = useState(48);

  const fontFamily = useMemo(() => {
    const found = FONT_OPTIONS.find((f) => f.label === fontFamilyKey);
    return found?.value ?? FONT_OPTIONS[0].value;
  }, [fontFamilyKey]);

  const cycleIntervalMs = Math.round(cycleIntervalS * 1000);

  const copySnippet = useCallback(() => {
    const lines = [
      `import { AnimatedText } from "@/components/animated-text/AnimatedText";`,
      ``,
      `export function Example() {`,
      `  return (`,
      `    <AnimatedText`,
      `      prefix="${prefix.replace(/"/g, '\\"')}"`,
      `      suffix="${suffix.replace(/"/g, '\\"')}"`,
      `      words={${JSON.stringify(words)}}`,
      `      textColor="${textColor}"`,
      `      highlightColor="${highlightColor}"`,
      `      alignment="${alignment}"`,
      `      animationType="${animationType}"`,
      `      cycleIntervalMs={${cycleIntervalMs}}`,
      `      animationDurationS={${animationDurationS}}`,
      `      easing={${JSON.stringify(easing)}}`,
      `      fontFamily={${JSON.stringify(fontFamily)}}`,
      `      fontWeight={${fontWeight}}`,
      `      fontSizePx={${fontSizePx}}`,
      `    />`,
      `  );`,
      `}`,
    ];
    return lines.join("\n");
  }, [
    prefix,
    suffix,
    words,
    textColor,
    highlightColor,
    alignment,
    cycleIntervalMs,
    animationDurationS,
    fontWeight,
    fontSizePx,
    fontFamily,
    animationType,
    easing,
  ]);

  const { copy, isCopied } = useCopySnippet(copySnippet);
  const { view } = useShowcaseView();

  const codeExample = useMemo(() => copySnippet(), [copySnippet]);

  function updateWordAt(index: number, value: string) {
    setWords((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  }

  function removeWordAt(index: number) {
    setWords((prev) => prev.filter((_, i) => i !== index));
  }

  function addWord() {
    setWords((prev) => [...prev, "word"]);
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
          <AnimatedText
            prefix={prefix}
            suffix={suffix}
            words={words}
            textColor={textColor}
            highlightColor={highlightColor}
            alignment={alignment}
            animationType={animationType}
            cycleIntervalMs={cycleIntervalMs}
            animationDurationS={animationDurationS}
            easing={easing}
            fontFamily={fontFamily}
            fontWeight={fontWeight}
            fontSizePx={fontSizePx}
          />
        ) : (
          <pre className="max-h-full w-full overflow-auto text-left font-mono text-xs leading-relaxed tracking-tight text-zinc-300 [overflow-wrap:anywhere] whitespace-pre-wrap">
            {codeExample}
          </pre>
        )}
      </LivePreviewContainer>

      <ConfigContainer>
            <div className="space-y-3">
              <ShowcaseSectionTitle>Content</ShowcaseSectionTitle>
              <label className="block space-y-1">
                <span className="text-sm text-zinc-400">Prefix text</span>
                <input
                  className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white outline-none focus:border-pink-500/60"
                  value={prefix}
                  onChange={(e) => setPrefix(e.target.value)}
                />
              </label>
              <div className="space-y-2">
                <span className="text-sm text-zinc-400">Rotating words</span>
                <ul className="space-y-2">
                  {words.map((word, index) => (
                    <li key={index} className="flex gap-2">
                      <input
                        className="min-w-0 flex-1 rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white outline-none focus:border-pink-500/60"
                        value={word}
                        onChange={(e) => updateWordAt(index, e.target.value)}
                        aria-label={`Rotating word ${index + 1}`}
                      />
                      <button
                        type="button"
                        onClick={() => removeWordAt(index)}
                        className="shrink-0 rounded-md border border-zinc-700 px-2.5 text-zinc-400 hover:border-red-900/80 hover:bg-red-950/40 hover:text-red-300"
                        aria-label={`Remove word ${index + 1}`}
                      >
                        ×
                      </button>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={addWord}
                  className="text-sm font-medium text-pink-400 hover:text-pink-300"
                >
                  + Add item
                </button>
              </div>
              <label className="block space-y-1">
                <span className="text-sm text-zinc-400">Suffix text</span>
                <input
                  className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white outline-none focus:border-pink-500/60"
                  value={suffix}
                  onChange={(e) => setSuffix(e.target.value)}
                />
              </label>
            </div>

            <div className="space-y-3">
              <ShowcaseSectionTitle>Style</ShowcaseSectionTitle>
              <label className="flex items-center justify-between gap-3">
                <span className="text-sm text-zinc-400">Text color</span>
                <span className="flex items-center gap-2">
                  <input
                    type="color"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                    className="h-9 w-12 cursor-pointer rounded border border-zinc-700 bg-zinc-900"
                  />
                  <input
                    className="w-24 rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 font-mono text-xs text-white"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                  />
                </span>
              </label>
              <label className="flex items-center justify-between gap-3">
                <span className="text-sm text-zinc-400">Highlight color</span>
                <span className="flex items-center gap-2">
                  <input
                    type="color"
                    value={highlightColor}
                    onChange={(e) => setHighlightColor(e.target.value)}
                    className="h-9 w-12 cursor-pointer rounded border border-zinc-700 bg-zinc-900"
                  />
                  <input
                    className="w-24 rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1.5 font-mono text-xs text-white"
                    value={highlightColor}
                    onChange={(e) => setHighlightColor(e.target.value)}
                  />
                </span>
              </label>
              <label className="block space-y-1">
                <span className="text-sm text-zinc-400">Alignment</span>
                <select
                  className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white outline-none focus:border-pink-500/60"
                  value={alignment}
                  onChange={(e) =>
                    setAlignment(e.target.value as TextAlignment)
                  }
                >
                  <option value="left">Left</option>
                  <option value="center">Center</option>
                  <option value="right">Right</option>
                </select>
              </label>
            </div>

            <div className="space-y-3">
              <ShowcaseSectionTitle>Animation</ShowcaseSectionTitle>
              <label className="block space-y-1">
                <span className="text-sm text-zinc-400">Animation type</span>
                <select
                  className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white outline-none focus:border-pink-500/60"
                  value={animationType}
                  onChange={(e) =>
                    setAnimationType(e.target.value as AnimationKind)
                  }
                >
                  <option value="typewriter">Typewriter</option>
                  <option value="fade">Fade</option>
                  <option value="blur">Blur</option>
                  <option value="slideUp">Slide up</option>
                </select>
              </label>
              <label className="block space-y-1">
                <span className="text-sm text-zinc-400">Easing</span>
                <select
                  className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white outline-none focus:border-pink-500/60"
                  value={easing}
                  onChange={(e) =>
                    setEasing(e.target.value as EasingPreset)
                  }
                >
                  {EASING_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="flex justify-between text-sm text-zinc-400">
                  <span>Cycle interval</span>
                  <span className="font-mono text-zinc-300">
                    {cycleIntervalS.toFixed(1)}s
                  </span>
                </span>
                <input
                  type="range"
                  min={0.5}
                  max={5}
                  step={0.1}
                  value={cycleIntervalS}
                  onChange={(e) =>
                    setCycleIntervalS(Number(e.target.value))
                  }
                  className="w-full accent-pink-500"
                />
              </label>
              <label className="block space-y-1">
                <span className="flex justify-between text-sm text-zinc-400">
                  <span>Animation duration</span>
                  <span className="font-mono text-zinc-300">
                    {animationDurationS.toFixed(2)}s
                  </span>
                </span>
                <input
                  type="range"
                  min={0.1}
                  max={2}
                  step={0.05}
                  value={animationDurationS}
                  onChange={(e) =>
                    setAnimationDurationS(Number(e.target.value))
                  }
                  className="w-full accent-pink-500"
                />
              </label>
            </div>

            <div className="space-y-3">
              <ShowcaseSectionTitle>Typography</ShowcaseSectionTitle>
              <label className="block space-y-1">
                <span className="text-sm text-zinc-400">Font family</span>
                <select
                  className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white outline-none focus:border-pink-500/60"
                  value={fontFamilyKey}
                  onChange={(e) =>
                    setFontFamilyKey(
                      e.target.value as (typeof FONT_OPTIONS)[number]["label"],
                    )
                  }
                >
                  {FONT_OPTIONS.map((f) => (
                    <option key={f.label} value={f.label}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="text-sm text-zinc-400">Font weight</span>
                <select
                  className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white outline-none focus:border-pink-500/60"
                  value={fontWeight}
                  onChange={(e) => setFontWeight(Number(e.target.value))}
                >
                  {[400, 500, 600, 700, 800].map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="flex justify-between text-sm text-zinc-400">
                  <span>Font size</span>
                  <span className="font-mono text-zinc-300">{fontSizePx}px</span>
                </span>
                <input
                  type="range"
                  min={16}
                  max={96}
                  step={1}
                  value={fontSizePx}
                  onChange={(e) => setFontSizePx(Number(e.target.value))}
                  className="w-full accent-pink-500"
                />
              </label>
            </div>
      </ConfigContainer>
    </ShowcaseLayout>
  );
}

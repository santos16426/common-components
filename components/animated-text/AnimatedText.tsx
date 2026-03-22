"use client";

import { useAnimatedText } from "./hooks/use-animated-text";
import { useRotatingWordIndex } from "./hooks/use-rotating-word-index";
import styles from "./style.module.css";

export type TextAlignment = "left" | "center" | "right";

export type AnimationKind =
  | "typewriter"
  | "fade"
  | "blur"
  | "slideUp";

/** CSS `animation-timing-function` value */
export type EasingPreset =
  | "linear"
  | "ease"
  | "ease-in"
  | "ease-out"
  | "ease-in-out"
  | "cubic-bezier(0.34, 1.56, 0.64, 1)";

export interface AnimatedTextProps {
  words: string[];
  prefix?: string;
  suffix?: string;
  textColor?: string;
  highlightColor?: string;
  alignment?: TextAlignment;
  animationType?: AnimationKind;
  cycleIntervalMs?: number;
  animationDurationS?: number;
  easing?: EasingPreset;
  fontFamily?: string;
  fontWeight?: number;
  fontSizePx?: number;
  className?: string;
}

const alignmentClass: Record<TextAlignment, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

function swapClassForAnimation(animationType: AnimationKind): string {
  if (animationType === "fade") return styles.fadeWord;
  if (animationType === "blur") return styles.blurWord;
  if (animationType === "slideUp") return styles.slideWord;
  return styles.fadeWord;
}

export function AnimatedText({
  words,
  prefix = "We build",
  suffix = "websites.",
  textColor = "#ffffff",
  highlightColor = "#ff72e3",
  alignment = "center",
  animationType = "typewriter",
  cycleIntervalMs = 2500,
  animationDurationS = 0.5,
  easing = "ease-in-out",
  fontFamily = "var(--font-inter), ui-sans-serif, sans-serif",
  fontWeight = 700,
  fontSizePx = 48,
  className = "",
}: AnimatedTextProps) {
  const typewriterEnabled = animationType === "typewriter";
  const swapEnabled =
    animationType === "fade" ||
    animationType === "blur" ||
    animationType === "slideUp";

  const rotatingText = useAnimatedText({
    words,
    cycleIntervalMs,
    animationDurationS,
    enabled: typewriterEnabled,
  });

  const { index: swapIndex, word: swapWord } = useRotatingWordIndex({
    words,
    cycleIntervalMs,
    enabled: swapEnabled,
  });

  const displayWord = typewriterEnabled ? rotatingText : swapWord;
  const swapClass = swapClassForAnimation(animationType);

  return (
    <div
      className={`w-full leading-[1.2] ${alignmentClass[alignment]} ${className}`}
      style={{
        fontFamily,
        fontSize: `${fontSizePx}px`,
        fontWeight,
        color: textColor,
      }}
    >
      <span>{prefix}</span>
      {prefix.length > 0 ? <span> </span> : null}
      {typewriterEnabled ? (
        <span className={styles.viewport}>
          <span style={{ color: highlightColor }}>{displayWord}</span>
          <span
            className={styles.cursor}
            style={{ backgroundColor: highlightColor }}
            aria-hidden
          />
        </span>
      ) : (
        <span className={styles.swapViewport}>
          <span
            key={swapIndex}
            className={`${styles.swapWord} ${swapClass}`}
            style={{
              color: highlightColor,
              animationDuration: `${animationDurationS}s`,
              animationTimingFunction: easing,
            }}
          >
            {displayWord}
          </span>
        </span>
      )}
      {suffix.length > 0 ? <span> </span> : null}
      <span>{suffix}</span>
    </div>
  );
}

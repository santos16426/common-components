"use client";

import type { AnimatedTextProps } from "./types";
import { useAnimatedText } from "./hooks/use-animated-text";
import { useRotatingWordIndex } from "./hooks/use-rotating-word-index";
import styles from "./style.module.css";

const alignmentClass: Record<AnimatedTextProps["alignment"], string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

function swapClassForAnimation(
  animationType: AnimatedTextProps["animationType"],
): string {
  if (animationType === "fade") return styles.fadeWord;
  if (animationType === "blur") return styles.blurWord;
  if (animationType === "slideUp") return styles.slideWord;
  return styles.fadeWord;
}

export function AnimatedText({
  prefix,
  suffix,
  words,
  textColor,
  highlightColor,
  alignment,
  animationType,
  cycleIntervalMs,
  animationDurationS,
  easing,
  fontFamily,
  fontWeight,
  fontSizePx,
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

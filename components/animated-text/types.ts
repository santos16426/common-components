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
  prefix: string;
  suffix: string;
  words: string[];
  textColor: string;
  highlightColor: string;
  alignment: TextAlignment;
  animationType: AnimationKind;
  /** Pause (ms) when a word is fully typed, before deleting */
  cycleIntervalMs: number;
  /** Typing speed (typewriter) or transition length (fade / blur / slide) in seconds */
  animationDurationS: number;
  /** CSS easing for swap animations (fade / blur / slide) */
  easing: EasingPreset;
  fontFamily: string;
  fontWeight: number;
  fontSizePx: number;
  className?: string;
}

export interface CountdownLabels {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

/** Number treatment: filled cards vs plain digits */
export type CountdownVisualStyle = "cards" | "minimal";

/** When separators are shown, use colon text or vertical bar */
export type CountdownSeparatorVariant = "colon" | "pipe";

export interface CountdownProps {
  /** ISO-like string parseable by `Date` (e.g. `2026-03-29T12:01` or full ISO) */
  targetDateIso: string;
  expiredMessage: string;
  labels: CountdownLabels;
  gapPx: number;
  showDays: boolean;
  showHours: boolean;
  showMinutes: boolean;
  showSeconds: boolean;
  showLabels: boolean;
  showSeparator: boolean;
  separatorVariant: CountdownSeparatorVariant;
  visualStyle: CountdownVisualStyle;
  fontFamily: string;
  fontWeight: number;
  /** Outer wrapper background (e.g. `transparent` or `#000`) */
  wrapperBackground: string;
  cardBackground: string;
  numberColor: string;
  labelColor: string;
  accentColor: string;
  numberSizePx: number;
  labelSizePx: number;
  borderRadiusPx: number;
  wrapperPaddingPx: number;
  className?: string;
}

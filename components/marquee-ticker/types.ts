export type MarqueeAnimationDirection = "normal" | "reverse";

export interface MarqueeTickerProps {
  /** Phrases shown in order, looped with a separator between each. */
  items: readonly string[];
  /** Shown after each phrase (except styling is margin-left on separator). */
  separator?: string;
  /** Full loop duration in seconds (two copies of the strip = seamless). */
  durationSeconds?: number;
  animationDirection?: MarqueeAnimationDirection;
  textColor?: string;
  separatorColor?: string;
  /** Solid color at left/right edges of the fade (matches page background). */
  edgeGradientColor?: string;
  /** Fade width as a percentage of container width (matches common 5% / 95% fades). */
  edgeFadeInnerStartPercent?: number;
  edgeFadeInnerEndPercent?: number;
  fontFamily?: string;
  fontWeight?: number;
  fontSizePx?: number;
  lineHeight?: number;
  /** Space between phrase+separator groups. */
  groupGapPx?: number;
  /** Space between phrase text and the separator bullet. */
  separatorMarginLeftPx?: number;
  paddingBlockPx?: number;
  pauseOnHover?: boolean;
  showEdgeGradient?: boolean;
  className?: string;
}

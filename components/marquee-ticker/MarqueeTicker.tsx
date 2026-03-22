import type { CSSProperties } from "react";

import styles from "./style.module.css";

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

export function MarqueeTicker({
  items,
  separator = "•",
  durationSeconds = 100,
  animationDirection = "normal",
  textColor = "#ffffff",
  separatorColor,
  edgeGradientColor = "#000000",
  edgeFadeInnerStartPercent = 5,
  edgeFadeInnerEndPercent = 95,
  fontFamily = "var(--font-inter), ui-sans-serif, sans-serif",
  fontWeight = 600,
  fontSizePx = 16,
  lineHeight = 1.2,
  groupGapPx = 20,
  separatorMarginLeftPx = 20,
  paddingBlockPx = 20,
  pauseOnHover = true,
  showEdgeGradient = true,
  className = "",
}: MarqueeTickerProps) {
  if (!items.length) return null;

  const sepColor = separatorColor ?? textColor;

  const containerStyle = {
    "--mt-font-family": fontFamily,
    "--mt-font-weight": String(fontWeight),
    "--mt-font-size": `${fontSizePx}px`,
    "--mt-line-height": String(lineHeight),
    paddingTop: `${paddingBlockPx}px`,
    paddingBottom: `${paddingBlockPx}px`,
  } as CSSProperties;

  const edgeBackground = `linear-gradient(to right, ${edgeGradientColor} 0%, transparent ${edgeFadeInnerStartPercent}%, transparent ${edgeFadeInnerEndPercent}%, ${edgeGradientColor} 100%)`;

  const trackStyle = {
    animationDuration: `${durationSeconds}s`,
    animationDirection,
  } as CSSProperties;

  function renderSet(keyPrefix: string) {
    return (
      <div className={styles.set} key={keyPrefix}>
        {items.map((label, index) => (
          <div
            key={`${keyPrefix}-${index}`}
            className={styles.group}
            style={{ marginRight: groupGapPx }}
          >
            <span
              className={`${styles.text} transition-all duration-300`}
              style={{ color: textColor }}
            >
              {label}
            </span>
            <span
              className={styles.separator}
              style={{
                color: sepColor,
                marginLeft: separatorMarginLeftPx,
              }}
            >
              {separator}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className={`${styles.container} ${className}`.trim()}
      style={containerStyle}
    >
      {showEdgeGradient ? (
        <div
          className={styles.edge}
          style={{ background: edgeBackground }}
          aria-hidden
        />
      ) : null}

      <div
        className={`${styles.wrap} ${pauseOnHover ? styles.pauseOnHover : ""}`.trim()}
      >
        <div className={styles.track} style={trackStyle}>
          {renderSet("a")}
          {renderSet("b")}
        </div>
      </div>
    </div>
  );
}

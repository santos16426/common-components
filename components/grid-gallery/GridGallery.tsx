import type { CSSProperties } from "react";

import styles from "./style.module.css";

export interface GridGalleryItem {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt?: string;
  href?: string;
}

export type GridOverlayStyle = "gradient" | "solid";

export type GridHoverEffect = "none" | "zoom";

export type GridScrollDirection = "alternating" | "down" | "up";

export interface GridGalleryProps {
  items: GridGalleryItem[];
  columnCount?: number;
  gapPx?: number;
  borderRadiusPx?: number;
  gridWidthPercent?: number;
  heightPx?: number;
  showTitle?: boolean;
  showDescription?: boolean;
  overlayStyle?: GridOverlayStyle;
  gradientColor?: string;
  gradientOpacityPercent?: number;
  textColor?: string;
  imageHoverEffect?: GridHoverEffect;
  scrollDurationS?: number;
  scrollDirection?: GridScrollDirection;
  edgeFade?: boolean;
  cardBackgroundColor?: string;
  className?: string;
}

function parseHexColor(hex: string): [number, number, number] {
  const h = hex.replace("#", "").trim();
  if (h.length === 3) {
    return [
      Number.parseInt(h[0] + h[0], 16),
      Number.parseInt(h[1] + h[1], 16),
      Number.parseInt(h[2] + h[2], 16),
    ];
  }
  if (h.length === 6) {
    return [
      Number.parseInt(h.slice(0, 2), 16),
      Number.parseInt(h.slice(2, 4), 16),
      Number.parseInt(h.slice(4, 6), 16),
    ];
  }
  return [0, 0, 0];
}

function buildGradientOverlay(hex: string, opacityPercent: number): string {
  const [r, g, b] = parseHexColor(hex);
  const top = Math.min(1, Math.max(0, opacityPercent / 100));
  return `linear-gradient(to top, rgba(${r},${g},${b},${top}) 0%, transparent 100%)`;
}

function buildSolidOverlay(hex: string, opacityPercent: number): string {
  const [r, g, b] = parseHexColor(hex);
  const t = Math.min(1, Math.max(0, opacityPercent / 100));
  return `rgba(${r},${g},${b},${t})`;
}

function chunkItems<T>(items: T[], columnCount: number): T[][] {
  const n = Math.max(1, Math.min(12, Math.floor(columnCount)));
  const perCol = Math.ceil(items.length / n) || 1;
  return Array.from({ length: n }, (_, c) =>
    items.slice(c * perCol, (c + 1) * perCol),
  );
}

function getColumnAnimationDirection(
  columnIndex: number,
  mode: GridScrollDirection,
): "normal" | "reverse" {
  if (mode === "down") return "normal";
  if (mode === "up") return "reverse";
  return columnIndex % 2 === 0 ? "normal" : "reverse";
}

interface ColumnProps {
  columnItems: GridGalleryItem[];
  columnIndex: number;
  scrollDirection: GridScrollDirection;
  scrollDurationS: number;
  gapPx: number;
  borderRadiusPx: number;
  showTitle: boolean;
  showDescription: boolean;
  overlayBackground: string;
  textColor: string;
  imageHoverEffect: GridHoverEffect;
  cardBackgroundColor: string;
  edgeFade: boolean;
}

function ScrollColumn({
  columnItems,
  columnIndex,
  scrollDirection,
  scrollDurationS,
  gapPx,
  borderRadiusPx,
  showTitle,
  showDescription,
  overlayBackground,
  textColor,
  imageHoverEffect,
  cardBackgroundColor,
  edgeFade,
}: ColumnProps) {
  if (columnItems.length === 0) {
    return (
      <div
        className={`${styles.scrollColumn} ${edgeFade ? styles.scrollColumnEdgeFade : ""}`.trim()}
        aria-hidden
      />
    );
  }

  const loopItems = [...columnItems, ...columnItems];

  const trackStyle: CSSProperties = {
    animationDuration: `${scrollDurationS}s`,
    animationDirection: getColumnAnimationDirection(
      columnIndex,
      scrollDirection,
    ),
  };

  const textStyle: CSSProperties = { color: textColor };

  return (
    <div
      className={`${styles.scrollColumn} ${edgeFade ? styles.scrollColumnEdgeFade : ""}`.trim()}
    >
      <div className={styles.scrollTrack} style={trackStyle}>
        {loopItems.map((item, i) => (
          <a
            key={`${item.id}-${i}`}
            href={item.href ?? "#"}
            className={styles.card}
            style={{
              marginBottom: gapPx,
              borderRadius: borderRadiusPx,
              backgroundColor: cardBackgroundColor,
            }}
            target={item.href ? "_blank" : undefined}
            rel={item.href ? "noopener noreferrer" : undefined}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.imageSrc}
              alt={item.imageAlt ?? item.title}
              className={`${styles.image} ${imageHoverEffect === "zoom" ? styles.imageHoverZoom : ""}`.trim()}
              loading="lazy"
            />
            <div
              className={styles.overlay}
              style={{ background: overlayBackground }}
            >
              <div className={styles.overlayContent}>
                {showTitle ? (
                  <h3 className={styles.title} style={textStyle}>
                    {item.title}
                  </h3>
                ) : null}
                {showDescription ? (
                  <p className={styles.description} style={textStyle}>
                    {item.description}
                  </p>
                ) : null}
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export function GridGallery({
  items,
  columnCount = 3,
  gapPx = 20,
  borderRadiusPx = 0,
  gridWidthPercent = 100,
  heightPx = 600,
  showTitle = true,
  showDescription = true,
  overlayStyle = "gradient",
  gradientColor = "#000000",
  gradientOpacityPercent = 80,
  textColor = "#ffffff",
  imageHoverEffect = "zoom",
  scrollDurationS = 100,
  scrollDirection = "alternating",
  edgeFade = true,
  cardBackgroundColor = "#1a1a1a",
  className = "",
}: GridGalleryProps) {
  const columns = chunkItems(items, columnCount);
  const overlayBackground =
    overlayStyle === "gradient"
      ? buildGradientOverlay(gradientColor, gradientOpacityPercent)
      : buildSolidOverlay(gradientColor, gradientOpacityPercent);

  const gridStyle = {
    "--gg-gap": `${gapPx}px`,
    "--gg-height": `${heightPx}px`,
    "--gg-cols": columnCount,
  } as CSSProperties;

  const containerStyle: CSSProperties = {
    width: `${gridWidthPercent}%`,
    maxWidth: `${gridWidthPercent}%`,
  };

  return (
    <div
      className={`${styles.wrapper} ${className}`.trim()}
      style={containerStyle}
    >
      <div className={styles.grid} style={gridStyle}>
        {columns.map((columnItems, columnIndex) => (
          <ScrollColumn
            key={`col-${columnIndex}`}
            columnItems={columnItems}
            columnIndex={columnIndex}
            scrollDirection={scrollDirection}
            scrollDurationS={scrollDurationS}
            gapPx={gapPx}
            borderRadiusPx={borderRadiusPx}
            showTitle={showTitle}
            showDescription={showDescription}
            overlayBackground={overlayBackground}
            textColor={textColor}
            imageHoverEffect={imageHoverEffect}
            cardBackgroundColor={cardBackgroundColor}
            edgeFade={edgeFade}
          />
        ))}
      </div>
    </div>
  );
}

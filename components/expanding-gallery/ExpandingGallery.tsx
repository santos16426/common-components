"use client";

import type { CSSProperties } from "react";
import { useExpandingGalleryExpand } from "./hooks/use-expanding-gallery-expand";
import styles from "./style.module.css";

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt?: string;
  href?: string;
}

export type ImageHoverEffect =
  | "none"
  | "zoom"
  | "grayscale"
  | "brightness"
  | "blur"
  | "sepia";

export type GalleryTextAnimation =
  | "slideUp"
  | "slideDown"
  | "fadeIn"
  | "scale"
  | "none";

export interface ExpandingGalleryProps {
  items: GalleryItem[];
  heightPx?: number;
  gapPx?: number;
  borderRadiusPx?: number;
  containerWidthPercent?: number;
  showOverlay?: boolean;
  overlayColor?: string;
  overlayOpacityPercent?: number;
  showTitle?: boolean;
  showDescription?: boolean;
  expandedFlex?: number;
  collapsedFlex?: number;
  transitionDurationS?: number;
  titleFontFamily?: string;
  titleFontSizePx?: number;
  titleFontWeight?: number;
  titleColor?: string;
  descriptionFontFamily?: string;
  descriptionFontSizePx?: number;
  descriptionFontWeight?: number;
  descriptionColor?: string;
  imageHoverEffect?: ImageHoverEffect;
  textAnimation?: GalleryTextAnimation;
  className?: string;
}

function parseHexColor(hex: string): [number, number, number] {
  const h = hex.replace("#", "").trim();
  if (h.length === 3) {
    return [
      parseInt(h[0] + h[0], 16),
      parseInt(h[1] + h[1], 16),
      parseInt(h[2] + h[2], 16),
    ];
  }
  if (h.length === 6) {
    return [
      parseInt(h.slice(0, 2), 16),
      parseInt(h.slice(2, 4), 16),
      parseInt(h.slice(4, 6), 16),
    ];
  }
  return [0, 0, 0];
}

function buildOverlayBackground(
  overlayColor: string,
  opacityPercent: number,
): string {
  const [r, g, b] = parseHexColor(overlayColor);
  const top = Math.min(1, Math.max(0, opacityPercent / 100));
  const mid = top * 0.6;
  return `linear-gradient(to top, rgba(${r},${g},${b},${top}) 0%, rgba(${r},${g},${b},${mid}) 40%, transparent 100%)`;
}

const TEXT_ANIM_MAP: Record<GalleryTextAnimation, string> = {
  slideUp: styles.textAnimSlideUp,
  slideDown: styles.textAnimSlideDown,
  fadeIn: styles.textAnimFadeIn,
  scale: styles.textAnimScale,
  none: styles.textAnimNone,
};

/** Zoom only: scale on the active column. Other modes use wrapper “ambient” classes. */
const IMG_ZOOM_CLASS = styles.imgHoverZoom;

/** Full gallery gets the filter; hovered / expanded column returns to full color / sharp. */
const WRAPPER_AMBIENT_MAP: Record<ImageHoverEffect, string | undefined> = {
  none: undefined,
  zoom: undefined,
  grayscale: styles.wrapperAmbientGrayscale,
  brightness: styles.wrapperAmbientBrightness,
  blur: styles.wrapperAmbientBlur,
  sepia: styles.wrapperAmbientSepia,
};

export function ExpandingGallery({
  items,
  heightPx = 200,
  gapPx = 12,
  borderRadiusPx = 24,
  containerWidthPercent = 100,
  showOverlay = true,
  overlayColor = "#000000",
  overlayOpacityPercent = 20,
  showTitle = true,
  showDescription = true,
  expandedFlex = 3,
  collapsedFlex = 0.5,
  transitionDurationS = 0.8,
  titleFontFamily = "'Courier New', Courier, monospace",
  titleFontSizePx = 22,
  titleFontWeight = 700,
  titleColor = "#ffffff",
  descriptionFontFamily = "'Courier New', Courier, monospace",
  descriptionFontSizePx = 14,
  descriptionFontWeight = 400,
  descriptionColor = "#ffffff",
  imageHoverEffect = "grayscale",
  textAnimation = "slideUp",
  className = "",
}: ExpandingGalleryProps) {
  const { expandedIndex, onColumnClick, onColumnKeyDown } =
    useExpandingGalleryExpand();

  const wrapperStyle = {
    "--eg-height": `${heightPx}px`,
    "--eg-gap": `${gapPx}px`,
    "--eg-radius": `${borderRadiusPx}px`,
    "--eg-expanded": expandedFlex,
    "--eg-collapsed": collapsedFlex,
    "--eg-duration": `${transitionDurationS}s`,
  } as CSSProperties;

  const containerStyle: CSSProperties = {
    width: `${containerWidthPercent}%`,
    maxWidth: `${containerWidthPercent}%`,
  };

  const overlayBg = buildOverlayBackground(overlayColor, overlayOpacityPercent);

  const titleStyle: CSSProperties = {
    fontFamily: titleFontFamily,
    fontSize: `${titleFontSizePx}px`,
    fontWeight: titleFontWeight,
    color: titleColor,
  };

  const descriptionStyle: CSSProperties = {
    fontFamily: descriptionFontFamily,
    fontSize: `${descriptionFontSizePx}px`,
    fontWeight: descriptionFontWeight,
    lineHeight: 1.5,
    color: descriptionColor,
  };

  const overlayStyle: CSSProperties = {
    background: overlayBg,
  };

  const textAnimClass = TEXT_ANIM_MAP[textAnimation];
  const ambientWrapperClass = WRAPPER_AMBIENT_MAP[imageHoverEffect];
  const imgClass = [
    styles.galleryImage,
    imageHoverEffect === "zoom" ? IMG_ZOOM_CLASS : undefined,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={`${styles.expandingGalleryContainer} ${className}`.trim()}
      style={containerStyle}
    >
      <div
        className={`${styles.galleryWrapper} ${textAnimClass} ${ambientWrapperClass ?? ""} ${expandedIndex !== null ? styles.withExpansionLock : ""}`.trim()}
        style={wrapperStyle}
      >
        {items.map((item, index) => (
          <div
            key={item.id}
            role="button"
            tabIndex={0}
            aria-expanded={expandedIndex === index}
            className={`${styles.galleryColumn}${expandedIndex === index ? ` ${styles.galleryColumnExpanded}` : ""}`}
            onClick={(e) => onColumnClick(index, item, e)}
            onKeyDown={(e) => onColumnKeyDown(e, index)}
          >
            <div className={styles.galleryLink}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.imageSrc}
                alt={item.imageAlt ?? item.title}
                className={imgClass}
                loading="lazy"
              />
              {showOverlay ? (
                <div className={styles.galleryOverlay} style={overlayStyle}>
                  {showTitle ? (
                    <h3 className={styles.title} style={titleStyle}>
                      {item.title}
                    </h3>
                  ) : null}
                  {showDescription ? (
                    <p className={styles.description} style={descriptionStyle}>
                      {item.description}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

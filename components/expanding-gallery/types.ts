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
  heightPx: number;
  gapPx: number;
  borderRadiusPx: number;
  /** Container width as percentage of parent (e.g. 100) */
  containerWidthPercent: number;
  showOverlay: boolean;
  /** Hex overlay tint (e.g. #000000) */
  overlayColor: string;
  /** Bottom gradient strength 0–100 */
  overlayOpacityPercent: number;
  showTitle: boolean;
  showDescription: boolean;
  expandedFlex: number;
  collapsedFlex: number;
  transitionDurationS: number;
  titleFontFamily: string;
  titleFontSizePx: number;
  titleFontWeight: number;
  titleColor: string;
  descriptionFontFamily: string;
  descriptionFontSizePx: number;
  descriptionFontWeight: number;
  descriptionColor: string;
  imageHoverEffect: ImageHoverEffect;
  textAnimation: GalleryTextAnimation;
  className?: string;
}

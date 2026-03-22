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
  /** Number of vertical scroll columns (grid) */
  columnCount: number;
  /** Gap between grid columns and stacked cards */
  gapPx: number;
  borderRadiusPx: number;
  /** Grid container width as percentage of parent */
  gridWidthPercent: number;
  /** Viewport height of the scrolling area */
  heightPx: number;
  showTitle: boolean;
  showDescription: boolean;
  overlayStyle: GridOverlayStyle;
  /** Hex tint for gradient or solid overlay */
  gradientColor: string;
  /** Overlay strength 0–100 */
  gradientOpacityPercent: number;
  /** Applied to title and description */
  textColor: string;
  imageHoverEffect: GridHoverEffect;
  /** Duration in seconds for one full loop */
  scrollDurationS: number;
  scrollDirection: GridScrollDirection;
  edgeFade: boolean;
  /** Placeholder / card background behind images */
  cardBackgroundColor: string;
  className?: string;
}

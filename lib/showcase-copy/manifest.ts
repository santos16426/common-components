/**
 * Source files served for “Copy to clipboard” on each component showcase.
 * Paths are repo-root relative; order is the paste order in the bundle.
 */
export const SHOWCASE_COPY_BUNDLES = {
  "animated-text": {
    href: "/components/animated-text",
    paths: [
      "components/animated-text/hooks/use-rotating-word-index.ts",
      "components/animated-text/hooks/use-animated-text.ts",
      "components/animated-text/style.module.css",
      "components/animated-text/AnimatedText.tsx",
    ],
  },
  countdown: {
    href: "/components/countdown",
    paths: [
      "components/countdown/hooks/use-countdown-parts.ts",
      "components/countdown/style.module.css",
      "components/countdown/Countdown.tsx",
    ],
  },
  "expanding-gallery": {
    href: "/components/expanding-gallery",
    paths: [
      "components/expanding-gallery/hooks/use-expanding-gallery-expand.ts",
      "components/expanding-gallery/style.module.css",
      "components/expanding-gallery/ExpandingGallery.tsx",
    ],
  },
  "grid-gallery": {
    href: "/components/grid-gallery",
    paths: [
      "components/grid-gallery/style.module.css",
      "components/grid-gallery/GridGallery.tsx",
    ],
  },
  "marquee-ticker": {
    href: "/components/marquee-ticker",
    paths: [
      "components/marquee-ticker/style.module.css",
      "components/marquee-ticker/MarqueeTicker.tsx",
    ],
  },
} as const;

export type ShowcaseCopyComponentKey = keyof typeof SHOWCASE_COPY_BUNDLES;

export function isShowcaseCopyComponentKey(
  value: string,
): value is ShowcaseCopyComponentKey {
  return value in SHOWCASE_COPY_BUNDLES;
}

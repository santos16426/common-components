export interface ComponentShowcaseMeta {
  breadcrumbLabel: string;
  title: string;
  description: string;
}

export interface ShowcaseComponentConfig extends ComponentShowcaseMeta {
  href: string;
  /** Looping preview (served from /public) */
  previewUrl: string;
}

/** Shared loop for all showcase cards — file lives at `public/showcase/animatetext.mov` */

export const SITE_SHOWCASE_COMPONENTS: readonly ShowcaseComponentConfig[] = [
  {
    href: "/components/animated-text",
    breadcrumbLabel: "Animated text loop",
    title: "Animated text loop",
    description:
      "A dynamic text component that cycles through a list of words, perfect for headlines that need to communicate multiple values.",
    previewUrl: '/showcase/animatetext.mov',
  },
  {
    href: "/components/expanding-gallery",
    breadcrumbLabel: "Expanding gallery",
    title: "Expanding gallery",
    description:
      "A horizontal gallery that expands the hovered or focused panel, with optional overlay copy and click-to-lock on desktop.",
    previewUrl: '/showcase/expandinggallery.mov',
  },
  {
    href: "/components/countdown",
    breadcrumbLabel: "Countdown",
    title: "Countdown",
    description:
      "A configurable countdown to a target date with card or minimal digits, optional separators, and custom colors and typography.",
    previewUrl: '/showcase/countdown.mov',
  },
  {
    href: "/components/grid-gallery",
    breadcrumbLabel: "Grid gallery",
    title: "Grid gallery",
    description:
      "A multi-column image wall with infinite vertical scroll, alternating column directions, gradient overlays, and hover zoom.",
    previewUrl: '/showcase/gridgallery.mov',
  },
  {
    href: "/components/marquee-ticker",
    breadcrumbLabel: "Marquee ticker",
    title: "Marquee ticker",
    description:
      "A full-width horizontal marquee with duplicated content for a seamless loop, optional edge fades, and pause on hover.",
    previewUrl: '/showcase/marqueeticker.mov',
  },
];

const SHOWCASE_BY_PATH: Map<string, ShowcaseComponentConfig> = new Map(
  SITE_SHOWCASE_COMPONENTS.map((c) => [c.href.replace(/\/$/, ""), c]),
);

export function getShowcaseComponentByHref(
  pathname: string,
): ShowcaseComponentConfig | undefined {
  const key = pathname.replace(/\/$/, "") || "/";
  return SHOWCASE_BY_PATH.get(key);
}

export function getComponentShowcaseMeta(
  pathname: string,
): ComponentShowcaseMeta | undefined {
  const config = getShowcaseComponentByHref(pathname);
  if (!config) return undefined;
  return {
    breadcrumbLabel: config.breadcrumbLabel,
    title: config.title,
    description: config.description,
  };
}

import { getShowcaseComponentByHref } from "@/lib/site-config";

export function sectionBanner(title: string): string {
  const line = "─".repeat(Math.max(12, title.length + 4));
  return `// ${line}\n// ${title}\n// ${line}`;
}

export function formatOrderedSourceFiles(
  orderedPaths: readonly string[],
  files: Record<string, string>,
): string {
  const blocks = orderedPaths
    .map((pathKey) => {
      const body = files[pathKey];
      if (!body) return "";
      return `${sectionBanner(pathKey)}\n${body}`;
    })
    .filter(Boolean);

  return blocks.join("\n\n");
}

export function buildShowcaseClipboardDocument(
  showcaseHref: string,
  orderedPaths: readonly string[],
  files: Record<string, string>,
  exampleBlock: string,
): string {
  const meta = getShowcaseComponentByHref(showcaseHref);
  const headerLines = [
    sectionBanner("Showcase (site-config)"),
    meta
      ? `// ${meta.title}\n// ${meta.description}`
      : `// ${showcaseHref}`,
    "",
  ];

  return [
    ...headerLines,
    formatOrderedSourceFiles(orderedPaths, files),
    "",
    exampleBlock,
  ].join("\n");
}

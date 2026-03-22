import { useCallback, useEffect, useMemo, useState } from "react";

import { buildShowcaseClipboardDocument } from "@/lib/showcase-copy/clipboard-format";
import {
  type ShowcaseCopyComponentKey,
  SHOWCASE_COPY_BUNDLES,
} from "@/lib/showcase-copy/manifest";

import { useCopySnippet } from "./use-copy-snippet";

interface UseShowcaseFullCopyResult {
  codeExample: string;
  copy: () => Promise<void>;
  isCopied: boolean;
}

/**
 * Prefetches component source files for the clipboard bundle and merges them
 * with a generated example block (minimal usage + defaults in the component file).
 */
export function useShowcaseFullCopy(
  componentKey: ShowcaseCopyComponentKey,
  buildExampleBlock: () => string,
): UseShowcaseFullCopyResult {
  const { href, paths } = SHOWCASE_COPY_BUNDLES[componentKey];

  const [fileBundle, setFileBundle] = useState<Record<
    string,
    string
  > | null>(null);

  useEffect(() => {
    let cancelled = false;
    void fetch(
      `/api/showcase/component-files?component=${encodeURIComponent(componentKey)}`,
    )
      .then((res) => res.json())
      .then((data: { files?: Record<string, string> }) => {
        if (!cancelled && data.files) setFileBundle(data.files);
      });
    return () => {
      cancelled = true;
    };
  }, [componentKey]);

  const codeExample = useMemo(() => {
    const example = buildExampleBlock();
    if (fileBundle) {
      return buildShowcaseClipboardDocument(href, paths, fileBundle, example);
    }
    return `// Loading component source for full copy…\n\n${example}`;
  }, [fileBundle, href, paths, buildExampleBlock]);

  const copySnippet = useCallback(async () => {
    if (fileBundle) {
      return buildShowcaseClipboardDocument(
        href,
        paths,
        fileBundle,
        buildExampleBlock(),
      );
    }
    const res = await fetch(
      `/api/showcase/component-files?component=${encodeURIComponent(componentKey)}`,
    );
    const data = (await res.json()) as { files?: Record<string, string> };
    if (!res.ok || !data.files) {
      throw new Error("Failed to load component files");
    }
    return buildShowcaseClipboardDocument(
      href,
      paths,
      data.files,
      buildExampleBlock(),
    );
  }, [componentKey, fileBundle, href, paths, buildExampleBlock]);

  const { copy, isCopied } = useCopySnippet(copySnippet);

  return { codeExample, copy, isCopied };
}

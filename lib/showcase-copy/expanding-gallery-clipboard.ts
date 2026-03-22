import type { GalleryItem } from "@/components/expanding-gallery/types";

import { sectionBanner } from "./clipboard-format";

export function buildExpandingGalleryExampleBlock(
  items: GalleryItem[],
): string {
  const itemsLiteral = JSON.stringify(items, null, 2);
  return [
    sectionBanner(
      "Example — gallery data only; sizing, overlay, and typography use ExpandingGallery.tsx defaults",
    ),
    `"use client";`,
    ``,
    `import { useState } from "react";`,
    ``,
    `import { ExpandingGallery, type GalleryItem } from "@/components/expanding-gallery/ExpandingGallery";`,
    ``,
    `export function Example() {`,
    `  const [items, setItems] = useState<GalleryItem[]>(${itemsLiteral});`,
    ``,
    `  return <ExpandingGallery items={items} />;`,
    `}`,
  ].join("\n");
}

import type { GridGalleryItem } from "@/components/grid-gallery/types";

import { sectionBanner } from "./clipboard-format";

export function buildGridGalleryExampleBlock(items: GridGalleryItem[]): string {
  const itemsLiteral = JSON.stringify(items, null, 2);
  return [
    sectionBanner(
      "Example — items only; columns, scroll, and overlay use GridGallery.tsx defaults",
    ),
    `"use client";`,
    ``,
    `import { useState } from "react";`,
    ``,
    `import { GridGallery, type GridGalleryItem } from "@/components/grid-gallery/GridGallery";`,
    ``,
    `export function Example() {`,
    `  const [items, setItems] = useState<GridGalleryItem[]>(${itemsLiteral});`,
    ``,
    `  return <GridGallery items={items} />;`,
    `}`,
  ].join("\n");
}

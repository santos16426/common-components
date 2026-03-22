import { sectionBanner } from "./clipboard-format";

export function buildMarqueeTickerExampleBlock(items: string[]): string {
  const itemsLiteral = JSON.stringify(items, null, 2);
  return [
    sectionBanner(
      "Example — pass your lines; optional props use defaults inside MarqueeTicker.tsx",
    ),
    `"use client";`,
    ``,
    `import { useState } from "react";`,
    ``,
    `import { MarqueeTicker } from "@/components/marquee-ticker/MarqueeTicker";`,
    ``,
    `export function Example() {`,
    `  const [items, setItems] = useState<string[]>(${itemsLiteral});`,
    ``,
    `  return (`,
    `    <div className="w-full bg-black">`,
    `      <MarqueeTicker items={items} />`,
    `    </div>`,
    `  );`,
    `}`,
  ].join("\n");
}

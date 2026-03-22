import { sectionBanner } from "./clipboard-format";

export function buildCountdownExampleBlock(targetDateIso: string): string {
  return [
    sectionBanner(
      "Example — set the target date; layout, labels, and colors use Countdown.tsx defaults",
    ),
    `"use client";`,
    ``,
    `import { useState } from "react";`,
    ``,
    `import { Countdown } from "@/components/countdown/Countdown";`,
    ``,
    `export function Example() {`,
    `  const [targetDateIso, setTargetDateIso] = useState(${JSON.stringify(targetDateIso)});`,
    ``,
    `  return <Countdown targetDateIso={targetDateIso} />;`,
    `}`,
  ].join("\n");
}

import { sectionBanner } from "./clipboard-format";

export function buildAnimatedTextExampleBlock(params: {
  words: string[];
  prefix: string;
  suffix: string;
}): string {
  const wordsLiteral = JSON.stringify(params.words, null, 2);
  return [
    sectionBanner(
      "Example — rotating words + copy; colors, animation, and type live in AnimatedText.tsx defaults",
    ),
    `"use client";`,
    ``,
    `import { useState } from "react";`,
    ``,
    `import { AnimatedText } from "@/components/animated-text/AnimatedText";`,
    ``,
    `export function Example() {`,
    `  const [words, setWords] = useState<string[]>(${wordsLiteral});`,
    ``,
    `  return (`,
    `    <AnimatedText`,
    `      prefix={${JSON.stringify(params.prefix)}}`,
    `      suffix={${JSON.stringify(params.suffix)}}`,
    `      words={words}`,
    `    />`,
    `  );`,
    `}`,
  ].join("\n");
}

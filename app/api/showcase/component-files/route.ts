import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { NextResponse } from "next/server";

import {
  isShowcaseCopyComponentKey,
  SHOWCASE_COPY_BUNDLES,
} from "@/lib/showcase-copy/manifest";

function readBundle(componentKey: string): Record<string, string> | null {
  if (!isShowcaseCopyComponentKey(componentKey)) return null;

  const relPaths = SHOWCASE_COPY_BUNDLES[componentKey].paths;
  const root = resolve(/* turbopackIgnore: true */ process.cwd());
  const out: Record<string, string> = {};

  for (const rel of relPaths) {
    const abs = resolve(root, rel);
    if (!abs.startsWith(root)) return null;
    out[rel] = readFileSync(abs, "utf8");
  }

  return out;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const component = searchParams.get("component") ?? "";

  if (!isShowcaseCopyComponentKey(component)) {
    return NextResponse.json(
      { error: "Unknown component" },
      { status: 404 },
    );
  }

  const files = readBundle(component);
  if (!files) {
    return NextResponse.json({ error: "Invalid path" }, { status: 400 });
  }

  return NextResponse.json({ component, files });
}

"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { getComponentShowcaseMeta } from "@/lib/component-showcase-meta";
import { ComponentShowcaseHeader } from "./component-showcase-header";
import { ComponentShowcaseViewProvider } from "./component-showcase-view-context";

export function ComponentsRouteLayoutClient({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname() ?? "";
  const meta = getComponentShowcaseMeta(pathname);

  return (
    <ComponentShowcaseViewProvider key={pathname}>
      <div className="min-h-screen bg-black text-white">
        {meta ? (
          <div className="mx-auto max-w-[1280px] px-6 pt-10 lg:px-8">
            <ComponentShowcaseHeader
              breadcrumbLabel={meta.breadcrumbLabel}
              title={meta.title}
              description={meta.description}
            />
          </div>
        ) : null}
        {children}
      </div>
    </ComponentShowcaseViewProvider>
  );
}

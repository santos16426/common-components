import type { ReactNode } from "react";
import { ComponentsRouteLayoutClient } from "@/components/showcase/components-route-layout-client";

export default function ComponentsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <ComponentsRouteLayoutClient>{children}</ComponentsRouteLayoutClient>;
}

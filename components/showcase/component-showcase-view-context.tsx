"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type ShowcaseContentView = "preview" | "code";

interface ShowcaseViewContextValue {
  view: ShowcaseContentView;
  setView: (view: ShowcaseContentView) => void;
}

const ShowcaseViewContext = createContext<ShowcaseViewContextValue | null>(
  null,
);

export function ComponentShowcaseViewProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [view, setView] = useState<ShowcaseContentView>("preview");

  const value = useMemo(() => ({ view, setView }), [view]);

  return (
    <ShowcaseViewContext.Provider value={value}>
      {children}
    </ShowcaseViewContext.Provider>
  );
}

export function useShowcaseView(): ShowcaseViewContextValue {
  const ctx = useContext(ShowcaseViewContext);
  if (!ctx) {
    throw new Error(
      "useShowcaseView must be used within ComponentShowcaseViewProvider",
    );
  }
  return ctx;
}

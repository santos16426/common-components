"use client";

import Link from "next/link";
import { useShowcaseView } from "./component-showcase-view-context";

interface ComponentShowcaseHeaderProps {
  breadcrumbLabel: string;
  title: string;
  description: string;
}

export function ComponentShowcaseHeader({
  breadcrumbLabel,
  title,
  description,
}: ComponentShowcaseHeaderProps) {
  const { view, setView } = useShowcaseView();

  return (
    <header className="border-b border-zinc-800/80 pb-10">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-4">
          <nav
            className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="transition-colors hover:text-zinc-300">
              All components
            </Link>
            <span className="mx-2 font-normal text-zinc-600">&gt;</span>
            <span className="text-white uppercase">{breadcrumbLabel}</span>
          </nav>
          <h1 className="text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
            {title}
          </h1>
          <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
            {description}
          </p>
        </div>

        <div
          className="inline-flex shrink-0 gap-2"
          role="group"
          aria-label="Content view"
        >
          <button
            type="button"
            onClick={() => setView("preview")}
            className={`rounded-lg px-5 py-2 text-sm font-medium transition-colors ${
              view === "preview"
                ? "bg-white text-black"
                : "border border-zinc-600 bg-transparent text-zinc-200 hover:border-zinc-500"
            }`}
          >
            Preview
          </button>
          <button
            type="button"
            onClick={() => setView("code")}
            className={`rounded-lg px-5 py-2 text-sm font-medium transition-colors ${
              view === "code"
                ? "bg-white text-black"
                : "border border-zinc-600 bg-transparent text-zinc-200 hover:border-zinc-500"
            }`}
          >
            Code
          </button>
        </div>
      </div>
    </header>
  );
}

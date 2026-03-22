import type { ReactNode } from "react";

interface ShowcaseLayoutProps {
  backLink?: ReactNode;
  children: ReactNode;
}

/**
 * Full-page shell + centered max-width column + 3-column grid for preview + config.
 */
export function ShowcaseLayout({ backLink, children }: ShowcaseLayoutProps) {
  return (
    <div className="min-h-[60vh] bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-[1280px] px-6 pb-12 pt-8 lg:px-8">
        {backLink ? <div className="mb-6">{backLink}</div> : null}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          {children}
        </div>
      </div>
    </div>
  );
}

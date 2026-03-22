import type { ReactNode } from "react";
import styles from "./live-preview-container.module.css";

interface LivePreviewContainerProps {
  title?: string;
  /** e.g. Copy to Clipboard button */
  headerActions?: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Sticky preview column (2/3 on lg) with header row + black canvas area.
 */
export function LivePreviewContainer({
  title = "Live Preview",
  headerActions,
  children,
  className = "",
}: LivePreviewContainerProps) {
  return (
    <section
      className={`flex w-full flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 lg:col-span-2 lg:sticky lg:top-24 lg:self-start ${className}`.trim()}
    >
      <div className="flex items-center justify-between gap-3 border-b border-zinc-800 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2 text-sm font-medium text-zinc-300">
          <span aria-hidden className="text-zinc-500">
            ◉
          </span>
          {title}
        </div>
        {headerActions}
      </div>
      <div
        className={`flex max-h-[min(520px,85vh)]  items-center justify-center overflow-auto px-6 py-10 sm:px-10 ${styles.liveCanvas}`}
      >
        <div className={styles.liveContent}>{children}</div>
      </div>
    </section>
  );
}

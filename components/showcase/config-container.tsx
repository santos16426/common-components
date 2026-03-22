import type { ReactNode } from "react";

interface ConfigContainerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Configuration sidebar column (1/3 on lg).
 */
export function ConfigContainer({ children, className = "" }: ConfigContainerProps) {
  return (
    <aside
      className={`w-full min-w-0 rounded-xl border border-zinc-800 bg-zinc-950 lg:col-span-1 ${className}`.trim()}
    >
      <div className="space-y-8 p-5 sm:p-6">{children}</div>
    </aside>
  );
}

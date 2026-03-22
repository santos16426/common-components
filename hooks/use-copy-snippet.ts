import { useCallback, useState } from "react";

export type CopySnippetStatus = "idle" | "copied";

export interface UseCopySnippetResult {
  status: CopySnippetStatus;
  /** Call from a button `onClick` to copy the latest snippet from `getSnippet`. */
  copy: () => Promise<void>;
  /** Convenience for button label */
  isCopied: boolean;
}

const RESET_MS = 2000;

/**
 * Clipboard helper for component showcase pages: copy generated JSX/code from a getter
 * so the snippet always reflects current props/state.
 */
export function useCopySnippet(
  getSnippet: () => string | Promise<string>,
): UseCopySnippetResult {
  const [status, setStatus] = useState<CopySnippetStatus>("idle");

  const copy = useCallback(async () => {
    try {
      const text = await Promise.resolve(getSnippet());
      await navigator.clipboard.writeText(text);
      setStatus("copied");
      setTimeout(() => setStatus("idle"), RESET_MS);
    } catch {
      setStatus("idle");
    }
  }, [getSnippet]);

  return {
    status,
    copy,
    isCopied: status === "copied",
  };
}

import { useEffect, useMemo, useState } from "react";

export interface UseRotatingWordIndexParams {
  words: string[];
  cycleIntervalMs: number;
  enabled: boolean;
}

/**
 * Full-word rotation on a fixed interval (for fade / blur / slide animations).
 */
export function useRotatingWordIndex({
  words,
  cycleIntervalMs,
  enabled,
}: UseRotatingWordIndexParams): { index: number; word: string } {
  const sanitized = useMemo(
    () => words.map((w) => w.trim()).filter(Boolean),
    [words],
  );

  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!enabled || sanitized.length === 0) return;

    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % sanitized.length);
    }, cycleIntervalMs);

    return () => window.clearInterval(id);
  }, [enabled, sanitized, cycleIntervalMs]);

  const word =
    sanitized.length === 0 ? "" : sanitized[index % sanitized.length] ?? "";

  return { index, word };
}

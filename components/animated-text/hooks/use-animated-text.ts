import { useEffect, useMemo, useRef, useState } from "react";

export interface UseAnimatedTextParams {
  words: string[];
  cycleIntervalMs: number;
  animationDurationS: number;
  enabled: boolean;
}

/**
 * Typewriter loop matching the original IIFE: typing, pause, delete, next word.
 */
export function useAnimatedText({
  words,
  cycleIntervalMs,
  animationDurationS,
  enabled,
}: UseAnimatedTextParams): string {
  const [text, setText] = useState("");
  const wordIndexRef = useRef(0);
  const charIndexRef = useRef(0);
  const isDeletingRef = useRef(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const sanitized = useMemo(
    () => words.map((w) => w.trim()).filter(Boolean),
    [words],
  );

  const shouldAnimate = enabled && sanitized.length > 0;

  useEffect(() => {
    if (!shouldAnimate) return;

    const list = sanitized;
    wordIndexRef.current = 0;
    charIndexRef.current = 0;
    isDeletingRef.current = false;

    const baseTypeSpeed = animationDurationS * 200;

    function clearTimer() {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    }

    function typeLoop() {
      const currentWord = list[wordIndexRef.current];
      let typeSpeed = baseTypeSpeed;

      if (isDeletingRef.current) {
        setText(currentWord.substring(0, charIndexRef.current - 1));
        charIndexRef.current -= 1;
        typeSpeed = baseTypeSpeed / 2;
      } else {
        setText(currentWord.substring(0, charIndexRef.current + 1));
        charIndexRef.current += 1;
      }

      if (
        !isDeletingRef.current &&
        charIndexRef.current === currentWord.length
      ) {
        isDeletingRef.current = true;
        typeSpeed = cycleIntervalMs;
      } else if (isDeletingRef.current && charIndexRef.current === 0) {
        isDeletingRef.current = false;
        wordIndexRef.current = (wordIndexRef.current + 1) % list.length;
        typeSpeed = 300;
      }

      timeoutRef.current = setTimeout(typeLoop, typeSpeed);
    }

    typeLoop();

    return () => {
      clearTimer();
    };
  }, [shouldAnimate, sanitized, cycleIntervalMs, animationDurationS]);

  return shouldAnimate ? text : "";
}

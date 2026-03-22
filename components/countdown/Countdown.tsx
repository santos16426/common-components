"use client";

import type { CSSProperties, ReactNode } from "react";
import { useMemo } from "react";
import { useCountdownParts } from "./hooks/use-countdown-parts";
import type { CountdownProps } from "./types";
import styles from "./style.module.css";

function pad(num: number): string {
  return num.toString().padStart(2, "0");
}

interface UnitConfig {
  key: string;
  value: number;
  label: string;
}

export function Countdown({
  targetDateIso,
  expiredMessage,
  labels,
  gapPx,
  showDays,
  showHours,
  showMinutes,
  showSeconds,
  showLabels,
  showSeparator,
  separatorVariant,
  visualStyle,
  fontFamily,
  fontWeight,
  wrapperBackground,
  cardBackground,
  numberColor,
  labelColor,
  accentColor,
  numberSizePx,
  labelSizePx,
  borderRadiusPx,
  wrapperPaddingPx,
  className = "",
}: CountdownProps) {
  const targetMs = useMemo(() => {
    const parsed = Date.parse(targetDateIso);
    return Number.isNaN(parsed) ? 0 : parsed;
  }, [targetDateIso]);

  const parts = useCountdownParts(targetMs);
  const isExpired = parts.totalMsLeft <= 0;

  const wrapperStyle = {
    "--cd-wrapper-padding": `${wrapperPaddingPx}px`,
    "--cd-wrapper-bg": wrapperBackground,
    "--cd-font-family": fontFamily,
    "--cd-gap": `${gapPx}px`,
    "--cd-number-size": `${numberSizePx}px`,
    "--cd-label-size": `${labelSizePx}px`,
    "--cd-radius": `${borderRadiusPx}px`,
    "--cd-font-weight": String(fontWeight),
    "--cd-card-bg": cardBackground,
    "--cd-number-color": numberColor,
    "--cd-label-color": labelColor,
    "--cd-accent": accentColor,
  } as CSSProperties;

  const units = useMemo((): UnitConfig[] => {
    const list: UnitConfig[] = [];
    if (showDays)
      list.push({ key: "days", value: parts.days, label: labels.days });
    if (showHours)
      list.push({ key: "hours", value: parts.hours, label: labels.hours });
    if (showMinutes)
      list.push({
        key: "minutes",
        value: parts.minutes,
        label: labels.minutes,
      });
    if (showSeconds)
      list.push({
        key: "seconds",
        value: parts.seconds,
        label: labels.seconds,
      });
    return list;
  }, [
    showDays,
    showHours,
    showMinutes,
    showSeconds,
    parts.days,
    parts.hours,
    parts.minutes,
    parts.seconds,
    labels.days,
    labels.hours,
    labels.minutes,
    labels.seconds,
  ]);

  const numberClass =
    visualStyle === "minimal"
      ? `${styles.number} ${styles.numberMinimal}`
      : styles.number;

  function renderSeparator(index: number): ReactNode {
    if (!showSeparator || index === 0) return null;
    if (separatorVariant === "pipe") {
      return (
        <div
          key={`sep-${index}`}
          className={`${styles.separator} ${styles.separatorPipe}`}
          aria-hidden
        >
          <span>:</span>
        </div>
      );
    }
    return (
      <div key={`sep-${index}`} className={styles.separator} aria-hidden>
        :
      </div>
    );
  }

  const rowChildren: ReactNode[] = [];
  units.forEach((unit, index) => {
    rowChildren.push(renderSeparator(index));
    rowChildren.push(
      <div key={unit.key} className={styles.unit}>
        <div className={numberClass}>{pad(unit.value)}</div>
        {showLabels ? <div className={styles.label}>{unit.label}</div> : null}
      </div>,
    );
  });

  return (
    <div
      className={`${styles.wrapper} ${className}`.trim()}
      style={wrapperStyle}
    >
      {isExpired ? (
        <div className={styles.expired} role="status" aria-live="polite">
          {expiredMessage}
        </div>
      ) : units.length === 0 ? (
        <div className={styles.expired} role="status">
          Enable at least one time unit.
        </div>
      ) : (
        <div
          className={styles.row}
          role="timer"
          aria-live="polite"
          aria-atomic="true"
        >
          {rowChildren}
        </div>
      )}
    </div>
  );
}

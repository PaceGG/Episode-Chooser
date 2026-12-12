import { useEffect, useRef } from "react";
import { useStopwatchTicker } from "@/providers/StopwatchTickerContext";

export function useAppBadge() {
  const { totalMs, hasLaps } = useStopwatchTicker();
  const lastBadgeMinRef = useRef<number | null>(null);

  useEffect(() => {
    if (!("setAppBadge" in navigator) || !("clearAppBadge" in navigator)) {
      return;
    }

    if (!hasLaps) {
      if (lastBadgeMinRef.current !== null) {
        navigator.clearAppBadge().catch(() => {});
        lastBadgeMinRef.current = null;
      }
      return;
    }

    const minutes = Math.round(totalMs / 60_000);
    if (minutes === lastBadgeMinRef.current) return;

    lastBadgeMinRef.current = minutes;
    navigator.setAppBadge(minutes).catch(() => {});
  }, [hasLaps, totalMs]);
}

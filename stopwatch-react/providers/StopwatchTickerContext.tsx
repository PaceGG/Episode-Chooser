"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  computeCurrentLapMs,
  computeEffectiveSessionMs,
  computeElapsedMs,
  roundHalfAwayFromZero,
} from "@/core/utils/time.utils";
import { useAppSelector } from "@/store";

export interface StopwatchTickMetrics {
  totalMs: number;
  currentLapMs: number;
  isIdle: boolean;
  isPaused: boolean;
  hasStarted: boolean;
  hasLaps: boolean;
  canLap: boolean;
  sessionProgressPercent: number;
  sessionDiffMinutes: number;
  isOvertime: boolean;
  syncNow: () => void;
}

const StopwatchTickerContext = createContext<StopwatchTickMetrics | null>(null);

export function StopwatchTickerProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const stopwatch = useAppSelector((state) => state.stopwatch);
  const [nowTs, setNowTs] = useState<number>(0);

  useEffect(() => {
    setNowTs(Date.now());
  }, []);
  const rafRef = useRef<number | null>(null);

  const syncNow = useCallback(() => {
    setNowTs(Date.now());
  }, []);

  useEffect(() => {
    if (!stopwatch.running) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      syncNow();
      return;
    }

    const tick = () => {
      setNowTs(Date.now());
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    const handleVisibility = () => {
      if (!document.hidden) {
        setNowTs(Date.now());
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [stopwatch.running, stopwatch.startedAt, stopwatch.accumulated, syncNow]);

  const metrics = useMemo<StopwatchTickMetrics>(() => {
    const totalMs = computeElapsedMs(stopwatch, nowTs);
    const currentLapMs = computeCurrentLapMs(totalMs, stopwatch.laps);
    const isPaused = stopwatch.paused && !stopwatch.running;
    const isIdle =
      !stopwatch.running &&
      !stopwatch.paused &&
      totalMs === 0 &&
      stopwatch.laps.length === 0;
    const hasStarted = !isIdle;
    const hasLaps = stopwatch.laps.length > 0;
    const canLap = !isIdle && currentLapMs > 0;

    const sessionMs = computeEffectiveSessionMs(
      stopwatch.sessionMinutes,
      stopwatch.laps.length,
    );
    const diffMs = totalMs - sessionMs;
    const sessionDiffMinutes = roundHalfAwayFromZero(diffMs / 60_000);
    const sessionProgressPercent =
      hasStarted && sessionMs > 0
        ? Math.min(100, (totalMs / sessionMs) * 100)
        : 0;
    const isOvertime = hasStarted && sessionDiffMinutes > 0;

    return {
      totalMs,
      currentLapMs,
      isIdle,
      isPaused,
      hasStarted,
      hasLaps,
      canLap,
      sessionProgressPercent,
      sessionDiffMinutes,
      isOvertime,
      syncNow,
    };
  }, [stopwatch, nowTs, syncNow]);

  return (
    <StopwatchTickerContext.Provider value={metrics}>
      {children}
    </StopwatchTickerContext.Provider>
  );
}

export function useStopwatchTicker(): StopwatchTickMetrics {
  const ctx = useContext(StopwatchTickerContext);
  if (!ctx) {
    throw new Error(
      "useStopwatchTicker must be used within StopwatchTickerProvider",
    );
  }
  return ctx;
}

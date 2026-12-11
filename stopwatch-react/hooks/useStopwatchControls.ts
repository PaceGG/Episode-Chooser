import { useCallback } from "react";
import { useStopwatchTicker } from "@/providers/StopwatchTickerContext";
import { useAppDispatch, useAppSelector } from "@/store";
import {
  recordLap,
  resetStopwatch,
  toggleStartPause,
} from "@/store/slices/stopwatch.slice";

export function useStopwatchControls() {
  const dispatch = useAppDispatch();
  const running = useAppSelector((state) => state.stopwatch.running);
  const { isIdle, canLap, syncNow } = useStopwatchTicker();

  const handleStartPause = useCallback(() => {
    dispatch(toggleStartPause({ nowTs: Date.now() }));
    syncNow();
  }, [dispatch, syncNow]);

  const handleLap = useCallback(() => {
    if (!canLap) return;
    dispatch(recordLap({ nowTs: Date.now() }));
    syncNow();
  }, [canLap, dispatch, syncNow]);

  const handleReset = useCallback(() => {
    if (running || isIdle) return;
    dispatch(resetStopwatch());
    syncNow();
  }, [dispatch, isIdle, running, syncNow]);

  return {
    running,
    isResetDisabled: running || isIdle,
    isLapDisabled: !canLap,
    handleStartPause,
    handleLap,
    handleReset,
  };
}

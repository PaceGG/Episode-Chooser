import { useCallback } from "react";
import { useStopwatchTicker } from "@/providers/StopwatchTickerContext";
import { useAppDispatch, useAppSelector } from "@/store";
import {
  nudgeElapsed,
  roundElapsed,
  setAdjustInput,
} from "@/store/slices/stopwatch.slice";

export function useTimeAdjuster() {
  const dispatch = useAppDispatch();
  const adjustInput = useAppSelector((state) => state.stopwatch.adjustInput);
  const { syncNow } = useStopwatchTicker();

  const getMinutes = useCallback(() => {
    const parsed = parseInt(adjustInput, 10);
    return Number.isNaN(parsed) || parsed < 0 ? 0 : parsed;
  }, [adjustInput]);

  const handleInputChange = useCallback(
    (value: string) => {
      dispatch(setAdjustInput(value));
    },
    [dispatch],
  );

  const handleMinus = useCallback(() => {
    dispatch(nudgeElapsed({ deltaMinutes: -getMinutes(), nowTs: Date.now() }));
    syncNow();
  }, [dispatch, getMinutes, syncNow]);

  const handlePlus = useCallback(() => {
    dispatch(nudgeElapsed({ deltaMinutes: getMinutes(), nowTs: Date.now() }));
    syncNow();
  }, [dispatch, getMinutes, syncNow]);

  const handleRoundDown = useCallback(() => {
    dispatch(roundElapsed({ direction: "down", nowTs: Date.now() }));
    syncNow();
  }, [dispatch, syncNow]);

  const handleRoundUp = useCallback(() => {
    dispatch(roundElapsed({ direction: "up", nowTs: Date.now() }));
    syncNow();
  }, [dispatch, syncNow]);

  return {
    adjustInput,
    handleInputChange,
    handleMinus,
    handlePlus,
    handleRoundDown,
    handleRoundUp,
  };
}

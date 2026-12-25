import { createListenerMiddleware, isAnyOf } from "@reduxjs/toolkit";
import { stopwatchStorage } from "@/core/storage/stopwatch.storage";
import {
  nudgeElapsed,
  recordLap,
  resetStopwatch,
  roundElapsed,
  setSessionMinutes,
  toggleStartPause,
} from "../slices/stopwatch.slice";
import { setTheme } from "../slices/ui.slice";
import { RootState } from "..";

export const storageSyncMiddleware = createListenerMiddleware();

const startListening =
  storageSyncMiddleware.startListening.withTypes<RootState>();

startListening({
  matcher: isAnyOf(
    toggleStartPause,
    recordLap,
    resetStopwatch,
    nudgeElapsed,
    roundElapsed,
    setSessionMinutes,
  ),
  effect: (_, listenerApi) => {
    const { stopwatch } = listenerApi.getState();
    const persisted = { ...stopwatch, adjustInput: undefined };
    stopwatchStorage.saveState(persisted);
  },
});

startListening({
  actionCreator: setTheme,
  effect: (action) => {
    stopwatchStorage.saveTheme(action.payload);
  },
});

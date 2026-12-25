import { createListenerMiddleware, isAnyOf } from "@reduxjs/toolkit";
import { stopwatchStorage } from "@/core/storage/stopwatch.storage";
import {
  changeLaps,
  restoreLaps,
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
    changeLaps,
    restoreLaps,
    nudgeElapsed,
    roundElapsed,
    setSessionMinutes,
  ),
  effect: (_, listenerApi) => {
    const { stopwatch } = listenerApi.getState();
    stopwatchStorage.saveState(stopwatch);
  },
});

startListening({
  actionCreator: setTheme,
  effect: (action) => {
    stopwatchStorage.saveTheme(action.payload);
  },
});

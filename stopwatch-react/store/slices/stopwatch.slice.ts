import { createSlice, nanoid, PayloadAction } from "@reduxjs/toolkit";
import { DEFAULT_SESSION_MIN } from "@/core/constants/stopwatch.constants";
import {
  StopwatchPersistedState,
  StopwatchState,
} from "@/core/types/stopwatch.types";
import { computeElapsedMs } from "@/core/utils/time.utils";

const initialState: StopwatchState = {
  startedAt: null,
  accumulated: 0,
  startOffsetMs: 0,
  running: false,
  paused: false,
  laps: [],
  sessionMinutes: DEFAULT_SESSION_MIN,
  adjustInput: "1",
};

function applyTargetElapsed(
  state: StopwatchState,
  targetMs: number,
  nowTs: number,
) {
  const clamped = Math.max(0, Math.round(targetMs));
  if (state.running) {
    state.startedAt = nowTs - clamped;
    state.accumulated = 0;
  } else {
    state.accumulated = clamped;
  }

  while (
    state.laps.length > 0 &&
    state.laps[state.laps.length - 1].total > clamped
  ) {
    state.laps.pop();
  }
}

export const stopwatchSlice = createSlice({
  name: "stopwatch",
  initialState,
  reducers: {
    hydrateStopwatch(state, action: PayloadAction<StopwatchPersistedState>) {
      return {
        ...state,
        ...action.payload,
      };
    },

    toggleStartPause(state, action: PayloadAction<{ nowTs: number }>) {
      const { nowTs } = action.payload;

      if (state.running) {
        state.accumulated = computeElapsedMs(state, nowTs);
        state.startedAt = null;
        state.running = false;
        state.paused = true;
      } else if (state.paused) {
        state.startedAt = nowTs - state.accumulated;
        state.accumulated = 0;
        state.running = true;
        state.paused = false;
      } else {
        state.laps = [];
        state.startOffsetMs = 0;
        const base = state.accumulated;
        state.startedAt = nowTs - base;
        state.accumulated = 0;
        state.running = true;
        state.paused = false;
      }
    },

    recordLap: {
      prepare({ nowTs }: { nowTs: number }) {
        return { payload: { nowTs, id: nanoid() } };
      },
      reducer(state, action: PayloadAction<{ nowTs: number; id: string }>) {
        if (!state.running && !state.paused) return;
        const total = computeElapsedMs(state, action.payload.nowTs);
        const lastTotal =
          state.laps.length > 0 ? state.laps[state.laps.length - 1].total : 0;
        const lapTime = total - lastTotal;
        if (lapTime <= 0) return;

        state.laps.push({ id: action.payload.id, time: lapTime, total });
      },
    },

    resetStopwatch(state) {
      if (state.running) return;
      const keepSession = state.sessionMinutes;
      const keepAdjust = state.adjustInput;

      Object.assign(state, {
        ...initialState,
        sessionMinutes: keepSession,
        adjustInput: keepAdjust,
      });
    },

    setAdjustInput(state, action: PayloadAction<string>) {
      state.adjustInput = action.payload.replace(/[^0-9]/g, "");
    },

    nudgeElapsed(
      state,
      action: PayloadAction<{ deltaMinutes: number; nowTs: number }>,
    ) {
      const { deltaMinutes, nowTs } = action.payload;
      const current = computeElapsedMs(state, nowTs);
      const sign = deltaMinutes >= 0 ? 1 : -1;
      const deltaMs = Math.abs(deltaMinutes) * 60_000;
      applyTargetElapsed(state, current + sign * deltaMs, nowTs);
    },

    roundElapsed(
      state,
      action: PayloadAction<{ direction: "up" | "down"; nowTs: number }>,
    ) {
      const { direction, nowTs } = action.payload;
      const total = computeElapsedMs(state, nowTs);
      const minutes = total / 60_000;
      const targetMin =
        direction === "up" ? Math.ceil(minutes) : Math.floor(minutes);
      applyTargetElapsed(state, targetMin * 60_000, nowTs);
    },

    setSessionMinutes(state, action: PayloadAction<number>) {
      if (action.payload > 0) {
        state.sessionMinutes = action.payload;
      }
    },
  },
});

export const {
  hydrateStopwatch,
  toggleStartPause,
  recordLap,
  resetStopwatch,
  setAdjustInput,
  nudgeElapsed,
  roundElapsed,
  setSessionMinutes,
} = stopwatchSlice.actions;

export default stopwatchSlice.reducer;

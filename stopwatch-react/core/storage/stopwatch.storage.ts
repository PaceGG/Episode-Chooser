import { nanoid } from "@reduxjs/toolkit";
import {
  DEFAULT_SESSION_MIN,
  LEGACY_STORAGE_KEY,
  STORAGE_KEY,
  THEME_STORAGE_KEY,
} from "@/constants/stopwatch.constants";
import { StopwatchPersistedState, ThemeId } from "@/types/stopwatch.types";

const VALID_THEMES: ReadonlySet<ThemeId> = new Set([
  "default",
  "glass",
  "miami",
  "silenthill",
  "cyberpunk",
  "minecraft",
]);

export function createDefaultPersistedState(): StopwatchPersistedState {
  return {
    startedAt: null,
    accumulated: 0,
    startOffsetMs: 0,
    running: false,
    paused: false,
    laps: [],
    sessionMinutes: DEFAULT_SESSION_MIN,
  };
}

export const stopwatchStorage = {
  loadState(): StopwatchPersistedState {
    if (typeof window === "undefined") return createDefaultPersistedState();
    try {
      const current = window.localStorage.getItem(STORAGE_KEY);
      const raw = current ?? window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (!raw) return createDefaultPersistedState();
      const saved = JSON.parse(raw);
      if (current !== null && saved.schemaVersion !== 2)
        return createDefaultPersistedState();
      const parsed: Partial<StopwatchPersistedState> =
        current === null ? saved : saved.data;
      if (!parsed || typeof parsed !== "object")
        return createDefaultPersistedState();
      const laps: StopwatchPersistedState["laps"] = [];
      let total = 0;
      const ids = new Set<string>();
      if (Array.isArray(parsed.laps))
        for (const lap of parsed.laps) {
          if (
            !Number.isSafeInteger(lap?.time) ||
            lap.time <= 0 ||
            !Number.isSafeInteger(total + lap.time)
          )
            continue;
          const id =
            typeof lap.id === "string" && lap.id && !ids.has(lap.id)
              ? lap.id
              : nanoid();
          ids.add(id);
          total += lap.time;
          laps.push({ id, time: lap.time, total });
        }
      const base = createDefaultPersistedState();

      const state: StopwatchPersistedState = {
        startedAt:
          typeof parsed.startedAt === "number" ? parsed.startedAt : null,
        accumulated:
          typeof parsed.accumulated === "number" ? parsed.accumulated : 0,
        startOffsetMs:
          typeof parsed.startOffsetMs === "number" ? parsed.startOffsetMs : 0,
        running: Boolean(parsed.running),
        paused: Boolean(parsed.paused),
        laps,
        sessionMinutes:
          typeof parsed.sessionMinutes === "number" && parsed.sessionMinutes > 0
            ? parsed.sessionMinutes
            : DEFAULT_SESSION_MIN,
      };

      // Защита от битого timestamp в будущем
      if (state.running && state.startedAt !== null) {
        if (state.startedAt > Date.now()) {
          state.running = false;
          state.startedAt = null;
          state.paused = state.accumulated > 0;
        }
      }

      if (state.startedAt === null) state.running = false;
      if (!state.running && laps.length) state.paused = true;
      state.accumulated = Math.max(
        state.accumulated,
        0,
        total -
          (state.running && state.startedAt !== null
            ? Date.now() - state.startedAt
            : 0),
      );
      if (current === null && !saveState(state))
        console.warn("Не удалось сохранить миграцию секундомера");
      return { ...base, ...state };
    } catch {
      return createDefaultPersistedState();
    }
  },

  saveState,
  loadTheme(): ThemeId {
    if (typeof window === "undefined") return "default";
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY) as ThemeId;
      return VALID_THEMES.has(saved) ? saved : "default";
    } catch {
      return "default";
    }
  },

  saveTheme(themeId: ThemeId): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, themeId);
    } catch {
      // Игнорируем ошибки доступа к хранилищу
    }
  },
};

function saveState({
  startedAt,
  accumulated,
  startOffsetMs,
  running,
  paused,
  laps,
  sessionMinutes,
}: StopwatchPersistedState) {
  if (typeof window === "undefined") return false;
  try {
    const data = {
      startedAt,
      accumulated,
      startOffsetMs,
      running,
      paused,
      laps,
      sessionMinutes,
    };
    const value = JSON.stringify({ schemaVersion: 2, data });
    window.localStorage.setItem(STORAGE_KEY, value);
    return window.localStorage.getItem(STORAGE_KEY) === value;
  } catch {
    return false;
  }
}

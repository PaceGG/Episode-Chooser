import {
  DEFAULT_SESSION_MIN,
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
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultPersistedState();

      const parsed = JSON.parse(raw) as Partial<StopwatchPersistedState>;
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
        laps: Array.isArray(parsed.laps) ? parsed.laps : [],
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

      return { ...base, ...state };
    } catch {
      return createDefaultPersistedState();
    }
  },

  saveState(state: StopwatchPersistedState): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Игнорируем переполнение квоты или приватный режим
    }
  },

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

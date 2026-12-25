export type ThemeId =
  "default" | "glass" | "miami" | "silenthill" | "cyberpunk" | "minecraft";

export interface LapRecord {
  id: string;
  time: number;
  total: number;
}

export interface StopwatchPersistedState {
  startedAt: number | null;
  accumulated: number;
  startOffsetMs: number;
  running: boolean;
  paused: boolean;
  laps: LapRecord[];
  sessionMinutes: number;
}

export interface StopwatchState extends StopwatchPersistedState {
  adjustInput: string;
}

export interface ExportLapItem {
  index: number;
  lapMs: number;
  lapFormatted: string;
  totalMs: number;
  totalFormatted: string;
  current: boolean;
}

export interface StopwatchExportPayload {
  checkKey: "episode_chooser";
  generatedAt: string;
  startUnixMs: number;
  startIso: string;
  startOffsetMs: number;
  startOffsetFormatted: string;
  totalMs: number;
  totalFormatted: string;
  running: boolean;
  paused: boolean;
  state: "running" | "paused" | "idle";
  sessionMinutes: number;
  sessionSlots: number;
  sessionMs: number;
  sessionFormatted: string;
  sessionRemainingMs: number;
  sessionRemainingMinutes: number;
  sessionRemainingFormatted: string;
  lapCount: number;
  committedLapCount: number;
  currentLapMs: number;
  currentLapFormatted: string;
  bestLapIndex: number | null;
  worstLapIndex: number | null;
  laps: ExportLapItem[];
}

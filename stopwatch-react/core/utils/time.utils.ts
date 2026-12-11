import { LapRecord, StopwatchPersistedState } from "../types/stopwatch.types";

export function computeElapsedMs(
  state: Pick<StopwatchPersistedState, "running" | "startedAt" | "accumulated">,
  nowTs: number = Date.now(),
): number {
  if (state.running && state.startedAt !== null) {
    return Math.max(0, state.accumulated + (nowTs - state.startedAt));
  }
  return Math.max(0, state.accumulated);
}

export function computeCurrentLapMs(
  totalMs: number,
  laps: LapRecord[],
): number {
  const lastTotal = laps.length > 0 ? laps[laps.length - 1].total : 0;
  return Math.max(0, totalMs - lastTotal);
}

export function formatTime(ms: number, showHours = false): string {
  const safeMs = Math.max(0, ms);
  const totalSec = Math.floor(safeMs / 1000);
  const sec = totalSec % 60;
  const totalMin = Math.floor(totalSec / 60);
  const min = totalMin % 60;
  const hrs = Math.floor(totalMin / 60);

  const pad = (n: number) => String(n).padStart(2, "0");
  if (hrs > 0 || showHours) {
    return `${pad(hrs)}:${pad(min)}:${pad(sec)}`;
  }
  return `${pad(min)}:${pad(sec)}`;
}

export function roundHalfAwayFromZero(value: number): number {
  return value >= 0 ? Math.round(value) : -Math.round(-value);
}

export function computeEffectiveSessionMs(
  sessionMinutes: number,
  lapsCount: number,
): number {
  const slots = lapsCount + 1;
  return sessionMinutes * 60 * 1000 * slots;
}

export function findBestAndWorstLapIndices(laps: LapRecord[]): {
  bestIndex: number;
  worstIndex: number;
} {
  if (laps.length <= 1) {
    return { bestIndex: -1, worstIndex: -1 };
  }
  let bestIndex = -1;
  let worstIndex = -1;
  let bestVal = Infinity;
  let worstVal = -Infinity;

  laps.forEach((lap, idx) => {
    if (lap.time < bestVal) {
      bestVal = lap.time;
      bestIndex = idx;
    }
    if (lap.time > worstVal) {
      worstVal = lap.time;
      worstIndex = idx;
    }
  });

  return { bestIndex, worstIndex };
}

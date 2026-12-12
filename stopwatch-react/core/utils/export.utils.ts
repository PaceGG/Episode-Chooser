import {
  ExportLapItem,
  StopwatchExportPayload,
  StopwatchPersistedState,
} from "../types/stopwatch.types";
import {
  computeEffectiveSessionMs,
  computeElapsedMs,
  findBestAndWorstLapIndices,
  formatTime,
  roundHalfAwayFromZero,
} from "./time.utils";

export function buildStopwatchExport(
  state: StopwatchPersistedState,
  nowTs: number = Date.now(),
): StopwatchExportPayload {
  const total = computeElapsedMs(state, nowTs);

  const lapsOut: ExportLapItem[] = state.laps.map((lap, i) => ({
    index: i + 1,
    lapMs: lap.time,
    lapFormatted: formatTime(lap.time),
    totalMs: lap.total,
    totalFormatted: formatTime(lap.total, true),
    current: false,
  }));

  const lastTotal =
    state.laps.length > 0 ? state.laps[state.laps.length - 1].total : 0;
  const curLapMs = Math.max(0, total - lastTotal);

  if (curLapMs > 0 || state.laps.length === 0) {
    lapsOut.push({
      index: lapsOut.length + 1,
      lapMs: curLapMs,
      lapFormatted: formatTime(curLapMs),
      totalMs: total,
      totalFormatted: formatTime(total, true),
      current: true,
    });
  }

  const { bestIndex, worstIndex } = findBestAndWorstLapIndices(state.laps);
  const sessionMs = computeEffectiveSessionMs(
    state.sessionMinutes,
    state.laps.length,
  );
  const diffMs = total - sessionMs;
  const diffMin = roundHalfAwayFromZero(diffMs / 60000);
  const startUnixMs = nowTs - total;

  return {
    checkKey: "episode_chooser",
    generatedAt: new Date(nowTs).toISOString(),
    startUnixMs,
    startIso: new Date(startUnixMs).toISOString(),
    startOffsetMs: state.startOffsetMs,
    startOffsetFormatted: formatTime(state.startOffsetMs, true),
    totalMs: total,
    totalFormatted: formatTime(total, true),
    running: state.running,
    paused: state.paused,
    state: state.running ? "running" : state.paused ? "paused" : "idle",
    sessionMinutes: state.sessionMinutes,
    sessionSlots: state.laps.length + 1,
    sessionMs,
    sessionFormatted: formatTime(sessionMs, true),
    sessionRemainingMs: diffMs,
    sessionRemainingMinutes: diffMin,
    sessionRemainingFormatted:
      diffMin === 0
        ? "0 мин"
        : diffMin > 0
          ? `+${diffMin} мин`
          : `${diffMin} мин`,
    lapCount: lapsOut.length,
    committedLapCount: state.laps.length,
    currentLapMs: curLapMs,
    currentLapFormatted: formatTime(curLapMs),
    bestLapIndex: bestIndex >= 0 ? bestIndex + 1 : null,
    worstLapIndex: worstIndex >= 0 ? worstIndex + 1 : null,
    laps: lapsOut,
  };
}

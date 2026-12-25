import type { LapRecord } from "../types/stopwatch.types";

export type LapEdit =
  | { kind: "merge"; source: string; target: string }
  | { kind: "split"; source: string; at: number; second: string }
  | { kind: "delete"; source: string };

export function splitStep(ms: number) {
  return ms >= 120000 ? 60000 : ms >= 2000 ? 1000 : 1;
}

export function withTotals(laps: LapRecord[]) {
  let total = 0;
  return laps.map((lap) => ({ ...lap, total: (total += lap.time) }));
}

export function editLaps(laps: LapRecord[], edit: LapEdit) {
  const source = laps.find((l) => l.id === edit.source);
  if (!source) return null;
  if (edit.kind === "split") {
    const { at, second } = edit;
    if (
      !Number.isSafeInteger(at) ||
      at <= 0 ||
      at >= source.time ||
      at % splitStep(source.time) ||
      laps.some((l) => l.id === second)
    )
      return null;
    const next = laps.slice();
    next.splice(
      laps.indexOf(source),
      1,
      { ...source, time: at },
      { id: second, time: source.time - at, total: 0 },
    );
    return withTotals(next);
  }
  const next = laps.filter((l) => l !== source);
  if (edit.kind === "merge") {
    const index = next.findIndex((l) => l.id === edit.target);
    if (index < 0) return null;
    next[index] = { ...next[index], time: next[index].time + source.time };
  }
  return withTotals(next);
}

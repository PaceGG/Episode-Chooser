import type { LapRecord, StopwatchState } from "../types/stopwatch.types";
import { editLaps, withTotals, type LapEdit } from "./lap-edit";
import { computeCurrentLapMs, computeElapsedMs } from "./time.utils";

export interface Change {
  id: string;
  edit: LapEdit;
  before: LapRecord[];
  number: number;
  parts: string[];
}
export interface Session extends StopwatchState {
  history: Change[];
  // Keep slots for removed rows so independent undos restore their original order.
  order: string[];
}

export function availableChanges(history: Change[]) {
  const touched = new Set<string>();
  return history
    .slice()
    .reverse()
    .filter((change) => {
      const ready = change.parts.every((id) => !touched.has(id));
      change.parts.forEach((id) => touched.add(id));
      return ready;
    });
}

function compact(state: Session) {
  const live = new Set(state.laps.map((l) => l.id));
  for (const change of state.history)
    for (const part of change.parts) live.add(part);
  state.order = state.order.filter((id) => live.has(id));
}

// Committing a change also commits older edits that can no longer be undone.
export function forget(state: Session, discard: (c: Change) => boolean) {
  const lost = new Set<string>();
  state.history = state.history
    .slice()
    .reverse()
    .filter((c) => {
      if (!discard(c) && !c.parts.some((id) => lost.has(id))) return true;
      c.parts.forEach((id) => lost.add(id));
      return false;
    })
    .reverse();
  compact(state);
}

export function reconcile(state: Session, now: number) {
  const remaining = computeCurrentLapMs(
    computeElapsedMs(state, now),
    state.laps,
  );
  const live = new Set(state.laps.map((l) => l.id));
  const missing = new Set(state.order.filter((id) => !live.has(id)));
  for (const c of state.history) {
    if (c.edit.kind !== "split") missing.delete(c.edit.source);
  }
  forget(
    state,
    (c) =>
      c.parts.some((id) => missing.has(id)) ||
      (c.edit.kind === "delete" && c.before[0].time > remaining),
  );
}

export function applyEdit(
  state: Session,
  { edit, id }: { edit: LapEdit; id: string },
) {
  if (!state.paused || state.running) return;
  const next = editLaps(state.laps, edit);
  if (!next) return;
  const parts = [edit.source];
  if (edit.kind === "merge") parts.push(edit.target);
  if (edit.kind === "split") {
    parts.push(edit.second);
    state.order.splice(state.order.indexOf(edit.source) + 1, 0, edit.second);
  }
  const before = state.laps.filter((l) => parts.includes(l.id));
  state.history.push({
    id,
    edit,
    before,
    parts,
    number: state.laps.findIndex((l) => l.id === edit.source) + 1,
  });
  state.laps = next;
}

export function undoEdit(state: Session, id: string, now: number) {
  reconcile(state, now);
  const change = availableChanges(state.history).find((c) => c.id === id);
  if (!change) return;
  const rows = new Map(state.laps.map((l) => [l.id, l]));
  change.parts.forEach((part) => rows.delete(part));
  change.before.forEach((l) => rows.set(l.id, l));
  state.laps = withTotals(state.order.flatMap((key) => rows.get(key) ?? []));
  state.history = state.history.filter((c) => c.id !== id);
  compact(state);
  reconcile(state, now);
}

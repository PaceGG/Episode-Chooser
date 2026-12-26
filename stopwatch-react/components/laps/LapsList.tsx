// src/components/laps/LapsList.tsx
"use client";

import { useKeyboardOpen } from "@/providers/VirtualKeyboardContext";
import { useLapEffects } from "@/hooks/useLapEffects";
import { useLapDrag } from "@/hooks/useLapDrag";
import { SplitModal } from "../modals/SplitModal";
import { nanoid } from "@reduxjs/toolkit";
import { SplitIcon } from "../ui/Icons";
import React, {
  useMemo,
  useState,
  useEffect,
  useLayoutEffect,
  useCallback,
  useRef,
} from "react";
import styled from "styled-components";
import {
  findBestAndWorstLapIndices,
  formatTime,
} from "@/core/utils/time.utils";
import {
  changeLaps,
  restoreLaps,
  toggleStartPause,
} from "@/store/slices/stopwatch.slice";
import { closeAllModals } from "@/store/slices/ui.slice";
import { triggerToast } from "@/store/thunks/stopwatch.thunks";
import { availableChanges, type Change } from "@/core/utils/lap-history";
import type { LapEdit } from "@/core/utils/lap-edit";
import { useEditorNavigation } from "@/hooks/useEditorNavigation";
import { TrashIcon, UndoIcon } from "../ui/Icons";
import { UndoClock } from "./UndoClock";
import { useAppDispatch, useAppSelector } from "@/store";

const LapsContainer = styled.section<{ $kbOpen: boolean }>`
  position: relative;
  z-index: 1;
  max-height: ${({ $kbOpen }) => ($kbOpen ? "0px" : "calc(42px * 4)")};
  overflow-y: ${({ $kbOpen }) => ($kbOpen ? "hidden" : "auto")};
  padding: 0 20px;
  container-type: inline-size;
  &[data-expanded="true"] {
    flex: 1;
    min-height: 0;
    max-height: 100dvh;
  }
  scrollbar-width: thin;
  flex-shrink: 0;
  transition: max-height 0.2s ease;

  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-thumb {
    border-radius: 4px;
  }

  ${({ theme }) => theme.mixins.lapsScrollbar}
`;

const LapRow = styled.div<{ $highlight?: "best" | "worst" }>`
  display: grid;
  transition:
    background-color 0.16s,
    box-shadow 0.16s;
  align-items: center;
  height: 42px;
  padding: 0 6px;
  font-variant-numeric: tabular-nums;
  font-size: 14px;

  .idx {
    font-weight: 600;
    font-size: 12px;
    color: ${({ theme }) => theme.colors.accentSoft};
  }
  .lapval {
    color: ${({ theme }) => theme.colors.text};
  }
  .totval {
    text-align: right;
    font-size: 13px;
    color: ${({ theme }) => theme.colors.textDim};
  }
  .hdr {
    font-size: 10px;
    letter-spacing: 1px;
    text-transform: uppercase;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.textDim};
  }

  ${({ theme }) => theme.mixins.lapRow}
  ${({ theme, $highlight }) => $highlight === "best" && theme.mixins.lapRowBest}
  ${({ theme, $highlight }) =>
    $highlight === "worst" && theme.mixins.lapRowWorst}
  position:relative;
  grid-template-columns: minmax(26px, 10%) max-content 1fr auto;
  gap: 5px;
  &[data-lap] {
    isolation: isolate;
  }
  .hit {
    position: absolute;
    inset: 0;
    cursor: pointer;
    border: 0;
    background: none;
    padding: 0;
  }
  .hit:disabled {
    cursor: default;
  }
  .idx,
  .lapval,
  .totval {
    pointer-events: none;
  }
  .actions {
    grid-column: 4;
    display: flex;
    position: relative;
    z-index: 2;
  }
  button:not(.hit) {
    position: relative;
    width: 40px;
    height: 40px;
    padding: 4px;
    cursor: pointer;
    color: var(--editor-accent);
    display: grid;
    place-items: center;
    background: none;
    border: 0;
    isolation: isolate;
    animation: lap-show 160ms ease-out;
  }
  button.delete {
    color: var(--editor-danger);
  }
  button:not(.hit)::before {
    content: "";
    position: absolute;
    inset: 3px;
    background: var(--editor-control);
    border-radius: var(--editor-radius);
    z-index: -2;
    box-shadow: var(--editor-shadow);
  }
  button[data-undo]::before {
    --tint: color-mix(in srgb, var(--editor-fill) 42%, transparent);
    background:
      var(--undo-fill, linear-gradient(var(--tint), var(--tint))) left center /
        var(--remaining, 100%) 100% no-repeat,
      var(--editor-control);
  }
  svg {
    width: 19px;
    height: 19px;
    pointer-events: none;
  }
  &[data-selected="true"] {
    background: var(--editor-selection);
    outline: 1px solid var(--editor-accent);
    outline-offset: -1px;
    box-shadow: inset 3px 0 var(--editor-accent);
  }
  &[data-animating] button:not([data-undo]) {
    pointer-events: none;
  }
  &[data-dragging] {
    opacity: 0.3;
  }
  &[data-sum] {
    background: var(--editor-selection);
    outline: 2px solid var(--editor-accent);
    outline-offset: -2px;
  }
  &[data-sum] > * {
    visibility: hidden;
  }
  &[data-sum]::after {
    content: attr(data-sum);
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    width: auto;
    height: auto;
    color: var(--editor-accent);
    background: none;
    opacity: 1;
    transform: none;
    font: 600 clamp(11px, 3.6vw, 16px) system-ui;
  }
  &[data-deleted] {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
  }
  &[data-deleted] span {
    opacity: 0.68;
  }
  @container (max-width:360px) {
    &[data-actions="3"] .totval {
      display: none;
    }
  }
  @container (max-width:320px) {
    &[data-actions="2"] .totval {
      display: none;
    }
  }
  @container (max-width:270px) {
    &[data-actions]:not([data-actions="0"]) .totval {
      display: none;
    }
    button:not(.hit) {
      width: 34px;
    }
  }
`;

const EmptyState = styled.div`
  text-align: center;
  font-size: 13px;
  padding: 24px 0;
  letter-spacing: 1px;

  ${({ theme }) => theme.mixins.emptyLaps}
`;

export function LapsList() {
  const kbOpen = useKeyboardOpen();
  const { laps, order, history, paused, running } = useAppSelector(
    (s) => s.stopwatch,
  );
  const dispatch = useAppDispatch();
  const [splitting, split] = useState(false);
  const modal = useAppSelector(
    (s) => s.ui.isSessionModalOpen || s.ui.isThemeModalOpen || splitting,
  );
  const [selection, select] = useState<string | null>(null);
  const [held, hold] = useState(false);
  const [expanded, expand] = useState(false);
  const list = useRef<HTMLElement>(null);
  const selected =
    paused && laps.some((l) => l.id === selection) ? selection : null;
  const { bestIndex, worstIndex } = useMemo(
    () => findBestAndWorstLapIndices(laps),
    [laps],
  );
  const active = useMemo(() => availableChanges(history), [history]);
  const items = new Map(laps.map((lap, i) => [lap.id, { lap, i }]));
  const clocks = new Map(
    active.flatMap((c) => c.parts.map((id) => [id, c] as const)),
  );
  const clear = useCallback(() => {
    split(false);
    select(null);
    expand(false);
  }, []);
  const closeLayer = useCallback(() => {
    if (splitting) split(false);
    else if (modal) dispatch(closeAllModals());
    else clear();
  }, [clear, modal, dispatch, splitting]);
  const dragging = useLapDrag(
    list,
    modal ? null : selected,
    laps,
    (source, target, message) =>
      apply({ kind: "merge", source, target }, message),
  );
  useEditorNavigation(Boolean(selected), modal, closeLayer);
  useEffect(() => {
    const outside = (event: PointerEvent) => {
      const target = event.target as HTMLElement;
      if (
        !list.current?.contains(target) &&
        !target.closest("[role=dialog]") &&
        !modal
      )
        clear();
    };
    const release = () => hold(false);
    const keyboardControl = (event: KeyboardEvent) => {
      if (
        !modal &&
        !event.defaultPrevented &&
        !event.ctrlKey &&
        !event.metaKey &&
        !(event.target as HTMLElement)?.closest("input,button,[role=slider]") &&
        ["Space", "KeyL", "KeyR"].includes(event.code)
      )
        clear();
    };
    document.addEventListener("keydown", keyboardControl, true);
    document.addEventListener("pointerdown", outside);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    window.addEventListener("blur", release);
    return () => {
      document.removeEventListener("keydown", keyboardControl, true);
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      window.removeEventListener("blur", release);
    };
  }, [clear, modal]);
  const previous = useRef(laps);
  const reveal = useRef<string | null>(null);
  useLayoutEffect(() => {
    const node = list.current;
    const old = previous.current;
    previous.current = laps;
    const id =
      reveal.current ?? (laps.length > old.length ? laps.at(-1)?.id : null);
    reveal.current = null;
    if (!node || !id) return;
    const row = node.querySelector<HTMLElement>(
      '[data-row="' + CSS.escape(id) + '"]',
    );
    if (!row) return;
    // Layout keeps changing while the expanded editor collapses. Ignore animated transforms.
    const ensureVisible = () => {
      const top = row.offsetTop;
      const bottom = top + row.offsetHeight;
      if (bottom > node.scrollTop + node.clientHeight)
        node.scrollTop = bottom - node.clientHeight;
      if (top < node.scrollTop) node.scrollTop = top;
    };
    ensureVisible();
    const observer = new ResizeObserver(ensureVisible);
    observer.observe(node);
    const timeout = setTimeout(() => observer.disconnect(), 400);
    return () => {
      clearTimeout(timeout);
      observer.disconnect();
    };
  }, [laps]);
  const capture = useLapEffects(list, laps);
  function choose(id: string) {
    if (running) dispatch(toggleStartPause({ nowTs: Date.now() }));
    if (id === selected) return clear();
    const node = list.current!;
    if (!selected) expand(node.scrollHeight > node.clientHeight + 1);
    select(id);
  }
  function apply(edit: LapEdit, message: string) {
    reveal.current =
      edit.kind === "split"
        ? edit.second
        : edit.kind === "merge"
          ? edit.target
          : edit.source;
    capture(edit);
    dispatch(changeLaps(edit));
    dispatch(triggerToast(message));
    clear();
  }
  function undo(change: Change, now: number) {
    reveal.current = change.edit.source;
    capture(change.edit, true);
    dispatch(restoreLaps({ id: change.id, now }));
    clear();
  }
  const target = selected ? items.get(selected) : null;
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <>
      <LapsContainer
        ref={list}
        data-editor=""
        data-expanded={expanded && !!selected}
        $kbOpen={kbOpen}
        aria-label="Список катов"
        onContextMenu={(e) => e.preventDefault()}
      >
        {!order.length ? (
          <EmptyState>НЕТ КАТОВ</EmptyState>
        ) : (
          <>
            <LapRow onClick={clear}>
              <div className="hdr">№</div>
              <div className="hdr">КАТ</div>
              <div className="hdr" style={{ textAlign: "right" }}>
                ОБЩЕЕ
              </div>
            </LapRow>
            {order.map((id) => {
              const item = items.get(id),
                change = clocks.get(id);
              const chosen = selected === id;
              const undoButton = change && (
                <button
                  type="button"
                  aria-label="Отменить изменение"
                  data-undo={change.id}
                  onPointerDown={() => hold(true)}
                  onClick={() => undo(change, Date.now())}
                >
                  <UndoIcon />
                </button>
              );
              if (!item)
                return change?.edit.kind === "delete" ? (
                  <LapRow key={id} data-row={id} data-deleted="">
                    <span>
                      Кат №{pad(change.number)} удалён (
                      {formatTime(change.before[0].time)})
                    </span>
                    {undoButton}
                  </LapRow>
                ) : null;
              const { lap, i } = item;
              const number = pad(i + 1);
              return (
                <LapRow
                  key={id}
                  data-row={id}
                  data-lap={id}
                  data-selected={chosen}
                  data-actions={Number(!!change) + (chosen ? 2 : 0)}
                  $highlight={
                    i === bestIndex
                      ? "best"
                      : i === worstIndex
                        ? "worst"
                        : undefined
                  }
                >
                  <button
                    className="hit"
                    type="button"
                    aria-label={"Кат №" + number + " " + formatTime(lap.time)}
                    aria-pressed={chosen}
                    disabled={!paused && !running}
                    onClick={() => choose(id)}
                  />
                  <div className="idx">{number}</div>
                  <div className="lapval">{formatTime(lap.time)}</div>
                  <div className="totval">{formatTime(lap.total, true)}</div>
                  <div className="actions">
                    {undoButton}
                    {chosen && (
                      <>
                        <button
                          type="button"
                          aria-label="Разделить кат"
                          disabled={lap.time < 2}
                          onClick={() => split(true)}
                        >
                          <SplitIcon />
                        </button>
                        <button
                          type="button"
                          aria-label="Удалить кат"
                          className="delete"
                          onClick={() =>
                            apply(
                              { kind: "delete", source: id },
                              "Кат №" +
                                number +
                                " удалён (" +
                                formatTime(lap.time) +
                                ")",
                            )
                          }
                        >
                          <TrashIcon />
                        </button>
                      </>
                    )}
                  </div>
                </LapRow>
              );
            })}
          </>
        )}
      </LapsContainer>
      {splitting && target && (
        <SplitModal
          ms={target.lap.time}
          number={target.i + 1}
          onClose={() => split(false)}
          onSplit={(at) =>
            apply(
              { kind: "split", source: target.lap.id, second: nanoid(), at },
              "Кат №" + pad(target.i + 1) + " разделён",
            )
          }
        />
      )}
      {active.map((c) => (
        <UndoClock
          key={c.id}
          id={c.id}
          selected={!!selected && c.parts.includes(selected)}
          paused={held || modal || dragging}
        />
      ))}
    </>
  );
}

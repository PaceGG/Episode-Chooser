import { useLayoutEffect, useRef } from "react";
import { useAppDispatch } from "@/store";
import { expireChange } from "@/store/slices/stopwatch.slice";

const UNDO_MS = 10_000;

// Mounted once per available operation, including a split with two buttons.
// A freshly unblocked parent is mounted again with a full ten seconds.
export function UndoClock({
  id,
  selected,
  paused,
}: {
  id: string;
  selected: boolean;
  paused: boolean;
}) {
  const dispatch = useAppDispatch();
  const left = useRef(UNDO_MS);
  useLayoutEffect(() => {
    let frame = 0;
    let deadline: number | null = null;
    if (selected) left.current = UNDO_MS;
    const buttons = document.querySelectorAll<HTMLElement>(
      '[data-undo="' + id + '"]',
    );
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const paint = () => {
      const fade = Math.min(1, left.current / 180);
      for (const button of buttons) {
        button.style.setProperty(
          "--remaining",
          (100 * left.current) / UNDO_MS + "%",
        );
        const row = button.closest<HTMLElement>("[data-deleted]");
        if (row) {
          row.style.opacity = String(fade);
          if (!reduced && fade < 1) {
            row.style.height = 42 * fade + "px";
            row.style.overflow = "hidden";
          }
        } else button.style.opacity = String(fade);
      }
    };
    const tick = () => {
      if (deadline === null) return;
      left.current = Math.max(0, deadline - performance.now());
      paint();
      if (left.current <= 0) dispatch(expireChange(id));
      else frame = requestAnimationFrame(tick);
    };
    const pause = () => {
      cancelAnimationFrame(frame);
      if (deadline !== null) {
        left.current = Math.max(0, deadline - performance.now());
        deadline = null;
      }
    };
    const sync = () => {
      pause();
      paint();
      if (!document.hidden && !paused && !selected) {
        deadline = performance.now() + left.current;
        frame = requestAnimationFrame(tick);
      }
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      pause();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [dispatch, id, paused, selected]);
  return null;
}

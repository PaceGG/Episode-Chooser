import { useEffect, useRef } from "react";
import { useAppDispatch } from "@/store";
import { expireChange } from "@/store/slices/stopwatch.slice";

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
  const left = useRef(10000);
  useEffect(() => {
    let frame = 0;
    let last = performance.now();
    if (selected) left.current = 10000;
    const buttons = document.querySelectorAll<HTMLElement>(
      '[data-undo="' + id + '"]',
    );
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const paint = () => {
      const fade = Math.min(1, left.current / 180);
      for (const button of buttons) {
        button.style.setProperty("--remaining", String(left.current / 10000));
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
    const tick = (now: number) => {
      left.current = Math.max(0, left.current - Math.max(0, now - last));
      last = now;
      paint();
      if (left.current <= 0) dispatch(expireChange(id));
      else frame = requestAnimationFrame(tick);
    };
    const resume = () => {
      cancelAnimationFrame(frame);
      last = performance.now();
      if (!document.hidden && !paused && !selected)
        frame = requestAnimationFrame(tick);
    };
    paint();
    resume();
    document.addEventListener("visibilitychange", resume);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", resume);
    };
  }, [dispatch, id, paused, selected]);
  return null;
}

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
    const paint = () =>
      document
        .querySelectorAll<HTMLElement>('[data-undo="' + id + '"]')
        .forEach((node) =>
          node.style.setProperty("--remaining", String(left.current / 10000)),
        );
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

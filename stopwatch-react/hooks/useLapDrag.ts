import { useEffect, useEffectEvent, useState, type RefObject } from "react";
import type { LapRecord } from "@/core/types/stopwatch.types";
import { formatTime } from "@/core/utils/time.utils";

export function useLapDrag(
  list: RefObject<HTMLElement | null>,
  selected: string | null,
  laps: LapRecord[],
  onMerge: (id: string, target: string, message: string) => void,
) {
  const merge = useEffectEvent(onMerge);
  const [dragging, setDragging] = useState(false);
  useEffect(() => {
    const box = list.current;
    if (!box || !laps.length) return;
    const abort = new AbortController();
    const { signal } = abort;
    let start: {
      x: number;
      y: number;
      row: HTMLElement;
      touch: boolean;
    } | null = null;
    let card: HTMLElement | null = null,
      target: HTMLElement | null = null;
    let timer = 0,
      frame = 0,
      x = 0,
      y = 0,
      suppress = false,
      moved = false;
    const number = (l: LapRecord) =>
      String(laps.indexOf(l) + 1).padStart(2, "0");
    const source = laps.find((l) => l.id === selected);
    const hit = (px: number, py: number) =>
      document.elementFromPoint(px, py)?.closest<HTMLElement>("[data-lap]");
    function look() {
      const row = hit(x, y);
      const next =
        row &&
        row !== start?.row &&
        !row.hasAttribute("data-animating") &&
        box?.contains(row)
          ? row
          : null;
      if (next === target) return;
      if (target) delete target.dataset.sum;
      target = next;
      const dest = laps.find((l) => l.id === target?.dataset.lap);
      if (target && dest && source)
        target.dataset.sum =
          formatTime(dest.time) +
          " + " +
          formatTime(source.time) +
          " = " +
          formatTime(dest.time + source.time);
    }
    function paint() {
      if (!card || !box) return;
      const r = box.getBoundingClientRect();
      if (moved && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) {
        const speed =
          Math.max(0, y - r.bottom + 36) - Math.max(0, r.top + 36 - y);
        if (speed) box.scrollTop += speed * 0.27;
      }
      look();
      card.style.transform =
        "translate3d(" +
        Math.max(
          4,
          Math.min(innerWidth - card.offsetWidth - 4, x - card.offsetWidth / 2),
        ) +
        "px," +
        Math.max(2, y - 48 - card.offsetHeight / 2) +
        "px,0)";
      frame = requestAnimationFrame(paint);
    }
    function begin() {
      if (!start) return;
      suppress = true;
      if (start.row.dataset.lap !== selected || !source || laps.length < 2)
        return;
      card = document.createElement("div");
      card.dataset.dragCard = "";
      card.textContent = "№" + number(source) + " · " + formatTime(source.time);
      document.body.appendChild(card);
      start.row.dataset.dragging = "";
      setDragging(true);
      if (start.touch) navigator.vibrate?.(15);
      paint();
    }
    function down(e: PointerEvent) {
      if (!e.isPrimary || e.button !== 0 || card) return;
      suppress = false;
      const el = e.target as HTMLElement;
      const row = el.closest<HTMLElement>("[data-lap]");
      if (!row || !el.matches(".hit:enabled")) return;
      moved = false;
      x = e.clientX;
      y = e.clientY;
      start = { x, y, row, touch: e.pointerType !== "mouse" };
      if (start.touch) timer = window.setTimeout(begin, 400);
    }
    function move(px: number, py: number) {
      if (!start) return;
      x = px;
      y = py;
      if (Math.hypot(x - start.x, y - start.y) > 5) {
        moved = true;
        if (!card) {
          if (start.touch) {
            suppress = true;
            stop(false);
          } else begin();
        }
      }
    }
    function stop(drop: boolean) {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      if (!start) return;
      const row = start.row;
      delete row.dataset.dragging;
      if (card && drop) look();
      const dest =
        drop && moved && laps.find((l) => l.id === target?.dataset.lap);
      if (target) delete target.dataset.sum;
      if (card) {
        const end = (dest && target ? target : row).getBoundingClientRect();
        const from = card.style.transform;
        const to =
          "translate(" +
          (end.left + end.right - card.offsetWidth) / 2 +
          "px," +
          (end.top + end.bottom - card.offsetHeight) / 2 +
          "px) scale(" +
          (dest ? 0.15 : 0.95) +
          ")";
        const ghost = card;
        ghost.animate([{ transform: from }, { transform: to, opacity: 0 }], {
          duration: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? 0
            : 210,
          easing: "ease-in",
          fill: "forwards",
        }).onfinish = () => ghost.remove();
        if (dest && source) {
          if (start.touch) navigator.vibrate?.([18, 35, 18]);
          merge(
            source.id,
            dest.id,
            "Каты №" +
              number(dest) +
              " (" +
              formatTime(dest.time) +
              ") + №" +
              number(source) +
              " (" +
              formatTime(source.time) +
              ") = " +
              formatTime(dest.time + source.time) +
              " объединены",
          );
        }
        setDragging(false);
      }
      target = null;
      card = null;
      start = null;
    }
    const cancel = () => stop(false);
    // Listen before the generic Escape handler, even if the selected row changes.
    document.addEventListener("visibilitychange", cancel, { signal });
    box.addEventListener("pointerdown", down, { signal });
    box.addEventListener(
      "click",
      (e) => {
        if (suppress && e.detail) {
          e.stopPropagation();
          e.preventDefault();
          suppress = false;
        }
      },
      { capture: true, signal },
    );
    // Only prevent native scrolling after a successful long press.
    box.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches.length !== 1) return cancel();
        if (card) e.preventDefault();
        const t = e.touches[0];
        move(t.clientX, t.clientY);
      },
      { signal, passive: false },
    );
    window.addEventListener(
      "pointermove",
      (e) => {
        if (start && !start.touch) move(e.clientX, e.clientY);
      },
      { signal },
    );
    window.addEventListener(
      "pointerup",
      (e) => {
        if (start && e.isPrimary) {
          x = e.clientX;
          y = e.clientY;
          stop(true);
        }
      },
      { signal },
    );
    window.addEventListener(
      "keydown",
      (e) => {
        if (card) {
          e.preventDefault();
          e.stopImmediatePropagation();
          if (e.key === "Escape") cancel();
        }
      },
      { signal, capture: true },
    );
    for (const name of ["pointercancel", "blur", "resize"])
      window.addEventListener(name, cancel, { signal });

    return () => {
      abort.abort();
      cancel();
    };
  }, [list, selected, laps]);
  return dragging;
}

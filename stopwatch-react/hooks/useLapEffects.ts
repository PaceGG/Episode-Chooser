import { useLayoutEffect, useRef, type RefObject } from "react";
import type { LapEdit } from "@/core/utils/lap-edit";
import type { LapRecord } from "@/core/types/stopwatch.types";

function rows(root: HTMLElement) {
  return new Map(
    Array.from(
      root.querySelectorAll<HTMLElement>("[data-row]"),
      (node) => [node.dataset.row!, node] as const,
    ),
  );
}
function sample(row: HTMLElement) {
  const rect = row.getBoundingClientRect();
  const cells = Array.from(
    row.querySelectorAll<HTMLElement>(".idx,.totval,.lapval"),
    (cell) => {
      const style = getComputedStyle(cell),
        bounds = cell.getBoundingClientRect();
      return {
        text: cell.innerText,
        color: style.color,
        font: style.fontWeight + " " + style.fontSize + " " + style.fontFamily,
        x:
          (style.textAlign === "right" ? bounds.right : bounds.left) -
          rect.left,
        y: bounds.top + bounds.height / 2 - rect.top,
        right: style.textAlign === "right",
        time: cell.classList.contains("lapval"),
      };
    },
  );
  return { rect, cells };
}
type Snapshot = ReturnType<typeof sample>;

// Sample the actual glyphs and colors. Only the short-lived overlay is animated.
function scatter(
  { rect, cells }: Snapshot,
  reverse: boolean,
  owner: AbortSignal,
) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const current = document.querySelector("[data-current]");
  if (!ctx || !current || !cells.length) return;
  const style = getComputedStyle(document.body);
  const grain = parseFloat(style.getPropertyValue("--grain-size")) || 2;
  const destination = current.getBoundingClientRect();
  const width = (canvas.width = Math.ceil(rect.width)),
    height = (canvas.height = Math.ceil(rect.height));
  ctx.textBaseline = "middle";
  for (const cell of cells) {
    ctx.fillStyle = cell.color;
    ctx.font = cell.font;
    ctx.textAlign = cell.right ? "right" : "left";
    ctx.fillText(cell.text, cell.x, cell.y);
  }
  const pixels = ctx.getImageData(0, 0, width, height).data;
  const points: {
    x: number;
    y: number;
    dx: number;
    dy: number;
    delay: number;
    color: string;
  }[] = [];
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] < 50) continue;
    const x = (i / 4) % width,
      y = Math.floor(i / 4 / width);
    points.push({
      x,
      y,
      dx: Math.random() * 70 - 20,
      dy: -Math.random() * 70 + 8,
      delay: (x / width) * 0.35 + Math.random() * 0.16,
      color:
        "rgb(" + pixels[i] + "," + pixels[i + 1] + "," + pixels[i + 2] + ")",
    });
  }
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  canvas.style.cssText =
    "position:fixed;inset:0;pointer-events:none;z-index:1050";
  document.body.append(canvas);
  const cell = cells.find((c) => c.time)!;
  const start = performance.now();
  let frame = 0;
  const stride = Math.max(
    1,
    Math.floor(points.length / (innerWidth < 600 ? 850 : 1400)),
  );
  function draw(now: number) {
    const t = Math.min(1, Math.max(0, (now - start) / 550)),
      v = reverse ? 1 - t : t;
    ctx!.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < points.length; i += stride) {
      const p = points[i],
        k = Math.max(0, (v - p.delay) / 0.49);
      if (k >= 1) continue;
      ctx!.globalAlpha = 1 - k;
      ctx!.fillStyle = p.color;
      ctx!.fillRect(
        rect.left + p.x + p.dx * k,
        rect.top + p.y + p.dy * k,
        grain,
        grain,
      );
    }
    ctx!.globalAlpha = 1 - v;
    ctx!.font = cell.font;
    ctx!.fillStyle = cell.color;
    ctx!.fillText(
      cell.text,
      (1 - v) * (rect.left + cell.x) +
        v * (destination.left + destination.width / 2) +
        50 * Math.sin(Math.PI * v),
      (1 - v) * (rect.top + cell.y) +
        v * (destination.top + destination.height / 2) -
        35 * Math.sin(Math.PI * v),
    );
    if (t < 1) frame = requestAnimationFrame(draw);
    else canvas.remove();
  }
  frame = requestAnimationFrame(draw);
  owner.addEventListener(
    "abort",
    () => {
      cancelAnimationFrame(frame);
      canvas.remove();
    },
    { once: true },
  );
}
export function useLapEffects(
  list: RefObject<HTMLElement | null>,
  laps: LapRecord[],
) {
  const pending = useRef<{
    edit: LapEdit;
    reverse: boolean;
    before: Map<string, Snapshot>;
  } | null>(null);
  const active = useRef(new Map<string, AbortController>());
  function capture(edit: LapEdit, reverse = false) {
    if (!list.current) return;
    const before = new Map(
      Array.from(
        rows(list.current),
        ([key, node]) => [key, sample(node)] as const,
      ),
    );
    pending.current = { edit, reverse, before };
  }
  useLayoutEffect(() => {
    const controllers = active.current;
    return () => {
      for (const c of controllers.values()) c.abort();
      controllers.clear();
    };
  }, []);
  useLayoutEffect(() => {
    const request = pending.current;
    pending.current = null;
    if (!request || !list.current) {
      if (!laps.length && !list.current?.querySelector("[data-deleted]"))
        for (const c of active.current.values()) c.abort();
      return;
    }
    const { edit, reverse, before } = request;
    const after = rows(list.current);
    const involved = [edit.source];
    if (edit.kind === "split") involved.push(edit.second);
    if (edit.kind === "merge") involved.push(edit.target);
    const controller = new AbortController();
    const { signal } = controller;
    for (const id of involved) {
      active.current.get(id)?.abort();
      active.current.set(id, controller);
    }
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 90 : 300;
    const easing =
      getComputedStyle(document.body).getPropertyValue("--lap-ease").trim() ||
      "ease-out";
    for (const [id, row] of after) {
      const affected = involved.includes(id);
      const prior = before.get(id);
      const from = prior ?? before.get(edit.source);
      const dy =
        from && !(reverse && edit.kind === "merge" && id === edit.source)
          ? from.rect.top - row.getBoundingClientRect().top
          : 0;
      if (!affected && !dy) continue;
      if (!reduced && affected && edit.kind === "split" && id === edit.source) {
        const stretch = row.animate(
          [
            { transform: "scaleY(1)", transformOrigin: "top" },
            { transform: "scaleY(1.32)", transformOrigin: "top", offset: 0.42 },
            { transform: "scaleY(1)", transformOrigin: "top" },
          ],
          { duration, composite: "add", easing },
        );
        signal.addEventListener("abort", () => stretch.cancel(), {
          once: true,
        });
      }
      const deleting = edit.kind === "delete" && affected;
      if (affected) {
        row.dataset.animating = "";
        const unlock = () => delete row.dataset.animating;
        const timeout = setTimeout(unlock, duration);
        signal.addEventListener(
          "abort",
          () => {
            clearTimeout(timeout);
            unlock();
          },
          { once: true },
        );
      }
      if (affected && !deleting) {
        const flash = row.animate(
          [
            { boxShadow: "inset 0 0 0 2px var(--editor-accent)" },
            { boxShadow: "inset 0 0 0 0 transparent" },
          ],
          { duration: reduced ? 90 : 580, easing },
        );
        signal.addEventListener("abort", () => flash.cancel(), { once: true });
      }
      const anim = row.animate(
        [
          {
            opacity: deleting || !prior ? 0 : 1,
            transform: reduced
              ? "none"
              : "translateY(" +
                dy +
                "px) scaleY(" +
                (!prior && !deleting ? 0.4 : 1) +
                ")",
            backgroundColor: affected
              ? "var(--editor-selection)"
              : "transparent",
          },
          { opacity: 1, transform: "none", backgroundColor: "transparent" },
        ],
        { duration: deleting && !reduced ? 550 : duration, easing },
      );
      signal.addEventListener("abort", () => anim.cancel(), { once: true });
    }
    if (!reduced && edit.kind === "merge" && reverse) {
      const target = before.get(edit.target),
        source = after.get(edit.source);
      if (source && target) {
        const r = source.getBoundingClientRect();
        const fly = source.animate(
          [
            {
              translate: "0 " + (target.rect.top - r.top) + "px",
              scale: 0.2,
              opacity: 0,
            },
            { translate: "0 0", scale: 1, opacity: 1 },
          ],
          { duration, easing },
        );
        signal.addEventListener("abort", () => fly.cancel(), { once: true });
      }
    }
    if (!reduced && edit.kind === "delete") {
      const restored = after.get(edit.source);
      const snapshot =
        reverse && restored ? sample(restored) : before.get(edit.source);
      if (snapshot) scatter(snapshot, reverse, signal);
    }
    setTimeout(() => {
      for (const id of involved)
        if (active.current.get(id) === controller) active.current.delete(id);
    }, 700);
  }, [list, laps]);
  return capture;
}

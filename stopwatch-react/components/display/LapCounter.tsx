import { useEffectEvent, useLayoutEffect, useRef } from "react";
import styled from "styled-components";
import { formatTime } from "@/core/utils/time.utils";
import { useStopwatchTicker } from "@/providers/StopwatchTickerContext";
import { useAppSelector } from "@/store";

const Counter = styled.span`
  position: relative;
  display: inline-block;
  .reels {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: max-content;
    height: 1em;
    display: flex;
    justify-content: center;
    overflow: hidden;
    pointer-events: none;
    mask-image: linear-gradient(transparent, black 12%, black 88%, transparent);
  }
  .reels > span {
    flex: none;
    height: 1em;
  }
  .reels > span::before {
    content: attr(data-strip);
    white-space: pre;
    display: block;
    line-height: 1;
  }
  &:has(.reels:not(:empty)) > .reading {
    opacity: 0;
  }
`;

// Count carries from the seconds units upwards. Skip repeated full turns
// on large transfers, keeping the correct sequence and final digit.
function makeReels(container: HTMLElement, from: number, to: number) {
  const animations: Animation[] = [];
  let unit = 1;
  const reverse = from > to;
  const low = Math.min(from, to);
  const high = Math.max(from, to);
  const text = formatTime(high);
  for (let i = text.length - 1; i >= 0; i--) {
    const wheel = document.createElement("span");
    container.prepend(wheel);
    if (text[i] === ":") {
      wheel.dataset.strip = ":";
      continue;
    }
    const radix = unit === 10 || unit === 600 ? 6 : 10;
    const start = Math.floor(low / 1000 / unit);
    const steps = Math.floor(high / 1000 / unit) - start;
    const turns = steps < radix ? steps : radix + (steps % radix);
    wheel.dataset.strip = Array.from(
      { length: turns + 1 },
      (_, n) => (start + n) % radix,
    ).join("\n");
    unit *= radix;
    if (!turns) continue;
    const stagger = (text.length - 1 - i) * 26;
    const frames = [
      { transform: "translateY(0)" },
      { transform: "translateY(" + -turns * 100 + "%)" },
    ];
    animations.push(
      wheel.animate(reverse ? frames.reverse() : frames, {
        delay: reverse ? 0 : 245,
        duration: 630 - stagger,
        easing: "cubic-bezier(.32,.02,.18,1)",
        fill: "both",
      }),
    );
  }
  return animations;
}

export function LapCounter() {
  const { currentLapMs } = useStopwatchTicker();
  const { laps, history, running, accumulated } = useAppSelector(
    (s) => s.stopwatch,
  );
  const previous = useRef({ laps, history });
  const layer = useRef<HTMLSpanElement>(null);
  // Read the live clock only when a transfer occurs. Ordinary ticks must
  // update the underlying reading without restarting the reels.
  const reading = useEffectEvent(() => currentLapMs);
  useLayoutEffect(() => {
    const old = previous.current;
    previous.current = { laps, history };
    const node = layer.current;
    if (
      !node ||
      old.laps === laps ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    // Undo can restore any deleted row, not just the last entry in history.
    const restoring = laps.length > old.laps.length;
    const changes = restoring ? old.history : history;
    const missing = restoring ? old.laps : laps;
    const present = restoring ? laps : old.laps;
    const transfer = changes.find(
      ({ edit }) =>
        edit.kind === "delete" &&
        !missing.some((l) => l.id === edit.source) &&
        present.some((l) => l.id === edit.source),
    );
    if (!transfer) return;
    const to = reading();
    const from = to + (restoring ? 1 : -1) * transfer.before[0].time;
    if (from < 0 || formatTime(from) === formatTime(to)) return;
    const animations = makeReels(node, from, to);
    const clear = () => {
      for (const animation of animations) animation.cancel();
      node.replaceChildren();
    };
    // The seconds wheel always finishes last. Cancelling also handles
    // immediate Undo, a second deletion, reset or resuming the stopwatch.
    animations[0].onfinish = clear;
    return () => {
      animations[0].onfinish = null;
      clear();
    };
  }, [history, laps, running, accumulated]);

  return (
    <Counter>
      <span className="reading">{formatTime(currentLapMs)}</span>
      <span aria-hidden="true" className="reels" ref={layer} />
    </Counter>
  );
}

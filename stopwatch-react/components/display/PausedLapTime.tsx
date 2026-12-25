import { useLayoutEffect, useRef } from "react";
import styled from "styled-components";
import { formatTime } from "@/core/utils/time.utils";
import { useAppSelector } from "@/store";

const Counter = styled.span`
  position: relative;
  display: inline-block;
  .reels {
    position: absolute;
    inset: 0;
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
  const text = formatTime(to);
  for (let i = text.length - 1; i >= 0; i--) {
    const wheel = document.createElement("span");
    container.prepend(wheel);
    if (text[i] === ":") {
      wheel.dataset.strip = ":";
      continue;
    }
    const radix = unit === 10 || unit === 600 ? 6 : 10;
    const start = Math.floor(from / 1000 / unit);
    const steps = Math.floor(to / 1000 / unit) - start;
    const turns = steps < radix ? steps : radix + (steps % radix);
    wheel.dataset.strip = Array.from(
      { length: turns + 1 },
      (_, n) => (start + n) % radix,
    ).join("\n");
    unit *= radix;
    if (!turns) continue;
    const stagger = (text.length - 1 - i) * 26;
    animations.push(
      wheel.animate(
        [
          { transform: "translateY(0)" },
          { transform: "translateY(" + -turns * 100 + "%)" },
        ],
        {
          delay: 245,
          duration: 630 - stagger,
          easing: "cubic-bezier(.32,.02,.18,1)",
          fill: "both",
        },
      ),
    );
  }
  return animations;
}

export function PausedLapTime({ ms }: { ms: number }) {
  const change = useAppSelector((s) => s.stopwatch.history.at(-1));
  const previous = useRef({ ms, id: change?.id });
  const layer = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const old = previous.current;
    previous.current = { ms, id: change?.id };
    const node = layer.current;
    if (
      !node ||
      change?.edit.kind !== "delete" ||
      change.id === old.id ||
      ms - old.ms !== change.before[0].time ||
      formatTime(ms) === formatTime(old.ms) ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const animations = makeReels(node, old.ms, ms);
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
  }, [change, ms]);

  return (
    <Counter>
      <span className="reading">{formatTime(ms)}</span>
      <span aria-hidden="true" className="reels" ref={layer} />
    </Counter>
  );
}

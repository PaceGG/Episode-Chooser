import { css } from "styled-components";
export const laps = {
  lapsScrollbar: css`
    scrollbar-color: var(--px-pink) rgba(26, 11, 40, 0.65);
    &::-webkit-scrollbar-thumb {
      background: linear-gradient(
        180deg,
        var(--px-gold),
        var(--px-pink),
        var(--px-aqua)
      );
      border-radius: 999px;
    }
  `,
  lapRowBest: css`
    background: linear-gradient(
      90deg,
      rgba(100, 232, 222, 0.14) 0%,
      transparent 82%
    );
    &::before {
      background: var(--px-aqua);
      box-shadow: 0 0 10px var(--px-aqua);
    }
    & .lapval {
      color: var(--px-aqua);
      font-weight: 700;
      text-shadow: 0 0 10px var(--px-aqua-glow);
    }
  `,
  lapRowWorst: css`
    background: linear-gradient(
      90deg,
      rgba(255, 62, 94, 0.15) 0%,
      transparent 82%
    );
    &::before {
      background: var(--danger);
      box-shadow: 0 0 10px rgba(255, 62, 94, 0.72);
    }
    & .lapval {
      color: #ff7a92;
      font-weight: 700;
      text-shadow: 0 0 10px rgba(255, 62, 94, 0.42);
    }
  `,
  lapRow: css`
    position: relative;
    border-bottom: 1px solid rgba(255, 134, 148, 0.14);
    background: linear-gradient(
      90deg,
      rgba(248, 63, 140, 0.06) 0%,
      rgba(30, 13, 46, 0.24) 60%,
      transparent 100%
    );
    padding-left: 16px;
    &::before {
      content: "";
      position: absolute;
      left: 4px;
      top: 50%;
      transform: translateY(-50%);
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--px-peach);
      box-shadow: 0 0 8px var(--px-coral-glow);
      pointer-events: none;
    }
    &::after {
      content: "";
      position: absolute;
      right: 4px;
      bottom: -1px;
      width: 60px;
      height: 1.5px;
      border-radius: 2px;
      background: linear-gradient(
        90deg,
        transparent,
        var(--px-pink),
        var(--px-aqua)
      );
      opacity: 0.48;
      pointer-events: none;
    }
    &:has(.hdr)::before {
      display: none;
    }
    &:has(.hdr)::after {
      opacity: 0.2;
    }
    & .idx {
      font-family: var(--font-display);
      color: var(--px-gold);
      font-weight: 700;
      letter-spacing: 0.05em;
      text-shadow: 0 0 10px rgba(255, 212, 138, 0.3);
    }
    & .lapval {
      color: var(--text);
      font-variant-numeric: tabular-nums;
    }
    & .totval {
      color: var(--text-dim);
      font-variant-numeric: tabular-nums;
    }
    & .hdr {
      font-family: var(--font-display);
      color: var(--px-aqua);
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      opacity: 0.85;
    }
  `,
  emptyLaps: css`
    position: relative;
    font-family: var(--font-display);
    color: rgba(202, 176, 207, 0.68);
    letter-spacing: 0.14em;
    text-transform: uppercase;
    &::before {
      content: "★ ★ ★ ★ ★";
      display: block;
      width: fit-content;
      margin: 0 auto 6px;
      font-size: 0.9em;
      letter-spacing: 0.28em;
      padding-left: 0.28em;
      background: linear-gradient(
        90deg,
        #ffd48a 0%,
        #f83f8c 50%,
        rgba(255, 255, 255, 0.22) 54%,
        rgba(255, 255, 255, 0.16) 100%
      );
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      filter: drop-shadow(0 0 8px rgba(248, 63, 140, 0.36));
    }
    &::after {
      content: "";
      display: block;
      width: 108px;
      height: 2px;
      border-radius: 999px;
      margin: 10px auto 0;
      background: var(--px-horizon-grad);
      opacity: 0.68;
    }
  `,
};

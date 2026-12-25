import { css } from "styled-components";
import { fog } from "./shared";
export const base = {
  bodyBase: css`
    --bg: #141714;
    --surface: #1b201d;
    --text: #f4eedb;
    --text-dim: #c6c6b8;
    --accent: #aa2822;
    --border: #bfbfa460;
    --radius: 3px;
    color-scheme: dark;
    background: var(--bg);
    color: var(--text);
    font-family: Georgia, "Times New Roman", serif;
    &:is(body) {
      background:
        linear-gradient(
          #080d0ce6,
          transparent 26%,
          transparent 57%,
          #090d0ced 91%
        ),
        radial-gradient(
          ellipse at 50% 62%,
          #d1d4c6 0%,
          #c4c9bd99 18%,
          transparent 46%,
          #060908aa
        ),
        url("./silenthill/lake.svg") center/100% 100%;
    }
    & button:enabled:hover {
      border-color: #f0dfba;
      filter: brightness(1.16);
    }
    & :focus-visible {
      outline: 2px solid #ebc790;
      outline-offset: 2px;
    }
    @media (max-width: 540px) {
      & header::before {
        font-size: 12px;
        letter-spacing: 0.12em;
      }
    }
    @media (max-width: 350px) {
      & header::before {
        content: "SH 2";
      }
    }
    @media (max-height: 650px) {
      & main {
        justify-content: safe center;
      }
    }
  `,
  bodyBefore: css`
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: radial-gradient(
      ellipse 56vw 20% at 69vw 57%,
      #dbded180,
      transparent
    );
    left: -35vw;
    animation: ${fog} 23s ease-in-out infinite alternate;
    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  `,
  bodyAfter: css`
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: url("./silenthill/noise.svg");
    opacity: 0.35;
    mix-blend-mode: overlay;
    z-index: 999;
  `,
  lapLabel: css`
    color: #151914;
    text-shadow:
      0 0 15px #dedfce,
      0 0 40px #e4e6d9;
    font-family: "Courier New", monospace;
    letter-spacing: 0.28em;
  `,
  lapTimePaused: css`
    color: #441e19;
  `,
  lapTime: css`
    color: #151914;
    text-shadow:
      0 0 15px #dedfce,
      0 0 40px #e4e6d9;
    font-family: "Times New Roman", serif;
    font-size: clamp(46px, 17vw, 128px);
    letter-spacing: -0.045em;
    @media (max-width: 540px) {
      font-size: 17vw;
    }
    @media (max-height: 650px) {
      font-size: min(14vw, 65px);
    }
  `,
  totalTime: css`
    color: #151914;
    text-shadow:
      0 0 15px #dedfce,
      0 0 40px #e4e6d9;
  `,
  sessionChipOvertimeProgress: css`
    background: #81241f;
  `,
  sessionChipProgress: css`
    background: #747b62;
  `,
  sessionChipOverlay: css``,
  sessionChipValue: css`
    color: #fff5ce;
  `,
  sessionChip: css`
    font-family: "Courier New", monospace;
    background: linear-gradient(115deg, #343932, #151915 75%);
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 3px;
    box-shadow:
      inset 0 0 12px #0006,
      0 3px 9px #0004;
    &:hover {
      border-color: #f0dfba;
      filter: brightness(1.16);
    }
  `,
  toast: css`
    background: linear-gradient(115deg, #343932, #151915 75%);
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 3px;
    box-shadow:
      inset 0 0 12px #0006,
      0 3px 9px #0004;
  `,
};

import { css } from "styled-components";
import { DEEPSLATE_PATTERN } from "./shared";
export const base = {
  bodyBase: css`
    background-color: #121316;
    background-image:
      radial-gradient(
        circle at 50% 0%,
        rgba(82, 165, 53, 0.12) 0%,
        transparent 55%
      ),
      ${DEEPSLATE_PATTERN};
    background-size:
      100% 100%,
      64px 64px;
    image-rendering: pixelated;
    color: #f2f2f2;
  `,
  bodyBefore: css`
    content: "";
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 9998;
    background: radial-gradient(
      circle at center,
      transparent 58%,
      rgba(0, 0, 0, 0.62) 100%
    );
  `,
  bodyAfter: css`
    content: "OVERWORLD // 20.0 TPS";
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 18px;
    pointer-events: none;
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding: 0 10px;
    font-family: ui-monospace, "Cascadia Code", "JetBrains Mono", monospace;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: #80ff20;
    text-shadow: 1px 1px 0 #090a0c;
    background:
      linear-gradient(180deg, #74c947 0 3px, #52a535 3px 6px, transparent 6px),
      repeating-linear-gradient(
          90deg,
          #2f691d 0 8px,
          transparent 8px 16px,
          #52a535 16px 24px,
          transparent 24px 32px
        )
        0 6px / 100% 4px no-repeat;
  `,
  lapLabel: css`
    color: #fcee4b;
    font-weight: 700;
    text-shadow: 2px 2px 0 #090a0c;
  `,
  lapTime: css`
    color: #52a535;
    text-shadow:
      3px 3px 0 #090a0c,
      0 0 18px rgba(128, 255, 32, 0.25);
  `,
  lapTimePaused: css`
    color: #9aa0a6;
    text-shadow: 2px 2px 0 #090a0c;
  `,
  totalTime: css`
    color: #4ee4e8;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-shadow: 2px 2px 0 #090a0c;
  `,
  sessionChip: css`
    background: #0d140b;
    border: 2px solid #090a0c;
    box-shadow:
      inset 0 2px 0 rgba(0, 0, 0, 0.75),
      inset 0 -2px 0 rgba(255, 255, 255, 0.08),
      0 0 0 2px #090a0c;
    color: #ffffff;
    height: 30px;
    &[data-overtime="true"] {
      background: #1a0b0d;
    }
  `,
  sessionChipProgress: css`
    background: linear-gradient(
      180deg,
      #b8ff7a 0%,
      #b8ff7a 20%,
      #80ff20 20%,
      #63d411 78%,
      #316e07 78%,
      #316e07 100%
    );
    box-shadow:
      inset 2px 0 0 rgba(255, 255, 255, 0.45),
      0 0 12px rgba(128, 255, 32, 0.35);
  `,
  sessionChipOvertimeProgress: css`
    background: linear-gradient(
      180deg,
      #ffa3a3 0%,
      #ffa3a3 20%,
      #ff3333 20%,
      #d92626 78%,
      #6e0d0d 78%,
      #6e0d0d 100%
    );
    box-shadow:
      inset 2px 0 0 rgba(255, 220, 220, 0.4),
      0 0 12px rgba(255, 42, 42, 0.4);
  `,
  sessionChipOverlay: css`
    content: "";
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    background: repeating-linear-gradient(
      90deg,
      transparent 0 14px,
      rgba(9, 10, 12, 0.58) 14px 16px
    );
  `,
  sessionChipValue: css`
    color: #fcee4b;
    text-shadow:
      1px 1px 0 #090a0c,
      -1px -1px 0 #090a0c,
      1px -1px 0 #090a0c,
      -1px 1px 0 #090a0c,
      0 2px 0 #090a0c;
    &[data-overtime="true"] {
      color: #ffdf6b;
    }
  `,
  toast: css`
    background: #212124;
    color: #ffffff;
    font-weight: 700;
    border: 2px solid #090a0c;
    box-shadow:
      inset 3px 3px 0 #55555d,
      inset -3px -3px 0 #121215,
      0 6px 18px rgba(0, 0, 0, 0.75);
    text-shadow: 1px 1px 0 #090a0c;
  `,
};

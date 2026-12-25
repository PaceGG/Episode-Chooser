import { css } from "styled-components";
import { PCB_PATTERN, chamfCut } from "./shared";
export const base = {
  bodyBase: css`
    background-color: #07080c;
    background-image:
      radial-gradient(
        circle at 50% 0%,
        rgba(0, 240, 255, 0.08) 0%,
        transparent 55%
      ),
      radial-gradient(
        circle at 85% 90%,
        rgba(252, 238, 10, 0.06) 0%,
        transparent 45%
      ),
      ${PCB_PATTERN};
    background-size:
      100% 100%,
      100% 100%,
      120px 120px;
    color: #f4f6f8;
  `,
  bodyBefore: css`
    content: "";
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 9998;
    background:
      repeating-linear-gradient(
        0deg,
        rgba(0, 240, 255, 0.025) 0px,
        rgba(0, 240, 255, 0.025) 1px,
        transparent 1px,
        transparent 3px
      ),
      radial-gradient(
        circle at center,
        transparent 62%,
        rgba(0, 0, 0, 0.55) 100%
      );
  `,
  bodyAfter: css`
    content: "SYS.HUD // NC-2077 // PCB_BUS:ONLINE";
    position: fixed;
    inset: 8px;
    pointer-events: none;
    z-index: 9999;
    font-family: ui-monospace, "Cascadia Code", "JetBrains Mono", monospace;
    font-size: 9px;
    letter-spacing: 0.16em;
    color: rgba(0, 240, 255, 0.42);
    text-shadow: 0 0 6px rgba(0, 240, 255, 0.35);
    display: flex;
    align-items: flex-end;
    justify-content: flex-end;
    padding: 4px 8px;
    background:
      linear-gradient(to right, #fcee0a 14px, transparent 14px) 0 0 / 24px 2px
        no-repeat,
      linear-gradient(to bottom, #fcee0a 14px, transparent 14px) 0 0 / 2px 24px
        no-repeat,
      linear-gradient(to left, #00f0ff 14px, transparent 14px) 100% 0 / 24px 2px
        no-repeat,
      linear-gradient(to bottom, #00f0ff 14px, transparent 14px) 100% 0 / 2px
        24px no-repeat,
      linear-gradient(to right, #00f0ff 14px, transparent 14px) 0 100% / 24px
        2px no-repeat,
      linear-gradient(to top, #00f0ff 14px, transparent 14px) 0 100% / 2px 24px
        no-repeat,
      linear-gradient(to left, #fcee0a 14px, transparent 14px) 100% 100% / 24px
        2px no-repeat,
      linear-gradient(to top, #fcee0a 14px, transparent 14px) 100% 100% / 2px
        24px no-repeat;
  `,
  lapLabel: css`
    color: #fcee0a;
    text-shadow: 0 0 10px rgba(252, 238, 10, 0.35);
  `,
  lapTime: css`
    position: relative;
    color: #f4f6f8;
    text-shadow:
      0 0 14px rgba(0, 240, 255, 0.55),
      0 0 32px rgba(0, 240, 255, 0.2);
    &::after {
      content: "";
      position: absolute;
      left: 8%;
      right: 8%;
      bottom: -6px;
      height: 4px;
      pointer-events: none;
      background:
        radial-gradient(circle at 4px 2px, #fcee0a 2px, transparent 2.5px),
        radial-gradient(
          circle at calc(100% - 4px) 2px,
          #00f0ff 2px,
          transparent 2.5px
        ),
        linear-gradient(90deg, #fcee0a 0%, #00f0ff 50%, #fcee0a 100%);
      background-size:
        100% 4px,
        100% 4px,
        calc(100% - 14px) 1px;
      background-position: center;
      background-repeat: no-repeat;
      opacity: 0.75;
    }
  `,
  lapTimePaused: css`
    color: #79899e;
    text-shadow: 0 0 8px rgba(252, 238, 10, 0.22);
    &::after {
      opacity: 0.3;
      filter: grayscale(0.6);
    }
  `,
  totalTime: css`
    color: #00f0ff;
    letter-spacing: 0.08em;
    text-shadow: 0 0 8px rgba(0, 240, 255, 0.3);
  `,
  sessionChip: css`
    background-color: #0d1017;
    background-image:
      linear-gradient(
        90deg,
        rgba(252, 238, 10, 0.06) 0%,
        transparent 30%,
        rgba(0, 240, 255, 0.06) 100%
      ),
      ${PCB_PATTERN};
    background-size:
      100% 100%,
      90px 90px;
    border-color: rgba(0, 240, 255, 0.35);
    color: #79899e;
    ${chamfCut(10)}
    box-shadow: inset 0 0 14px rgba(0, 240, 255, 0.08), 0 4px 16px rgba(0, 0, 0, 0.55);
  `,
  sessionChipProgress: css`
    background: linear-gradient(
      90deg,
      rgba(252, 238, 10, 0.38),
      rgba(0, 240, 255, 0.45)
    );
    box-shadow: 0 0 14px rgba(0, 240, 255, 0.3);
  `,
  sessionChipOvertimeProgress: css`
    background: linear-gradient(
      90deg,
      rgba(255, 0, 60, 0.5),
      rgba(252, 238, 10, 0.35)
    );
    box-shadow: 0 0 16px rgba(255, 0, 60, 0.4);
  `,
  sessionChipOverlay: css`
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: 28px;
    height: 100%;
    pointer-events: none;
    background:
      linear-gradient(135deg, transparent 50%, rgba(252, 238, 10, 0.55) 50%)
        100% 100% / 10px 10px no-repeat,
      radial-gradient(circle, #00f0ff 1.5px, transparent 2px) calc(100% - 6px)
        6px / 6px 6px no-repeat;
  `,
  sessionChipValue: css`
    color: #fcee0a;
    text-shadow: 0 0 8px rgba(252, 238, 10, 0.35);
    &[data-overtime="true"] {
      color: #ff003c;
      text-shadow: 0 0 10px rgba(255, 0, 60, 0.4);
    }
  `,
  toast: css`
    background: #fcee0a;
    color: #07080c;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    border-left: 4px solid #00f0ff;
    clip-path: polygon(
      0 0,
      100% 0,
      100% calc(100% - 8px),
      calc(100% - 8px) 100%,
      0 100%
    );
    box-shadow:
      0 0 20px rgba(252, 238, 10, 0.35),
      -4px 0 12px rgba(0, 240, 255, 0.35);
  `,
};

import { css } from "styled-components";
import { glassSurface } from "./shared";
export const base = {
  bodyBase: css`
    background: #060811;
    color: #f8fafc;
  `,
  bodyBefore: css`
    content: "";
    position: fixed;
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
    filter: blur(85px);
    width: 340px;
    height: 340px;
    top: -70px;
    left: -60px;
    background: radial-gradient(
      circle,
      rgba(56, 189, 248, 0.42) 0%,
      rgba(59, 130, 246, 0.16) 55%,
      transparent 75%
    );
  `,
  bodyAfter: css`
    content: "";
    position: fixed;
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
    filter: blur(85px);
    width: 380px;
    height: 380px;
    bottom: -60px;
    right: -70px;
    background: radial-gradient(
      circle,
      rgba(139, 92, 246, 0.42) 0%,
      rgba(236, 72, 153, 0.14) 55%,
      transparent 75%
    );
  `,
  lapLabel: css`
    color: #7dd3fc;
    text-shadow: 0 0 18px rgba(56, 189, 248, 0.55);
  `,
  lapTime: css`
    color: #ffffff;
    text-shadow:
      0 4px 28px rgba(56, 189, 248, 0.25),
      0 1px 0 rgba(255, 255, 255, 0.35);
  `,
  lapTimePaused: css`
    color: rgba(248, 250, 252, 0.48);
    text-shadow: none;
  `,
  totalTime: css`
    color: rgba(226, 232, 240, 0.62);
  `,
  sessionChip: css`
    ${glassSurface}
    color: rgba(226, 232, 240, 0.62);
    backdrop-filter: blur(24px) saturate(180%);
    -webkit-backdrop-filter: blur(24px) saturate(180%);
  `,
  sessionChipProgress: css`
    background: linear-gradient(
      90deg,
      rgba(56, 189, 248, 0.45) 0%,
      rgba(99, 102, 241, 0.52) 100%
    );
    box-shadow: 4px 0 20px rgba(56, 189, 248, 0.35);
  `,
  sessionChipOvertimeProgress: css`
    background: linear-gradient(
      90deg,
      rgba(244, 63, 94, 0.5) 0%,
      rgba(251, 113, 133, 0.58) 100%
    );
    box-shadow: 4px 0 22px rgba(244, 63, 94, 0.4);
  `,
  sessionChipOverlay: css``,
  sessionChipValue: css`
    color: #bae6fd;
    text-shadow: 0 0 12px rgba(56, 189, 248, 0.45);
    &[data-overtime="true"] {
      color: #fecdd3;
      text-shadow: 0 0 12px rgba(244, 63, 94, 0.5);
    }
  `,
  toast: css`
    background: linear-gradient(
      135deg,
      rgba(56, 189, 248, 0.85),
      rgba(99, 102, 241, 0.9)
    );
    border: 1px solid rgba(255, 255, 255, 0.35);
    color: #ffffff;
    backdrop-filter: blur(20px) saturate(180%);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
    box-shadow: 0 12px 28px rgba(15, 23, 42, 0.55);
  `,
};

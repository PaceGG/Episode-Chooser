import { css } from "styled-components";
export const base = {
  bodyBase: css`
    background: #000000;
    color: #f5f5f7;
  `,
  bodyBefore: css``,
  bodyAfter: css``,
  lapLabel: css`
    color: #60a5fa;
  `,
  lapTime: css`
    color: #f5f5f7;
  `,
  lapTimePaused: css`
    color: #8a8a8e;
  `,
  totalTime: css`
    color: #8a8a8e;
  `,
  sessionChip: css`
    background: #101012;
    border-color: #232326;
    color: #8a8a8e;
  `,
  sessionChipProgress: css`
    background: linear-gradient(
      90deg,
      rgba(59, 130, 246, 0.55),
      rgba(96, 165, 250, 0.55)
    );
  `,
  sessionChipOvertimeProgress: css`
    background: linear-gradient(
      90deg,
      rgba(239, 68, 68, 0.6),
      rgba(248, 113, 113, 0.6)
    );
  `,
  sessionChipOverlay: css``,
  sessionChipValue: css`
    color: #60a5fa;
    &[data-overtime="true"] {
      color: #fca5a5;
    }
  `,
  toast: css`
    background: #3b82f6;
    color: #ffffff;
  `,
};

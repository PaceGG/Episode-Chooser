import { css } from "styled-components";
export const laps = {
  lapsScrollbar: css`
    scrollbar-color: rgba(255, 255, 255, 0.22) transparent;
    &::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.22);
    }
  `,
  lapRow: css`
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  `,
  lapRowBest: css`
    .lapval {
      color: #6ee7b7;
      text-shadow: 0 0 12px rgba(52, 211, 153, 0.4);
    }
  `,
  lapRowWorst: css`
    .lapval {
      color: #fda4af;
      text-shadow: 0 0 12px rgba(251, 113, 133, 0.4);
    }
  `,
  emptyLaps: css`
    color: rgba(226, 232, 240, 0.35);
  `,
};

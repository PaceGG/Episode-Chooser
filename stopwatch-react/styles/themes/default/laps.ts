import { css } from "styled-components";
export const laps = {
  lapsScrollbar: css`
    scrollbar-color: #333333 transparent;
    &::-webkit-scrollbar-thumb {
      background: #333333;
    }
  `,
  lapRow: css`
    border-bottom: 1px solid #1c1c1f;
  `,
  lapRowBest: css`
    .lapval {
      color: #4ade80;
    }
  `,
  lapRowWorst: css`
    .lapval {
      color: #f87171;
    }
  `,
  emptyLaps: css`
    color: #444444;
  `,
};

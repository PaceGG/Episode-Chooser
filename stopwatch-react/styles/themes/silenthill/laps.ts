import { css } from "styled-components";
export const laps = {
  lapsScrollbar: css`
    width: min(100%, 560px);
    margin-inline: auto;
    scrollbar-color: #847f6a transparent;
    @media (max-height: 650px) {
      max-height: 90px;
    }
  `,
  lapRowBest: css`
    & .lapval {
      color: #c6e2a6;
    }
  `,
  lapRowWorst: css`
    & .lapval {
      color: #fc9484;
    }
  `,
  lapRow: css`
    font-family: "Courier New", monospace;
    background: #101511e8;
    border-bottom: 1px solid #a5ab9640;
    padding-inline: 14px;
    & .hdr {
      color: var(--text-dim);
    }
    & .totval {
      color: var(--text-dim);
    }
  `,
  emptyLaps: css`
    font-family: "Courier New", monospace;
    color: var(--text-dim);
    letter-spacing: 0.24em;
    text-shadow: 0 1px 4px black;
  `,
};

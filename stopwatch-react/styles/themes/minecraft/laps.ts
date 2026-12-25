import { css } from "styled-components";
export const laps = {
  lapsScrollbar: css`
    scrollbar-color: #52a535 #0e0f12;
    &::-webkit-scrollbar-thumb {
      background: #52a535;
      border: 2px solid #090a0c;
      border-radius: 0;
    }
  `,
  lapRow: css`
    position: relative;
    background: #1c1e24;
    border: 2px solid #090a0c;
    box-shadow:
      inset 2px 2px 0 rgba(255, 255, 255, 0.08),
      inset -2px -2px 0 rgba(0, 0, 0, 0.45);
    padding-left: 18px;
    margin-bottom: 4px;
    &::before {
      content: "";
      position: absolute;
      left: 6px;
      top: 50%;
      transform: translateY(-50%);
      width: 6px;
      height: 6px;
      background: #80ff20;
      box-shadow:
        inset 2px 2px 0 #d4ff9e,
        0 0 0 1px #090a0c;
    }
    &::after {
      content: "";
      position: absolute;
      right: 3px;
      bottom: 3px;
      width: 8px;
      height: 3px;
      background: linear-gradient(90deg, #74c947 0 4px, #79553a 4px 8px);
      opacity: 0.85;
    }
  `,
  lapRowBest: css`
    background: #16292d;
    box-shadow:
      inset 2px 2px 0 rgba(78, 228, 232, 0.32),
      inset -2px -2px 0 rgba(0, 0, 0, 0.55);
    &::before {
      background: #4ee4e8;
      box-shadow:
        inset 2px 2px 0 #ffffff,
        0 0 0 1px #090a0c,
        0 0 8px rgba(78, 228, 232, 0.6);
    }
    .lapval {
      color: #4ee4e8;
      font-weight: 700;
    }
  `,
  lapRowWorst: css`
    background: #2b1618;
    box-shadow:
      inset 2px 2px 0 rgba(255, 42, 42, 0.3),
      inset -2px -2px 0 rgba(0, 0, 0, 0.55);
    &::before {
      background: #ff2a2a;
      box-shadow:
        inset 2px 2px 0 #ff9e9e,
        0 0 0 1px #090a0c,
        0 0 8px rgba(255, 42, 42, 0.55);
    }
    .lapval {
      color: #ff6b6b;
      font-weight: 700;
    }
  `,
  emptyLaps: css`
    color: #9aa0a6;
    text-shadow: 1px 1px 0 #090a0c;
    &::after {
      content: "";
      display: block;
      width: 64px;
      height: 4px;
      margin: 8px auto 0;
      background: repeating-linear-gradient(
        90deg,
        #52a535 0 8px,
        #79553a 8px 16px
      );
      border: 1px solid #090a0c;
    }
  `,
};

import { css } from "styled-components";
export const laps = {
  lapsScrollbar: css`
    scrollbar-color: #00f0ff rgba(13, 16, 23, 0.8);
    &::-webkit-scrollbar-thumb {
      background: linear-gradient(180deg, #fcee0a, #00f0ff);
      border-radius: 0;
    }
  `,
  lapRow: css`
    position: relative;
    border-bottom: 1px solid rgba(0, 240, 255, 0.14);
    background: linear-gradient(
      90deg,
      rgba(0, 240, 255, 0.03) 0%,
      transparent 65%
    );
    padding-left: 14px;
    &::before {
      content: "";
      position: absolute;
      left: 2px;
      top: 50%;
      transform: translateY(-50%);
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #07080c;
      border: 1.5px solid #00f0ff;
      box-shadow: 0 0 6px rgba(0, 240, 255, 0.35);
    }
    &::after {
      content: "";
      position: absolute;
      right: 4px;
      bottom: -1px;
      width: 48px;
      height: 5px;
      background:
        linear-gradient(
            135deg,
            transparent 4px,
            #fcee0a 4px,
            #fcee0a 5px,
            transparent 5px
          )
          0 0 / 8px 5px no-repeat,
        linear-gradient(90deg, #fcee0a, #00f0ff) 7px 0 / 36px 1px no-repeat,
        radial-gradient(circle, #00f0ff 1.8px, transparent 2.2px) 100% 0 / 5px
          5px no-repeat;
      opacity: 0.7;
    }
  `,
  lapRowBest: css`
    background: linear-gradient(
      90deg,
      rgba(0, 240, 255, 0.12) 0%,
      transparent 80%
    );
    &::before {
      background: #00f0ff;
      border-color: #ffffff;
      box-shadow: 0 0 10px #00f0ff;
    }
    .lapval {
      color: #00f0ff;
      text-shadow: 0 0 10px rgba(0, 240, 255, 0.35);
    }
  `,
  lapRowWorst: css`
    background: linear-gradient(
      90deg,
      rgba(255, 0, 60, 0.12) 0%,
      transparent 80%
    );
    &::before {
      background: #ff003c;
      border-color: #fcee0a;
      box-shadow: 0 0 10px rgba(255, 0, 60, 0.4);
    }
    .lapval {
      color: #ff003c;
      text-shadow: 0 0 10px rgba(255, 0, 60, 0.4);
    }
  `,
  emptyLaps: css`
    color: rgba(0, 240, 255, 0.45);
    &::before {
      content: "[ NO_TELEMETRY_DATA ]";
      display: block;
      font-size: 0.78em;
      color: #fcee0a;
      opacity: 0.75;
      margin-bottom: 4px;
    }
    &::after {
      content: "";
      display: block;
      width: 90px;
      height: 2px;
      margin: 8px auto 0;
      background: linear-gradient(
        90deg,
        transparent,
        #00f0ff,
        #fcee0a,
        transparent
      );
    }
  `,
};

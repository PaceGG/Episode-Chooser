import { css } from "styled-components";
import { bevelOut, bevelIn } from "./shared";
export const controls = {
  iconButton: css`
    position: relative;
    background: #373942;
    border: 2px solid #090a0c;
    box-shadow: ${bevelOut};
    color: #f2f2f2;
    transition:
      transform 0.08s steps(2),
      background 0.1s steps(2);
    &::before {
      content: "";
      position: absolute;
      top: 3px;
      left: 3px;
      width: 4px;
      height: 4px;
      background: rgba(255, 255, 255, 0.55);
    }
    &::after {
      content: "";
      position: absolute;
      bottom: 3px;
      right: 3px;
      width: 4px;
      height: 4px;
      background: #74c947;
    }
    &:active {
      background: #52a535;
      box-shadow: ${bevelIn};
      transform: translateY(1px);
    }
  `,
  adjButton: css`
    position: relative;
    background: #484b56;
    border: 2px solid #090a0c;
    box-shadow: ${bevelOut};
    color: #ffffff;
    font-weight: 700;
    text-shadow: 1px 1px 0 #090a0c;
    transition:
      transform 0.08s steps(2),
      background 0.1s steps(2);
    &::after {
      content: "";
      position: absolute;
      bottom: 2px;
      left: 4px;
      right: 4px;
      height: 2px;
      background: rgba(0, 0, 0, 0.35);
    }
    &:active {
      background: #52a535;
      box-shadow: ${bevelIn};
      transform: translateY(1px);
    }
  `,
  adjInput: css`
    background: #0e0f12;
    border: 2px solid #090a0c;
    box-shadow: ${bevelIn};
    color: #80ff20;
    font-weight: 700;
    text-shadow: 1px 1px 0 #090a0c;
    &:focus {
      border-color: #fcee4b;
      color: #fcee4b;
    }
  `,
  roundButton: css`
    position: relative;
    background: #4e525e;
    color: #ffffff;
    border: 2px solid #090a0c;
    box-shadow: ${bevelOut};
    text-shadow: 2px 2px 0 #1e1f24;
    transition:
      transform 0.08s steps(2),
      background 0.1s steps(2);
    &::before {
      content: "";
      position: absolute;
      inset: 3px;
      border: 1px solid rgba(255, 255, 255, 0.18);
    }
    &::after {
      content: "";
      position: absolute;
      bottom: 4px;
      left: 50%;
      transform: translateX(-50%);
      width: 24px;
      height: 3px;
      background: rgba(255, 255, 255, 0.35);
    }
    &:active:not(:disabled) {
      box-shadow: ${bevelIn};
      transform: translateY(2px);
    }
  `,
  roundButtonPrimary: css`
    background: #52a535;
    color: #ffffff;
    text-shadow: 2px 2px 0 #1d4411;
    box-shadow:
      inset 3px 3px 0 #74c947,
      inset -3px -3px 0 #2f691d,
      0 0 0 2px #090a0c;
    &::before {
      border-color: rgba(255, 255, 255, 0.32);
    }
    &::after {
      background: #80ff20;
    }
    &:active:not(:disabled) {
      background: #2f691d;
      box-shadow:
        inset 3px 3px 0 #18380e,
        inset -2px -2px 0 #52a535,
        0 0 0 2px #090a0c;
    }
  `,
  roundButtonDanger: css`
    color: #ffffff;
    background: #c92a2a;
    text-shadow: 2px 2px 0 #4a0d0d;
    border-color: #090a0c;
    box-shadow:
      inset 3px 3px 0 #f05454,
      inset -3px -3px 0 #7a1414,
      0 0 0 2px #090a0c;
    &::after {
      width: 32px;
      height: 4px;
      background: repeating-linear-gradient(
        90deg,
        #f2f2f2 0 6px,
        #1c1c1c 6px 8px
      );
    }
    &:active:not(:disabled) {
      background: #8f1919;
      box-shadow:
        inset 3px 3px 0 #4a0d0d,
        inset -2px -2px 0 #c92a2a,
        0 0 0 2px #090a0c;
    }
  `,
};

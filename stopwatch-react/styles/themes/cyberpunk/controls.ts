import { css } from "styled-components";
import { chamfCut } from "./shared";
export const controls = {
  iconButton: css`
    position: relative;
    background: linear-gradient(135deg, #161d2b 0%, #0d111a 100%);
    border-color: rgba(0, 240, 255, 0.35);
    color: #00f0ff;
    ${chamfCut(7)}
    box-shadow: inset 0 0 10px rgba(0, 240, 255, 0.08);
    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 9px;
      height: 9px;
      background: linear-gradient(135deg, #fcee0a 50%, transparent 50%);
      pointer-events: none;
    }
    &::after {
      content: "";
      position: absolute;
      bottom: 2px;
      right: 6px;
      width: 6px;
      height: 2px;
      background: #00f0ff;
      box-shadow: 0 0 6px #00f0ff;
      pointer-events: none;
    }
    &:active {
      background: rgba(252, 238, 10, 0.16);
      border-color: #fcee0a;
      color: #fcee0a;
      box-shadow: 0 0 14px rgba(252, 238, 10, 0.35);
    }
  `,
  adjButton: css`
    position: relative;
    background: linear-gradient(180deg, #161d2c 0%, #0d111a 100%);
    border-color: rgba(252, 238, 10, 0.4);
    color: #fcee0a;
    ${chamfCut(6)}
    &::after {
      content: "";
      position: absolute;
      bottom: 0;
      left: 20%;
      right: 20%;
      height: 2px;
      background: #00f0ff;
      opacity: 0.7;
    }
    &:active {
      background: #fcee0a;
      color: #07080c;
      box-shadow: 0 0 14px rgba(252, 238, 10, 0.35);
    }
  `,
  adjInput: css`
    background: #06080c;
    border-color: rgba(0, 240, 255, 0.35);
    color: #00f0ff;
    text-shadow: 0 0 6px rgba(0, 240, 255, 0.3);
    ${chamfCut(5)}
    &:focus {
      border-color: #fcee0a;
      color: #fcee0a;
      box-shadow: 0 0 12px rgba(252, 238, 10, 0.35);
    }
  `,
  roundButton: css`
    position: relative;
    background: linear-gradient(145deg, #161d2c 0%, #0c1018 100%);
    color: #00f0ff;
    border: 1px solid rgba(0, 240, 255, 0.45);
    clip-path: polygon(
      14px 0,
      calc(100% - 14px) 0,
      100% 14px,
      100% calc(100% - 14px),
      calc(100% - 14px) 100%,
      14px 100%,
      0 calc(100% - 14px),
      0 14px
    );
    box-shadow:
      inset 0 0 14px rgba(0, 240, 255, 0.12),
      0 0 14px rgba(0, 240, 255, 0.14);
    &::before {
      content: "";
      position: absolute;
      inset: 4px;
      border: 1px solid rgba(0, 240, 255, 0.22);
      clip-path: polygon(
        11px 0,
        calc(100% - 11px) 0,
        100% 11px,
        100% calc(100% - 11px),
        calc(100% - 11px) 100%,
        11px 100%,
        0 calc(100% - 11px),
        0 11px
      );
    }
    &::after {
      content: "";
      position: absolute;
      bottom: 3px;
      left: 50%;
      transform: translateX(-50%);
      width: 22px;
      height: 2px;
      background: #00f0ff;
      box-shadow: 0 0 6px #00f0ff;
    }
  `,
  roundButtonPrimary: css`
    background: linear-gradient(145deg, #fcee0a 0%, #e5d200 100%);
    color: #07080c;
    border-color: #ffffff;
    box-shadow:
      0 0 22px rgba(252, 238, 10, 0.35),
      inset 0 0 10px rgba(255, 255, 255, 0.45);
    &::before {
      border-color: rgba(7, 8, 12, 0.35);
    }
    &::after {
      background: #07080c;
      box-shadow: none;
    }
    &:active:not(:disabled) {
      background: #00f0ff;
      color: #07080c;
      box-shadow: 0 0 26px rgba(0, 240, 255, 0.35);
    }
  `,
  roundButtonDanger: css`
    color: #ff003c;
    background: rgba(255, 0, 60, 0.08);
    border-color: rgba(255, 0, 60, 0.55);
    box-shadow: inset 0 0 12px rgba(255, 0, 60, 0.14);
    &::before {
      border-color: rgba(255, 0, 60, 0.25);
    }
    &::after {
      background: #ff003c;
      box-shadow: 0 0 6px #ff003c;
    }
    &:active:not(:disabled) {
      background: rgba(255, 0, 60, 0.24);
      box-shadow: 0 0 18px rgba(255, 0, 60, 0.4);
    }
  `,
};

import { css } from "styled-components";
import { PCB_PATTERN, chamfCut } from "./shared";
export const modals = {
  modalBackdrop: css`
    background: rgba(4, 6, 10, 0.82);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
  `,
  modalContainer: css`
    position: relative;
    background-color: #0d1017;
    background-image:
      linear-gradient(180deg, rgba(0, 240, 255, 0.07) 0%, transparent 40%),
      ${PCB_PATTERN};
    background-size:
      100% 100%,
      100px 100px;
    border-color: #00f0ff;
    ${chamfCut(14)}
    box-shadow: 0 0 30px rgba(0, 240, 255, 0.2), inset 0 0 20px rgba(0, 240, 255, 0.06);
    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: 14px;
      right: 0;
      height: 3px;
      background: linear-gradient(
        90deg,
        #fcee0a 0%,
        #fcee0a 45%,
        #00f0ff 45%,
        #00f0ff 100%
      );
    }
    &::after {
      content: "SYS_CFG // v2.077";
      position: absolute;
      bottom: 4px;
      right: 16px;
      font-family: ui-monospace, monospace;
      font-size: 8px;
      letter-spacing: 0.14em;
      color: rgba(252, 238, 10, 0.5);
    }
  `,
  modalInput: css`
    background: #06080c;
    border-color: rgba(0, 240, 255, 0.4);
    color: #00f0ff;
    ${chamfCut(6)}
    &:focus {
      border-color: #fcee0a;
      color: #fcee0a;
      box-shadow: 0 0 12px rgba(252, 238, 10, 0.35);
    }
  `,
  modalCancelBtn: css`
    background: #131824;
    color: #f4f6f8;
    border-color: rgba(0, 240, 255, 0.35);
    ${chamfCut(6)}
  `,
  modalSaveBtn: css`
    background: #fcee0a;
    color: #07080c;
    font-weight: 800;
    text-transform: uppercase;
    ${chamfCut(6)}
    box-shadow: 0 0 14px rgba(252, 238, 10, 0.35);
  `,
  themeOption: css`
    position: relative;
    background-color: #131824;
    background-image: ${PCB_PATTERN};
    background-size: 90px 90px;
    border-color: rgba(0, 240, 255, 0.25);
    color: #f4f6f8;
    ${chamfCut(8)}
    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 8px;
      bottom: 0;
      width: 3px;
      background: rgba(0, 240, 255, 0.35);
    }
    &::after {
      content: "";
      position: absolute;
      right: 0;
      bottom: 0;
      width: 10px;
      height: 10px;
      background: linear-gradient(
        135deg,
        transparent 50%,
        rgba(252, 238, 10, 0.45) 50%
      );
    }
  `,
  themeOptionActive: css`
    border-color: #fcee0a;
    background-color: rgba(252, 238, 10, 0.08);
    box-shadow:
      inset 0 0 16px rgba(252, 238, 10, 0.14),
      0 0 14px rgba(252, 238, 10, 0.2);
    &::before {
      background: #fcee0a;
      box-shadow: 0 0 8px #fcee0a;
    }
    &::after {
      background: linear-gradient(135deg, transparent 50%, #00f0ff 50%);
    }
  `,
  themeSwatch: css`
    border: 1px solid #00f0ff;
    box-shadow: 0 0 8px rgba(0, 240, 255, 0.35);
  `,
};

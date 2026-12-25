import { css } from "styled-components";
import { DEEPSLATE_PATTERN, bevelOut, bevelIn } from "./shared";
export const modals = {
  modalBackdrop: css`
    background: rgba(9, 10, 12, 0.8);
    backdrop-filter: blur(2px);
    -webkit-backdrop-filter: blur(2px);
  `,
  modalContainer: css`
    position: relative;
    background-color: #262830;
    background-image: ${DEEPSLATE_PATTERN};
    background-size: 64px 64px;
    border: 3px solid #090a0c;
    box-shadow:
      inset 4px 4px 0 #575b6b,
      inset -4px -4px 0 #14151a,
      0 12px 32px rgba(0, 0, 0, 0.85);
    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 6px;
      background: linear-gradient(
        180deg,
        #74c947 0 2px,
        #52a535 2px 4px,
        #79553a 4px 6px
      );
    }
    &::after {
      content: "CRAFTING // 3x3";
      position: absolute;
      bottom: 5px;
      right: 10px;
      font-family: ui-monospace, monospace;
      font-size: 8px;
      font-weight: 700;
      letter-spacing: 0.1em;
      color: #fcee4b;
      opacity: 0.7;
      text-shadow: 1px 1px 0 #090a0c;
    }
  `,
  modalInput: css`
    background: #0e0f12;
    border: 2px solid #090a0c;
    box-shadow: ${bevelIn};
    color: #80ff20;
    font-weight: 700;
    &:focus {
      border-color: #fcee4b;
      color: #fcee4b;
    }
  `,
  modalCancelBtn: css`
    background: #4e525e;
    color: #ffffff;
    border: 2px solid #090a0c;
    box-shadow: ${bevelOut};
    text-shadow: 1px 1px 0 #090a0c;
  `,
  modalSaveBtn: css`
    background: #52a535;
    color: #ffffff;
    font-weight: 700;
    border: 2px solid #090a0c;
    box-shadow:
      inset 3px 3px 0 #74c947,
      inset -3px -3px 0 #2f691d,
      0 0 0 2px #090a0c;
    text-shadow: 1px 1px 0 #1d4411;
  `,
  themeOption: css`
    position: relative;
    background-color: #23252d;
    background-image: ${DEEPSLATE_PATTERN};
    background-size: 48px 48px;
    border: 2px solid #090a0c;
    box-shadow: ${bevelOut};
    color: #ffffff;
    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 5px;
      background: linear-gradient(
        180deg,
        #74c947 0 28%,
        #52a535 28% 45%,
        #79553a 45% 100%
      );
    }
    &::after {
      content: "";
      position: absolute;
      right: 4px;
      bottom: 4px;
      width: 6px;
      height: 6px;
      background: #555966;
      box-shadow: 0 0 0 1px #090a0c;
    }
  `,
  themeOptionActive: css`
    background-color: #1f331c;
    box-shadow:
      inset 3px 3px 0 #74c947,
      inset -3px -3px 0 #2f691d,
      0 0 0 2px #090a0c;
    &::before {
      background: linear-gradient(180deg, #b8ff7a 0 40%, #80ff20 40% 100%);
    }
    &::after {
      background: #4ee4e8;
      box-shadow:
        inset 1px 1px 0 #ffffff,
        0 0 0 1px #090a0c;
    }
  `,
  themeSwatch: css`
    border: 2px solid #090a0c;
    box-shadow: inset 2px 2px 0 rgba(255, 255, 255, 0.35);
  `,
};

import { css } from "styled-components";
export const modals = {
  modalBackdrop: css`
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
  `,
  modalContainer: css`
    background: #101012;
    border-color: #26262a;
  `,
  modalInput: css`
    background: #000000;
    border-color: #2a2a2e;
    color: #f5f5f7;
    &:focus {
      border-color: #3b82f6;
    }
  `,
  modalCancelBtn: css`
    background: #1a1a1d;
    color: #f5f5f7;
    border-color: #2a2a2e;
  `,
  modalSaveBtn: css`
    background: #3b82f6;
    color: #ffffff;
  `,
  themeOption: css`
    background: #1a1a1d;
    border-color: #2a2a2e;
    color: #f5f5f7;
  `,
  themeOptionActive: css`
    border-color: #3b82f6;
    background: rgba(59, 130, 246, 0.12);
  `,
  themeSwatch: css`
    border: 1px solid rgba(255, 255, 255, 0.12);
  `,
};

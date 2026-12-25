import { css } from "styled-components";
export const modals = {
  modalBackdrop: css`
    background: #090c09bb;
    backdrop-filter: blur(5px);
  `,
  modalInput: css`
    background: linear-gradient(115deg, #343932, #151915 75%);
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 3px;
    box-shadow:
      inset 0 0 12px #0006,
      0 3px 9px #0004;
    background: #151814;
    &:focus {
      outline: 2px solid #ebc790;
      outline-offset: 2px;
    }
  `,
  modalContainer: css`
    background: linear-gradient(115deg, #343932, #151915 75%);
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 3px;
    box-shadow:
      inset 0 0 12px #0006,
      0 3px 9px #0004;
    & p {
      color: var(--text-dim);
    }
    max-height: 90dvh;
    overflow: auto;
  `,
  modalCancelBtn: css`
    background: linear-gradient(115deg, #343932, #151915 75%);
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 3px;
    box-shadow:
      inset 0 0 12px #0006,
      0 3px 9px #0004;
  `,
  modalSaveBtn: css`
    background: linear-gradient(115deg, #343932, #151915 75%);
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 3px;
    box-shadow:
      inset 0 0 12px #0006,
      0 3px 9px #0004;
    background: radial-gradient(
      ellipse at 45% 38%,
      #cb3429,
      #931810 68%,
      #60110d
    );
    border-color: #d95743;
    box-shadow:
      0 0 27px #b7231a64,
      inset 0 0 9px #3c0303;
    outline: 1px solid #f398753d;
    outline-offset: -5px;
  `,
  themeOptionActive: css`
    border-color: #f0dfba;
    filter: brightness(1.16);
    background: #50221c;
  `,
  themeOption: css`
    background: linear-gradient(115deg, #343932, #151915 75%);
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 3px;
    box-shadow:
      inset 0 0 12px #0006,
      0 3px 9px #0004;
  `,
  themeSwatch: css``,
};

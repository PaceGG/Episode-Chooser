import { css } from "styled-components";
export const controls = {
  iconButton: css`
    background: linear-gradient(115deg, #343932, #151915 75%);
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 3px;
    box-shadow:
      inset 0 0 12px #0006,
      0 3px 9px #0004;
    background: #111712aa;
  `,
  adjButton: css`
    background: linear-gradient(115deg, #343932, #151915 75%);
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 3px;
    box-shadow:
      inset 0 0 12px #0006,
      0 3px 9px #0004;
  `,
  adjInput: css`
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
  roundButtonPrimary: css`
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
  roundButtonDanger: css`
    color: #ff907c;
  `,
  roundButton: css`
    background: linear-gradient(115deg, #343932, #151915 75%);
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 3px;
    box-shadow:
      inset 0 0 12px #0006,
      0 3px 9px #0004;
    &:disabled {
      opacity: 0.52;
    }
  `,
};

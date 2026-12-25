import { css } from "styled-components";
export const controls = {
  iconButton: css`
    background: #1a1a1d;
    border-color: #2a2a2e;
    color: #8a8a8e;
    &:active {
      background: #26262a;
    }
  `,
  adjButton: css`
    background: #1a1a1d;
    border-color: #2a2a2e;
    color: #f5f5f7;
    &:active {
      background: #26262a;
    }
  `,
  adjInput: css`
    background: #000000;
    border-color: #2a2a2e;
    color: #f5f5f7;
    &:focus {
      border-color: #3b82f6;
    }
  `,
  roundButton: css`
    background: #1a1a1d;
    color: #f5f5f7;
  `,
  roundButtonPrimary: css`
    background: #3b82f6;
    color: #ffffff;
    &:active:not(:disabled) {
      background: #2563eb;
    }
  `,
  roundButtonDanger: css`
    color: #ef4444;
    background: transparent;
    border-color: #3a1d1d;
    &:active:not(:disabled) {
      background: #1e1010;
    }
  `,
};

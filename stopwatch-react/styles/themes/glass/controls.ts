import { css } from "styled-components";
import { glassSurface, glassSurfaceHover } from "./shared";
export const controls = {
  iconButton: css`
    ${glassSurface}
    color: #f8fafc;
    &:active {
      ${glassSurfaceHover}
    }
  `,
  adjButton: css`
    ${glassSurface}
    color: #f8fafc;
    &:active {
      ${glassSurfaceHover}
    }
  `,
  adjInput: css`
    background: rgba(15, 23, 42, 0.42);
    border-color: rgba(255, 255, 255, 0.14);
    border-top-color: rgba(255, 255, 255, 0.24);
    color: #f8fafc;
    backdrop-filter: blur(20px) saturate(180%);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
    box-shadow:
      inset 0 2px 6px rgba(0, 0, 0, 0.35),
      0 8px 20px rgba(0, 0, 0, 0.25);
    &:focus {
      border-color: rgba(56, 189, 248, 0.75);
      box-shadow:
        inset 0 2px 6px rgba(0, 0, 0, 0.35),
        0 0 0 3px rgba(56, 189, 248, 0.22);
    }
  `,
  roundButton: css`
    ${glassSurface}
    color: #f8fafc;
    &:active:not(:disabled) {
      ${glassSurfaceHover}
    }
  `,
  roundButtonPrimary: css`
    background: linear-gradient(
      135deg,
      rgba(56, 189, 248, 0.92) 0%,
      rgba(59, 130, 246, 0.92) 50%,
      rgba(99, 102, 241, 0.95) 100%
    );
    border-color: rgba(186, 230, 253, 0.45);
    border-top-color: rgba(255, 255, 255, 0.72);
    color: #ffffff;
    box-shadow:
      inset 0 2px 3px rgba(255, 255, 255, 0.45),
      0 14px 34px rgba(59, 130, 246, 0.48),
      0 0 24px rgba(56, 189, 248, 0.3);
    &:active:not(:disabled) {
      box-shadow:
        inset 0 2px 3px rgba(255, 255, 255, 0.35),
        0 8px 20px rgba(59, 130, 246, 0.4);
    }
  `,
  roundButtonDanger: css`
    color: #fb7185;
    background: linear-gradient(
      145deg,
      rgba(244, 63, 94, 0.16) 0%,
      rgba(244, 63, 94, 0.06) 100%
    );
    border-color: rgba(251, 113, 133, 0.28);
    border-top-color: rgba(254, 205, 211, 0.38);
    &:active:not(:disabled) {
      background: rgba(244, 63, 94, 0.24);
    }
  `,
};

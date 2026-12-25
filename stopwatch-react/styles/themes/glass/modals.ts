import { css } from "styled-components";
import { glassSurface } from "./shared";
export const modals = {
  modalBackdrop: css`
    background: rgba(3, 6, 16, 0.55);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  `,
  modalContainer: css`
    background: linear-gradient(
      155deg,
      rgba(30, 41, 59, 0.62) 0%,
      rgba(15, 23, 42, 0.48) 100%
    );
    border-color: rgba(255, 255, 255, 0.18);
    border-top-color: rgba(255, 255, 255, 0.38);
    backdrop-filter: blur(36px) saturate(200%);
    -webkit-backdrop-filter: blur(36px) saturate(200%);
    box-shadow:
      inset 0 1px 1px rgba(255, 255, 255, 0.28),
      0 24px 60px rgba(0, 0, 0, 0.65);
  `,
  modalInput: css`
    background: rgba(6, 10, 24, 0.5);
    border-color: rgba(255, 255, 255, 0.14);
    border-top-color: rgba(255, 255, 255, 0.24);
    color: #f8fafc;
    box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.4);
    &:focus {
      border-color: rgba(56, 189, 248, 0.75);
    }
  `,
  modalCancelBtn: css`
    ${glassSurface}
    color: #f8fafc;
  `,
  modalSaveBtn: css`
    background: linear-gradient(135deg, #38bdf8 0%, #3b82f6 55%, #6366f1 100%);
    border-top-color: rgba(255, 255, 255, 0.5);
    color: #ffffff;
    box-shadow: 0 8px 22px rgba(59, 130, 246, 0.42);
  `,
  themeOption: css`
    background: rgba(255, 255, 255, 0.06);
    border-color: rgba(255, 255, 255, 0.12);
    border-top-color: rgba(255, 255, 255, 0.24);
    color: #f8fafc;
  `,
  themeOptionActive: css`
    background: linear-gradient(
      135deg,
      rgba(56, 189, 248, 0.22),
      rgba(99, 102, 241, 0.22)
    );
    border-color: rgba(56, 189, 248, 0.65);
    box-shadow:
      inset 0 1px 1px rgba(255, 255, 255, 0.25),
      0 6px 20px rgba(56, 189, 248, 0.2);
  `,
  themeSwatch: css`
    border: 1px solid rgba(255, 255, 255, 0.28);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
  `,
};

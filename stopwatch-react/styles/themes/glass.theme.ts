import { css } from "styled-components";
import { AppTheme } from "@/core/types/theme.types";

const BASE_FONT =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

const glassSurface = css`
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.11) 0%,
    rgba(255, 255, 255, 0.04) 100%
  );
  border-color: rgba(255, 255, 255, 0.14);
  border-top-color: rgba(255, 255, 255, 0.34);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.22),
    0 12px 32px rgba(0, 0, 0, 0.45);
`;

const glassSurfaceHover = css`
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.16) 0%,
    rgba(255, 255, 255, 0.07) 100%
  );
`;

export const glassTheme: AppTheme = {
  meta: {
    id: "glass",
    name: "Стеклянная",
    desc: "Матовое стекло, блики и глубина",
    themeColor: "#060811",
    previewBg: "linear-gradient(135deg, #1d4ed8 0%, #0f172a 50%, #7c3aed 100%)",
    previewAccent: "#38bdf8",
  },
  colors: {
    bg: "#060811",
    surface: "rgba(15, 23, 42, 0.6)",
    surface2: "rgba(30, 41, 59, 0.6)",
    accent: "#38bdf8",
    accentSoft: "#7dd3fc",
    text: "#f8fafc",
    textDim: "rgba(226, 232, 240, 0.62)",
    danger: "#fb7185",
    border: "rgba(255, 255, 255, 0.14)",
    bestLap: "#6ee7b7",
    worstLap: "#fda4af",
    emptyText: "rgba(226, 232, 240, 0.35)",
  },
  typography: {
    fontFamily: BASE_FONT,
    monoFontFamily: "ui-monospace, monospace",
    labelLetterSpacing: "2px",
    labelPrefix: "",
    labelSuffix: "",
    totalPrefix: "",
    totalSuffix: "",
    toastPrefix: "",
    toastSuffix: "",
  },
  shape: {
    modalRadius: "24px",
    inputRadius: "16px",
    chipRadius: "999px",
    iconBtnRadius: "50%",
    roundBtnRadius: "50%",
  },
  mixins: {
    bodyBase: css`
      background: #060811;
      color: #f8fafc;
    `,
    bodyBefore: css`
      content: "";
      position: fixed;
      border-radius: 50%;
      pointer-events: none;
      z-index: 0;
      filter: blur(85px);
      width: 340px;
      height: 340px;
      top: -70px;
      left: -60px;
      background: radial-gradient(
        circle,
        rgba(56, 189, 248, 0.42) 0%,
        rgba(59, 130, 246, 0.16) 55%,
        transparent 75%
      );
    `,
    bodyAfter: css`
      content: "";
      position: fixed;
      border-radius: 50%;
      pointer-events: none;
      z-index: 0;
      filter: blur(85px);
      width: 380px;
      height: 380px;
      bottom: -60px;
      right: -70px;
      background: radial-gradient(
        circle,
        rgba(139, 92, 246, 0.42) 0%,
        rgba(236, 72, 153, 0.14) 55%,
        transparent 75%
      );
    `,
    iconButton: css`
      ${glassSurface}
      color: #f8fafc;
      &:active {
        ${glassSurfaceHover}
      }
    `,
    lapLabel: css`
      color: #7dd3fc;
      text-shadow: 0 0 18px rgba(56, 189, 248, 0.55);
    `,
    lapTime: css`
      color: #ffffff;
      text-shadow:
        0 4px 28px rgba(56, 189, 248, 0.25),
        0 1px 0 rgba(255, 255, 255, 0.35);
    `,
    lapTimePaused: css`
      color: rgba(248, 250, 252, 0.48);
      text-shadow: none;
    `,
    totalTime: css`
      color: rgba(226, 232, 240, 0.62);
    `,
    sessionChip: css`
      ${glassSurface}
      color: rgba(226, 232, 240, 0.62);
      backdrop-filter: blur(24px) saturate(180%);
      -webkit-backdrop-filter: blur(24px) saturate(180%);
    `,
    sessionChipProgress: css`
      background: linear-gradient(
        90deg,
        rgba(56, 189, 248, 0.45) 0%,
        rgba(99, 102, 241, 0.52) 100%
      );
      box-shadow: 4px 0 20px rgba(56, 189, 248, 0.35);
    `,
    sessionChipOvertimeProgress: css`
      background: linear-gradient(
        90deg,
        rgba(244, 63, 94, 0.5) 0%,
        rgba(251, 113, 133, 0.58) 100%
      );
      box-shadow: 4px 0 22px rgba(244, 63, 94, 0.4);
    `,
    sessionChipOverlay: css``,
    sessionChipValue: css`
      color: #bae6fd;
      text-shadow: 0 0 12px rgba(56, 189, 248, 0.45);
      &[data-overtime="true"] {
        color: #fecdd3;
        text-shadow: 0 0 12px rgba(244, 63, 94, 0.5);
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
    lapsScrollbar: css`
      scrollbar-color: rgba(255, 255, 255, 0.22) transparent;
      &::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.22);
      }
    `,
    lapRow: css`
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    `,
    lapRowBest: css`
      .lapval {
        color: #6ee7b7;
        text-shadow: 0 0 12px rgba(52, 211, 153, 0.4);
      }
    `,
    lapRowWorst: css`
      .lapval {
        color: #fda4af;
        text-shadow: 0 0 12px rgba(251, 113, 133, 0.4);
      }
    `,
    emptyLaps: css`
      color: rgba(226, 232, 240, 0.35);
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
    toast: css`
      background: linear-gradient(
        135deg,
        rgba(56, 189, 248, 0.85),
        rgba(99, 102, 241, 0.9)
      );
      border: 1px solid rgba(255, 255, 255, 0.35);
      color: #ffffff;
      backdrop-filter: blur(20px) saturate(180%);
      -webkit-backdrop-filter: blur(20px) saturate(180%);
      box-shadow: 0 12px 28px rgba(15, 23, 42, 0.55);
    `,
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
      background: linear-gradient(
        135deg,
        #38bdf8 0%,
        #3b82f6 55%,
        #6366f1 100%
      );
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
  },
};

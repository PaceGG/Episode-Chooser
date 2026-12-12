import { css } from "styled-components";
import { AppTheme } from "@/core/types/theme.types";

const BASE_FONT =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

export const defaultTheme: AppTheme = {
  meta: {
    id: "default",
    name: "Стандартная",
    desc: "Строгий тёмный OLED-интерфейс",
    themeColor: "#000000",
    previewBg: "linear-gradient(135deg, #000000 0%, #1a1a1d 100%)",
    previewAccent: "#3b82f6",
  },
  colors: {
    bg: "#000000",
    surface: "#101012",
    surface2: "#1a1a1d",
    accent: "#3b82f6",
    accentSoft: "#60a5fa",
    text: "#f5f5f7",
    textDim: "#8a8a8e",
    danger: "#ef4444",
    border: "#2a2a2e",
    bestLap: "#4ade80",
    worstLap: "#f87171",
    emptyText: "#444444",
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
      background: #000000;
      color: #f5f5f7;
    `,
    bodyBefore: css``,
    bodyAfter: css``,
    iconButton: css`
      background: #1a1a1d;
      border-color: #2a2a2e;
      color: #8a8a8e;
      &:active {
        background: #26262a;
      }
    `,
    lapLabel: css`
      color: #60a5fa;
    `,
    lapTime: css`
      color: #f5f5f7;
    `,
    lapTimePaused: css`
      color: #8a8a8e;
    `,
    totalTime: css`
      color: #8a8a8e;
    `,
    sessionChip: css`
      background: #101012;
      border-color: #232326;
      color: #8a8a8e;
    `,
    sessionChipProgress: css`
      background: linear-gradient(
        90deg,
        rgba(59, 130, 246, 0.55),
        rgba(96, 165, 250, 0.55)
      );
    `,
    sessionChipOvertimeProgress: css`
      background: linear-gradient(
        90deg,
        rgba(239, 68, 68, 0.6),
        rgba(248, 113, 113, 0.6)
      );
    `,
    sessionChipOverlay: css``,
    sessionChipValue: css`
      color: #60a5fa;
      &[data-overtime="true"] {
        color: #fca5a5;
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
    lapsScrollbar: css`
      scrollbar-color: #333333 transparent;
      &::-webkit-scrollbar-thumb {
        background: #333333;
      }
    `,
    lapRow: css`
      border-bottom: 1px solid #1c1c1f;
    `,
    lapRowBest: css`
      .lapval {
        color: #4ade80;
      }
    `,
    lapRowWorst: css`
      .lapval {
        color: #f87171;
      }
    `,
    emptyLaps: css`
      color: #444444;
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
    toast: css`
      background: #3b82f6;
      color: #ffffff;
    `,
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
  },
};

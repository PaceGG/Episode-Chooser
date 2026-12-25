import { editor } from "./editor";
import { BASE_FONT } from "./shared";
import type { AppTheme } from "@/core/types/theme.types";
import { base } from "./base";
import { controls } from "./controls";
import { laps } from "./laps";
import { modals } from "./modals";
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
  mixins: { editor, ...base, ...controls, ...laps, ...modals },
};

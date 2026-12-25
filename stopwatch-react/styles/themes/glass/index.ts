import { editor } from "./editor";
import { BASE_FONT } from "./shared";
import type { AppTheme } from "@/core/types/theme.types";
import { base } from "./base";
import { controls } from "./controls";
import { laps } from "./laps";
import { modals } from "./modals";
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
  mixins: { editor, ...base, ...controls, ...laps, ...modals },
};

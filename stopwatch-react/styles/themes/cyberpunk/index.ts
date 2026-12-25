import { editor } from "./editor";
import { BASE_FONT } from "./shared";
import type { AppTheme } from "@/core/types/theme.types";
import { base } from "./base";
import { controls } from "./controls";
import { laps } from "./laps";
import { modals } from "./modals";
export const cyberpunkTheme: AppTheme = {
  meta: {
    id: "cyberpunk",
    name: "Киберпанк",
    desc: "Неон, печатные платы и футуристический HUD",
    themeColor: "#050609",
    previewBg: "linear-gradient(135deg, #050609 0%, #10252b 45%, #fcee0a 100%)",
    previewAccent: "#00f0ff",
  },
  colors: {
    bg: "#07080c",
    surface: "#0d1017",
    surface2: "#131824",
    accent: "#fcee0a",
    accentSoft: "#00f0ff",
    text: "#f4f6f8",
    textDim: "#79899e",
    danger: "#ff003c",
    border: "#1e293b",
    bestLap: "#00f0ff",
    worstLap: "#ff003c",
    emptyText: "rgba(0, 240, 255, 0.45)",
  },
  typography: {
    fontFamily: BASE_FONT,
    monoFontFamily:
      'ui-monospace, "Cascadia Code", "JetBrains Mono", monospace',
    labelLetterSpacing: "0.14em",
    labelPrefix: "// ",
    labelSuffix: " [SYNC]",
    totalPrefix: "TOT ▸ ",
    totalSuffix: " ◂",
    toastPrefix: "⚡ ",
    toastSuffix: " // OK",
  },
  shape: {
    modalRadius: "0px",
    inputRadius: "0px",
    chipRadius: "0px",
    iconBtnRadius: "0px",
    roundBtnRadius: "0px",
  },
  mixins: { editor, ...base, ...controls, ...laps, ...modals },
};

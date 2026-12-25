import { editor } from "./editor";
import type { AppTheme } from "@/core/types/theme.types";
import { base } from "./base";
import { controls } from "./controls";
import { laps } from "./laps";
import { modals } from "./modals";
export const silentHillTheme: AppTheme = {
  meta: {
    id: "silenthill",
    name: "Silent Hill 2",
    desc: "Туман над озером Толука",

    themeColor: "#141714",
    previewBg: "linear-gradient(145deg,#adb2a5,#515c53 50%,#101311)",
    previewAccent: "#bc2922",
  },
  colors: {
    bg: "#141714",
    surface: "#1b201d",
    surface2: "#151814",
    accent: "#aa2822",
    accentSoft: "#fff5ce",
    text: "#f4eedb",
    textDim: "#c6c6b8",
    danger: "#ff907c",
    border: "#bfbfa460",
    bestLap: "#c6e2a6",
    worstLap: "#fc9484",
    emptyText: "#c6c6b8",
  },
  typography: {
    fontFamily: 'Georgia, "Times New Roman", serif',
    monoFontFamily: "ui-monospace, monospace",
    labelLetterSpacing: "3px",
    labelPrefix: "",
    labelSuffix: "",
    totalPrefix: "",
    totalSuffix: "",
    toastPrefix: "",
    toastSuffix: "",
  },
  shape: {
    modalRadius: "3px",
    inputRadius: "3px",
    chipRadius: "3px",
    iconBtnRadius: "3px",
    roundBtnRadius: "3px",
  },
  mixins: { editor, ...base, ...controls, ...laps, ...modals },
};

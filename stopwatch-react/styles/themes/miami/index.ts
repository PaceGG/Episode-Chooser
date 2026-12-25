import { editor } from "./editor";
import type { AppTheme } from "@/core/types/theme.types";
import { base } from "./base";
import { controls } from "./controls";
import { laps } from "./laps";
import { modals } from "./modals";
export const miamiTheme: AppTheme = {
  meta: {
    id: "miami",
    fontStylesheet:
      "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Barlow:wght@500;600;700&display=swap",
    name: "Майями",
    desc: "Неоновые огни, тропический закат и атмосфера Майями",

    themeColor: "#f14397",
    previewBg:
      "linear-gradient(135deg, #080b18 0%, #7865d8 45%, #ff4fa3 75%, #58f3e5 100%)",
    previewAccent: "#ff4fa3",
  },
  colors: {
    bg: "#12091d",
    surface: "#20112e",
    surface2: "#2e1840",
    accent: "#f83f8c",
    accentSoft: "#ffd48a",
    text: "#fff5f0",
    textDim: "#cab0cf",
    danger: "#ff3e5e",
    border: "rgba(255,134,148,.28)",
    bestLap: "#64e8de",
    worstLap: "#ff94a8",
    emptyText: "#cab0cf",
  },
  typography: {
    fontFamily: "var(--font-body)",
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

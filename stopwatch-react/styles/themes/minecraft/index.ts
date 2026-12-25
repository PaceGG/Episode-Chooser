import { editor } from "./editor";
import type { AppTheme } from "@/core/types/theme.types";
import { base } from "./base";
import { controls } from "./controls";
import { laps } from "./laps";
import { modals } from "./modals";
export const minecraftTheme: AppTheme = {
  meta: {
    id: "minecraft",
    fontStylesheet: "https://fonts.cdnfonts.com/css/minecraftia",
    name: "Майнкрафт",
    desc: "Пиксельный GUI, глубинный сланец и шкала опыта",
    themeColor: "#52a535",
    previewBg:
      "linear-gradient(180deg, #74c947 0%, #52a535 28%, #593d29 28%, #181a1f 100%)",
    previewAccent: "#4ee4e8",
  },
  colors: {
    bg: "#121316",
    surface: "#1d1f24",
    surface2: "#282b33",
    accent: "#52a535",
    accentSoft: "#4ee4e8",
    text: "#f2f2f2",
    textDim: "#9aa0a6",
    danger: "#d92626",
    border: "#3d414d",
    bestLap: "#4ee4e8",
    worstLap: "#ff6b6b",
    emptyText: "#9aa0a6",
  },
  typography: {
    fontFamily: '"Minecraftia", monospace',
    monoFontFamily:
      'ui-monospace, "Cascadia Code", "JetBrains Mono", monospace',
    labelLetterSpacing: "0.1em",
    labelPrefix: "",
    labelSuffix: "",
    totalPrefix: "",
    totalSuffix: "",
    toastPrefix: "❖ ",
    toastSuffix: " [ADVANCEMENT]",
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

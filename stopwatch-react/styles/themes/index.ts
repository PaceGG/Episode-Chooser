import { ThemeId } from "@/core/types/stopwatch.types";
import { AppTheme } from "@/core/types/theme.types";
import { cyberpunkTheme } from "./cyberpunk";
import { defaultTheme } from "./default";
import { glassTheme } from "./glass";
import { minecraftTheme } from "./minecraft";
import { miamiTheme } from "./miami";
import { silentHillTheme } from "./silenthill";

export const THEMES_MAP: Record<ThemeId, AppTheme> = {
  default: defaultTheme,
  glass: glassTheme,
  miami: miamiTheme,
  silenthill: silentHillTheme,
  cyberpunk: cyberpunkTheme,
  minecraft: minecraftTheme,
};

export const THEMES_LIST = Object.values(THEMES_MAP);

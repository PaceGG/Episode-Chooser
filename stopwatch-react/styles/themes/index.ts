import { ThemeId } from "@/core/types/stopwatch.types";
import { AppTheme } from "@/core/types/theme.types";
import { cyberpunkTheme } from "./cyberpunk.theme";
import { defaultTheme } from "./default.theme";
import { glassTheme } from "./glass.theme";
import { minecraftTheme } from "./minecraft.theme";
import { miamiTheme } from "./miami.theme";
import { silentHillTheme } from "./silenthill.theme";

export const THEMES_MAP: Record<ThemeId, AppTheme> = {
  default: defaultTheme,
  glass: glassTheme,
  miami: miamiTheme,
  silenthill: silentHillTheme,
  cyberpunk: cyberpunkTheme,
  minecraft: minecraftTheme,
};

export const THEMES_LIST = Object.values(THEMES_MAP);

import { ThemeId } from "@/core/types/stopwatch.types";
import { AppTheme } from "@/core/types/theme.types";
import { cyberpunkTheme } from "./cyberpunk.theme";
import { defaultTheme } from "./default.theme";
import { glassTheme } from "./glass.theme";
import { minecraftTheme } from "./minecraft.theme";

export const THEMES_MAP: Record<ThemeId, AppTheme> = {
  default: defaultTheme,
  glass: glassTheme,
  cyberpunk: cyberpunkTheme,
  minecraft: minecraftTheme,
};

export const THEMES_LIST: AppTheme[] = [
  defaultTheme,
  glassTheme,
  cyberpunkTheme,
  minecraftTheme,
];

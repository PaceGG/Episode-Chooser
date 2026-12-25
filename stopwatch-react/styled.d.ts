import "styled-components";
import type { AppTheme } from "./core/types/theme.types";

declare module "styled-components" {
  export interface DefaultTheme extends Omit<AppTheme, "meta"> {
    meta: AppTheme["meta"];
  }
}

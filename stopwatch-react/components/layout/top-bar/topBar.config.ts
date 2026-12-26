import { CopyIcon, InstallIcon, ThemeIcon } from "@/components/ui/Icons";
import { IconButton } from "./styled";
import type { TopBarButton } from "./types";

export const TOP_BAR_BUTTONS = [
  {
    id: "install",
    label: "Установить приложение",
    Icon: InstallIcon,
    Button: IconButton,
  },
  {
    id: "theme",
    label: "Выбрать тему",
    Icon: ThemeIcon,
    Button: IconButton,
  },
  {
    id: "copy",
    label: "Копировать JSON",
    Icon: CopyIcon,
    Button: IconButton,
  },
] as const satisfies readonly TopBarButton[];

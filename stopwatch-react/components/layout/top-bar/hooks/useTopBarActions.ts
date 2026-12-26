import { useAppDispatch } from "@/store";
import { openThemeModal } from "@/store/slices/ui.slice";
import {
  copyExportJsonToClipboard,
  showAppVersion,
} from "@/store/thunks/stopwatch.thunks";

export function useTopBarActions() {
  const dispatch = useAppDispatch();

  return {
    openThemes: () => dispatch(openThemeModal()),
    copyJson: () => dispatch(copyExportJsonToClipboard()),
    showVersion: () => dispatch(showAppVersion()),
  };
}

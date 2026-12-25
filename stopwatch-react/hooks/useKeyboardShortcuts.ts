import { useEffect } from "react";
import { useAppDispatch } from "@/store";
import { closeAllModals } from "@/store/slices/ui.slice";
import { useStopwatchControls } from "./useStopwatchControls";

export function useKeyboardShortcuts() {
  const dispatch = useAppDispatch();
  const { isLapDisabled, handleStartPause, handleLap, handleReset } =
    useStopwatchControls();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.defaultPrevented ||
        document.querySelector('div:not([inert]) > [role="dialog"]')
      )
        return;
      if (e.key === "Escape") {
        dispatch(closeAllModals());
        return;
      }

      const target = e.target as HTMLElement | null;
      if (
        target?.closest("input, [role=dialog], [role=slider]") ||
        (e.code === "Space" && target?.closest("button,[role=button]"))
      )
        return;

      if (e.code === "Space") {
        e.preventDefault();
        handleStartPause();
      } else if (e.key === "l" || e.key === "L") {
        if (!isLapDisabled) handleLap();
      } else if (e.key === "r" || e.key === "R") {
        handleReset();
      }
    };

    const onDoubleClick = (e: MouseEvent) => e.preventDefault();

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("dblclick", onDoubleClick, { passive: false });
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("dblclick", onDoubleClick);
    };
  }, [dispatch, handleLap, handleReset, handleStartPause, isLapDisabled]);
}

import React, { useCallback, useRef } from "react";
import {
  LONG_PRESS_DURATION_MS,
  LONG_PRESS_MOVE_THRESHOLD_PX,
} from "@/core/constants/stopwatch.constants";

interface UseLongPressOptions {
  onClick: () => void;
  onLongPress: () => void;
}

export function useLongPress({ onClick, onLongPress }: UseLongPressOptions) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const longPressedRef = useRef(false);
  const startPosRef = useRef({ x: 0, y: 0 });

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const onPointerDown = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      if (e.button !== undefined && e.button !== 0) return;
      longPressedRef.current = false;
      startPosRef.current = { x: e.clientX, y: e.clientY };
      clearTimer();

      timerRef.current = setTimeout(() => {
        longPressedRef.current = true;
        if (typeof navigator !== "undefined" && navigator.vibrate) {
          navigator.vibrate(15);
        }
        onLongPress();
      }, LONG_PRESS_DURATION_MS);
    },
    [clearTimer, onLongPress],
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      if (timerRef.current === null) return;
      const dx = Math.abs(e.clientX - startPosRef.current.x);
      const dy = Math.abs(e.clientY - startPosRef.current.y);
      if (
        dx > LONG_PRESS_MOVE_THRESHOLD_PX ||
        dy > LONG_PRESS_MOVE_THRESHOLD_PX
      ) {
        clearTimer();
      }
    },
    [clearTimer],
  );

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (longPressedRef.current) {
        e.preventDefault();
        e.stopPropagation();
        longPressedRef.current = false;
        return;
      }
      onClick();
    },
    [onClick],
  );

  const onContextMenu = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => e.preventDefault(),
    [],
  );

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp: clearTimer,
    onPointerCancel: clearTimer,
    onPointerLeave: clearTimer,
    onClick: handleClick,
    onContextMenu,
  };
}

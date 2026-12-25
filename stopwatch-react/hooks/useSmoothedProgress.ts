// src/hooks/useSmoothedProgress.ts
import { useEffect, useLayoutEffect, useRef } from "react";

const SMOOTHING_SPEED = 10; // Скорость затухания (~300 мс до 99% от целевого значения)
const SNAP_EPSILON = 0.001; // Порог остановки rAF (в процентах 0..100)

export function useSmoothedProgress(targetPercent: number) {
  const fillRef = useRef<HTMLSpanElement | null>(null);
  const currentPercentRef = useRef<number>(targetPercent);
  const targetPercentRef = useRef<number>(targetPercent);
  const rafIdRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number | null>(null);

  const applyTransform = (percent: number) => {
    if (!fillRef.current) return;
    const clamped = Math.max(0, Math.min(1, percent / 100));
    fillRef.current.style.transform = `scaleX(${clamped})`;
  };

  useLayoutEffect(() => {
    applyTransform(currentPercentRef.current);
  }, []);

  useEffect(() => {
    targetPercentRef.current = targetPercent;
    if (
      Math.abs(targetPercentRef.current - currentPercentRef.current) <
      SNAP_EPSILON
    ) {
      currentPercentRef.current = targetPercentRef.current;
      applyTransform(currentPercentRef.current);
      return;
    }

    if (rafIdRef.current !== null) return;

    lastFrameTimeRef.current = performance.now();

    const step = (now: number) => {
      const prevTime = lastFrameTimeRef.current ?? now;
      lastFrameTimeRef.current = now;
      const dt = Math.min(0.05, Math.max(0, (now - prevTime) / 1000));

      const target = targetPercentRef.current;
      const current = currentPercentRef.current;
      const diff = target - current;

      if (Math.abs(diff) < SNAP_EPSILON) {
        currentPercentRef.current = target;
        applyTransform(target);
        rafIdRef.current = null;
        lastFrameTimeRef.current = null;
        return;
      }

      const alpha = 1 - Math.exp(-SMOOTHING_SPEED * dt);
      const next = current + diff * alpha;
      currentPercentRef.current = next;
      applyTransform(next);

      rafIdRef.current = requestAnimationFrame(step);
    };

    rafIdRef.current = requestAnimationFrame(step);
  }, [targetPercent]);

  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, []);

  return fillRef;
}

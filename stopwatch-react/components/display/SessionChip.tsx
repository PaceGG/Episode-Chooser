// src/components/display/SessionChip.tsx
"use client";

import React from "react";
import styled from "styled-components";
import { useStopwatchTicker } from "@/providers/StopwatchTickerContext";
import { useAppDispatch, useAppSelector } from "@/store";
import { openSessionModal } from "@/store/slices/ui.slice";

interface ChipButtonProps {
  $progress: number;
  $overtime: boolean;
  $running: boolean;
}

const ChipButton = styled.button.attrs<ChipButtonProps>(({ $progress }) => ({
  style: {
    "--progress": `${$progress}%`,
  } as React.CSSProperties,
}))<ChipButtonProps>`
  position: relative;
  width: 100%;
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.shape.chipRadius};
  padding: 12px 22px;
  font-size: 15px;
  font-family: inherit;
  font-variant-numeric: tabular-nums;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  overflow: hidden;
  cursor: pointer;
  transition:
    transform 0.1s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &:active {
    transform: scale(0.98);
  }

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    width: var(--progress, 0%);
    transition: ${({ $running }) =>
      $running
        ? "background 0.25s ease"
        : "width 0.25s ease, background 0.25s ease"};
    pointer-events: none;
    z-index: 0;
    ${({ theme, $overtime }) =>
      $overtime
        ? theme.mixins.sessionChipOvertimeProgress
        : theme.mixins.sessionChipProgress}
  }

  &::after {
    ${({ theme }) => theme.mixins.sessionChipOverlay}
  }

  ${({ theme }) => theme.mixins.sessionChip}
`;

const ChipLabel = styled.span`
  position: relative;
  z-index: 2;
`;

const ChipValue = styled.span`
  position: relative;
  z-index: 2;
  font-weight: 600;
  transition: color 0.2s ease;

  ${({ theme }) => theme.mixins.sessionChipValue}
`;

export function SessionChip() {
  const dispatch = useAppDispatch();
  const isRunning = useAppSelector((state) => state.stopwatch.running);
  const { hasStarted, sessionProgressPercent, sessionDiffMinutes, isOvertime } =
    useStopwatchTicker();

  let formattedDiff = "—";
  if (hasStarted) {
    if (sessionDiffMinutes === 0) formattedDiff = "0 мин";
    else if (sessionDiffMinutes > 0)
      formattedDiff = `+${sessionDiffMinutes} мин`;
    else formattedDiff = `${sessionDiffMinutes} мин`;
  }

  return (
    <ChipButton
      type="button"
      data-overtime={isOvertime}
      $progress={sessionProgressPercent}
      $overtime={isOvertime}
      $running={isRunning}
      onClick={() => dispatch(openSessionModal())}
      title="Изменить длительность сессии"
    >
      <ChipLabel>Время контента:</ChipLabel>
      <ChipValue data-overtime={isOvertime}>{formattedDiff}</ChipValue>
    </ChipButton>
  );
}

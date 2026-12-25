// src/components/display/SessionChip.tsx
"use client";

import React from "react";
import styled from "styled-components";
import { useSmoothedProgress } from "@/hooks/useSmoothedProgress";
import { useStopwatchTicker } from "@/providers/StopwatchTickerContext";
import { useAppDispatch } from "@/store";
import { openSessionModal } from "@/store/slices/ui.slice";

const ChipContainer = styled.div`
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

  ${({ theme }) => theme.mixins.sessionChip}
`;

const ProgressFill = styled.span<{ $overtime: boolean }>`
  position: absolute;
  inset: 0;
  width: 100%;
  transform: scaleX(0);
  transform-origin: left center;
  will-change: transform;
  pointer-events: none;
  z-index: 0;
  transition: background 0.25s ease;

  ${({ theme, $overtime }) =>
    $overtime
      ? theme.mixins.sessionChipOvertimeProgress
      : theme.mixins.sessionChipProgress}
`;

const ChipOverlay = styled.span`
  pointer-events: none;
  ${({ theme }) => theme.mixins.sessionChipOverlay}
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
  const { hasStarted, sessionProgressPercent, sessionDiffMinutes, isOvertime } =
    useStopwatchTicker();

  const progressFillRef = useSmoothedProgress(sessionProgressPercent);

  let formattedDiff = "—";
  if (hasStarted) {
    if (sessionDiffMinutes === 0) formattedDiff = "0 мин";
    else if (sessionDiffMinutes > 0)
      formattedDiff = `+${sessionDiffMinutes} мин`;
    else formattedDiff = `${sessionDiffMinutes} мин`;
  }

  const handleOpen = () => dispatch(openSessionModal());

  return (
    <ChipContainer
      role="button"
      tabIndex={0}
      data-overtime={isOvertime}
      onClick={handleOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleOpen();
        }
      }}
      title="Изменить длительность сессии"
    >
      <ProgressFill ref={progressFillRef} $overtime={isOvertime} />
      <ChipOverlay />
      <ChipLabel className="label">Время контента:</ChipLabel>
      <ChipValue data-overtime={isOvertime}>{formattedDiff}</ChipValue>
    </ChipContainer>
  );
}

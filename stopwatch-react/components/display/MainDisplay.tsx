// src/components/display/MainDisplay.tsx
"use client";

import React from "react";
import styled from "styled-components";
import { formatTime } from "@/core/utils/time.utils";
import { useStopwatchTicker } from "@/providers/StopwatchTickerContext";
import { useAppSelector } from "@/store";
import { PausedLapTime } from "./PausedLapTime";
import { TimeAdjustPanel } from "./TimeAdjustPanel";

const DisplaySection = styled.main`
  position: relative;
  z-index: 1;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 8px 20px;
  min-height: 0;
  overflow-y: auto;
`;

const LapLabel = styled.div<{ $visible: boolean }>`
  font-size: 14px;
  letter-spacing: ${({ theme }) => theme.typography.labelLetterSpacing};
  text-transform: uppercase;
  margin-bottom: 6px;
  font-weight: 600;
  min-height: 18px;

  ${({ theme }) => theme.mixins.lapLabel}

  &::before {
    content: "${({ theme, $visible }) =>
      $visible ? theme.typography.labelPrefix : ""}";
  }
  &::after {
    content: "${({ theme, $visible }) =>
      $visible ? theme.typography.labelSuffix : ""}";
    font-size: 0.72em;
    opacity: 0.85;
  }
`;

const LapTime = styled.div<{ $paused: boolean; $kbOpen: boolean }>`
  font-size: ${({ $kbOpen }) =>
    $kbOpen ? "clamp(40px, 14vw, 64px)" : "clamp(56px, 20vw, 96px)"};
  font-weight: 400;
  font-variant-numeric: tabular-nums;
  letter-spacing: -2px;
  line-height: 1;
  text-align: center;
  white-space: nowrap;
  transition:
    color 0.2s ease,
    text-shadow 0.2s ease;

  @media (max-height: 640px) {
    font-size: clamp(44px, 16vw, 72px);
  }

  ${({ theme }) => theme.mixins.lapTime}
  ${({ theme, $paused }) => $paused && theme.mixins.lapTimePaused}
`;

const TotalTime = styled.div<{ $visible: boolean }>`
  margin-top: 14px;
  font-size: clamp(18px, 5vw, 24px);
  font-variant-numeric: tabular-nums;
  text-align: center;
  min-height: 1.2em;
  white-space: nowrap;

  ${({ theme }) => theme.mixins.totalTime}

  &::before {
    content: "${({ theme, $visible }) =>
      $visible ? theme.typography.totalPrefix : ""}";
    font-size: 0.75em;
    opacity: 0.85;
  }
  &::after {
    content: "${({ theme, $visible }) =>
      $visible ? theme.typography.totalSuffix : ""}";
    font-size: 0.75em;
    opacity: 0.85;
  }
`;

export function MainDisplay({ kbOpen }: { kbOpen: boolean }) {
  const lapsCount = useAppSelector((state) => state.stopwatch.laps.length);
  const { totalMs, currentLapMs, isPaused, hasStarted, hasLaps } =
    useStopwatchTicker();

  let labelText = "";
  if (hasLaps) labelText = `КАТ ${lapsCount + 1}`;
  else if (hasStarted) labelText = "ТЕКУЩИЙ КАТ";

  return (
    <DisplaySection>
      <LapLabel $visible={Boolean(labelText)}>{labelText}</LapLabel>

      <LapTime data-current="" $paused={isPaused} $kbOpen={kbOpen}>
        {isPaused ? (
          <PausedLapTime ms={currentLapMs} />
        ) : (
          formatTime(currentLapMs)
        )}
      </LapTime>

      <TotalTime $visible={hasLaps}>
        {hasLaps ? `Общее: ${formatTime(totalMs, true)}` : ""}
      </TotalTime>

      <div className="adjust-wrap" style={{ display: "contents" }}>
        <TimeAdjustPanel kbOpen={kbOpen} />
      </div>
    </DisplaySection>
  );
}

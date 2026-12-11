// src/components/laps/LapsList.tsx
"use client";

import React, { useMemo } from "react";
import styled from "styled-components";
import {
  findBestAndWorstLapIndices,
  formatTime,
} from "@/core/utils/time.utils";
import { useAppSelector } from "@/store";

const LapsContainer = styled.section<{ $kbOpen: boolean }>`
  position: relative;
  z-index: 1;
  max-height: ${({ $kbOpen }) => ($kbOpen ? "0px" : "calc(42px * 4)")};
  overflow-y: ${({ $kbOpen }) => ($kbOpen ? "hidden" : "auto")};
  padding: 0 20px;
  scrollbar-width: thin;
  flex-shrink: 0;
  transition: max-height 0.2s ease;

  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-thumb {
    border-radius: 4px;
  }

  ${({ theme }) => theme.mixins.lapsScrollbar}
`;

const LapRow = styled.div<{ $highlight?: "best" | "worst" }>`
  display: grid;
  grid-template-columns: 46px 1fr 1fr;
  align-items: center;
  height: 42px;
  padding: 0 6px;
  font-variant-numeric: tabular-nums;
  font-size: 14px;

  .idx {
    font-weight: 600;
    font-size: 12px;
    color: ${({ theme }) => theme.colors.accentSoft};
  }
  .lapval {
    color: ${({ theme }) => theme.colors.text};
  }
  .totval {
    text-align: right;
    font-size: 13px;
    color: ${({ theme }) => theme.colors.textDim};
  }
  .hdr {
    font-size: 10px;
    letter-spacing: 1px;
    text-transform: uppercase;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.textDim};
  }

  ${({ theme }) => theme.mixins.lapRow}
  ${({ theme, $highlight }) => $highlight === "best" && theme.mixins.lapRowBest}
  ${({ theme, $highlight }) =>
    $highlight === "worst" && theme.mixins.lapRowWorst}
`;

const EmptyState = styled.div`
  text-align: center;
  font-size: 13px;
  padding: 24px 0;
  letter-spacing: 1px;

  ${({ theme }) => theme.mixins.emptyLaps}
`;

export function LapsList({ kbOpen }: { kbOpen: boolean }) {
  const laps = useAppSelector((state) => state.stopwatch.laps);

  const { bestIndex, worstIndex } = useMemo(
    () => findBestAndWorstLapIndices(laps),
    [laps],
  );

  const reversedLaps = useMemo(
    () => laps.map((lap, originalIndex) => ({ lap, originalIndex })).reverse(),
    [laps],
  );

  return (
    <LapsContainer $kbOpen={kbOpen} aria-label="Список катов">
      {laps.length === 0 ? (
        <EmptyState>НЕТ КАТОВ</EmptyState>
      ) : (
        <>
          <LapRow as="div">
            <div className="hdr">№</div>
            <div className="hdr">КАТ</div>
            <div className="hdr" style={{ textAlign: "right" }}>
              ОБЩЕЕ
            </div>
          </LapRow>

          {reversedLaps.map(({ lap, originalIndex }) => {
            const highlight =
              originalIndex === bestIndex
                ? "best"
                : originalIndex === worstIndex
                  ? "worst"
                  : undefined;

            return (
              <LapRow key={originalIndex} $highlight={highlight}>
                <div className="idx">
                  {String(originalIndex + 1).padStart(2, "0")}
                </div>
                <div className="lapval">{formatTime(lap.time, false)}</div>
                <div className="totval">{formatTime(lap.total, true)}</div>
              </LapRow>
            );
          })}
        </>
      )}
    </LapsContainer>
  );
}

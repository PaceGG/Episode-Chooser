// src/components/display/TimeAdjustPanel.tsx
"use client";

import React from "react";
import styled from "styled-components";
import { useTimeAdjuster } from "@/hooks/useTimeAdjuster";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  MinusIcon,
  PlusIcon,
} from "../ui/Icons";
import { SessionChip } from "./SessionChip";

const PanelContainer = styled.div<{ $kbOpen: boolean }>`
  margin-top: ${({ $kbOpen }) => ($kbOpen ? "10px" : "22px")};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  width: 100%;
  max-width: 360px;
`;

const AdjustRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
`;

const AdjustButton = styled.button`
  width: 52px;
  height: 52px;
  flex: 0 0 52px;
  border-radius: ${({ theme }) => theme.shape.roundBtnRadius};
  border: 1px solid transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-family: inherit;
  transition:
    transform 0.1s ease,
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &:active {
    transform: scale(0.92);
  }

  svg {
    width: 22px;
    height: 22px;
  }

  ${({ theme }) => theme.mixins.adjButton}
`;

const InputWrap = styled.div`
  flex: 1;
`;

const MinutesInput = styled.input`
  width: 100%;
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.shape.inputRadius};
  padding: 14px;
  font-size: 22px;
  font-family: inherit;
  text-align: center;
  font-variant-numeric: tabular-nums;
  font-weight: 400;
  outline: none;
  transition:
    border-color 0.2s ease,
    background 0.2s ease,
    box-shadow 0.2s ease;

  ${({ theme }) => theme.mixins.adjInput}
`;

export function TimeAdjustPanel({ kbOpen }: { kbOpen: boolean }) {
  const {
    adjustInput,
    handleInputChange,
    handleMinus,
    handlePlus,
    handleRoundDown,
    handleRoundUp,
  } = useTimeAdjuster();

  return (
    <PanelContainer $kbOpen={kbOpen}>
      <SessionChip />

      <AdjustRow>
        <AdjustButton
          type="button"
          onClick={handleRoundDown}
          title="Округлить вниз"
        >
          <ChevronDownIcon />
        </AdjustButton>

        <AdjustButton type="button" onClick={handleMinus} title="Минус">
          <MinusIcon />
        </AdjustButton>

        <InputWrap>
          <MinutesInput
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            aria-label="Минуты корректировки"
            value={adjustInput}
            onChange={(e) => handleInputChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                e.currentTarget.blur();
              }
            }}
          />
        </InputWrap>

        <AdjustButton type="button" onClick={handlePlus} title="Плюс">
          <PlusIcon />
        </AdjustButton>

        <AdjustButton
          type="button"
          onClick={handleRoundUp}
          title="Округлить вверх"
        >
          <ChevronUpIcon />
        </AdjustButton>
      </AdjustRow>
    </PanelContainer>
  );
}

// src/components/controls/ControlsBar.tsx
"use client";

import React from "react";
import styled from "styled-components";
import { useStopwatchControls } from "@/hooks/useStopwatchControls";
import { LapIcon, PauseIcon, PlayIcon, TrashIcon } from "../ui/Icons";

const ControlsFooter = styled.footer`
  position: relative;
  z-index: 1;
  padding: 16px 24px calc(20px + env(safe-area-inset-bottom));
  display: flex;
  gap: 18px;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`;

const RoundButton = styled.button<{
  $variant?: "default" | "primary" | "danger";
}>`
  width: ${({ $variant }) => ($variant === "primary" ? "96px" : "68px")};
  height: ${({ $variant }) => ($variant === "primary" ? "96px" : "68px")};
  border-radius: ${({ theme }) => theme.shape.roundBtnRadius};
  border: 1px solid transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    transform 0.1s ease,
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    opacity 0.15s ease;

  &:active:not(:disabled) {
    transform: scale(0.94);
  }
  &:disabled {
    opacity: 0.3;
    cursor: default;
  }

  svg {
    width: ${({ $variant }) => ($variant === "primary" ? "50px" : "30px")};
    height: ${({ $variant }) => ($variant === "primary" ? "50px" : "30px")};
  }

  @media (max-height: 640px) {
    width: ${({ $variant }) => ($variant === "primary" ? "84px" : "60px")};
    height: ${({ $variant }) => ($variant === "primary" ? "84px" : "60px")};
    svg {
      width: ${({ $variant }) => ($variant === "primary" ? "45px" : "30px")};
      height: ${({ $variant }) => ($variant === "primary" ? "45px" : "30px")};
    }
  }

  ${({ theme }) => theme.mixins.roundButton}
  ${({ theme, $variant }) =>
    $variant === "primary" && theme.mixins.roundButtonPrimary}
  ${({ theme, $variant }) =>
    $variant === "danger" && theme.mixins.roundButtonDanger}
`;

export function ControlsBar() {
  const {
    running,
    isResetDisabled,
    isLapDisabled,
    handleStartPause,
    handleLap,
    handleReset,
  } = useStopwatchControls();

  return (
    <ControlsFooter>
      <RoundButton
        type="button"
        $variant="danger"
        disabled={isResetDisabled}
        onClick={handleReset}
        title="Сброс"
        aria-label="Сброс"
      >
        <TrashIcon />
      </RoundButton>

      <RoundButton
        type="button"
        $variant="primary"
        onClick={handleStartPause}
        title={running ? "Пауза" : "Старт"}
        aria-label={running ? "Пауза" : "Старт"}
      >
        {running ? <PauseIcon /> : <PlayIcon />}
      </RoundButton>

      <RoundButton
        type="button"
        disabled={isLapDisabled}
        onClick={handleLap}
        title="Кат"
        aria-label="Кат"
      >
        <LapIcon />
      </RoundButton>
    </ControlsFooter>
  );
}

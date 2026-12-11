// src/components/layout/TopBar.tsx
"use client";

import React, { useCallback } from "react";
import styled from "styled-components";
import { APP_VERSION } from "@/core/constants/stopwatch.constants";
import { useLongPress } from "@/hooks/useLongPress";
import { useAppDispatch } from "@/store";
import { openThemeModal } from "@/store/slices/ui.slice";
import {
  copyExportJsonToClipboard,
  triggerToast,
} from "@/store/thunks/stopwatch.thunks";
import { CopyIcon, InstallIcon, ThemeIcon } from "../ui/Icons";

const HeaderBar = styled.header`
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 12px 16px 0;
  padding-top: calc(12px + env(safe-area-inset-top));
  flex-shrink: 0;
`;

const IconButton = styled.button`
  width: 48px;
  height: 48px;
  border-radius: ${({ theme }) => theme.shape.iconBtnRadius};
  border: 1px solid transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    transform 0.1s ease,
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &:active {
    transform: scale(0.94);
  }

  svg {
    width: 20px;
    height: 20px;
  }

  ${({ theme }) => theme.mixins.iconButton}
`;

interface TopBarProps {
  canInstall: boolean;
  onInstallClick: () => void;
}

export function TopBar({ canInstall, onInstallClick }: TopBarProps) {
  const dispatch = useAppDispatch();

  const handleCopy = useCallback(() => {
    dispatch(copyExportJsonToClipboard());
  }, [dispatch]);

  const handleVersionToast = useCallback(() => {
    dispatch(triggerToast(`Версия ${APP_VERSION}`));
  }, [dispatch]);

  const copyBind = useLongPress({
    onClick: handleCopy,
    onLongPress: handleVersionToast,
  });

  return (
    <HeaderBar>
      {canInstall && (
        <IconButton
          type="button"
          onClick={onInstallClick}
          title="Установить приложение"
          aria-label="Установить приложение"
        >
          <InstallIcon />
        </IconButton>
      )}

      <IconButton
        type="button"
        onClick={() => dispatch(openThemeModal())}
        title="Выбрать тему"
        aria-label="Выбрать тему"
      >
        <ThemeIcon />
      </IconButton>

      <IconButton
        type="button"
        title="Копировать JSON"
        aria-label="Копировать JSON"
        {...copyBind}
      >
        <CopyIcon />
      </IconButton>
    </HeaderBar>
  );
}

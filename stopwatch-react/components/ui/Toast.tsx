// src/components/ui/Toast.tsx
"use client";

import React from "react";
import styled from "styled-components";
import { useAppSelector } from "@/store";

const ToastBanner = styled.div<{ $visible: boolean }>`
  position: fixed;
  bottom: calc(120px + env(safe-area-inset-bottom));
  left: 50%;
  transform: translateX(-50%)
    translateY(${({ $visible }) => ($visible ? "0" : "20px")});
  padding: 12px 22px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 600;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  pointer-events: none;
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
  z-index: 100;
  width: max-content;
  max-width: 94vw;
  white-space: normal;
  text-align: center;

  ${({ theme }) => theme.mixins.toast}

  &::before {
    content: "${({ theme }) => theme.typography.toastPrefix}";
  }
  &::after {
    content: "${({ theme }) => theme.typography.toastSuffix}";
    font-size: 0.78em;
    opacity: 0.8;
  }
`;

export function Toast() {
  const toast = useAppSelector((state) => state.ui.toast);

  return (
    <ToastBanner $visible={toast !== null} role="status" aria-live="polite">
      {toast?.message ?? ""}
    </ToastBanner>
  );
}

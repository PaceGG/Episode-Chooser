// src/components/modals/ModalBase.tsx
"use client";

import React from "react";
import styled from "styled-components";

const Backdrop = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
  pointer-events: ${({ $isOpen }) => ($isOpen ? "auto" : "none")};
  transition: opacity 0.2s ease;
  z-index: 200;

  ${({ theme }) => theme.mixins.modalBackdrop}
`;

const ModalCard = styled.div`
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.shape.modalRadius};
  padding: 28px 24px;
  width: 100%;
  max-width: 340px;

  h3 {
    margin: 0 0 6px;
    font-size: 18px;
    font-weight: 600;
  }

  p {
    margin: 0 0 20px;
    font-size: 13px;
    color: ${({ theme }) => theme.colors.textDim};
  }

  ${({ theme }) => theme.mixins.modalContainer}
  max-height: 100%;
  overflow-y: auto;
`;

export const ModalActions = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 20px;
`;

export const ModalButton = styled.button<{ $variant: "cancel" | "save" }>`
  flex: 1;
  &:disabled {
    opacity: 0.45;
    cursor: default;
  }
  padding: 14px 0;
  font-size: 15px;
  font-weight: 600;
  border-radius: ${({ theme }) => theme.shape.inputRadius};
  border: 1px solid transparent;
  cursor: pointer;
  font-family: inherit;
  transition:
    transform 0.1s ease,
    background 0.2s ease,
    box-shadow 0.2s ease;

  &:active {
    transform: scale(0.97);
  }

  ${({ theme, $variant }) =>
    $variant === "cancel"
      ? theme.mixins.modalCancelBtn
      : theme.mixins.modalSaveBtn}
`;

interface ModalBaseProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function ModalBase({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
}: ModalBaseProps) {
  return (
    <Backdrop
      inert={!isOpen}
      $isOpen={isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <ModalCard role="dialog" aria-modal="true" aria-label={title}>
        <h3>{title}</h3>
        <p>{subtitle}</p>
        {children}
      </ModalCard>
    </Backdrop>
  );
}

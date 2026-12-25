// src/components/modals/ModalBase.tsx
"use client";

import React, { useRef, useEffect } from "react";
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
  &:focus {
    outline: none;
  }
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
  const backdrop = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = backdrop.current;
    if (!isOpen || !node) return;
    const last = document.activeElement;
    const viewport = window.visualViewport;
    function resize() {
      if (!node || !viewport) return;
      node.style.height = viewport.height + "px";
      node.style.top = viewport.offsetTop + "px";
    }
    resize();
    viewport?.addEventListener("resize", resize);
    viewport?.addEventListener("scroll", resize);
    node
      .querySelector<HTMLElement>("[role=dialog]")
      ?.focus({ preventScroll: true });
    return () => {
      viewport?.removeEventListener("resize", resize);
      viewport?.removeEventListener("scroll", resize);
      if (last instanceof HTMLElement && last.isConnected)
        last.focus({ preventScroll: true });
    };
  }, [isOpen]);
  return (
    <Backdrop
      ref={backdrop}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const controls = event.currentTarget.querySelectorAll<HTMLElement>(
          'button:enabled,input:enabled,[tabindex="0"]',
        );
        const first = controls[0],
          end = controls[controls.length - 1];
        if (
          event.shiftKey &&
          (event.target === first ||
            event.target === event.currentTarget.firstElementChild)
        ) {
          event.preventDefault();
          end?.focus();
        } else if (!event.shiftKey && event.target === end) {
          event.preventDefault();
          first?.focus();
        }
      }}
      inert={!isOpen}
      $isOpen={isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <ModalCard
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <h3>{title}</h3>
        <p>{subtitle}</p>
        {children}
      </ModalCard>
    </Backdrop>
  );
}

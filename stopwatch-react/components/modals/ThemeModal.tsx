// src/components/modals/ThemeModal.tsx
"use client";

import React from "react";
import styled from "styled-components";
import { useAppDispatch, useAppSelector } from "@/store";
import { closeThemeModal, setTheme } from "@/store/slices/ui.slice";
import { THEMES_LIST } from "@/styles/themes";
import { CheckIcon } from "../ui/Icons";
import { ModalActions, ModalBase, ModalButton } from "./ModalBase";

const ThemeList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ThemeOptionCard = styled.button<{ $active: boolean }>`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 14px;
  border-radius: ${({ theme }) => theme.shape.inputRadius};
  border: 1px solid transparent;
  text-align: left;
  cursor: pointer;
  font-family: inherit;
  transition:
    transform 0.1s ease,
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &:active {
    transform: scale(0.98);
  }

  ${({ theme }) => theme.mixins.themeOption}
  ${({ theme, $active }) => $active && theme.mixins.themeOptionActive}
`;

const Swatch = styled.span<{ $bg: string }>`
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ $bg }) => $bg};

  ${({ theme }) => theme.mixins.themeSwatch}
`;

const SwatchDot = styled.span<{ $accent: string }>`
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: ${({ $accent }) => $accent};
`;

const Info = styled.span`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const Name = styled.span`
  font-size: 15px;
  font-weight: 600;
`;

const Desc = styled.span`
  font-size: 12px;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors.textDim};
`;

const CheckWrapper = styled.span<{ $active: boolean }>`
  width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  color: ${({ theme }) => theme.colors.accentSoft};
  transition: opacity 0.2s ease;

  svg {
    width: 18px;
    height: 18px;
  }
`;

export function ThemeModal() {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.isThemeModalOpen);
  const activeTheme = useAppSelector((state) => state.ui.activeTheme);

  const handleClose = () => dispatch(closeThemeModal());

  return (
    <ModalBase
      isOpen={isOpen}
      onClose={handleClose}
      title="Тема оформления"
      subtitle="Выберите визуальный стиль интерфейса"
    >
      <ThemeList>
        {THEMES_LIST.map(({ meta }) => {
          const isActive = meta.id === activeTheme;
          return (
            <ThemeOptionCard
              key={meta.id}
              type="button"
              $active={isActive}
              onClick={() => dispatch(setTheme(meta.id))}
            >
              <Swatch $bg={meta.previewBg}>
                <SwatchDot $accent={meta.previewAccent} />
              </Swatch>
              <Info>
                <Name>{meta.name}</Name>
                <Desc>{meta.desc}</Desc>
              </Info>
              <CheckWrapper $active={isActive} aria-hidden="true">
                <CheckIcon />
              </CheckWrapper>
            </ThemeOptionCard>
          );
        })}
      </ThemeList>

      <ModalActions>
        <ModalButton type="button" $variant="save" onClick={handleClose}>
          Готово
        </ModalButton>
      </ModalActions>
    </ModalBase>
  );
}

import styled from "styled-components";
import type { PanelContainerProps } from "./types";

export const AdjustWrap = styled.div`
  display: contents;
`;

export const PanelContainer = styled.div<PanelContainerProps>`
  margin-top: ${({ $kbOpen }) => ($kbOpen ? "10px" : "22px")};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  width: 100%;
  max-width: 360px;
`;

export const AdjustRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
`;

export const AdjustButton = styled.button`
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

export const InputWrap = styled.div`
  flex: 1;
`;

export const MinutesInput = styled.input`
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

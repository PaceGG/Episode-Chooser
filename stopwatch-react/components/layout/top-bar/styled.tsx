import styled from "styled-components";

export const HeaderBar = styled.header`
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 12px 16px 0;
  padding-top: calc(12px + env(safe-area-inset-top));
  flex-shrink: 0;
`;

export const IconButton = styled.button`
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

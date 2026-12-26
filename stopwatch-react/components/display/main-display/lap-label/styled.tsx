import styled from "styled-components";
import type { VisibilityProps } from "./types";

export const LapLabelText = styled.div<VisibilityProps>`
  font-size: 14px;
  letter-spacing: ${({ theme }) => theme.typography.labelLetterSpacing};
  text-transform: uppercase;
  margin-bottom: 6px;
  font-weight: 600;
  min-height: 18px;

  ${({ theme }) => theme.mixins.lapLabel}

  &::before {
    content: "${({ theme, $visible }) =>
      $visible ? theme.typography.labelPrefix : ""}";
  }
  &::after {
    content: "${({ theme, $visible }) =>
      $visible ? theme.typography.labelSuffix : ""}";
    font-size: 0.72em;
    opacity: 0.85;
  }
`;

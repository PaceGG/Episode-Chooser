import styled from "styled-components";
import type { VisibilityProps } from "./types";

export const TotalTimeText = styled.div<VisibilityProps>`
  margin-top: 14px;
  font-size: clamp(18px, 5vw, 24px);
  font-variant-numeric: tabular-nums;
  text-align: center;
  min-height: 1.2em;
  white-space: nowrap;

  ${({ theme }) => theme.mixins.totalTime}

  &::before {
    content: "${({ theme, $visible }) =>
      $visible ? theme.typography.totalPrefix : ""}";
    font-size: 0.75em;
    opacity: 0.85;
  }
  &::after {
    content: "${({ theme, $visible }) =>
      $visible ? theme.typography.totalSuffix : ""}";
    font-size: 0.75em;
    opacity: 0.85;
  }
`;

import styled from "styled-components";
import type { LapTimeProps } from "./types";

export const LapTimeText = styled.div<LapTimeProps>`
  font-size: ${({ $kbOpen }) =>
    $kbOpen ? "clamp(40px, 14vw, 64px)" : "clamp(56px, 20vw, 96px)"};
  font-weight: 400;
  font-variant-numeric: tabular-nums;
  letter-spacing: -2px;
  line-height: 1;
  text-align: center;
  white-space: nowrap;
  transition:
    color 0.2s ease,
    text-shadow 0.2s ease;

  @media (max-height: 640px) {
    font-size: clamp(44px, 16vw, 72px);
  }

  ${({ theme }) => theme.mixins.lapTime}
  ${({ theme, $paused }) => $paused && theme.mixins.lapTimePaused}
`;

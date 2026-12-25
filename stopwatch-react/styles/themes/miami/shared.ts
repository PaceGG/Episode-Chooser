import { keyframes } from "styled-components";
export const siren = keyframes`
0%,
  100% {
    background-position: 0% 50%;
    box-shadow:
      0 0 18px rgba(255, 62, 94, 0.45),
      0 0 22px rgba(56, 130, 255, 0.16);
  }
50% {
    background-position: 100% 50%;
    box-shadow:
      0 0 14px rgba(255, 62, 94, 0.2),
      0 0 24px rgba(56, 130, 255, 0.46);
  }
`;

import { css } from "styled-components";
export const BASE_FONT =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
export const PCB_PATTERN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cg fill='none' stroke-width='1'%3E%3Cpath d='M0 60H120M60 0V120' stroke='%2300f0ff' stroke-opacity='0.04'/%3E%3Cpath d='M0 20H32L48 36H84L100 20H120' stroke='%23fcee0a' stroke-opacity='0.14'/%3E%3Ccircle cx='32' cy='20' r='2.5' fill='%2307080c' stroke='%23fcee0a' stroke-opacity='0.3'/%3E%3Ccircle cx='84' cy='36' r='2.5' fill='%2307080c' stroke='%23fcee0a' stroke-opacity='0.3'/%3E%3Cpath d='M0 92H24L44 72H76L92 88H120' stroke='%2300f0ff' stroke-opacity='0.16'/%3E%3Ccircle cx='44' cy='72' r='3' fill='%2307080c' stroke='%2300f0ff' stroke-opacity='0.34'/%3E%3Ccircle cx='92' cy='88' r='2' fill='%2300f0ff' stroke-opacity='0.32'/%3E%3Cpath d='M18 0V45L30 57V120' stroke='%2300f0ff' stroke-opacity='0.09'/%3E%3Cpath d='M104 0V52L88 68V120' stroke='%23fcee0a' stroke-opacity='0.09'/%3E%3Crect x='54' y='48' width='12' height='12' stroke='%23fcee0a' stroke-opacity='0.16'/%3E%3Ccircle cx='60' cy='54' r='2' fill='%2300f0ff' stroke-opacity='0.28'/%3E%3C/g%3E%3C/svg%3E")`;
export const chamfCut = (size: number) => css`
  clip-path: polygon(
    ${size}px 0,
    100% 0,
    100% calc(100% - ${size}px),
    calc(100% - ${size}px) 100%,
    0 100%,
    0 ${size}px
  );
`;

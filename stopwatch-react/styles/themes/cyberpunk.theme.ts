// src/styles/themes/cyberpunk.theme.ts
import { css } from "styled-components";
import { AppTheme } from "@/core/types/theme.types";

const BASE_FONT =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

const PCB_PATTERN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cg fill='none' stroke-width='1'%3E%3Cpath d='M0 60H120M60 0V120' stroke='%2300f0ff' stroke-opacity='0.04'/%3E%3Cpath d='M0 20H32L48 36H84L100 20H120' stroke='%23fcee0a' stroke-opacity='0.14'/%3E%3Ccircle cx='32' cy='20' r='2.5' fill='%2307080c' stroke='%23fcee0a' stroke-opacity='0.3'/%3E%3Ccircle cx='84' cy='36' r='2.5' fill='%2307080c' stroke='%23fcee0a' stroke-opacity='0.3'/%3E%3Cpath d='M0 92H24L44 72H76L92 88H120' stroke='%2300f0ff' stroke-opacity='0.16'/%3E%3Ccircle cx='44' cy='72' r='3' fill='%2307080c' stroke='%2300f0ff' stroke-opacity='0.34'/%3E%3Ccircle cx='92' cy='88' r='2' fill='%2300f0ff' stroke-opacity='0.32'/%3E%3Cpath d='M18 0V45L30 57V120' stroke='%2300f0ff' stroke-opacity='0.09'/%3E%3Cpath d='M104 0V52L88 68V120' stroke='%23fcee0a' stroke-opacity='0.09'/%3E%3Crect x='54' y='48' width='12' height='12' stroke='%23fcee0a' stroke-opacity='0.16'/%3E%3Ccircle cx='60' cy='54' r='2' fill='%2300f0ff' stroke-opacity='0.28'/%3E%3C/g%3E%3C/svg%3E")`;

const chamfCut = (size: number) => css`
  clip-path: polygon(
    ${size}px 0,
    100% 0,
    100% calc(100% - ${size}px),
    calc(100% - ${size}px) 100%,
    0 100%,
    0 ${size}px
  );
`;

export const cyberpunkTheme: AppTheme = {
  meta: {
    id: "cyberpunk",
    name: "Киберпанк",
    desc: "Неон, печатные платы и футуристический HUD",
    themeColor: "#050609",
    previewBg: "linear-gradient(135deg, #050609 0%, #10252b 45%, #fcee0a 100%)",
    previewAccent: "#00f0ff",
  },
  colors: {
    bg: "#07080c",
    surface: "#0d1017",
    surface2: "#131824",
    accent: "#fcee0a",
    accentSoft: "#00f0ff",
    text: "#f4f6f8",
    textDim: "#79899e",
    danger: "#ff003c",
    border: "#1e293b",
    bestLap: "#00f0ff",
    worstLap: "#ff003c",
    emptyText: "rgba(0, 240, 255, 0.45)",
  },
  typography: {
    fontFamily: BASE_FONT,
    monoFontFamily:
      'ui-monospace, "Cascadia Code", "JetBrains Mono", monospace',
    labelLetterSpacing: "0.14em",
    labelPrefix: "// ",
    labelSuffix: " [SYNC]",
    totalPrefix: "TOT ▸ ",
    totalSuffix: " ◂",
    toastPrefix: "⚡ ",
    toastSuffix: " // OK",
  },
  shape: {
    modalRadius: "0px",
    inputRadius: "0px",
    chipRadius: "0px",
    iconBtnRadius: "0px",
    roundBtnRadius: "0px",
  },
  mixins: {
    bodyBase: css`
      background-color: #07080c;
      background-image:
        radial-gradient(
          circle at 50% 0%,
          rgba(0, 240, 255, 0.08) 0%,
          transparent 55%
        ),
        radial-gradient(
          circle at 85% 90%,
          rgba(252, 238, 10, 0.06) 0%,
          transparent 45%
        ),
        ${PCB_PATTERN};
      background-size:
        100% 100%,
        100% 100%,
        120px 120px;
      color: #f4f6f8;
    `,
    bodyBefore: css`
      content: "";
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 9998;
      background:
        repeating-linear-gradient(
          0deg,
          rgba(0, 240, 255, 0.025) 0px,
          rgba(0, 240, 255, 0.025) 1px,
          transparent 1px,
          transparent 3px
        ),
        radial-gradient(
          circle at center,
          transparent 62%,
          rgba(0, 0, 0, 0.55) 100%
        );
    `,
    bodyAfter: css`
      content: "SYS.HUD // NC-2077 // PCB_BUS:ONLINE";
      position: fixed;
      inset: 8px;
      pointer-events: none;
      z-index: 9999;
      font-family: ui-monospace, "Cascadia Code", "JetBrains Mono", monospace;
      font-size: 9px;
      letter-spacing: 0.16em;
      color: rgba(0, 240, 255, 0.42);
      text-shadow: 0 0 6px rgba(0, 240, 255, 0.35);
      display: flex;
      align-items: flex-end;
      justify-content: flex-end;
      padding: 4px 8px;
      background:
        linear-gradient(to right, #fcee0a 14px, transparent 14px) 0 0 / 24px 2px
          no-repeat,
        linear-gradient(to bottom, #fcee0a 14px, transparent 14px) 0 0 / 2px
          24px no-repeat,
        linear-gradient(to left, #00f0ff 14px, transparent 14px) 100% 0 / 24px
          2px no-repeat,
        linear-gradient(to bottom, #00f0ff 14px, transparent 14px) 100% 0 / 2px
          24px no-repeat,
        linear-gradient(to right, #00f0ff 14px, transparent 14px) 0 100% / 24px
          2px no-repeat,
        linear-gradient(to top, #00f0ff 14px, transparent 14px) 0 100% / 2px
          24px no-repeat,
        linear-gradient(to left, #fcee0a 14px, transparent 14px) 100% 100% /
          24px 2px no-repeat,
        linear-gradient(to top, #fcee0a 14px, transparent 14px) 100% 100% / 2px
          24px no-repeat;
    `,
    iconButton: css`
      position: relative;
      background: linear-gradient(135deg, #161d2b 0%, #0d111a 100%);
      border-color: rgba(0, 240, 255, 0.35);
      color: #00f0ff;
      ${chamfCut(7)}
      box-shadow: inset 0 0 10px rgba(0, 240, 255, 0.08);
      &::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        width: 9px;
        height: 9px;
        background: linear-gradient(135deg, #fcee0a 50%, transparent 50%);
        pointer-events: none;
      }
      &::after {
        content: "";
        position: absolute;
        bottom: 2px;
        right: 6px;
        width: 6px;
        height: 2px;
        background: #00f0ff;
        box-shadow: 0 0 6px #00f0ff;
        pointer-events: none;
      }
      &:active {
        background: rgba(252, 238, 10, 0.16);
        border-color: #fcee0a;
        color: #fcee0a;
        box-shadow: 0 0 14px rgba(252, 238, 10, 0.35);
      }
    `,
    lapLabel: css`
      color: #fcee0a;
      text-shadow: 0 0 10px rgba(252, 238, 10, 0.35);
    `,
    lapTime: css`
      position: relative;
      color: #f4f6f8;
      text-shadow:
        0 0 14px rgba(0, 240, 255, 0.55),
        0 0 32px rgba(0, 240, 255, 0.2);
      &::after {
        content: "";
        position: absolute;
        left: 8%;
        right: 8%;
        bottom: -6px;
        height: 4px;
        pointer-events: none;
        background:
          radial-gradient(circle at 4px 2px, #fcee0a 2px, transparent 2.5px),
          radial-gradient(
            circle at calc(100% - 4px) 2px,
            #00f0ff 2px,
            transparent 2.5px
          ),
          linear-gradient(90deg, #fcee0a 0%, #00f0ff 50%, #fcee0a 100%);
        background-size:
          100% 4px,
          100% 4px,
          calc(100% - 14px) 1px;
        background-position: center;
        background-repeat: no-repeat;
        opacity: 0.75;
      }
    `,
    lapTimePaused: css`
      color: #79899e;
      text-shadow: 0 0 8px rgba(252, 238, 10, 0.22);
      &::after {
        opacity: 0.3;
        filter: grayscale(0.6);
      }
    `,
    totalTime: css`
      color: #00f0ff;
      letter-spacing: 0.08em;
      text-shadow: 0 0 8px rgba(0, 240, 255, 0.3);
    `,
    sessionChip: css`
      background-color: #0d1017;
      background-image:
        linear-gradient(
          90deg,
          rgba(252, 238, 10, 0.06) 0%,
          transparent 30%,
          rgba(0, 240, 255, 0.06) 100%
        ),
        ${PCB_PATTERN};
      background-size:
        100% 100%,
        90px 90px;
      border-color: rgba(0, 240, 255, 0.35);
      color: #79899e;
      ${chamfCut(10)}
      box-shadow: inset 0 0 14px rgba(0, 240, 255, 0.08), 0 4px 16px rgba(0, 0, 0, 0.55);
    `,
    sessionChipProgress: css`
      background: linear-gradient(
        90deg,
        rgba(252, 238, 10, 0.38),
        rgba(0, 240, 255, 0.45)
      );
      box-shadow: 0 0 14px rgba(0, 240, 255, 0.3);
    `,
    sessionChipOvertimeProgress: css`
      background: linear-gradient(
        90deg,
        rgba(255, 0, 60, 0.5),
        rgba(252, 238, 10, 0.35)
      );
      box-shadow: 0 0 16px rgba(255, 0, 60, 0.4);
    `,
    sessionChipOverlay: css`
      content: "";
      position: absolute;
      top: 0;
      right: 0;
      width: 28px;
      height: 100%;
      pointer-events: none;
      background:
        linear-gradient(135deg, transparent 50%, rgba(252, 238, 10, 0.55) 50%)
          100% 100% / 10px 10px no-repeat,
        radial-gradient(circle, #00f0ff 1.5px, transparent 2px) calc(100% - 6px)
          6px / 6px 6px no-repeat;
    `,
    sessionChipValue: css`
      color: #fcee0a;
      text-shadow: 0 0 8px rgba(252, 238, 10, 0.35);
      &[data-overtime="true"] {
        color: #ff003c;
        text-shadow: 0 0 10px rgba(255, 0, 60, 0.4);
      }
    `,
    adjButton: css`
      position: relative;
      background: linear-gradient(180deg, #161d2c 0%, #0d111a 100%);
      border-color: rgba(252, 238, 10, 0.4);
      color: #fcee0a;
      ${chamfCut(6)}
      &::after {
        content: "";
        position: absolute;
        bottom: 0;
        left: 20%;
        right: 20%;
        height: 2px;
        background: #00f0ff;
        opacity: 0.7;
      }
      &:active {
        background: #fcee0a;
        color: #07080c;
        box-shadow: 0 0 14px rgba(252, 238, 10, 0.35);
      }
    `,
    adjInput: css`
      background: #06080c;
      border-color: rgba(0, 240, 255, 0.35);
      color: #00f0ff;
      text-shadow: 0 0 6px rgba(0, 240, 255, 0.3);
      ${chamfCut(5)}
      &:focus {
        border-color: #fcee0a;
        color: #fcee0a;
        box-shadow: 0 0 12px rgba(252, 238, 10, 0.35);
      }
    `,
    lapsScrollbar: css`
      scrollbar-color: #00f0ff rgba(13, 16, 23, 0.8);
      &::-webkit-scrollbar-thumb {
        background: linear-gradient(180deg, #fcee0a, #00f0ff);
        border-radius: 0;
      }
    `,
    lapRow: css`
      position: relative;
      border-bottom: 1px solid rgba(0, 240, 255, 0.14);
      background: linear-gradient(
        90deg,
        rgba(0, 240, 255, 0.03) 0%,
        transparent 65%
      );
      padding-left: 14px;
      &::before {
        content: "";
        position: absolute;
        left: 2px;
        top: 50%;
        transform: translateY(-50%);
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #07080c;
        border: 1.5px solid #00f0ff;
        box-shadow: 0 0 6px rgba(0, 240, 255, 0.35);
      }
      &::after {
        content: "";
        position: absolute;
        right: 4px;
        bottom: -1px;
        width: 48px;
        height: 5px;
        background:
          linear-gradient(
              135deg,
              transparent 4px,
              #fcee0a 4px,
              #fcee0a 5px,
              transparent 5px
            )
            0 0 / 8px 5px no-repeat,
          linear-gradient(90deg, #fcee0a, #00f0ff) 7px 0 / 36px 1px no-repeat,
          radial-gradient(circle, #00f0ff 1.8px, transparent 2.2px) 100% 0 / 5px
            5px no-repeat;
        opacity: 0.7;
      }
    `,
    lapRowBest: css`
      background: linear-gradient(
        90deg,
        rgba(0, 240, 255, 0.12) 0%,
        transparent 80%
      );
      &::before {
        background: #00f0ff;
        border-color: #ffffff;
        box-shadow: 0 0 10px #00f0ff;
      }
      .lapval {
        color: #00f0ff;
        text-shadow: 0 0 10px rgba(0, 240, 255, 0.35);
      }
    `,
    lapRowWorst: css`
      background: linear-gradient(
        90deg,
        rgba(255, 0, 60, 0.12) 0%,
        transparent 80%
      );
      &::before {
        background: #ff003c;
        border-color: #fcee0a;
        box-shadow: 0 0 10px rgba(255, 0, 60, 0.4);
      }
      .lapval {
        color: #ff003c;
        text-shadow: 0 0 10px rgba(255, 0, 60, 0.4);
      }
    `,
    emptyLaps: css`
      color: rgba(0, 240, 255, 0.45);
      &::before {
        content: "[ NO_TELEMETRY_DATA ]";
        display: block;
        font-size: 0.78em;
        color: #fcee0a;
        opacity: 0.75;
        margin-bottom: 4px;
      }
      &::after {
        content: "";
        display: block;
        width: 90px;
        height: 2px;
        margin: 8px auto 0;
        background: linear-gradient(
          90deg,
          transparent,
          #00f0ff,
          #fcee0a,
          transparent
        );
      }
    `,
    roundButton: css`
      position: relative;
      background: linear-gradient(145deg, #161d2c 0%, #0c1018 100%);
      color: #00f0ff;
      border: 1px solid rgba(0, 240, 255, 0.45);
      clip-path: polygon(
        14px 0,
        calc(100% - 14px) 0,
        100% 14px,
        100% calc(100% - 14px),
        calc(100% - 14px) 100%,
        14px 100%,
        0 calc(100% - 14px),
        0 14px
      );
      box-shadow:
        inset 0 0 14px rgba(0, 240, 255, 0.12),
        0 0 14px rgba(0, 240, 255, 0.14);
      &::before {
        content: "";
        position: absolute;
        inset: 4px;
        border: 1px solid rgba(0, 240, 255, 0.22);
        clip-path: polygon(
          11px 0,
          calc(100% - 11px) 0,
          100% 11px,
          100% calc(100% - 11px),
          calc(100% - 11px) 100%,
          11px 100%,
          0 calc(100% - 11px),
          0 11px
        );
      }
      &::after {
        content: "";
        position: absolute;
        bottom: 3px;
        left: 50%;
        transform: translateX(-50%);
        width: 22px;
        height: 2px;
        background: #00f0ff;
        box-shadow: 0 0 6px #00f0ff;
      }
    `,
    roundButtonPrimary: css`
      background: linear-gradient(145deg, #fcee0a 0%, #e5d200 100%);
      color: #07080c;
      border-color: #ffffff;
      box-shadow:
        0 0 22px rgba(252, 238, 10, 0.35),
        inset 0 0 10px rgba(255, 255, 255, 0.45);
      &::before {
        border-color: rgba(7, 8, 12, 0.35);
      }
      &::after {
        background: #07080c;
        box-shadow: none;
      }
      &:active:not(:disabled) {
        background: #00f0ff;
        color: #07080c;
        box-shadow: 0 0 26px rgba(0, 240, 255, 0.35);
      }
    `,
    roundButtonDanger: css`
      color: #ff003c;
      background: rgba(255, 0, 60, 0.08);
      border-color: rgba(255, 0, 60, 0.55);
      box-shadow: inset 0 0 12px rgba(255, 0, 60, 0.14);
      &::before {
        border-color: rgba(255, 0, 60, 0.25);
      }
      &::after {
        background: #ff003c;
        box-shadow: 0 0 6px #ff003c;
      }
      &:active:not(:disabled) {
        background: rgba(255, 0, 60, 0.24);
        box-shadow: 0 0 18px rgba(255, 0, 60, 0.4);
      }
    `,
    toast: css`
      background: #fcee0a;
      color: #07080c;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      border-left: 4px solid #00f0ff;
      clip-path: polygon(
        0 0,
        100% 0,
        100% calc(100% - 8px),
        calc(100% - 8px) 100%,
        0 100%
      );
      box-shadow:
        0 0 20px rgba(252, 238, 10, 0.35),
        -4px 0 12px rgba(0, 240, 255, 0.35);
    `,
    modalBackdrop: css`
      background: rgba(4, 6, 10, 0.82);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
    `,
    modalContainer: css`
      position: relative;
      background-color: #0d1017;
      background-image:
        linear-gradient(180deg, rgba(0, 240, 255, 0.07) 0%, transparent 40%),
        ${PCB_PATTERN};
      background-size:
        100% 100%,
        100px 100px;
      border-color: #00f0ff;
      ${chamfCut(14)}
      box-shadow: 0 0 30px rgba(0, 240, 255, 0.2), inset 0 0 20px rgba(0, 240, 255, 0.06);
      &::before {
        content: "";
        position: absolute;
        top: 0;
        left: 14px;
        right: 0;
        height: 3px;
        background: linear-gradient(
          90deg,
          #fcee0a 0%,
          #fcee0a 45%,
          #00f0ff 45%,
          #00f0ff 100%
        );
      }
      &::after {
        content: "SYS_CFG // v2.077";
        position: absolute;
        bottom: 4px;
        right: 16px;
        font-family: ui-monospace, monospace;
        font-size: 8px;
        letter-spacing: 0.14em;
        color: rgba(252, 238, 10, 0.5);
      }
    `,
    modalInput: css`
      background: #06080c;
      border-color: rgba(0, 240, 255, 0.4);
      color: #00f0ff;
      ${chamfCut(6)}
      &:focus {
        border-color: #fcee0a;
        color: #fcee0a;
        box-shadow: 0 0 12px rgba(252, 238, 10, 0.35);
      }
    `,
    modalCancelBtn: css`
      background: #131824;
      color: #f4f6f8;
      border-color: rgba(0, 240, 255, 0.35);
      ${chamfCut(6)}
    `,
    modalSaveBtn: css`
      background: #fcee0a;
      color: #07080c;
      font-weight: 800;
      text-transform: uppercase;
      ${chamfCut(6)}
      box-shadow: 0 0 14px rgba(252, 238, 10, 0.35);
    `,
    themeOption: css`
      position: relative;
      background-color: #131824;
      background-image: ${PCB_PATTERN};
      background-size: 90px 90px;
      border-color: rgba(0, 240, 255, 0.25);
      color: #f4f6f8;
      ${chamfCut(8)}
      &::before {
        content: "";
        position: absolute;
        left: 0;
        top: 8px;
        bottom: 0;
        width: 3px;
        background: rgba(0, 240, 255, 0.35);
      }
      &::after {
        content: "";
        position: absolute;
        right: 0;
        bottom: 0;
        width: 10px;
        height: 10px;
        background: linear-gradient(
          135deg,
          transparent 50%,
          rgba(252, 238, 10, 0.45) 50%
        );
      }
    `,
    themeOptionActive: css`
      border-color: #fcee0a;
      background-color: rgba(252, 238, 10, 0.08);
      box-shadow:
        inset 0 0 16px rgba(252, 238, 10, 0.14),
        0 0 14px rgba(252, 238, 10, 0.2);
      &::before {
        background: #fcee0a;
        box-shadow: 0 0 8px #fcee0a;
      }
      &::after {
        background: linear-gradient(135deg, transparent 50%, #00f0ff 50%);
      }
    `,
    themeSwatch: css`
      border: 1px solid #00f0ff;
      box-shadow: 0 0 8px rgba(0, 240, 255, 0.35);
    `,
  },
};

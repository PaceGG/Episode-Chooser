import { css } from "styled-components";
import { AppTheme } from "@/core/types/theme.types";

const DEEPSLATE_PATTERN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 16 16' shape-rendering='crispEdges'%3E%3Crect width='16' height='16' fill='%23121316'/%3E%3Cpath d='M0 0h4v2H0zM6 1h5v2H6zM12 0h4v3h-4zM2 4h6v2H2zM10 5h5v2h-5zM0 8h5v2H0zM7 9h6v2H7zM1 12h6v2H1zM9 13h7v2H9z' fill='%23181a1f'/%3E%3Cpath d='M4 2h2v2H4zM11 3h2v2h-2zM1 6h2v2H1zM8 7h2v2H8zM5 10h2v2H5zM13 11h2v2h-2z' fill='%230e0f12'/%3E%3Crect x='3' y='5' width='1' height='1' fill='%234ee4e8' fill-opacity='0.22'/%3E%3Crect x='12' y='12' width='1' height='1' fill='%2352a535' fill-opacity='0.24'/%3E%3Crect x='9' y='2' width='1' height='1' fill='%23fcee4b' fill-opacity='0.18'/%3E%3C/svg%3E")`;

const bevelOut = css`
  inset 3px 3px 0 rgba(255, 255, 255, 0.24),
  inset -3px -3px 0 rgba(0, 0, 0, 0.55),
  0 0 0 2px #090a0c
`;

const bevelIn = css`
  inset 3px 3px 0 rgba(0, 0, 0, 0.65),
  inset -2px -2px 0 rgba(255, 255, 255, 0.14),
  0 0 0 2px #090a0c
`;

export const minecraftTheme: AppTheme = {
  meta: {
    id: "minecraft",
    fontStylesheet: "https://fonts.cdnfonts.com/css/minecraftia",
    name: "Майнкрафт",
    desc: "Пиксельный GUI, глубинный сланец и шкала опыта",
    themeColor: "#52a535",
    previewBg:
      "linear-gradient(180deg, #74c947 0%, #52a535 28%, #593d29 28%, #181a1f 100%)",
    previewAccent: "#4ee4e8",
  },
  colors: {
    bg: "#121316",
    surface: "#1d1f24",
    surface2: "#282b33",
    accent: "#52a535",
    accentSoft: "#4ee4e8",
    text: "#f2f2f2",
    textDim: "#9aa0a6",
    danger: "#d92626",
    border: "#3d414d",
    bestLap: "#4ee4e8",
    worstLap: "#ff6b6b",
    emptyText: "#9aa0a6",
  },
  typography: {
    fontFamily: '"Minecraftia", monospace',
    monoFontFamily:
      'ui-monospace, "Cascadia Code", "JetBrains Mono", monospace',
    labelLetterSpacing: "0.1em",
    labelPrefix: "",
    labelSuffix: "",
    totalPrefix: "",
    totalSuffix: "",
    toastPrefix: "❖ ",
    toastSuffix: " [ADVANCEMENT]",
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
      background-color: #121316;
      background-image:
        radial-gradient(
          circle at 50% 0%,
          rgba(82, 165, 53, 0.12) 0%,
          transparent 55%
        ),
        ${DEEPSLATE_PATTERN};
      background-size:
        100% 100%,
        64px 64px;
      image-rendering: pixelated;
      color: #f2f2f2;
    `,
    bodyBefore: css`
      content: "";
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 9998;
      background: radial-gradient(
        circle at center,
        transparent 58%,
        rgba(0, 0, 0, 0.62) 100%
      );
    `,
    bodyAfter: css`
      content: "OVERWORLD // 20.0 TPS";
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: 18px;
      pointer-events: none;
      z-index: 9999;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding: 0 10px;
      font-family: ui-monospace, "Cascadia Code", "JetBrains Mono", monospace;
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.1em;
      color: #80ff20;
      text-shadow: 1px 1px 0 #090a0c;
      background:
        linear-gradient(
          180deg,
          #74c947 0 3px,
          #52a535 3px 6px,
          transparent 6px
        ),
        repeating-linear-gradient(
            90deg,
            #2f691d 0 8px,
            transparent 8px 16px,
            #52a535 16px 24px,
            transparent 24px 32px
          )
          0 6px / 100% 4px no-repeat;
    `,
    iconButton: css`
      position: relative;
      background: #373942;
      border: 2px solid #090a0c;
      box-shadow: ${bevelOut};
      color: #f2f2f2;
      transition:
        transform 0.08s steps(2),
        background 0.1s steps(2);
      &::before {
        content: "";
        position: absolute;
        top: 3px;
        left: 3px;
        width: 4px;
        height: 4px;
        background: rgba(255, 255, 255, 0.55);
      }
      &::after {
        content: "";
        position: absolute;
        bottom: 3px;
        right: 3px;
        width: 4px;
        height: 4px;
        background: #74c947;
      }
      &:active {
        background: #52a535;
        box-shadow: ${bevelIn};
        transform: translateY(1px);
      }
    `,
    lapLabel: css`
      color: #fcee4b;
      font-weight: 700;
      text-shadow: 2px 2px 0 #090a0c;
    `,
    lapTime: css`
      color: #52a535;
      text-shadow:
        3px 3px 0 #090a0c,
        0 0 18px rgba(128, 255, 32, 0.25);
    `,
    lapTimePaused: css`
      color: #9aa0a6;
      text-shadow: 2px 2px 0 #090a0c;
    `,
    totalTime: css`
      color: #4ee4e8;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-shadow: 2px 2px 0 #090a0c;
    `,
    sessionChip: css`
      background: #0d140b;
      border: 2px solid #090a0c;
      box-shadow:
        inset 0 2px 0 rgba(0, 0, 0, 0.75),
        inset 0 -2px 0 rgba(255, 255, 255, 0.08),
        0 0 0 2px #090a0c;
      color: #ffffff;
      height: 30px;
      &[data-overtime="true"] {
        background: #1a0b0d;
      }
    `,
    sessionChipProgress: css`
      background: linear-gradient(
        180deg,
        #b8ff7a 0%,
        #b8ff7a 20%,
        #80ff20 20%,
        #63d411 78%,
        #316e07 78%,
        #316e07 100%
      );
      box-shadow:
        inset 2px 0 0 rgba(255, 255, 255, 0.45),
        0 0 12px rgba(128, 255, 32, 0.35);
    `,
    sessionChipOvertimeProgress: css`
      background: linear-gradient(
        180deg,
        #ffa3a3 0%,
        #ffa3a3 20%,
        #ff3333 20%,
        #d92626 78%,
        #6e0d0d 78%,
        #6e0d0d 100%
      );
      box-shadow:
        inset 2px 0 0 rgba(255, 220, 220, 0.4),
        0 0 12px rgba(255, 42, 42, 0.4);
    `,
    sessionChipOverlay: css`
      content: "";
      position: absolute;
      inset: 0;
      z-index: 1;
      pointer-events: none;
      background: repeating-linear-gradient(
        90deg,
        transparent 0 14px,
        rgba(9, 10, 12, 0.58) 14px 16px
      );
    `,
    sessionChipValue: css`
      color: #fcee4b;
      text-shadow:
        1px 1px 0 #090a0c,
        -1px -1px 0 #090a0c,
        1px -1px 0 #090a0c,
        -1px 1px 0 #090a0c,
        0 2px 0 #090a0c;
      &[data-overtime="true"] {
        color: #ffdf6b;
      }
    `,
    adjButton: css`
      position: relative;
      background: #484b56;
      border: 2px solid #090a0c;
      box-shadow: ${bevelOut};
      color: #ffffff;
      font-weight: 700;
      text-shadow: 1px 1px 0 #090a0c;
      transition:
        transform 0.08s steps(2),
        background 0.1s steps(2);
      &::after {
        content: "";
        position: absolute;
        bottom: 2px;
        left: 4px;
        right: 4px;
        height: 2px;
        background: rgba(0, 0, 0, 0.35);
      }
      &:active {
        background: #52a535;
        box-shadow: ${bevelIn};
        transform: translateY(1px);
      }
    `,
    adjInput: css`
      background: #0e0f12;
      border: 2px solid #090a0c;
      box-shadow: ${bevelIn};
      color: #80ff20;
      font-weight: 700;
      text-shadow: 1px 1px 0 #090a0c;
      &:focus {
        border-color: #fcee4b;
        color: #fcee4b;
      }
    `,
    lapsScrollbar: css`
      scrollbar-color: #52a535 #0e0f12;
      &::-webkit-scrollbar-thumb {
        background: #52a535;
        border: 2px solid #090a0c;
        border-radius: 0;
      }
    `,
    lapRow: css`
      position: relative;
      background: #1c1e24;
      border: 2px solid #090a0c;
      box-shadow:
        inset 2px 2px 0 rgba(255, 255, 255, 0.08),
        inset -2px -2px 0 rgba(0, 0, 0, 0.45);
      padding-left: 18px;
      margin-bottom: 4px;
      &::before {
        content: "";
        position: absolute;
        left: 6px;
        top: 50%;
        transform: translateY(-50%);
        width: 6px;
        height: 6px;
        background: #80ff20;
        box-shadow:
          inset 2px 2px 0 #d4ff9e,
          0 0 0 1px #090a0c;
      }
      &::after {
        content: "";
        position: absolute;
        right: 3px;
        bottom: 3px;
        width: 8px;
        height: 3px;
        background: linear-gradient(90deg, #74c947 0 4px, #79553a 4px 8px);
        opacity: 0.85;
      }
    `,
    lapRowBest: css`
      background: #16292d;
      box-shadow:
        inset 2px 2px 0 rgba(78, 228, 232, 0.32),
        inset -2px -2px 0 rgba(0, 0, 0, 0.55);
      &::before {
        background: #4ee4e8;
        box-shadow:
          inset 2px 2px 0 #ffffff,
          0 0 0 1px #090a0c,
          0 0 8px rgba(78, 228, 232, 0.6);
      }
      .lapval {
        color: #4ee4e8;
        font-weight: 700;
      }
    `,
    lapRowWorst: css`
      background: #2b1618;
      box-shadow:
        inset 2px 2px 0 rgba(255, 42, 42, 0.3),
        inset -2px -2px 0 rgba(0, 0, 0, 0.55);
      &::before {
        background: #ff2a2a;
        box-shadow:
          inset 2px 2px 0 #ff9e9e,
          0 0 0 1px #090a0c,
          0 0 8px rgba(255, 42, 42, 0.55);
      }
      .lapval {
        color: #ff6b6b;
        font-weight: 700;
      }
    `,
    emptyLaps: css`
      color: #9aa0a6;
      text-shadow: 1px 1px 0 #090a0c;
      &::after {
        content: "";
        display: block;
        width: 64px;
        height: 4px;
        margin: 8px auto 0;
        background: repeating-linear-gradient(
          90deg,
          #52a535 0 8px,
          #79553a 8px 16px
        );
        border: 1px solid #090a0c;
      }
    `,
    roundButton: css`
      position: relative;
      background: #4e525e;
      color: #ffffff;
      border: 2px solid #090a0c;
      box-shadow: ${bevelOut};
      text-shadow: 2px 2px 0 #1e1f24;
      transition:
        transform 0.08s steps(2),
        background 0.1s steps(2);
      &::before {
        content: "";
        position: absolute;
        inset: 3px;
        border: 1px solid rgba(255, 255, 255, 0.18);
      }
      &::after {
        content: "";
        position: absolute;
        bottom: 4px;
        left: 50%;
        transform: translateX(-50%);
        width: 24px;
        height: 3px;
        background: rgba(255, 255, 255, 0.35);
      }
      &:active:not(:disabled) {
        box-shadow: ${bevelIn};
        transform: translateY(2px);
      }
    `,
    roundButtonPrimary: css`
      background: #52a535;
      color: #ffffff;
      text-shadow: 2px 2px 0 #1d4411;
      box-shadow:
        inset 3px 3px 0 #74c947,
        inset -3px -3px 0 #2f691d,
        0 0 0 2px #090a0c;
      &::before {
        border-color: rgba(255, 255, 255, 0.32);
      }
      &::after {
        background: #80ff20;
      }
      &:active:not(:disabled) {
        background: #2f691d;
        box-shadow:
          inset 3px 3px 0 #18380e,
          inset -2px -2px 0 #52a535,
          0 0 0 2px #090a0c;
      }
    `,
    roundButtonDanger: css`
      color: #ffffff;
      background: #c92a2a;
      text-shadow: 2px 2px 0 #4a0d0d;
      border-color: #090a0c;
      box-shadow:
        inset 3px 3px 0 #f05454,
        inset -3px -3px 0 #7a1414,
        0 0 0 2px #090a0c;
      &::after {
        width: 32px;
        height: 4px;
        background: repeating-linear-gradient(
          90deg,
          #f2f2f2 0 6px,
          #1c1c1c 6px 8px
        );
      }
      &:active:not(:disabled) {
        background: #8f1919;
        box-shadow:
          inset 3px 3px 0 #4a0d0d,
          inset -2px -2px 0 #c92a2a,
          0 0 0 2px #090a0c;
      }
    `,
    toast: css`
      background: #212124;
      color: #ffffff;
      font-weight: 700;
      border: 2px solid #090a0c;
      box-shadow:
        inset 3px 3px 0 #55555d,
        inset -3px -3px 0 #121215,
        0 6px 18px rgba(0, 0, 0, 0.75);
      text-shadow: 1px 1px 0 #090a0c;
    `,
    modalBackdrop: css`
      background: rgba(9, 10, 12, 0.8);
      backdrop-filter: blur(2px);
      -webkit-backdrop-filter: blur(2px);
    `,
    modalContainer: css`
      position: relative;
      background-color: #262830;
      background-image: ${DEEPSLATE_PATTERN};
      background-size: 64px 64px;
      border: 3px solid #090a0c;
      box-shadow:
        inset 4px 4px 0 #575b6b,
        inset -4px -4px 0 #14151a,
        0 12px 32px rgba(0, 0, 0, 0.85);
      &::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 6px;
        background: linear-gradient(
          180deg,
          #74c947 0 2px,
          #52a535 2px 4px,
          #79553a 4px 6px
        );
      }
      &::after {
        content: "CRAFTING // 3x3";
        position: absolute;
        bottom: 5px;
        right: 10px;
        font-family: ui-monospace, monospace;
        font-size: 8px;
        font-weight: 700;
        letter-spacing: 0.1em;
        color: #fcee4b;
        opacity: 0.7;
        text-shadow: 1px 1px 0 #090a0c;
      }
    `,
    modalInput: css`
      background: #0e0f12;
      border: 2px solid #090a0c;
      box-shadow: ${bevelIn};
      color: #80ff20;
      font-weight: 700;
      &:focus {
        border-color: #fcee4b;
        color: #fcee4b;
      }
    `,
    modalCancelBtn: css`
      background: #4e525e;
      color: #ffffff;
      border: 2px solid #090a0c;
      box-shadow: ${bevelOut};
      text-shadow: 1px 1px 0 #090a0c;
    `,
    modalSaveBtn: css`
      background: #52a535;
      color: #ffffff;
      font-weight: 700;
      border: 2px solid #090a0c;
      box-shadow:
        inset 3px 3px 0 #74c947,
        inset -3px -3px 0 #2f691d,
        0 0 0 2px #090a0c;
      text-shadow: 1px 1px 0 #1d4411;
    `,
    themeOption: css`
      position: relative;
      background-color: #23252d;
      background-image: ${DEEPSLATE_PATTERN};
      background-size: 48px 48px;
      border: 2px solid #090a0c;
      box-shadow: ${bevelOut};
      color: #ffffff;
      &::before {
        content: "";
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 5px;
        background: linear-gradient(
          180deg,
          #74c947 0 28%,
          #52a535 28% 45%,
          #79553a 45% 100%
        );
      }
      &::after {
        content: "";
        position: absolute;
        right: 4px;
        bottom: 4px;
        width: 6px;
        height: 6px;
        background: #555966;
        box-shadow: 0 0 0 1px #090a0c;
      }
    `,
    themeOptionActive: css`
      background-color: #1f331c;
      box-shadow:
        inset 3px 3px 0 #74c947,
        inset -3px -3px 0 #2f691d,
        0 0 0 2px #090a0c;
      &::before {
        background: linear-gradient(180deg, #b8ff7a 0 40%, #80ff20 40% 100%);
      }
      &::after {
        background: #4ee4e8;
        box-shadow:
          inset 1px 1px 0 #ffffff,
          0 0 0 1px #090a0c;
      }
    `,
    themeSwatch: css`
      border: 2px solid #090a0c;
      box-shadow: inset 2px 2px 0 rgba(255, 255, 255, 0.35);
    `,
  },
};

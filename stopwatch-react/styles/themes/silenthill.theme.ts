import { css, keyframes } from "styled-components";
import type { AppTheme } from "@/core/types/theme.types";

const fog = keyframes`
to {
    transform: translateX(30vw);
  }
`;

export const silentHillTheme: AppTheme = {
  meta: {
    id: "silenthill",
    name: "Silent Hill 2",
    desc: "Туман над озером Толука",

    themeColor: "#141714",
    previewBg: "linear-gradient(145deg,#adb2a5,#515c53 50%,#101311)",
    previewAccent: "#bc2922",
  },
  colors: {
    bg: "#141714",
    surface: "#1b201d",
    surface2: "#151814",
    accent: "#aa2822",
    accentSoft: "#fff5ce",
    text: "#f4eedb",
    textDim: "#c6c6b8",
    danger: "#ff907c",
    border: "#bfbfa460",
    bestLap: "#c6e2a6",
    worstLap: "#fc9484",
    emptyText: "#c6c6b8",
  },
  typography: {
    fontFamily: 'Georgia, "Times New Roman", serif',
    monoFontFamily: "ui-monospace, monospace",
    labelLetterSpacing: "3px",
    labelPrefix: "",
    labelSuffix: "",
    totalPrefix: "",
    totalSuffix: "",
    toastPrefix: "",
    toastSuffix: "",
  },
  shape: {
    modalRadius: "3px",
    inputRadius: "3px",
    chipRadius: "3px",
    iconBtnRadius: "3px",
    roundBtnRadius: "3px",
  },
  mixins: {
    bodyBase: css`
      --bg: #141714;
      --surface: #1b201d;
      --text: #f4eedb;
      --text-dim: #c6c6b8;
      --accent: #aa2822;
      --border: #bfbfa460;
      --radius: 3px;
      color-scheme: dark;
      background: var(--bg);
      color: var(--text);
      font-family: Georgia, "Times New Roman", serif;
      &:is(body) {
        background:
          linear-gradient(
            #080d0ce6,
            transparent 26%,
            transparent 57%,
            #090d0ced 91%
          ),
          radial-gradient(
            ellipse at 50% 62%,
            #d1d4c6 0%,
            #c4c9bd99 18%,
            transparent 46%,
            #060908aa
          ),
          url("./silenthill/lake.svg") center/100% 100%;
      }
      & button:enabled:hover {
        border-color: #f0dfba;
        filter: brightness(1.16);
      }
      & :focus-visible {
        outline: 2px solid #ebc790;
        outline-offset: 2px;
      }
      @media (max-width: 540px) {
        & header::before {
          font-size: 12px;
          letter-spacing: 0.12em;
        }
      }
      @media (max-width: 350px) {
        & header::before {
          content: "SH 2";
        }
      }
      @media (max-height: 650px) {
        & main {
          justify-content: safe center;
        }
      }
    `,
    bodyBefore: css`
      content: "";
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: radial-gradient(
        ellipse 56vw 20% at 69vw 57%,
        #dbded180,
        transparent
      );
      left: -35vw;
      animation: ${fog} 23s ease-in-out infinite alternate;
      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `,
    bodyAfter: css`
      content: "";
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: url("./silenthill/noise.svg");
      opacity: 0.35;
      mix-blend-mode: overlay;
      z-index: 999;
    `,
    iconButton: css`
      background: linear-gradient(115deg, #343932, #151915 75%);
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 3px;
      box-shadow:
        inset 0 0 12px #0006,
        0 3px 9px #0004;
      background: #111712aa;
    `,
    lapLabel: css`
      color: #151914;
      text-shadow:
        0 0 15px #dedfce,
        0 0 40px #e4e6d9;
      font-family: "Courier New", monospace;
      letter-spacing: 0.28em;
    `,
    lapTimePaused: css`
      color: #441e19;
    `,
    lapTime: css`
      color: #151914;
      text-shadow:
        0 0 15px #dedfce,
        0 0 40px #e4e6d9;
      font-family: "Times New Roman", serif;
      font-size: clamp(46px, 17vw, 128px);
      letter-spacing: -0.045em;
      @media (max-width: 540px) {
        font-size: 17vw;
      }
      @media (max-height: 650px) {
        font-size: min(14vw, 65px);
      }
    `,
    totalTime: css`
      color: #151914;
      text-shadow:
        0 0 15px #dedfce,
        0 0 40px #e4e6d9;
    `,
    sessionChipOvertimeProgress: css`
      background: #81241f;
    `,
    sessionChipProgress: css`
      background: #747b62;
    `,
    sessionChipOverlay: css``,
    sessionChipValue: css`
      color: #fff5ce;
    `,
    sessionChip: css`
      font-family: "Courier New", monospace;
      background: linear-gradient(115deg, #343932, #151915 75%);
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 3px;
      box-shadow:
        inset 0 0 12px #0006,
        0 3px 9px #0004;
      &:hover {
        border-color: #f0dfba;
        filter: brightness(1.16);
      }
    `,
    adjButton: css`
      background: linear-gradient(115deg, #343932, #151915 75%);
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 3px;
      box-shadow:
        inset 0 0 12px #0006,
        0 3px 9px #0004;
    `,
    adjInput: css`
      background: linear-gradient(115deg, #343932, #151915 75%);
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 3px;
      box-shadow:
        inset 0 0 12px #0006,
        0 3px 9px #0004;
      background: #151814;
      &:focus {
        outline: 2px solid #ebc790;
        outline-offset: 2px;
      }
    `,
    lapsScrollbar: css`
      width: min(100%, 560px);
      margin-inline: auto;
      scrollbar-color: #847f6a transparent;
      @media (max-height: 650px) {
        max-height: 90px;
      }
    `,
    lapRowBest: css`
      & .lapval {
        color: #c6e2a6;
      }
    `,
    lapRowWorst: css`
      & .lapval {
        color: #fc9484;
      }
    `,
    lapRow: css`
      font-family: "Courier New", monospace;
      background: #101511e8;
      border-bottom: 1px solid #a5ab9640;
      padding-inline: 14px;
      & .hdr {
        color: var(--text-dim);
      }
      & .totval {
        color: var(--text-dim);
      }
    `,
    emptyLaps: css`
      font-family: "Courier New", monospace;
      color: var(--text-dim);
      letter-spacing: 0.24em;
      text-shadow: 0 1px 4px black;
    `,
    roundButtonPrimary: css`
      background: radial-gradient(
        ellipse at 45% 38%,
        #cb3429,
        #931810 68%,
        #60110d
      );
      border-color: #d95743;
      box-shadow:
        0 0 27px #b7231a64,
        inset 0 0 9px #3c0303;
      outline: 1px solid #f398753d;
      outline-offset: -5px;
    `,
    roundButtonDanger: css`
      color: #ff907c;
    `,
    roundButton: css`
      background: linear-gradient(115deg, #343932, #151915 75%);
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 3px;
      box-shadow:
        inset 0 0 12px #0006,
        0 3px 9px #0004;
      &:disabled {
        opacity: 0.52;
      }
    `,
    toast: css`
      background: linear-gradient(115deg, #343932, #151915 75%);
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 3px;
      box-shadow:
        inset 0 0 12px #0006,
        0 3px 9px #0004;
    `,
    modalBackdrop: css`
      background: #090c09bb;
      backdrop-filter: blur(5px);
    `,
    modalInput: css`
      background: linear-gradient(115deg, #343932, #151915 75%);
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 3px;
      box-shadow:
        inset 0 0 12px #0006,
        0 3px 9px #0004;
      background: #151814;
      &:focus {
        outline: 2px solid #ebc790;
        outline-offset: 2px;
      }
    `,
    modalContainer: css`
      background: linear-gradient(115deg, #343932, #151915 75%);
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 3px;
      box-shadow:
        inset 0 0 12px #0006,
        0 3px 9px #0004;
      & p {
        color: var(--text-dim);
      }
      max-height: 90dvh;
      overflow: auto;
    `,
    modalCancelBtn: css`
      background: linear-gradient(115deg, #343932, #151915 75%);
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 3px;
      box-shadow:
        inset 0 0 12px #0006,
        0 3px 9px #0004;
    `,
    modalSaveBtn: css`
      background: linear-gradient(115deg, #343932, #151915 75%);
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 3px;
      box-shadow:
        inset 0 0 12px #0006,
        0 3px 9px #0004;
      background: radial-gradient(
        ellipse at 45% 38%,
        #cb3429,
        #931810 68%,
        #60110d
      );
      border-color: #d95743;
      box-shadow:
        0 0 27px #b7231a64,
        inset 0 0 9px #3c0303;
      outline: 1px solid #f398753d;
      outline-offset: -5px;
    `,
    themeOptionActive: css`
      border-color: #f0dfba;
      filter: brightness(1.16);
      background: #50221c;
    `,
    themeOption: css`
      background: linear-gradient(115deg, #343932, #151915 75%);
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 3px;
      box-shadow:
        inset 0 0 12px #0006,
        0 3px 9px #0004;
    `,
    themeSwatch: css``,
  },
};

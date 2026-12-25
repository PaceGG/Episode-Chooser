import { css, keyframes } from "styled-components";
import type { AppTheme } from "@/core/types/theme.types";

const siren = keyframes`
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

export const miamiTheme: AppTheme = {
  meta: {
    id: "miami",
    fontStylesheet:
      "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Barlow:wght@500;600;700&display=swap",
    name: "Майями",
    desc: "Неоновые огни, тропический закат и атмосфера Майями",

    themeColor: "#f14397",
    previewBg:
      "linear-gradient(135deg, #080b18 0%, #7865d8 45%, #ff4fa3 75%, #58f3e5 100%)",
    previewAccent: "#ff4fa3",
  },
  colors: {
    bg: "#12091d",
    surface: "#20112e",
    surface2: "#2e1840",
    accent: "#f83f8c",
    accentSoft: "#ffd48a",
    text: "#fff5f0",
    textDim: "#cab0cf",
    danger: "#ff3e5e",
    border: "rgba(255,134,148,.28)",
    bestLap: "#64e8de",
    worstLap: "#ff94a8",
    emptyText: "#cab0cf",
  },
  typography: {
    fontFamily: "var(--font-body)",
    monoFontFamily: "ui-monospace, monospace",
    labelLetterSpacing: "2px",
    labelPrefix: "",
    labelSuffix: "",
    totalPrefix: "",
    totalSuffix: "",
    toastPrefix: "",
    toastSuffix: "",
  },
  shape: {
    modalRadius: "24px",
    inputRadius: "16px",
    chipRadius: "999px",
    iconBtnRadius: "50%",
    roundBtnRadius: "50%",
  },
  mixins: {
    bodyBase: css`
      --bg: #12091d;
      --surface: #20112e;
      --surface-2: #2e1840;
      --accent: #f83f8c;
      --accent-soft: #64e8de;
      --text: #fff5f0;
      --text-dim: #cab0cf;
      --danger: #ff3e5e;
      --border: rgba(255, 134, 148, 0.28);
      --px-pink: #f83f8c;
      --px-magenta: #b8297f;
      --px-coral: #ff7759;
      --px-peach: #ffae7a;
      --px-gold: #ffd48a;
      --px-aqua: #64e8de;
      --px-teal: #2ea7b8;
      --px-violet: #6c318e;
      --px-blue: #3882ff;
      --px-pink-glow: rgba(248, 63, 140, 0.36);
      --px-coral-glow: rgba(255, 119, 89, 0.3);
      --px-aqua-glow: rgba(100, 232, 222, 0.28);
      --px-sunset-grad: linear-gradient(
        135deg,
        #8d2274 0%,
        #df2d7c 38%,
        #f65f62 72%,
        #ff9f6e 100%
      );
      --px-horizon-grad: linear-gradient(
        90deg,
        #64e8de 0%,
        #b668ff 24%,
        #f83f8c 52%,
        #ff7759 78%,
        #ffd48a 100%
      );
      --font-body: "Barlow", "Segoe UI", system-ui, -apple-system, sans-serif;
      --font-display: "Barlow Condensed", "Barlow", "Segoe UI", sans-serif;
      --px-grain: url("./miami/grain.svg");
      --px-deco-pattern: url("./miami/deco-pattern.svg");
      --px-palm-mark: url("./miami/palm-mark.svg");
      --px-palm-tint: url("./miami/palm-tint.svg");
      --px-palm-left: url("./miami/palm-left.svg");
      --px-palm-right: url("./miami/palm-right.svg");
      --px-skyline-svg: url("./miami/skyline.svg");
      font-family: var(--font-body);
      background-color: var(--bg);
      background-image:
        var(--px-palm-left), var(--px-palm-right), var(--px-skyline-svg),
        radial-gradient(
          ellipse 70% 42% at 82% 8%,
          rgba(108, 49, 142, 0.34) 0%,
          transparent 68%
        ),
        radial-gradient(
          ellipse 88% 36% at 50% 94%,
          rgba(248, 63, 140, 0.24) 0%,
          rgba(255, 119, 89, 0.14) 38%,
          transparent 74%
        ),
        radial-gradient(
          circle at 12% 24%,
          rgba(100, 232, 222, 0.12) 0%,
          transparent 44%
        ),
        linear-gradient(
          180deg,
          #0c0618 0%,
          #1d0d30 34%,
          #381542 58%,
          #5e1d49 78%,
          #2a102f 90%,
          #10061a 100%
        );
      background-size:
        auto 340px,
        auto 320px,
        100% 390px,
        100% 100%,
        100% 100%,
        100% 100%,
        100% 100%;
      background-position:
        left bottom,
        right bottom,
        center bottom,
        right top,
        center bottom,
        left top,
        center;
      background-repeat: no-repeat;
      background-attachment: fixed;
      color: var(--text);
    `,
    bodyBefore: css`
      content: "";
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 9998;
      background-image:
        radial-gradient(
          circle at center,
          transparent 58%,
          rgba(9, 4, 18, 0.56) 100%
        ),
        var(--px-grain);
      background-size:
        100% 100%,
        160px 160px;
    `,
    bodyAfter: css`
      content: "";
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 9999;
      background:
        var(--px-horizon-grad) 0 0 / 100% 3px no-repeat,
        linear-gradient(
            to right,
            rgba(100, 232, 222, 0.6) 18px,
            transparent 18px
          )
          10px calc(100% - 10px) / 22px 1.5px no-repeat,
        linear-gradient(to top, rgba(100, 232, 222, 0.6) 18px, transparent 18px)
          10px calc(100% - 10px) / 1.5px 22px no-repeat,
        linear-gradient(
            to left,
            rgba(255, 212, 138, 0.55) 18px,
            transparent 18px
          )
          calc(100% - 10px) calc(100% - 10px) / 22px 1.5px no-repeat,
        linear-gradient(
            to top,
            rgba(255, 212, 138, 0.55) 18px,
            transparent 18px
          )
          calc(100% - 10px) calc(100% - 10px) / 1.5px 22px no-repeat;
    `,
    iconButton: css`
      background: radial-gradient(
        circle at 30% 22%,
        rgba(92, 34, 112, 0.78) 0%,
        rgba(30, 14, 46, 0.9) 68%,
        rgba(16, 7, 26, 0.96) 100%
      );
      border-color: rgba(100, 232, 222, 0.34);
      border-top-color: rgba(255, 212, 138, 0.56);
      color: var(--px-aqua);
      backdrop-filter: blur(16px) saturate(155%);
      -webkit-backdrop-filter: blur(16px) saturate(155%);
      box-shadow:
        inset 0 1px 2px rgba(255, 234, 214, 0.22),
        inset 0 -3px 8px rgba(248, 63, 140, 0.18),
        0 0 14px rgba(100, 232, 222, 0.12),
        0 8px 18px rgba(0, 0, 0, 0.46);
      transition:
        transform 0.12s ease,
        background 0.16s ease,
        border-color 0.16s ease,
        box-shadow 0.16s ease;
      &:active {
        background: var(--px-sunset-grad);
        border-color: var(--px-gold);
        color: #ffffff;
        box-shadow:
          inset 0 1px 3px rgba(255, 255, 255, 0.32),
          0 0 22px var(--px-pink-glow);
        transform: scale(0.93);
      }
      @media (hover: hover) {
        &:hover {
          filter: brightness(1.1);
        }
      }
    `,
    lapLabel: css`
      position: relative;
      font-family: var(--font-display);
      color: var(--px-gold);
      font-weight: 700;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      text-shadow:
        0 0 16px rgba(255, 119, 89, 0.5),
        0 1px 3px rgba(10, 4, 18, 0.72);
    `,
    lapTimePaused: css`
      color: var(--text-dim);
      text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
      &::after {
        opacity: 0.26;
        filter: saturate(0.4);
      }
    `,
    lapTime: css`
      position: relative;
      color: #fff8f4;
      font-variant-numeric: tabular-nums;
      font-weight: 700;
      letter-spacing: -0.015em;
      text-shadow:
        0 0 22px rgba(248, 63, 140, 0.4),
        0 0 46px rgba(255, 119, 89, 0.22),
        0 3px 10px rgba(9, 4, 18, 0.85);
      &::after {
        content: "";
        position: absolute;
        left: 8%;
        right: 8%;
        bottom: -6px;
        height: 2.5px;
        border-radius: 999px;
        pointer-events: none;
        background: linear-gradient(
          90deg,
          transparent 0%,
          rgba(100, 232, 222, 0.75) 18%,
          #f83f8c 50%,
          #ffd48a 82%,
          transparent 100%
        );
        box-shadow:
          0 0 14px rgba(248, 63, 140, 0.44),
          0 0 24px rgba(255, 174, 122, 0.22);
        opacity: 0.9;
      }
    `,
    totalTime: css`
      position: relative;
      color: var(--px-aqua);
      font-variant-numeric: tabular-nums;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-shadow: 0 0 14px var(--px-aqua-glow);
    `,
    sessionChipOvertimeProgress: css`
      background: linear-gradient(
        90deg,
        rgba(255, 42, 82, 0.72) 0%,
        rgba(248, 63, 140, 0.56) 42%,
        rgba(56, 130, 255, 0.68) 78%,
        rgba(255, 42, 82, 0.72) 100%
      );
      background-size: 200% 100%;
      animation: ${siren} 3.2s ease-in-out infinite;
      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `,
    sessionChipProgress: css`
      background: linear-gradient(
        90deg,
        rgba(184, 41, 127, 0.68) 0%,
        rgba(248, 63, 140, 0.66) 44%,
        rgba(255, 119, 89, 0.64) 76%,
        rgba(255, 212, 138, 0.54) 100%
      );
      box-shadow: 0 0 18px rgba(248, 63, 140, 0.4);
    `,
    sessionChipOverlay: css`
      content: "";
      position: absolute;
      inset: 0;
      z-index: 1;
      pointer-events: none;
      background:
        var(--px-palm-tint) right 10px bottom -12px / 74px 64px no-repeat,
        linear-gradient(90deg, transparent 72%, rgba(255, 174, 122, 0.08) 100%);
    `,
    sessionChipValue: css`
      position: relative;
      z-index: 2;
      text-shadow: 0 1px 4px rgba(10, 4, 20, 0.86);
      color: var(--px-gold);
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      &[data-overtime="true"] {
        color: #ffe3e8;
        text-shadow: 0 0 12px rgba(255, 62, 94, 0.7);
      }
    `,
    sessionChip: css`
      position: relative;
      overflow: hidden;
      background-color: rgba(28, 13, 44, 0.76);
      background-image: var(--px-deco-pattern);
      background-size: 96px 96px;
      border-color: rgba(255, 134, 148, 0.34);
      border-top-color: rgba(255, 212, 138, 0.48);
      color: var(--text-dim);
      backdrop-filter: blur(18px) saturate(155%);
      -webkit-backdrop-filter: blur(18px) saturate(155%);
      box-shadow:
        inset 0 1px 0 rgba(255, 238, 224, 0.16),
        0 10px 26px rgba(0, 0, 0, 0.46);
      &[data-overtime="true"] {
        border-color: rgba(255, 62, 94, 0.56);
      }
      & .label {
        position: relative;
        z-index: 2;
        text-shadow: 0 1px 4px rgba(10, 4, 20, 0.86);
      }
      & .label {
        font-family: var(--font-display);
        letter-spacing: 0.1em;
        text-transform: uppercase;
      }
    `,
    adjButton: css`
      background: radial-gradient(
        circle at 34% 22%,
        rgba(88, 32, 108, 0.82) 0%,
        rgba(28, 12, 44, 0.94) 100%
      );
      border-color: rgba(255, 119, 89, 0.42);
      border-top-color: rgba(255, 212, 138, 0.56);
      color: var(--px-gold);
      font-family: var(--font-display);
      font-weight: 700;
      letter-spacing: 0.04em;
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      box-shadow:
        inset 0 1px 2px rgba(255, 236, 214, 0.2),
        inset 0 -2px 6px rgba(248, 63, 140, 0.2),
        0 6px 16px rgba(0, 0, 0, 0.42);
      transition:
        transform 0.1s ease,
        background 0.15s ease,
        border-color 0.15s ease,
        box-shadow 0.15s ease;
      &:active {
        background: var(--px-sunset-grad);
        color: #ffffff;
        border-color: var(--px-gold);
        box-shadow:
          inset 0 1px 2px rgba(255, 255, 255, 0.3),
          0 0 18px var(--px-pink-glow);
        transform: scale(0.94);
      }
      @media (hover: hover) {
        &:hover {
          filter: brightness(1.1);
        }
      }
    `,
    adjInput: css`
      background: rgba(16, 7, 28, 0.74);
      border-color: rgba(100, 232, 222, 0.32);
      color: var(--px-aqua);
      font-variant-numeric: tabular-nums;
      font-weight: 600;
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.45);
      &:focus {
        border-color: var(--px-coral);
        color: var(--px-gold);
        box-shadow:
          inset 0 2px 6px rgba(0, 0, 0, 0.45),
          0 0 0 3px rgba(248, 63, 140, 0.26);
      }
    `,
    lapsScrollbar: css`
      scrollbar-color: var(--px-pink) rgba(26, 11, 40, 0.65);
      &::-webkit-scrollbar-thumb {
        background: linear-gradient(
          180deg,
          var(--px-gold),
          var(--px-pink),
          var(--px-aqua)
        );
        border-radius: 999px;
      }
    `,
    lapRowBest: css`
      background: linear-gradient(
        90deg,
        rgba(100, 232, 222, 0.14) 0%,
        transparent 82%
      );
      &::before {
        background: var(--px-aqua);
        box-shadow: 0 0 10px var(--px-aqua);
      }
      & .lapval {
        color: var(--px-aqua);
        font-weight: 700;
        text-shadow: 0 0 10px var(--px-aqua-glow);
      }
    `,
    lapRowWorst: css`
      background: linear-gradient(
        90deg,
        rgba(255, 62, 94, 0.15) 0%,
        transparent 82%
      );
      &::before {
        background: var(--danger);
        box-shadow: 0 0 10px rgba(255, 62, 94, 0.72);
      }
      & .lapval {
        color: #ff7a92;
        font-weight: 700;
        text-shadow: 0 0 10px rgba(255, 62, 94, 0.42);
      }
    `,
    lapRow: css`
      position: relative;
      border-bottom: 1px solid rgba(255, 134, 148, 0.14);
      background: linear-gradient(
        90deg,
        rgba(248, 63, 140, 0.06) 0%,
        rgba(30, 13, 46, 0.24) 60%,
        transparent 100%
      );
      padding-left: 16px;
      &::before {
        content: "";
        position: absolute;
        left: 4px;
        top: 50%;
        transform: translateY(-50%);
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--px-peach);
        box-shadow: 0 0 8px var(--px-coral-glow);
        pointer-events: none;
      }
      &::after {
        content: "";
        position: absolute;
        right: 4px;
        bottom: -1px;
        width: 60px;
        height: 1.5px;
        border-radius: 2px;
        background: linear-gradient(
          90deg,
          transparent,
          var(--px-pink),
          var(--px-aqua)
        );
        opacity: 0.48;
        pointer-events: none;
      }
      &:has(.hdr)::before {
        display: none;
      }
      &:has(.hdr)::after {
        opacity: 0.2;
      }
      & .idx {
        font-family: var(--font-display);
        color: var(--px-gold);
        font-weight: 700;
        letter-spacing: 0.05em;
        text-shadow: 0 0 10px rgba(255, 212, 138, 0.3);
      }
      & .lapval {
        color: var(--text);
        font-variant-numeric: tabular-nums;
      }
      & .totval {
        color: var(--text-dim);
        font-variant-numeric: tabular-nums;
      }
      & .hdr {
        font-family: var(--font-display);
        color: var(--px-aqua);
        font-weight: 700;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        opacity: 0.85;
      }
    `,
    emptyLaps: css`
      position: relative;
      font-family: var(--font-display);
      color: rgba(202, 176, 207, 0.68);
      letter-spacing: 0.14em;
      text-transform: uppercase;
      &::before {
        content: "★ ★ ★ ★ ★";
        display: block;
        width: fit-content;
        margin: 0 auto 6px;
        font-size: 0.9em;
        letter-spacing: 0.28em;
        padding-left: 0.28em;
        background: linear-gradient(
          90deg,
          #ffd48a 0%,
          #f83f8c 50%,
          rgba(255, 255, 255, 0.22) 54%,
          rgba(255, 255, 255, 0.16) 100%
        );
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        filter: drop-shadow(0 0 8px rgba(248, 63, 140, 0.36));
      }
      &::after {
        content: "";
        display: block;
        width: 108px;
        height: 2px;
        border-radius: 999px;
        margin: 10px auto 0;
        background: var(--px-horizon-grad);
        opacity: 0.68;
      }
    `,
    roundButtonPrimary: css`
      background-color: #c92277;
      background-image:
        var(--px-palm-mark),
        radial-gradient(
          circle at 28% 18%,
          rgba(255, 206, 138, 0.62) 0%,
          rgba(255, 119, 89, 0.28) 38%,
          transparent 66%
        ),
        linear-gradient(155deg, #f45e6c 0%, #df2c7b 46%, #8d196c 100%);
      background-size:
        78% 72%,
        100% 100%,
        100% 100%;
      background-position:
        right -4px bottom -6px,
        center,
        center;
      background-repeat: no-repeat;
      color: #fffaf5;
      font-weight: 800;
      border-color: rgba(255, 212, 138, 0.68);
      text-shadow: 0 2px 6px rgba(28, 5, 32, 0.72);
      box-shadow:
        inset 0 2px 6px rgba(255, 244, 220, 0.34),
        inset 0 -8px 16px rgba(68, 9, 52, 0.5),
        0 12px 30px rgba(248, 63, 140, 0.42),
        0 0 28px rgba(255, 119, 89, 0.26);
      &::before {
        border-color: rgba(255, 240, 212, 0.34);
      }
      &::after {
        border-top-color: rgba(255, 248, 228, 0.78);
        border-left-color: rgba(255, 212, 138, 0.5);
        border-bottom-color: rgba(141, 25, 108, 0.34);
      }
      &:active:not(:disabled) {
        background-image:
          var(--px-palm-mark),
          linear-gradient(155deg, #d84b5c 0%, #c01e6b 50%, #701057 100%);
        box-shadow:
          inset 0 2px 5px rgba(255, 255, 255, 0.24),
          0 8px 22px rgba(248, 63, 140, 0.5);
      }
    `,
    roundButtonDanger: css`
      color: #ff94a8;
      background: radial-gradient(
        circle at 30% 22%,
        rgba(255, 62, 94, 0.32) 0%,
        rgba(50, 12, 36, 0.92) 60%,
        rgba(16, 22, 58, 0.96) 100%
      );
      border-color: rgba(255, 62, 94, 0.58);
      box-shadow:
        inset 0 2px 6px rgba(255, 150, 168, 0.2),
        inset 0 -6px 14px rgba(56, 130, 255, 0.24),
        0 10px 24px rgba(255, 62, 94, 0.24),
        0 0 18px rgba(56, 130, 255, 0.18);
      &::before {
        border-color: rgba(255, 124, 148, 0.24);
      }
      &::after {
        border-top-color: rgba(255, 92, 122, 0.85);
        border-left-color: transparent;
        border-right-color: transparent;
        border-bottom-color: rgba(56, 130, 255, 0.8);
      }
      &:active:not(:disabled) {
        background: radial-gradient(
          circle at 32% 24%,
          rgba(255, 62, 94, 0.52) 0%,
          rgba(88, 16, 48, 0.94) 58%,
          rgba(24, 48, 112, 0.96) 100%
        );
        color: #ffffff;
        box-shadow:
          0 0 22px rgba(255, 62, 94, 0.46),
          0 0 22px rgba(56, 130, 255, 0.4);
      }
    `,
    roundButton: css`
      position: relative;
      font-family: var(--font-display);
      background: radial-gradient(
        circle at 30% 22%,
        rgba(88, 34, 114, 0.84) 0%,
        rgba(30, 13, 48, 0.93) 62%,
        rgba(15, 6, 26, 0.97) 100%
      );
      color: var(--text);
      border: 1px solid rgba(100, 232, 222, 0.36);
      backdrop-filter: blur(16px) saturate(155%);
      -webkit-backdrop-filter: blur(16px) saturate(155%);
      box-shadow:
        inset 0 2px 6px rgba(255, 240, 226, 0.14),
        inset 0 -6px 14px rgba(248, 63, 140, 0.18),
        0 10px 26px rgba(0, 0, 0, 0.52),
        0 0 16px rgba(100, 232, 222, 0.12);
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      transition:
        transform 0.1s ease,
        box-shadow 0.16s ease,
        background 0.16s ease;
      &::before {
        content: "";
        position: absolute;
        inset: 5px;
        box-sizing: border-box;
        border-radius: inherit;
        border: 1px solid rgba(100, 232, 222, 0.22);
        pointer-events: none;
      }
      &::after {
        content: "";
        position: absolute;
        inset: 0;
        box-sizing: border-box;
        border-radius: inherit;
        border: 2px solid transparent;
        border-top-color: rgba(255, 240, 220, 0.38);
        border-left-color: rgba(100, 232, 222, 0.3);
        border-bottom-color: rgba(248, 63, 140, 0.28);
        pointer-events: none;
      }
      &:active:not(:disabled) {
        transform: scale(0.94);
        box-shadow:
          inset 0 2px 6px rgba(255, 255, 255, 0.22),
          0 6px 20px rgba(100, 232, 222, 0.28),
          0 0 22px rgba(248, 63, 140, 0.24);
      }
      @media (hover: hover) {
        &:hover:not(:disabled) {
          filter: brightness(1.1);
        }
      }
    `,
    toast: css`
      font-family: var(--font-display);
      background: linear-gradient(
        125deg,
        #b82173 0%,
        #e43f6b 58%,
        #df6148 100%
      );
      color: #fffaf5;
      font-weight: 800;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      border-left: 4px solid var(--px-aqua);
      text-shadow: 0 1px 4px rgba(16, 5, 26, 0.72);
      box-shadow:
        0 12px 28px rgba(248, 63, 140, 0.36),
        -4px 0 14px rgba(100, 232, 222, 0.28);
    `,
    modalBackdrop: css`
      background: rgba(11, 5, 20, 0.72);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
    `,
    modalInput: css`
      background: rgba(14, 6, 24, 0.74);
      border-color: rgba(100, 232, 222, 0.34);
      color: var(--px-aqua);
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.45);
      &:focus {
        border-color: var(--px-coral);
        color: var(--px-gold);
        box-shadow:
          inset 0 2px 6px rgba(0, 0, 0, 0.45),
          0 0 14px var(--px-pink-glow);
      }
    `,
    modalContainer: css`
      position: relative;
      overflow: hidden;
      background-color: rgba(28, 13, 42, 0.92);
      background-image:
        var(--px-palm-tint),
        linear-gradient(180deg, rgba(248, 63, 140, 0.1) 0%, transparent 44%),
        var(--px-deco-pattern);
      background-size:
        120px 104px,
        100% 100%,
        96px 96px;
      background-position:
        right -10px bottom -12px,
        top,
        center;
      background-repeat: no-repeat, no-repeat, repeat;
      border-color: rgba(255, 134, 148, 0.42);
      border-top-color: rgba(255, 212, 138, 0.56);
      backdrop-filter: blur(24px) saturate(160%);
      -webkit-backdrop-filter: blur(24px) saturate(160%);
      box-shadow:
        inset 0 1px 1px rgba(255, 238, 224, 0.18),
        0 24px 60px rgba(0, 0, 0, 0.68),
        0 0 34px rgba(248, 63, 140, 0.18);
      &::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 3px;
        background: var(--px-horizon-grad);
        pointer-events: none;
      }
      &::after {
        content: "SUNSET · HUD";
        position: absolute;
        bottom: 7px;
        right: 14px;
        font-family: var(--font-display);
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.2em;
        color: rgba(255, 212, 138, 0.46);
        pointer-events: none;
      }
      & p {
        color: var(--text-dim);
      }
    `,
    modalCancelBtn: css`
      font-family: var(--font-display);
      letter-spacing: 0.08em;
      text-transform: uppercase;
      background: rgba(46, 20, 66, 0.76);
      color: var(--text);
      border-color: rgba(255, 134, 148, 0.32);
    `,
    modalSaveBtn: css`
      font-family: var(--font-display);
      letter-spacing: 0.08em;
      background: var(--px-sunset-grad);
      color: #fffaf5;
      font-weight: 800;
      text-transform: uppercase;
      border-top-color: rgba(255, 238, 216, 0.46);
      text-shadow: 0 1px 4px rgba(20, 5, 28, 0.68);
      box-shadow: 0 8px 22px rgba(248, 63, 140, 0.34);
    `,
    themeOptionActive: css`
      border-color: var(--px-gold);
      background-color: rgba(248, 63, 140, 0.16);
      box-shadow:
        inset 0 1px 1px rgba(255, 238, 224, 0.2),
        0 0 18px rgba(248, 63, 140, 0.24);
      &::before {
        background: linear-gradient(
          180deg,
          var(--px-gold),
          var(--px-pink),
          var(--px-aqua)
        );
        opacity: 1;
        box-shadow: 0 0 10px var(--px-pink-glow);
      }
      &::after {
        background: var(--px-aqua);
        box-shadow: 0 0 8px var(--px-aqua);
      }
    `,
    themeOption: css`
      position: relative;
      overflow: hidden;
      background-color: rgba(34, 16, 50, 0.78);
      background-image: var(--px-deco-pattern);
      background-size: 84px 84px;
      border-color: rgba(255, 134, 148, 0.24);
      color: var(--text);
      box-shadow: inset 0 1px 0 rgba(255, 238, 224, 0.1);
      &::before {
        content: "";
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 4px;
        background: linear-gradient(180deg, var(--px-magenta), var(--px-coral));
        opacity: 0.65;
        pointer-events: none;
      }
      &::after {
        content: "";
        position: absolute;
        right: 8px;
        bottom: 8px;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: rgba(100, 232, 222, 0.32);
        pointer-events: none;
      }
    `,
    themeSwatch: css`
      border: 1px solid rgba(255, 212, 138, 0.65);
      box-shadow: 0 0 10px rgba(248, 63, 140, 0.32);
    `,
  },
};

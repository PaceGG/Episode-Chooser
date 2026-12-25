import { css } from "styled-components";
import { siren } from "./shared";
export const base = {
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
      linear-gradient(to right, rgba(100, 232, 222, 0.6) 18px, transparent 18px)
        10px calc(100% - 10px) / 22px 1.5px no-repeat,
      linear-gradient(to top, rgba(100, 232, 222, 0.6) 18px, transparent 18px)
        10px calc(100% - 10px) / 1.5px 22px no-repeat,
      linear-gradient(to left, rgba(255, 212, 138, 0.55) 18px, transparent 18px)
        calc(100% - 10px) calc(100% - 10px) / 22px 1.5px no-repeat,
      linear-gradient(to top, rgba(255, 212, 138, 0.55) 18px, transparent 18px)
        calc(100% - 10px) calc(100% - 10px) / 1.5px 22px no-repeat;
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
  toast: css`
    font-family: var(--font-display);
    background: linear-gradient(125deg, #b82173 0%, #e43f6b 58%, #df6148 100%);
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
};

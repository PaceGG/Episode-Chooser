import { css } from "styled-components";
export const controls = {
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
};

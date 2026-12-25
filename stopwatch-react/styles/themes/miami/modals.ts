import { css } from "styled-components";
export const modals = {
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
};

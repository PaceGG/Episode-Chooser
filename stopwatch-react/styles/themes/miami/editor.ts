import { css } from "styled-components";
export const editor = css`
  --undo-fill: linear-gradient(
    135deg,
    #8d22746b,
    #df2d7c6b,
    #f65f626b,
    #ff9f6e6b
  );
  --editor-fill: var(--px-sunset-grad);
  --editor-selection: linear-gradient(115deg, #ff4fa34d, #58f3e531);
  --editor-accent: var(--px-aqua);
  --editor-radius: 11px;
  --editor-control: linear-gradient(145deg, #802663aa, #261530);
  --editor-shadow: inset 0 1px #ffd48a80, 0 0 10px #ff4fa355;
  [data-split] .thumb {
    background: var(--px-gold);
    box-shadow: 0 0 14px #ff7759;
  }
  [data-sum]::after {
    text-shadow: 0 0 8px var(--px-aqua);
  }
`;

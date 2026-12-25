import { css } from "styled-components";
export const editor = css`
  --editor-radius: 1px;
  --editor-selection: linear-gradient(105deg, #004852, #07080c);
  --editor-control: #00363f;
  --editor-shadow: inset 0 -2px #00f0ff;
  --editor-danger: #ff577c;
  --rail-height: 4px;
  --lap-ease: steps(9, end);
  [data-split] .thumb {
    transform: translate(-50%, -50%) skew(-18deg);
    width: 10px;
    height: 24px;
  }
  [data-sum]::after,
  [data-drag-card] {
    text-shadow:
      2px 0 #ff003c,
      -2px 0 #00f0ff55;
  }
  [data-editor] button.delete::before {
    background: #380c18;
    box-shadow: inset 0 -2px #ff003c;
  }
`;

import { css } from "styled-components";
export const editor = css`
  --editor-radius: 16px;
  --editor-control: linear-gradient(145deg, #ffffff38, #38bdf820);
  --editor-shadow: inset 0 1px #fff6, 0 3px 9px #05173840;
  --undo-fill: linear-gradient(100deg, #38bdf86b, #a78bfa6b);
  --editor-fill: linear-gradient(100deg, #38bdf8, #a78bfa);
  --editor-selection: linear-gradient(115deg, #7dd3fc40, #8b5cf62b);
  --grain-size: 1.4;
  [data-drag-card],
  [data-selected="true"] {
    backdrop-filter: blur(16px);
  }
  [data-split] .thumb {
    border: 2px solid white;
  }
`;

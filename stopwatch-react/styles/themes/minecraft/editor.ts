import { css } from "styled-components";
export const editor = css`
  --editor-radius: 0;
  --editor-accent: #a5ff64;
  --editor-control: #44474d;
  --editor-selection: #304321;
  --editor-shadow:
    inset 2px 2px #ffffff70, inset -3px -3px #0008, 0 0 0 1px #090a0c;
  --rail-height: 10px;
  --rail-bg: #111;
  --editor-fill: #74c947;
  --grain-size: 3.5;
  --lap-ease: steps(6, end);
  [data-split] .track {
    outline: 2px solid black;
  }
  [data-split] .thumb {
    width: 14px;
    height: 24px;
    background: #babaaf;
  }
  [data-row] button:not(.hit):active {
    transform: translateY(2px);
  }
`;

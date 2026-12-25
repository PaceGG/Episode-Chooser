import { css } from "styled-components";
export const editor = css`
  --editor-radius: 3px;
  --editor-fill: #bc2922;
  --editor-selection: linear-gradient(100deg, #50221c, #101511);
  --editor-control: linear-gradient(120deg, #454b42, #171915);
  --editor-shadow: inset 0 0 7px #000a, 0 0 0 1px #bfbfa460;
  --rail-bg: #747b62;
  --grain-size: 1.25;
  --editor-danger: #ff907c;
  [data-split] .thumb {
    outline: 1px solid #e6caa3;
    outline-offset: 2px;
    background: #931810;
  }
  [data-deleted],
  [data-drag-card] {
    font-family: "Courier New", monospace;
  }
`;

import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  @import url("https://fonts.cdnfonts.com/css/minecraftia");

  * {
    box-sizing: border-box;
    -webkit-tap-highlight-color: transparent;
  }

  html,
  body {
    margin: 0;
    padding: 0;
    height: 100%;
    font-family: ${({ theme }) => theme.typography.fontFamily};
    overflow: hidden;
    user-select: none;
    overscroll-behavior: none;
    ${({ theme }) => theme.mixins.bodyBase}
  }

  body {
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100dvh;
  }

  body::before {
    ${({ theme }) => theme.mixins.bodyBefore}
  }

  body::after {
    ${({ theme }) => theme.mixins.bodyAfter}
  }
`;

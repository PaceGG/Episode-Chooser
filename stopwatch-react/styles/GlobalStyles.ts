import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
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

  @keyframes lap-show {from{opacity:0}}
 body{
 --editor-accent:${({ theme }) => theme.colors.accentSoft};
 --editor-danger:${({ theme }) => theme.colors.danger};
 --editor-fill:${({ theme }) => theme.colors.accent};
 --editor-radius:12px;
 --editor-selection:color-mix(in srgb,var(--editor-fill) 18%, transparent);
 --editor-control:color-mix(in srgb,var(--editor-accent) 14%,transparent);
 --editor-shadow:none;
 ${({ theme }) => theme.mixins.editor}
 }
 main{transition:flex .22s ease,padding .22s ease}
 body:has([data-expanded=true]) main{flex:0 0 auto;padding:4px 12px;max-height:30dvh}
 body:has([data-expanded=true]) [data-current]{font-size:clamp(32px,7dvh,62px)}
 body:has([data-expanded=true]) .adjust-wrap{display:none!important}
 [data-editor]{-webkit-touch-callout:none;overscroll-behavior:contain}
 @media(prefers-reduced-motion:reduce){[data-editor], [data-editor] *,main{animation-duration:1ms!important;transition-duration:1ms!important}}
  [data-drag-card]{position:fixed;top:0;left:0;z-index:1100;pointer-events:none;padding:9px 16px;font-weight:bold;color:var(--editor-accent);background:${({ theme }) => theme.colors.surface};border-radius:var(--editor-radius);outline:1px solid currentColor;box-shadow:0 8px 24px #0006;}
  body::before {
    ${({ theme }) => theme.mixins.bodyBefore}
  }

  body::after {
    ${({ theme }) => theme.mixins.bodyAfter}
  }
`;

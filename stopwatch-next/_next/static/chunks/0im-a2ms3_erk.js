(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,22118,a=>{"use strict";var b=a.i(43476),c=a.i(71645),d=a.i(97615),e=a.i(43174),f=a.i(1088),g=a.i(8426);function h(){let a=(0,e.t)(),b=(0,e.g)(a=>a.stopwatch.running),{isIdle:f,canLap:h,syncNow:i}=(0,d.J)(),j=(0,c.useCallback)(()=>{a((0,g.Q)({nowTs:Date.now()})),i()},[a,i]),k=(0,c.useCallback)(()=>{h&&(a((0,g.Z)({nowTs:Date.now()})),i())},[h,a,i]),l=(0,c.useCallback)(()=>{b||f||(a((0,g.x)()),i())},[a,f,b,i]);return{running:b,isResetDisabled:b||f,isLapDisabled:!h,handleStartPause:j,handleLap:k,handleReset:l}}function i(a,b=!1){let c=document.createElement("canvas");c.width=a,c.height=a;let d=c.getContext("2d");if(!d)return"";d.fillStyle="#000000",d.fillRect(0,0,a,a);let e=a/2,f=a/2,g=a*(b?.3:.34);d.lineWidth=a*(b?.05:.055),d.strokeStyle="#3b82f6",d.beginPath(),d.arc(e,f,g,0,2*Math.PI),d.stroke(),d.strokeStyle="#60a5fa",d.lineWidth=a*(b?.03:.035),d.lineCap="round";let h=.72*g,j=.92*g;[0,Math.PI/2,Math.PI,-Math.PI/2].forEach(a=>{d.beginPath(),d.moveTo(e+Math.cos(a)*h,f+Math.sin(a)*h),d.lineTo(e+Math.cos(a)*j,f+Math.sin(a)*j),d.stroke()});let k=-Math.PI/3;return d.strokeStyle="#f5f5f7",d.lineWidth=a*(b?.04:.045),d.beginPath(),d.moveTo(e,f),d.lineTo(e+Math.cos(k)*g*.72,f+Math.sin(k)*g*.72),d.stroke(),d.fillStyle="#f5f5f7",d.beginPath(),d.arc(e,f,a*(b?.03:.035),0,2*Math.PI),d.fill(),c.toDataURL("image/png")}var j=a.i(35923),k=a.i(97053);let l=()=>(0,b.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,b.jsx)("path",{d:"M12 3v12"}),(0,b.jsx)("path",{d:"M7 10l5 5 5-5"}),(0,b.jsx)("path",{d:"M5 21h14"})]}),m=()=>(0,b.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,b.jsx)("polygon",{points:"12 2 2 7 12 12 22 7 12 2"}),(0,b.jsx)("polyline",{points:"2 17 12 22 22 17"}),(0,b.jsx)("polyline",{points:"2 12 12 17 22 12"})]}),n=()=>(0,b.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,b.jsx)("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),(0,b.jsx)("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]}),o=()=>(0,b.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:(0,b.jsx)("path",{d:"M4 8l8 8 8-8"})}),p=()=>(0,b.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:(0,b.jsx)("path",{d:"M4 16l8-8 8 8"})}),q=()=>(0,b.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",children:(0,b.jsx)("line",{x1:"5",y1:"12",x2:"19",y2:"12"})}),r=()=>(0,b.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",children:[(0,b.jsx)("line",{x1:"12",y1:"5",x2:"12",y2:"19"}),(0,b.jsx)("line",{x1:"5",y1:"12",x2:"19",y2:"12"})]}),s=()=>(0,b.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,b.jsx)("path",{d:"M3 6h18"}),(0,b.jsx)("path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}),(0,b.jsx)("path",{d:"M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"}),(0,b.jsx)("line",{x1:"10",y1:"11",x2:"10",y2:"17"}),(0,b.jsx)("line",{x1:"14",y1:"11",x2:"14",y2:"17"})]}),t=()=>(0,b.jsx)("svg",{viewBox:"0 0 24 24",fill:"currentColor",stroke:"currentColor",strokeWidth:"2.5",strokeLinejoin:"round",strokeLinecap:"round",children:(0,b.jsx)("path",{d:"M5 2.5v19l16-9.5z"})}),u=()=>(0,b.jsxs)("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:[(0,b.jsx)("rect",{x:"5",y:"4",width:"5",height:"16",rx:"1.5"}),(0,b.jsx)("rect",{x:"14",y:"4",width:"5",height:"16",rx:"1.5"})]}),v=()=>(0,b.jsx)("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:(0,b.jsx)("path",{d:"M4 6.47 5.76 10H20v8H4zM22 4h-4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2z"})}),w=()=>(0,b.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:(0,b.jsx)("polyline",{points:"20 6 9 17 4 12"})}),x=k.U.footer.withConfig({displayName:"ControlsBar__ControlsFooter",componentId:"sc-71521f5d-0"})`
  position: relative;
  z-index: 1;
  padding: 16px 24px calc(20px + env(safe-area-inset-bottom));
  display: flex;
  gap: 18px;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`,y=k.U.button.withConfig({displayName:"ControlsBar__RoundButton",componentId:"sc-71521f5d-1"})`
  width: ${({$variant:a})=>"primary"===a?"96px":"68px"};
  height: ${({$variant:a})=>"primary"===a?"96px":"68px"};
  border-radius: ${({theme:a})=>a.shape.roundBtnRadius};
  border: 1px solid transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    transform 0.1s ease,
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    opacity 0.15s ease;

  &:active:not(:disabled) {
    transform: scale(0.94);
  }
  &:disabled {
    opacity: 0.3;
    cursor: default;
  }

  svg {
    width: ${({$variant:a})=>"primary"===a?"50px":"30px"};
    height: ${({$variant:a})=>"primary"===a?"50px":"30px"};
  }

  @media (max-height: 640px) {
    width: ${({$variant:a})=>"primary"===a?"84px":"60px"};
    height: ${({$variant:a})=>"primary"===a?"84px":"60px"};
    svg {
      width: ${({$variant:a})=>"primary"===a?"45px":"30px"};
      height: ${({$variant:a})=>"primary"===a?"45px":"30px"};
    }
  }

  ${({theme:a})=>a.mixins.roundButton}
  ${({theme:a,$variant:b})=>"primary"===b&&a.mixins.roundButtonPrimary}
  ${({theme:a,$variant:b})=>"danger"===b&&a.mixins.roundButtonDanger}
`;function z(){let{running:a,isResetDisabled:c,isLapDisabled:d,handleStartPause:e,handleLap:f,handleReset:g}=h();return(0,b.jsxs)(x,{children:[(0,b.jsx)(y,{type:"button",$variant:"danger",disabled:c,onClick:g,title:"Сброс","aria-label":"Сброс",children:(0,b.jsx)(s,{})}),(0,b.jsx)(y,{type:"button",$variant:"primary",onClick:e,title:a?"Пауза":"Старт","aria-label":a?"Пауза":"Старт",children:a?(0,b.jsx)(u,{}):(0,b.jsx)(t,{})}),(0,b.jsx)(y,{type:"button",disabled:d,onClick:f,title:"Кат","aria-label":"Кат",children:(0,b.jsx)(v,{})})]})}var A=a.i(75809);let B=k.U.div.withConfig({displayName:"SessionChip__ChipContainer",componentId:"sc-65805638-0"})`
  position: relative;
  width: 100%;
  border: 1px solid transparent;
  border-radius: ${({theme:a})=>a.shape.chipRadius};
  padding: 12px 22px;
  font-size: 15px;
  font-family: inherit;
  font-variant-numeric: tabular-nums;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  overflow: hidden;
  cursor: pointer;
  transition:
    transform 0.1s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &:active {
    transform: scale(0.98);
  }

  ${({theme:a})=>a.mixins.sessionChip}
`,C=k.U.span.withConfig({displayName:"SessionChip__ProgressFill",componentId:"sc-65805638-1"})`
  position: absolute;
  inset: 0;
  width: 100%;
  transform: scaleX(0);
  transform-origin: left center;
  will-change: transform;
  pointer-events: none;
  z-index: 0;
  transition: background 0.25s ease;

  ${({theme:a,$overtime:b})=>b?a.mixins.sessionChipOvertimeProgress:a.mixins.sessionChipProgress}
`,D=k.U.span.withConfig({displayName:"SessionChip__ChipOverlay",componentId:"sc-65805638-2"})`
  pointer-events: none;
  ${({theme:a})=>a.mixins.sessionChipOverlay}
`,E=k.U.span.withConfig({displayName:"SessionChip__ChipLabel",componentId:"sc-65805638-3"})`
  position: relative;
  z-index: 2;
`,F=k.U.span.withConfig({displayName:"SessionChip__ChipValue",componentId:"sc-65805638-4"})`
  position: relative;
  z-index: 2;
  font-weight: 600;
  transition: color 0.2s ease;

  ${({theme:a})=>a.mixins.sessionChipValue}
`;function G(){let a,g,h,i,j,k,l=(0,e.t)(),{hasStarted:m,sessionProgressPercent:n,sessionDiffMinutes:o,isOvertime:p}=(0,d.J)(),q=(a=(0,c.useRef)(null),g=(0,c.useRef)(n),h=(0,c.useRef)(n),i=(0,c.useRef)(null),j=(0,c.useRef)(null),k=b=>{if(!a.current)return;let c=Math.max(0,Math.min(1,b/100));a.current.style.transform=`scaleX(${c})`},(0,c.useLayoutEffect)(()=>{k(g.current)},[]),(0,c.useEffect)(()=>{if(h.current=n,.001>Math.abs(h.current-g.current)){g.current=h.current,k(g.current);return}if(null!==i.current)return;j.current=performance.now();let a=b=>{let c=j.current??b;j.current=b;let d=Math.min(.05,Math.max(0,(b-c)/1e3)),e=h.current,f=g.current,l=e-f;if(.001>Math.abs(l)){g.current=e,k(e),i.current=null,j.current=null;return}let m=f+l*(1-Math.exp(-10*d));g.current=m,k(m),i.current=requestAnimationFrame(a)};i.current=requestAnimationFrame(a)},[n]),(0,c.useEffect)(()=>()=>{null!==i.current&&(cancelAnimationFrame(i.current),i.current=null)},[]),a),r="—";m&&(r=0===o?"0 мин":o>0?`+${o} мин`:`${o} мин`);let s=()=>l((0,f.K)());return(0,b.jsxs)(B,{role:"button",tabIndex:0,"data-overtime":p,onClick:s,onKeyDown:a=>{("Enter"===a.key||" "===a.key)&&(a.preventDefault(),s())},title:"Изменить длительность сессии",children:[(0,b.jsx)(C,{ref:q,$overtime:p}),(0,b.jsx)(D,{}),(0,b.jsx)(E,{className:"label",children:"Время контента:"}),(0,b.jsx)(F,{"data-overtime":p,children:r})]})}let H=k.U.div.withConfig({displayName:"TimeAdjustPanel__PanelContainer",componentId:"sc-f3339cb8-0"})`
  margin-top: ${({$kbOpen:a})=>a?"10px":"22px"};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  width: 100%;
  max-width: 360px;
`,I=k.U.div.withConfig({displayName:"TimeAdjustPanel__AdjustRow",componentId:"sc-f3339cb8-1"})`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
`,J=k.U.button.withConfig({displayName:"TimeAdjustPanel__AdjustButton",componentId:"sc-f3339cb8-2"})`
  width: 52px;
  height: 52px;
  flex: 0 0 52px;
  border-radius: ${({theme:a})=>a.shape.roundBtnRadius};
  border: 1px solid transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-family: inherit;
  transition:
    transform 0.1s ease,
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &:active {
    transform: scale(0.92);
  }

  svg {
    width: 22px;
    height: 22px;
  }

  ${({theme:a})=>a.mixins.adjButton}
`,K=k.U.div.withConfig({displayName:"TimeAdjustPanel__InputWrap",componentId:"sc-f3339cb8-3"})`
  flex: 1;
`,L=k.U.input.withConfig({displayName:"TimeAdjustPanel__MinutesInput",componentId:"sc-f3339cb8-4"})`
  width: 100%;
  border: 1px solid transparent;
  border-radius: ${({theme:a})=>a.shape.inputRadius};
  padding: 14px;
  font-size: 22px;
  font-family: inherit;
  text-align: center;
  font-variant-numeric: tabular-nums;
  font-weight: 400;
  outline: none;
  transition:
    border-color 0.2s ease,
    background 0.2s ease,
    box-shadow 0.2s ease;

  ${({theme:a})=>a.mixins.adjInput}
`;function M({kbOpen:a}){let{adjustInput:f,handleInputChange:h,handleMinus:i,handlePlus:j,handleRoundDown:k,handleRoundUp:l}=function(){let a=(0,e.t)(),b=(0,e.g)(a=>a.stopwatch.adjustInput),{syncNow:f}=(0,d.J)(),h=(0,c.useCallback)(()=>{let a=parseInt(b,10);return Number.isNaN(a)||a<0?0:a},[b]),i=(0,c.useCallback)(b=>{a((0,g.t)(b))},[a]),j=(0,c.useCallback)(()=>{a((0,g.q)({deltaMinutes:-h(),nowTs:Date.now()})),f()},[a,h,f]),k=(0,c.useCallback)(()=>{a((0,g.q)({deltaMinutes:h(),nowTs:Date.now()})),f()},[a,h,f]);return{adjustInput:b,handleInputChange:i,handleMinus:j,handlePlus:k,handleRoundDown:(0,c.useCallback)(()=>{a((0,g.I)({direction:"down",nowTs:Date.now()})),f()},[a,f]),handleRoundUp:(0,c.useCallback)(()=>{a((0,g.I)({direction:"up",nowTs:Date.now()})),f()},[a,f])}}();return(0,b.jsxs)(H,{$kbOpen:a,children:[(0,b.jsx)(G,{}),(0,b.jsxs)(I,{children:[(0,b.jsx)(J,{type:"button",onClick:k,title:"Округлить вниз",children:(0,b.jsx)(o,{})}),(0,b.jsx)(J,{type:"button",onClick:i,title:"Минус",children:(0,b.jsx)(q,{})}),(0,b.jsx)(K,{children:(0,b.jsx)(L,{type:"text",inputMode:"numeric",pattern:"[0-9]*","aria-label":"Минуты корректировки",value:f,onChange:a=>h(a.target.value),onKeyDown:a=>{"Enter"===a.key&&(a.preventDefault(),a.currentTarget.blur())}})}),(0,b.jsx)(J,{type:"button",onClick:j,title:"Плюс",children:(0,b.jsx)(r,{})}),(0,b.jsx)(J,{type:"button",onClick:l,title:"Округлить вверх",children:(0,b.jsx)(p,{})})]})]})}let N=k.U.main.withConfig({displayName:"MainDisplay__DisplaySection",componentId:"sc-778a42e4-0"})`
  position: relative;
  z-index: 1;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 8px 20px;
  min-height: 0;
  overflow-y: auto;
`,O=k.U.div.withConfig({displayName:"MainDisplay__LapLabel",componentId:"sc-778a42e4-1"})`
  font-size: 14px;
  letter-spacing: ${({theme:a})=>a.typography.labelLetterSpacing};
  text-transform: uppercase;
  margin-bottom: 6px;
  font-weight: 600;
  min-height: 18px;

  ${({theme:a})=>a.mixins.lapLabel}

  &::before {
    content: "${({theme:a,$visible:b})=>b?a.typography.labelPrefix:""}";
  }
  &::after {
    content: "${({theme:a,$visible:b})=>b?a.typography.labelSuffix:""}";
    font-size: 0.72em;
    opacity: 0.85;
  }
`,P=k.U.div.withConfig({displayName:"MainDisplay__LapTime",componentId:"sc-778a42e4-2"})`
  font-size: ${({$kbOpen:a})=>a?"clamp(40px, 14vw, 64px)":"clamp(56px, 20vw, 96px)"};
  font-weight: 400;
  font-variant-numeric: tabular-nums;
  letter-spacing: -2px;
  line-height: 1;
  text-align: center;
  white-space: nowrap;
  transition:
    color 0.2s ease,
    text-shadow 0.2s ease;

  @media (max-height: 640px) {
    font-size: clamp(44px, 16vw, 72px);
  }

  ${({theme:a})=>a.mixins.lapTime}
  ${({theme:a,$paused:b})=>b&&a.mixins.lapTimePaused}
`,Q=k.U.div.withConfig({displayName:"MainDisplay__TotalTime",componentId:"sc-778a42e4-3"})`
  margin-top: 14px;
  font-size: clamp(18px, 5vw, 24px);
  font-variant-numeric: tabular-nums;
  text-align: center;
  min-height: 1.2em;
  white-space: nowrap;

  ${({theme:a})=>a.mixins.totalTime}

  &::before {
    content: "${({theme:a,$visible:b})=>b?a.typography.totalPrefix:""}";
    font-size: 0.75em;
    opacity: 0.85;
  }
  &::after {
    content: "${({theme:a,$visible:b})=>b?a.typography.totalSuffix:""}";
    font-size: 0.75em;
    opacity: 0.85;
  }
`;function R({kbOpen:a}){let c=(0,e.g)(a=>a.stopwatch.laps.length),{totalMs:f,currentLapMs:g,isPaused:h,hasStarted:i,hasLaps:j}=(0,d.J)(),k="";return j?k=`КАТ ${c+1}`:i&&(k="ТЕКУЩИЙ КАТ"),(0,b.jsxs)(N,{children:[(0,b.jsx)(O,{$visible:!!k,children:k}),(0,b.jsx)(P,{$paused:h,$kbOpen:a,children:(0,A.P)(g,!1)}),(0,b.jsx)(Q,{$visible:j,children:j?`Общее: ${(0,A.P)(f,!0)}`:""}),(0,b.jsx)(M,{kbOpen:a})]})}let S=k.U.section.withConfig({displayName:"LapsList__LapsContainer",componentId:"sc-5957283f-0"})`
  position: relative;
  z-index: 1;
  max-height: ${({$kbOpen:a})=>a?"0px":"calc(42px * 4)"};
  overflow-y: ${({$kbOpen:a})=>a?"hidden":"auto"};
  padding: 0 20px;
  scrollbar-width: thin;
  flex-shrink: 0;
  transition: max-height 0.2s ease;

  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-thumb {
    border-radius: 4px;
  }

  ${({theme:a})=>a.mixins.lapsScrollbar}
`,T=k.U.div.withConfig({displayName:"LapsList__LapRow",componentId:"sc-5957283f-1"})`
  display: grid;
  grid-template-columns: 46px 1fr 1fr;
  align-items: center;
  height: 42px;
  padding: 0 6px;
  font-variant-numeric: tabular-nums;
  font-size: 14px;

  .idx {
    font-weight: 600;
    font-size: 12px;
    color: ${({theme:a})=>a.colors.accentSoft};
  }
  .lapval {
    color: ${({theme:a})=>a.colors.text};
  }
  .totval {
    text-align: right;
    font-size: 13px;
    color: ${({theme:a})=>a.colors.textDim};
  }
  .hdr {
    font-size: 10px;
    letter-spacing: 1px;
    text-transform: uppercase;
    font-weight: 500;
    color: ${({theme:a})=>a.colors.textDim};
  }

  ${({theme:a})=>a.mixins.lapRow}
  ${({theme:a,$highlight:b})=>"best"===b&&a.mixins.lapRowBest}
  ${({theme:a,$highlight:b})=>"worst"===b&&a.mixins.lapRowWorst}
`,U=k.U.div.withConfig({displayName:"LapsList__EmptyState",componentId:"sc-5957283f-2"})`
  text-align: center;
  font-size: 13px;
  padding: 24px 0;
  letter-spacing: 1px;

  ${({theme:a})=>a.mixins.emptyLaps}
`;function V({kbOpen:a}){let d=(0,e.g)(a=>a.stopwatch.laps),{bestIndex:f,worstIndex:g}=(0,c.useMemo)(()=>(0,A.$)(d),[d]),h=(0,c.useMemo)(()=>d.map((a,b)=>({lap:a,originalIndex:b})).reverse(),[d]);return(0,b.jsx)(S,{$kbOpen:a,"aria-label":"Список катов",children:0===d.length?(0,b.jsx)(U,{children:"НЕТ КАТОВ"}):(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(T,{as:"div",children:[(0,b.jsx)("div",{className:"hdr",children:"№"}),(0,b.jsx)("div",{className:"hdr",children:"КАТ"}),(0,b.jsx)("div",{className:"hdr",style:{textAlign:"right"},children:"ОБЩЕЕ"})]}),h.map(({lap:a,originalIndex:c})=>(0,b.jsxs)(T,{$highlight:c===f?"best":c===g?"worst":void 0,children:[(0,b.jsx)("div",{className:"idx",children:String(c+1).padStart(2,"0")}),(0,b.jsx)("div",{className:"lapval",children:(0,A.P)(a.time,!1)}),(0,b.jsx)("div",{className:"totval",children:(0,A.P)(a.total,!0)})]},c))]})})}var W=a.i(29881);let X=k.U.header.withConfig({displayName:"TopBar__HeaderBar",componentId:"sc-85ad70b2-0"})`
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 12px 16px 0;
  padding-top: calc(12px + env(safe-area-inset-top));
  flex-shrink: 0;
`,Y=k.U.button.withConfig({displayName:"TopBar__IconButton",componentId:"sc-85ad70b2-1"})`
  width: 48px;
  height: 48px;
  border-radius: ${({theme:a})=>a.shape.iconBtnRadius};
  border: 1px solid transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    transform 0.1s ease,
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &:active {
    transform: scale(0.94);
  }

  svg {
    width: 20px;
    height: 20px;
  }

  ${({theme:a})=>a.mixins.iconButton}
`;function Z({canInstall:a,onInstallClick:d}){let g=(0,e.t)(),h=function({onClick:a,onLongPress:b}){let d=(0,c.useRef)(null),e=(0,c.useRef)(!1),f=(0,c.useRef)({x:0,y:0}),g=(0,c.useCallback)(()=>{null!==d.current&&(clearTimeout(d.current),d.current=null)},[]),h=(0,c.useCallback)(a=>{(void 0===a.button||0===a.button)&&(e.current=!1,f.current={x:a.clientX,y:a.clientY},g(),d.current=setTimeout(()=>{e.current=!0,"u">typeof navigator&&navigator.vibrate&&navigator.vibrate(15),b()},W.D))},[g,b]);return{onPointerDown:h,onPointerMove:(0,c.useCallback)(a=>{if(null===d.current)return;let b=Math.abs(a.clientX-f.current.x),c=Math.abs(a.clientY-f.current.y);(b>W.u||c>W.u)&&g()},[g]),onPointerUp:g,onPointerCancel:g,onPointerLeave:g,onClick:(0,c.useCallback)(b=>{if(e.current){b.preventDefault(),b.stopPropagation(),e.current=!1;return}a()},[a]),onContextMenu:(0,c.useCallback)(a=>a.preventDefault(),[])}}({onClick:(0,c.useCallback)(()=>{g((0,j.e)())},[g]),onLongPress:(0,c.useCallback)(()=>{g((0,j.x)(`Версия ${W.K}`))},[g])});return(0,b.jsxs)(X,{children:[a&&(0,b.jsx)(Y,{type:"button",onClick:d,title:"Установить приложение","aria-label":"Установить приложение",children:(0,b.jsx)(l,{})}),(0,b.jsx)(Y,{type:"button",onClick:()=>g((0,f.e)()),title:"Выбрать тему","aria-label":"Выбрать тему",children:(0,b.jsx)(m,{})}),(0,b.jsx)(Y,{type:"button",title:"Копировать JSON","aria-label":"Копировать JSON",...h,children:(0,b.jsx)(n,{})})]})}let $=k.U.div.withConfig({displayName:"ModalBase__Backdrop",componentId:"sc-caab66ce-0"})`
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  opacity: ${({$isOpen:a})=>+!!a};
  pointer-events: ${({$isOpen:a})=>a?"auto":"none"};
  transition: opacity 0.2s ease;
  z-index: 200;

  ${({theme:a})=>a.mixins.modalBackdrop}
`,_=k.U.div.withConfig({displayName:"ModalBase__ModalCard",componentId:"sc-caab66ce-1"})`
  border: 1px solid transparent;
  border-radius: ${({theme:a})=>a.shape.modalRadius};
  padding: 28px 24px;
  width: 100%;
  max-width: 340px;

  h3 {
    margin: 0 0 6px;
    font-size: 18px;
    font-weight: 600;
  }

  p {
    margin: 0 0 20px;
    font-size: 13px;
    color: ${({theme:a})=>a.colors.textDim};
  }

  ${({theme:a})=>a.mixins.modalContainer}
  max-height: 100%;
  overflow-y: auto;
`,aa=k.U.div.withConfig({displayName:"ModalBase__ModalActions",componentId:"sc-caab66ce-2"})`
  display: flex;
  gap: 10px;
  margin-top: 20px;
`,ab=k.U.button.withConfig({displayName:"ModalBase__ModalButton",componentId:"sc-caab66ce-3"})`
  flex: 1;
  padding: 14px 0;
  font-size: 15px;
  font-weight: 600;
  border-radius: ${({theme:a})=>a.shape.inputRadius};
  border: 1px solid transparent;
  cursor: pointer;
  font-family: inherit;
  transition:
    transform 0.1s ease,
    background 0.2s ease,
    box-shadow 0.2s ease;

  &:active {
    transform: scale(0.97);
  }

  ${({theme:a,$variant:b})=>"cancel"===b?a.mixins.modalCancelBtn:a.mixins.modalSaveBtn}
`;function ac({isOpen:a,onClose:c,title:d,subtitle:e,children:f}){return(0,b.jsx)($,{$isOpen:a,onClick:a=>{a.target===a.currentTarget&&c()},children:(0,b.jsxs)(_,{role:"dialog","aria-modal":"true","aria-label":d,children:[(0,b.jsx)("h3",{children:d}),(0,b.jsx)("p",{children:e}),f]})})}let ad=k.U.input.withConfig({displayName:"SessionModal__SessionInput",componentId:"sc-586d87b-0"})`
  width: 100%;
  border: 1px solid transparent;
  border-radius: 14px;
  padding: 16px;
  font-size: 22px;
  font-family: inherit;
  text-align: center;
  font-variant-numeric: tabular-nums;
  font-weight: 400;
  outline: none;

  ${({theme:a})=>a.mixins.modalInput}
`;function ae(){let a=(0,e.t)(),d=(0,e.g)(a=>a.ui.isSessionModalOpen),h=(0,e.g)(a=>a.stopwatch.sessionMinutes),i=(0,c.useRef)(null);(0,c.useEffect)(()=>{if(!d)return;i.current&&(i.current.value=String(h));let a=setTimeout(()=>{i.current?.focus(),i.current?.select()},100);return()=>clearTimeout(a)},[d,h]);let k=()=>a((0,f.n)()),l=()=>{let b=parseInt(i.current?.value??"",10);Number.isNaN(b)||b<=0?a((0,j.x)("Введите число > 0")):(a((0,g.s)(b)),k())};return(0,b.jsxs)(ac,{isOpen:d,onClose:k,title:"Длительность сессии",subtitle:"Минуты",children:[(0,b.jsx)(ad,{ref:i,type:"text",inputMode:"numeric",pattern:"[0-9]*",onChange:a=>{a.target.value=a.target.value.replace(/[^0-9]/g,"")},onKeyDown:a=>{"Enter"===a.key&&l()}}),(0,b.jsxs)(aa,{children:[(0,b.jsx)(ab,{type:"button",$variant:"cancel",onClick:k,children:"Отмена"}),(0,b.jsx)(ab,{type:"button",$variant:"save",onClick:l,children:"Сохранить"})]})]})}var af=a.i(91533);let ag=k.U.div.withConfig({displayName:"ThemeModal__ThemeList",componentId:"sc-3c507124-0"})`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,ah=k.U.button.withConfig({displayName:"ThemeModal__ThemeOptionCard",componentId:"sc-3c507124-1"})`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 14px;
  border-radius: ${({theme:a})=>a.shape.inputRadius};
  border: 1px solid transparent;
  text-align: left;
  cursor: pointer;
  font-family: inherit;
  transition:
    transform 0.1s ease,
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &:active {
    transform: scale(0.98);
  }

  ${({theme:a})=>a.mixins.themeOption}
  ${({theme:a,$active:b})=>b&&a.mixins.themeOptionActive}
`,ai=k.U.span.withConfig({displayName:"ThemeModal__Swatch",componentId:"sc-3c507124-2"})`
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({$bg:a})=>a};

  ${({theme:a})=>a.mixins.themeSwatch}
`,aj=k.U.span.withConfig({displayName:"ThemeModal__SwatchDot",componentId:"sc-3c507124-3"})`
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: ${({$accent:a})=>a};
`,ak=k.U.span.withConfig({displayName:"ThemeModal__Info",componentId:"sc-3c507124-4"})`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`,al=k.U.span.withConfig({displayName:"ThemeModal__Name",componentId:"sc-3c507124-5"})`
  font-size: 15px;
  font-weight: 600;
`,am=k.U.span.withConfig({displayName:"ThemeModal__Desc",componentId:"sc-3c507124-6"})`
  font-size: 12px;
  line-height: 1.3;
  color: ${({theme:a})=>a.colors.textDim};
`,an=k.U.span.withConfig({displayName:"ThemeModal__CheckWrapper",componentId:"sc-3c507124-7"})`
  width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: ${({$active:a})=>+!!a};
  color: ${({theme:a})=>a.colors.accentSoft};
  transition: opacity 0.2s ease;

  svg {
    width: 18px;
    height: 18px;
  }
`;function ao(){let a=(0,e.t)(),c=(0,e.g)(a=>a.ui.isThemeModalOpen),d=(0,e.g)(a=>a.ui.activeTheme),g=()=>a((0,f.M)());return(0,b.jsxs)(ac,{isOpen:c,onClose:g,title:"Тема оформления",subtitle:"Выберите визуальный стиль интерфейса",children:[(0,b.jsx)(ag,{children:af.D.map(({meta:c})=>{let e=c.id===d;return(0,b.jsxs)(ah,{type:"button",$active:e,onClick:()=>a((0,f.Z)(c.id)),children:[(0,b.jsx)(ai,{$bg:c.previewBg,children:(0,b.jsx)(aj,{$accent:c.previewAccent})}),(0,b.jsxs)(ak,{children:[(0,b.jsx)(al,{children:c.name}),(0,b.jsx)(am,{children:c.desc})]}),(0,b.jsx)(an,{$active:e,"aria-hidden":"true",children:(0,b.jsx)(w,{})})]},c.id)})}),(0,b.jsx)(aa,{children:(0,b.jsx)(ab,{type:"button",$variant:"save",onClick:g,children:"Готово"})})]})}let ap=k.U.div.withConfig({displayName:"Toast__ToastBanner",componentId:"sc-b75f7d22-0"})`
  position: fixed;
  bottom: calc(120px + env(safe-area-inset-bottom));
  left: 50%;
  transform: translateX(-50%)
    translateY(${({$visible:a})=>a?"0":"20px"});
  padding: 12px 22px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 600;
  opacity: ${({$visible:a})=>+!!a};
  pointer-events: none;
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
  z-index: 100;
  white-space: nowrap;

  ${({theme:a})=>a.mixins.toast}

  &::before {
    content: "${({theme:a})=>a.typography.toastPrefix}";
  }
  &::after {
    content: "${({theme:a})=>a.typography.toastSuffix}";
    font-size: 0.78em;
    opacity: 0.8;
  }
`;function aq(){let a=(0,e.g)(a=>a.ui.toast);return(0,b.jsx)(ap,{$visible:null!==a,role:"status","aria-live":"polite",children:a?.message??""})}a.s(["StopwatchApp",0,function(){!function(){let a=(0,e.t)(),{isLapDisabled:b,handleStartPause:d,handleLap:g,handleReset:i}=h();(0,c.useEffect)(()=>{let c=c=>{if("Escape"===c.key)return void a((0,f.k)());let e=c.target;(!e||"INPUT"!==e.tagName)&&("Space"===c.code?(c.preventDefault(),d()):"l"===c.key||"L"===c.key?b||g():("r"===c.key||"R"===c.key)&&i())},e=a=>a.preventDefault();return document.addEventListener("keydown",c),document.addEventListener("dblclick",e,{passive:!1}),()=>{document.removeEventListener("keydown",c),document.removeEventListener("dblclick",e)}},[a,g,i,d,b])}(),function(){let{totalMs:a,hasLaps:b}=(0,d.J)(),e=(0,c.useRef)(null);(0,c.useEffect)(()=>{if(!("setAppBadge"in navigator)||!("clearAppBadge"in navigator))return;if(!b){null!==e.current&&(navigator.clearAppBadge().catch(()=>{}),e.current=null);return}let c=Math.round(a/6e4);c!==e.current&&(e.current=c,navigator.setAppBadge(c).catch(()=>{}))},[b,a])}();let a=function(){let[a,b]=(0,c.useState)(!1);return(0,c.useEffect)(()=>{let a=window.visualViewport;if(!a)return;let c=()=>{b(window.innerHeight-a.height>120)};return a.addEventListener("resize",c),a.addEventListener("scroll",c),()=>{a.removeEventListener("resize",c),a.removeEventListener("scroll",c)}},[]),a}(),{canInstall:g,promptInstall:k}=function(){let a=(0,e.t)(),[b,d]=(0,c.useState)(null);(0,c.useEffect)(()=>{let a=i(192,!1),b=i(512,!1),c=i(180,!1),d=i(512,!0),e=document.querySelector('link[rel="apple-touch-icon"]');e||((e=document.createElement("link")).setAttribute("rel","apple-touch-icon"),document.head.appendChild(e)),e.setAttribute("href",c);let f=new URL("./",window.location.href).href,g=new Blob([JSON.stringify({name:"Секундомер",short_name:"Секундомер",description:"Секундомер с катами и сессиями",start_url:f,scope:f,display:"standalone",orientation:"portrait",background_color:"#000000",theme_color:"#000000",lang:"ru",icons:[{src:a,sizes:"192x192",type:"image/png",purpose:"any"},{src:b,sizes:"512x512",type:"image/png",purpose:"any"},{src:d,sizes:"512x512",type:"image/png",purpose:"maskable"}]})],{type:"application/manifest+json"}),h=URL.createObjectURL(g),j=document.createElement("link");return j.rel="manifest",j.href=h,document.head.appendChild(j),()=>{URL.revokeObjectURL(h),j.remove()}},[]),(0,c.useEffect)(()=>{if(!("serviceWorker"in navigator))return;let a=!!navigator.serviceWorker.controller;navigator.serviceWorker.register("./sw.js",{scope:"./"}).then(a=>{a.update(),document.addEventListener("visibilitychange",()=>{document.hidden||a.update()})}).catch(console.error);let b=()=>{a&&window.location.reload()};return navigator.serviceWorker.addEventListener("controllerchange",b),()=>{navigator.serviceWorker.removeEventListener("controllerchange",b)}},[]),(0,c.useEffect)(()=>{let b=a=>{a.preventDefault(),d(a)},c=()=>{d(null),a((0,j.x)("Установлено"))};return window.addEventListener("beforeinstallprompt",b),window.addEventListener("appinstalled",c),()=>{window.removeEventListener("beforeinstallprompt",b),window.removeEventListener("appinstalled",c)}},[a]);let f=(0,c.useCallback)(async()=>{if(b){await b.prompt();try{await b.userChoice}catch{}d(null)}},[b]);return{canInstall:null!==b,promptInstall:f}}();return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(Z,{canInstall:g,onInstallClick:k}),(0,b.jsx)(R,{kbOpen:a}),(0,b.jsx)(V,{kbOpen:a}),(0,b.jsx)(z,{}),(0,b.jsx)(aq,{}),(0,b.jsx)(ae,{}),(0,b.jsx)(ao,{})]})}],22118)}]);
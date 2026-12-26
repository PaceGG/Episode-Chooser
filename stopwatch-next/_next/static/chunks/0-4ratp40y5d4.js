(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,22118,a=>{"use strict";var b=a.i(43476),c=a.i(71645),d=a.i(97615),e=a.i(43174),f=a.i(1088),g=a.i(8426);function h(){let a=(0,e.t)(),b=(0,e.g)(a=>a.stopwatch.running),{isIdle:f,canLap:h,syncNow:i}=(0,d.J)(),j=(0,c.useCallback)(()=>{a((0,g.Q)({nowTs:Date.now()})),i()},[a,i]),k=(0,c.useCallback)(()=>{h&&(a((0,g.Z)({nowTs:Date.now()})),i())},[h,a,i]),l=(0,c.useCallback)(()=>{b||f||(a((0,g.x)()),i())},[a,f,b,i]);return{running:b,isResetDisabled:b||f,isLapDisabled:!h,handleStartPause:j,handleLap:k,handleReset:l}}function i(a,b=!1){let c=document.createElement("canvas");c.width=a,c.height=a;let d=c.getContext("2d");if(!d)return"";d.fillStyle="#000000",d.fillRect(0,0,a,a);let e=a/2,f=a/2,g=a*(b?.3:.34);d.lineWidth=a*(b?.05:.055),d.strokeStyle="#3b82f6",d.beginPath(),d.arc(e,f,g,0,2*Math.PI),d.stroke(),d.strokeStyle="#60a5fa",d.lineWidth=a*(b?.03:.035),d.lineCap="round";let h=.72*g,j=.92*g;[0,Math.PI/2,Math.PI,-Math.PI/2].forEach(a=>{d.beginPath(),d.moveTo(e+Math.cos(a)*h,f+Math.sin(a)*h),d.lineTo(e+Math.cos(a)*j,f+Math.sin(a)*j),d.stroke()});let k=-Math.PI/3;return d.strokeStyle="#f5f5f7",d.lineWidth=a*(b?.04:.045),d.beginPath(),d.moveTo(e,f),d.lineTo(e+Math.cos(k)*g*.72,f+Math.sin(k)*g*.72),d.stroke(),d.fillStyle="#f5f5f7",d.beginPath(),d.arc(e,f,a*(b?.03:.035),0,2*Math.PI),d.fill(),c.toDataURL("image/png")}var j=a.i(35923),k=a.i(97053);let l=()=>(0,b.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,b.jsx)("path",{d:"M12 3v12"}),(0,b.jsx)("path",{d:"M7 10l5 5 5-5"}),(0,b.jsx)("path",{d:"M5 21h14"})]}),m=()=>(0,b.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,b.jsx)("polygon",{points:"12 2 2 7 12 12 22 7 12 2"}),(0,b.jsx)("polyline",{points:"2 17 12 22 22 17"}),(0,b.jsx)("polyline",{points:"2 12 12 17 22 12"})]}),n=()=>(0,b.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,b.jsx)("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2"}),(0,b.jsx)("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]}),o=()=>(0,b.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:(0,b.jsx)("path",{d:"M4 8l8 8 8-8"})}),p=()=>(0,b.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:(0,b.jsx)("path",{d:"M4 16l8-8 8 8"})}),q=()=>(0,b.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",children:(0,b.jsx)("line",{x1:"5",y1:"12",x2:"19",y2:"12"})}),r=()=>(0,b.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",children:[(0,b.jsx)("line",{x1:"12",y1:"5",x2:"12",y2:"19"}),(0,b.jsx)("line",{x1:"5",y1:"12",x2:"19",y2:"12"})]}),s=()=>(0,b.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,b.jsx)("path",{d:"M3 6h18"}),(0,b.jsx)("path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}),(0,b.jsx)("path",{d:"M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"}),(0,b.jsx)("line",{x1:"10",y1:"11",x2:"10",y2:"17"}),(0,b.jsx)("line",{x1:"14",y1:"11",x2:"14",y2:"17"})]}),t=()=>(0,b.jsx)("svg",{viewBox:"0 0 24 24",fill:"currentColor",stroke:"currentColor",strokeWidth:"2.5",strokeLinejoin:"round",strokeLinecap:"round",children:(0,b.jsx)("path",{d:"M5 2.5v19l16-9.5z"})}),u=()=>(0,b.jsxs)("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:[(0,b.jsx)("rect",{x:"5",y:"4",width:"5",height:"16",rx:"1.5"}),(0,b.jsx)("rect",{x:"14",y:"4",width:"5",height:"16",rx:"1.5"})]}),v=()=>(0,b.jsx)("svg",{viewBox:"0 0 24 24",fill:"currentColor",children:(0,b.jsx)("path",{d:"M4 6.47 5.76 10H20v8H4zM22 4h-4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2z"})}),w=()=>(0,b.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:(0,b.jsx)("polyline",{points:"20 6 9 17 4 12"})}),x=()=>(0,b.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:(0,b.jsx)("path",{d:"M9 4 3 10l6 6M3 10h11a7 7 0 0 1 7 7v2"})}),y=()=>(0,b.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:(0,b.jsx)("path",{d:"M2 12h5c6 0 4-7 10-7h5m-3-3 3 3-3 3M7 12c6 0 4 7 10 7h5m-3-3 3 3-3 3"})}),z=k.U.footer.withConfig({displayName:"ControlsBar__ControlsFooter",componentId:"sc-71521f5d-0"})`
  position: relative;
  z-index: 1;
  padding: 16px 24px calc(20px + env(safe-area-inset-bottom));
  display: flex;
  gap: 18px;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
`,A=k.U.button.withConfig({displayName:"ControlsBar__RoundButton",componentId:"sc-71521f5d-1"})`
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
`;function B(){let{running:a,isResetDisabled:c,isLapDisabled:d,handleStartPause:e,handleLap:f,handleReset:g}=h();return(0,b.jsxs)(z,{children:[(0,b.jsx)(A,{type:"button",$variant:"danger",disabled:c,onClick:g,title:"Сброс","aria-label":"Сброс",children:(0,b.jsx)(s,{})}),(0,b.jsx)(A,{type:"button",$variant:"primary",onClick:e,title:a?"Пауза":"Старт","aria-label":a?"Пауза":"Старт",children:a?(0,b.jsx)(u,{}):(0,b.jsx)(t,{})}),(0,b.jsx)(A,{type:"button",disabled:d,onClick:f,title:"Кат","aria-label":"Кат",children:(0,b.jsx)(v,{})})]})}var C=a.i(75809);let D=k.U.span.withConfig({displayName:"LapCounter__Counter",componentId:"sc-feb3ea2-0"})`
  position: relative;
  display: inline-block;
  .reels {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: max-content;
    height: 1em;
    display: flex;
    justify-content: center;
    overflow: hidden;
    pointer-events: none;
    mask-image: linear-gradient(transparent, black 12%, black 88%, transparent);
  }
  .reels > span {
    flex: none;
    height: 1em;
  }
  .reels > span::before {
    content: attr(data-strip);
    white-space: pre;
    display: block;
    line-height: 1;
  }
  &:has(.reels:not(:empty)) > .reading {
    opacity: 0;
  }
`;function E({ms:a}){let{laps:d,history:f,running:g,accumulated:h}=(0,e.g)(a=>a.stopwatch),i=(0,c.useRef)({laps:d,history:f}),j=(0,c.useRef)(null),k=(0,c.useEffectEvent)(()=>a);return(0,c.useLayoutEffect)(()=>{let a=i.current;i.current={laps:d,history:f};let b=j.current;if(!b||a.laps===d||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let c=d.length>a.laps.length,e=c?a.history:f,g=c?a.laps:d,h=c?d:a.laps,l=e.find(({edit:a})=>"delete"===a.kind&&!g.some(b=>b.id===a.source)&&h.some(b=>b.id===a.source));if(!l)return;let m=k(),n=m+(c?1:-1)*l.before[0].time;if(n<0||(0,C.P)(n)===(0,C.P)(m))return;let o=function(a,b,c){let d=[],e=1,f=b>c,g=Math.min(b,c),h=Math.max(b,c),i=(0,C.P)(h);for(let b=i.length-1;b>=0;b--){let c=document.createElement("span");if(a.prepend(c),":"===i[b]){c.dataset.strip=":";continue}let j=10===e||600===e?6:10,k=Math.floor(g/1e3/e),l=Math.floor(h/1e3/e)-k,m=l<j?l:j+l%j;if(c.dataset.strip=Array.from({length:m+1},(a,b)=>(k+b)%j).join("\n"),e*=j,!m)continue;let n=(i.length-1-b)*26,o=[{transform:"translateY(0)"},{transform:"translateY("+-(100*m)+"%)"}];d.push(c.animate(f?o.reverse():o,{delay:245*!f,duration:630-n,easing:"cubic-bezier(.32,.02,.18,1)",fill:"both"}))}return d}(b,n,m),p=()=>{for(let a of o)a.cancel();b.replaceChildren()};return o[0].onfinish=p,()=>{o[0].onfinish=null,p()}},[f,d,g,h]),(0,b.jsxs)(D,{children:[(0,b.jsx)("span",{className:"reading",children:(0,C.P)(a)}),(0,b.jsx)("span",{"aria-hidden":"true",className:"reels",ref:j})]})}let F=k.U.div.withConfig({displayName:"SessionChip__ChipContainer",componentId:"sc-65805638-0"})`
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
`,G=k.U.span.withConfig({displayName:"SessionChip__ProgressFill",componentId:"sc-65805638-1"})`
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
`,H=k.U.span.withConfig({displayName:"SessionChip__ChipOverlay",componentId:"sc-65805638-2"})`
  pointer-events: none;
  ${({theme:a})=>a.mixins.sessionChipOverlay}
`,I=k.U.span.withConfig({displayName:"SessionChip__ChipLabel",componentId:"sc-65805638-3"})`
  position: relative;
  z-index: 2;
`,J=k.U.span.withConfig({displayName:"SessionChip__ChipValue",componentId:"sc-65805638-4"})`
  position: relative;
  z-index: 2;
  font-weight: 600;
  transition: color 0.2s ease;

  ${({theme:a})=>a.mixins.sessionChipValue}
`;function K(){let a,g,h,i,j,k,l=(0,e.t)(),{hasStarted:m,sessionProgressPercent:n,sessionDiffMinutes:o,isOvertime:p}=(0,d.J)(),q=(a=(0,c.useRef)(null),g=(0,c.useRef)(n),h=(0,c.useRef)(n),i=(0,c.useRef)(null),j=(0,c.useRef)(null),k=b=>{if(!a.current)return;let c=Math.max(0,Math.min(1,b/100));a.current.style.transform=`scaleX(${c})`},(0,c.useLayoutEffect)(()=>{k(g.current)},[]),(0,c.useEffect)(()=>{if(h.current=n,.001>Math.abs(h.current-g.current)){g.current=h.current,k(g.current);return}if(null!==i.current)return;j.current=performance.now();let a=b=>{let c=j.current??b;j.current=b;let d=Math.min(.05,Math.max(0,(b-c)/1e3)),e=h.current,f=g.current,l=e-f;if(.001>Math.abs(l)){g.current=e,k(e),i.current=null,j.current=null;return}let m=f+l*(1-Math.exp(-10*d));g.current=m,k(m),i.current=requestAnimationFrame(a)};i.current=requestAnimationFrame(a)},[n]),(0,c.useEffect)(()=>()=>{null!==i.current&&(cancelAnimationFrame(i.current),i.current=null)},[]),a),r="—";m&&(r=0===o?"0 мин":o>0?`+${o} мин`:`${o} мин`);let s=()=>l((0,f.K)());return(0,b.jsxs)(F,{role:"button",tabIndex:0,"data-overtime":p,onClick:s,onKeyDown:a=>{("Enter"===a.key||" "===a.key)&&(a.preventDefault(),s())},title:"Изменить длительность сессии",children:[(0,b.jsx)(G,{ref:q,$overtime:p}),(0,b.jsx)(H,{}),(0,b.jsx)(I,{className:"label",children:"Время контента:"}),(0,b.jsx)(J,{"data-overtime":p,children:r})]})}let L=k.U.div.withConfig({displayName:"TimeAdjustPanel__PanelContainer",componentId:"sc-f3339cb8-0"})`
  margin-top: ${({$kbOpen:a})=>a?"10px":"22px"};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  width: 100%;
  max-width: 360px;
`,M=k.U.div.withConfig({displayName:"TimeAdjustPanel__AdjustRow",componentId:"sc-f3339cb8-1"})`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
`,N=k.U.button.withConfig({displayName:"TimeAdjustPanel__AdjustButton",componentId:"sc-f3339cb8-2"})`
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
`,O=k.U.div.withConfig({displayName:"TimeAdjustPanel__InputWrap",componentId:"sc-f3339cb8-3"})`
  flex: 1;
`,P=k.U.input.withConfig({displayName:"TimeAdjustPanel__MinutesInput",componentId:"sc-f3339cb8-4"})`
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
`;function Q({kbOpen:a}){let{adjustInput:f,handleInputChange:h,handleMinus:i,handlePlus:j,handleRoundDown:k,handleRoundUp:l}=function(){let a=(0,e.t)(),b=(0,e.g)(a=>a.stopwatch.adjustInput),{syncNow:f}=(0,d.J)(),h=(0,c.useCallback)(()=>{let a=parseInt(b,10);return Number.isNaN(a)||a<0?0:a},[b]),i=(0,c.useCallback)(b=>{a((0,g.t)(b))},[a]),j=(0,c.useCallback)(()=>{a((0,g.q)({deltaMinutes:-h(),nowTs:Date.now()})),f()},[a,h,f]),k=(0,c.useCallback)(()=>{a((0,g.q)({deltaMinutes:h(),nowTs:Date.now()})),f()},[a,h,f]);return{adjustInput:b,handleInputChange:i,handleMinus:j,handlePlus:k,handleRoundDown:(0,c.useCallback)(()=>{a((0,g.I)({direction:"down",nowTs:Date.now()})),f()},[a,f]),handleRoundUp:(0,c.useCallback)(()=>{a((0,g.I)({direction:"up",nowTs:Date.now()})),f()},[a,f])}}();return(0,b.jsxs)(L,{$kbOpen:a,children:[(0,b.jsx)(K,{}),(0,b.jsxs)(M,{children:[(0,b.jsx)(N,{type:"button",onClick:k,title:"Округлить вниз",children:(0,b.jsx)(o,{})}),(0,b.jsx)(N,{type:"button",onClick:i,title:"Минус",children:(0,b.jsx)(q,{})}),(0,b.jsx)(O,{children:(0,b.jsx)(P,{type:"text",inputMode:"numeric",pattern:"[0-9]*","aria-label":"Минуты корректировки",value:f,onChange:a=>h(a.target.value),onKeyDown:a=>{"Enter"===a.key&&(a.preventDefault(),a.currentTarget.blur())}})}),(0,b.jsx)(N,{type:"button",onClick:j,title:"Плюс",children:(0,b.jsx)(r,{})}),(0,b.jsx)(N,{type:"button",onClick:l,title:"Округлить вверх",children:(0,b.jsx)(p,{})})]})]})}let R=k.U.main.withConfig({displayName:"MainDisplay__DisplaySection",componentId:"sc-778a42e4-0"})`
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
`,S=k.U.div.withConfig({displayName:"MainDisplay__LapLabel",componentId:"sc-778a42e4-1"})`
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
`,T=k.U.div.withConfig({displayName:"MainDisplay__LapTime",componentId:"sc-778a42e4-2"})`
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
`,U=k.U.div.withConfig({displayName:"MainDisplay__TotalTime",componentId:"sc-778a42e4-3"})`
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
`;function V({kbOpen:a}){let c=(0,e.g)(a=>a.stopwatch.laps.length),{totalMs:f,currentLapMs:g,isPaused:h,hasStarted:i,hasLaps:j}=(0,d.J)(),k="";return j?k=`КАТ ${c+1}`:i&&(k="ТЕКУЩИЙ КАТ"),(0,b.jsxs)(R,{children:[(0,b.jsx)(S,{$visible:!!k,children:k}),(0,b.jsx)(T,{"data-current":"",$paused:h,$kbOpen:a,children:(0,b.jsx)(E,{ms:g})}),(0,b.jsx)(U,{$visible:j,children:j?`Общее: ${(0,C.P)(f,!0)}`:""}),(0,b.jsx)("div",{className:"adjust-wrap",style:{display:"contents"},children:(0,b.jsx)(Q,{kbOpen:a})})]})}function W(a){return new Map(Array.from(a.querySelectorAll("[data-row]"),a=>[a.dataset.row,a]))}function X(a){let b=a.getBoundingClientRect(),c=Array.from(a.querySelectorAll(".idx,.totval,.lapval"),a=>{let c=getComputedStyle(a),d=a.getBoundingClientRect();return{text:a.innerText,color:c.color,font:c.fontWeight+" "+c.fontSize+" "+c.fontFamily,x:("right"===c.textAlign?d.right:d.left)-b.left,y:d.top+d.height/2-b.top,right:"right"===c.textAlign,time:a.classList.contains("lapval")}});return{rect:b,cells:c}}var Y=a.i(26486);let Z=k.U.div.withConfig({displayName:"ModalBase__Backdrop",componentId:"sc-caab66ce-0"})`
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
`,$=k.U.div.withConfig({displayName:"ModalBase__ModalCard",componentId:"sc-caab66ce-1"})`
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
  &:focus {
    outline: none;
  }
  max-height: 100%;
  overflow-y: auto;
`,_=k.U.div.withConfig({displayName:"ModalBase__ModalActions",componentId:"sc-caab66ce-2"})`
  display: flex;
  gap: 10px;
  margin-top: 20px;
`,aa=k.U.button.withConfig({displayName:"ModalBase__ModalButton",componentId:"sc-caab66ce-3"})`
  flex: 1;
  &:disabled {
    opacity: 0.45;
    cursor: default;
  }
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
`;function ab({isOpen:a,onClose:d,title:e,subtitle:f,children:g}){let h=(0,c.useRef)(null);return(0,c.useEffect)(()=>{let b=h.current;if(!a||!b)return;let c=document.activeElement,d=window.visualViewport;function e(){b&&d&&(b.style.height=d.height+"px",b.style.top=d.offsetTop+"px")}return e(),d?.addEventListener("resize",e),d?.addEventListener("scroll",e),b.querySelector("[role=dialog]")?.focus({preventScroll:!0}),()=>{d?.removeEventListener("resize",e),d?.removeEventListener("scroll",e),c instanceof HTMLElement&&c.isConnected&&c.focus({preventScroll:!0})}},[a]),(0,b.jsx)(Z,{ref:h,onKeyDown:a=>{if("Tab"!==a.key)return;let b=a.currentTarget.querySelectorAll('button:enabled,input:enabled,[tabindex="0"]'),c=b[0],d=b[b.length-1];a.shiftKey&&(a.target===c||a.target===a.currentTarget.firstElementChild)?(a.preventDefault(),d?.focus()):a.shiftKey||a.target!==d||(a.preventDefault(),c?.focus())},inert:!a,$isOpen:a,onClick:a=>{a.target===a.currentTarget&&d()},children:(0,b.jsxs)($,{tabIndex:-1,role:"dialog","aria-modal":"true","aria-label":e,children:[(0,b.jsx)("h3",{children:e}),(0,b.jsx)("p",{children:f}),g]})})}let ac=k.U.div.withConfig({displayName:"SplitModal__Form",componentId:"sc-a15e0227-0"})`
  text-align: center;
  color: ${({theme:a})=>a.colors.text};
  .parts {
    display: flex;
    justify-content: space-between;
    gap: 4px;
    font-size: 12px;
  }
  .parts strong {
    display: block;
    margin-top: 5px;
    font-size: clamp(14px, 4.2vw, 19px);
    font-variant-numeric: tabular-nums;
  }
  .parts span:first-child {
    color: var(--editor-accent);
  }
  [role="slider"] {
    touch-action: none;
    height: 48px;
    display: grid;
    align-items: center;
    cursor: ew-resize;
    margin: 8px 0;
    padding: 0 10px;
  }
  .track {
    height: var(--rail-height, 6px);
    border-radius: var(--editor-radius);
    position: relative;
    background: var(--rail-bg, #8886);
  }
  .fill {
    height: 100%;
    width: var(--position);
    border-radius: inherit;
    background: var(--editor-fill);
  }
  .thumb {
    position: absolute;
    left: var(--position);
    top: 50%;
    transform: translate(-50%, -50%);
    width: var(--thumb-size, 20px);
    aspect-ratio: 1;
    border-radius: var(--editor-radius);
    background: var(--editor-accent);
    box-shadow: var(--editor-shadow);
  }
  [role="slider"]:active .thumb {
    scale: 1.08;
  }
  label {
    display: flex;
    gap: 8px;
    align-items: center;
    justify-content: center;
  }
  [role="alert"] {
    color: var(--editor-danger);
    font-size: 12px;
    margin-top: 6px;
  }
`,ad=k.U.input.withConfig({displayName:"SplitModal__Input",componentId:"sc-a15e0227-1"})`
  font: inherit;
  font-size: 18px;
  text-align: center;
  color: inherit;
  padding: 11px 6px;
  min-width: 0;
  width: 65%;
  border: 1px solid transparent;
  border-radius: 12px;
  ${({theme:a})=>a.mixins.modalInput}
`;function ae(a){return(0,C.P)(a)+(a%1e3?"."+String(a%1e3).padStart(3,"0"):"")}function af({ms:a,number:d,onClose:e,onSplit:f}){let g=(0,Y.g)(a),h=Math.floor((a-1)/g),[i,j]=(0,c.useState)(Math.max(1,Math.floor(a/g/2))),[k,l]=(0,c.useState)(null),[m,n]=(0,c.useState)(!1),o=a=>Number.isInteger(a)&&a>=1&&a<=h,p=null!==k&&!o(Number(k)),q=(0,c.useRef)(null),r=(0,c.useRef)(null),s=a=>String(a).padStart(2,"0");function t(a){j(Math.max(1,Math.min(h,a))),l(null)}let u=h<=1?50:100*(i-1)/(h-1);return(0,b.jsxs)(ab,{isOpen:!0,onClose:e,title:"Разделение ката №"+s(d),subtitle:ae(a),children:[(0,b.jsxs)(ac,{"data-split":"",children:[(0,b.jsxs)("div",{className:"parts",children:[(0,b.jsxs)("span",{children:["КАТ ",s(d),(0,b.jsx)("strong",{children:ae(i*g)})]}),(0,b.jsxs)("span",{children:["КАТ ",s(d+1),(0,b.jsx)("strong",{children:ae(a-i*g)})]})]}),(0,b.jsx)("div",{role:"slider",tabIndex:0,"aria-label":"Длительность первой части","aria-valuemin":1,"aria-valuemax":h,"aria-valuenow":i,"aria-valuetext":ae(i*g),onPointerDown:a=>{a.isPrimary&&0===a.button&&(r.current?.blur(),a.currentTarget.setPointerCapture(a.pointerId),q.current={x:a.clientX,start:i,width:a.currentTarget.firstElementChild.getBoundingClientRect().width,id:a.pointerId})},onPointerMove:a=>{let b=q.current;b?.id===a.pointerId&&b.width&&(a.clientX!==b.x||i!==b.start)&&t(b.start+Math.round((a.clientX-b.x)*(h-1)/b.width))},onLostPointerCapture:()=>q.current=null,onKeyDown:a=>{let b={ArrowLeft:i-1,ArrowRight:i+1,ArrowDown:i-1,ArrowUp:i+1,Home:1,End:h};Object.hasOwn(b,a.key)&&(a.preventDefault(),t(b[a.key]))},children:(0,b.jsxs)("div",{className:"track",style:{"--position":u+"%"},children:[(0,b.jsx)("div",{className:"fill"}),(0,b.jsx)("div",{className:"thumb"})]})}),(0,b.jsxs)("label",{children:[(0,b.jsx)(ad,{ref:r,type:"text",inputMode:"numeric","aria-label":"Первая часть","aria-invalid":!m&&p,value:m||p?k??String(i):ae(i*g),onFocus:a=>{n(!0);let b=a.currentTarget;requestAnimationFrame(()=>b.select())},onChange:a=>{let b=a.target.value.replace(/\D/g,"");l(b),o(Number(b))&&j(Number(b))},onBlur:()=>{n(!1),p||l(null)},onKeyDown:a=>{"Enter"===a.key&&(a.preventDefault(),a.currentTarget.blur())}}),6e4===g?"мин":1e3===g?"сек":"мс"]}),p&&!m&&(0,b.jsxs)("div",{role:"alert",children:["Введите число от 1 до ",h]})]}),(0,b.jsxs)(_,{children:[(0,b.jsx)(aa,{type:"button",$variant:"save",disabled:p,onClick:()=>f(i*g),children:"Разделить"}),(0,b.jsx)(aa,{type:"button",$variant:"cancel",onClick:e,children:"Отмена"})]})]})}var ag=a.i(64645),ah=a.i(19227);function ai({id:a,selected:b,paused:d}){let f=(0,e.t)(),h=(0,c.useRef)(1e4);return(0,c.useLayoutEffect)(()=>{let c=0,e=null;b&&(h.current=1e4);let i=document.querySelectorAll('[data-undo="'+a+'"]'),j=window.matchMedia("(prefers-reduced-motion: reduce)").matches,k=()=>{let a=Math.min(1,h.current/180);for(let b of i){b.style.setProperty("--remaining",100*h.current/1e4+"%");let c=b.closest("[data-deleted]");c?(c.style.opacity=String(a),!j&&a<1&&(c.style.height=42*a+"px",c.style.overflow="hidden")):b.style.opacity=String(a)}},l=()=>{null!==e&&(h.current=Math.max(0,e-performance.now()),k(),h.current<=0?f((0,g.c)(a)):c=requestAnimationFrame(l))},m=()=>{cancelAnimationFrame(c),null!==e&&(h.current=Math.max(0,e-performance.now()),e=null)},n=()=>{m(),k(),document.hidden||d||b||(e=performance.now()+h.current,c=requestAnimationFrame(l))};return n(),document.addEventListener("visibilitychange",n),()=>{m(),document.removeEventListener("visibilitychange",n)}},[f,a,d,b]),null}let aj=k.U.section.withConfig({displayName:"LapsList__LapsContainer",componentId:"sc-5957283f-0"})`
  position: relative;
  z-index: 1;
  max-height: ${({$kbOpen:a})=>a?"0px":"calc(42px * 4)"};
  overflow-y: ${({$kbOpen:a})=>a?"hidden":"auto"};
  padding: 0 20px;
  container-type: inline-size;
  &[data-expanded="true"] {
    flex: 1;
    min-height: 0;
    max-height: 100dvh;
  }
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
`,ak=k.U.div.withConfig({displayName:"LapsList__LapRow",componentId:"sc-5957283f-1"})`
  display: grid;
  transition:
    background-color 0.16s,
    box-shadow 0.16s;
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
  position:relative;
  grid-template-columns: minmax(26px, 10%) max-content 1fr auto;
  gap: 5px;
  &[data-lap] {
    isolation: isolate;
  }
  .hit {
    position: absolute;
    inset: 0;
    cursor: pointer;
    border: 0;
    background: none;
    padding: 0;
  }
  .hit:disabled {
    cursor: default;
  }
  .idx,
  .lapval,
  .totval {
    pointer-events: none;
  }
  .actions {
    grid-column: 4;
    display: flex;
    position: relative;
    z-index: 2;
  }
  button:not(.hit) {
    position: relative;
    width: 40px;
    height: 40px;
    padding: 4px;
    cursor: pointer;
    color: var(--editor-accent);
    display: grid;
    place-items: center;
    background: none;
    border: 0;
    isolation: isolate;
    animation: lap-show 160ms ease-out;
  }
  button.delete {
    color: var(--editor-danger);
  }
  button:not(.hit)::before {
    content: "";
    position: absolute;
    inset: 3px;
    background: var(--editor-control);
    border-radius: var(--editor-radius);
    z-index: -2;
    box-shadow: var(--editor-shadow);
  }
  button[data-undo]::before {
    --tint: color-mix(in srgb, var(--editor-fill) 42%, transparent);
    background:
      var(--undo-fill, linear-gradient(var(--tint), var(--tint))) left center /
        var(--remaining, 100%) 100% no-repeat,
      var(--editor-control);
  }
  svg {
    width: 19px;
    height: 19px;
    pointer-events: none;
  }
  &[data-selected="true"] {
    background: var(--editor-selection);
    outline: 1px solid var(--editor-accent);
    outline-offset: -1px;
    box-shadow: inset 3px 0 var(--editor-accent);
  }
  &[data-animating] button:not([data-undo]) {
    pointer-events: none;
  }
  &[data-dragging] {
    opacity: 0.3;
  }
  &[data-sum] {
    background: var(--editor-selection);
    outline: 2px solid var(--editor-accent);
    outline-offset: -2px;
  }
  &[data-sum] > * {
    visibility: hidden;
  }
  &[data-sum]::after {
    content: attr(data-sum);
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    width: auto;
    height: auto;
    color: var(--editor-accent);
    background: none;
    opacity: 1;
    transform: none;
    font: 600 clamp(11px, 3.6vw, 16px) system-ui;
  }
  &[data-deleted] {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
  }
  &[data-deleted] span {
    opacity: 0.68;
  }
  @container (max-width:360px) {
    &[data-actions="3"] .totval {
      display: none;
    }
  }
  @container (max-width:320px) {
    &[data-actions="2"] .totval {
      display: none;
    }
  }
  @container (max-width:270px) {
    &[data-actions]:not([data-actions="0"]) .totval {
      display: none;
    }
    button:not(.hit) {
      width: 34px;
    }
  }
`,al=k.U.div.withConfig({displayName:"LapsList__EmptyState",componentId:"sc-5957283f-2"})`
  text-align: center;
  font-size: 13px;
  padding: 24px 0;
  letter-spacing: 1px;

  ${({theme:a})=>a.mixins.emptyLaps}
`;function am({kbOpen:a}){let d,h,i,k,l,{laps:m,order:n,history:o,paused:p,running:q}=(0,e.g)(a=>a.stopwatch),r=(0,e.t)(),[t,u]=(0,c.useState)(!1),v=(0,e.g)(a=>a.ui.isSessionModalOpen||a.ui.isThemeModalOpen||t),[w,z]=(0,c.useState)(null),[A,B]=(0,c.useState)(!1),[D,E]=(0,c.useState)(!1),F=(0,c.useRef)(null),G=p&&m.some(a=>a.id===w)?w:null,{bestIndex:H,worstIndex:I}=(0,c.useMemo)(()=>(0,C.$)(m),[m]),J=(0,c.useMemo)(()=>(0,ah.p)(o),[o]),K=new Map(m.map((a,b)=>[a.id,{lap:a,i:b}])),L=new Map(J.flatMap(a=>a.parts.map(b=>[b,a]))),M=(0,c.useCallback)(()=>{u(!1),z(null),E(!1)},[]),N=(0,c.useCallback)(()=>{t?u(!1):v?r((0,f.k)()):M()},[M,v,r,t]),O=function(a,b,d,e){let f=(0,c.useEffectEvent)(e),[g,h]=(0,c.useState)(!1);return(0,c.useEffect)(()=>{let c=a.current;if(!c||!d.length)return;let e=new AbortController,{signal:g}=e,i=null,j=null,k=null,l=0,m=0,n=0,o=0,p=!1,q=!1,r=a=>String(d.indexOf(a)+1).padStart(2,"0"),s=d.find(a=>a.id===b);function t(){let a,b,e=(a=n,b=o,document.elementFromPoint(a,b)?.closest("[data-lap]")),f=e&&e!==i?.row&&!e.hasAttribute("data-animating")&&c?.contains(e)?e:null;if(f===k)return;k&&delete k.dataset.sum,k=f;let g=d.find(a=>a.id===k?.dataset.lap);k&&g&&s&&(k.dataset.sum=(0,C.P)(g.time)+" + "+(0,C.P)(s.time)+" = "+(0,C.P)(g.time+s.time))}function u(){i&&(p=!0,i.row.dataset.lap===b&&s&&!(d.length<2)&&((j=document.createElement("div")).dataset.dragCard="",j.textContent="№"+r(s)+" · "+(0,C.P)(s.time),document.body.appendChild(j),i.row.dataset.dragging="",h(!0),i.touch&&navigator.vibrate?.(15),function a(){if(!j||!c)return;let b=c.getBoundingClientRect();if(q&&n>=b.left&&n<=b.right&&o>=b.top&&o<=b.bottom){let a=Math.max(0,o-b.bottom+36)-Math.max(0,b.top+36-o);a&&(c.scrollTop+=.27*a)}t(),j.style.transform="translate3d("+Math.max(4,Math.min(innerWidth-j.offsetWidth-4,n-j.offsetWidth/2))+"px,"+Math.max(2,o-48-j.offsetHeight/2)+"px,0)",m=requestAnimationFrame(a)}()))}function v(a,b){i&&(n=a,o=b,Math.hypot(n-i.x,o-i.y)>5&&(q=!0,j||(i.touch?(p=!0,w(!1)):u())))}function w(a){if(clearTimeout(l),cancelAnimationFrame(m),!i)return;let b=i.row;delete b.dataset.dragging,j&&a&&t();let c=a&&q&&d.find(a=>a.id===k?.dataset.lap);if(k&&delete k.dataset.sum,j){let a=(c&&k?k:b).getBoundingClientRect(),d=j.style.transform,e="translate("+(a.left+a.right-j.offsetWidth)/2+"px,"+(a.top+a.bottom-j.offsetHeight)/2+"px) scale("+(c?.15:.95)+")",g=j;g.animate([{transform:d},{transform:e,opacity:0}],{duration:210*!matchMedia("(prefers-reduced-motion: reduce)").matches,easing:"ease-in",fill:"forwards"}).onfinish=()=>g.remove(),c&&s&&(i.touch&&navigator.vibrate?.([18,35,18]),f(s.id,c.id,"Каты №"+r(c)+" ("+(0,C.P)(c.time)+") + №"+r(s)+" ("+(0,C.P)(s.time)+") = "+(0,C.P)(c.time+s.time)+" объединены")),h(!1)}k=null,j=null,i=null}let x=()=>w(!1);for(let a of(document.addEventListener("visibilitychange",x,{signal:g}),c.addEventListener("pointerdown",function(a){if(!a.isPrimary||0!==a.button||j)return;p=!1;let b=a.target,c=b.closest("[data-lap]");c&&b.matches(".hit:enabled")&&(q=!1,n=a.clientX,o=a.clientY,(i={x:n,y:o,row:c,touch:"mouse"!==a.pointerType}).touch&&(l=window.setTimeout(u,400)))},{signal:g}),c.addEventListener("click",a=>{p&&a.detail&&(a.stopPropagation(),a.preventDefault(),p=!1)},{capture:!0,signal:g}),c.addEventListener("touchmove",a=>{if(1!==a.touches.length)return x();j&&a.preventDefault();let b=a.touches[0];v(b.clientX,b.clientY)},{signal:g,passive:!1}),window.addEventListener("pointermove",a=>{i&&!i.touch&&v(a.clientX,a.clientY)},{signal:g}),window.addEventListener("pointerup",a=>{i&&a.isPrimary&&(n=a.clientX,o=a.clientY,w(!0))},{signal:g}),window.addEventListener("keydown",a=>{j&&(a.preventDefault(),a.stopImmediatePropagation(),"Escape"===a.key&&x())},{signal:g,capture:!0}),["pointercancel","blur","resize"]))window.addEventListener(a,x,{signal:g});return()=>{e.abort(),x()}},[a,b,d]),g}(F,v?null:G,m,(a,b,c)=>S({kind:"merge",source:a,target:b},c));d=Number(!!G)+Number(v),h=(0,c.useRef)(!1),i=(0,c.useRef)(0),(0,c.useEffect)(()=>{let a=()=>{if(h.current){h.current=!1;return}i.current&&(i.current--,N())},b=a=>{"Escape"!==a.key||!d||document.querySelector("[data-drag-card]")||(a.preventDefault(),N())};return window.addEventListener("popstate",a),window.addEventListener("keydown",b,!0),()=>{window.removeEventListener("popstate",a),window.removeEventListener("keydown",b,!0)}},[d,N]),(0,c.useEffect)(()=>{for(;i.current<d;)window.history.pushState({...window.history.state,lapLayer:++i.current},"");if(i.current>d){let a=d-i.current;i.current=d,h.current=!0,window.history.go(a)}},[d]),(0,c.useEffect)(()=>{let a=a=>{let b=a.target;F.current?.contains(b)||b.closest("[role=dialog]")||v||M()},b=()=>B(!1),c=a=>{!v&&!a.defaultPrevented&&!a.ctrlKey&&!a.metaKey&&!a.target?.closest("input,button,[role=slider]")&&["Space","KeyL","KeyR"].includes(a.code)&&M()};return document.addEventListener("keydown",c,!0),document.addEventListener("pointerdown",a),window.addEventListener("pointerup",b),window.addEventListener("pointercancel",b),window.addEventListener("blur",b),()=>{document.removeEventListener("keydown",c,!0),document.removeEventListener("pointerdown",a),window.removeEventListener("pointerup",b),window.removeEventListener("pointercancel",b),window.removeEventListener("blur",b)}},[M,v]);let P=(0,c.useRef)(m),Q=(0,c.useRef)(null);(0,c.useLayoutEffect)(()=>{let a=F.current,b=P.current;P.current=m;let c=Q.current??(m.length>b.length?m.at(-1)?.id:null);if(Q.current=null,!a||!c)return;let d=a.querySelector('[data-row="'+CSS.escape(c)+'"]');if(!d)return;let e=()=>{let b=d.offsetTop,c=b+d.offsetHeight;c>a.scrollTop+a.clientHeight&&(a.scrollTop=c-a.clientHeight),b<a.scrollTop&&(a.scrollTop=b)};e();let f=new ResizeObserver(e);f.observe(a);let g=setTimeout(()=>f.disconnect(),400);return()=>{clearTimeout(g),f.disconnect()}},[m]);let R=(k=(0,c.useRef)(null),l=(0,c.useRef)(new Map),(0,c.useLayoutEffect)(()=>{let a=l.current;return()=>{for(let b of a.values())b.abort();a.clear()}},[]),(0,c.useLayoutEffect)(()=>{let a=k.current;if(k.current=null,!a||!F.current){if(!m.length&&!F.current?.querySelector("[data-deleted]"))for(let a of l.current.values())a.abort();return}let{edit:b,reverse:c,before:d}=a,e=W(F.current),f=[b.source];"split"===b.kind&&f.push(b.second),"merge"===b.kind&&f.push(b.target);let g=new AbortController,{signal:h}=g;for(let a of f)l.current.get(a)?.abort(),l.current.set(a,g);let i=matchMedia("(prefers-reduced-motion: reduce)").matches,j=i?90:300,n=getComputedStyle(document.body).getPropertyValue("--lap-ease").trim()||"ease-out";for(let[a,g]of e){let e=f.includes(a),k=d.get(a),l=k??d.get(b.source),m=l&&!(c&&"merge"===b.kind&&a===b.source)?l.rect.top-g.getBoundingClientRect().top:0;if(!e&&!m)continue;if(!i&&e&&"split"===b.kind&&a===b.source){let a=g.animate([{transform:"scaleY(1)",transformOrigin:"top"},{transform:"scaleY(1.32)",transformOrigin:"top",offset:.42},{transform:"scaleY(1)",transformOrigin:"top"}],{duration:j,composite:"add",easing:n});h.addEventListener("abort",()=>a.cancel(),{once:!0})}let o="delete"===b.kind&&e;if(e){g.dataset.animating="";let a=()=>delete g.dataset.animating,b=setTimeout(a,j);h.addEventListener("abort",()=>{clearTimeout(b),a()},{once:!0})}if(e&&!o){let a=g.animate([{boxShadow:"inset 0 0 0 2px var(--editor-accent)"},{boxShadow:"inset 0 0 0 0 transparent"}],{duration:i?90:580,easing:n});h.addEventListener("abort",()=>a.cancel(),{once:!0})}let p=g.animate([{opacity:o||!k?0:1,transform:i?"none":"translateY("+m+"px) scaleY("+(k||o?1:.4)+")",backgroundColor:e?"var(--editor-selection)":"transparent"},{opacity:1,transform:"none",backgroundColor:"transparent"}],{duration:o&&!i?550:j,easing:n});h.addEventListener("abort",()=>p.cancel(),{once:!0})}if(!i&&"merge"===b.kind&&c){let a=d.get(b.target),c=e.get(b.source);if(c&&a){let b=c.getBoundingClientRect(),d=c.animate([{translate:"0 "+(a.rect.top-b.top)+"px",scale:.2,opacity:0},{translate:"0 0",scale:1,opacity:1}],{duration:j,easing:n});h.addEventListener("abort",()=>d.cancel(),{once:!0})}}if(!i&&"delete"===b.kind){let a=e.get(b.source),f=c&&a?X(a):d.get(b.source);f&&function({rect:a,cells:b},c,d){let e=document.createElement("canvas"),f=e.getContext("2d",{willReadFrequently:!0}),g=document.querySelector("[data-current]");if(!f||!g||!b.length)return;let h=parseFloat(getComputedStyle(document.body).getPropertyValue("--grain-size"))||2,i=g.getBoundingClientRect(),j=e.width=Math.ceil(a.width),k=e.height=Math.ceil(a.height);for(let a of(f.textBaseline="middle",b))f.fillStyle=a.color,f.font=a.font,f.textAlign=a.right?"right":"left",f.fillText(a.text,a.x,a.y);let l=f.getImageData(0,0,j,k).data,m=[];for(let a=0;a<l.length;a+=4){if(l[a+3]<50)continue;let b=a/4%j,c=Math.floor(a/4/j);m.push({x:b,y:c,dx:70*Math.random()-20,dy:-(70*Math.random())+8,delay:b/j*.35+.16*Math.random(),color:"rgb("+l[a]+","+l[a+1]+","+l[a+2]+")"})}e.width=innerWidth,e.height=innerHeight,e.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:1050",document.body.append(e);let n=b.find(a=>a.time),o=performance.now(),p=0,q=Math.max(1,Math.floor(m.length/(innerWidth<600?850:1400)));p=requestAnimationFrame(function b(d){let g=Math.min(1,Math.max(0,(d-o)/550)),j=c?1-g:g;f.clearRect(0,0,e.width,e.height);for(let b=0;b<m.length;b+=q){let c=m[b],d=Math.max(0,(j-c.delay)/.49);d>=1||(f.globalAlpha=1-d,f.fillStyle=c.color,f.fillRect(a.left+c.x+c.dx*d,a.top+c.y+c.dy*d,h,h))}f.globalAlpha=1-j,f.font=n.font,f.fillStyle=n.color,f.fillText(n.text,(1-j)*(a.left+n.x)+j*(i.left+i.width/2)+50*Math.sin(Math.PI*j),(1-j)*(a.top+n.y)+j*(i.top+i.height/2)-35*Math.sin(Math.PI*j)),g<1?p=requestAnimationFrame(b):e.remove()}),d.addEventListener("abort",()=>{cancelAnimationFrame(p),e.remove()},{once:!0})}(f,c,h)}setTimeout(()=>{for(let a of f)l.current.get(a)===g&&l.current.delete(a)},700)},[F,m]),function(a,b=!1){F.current&&(k.current={edit:a,reverse:b,before:new Map(Array.from(W(F.current),([a,b])=>[a,X(b)]))})});function S(a,b){Q.current="split"===a.kind?a.second:"merge"===a.kind?a.target:a.source,R(a),r((0,g.m)(a)),r((0,j.x)(b)),M()}let T=G?K.get(G):null,U=a=>String(a).padStart(2,"0");return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(aj,{ref:F,"data-editor":"","data-expanded":D&&!!G,$kbOpen:a,"aria-label":"Список катов",onContextMenu:a=>a.preventDefault(),children:n.length?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(ak,{onClick:M,children:[(0,b.jsx)("div",{className:"hdr",children:"№"}),(0,b.jsx)("div",{className:"hdr",children:"КАТ"}),(0,b.jsx)("div",{className:"hdr",style:{textAlign:"right"},children:"ОБЩЕЕ"})]}),n.map(a=>{let c=K.get(a),d=L.get(a),e=G===a,f=d&&(0,b.jsx)("button",{type:"button","aria-label":"Отменить изменение","data-undo":d.id,onPointerDown:()=>B(!0),onClick:()=>{var a;a=Date.now(),Q.current=d.edit.source,R(d.edit,!0),r((0,g.D)({id:d.id,now:a})),M()},children:(0,b.jsx)(x,{})});if(!c)return d?.edit.kind==="delete"?(0,b.jsxs)(ak,{"data-row":a,"data-deleted":"",children:[(0,b.jsxs)("span",{children:["Кат №",U(d.number)," удалён (",(0,C.P)(d.before[0].time),")"]}),f]},a):null;let{lap:h,i}=c,j=U(i+1);return(0,b.jsxs)(ak,{"data-row":a,"data-lap":a,"data-selected":e,"data-actions":Number(!!d)+2*!!e,$highlight:i===H?"best":i===I?"worst":void 0,children:[(0,b.jsx)("button",{className:"hit",type:"button","aria-label":"Кат №"+j+" "+(0,C.P)(h.time),"aria-pressed":e,disabled:!p&&!q,onClick:()=>(function(a){if(q&&r((0,g.Q)({nowTs:Date.now()})),a===G)return M();let b=F.current;G||E(b.scrollHeight>b.clientHeight+1),z(a)})(a)}),(0,b.jsx)("div",{className:"idx",children:j}),(0,b.jsx)("div",{className:"lapval",children:(0,C.P)(h.time)}),(0,b.jsx)("div",{className:"totval",children:(0,C.P)(h.total,!0)}),(0,b.jsxs)("div",{className:"actions",children:[f,e&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("button",{type:"button","aria-label":"Разделить кат",disabled:h.time<2,onClick:()=>u(!0),children:(0,b.jsx)(y,{})}),(0,b.jsx)("button",{type:"button","aria-label":"Удалить кат",className:"delete",onClick:()=>S({kind:"delete",source:a},"Кат №"+j+" удалён ("+(0,C.P)(h.time)+")"),children:(0,b.jsx)(s,{})})]})]})]},a)})]}):(0,b.jsx)(al,{children:"НЕТ КАТОВ"})}),t&&T&&(0,b.jsx)(af,{ms:T.lap.time,number:T.i+1,onClose:()=>u(!1),onSplit:a=>S({kind:"split",source:T.lap.id,second:(0,ag.u)(),at:a},"Кат №"+U(T.i+1)+" разделён")}),J.map(a=>(0,b.jsx)(ai,{id:a.id,selected:!!G&&a.parts.includes(G),paused:A||v||O},a.id))]})}var an=a.i(29881);let ao=k.U.header.withConfig({displayName:"TopBar__HeaderBar",componentId:"sc-85ad70b2-0"})`
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 12px 16px 0;
  padding-top: calc(12px + env(safe-area-inset-top));
  flex-shrink: 0;
`,ap=k.U.button.withConfig({displayName:"TopBar__IconButton",componentId:"sc-85ad70b2-1"})`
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
`;function aq({canInstall:a,onInstallClick:d}){let g=(0,e.t)(),h=function({onClick:a,onLongPress:b}){let d=(0,c.useRef)(null),e=(0,c.useRef)(!1),f=(0,c.useRef)({x:0,y:0}),g=(0,c.useCallback)(()=>{null!==d.current&&(clearTimeout(d.current),d.current=null)},[]),h=(0,c.useCallback)(a=>{(void 0===a.button||0===a.button)&&(e.current=!1,f.current={x:a.clientX,y:a.clientY},g(),d.current=setTimeout(()=>{e.current=!0,"u">typeof navigator&&navigator.vibrate&&navigator.vibrate(15),b()},an.D))},[g,b]);return{onPointerDown:h,onPointerMove:(0,c.useCallback)(a=>{if(null===d.current)return;let b=Math.abs(a.clientX-f.current.x),c=Math.abs(a.clientY-f.current.y);(b>an.u||c>an.u)&&g()},[g]),onPointerUp:g,onPointerCancel:g,onPointerLeave:g,onClick:(0,c.useCallback)(b=>{if(e.current){b.preventDefault(),b.stopPropagation(),e.current=!1;return}a()},[a]),onContextMenu:(0,c.useCallback)(a=>a.preventDefault(),[])}}({onClick:(0,c.useCallback)(()=>{g((0,j.e)())},[g]),onLongPress:(0,c.useCallback)(()=>{g((0,j.x)(`Версия ${an.K}`))},[g])});return(0,b.jsxs)(ao,{children:[a&&(0,b.jsx)(ap,{type:"button",onClick:d,title:"Установить приложение","aria-label":"Установить приложение",children:(0,b.jsx)(l,{})}),(0,b.jsx)(ap,{type:"button",onClick:()=>g((0,f.e)()),title:"Выбрать тему","aria-label":"Выбрать тему",children:(0,b.jsx)(m,{})}),(0,b.jsx)(ap,{type:"button",title:"Копировать JSON","aria-label":"Копировать JSON",...h,children:(0,b.jsx)(n,{})})]})}let ar=k.U.input.withConfig({displayName:"SessionModal__SessionInput",componentId:"sc-586d87b-0"})`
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
`;function as(){let a=(0,e.t)(),d=(0,e.g)(a=>a.ui.isSessionModalOpen),h=(0,e.g)(a=>a.stopwatch.sessionMinutes),i=(0,c.useRef)(null);(0,c.useEffect)(()=>{if(!d)return;i.current&&(i.current.value=String(h));let a=setTimeout(()=>{i.current?.focus(),i.current?.select()},100);return()=>clearTimeout(a)},[d,h]);let k=()=>a((0,f.n)()),l=()=>{let b=parseInt(i.current?.value??"",10);Number.isNaN(b)||b<=0?a((0,j.x)("Введите число > 0")):(a((0,g.s)(b)),k())};return(0,b.jsxs)(ab,{isOpen:d,onClose:k,title:"Длительность сессии",subtitle:"Минуты",children:[(0,b.jsx)(ar,{ref:i,type:"text",inputMode:"numeric",pattern:"[0-9]*",onChange:a=>{a.target.value=a.target.value.replace(/[^0-9]/g,"")},onKeyDown:a=>{"Enter"===a.key&&l()}}),(0,b.jsxs)(_,{children:[(0,b.jsx)(aa,{type:"button",$variant:"cancel",onClick:k,children:"Отмена"}),(0,b.jsx)(aa,{type:"button",$variant:"save",onClick:l,children:"Сохранить"})]})]})}var at=a.i(91533);let au=k.U.div.withConfig({displayName:"ThemeModal__ThemeList",componentId:"sc-3c507124-0"})`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,av=k.U.button.withConfig({displayName:"ThemeModal__ThemeOptionCard",componentId:"sc-3c507124-1"})`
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
`,aw=k.U.span.withConfig({displayName:"ThemeModal__Swatch",componentId:"sc-3c507124-2"})`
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
`,ax=k.U.span.withConfig({displayName:"ThemeModal__SwatchDot",componentId:"sc-3c507124-3"})`
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: ${({$accent:a})=>a};
`,ay=k.U.span.withConfig({displayName:"ThemeModal__Info",componentId:"sc-3c507124-4"})`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`,az=k.U.span.withConfig({displayName:"ThemeModal__Name",componentId:"sc-3c507124-5"})`
  font-size: 15px;
  font-weight: 600;
`,aA=k.U.span.withConfig({displayName:"ThemeModal__Desc",componentId:"sc-3c507124-6"})`
  font-size: 12px;
  line-height: 1.3;
  color: ${({theme:a})=>a.colors.textDim};
`,aB=k.U.span.withConfig({displayName:"ThemeModal__CheckWrapper",componentId:"sc-3c507124-7"})`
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
`;function aC(){let a=(0,e.t)(),c=(0,e.g)(a=>a.ui.isThemeModalOpen),d=(0,e.g)(a=>a.ui.activeTheme),g=()=>a((0,f.M)());return(0,b.jsxs)(ab,{isOpen:c,onClose:g,title:"Тема оформления",subtitle:"Выберите визуальный стиль интерфейса",children:[(0,b.jsx)(au,{children:at.D.map(({meta:c})=>{let e=c.id===d;return(0,b.jsxs)(av,{type:"button",$active:e,onClick:()=>a((0,f.Z)(c.id)),children:[(0,b.jsx)(aw,{$bg:c.previewBg,children:(0,b.jsx)(ax,{$accent:c.previewAccent})}),(0,b.jsxs)(ay,{children:[(0,b.jsx)(az,{children:c.name}),(0,b.jsx)(aA,{children:c.desc})]}),(0,b.jsx)(aB,{$active:e,"aria-hidden":"true",children:(0,b.jsx)(w,{})})]},c.id)})}),(0,b.jsx)(_,{children:(0,b.jsx)(aa,{type:"button",$variant:"save",onClick:g,children:"Готово"})})]})}let aD=k.U.div.withConfig({displayName:"Toast__ToastBanner",componentId:"sc-b75f7d22-0"})`
  position: fixed;
  top: calc(66px + env(safe-area-inset-top));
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
  width: max-content;
  max-width: 94vw;
  white-space: normal;
  text-align: center;

  ${({theme:a})=>a.mixins.toast}

  body:has([data-expanded=true]) & {
    top: calc(9px + env(safe-area-inset-top));
    left: 12px;
    transform: none;
    max-width: calc(100vw - 148px);
    font-size: 12px;
    line-height: 1.2;
    padding: 7px 10px;
    border-radius: 14px;
  }

  &::before {
    content: "${({theme:a})=>a.typography.toastPrefix}";
  }
  &::after {
    content: "${({theme:a})=>a.typography.toastSuffix}";
    font-size: 0.78em;
    opacity: 0.8;
  }
`;function aE(){let a=(0,e.g)(a=>a.ui.toast);return(0,b.jsx)(aD,{$visible:null!==a,role:"status","aria-live":"polite",children:a?.message??""})}a.s(["StopwatchApp",0,function(){!function(){let a=(0,e.t)(),{isLapDisabled:b,handleStartPause:d,handleLap:g,handleReset:i}=h();(0,c.useEffect)(()=>{let c=c=>{if(c.defaultPrevented||document.querySelector('div:not([inert]) > [role="dialog"]'))return;if("Escape"===c.key)return void a((0,f.k)());let e=c.target;!(e?.closest("input, [role=dialog], [role=slider]")||"Space"===c.code&&e?.closest("button,[role=button]"))&&("Space"===c.code?(c.preventDefault(),d()):"l"===c.key||"L"===c.key?b||g():("r"===c.key||"R"===c.key)&&i())},e=a=>a.preventDefault();return document.addEventListener("keydown",c),document.addEventListener("dblclick",e,{passive:!1}),()=>{document.removeEventListener("keydown",c),document.removeEventListener("dblclick",e)}},[a,g,i,d,b])}(),function(){let{totalMs:a,hasLaps:b}=(0,d.J)(),e=(0,c.useRef)(null);(0,c.useEffect)(()=>{if(!("setAppBadge"in navigator)||!("clearAppBadge"in navigator))return;if(!b){null!==e.current&&(navigator.clearAppBadge().catch(()=>{}),e.current=null);return}let c=Math.round(a/6e4);c!==e.current&&(e.current=c,navigator.setAppBadge(c).catch(()=>{}))},[b,a])}();let a=function(){let[a,b]=(0,c.useState)(!1);return(0,c.useEffect)(()=>{let a=window.visualViewport;if(!a)return;let c=()=>{b(window.innerHeight-a.height>120)};return a.addEventListener("resize",c),a.addEventListener("scroll",c),()=>{a.removeEventListener("resize",c),a.removeEventListener("scroll",c)}},[]),a}(),{canInstall:g,promptInstall:k}=function(){let a=(0,e.t)(),[b,d]=(0,c.useState)(null);(0,c.useEffect)(()=>{let a=i(192,!1),b=i(512,!1),c=i(180,!1),d=i(512,!0),e=document.querySelector('link[rel="apple-touch-icon"]');e||((e=document.createElement("link")).setAttribute("rel","apple-touch-icon"),document.head.appendChild(e)),e.setAttribute("href",c);let f=new URL("./",window.location.href).href,g=new Blob([JSON.stringify({name:"Секундомер",short_name:"Секундомер",description:"Секундомер с катами и сессиями",start_url:f,scope:f,display:"standalone",orientation:"portrait",background_color:"#000000",theme_color:"#000000",lang:"ru",icons:[{src:a,sizes:"192x192",type:"image/png",purpose:"any"},{src:b,sizes:"512x512",type:"image/png",purpose:"any"},{src:d,sizes:"512x512",type:"image/png",purpose:"maskable"}]})],{type:"application/manifest+json"}),h=URL.createObjectURL(g),j=document.createElement("link");return j.rel="manifest",j.href=h,document.head.appendChild(j),()=>{URL.revokeObjectURL(h),j.remove()}},[]),(0,c.useEffect)(()=>{if(!("serviceWorker"in navigator))return;let a=!!navigator.serviceWorker.controller;navigator.serviceWorker.register("./sw.js",{scope:"./"}).then(a=>{a.update(),document.addEventListener("visibilitychange",()=>{document.hidden||a.update()})}).catch(console.error);let b=()=>{a&&window.location.reload()};return navigator.serviceWorker.addEventListener("controllerchange",b),()=>{navigator.serviceWorker.removeEventListener("controllerchange",b)}},[]),(0,c.useEffect)(()=>{let b=a=>{a.preventDefault(),d(a)},c=()=>{d(null),a((0,j.x)("Установлено"))};return window.addEventListener("beforeinstallprompt",b),window.addEventListener("appinstalled",c),()=>{window.removeEventListener("beforeinstallprompt",b),window.removeEventListener("appinstalled",c)}},[a]);let f=(0,c.useCallback)(async()=>{if(b){await b.prompt();try{await b.userChoice}catch{}d(null)}},[b]);return{canInstall:null!==b,promptInstall:f}}();return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(aq,{canInstall:g,onInstallClick:k}),(0,b.jsx)(V,{kbOpen:a}),(0,b.jsx)(am,{kbOpen:a}),(0,b.jsx)(B,{}),(0,b.jsx)(aE,{}),(0,b.jsx)(as,{}),(0,b.jsx)(aC,{})]})}],22118)}]);
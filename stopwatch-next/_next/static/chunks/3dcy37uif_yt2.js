(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,22806,29881,26486,a=>{var b=a.i(64645);let c="stopwatch_oneui_v1-1-3",d="stopwatch_state",e="stopwatch_theme";a.s(["A",0,d,"D",0,600,"K",0,"1.2.0.1","L",0,e,"e",0,40,"l",0,c,"u",0,10],29881);let f=new Set(["default","glass","miami","silenthill","cyberpunk","minecraft"]);function g(){return{startedAt:null,accumulated:0,startOffsetMs:0,running:!1,paused:!1,laps:[],sessionMinutes:40}}function h({startedAt:a,accumulated:b,startOffsetMs:c,running:e,paused:f,laps:g,sessionMinutes:i}){try{let h=JSON.stringify({schemaVersion:2,data:{startedAt:a,accumulated:b,startOffsetMs:c,running:e,paused:f,laps:g,sessionMinutes:i}});return window.localStorage.setItem(d,h),window.localStorage.getItem(d)===h}catch{return!1}}function i(a){return a>=12e4?6e4:a>=2e3?1e3:1}function j(a){let b=0;return a.map(a=>({...a,total:b+=a.time}))}a.s(["f",0,{loadState(){try{let a=window.localStorage.getItem(d),e=a??window.localStorage.getItem(c);if(!e)return g();let f=JSON.parse(e);if(null!==a&&2!==f.schemaVersion)return g();let i=null===a?f:f.data;if(!i||"object"!=typeof i)return g();let j=[],k=0,l=new Set;if(Array.isArray(i.laps))for(let a of i.laps){if(!Number.isSafeInteger(a?.time)||a.time<=0||!Number.isSafeInteger(k+a.time))continue;let c="string"==typeof a.id&&a.id&&!l.has(a.id)?a.id:(0,b.u)();l.add(c),k+=a.time,j.push({id:c,time:a.time,total:k})}let m=g(),n={startedAt:"number"==typeof i.startedAt?i.startedAt:null,accumulated:"number"==typeof i.accumulated?i.accumulated:0,startOffsetMs:"number"==typeof i.startOffsetMs?i.startOffsetMs:0,running:!!i.running,paused:!!i.paused,laps:j,sessionMinutes:"number"==typeof i.sessionMinutes&&i.sessionMinutes>0?i.sessionMinutes:40};return n.running&&null!==n.startedAt&&n.startedAt>Date.now()&&(n.running=!1,n.startedAt=null,n.paused=n.accumulated>0),null===n.startedAt&&(n.running=!1),!n.running&&j.length&&(n.paused=!0),n.accumulated=Math.max(n.accumulated,0,k-(n.running&&null!==n.startedAt?Date.now()-n.startedAt:0)),null!==a||h(n)||console.warn("Не удалось сохранить миграцию секундомера"),{...m,...n}}catch{return g()}},saveState:h,loadTheme(){try{let a=window.localStorage.getItem(e);return f.has(a)?a:"default"}catch{return"default"}},saveTheme(a){try{window.localStorage.setItem(e,a)}catch{}}}],22806),a.s(["$",0,function(a,b){let c=a.find(a=>a.id===b.source);if(!c)return null;if("split"===b.kind){let{at:d,second:e}=b;if(!Number.isSafeInteger(d)||d<=0||d>=c.time||d%i(c.time)||a.some(a=>a.id===e))return null;let f=a.slice();return f.splice(a.indexOf(c),1,{...c,time:d},{id:e,time:c.time-d,total:0}),j(f)}let d=a.filter(a=>a!==c);if("merge"===b.kind){let a=d.findIndex(a=>a.id===b.target);if(a<0)return null;d[a]={...d[a],time:d[a].time+c.time}}return j(d)},"A",0,j,"g",0,i],26486)},75809,a=>{a.s(["$",0,function(a){if(a.length<=1)return{bestIndex:-1,worstIndex:-1};let b=-1,c=-1,d=1/0,e=-1/0;return a.forEach((a,f)=>{a.time<d&&(d=a.time,b=f),a.time>e&&(e=a.time,c=f)}),{bestIndex:b,worstIndex:c}},"F",0,function(a){return a>=0?Math.round(a):-Math.round(-a)},"N",0,function(a,b){return 60*a*1e3*(b+1)},"O",0,function(a,b){return Math.max(0,a-(b.length>0?b[b.length-1].total:0))},"P",0,function(a,b=!1){let c=Math.floor(Math.max(0,a)/1e3),d=c%60,e=Math.floor(c/60),f=e%60,g=Math.floor(e/60),h=a=>String(a).padStart(2,"0");return g>0||b?`${h(g)}:${h(f)}:${h(d)}`:`${h(f)}:${h(d)}`},"_",0,function(a,b=Date.now()){return a.running&&null!==a.startedAt?Math.max(0,a.accumulated+(b-a.startedAt)):Math.max(0,a.accumulated)}])},64645,a=>{function b(a){return`Minified Redux error #${a}; visit https://redux.js.org/Errors?code=${a} for the full message or use the non-minified dev environment for full errors. `}var c,d="function"==typeof Symbol&&Symbol.observable||"@@observable",e=()=>Math.random().toString(36).substring(7).split("").join("."),f={INIT:`@@redux/INIT${e()}`,REPLACE:`@@redux/REPLACE${e()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${e()}`};function g(a){if("object"!=typeof a||null===a)return!1;let b=a;for(;null!==Object.getPrototypeOf(b);)b=Object.getPrototypeOf(b);return Object.getPrototypeOf(a)===b||null===Object.getPrototypeOf(a)}function h(...a){return 0===a.length?a=>a:1===a.length?a[0]:a.reduce((a,b)=>(...c)=>a(b(...c)))}function i(a){return g(a)&&"type"in a&&"string"==typeof a.type}var j=Symbol.for("immer-nothing"),k=Symbol.for("immer-draftable"),l=Symbol.for("immer-state");function m(a){throw Error(`[Immer] minified error nr: ${a}. Full error at: https://bit.ly/3cXEKWf`)}var n=Object,o=n.getPrototypeOf,p="constructor",q="prototype",r="configurable",s="enumerable",t="writable",u="value",v=a=>!!a&&!!a[l];function w(a){return!!a&&("object"==typeof a||"function"==typeof a)&&(z(a)||F(a)||!!a[k]||!!a[p]?.[k]||G(a)||H(a))}var x=n[q][p].toString(),y=new WeakMap;function z(a){if(!a||!I(a))return!1;let b=o(a);if(null===b||b===n[q])return!0;let c=n.hasOwnProperty.call(b,p)&&b[p];if(c===Object)return!0;if(!J(c))return!1;let d=y.get(c);return void 0===d&&(d=Function.toString.call(c),y.set(c,d)),d===x}function A(a,b,c=!0){let d=B(a);if(0===d){let d=c?Reflect.ownKeys(a):n.keys(a);for(let c=0;c<d.length;c++){let e=d[c];b(e,a[e],a)}}else if(1===d)for(let c=0;c<a.length;c++)b(c,a[c],a);else a.forEach((c,d)=>b(d,c,a))}function B(a){let b=a[l];return b?b.type_:F(a)?1:G(a)?2:3*!!H(a)}var C=(a,b,c=B(a))=>2===c?a.has(b):n[q].hasOwnProperty.call(a,b),D=(a,b,c=B(a))=>2===c?a.get(b):a[b],E=(a,b,c,d=B(a))=>{2===d?a.set(b,c):3===d?a.add(c):a[b]=c},F=Array.isArray,G=a=>a instanceof Map,H=a=>a instanceof Set,I=a=>"object"==typeof a,J=a=>"function"==typeof a,K=a=>a.modified_?a.copy_:a.base_,L=Array[q][Symbol.iterator];function M(a,b){if(G(a))return new Map(a);if(H(a))return new Set(a);if(F(a))return n.isFrozen(a)&&n.getPrototypeOf(a)===Array[q]&&a[Symbol.iterator]===L&&(!0!==b||!a.includes(void 0))?[...a]:Array[q].slice.call(a);let c=z(a);if(!0!==b&&("class_only"!==b||c)){let b=o(a);if(null!==b&&c)return{...a};let d=n.create(b);return n.assign(d,a)}{let b=n.getOwnPropertyDescriptors(a);delete b[l];let c=Reflect.ownKeys(b);for(let d=0;d<c.length;d++){let e=c[d],f=b[e];!1===f[t]&&(f[t]=!0,f[r]=!0),(f.get||f.set)&&(b[e]={[r]:!0,[t]:!0,[s]:f[s],[u]:a[e]})}return n.create(o(a),b)}}function N(a,b=!1){return Q(a)||v(a)||!w(a)||(B(a)>1&&n.defineProperties(a,{set:P,add:P,clear:P,delete:P}),n.freeze(a),b&&A(a,O,!1)),a}function O(a,b){null!==b&&("object"==typeof b||"function"==typeof b)&&N(b,!0)}var P={[u]:function(){m(2)}};function Q(a){return!(null!==a&&I(a))||n.isFrozen(a)}var R="MapSet",S="Patches",T="ArrayMethods",U={};function V(a){let b=U[a];return b||m(0),b}var W=a=>!!U[a];function X(a,b){b&&(a.patchPlugin_=V(S),a.patches_=[],a.inversePatches_=[],a.patchListener_=b)}function Y(a){Z(a),a.drafts_.forEach(_),a.drafts_=null}function Z(a){a===c&&(c=a.parent_)}var $=a=>c={drafts_:[],parent_:c,immer_:a,canAutoFreeze_:!0,unfinalizedDrafts_:0,handledSet_:void 0,processedForPatches_:void 0,mapSetPlugin_:W(R)?V(R):void 0,arrayMethodsPlugin_:W(T)?V(T):void 0};function _(a){0===a.type_||1===a.type_?a.revoke_():a.revoked_=!0}function aa(a,b){b.unfinalizedDrafts_=b.drafts_.length;let c=b.drafts_[0].draft_;if(void 0!==a&&a!==c){c[l].modified_&&(Y(b),m(4)),w(a)&&(a=ab(b,a));let{patchPlugin_:d}=b;d&&d.generateReplacementPatches_(c[l].base_,a,b)}else a=ab(b,c);return ac(b)&&(function(a){let b=a.drafts_;for(let a=b.length-1;a>=0;a--){let c=b[a],{copy_:d}=c;if(!c.modified_||!d||Q(d))continue;if(!Q(c.base_)||3===c.type_){N(d,!0);continue}let{assigned_:e}=c;if(1===c.type_&&c.allIndicesReassigned_){if(function(a){for(let[b,c]of a)if(c&&"length"!==b)return!0;return!1}(e)){N(d,!0);continue}}else e&&e.forEach((a,b)=>{a&&function(a,b,c){switch(a.type_){case 2:return!0;case 1:return function(a){let b=+a;return b>>>0===b&&""+b==""+a}(c);default:return"string"==typeof c&&Object.prototype.propertyIsEnumerable.call(b,c)}}(c,d,b)&&N(D(d,b,c.type_),!0)});N(d)}}(b),N(a,!0)),Y(b),b.patches_&&b.patchListener_(b.patches_,b.inversePatches_),a!==j?a:void 0}function ab(a,b){if(Q(b))return b;let c=b[l];if(!c)return ai(b,a);if(!ae(c,a))return b;if(!c.modified_)return c.base_;if(!c.finalized_){let{callbacks_:b}=c;if(b)for(;b.length>0;)b.pop()(a);ah(c,a)}return c.copy_}var ac=a=>!a.parent_&&a.immer_.autoFreeze_&&a.canAutoFreeze_;function ad(a){a.finalized_=!0,a.scope_.unfinalizedDrafts_--}var ae=(a,b)=>a.scope_===b,af=[];function ag(a,b,c,d){let e=a.copy_||a.base_,f=a.type_;if(void 0!==d&&D(e,d,f)===b)return void E(e,d,c,f);if(!a.draftLocations_){let b=a.draftLocations_=new Map;A(e,(a,c)=>{if(v(c)){let d=b.get(c)||[];d.push(a),b.set(c,d)}})}for(let d of a.draftLocations_.get(b)??af)E(e,d,c,f)}function ah(a,b){if(a.modified_&&!a.finalized_&&(3===a.type_||1===a.type_&&a.allIndicesReassigned_||(a.assigned_?.size??0)>0)){let{patchPlugin_:c}=b;if(c){let d=c.getPath(a);d&&c.generatePatches_(a,d,b)}ad(a)}}function ai(a,b){if(!b.immer_.autoFreeze_&&b.unfinalizedDrafts_<1)return a;let c=b.handledSet_??(b.handledSet_=new Set);if(v(a)||c.has(a)||!w(a)||Q(a))return a;c.add(a);let d=B(a),e=3===d?new Set(a):a;return 3===d&&a.clear(),A(e,(c,e)=>{if(null===e||"object"!=typeof e&&"function"!=typeof e)3===d&&a.add(e);else if(v(e)){let f=e[l];ae(f,b)?(E(a,c,K(f),d),ad(f)):3===d&&a.add(e)}else w(e)&&ai(e,b),3===d&&a.add(e)},b.immer_.shouldUseStrictIteration()),a}var aj=Object.prototype.hasOwnProperty,ak={get(a,b){var c,d,e;let f;if(b===l)return a;let g=a.scope_.arrayMethodsPlugin_,h=1===a.type_&&"string"==typeof b;if(h&&g?.isArrayOperationMethod(b))return g.createMethodInterceptor(a,b);let i=a.copy_||a.base_;if(!aj.call(i,b)){let d;return c=a,(d=an(i,b))?u in d?d[u]:d.get?.call(c.draft_):void 0}let j=i[b];if(a.finalized_||null===j||"object"!=typeof j&&"function"!=typeof j||!w(j)||h&&a.operationMethod&&g?.isMutatingArrayMethod(a.operationMethod)&&Number.isInteger(f=+b)&&String(f)===b)return j;if(j===am(a.base_,b)||(d=a,e=j,1===d.type_&&d.allIndicesReassigned_&&w(e)&&!e[l]&&(d.baseRefs_??(d.baseRefs_=new Set(d.base_))).has(e))){ap(a);let c=1===a.type_?+b:b,d=ar(a.scope_,j,a,c);return a.copy_[c]=d}return j},has:(a,b)=>b in(a.copy_||a.base_),ownKeys:a=>Reflect.ownKeys(a.copy_||a.base_),set(a,b,c){let d=a.copy_||a.base_,e=aj.call(d,b)?void 0:an(d,b);if(e?.set)return e.set.call(a.draft_,c),!0;if(!a.modified_){let d=am(a.copy_||a.base_,b),e=d?.[l];if(e&&e.base_===c)return a.copy_[b]=c,a.assigned_.delete(b),!0;if((c===d?0!==c||1/c==1/d:c!=c&&d!=d)&&(void 0!==c||C(a.base_,b,a.type_)))return!0;ap(a),ao(a)}return!!(a.copy_[b]===c&&(void 0!==c||C(a.copy_,b,a.type_))||Number.isNaN(c)&&Number.isNaN(a.copy_[b]))||(a.copy_[b]=c,a.assigned_.set(b,!0),!function(a,b,c){let{scope_:d}=a;if(v(c)){let e=c[l];ae(e,d)&&e.callbacks_.push(function(){ap(a),ag(a,c,K(e),b)})}else w(c)&&a.callbacks_.push(function(){let e=a.copy_||a.base_;3===a.type_?e.has(c)&&ai(c,d):D(e,b,a.type_)===c&&d.drafts_.length>1&&(a.assigned_.get(b)??!1)===!0&&a.copy_&&ai(D(a.copy_,b,a.type_),d)})}(a,b,c),!0)},deleteProperty:(a,b)=>(ap(a),void 0!==am(a.base_,b)||b in a.base_?(a.assigned_.set(b,!1),ao(a)):a.assigned_.delete(b),a.copy_&&delete a.copy_[b],!0),getOwnPropertyDescriptor(a,b){let c=a.copy_||a.base_,d=Reflect.getOwnPropertyDescriptor(c,b);return d?{[t]:!0,[r]:1!==a.type_||"length"!==b,[s]:d[s],[u]:c[b]}:d},defineProperty(){m(11)},getPrototypeOf:a=>o(a.base_),setPrototypeOf(){m(12)}},al={get:(a,b,c)=>ak.get(a[0],b,c),has:(a,b)=>{let c;return b in((c=a[0]).copy_||c.base_)},ownKeys:a=>{let b;return Reflect.ownKeys((b=a[0]).copy_||b.base_)},getOwnPropertyDescriptor:(a,b)=>ak.getOwnPropertyDescriptor(a[0],b),defineProperty(){m(11)},getPrototypeOf:a=>o(a[0].base_),setPrototypeOf(){m(12)}};function am(a,b){let c=a[l];return(c?c.copy_||c.base_:a)[b]}function an(a,b){if(!(b in a))return;let c=o(a);for(;c;){let a=Object.getOwnPropertyDescriptor(c,b);if(a)return a;c=o(c)}}function ao(a){!a.modified_&&(a.modified_=!0,a.parent_&&ao(a.parent_))}function ap(a){a.copy_||(a.assigned_=new Map,a.copy_=M(a.base_,a.scope_.immer_.useStrictShallowCopy_))}al.deleteProperty=function(a,b){return al.set.call(this,a,b,void 0)},al.set=function(a,b,c){return ak.set.call(this,a[0],b,c,a[0])};var aq=class{constructor(a){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!1,this.produce=(a,b,c)=>{let d;if(J(a)&&!J(b)){let c=b;b=a;let d=this;return function(a=c,...e){return d.produce(a,a=>b.call(this,a,...e))}}if(J(b)||m(6),void 0===c||J(c)||m(7),w(a)){let e=$(this),f=ar(e,a,void 0),g=!0;try{d=b(f),g=!1}finally{g?Y(e):Z(e)}return X(e,c),aa(d,e)}if(a&&I(a))m(1);else{if(void 0===(d=b(a))&&(d=a),d===j&&(d=void 0),this.autoFreeze_&&N(d,!0),c){let b=[],e=[];V(S).generateReplacementPatches_(a,d,{patches_:b,inversePatches_:e}),c(b,e)}return d}},this.produceWithPatches=(a,b)=>{let c,d;return J(a)?(b,...c)=>this.produceWithPatches(b,b=>a(b,...c)):[this.produce(a,b,(a,b)=>{c=a,d=b}),c,d]},"boolean"==typeof a?.autoFreeze&&this.setAutoFreeze(a.autoFreeze);let b=a?.useStrictShallowCopy;("boolean"==typeof b||"class_only"===b)&&this.setUseStrictShallowCopy(b),"boolean"==typeof a?.useStrictIteration&&this.setUseStrictIteration(a.useStrictIteration)}createDraft(a){w(a)||m(8),v(a)&&(a=function(a){return v(a)||m(10),function a(b){let c;if(!w(b)||Q(b))return b;let d=b[l],e=!0;if(d){if(!d.modified_)return d.base_;d.finalized_=!0,c=M(b,d.scope_.immer_.useStrictShallowCopy_),e=d.scope_.immer_.shouldUseStrictIteration()}else c=M(b,!0);let f=c,g=H(c);g&&(c=new Set);let h=d&&!g?d.base_:void 0;return A(f,(b,e)=>{(void 0===h||e!==D(h,b,d.type_))&&E(c,b,a(e))},e),d&&(d.finalized_=!1),c}(a)}(a));let b=$(this),c=ar(b,a,void 0);return c[l].isManual_=!0,Z(b),c}finishDraft(a,b){let c=a&&a[l];c&&c.isManual_||m(9);let{scope_:d}=c;return X(d,b),aa(void 0,d)}setAutoFreeze(a){this.autoFreeze_=a}setUseStrictShallowCopy(a){this.useStrictShallowCopy_=a}setUseStrictIteration(a){this.useStrictIteration_=a}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(a,b){let c;for(c=b.length-1;c>=0;c--){let d=b[c];if(0===d.path.length&&"replace"===d.op){a=d.value;break}}c>-1&&(b=b.slice(c+1));let d=V(S).applyPatches_;return v(a)?d(a,b):this.produce(a,a=>d(a,b))}};function ar(a,b,d,e){let[f,g]=G(b)?V(R).proxyMap_(b,d):H(b)?V(R).proxySet_(b,d):function(a,b){let d=F(a),e={type_:+!!d,scope_:b?b.scope_:c,modified_:!1,finalized_:!1,assigned_:void 0,parent_:b,base_:a,draft_:null,copy_:null,revoke_:null,isManual_:!1,callbacks_:void 0},f=e,g=ak;d&&(f=[e],g=al);let{revoke:h,proxy:i}=Proxy.revocable(f,g);return e.draft_=i,e.revoke_=h,[i,e]}(b,d);if((d?.scope_??c).drafts_.push(g),g.callbacks_=d?.callbacks_??[],g.key_=e,d&&void 0!==e)d.callbacks_.push(function(a){if(!g||!ae(g,a))return;a.mapSetPlugin_?.fixSetContents(g);let b=K(g);ag(d,g.draft_??g,b,e),ah(g,a)});else g.callbacks_.push(function(a){a.mapSetPlugin_?.fixSetContents(g);let{patchPlugin_:b}=a;g.modified_&&b&&b.generatePatches_(g,[],a)});return f}var as=globalThis.Iterator;as?.from;var at=new aq().produce,au="u"<typeof WeakRef?class{constructor(a){this.value=a}deref(){return this.value}}:WeakRef;function av(){return{s:0,v:void 0,o:null,p:null}}function aw(a,b={}){let c,d=av(),{resultEqualityCheck:e,maxSize:f}=b,g=void 0!==f;if(g&&(!Number.isInteger(f)||f<1))throw TypeError(`maxSize must be a positive integer, received: ${f}`);let h=null,i=0,j=0;function k(){i>=f&&(h=d,d=av(),i=0)}function l(){let b=d,{length:f}=arguments;for(let a=0;a<f;a++){let c=arguments[a];if("function"==typeof c||"object"==typeof c&&null!==c){let a=b.o;null===a&&(b.o=a=new WeakMap);let d=a.get(c);void 0===d?(b=av(),a.set(c,b)):b=d}else{let a=b.p;null===a&&(b.p=a=new Map);let d=a.get(c);void 0===d?(b=av(),a.set(c,b),i++):b=d}}if(1===b.s)return b.v;if(null!==h){let a=h;for(let b=0;b<f;b++){let c,d=arguments[b];if("function"==typeof d||"object"==typeof d&&null!==d){let b=a.o;c=null!==b?b.get(d):void 0}else{let b=a.p;c=null!==b?b.get(d):void 0}if(void 0===c){a=null;break}a=c}if(null!==a&&1===a.s){let c=b;return c.s=1,c.v=a.v,k(),a.v}}let l=b,m=a.apply(null,arguments);if(j++,e){var n;let a=(n=c)instanceof au?n.deref():n;null!=a&&e(a,m)&&(m=a,0!==j&&j--),c="object"==typeof m&&null!==m||"function"==typeof m?new au(m):m}return l.s=1,l.v=m,g&&k(),m}return l.clearCache=()=>{d=av(),h=null,i=0,l.resetResultsCount()},l.resultsCount=()=>j,l.resetResultsCount=()=>{j=0},l}var ax=a=>Array.isArray(a)?a:[a],ay=function(a,...b){let c="function"==typeof a?{memoize:a,memoizeOptions:b}:a,d=(...a)=>{let b,d,e=0,f=0,g={},h=a.pop();"object"==typeof h&&(g=h,h=a.pop()),function(a,b=`expected a function, instead received ${typeof a}`){if("function"!=typeof a)throw TypeError(b)}(h,`createSelector expects an output function after the inputs, but received: [${typeof h}]`);let{memoize:i,memoizeOptions:j=[],argsMemoize:k=aw,argsMemoizeOptions:l=[]}={...c,...g},m=ax(j),n=ax(l),o=(!function(a,b="expected all items to be functions, instead received the following types: "){if(!a.every(a=>"function"==typeof a)){let c=a.map(a=>"function"==typeof a?`function ${a.name||"unnamed"}()`:typeof a).join(", ");throw TypeError(`${b}[${c}]`)}}(b=Array.isArray(a[0])?a[0]:a,"createSelector expects all input-selectors to be functions, but received the following types: "),b),p=i(function(){return e++,h.apply(null,arguments)},...m);return Object.assign(k(function(){f++;let{length:a}=o,b=Array(a);for(let c=0;c<a;c++)b[c]=o[c].apply(null,arguments);return d=p.apply(null,b)},...n),{resultFunc:h,memoizedResultFunc:p,dependencies:o,dependencyRecomputations:()=>f,resetDependencyRecomputations:()=>{f=0},lastResult:()=>d,recomputations:()=>e,resetRecomputations:()=>{e=0},memoize:i,argsMemoize:k})};return Object.assign(d,{withTypes:()=>d}),d}(aw),az=Object.assign((a,b=ay)=>{!function(a,b=`expected an object, instead received ${typeof a}`){if("object"!=typeof a)throw TypeError(b)}(a,`createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof a}`);let c=Object.keys(a);return b(c.map(b=>a[b]),(...a)=>a.reduce((a,b,d)=>(a[c[d]]=b,a),{}))},{withTypes:()=>az});function aA(a){return({dispatch:b,getState:c})=>d=>e=>"function"==typeof e?e(b,c,a):d(e)}var aB=aA();let aC="u">typeof window&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(0!=arguments.length)return"object"==typeof arguments[0]?h:h.apply(null,arguments)};function aD(a,b){function c(...d){if(b){let c=b(...d);if(!c)throw Error(bm(0));return{type:a,payload:c.payload,..."meta"in c&&{meta:c.meta},..."error"in c&&{error:c.error}}}return{type:a,payload:d[0]}}return c.toString=()=>`${a}`,c.type=a,c.match=b=>null!=b&&b.type===a&&i(b),c}"u">typeof window&&window.__REDUX_DEVTOOLS_EXTENSION__&&window.__REDUX_DEVTOOLS_EXTENSION__;var aE=class a extends Array{constructor(...b){super(...b),Object.setPrototypeOf(this,a.prototype)}static get[Symbol.species](){return a}concat(...a){return super.concat.apply(this,a)}prepend(...b){return 1===b.length&&Array.isArray(b[0])?new a(...b[0].concat(this)):new a(...b.concat(this))}};function aF(a){return w(a)?at(a,()=>{}):a}function aG(a,b,c){return a.has(b)?a.get(b):a.set(b,c(b)).get(b)}let aH=a=>b=>{setTimeout(b,a)};function aI(a){let b,c={},d=[],e={addCase(a,b){let d="string"==typeof a?a:a.type;if(!d)throw Error(bm(28));if(d in c)throw Error(bm(29));return c[d]=b,e},addAsyncThunk:(a,b)=>(b.pending&&(c[a.pending.type]=b.pending),b.rejected&&(c[a.rejected.type]=b.rejected),b.fulfilled&&(c[a.fulfilled.type]=b.fulfilled),b.settled&&d.push({matcher:a.settled,reducer:b.settled}),e),addMatcher:(a,b)=>(d.push({matcher:a,reducer:b}),e),addDefaultCase:a=>(b=a,e)};return a(e),[c,d,b]}function aJ(...a){return b=>a.some(a=>a&&"function"==typeof a.match?a.match(b):a(b))}let aK=(a=21)=>{let b="",c=a;for(;c--;)b+="ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW"[64*Math.random()|0];return b},aL=["name","message","stack","code"];var aM=class{payload;meta;_type;constructor(a,b){this.payload=a,this.meta=b}},aN=class{payload;meta;_type;constructor(a,b){this.payload=a,this.meta=b}};let aO="External signal was aborted",aP=(()=>{function a(a,b,c){let d=aD(a+"/fulfilled",(a,b,c,d)=>({payload:a,meta:{...d||{},arg:c,requestId:b,requestStatus:"fulfilled"}})),e=aD(a+"/pending",(a,b,c)=>({payload:void 0,meta:{...c||{},arg:b,requestId:a,requestStatus:"pending"}})),f=aD(a+"/rejected",(a,b,d,e,f)=>({payload:e,error:(c&&c.serializeError||(a=>{if("object"==typeof a&&null!==a){let b={};for(let c of aL)"string"==typeof a[c]&&(b[c]=a[c]);return b}return{message:String(a)}}))(a||"Rejected"),meta:{...f||{},arg:d,requestId:b,rejectedWithValue:void 0!==e,requestStatus:"rejected",aborted:a?.name==="AbortError",condition:a?.name==="ConditionError"}}));return Object.assign(function(a,{signal:g}={}){return(h,i,j)=>{let k,l,m=c?.idGenerator?c.idGenerator(a):aK(),n=new AbortController;function o(a){l=a,n.abort()}g&&(g.aborted?o(aO):g.addEventListener("abort",()=>o(aO),{once:!0}));let p=async function(){let g;try{var p;let f=c?.condition?.(a,{getState:i,extra:j});if(p=f,null!==p&&"object"==typeof p&&"function"==typeof p.then&&(f=await f),!1===f)throw{name:"ConditionError",message:"Aborted due to condition callback returning false."};if(n.signal.aborted)throw{name:"AbortError",message:l||"Aborted"};let q=new Promise((a,b)=>{k=()=>{b({name:"AbortError",message:l||"Aborted"})},n.signal.addEventListener("abort",k,{once:!0})});h(e(m,a,c?.getPendingMeta?.({requestId:m,arg:a},{getState:i,extra:j}))),g=await Promise.race([q,Promise.resolve(b(a,{dispatch:h,getState:i,extra:j,requestId:m,signal:n.signal,abort:o,rejectWithValue:(a,b)=>new aM(a,b),fulfillWithValue:(a,b)=>new aN(a,b)})).then(b=>{if(b instanceof aM)throw b;return b instanceof aN?d(b.payload,m,a,b.meta):d(b,m,a)})])}catch(b){g=b instanceof aM?f(null,m,a,b.payload,b.meta):f(b,m,a)}finally{k&&n.signal.removeEventListener("abort",k)}return c&&!c.dispatchConditionRejection&&f.match(g)&&g.meta.condition||h(g),g}();return Object.assign(p,{abort:o,requestId:m,arg:a,unwrap:()=>p.then(aQ)})}},{pending:e,rejected:f,fulfilled:d,settled:aJ(f,d),typePrefix:a})}return a.withTypes=()=>a,a})();function aQ(a){if(a.meta&&a.meta.rejectedWithValue)throw a.payload;if(a.error)throw a.error;return a.payload}let aR=Symbol.for("rtk-slice-createasyncthunk"),aS=function({creators:a}={}){let b=a?.asyncThunk?.[aR];return function(a){let c,{name:d,reducerPath:e=d}=a;if(!d)throw Error(bm(11));let f=("function"==typeof a.reducers?a.reducers(function(){function a(a,b){return{_reducerDefinitionType:"asyncThunk",payloadCreator:a,...b}}return a.withTypes=()=>a,{reducer:a=>Object.assign({[a.name]:(...b)=>a(...b)}[a.name],{_reducerDefinitionType:"reducer"}),preparedReducer:(a,b)=>({_reducerDefinitionType:"reducerWithPrepare",prepare:a,reducer:b}),asyncThunk:a}}()):a.reducers)||{},g=Object.keys(f),h={},i={},j={},k=[],l={addCase(a,b){let c="string"==typeof a?a:a.type;if(!c)throw Error(bm(12));if(c in i)throw Error(bm(13));return i[c]=b,l},addMatcher:(a,b)=>(k.push({matcher:a,reducer:b}),l),exposeAction:(a,b)=>(j[a]=b,l),exposeCaseReducer:(a,b)=>(h[a]=b,l)};function m(){let[b={},c=[],d]="function"==typeof a.extraReducers?aI(a.extraReducers):[a.extraReducers],e={...b,...i};return function(a,b){let c,[d,e,f]=aI(b);if("function"==typeof a)c=()=>aF(a());else{let b=aF(a);c=()=>b}function g(a,b,c){if(v(a)){let d=b(a,c);return void 0===d?a:d}if(w(a))return at(a,a=>b(a,c));{let d=b(a,c);if(void 0===d){if(null===a)return a;throw Error(bm(9))}return d}}function h(a=c(),b){let i,j=d[b.type];for(let{matcher:a,reducer:c}of e)a(b)&&c&&(i??=[]).push(c);if(!j&&!i)return f?g(a,f,b):a;if(j&&(a=g(a,j,b)),i)for(let c of i)a=g(a,c,b);return a}return h.getInitialState=c,h}(a.initialState,a=>{for(let b in e)a.addCase(b,e[b]);for(let b of k)a.addMatcher(b.matcher,b.reducer);for(let b of c)a.addMatcher(b.matcher,b.reducer);d&&a.addDefaultCase(d)})}g.forEach(c=>{let e=f[c],g={reducerName:c,type:`${d}/${c}`,createNotation:"function"==typeof a.reducers};"asyncThunk"===e._reducerDefinitionType?function({type:a,reducerName:b},c,d,e){if(!e)throw Error(bm(18));let{payloadCreator:f,fulfilled:g,pending:h,rejected:i,settled:j,options:k}=c,l=e(a,f,k);d.exposeAction(b,l),g&&d.addCase(l.fulfilled,g),h&&d.addCase(l.pending,h),i&&d.addCase(l.rejected,i),j&&d.addMatcher(l.settled,j),d.exposeCaseReducer(b,{fulfilled:g||aT,pending:h||aT,rejected:i||aT,settled:j||aT})}(g,e,l,b):function({type:a,reducerName:b,createNotation:c},d,e){let f,g;if("reducer"in d){if(c&&"reducerWithPrepare"!==d._reducerDefinitionType)throw Error(bm(17));f=d.reducer,g=d.prepare}else f=d;e.addCase(a,f).exposeCaseReducer(b,f).exposeAction(b,g?aD(a,g):aD(a))}(g,e,l)});let n=a=>a,o=new Map,p=new WeakMap;function q(a,b){return c||(c=m()),c(a,b)}function r(){return c||(c=m()),c.getInitialState()}function s(b,c=!1){function d(a){let e=a[b];return void 0===e&&c&&(e=aG(p,d,r)),e}function e(b=n){return aG(aG(o,c,()=>new WeakMap),b,()=>{let d={};for(let[e,f]of Object.entries(a.selectors??{}))d[e]=function(a,b,c,d){function e(f,...g){let h=b(f);return void 0===h&&d&&(h=c()),a(h,...g)}return e.unwrapped=a,e}(f,b,()=>aG(p,b,r),c);return d})}return{reducerPath:b,getSelectors:e,get selectors(){return e(d)},selectSlice:d}}let t={name:d,reducer:q,actions:j,caseReducers:h,getInitialState:r,...s(e),injectInto(a,{reducerPath:b,...c}={}){let d=b??e;return a.inject({reducerPath:d,reducer:q},c),{...t,...s(d,!0)}}};return t}}();function aT(){}let aU="listener",aV="completed",aW="cancelled",aX=`task-${aW}`,aY=`task-${aV}`,aZ=`${aU}-${aW}`,a$=`${aU}-${aV}`;var a_=class{code;name="TaskAbortError";message;constructor(a){this.code=a,this.message=`task ${aW} (reason: ${a})`}};let a0=(a,b)=>{if("function"!=typeof a)throw TypeError(bm(32))},a1=()=>{},a2=(a,b=a1)=>(a.catch(b),a),a3=(a,b)=>(a.addEventListener("abort",b,{once:!0}),()=>a.removeEventListener("abort",b)),a4=a=>{if(a.aborted)throw new a_(a.reason)};function a5(a,b){let c=a1;return new Promise((d,e)=>{let f=()=>e(new a_(a.reason));if(a.aborted){a2(b),f();return}c=a3(a,f),b.finally(()=>c()).then(d,e)}).finally(()=>{c=a1})}let a6=a=>b=>a2(a5(a,b).then(b=>(a4(a),b))),a7=a=>{let b=a6(a);return a=>{let c;return a2(b(new Promise(b=>{c=setTimeout(b,a)})).finally(()=>clearTimeout(c)))}},{assign:a8}=Object,a9={},ba="listenerMiddleware",bb=async a=>{for(;a.size;)await Promise.all(a)},bc=(a,b,c,d)=>(e,f)=>{a0(e,"taskExecutor");let g=new AbortController,{signal:h}=g,i=a3(a,()=>g.abort(a.reason)),j=(async(a,b)=>{try{return await Promise.resolve(),{status:"ok",value:await a()}}catch(a){return{status:a instanceof a_?"cancelled":"rejected",error:a}}finally{b?.()}})(async()=>{let b;a4(a),a4(h);let f=new Set;try{b=await e({getState:c.getState,dispatch:c.dispatch,pause:a6(h),delay:a7(h),signal:h,fork:bc(h,f,c,d)})}finally{await bb(f)}return a4(h),b},()=>{i(),g.abort(aY)}),k=a1,l=a2(new Promise((b,c)=>{let d=()=>c(new a_(a.reason));a.aborted?d():(k=a3(a,d),j.then(b))}).finally(()=>{k(),k=a1}));if(f?.autoJoin){let a=j.then(c=>{b.delete(a),"rejected"===c.status&&bh(d,c.error,{raisedBy:"fork"})});b.add(a)}return{result:l,cancel(){g.abort(aX)}}},bd=a=>{let{type:b,actionCreator:c,matcher:d,predicate:e,effect:f}=a;if(b)e=aD(b).match;else if(c)b=c.type,e=c.match;else if(d)e=d;else if(!e)throw Error(bm(21));return a0(f,"options.listener"),{predicate:e,type:b,effect:f}},be=a8(a=>{let{type:b,predicate:c,effect:d}=bd(a);return{id:aK(),effect:d,type:b,predicate:c,pending:new Set,unsubscribe:()=>{throw Error(bm(22))}}},{withTypes:()=>be}),bf=(a,b)=>{let{type:c,effect:d,predicate:e}=bd(b);return Array.from(a.values()).find(a=>("string"==typeof c?a.type===c:a.predicate===e)&&a.effect===d)},bg=(a,b)=>{a.unsubscribe(),b?.cancelActive&&a.pending.forEach(a=>{a.abort(aZ)})};function bh(a,b,c){try{a(b,c)}catch(a){setTimeout(()=>{throw a},0)}}let bi=a8(aD(`${ba}/add`),{withTypes:()=>bi}),bj=aD(`${ba}/removeAll`),bk=a8(aD(`${ba}/remove`),{withTypes:()=>bk}),bl=(...a)=>{console.error(`${ba}/error`,...a)};function bm(a){return`Minified Redux Toolkit error #${a}; visit https://redux-toolkit.js.org/Errors?code=${a} for the full message or use the non-minified dev environment for full errors. `}Symbol.for("rtk-state-proxy-original"),a.s(["I",0,function(a){let c,e,i,j=function(a){let{thunk:b=!0,immutableCheck:c=!0,serializableCheck:d=!0,actionCreatorCheck:e=!0}=a??{},f=new aE;return b&&("boolean"==typeof b?f.push(aB):f.push(aA(b.extraArgument))),f},{reducer:k,middleware:l,devTools:m=!0,duplicateMiddlewareCheck:n=!0,preloadedState:o,enhancers:p}=a||{};if("function"==typeof k)c=k;else if(g(k))c=function(a){let c,d=Object.keys(a),e={};for(let b=0;b<d.length;b++){let c=d[b];"function"==typeof a[c]&&(e[c]=a[c])}let g=Object.keys(e);try{Object.keys(e).forEach(a=>{let c=e[a];if(void 0===c(void 0,{type:f.INIT}))throw Error(b(12));if(void 0===c(void 0,{type:f.PROBE_UNKNOWN_ACTION()}))throw Error(b(13))})}catch(a){c=a}return function(a={},d){if(c)throw c;let f=!1,h={};for(let c=0;c<g.length;c++){let i=g[c],j=e[i],k=a[i],l=j(k,d);if(void 0===l)throw d&&d.type,Error(b(14));h[i]=l,f=f||l!==k}return(f=f||g.length!==Object.keys(a).length)?h:a}}(k);else throw Error(bm(1));e="function"==typeof l?l(j):j();let q=h;m&&(q=aC({trace:!1,..."object"==typeof m&&m}));let r=(i=function(...a){return c=>(d,e)=>{let f=c(d,e),g=()=>{throw Error(b(15))},i={getState:f.getState,dispatch:(a,...b)=>g(a,...b)};return g=h(...a.map(a=>a(i)))(f.dispatch),{...f,dispatch:g}}}(...e),function(a){let{autoBatch:b=!0}=a??{},c=new aE(i);return b&&c.push(((a={type:"raf"})=>b=>(...c)=>{let d,e,f,g=b(...c),h=!0,i=!1,j=!1,k=new Map,l="tick"===a.type?queueMicrotask:"raf"===a.type?"u">typeof window&&window.requestAnimationFrame?(e=window.requestAnimationFrame,f=window.cancelAnimationFrame,a=>{let b,c,d=!1,g=()=>{d||(d=!0,f?.(b),clearTimeout(c),a())};b=e(g),c=setTimeout(g,100)}):aH(10):"callback"===a.type?a.queueNotification:aH(a.timeout),m=()=>{j=!1,i&&(i=!1,(d??=Array.from(k.values())).forEach(a=>a()))};return Object.assign({},g,{subscribe(a){let b=()=>h&&a(),c=g.subscribe(b);return k.set(b,a),d=void 0,()=>{c(),k.delete(b),d=void 0}},dispatch(a){try{return(i=!(h=!a?.meta?.RTK_autoBatch))&&!j&&(j=!0,l(m)),g.dispatch(a)}finally{h=!0}}})})("object"==typeof b?b:void 0)),c});return function a(c,e,h){if("function"!=typeof c)throw Error(b(2));if("function"==typeof e&&"function"==typeof h||"function"==typeof h&&"function"==typeof arguments[3])throw Error(b(0));if("function"==typeof e&&void 0===h&&(h=e,e=void 0),void 0!==h){if("function"!=typeof h)throw Error(b(1));return h(a)(c,e)}let i=c,j=e,k=new Map,l=k,m=0,n=!1;function o(){l===k&&(l=new Map,k.forEach((a,b)=>{l.set(b,a)}))}function p(){if(n)throw Error(b(3));return j}function q(a){if("function"!=typeof a)throw Error(b(4));if(n)throw Error(b(5));let c=!0;o();let d=m++;return l.set(d,a),function(){if(c){if(n)throw Error(b(6));c=!1,o(),l.delete(d),k=null}}}function r(a){if(!g(a))throw Error(b(7));if(void 0===a.type)throw Error(b(8));if("string"!=typeof a.type)throw Error(b(17));if(n)throw Error(b(9));try{n=!0,j=i(j,a)}finally{n=!1}return(k=l).forEach(a=>{a()}),a}return r({type:f.INIT}),{dispatch:r,subscribe:q,getState:p,replaceReducer:function(a){if("function"!=typeof a)throw Error(b(10));i=a,r({type:f.REPLACE})},[d]:function(){return{subscribe(a){if("object"!=typeof a||null===a)throw Error(b(11));function c(){a.next&&a.next(p())}return c(),{unsubscribe:q(c)}},[d](){return this}}}}}(c,o,q(..."function"==typeof p?p(r):r()))},"W",0,aS,"j",0,(a={})=>{let b,c=new Map,d=new Set,{extra:e,onError:f=bl}=a;a0(f,"onError");let g=a=>{c.has(a.id)||(c.set(a.id,a),b=void 0)},h=a=>{var d;return(d=bf(c,a)??be(a)).unsubscribe=()=>{c.delete(d.id)&&(b=void 0)},g(d),a=>bg(d,a)};a8(h,{withTypes:()=>h});let j=a=>{let b=bf(c,a);return b&&bg(b,a),!!b};a8(j,{withTypes:()=>j});let k=async(a,b,c,i)=>{var j;let k=new AbortController,{signal:l}=k,m=(j=c.getState,(a,c)=>a2((async(a,c)=>{let d;a4(l);let{timeout:e,checkCurrent:f=!1}="number"==typeof c?{timeout:c}:c??{},g=a1,i=[new Promise((c,d)=>{if(f){let d=j();if(a(b,d,d))return void c([b,d,d])}let e=h({predicate:a,effect:(a,b)=>{b.unsubscribe(),c([a,b.getState(),b.getOriginalState()])}});g=()=>{e(),d()}})];null!=e&&i.push(new Promise(a=>{d=setTimeout(a,e,null)}));try{let a=await a5(l,Promise.race(i));return a4(l),a}finally{clearTimeout(d),g()}})(a,c))),n=new Set;try{a.pending.add(k),d.add(k),await a.effect(b,a8({},c,{getOriginalState:i,condition:(a,b)=>m(a,b).then(Boolean),take:m,delay:a7(l),pause:a6(l),extra:e,signal:l,fork:bc(l,n,c,f),unsubscribe:a.unsubscribe,subscribe:()=>{g(a)},cancelActiveListeners:()=>{a.pending.forEach((a,b,c)=>{a!==k&&(a.abort(aZ),c.delete(a))})},cancel:()=>{k.abort(aZ),a.pending.delete(k)},throwIfCancelled:()=>{a4(l)}}))}catch(a){a instanceof a_||bh(f,a,{raisedBy:"effect"})}finally{await bb(n),k.abort(a$),d.delete(k),a.pending.delete(k)}},l=()=>{d.forEach(a=>{a.abort(aZ)}),c.clear(),b=void 0};return{middleware:a=>d=>e=>{let g;if(!i(e))return d(e);if(bi.match(e))return h(e.payload);if(bj.match(e))return void l();if(bk.match(e))return j(e.payload);let m=a.getState(),n=()=>{if(m===a9)throw Error(bm(23));return m};try{g=d(e);let{entries:h,types:i,anyType:j}=(()=>{if(!b){let a=Array.from(c.values()),d=new Set,e=!1;for(let b of a)"string"==typeof b.type?d.add(b.type):e=!0;b={entries:a,types:d,anyType:e}}return b})();if(j||i.has(e.type)){let b=a.getState();for(let c of h){if("string"==typeof c.type&&c.type!==e.type)continue;let d=!1;try{d=c.predicate(e,b,m)}catch(a){bh(f,a,{raisedBy:"predicate"})}d&&k(c,e,a,n)}}}finally{m=a9}return g},startListening:h,stopListening:j,clearListeners:l}},"o",0,aJ,"t",0,aP,"u",0,aK],64645)},55487,a=>{var b=a.i(71645),c=a.i(13027);let d={notify(){},get:()=>[]},e="u">typeof window&&void 0!==window.document&&void 0!==window.document.createElement,f="u">typeof navigator&&"ReactNative"===navigator.product,g=e||f?b.useLayoutEffect:b.useEffect,h=Symbol.for("react-redux-context"),i="u">typeof globalThis?globalThis:{},j=function(){if(!b.createContext)return{};let a=i[h]??=new Map,c=a.get(b.createContext);return c||(c=b.createContext(null),a.set(b.createContext,c)),c}();function k(a=j){return function(){return b.useContext(a)}}let l=k();function m(a=j){let b=a===j?l:k(a),c=()=>{let{store:a}=b();return a};return Object.assign(c,{withTypes:()=>c}),c}let n=m(),o=function(a=j){let b=a===j?n:m(a),c=()=>b().dispatch;return Object.assign(c,{withTypes:()=>c}),c}(),p=(a,b)=>a===b,q=function(a=j){let d=a===j?l:k(a),e=(a,e={})=>{let{equalityFn:f=p}="function"==typeof e?{equalityFn:e}:e,{store:g,subscription:h,getServerState:i}=d();b.useRef(!0);let j=b.useCallback({[a.name]:b=>a(b)}[a.name],[a]),k=(0,c.useSyncExternalStoreWithSelector)(h.addNestedSub,g.getState,i||g.getState,j,f);return b.useDebugValue(k),k};return Object.assign(e,{withTypes:()=>e}),e}();a.s(["H",0,q,"g",0,function(a){let{children:c,context:e,serverState:f,store:h}=a,i=b.useMemo(()=>{let a=function(a){let b,c=d,e=0,f=!1;function g(){j.onStateChange&&j.onStateChange()}function h(){if(e++,!b){let d,e;b=a.subscribe(g),d=null,e=null,c={clear(){d=null,e=null},notify(){let a=d;for(;a;)a.callback(),a=a.next},get(){let a=[],b=d;for(;b;)a.push(b),b=b.next;return a},subscribe(a){let b=!0,c=e={callback:a,next:null,prev:e};return c.prev?c.prev.next=c:d=c,function(){b&&null!==d&&(b=!1,c.next?c.next.prev=c.prev:e=c.prev,c.prev?c.prev.next=c.next:d=c.next)}}}}}function i(){e--,b&&0===e&&(b(),b=void 0,c.clear(),c=d)}let j={addNestedSub:function(a){h();let b=c.subscribe(a),d=!1;return()=>{d||(d=!0,b(),i())}},notifyNestedSubs:function(){c.notify()},handleChangeWrapper:g,isSubscribed:function(){return f},trySubscribe:function(){f||(f=!0,h())},tryUnsubscribe:function(){f&&(f=!1,i())},getListeners:()=>c};return j}(h);return{store:h,subscription:a,getServerState:null!=f?()=>f:void 0}},[h,f]),k=b.useMemo(()=>h.getState(),[h]);return g(()=>{let{subscription:a}=i;return a.onStateChange=a.notifyNestedSubs,a.trySubscribe(),k!==h.getState()&&a.notifyNestedSubs(),()=>{a.tryUnsubscribe(),a.onStateChange=void 0}},[i,k]),b.createElement((e||j).Provider,{value:i},c)},"p",0,o])},97053,a=>{var b,c,d,e=a.i(47167);Object.create(null);var f=a.i(71645),g="-ms-",h="-moz-",i="-webkit-",j="comm",k="rule",l="decl",m="@keyframes",n=Math.abs,o=String.fromCharCode,p=Object.assign;function q(a,b){return(a=b.exec(a))?a[0]:a}function r(a,b,c){return a.replace(b,c)}function s(a,b,c){return a.indexOf(b,c)}function t(a,b){return 0|a.charCodeAt(b)}function u(a,b,c){return a.slice(b,c)}function v(a){return a.length}function w(a,b){return b.push(a),a}function x(a,b){return a.filter(function(a){return!q(a,b)})}var y=1,z=1,A=0,B=0,C=0,D="";function E(a,b,c,d,e,f,g,h){return{value:a,root:b,parent:c,type:d,props:e,children:f,line:y,column:z,length:g,return:"",siblings:h}}function F(a,b){return p(E("",null,null,"",null,null,0,a.siblings),a,{length:-a.length},b)}function G(a){for(;a.root;)a=F(a.root,{children:[a]});w(a,a.siblings)}function H(){return C=B<A?t(D,B++):0,z++,10===C&&(z=1,y++),C}function I(){return t(D,B)}function J(a){switch(a){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function K(a){var b,c;return(b=B-1,c=function a(b){for(;H();)switch(C){case b:return B;case 34:case 39:34!==b&&39!==b&&a(C);break;case 40:41===b&&a(b);break;case 92:H()}return B}(91===a?a+2:40===a?a+1:a),u(D,b,c)).trim()}function L(a,b){for(var c="",d=0;d<a.length;d++)c+=b(a[d],d,a,b)||"";return c}function M(a,b,c,d){switch(a.type){case"@layer":if(a.children.length)break;case"@import":case"@namespace":case l:return a.return=a.return||a.value;case j:return"";case m:return a.return=a.value+"{"+L(a.children,d)+"}";case k:if(!v(a.value=a.props.join(",")))return""}return v(c=L(a.children,d))?a.return=a.value+"{"+c+"}":""}function N(a,b,c,d){if(a.length>-1&&!a.return)switch(a.type){case l:a.return=function a(b,c,d){var e;switch(e=c,45^t(b,0)?(((e<<2^t(b,0))<<2^t(b,1))<<2^t(b,2))<<2^t(b,3):0){case 5103:return i+"print-"+b+b;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return i+b+b;case 4855:return i+b.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+b;case 4789:return h+b+b;case 5349:case 4246:case 4810:case 6968:case 2756:return i+b+h+b+g+b+b;case 5936:switch(t(b,c+11)){case 114:return i+b+g+r(b,/[svh]\w+-[tblr]{2}/,"tb")+b;case 108:return i+b+g+r(b,/[svh]\w+-[tblr]{2}/,"tb-rl")+b;case 45:return i+b+g+r(b,/[svh]\w+-[tblr]{2}/,"lr")+b}case 6828:case 4268:case 2903:return i+b+g+b+b;case 6165:return i+b+g+"flex-"+b+b;case 5187:return i+b+r(b,/(\w+).+(:[^]+)/,i+"box-$1$2"+g+"flex-$1$2")+b;case 5443:return i+b+g+"flex-item-"+r(b,/flex-|-self/g,"")+(q(b,/flex-|baseline/)?"":g+"grid-row-"+r(b,/flex-|-self/g,""))+b;case 4675:return i+b+g+"flex-line-pack"+r(b,/align-content|flex-|-self/g,"")+b;case 5548:return i+b+g+r(b,"shrink","negative")+b;case 5292:return i+b+g+r(b,"basis","preferred-size")+b;case 6060:return i+"box-"+r(b,"-grow","")+i+b+g+r(b,"grow","positive")+b;case 4554:return i+r(b,/([^-])(transform)/g,"$1"+i+"$2")+b;case 6187:return r(r(r(b,/(zoom-|grab)/,i+"$1"),/(image-set)/,i+"$1"),b,"")+b;case 5495:case 3959:return r(b,/(image-set\([^]*)/,i+"$1$`$1");case 4968:return r(r(b,/(.+:)(flex-)?(.*)/,i+"box-pack:$3"+g+"flex-pack:$3"),/space-between/,"justify")+i+b+b;case 4200:if(!q(b,/flex-|baseline/))return g+"grid-column-align"+u(b,c)+b;break;case 2592:case 3360:return g+r(b,"template-","")+b;case 4384:case 3616:if(d&&d.some(function(a,b){return c=b,q(a.props,/grid-\w+-end/)}))return~s(b+(d=d[c].value),"span",0)?b:g+r(b,"-start","")+b+g+"grid-row-span:"+(~s(d,"span",0)?q(d,/\d+/):q(d,/\d+/)-q(b,/\d+/))+";";return g+r(b,"-start","")+b;case 4896:case 4128:return d&&d.some(function(a){return q(a.props,/grid-\w+-start/)})?b:g+r(r(b,"-end","-span"),"span ","")+b;case 4095:case 3583:case 4068:case 2532:return r(b,/(.+)-inline(.+)/,i+"$1$2")+b;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(v(b)-1-c>6)switch(t(b,c+1)){case 109:if(45!==t(b,c+4))break;case 102:return r(b,/(.+:)(.+)-([^]+)/,"$1"+i+"$2-$3$1"+h+(108==t(b,c+3)?"$3":"$2-$3"))+b;case 115:return~s(b,"stretch",0)?a(r(b,"stretch","fill-available"),c,d)+b:b}break;case 5152:case 5920:return r(b,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(a,c,d,e,f,h,i){return g+c+":"+d+i+(e?g+c+"-span:"+(f?h:h-d)+i:"")+b});case 4949:if(121===t(b,c+6))return r(b,":",":"+i)+b;break;case 6444:switch(t(b,45===t(b,14)?18:11)){case 120:return r(b,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+i+(45===t(b,14)?"inline-":"")+"box$3$1"+i+"$2$3$1"+g+"$2box$3")+b;case 100:return r(b,":",":"+g)+b}break;case 5719:case 2647:case 2135:case 3927:case 2391:return r(b,"scroll-","scroll-snap-")+b}return b}(a.value,a.length,c);return;case m:return L([F(a,{value:r(a.value,"@","@"+i)})],d);case k:if(a.length){var e,f;return e=c=a.props,f=function(b){switch(q(b,d=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":G(F(a,{props:[r(b,/:(read-\w+)/,":"+h+"$1")]})),G(F(a,{props:[b]})),p(a,{props:x(c,d)});break;case"::placeholder":G(F(a,{props:[r(b,/:(plac\w+)/,":"+i+"input-$1")]})),G(F(a,{props:[r(b,/:(plac\w+)/,":"+h+"$1")]})),G(F(a,{props:[r(b,/:(plac\w+)/,g+"input-$1")]})),G(F(a,{props:[b]})),p(a,{props:x(c,d)})}return""},e.map(f).join("")}}}function O(a,b,c,d,e,f,g,h,i,j,l,m){for(var o=e-1,p=0===e?f:[""],q=p.length,s=0,t=0,v=0;s<d;++s)for(var w=0,x=u(a,o+1,o=n(t=g[s])),y=a;w<q;++w)(y=(t>0?p[w]+" "+x:r(x,/&\f/g,p[w])).trim())&&(i[v++]=y);return E(a,b,c,0===e?k:h,i,j,l,m)}function P(a,b,c,d,e){return E(a,b,c,l,u(a,0,d),u(a,d+1,-1),d,e)}function Q(a,...b){return Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${a} for more information.${b.length>0?` Args: ${b.join(", ")}`:""}`)}let R=void 0!==e.default&&void 0!==e.default.env&&(e.default.env.REACT_APP_SC_ATTR||e.default.env.SC_ATTR)||"data-styled",S="active",T="data-styled-version",U="6.7.0",V="/*!sc*/\n",W="u">typeof window&&"u">typeof document;if(!f.default.createContext)throw Q(19);function X(a){if(void 0!==e.default&&void 0!==e.default.env){let b=e.default.env[a];if(void 0!==b&&""!==b)return"false"!==b}}let Y=!!("boolean"==typeof SC_DISABLE_SPEEDY?SC_DISABLE_SPEEDY:null!=(c=null!=(b=X("REACT_APP_SC_DISABLE_SPEEDY"))?b:X("SC_DISABLE_SPEEDY"))?c:void 0!==e.default&&void 0!==e.default.env&&!1),Z="sc-keyframes-",$={},_=new Map,aa=new Map,ab=1,ac=a=>{if(_.has(a))return _.get(a);for(;aa.has(ab);)ab++;let b=ab++;return _.set(a,b),aa.set(b,a),b},ad=a=>aa.get(a),ae=(a,b)=>{ab=b+1,_.set(a,b),aa.set(b,a)},af=Object.freeze([]),ag=Object.freeze({});function ah(a,b,c=ag){return a.theme!==c.theme&&a.theme||b||c.theme}let ai=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,aj=/(^-|-$)/g;function ak(a){return a.replace(ai,"-").replace(aj,"")}let al=/(a)(d)/gi,am=a=>String.fromCharCode(a+(a>25?39:97));function an(a){let b,c="";for(b=Math.abs(a);b>52;b=b/52|0)c=am(b%52)+c;return(am(b%52)+c).replace(al,"$1-$2")}let ao=(a,b)=>{let c=b.length;for(;c;)a=33*a^b.charCodeAt(--c);return a};function ap(a){return an(ao(5381,a)>>>0)}function aq(a){return"string"==typeof a}let ar=Symbol.for("react.memo"),as=Symbol.for("react.forward_ref"),at={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},au={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},av={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},aw={[as]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[ar]:av};function ax(a){return("type"in a&&a.type.$$typeof)===ar?av:"$$typeof"in a?aw[a.$$typeof]:at}let ay=Object.defineProperty,az=Object.getOwnPropertyNames,aA=Object.getOwnPropertySymbols,aB=Object.getOwnPropertyDescriptor,aC=Object.getPrototypeOf,aD=Object.prototype;function aE(a){return"function"==typeof a}let aF=Symbol.for("react.forward_ref");function aG(a){let b=a.styledComponentId;return"string"==typeof b&&b.length>0}function aH(a,b){return a&&b?a+" "+b:a||b||""}function aI(a,b){return a.join(b||"")}function aJ(a){return null!==a&&"object"==typeof a&&a.constructor.name===Object.name&&!("props"in a&&a.$$typeof)}function aK(a,b){Object.defineProperty(a,"toString",{value:b})}let aL=class{constructor(a){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=a,this._cGroup=0,this._cIndex=0}indexOfGroup(a){if(a===this._cGroup)return this._cIndex;let b=this._cIndex;if(a>this._cGroup)for(let c=this._cGroup;c<a;c++)b+=this.groupSizes[c];else for(let c=this._cGroup-1;c>=a;c--)b-=this.groupSizes[c];return this._cGroup=a,this._cIndex=b,b}insertRules(a,b){if(a>=this.groupSizes.length){let b=this.groupSizes,c=b.length,d=c;for(;a>=d;)if((d<<=1)<0)throw Q(16,`${a}`);this.groupSizes=new Uint32Array(d),this.groupSizes.set(b),this.length=d;for(let a=c;a<d;a++)this.groupSizes[a]=0}let c=this.indexOfGroup(a+1),d=0;for(let e=0,f=b.length;e<f;e++)this.tag.insertRule(c,b[e])&&(this.groupSizes[a]++,c++,d++);d>0&&this._cGroup>a&&(this._cIndex+=d)}clearGroup(a){if(a<this.length){let b=this.groupSizes[a],c=this.indexOfGroup(a),d=c+b;this.groupSizes[a]=0;for(let a=c;a<d;a++)this.tag.deleteRule(c);b>0&&this._cGroup>a&&(this._cIndex-=b)}}getGroup(a){let b="";if(a>=this.length||0===this.groupSizes[a])return b;let c=this.groupSizes[a],d=this.indexOfGroup(a),e=d+c;for(let a=d;a<e;a++)b+=this.tag.getRule(a)+V;return b}},aM=`style[${R}][${T}="${U}"]`,aN=RegExp(`^${R}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),aO=a=>"u">typeof ShadowRoot&&a instanceof ShadowRoot||"host"in a&&11===a.nodeType,aP=a=>{if(!a)return document;if(aO(a))return a;if("getRootNode"in a){let b=a.getRootNode();if(aO(b))return b}return document},aQ=(a,b,c)=>{let d,e=c.split(",");for(let c=0,f=e.length;c<f;c++)(d=e[c])&&a.registerName(b,d)},aR=(a,b)=>{var c;let d=(null!=(c=b.textContent)?c:"").split(V),e=[];for(let b=0,c=d.length;b<c;b++){let c=d[b].trim();if(!c)continue;let f=c.match(aN);if(f){let b=0|parseInt(f[1],10),c=f[2];0!==b&&(ae(c,b),aQ(a,c,f[3]),a.getTag().insertRules(b,e)),e.length=0}else e.push(c)}},aS=a=>{let b=aP(a.options.target).querySelectorAll(aM);for(let c=0,d=b.length;c<d;c++){let d=b[c];d&&d.getAttribute(R)!==S&&(aR(a,d),d.parentNode&&d.parentNode.removeChild(d))}},aT=!1;function aU(){if(!1!==aT)return aT;if("u">typeof document){let a=document.head.querySelector('meta[property="csp-nonce"]');if(a)return aT=a.nonce||a.getAttribute("content")||void 0;let b=document.head.querySelector('meta[name="sc-nonce"]');if(b)return aT=b.getAttribute("content")||void 0}return aT="u">typeof __webpack_nonce__?__webpack_nonce__:void 0}let aV=(a,b)=>{let c;if("u"<typeof document)throw Q(20);let d=document.head,e=a||d,f=document.createElement("style"),g=(c=Array.from(e.querySelectorAll(`style[${R}]`)))[c.length-1],h=void 0!==g?g.nextSibling:null;f.setAttribute(R,S),f.setAttribute(T,U);let i=b||aU();return i&&f.setAttribute("nonce",i),e.insertBefore(f,h),f},aW=class{constructor(a,b){this.element=aV(a,b),this.element.appendChild(document.createTextNode("")),this.sheet=(a=>{var b;if(a.sheet)return a.sheet;let c=null!=(b=a.getRootNode().styleSheets)?b:document.styleSheets;for(let b=0,d=c.length;b<d;b++){let d=c[b];if(d.ownerNode===a)return d}throw Q(17)})(this.element),this.length=0}insertRule(a,b){try{return this.sheet.insertRule(b,a),this.length++,!0}catch(a){return!1}}deleteRule(a){this.sheet.deleteRule(a),this.length--}getRule(a){let b=this.sheet.cssRules[a];return b&&b.cssText?b.cssText:""}},aX=class{constructor(a,b){this.element=aV(a,b),this.nodes=this.element.childNodes,this.length=0}insertRule(a,b){if(a<=this.length&&a>=0){let c=document.createTextNode(b);return this.element.insertBefore(c,this.nodes[a]||null),this.length++,!0}return!1}deleteRule(a){this.element.removeChild(this.nodes[a]),this.length--}getRule(a){return a<this.length?this.nodes[a].textContent:""}},aY=W,aZ={isServer:!W,useCSSOMInjection:!Y};class a${static registerId(a){return ac(a)}constructor(a=ag,b={},c){this.options=Object.assign(Object.assign({},aZ),a),this.gs=b,this.keyframeIds=new Set,this.names=new Map(c),this.server=!!a.isServer,!this.server&&W&&aY&&(aY=!1,aS(this)),aK(this,()=>(a=>{let b=a.getTag(),{length:c}=b,d="";for(let e=0;e<c;e++){let c=ad(e);if(void 0===c)continue;let f=a.names.get(c);if(void 0===f||!f.size)continue;let g=b.getGroup(e);if(0===g.length)continue;let h=R+".g"+e+'[id="'+c+'"]',i="";for(let a of f)a.length>0&&(i+=a+",");d+=g+h+'{content:"'+i+'"}'+V}return d})(this))}rehydrate(){!this.server&&W&&aS(this)}reconstructWithOptions(a,b=!0){let c=new a$(Object.assign(Object.assign({},this.options),a),this.gs,b&&this.names||void 0);return c.keyframeIds=new Set(this.keyframeIds),!this.server&&W&&a.target!==this.options.target&&aP(this.options.target)!==aP(a.target)&&aS(c),c}allocateGSInstance(a){return this.gs[a]=(this.gs[a]||0)+1}getTag(){return this.tag||(this.tag=new aL((({useCSSOMInjection:a,target:b,nonce:c})=>a?new aW(b,c):new aX(b,c))(this.options)))}hasNameForId(a,b){var c,d;return null!=(d=null==(c=this.names.get(a))?void 0:c.has(b))&&d}registerName(a,b){ac(a),a.startsWith(Z)&&this.keyframeIds.add(a);let c=this.names.get(a);c?c.add(b):this.names.set(a,new Set([b]))}insertRules(a,b,c){this.registerName(a,b),this.getTag().insertRules(ac(a),c)}clearNames(a){this.names.has(a)&&this.names.get(a).clear()}clearRules(a){this.getTag().clearGroup(ac(a)),this.clearNames(a)}clearTag(){this.tag=void 0}}let a_=new WeakSet,a0=new Set("WebkitLineClamp animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth columnCount columns fillOpacity flex flexGrow flexShrink floodOpacity fontSizeAdjust fontWeight gridColumn gridColumnEnd gridColumnSpan gridColumnStart gridRow gridRowEnd gridRowSpan gridRowStart hyphenateLimitChars initialLetter lineHeight maskBorderOutset maskBorderSlice maskBorderWidth mathDepth opacity order orphans scale shapeImageThreshold stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth tabSize widows zIndex zoom".split(" "));function a1(a){if(45===a.charCodeAt(0)&&45===a.charCodeAt(1))return a;let b="";for(let c=0;c<a.length;c++){let d=a.charCodeAt(c);b+=d>=65&&d<=90?"-"+String.fromCharCode(d+32):a[c]}return b.startsWith("ms-")?"-"+b:b}let a2=Symbol.for("sc-keyframes");function a3(a){return aE(a)&&!(a.prototype&&a.prototype.isReactComponent)}let a4=a=>null==a||!1===a||""===a,a5=Symbol.for("react.client.reference");function a6(a){return a.$$typeof===a5}function a7(a,b,c,d,e=[]){if(a4(a))return e;if("string"==typeof a)return e.push(a),e;if("function"==typeof a)return a6(a)?e:aG(a)?(e.push(`.${a.styledComponentId}`),e):a3(a)&&b?a7(a(b),b,c,d,e):(e.push(a),e);if(Array.isArray(a)){for(let f=0;f<a.length;f++)a7(a[f],b,c,d,e);return e}if("object"==typeof a){if(a6(a))return e;if(aG(a))return e.push(`.${a.styledComponentId}`),e;if("object"==typeof a&&null!==a&&a2 in a)return c?(a.inject(c,d),e.push(a.getName(d))):e.push(a),e;if(aJ(a))return a.toString!==Object.prototype.toString?e.push(a.toString()):function a(b,c){for(let d in b){let e=b[d];b.hasOwnProperty(d)&&!a4(e)&&(Array.isArray(e)&&a_.has(e)||aE(e)?c.push(a1(d)+":",e,";"):aJ(e)?(c.push(d+" {"),a(e,c),c.push("}")):c.push(a1(d)+": "+(null==e||"boolean"==typeof e||""===e?"":"number"!=typeof e||0===e||a0.has(d)||d.startsWith("--")?String(e).trim():e+"px")+";"))}}(a,e),e}return e.push(a.toString()),e}let a8=ao(5381,U);class a9{constructor(a,b,c){this.rules=a,this.componentId=b,this.baseHash=ao(a8,b),this.baseStyle=c,a$.registerId(b)}generateAndInjectStyles(a,b,c){let d=this.baseStyle?this.baseStyle.generateAndInjectStyles(a,b,c):"";{let e="";for(let d=0;d<this.rules.length;d++){let f=this.rules[d];if("string"==typeof f)e+=f;else if(f)if(a3(f)){let d=f(a);"string"==typeof d?e+=d:null!=d&&!1!==d&&(e+=aI(a7(d,a,b,c)))}else e+=aI(a7(f,a,b,c))}if(e){this.dynamicNameCache||(this.dynamicNameCache=new Map);let a=c.hash?c.hash+e:e,f=this.dynamicNameCache.get(a);if(!f){if(f=an(ao(ao(this.baseHash,c.hash),e)>>>0),this.dynamicNameCache.size>=200){let a=this.dynamicNameCache.keys().next().value;void 0!==a&&this.dynamicNameCache.delete(a)}this.dynamicNameCache.set(a,f)}if(!b.hasNameForId(this.componentId,f)){let a=c(e,"."+f,void 0,this.componentId);b.insertRules(this.componentId,f,a)}d=aH(d,f)}}return d}}let ba=/&/g;function bb(a,b){let c=0;for(;--b>=0&&92===a.charCodeAt(b);)c++;return!(1&~c)}function bc(a){let b=a.length,c="",d=0,e=0,f=0,g=!1,h=!1;for(let i=0;i<b;i++){let j=a.charCodeAt(i);if(0!==f||g||47!==j||42!==a.charCodeAt(i+1))if(g)42===j&&47===a.charCodeAt(i+1)&&(g=!1,i++);else if(34!==j&&39!==j||bb(a,i)){if(0===f)if(123===j)e++;else if(125===j){if(--e<0){h=!0;let c=i+1;for(;c<b;){let b=a.charCodeAt(c);if(59===b||10===b)break;c++}c<b&&59===a.charCodeAt(c)&&c++,e=0,i=c-1,d=c;continue}0===e&&(c+=a.substring(d,i+1),d=i+1)}else 59===j&&0===e&&(c+=a.substring(d,i+1),d=i+1)}else 0===f?f=j:f===j&&(f=0);else g=!0,i++}return h||0!==e||0!==f?(d<b&&0===e&&0===f&&(c+=a.substring(d)),c):a}function bd({options:a=ag,plugins:b=af}=ag){var c,d,e;let f,g,h,i=(a,b,c)=>c.startsWith(g)&&c.endsWith(g)&&c.replaceAll(g,"").length>0?`.${f}`:a,l=b.slice();l.push(a=>{a.type===k&&a.value.includes("&")&&(h||(h=RegExp(`\\${g}\\b`,"g")),a.props[0]=a.props[0].replace(ba,g).replace(h,i))}),a.prefix&&l.push(N),l.push(M);let m=[],p=(e=(d=l.concat((c=a=>m.push(a),function(a){!a.root&&(a=a.return)&&c(a)}))).length,function(a,b,c,f){for(var g="",h=0;h<e;h++)g+=d[h](a,b,c,f)||"";return g}),q=(b,c="",d="",e="&")=>{var i,k,l;f=e,g=c,h=void 0;let q=function(a){let b=-1!==a.indexOf("//"),c=-1!==a.indexOf("}");if(!b&&!c)return a;if(!b)return bc(a);let d=a.length,e="",f=0,g=0,h=0,i=0,j=0,k=!1;for(;g<d;){let b=a.charCodeAt(g);if(34!==b&&39!==b||bb(a,g))if(0===h)if(47===b&&g+1<d&&42===a.charCodeAt(g+1)){for(g+=2;g+1<d&&(42!==a.charCodeAt(g)||47!==a.charCodeAt(g+1));)g++;g+=2}else if(40!==b)if(41!==b)if(i>0)g++;else if(42===b&&g+1<d&&47===a.charCodeAt(g+1))e+=a.substring(f,g),g+=2,f=g,k=!0;else if(47===b&&g+1<d&&47===a.charCodeAt(g+1)){for(e+=a.substring(f,g);g<d&&10!==a.charCodeAt(g);)g++;f=g,k=!0}else 123===b?j++:125===b&&j--,g++;else i>0&&i--,g++;else i++,g++;else g++;else 0===h?h=b:h===b&&(h=0),g++}return k?(f<d&&(e+=a.substring(f)),0===j?e:bc(e)):0===j?a:bc(a)}(b),x=(l=function a(b,c,d,e,f,g,h,i,k){for(var l,m,p,q,x=0,A=0,F=h,G=0,L=0,M=0,N=1,Q=1,R=1,S=0,T="",U=f,V=g,W=e,X=T;Q;)switch(M=S,S=H()){case 40:if(108!=M&&58==t(X,F-1)){-1!=s(X+=r(K(S),"&","&\f"),"&\f",n(x?i[x-1]:0))&&(R=-1);break}case 34:case 39:case 91:X+=K(S);break;case 9:case 10:case 13:case 32:X+=function(a){for(;(C=I())&&C<33;)H();return J(a)>2||J(C)>3?"":" "}(M);break;case 92:X+=function(a,b){for(var c;--b&&H()&&!(C<48)&&!(C>102)&&(!(C>57)||!(C<65))&&(!(C>70)||!(C<97)););return c=B+(b<6&&32==I()&&32==H()),u(D,a,c)}(B-1,7);continue;case 47:switch(I()){case 42:case 47:w((l=function(a,b){for(;H()&&a+C!==57&&(a+C!==84||47!==I()););return"/*"+u(D,b,B-1)+"*"+o(47===a?a:H())}(H(),B),m=c,p=d,q=k,E(l,m,p,j,o(C),u(l,2,-2),0,q)),k),(5==J(M||1)||5==J(I()||1))&&v(X)&&" "!==u(X,-1,void 0)&&(X+=" ");break;default:X+="/"}break;case 123*N:i[x++]=v(X)*R;case 125*N:case 59:case 0:switch(S){case 0:case 125:Q=0;case 59+A:-1==R&&(X=r(X,/\f/g,"")),L>0&&(v(X)-F||0===N&&47===M)&&w(L>32?P(X+";",e,d,F-1,k):P(r(X," ","")+";",e,d,F-2,k),k);break;case 59:X+=";";default:if(w(W=O(X,c,d,x,A,f,i,T,U=[],V=[],F,g),g),123===S)if(0===A)a(X,c,W,W,U,g,F,i,V);else{switch(G){case 99:if(110===t(X,3))break;case 108:if(97===t(X,2))break;default:A=0;case 100:case 109:case 115:}A?a(b,W,W,e&&w(O(b,W,W,0,0,f,i,T,f,U=[],F,V),V),f,V,F,i,e?U:V):a(X,W,W,W,[""],V,0,i,V)}}x=A=L=0,N=R=1,T=X="",F=h;break;case 58:F=1+v(X),L=M;default:if(N<1){if(123==S)--N;else if(125==S&&0==N++&&125==(C=B>0?t(D,--B):0,z--,10===C&&(z=1,y--),C))continue}switch(X+=o(S),S*N){case 38:R=A>0?1:(X+="\f",-1);break;case 44:i[x++]=(v(X)-1)*R,R=1;break;case 64:45===I()&&(X+=K(H())),G=I(),A=F=v(T=X+=function(a){for(;!J(I());)H();return u(D,a,B)}(B)),S++;break;case 45:45===M&&2==v(X)&&(N=0)}}return g}("",null,null,null,[""],(k=i=d||c?d+" "+c+" { "+q+" }":q,y=z=1,A=v(D=k),B=0,i=[]),0,[0],i),D="",l);return a.namespace&&(x=function a(b,c){let d=c+" ",e=","+d;for(let f=0;f<b.length;f++){let g=b[f];if("rule"===g.type){g.value=(d+g.value).replaceAll(",",e);let a=g.props,b=[];for(let c=0;c<a.length;c++)b[c]=d+a[c];g.props=b}Array.isArray(g.children)&&"@keyframes"!==g.type&&a(g.children,c)}return b}(x,a.namespace)),m=[],L(x,p),m},x=5381;for(let a=0;a<b.length;a++){if(!b[a].name)throw Q(15);x=ao(x,b[a].name)}return(null==a?void 0:a.namespace)&&(x=ao(x,a.namespace)),(null==a?void 0:a.prefix)&&(x=ao(x,"p")),q.hash=5381!==x?x.toString():"",q}let be=new a$,bf=bd(),bg=f.default.createContext({shouldForwardProp:void 0,styleSheet:be,stylis:bf,stylisPlugins:void 0});function bh(){return f.default.useContext(bg)}function bi(a){var b;let c=bh(),{styleSheet:d}=c,e=f.default.useMemo(()=>{let b=d;return a.sheet?b=a.sheet:a.target?b=b.reconstructWithOptions(void 0!==a.nonce?{target:a.target,nonce:a.nonce}:{target:a.target},!1):void 0!==a.nonce&&(b=b.reconstructWithOptions({nonce:a.nonce})),a.disableCSSOMInjection&&(b=b.reconstructWithOptions({useCSSOMInjection:!1})),b},[a.disableCSSOMInjection,a.nonce,a.sheet,a.target,d]),g=f.default.useMemo(()=>{var b;return void 0===a.stylisPlugins&&void 0===a.namespace&&void 0===a.enableVendorPrefixes?c.stylis:bd({options:{namespace:a.namespace,prefix:a.enableVendorPrefixes},plugins:null!=(b=a.stylisPlugins)?b:c.stylisPlugins})},[a.enableVendorPrefixes,a.namespace,a.stylisPlugins,c.stylis,c.stylisPlugins]),h="shouldForwardProp"in a?a.shouldForwardProp:c.shouldForwardProp,i=null!=(b=a.stylisPlugins)?b:c.stylisPlugins,j=f.default.useMemo(()=>({shouldForwardProp:h,styleSheet:e,stylis:g,stylisPlugins:i}),[h,e,g,i]);return f.default.createElement(bg.Provider,{value:j},a.children)}bg.Consumer;let bj=f.default.createContext(void 0);bj.Consumer;let bk={};function bl(a,b,c){var d,e;let g,h,i=null!=a&&("object"==typeof a||"function"==typeof a)&&a.$$typeof===aF&&(aG(a)||!0===a.styledComponentId),j=!aq(a),{attrs:k=af,componentId:l=(d=b.displayName,e=b.parentComponentId,bk[g="string"!=typeof d?"sc":ak(d)]=(bk[g]||0)+1,h=g+"-"+ap(U+g+bk[g]),e?e+"-"+h:h),displayName:m=aq(a)?`styled.${a}`:`Styled(${a.displayName||a.name||"Component"})`}=b,n=b.displayName&&b.componentId?ak(b.displayName)+"-"+b.componentId:b.componentId||l,o=i&&a.attrs?a.attrs.concat(k).filter(Boolean):k,{shouldForwardProp:p}=b;if(i&&a.shouldForwardProp){let c=a.shouldForwardProp;if(b.shouldForwardProp){let a=b.shouldForwardProp;p=(b,d)=>c(b,d)&&a(b,d)}else p=c}let q=new a9(c,n,i?a.componentStyle:void 0);function r(a,b){return function(a,b,c){let{attrs:d,componentStyle:e,defaultProps:g,foldedComponentIds:h,styledComponentId:i,target:j}=a,k=f.default.useContext(bj),l=bh(),m=a.shouldForwardProp||l.shouldForwardProp,n=ah(b,k,g)||ag,[o,p]=function(a,b,c){let d=Object.assign(Object.assign({},b),{className:void 0,theme:c}),e=null,f=a.length>1;for(let b=0;b<a.length;b++){let c=a[b],g=aE(c)?c(f?Object.assign({},d):d):c;for(let a in g)"className"===a?d.className=aH(d.className,g[a]):"style"===a?d.style=Object.assign(Object.assign({},d.style),g[a]):void 0===g[a]?a in d&&(void 0!==d[a]&&(e||(e=[])).push(a),d[a]=void 0):d[a]=g[a]}return"className"in b&&"string"==typeof b.className&&(d.className=aH(d.className,b.className)),[d,e]}(d,b,n),q=e.generateAndInjectStyles(o,l.styleSheet,l.stylis),r=o.as||j,s=aq(r),t=function(a,b,c,d,e,f){let g={};for(let h in a)"$"===h[0]||"as"===h||"theme"===h&&a.theme===c||("forwardedAs"===h?void 0!==a.forwardedAs&&(g.as=a.forwardedAs):void 0===a[h]?"className"===h||e||null!==f&&-1!==f.indexOf(h)||d&&!d(h,b)||(g[h]=void 0):d&&!d(h,b)||(g[h]=a[h]));return g}(o,r,n,m,s,p),u=aH(h,i);return q&&(u+=" "+q),o.className&&(u+=" "+o.className),t[s&&r.includes("-")?"class":"className"]=u,c&&(t.ref=c),(0,f.createElement)(r,t)}(s,a,b)}r.displayName=m;let s=f.default.forwardRef(r);return s.attrs=o,s.componentStyle=q,s.displayName=m,s.shouldForwardProp=p,s.foldedComponentIds=i?aH(a.foldedComponentIds,a.styledComponentId):"",s.styledComponentId=n,s.target=i?a.target:a,Object.defineProperty(s,"defaultProps",{get(){return this._foldedDefaultProps},set(b){this._foldedDefaultProps=i?function(a,...b){for(let c of b)!function a(b,c,d=!1){if(!d&&!aJ(b)&&!Array.isArray(b))return c;if(Array.isArray(c))for(let d=0;d<c.length;d++)b[d]=a(b[d],c[d]);else if(aJ(c))for(let d in c)b[d]=a(b[d],c[d]);return b}(a,c,!0);return a}({},a.defaultProps,b):b}}),aK(s,()=>`.${s.styledComponentId}`),j&&function a(b,c,d){if("string"!=typeof c){let e=aC(c);e&&e!==aD&&a(b,e,d);let f=az(c).concat(aA(c)),g=ax(b),h=ax(c);for(let a=0;a<f.length;++a){let e=f[a];if(!(e in au||d&&d[e]||h&&e in h||g&&e in g)){let a=aB(c,e);try{ay(b,e,a)}catch(a){}}}}return b}(s,a,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),s}var bm=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function bn(a,b){let c=[a[0]];for(let d=0,e=b.length;d<e;d+=1)c.push(b[d],a[d+1]);return c}let bo=a=>(a_.add(a),a);function bp(a,...b){return aE(a)||aJ(a)?bo(a7(bn(af,[a,...b]))):0===b.length&&1===a.length&&"string"==typeof a[0]?a7(a):bo(a7(bn(a,b)))}let bq=a=>(function a(b,c,d=ag){if(!c)throw Q(1,c);let e=(a,...e)=>b(c,d,bp(a,...e));return e.attrs=e=>a(b,c,Object.assign(Object.assign({},d),{attrs:Array.prototype.concat(d.attrs,e).filter(Boolean)})),e.withConfig=e=>a(b,c,Object.assign(Object.assign({},d),e)),e})(bl,a);bm.forEach(a=>{bq[a]=bq(a)});let br=new WeakMap;class bs{constructor(a,b){this.rules=a,this.componentId=b,this.isStatic=function(a){for(let b=0;b<a.length;b+=1)if(aE(a[b]))return!1;return!0}(a),a$.registerId(this.componentId)}removeStyles(a,b){var c,d;let e,f;d=this.componentId,f=null==(e=br.get(b))?void 0:e.get(d),void 0!==e&&void 0!==f&&(f.delete(a),0===f.size&&e.delete(d)),this.rebuildGroup(b,null==(c=br.get(b))?void 0:c.get(this.componentId))}renderStyles(a,b,c,d){let e=this.componentId;if(this.isStatic){if(c.hasNameForId(e,e+a)){var f,g;void 0===(null==(g=null==(f=br.get(c))?void 0:f.get(e))?void 0:g.get(a))&&this.computeRules(a,b,c,d)}else{let f=this.computeRules(a,b,c,d);c.insertRules(e,f.name,f.rules)}return}let h=this.buildEntry(a,b,c,d),i=this.entriesFor(c),j=i.get(a);if(i.set(a,h),c.server&&!j)c.insertRules(e,h.name,h.rules);else{if(!c.server&&j){let a=j.rules,b=h.rules;if(a.length===b.length){let c=!0;for(let d=0;d<a.length;d++)if(a[d]!==b[d]){c=!1;break}if(c)return}}this.rebuildGroup(c,i)}}buildEntry(a,b,c,d){let e=aI(a7(this.rules,b,c,d));return{name:this.componentId+a,rules:d(e,"")}}computeRules(a,b,c,d){let e=this.buildEntry(a,b,c,d);return this.entriesFor(c).set(a,e),e}entriesFor(a){let b=br.get(a);void 0===b&&(b=new Map,br.set(a,b));let c=b.get(this.componentId);return void 0===c&&(c=new Map,b.set(this.componentId,c)),c}rebuildGroup(a,b){if(a.clearRules(this.componentId),void 0!==b)for(let c of b.values())a.insertRules(this.componentId,c.name,c.rules)}}class bt{constructor(a,b){this[d]=!0,this.inject=(a,b=bf)=>{let c=this.getName(b);if(!a.hasNameForId(this.id,c)){let d=b(this.rules,c,"@keyframes");a.insertRules(this.id,c,d)}},this.name=a,this.id=Z+a,this.rules=b,ac(this.id),aK(this,()=>{throw Q(12,String(this.name))})}getName(a=bf){return a.hash?this.name+an(a.hash>>>0):this.name}}d=a2,a.s(["J",0,function(a){let b=f.default.useContext(bj),c=f.default.useMemo(()=>(function(a,b){if(!a)throw Q(14);if(aE(a))return a(b);if(Array.isArray(a)||"object"!=typeof a)throw Q(8);return b?Object.assign(Object.assign({},b),a):a})(a.theme,b),[a.theme,b]);return a.children?f.default.createElement(bj.Provider,{value:c},a.children):null},"Q",0,function(a,...b){let c=bp(a,...b),d=`sc-global-${ap(JSON.stringify(c))}`,e=new bs(c,d),g=a=>{let b,c=bh(),g=f.default.useContext(bj);{let a=f.default.useRef(null);null!==a.current&&a.current.sheet===c.styleSheet||(a.current={instance:c.styleSheet.allocateGSInstance(d),sheet:c.styleSheet}),b=a.current.instance}return c.styleSheet.server&&h(b,a,c.styleSheet,g,c.stylis),f.default.useLayoutEffect(()=>{c.styleSheet.server||h(b,a,c.styleSheet,g,c.stylis)},e.isStatic?[b,c.styleSheet,e]:[b,a,c.styleSheet,g,c.stylis,e]),f.default.useLayoutEffect(()=>()=>{c.styleSheet.server||e.removeStyles(b,c.styleSheet)},[b,c.styleSheet,e]),null};function h(a,b,c,d,f){if(e.isStatic)e.renderStyles(a,$,c,f);else{let h=Object.assign(Object.assign({},b),{theme:ah(b,d,g.defaultProps)});e.renderStyles(a,h,c,f)}}return f.default.memo(g)},"R",0,class{constructor({nonce:a}={}){this._emitSheetCSS=()=>{let a=this.instance.toString();if(!a)return"";let b=this.instance.options.nonce||aU();return`<style ${aI([b&&`nonce="${b}"`,`${R}="true"`,`${T}="${U}"`].filter(Boolean)," ")}>${a}</style>`},this.getStyleTags=()=>{if(this.sealed)throw Q(2);return this._emitSheetCSS()},this.getStyleElement=()=>{if(this.sealed)throw Q(2);let a=this.instance.toString();if(!a)return[];let b={[R]:"",[T]:U,dangerouslySetInnerHTML:{__html:a}},c=this.instance.options.nonce||aU();return c&&(b.nonce=c),[f.default.createElement("style",Object.assign({},b,{key:"sc-0-0"}))]},this.seal=()=>{this.sealed=!0},this.instance=new a$({isServer:!0,nonce:a}),this.sealed=!1}collectStyles(a){if(this.sealed)throw Q(2);return f.default.createElement(bi,{sheet:this.instance},a)}interleaveWithNodeStream(a){throw Q(3)}},"U",0,bq,"m",0,bp,"q",0,function(a,...b){let c=aI(bp(a,...b));return new bt(ap(c),c)}],97053)},14595,(a,b,c)=>{var d=a.r(71645),e="function"==typeof Object.is?Object.is:function(a,b){return a===b&&(0!==a||1/a==1/b)||a!=a&&b!=b},f=d.useSyncExternalStore,g=d.useRef,h=d.useEffect,i=d.useMemo,j=d.useDebugValue;c.useSyncExternalStoreWithSelector=function(a,b,c,d,k){var l=g(null);if(null===l.current){var m={hasValue:!1,value:null};l.current=m}else m=l.current;var n=f(a,(l=i(function(){function a(a){if(!h){if(h=!0,f=a,a=d(a),void 0!==k&&m.hasValue){var b=m.value;if(k(b,a))return g=b}return g=a}if(b=g,e(f,a))return b;var c=d(a);return void 0!==k&&k(b,c)?(f=a,b):(f=a,g=c)}var f,g,h=!1,i=void 0===c?null:c;return[function(){return a(b())},null===i?void 0:function(){return a(i())}]},[b,c,d,k]))[0],l[1]);return h(function(){m.hasValue=!0,m.value=n},[n]),j(n),n}},13027,(a,b,c)=>{b.exports=a.r(14595)},97615,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(75809),e=a.i(43174);let f=(0,c.createContext)(null);a.s(["J",0,function(){let a=(0,c.useContext)(f);if(!a)throw Error("useStopwatchTicker must be used within StopwatchTickerProvider");return a},"W",0,function({children:a}){let g=(0,e.g)(a=>a.stopwatch),[h,i]=(0,c.useState)(Date.now),j=(0,c.useRef)(null),k=(0,c.useCallback)(()=>{i(Date.now())},[]);(0,c.useEffect)(()=>{if(!g.running)return;let a=()=>{i(Date.now()),j.current=requestAnimationFrame(a)};j.current=requestAnimationFrame(a);let b=()=>{document.hidden||i(Date.now())};return document.addEventListener("visibilitychange",b),()=>{null!==j.current&&(cancelAnimationFrame(j.current),j.current=null),document.removeEventListener("visibilitychange",b)}},[g.running,g.startedAt,g.accumulated]);let l=(0,c.useMemo)(()=>{let a=(0,d._)(g,h),b=(0,d.O)(a,g.laps),c=g.paused&&!g.running,e=!g.running&&!g.paused&&0===a&&0===g.laps.length,f=!e,i=g.laps.length>0,j=(0,d.N)(g.sessionMinutes,g.laps.length),l=a-j,m=(0,d.F)(l/6e4),n=f&&j>0?Math.min(100,a/j*100):0;return{totalMs:a,currentLapMs:b,isIdle:e,isPaused:c,hasStarted:f,hasLaps:i,canLap:!e&&b>0,sessionProgressPercent:n,sessionDiffMinutes:m,isOvertime:f&&m>0,syncNow:k}},[g,h,k]);return(0,b.jsx)(f.Provider,{value:l,children:a})}])},43174,19227,8426,1088,a=>{var b=a.i(64645),c=a.i(55487),d=a.i(22806),e=a.i(26486),f=a.i(75809);function g(a){let b=new Set;return a.slice().reverse().filter(a=>{let c=a.parts.every(a=>!b.has(a));return a.parts.forEach(a=>b.add(a)),c})}function h(a){let b=new Set(a.laps.map(a=>a.id));for(let c of a.history)for(let a of c.parts)b.add(a);a.order=a.order.filter(a=>b.has(a))}function i(a,b){let c=new Set;a.history=a.history.slice().reverse().filter(a=>!(b(a)||a.parts.some(a=>c.has(a)))||(a.parts.forEach(a=>c.add(a)),!1)).reverse(),h(a)}function j(a,b){let c=(0,f.O)((0,f._)(a,b),a.laps),d=new Set(a.laps.map(a=>a.id)),e=new Set(a.order.filter(a=>!d.has(a)));for(let b of a.history)"split"!==b.edit.kind&&e.delete(b.edit.source);i(a,a=>a.parts.some(a=>e.has(a))||"delete"===a.edit.kind&&a.before[0].time>c)}function k(a,{edit:b,id:c}){if(!a.paused||a.running)return;let d=(0,e.$)(a.laps,b);if(!d)return;let f=[b.source];"merge"===b.kind&&f.push(b.target),"split"===b.kind&&(f.push(b.second),a.order.splice(a.order.indexOf(b.source)+1,0,b.second));let g=a.laps.filter(a=>f.includes(a.id));a.history.push({id:c,edit:b,before:g,parts:f,number:a.laps.findIndex(a=>a.id===b.source)+1}),a.laps=d}function l(a,b,c){j(a,c);let d=g(a.history).find(a=>a.id===b);if(!d)return;let f=new Map(a.laps.map(a=>[a.id,a]));d.parts.forEach(a=>f.delete(a)),d.before.forEach(a=>f.set(a.id,a)),a.laps=(0,e.A)(a.order.flatMap(a=>f.get(a)??[])),a.history=a.history.filter(a=>a.id!==b),h(a),j(a,c)}a.s(["B",0,j,"E",0,k,"H",0,i,"e",0,l,"p",0,g],19227);let m={history:[],order:[],startedAt:null,accumulated:0,startOffsetMs:0,running:!1,paused:!1,laps:[],sessionMinutes:a.i(29881).e,adjustInput:"1"};function n(a,b,c){let d=Math.max(0,Math.round(b));for(a.running?(a.startedAt=c-d,a.accumulated=0):a.accumulated=d;a.laps.length>0&&a.laps[a.laps.length-1].total>d;)a.laps.pop();j(a,c)}let o=(0,b.W)({name:"stopwatch",initialState:m,reducers:{hydrateStopwatch:(a,b)=>({...a,...b.payload,history:[],order:b.payload.laps.map(a=>a.id)}),toggleStartPause(a,b){let{nowTs:c}=b.payload;if(a.running)a.accumulated=(0,f._)(a,c),a.startedAt=null,a.running=!1,a.paused=!0;else if(a.paused)a.startedAt=c-a.accumulated,a.accumulated=0,a.running=!0,a.paused=!1;else{a.laps=[],a.history=[],a.order=[],a.startOffsetMs=0;let b=a.accumulated;a.startedAt=c-b,a.accumulated=0,a.running=!0,a.paused=!1}},recordLap:{prepare:({nowTs:a})=>({payload:{nowTs:a,id:(0,b.u)()}}),reducer(a,b){if(!a.running&&!a.paused)return;let c=(0,f._)(a,b.payload.nowTs),d=c-(a.laps.length>0?a.laps[a.laps.length-1].total:0);d<=0||(i(a,a=>"delete"===a.edit.kind),a.order.push(b.payload.id),a.laps.push({id:b.payload.id,time:d,total:c}))}},changeLaps:{prepare:a=>({payload:{edit:a,id:(0,b.u)()}}),reducer(a,b){k(a,b.payload)}},restoreLaps(a,b){l(a,b.payload.id,b.payload.now)},expireChange(a,b){i(a,a=>a.id===b.payload)},resetStopwatch(a){if(a.running)return;let b=a.sessionMinutes,c=a.adjustInput;Object.assign(a,{...m,sessionMinutes:b,adjustInput:c})},setAdjustInput(a,b){a.adjustInput=b.payload.replace(/[^0-9]/g,"")},nudgeElapsed(a,b){let{deltaMinutes:c,nowTs:d}=b.payload,e=(0,f._)(a,d),g=6e4*Math.abs(c);n(a,e+(c>=0?1:-1)*g,d)},roundElapsed(a,b){let{direction:c,nowTs:d}=b.payload,e=(0,f._)(a,d)/6e4;n(a,6e4*("up"===c?Math.ceil(e):Math.floor(e)),d)},setSessionMinutes(a,b){b.payload>0&&(a.sessionMinutes=b.payload)}}}),{changeLaps:p,restoreLaps:q,expireChange:r,hydrateStopwatch:s,toggleStartPause:t,recordLap:u,resetStopwatch:v,setAdjustInput:w,nudgeElapsed:x,roundElapsed:y,setSessionMinutes:z}=o.actions,A=o.reducer;a.s(["D",0,q,"I",0,y,"Q",0,t,"U",0,A,"X",0,s,"Z",0,u,"c",0,r,"m",0,p,"q",0,x,"s",0,z,"t",0,w,"x",0,v],8426);let B=(0,b.W)({name:"ui",initialState:{activeTheme:"default",isSessionModalOpen:!1,isThemeModalOpen:!1,toast:null},reducers:{setTheme(a,b){a.activeTheme=b.payload},openSessionModal(a){a.isSessionModalOpen=!0},closeSessionModal(a){a.isSessionModalOpen=!1},openThemeModal(a){a.isThemeModalOpen=!0},closeThemeModal(a){a.isThemeModalOpen=!1},closeAllModals(a){a.isSessionModalOpen=!1,a.isThemeModalOpen=!1},showToast(a,b){a.toast=b.payload},hideToast(a,b){a.toast?.id===b.payload&&(a.toast=null)}}}),{setTheme:C,openSessionModal:D,closeSessionModal:E,openThemeModal:F,closeThemeModal:G,closeAllModals:H,showToast:I,hideToast:J}=B.actions,K=B.reducer;a.s(["K",0,D,"M",0,G,"U",0,K,"Z",0,C,"_",0,I,"d",0,J,"e",0,F,"k",0,H,"n",0,E],1088);let L=(0,b.j)(),M=L.startListening.withTypes();M({matcher:(0,b.o)(t,u,v,p,q,x,y,z),effect:(a,b)=>{let{stopwatch:c}=b.getState();d.f.saveState(c)}}),M({actionCreator:C,effect:a=>{d.f.saveTheme(a.payload)}});let N=(0,b.I)({reducer:{stopwatch:A,ui:K},middleware:a=>a().prepend(L.middleware)}),O=c.H;a.s(["e",0,N,"g",0,O,"t",0,()=>(0,c.p)()],43174)},35923,a=>{var b=a.i(64645),c=a.i(22806),d=a.i(75809),e=a.i(8426),f=a.i(1088);let g=(0,b.t)("ui/triggerToast",async(a,{dispatch:b})=>{let c=Date.now();b((0,f._)({message:a,id:c})),await new Promise(a=>setTimeout(a,1800)),b((0,f.d)(c))}),h=(0,b.t)("stopwatch/hydrateFromStorage",async(a,{dispatch:b})=>{let d=c.f.loadState(),g=c.f.loadTheme();b((0,e.X)(d)),b((0,f.Z)(g))}),i=(0,b.t)("stopwatch/copyExportJson",async(a,{getState:b,dispatch:c})=>{let{stopwatch:e}=b(),f=JSON.stringify(function(a,b=Date.now()){let c=(0,d._)(a,b),e=a.laps.map((a,b)=>({index:b+1,lapMs:a.time,lapFormatted:(0,d.P)(a.time),totalMs:a.total,totalFormatted:(0,d.P)(a.total,!0),current:!1})),f=Math.max(0,c-(a.laps.length>0?a.laps[a.laps.length-1].total:0));(f>0||0===a.laps.length)&&e.push({index:e.length+1,lapMs:f,lapFormatted:(0,d.P)(f),totalMs:c,totalFormatted:(0,d.P)(c,!0),current:!0});let{bestIndex:g,worstIndex:h}=(0,d.$)(a.laps),i=(0,d.N)(a.sessionMinutes,a.laps.length),j=c-i,k=(0,d.F)(j/6e4),l=b-c;return{checkKey:"episode_chooser",generatedAt:new Date(b).toISOString(),startUnixMs:l,startIso:new Date(l).toISOString(),startOffsetMs:a.startOffsetMs,startOffsetFormatted:(0,d.P)(a.startOffsetMs,!0),totalMs:c,totalFormatted:(0,d.P)(c,!0),running:a.running,paused:a.paused,state:a.running?"running":a.paused?"paused":"idle",sessionMinutes:a.sessionMinutes,sessionSlots:a.laps.length+1,sessionMs:i,sessionFormatted:(0,d.P)(i,!0),sessionRemainingMs:j,sessionRemainingMinutes:k,sessionRemainingFormatted:0===k?"0 мин":k>0?`+${k} мин`:`${k} мин`,lapCount:e.length,committedLapCount:a.laps.length,currentLapMs:f,currentLapFormatted:(0,d.P)(f),bestLapIndex:g>=0?g+1:null,worstLapIndex:h>=0?h+1:null,laps:e}}(e,Date.now()),null,2),h=!1;try{navigator.clipboard?.writeText&&(await navigator.clipboard.writeText(f),h=!0)}catch{}if(!h)try{let a=document.createElement("textarea");a.value=f,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select(),document.execCommand("copy"),document.body.removeChild(a),h=!0}catch{h=!1}c(g(h?"JSON скопирован":"Не удалось скопировать"))});a.s(["N",0,h,"e",0,i,"x",0,g],35923)},91533,a=>{var b=a.i(97053);let c=b.m`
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
`,d="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cg fill='none' stroke-width='1'%3E%3Cpath d='M0 60H120M60 0V120' stroke='%2300f0ff' stroke-opacity='0.04'/%3E%3Cpath d='M0 20H32L48 36H84L100 20H120' stroke='%23fcee0a' stroke-opacity='0.14'/%3E%3Ccircle cx='32' cy='20' r='2.5' fill='%2307080c' stroke='%23fcee0a' stroke-opacity='0.3'/%3E%3Ccircle cx='84' cy='36' r='2.5' fill='%2307080c' stroke='%23fcee0a' stroke-opacity='0.3'/%3E%3Cpath d='M0 92H24L44 72H76L92 88H120' stroke='%2300f0ff' stroke-opacity='0.16'/%3E%3Ccircle cx='44' cy='72' r='3' fill='%2307080c' stroke='%2300f0ff' stroke-opacity='0.34'/%3E%3Ccircle cx='92' cy='88' r='2' fill='%2300f0ff' stroke-opacity='0.32'/%3E%3Cpath d='M18 0V45L30 57V120' stroke='%2300f0ff' stroke-opacity='0.09'/%3E%3Cpath d='M104 0V52L88 68V120' stroke='%23fcee0a' stroke-opacity='0.09'/%3E%3Crect x='54' y='48' width='12' height='12' stroke='%23fcee0a' stroke-opacity='0.16'/%3E%3Ccircle cx='60' cy='54' r='2' fill='%2300f0ff' stroke-opacity='0.28'/%3E%3C/g%3E%3C/svg%3E\")",e=a=>b.m`
  clip-path: polygon(
    ${a}px 0,
    100% 0,
    100% calc(100% - ${a}px),
    calc(100% - ${a}px) 100%,
    0 100%,
    0 ${a}px
  );
`,f={bodyBase:b.m`
    background-color: #07080c;
    background-image:
      radial-gradient(
        circle at 50% 0%,
        rgba(0, 240, 255, 0.08) 0%,
        transparent 55%
      ),
      radial-gradient(
        circle at 85% 90%,
        rgba(252, 238, 10, 0.06) 0%,
        transparent 45%
      ),
      ${d};
    background-size:
      100% 100%,
      100% 100%,
      120px 120px;
    color: #f4f6f8;
  `,bodyBefore:b.m`
    content: "";
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 9998;
    background:
      repeating-linear-gradient(
        0deg,
        rgba(0, 240, 255, 0.025) 0px,
        rgba(0, 240, 255, 0.025) 1px,
        transparent 1px,
        transparent 3px
      ),
      radial-gradient(
        circle at center,
        transparent 62%,
        rgba(0, 0, 0, 0.55) 100%
      );
  `,bodyAfter:b.m`
    content: "SYS.HUD // NC-2077 // PCB_BUS:ONLINE";
    position: fixed;
    inset: 8px;
    pointer-events: none;
    z-index: 9999;
    font-family: ui-monospace, "Cascadia Code", "JetBrains Mono", monospace;
    font-size: 9px;
    letter-spacing: 0.16em;
    color: rgba(0, 240, 255, 0.42);
    text-shadow: 0 0 6px rgba(0, 240, 255, 0.35);
    display: flex;
    align-items: flex-end;
    justify-content: flex-end;
    padding: 4px 8px;
    background:
      linear-gradient(to right, #fcee0a 14px, transparent 14px) 0 0 / 24px 2px
        no-repeat,
      linear-gradient(to bottom, #fcee0a 14px, transparent 14px) 0 0 / 2px 24px
        no-repeat,
      linear-gradient(to left, #00f0ff 14px, transparent 14px) 100% 0 / 24px 2px
        no-repeat,
      linear-gradient(to bottom, #00f0ff 14px, transparent 14px) 100% 0 / 2px
        24px no-repeat,
      linear-gradient(to right, #00f0ff 14px, transparent 14px) 0 100% / 24px
        2px no-repeat,
      linear-gradient(to top, #00f0ff 14px, transparent 14px) 0 100% / 2px 24px
        no-repeat,
      linear-gradient(to left, #fcee0a 14px, transparent 14px) 100% 100% / 24px
        2px no-repeat,
      linear-gradient(to top, #fcee0a 14px, transparent 14px) 100% 100% / 2px
        24px no-repeat;
  `,lapLabel:b.m`
    color: #fcee0a;
    text-shadow: 0 0 10px rgba(252, 238, 10, 0.35);
  `,lapTime:b.m`
    position: relative;
    color: #f4f6f8;
    text-shadow:
      0 0 14px rgba(0, 240, 255, 0.55),
      0 0 32px rgba(0, 240, 255, 0.2);
    &::after {
      content: "";
      position: absolute;
      left: 8%;
      right: 8%;
      bottom: -6px;
      height: 4px;
      pointer-events: none;
      background:
        radial-gradient(circle at 4px 2px, #fcee0a 2px, transparent 2.5px),
        radial-gradient(
          circle at calc(100% - 4px) 2px,
          #00f0ff 2px,
          transparent 2.5px
        ),
        linear-gradient(90deg, #fcee0a 0%, #00f0ff 50%, #fcee0a 100%);
      background-size:
        100% 4px,
        100% 4px,
        calc(100% - 14px) 1px;
      background-position: center;
      background-repeat: no-repeat;
      opacity: 0.75;
    }
  `,lapTimePaused:b.m`
    color: #79899e;
    text-shadow: 0 0 8px rgba(252, 238, 10, 0.22);
    &::after {
      opacity: 0.3;
      filter: grayscale(0.6);
    }
  `,totalTime:b.m`
    color: #00f0ff;
    letter-spacing: 0.08em;
    text-shadow: 0 0 8px rgba(0, 240, 255, 0.3);
  `,sessionChip:b.m`
    background-color: #0d1017;
    background-image:
      linear-gradient(
        90deg,
        rgba(252, 238, 10, 0.06) 0%,
        transparent 30%,
        rgba(0, 240, 255, 0.06) 100%
      ),
      ${d};
    background-size:
      100% 100%,
      90px 90px;
    border-color: rgba(0, 240, 255, 0.35);
    color: #79899e;
    ${e(10)}
    box-shadow: inset 0 0 14px rgba(0, 240, 255, 0.08), 0 4px 16px rgba(0, 0, 0, 0.55);
  `,sessionChipProgress:b.m`
    background: linear-gradient(
      90deg,
      rgba(252, 238, 10, 0.38),
      rgba(0, 240, 255, 0.45)
    );
    box-shadow: 0 0 14px rgba(0, 240, 255, 0.3);
  `,sessionChipOvertimeProgress:b.m`
    background: linear-gradient(
      90deg,
      rgba(255, 0, 60, 0.5),
      rgba(252, 238, 10, 0.35)
    );
    box-shadow: 0 0 16px rgba(255, 0, 60, 0.4);
  `,sessionChipOverlay:b.m`
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: 28px;
    height: 100%;
    pointer-events: none;
    background:
      linear-gradient(135deg, transparent 50%, rgba(252, 238, 10, 0.55) 50%)
        100% 100% / 10px 10px no-repeat,
      radial-gradient(circle, #00f0ff 1.5px, transparent 2px) calc(100% - 6px)
        6px / 6px 6px no-repeat;
  `,sessionChipValue:b.m`
    color: #fcee0a;
    text-shadow: 0 0 8px rgba(252, 238, 10, 0.35);
    &[data-overtime="true"] {
      color: #ff003c;
      text-shadow: 0 0 10px rgba(255, 0, 60, 0.4);
    }
  `,toast:b.m`
    background: #fcee0a;
    color: #07080c;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    border-left: 4px solid #00f0ff;
    clip-path: polygon(
      0 0,
      100% 0,
      100% calc(100% - 8px),
      calc(100% - 8px) 100%,
      0 100%
    );
    box-shadow:
      0 0 20px rgba(252, 238, 10, 0.35),
      -4px 0 12px rgba(0, 240, 255, 0.35);
  `},g={iconButton:b.m`
    position: relative;
    background: linear-gradient(135deg, #161d2b 0%, #0d111a 100%);
    border-color: rgba(0, 240, 255, 0.35);
    color: #00f0ff;
    ${e(7)}
    box-shadow: inset 0 0 10px rgba(0, 240, 255, 0.08);
    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 9px;
      height: 9px;
      background: linear-gradient(135deg, #fcee0a 50%, transparent 50%);
      pointer-events: none;
    }
    &::after {
      content: "";
      position: absolute;
      bottom: 2px;
      right: 6px;
      width: 6px;
      height: 2px;
      background: #00f0ff;
      box-shadow: 0 0 6px #00f0ff;
      pointer-events: none;
    }
    &:active {
      background: rgba(252, 238, 10, 0.16);
      border-color: #fcee0a;
      color: #fcee0a;
      box-shadow: 0 0 14px rgba(252, 238, 10, 0.35);
    }
  `,adjButton:b.m`
    position: relative;
    background: linear-gradient(180deg, #161d2c 0%, #0d111a 100%);
    border-color: rgba(252, 238, 10, 0.4);
    color: #fcee0a;
    ${e(6)}
    &::after {
      content: "";
      position: absolute;
      bottom: 0;
      left: 20%;
      right: 20%;
      height: 2px;
      background: #00f0ff;
      opacity: 0.7;
    }
    &:active {
      background: #fcee0a;
      color: #07080c;
      box-shadow: 0 0 14px rgba(252, 238, 10, 0.35);
    }
  `,adjInput:b.m`
    background: #06080c;
    border-color: rgba(0, 240, 255, 0.35);
    color: #00f0ff;
    text-shadow: 0 0 6px rgba(0, 240, 255, 0.3);
    ${e(5)}
    &:focus {
      border-color: #fcee0a;
      color: #fcee0a;
      box-shadow: 0 0 12px rgba(252, 238, 10, 0.35);
    }
  `,roundButton:b.m`
    position: relative;
    background: linear-gradient(145deg, #161d2c 0%, #0c1018 100%);
    color: #00f0ff;
    border: 1px solid rgba(0, 240, 255, 0.45);
    clip-path: polygon(
      14px 0,
      calc(100% - 14px) 0,
      100% 14px,
      100% calc(100% - 14px),
      calc(100% - 14px) 100%,
      14px 100%,
      0 calc(100% - 14px),
      0 14px
    );
    box-shadow:
      inset 0 0 14px rgba(0, 240, 255, 0.12),
      0 0 14px rgba(0, 240, 255, 0.14);
    &::before {
      content: "";
      position: absolute;
      inset: 4px;
      border: 1px solid rgba(0, 240, 255, 0.22);
      clip-path: polygon(
        11px 0,
        calc(100% - 11px) 0,
        100% 11px,
        100% calc(100% - 11px),
        calc(100% - 11px) 100%,
        11px 100%,
        0 calc(100% - 11px),
        0 11px
      );
    }
    &::after {
      content: "";
      position: absolute;
      bottom: 3px;
      left: 50%;
      transform: translateX(-50%);
      width: 22px;
      height: 2px;
      background: #00f0ff;
      box-shadow: 0 0 6px #00f0ff;
    }
  `,roundButtonPrimary:b.m`
    background: linear-gradient(145deg, #fcee0a 0%, #e5d200 100%);
    color: #07080c;
    border-color: #ffffff;
    box-shadow:
      0 0 22px rgba(252, 238, 10, 0.35),
      inset 0 0 10px rgba(255, 255, 255, 0.45);
    &::before {
      border-color: rgba(7, 8, 12, 0.35);
    }
    &::after {
      background: #07080c;
      box-shadow: none;
    }
    &:active:not(:disabled) {
      background: #00f0ff;
      color: #07080c;
      box-shadow: 0 0 26px rgba(0, 240, 255, 0.35);
    }
  `,roundButtonDanger:b.m`
    color: #ff003c;
    background: rgba(255, 0, 60, 0.08);
    border-color: rgba(255, 0, 60, 0.55);
    box-shadow: inset 0 0 12px rgba(255, 0, 60, 0.14);
    &::before {
      border-color: rgba(255, 0, 60, 0.25);
    }
    &::after {
      background: #ff003c;
      box-shadow: 0 0 6px #ff003c;
    }
    &:active:not(:disabled) {
      background: rgba(255, 0, 60, 0.24);
      box-shadow: 0 0 18px rgba(255, 0, 60, 0.4);
    }
  `},h={lapsScrollbar:b.m`
    scrollbar-color: #00f0ff rgba(13, 16, 23, 0.8);
    &::-webkit-scrollbar-thumb {
      background: linear-gradient(180deg, #fcee0a, #00f0ff);
      border-radius: 0;
    }
  `,lapRow:b.m`
    position: relative;
    border-bottom: 1px solid rgba(0, 240, 255, 0.14);
    background: linear-gradient(
      90deg,
      rgba(0, 240, 255, 0.03) 0%,
      transparent 65%
    );
    padding-left: 14px;
    &::before {
      content: "";
      position: absolute;
      left: 2px;
      top: 50%;
      transform: translateY(-50%);
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #07080c;
      border: 1.5px solid #00f0ff;
      box-shadow: 0 0 6px rgba(0, 240, 255, 0.35);
    }
    &::after {
      content: "";
      position: absolute;
      right: 4px;
      bottom: -1px;
      width: 48px;
      height: 5px;
      background:
        linear-gradient(
            135deg,
            transparent 4px,
            #fcee0a 4px,
            #fcee0a 5px,
            transparent 5px
          )
          0 0 / 8px 5px no-repeat,
        linear-gradient(90deg, #fcee0a, #00f0ff) 7px 0 / 36px 1px no-repeat,
        radial-gradient(circle, #00f0ff 1.8px, transparent 2.2px) 100% 0 / 5px
          5px no-repeat;
      opacity: 0.7;
    }
  `,lapRowBest:b.m`
    background: linear-gradient(
      90deg,
      rgba(0, 240, 255, 0.12) 0%,
      transparent 80%
    );
    &::before {
      background: #00f0ff;
      border-color: #ffffff;
      box-shadow: 0 0 10px #00f0ff;
    }
    .lapval {
      color: #00f0ff;
      text-shadow: 0 0 10px rgba(0, 240, 255, 0.35);
    }
  `,lapRowWorst:b.m`
    background: linear-gradient(
      90deg,
      rgba(255, 0, 60, 0.12) 0%,
      transparent 80%
    );
    &::before {
      background: #ff003c;
      border-color: #fcee0a;
      box-shadow: 0 0 10px rgba(255, 0, 60, 0.4);
    }
    .lapval {
      color: #ff003c;
      text-shadow: 0 0 10px rgba(255, 0, 60, 0.4);
    }
  `,emptyLaps:b.m`
    color: rgba(0, 240, 255, 0.45);
    &::before {
      content: "[ NO_TELEMETRY_DATA ]";
      display: block;
      font-size: 0.78em;
      color: #fcee0a;
      opacity: 0.75;
      margin-bottom: 4px;
    }
    &::after {
      content: "";
      display: block;
      width: 90px;
      height: 2px;
      margin: 8px auto 0;
      background: linear-gradient(
        90deg,
        transparent,
        #00f0ff,
        #fcee0a,
        transparent
      );
    }
  `},i={modalBackdrop:b.m`
    background: rgba(4, 6, 10, 0.82);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
  `,modalContainer:b.m`
    position: relative;
    background-color: #0d1017;
    background-image:
      linear-gradient(180deg, rgba(0, 240, 255, 0.07) 0%, transparent 40%),
      ${d};
    background-size:
      100% 100%,
      100px 100px;
    border-color: #00f0ff;
    ${e(14)}
    box-shadow: 0 0 30px rgba(0, 240, 255, 0.2), inset 0 0 20px rgba(0, 240, 255, 0.06);
    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: 14px;
      right: 0;
      height: 3px;
      background: linear-gradient(
        90deg,
        #fcee0a 0%,
        #fcee0a 45%,
        #00f0ff 45%,
        #00f0ff 100%
      );
    }
    &::after {
      content: "SYS_CFG // v2.077";
      position: absolute;
      bottom: 4px;
      right: 16px;
      font-family: ui-monospace, monospace;
      font-size: 8px;
      letter-spacing: 0.14em;
      color: rgba(252, 238, 10, 0.5);
    }
  `,modalInput:b.m`
    background: #06080c;
    border-color: rgba(0, 240, 255, 0.4);
    color: #00f0ff;
    ${e(6)}
    &:focus {
      border-color: #fcee0a;
      color: #fcee0a;
      box-shadow: 0 0 12px rgba(252, 238, 10, 0.35);
    }
  `,modalCancelBtn:b.m`
    background: #131824;
    color: #f4f6f8;
    border-color: rgba(0, 240, 255, 0.35);
    ${e(6)}
  `,modalSaveBtn:b.m`
    background: #fcee0a;
    color: #07080c;
    font-weight: 800;
    text-transform: uppercase;
    ${e(6)}
    box-shadow: 0 0 14px rgba(252, 238, 10, 0.35);
  `,themeOption:b.m`
    position: relative;
    background-color: #131824;
    background-image: ${d};
    background-size: 90px 90px;
    border-color: rgba(0, 240, 255, 0.25);
    color: #f4f6f8;
    ${e(8)}
    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 8px;
      bottom: 0;
      width: 3px;
      background: rgba(0, 240, 255, 0.35);
    }
    &::after {
      content: "";
      position: absolute;
      right: 0;
      bottom: 0;
      width: 10px;
      height: 10px;
      background: linear-gradient(
        135deg,
        transparent 50%,
        rgba(252, 238, 10, 0.45) 50%
      );
    }
  `,themeOptionActive:b.m`
    border-color: #fcee0a;
    background-color: rgba(252, 238, 10, 0.08);
    box-shadow:
      inset 0 0 16px rgba(252, 238, 10, 0.14),
      0 0 14px rgba(252, 238, 10, 0.2);
    &::before {
      background: #fcee0a;
      box-shadow: 0 0 8px #fcee0a;
    }
    &::after {
      background: linear-gradient(135deg, transparent 50%, #00f0ff 50%);
    }
  `,themeSwatch:b.m`
    border: 1px solid #00f0ff;
    box-shadow: 0 0 8px rgba(0, 240, 255, 0.35);
  `},j={meta:{id:"cyberpunk",name:"Киберпанк",desc:"Неон, печатные платы и футуристический HUD",themeColor:"#050609",previewBg:"linear-gradient(135deg, #050609 0%, #10252b 45%, #fcee0a 100%)",previewAccent:"#00f0ff"},colors:{bg:"#07080c",surface:"#0d1017",surface2:"#131824",accent:"#fcee0a",accentSoft:"#00f0ff",text:"#f4f6f8",textDim:"#79899e",danger:"#ff003c",border:"#1e293b",bestLap:"#00f0ff",worstLap:"#ff003c",emptyText:"rgba(0, 240, 255, 0.45)"},typography:{fontFamily:'-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',monoFontFamily:'ui-monospace, "Cascadia Code", "JetBrains Mono", monospace',labelLetterSpacing:"0.14em",labelPrefix:"// ",labelSuffix:" [SYNC]",totalPrefix:"TOT ▸ ",totalSuffix:" ◂",toastPrefix:"⚡ ",toastSuffix:" // OK"},shape:{modalRadius:"0px",inputRadius:"0px",chipRadius:"0px",iconBtnRadius:"0px",roundBtnRadius:"0px"},mixins:{editor:c,...f,...g,...h,...i}},k=b.m`
  --editor-radius: 50%;
  --rail-height: 5px;
  --editor-control: #202632;
  --editor-shadow: 0 2px 6px #0004;
  [data-split] .track {
    border-radius: 8px;
  }
`,l={bodyBase:b.m`
    background: #000000;
    color: #f5f5f7;
  `,bodyBefore:b.m``,bodyAfter:b.m``,lapLabel:b.m`
    color: #60a5fa;
  `,lapTime:b.m`
    color: #f5f5f7;
  `,lapTimePaused:b.m`
    color: #8a8a8e;
  `,totalTime:b.m`
    color: #8a8a8e;
  `,sessionChip:b.m`
    background: #101012;
    border-color: #232326;
    color: #8a8a8e;
  `,sessionChipProgress:b.m`
    background: linear-gradient(
      90deg,
      rgba(59, 130, 246, 0.55),
      rgba(96, 165, 250, 0.55)
    );
  `,sessionChipOvertimeProgress:b.m`
    background: linear-gradient(
      90deg,
      rgba(239, 68, 68, 0.6),
      rgba(248, 113, 113, 0.6)
    );
  `,sessionChipOverlay:b.m``,sessionChipValue:b.m`
    color: #60a5fa;
    &[data-overtime="true"] {
      color: #fca5a5;
    }
  `,toast:b.m`
    background: #3b82f6;
    color: #ffffff;
  `},m={iconButton:b.m`
    background: #1a1a1d;
    border-color: #2a2a2e;
    color: #8a8a8e;
    &:active {
      background: #26262a;
    }
  `,adjButton:b.m`
    background: #1a1a1d;
    border-color: #2a2a2e;
    color: #f5f5f7;
    &:active {
      background: #26262a;
    }
  `,adjInput:b.m`
    background: #000000;
    border-color: #2a2a2e;
    color: #f5f5f7;
    &:focus {
      border-color: #3b82f6;
    }
  `,roundButton:b.m`
    background: #1a1a1d;
    color: #f5f5f7;
  `,roundButtonPrimary:b.m`
    background: #3b82f6;
    color: #ffffff;
    &:active:not(:disabled) {
      background: #2563eb;
    }
  `,roundButtonDanger:b.m`
    color: #ef4444;
    background: transparent;
    border-color: #3a1d1d;
    &:active:not(:disabled) {
      background: #1e1010;
    }
  `},n={lapsScrollbar:b.m`
    scrollbar-color: #333333 transparent;
    &::-webkit-scrollbar-thumb {
      background: #333333;
    }
  `,lapRow:b.m`
    border-bottom: 1px solid #1c1c1f;
  `,lapRowBest:b.m`
    .lapval {
      color: #4ade80;
    }
  `,lapRowWorst:b.m`
    .lapval {
      color: #f87171;
    }
  `,emptyLaps:b.m`
    color: #444444;
  `},o={modalBackdrop:b.m`
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
  `,modalContainer:b.m`
    background: #101012;
    border-color: #26262a;
  `,modalInput:b.m`
    background: #000000;
    border-color: #2a2a2e;
    color: #f5f5f7;
    &:focus {
      border-color: #3b82f6;
    }
  `,modalCancelBtn:b.m`
    background: #1a1a1d;
    color: #f5f5f7;
    border-color: #2a2a2e;
  `,modalSaveBtn:b.m`
    background: #3b82f6;
    color: #ffffff;
  `,themeOption:b.m`
    background: #1a1a1d;
    border-color: #2a2a2e;
    color: #f5f5f7;
  `,themeOptionActive:b.m`
    border-color: #3b82f6;
    background: rgba(59, 130, 246, 0.12);
  `,themeSwatch:b.m`
    border: 1px solid rgba(255, 255, 255, 0.12);
  `},p={meta:{id:"default",name:"Стандартная",desc:"Строгий тёмный OLED-интерфейс",themeColor:"#000000",previewBg:"linear-gradient(135deg, #000000 0%, #1a1a1d 100%)",previewAccent:"#3b82f6"},colors:{bg:"#000000",surface:"#101012",surface2:"#1a1a1d",accent:"#3b82f6",accentSoft:"#60a5fa",text:"#f5f5f7",textDim:"#8a8a8e",danger:"#ef4444",border:"#2a2a2e",bestLap:"#4ade80",worstLap:"#f87171",emptyText:"#444444"},typography:{fontFamily:'-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',monoFontFamily:"ui-monospace, monospace",labelLetterSpacing:"2px",labelPrefix:"",labelSuffix:"",totalPrefix:"",totalSuffix:"",toastPrefix:"",toastSuffix:""},shape:{modalRadius:"24px",inputRadius:"16px",chipRadius:"999px",iconBtnRadius:"50%",roundBtnRadius:"50%"},mixins:{editor:k,...l,...m,...n,...o}},q=b.m`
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
`,r=b.m`
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.11) 0%,
    rgba(255, 255, 255, 0.04) 100%
  );
  border-color: rgba(255, 255, 255, 0.14);
  border-top-color: rgba(255, 255, 255, 0.34);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.22),
    0 12px 32px rgba(0, 0, 0, 0.45);
`,s=b.m`
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.16) 0%,
    rgba(255, 255, 255, 0.07) 100%
  );
`,t={bodyBase:b.m`
    background: #060811;
    color: #f8fafc;
  `,bodyBefore:b.m`
    content: "";
    position: fixed;
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
    filter: blur(85px);
    width: 340px;
    height: 340px;
    top: -70px;
    left: -60px;
    background: radial-gradient(
      circle,
      rgba(56, 189, 248, 0.42) 0%,
      rgba(59, 130, 246, 0.16) 55%,
      transparent 75%
    );
  `,bodyAfter:b.m`
    content: "";
    position: fixed;
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
    filter: blur(85px);
    width: 380px;
    height: 380px;
    bottom: -60px;
    right: -70px;
    background: radial-gradient(
      circle,
      rgba(139, 92, 246, 0.42) 0%,
      rgba(236, 72, 153, 0.14) 55%,
      transparent 75%
    );
  `,lapLabel:b.m`
    color: #7dd3fc;
    text-shadow: 0 0 18px rgba(56, 189, 248, 0.55);
  `,lapTime:b.m`
    color: #ffffff;
    text-shadow:
      0 4px 28px rgba(56, 189, 248, 0.25),
      0 1px 0 rgba(255, 255, 255, 0.35);
  `,lapTimePaused:b.m`
    color: rgba(248, 250, 252, 0.48);
    text-shadow: none;
  `,totalTime:b.m`
    color: rgba(226, 232, 240, 0.62);
  `,sessionChip:b.m`
    ${r}
    color: rgba(226, 232, 240, 0.62);
    backdrop-filter: blur(24px) saturate(180%);
    -webkit-backdrop-filter: blur(24px) saturate(180%);
  `,sessionChipProgress:b.m`
    background: linear-gradient(
      90deg,
      rgba(56, 189, 248, 0.45) 0%,
      rgba(99, 102, 241, 0.52) 100%
    );
    box-shadow: 4px 0 20px rgba(56, 189, 248, 0.35);
  `,sessionChipOvertimeProgress:b.m`
    background: linear-gradient(
      90deg,
      rgba(244, 63, 94, 0.5) 0%,
      rgba(251, 113, 133, 0.58) 100%
    );
    box-shadow: 4px 0 22px rgba(244, 63, 94, 0.4);
  `,sessionChipOverlay:b.m``,sessionChipValue:b.m`
    color: #bae6fd;
    text-shadow: 0 0 12px rgba(56, 189, 248, 0.45);
    &[data-overtime="true"] {
      color: #fecdd3;
      text-shadow: 0 0 12px rgba(244, 63, 94, 0.5);
    }
  `,toast:b.m`
    background: linear-gradient(
      135deg,
      rgba(56, 189, 248, 0.85),
      rgba(99, 102, 241, 0.9)
    );
    border: 1px solid rgba(255, 255, 255, 0.35);
    color: #ffffff;
    backdrop-filter: blur(20px) saturate(180%);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
    box-shadow: 0 12px 28px rgba(15, 23, 42, 0.55);
  `},u={iconButton:b.m`
    ${r}
    color: #f8fafc;
    &:active {
      ${s}
    }
  `,adjButton:b.m`
    ${r}
    color: #f8fafc;
    &:active {
      ${s}
    }
  `,adjInput:b.m`
    background: rgba(15, 23, 42, 0.42);
    border-color: rgba(255, 255, 255, 0.14);
    border-top-color: rgba(255, 255, 255, 0.24);
    color: #f8fafc;
    backdrop-filter: blur(20px) saturate(180%);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
    box-shadow:
      inset 0 2px 6px rgba(0, 0, 0, 0.35),
      0 8px 20px rgba(0, 0, 0, 0.25);
    &:focus {
      border-color: rgba(56, 189, 248, 0.75);
      box-shadow:
        inset 0 2px 6px rgba(0, 0, 0, 0.35),
        0 0 0 3px rgba(56, 189, 248, 0.22);
    }
  `,roundButton:b.m`
    ${r}
    color: #f8fafc;
    &:active:not(:disabled) {
      ${s}
    }
  `,roundButtonPrimary:b.m`
    background: linear-gradient(
      135deg,
      rgba(56, 189, 248, 0.92) 0%,
      rgba(59, 130, 246, 0.92) 50%,
      rgba(99, 102, 241, 0.95) 100%
    );
    border-color: rgba(186, 230, 253, 0.45);
    border-top-color: rgba(255, 255, 255, 0.72);
    color: #ffffff;
    box-shadow:
      inset 0 2px 3px rgba(255, 255, 255, 0.45),
      0 14px 34px rgba(59, 130, 246, 0.48),
      0 0 24px rgba(56, 189, 248, 0.3);
    &:active:not(:disabled) {
      box-shadow:
        inset 0 2px 3px rgba(255, 255, 255, 0.35),
        0 8px 20px rgba(59, 130, 246, 0.4);
    }
  `,roundButtonDanger:b.m`
    color: #fb7185;
    background: linear-gradient(
      145deg,
      rgba(244, 63, 94, 0.16) 0%,
      rgba(244, 63, 94, 0.06) 100%
    );
    border-color: rgba(251, 113, 133, 0.28);
    border-top-color: rgba(254, 205, 211, 0.38);
    &:active:not(:disabled) {
      background: rgba(244, 63, 94, 0.24);
    }
  `},v={lapsScrollbar:b.m`
    scrollbar-color: rgba(255, 255, 255, 0.22) transparent;
    &::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.22);
    }
  `,lapRow:b.m`
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  `,lapRowBest:b.m`
    .lapval {
      color: #6ee7b7;
      text-shadow: 0 0 12px rgba(52, 211, 153, 0.4);
    }
  `,lapRowWorst:b.m`
    .lapval {
      color: #fda4af;
      text-shadow: 0 0 12px rgba(251, 113, 133, 0.4);
    }
  `,emptyLaps:b.m`
    color: rgba(226, 232, 240, 0.35);
  `},w={modalBackdrop:b.m`
    background: rgba(3, 6, 16, 0.55);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  `,modalContainer:b.m`
    background: linear-gradient(
      155deg,
      rgba(30, 41, 59, 0.62) 0%,
      rgba(15, 23, 42, 0.48) 100%
    );
    border-color: rgba(255, 255, 255, 0.18);
    border-top-color: rgba(255, 255, 255, 0.38);
    backdrop-filter: blur(36px) saturate(200%);
    -webkit-backdrop-filter: blur(36px) saturate(200%);
    box-shadow:
      inset 0 1px 1px rgba(255, 255, 255, 0.28),
      0 24px 60px rgba(0, 0, 0, 0.65);
  `,modalInput:b.m`
    background: rgba(6, 10, 24, 0.5);
    border-color: rgba(255, 255, 255, 0.14);
    border-top-color: rgba(255, 255, 255, 0.24);
    color: #f8fafc;
    box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.4);
    &:focus {
      border-color: rgba(56, 189, 248, 0.75);
    }
  `,modalCancelBtn:b.m`
    ${r}
    color: #f8fafc;
  `,modalSaveBtn:b.m`
    background: linear-gradient(135deg, #38bdf8 0%, #3b82f6 55%, #6366f1 100%);
    border-top-color: rgba(255, 255, 255, 0.5);
    color: #ffffff;
    box-shadow: 0 8px 22px rgba(59, 130, 246, 0.42);
  `,themeOption:b.m`
    background: rgba(255, 255, 255, 0.06);
    border-color: rgba(255, 255, 255, 0.12);
    border-top-color: rgba(255, 255, 255, 0.24);
    color: #f8fafc;
  `,themeOptionActive:b.m`
    background: linear-gradient(
      135deg,
      rgba(56, 189, 248, 0.22),
      rgba(99, 102, 241, 0.22)
    );
    border-color: rgba(56, 189, 248, 0.65);
    box-shadow:
      inset 0 1px 1px rgba(255, 255, 255, 0.25),
      0 6px 20px rgba(56, 189, 248, 0.2);
  `,themeSwatch:b.m`
    border: 1px solid rgba(255, 255, 255, 0.28);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
  `},x={meta:{id:"glass",name:"Стеклянная",desc:"Матовое стекло, блики и глубина",themeColor:"#060811",previewBg:"linear-gradient(135deg, #1d4ed8 0%, #0f172a 50%, #7c3aed 100%)",previewAccent:"#38bdf8"},colors:{bg:"#060811",surface:"rgba(15, 23, 42, 0.6)",surface2:"rgba(30, 41, 59, 0.6)",accent:"#38bdf8",accentSoft:"#7dd3fc",text:"#f8fafc",textDim:"rgba(226, 232, 240, 0.62)",danger:"#fb7185",border:"rgba(255, 255, 255, 0.14)",bestLap:"#6ee7b7",worstLap:"#fda4af",emptyText:"rgba(226, 232, 240, 0.35)"},typography:{fontFamily:'-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',monoFontFamily:"ui-monospace, monospace",labelLetterSpacing:"2px",labelPrefix:"",labelSuffix:"",totalPrefix:"",totalSuffix:"",toastPrefix:"",toastSuffix:""},shape:{modalRadius:"24px",inputRadius:"16px",chipRadius:"999px",iconBtnRadius:"50%",roundBtnRadius:"50%"},mixins:{editor:q,...t,...u,...v,...w}},y=b.m`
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
`,z="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 16 16' shape-rendering='crispEdges'%3E%3Crect width='16' height='16' fill='%23121316'/%3E%3Cpath d='M0 0h4v2H0zM6 1h5v2H6zM12 0h4v3h-4zM2 4h6v2H2zM10 5h5v2h-5zM0 8h5v2H0zM7 9h6v2H7zM1 12h6v2H1zM9 13h7v2H9z' fill='%23181a1f'/%3E%3Cpath d='M4 2h2v2H4zM11 3h2v2h-2zM1 6h2v2H1zM8 7h2v2H8zM5 10h2v2H5zM13 11h2v2h-2z' fill='%230e0f12'/%3E%3Crect x='3' y='5' width='1' height='1' fill='%234ee4e8' fill-opacity='0.22'/%3E%3Crect x='12' y='12' width='1' height='1' fill='%2352a535' fill-opacity='0.24'/%3E%3Crect x='9' y='2' width='1' height='1' fill='%23fcee4b' fill-opacity='0.18'/%3E%3C/svg%3E\")",A=b.m`
  inset 3px 3px 0 rgba(255, 255, 255, 0.24),
  inset -3px -3px 0 rgba(0, 0, 0, 0.55),
  0 0 0 2px #090a0c
`,B=b.m`
  inset 3px 3px 0 rgba(0, 0, 0, 0.65),
  inset -2px -2px 0 rgba(255, 255, 255, 0.14),
  0 0 0 2px #090a0c
`,C={bodyBase:b.m`
    background-color: #121316;
    background-image:
      radial-gradient(
        circle at 50% 0%,
        rgba(82, 165, 53, 0.12) 0%,
        transparent 55%
      ),
      ${z};
    background-size:
      100% 100%,
      64px 64px;
    image-rendering: pixelated;
    color: #f2f2f2;
  `,bodyBefore:b.m`
    content: "";
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 9998;
    background: radial-gradient(
      circle at center,
      transparent 58%,
      rgba(0, 0, 0, 0.62) 100%
    );
  `,bodyAfter:b.m`
    content: "OVERWORLD // 20.0 TPS";
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 18px;
    pointer-events: none;
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding: 0 10px;
    font-family: ui-monospace, "Cascadia Code", "JetBrains Mono", monospace;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: #80ff20;
    text-shadow: 1px 1px 0 #090a0c;
    background:
      linear-gradient(180deg, #74c947 0 3px, #52a535 3px 6px, transparent 6px),
      repeating-linear-gradient(
          90deg,
          #2f691d 0 8px,
          transparent 8px 16px,
          #52a535 16px 24px,
          transparent 24px 32px
        )
        0 6px / 100% 4px no-repeat;
  `,lapLabel:b.m`
    color: #fcee4b;
    font-weight: 700;
    text-shadow: 2px 2px 0 #090a0c;
  `,lapTime:b.m`
    color: #52a535;
    text-shadow:
      3px 3px 0 #090a0c,
      0 0 18px rgba(128, 255, 32, 0.25);
  `,lapTimePaused:b.m`
    color: #9aa0a6;
    text-shadow: 2px 2px 0 #090a0c;
  `,totalTime:b.m`
    color: #4ee4e8;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-shadow: 2px 2px 0 #090a0c;
  `,sessionChip:b.m`
    background: #0d140b;
    border: 2px solid #090a0c;
    box-shadow:
      inset 0 2px 0 rgba(0, 0, 0, 0.75),
      inset 0 -2px 0 rgba(255, 255, 255, 0.08),
      0 0 0 2px #090a0c;
    color: #ffffff;
    height: 30px;
    &[data-overtime="true"] {
      background: #1a0b0d;
    }
  `,sessionChipProgress:b.m`
    background: linear-gradient(
      180deg,
      #b8ff7a 0%,
      #b8ff7a 20%,
      #80ff20 20%,
      #63d411 78%,
      #316e07 78%,
      #316e07 100%
    );
    box-shadow:
      inset 2px 0 0 rgba(255, 255, 255, 0.45),
      0 0 12px rgba(128, 255, 32, 0.35);
  `,sessionChipOvertimeProgress:b.m`
    background: linear-gradient(
      180deg,
      #ffa3a3 0%,
      #ffa3a3 20%,
      #ff3333 20%,
      #d92626 78%,
      #6e0d0d 78%,
      #6e0d0d 100%
    );
    box-shadow:
      inset 2px 0 0 rgba(255, 220, 220, 0.4),
      0 0 12px rgba(255, 42, 42, 0.4);
  `,sessionChipOverlay:b.m`
    content: "";
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    background: repeating-linear-gradient(
      90deg,
      transparent 0 14px,
      rgba(9, 10, 12, 0.58) 14px 16px
    );
  `,sessionChipValue:b.m`
    color: #fcee4b;
    text-shadow:
      1px 1px 0 #090a0c,
      -1px -1px 0 #090a0c,
      1px -1px 0 #090a0c,
      -1px 1px 0 #090a0c,
      0 2px 0 #090a0c;
    &[data-overtime="true"] {
      color: #ffdf6b;
    }
  `,toast:b.m`
    background: #212124;
    color: #ffffff;
    font-weight: 700;
    border: 2px solid #090a0c;
    box-shadow:
      inset 3px 3px 0 #55555d,
      inset -3px -3px 0 #121215,
      0 6px 18px rgba(0, 0, 0, 0.75);
    text-shadow: 1px 1px 0 #090a0c;
  `},D={iconButton:b.m`
    position: relative;
    background: #373942;
    border: 2px solid #090a0c;
    box-shadow: ${A};
    color: #f2f2f2;
    transition:
      transform 0.08s steps(2),
      background 0.1s steps(2);
    &::before {
      content: "";
      position: absolute;
      top: 3px;
      left: 3px;
      width: 4px;
      height: 4px;
      background: rgba(255, 255, 255, 0.55);
    }
    &::after {
      content: "";
      position: absolute;
      bottom: 3px;
      right: 3px;
      width: 4px;
      height: 4px;
      background: #74c947;
    }
    &:active {
      background: #52a535;
      box-shadow: ${B};
      transform: translateY(1px);
    }
  `,adjButton:b.m`
    position: relative;
    background: #484b56;
    border: 2px solid #090a0c;
    box-shadow: ${A};
    color: #ffffff;
    font-weight: 700;
    text-shadow: 1px 1px 0 #090a0c;
    transition:
      transform 0.08s steps(2),
      background 0.1s steps(2);
    &::after {
      content: "";
      position: absolute;
      bottom: 2px;
      left: 4px;
      right: 4px;
      height: 2px;
      background: rgba(0, 0, 0, 0.35);
    }
    &:active {
      background: #52a535;
      box-shadow: ${B};
      transform: translateY(1px);
    }
  `,adjInput:b.m`
    background: #0e0f12;
    border: 2px solid #090a0c;
    box-shadow: ${B};
    color: #80ff20;
    font-weight: 700;
    text-shadow: 1px 1px 0 #090a0c;
    &:focus {
      border-color: #fcee4b;
      color: #fcee4b;
    }
  `,roundButton:b.m`
    position: relative;
    background: #4e525e;
    color: #ffffff;
    border: 2px solid #090a0c;
    box-shadow: ${A};
    text-shadow: 2px 2px 0 #1e1f24;
    transition:
      transform 0.08s steps(2),
      background 0.1s steps(2);
    &::before {
      content: "";
      position: absolute;
      inset: 3px;
      border: 1px solid rgba(255, 255, 255, 0.18);
    }
    &::after {
      content: "";
      position: absolute;
      bottom: 4px;
      left: 50%;
      transform: translateX(-50%);
      width: 24px;
      height: 3px;
      background: rgba(255, 255, 255, 0.35);
    }
    &:active:not(:disabled) {
      box-shadow: ${B};
      transform: translateY(2px);
    }
  `,roundButtonPrimary:b.m`
    background: #52a535;
    color: #ffffff;
    text-shadow: 2px 2px 0 #1d4411;
    box-shadow:
      inset 3px 3px 0 #74c947,
      inset -3px -3px 0 #2f691d,
      0 0 0 2px #090a0c;
    &::before {
      border-color: rgba(255, 255, 255, 0.32);
    }
    &::after {
      background: #80ff20;
    }
    &:active:not(:disabled) {
      background: #2f691d;
      box-shadow:
        inset 3px 3px 0 #18380e,
        inset -2px -2px 0 #52a535,
        0 0 0 2px #090a0c;
    }
  `,roundButtonDanger:b.m`
    color: #ffffff;
    background: #c92a2a;
    text-shadow: 2px 2px 0 #4a0d0d;
    border-color: #090a0c;
    box-shadow:
      inset 3px 3px 0 #f05454,
      inset -3px -3px 0 #7a1414,
      0 0 0 2px #090a0c;
    &::after {
      width: 32px;
      height: 4px;
      background: repeating-linear-gradient(
        90deg,
        #f2f2f2 0 6px,
        #1c1c1c 6px 8px
      );
    }
    &:active:not(:disabled) {
      background: #8f1919;
      box-shadow:
        inset 3px 3px 0 #4a0d0d,
        inset -2px -2px 0 #c92a2a,
        0 0 0 2px #090a0c;
    }
  `},E={lapsScrollbar:b.m`
    scrollbar-color: #52a535 #0e0f12;
    &::-webkit-scrollbar-thumb {
      background: #52a535;
      border: 2px solid #090a0c;
      border-radius: 0;
    }
  `,lapRow:b.m`
    position: relative;
    background: #1c1e24;
    border: 2px solid #090a0c;
    box-shadow:
      inset 2px 2px 0 rgba(255, 255, 255, 0.08),
      inset -2px -2px 0 rgba(0, 0, 0, 0.45);
    padding-left: 18px;
    margin-bottom: 4px;
    &::before {
      content: "";
      position: absolute;
      left: 6px;
      top: 50%;
      transform: translateY(-50%);
      width: 6px;
      height: 6px;
      background: #80ff20;
      box-shadow:
        inset 2px 2px 0 #d4ff9e,
        0 0 0 1px #090a0c;
    }
    &::after {
      content: "";
      position: absolute;
      right: 3px;
      bottom: 3px;
      width: 8px;
      height: 3px;
      background: linear-gradient(90deg, #74c947 0 4px, #79553a 4px 8px);
      opacity: 0.85;
    }
  `,lapRowBest:b.m`
    background: #16292d;
    box-shadow:
      inset 2px 2px 0 rgba(78, 228, 232, 0.32),
      inset -2px -2px 0 rgba(0, 0, 0, 0.55);
    &::before {
      background: #4ee4e8;
      box-shadow:
        inset 2px 2px 0 #ffffff,
        0 0 0 1px #090a0c,
        0 0 8px rgba(78, 228, 232, 0.6);
    }
    .lapval {
      color: #4ee4e8;
      font-weight: 700;
    }
  `,lapRowWorst:b.m`
    background: #2b1618;
    box-shadow:
      inset 2px 2px 0 rgba(255, 42, 42, 0.3),
      inset -2px -2px 0 rgba(0, 0, 0, 0.55);
    &::before {
      background: #ff2a2a;
      box-shadow:
        inset 2px 2px 0 #ff9e9e,
        0 0 0 1px #090a0c,
        0 0 8px rgba(255, 42, 42, 0.55);
    }
    .lapval {
      color: #ff6b6b;
      font-weight: 700;
    }
  `,emptyLaps:b.m`
    color: #9aa0a6;
    text-shadow: 1px 1px 0 #090a0c;
    &::after {
      content: "";
      display: block;
      width: 64px;
      height: 4px;
      margin: 8px auto 0;
      background: repeating-linear-gradient(
        90deg,
        #52a535 0 8px,
        #79553a 8px 16px
      );
      border: 1px solid #090a0c;
    }
  `},F={modalBackdrop:b.m`
    background: rgba(9, 10, 12, 0.8);
    backdrop-filter: blur(2px);
    -webkit-backdrop-filter: blur(2px);
  `,modalContainer:b.m`
    position: relative;
    background-color: #262830;
    background-image: ${z};
    background-size: 64px 64px;
    border: 3px solid #090a0c;
    box-shadow:
      inset 4px 4px 0 #575b6b,
      inset -4px -4px 0 #14151a,
      0 12px 32px rgba(0, 0, 0, 0.85);
    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 6px;
      background: linear-gradient(
        180deg,
        #74c947 0 2px,
        #52a535 2px 4px,
        #79553a 4px 6px
      );
    }
    &::after {
      content: "CRAFTING // 3x3";
      position: absolute;
      bottom: 5px;
      right: 10px;
      font-family: ui-monospace, monospace;
      font-size: 8px;
      font-weight: 700;
      letter-spacing: 0.1em;
      color: #fcee4b;
      opacity: 0.7;
      text-shadow: 1px 1px 0 #090a0c;
    }
  `,modalInput:b.m`
    background: #0e0f12;
    border: 2px solid #090a0c;
    box-shadow: ${B};
    color: #80ff20;
    font-weight: 700;
    &:focus {
      border-color: #fcee4b;
      color: #fcee4b;
    }
  `,modalCancelBtn:b.m`
    background: #4e525e;
    color: #ffffff;
    border: 2px solid #090a0c;
    box-shadow: ${A};
    text-shadow: 1px 1px 0 #090a0c;
  `,modalSaveBtn:b.m`
    background: #52a535;
    color: #ffffff;
    font-weight: 700;
    border: 2px solid #090a0c;
    box-shadow:
      inset 3px 3px 0 #74c947,
      inset -3px -3px 0 #2f691d,
      0 0 0 2px #090a0c;
    text-shadow: 1px 1px 0 #1d4411;
  `,themeOption:b.m`
    position: relative;
    background-color: #23252d;
    background-image: ${z};
    background-size: 48px 48px;
    border: 2px solid #090a0c;
    box-shadow: ${A};
    color: #ffffff;
    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 5px;
      background: linear-gradient(
        180deg,
        #74c947 0 28%,
        #52a535 28% 45%,
        #79553a 45% 100%
      );
    }
    &::after {
      content: "";
      position: absolute;
      right: 4px;
      bottom: 4px;
      width: 6px;
      height: 6px;
      background: #555966;
      box-shadow: 0 0 0 1px #090a0c;
    }
  `,themeOptionActive:b.m`
    background-color: #1f331c;
    box-shadow:
      inset 3px 3px 0 #74c947,
      inset -3px -3px 0 #2f691d,
      0 0 0 2px #090a0c;
    &::before {
      background: linear-gradient(180deg, #b8ff7a 0 40%, #80ff20 40% 100%);
    }
    &::after {
      background: #4ee4e8;
      box-shadow:
        inset 1px 1px 0 #ffffff,
        0 0 0 1px #090a0c;
    }
  `,themeSwatch:b.m`
    border: 2px solid #090a0c;
    box-shadow: inset 2px 2px 0 rgba(255, 255, 255, 0.35);
  `},G={meta:{id:"minecraft",fontStylesheet:"https://fonts.cdnfonts.com/css/minecraftia",name:"Майнкрафт",desc:"Пиксельный GUI, глубинный сланец и шкала опыта",themeColor:"#52a535",previewBg:"linear-gradient(180deg, #74c947 0%, #52a535 28%, #593d29 28%, #181a1f 100%)",previewAccent:"#4ee4e8"},colors:{bg:"#121316",surface:"#1d1f24",surface2:"#282b33",accent:"#52a535",accentSoft:"#4ee4e8",text:"#f2f2f2",textDim:"#9aa0a6",danger:"#d92626",border:"#3d414d",bestLap:"#4ee4e8",worstLap:"#ff6b6b",emptyText:"#9aa0a6"},typography:{fontFamily:'"Minecraftia", monospace',monoFontFamily:'ui-monospace, "Cascadia Code", "JetBrains Mono", monospace',labelLetterSpacing:"0.1em",labelPrefix:"",labelSuffix:"",totalPrefix:"",totalSuffix:"",toastPrefix:"❖ ",toastSuffix:" [ADVANCEMENT]"},shape:{modalRadius:"0px",inputRadius:"0px",chipRadius:"0px",iconBtnRadius:"0px",roundBtnRadius:"0px"},mixins:{editor:y,...C,...D,...E,...F}},H=b.m`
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
`,I=b.q`
0%,
  100% {
    background-position: 0% 50%;
    box-shadow:
      0 0 18px rgba(255, 62, 94, 0.45),
      0 0 22px rgba(56, 130, 255, 0.16);
  }
50% {
    background-position: 100% 50%;
    box-shadow:
      0 0 14px rgba(255, 62, 94, 0.2),
      0 0 24px rgba(56, 130, 255, 0.46);
  }
`,J={bodyBase:b.m`
    --bg: #12091d;
    --surface: #20112e;
    --surface-2: #2e1840;
    --accent: #f83f8c;
    --accent-soft: #64e8de;
    --text: #fff5f0;
    --text-dim: #cab0cf;
    --danger: #ff3e5e;
    --border: rgba(255, 134, 148, 0.28);
    --px-pink: #f83f8c;
    --px-magenta: #b8297f;
    --px-coral: #ff7759;
    --px-peach: #ffae7a;
    --px-gold: #ffd48a;
    --px-aqua: #64e8de;
    --px-teal: #2ea7b8;
    --px-violet: #6c318e;
    --px-blue: #3882ff;
    --px-pink-glow: rgba(248, 63, 140, 0.36);
    --px-coral-glow: rgba(255, 119, 89, 0.3);
    --px-aqua-glow: rgba(100, 232, 222, 0.28);
    --px-sunset-grad: linear-gradient(
      135deg,
      #8d2274 0%,
      #df2d7c 38%,
      #f65f62 72%,
      #ff9f6e 100%
    );
    --px-horizon-grad: linear-gradient(
      90deg,
      #64e8de 0%,
      #b668ff 24%,
      #f83f8c 52%,
      #ff7759 78%,
      #ffd48a 100%
    );
    --font-body: "Barlow", "Segoe UI", system-ui, -apple-system, sans-serif;
    --font-display: "Barlow Condensed", "Barlow", "Segoe UI", sans-serif;
    --px-grain: url("./miami/grain.svg");
    --px-deco-pattern: url("./miami/deco-pattern.svg");
    --px-palm-mark: url("./miami/palm-mark.svg");
    --px-palm-tint: url("./miami/palm-tint.svg");
    --px-palm-left: url("./miami/palm-left.svg");
    --px-palm-right: url("./miami/palm-right.svg");
    --px-skyline-svg: url("./miami/skyline.svg");
    font-family: var(--font-body);
    background-color: var(--bg);
    background-image:
      var(--px-palm-left), var(--px-palm-right), var(--px-skyline-svg),
      radial-gradient(
        ellipse 70% 42% at 82% 8%,
        rgba(108, 49, 142, 0.34) 0%,
        transparent 68%
      ),
      radial-gradient(
        ellipse 88% 36% at 50% 94%,
        rgba(248, 63, 140, 0.24) 0%,
        rgba(255, 119, 89, 0.14) 38%,
        transparent 74%
      ),
      radial-gradient(
        circle at 12% 24%,
        rgba(100, 232, 222, 0.12) 0%,
        transparent 44%
      ),
      linear-gradient(
        180deg,
        #0c0618 0%,
        #1d0d30 34%,
        #381542 58%,
        #5e1d49 78%,
        #2a102f 90%,
        #10061a 100%
      );
    background-size:
      auto 340px,
      auto 320px,
      100% 390px,
      100% 100%,
      100% 100%,
      100% 100%,
      100% 100%;
    background-position:
      left bottom,
      right bottom,
      center bottom,
      right top,
      center bottom,
      left top,
      center;
    background-repeat: no-repeat;
    background-attachment: fixed;
    color: var(--text);
  `,bodyBefore:b.m`
    content: "";
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 9998;
    background-image:
      radial-gradient(
        circle at center,
        transparent 58%,
        rgba(9, 4, 18, 0.56) 100%
      ),
      var(--px-grain);
    background-size:
      100% 100%,
      160px 160px;
  `,bodyAfter:b.m`
    content: "";
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 9999;
    background:
      var(--px-horizon-grad) 0 0 / 100% 3px no-repeat,
      linear-gradient(to right, rgba(100, 232, 222, 0.6) 18px, transparent 18px)
        10px calc(100% - 10px) / 22px 1.5px no-repeat,
      linear-gradient(to top, rgba(100, 232, 222, 0.6) 18px, transparent 18px)
        10px calc(100% - 10px) / 1.5px 22px no-repeat,
      linear-gradient(to left, rgba(255, 212, 138, 0.55) 18px, transparent 18px)
        calc(100% - 10px) calc(100% - 10px) / 22px 1.5px no-repeat,
      linear-gradient(to top, rgba(255, 212, 138, 0.55) 18px, transparent 18px)
        calc(100% - 10px) calc(100% - 10px) / 1.5px 22px no-repeat;
  `,lapLabel:b.m`
    position: relative;
    font-family: var(--font-display);
    color: var(--px-gold);
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    text-shadow:
      0 0 16px rgba(255, 119, 89, 0.5),
      0 1px 3px rgba(10, 4, 18, 0.72);
  `,lapTimePaused:b.m`
    color: var(--text-dim);
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
    &::after {
      opacity: 0.26;
      filter: saturate(0.4);
    }
  `,lapTime:b.m`
    position: relative;
    color: #fff8f4;
    font-variant-numeric: tabular-nums;
    font-weight: 700;
    letter-spacing: -0.015em;
    text-shadow:
      0 0 22px rgba(248, 63, 140, 0.4),
      0 0 46px rgba(255, 119, 89, 0.22),
      0 3px 10px rgba(9, 4, 18, 0.85);
    &::after {
      content: "";
      position: absolute;
      left: 8%;
      right: 8%;
      bottom: -6px;
      height: 2.5px;
      border-radius: 999px;
      pointer-events: none;
      background: linear-gradient(
        90deg,
        transparent 0%,
        rgba(100, 232, 222, 0.75) 18%,
        #f83f8c 50%,
        #ffd48a 82%,
        transparent 100%
      );
      box-shadow:
        0 0 14px rgba(248, 63, 140, 0.44),
        0 0 24px rgba(255, 174, 122, 0.22);
      opacity: 0.9;
    }
  `,totalTime:b.m`
    position: relative;
    color: var(--px-aqua);
    font-variant-numeric: tabular-nums;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-shadow: 0 0 14px var(--px-aqua-glow);
  `,sessionChipOvertimeProgress:b.m`
    background: linear-gradient(
      90deg,
      rgba(255, 42, 82, 0.72) 0%,
      rgba(248, 63, 140, 0.56) 42%,
      rgba(56, 130, 255, 0.68) 78%,
      rgba(255, 42, 82, 0.72) 100%
    );
    background-size: 200% 100%;
    animation: ${I} 3.2s ease-in-out infinite;
    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  `,sessionChipProgress:b.m`
    background: linear-gradient(
      90deg,
      rgba(184, 41, 127, 0.68) 0%,
      rgba(248, 63, 140, 0.66) 44%,
      rgba(255, 119, 89, 0.64) 76%,
      rgba(255, 212, 138, 0.54) 100%
    );
    box-shadow: 0 0 18px rgba(248, 63, 140, 0.4);
  `,sessionChipOverlay:b.m`
    content: "";
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    background:
      var(--px-palm-tint) right 10px bottom -12px / 74px 64px no-repeat,
      linear-gradient(90deg, transparent 72%, rgba(255, 174, 122, 0.08) 100%);
  `,sessionChipValue:b.m`
    position: relative;
    z-index: 2;
    text-shadow: 0 1px 4px rgba(10, 4, 20, 0.86);
    color: var(--px-gold);
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    &[data-overtime="true"] {
      color: #ffe3e8;
      text-shadow: 0 0 12px rgba(255, 62, 94, 0.7);
    }
  `,sessionChip:b.m`
    position: relative;
    overflow: hidden;
    background-color: rgba(28, 13, 44, 0.76);
    background-image: var(--px-deco-pattern);
    background-size: 96px 96px;
    border-color: rgba(255, 134, 148, 0.34);
    border-top-color: rgba(255, 212, 138, 0.48);
    color: var(--text-dim);
    backdrop-filter: blur(18px) saturate(155%);
    -webkit-backdrop-filter: blur(18px) saturate(155%);
    box-shadow:
      inset 0 1px 0 rgba(255, 238, 224, 0.16),
      0 10px 26px rgba(0, 0, 0, 0.46);
    &[data-overtime="true"] {
      border-color: rgba(255, 62, 94, 0.56);
    }
    & .label {
      position: relative;
      z-index: 2;
      text-shadow: 0 1px 4px rgba(10, 4, 20, 0.86);
    }
    & .label {
      font-family: var(--font-display);
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }
  `,toast:b.m`
    font-family: var(--font-display);
    background: linear-gradient(125deg, #b82173 0%, #e43f6b 58%, #df6148 100%);
    color: #fffaf5;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    border-left: 4px solid var(--px-aqua);
    text-shadow: 0 1px 4px rgba(16, 5, 26, 0.72);
    box-shadow:
      0 12px 28px rgba(248, 63, 140, 0.36),
      -4px 0 14px rgba(100, 232, 222, 0.28);
  `},K={iconButton:b.m`
    background: radial-gradient(
      circle at 30% 22%,
      rgba(92, 34, 112, 0.78) 0%,
      rgba(30, 14, 46, 0.9) 68%,
      rgba(16, 7, 26, 0.96) 100%
    );
    border-color: rgba(100, 232, 222, 0.34);
    border-top-color: rgba(255, 212, 138, 0.56);
    color: var(--px-aqua);
    backdrop-filter: blur(16px) saturate(155%);
    -webkit-backdrop-filter: blur(16px) saturate(155%);
    box-shadow:
      inset 0 1px 2px rgba(255, 234, 214, 0.22),
      inset 0 -3px 8px rgba(248, 63, 140, 0.18),
      0 0 14px rgba(100, 232, 222, 0.12),
      0 8px 18px rgba(0, 0, 0, 0.46);
    transition:
      transform 0.12s ease,
      background 0.16s ease,
      border-color 0.16s ease,
      box-shadow 0.16s ease;
    &:active {
      background: var(--px-sunset-grad);
      border-color: var(--px-gold);
      color: #ffffff;
      box-shadow:
        inset 0 1px 3px rgba(255, 255, 255, 0.32),
        0 0 22px var(--px-pink-glow);
      transform: scale(0.93);
    }
    @media (hover: hover) {
      &:hover {
        filter: brightness(1.1);
      }
    }
  `,adjButton:b.m`
    background: radial-gradient(
      circle at 34% 22%,
      rgba(88, 32, 108, 0.82) 0%,
      rgba(28, 12, 44, 0.94) 100%
    );
    border-color: rgba(255, 119, 89, 0.42);
    border-top-color: rgba(255, 212, 138, 0.56);
    color: var(--px-gold);
    font-family: var(--font-display);
    font-weight: 700;
    letter-spacing: 0.04em;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    box-shadow:
      inset 0 1px 2px rgba(255, 236, 214, 0.2),
      inset 0 -2px 6px rgba(248, 63, 140, 0.2),
      0 6px 16px rgba(0, 0, 0, 0.42);
    transition:
      transform 0.1s ease,
      background 0.15s ease,
      border-color 0.15s ease,
      box-shadow 0.15s ease;
    &:active {
      background: var(--px-sunset-grad);
      color: #ffffff;
      border-color: var(--px-gold);
      box-shadow:
        inset 0 1px 2px rgba(255, 255, 255, 0.3),
        0 0 18px var(--px-pink-glow);
      transform: scale(0.94);
    }
    @media (hover: hover) {
      &:hover {
        filter: brightness(1.1);
      }
    }
  `,adjInput:b.m`
    background: rgba(16, 7, 28, 0.74);
    border-color: rgba(100, 232, 222, 0.32);
    color: var(--px-aqua);
    font-variant-numeric: tabular-nums;
    font-weight: 600;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.45);
    &:focus {
      border-color: var(--px-coral);
      color: var(--px-gold);
      box-shadow:
        inset 0 2px 6px rgba(0, 0, 0, 0.45),
        0 0 0 3px rgba(248, 63, 140, 0.26);
    }
  `,roundButtonPrimary:b.m`
    background-color: #c92277;
    background-image:
      var(--px-palm-mark),
      radial-gradient(
        circle at 28% 18%,
        rgba(255, 206, 138, 0.62) 0%,
        rgba(255, 119, 89, 0.28) 38%,
        transparent 66%
      ),
      linear-gradient(155deg, #f45e6c 0%, #df2c7b 46%, #8d196c 100%);
    background-size:
      78% 72%,
      100% 100%,
      100% 100%;
    background-position:
      right -4px bottom -6px,
      center,
      center;
    background-repeat: no-repeat;
    color: #fffaf5;
    font-weight: 800;
    border-color: rgba(255, 212, 138, 0.68);
    text-shadow: 0 2px 6px rgba(28, 5, 32, 0.72);
    box-shadow:
      inset 0 2px 6px rgba(255, 244, 220, 0.34),
      inset 0 -8px 16px rgba(68, 9, 52, 0.5),
      0 12px 30px rgba(248, 63, 140, 0.42),
      0 0 28px rgba(255, 119, 89, 0.26);
    &::before {
      border-color: rgba(255, 240, 212, 0.34);
    }
    &::after {
      border-top-color: rgba(255, 248, 228, 0.78);
      border-left-color: rgba(255, 212, 138, 0.5);
      border-bottom-color: rgba(141, 25, 108, 0.34);
    }
    &:active:not(:disabled) {
      background-image:
        var(--px-palm-mark),
        linear-gradient(155deg, #d84b5c 0%, #c01e6b 50%, #701057 100%);
      box-shadow:
        inset 0 2px 5px rgba(255, 255, 255, 0.24),
        0 8px 22px rgba(248, 63, 140, 0.5);
    }
  `,roundButtonDanger:b.m`
    color: #ff94a8;
    background: radial-gradient(
      circle at 30% 22%,
      rgba(255, 62, 94, 0.32) 0%,
      rgba(50, 12, 36, 0.92) 60%,
      rgba(16, 22, 58, 0.96) 100%
    );
    border-color: rgba(255, 62, 94, 0.58);
    box-shadow:
      inset 0 2px 6px rgba(255, 150, 168, 0.2),
      inset 0 -6px 14px rgba(56, 130, 255, 0.24),
      0 10px 24px rgba(255, 62, 94, 0.24),
      0 0 18px rgba(56, 130, 255, 0.18);
    &::before {
      border-color: rgba(255, 124, 148, 0.24);
    }
    &::after {
      border-top-color: rgba(255, 92, 122, 0.85);
      border-left-color: transparent;
      border-right-color: transparent;
      border-bottom-color: rgba(56, 130, 255, 0.8);
    }
    &:active:not(:disabled) {
      background: radial-gradient(
        circle at 32% 24%,
        rgba(255, 62, 94, 0.52) 0%,
        rgba(88, 16, 48, 0.94) 58%,
        rgba(24, 48, 112, 0.96) 100%
      );
      color: #ffffff;
      box-shadow:
        0 0 22px rgba(255, 62, 94, 0.46),
        0 0 22px rgba(56, 130, 255, 0.4);
    }
  `,roundButton:b.m`
    position: relative;
    font-family: var(--font-display);
    background: radial-gradient(
      circle at 30% 22%,
      rgba(88, 34, 114, 0.84) 0%,
      rgba(30, 13, 48, 0.93) 62%,
      rgba(15, 6, 26, 0.97) 100%
    );
    color: var(--text);
    border: 1px solid rgba(100, 232, 222, 0.36);
    backdrop-filter: blur(16px) saturate(155%);
    -webkit-backdrop-filter: blur(16px) saturate(155%);
    box-shadow:
      inset 0 2px 6px rgba(255, 240, 226, 0.14),
      inset 0 -6px 14px rgba(248, 63, 140, 0.18),
      0 10px 26px rgba(0, 0, 0, 0.52),
      0 0 16px rgba(100, 232, 222, 0.12);
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    transition:
      transform 0.1s ease,
      box-shadow 0.16s ease,
      background 0.16s ease;
    &::before {
      content: "";
      position: absolute;
      inset: 5px;
      box-sizing: border-box;
      border-radius: inherit;
      border: 1px solid rgba(100, 232, 222, 0.22);
      pointer-events: none;
    }
    &::after {
      content: "";
      position: absolute;
      inset: 0;
      box-sizing: border-box;
      border-radius: inherit;
      border: 2px solid transparent;
      border-top-color: rgba(255, 240, 220, 0.38);
      border-left-color: rgba(100, 232, 222, 0.3);
      border-bottom-color: rgba(248, 63, 140, 0.28);
      pointer-events: none;
    }
    &:active:not(:disabled) {
      transform: scale(0.94);
      box-shadow:
        inset 0 2px 6px rgba(255, 255, 255, 0.22),
        0 6px 20px rgba(100, 232, 222, 0.28),
        0 0 22px rgba(248, 63, 140, 0.24);
    }
    @media (hover: hover) {
      &:hover:not(:disabled) {
        filter: brightness(1.1);
      }
    }
  `},L={lapsScrollbar:b.m`
    scrollbar-color: var(--px-pink) rgba(26, 11, 40, 0.65);
    &::-webkit-scrollbar-thumb {
      background: linear-gradient(
        180deg,
        var(--px-gold),
        var(--px-pink),
        var(--px-aqua)
      );
      border-radius: 999px;
    }
  `,lapRowBest:b.m`
    background: linear-gradient(
      90deg,
      rgba(100, 232, 222, 0.14) 0%,
      transparent 82%
    );
    &::before {
      background: var(--px-aqua);
      box-shadow: 0 0 10px var(--px-aqua);
    }
    & .lapval {
      color: var(--px-aqua);
      font-weight: 700;
      text-shadow: 0 0 10px var(--px-aqua-glow);
    }
  `,lapRowWorst:b.m`
    background: linear-gradient(
      90deg,
      rgba(255, 62, 94, 0.15) 0%,
      transparent 82%
    );
    &::before {
      background: var(--danger);
      box-shadow: 0 0 10px rgba(255, 62, 94, 0.72);
    }
    & .lapval {
      color: #ff7a92;
      font-weight: 700;
      text-shadow: 0 0 10px rgba(255, 62, 94, 0.42);
    }
  `,lapRow:b.m`
    position: relative;
    border-bottom: 1px solid rgba(255, 134, 148, 0.14);
    background: linear-gradient(
      90deg,
      rgba(248, 63, 140, 0.06) 0%,
      rgba(30, 13, 46, 0.24) 60%,
      transparent 100%
    );
    padding-left: 16px;
    &::before {
      content: "";
      position: absolute;
      left: 4px;
      top: 50%;
      transform: translateY(-50%);
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--px-peach);
      box-shadow: 0 0 8px var(--px-coral-glow);
      pointer-events: none;
    }
    &::after {
      content: "";
      position: absolute;
      right: 4px;
      bottom: -1px;
      width: 60px;
      height: 1.5px;
      border-radius: 2px;
      background: linear-gradient(
        90deg,
        transparent,
        var(--px-pink),
        var(--px-aqua)
      );
      opacity: 0.48;
      pointer-events: none;
    }
    &:has(.hdr)::before {
      display: none;
    }
    &:has(.hdr)::after {
      opacity: 0.2;
    }
    & .idx {
      font-family: var(--font-display);
      color: var(--px-gold);
      font-weight: 700;
      letter-spacing: 0.05em;
      text-shadow: 0 0 10px rgba(255, 212, 138, 0.3);
    }
    & .lapval {
      color: var(--text);
      font-variant-numeric: tabular-nums;
    }
    & .totval {
      color: var(--text-dim);
      font-variant-numeric: tabular-nums;
    }
    & .hdr {
      font-family: var(--font-display);
      color: var(--px-aqua);
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      opacity: 0.85;
    }
  `,emptyLaps:b.m`
    position: relative;
    font-family: var(--font-display);
    color: rgba(202, 176, 207, 0.68);
    letter-spacing: 0.14em;
    text-transform: uppercase;
    &::before {
      content: "★ ★ ★ ★ ★";
      display: block;
      width: fit-content;
      margin: 0 auto 6px;
      font-size: 0.9em;
      letter-spacing: 0.28em;
      padding-left: 0.28em;
      background: linear-gradient(
        90deg,
        #ffd48a 0%,
        #f83f8c 50%,
        rgba(255, 255, 255, 0.22) 54%,
        rgba(255, 255, 255, 0.16) 100%
      );
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      filter: drop-shadow(0 0 8px rgba(248, 63, 140, 0.36));
    }
    &::after {
      content: "";
      display: block;
      width: 108px;
      height: 2px;
      border-radius: 999px;
      margin: 10px auto 0;
      background: var(--px-horizon-grad);
      opacity: 0.68;
    }
  `},M={modalBackdrop:b.m`
    background: rgba(11, 5, 20, 0.72);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  `,modalInput:b.m`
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
  `,modalContainer:b.m`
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
  `,modalCancelBtn:b.m`
    font-family: var(--font-display);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    background: rgba(46, 20, 66, 0.76);
    color: var(--text);
    border-color: rgba(255, 134, 148, 0.32);
  `,modalSaveBtn:b.m`
    font-family: var(--font-display);
    letter-spacing: 0.08em;
    background: var(--px-sunset-grad);
    color: #fffaf5;
    font-weight: 800;
    text-transform: uppercase;
    border-top-color: rgba(255, 238, 216, 0.46);
    text-shadow: 0 1px 4px rgba(20, 5, 28, 0.68);
    box-shadow: 0 8px 22px rgba(248, 63, 140, 0.34);
  `,themeOptionActive:b.m`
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
  `,themeOption:b.m`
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
  `,themeSwatch:b.m`
    border: 1px solid rgba(255, 212, 138, 0.65);
    box-shadow: 0 0 10px rgba(248, 63, 140, 0.32);
  `},N={meta:{id:"miami",fontStylesheet:"https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Barlow:wght@500;600;700&display=swap",name:"Майями",desc:"Неоновые огни, тропический закат и атмосфера Майями",themeColor:"#f14397",previewBg:"linear-gradient(135deg, #080b18 0%, #7865d8 45%, #ff4fa3 75%, #58f3e5 100%)",previewAccent:"#ff4fa3"},colors:{bg:"#12091d",surface:"#20112e",surface2:"#2e1840",accent:"#f83f8c",accentSoft:"#ffd48a",text:"#fff5f0",textDim:"#cab0cf",danger:"#ff3e5e",border:"rgba(255,134,148,.28)",bestLap:"#64e8de",worstLap:"#ff94a8",emptyText:"#cab0cf"},typography:{fontFamily:"var(--font-body)",monoFontFamily:"ui-monospace, monospace",labelLetterSpacing:"2px",labelPrefix:"",labelSuffix:"",totalPrefix:"",totalSuffix:"",toastPrefix:"",toastSuffix:""},shape:{modalRadius:"24px",inputRadius:"16px",chipRadius:"999px",iconBtnRadius:"50%",roundBtnRadius:"50%"},mixins:{editor:H,...J,...K,...L,...M}},O=b.m`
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
`,P=b.q`
to {
    transform: translateX(30vw);
  }
`,Q={bodyBase:b.m`
    --bg: #141714;
    --surface: #1b201d;
    --text: #f4eedb;
    --text-dim: #c6c6b8;
    --accent: #aa2822;
    --border: #bfbfa460;
    --radius: 3px;
    color-scheme: dark;
    background: var(--bg);
    color: var(--text);
    font-family: Georgia, "Times New Roman", serif;
    &:is(body) {
      background:
        linear-gradient(
          #080d0ce6,
          transparent 26%,
          transparent 57%,
          #090d0ced 91%
        ),
        radial-gradient(
          ellipse at 50% 62%,
          #d1d4c6 0%,
          #c4c9bd99 18%,
          transparent 46%,
          #060908aa
        ),
        url("./silenthill/lake.svg") center/100% 100%;
    }
    & button:enabled:hover {
      border-color: #f0dfba;
      filter: brightness(1.16);
    }
    & :focus-visible {
      outline: 2px solid #ebc790;
      outline-offset: 2px;
    }
    @media (max-width: 540px) {
      & header::before {
        font-size: 12px;
        letter-spacing: 0.12em;
      }
    }
    @media (max-width: 350px) {
      & header::before {
        content: "SH 2";
      }
    }
    @media (max-height: 650px) {
      & main {
        justify-content: safe center;
      }
    }
  `,bodyBefore:b.m`
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: radial-gradient(
      ellipse 56vw 20% at 69vw 57%,
      #dbded180,
      transparent
    );
    left: -35vw;
    animation: ${P} 23s ease-in-out infinite alternate;
    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  `,bodyAfter:b.m`
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: url("./silenthill/noise.svg");
    opacity: 0.35;
    mix-blend-mode: overlay;
    z-index: 999;
  `,lapLabel:b.m`
    color: #151914;
    text-shadow:
      0 0 15px #dedfce,
      0 0 40px #e4e6d9;
    font-family: "Courier New", monospace;
    letter-spacing: 0.28em;
  `,lapTimePaused:b.m`
    color: #441e19;
  `,lapTime:b.m`
    color: #151914;
    text-shadow:
      0 0 15px #dedfce,
      0 0 40px #e4e6d9;
    font-family: "Times New Roman", serif;
    font-size: clamp(46px, 17vw, 128px);
    letter-spacing: -0.045em;
    @media (max-width: 540px) {
      font-size: 17vw;
    }
    @media (max-height: 650px) {
      font-size: min(14vw, 65px);
    }
  `,totalTime:b.m`
    color: #151914;
    text-shadow:
      0 0 15px #dedfce,
      0 0 40px #e4e6d9;
  `,sessionChipOvertimeProgress:b.m`
    background: #81241f;
  `,sessionChipProgress:b.m`
    background: #747b62;
  `,sessionChipOverlay:b.m``,sessionChipValue:b.m`
    color: #fff5ce;
  `,sessionChip:b.m`
    font-family: "Courier New", monospace;
    background: linear-gradient(115deg, #343932, #151915 75%);
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 3px;
    box-shadow:
      inset 0 0 12px #0006,
      0 3px 9px #0004;
    &:hover {
      border-color: #f0dfba;
      filter: brightness(1.16);
    }
  `,toast:b.m`
    background: linear-gradient(115deg, #343932, #151915 75%);
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 3px;
    box-shadow:
      inset 0 0 12px #0006,
      0 3px 9px #0004;
  `},R={iconButton:b.m`
    background: linear-gradient(115deg, #343932, #151915 75%);
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 3px;
    box-shadow:
      inset 0 0 12px #0006,
      0 3px 9px #0004;
    background: #111712aa;
  `,adjButton:b.m`
    background: linear-gradient(115deg, #343932, #151915 75%);
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 3px;
    box-shadow:
      inset 0 0 12px #0006,
      0 3px 9px #0004;
  `,adjInput:b.m`
    background: linear-gradient(115deg, #343932, #151915 75%);
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 3px;
    box-shadow:
      inset 0 0 12px #0006,
      0 3px 9px #0004;
    background: #151814;
    &:focus {
      outline: 2px solid #ebc790;
      outline-offset: 2px;
    }
  `,roundButtonPrimary:b.m`
    background: radial-gradient(
      ellipse at 45% 38%,
      #cb3429,
      #931810 68%,
      #60110d
    );
    border-color: #d95743;
    box-shadow:
      0 0 27px #b7231a64,
      inset 0 0 9px #3c0303;
    outline: 1px solid #f398753d;
    outline-offset: -5px;
  `,roundButtonDanger:b.m`
    color: #ff907c;
  `,roundButton:b.m`
    background: linear-gradient(115deg, #343932, #151915 75%);
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 3px;
    box-shadow:
      inset 0 0 12px #0006,
      0 3px 9px #0004;
    &:disabled {
      opacity: 0.52;
    }
  `},S={lapsScrollbar:b.m`
    width: min(100%, 560px);
    margin-inline: auto;
    scrollbar-color: #847f6a transparent;
    @media (max-height: 650px) {
      max-height: 90px;
    }
  `,lapRowBest:b.m`
    & .lapval {
      color: #c6e2a6;
    }
  `,lapRowWorst:b.m`
    & .lapval {
      color: #fc9484;
    }
  `,lapRow:b.m`
    font-family: "Courier New", monospace;
    background: #101511e8;
    border-bottom: 1px solid #a5ab9640;
    padding-inline: 14px;
    & .hdr {
      color: var(--text-dim);
    }
    & .totval {
      color: var(--text-dim);
    }
  `,emptyLaps:b.m`
    font-family: "Courier New", monospace;
    color: var(--text-dim);
    letter-spacing: 0.24em;
    text-shadow: 0 1px 4px black;
  `},T={modalBackdrop:b.m`
    background: #090c09bb;
    backdrop-filter: blur(5px);
  `,modalInput:b.m`
    background: linear-gradient(115deg, #343932, #151915 75%);
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 3px;
    box-shadow:
      inset 0 0 12px #0006,
      0 3px 9px #0004;
    background: #151814;
    &:focus {
      outline: 2px solid #ebc790;
      outline-offset: 2px;
    }
  `,modalContainer:b.m`
    background: linear-gradient(115deg, #343932, #151915 75%);
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 3px;
    box-shadow:
      inset 0 0 12px #0006,
      0 3px 9px #0004;
    & p {
      color: var(--text-dim);
    }
    max-height: 90dvh;
    overflow: auto;
  `,modalCancelBtn:b.m`
    background: linear-gradient(115deg, #343932, #151915 75%);
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 3px;
    box-shadow:
      inset 0 0 12px #0006,
      0 3px 9px #0004;
  `,modalSaveBtn:b.m`
    background: linear-gradient(115deg, #343932, #151915 75%);
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 3px;
    box-shadow:
      inset 0 0 12px #0006,
      0 3px 9px #0004;
    background: radial-gradient(
      ellipse at 45% 38%,
      #cb3429,
      #931810 68%,
      #60110d
    );
    border-color: #d95743;
    box-shadow:
      0 0 27px #b7231a64,
      inset 0 0 9px #3c0303;
    outline: 1px solid #f398753d;
    outline-offset: -5px;
  `,themeOptionActive:b.m`
    border-color: #f0dfba;
    filter: brightness(1.16);
    background: #50221c;
  `,themeOption:b.m`
    background: linear-gradient(115deg, #343932, #151915 75%);
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: 3px;
    box-shadow:
      inset 0 0 12px #0006,
      0 3px 9px #0004;
  `,themeSwatch:b.m``},U={default:p,glass:x,miami:N,silenthill:{meta:{id:"silenthill",name:"Silent Hill 2",desc:"Туман над озером Толука",themeColor:"#141714",previewBg:"linear-gradient(145deg,#adb2a5,#515c53 50%,#101311)",previewAccent:"#bc2922"},colors:{bg:"#141714",surface:"#1b201d",surface2:"#151814",accent:"#aa2822",accentSoft:"#fff5ce",text:"#f4eedb",textDim:"#c6c6b8",danger:"#ff907c",border:"#bfbfa460",bestLap:"#c6e2a6",worstLap:"#fc9484",emptyText:"#c6c6b8"},typography:{fontFamily:'Georgia, "Times New Roman", serif',monoFontFamily:"ui-monospace, monospace",labelLetterSpacing:"3px",labelPrefix:"",labelSuffix:"",totalPrefix:"",totalSuffix:"",toastPrefix:"",toastSuffix:""},shape:{modalRadius:"3px",inputRadius:"3px",chipRadius:"3px",iconBtnRadius:"3px",roundBtnRadius:"3px"},mixins:{editor:O,...Q,...R,...S,...T}},cyberpunk:j,minecraft:G},V=Object.values(U);a.s(["D",0,V,"w",0,U],91533)}]);})()
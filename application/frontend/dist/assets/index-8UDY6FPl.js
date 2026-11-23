(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function n(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function r(l){if(l.ep)return;l.ep=!0;const u=n(l);fetch(l.href,u)}})();function tx(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Mu={exports:{}},La={},wu={exports:{}},xt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kp;function E0(){if(kp)return xt;kp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.provider"),d=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),_=Symbol.iterator;function v(R){return R===null||typeof R!="object"?null:(R=_&&R[_]||R["@@iterator"],typeof R=="function"?R:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,E={};function S(R,Z,Ae){this.props=R,this.context=Z,this.refs=E,this.updater=Ae||M}S.prototype.isReactComponent={},S.prototype.setState=function(R,Z){if(typeof R!="object"&&typeof R!="function"&&R!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,R,Z,"setState")},S.prototype.forceUpdate=function(R){this.updater.enqueueForceUpdate(this,R,"forceUpdate")};function m(){}m.prototype=S.prototype;function F(R,Z,Ae){this.props=R,this.context=Z,this.refs=E,this.updater=Ae||M}var L=F.prototype=new m;L.constructor=F,b(L,S.prototype),L.isPureReactComponent=!0;var C=Array.isArray,Q=Object.prototype.hasOwnProperty,B={current:null},O={key:!0,ref:!0,__self:!0,__source:!0};function j(R,Z,Ae){var $,pe={},Ee=null,_e=null;if(Z!=null)for($ in Z.ref!==void 0&&(_e=Z.ref),Z.key!==void 0&&(Ee=""+Z.key),Z)Q.call(Z,$)&&!O.hasOwnProperty($)&&(pe[$]=Z[$]);var De=arguments.length-2;if(De===1)pe.children=Ae;else if(1<De){for(var Fe=Array(De),Ke=0;Ke<De;Ke++)Fe[Ke]=arguments[Ke+2];pe.children=Fe}if(R&&R.defaultProps)for($ in De=R.defaultProps,De)pe[$]===void 0&&(pe[$]=De[$]);return{$$typeof:s,type:R,key:Ee,ref:_e,props:pe,_owner:B.current}}function P(R,Z){return{$$typeof:s,type:R.type,key:Z,ref:R.ref,props:R.props,_owner:R._owner}}function A(R){return typeof R=="object"&&R!==null&&R.$$typeof===s}function I(R){var Z={"=":"=0",":":"=2"};return"$"+R.replace(/[=:]/g,function(Ae){return Z[Ae]})}var ie=/\/+/g;function J(R,Z){return typeof R=="object"&&R!==null&&R.key!=null?I(""+R.key):Z.toString(36)}function de(R,Z,Ae,$,pe){var Ee=typeof R;(Ee==="undefined"||Ee==="boolean")&&(R=null);var _e=!1;if(R===null)_e=!0;else switch(Ee){case"string":case"number":_e=!0;break;case"object":switch(R.$$typeof){case s:case e:_e=!0}}if(_e)return _e=R,pe=pe(_e),R=$===""?"."+J(_e,0):$,C(pe)?(Ae="",R!=null&&(Ae=R.replace(ie,"$&/")+"/"),de(pe,Z,Ae,"",function(Ke){return Ke})):pe!=null&&(A(pe)&&(pe=P(pe,Ae+(!pe.key||_e&&_e.key===pe.key?"":(""+pe.key).replace(ie,"$&/")+"/")+R)),Z.push(pe)),1;if(_e=0,$=$===""?".":$+":",C(R))for(var De=0;De<R.length;De++){Ee=R[De];var Fe=$+J(Ee,De);_e+=de(Ee,Z,Ae,Fe,pe)}else if(Fe=v(R),typeof Fe=="function")for(R=Fe.call(R),De=0;!(Ee=R.next()).done;)Ee=Ee.value,Fe=$+J(Ee,De++),_e+=de(Ee,Z,Ae,Fe,pe);else if(Ee==="object")throw Z=String(R),Error("Objects are not valid as a React child (found: "+(Z==="[object Object]"?"object with keys {"+Object.keys(R).join(", ")+"}":Z)+"). If you meant to render a collection of children, use an array instead.");return _e}function fe(R,Z,Ae){if(R==null)return R;var $=[],pe=0;return de(R,$,"","",function(Ee){return Z.call(Ae,Ee,pe++)}),$}function H(R){if(R._status===-1){var Z=R._result;Z=Z(),Z.then(function(Ae){(R._status===0||R._status===-1)&&(R._status=1,R._result=Ae)},function(Ae){(R._status===0||R._status===-1)&&(R._status=2,R._result=Ae)}),R._status===-1&&(R._status=0,R._result=Z)}if(R._status===1)return R._result.default;throw R._result}var he={current:null},U={transition:null},ce={ReactCurrentDispatcher:he,ReactCurrentBatchConfig:U,ReactCurrentOwner:B};function oe(){throw Error("act(...) is not supported in production builds of React.")}return xt.Children={map:fe,forEach:function(R,Z,Ae){fe(R,function(){Z.apply(this,arguments)},Ae)},count:function(R){var Z=0;return fe(R,function(){Z++}),Z},toArray:function(R){return fe(R,function(Z){return Z})||[]},only:function(R){if(!A(R))throw Error("React.Children.only expected to receive a single React element child.");return R}},xt.Component=S,xt.Fragment=n,xt.Profiler=l,xt.PureComponent=F,xt.StrictMode=r,xt.Suspense=p,xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ce,xt.act=oe,xt.cloneElement=function(R,Z,Ae){if(R==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+R+".");var $=b({},R.props),pe=R.key,Ee=R.ref,_e=R._owner;if(Z!=null){if(Z.ref!==void 0&&(Ee=Z.ref,_e=B.current),Z.key!==void 0&&(pe=""+Z.key),R.type&&R.type.defaultProps)var De=R.type.defaultProps;for(Fe in Z)Q.call(Z,Fe)&&!O.hasOwnProperty(Fe)&&($[Fe]=Z[Fe]===void 0&&De!==void 0?De[Fe]:Z[Fe])}var Fe=arguments.length-2;if(Fe===1)$.children=Ae;else if(1<Fe){De=Array(Fe);for(var Ke=0;Ke<Fe;Ke++)De[Ke]=arguments[Ke+2];$.children=De}return{$$typeof:s,type:R.type,key:pe,ref:Ee,props:$,_owner:_e}},xt.createContext=function(R){return R={$$typeof:d,_currentValue:R,_currentValue2:R,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},R.Provider={$$typeof:u,_context:R},R.Consumer=R},xt.createElement=j,xt.createFactory=function(R){var Z=j.bind(null,R);return Z.type=R,Z},xt.createRef=function(){return{current:null}},xt.forwardRef=function(R){return{$$typeof:f,render:R}},xt.isValidElement=A,xt.lazy=function(R){return{$$typeof:y,_payload:{_status:-1,_result:R},_init:H}},xt.memo=function(R,Z){return{$$typeof:g,type:R,compare:Z===void 0?null:Z}},xt.startTransition=function(R){var Z=U.transition;U.transition={};try{R()}finally{U.transition=Z}},xt.unstable_act=oe,xt.useCallback=function(R,Z){return he.current.useCallback(R,Z)},xt.useContext=function(R){return he.current.useContext(R)},xt.useDebugValue=function(){},xt.useDeferredValue=function(R){return he.current.useDeferredValue(R)},xt.useEffect=function(R,Z){return he.current.useEffect(R,Z)},xt.useId=function(){return he.current.useId()},xt.useImperativeHandle=function(R,Z,Ae){return he.current.useImperativeHandle(R,Z,Ae)},xt.useInsertionEffect=function(R,Z){return he.current.useInsertionEffect(R,Z)},xt.useLayoutEffect=function(R,Z){return he.current.useLayoutEffect(R,Z)},xt.useMemo=function(R,Z){return he.current.useMemo(R,Z)},xt.useReducer=function(R,Z,Ae){return he.current.useReducer(R,Z,Ae)},xt.useRef=function(R){return he.current.useRef(R)},xt.useState=function(R){return he.current.useState(R)},xt.useSyncExternalStore=function(R,Z,Ae){return he.current.useSyncExternalStore(R,Z,Ae)},xt.useTransition=function(){return he.current.useTransition()},xt.version="18.3.1",xt}var jp;function Kd(){return jp||(jp=1,wu.exports=E0()),wu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Op;function b0(){if(Op)return La;Op=1;var s=Kd(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,l=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,u={key:!0,ref:!0,__self:!0,__source:!0};function d(f,p,g){var y,_={},v=null,M=null;g!==void 0&&(v=""+g),p.key!==void 0&&(v=""+p.key),p.ref!==void 0&&(M=p.ref);for(y in p)r.call(p,y)&&!u.hasOwnProperty(y)&&(_[y]=p[y]);if(f&&f.defaultProps)for(y in p=f.defaultProps,p)_[y]===void 0&&(_[y]=p[y]);return{$$typeof:e,type:f,key:v,ref:M,props:_,_owner:l.current}}return La.Fragment=n,La.jsx=d,La.jsxs=d,La}var Bp;function T0(){return Bp||(Bp=1,Mu.exports=b0()),Mu.exports}var o=T0(),Ne=Kd();const nx=tx(Ne);var nl={},Eu={exports:{}},Pn={},bu={exports:{}},Tu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zp;function N0(){return zp||(zp=1,(function(s){function e(U,ce){var oe=U.length;U.push(ce);e:for(;0<oe;){var R=oe-1>>>1,Z=U[R];if(0<l(Z,ce))U[R]=ce,U[oe]=Z,oe=R;else break e}}function n(U){return U.length===0?null:U[0]}function r(U){if(U.length===0)return null;var ce=U[0],oe=U.pop();if(oe!==ce){U[0]=oe;e:for(var R=0,Z=U.length,Ae=Z>>>1;R<Ae;){var $=2*(R+1)-1,pe=U[$],Ee=$+1,_e=U[Ee];if(0>l(pe,oe))Ee<Z&&0>l(_e,pe)?(U[R]=_e,U[Ee]=oe,R=Ee):(U[R]=pe,U[$]=oe,R=$);else if(Ee<Z&&0>l(_e,oe))U[R]=_e,U[Ee]=oe,R=Ee;else break e}}return ce}function l(U,ce){var oe=U.sortIndex-ce.sortIndex;return oe!==0?oe:U.id-ce.id}if(typeof performance=="object"&&typeof performance.now=="function"){var u=performance;s.unstable_now=function(){return u.now()}}else{var d=Date,f=d.now();s.unstable_now=function(){return d.now()-f}}var p=[],g=[],y=1,_=null,v=3,M=!1,b=!1,E=!1,S=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,F=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function L(U){for(var ce=n(g);ce!==null;){if(ce.callback===null)r(g);else if(ce.startTime<=U)r(g),ce.sortIndex=ce.expirationTime,e(p,ce);else break;ce=n(g)}}function C(U){if(E=!1,L(U),!b)if(n(p)!==null)b=!0,H(Q);else{var ce=n(g);ce!==null&&he(C,ce.startTime-U)}}function Q(U,ce){b=!1,E&&(E=!1,m(j),j=-1),M=!0;var oe=v;try{for(L(ce),_=n(p);_!==null&&(!(_.expirationTime>ce)||U&&!I());){var R=_.callback;if(typeof R=="function"){_.callback=null,v=_.priorityLevel;var Z=R(_.expirationTime<=ce);ce=s.unstable_now(),typeof Z=="function"?_.callback=Z:_===n(p)&&r(p),L(ce)}else r(p);_=n(p)}if(_!==null)var Ae=!0;else{var $=n(g);$!==null&&he(C,$.startTime-ce),Ae=!1}return Ae}finally{_=null,v=oe,M=!1}}var B=!1,O=null,j=-1,P=5,A=-1;function I(){return!(s.unstable_now()-A<P)}function ie(){if(O!==null){var U=s.unstable_now();A=U;var ce=!0;try{ce=O(!0,U)}finally{ce?J():(B=!1,O=null)}}else B=!1}var J;if(typeof F=="function")J=function(){F(ie)};else if(typeof MessageChannel<"u"){var de=new MessageChannel,fe=de.port2;de.port1.onmessage=ie,J=function(){fe.postMessage(null)}}else J=function(){S(ie,0)};function H(U){O=U,B||(B=!0,J())}function he(U,ce){j=S(function(){U(s.unstable_now())},ce)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(U){U.callback=null},s.unstable_continueExecution=function(){b||M||(b=!0,H(Q))},s.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<U?Math.floor(1e3/U):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_getFirstCallbackNode=function(){return n(p)},s.unstable_next=function(U){switch(v){case 1:case 2:case 3:var ce=3;break;default:ce=v}var oe=v;v=ce;try{return U()}finally{v=oe}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(U,ce){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var oe=v;v=U;try{return ce()}finally{v=oe}},s.unstable_scheduleCallback=function(U,ce,oe){var R=s.unstable_now();switch(typeof oe=="object"&&oe!==null?(oe=oe.delay,oe=typeof oe=="number"&&0<oe?R+oe:R):oe=R,U){case 1:var Z=-1;break;case 2:Z=250;break;case 5:Z=1073741823;break;case 4:Z=1e4;break;default:Z=5e3}return Z=oe+Z,U={id:y++,callback:ce,priorityLevel:U,startTime:oe,expirationTime:Z,sortIndex:-1},oe>R?(U.sortIndex=oe,e(g,U),n(p)===null&&U===n(g)&&(E?(m(j),j=-1):E=!0,he(C,oe-R))):(U.sortIndex=Z,e(p,U),b||M||(b=!0,H(Q))),U},s.unstable_shouldYield=I,s.unstable_wrapCallback=function(U){var ce=v;return function(){var oe=v;v=ce;try{return U.apply(this,arguments)}finally{v=oe}}}})(Tu)),Tu}var Vp;function A0(){return Vp||(Vp=1,bu.exports=N0()),bu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hp;function C0(){if(Hp)return Pn;Hp=1;var s=Kd(),e=A0();function n(t){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+t,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,l={};function u(t,i){d(t,i),d(t+"Capture",i)}function d(t,i){for(l[t]=i,t=0;t<i.length;t++)r.add(i[t])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,y={},_={};function v(t){return p.call(_,t)?!0:p.call(y,t)?!1:g.test(t)?_[t]=!0:(y[t]=!0,!1)}function M(t,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function b(t,i,a,c){if(i===null||typeof i>"u"||M(t,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function E(t,i,a,c,h,x,w){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=h,this.mustUseProperty=a,this.propertyName=t,this.type=i,this.sanitizeURL=x,this.removeEmptyString=w}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){S[t]=new E(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var i=t[0];S[i]=new E(i,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){S[t]=new E(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){S[t]=new E(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){S[t]=new E(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){S[t]=new E(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){S[t]=new E(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){S[t]=new E(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){S[t]=new E(t,5,!1,t.toLowerCase(),null,!1,!1)});var m=/[\-:]([a-z])/g;function F(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var i=t.replace(m,F);S[i]=new E(i,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var i=t.replace(m,F);S[i]=new E(i,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var i=t.replace(m,F);S[i]=new E(i,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){S[t]=new E(t,1,!1,t.toLowerCase(),null,!1,!1)}),S.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){S[t]=new E(t,1,!1,t.toLowerCase(),null,!0,!0)});function L(t,i,a,c){var h=S.hasOwnProperty(i)?S[i]:null;(h!==null?h.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(b(i,a,h,c)&&(a=null),c||h===null?v(i)&&(a===null?t.removeAttribute(i):t.setAttribute(i,""+a)):h.mustUseProperty?t[h.propertyName]=a===null?h.type===3?!1:"":a:(i=h.attributeName,c=h.attributeNamespace,a===null?t.removeAttribute(i):(h=h.type,a=h===3||h===4&&a===!0?"":""+a,c?t.setAttributeNS(c,i,a):t.setAttribute(i,a))))}var C=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Q=Symbol.for("react.element"),B=Symbol.for("react.portal"),O=Symbol.for("react.fragment"),j=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),I=Symbol.for("react.context"),ie=Symbol.for("react.forward_ref"),J=Symbol.for("react.suspense"),de=Symbol.for("react.suspense_list"),fe=Symbol.for("react.memo"),H=Symbol.for("react.lazy"),he=Symbol.for("react.offscreen"),U=Symbol.iterator;function ce(t){return t===null||typeof t!="object"?null:(t=U&&t[U]||t["@@iterator"],typeof t=="function"?t:null)}var oe=Object.assign,R;function Z(t){if(R===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);R=i&&i[1]||""}return`
`+R+t}var Ae=!1;function $(t,i){if(!t||Ae)return"";Ae=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(se){var c=se}Reflect.construct(t,[],i)}else{try{i.call()}catch(se){c=se}t.call(i.prototype)}else{try{throw Error()}catch(se){c=se}t()}}catch(se){if(se&&c&&typeof se.stack=="string"){for(var h=se.stack.split(`
`),x=c.stack.split(`
`),w=h.length-1,k=x.length-1;1<=w&&0<=k&&h[w]!==x[k];)k--;for(;1<=w&&0<=k;w--,k--)if(h[w]!==x[k]){if(w!==1||k!==1)do if(w--,k--,0>k||h[w]!==x[k]){var z=`
`+h[w].replace(" at new "," at ");return t.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",t.displayName)),z}while(1<=w&&0<=k);break}}}finally{Ae=!1,Error.prepareStackTrace=a}return(t=t?t.displayName||t.name:"")?Z(t):""}function pe(t){switch(t.tag){case 5:return Z(t.type);case 16:return Z("Lazy");case 13:return Z("Suspense");case 19:return Z("SuspenseList");case 0:case 2:case 15:return t=$(t.type,!1),t;case 11:return t=$(t.type.render,!1),t;case 1:return t=$(t.type,!0),t;default:return""}}function Ee(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case O:return"Fragment";case B:return"Portal";case P:return"Profiler";case j:return"StrictMode";case J:return"Suspense";case de:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case I:return(t.displayName||"Context")+".Consumer";case A:return(t._context.displayName||"Context")+".Provider";case ie:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case fe:return i=t.displayName||null,i!==null?i:Ee(t.type)||"Memo";case H:i=t._payload,t=t._init;try{return Ee(t(i))}catch{}}return null}function _e(t){var i=t.type;switch(t.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=i.render,t=t.displayName||t.name||"",i.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ee(i);case 8:return i===j?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function De(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Fe(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ke(t){var i=Fe(t)?"checked":"value",a=Object.getOwnPropertyDescriptor(t.constructor.prototype,i),c=""+t[i];if(!t.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var h=a.get,x=a.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return h.call(this)},set:function(w){c=""+w,x.call(this,w)}}),Object.defineProperty(t,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(w){c=""+w},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function Rt(t){t._valueTracker||(t._valueTracker=Ke(t))}function mt(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return t&&(c=Fe(t)?t.checked?"true":"false":t.value),t=c,t!==a?(i.setValue(t),!0):!1}function Pt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function W(t,i){var a=i.checked;return oe({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??t._wrapperState.initialChecked})}function Zt(t,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=De(i.value!=null?i.value:a),t._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function ht(t,i){i=i.checked,i!=null&&L(t,"checked",i,!1)}function ct(t,i){ht(t,i);var a=De(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&t.value===""||t.value!=a)&&(t.value=""+a):t.value!==""+a&&(t.value=""+a);else if(c==="submit"||c==="reset"){t.removeAttribute("value");return}i.hasOwnProperty("value")?Nt(t,i.type,a):i.hasOwnProperty("defaultValue")&&Nt(t,i.type,De(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(t.defaultChecked=!!i.defaultChecked)}function Ze(t,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+t._wrapperState.initialValue,a||i===t.value||(t.value=i),t.defaultValue=i}a=t.name,a!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,a!==""&&(t.name=a)}function Nt(t,i,a){(i!=="number"||Pt(t.ownerDocument)!==t)&&(a==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+a&&(t.defaultValue=""+a))}var Ye=Array.isArray;function D(t,i,a,c){if(t=t.options,i){i={};for(var h=0;h<a.length;h++)i["$"+a[h]]=!0;for(a=0;a<t.length;a++)h=i.hasOwnProperty("$"+t[a].value),t[a].selected!==h&&(t[a].selected=h),h&&c&&(t[a].defaultSelected=!0)}else{for(a=""+De(a),i=null,h=0;h<t.length;h++){if(t[h].value===a){t[h].selected=!0,c&&(t[h].defaultSelected=!0);return}i!==null||t[h].disabled||(i=t[h])}i!==null&&(i.selected=!0)}}function T(t,i){if(i.dangerouslySetInnerHTML!=null)throw Error(n(91));return oe({},i,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function te(t,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(n(92));if(Ye(a)){if(1<a.length)throw Error(n(93));a=a[0]}i=a}i==null&&(i=""),a=i}t._wrapperState={initialValue:De(a)}}function xe(t,i){var a=De(i.value),c=De(i.defaultValue);a!=null&&(a=""+a,a!==t.value&&(t.value=a),i.defaultValue==null&&t.defaultValue!==a&&(t.defaultValue=a)),c!=null&&(t.defaultValue=""+c)}function ve(t){var i=t.textContent;i===t._wrapperState.initialValue&&i!==""&&i!==null&&(t.value=i)}function me(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ze(t,i){return t==null||t==="http://www.w3.org/1999/xhtml"?me(i):t==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Pe,Ie=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,h){MSApp.execUnsafeLocalFunction(function(){return t(i,a,c,h)})}:t})(function(t,i){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=i;else{for(Pe=Pe||document.createElement("div"),Pe.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Pe.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;i.firstChild;)t.appendChild(i.firstChild)}});function at(t,i){if(i){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=i;return}}t.textContent=i}var we={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ke=["Webkit","ms","Moz","O"];Object.keys(we).forEach(function(t){ke.forEach(function(i){i=i+t.charAt(0).toUpperCase()+t.substring(1),we[i]=we[t]})});function Qe(t,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||we.hasOwnProperty(t)&&we[t]?(""+i).trim():i+"px"}function tt(t,i){t=t.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,h=Qe(a,i[a],c);a==="float"&&(a="cssFloat"),c?t.setProperty(a,h):t[a]=h}}var je=oe({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ut(t,i){if(i){if(je[t]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(n(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(n(61))}if(i.style!=null&&typeof i.style!="object")throw Error(n(62))}}function nt(t,i){if(t.indexOf("-")===-1)return typeof i.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var St=null;function G(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ue=null,Y=null,re=null;function ge(t){if(t=va(t)){if(typeof ue!="function")throw Error(n(280));var i=t.stateNode;i&&(i=go(i),ue(t.stateNode,t.type,i))}}function Te(t){Y?re?re.push(t):re=[t]:Y=t}function Ge(){if(Y){var t=Y,i=re;if(re=Y=null,ge(t),i)for(t=0;t<i.length;t++)ge(i[t])}}function lt(t,i){return t(i)}function Mt(){}var it=!1;function jt(t,i,a){if(it)return t(i,a);it=!0;try{return lt(t,i,a)}finally{it=!1,(Y!==null||re!==null)&&(Mt(),Ge())}}function Ht(t,i){var a=t.stateNode;if(a===null)return null;var c=go(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(t=t.type,c=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!c;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(n(231,i,typeof a));return a}var Un=!1;if(f)try{var ni={};Object.defineProperty(ni,"passive",{get:function(){Un=!0}}),window.addEventListener("test",ni,ni),window.removeEventListener("test",ni,ni)}catch{Un=!1}function Hn(t,i,a,c,h,x,w,k,z){var se=Array.prototype.slice.call(arguments,3);try{i.apply(a,se)}catch(Se){this.onError(Se)}}var Gn=!1,Ar=null,Cr=!1,$i=null,Ka={onError:function(t){Gn=!0,Ar=t}};function is(t,i,a,c,h,x,w,k,z){Gn=!1,Ar=null,Hn.apply(Ka,arguments)}function Za(t,i,a,c,h,x,w,k,z){if(is.apply(this,arguments),Gn){if(Gn){var se=Ar;Gn=!1,Ar=null}else throw Error(n(198));Cr||(Cr=!0,$i=se)}}function _i(t){var i=t,a=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(a=i.return),t=i.return;while(t)}return i.tag===3?a:null}function Qa(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function Ja(t){if(_i(t)!==t)throw Error(n(188))}function Gl(t){var i=t.alternate;if(!i){if(i=_i(t),i===null)throw Error(n(188));return i!==t?null:t}for(var a=t,c=i;;){var h=a.return;if(h===null)break;var x=h.alternate;if(x===null){if(c=h.return,c!==null){a=c;continue}break}if(h.child===x.child){for(x=h.child;x;){if(x===a)return Ja(h),t;if(x===c)return Ja(h),i;x=x.sibling}throw Error(n(188))}if(a.return!==c.return)a=h,c=x;else{for(var w=!1,k=h.child;k;){if(k===a){w=!0,a=h,c=x;break}if(k===c){w=!0,c=h,a=x;break}k=k.sibling}if(!w){for(k=x.child;k;){if(k===a){w=!0,a=x,c=h;break}if(k===c){w=!0,c=x,a=h;break}k=k.sibling}if(!w)throw Error(n(189))}}if(a.alternate!==c)throw Error(n(190))}if(a.tag!==3)throw Error(n(188));return a.stateNode.current===a?t:i}function N(t){return t=Gl(t),t!==null?X(t):null}function X(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var i=X(t);if(i!==null)return i;t=t.sibling}return null}var ae=e.unstable_scheduleCallback,le=e.unstable_cancelCallback,q=e.unstable_shouldYield,Re=e.unstable_requestPaint,be=e.unstable_now,We=e.unstable_getCurrentPriorityLevel,Ve=e.unstable_ImmediatePriority,rt=e.unstable_UserBlockingPriority,ot=e.unstable_NormalPriority,Xe=e.unstable_LowPriority,_t=e.unstable_IdlePriority,At=null,vt=null;function fn(t){if(vt&&typeof vt.onCommitFiberRoot=="function")try{vt.onCommitFiberRoot(At,t,void 0,(t.current.flags&128)===128)}catch{}}var dt=Math.clz32?Math.clz32:bt,$e=Math.log,ii=Math.LN2;function bt(t){return t>>>=0,t===0?32:31-($e(t)/ii|0)|0}var pn=64,ri=4194304;function Qt(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function yi(t,i){var a=t.pendingLanes;if(a===0)return 0;var c=0,h=t.suspendedLanes,x=t.pingedLanes,w=a&268435455;if(w!==0){var k=w&~h;k!==0?c=Qt(k):(x&=w,x!==0&&(c=Qt(x)))}else w=a&~h,w!==0?c=Qt(w):x!==0&&(c=Qt(x));if(c===0)return 0;if(i!==0&&i!==c&&(i&h)===0&&(h=c&-c,x=i&-i,h>=x||h===16&&(x&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=t.entangledLanes,i!==0)for(t=t.entanglements,i&=c;0<i;)a=31-dt(i),h=1<<a,c|=t[a],i&=~h;return c}function It(t,i){switch(t){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Wn(t,i){for(var a=t.suspendedLanes,c=t.pingedLanes,h=t.expirationTimes,x=t.pendingLanes;0<x;){var w=31-dt(x),k=1<<w,z=h[w];z===-1?((k&a)===0||(k&c)!==0)&&(h[w]=It(k,i)):z<=i&&(t.expiredLanes|=k),x&=~k}}function Ci(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Sn(){var t=pn;return pn<<=1,(pn&4194240)===0&&(pn=64),t}function Xn(t){for(var i=[],a=0;31>a;a++)i.push(t);return i}function bn(t,i,a){t.pendingLanes|=i,i!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,i=31-dt(i),t[i]=a}function eo(t,i){var a=t.pendingLanes&~i;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=i,t.mutableReadLanes&=i,t.entangledLanes&=i,i=t.entanglements;var c=t.eventTimes;for(t=t.expirationTimes;0<a;){var h=31-dt(a),x=1<<h;i[h]=0,c[h]=-1,t[h]=-1,a&=~x}}function Wl(t,i){var a=t.entangledLanes|=i;for(t=t.entanglements;a;){var c=31-dt(a),h=1<<c;h&i|t[c]&i&&(t[c]|=i),a&=~h}}var Dt=0;function ph(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var mh,Xl,xh,gh,vh,ql=!1,to=[],Ki=null,Zi=null,Qi=null,na=new Map,ia=new Map,Ji=[],Xx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function _h(t,i){switch(t){case"focusin":case"focusout":Ki=null;break;case"dragenter":case"dragleave":Zi=null;break;case"mouseover":case"mouseout":Qi=null;break;case"pointerover":case"pointerout":na.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ia.delete(i.pointerId)}}function ra(t,i,a,c,h,x){return t===null||t.nativeEvent!==x?(t={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:x,targetContainers:[h]},i!==null&&(i=va(i),i!==null&&Xl(i)),t):(t.eventSystemFlags|=c,i=t.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),t)}function qx(t,i,a,c,h){switch(i){case"focusin":return Ki=ra(Ki,t,i,a,c,h),!0;case"dragenter":return Zi=ra(Zi,t,i,a,c,h),!0;case"mouseover":return Qi=ra(Qi,t,i,a,c,h),!0;case"pointerover":var x=h.pointerId;return na.set(x,ra(na.get(x)||null,t,i,a,c,h)),!0;case"gotpointercapture":return x=h.pointerId,ia.set(x,ra(ia.get(x)||null,t,i,a,c,h)),!0}return!1}function yh(t){var i=Rr(t.target);if(i!==null){var a=_i(i);if(a!==null){if(i=a.tag,i===13){if(i=Qa(a),i!==null){t.blockedOn=i,vh(t.priority,function(){xh(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function no(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var a=$l(t.domEventName,t.eventSystemFlags,i[0],t.nativeEvent);if(a===null){a=t.nativeEvent;var c=new a.constructor(a.type,a);St=c,a.target.dispatchEvent(c),St=null}else return i=va(a),i!==null&&Xl(i),t.blockedOn=a,!1;i.shift()}return!0}function Sh(t,i,a){no(t)&&a.delete(i)}function Yx(){ql=!1,Ki!==null&&no(Ki)&&(Ki=null),Zi!==null&&no(Zi)&&(Zi=null),Qi!==null&&no(Qi)&&(Qi=null),na.forEach(Sh),ia.forEach(Sh)}function sa(t,i){t.blockedOn===i&&(t.blockedOn=null,ql||(ql=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Yx)))}function aa(t){function i(h){return sa(h,t)}if(0<to.length){sa(to[0],t);for(var a=1;a<to.length;a++){var c=to[a];c.blockedOn===t&&(c.blockedOn=null)}}for(Ki!==null&&sa(Ki,t),Zi!==null&&sa(Zi,t),Qi!==null&&sa(Qi,t),na.forEach(i),ia.forEach(i),a=0;a<Ji.length;a++)c=Ji[a],c.blockedOn===t&&(c.blockedOn=null);for(;0<Ji.length&&(a=Ji[0],a.blockedOn===null);)yh(a),a.blockedOn===null&&Ji.shift()}var rs=C.ReactCurrentBatchConfig,io=!0;function $x(t,i,a,c){var h=Dt,x=rs.transition;rs.transition=null;try{Dt=1,Yl(t,i,a,c)}finally{Dt=h,rs.transition=x}}function Kx(t,i,a,c){var h=Dt,x=rs.transition;rs.transition=null;try{Dt=4,Yl(t,i,a,c)}finally{Dt=h,rs.transition=x}}function Yl(t,i,a,c){if(io){var h=$l(t,i,a,c);if(h===null)hc(t,i,c,ro,a),_h(t,c);else if(qx(h,t,i,a,c))c.stopPropagation();else if(_h(t,c),i&4&&-1<Xx.indexOf(t)){for(;h!==null;){var x=va(h);if(x!==null&&mh(x),x=$l(t,i,a,c),x===null&&hc(t,i,c,ro,a),x===h)break;h=x}h!==null&&c.stopPropagation()}else hc(t,i,c,null,a)}}var ro=null;function $l(t,i,a,c){if(ro=null,t=G(c),t=Rr(t),t!==null)if(i=_i(t),i===null)t=null;else if(a=i.tag,a===13){if(t=Qa(i),t!==null)return t;t=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null);return ro=t,null}function Mh(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(We()){case Ve:return 1;case rt:return 4;case ot:case Xe:return 16;case _t:return 536870912;default:return 16}default:return 16}}var er=null,Kl=null,so=null;function wh(){if(so)return so;var t,i=Kl,a=i.length,c,h="value"in er?er.value:er.textContent,x=h.length;for(t=0;t<a&&i[t]===h[t];t++);var w=a-t;for(c=1;c<=w&&i[a-c]===h[x-c];c++);return so=h.slice(t,1<c?1-c:void 0)}function ao(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function oo(){return!0}function Eh(){return!1}function kn(t){function i(a,c,h,x,w){this._reactName=a,this._targetInst=h,this.type=c,this.nativeEvent=x,this.target=w,this.currentTarget=null;for(var k in t)t.hasOwnProperty(k)&&(a=t[k],this[k]=a?a(x):x[k]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?oo:Eh,this.isPropagationStopped=Eh,this}return oe(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=oo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=oo)},persist:function(){},isPersistent:oo}),i}var ss={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Zl=kn(ss),oa=oe({},ss,{view:0,detail:0}),Zx=kn(oa),Ql,Jl,la,lo=oe({},oa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==la&&(la&&t.type==="mousemove"?(Ql=t.screenX-la.screenX,Jl=t.screenY-la.screenY):Jl=Ql=0,la=t),Ql)},movementY:function(t){return"movementY"in t?t.movementY:Jl}}),bh=kn(lo),Qx=oe({},lo,{dataTransfer:0}),Jx=kn(Qx),eg=oe({},oa,{relatedTarget:0}),ec=kn(eg),tg=oe({},ss,{animationName:0,elapsedTime:0,pseudoElement:0}),ng=kn(tg),ig=oe({},ss,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),rg=kn(ig),sg=oe({},ss,{data:0}),Th=kn(sg),ag={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},og={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},lg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function cg(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=lg[t])?!!i[t]:!1}function tc(){return cg}var ug=oe({},oa,{key:function(t){if(t.key){var i=ag[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=ao(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?og[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tc,charCode:function(t){return t.type==="keypress"?ao(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ao(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),dg=kn(ug),hg=oe({},lo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Nh=kn(hg),fg=oe({},oa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tc}),pg=kn(fg),mg=oe({},ss,{propertyName:0,elapsedTime:0,pseudoElement:0}),xg=kn(mg),gg=oe({},lo,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),vg=kn(gg),_g=[9,13,27,32],nc=f&&"CompositionEvent"in window,ca=null;f&&"documentMode"in document&&(ca=document.documentMode);var yg=f&&"TextEvent"in window&&!ca,Ah=f&&(!nc||ca&&8<ca&&11>=ca),Ch=" ",Rh=!1;function Ph(t,i){switch(t){case"keyup":return _g.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Dh(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var as=!1;function Sg(t,i){switch(t){case"compositionend":return Dh(i);case"keypress":return i.which!==32?null:(Rh=!0,Ch);case"textInput":return t=i.data,t===Ch&&Rh?null:t;default:return null}}function Mg(t,i){if(as)return t==="compositionend"||!nc&&Ph(t,i)?(t=wh(),so=Kl=er=null,as=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Ah&&i.locale!=="ko"?null:i.data;default:return null}}var wg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Lh(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!wg[t.type]:i==="textarea"}function Ih(t,i,a,c){Te(c),i=po(i,"onChange"),0<i.length&&(a=new Zl("onChange","change",null,a,c),t.push({event:a,listeners:i}))}var ua=null,da=null;function Eg(t){Qh(t,0)}function co(t){var i=ds(t);if(mt(i))return t}function bg(t,i){if(t==="change")return i}var Fh=!1;if(f){var ic;if(f){var rc="oninput"in document;if(!rc){var Uh=document.createElement("div");Uh.setAttribute("oninput","return;"),rc=typeof Uh.oninput=="function"}ic=rc}else ic=!1;Fh=ic&&(!document.documentMode||9<document.documentMode)}function kh(){ua&&(ua.detachEvent("onpropertychange",jh),da=ua=null)}function jh(t){if(t.propertyName==="value"&&co(da)){var i=[];Ih(i,da,t,G(t)),jt(Eg,i)}}function Tg(t,i,a){t==="focusin"?(kh(),ua=i,da=a,ua.attachEvent("onpropertychange",jh)):t==="focusout"&&kh()}function Ng(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return co(da)}function Ag(t,i){if(t==="click")return co(i)}function Cg(t,i){if(t==="input"||t==="change")return co(i)}function Rg(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var si=typeof Object.is=="function"?Object.is:Rg;function ha(t,i){if(si(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var a=Object.keys(t),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var h=a[c];if(!p.call(i,h)||!si(t[h],i[h]))return!1}return!0}function Oh(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Bh(t,i){var a=Oh(t);t=0;for(var c;a;){if(a.nodeType===3){if(c=t+a.textContent.length,t<=i&&c>=i)return{node:a,offset:i-t};t=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Oh(a)}}function zh(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?zh(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function Vh(){for(var t=window,i=Pt();i instanceof t.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)t=i.contentWindow;else break;i=Pt(t.document)}return i}function sc(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}function Pg(t){var i=Vh(),a=t.focusedElem,c=t.selectionRange;if(i!==a&&a&&a.ownerDocument&&zh(a.ownerDocument.documentElement,a)){if(c!==null&&sc(a)){if(i=c.start,t=c.end,t===void 0&&(t=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(t,a.value.length);else if(t=(i=a.ownerDocument||document)&&i.defaultView||window,t.getSelection){t=t.getSelection();var h=a.textContent.length,x=Math.min(c.start,h);c=c.end===void 0?x:Math.min(c.end,h),!t.extend&&x>c&&(h=c,c=x,x=h),h=Bh(a,x);var w=Bh(a,c);h&&w&&(t.rangeCount!==1||t.anchorNode!==h.node||t.anchorOffset!==h.offset||t.focusNode!==w.node||t.focusOffset!==w.offset)&&(i=i.createRange(),i.setStart(h.node,h.offset),t.removeAllRanges(),x>c?(t.addRange(i),t.extend(w.node,w.offset)):(i.setEnd(w.node,w.offset),t.addRange(i)))}}for(i=[],t=a;t=t.parentNode;)t.nodeType===1&&i.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)t=i[a],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Dg=f&&"documentMode"in document&&11>=document.documentMode,os=null,ac=null,fa=null,oc=!1;function Hh(t,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;oc||os==null||os!==Pt(c)||(c=os,"selectionStart"in c&&sc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),fa&&ha(fa,c)||(fa=c,c=po(ac,"onSelect"),0<c.length&&(i=new Zl("onSelect","select",null,i,a),t.push({event:i,listeners:c}),i.target=os)))}function uo(t,i){var a={};return a[t.toLowerCase()]=i.toLowerCase(),a["Webkit"+t]="webkit"+i,a["Moz"+t]="moz"+i,a}var ls={animationend:uo("Animation","AnimationEnd"),animationiteration:uo("Animation","AnimationIteration"),animationstart:uo("Animation","AnimationStart"),transitionend:uo("Transition","TransitionEnd")},lc={},Gh={};f&&(Gh=document.createElement("div").style,"AnimationEvent"in window||(delete ls.animationend.animation,delete ls.animationiteration.animation,delete ls.animationstart.animation),"TransitionEvent"in window||delete ls.transitionend.transition);function ho(t){if(lc[t])return lc[t];if(!ls[t])return t;var i=ls[t],a;for(a in i)if(i.hasOwnProperty(a)&&a in Gh)return lc[t]=i[a];return t}var Wh=ho("animationend"),Xh=ho("animationiteration"),qh=ho("animationstart"),Yh=ho("transitionend"),$h=new Map,Kh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function tr(t,i){$h.set(t,i),u(i,[t])}for(var cc=0;cc<Kh.length;cc++){var uc=Kh[cc],Lg=uc.toLowerCase(),Ig=uc[0].toUpperCase()+uc.slice(1);tr(Lg,"on"+Ig)}tr(Wh,"onAnimationEnd"),tr(Xh,"onAnimationIteration"),tr(qh,"onAnimationStart"),tr("dblclick","onDoubleClick"),tr("focusin","onFocus"),tr("focusout","onBlur"),tr(Yh,"onTransitionEnd"),d("onMouseEnter",["mouseout","mouseover"]),d("onMouseLeave",["mouseout","mouseover"]),d("onPointerEnter",["pointerout","pointerover"]),d("onPointerLeave",["pointerout","pointerover"]),u("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),u("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),u("onBeforeInput",["compositionend","keypress","textInput","paste"]),u("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),u("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),u("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var pa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Fg=new Set("cancel close invalid load scroll toggle".split(" ").concat(pa));function Zh(t,i,a){var c=t.type||"unknown-event";t.currentTarget=a,Za(c,i,void 0,t),t.currentTarget=null}function Qh(t,i){i=(i&4)!==0;for(var a=0;a<t.length;a++){var c=t[a],h=c.event;c=c.listeners;e:{var x=void 0;if(i)for(var w=c.length-1;0<=w;w--){var k=c[w],z=k.instance,se=k.currentTarget;if(k=k.listener,z!==x&&h.isPropagationStopped())break e;Zh(h,k,se),x=z}else for(w=0;w<c.length;w++){if(k=c[w],z=k.instance,se=k.currentTarget,k=k.listener,z!==x&&h.isPropagationStopped())break e;Zh(h,k,se),x=z}}}if(Cr)throw t=$i,Cr=!1,$i=null,t}function Ut(t,i){var a=i[vc];a===void 0&&(a=i[vc]=new Set);var c=t+"__bubble";a.has(c)||(Jh(i,t,2,!1),a.add(c))}function dc(t,i,a){var c=0;i&&(c|=4),Jh(a,t,c,i)}var fo="_reactListening"+Math.random().toString(36).slice(2);function ma(t){if(!t[fo]){t[fo]=!0,r.forEach(function(a){a!=="selectionchange"&&(Fg.has(a)||dc(a,!1,t),dc(a,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[fo]||(i[fo]=!0,dc("selectionchange",!1,i))}}function Jh(t,i,a,c){switch(Mh(i)){case 1:var h=$x;break;case 4:h=Kx;break;default:h=Yl}a=h.bind(null,i,a,t),h=void 0,!Un||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),c?h!==void 0?t.addEventListener(i,a,{capture:!0,passive:h}):t.addEventListener(i,a,!0):h!==void 0?t.addEventListener(i,a,{passive:h}):t.addEventListener(i,a,!1)}function hc(t,i,a,c,h){var x=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var w=c.tag;if(w===3||w===4){var k=c.stateNode.containerInfo;if(k===h||k.nodeType===8&&k.parentNode===h)break;if(w===4)for(w=c.return;w!==null;){var z=w.tag;if((z===3||z===4)&&(z=w.stateNode.containerInfo,z===h||z.nodeType===8&&z.parentNode===h))return;w=w.return}for(;k!==null;){if(w=Rr(k),w===null)return;if(z=w.tag,z===5||z===6){c=x=w;continue e}k=k.parentNode}}c=c.return}jt(function(){var se=x,Se=G(a),Me=[];e:{var ye=$h.get(t);if(ye!==void 0){var Ue=Zl,Be=t;switch(t){case"keypress":if(ao(a)===0)break e;case"keydown":case"keyup":Ue=dg;break;case"focusin":Be="focus",Ue=ec;break;case"focusout":Be="blur",Ue=ec;break;case"beforeblur":case"afterblur":Ue=ec;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ue=bh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ue=Jx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ue=pg;break;case Wh:case Xh:case qh:Ue=ng;break;case Yh:Ue=xg;break;case"scroll":Ue=Zx;break;case"wheel":Ue=vg;break;case"copy":case"cut":case"paste":Ue=rg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ue=Nh}var He=(i&4)!==0,Yt=!He&&t==="scroll",K=He?ye!==null?ye+"Capture":null:ye;He=[];for(var V=se,ee;V!==null;){ee=V;var Ce=ee.stateNode;if(ee.tag===5&&Ce!==null&&(ee=Ce,K!==null&&(Ce=Ht(V,K),Ce!=null&&He.push(xa(V,Ce,ee)))),Yt)break;V=V.return}0<He.length&&(ye=new Ue(ye,Be,null,a,Se),Me.push({event:ye,listeners:He}))}}if((i&7)===0){e:{if(ye=t==="mouseover"||t==="pointerover",Ue=t==="mouseout"||t==="pointerout",ye&&a!==St&&(Be=a.relatedTarget||a.fromElement)&&(Rr(Be)||Be[Ri]))break e;if((Ue||ye)&&(ye=Se.window===Se?Se:(ye=Se.ownerDocument)?ye.defaultView||ye.parentWindow:window,Ue?(Be=a.relatedTarget||a.toElement,Ue=se,Be=Be?Rr(Be):null,Be!==null&&(Yt=_i(Be),Be!==Yt||Be.tag!==5&&Be.tag!==6)&&(Be=null)):(Ue=null,Be=se),Ue!==Be)){if(He=bh,Ce="onMouseLeave",K="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(He=Nh,Ce="onPointerLeave",K="onPointerEnter",V="pointer"),Yt=Ue==null?ye:ds(Ue),ee=Be==null?ye:ds(Be),ye=new He(Ce,V+"leave",Ue,a,Se),ye.target=Yt,ye.relatedTarget=ee,Ce=null,Rr(Se)===se&&(He=new He(K,V+"enter",Be,a,Se),He.target=ee,He.relatedTarget=Yt,Ce=He),Yt=Ce,Ue&&Be)t:{for(He=Ue,K=Be,V=0,ee=He;ee;ee=cs(ee))V++;for(ee=0,Ce=K;Ce;Ce=cs(Ce))ee++;for(;0<V-ee;)He=cs(He),V--;for(;0<ee-V;)K=cs(K),ee--;for(;V--;){if(He===K||K!==null&&He===K.alternate)break t;He=cs(He),K=cs(K)}He=null}else He=null;Ue!==null&&ef(Me,ye,Ue,He,!1),Be!==null&&Yt!==null&&ef(Me,Yt,Be,He,!0)}}e:{if(ye=se?ds(se):window,Ue=ye.nodeName&&ye.nodeName.toLowerCase(),Ue==="select"||Ue==="input"&&ye.type==="file")var qe=bg;else if(Lh(ye))if(Fh)qe=Cg;else{qe=Ng;var Je=Tg}else(Ue=ye.nodeName)&&Ue.toLowerCase()==="input"&&(ye.type==="checkbox"||ye.type==="radio")&&(qe=Ag);if(qe&&(qe=qe(t,se))){Ih(Me,qe,a,Se);break e}Je&&Je(t,ye,se),t==="focusout"&&(Je=ye._wrapperState)&&Je.controlled&&ye.type==="number"&&Nt(ye,"number",ye.value)}switch(Je=se?ds(se):window,t){case"focusin":(Lh(Je)||Je.contentEditable==="true")&&(os=Je,ac=se,fa=null);break;case"focusout":fa=ac=os=null;break;case"mousedown":oc=!0;break;case"contextmenu":case"mouseup":case"dragend":oc=!1,Hh(Me,a,Se);break;case"selectionchange":if(Dg)break;case"keydown":case"keyup":Hh(Me,a,Se)}var et;if(nc)e:{switch(t){case"compositionstart":var st="onCompositionStart";break e;case"compositionend":st="onCompositionEnd";break e;case"compositionupdate":st="onCompositionUpdate";break e}st=void 0}else as?Ph(t,a)&&(st="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(st="onCompositionStart");st&&(Ah&&a.locale!=="ko"&&(as||st!=="onCompositionStart"?st==="onCompositionEnd"&&as&&(et=wh()):(er=Se,Kl="value"in er?er.value:er.textContent,as=!0)),Je=po(se,st),0<Je.length&&(st=new Th(st,t,null,a,Se),Me.push({event:st,listeners:Je}),et?st.data=et:(et=Dh(a),et!==null&&(st.data=et)))),(et=yg?Sg(t,a):Mg(t,a))&&(se=po(se,"onBeforeInput"),0<se.length&&(Se=new Th("onBeforeInput","beforeinput",null,a,Se),Me.push({event:Se,listeners:se}),Se.data=et))}Qh(Me,i)})}function xa(t,i,a){return{instance:t,listener:i,currentTarget:a}}function po(t,i){for(var a=i+"Capture",c=[];t!==null;){var h=t,x=h.stateNode;h.tag===5&&x!==null&&(h=x,x=Ht(t,a),x!=null&&c.unshift(xa(t,x,h)),x=Ht(t,i),x!=null&&c.push(xa(t,x,h))),t=t.return}return c}function cs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function ef(t,i,a,c,h){for(var x=i._reactName,w=[];a!==null&&a!==c;){var k=a,z=k.alternate,se=k.stateNode;if(z!==null&&z===c)break;k.tag===5&&se!==null&&(k=se,h?(z=Ht(a,x),z!=null&&w.unshift(xa(a,z,k))):h||(z=Ht(a,x),z!=null&&w.push(xa(a,z,k)))),a=a.return}w.length!==0&&t.push({event:i,listeners:w})}var Ug=/\r\n?/g,kg=/\u0000|\uFFFD/g;function tf(t){return(typeof t=="string"?t:""+t).replace(Ug,`
`).replace(kg,"")}function mo(t,i,a){if(i=tf(i),tf(t)!==i&&a)throw Error(n(425))}function xo(){}var fc=null,pc=null;function mc(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var xc=typeof setTimeout=="function"?setTimeout:void 0,jg=typeof clearTimeout=="function"?clearTimeout:void 0,nf=typeof Promise=="function"?Promise:void 0,Og=typeof queueMicrotask=="function"?queueMicrotask:typeof nf<"u"?function(t){return nf.resolve(null).then(t).catch(Bg)}:xc;function Bg(t){setTimeout(function(){throw t})}function gc(t,i){var a=i,c=0;do{var h=a.nextSibling;if(t.removeChild(a),h&&h.nodeType===8)if(a=h.data,a==="/$"){if(c===0){t.removeChild(h),aa(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=h}while(a);aa(i)}function nr(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return t}function rf(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return t;i--}else a==="/$"&&i++}t=t.previousSibling}return null}var us=Math.random().toString(36).slice(2),Si="__reactFiber$"+us,ga="__reactProps$"+us,Ri="__reactContainer$"+us,vc="__reactEvents$"+us,zg="__reactListeners$"+us,Vg="__reactHandles$"+us;function Rr(t){var i=t[Si];if(i)return i;for(var a=t.parentNode;a;){if(i=a[Ri]||a[Si]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(t=rf(t);t!==null;){if(a=t[Si])return a;t=rf(t)}return i}t=a,a=t.parentNode}return null}function va(t){return t=t[Si]||t[Ri],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ds(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function go(t){return t[ga]||null}var _c=[],hs=-1;function ir(t){return{current:t}}function kt(t){0>hs||(t.current=_c[hs],_c[hs]=null,hs--)}function Ft(t,i){hs++,_c[hs]=t.current,t.current=i}var rr={},mn=ir(rr),Tn=ir(!1),Pr=rr;function fs(t,i){var a=t.type.contextTypes;if(!a)return rr;var c=t.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var h={},x;for(x in a)h[x]=i[x];return c&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=h),h}function Nn(t){return t=t.childContextTypes,t!=null}function vo(){kt(Tn),kt(mn)}function sf(t,i,a){if(mn.current!==rr)throw Error(n(168));Ft(mn,i),Ft(Tn,a)}function af(t,i,a){var c=t.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var h in c)if(!(h in i))throw Error(n(108,_e(t)||"Unknown",h));return oe({},a,c)}function _o(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||rr,Pr=mn.current,Ft(mn,t),Ft(Tn,Tn.current),!0}function of(t,i,a){var c=t.stateNode;if(!c)throw Error(n(169));a?(t=af(t,i,Pr),c.__reactInternalMemoizedMergedChildContext=t,kt(Tn),kt(mn),Ft(mn,t)):kt(Tn),Ft(Tn,a)}var Pi=null,yo=!1,yc=!1;function lf(t){Pi===null?Pi=[t]:Pi.push(t)}function Hg(t){yo=!0,lf(t)}function sr(){if(!yc&&Pi!==null){yc=!0;var t=0,i=Dt;try{var a=Pi;for(Dt=1;t<a.length;t++){var c=a[t];do c=c(!0);while(c!==null)}Pi=null,yo=!1}catch(h){throw Pi!==null&&(Pi=Pi.slice(t+1)),ae(Ve,sr),h}finally{Dt=i,yc=!1}}return null}var ps=[],ms=0,So=null,Mo=0,qn=[],Yn=0,Dr=null,Di=1,Li="";function Lr(t,i){ps[ms++]=Mo,ps[ms++]=So,So=t,Mo=i}function cf(t,i,a){qn[Yn++]=Di,qn[Yn++]=Li,qn[Yn++]=Dr,Dr=t;var c=Di;t=Li;var h=32-dt(c)-1;c&=~(1<<h),a+=1;var x=32-dt(i)+h;if(30<x){var w=h-h%5;x=(c&(1<<w)-1).toString(32),c>>=w,h-=w,Di=1<<32-dt(i)+h|a<<h|c,Li=x+t}else Di=1<<x|a<<h|c,Li=t}function Sc(t){t.return!==null&&(Lr(t,1),cf(t,1,0))}function Mc(t){for(;t===So;)So=ps[--ms],ps[ms]=null,Mo=ps[--ms],ps[ms]=null;for(;t===Dr;)Dr=qn[--Yn],qn[Yn]=null,Li=qn[--Yn],qn[Yn]=null,Di=qn[--Yn],qn[Yn]=null}var jn=null,On=null,Ot=!1,ai=null;function uf(t,i){var a=Qn(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=t,i=t.deletions,i===null?(t.deletions=[a],t.flags|=16):i.push(a)}function df(t,i){switch(t.tag){case 5:var a=t.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(t.stateNode=i,jn=t,On=nr(i.firstChild),!0):!1;case 6:return i=t.pendingProps===""||i.nodeType!==3?null:i,i!==null?(t.stateNode=i,jn=t,On=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Dr!==null?{id:Di,overflow:Li}:null,t.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=Qn(18,null,null,0),a.stateNode=i,a.return=t,t.child=a,jn=t,On=null,!0):!1;default:return!1}}function wc(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Ec(t){if(Ot){var i=On;if(i){var a=i;if(!df(t,i)){if(wc(t))throw Error(n(418));i=nr(a.nextSibling);var c=jn;i&&df(t,i)?uf(c,a):(t.flags=t.flags&-4097|2,Ot=!1,jn=t)}}else{if(wc(t))throw Error(n(418));t.flags=t.flags&-4097|2,Ot=!1,jn=t}}}function hf(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;jn=t}function wo(t){if(t!==jn)return!1;if(!Ot)return hf(t),Ot=!0,!1;var i;if((i=t.tag!==3)&&!(i=t.tag!==5)&&(i=t.type,i=i!=="head"&&i!=="body"&&!mc(t.type,t.memoizedProps)),i&&(i=On)){if(wc(t))throw ff(),Error(n(418));for(;i;)uf(t,i),i=nr(i.nextSibling)}if(hf(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,i=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"){if(i===0){On=nr(t.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}t=t.nextSibling}On=null}}else On=jn?nr(t.stateNode.nextSibling):null;return!0}function ff(){for(var t=On;t;)t=nr(t.nextSibling)}function xs(){On=jn=null,Ot=!1}function bc(t){ai===null?ai=[t]:ai.push(t)}var Gg=C.ReactCurrentBatchConfig;function _a(t,i,a){if(t=a.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(n(309));var c=a.stateNode}if(!c)throw Error(n(147,t));var h=c,x=""+t;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===x?i.ref:(i=function(w){var k=h.refs;w===null?delete k[x]:k[x]=w},i._stringRef=x,i)}if(typeof t!="string")throw Error(n(284));if(!a._owner)throw Error(n(290,t))}return t}function Eo(t,i){throw t=Object.prototype.toString.call(i),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t))}function pf(t){var i=t._init;return i(t._payload)}function mf(t){function i(K,V){if(t){var ee=K.deletions;ee===null?(K.deletions=[V],K.flags|=16):ee.push(V)}}function a(K,V){if(!t)return null;for(;V!==null;)i(K,V),V=V.sibling;return null}function c(K,V){for(K=new Map;V!==null;)V.key!==null?K.set(V.key,V):K.set(V.index,V),V=V.sibling;return K}function h(K,V){return K=fr(K,V),K.index=0,K.sibling=null,K}function x(K,V,ee){return K.index=ee,t?(ee=K.alternate,ee!==null?(ee=ee.index,ee<V?(K.flags|=2,V):ee):(K.flags|=2,V)):(K.flags|=1048576,V)}function w(K){return t&&K.alternate===null&&(K.flags|=2),K}function k(K,V,ee,Ce){return V===null||V.tag!==6?(V=xu(ee,K.mode,Ce),V.return=K,V):(V=h(V,ee),V.return=K,V)}function z(K,V,ee,Ce){var qe=ee.type;return qe===O?Se(K,V,ee.props.children,Ce,ee.key):V!==null&&(V.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===H&&pf(qe)===V.type)?(Ce=h(V,ee.props),Ce.ref=_a(K,V,ee),Ce.return=K,Ce):(Ce=Yo(ee.type,ee.key,ee.props,null,K.mode,Ce),Ce.ref=_a(K,V,ee),Ce.return=K,Ce)}function se(K,V,ee,Ce){return V===null||V.tag!==4||V.stateNode.containerInfo!==ee.containerInfo||V.stateNode.implementation!==ee.implementation?(V=gu(ee,K.mode,Ce),V.return=K,V):(V=h(V,ee.children||[]),V.return=K,V)}function Se(K,V,ee,Ce,qe){return V===null||V.tag!==7?(V=zr(ee,K.mode,Ce,qe),V.return=K,V):(V=h(V,ee),V.return=K,V)}function Me(K,V,ee){if(typeof V=="string"&&V!==""||typeof V=="number")return V=xu(""+V,K.mode,ee),V.return=K,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case Q:return ee=Yo(V.type,V.key,V.props,null,K.mode,ee),ee.ref=_a(K,null,V),ee.return=K,ee;case B:return V=gu(V,K.mode,ee),V.return=K,V;case H:var Ce=V._init;return Me(K,Ce(V._payload),ee)}if(Ye(V)||ce(V))return V=zr(V,K.mode,ee,null),V.return=K,V;Eo(K,V)}return null}function ye(K,V,ee,Ce){var qe=V!==null?V.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number")return qe!==null?null:k(K,V,""+ee,Ce);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case Q:return ee.key===qe?z(K,V,ee,Ce):null;case B:return ee.key===qe?se(K,V,ee,Ce):null;case H:return qe=ee._init,ye(K,V,qe(ee._payload),Ce)}if(Ye(ee)||ce(ee))return qe!==null?null:Se(K,V,ee,Ce,null);Eo(K,ee)}return null}function Ue(K,V,ee,Ce,qe){if(typeof Ce=="string"&&Ce!==""||typeof Ce=="number")return K=K.get(ee)||null,k(V,K,""+Ce,qe);if(typeof Ce=="object"&&Ce!==null){switch(Ce.$$typeof){case Q:return K=K.get(Ce.key===null?ee:Ce.key)||null,z(V,K,Ce,qe);case B:return K=K.get(Ce.key===null?ee:Ce.key)||null,se(V,K,Ce,qe);case H:var Je=Ce._init;return Ue(K,V,ee,Je(Ce._payload),qe)}if(Ye(Ce)||ce(Ce))return K=K.get(ee)||null,Se(V,K,Ce,qe,null);Eo(V,Ce)}return null}function Be(K,V,ee,Ce){for(var qe=null,Je=null,et=V,st=V=0,an=null;et!==null&&st<ee.length;st++){et.index>st?(an=et,et=null):an=et.sibling;var Tt=ye(K,et,ee[st],Ce);if(Tt===null){et===null&&(et=an);break}t&&et&&Tt.alternate===null&&i(K,et),V=x(Tt,V,st),Je===null?qe=Tt:Je.sibling=Tt,Je=Tt,et=an}if(st===ee.length)return a(K,et),Ot&&Lr(K,st),qe;if(et===null){for(;st<ee.length;st++)et=Me(K,ee[st],Ce),et!==null&&(V=x(et,V,st),Je===null?qe=et:Je.sibling=et,Je=et);return Ot&&Lr(K,st),qe}for(et=c(K,et);st<ee.length;st++)an=Ue(et,K,st,ee[st],Ce),an!==null&&(t&&an.alternate!==null&&et.delete(an.key===null?st:an.key),V=x(an,V,st),Je===null?qe=an:Je.sibling=an,Je=an);return t&&et.forEach(function(pr){return i(K,pr)}),Ot&&Lr(K,st),qe}function He(K,V,ee,Ce){var qe=ce(ee);if(typeof qe!="function")throw Error(n(150));if(ee=qe.call(ee),ee==null)throw Error(n(151));for(var Je=qe=null,et=V,st=V=0,an=null,Tt=ee.next();et!==null&&!Tt.done;st++,Tt=ee.next()){et.index>st?(an=et,et=null):an=et.sibling;var pr=ye(K,et,Tt.value,Ce);if(pr===null){et===null&&(et=an);break}t&&et&&pr.alternate===null&&i(K,et),V=x(pr,V,st),Je===null?qe=pr:Je.sibling=pr,Je=pr,et=an}if(Tt.done)return a(K,et),Ot&&Lr(K,st),qe;if(et===null){for(;!Tt.done;st++,Tt=ee.next())Tt=Me(K,Tt.value,Ce),Tt!==null&&(V=x(Tt,V,st),Je===null?qe=Tt:Je.sibling=Tt,Je=Tt);return Ot&&Lr(K,st),qe}for(et=c(K,et);!Tt.done;st++,Tt=ee.next())Tt=Ue(et,K,st,Tt.value,Ce),Tt!==null&&(t&&Tt.alternate!==null&&et.delete(Tt.key===null?st:Tt.key),V=x(Tt,V,st),Je===null?qe=Tt:Je.sibling=Tt,Je=Tt);return t&&et.forEach(function(w0){return i(K,w0)}),Ot&&Lr(K,st),qe}function Yt(K,V,ee,Ce){if(typeof ee=="object"&&ee!==null&&ee.type===O&&ee.key===null&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case Q:e:{for(var qe=ee.key,Je=V;Je!==null;){if(Je.key===qe){if(qe=ee.type,qe===O){if(Je.tag===7){a(K,Je.sibling),V=h(Je,ee.props.children),V.return=K,K=V;break e}}else if(Je.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===H&&pf(qe)===Je.type){a(K,Je.sibling),V=h(Je,ee.props),V.ref=_a(K,Je,ee),V.return=K,K=V;break e}a(K,Je);break}else i(K,Je);Je=Je.sibling}ee.type===O?(V=zr(ee.props.children,K.mode,Ce,ee.key),V.return=K,K=V):(Ce=Yo(ee.type,ee.key,ee.props,null,K.mode,Ce),Ce.ref=_a(K,V,ee),Ce.return=K,K=Ce)}return w(K);case B:e:{for(Je=ee.key;V!==null;){if(V.key===Je)if(V.tag===4&&V.stateNode.containerInfo===ee.containerInfo&&V.stateNode.implementation===ee.implementation){a(K,V.sibling),V=h(V,ee.children||[]),V.return=K,K=V;break e}else{a(K,V);break}else i(K,V);V=V.sibling}V=gu(ee,K.mode,Ce),V.return=K,K=V}return w(K);case H:return Je=ee._init,Yt(K,V,Je(ee._payload),Ce)}if(Ye(ee))return Be(K,V,ee,Ce);if(ce(ee))return He(K,V,ee,Ce);Eo(K,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"?(ee=""+ee,V!==null&&V.tag===6?(a(K,V.sibling),V=h(V,ee),V.return=K,K=V):(a(K,V),V=xu(ee,K.mode,Ce),V.return=K,K=V),w(K)):a(K,V)}return Yt}var gs=mf(!0),xf=mf(!1),bo=ir(null),To=null,vs=null,Tc=null;function Nc(){Tc=vs=To=null}function Ac(t){var i=bo.current;kt(bo),t._currentValue=i}function Cc(t,i,a){for(;t!==null;){var c=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),t===a)break;t=t.return}}function _s(t,i){To=t,Tc=vs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&i)!==0&&(An=!0),t.firstContext=null)}function $n(t){var i=t._currentValue;if(Tc!==t)if(t={context:t,memoizedValue:i,next:null},vs===null){if(To===null)throw Error(n(308));vs=t,To.dependencies={lanes:0,firstContext:t}}else vs=vs.next=t;return i}var Ir=null;function Rc(t){Ir===null?Ir=[t]:Ir.push(t)}function gf(t,i,a,c){var h=i.interleaved;return h===null?(a.next=a,Rc(i)):(a.next=h.next,h.next=a),i.interleaved=a,Ii(t,c)}function Ii(t,i){t.lanes|=i;var a=t.alternate;for(a!==null&&(a.lanes|=i),a=t,t=t.return;t!==null;)t.childLanes|=i,a=t.alternate,a!==null&&(a.childLanes|=i),a=t,t=t.return;return a.tag===3?a.stateNode:null}var ar=!1;function Pc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function vf(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Fi(t,i){return{eventTime:t,lane:i,tag:0,payload:null,callback:null,next:null}}function or(t,i,a){var c=t.updateQueue;if(c===null)return null;if(c=c.shared,(wt&2)!==0){var h=c.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),c.pending=i,Ii(t,a)}return h=c.interleaved,h===null?(i.next=i,Rc(c)):(i.next=h.next,h.next=i),c.interleaved=i,Ii(t,a)}function No(t,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=t.pendingLanes,a|=c,i.lanes=a,Wl(t,a)}}function _f(t,i){var a=t.updateQueue,c=t.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var h=null,x=null;if(a=a.firstBaseUpdate,a!==null){do{var w={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};x===null?h=x=w:x=x.next=w,a=a.next}while(a!==null);x===null?h=x=i:x=x.next=i}else h=x=i;a={baseState:c.baseState,firstBaseUpdate:h,lastBaseUpdate:x,shared:c.shared,effects:c.effects},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=i:t.next=i,a.lastBaseUpdate=i}function Ao(t,i,a,c){var h=t.updateQueue;ar=!1;var x=h.firstBaseUpdate,w=h.lastBaseUpdate,k=h.shared.pending;if(k!==null){h.shared.pending=null;var z=k,se=z.next;z.next=null,w===null?x=se:w.next=se,w=z;var Se=t.alternate;Se!==null&&(Se=Se.updateQueue,k=Se.lastBaseUpdate,k!==w&&(k===null?Se.firstBaseUpdate=se:k.next=se,Se.lastBaseUpdate=z))}if(x!==null){var Me=h.baseState;w=0,Se=se=z=null,k=x;do{var ye=k.lane,Ue=k.eventTime;if((c&ye)===ye){Se!==null&&(Se=Se.next={eventTime:Ue,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var Be=t,He=k;switch(ye=i,Ue=a,He.tag){case 1:if(Be=He.payload,typeof Be=="function"){Me=Be.call(Ue,Me,ye);break e}Me=Be;break e;case 3:Be.flags=Be.flags&-65537|128;case 0:if(Be=He.payload,ye=typeof Be=="function"?Be.call(Ue,Me,ye):Be,ye==null)break e;Me=oe({},Me,ye);break e;case 2:ar=!0}}k.callback!==null&&k.lane!==0&&(t.flags|=64,ye=h.effects,ye===null?h.effects=[k]:ye.push(k))}else Ue={eventTime:Ue,lane:ye,tag:k.tag,payload:k.payload,callback:k.callback,next:null},Se===null?(se=Se=Ue,z=Me):Se=Se.next=Ue,w|=ye;if(k=k.next,k===null){if(k=h.shared.pending,k===null)break;ye=k,k=ye.next,ye.next=null,h.lastBaseUpdate=ye,h.shared.pending=null}}while(!0);if(Se===null&&(z=Me),h.baseState=z,h.firstBaseUpdate=se,h.lastBaseUpdate=Se,i=h.shared.interleaved,i!==null){h=i;do w|=h.lane,h=h.next;while(h!==i)}else x===null&&(h.shared.lanes=0);kr|=w,t.lanes=w,t.memoizedState=Me}}function yf(t,i,a){if(t=i.effects,i.effects=null,t!==null)for(i=0;i<t.length;i++){var c=t[i],h=c.callback;if(h!==null){if(c.callback=null,c=a,typeof h!="function")throw Error(n(191,h));h.call(c)}}}var ya={},Mi=ir(ya),Sa=ir(ya),Ma=ir(ya);function Fr(t){if(t===ya)throw Error(n(174));return t}function Dc(t,i){switch(Ft(Ma,i),Ft(Sa,t),Ft(Mi,ya),t=i.nodeType,t){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:ze(null,"");break;default:t=t===8?i.parentNode:i,i=t.namespaceURI||null,t=t.tagName,i=ze(i,t)}kt(Mi),Ft(Mi,i)}function ys(){kt(Mi),kt(Sa),kt(Ma)}function Sf(t){Fr(Ma.current);var i=Fr(Mi.current),a=ze(i,t.type);i!==a&&(Ft(Sa,t),Ft(Mi,a))}function Lc(t){Sa.current===t&&(kt(Mi),kt(Sa))}var zt=ir(0);function Co(t){for(var i=t;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Ic=[];function Fc(){for(var t=0;t<Ic.length;t++)Ic[t]._workInProgressVersionPrimary=null;Ic.length=0}var Ro=C.ReactCurrentDispatcher,Uc=C.ReactCurrentBatchConfig,Ur=0,Vt=null,Jt=null,rn=null,Po=!1,wa=!1,Ea=0,Wg=0;function xn(){throw Error(n(321))}function kc(t,i){if(i===null)return!1;for(var a=0;a<i.length&&a<t.length;a++)if(!si(t[a],i[a]))return!1;return!0}function jc(t,i,a,c,h,x){if(Ur=x,Vt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Ro.current=t===null||t.memoizedState===null?$g:Kg,t=a(c,h),wa){x=0;do{if(wa=!1,Ea=0,25<=x)throw Error(n(301));x+=1,rn=Jt=null,i.updateQueue=null,Ro.current=Zg,t=a(c,h)}while(wa)}if(Ro.current=Io,i=Jt!==null&&Jt.next!==null,Ur=0,rn=Jt=Vt=null,Po=!1,i)throw Error(n(300));return t}function Oc(){var t=Ea!==0;return Ea=0,t}function wi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?Vt.memoizedState=rn=t:rn=rn.next=t,rn}function Kn(){if(Jt===null){var t=Vt.alternate;t=t!==null?t.memoizedState:null}else t=Jt.next;var i=rn===null?Vt.memoizedState:rn.next;if(i!==null)rn=i,Jt=t;else{if(t===null)throw Error(n(310));Jt=t,t={memoizedState:Jt.memoizedState,baseState:Jt.baseState,baseQueue:Jt.baseQueue,queue:Jt.queue,next:null},rn===null?Vt.memoizedState=rn=t:rn=rn.next=t}return rn}function ba(t,i){return typeof i=="function"?i(t):i}function Bc(t){var i=Kn(),a=i.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var c=Jt,h=c.baseQueue,x=a.pending;if(x!==null){if(h!==null){var w=h.next;h.next=x.next,x.next=w}c.baseQueue=h=x,a.pending=null}if(h!==null){x=h.next,c=c.baseState;var k=w=null,z=null,se=x;do{var Se=se.lane;if((Ur&Se)===Se)z!==null&&(z=z.next={lane:0,action:se.action,hasEagerState:se.hasEagerState,eagerState:se.eagerState,next:null}),c=se.hasEagerState?se.eagerState:t(c,se.action);else{var Me={lane:Se,action:se.action,hasEagerState:se.hasEagerState,eagerState:se.eagerState,next:null};z===null?(k=z=Me,w=c):z=z.next=Me,Vt.lanes|=Se,kr|=Se}se=se.next}while(se!==null&&se!==x);z===null?w=c:z.next=k,si(c,i.memoizedState)||(An=!0),i.memoizedState=c,i.baseState=w,i.baseQueue=z,a.lastRenderedState=c}if(t=a.interleaved,t!==null){h=t;do x=h.lane,Vt.lanes|=x,kr|=x,h=h.next;while(h!==t)}else h===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function zc(t){var i=Kn(),a=i.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var c=a.dispatch,h=a.pending,x=i.memoizedState;if(h!==null){a.pending=null;var w=h=h.next;do x=t(x,w.action),w=w.next;while(w!==h);si(x,i.memoizedState)||(An=!0),i.memoizedState=x,i.baseQueue===null&&(i.baseState=x),a.lastRenderedState=x}return[x,c]}function Mf(){}function wf(t,i){var a=Vt,c=Kn(),h=i(),x=!si(c.memoizedState,h);if(x&&(c.memoizedState=h,An=!0),c=c.queue,Vc(Tf.bind(null,a,c,t),[t]),c.getSnapshot!==i||x||rn!==null&&rn.memoizedState.tag&1){if(a.flags|=2048,Ta(9,bf.bind(null,a,c,h,i),void 0,null),sn===null)throw Error(n(349));(Ur&30)!==0||Ef(a,i,h)}return h}function Ef(t,i,a){t.flags|=16384,t={getSnapshot:i,value:a},i=Vt.updateQueue,i===null?(i={lastEffect:null,stores:null},Vt.updateQueue=i,i.stores=[t]):(a=i.stores,a===null?i.stores=[t]:a.push(t))}function bf(t,i,a,c){i.value=a,i.getSnapshot=c,Nf(i)&&Af(t)}function Tf(t,i,a){return a(function(){Nf(i)&&Af(t)})}function Nf(t){var i=t.getSnapshot;t=t.value;try{var a=i();return!si(t,a)}catch{return!0}}function Af(t){var i=Ii(t,1);i!==null&&ui(i,t,1,-1)}function Cf(t){var i=wi();return typeof t=="function"&&(t=t()),i.memoizedState=i.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:t},i.queue=t,t=t.dispatch=Yg.bind(null,Vt,t),[i.memoizedState,t]}function Ta(t,i,a,c){return t={tag:t,create:i,destroy:a,deps:c,next:null},i=Vt.updateQueue,i===null?(i={lastEffect:null,stores:null},Vt.updateQueue=i,i.lastEffect=t.next=t):(a=i.lastEffect,a===null?i.lastEffect=t.next=t:(c=a.next,a.next=t,t.next=c,i.lastEffect=t)),t}function Rf(){return Kn().memoizedState}function Do(t,i,a,c){var h=wi();Vt.flags|=t,h.memoizedState=Ta(1|i,a,void 0,c===void 0?null:c)}function Lo(t,i,a,c){var h=Kn();c=c===void 0?null:c;var x=void 0;if(Jt!==null){var w=Jt.memoizedState;if(x=w.destroy,c!==null&&kc(c,w.deps)){h.memoizedState=Ta(i,a,x,c);return}}Vt.flags|=t,h.memoizedState=Ta(1|i,a,x,c)}function Pf(t,i){return Do(8390656,8,t,i)}function Vc(t,i){return Lo(2048,8,t,i)}function Df(t,i){return Lo(4,2,t,i)}function Lf(t,i){return Lo(4,4,t,i)}function If(t,i){if(typeof i=="function")return t=t(),i(t),function(){i(null)};if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Ff(t,i,a){return a=a!=null?a.concat([t]):null,Lo(4,4,If.bind(null,i,t),a)}function Hc(){}function Uf(t,i){var a=Kn();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&kc(i,c[1])?c[0]:(a.memoizedState=[t,i],t)}function kf(t,i){var a=Kn();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&kc(i,c[1])?c[0]:(t=t(),a.memoizedState=[t,i],t)}function jf(t,i,a){return(Ur&21)===0?(t.baseState&&(t.baseState=!1,An=!0),t.memoizedState=a):(si(a,i)||(a=Sn(),Vt.lanes|=a,kr|=a,t.baseState=!0),i)}function Xg(t,i){var a=Dt;Dt=a!==0&&4>a?a:4,t(!0);var c=Uc.transition;Uc.transition={};try{t(!1),i()}finally{Dt=a,Uc.transition=c}}function Of(){return Kn().memoizedState}function qg(t,i,a){var c=dr(t);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},Bf(t))zf(i,a);else if(a=gf(t,i,a,c),a!==null){var h=wn();ui(a,t,c,h),Vf(a,i,c)}}function Yg(t,i,a){var c=dr(t),h={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(Bf(t))zf(i,h);else{var x=t.alternate;if(t.lanes===0&&(x===null||x.lanes===0)&&(x=i.lastRenderedReducer,x!==null))try{var w=i.lastRenderedState,k=x(w,a);if(h.hasEagerState=!0,h.eagerState=k,si(k,w)){var z=i.interleaved;z===null?(h.next=h,Rc(i)):(h.next=z.next,z.next=h),i.interleaved=h;return}}catch{}finally{}a=gf(t,i,h,c),a!==null&&(h=wn(),ui(a,t,c,h),Vf(a,i,c))}}function Bf(t){var i=t.alternate;return t===Vt||i!==null&&i===Vt}function zf(t,i){wa=Po=!0;var a=t.pending;a===null?i.next=i:(i.next=a.next,a.next=i),t.pending=i}function Vf(t,i,a){if((a&4194240)!==0){var c=i.lanes;c&=t.pendingLanes,a|=c,i.lanes=a,Wl(t,a)}}var Io={readContext:$n,useCallback:xn,useContext:xn,useEffect:xn,useImperativeHandle:xn,useInsertionEffect:xn,useLayoutEffect:xn,useMemo:xn,useReducer:xn,useRef:xn,useState:xn,useDebugValue:xn,useDeferredValue:xn,useTransition:xn,useMutableSource:xn,useSyncExternalStore:xn,useId:xn,unstable_isNewReconciler:!1},$g={readContext:$n,useCallback:function(t,i){return wi().memoizedState=[t,i===void 0?null:i],t},useContext:$n,useEffect:Pf,useImperativeHandle:function(t,i,a){return a=a!=null?a.concat([t]):null,Do(4194308,4,If.bind(null,i,t),a)},useLayoutEffect:function(t,i){return Do(4194308,4,t,i)},useInsertionEffect:function(t,i){return Do(4,2,t,i)},useMemo:function(t,i){var a=wi();return i=i===void 0?null:i,t=t(),a.memoizedState=[t,i],t},useReducer:function(t,i,a){var c=wi();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},c.queue=t,t=t.dispatch=qg.bind(null,Vt,t),[c.memoizedState,t]},useRef:function(t){var i=wi();return t={current:t},i.memoizedState=t},useState:Cf,useDebugValue:Hc,useDeferredValue:function(t){return wi().memoizedState=t},useTransition:function(){var t=Cf(!1),i=t[0];return t=Xg.bind(null,t[1]),wi().memoizedState=t,[i,t]},useMutableSource:function(){},useSyncExternalStore:function(t,i,a){var c=Vt,h=wi();if(Ot){if(a===void 0)throw Error(n(407));a=a()}else{if(a=i(),sn===null)throw Error(n(349));(Ur&30)!==0||Ef(c,i,a)}h.memoizedState=a;var x={value:a,getSnapshot:i};return h.queue=x,Pf(Tf.bind(null,c,x,t),[t]),c.flags|=2048,Ta(9,bf.bind(null,c,x,a,i),void 0,null),a},useId:function(){var t=wi(),i=sn.identifierPrefix;if(Ot){var a=Li,c=Di;a=(c&~(1<<32-dt(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Ea++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=Wg++,i=":"+i+"r"+a.toString(32)+":";return t.memoizedState=i},unstable_isNewReconciler:!1},Kg={readContext:$n,useCallback:Uf,useContext:$n,useEffect:Vc,useImperativeHandle:Ff,useInsertionEffect:Df,useLayoutEffect:Lf,useMemo:kf,useReducer:Bc,useRef:Rf,useState:function(){return Bc(ba)},useDebugValue:Hc,useDeferredValue:function(t){var i=Kn();return jf(i,Jt.memoizedState,t)},useTransition:function(){var t=Bc(ba)[0],i=Kn().memoizedState;return[t,i]},useMutableSource:Mf,useSyncExternalStore:wf,useId:Of,unstable_isNewReconciler:!1},Zg={readContext:$n,useCallback:Uf,useContext:$n,useEffect:Vc,useImperativeHandle:Ff,useInsertionEffect:Df,useLayoutEffect:Lf,useMemo:kf,useReducer:zc,useRef:Rf,useState:function(){return zc(ba)},useDebugValue:Hc,useDeferredValue:function(t){var i=Kn();return Jt===null?i.memoizedState=t:jf(i,Jt.memoizedState,t)},useTransition:function(){var t=zc(ba)[0],i=Kn().memoizedState;return[t,i]},useMutableSource:Mf,useSyncExternalStore:wf,useId:Of,unstable_isNewReconciler:!1};function oi(t,i){if(t&&t.defaultProps){i=oe({},i),t=t.defaultProps;for(var a in t)i[a]===void 0&&(i[a]=t[a]);return i}return i}function Gc(t,i,a,c){i=t.memoizedState,a=a(c,i),a=a==null?i:oe({},i,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Fo={isMounted:function(t){return(t=t._reactInternals)?_i(t)===t:!1},enqueueSetState:function(t,i,a){t=t._reactInternals;var c=wn(),h=dr(t),x=Fi(c,h);x.payload=i,a!=null&&(x.callback=a),i=or(t,x,h),i!==null&&(ui(i,t,h,c),No(i,t,h))},enqueueReplaceState:function(t,i,a){t=t._reactInternals;var c=wn(),h=dr(t),x=Fi(c,h);x.tag=1,x.payload=i,a!=null&&(x.callback=a),i=or(t,x,h),i!==null&&(ui(i,t,h,c),No(i,t,h))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var a=wn(),c=dr(t),h=Fi(a,c);h.tag=2,i!=null&&(h.callback=i),i=or(t,h,c),i!==null&&(ui(i,t,c,a),No(i,t,c))}};function Hf(t,i,a,c,h,x,w){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(c,x,w):i.prototype&&i.prototype.isPureReactComponent?!ha(a,c)||!ha(h,x):!0}function Gf(t,i,a){var c=!1,h=rr,x=i.contextType;return typeof x=="object"&&x!==null?x=$n(x):(h=Nn(i)?Pr:mn.current,c=i.contextTypes,x=(c=c!=null)?fs(t,h):rr),i=new i(a,x),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Fo,t.stateNode=i,i._reactInternals=t,c&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=h,t.__reactInternalMemoizedMaskedChildContext=x),i}function Wf(t,i,a,c){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==t&&Fo.enqueueReplaceState(i,i.state,null)}function Wc(t,i,a,c){var h=t.stateNode;h.props=a,h.state=t.memoizedState,h.refs={},Pc(t);var x=i.contextType;typeof x=="object"&&x!==null?h.context=$n(x):(x=Nn(i)?Pr:mn.current,h.context=fs(t,x)),h.state=t.memoizedState,x=i.getDerivedStateFromProps,typeof x=="function"&&(Gc(t,i,x,a),h.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(i=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),i!==h.state&&Fo.enqueueReplaceState(h,h.state,null),Ao(t,a,h,c),h.state=t.memoizedState),typeof h.componentDidMount=="function"&&(t.flags|=4194308)}function Ss(t,i){try{var a="",c=i;do a+=pe(c),c=c.return;while(c);var h=a}catch(x){h=`
Error generating stack: `+x.message+`
`+x.stack}return{value:t,source:i,stack:h,digest:null}}function Xc(t,i,a){return{value:t,source:null,stack:a??null,digest:i??null}}function qc(t,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var Qg=typeof WeakMap=="function"?WeakMap:Map;function Xf(t,i,a){a=Fi(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){Vo||(Vo=!0,lu=c),qc(t,i)},a}function qf(t,i,a){a=Fi(-1,a),a.tag=3;var c=t.type.getDerivedStateFromError;if(typeof c=="function"){var h=i.value;a.payload=function(){return c(h)},a.callback=function(){qc(t,i)}}var x=t.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(a.callback=function(){qc(t,i),typeof c!="function"&&(cr===null?cr=new Set([this]):cr.add(this));var w=i.stack;this.componentDidCatch(i.value,{componentStack:w!==null?w:""})}),a}function Yf(t,i,a){var c=t.pingCache;if(c===null){c=t.pingCache=new Qg;var h=new Set;c.set(i,h)}else h=c.get(i),h===void 0&&(h=new Set,c.set(i,h));h.has(a)||(h.add(a),t=h0.bind(null,t,i,a),i.then(t,t))}function $f(t){do{var i;if((i=t.tag===13)&&(i=t.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return t;t=t.return}while(t!==null);return null}function Kf(t,i,a,c,h){return(t.mode&1)===0?(t===i?t.flags|=65536:(t.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Fi(-1,1),i.tag=2,or(a,i,1))),a.lanes|=1),t):(t.flags|=65536,t.lanes=h,t)}var Jg=C.ReactCurrentOwner,An=!1;function Mn(t,i,a,c){i.child=t===null?xf(i,null,a,c):gs(i,t.child,a,c)}function Zf(t,i,a,c,h){a=a.render;var x=i.ref;return _s(i,h),c=jc(t,i,a,c,x,h),a=Oc(),t!==null&&!An?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~h,Ui(t,i,h)):(Ot&&a&&Sc(i),i.flags|=1,Mn(t,i,c,h),i.child)}function Qf(t,i,a,c,h){if(t===null){var x=a.type;return typeof x=="function"&&!mu(x)&&x.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=x,Jf(t,i,x,c,h)):(t=Yo(a.type,null,c,i,i.mode,h),t.ref=i.ref,t.return=i,i.child=t)}if(x=t.child,(t.lanes&h)===0){var w=x.memoizedProps;if(a=a.compare,a=a!==null?a:ha,a(w,c)&&t.ref===i.ref)return Ui(t,i,h)}return i.flags|=1,t=fr(x,c),t.ref=i.ref,t.return=i,i.child=t}function Jf(t,i,a,c,h){if(t!==null){var x=t.memoizedProps;if(ha(x,c)&&t.ref===i.ref)if(An=!1,i.pendingProps=c=x,(t.lanes&h)!==0)(t.flags&131072)!==0&&(An=!0);else return i.lanes=t.lanes,Ui(t,i,h)}return Yc(t,i,a,c,h)}function ep(t,i,a){var c=i.pendingProps,h=c.children,x=t!==null?t.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ft(ws,Bn),Bn|=a;else{if((a&1073741824)===0)return t=x!==null?x.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:t,cachePool:null,transitions:null},i.updateQueue=null,Ft(ws,Bn),Bn|=t,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=x!==null?x.baseLanes:a,Ft(ws,Bn),Bn|=c}else x!==null?(c=x.baseLanes|a,i.memoizedState=null):c=a,Ft(ws,Bn),Bn|=c;return Mn(t,i,h,a),i.child}function tp(t,i){var a=i.ref;(t===null&&a!==null||t!==null&&t.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Yc(t,i,a,c,h){var x=Nn(a)?Pr:mn.current;return x=fs(i,x),_s(i,h),a=jc(t,i,a,c,x,h),c=Oc(),t!==null&&!An?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~h,Ui(t,i,h)):(Ot&&c&&Sc(i),i.flags|=1,Mn(t,i,a,h),i.child)}function np(t,i,a,c,h){if(Nn(a)){var x=!0;_o(i)}else x=!1;if(_s(i,h),i.stateNode===null)ko(t,i),Gf(i,a,c),Wc(i,a,c,h),c=!0;else if(t===null){var w=i.stateNode,k=i.memoizedProps;w.props=k;var z=w.context,se=a.contextType;typeof se=="object"&&se!==null?se=$n(se):(se=Nn(a)?Pr:mn.current,se=fs(i,se));var Se=a.getDerivedStateFromProps,Me=typeof Se=="function"||typeof w.getSnapshotBeforeUpdate=="function";Me||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(k!==c||z!==se)&&Wf(i,w,c,se),ar=!1;var ye=i.memoizedState;w.state=ye,Ao(i,c,w,h),z=i.memoizedState,k!==c||ye!==z||Tn.current||ar?(typeof Se=="function"&&(Gc(i,a,Se,c),z=i.memoizedState),(k=ar||Hf(i,a,k,c,ye,z,se))?(Me||typeof w.UNSAFE_componentWillMount!="function"&&typeof w.componentWillMount!="function"||(typeof w.componentWillMount=="function"&&w.componentWillMount(),typeof w.UNSAFE_componentWillMount=="function"&&w.UNSAFE_componentWillMount()),typeof w.componentDidMount=="function"&&(i.flags|=4194308)):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=z),w.props=c,w.state=z,w.context=se,c=k):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{w=i.stateNode,vf(t,i),k=i.memoizedProps,se=i.type===i.elementType?k:oi(i.type,k),w.props=se,Me=i.pendingProps,ye=w.context,z=a.contextType,typeof z=="object"&&z!==null?z=$n(z):(z=Nn(a)?Pr:mn.current,z=fs(i,z));var Ue=a.getDerivedStateFromProps;(Se=typeof Ue=="function"||typeof w.getSnapshotBeforeUpdate=="function")||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(k!==Me||ye!==z)&&Wf(i,w,c,z),ar=!1,ye=i.memoizedState,w.state=ye,Ao(i,c,w,h);var Be=i.memoizedState;k!==Me||ye!==Be||Tn.current||ar?(typeof Ue=="function"&&(Gc(i,a,Ue,c),Be=i.memoizedState),(se=ar||Hf(i,a,se,c,ye,Be,z)||!1)?(Se||typeof w.UNSAFE_componentWillUpdate!="function"&&typeof w.componentWillUpdate!="function"||(typeof w.componentWillUpdate=="function"&&w.componentWillUpdate(c,Be,z),typeof w.UNSAFE_componentWillUpdate=="function"&&w.UNSAFE_componentWillUpdate(c,Be,z)),typeof w.componentDidUpdate=="function"&&(i.flags|=4),typeof w.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof w.componentDidUpdate!="function"||k===t.memoizedProps&&ye===t.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||k===t.memoizedProps&&ye===t.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Be),w.props=c,w.state=Be,w.context=z,c=se):(typeof w.componentDidUpdate!="function"||k===t.memoizedProps&&ye===t.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||k===t.memoizedProps&&ye===t.memoizedState||(i.flags|=1024),c=!1)}return $c(t,i,a,c,x,h)}function $c(t,i,a,c,h,x){tp(t,i);var w=(i.flags&128)!==0;if(!c&&!w)return h&&of(i,a,!1),Ui(t,i,x);c=i.stateNode,Jg.current=i;var k=w&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,t!==null&&w?(i.child=gs(i,t.child,null,x),i.child=gs(i,null,k,x)):Mn(t,i,k,x),i.memoizedState=c.state,h&&of(i,a,!0),i.child}function ip(t){var i=t.stateNode;i.pendingContext?sf(t,i.pendingContext,i.pendingContext!==i.context):i.context&&sf(t,i.context,!1),Dc(t,i.containerInfo)}function rp(t,i,a,c,h){return xs(),bc(h),i.flags|=256,Mn(t,i,a,c),i.child}var Kc={dehydrated:null,treeContext:null,retryLane:0};function Zc(t){return{baseLanes:t,cachePool:null,transitions:null}}function sp(t,i,a){var c=i.pendingProps,h=zt.current,x=!1,w=(i.flags&128)!==0,k;if((k=w)||(k=t!==null&&t.memoizedState===null?!1:(h&2)!==0),k?(x=!0,i.flags&=-129):(t===null||t.memoizedState!==null)&&(h|=1),Ft(zt,h&1),t===null)return Ec(i),t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((i.mode&1)===0?i.lanes=1:t.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(w=c.children,t=c.fallback,x?(c=i.mode,x=i.child,w={mode:"hidden",children:w},(c&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=w):x=$o(w,c,0,null),t=zr(t,c,a,null),x.return=i,t.return=i,x.sibling=t,i.child=x,i.child.memoizedState=Zc(a),i.memoizedState=Kc,t):Qc(i,w));if(h=t.memoizedState,h!==null&&(k=h.dehydrated,k!==null))return e0(t,i,w,c,k,h,a);if(x){x=c.fallback,w=i.mode,h=t.child,k=h.sibling;var z={mode:"hidden",children:c.children};return(w&1)===0&&i.child!==h?(c=i.child,c.childLanes=0,c.pendingProps=z,i.deletions=null):(c=fr(h,z),c.subtreeFlags=h.subtreeFlags&14680064),k!==null?x=fr(k,x):(x=zr(x,w,a,null),x.flags|=2),x.return=i,c.return=i,c.sibling=x,i.child=c,c=x,x=i.child,w=t.child.memoizedState,w=w===null?Zc(a):{baseLanes:w.baseLanes|a,cachePool:null,transitions:w.transitions},x.memoizedState=w,x.childLanes=t.childLanes&~a,i.memoizedState=Kc,c}return x=t.child,t=x.sibling,c=fr(x,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,t!==null&&(a=i.deletions,a===null?(i.deletions=[t],i.flags|=16):a.push(t)),i.child=c,i.memoizedState=null,c}function Qc(t,i){return i=$o({mode:"visible",children:i},t.mode,0,null),i.return=t,t.child=i}function Uo(t,i,a,c){return c!==null&&bc(c),gs(i,t.child,null,a),t=Qc(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function e0(t,i,a,c,h,x,w){if(a)return i.flags&256?(i.flags&=-257,c=Xc(Error(n(422))),Uo(t,i,w,c)):i.memoizedState!==null?(i.child=t.child,i.flags|=128,null):(x=c.fallback,h=i.mode,c=$o({mode:"visible",children:c.children},h,0,null),x=zr(x,h,w,null),x.flags|=2,c.return=i,x.return=i,c.sibling=x,i.child=c,(i.mode&1)!==0&&gs(i,t.child,null,w),i.child.memoizedState=Zc(w),i.memoizedState=Kc,x);if((i.mode&1)===0)return Uo(t,i,w,null);if(h.data==="$!"){if(c=h.nextSibling&&h.nextSibling.dataset,c)var k=c.dgst;return c=k,x=Error(n(419)),c=Xc(x,c,void 0),Uo(t,i,w,c)}if(k=(w&t.childLanes)!==0,An||k){if(c=sn,c!==null){switch(w&-w){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(c.suspendedLanes|w))!==0?0:h,h!==0&&h!==x.retryLane&&(x.retryLane=h,Ii(t,h),ui(c,t,h,-1))}return pu(),c=Xc(Error(n(421))),Uo(t,i,w,c)}return h.data==="$?"?(i.flags|=128,i.child=t.child,i=f0.bind(null,t),h._reactRetry=i,null):(t=x.treeContext,On=nr(h.nextSibling),jn=i,Ot=!0,ai=null,t!==null&&(qn[Yn++]=Di,qn[Yn++]=Li,qn[Yn++]=Dr,Di=t.id,Li=t.overflow,Dr=i),i=Qc(i,c.children),i.flags|=4096,i)}function ap(t,i,a){t.lanes|=i;var c=t.alternate;c!==null&&(c.lanes|=i),Cc(t.return,i,a)}function Jc(t,i,a,c,h){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:h}:(x.isBackwards=i,x.rendering=null,x.renderingStartTime=0,x.last=c,x.tail=a,x.tailMode=h)}function op(t,i,a){var c=i.pendingProps,h=c.revealOrder,x=c.tail;if(Mn(t,i,c.children,a),c=zt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ap(t,a,i);else if(t.tag===19)ap(t,a,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}c&=1}if(Ft(zt,c),(i.mode&1)===0)i.memoizedState=null;else switch(h){case"forwards":for(a=i.child,h=null;a!==null;)t=a.alternate,t!==null&&Co(t)===null&&(h=a),a=a.sibling;a=h,a===null?(h=i.child,i.child=null):(h=a.sibling,a.sibling=null),Jc(i,!1,h,a,x);break;case"backwards":for(a=null,h=i.child,i.child=null;h!==null;){if(t=h.alternate,t!==null&&Co(t)===null){i.child=h;break}t=h.sibling,h.sibling=a,a=h,h=t}Jc(i,!0,a,null,x);break;case"together":Jc(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function ko(t,i){(i.mode&1)===0&&t!==null&&(t.alternate=null,i.alternate=null,i.flags|=2)}function Ui(t,i,a){if(t!==null&&(i.dependencies=t.dependencies),kr|=i.lanes,(a&i.childLanes)===0)return null;if(t!==null&&i.child!==t.child)throw Error(n(153));if(i.child!==null){for(t=i.child,a=fr(t,t.pendingProps),i.child=a,a.return=i;t.sibling!==null;)t=t.sibling,a=a.sibling=fr(t,t.pendingProps),a.return=i;a.sibling=null}return i.child}function t0(t,i,a){switch(i.tag){case 3:ip(i),xs();break;case 5:Sf(i);break;case 1:Nn(i.type)&&_o(i);break;case 4:Dc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,h=i.memoizedProps.value;Ft(bo,c._currentValue),c._currentValue=h;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Ft(zt,zt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?sp(t,i,a):(Ft(zt,zt.current&1),t=Ui(t,i,a),t!==null?t.sibling:null);Ft(zt,zt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(t.flags&128)!==0){if(c)return op(t,i,a);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),Ft(zt,zt.current),c)break;return null;case 22:case 23:return i.lanes=0,ep(t,i,a)}return Ui(t,i,a)}var lp,eu,cp,up;lp=function(t,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)t.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},eu=function(){},cp=function(t,i,a,c){var h=t.memoizedProps;if(h!==c){t=i.stateNode,Fr(Mi.current);var x=null;switch(a){case"input":h=W(t,h),c=W(t,c),x=[];break;case"select":h=oe({},h,{value:void 0}),c=oe({},c,{value:void 0}),x=[];break;case"textarea":h=T(t,h),c=T(t,c),x=[];break;default:typeof h.onClick!="function"&&typeof c.onClick=="function"&&(t.onclick=xo)}ut(a,c);var w;a=null;for(se in h)if(!c.hasOwnProperty(se)&&h.hasOwnProperty(se)&&h[se]!=null)if(se==="style"){var k=h[se];for(w in k)k.hasOwnProperty(w)&&(a||(a={}),a[w]="")}else se!=="dangerouslySetInnerHTML"&&se!=="children"&&se!=="suppressContentEditableWarning"&&se!=="suppressHydrationWarning"&&se!=="autoFocus"&&(l.hasOwnProperty(se)?x||(x=[]):(x=x||[]).push(se,null));for(se in c){var z=c[se];if(k=h!=null?h[se]:void 0,c.hasOwnProperty(se)&&z!==k&&(z!=null||k!=null))if(se==="style")if(k){for(w in k)!k.hasOwnProperty(w)||z&&z.hasOwnProperty(w)||(a||(a={}),a[w]="");for(w in z)z.hasOwnProperty(w)&&k[w]!==z[w]&&(a||(a={}),a[w]=z[w])}else a||(x||(x=[]),x.push(se,a)),a=z;else se==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,k=k?k.__html:void 0,z!=null&&k!==z&&(x=x||[]).push(se,z)):se==="children"?typeof z!="string"&&typeof z!="number"||(x=x||[]).push(se,""+z):se!=="suppressContentEditableWarning"&&se!=="suppressHydrationWarning"&&(l.hasOwnProperty(se)?(z!=null&&se==="onScroll"&&Ut("scroll",t),x||k===z||(x=[])):(x=x||[]).push(se,z))}a&&(x=x||[]).push("style",a);var se=x;(i.updateQueue=se)&&(i.flags|=4)}},up=function(t,i,a,c){a!==c&&(i.flags|=4)};function Na(t,i){if(!Ot)switch(t.tailMode){case"hidden":i=t.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:c.sibling=null}}function gn(t){var i=t.alternate!==null&&t.alternate.child===t.child,a=0,c=0;if(i)for(var h=t.child;h!==null;)a|=h.lanes|h.childLanes,c|=h.subtreeFlags&14680064,c|=h.flags&14680064,h.return=t,h=h.sibling;else for(h=t.child;h!==null;)a|=h.lanes|h.childLanes,c|=h.subtreeFlags,c|=h.flags,h.return=t,h=h.sibling;return t.subtreeFlags|=c,t.childLanes=a,i}function n0(t,i,a){var c=i.pendingProps;switch(Mc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gn(i),null;case 1:return Nn(i.type)&&vo(),gn(i),null;case 3:return c=i.stateNode,ys(),kt(Tn),kt(mn),Fc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(t===null||t.child===null)&&(wo(i)?i.flags|=4:t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ai!==null&&(du(ai),ai=null))),eu(t,i),gn(i),null;case 5:Lc(i);var h=Fr(Ma.current);if(a=i.type,t!==null&&i.stateNode!=null)cp(t,i,a,c,h),t.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(n(166));return gn(i),null}if(t=Fr(Mi.current),wo(i)){c=i.stateNode,a=i.type;var x=i.memoizedProps;switch(c[Si]=i,c[ga]=x,t=(i.mode&1)!==0,a){case"dialog":Ut("cancel",c),Ut("close",c);break;case"iframe":case"object":case"embed":Ut("load",c);break;case"video":case"audio":for(h=0;h<pa.length;h++)Ut(pa[h],c);break;case"source":Ut("error",c);break;case"img":case"image":case"link":Ut("error",c),Ut("load",c);break;case"details":Ut("toggle",c);break;case"input":Zt(c,x),Ut("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!x.multiple},Ut("invalid",c);break;case"textarea":te(c,x),Ut("invalid",c)}ut(a,x),h=null;for(var w in x)if(x.hasOwnProperty(w)){var k=x[w];w==="children"?typeof k=="string"?c.textContent!==k&&(x.suppressHydrationWarning!==!0&&mo(c.textContent,k,t),h=["children",k]):typeof k=="number"&&c.textContent!==""+k&&(x.suppressHydrationWarning!==!0&&mo(c.textContent,k,t),h=["children",""+k]):l.hasOwnProperty(w)&&k!=null&&w==="onScroll"&&Ut("scroll",c)}switch(a){case"input":Rt(c),Ze(c,x,!0);break;case"textarea":Rt(c),ve(c);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(c.onclick=xo)}c=h,i.updateQueue=c,c!==null&&(i.flags|=4)}else{w=h.nodeType===9?h:h.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=me(a)),t==="http://www.w3.org/1999/xhtml"?a==="script"?(t=w.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof c.is=="string"?t=w.createElement(a,{is:c.is}):(t=w.createElement(a),a==="select"&&(w=t,c.multiple?w.multiple=!0:c.size&&(w.size=c.size))):t=w.createElementNS(t,a),t[Si]=i,t[ga]=c,lp(t,i,!1,!1),i.stateNode=t;e:{switch(w=nt(a,c),a){case"dialog":Ut("cancel",t),Ut("close",t),h=c;break;case"iframe":case"object":case"embed":Ut("load",t),h=c;break;case"video":case"audio":for(h=0;h<pa.length;h++)Ut(pa[h],t);h=c;break;case"source":Ut("error",t),h=c;break;case"img":case"image":case"link":Ut("error",t),Ut("load",t),h=c;break;case"details":Ut("toggle",t),h=c;break;case"input":Zt(t,c),h=W(t,c),Ut("invalid",t);break;case"option":h=c;break;case"select":t._wrapperState={wasMultiple:!!c.multiple},h=oe({},c,{value:void 0}),Ut("invalid",t);break;case"textarea":te(t,c),h=T(t,c),Ut("invalid",t);break;default:h=c}ut(a,h),k=h;for(x in k)if(k.hasOwnProperty(x)){var z=k[x];x==="style"?tt(t,z):x==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,z!=null&&Ie(t,z)):x==="children"?typeof z=="string"?(a!=="textarea"||z!=="")&&at(t,z):typeof z=="number"&&at(t,""+z):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(l.hasOwnProperty(x)?z!=null&&x==="onScroll"&&Ut("scroll",t):z!=null&&L(t,x,z,w))}switch(a){case"input":Rt(t),Ze(t,c,!1);break;case"textarea":Rt(t),ve(t);break;case"option":c.value!=null&&t.setAttribute("value",""+De(c.value));break;case"select":t.multiple=!!c.multiple,x=c.value,x!=null?D(t,!!c.multiple,x,!1):c.defaultValue!=null&&D(t,!!c.multiple,c.defaultValue,!0);break;default:typeof h.onClick=="function"&&(t.onclick=xo)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return gn(i),null;case 6:if(t&&i.stateNode!=null)up(t,i,t.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(n(166));if(a=Fr(Ma.current),Fr(Mi.current),wo(i)){if(c=i.stateNode,a=i.memoizedProps,c[Si]=i,(x=c.nodeValue!==a)&&(t=jn,t!==null))switch(t.tag){case 3:mo(c.nodeValue,a,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&mo(c.nodeValue,a,(t.mode&1)!==0)}x&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Si]=i,i.stateNode=c}return gn(i),null;case 13:if(kt(zt),c=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Ot&&On!==null&&(i.mode&1)!==0&&(i.flags&128)===0)ff(),xs(),i.flags|=98560,x=!1;else if(x=wo(i),c!==null&&c.dehydrated!==null){if(t===null){if(!x)throw Error(n(318));if(x=i.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(n(317));x[Si]=i}else xs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;gn(i),x=!1}else ai!==null&&(du(ai),ai=null),x=!0;if(!x)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(t!==null&&t.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(t===null||(zt.current&1)!==0?en===0&&(en=3):pu())),i.updateQueue!==null&&(i.flags|=4),gn(i),null);case 4:return ys(),eu(t,i),t===null&&ma(i.stateNode.containerInfo),gn(i),null;case 10:return Ac(i.type._context),gn(i),null;case 17:return Nn(i.type)&&vo(),gn(i),null;case 19:if(kt(zt),x=i.memoizedState,x===null)return gn(i),null;if(c=(i.flags&128)!==0,w=x.rendering,w===null)if(c)Na(x,!1);else{if(en!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(w=Co(t),w!==null){for(i.flags|=128,Na(x,!1),c=w.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)x=a,t=c,x.flags&=14680066,w=x.alternate,w===null?(x.childLanes=0,x.lanes=t,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=w.childLanes,x.lanes=w.lanes,x.child=w.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=w.memoizedProps,x.memoizedState=w.memoizedState,x.updateQueue=w.updateQueue,x.type=w.type,t=w.dependencies,x.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),a=a.sibling;return Ft(zt,zt.current&1|2),i.child}t=t.sibling}x.tail!==null&&be()>Es&&(i.flags|=128,c=!0,Na(x,!1),i.lanes=4194304)}else{if(!c)if(t=Co(w),t!==null){if(i.flags|=128,c=!0,a=t.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Na(x,!0),x.tail===null&&x.tailMode==="hidden"&&!w.alternate&&!Ot)return gn(i),null}else 2*be()-x.renderingStartTime>Es&&a!==1073741824&&(i.flags|=128,c=!0,Na(x,!1),i.lanes=4194304);x.isBackwards?(w.sibling=i.child,i.child=w):(a=x.last,a!==null?a.sibling=w:i.child=w,x.last=w)}return x.tail!==null?(i=x.tail,x.rendering=i,x.tail=i.sibling,x.renderingStartTime=be(),i.sibling=null,a=zt.current,Ft(zt,c?a&1|2:a&1),i):(gn(i),null);case 22:case 23:return fu(),c=i.memoizedState!==null,t!==null&&t.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Bn&1073741824)!==0&&(gn(i),i.subtreeFlags&6&&(i.flags|=8192)):gn(i),null;case 24:return null;case 25:return null}throw Error(n(156,i.tag))}function i0(t,i){switch(Mc(i),i.tag){case 1:return Nn(i.type)&&vo(),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return ys(),kt(Tn),kt(mn),Fc(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 5:return Lc(i),null;case 13:if(kt(zt),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(n(340));xs()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return kt(zt),null;case 4:return ys(),null;case 10:return Ac(i.type._context),null;case 22:case 23:return fu(),null;case 24:return null;default:return null}}var jo=!1,vn=!1,r0=typeof WeakSet=="function"?WeakSet:Set,Oe=null;function Ms(t,i){var a=t.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){Gt(t,i,c)}else a.current=null}function tu(t,i,a){try{a()}catch(c){Gt(t,i,c)}}var dp=!1;function s0(t,i){if(fc=io,t=Vh(),sc(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var h=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{a.nodeType,x.nodeType}catch{a=null;break e}var w=0,k=-1,z=-1,se=0,Se=0,Me=t,ye=null;t:for(;;){for(var Ue;Me!==a||h!==0&&Me.nodeType!==3||(k=w+h),Me!==x||c!==0&&Me.nodeType!==3||(z=w+c),Me.nodeType===3&&(w+=Me.nodeValue.length),(Ue=Me.firstChild)!==null;)ye=Me,Me=Ue;for(;;){if(Me===t)break t;if(ye===a&&++se===h&&(k=w),ye===x&&++Se===c&&(z=w),(Ue=Me.nextSibling)!==null)break;Me=ye,ye=Me.parentNode}Me=Ue}a=k===-1||z===-1?null:{start:k,end:z}}else a=null}a=a||{start:0,end:0}}else a=null;for(pc={focusedElem:t,selectionRange:a},io=!1,Oe=i;Oe!==null;)if(i=Oe,t=i.child,(i.subtreeFlags&1028)!==0&&t!==null)t.return=i,Oe=t;else for(;Oe!==null;){i=Oe;try{var Be=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Be!==null){var He=Be.memoizedProps,Yt=Be.memoizedState,K=i.stateNode,V=K.getSnapshotBeforeUpdate(i.elementType===i.type?He:oi(i.type,He),Yt);K.__reactInternalSnapshotBeforeUpdate=V}break;case 3:var ee=i.stateNode.containerInfo;ee.nodeType===1?ee.textContent="":ee.nodeType===9&&ee.documentElement&&ee.removeChild(ee.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(Ce){Gt(i,i.return,Ce)}if(t=i.sibling,t!==null){t.return=i.return,Oe=t;break}Oe=i.return}return Be=dp,dp=!1,Be}function Aa(t,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var h=c=c.next;do{if((h.tag&t)===t){var x=h.destroy;h.destroy=void 0,x!==void 0&&tu(i,a,x)}h=h.next}while(h!==c)}}function Oo(t,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&t)===t){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function nu(t){var i=t.ref;if(i!==null){var a=t.stateNode;switch(t.tag){case 5:t=a;break;default:t=a}typeof i=="function"?i(t):i.current=t}}function hp(t){var i=t.alternate;i!==null&&(t.alternate=null,hp(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&(delete i[Si],delete i[ga],delete i[vc],delete i[zg],delete i[Vg])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function fp(t){return t.tag===5||t.tag===3||t.tag===4}function pp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||fp(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function iu(t,i,a){var c=t.tag;if(c===5||c===6)t=t.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(t,i):a.insertBefore(t,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(t,a)):(i=a,i.appendChild(t)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=xo));else if(c!==4&&(t=t.child,t!==null))for(iu(t,i,a),t=t.sibling;t!==null;)iu(t,i,a),t=t.sibling}function ru(t,i,a){var c=t.tag;if(c===5||c===6)t=t.stateNode,i?a.insertBefore(t,i):a.appendChild(t);else if(c!==4&&(t=t.child,t!==null))for(ru(t,i,a),t=t.sibling;t!==null;)ru(t,i,a),t=t.sibling}var cn=null,li=!1;function lr(t,i,a){for(a=a.child;a!==null;)mp(t,i,a),a=a.sibling}function mp(t,i,a){if(vt&&typeof vt.onCommitFiberUnmount=="function")try{vt.onCommitFiberUnmount(At,a)}catch{}switch(a.tag){case 5:vn||Ms(a,i);case 6:var c=cn,h=li;cn=null,lr(t,i,a),cn=c,li=h,cn!==null&&(li?(t=cn,a=a.stateNode,t.nodeType===8?t.parentNode.removeChild(a):t.removeChild(a)):cn.removeChild(a.stateNode));break;case 18:cn!==null&&(li?(t=cn,a=a.stateNode,t.nodeType===8?gc(t.parentNode,a):t.nodeType===1&&gc(t,a),aa(t)):gc(cn,a.stateNode));break;case 4:c=cn,h=li,cn=a.stateNode.containerInfo,li=!0,lr(t,i,a),cn=c,li=h;break;case 0:case 11:case 14:case 15:if(!vn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){h=c=c.next;do{var x=h,w=x.destroy;x=x.tag,w!==void 0&&((x&2)!==0||(x&4)!==0)&&tu(a,i,w),h=h.next}while(h!==c)}lr(t,i,a);break;case 1:if(!vn&&(Ms(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(k){Gt(a,i,k)}lr(t,i,a);break;case 21:lr(t,i,a);break;case 22:a.mode&1?(vn=(c=vn)||a.memoizedState!==null,lr(t,i,a),vn=c):lr(t,i,a);break;default:lr(t,i,a)}}function xp(t){var i=t.updateQueue;if(i!==null){t.updateQueue=null;var a=t.stateNode;a===null&&(a=t.stateNode=new r0),i.forEach(function(c){var h=p0.bind(null,t,c);a.has(c)||(a.add(c),c.then(h,h))})}}function ci(t,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var h=a[c];try{var x=t,w=i,k=w;e:for(;k!==null;){switch(k.tag){case 5:cn=k.stateNode,li=!1;break e;case 3:cn=k.stateNode.containerInfo,li=!0;break e;case 4:cn=k.stateNode.containerInfo,li=!0;break e}k=k.return}if(cn===null)throw Error(n(160));mp(x,w,h),cn=null,li=!1;var z=h.alternate;z!==null&&(z.return=null),h.return=null}catch(se){Gt(h,i,se)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)gp(i,t),i=i.sibling}function gp(t,i){var a=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ci(i,t),Ei(t),c&4){try{Aa(3,t,t.return),Oo(3,t)}catch(He){Gt(t,t.return,He)}try{Aa(5,t,t.return)}catch(He){Gt(t,t.return,He)}}break;case 1:ci(i,t),Ei(t),c&512&&a!==null&&Ms(a,a.return);break;case 5:if(ci(i,t),Ei(t),c&512&&a!==null&&Ms(a,a.return),t.flags&32){var h=t.stateNode;try{at(h,"")}catch(He){Gt(t,t.return,He)}}if(c&4&&(h=t.stateNode,h!=null)){var x=t.memoizedProps,w=a!==null?a.memoizedProps:x,k=t.type,z=t.updateQueue;if(t.updateQueue=null,z!==null)try{k==="input"&&x.type==="radio"&&x.name!=null&&ht(h,x),nt(k,w);var se=nt(k,x);for(w=0;w<z.length;w+=2){var Se=z[w],Me=z[w+1];Se==="style"?tt(h,Me):Se==="dangerouslySetInnerHTML"?Ie(h,Me):Se==="children"?at(h,Me):L(h,Se,Me,se)}switch(k){case"input":ct(h,x);break;case"textarea":xe(h,x);break;case"select":var ye=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!x.multiple;var Ue=x.value;Ue!=null?D(h,!!x.multiple,Ue,!1):ye!==!!x.multiple&&(x.defaultValue!=null?D(h,!!x.multiple,x.defaultValue,!0):D(h,!!x.multiple,x.multiple?[]:"",!1))}h[ga]=x}catch(He){Gt(t,t.return,He)}}break;case 6:if(ci(i,t),Ei(t),c&4){if(t.stateNode===null)throw Error(n(162));h=t.stateNode,x=t.memoizedProps;try{h.nodeValue=x}catch(He){Gt(t,t.return,He)}}break;case 3:if(ci(i,t),Ei(t),c&4&&a!==null&&a.memoizedState.isDehydrated)try{aa(i.containerInfo)}catch(He){Gt(t,t.return,He)}break;case 4:ci(i,t),Ei(t);break;case 13:ci(i,t),Ei(t),h=t.child,h.flags&8192&&(x=h.memoizedState!==null,h.stateNode.isHidden=x,!x||h.alternate!==null&&h.alternate.memoizedState!==null||(ou=be())),c&4&&xp(t);break;case 22:if(Se=a!==null&&a.memoizedState!==null,t.mode&1?(vn=(se=vn)||Se,ci(i,t),vn=se):ci(i,t),Ei(t),c&8192){if(se=t.memoizedState!==null,(t.stateNode.isHidden=se)&&!Se&&(t.mode&1)!==0)for(Oe=t,Se=t.child;Se!==null;){for(Me=Oe=Se;Oe!==null;){switch(ye=Oe,Ue=ye.child,ye.tag){case 0:case 11:case 14:case 15:Aa(4,ye,ye.return);break;case 1:Ms(ye,ye.return);var Be=ye.stateNode;if(typeof Be.componentWillUnmount=="function"){c=ye,a=ye.return;try{i=c,Be.props=i.memoizedProps,Be.state=i.memoizedState,Be.componentWillUnmount()}catch(He){Gt(c,a,He)}}break;case 5:Ms(ye,ye.return);break;case 22:if(ye.memoizedState!==null){yp(Me);continue}}Ue!==null?(Ue.return=ye,Oe=Ue):yp(Me)}Se=Se.sibling}e:for(Se=null,Me=t;;){if(Me.tag===5){if(Se===null){Se=Me;try{h=Me.stateNode,se?(x=h.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(k=Me.stateNode,z=Me.memoizedProps.style,w=z!=null&&z.hasOwnProperty("display")?z.display:null,k.style.display=Qe("display",w))}catch(He){Gt(t,t.return,He)}}}else if(Me.tag===6){if(Se===null)try{Me.stateNode.nodeValue=se?"":Me.memoizedProps}catch(He){Gt(t,t.return,He)}}else if((Me.tag!==22&&Me.tag!==23||Me.memoizedState===null||Me===t)&&Me.child!==null){Me.child.return=Me,Me=Me.child;continue}if(Me===t)break e;for(;Me.sibling===null;){if(Me.return===null||Me.return===t)break e;Se===Me&&(Se=null),Me=Me.return}Se===Me&&(Se=null),Me.sibling.return=Me.return,Me=Me.sibling}}break;case 19:ci(i,t),Ei(t),c&4&&xp(t);break;case 21:break;default:ci(i,t),Ei(t)}}function Ei(t){var i=t.flags;if(i&2){try{e:{for(var a=t.return;a!==null;){if(fp(a)){var c=a;break e}a=a.return}throw Error(n(160))}switch(c.tag){case 5:var h=c.stateNode;c.flags&32&&(at(h,""),c.flags&=-33);var x=pp(t);ru(t,x,h);break;case 3:case 4:var w=c.stateNode.containerInfo,k=pp(t);iu(t,k,w);break;default:throw Error(n(161))}}catch(z){Gt(t,t.return,z)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function a0(t,i,a){Oe=t,vp(t)}function vp(t,i,a){for(var c=(t.mode&1)!==0;Oe!==null;){var h=Oe,x=h.child;if(h.tag===22&&c){var w=h.memoizedState!==null||jo;if(!w){var k=h.alternate,z=k!==null&&k.memoizedState!==null||vn;k=jo;var se=vn;if(jo=w,(vn=z)&&!se)for(Oe=h;Oe!==null;)w=Oe,z=w.child,w.tag===22&&w.memoizedState!==null?Sp(h):z!==null?(z.return=w,Oe=z):Sp(h);for(;x!==null;)Oe=x,vp(x),x=x.sibling;Oe=h,jo=k,vn=se}_p(t)}else(h.subtreeFlags&8772)!==0&&x!==null?(x.return=h,Oe=x):_p(t)}}function _p(t){for(;Oe!==null;){var i=Oe;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:vn||Oo(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!vn)if(a===null)c.componentDidMount();else{var h=i.elementType===i.type?a.memoizedProps:oi(i.type,a.memoizedProps);c.componentDidUpdate(h,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var x=i.updateQueue;x!==null&&yf(i,x,c);break;case 3:var w=i.updateQueue;if(w!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}yf(i,w,a)}break;case 5:var k=i.stateNode;if(a===null&&i.flags&4){a=k;var z=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":z.autoFocus&&a.focus();break;case"img":z.src&&(a.src=z.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var se=i.alternate;if(se!==null){var Se=se.memoizedState;if(Se!==null){var Me=Se.dehydrated;Me!==null&&aa(Me)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}vn||i.flags&512&&nu(i)}catch(ye){Gt(i,i.return,ye)}}if(i===t){Oe=null;break}if(a=i.sibling,a!==null){a.return=i.return,Oe=a;break}Oe=i.return}}function yp(t){for(;Oe!==null;){var i=Oe;if(i===t){Oe=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Oe=a;break}Oe=i.return}}function Sp(t){for(;Oe!==null;){var i=Oe;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{Oo(4,i)}catch(z){Gt(i,a,z)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var h=i.return;try{c.componentDidMount()}catch(z){Gt(i,h,z)}}var x=i.return;try{nu(i)}catch(z){Gt(i,x,z)}break;case 5:var w=i.return;try{nu(i)}catch(z){Gt(i,w,z)}}}catch(z){Gt(i,i.return,z)}if(i===t){Oe=null;break}var k=i.sibling;if(k!==null){k.return=i.return,Oe=k;break}Oe=i.return}}var o0=Math.ceil,Bo=C.ReactCurrentDispatcher,su=C.ReactCurrentOwner,Zn=C.ReactCurrentBatchConfig,wt=0,sn=null,$t=null,un=0,Bn=0,ws=ir(0),en=0,Ca=null,kr=0,zo=0,au=0,Ra=null,Cn=null,ou=0,Es=1/0,ki=null,Vo=!1,lu=null,cr=null,Ho=!1,ur=null,Go=0,Pa=0,cu=null,Wo=-1,Xo=0;function wn(){return(wt&6)!==0?be():Wo!==-1?Wo:Wo=be()}function dr(t){return(t.mode&1)===0?1:(wt&2)!==0&&un!==0?un&-un:Gg.transition!==null?(Xo===0&&(Xo=Sn()),Xo):(t=Dt,t!==0||(t=window.event,t=t===void 0?16:Mh(t.type)),t)}function ui(t,i,a,c){if(50<Pa)throw Pa=0,cu=null,Error(n(185));bn(t,a,c),((wt&2)===0||t!==sn)&&(t===sn&&((wt&2)===0&&(zo|=a),en===4&&hr(t,un)),Rn(t,c),a===1&&wt===0&&(i.mode&1)===0&&(Es=be()+500,yo&&sr()))}function Rn(t,i){var a=t.callbackNode;Wn(t,i);var c=yi(t,t===sn?un:0);if(c===0)a!==null&&le(a),t.callbackNode=null,t.callbackPriority=0;else if(i=c&-c,t.callbackPriority!==i){if(a!=null&&le(a),i===1)t.tag===0?Hg(wp.bind(null,t)):lf(wp.bind(null,t)),Og(function(){(wt&6)===0&&sr()}),a=null;else{switch(ph(c)){case 1:a=Ve;break;case 4:a=rt;break;case 16:a=ot;break;case 536870912:a=_t;break;default:a=ot}a=Pp(a,Mp.bind(null,t))}t.callbackPriority=i,t.callbackNode=a}}function Mp(t,i){if(Wo=-1,Xo=0,(wt&6)!==0)throw Error(n(327));var a=t.callbackNode;if(bs()&&t.callbackNode!==a)return null;var c=yi(t,t===sn?un:0);if(c===0)return null;if((c&30)!==0||(c&t.expiredLanes)!==0||i)i=qo(t,c);else{i=c;var h=wt;wt|=2;var x=bp();(sn!==t||un!==i)&&(ki=null,Es=be()+500,Or(t,i));do try{u0();break}catch(k){Ep(t,k)}while(!0);Nc(),Bo.current=x,wt=h,$t!==null?i=0:(sn=null,un=0,i=en)}if(i!==0){if(i===2&&(h=Ci(t),h!==0&&(c=h,i=uu(t,h))),i===1)throw a=Ca,Or(t,0),hr(t,c),Rn(t,be()),a;if(i===6)hr(t,c);else{if(h=t.current.alternate,(c&30)===0&&!l0(h)&&(i=qo(t,c),i===2&&(x=Ci(t),x!==0&&(c=x,i=uu(t,x))),i===1))throw a=Ca,Or(t,0),hr(t,c),Rn(t,be()),a;switch(t.finishedWork=h,t.finishedLanes=c,i){case 0:case 1:throw Error(n(345));case 2:Br(t,Cn,ki);break;case 3:if(hr(t,c),(c&130023424)===c&&(i=ou+500-be(),10<i)){if(yi(t,0)!==0)break;if(h=t.suspendedLanes,(h&c)!==c){wn(),t.pingedLanes|=t.suspendedLanes&h;break}t.timeoutHandle=xc(Br.bind(null,t,Cn,ki),i);break}Br(t,Cn,ki);break;case 4:if(hr(t,c),(c&4194240)===c)break;for(i=t.eventTimes,h=-1;0<c;){var w=31-dt(c);x=1<<w,w=i[w],w>h&&(h=w),c&=~x}if(c=h,c=be()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*o0(c/1960))-c,10<c){t.timeoutHandle=xc(Br.bind(null,t,Cn,ki),c);break}Br(t,Cn,ki);break;case 5:Br(t,Cn,ki);break;default:throw Error(n(329))}}}return Rn(t,be()),t.callbackNode===a?Mp.bind(null,t):null}function uu(t,i){var a=Ra;return t.current.memoizedState.isDehydrated&&(Or(t,i).flags|=256),t=qo(t,i),t!==2&&(i=Cn,Cn=a,i!==null&&du(i)),t}function du(t){Cn===null?Cn=t:Cn.push.apply(Cn,t)}function l0(t){for(var i=t;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var h=a[c],x=h.getSnapshot;h=h.value;try{if(!si(x(),h))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function hr(t,i){for(i&=~au,i&=~zo,t.suspendedLanes|=i,t.pingedLanes&=~i,t=t.expirationTimes;0<i;){var a=31-dt(i),c=1<<a;t[a]=-1,i&=~c}}function wp(t){if((wt&6)!==0)throw Error(n(327));bs();var i=yi(t,0);if((i&1)===0)return Rn(t,be()),null;var a=qo(t,i);if(t.tag!==0&&a===2){var c=Ci(t);c!==0&&(i=c,a=uu(t,c))}if(a===1)throw a=Ca,Or(t,0),hr(t,i),Rn(t,be()),a;if(a===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=i,Br(t,Cn,ki),Rn(t,be()),null}function hu(t,i){var a=wt;wt|=1;try{return t(i)}finally{wt=a,wt===0&&(Es=be()+500,yo&&sr())}}function jr(t){ur!==null&&ur.tag===0&&(wt&6)===0&&bs();var i=wt;wt|=1;var a=Zn.transition,c=Dt;try{if(Zn.transition=null,Dt=1,t)return t()}finally{Dt=c,Zn.transition=a,wt=i,(wt&6)===0&&sr()}}function fu(){Bn=ws.current,kt(ws)}function Or(t,i){t.finishedWork=null,t.finishedLanes=0;var a=t.timeoutHandle;if(a!==-1&&(t.timeoutHandle=-1,jg(a)),$t!==null)for(a=$t.return;a!==null;){var c=a;switch(Mc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&vo();break;case 3:ys(),kt(Tn),kt(mn),Fc();break;case 5:Lc(c);break;case 4:ys();break;case 13:kt(zt);break;case 19:kt(zt);break;case 10:Ac(c.type._context);break;case 22:case 23:fu()}a=a.return}if(sn=t,$t=t=fr(t.current,null),un=Bn=i,en=0,Ca=null,au=zo=kr=0,Cn=Ra=null,Ir!==null){for(i=0;i<Ir.length;i++)if(a=Ir[i],c=a.interleaved,c!==null){a.interleaved=null;var h=c.next,x=a.pending;if(x!==null){var w=x.next;x.next=h,c.next=w}a.pending=c}Ir=null}return t}function Ep(t,i){do{var a=$t;try{if(Nc(),Ro.current=Io,Po){for(var c=Vt.memoizedState;c!==null;){var h=c.queue;h!==null&&(h.pending=null),c=c.next}Po=!1}if(Ur=0,rn=Jt=Vt=null,wa=!1,Ea=0,su.current=null,a===null||a.return===null){en=1,Ca=i,$t=null;break}e:{var x=t,w=a.return,k=a,z=i;if(i=un,k.flags|=32768,z!==null&&typeof z=="object"&&typeof z.then=="function"){var se=z,Se=k,Me=Se.tag;if((Se.mode&1)===0&&(Me===0||Me===11||Me===15)){var ye=Se.alternate;ye?(Se.updateQueue=ye.updateQueue,Se.memoizedState=ye.memoizedState,Se.lanes=ye.lanes):(Se.updateQueue=null,Se.memoizedState=null)}var Ue=$f(w);if(Ue!==null){Ue.flags&=-257,Kf(Ue,w,k,x,i),Ue.mode&1&&Yf(x,se,i),i=Ue,z=se;var Be=i.updateQueue;if(Be===null){var He=new Set;He.add(z),i.updateQueue=He}else Be.add(z);break e}else{if((i&1)===0){Yf(x,se,i),pu();break e}z=Error(n(426))}}else if(Ot&&k.mode&1){var Yt=$f(w);if(Yt!==null){(Yt.flags&65536)===0&&(Yt.flags|=256),Kf(Yt,w,k,x,i),bc(Ss(z,k));break e}}x=z=Ss(z,k),en!==4&&(en=2),Ra===null?Ra=[x]:Ra.push(x),x=w;do{switch(x.tag){case 3:x.flags|=65536,i&=-i,x.lanes|=i;var K=Xf(x,z,i);_f(x,K);break e;case 1:k=z;var V=x.type,ee=x.stateNode;if((x.flags&128)===0&&(typeof V.getDerivedStateFromError=="function"||ee!==null&&typeof ee.componentDidCatch=="function"&&(cr===null||!cr.has(ee)))){x.flags|=65536,i&=-i,x.lanes|=i;var Ce=qf(x,k,i);_f(x,Ce);break e}}x=x.return}while(x!==null)}Np(a)}catch(qe){i=qe,$t===a&&a!==null&&($t=a=a.return);continue}break}while(!0)}function bp(){var t=Bo.current;return Bo.current=Io,t===null?Io:t}function pu(){(en===0||en===3||en===2)&&(en=4),sn===null||(kr&268435455)===0&&(zo&268435455)===0||hr(sn,un)}function qo(t,i){var a=wt;wt|=2;var c=bp();(sn!==t||un!==i)&&(ki=null,Or(t,i));do try{c0();break}catch(h){Ep(t,h)}while(!0);if(Nc(),wt=a,Bo.current=c,$t!==null)throw Error(n(261));return sn=null,un=0,en}function c0(){for(;$t!==null;)Tp($t)}function u0(){for(;$t!==null&&!q();)Tp($t)}function Tp(t){var i=Rp(t.alternate,t,Bn);t.memoizedProps=t.pendingProps,i===null?Np(t):$t=i,su.current=null}function Np(t){var i=t;do{var a=i.alternate;if(t=i.return,(i.flags&32768)===0){if(a=n0(a,i,Bn),a!==null){$t=a;return}}else{if(a=i0(a,i),a!==null){a.flags&=32767,$t=a;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{en=6,$t=null;return}}if(i=i.sibling,i!==null){$t=i;return}$t=i=t}while(i!==null);en===0&&(en=5)}function Br(t,i,a){var c=Dt,h=Zn.transition;try{Zn.transition=null,Dt=1,d0(t,i,a,c)}finally{Zn.transition=h,Dt=c}return null}function d0(t,i,a,c){do bs();while(ur!==null);if((wt&6)!==0)throw Error(n(327));a=t.finishedWork;var h=t.finishedLanes;if(a===null)return null;if(t.finishedWork=null,t.finishedLanes=0,a===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var x=a.lanes|a.childLanes;if(eo(t,x),t===sn&&($t=sn=null,un=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Ho||(Ho=!0,Pp(ot,function(){return bs(),null})),x=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||x){x=Zn.transition,Zn.transition=null;var w=Dt;Dt=1;var k=wt;wt|=4,su.current=null,s0(t,a),gp(a,t),Pg(pc),io=!!fc,pc=fc=null,t.current=a,a0(a),Re(),wt=k,Dt=w,Zn.transition=x}else t.current=a;if(Ho&&(Ho=!1,ur=t,Go=h),x=t.pendingLanes,x===0&&(cr=null),fn(a.stateNode),Rn(t,be()),i!==null)for(c=t.onRecoverableError,a=0;a<i.length;a++)h=i[a],c(h.value,{componentStack:h.stack,digest:h.digest});if(Vo)throw Vo=!1,t=lu,lu=null,t;return(Go&1)!==0&&t.tag!==0&&bs(),x=t.pendingLanes,(x&1)!==0?t===cu?Pa++:(Pa=0,cu=t):Pa=0,sr(),null}function bs(){if(ur!==null){var t=ph(Go),i=Zn.transition,a=Dt;try{if(Zn.transition=null,Dt=16>t?16:t,ur===null)var c=!1;else{if(t=ur,ur=null,Go=0,(wt&6)!==0)throw Error(n(331));var h=wt;for(wt|=4,Oe=t.current;Oe!==null;){var x=Oe,w=x.child;if((Oe.flags&16)!==0){var k=x.deletions;if(k!==null){for(var z=0;z<k.length;z++){var se=k[z];for(Oe=se;Oe!==null;){var Se=Oe;switch(Se.tag){case 0:case 11:case 15:Aa(8,Se,x)}var Me=Se.child;if(Me!==null)Me.return=Se,Oe=Me;else for(;Oe!==null;){Se=Oe;var ye=Se.sibling,Ue=Se.return;if(hp(Se),Se===se){Oe=null;break}if(ye!==null){ye.return=Ue,Oe=ye;break}Oe=Ue}}}var Be=x.alternate;if(Be!==null){var He=Be.child;if(He!==null){Be.child=null;do{var Yt=He.sibling;He.sibling=null,He=Yt}while(He!==null)}}Oe=x}}if((x.subtreeFlags&2064)!==0&&w!==null)w.return=x,Oe=w;else e:for(;Oe!==null;){if(x=Oe,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:Aa(9,x,x.return)}var K=x.sibling;if(K!==null){K.return=x.return,Oe=K;break e}Oe=x.return}}var V=t.current;for(Oe=V;Oe!==null;){w=Oe;var ee=w.child;if((w.subtreeFlags&2064)!==0&&ee!==null)ee.return=w,Oe=ee;else e:for(w=V;Oe!==null;){if(k=Oe,(k.flags&2048)!==0)try{switch(k.tag){case 0:case 11:case 15:Oo(9,k)}}catch(qe){Gt(k,k.return,qe)}if(k===w){Oe=null;break e}var Ce=k.sibling;if(Ce!==null){Ce.return=k.return,Oe=Ce;break e}Oe=k.return}}if(wt=h,sr(),vt&&typeof vt.onPostCommitFiberRoot=="function")try{vt.onPostCommitFiberRoot(At,t)}catch{}c=!0}return c}finally{Dt=a,Zn.transition=i}}return!1}function Ap(t,i,a){i=Ss(a,i),i=Xf(t,i,1),t=or(t,i,1),i=wn(),t!==null&&(bn(t,1,i),Rn(t,i))}function Gt(t,i,a){if(t.tag===3)Ap(t,t,a);else for(;i!==null;){if(i.tag===3){Ap(i,t,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(cr===null||!cr.has(c))){t=Ss(a,t),t=qf(i,t,1),i=or(i,t,1),t=wn(),i!==null&&(bn(i,1,t),Rn(i,t));break}}i=i.return}}function h0(t,i,a){var c=t.pingCache;c!==null&&c.delete(i),i=wn(),t.pingedLanes|=t.suspendedLanes&a,sn===t&&(un&a)===a&&(en===4||en===3&&(un&130023424)===un&&500>be()-ou?Or(t,0):au|=a),Rn(t,i)}function Cp(t,i){i===0&&((t.mode&1)===0?i=1:(i=ri,ri<<=1,(ri&130023424)===0&&(ri=4194304)));var a=wn();t=Ii(t,i),t!==null&&(bn(t,i,a),Rn(t,a))}function f0(t){var i=t.memoizedState,a=0;i!==null&&(a=i.retryLane),Cp(t,a)}function p0(t,i){var a=0;switch(t.tag){case 13:var c=t.stateNode,h=t.memoizedState;h!==null&&(a=h.retryLane);break;case 19:c=t.stateNode;break;default:throw Error(n(314))}c!==null&&c.delete(i),Cp(t,a)}var Rp;Rp=function(t,i,a){if(t!==null)if(t.memoizedProps!==i.pendingProps||Tn.current)An=!0;else{if((t.lanes&a)===0&&(i.flags&128)===0)return An=!1,t0(t,i,a);An=(t.flags&131072)!==0}else An=!1,Ot&&(i.flags&1048576)!==0&&cf(i,Mo,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;ko(t,i),t=i.pendingProps;var h=fs(i,mn.current);_s(i,a),h=jc(null,i,c,t,h,a);var x=Oc();return i.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Nn(c)?(x=!0,_o(i)):x=!1,i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,Pc(i),h.updater=Fo,i.stateNode=h,h._reactInternals=i,Wc(i,c,t,a),i=$c(null,i,c,!0,x,a)):(i.tag=0,Ot&&x&&Sc(i),Mn(null,i,h,a),i=i.child),i;case 16:c=i.elementType;e:{switch(ko(t,i),t=i.pendingProps,h=c._init,c=h(c._payload),i.type=c,h=i.tag=x0(c),t=oi(c,t),h){case 0:i=Yc(null,i,c,t,a);break e;case 1:i=np(null,i,c,t,a);break e;case 11:i=Zf(null,i,c,t,a);break e;case 14:i=Qf(null,i,c,oi(c.type,t),a);break e}throw Error(n(306,c,""))}return i;case 0:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:oi(c,h),Yc(t,i,c,h,a);case 1:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:oi(c,h),np(t,i,c,h,a);case 3:e:{if(ip(i),t===null)throw Error(n(387));c=i.pendingProps,x=i.memoizedState,h=x.element,vf(t,i),Ao(i,c,null,a);var w=i.memoizedState;if(c=w.element,x.isDehydrated)if(x={element:c,isDehydrated:!1,cache:w.cache,pendingSuspenseBoundaries:w.pendingSuspenseBoundaries,transitions:w.transitions},i.updateQueue.baseState=x,i.memoizedState=x,i.flags&256){h=Ss(Error(n(423)),i),i=rp(t,i,c,a,h);break e}else if(c!==h){h=Ss(Error(n(424)),i),i=rp(t,i,c,a,h);break e}else for(On=nr(i.stateNode.containerInfo.firstChild),jn=i,Ot=!0,ai=null,a=xf(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(xs(),c===h){i=Ui(t,i,a);break e}Mn(t,i,c,a)}i=i.child}return i;case 5:return Sf(i),t===null&&Ec(i),c=i.type,h=i.pendingProps,x=t!==null?t.memoizedProps:null,w=h.children,mc(c,h)?w=null:x!==null&&mc(c,x)&&(i.flags|=32),tp(t,i),Mn(t,i,w,a),i.child;case 6:return t===null&&Ec(i),null;case 13:return sp(t,i,a);case 4:return Dc(i,i.stateNode.containerInfo),c=i.pendingProps,t===null?i.child=gs(i,null,c,a):Mn(t,i,c,a),i.child;case 11:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:oi(c,h),Zf(t,i,c,h,a);case 7:return Mn(t,i,i.pendingProps,a),i.child;case 8:return Mn(t,i,i.pendingProps.children,a),i.child;case 12:return Mn(t,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,h=i.pendingProps,x=i.memoizedProps,w=h.value,Ft(bo,c._currentValue),c._currentValue=w,x!==null)if(si(x.value,w)){if(x.children===h.children&&!Tn.current){i=Ui(t,i,a);break e}}else for(x=i.child,x!==null&&(x.return=i);x!==null;){var k=x.dependencies;if(k!==null){w=x.child;for(var z=k.firstContext;z!==null;){if(z.context===c){if(x.tag===1){z=Fi(-1,a&-a),z.tag=2;var se=x.updateQueue;if(se!==null){se=se.shared;var Se=se.pending;Se===null?z.next=z:(z.next=Se.next,Se.next=z),se.pending=z}}x.lanes|=a,z=x.alternate,z!==null&&(z.lanes|=a),Cc(x.return,a,i),k.lanes|=a;break}z=z.next}}else if(x.tag===10)w=x.type===i.type?null:x.child;else if(x.tag===18){if(w=x.return,w===null)throw Error(n(341));w.lanes|=a,k=w.alternate,k!==null&&(k.lanes|=a),Cc(w,a,i),w=x.sibling}else w=x.child;if(w!==null)w.return=x;else for(w=x;w!==null;){if(w===i){w=null;break}if(x=w.sibling,x!==null){x.return=w.return,w=x;break}w=w.return}x=w}Mn(t,i,h.children,a),i=i.child}return i;case 9:return h=i.type,c=i.pendingProps.children,_s(i,a),h=$n(h),c=c(h),i.flags|=1,Mn(t,i,c,a),i.child;case 14:return c=i.type,h=oi(c,i.pendingProps),h=oi(c.type,h),Qf(t,i,c,h,a);case 15:return Jf(t,i,i.type,i.pendingProps,a);case 17:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:oi(c,h),ko(t,i),i.tag=1,Nn(c)?(t=!0,_o(i)):t=!1,_s(i,a),Gf(i,c,h),Wc(i,c,h,a),$c(null,i,c,!0,t,a);case 19:return op(t,i,a);case 22:return ep(t,i,a)}throw Error(n(156,i.tag))};function Pp(t,i){return ae(t,i)}function m0(t,i,a,c){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(t,i,a,c){return new m0(t,i,a,c)}function mu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function x0(t){if(typeof t=="function")return mu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ie)return 11;if(t===fe)return 14}return 2}function fr(t,i){var a=t.alternate;return a===null?(a=Qn(t.tag,i,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=i,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&14680064,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,i=t.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a}function Yo(t,i,a,c,h,x){var w=2;if(c=t,typeof t=="function")mu(t)&&(w=1);else if(typeof t=="string")w=5;else e:switch(t){case O:return zr(a.children,h,x,i);case j:w=8,h|=8;break;case P:return t=Qn(12,a,i,h|2),t.elementType=P,t.lanes=x,t;case J:return t=Qn(13,a,i,h),t.elementType=J,t.lanes=x,t;case de:return t=Qn(19,a,i,h),t.elementType=de,t.lanes=x,t;case he:return $o(a,h,x,i);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case A:w=10;break e;case I:w=9;break e;case ie:w=11;break e;case fe:w=14;break e;case H:w=16,c=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return i=Qn(w,a,i,h),i.elementType=t,i.type=c,i.lanes=x,i}function zr(t,i,a,c){return t=Qn(7,t,c,i),t.lanes=a,t}function $o(t,i,a,c){return t=Qn(22,t,c,i),t.elementType=he,t.lanes=a,t.stateNode={isHidden:!1},t}function xu(t,i,a){return t=Qn(6,t,null,i),t.lanes=a,t}function gu(t,i,a){return i=Qn(4,t.children!==null?t.children:[],t.key,i),i.lanes=a,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}function g0(t,i,a,c,h){this.tag=i,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Xn(0),this.expirationTimes=Xn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Xn(0),this.identifierPrefix=c,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function vu(t,i,a,c,h,x,w,k,z){return t=new g0(t,i,a,k,z),i===1?(i=1,x===!0&&(i|=8)):i=0,x=Qn(3,null,null,i),t.current=x,x.stateNode=t,x.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Pc(x),t}function v0(t,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:B,key:c==null?null:""+c,children:t,containerInfo:i,implementation:a}}function Dp(t){if(!t)return rr;t=t._reactInternals;e:{if(_i(t)!==t||t.tag!==1)throw Error(n(170));var i=t;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Nn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(n(171))}if(t.tag===1){var a=t.type;if(Nn(a))return af(t,a,i)}return i}function Lp(t,i,a,c,h,x,w,k,z){return t=vu(a,c,!0,t,h,x,w,k,z),t.context=Dp(null),a=t.current,c=wn(),h=dr(a),x=Fi(c,h),x.callback=i??null,or(a,x,h),t.current.lanes=h,bn(t,h,c),Rn(t,c),t}function Ko(t,i,a,c){var h=i.current,x=wn(),w=dr(h);return a=Dp(a),i.context===null?i.context=a:i.pendingContext=a,i=Fi(x,w),i.payload={element:t},c=c===void 0?null:c,c!==null&&(i.callback=c),t=or(h,i,w),t!==null&&(ui(t,h,w,x),No(t,h,w)),w}function Zo(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Ip(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<i?a:i}}function _u(t,i){Ip(t,i),(t=t.alternate)&&Ip(t,i)}function _0(){return null}var Fp=typeof reportError=="function"?reportError:function(t){console.error(t)};function yu(t){this._internalRoot=t}Qo.prototype.render=yu.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(n(409));Ko(t,i,null,null)},Qo.prototype.unmount=yu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;jr(function(){Ko(null,t,null,null)}),i[Ri]=null}};function Qo(t){this._internalRoot=t}Qo.prototype.unstable_scheduleHydration=function(t){if(t){var i=gh();t={blockedOn:null,target:t,priority:i};for(var a=0;a<Ji.length&&i!==0&&i<Ji[a].priority;a++);Ji.splice(a,0,t),a===0&&yh(t)}};function Su(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Jo(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Up(){}function y0(t,i,a,c,h){if(h){if(typeof c=="function"){var x=c;c=function(){var se=Zo(w);x.call(se)}}var w=Lp(i,c,t,0,null,!1,!1,"",Up);return t._reactRootContainer=w,t[Ri]=w.current,ma(t.nodeType===8?t.parentNode:t),jr(),w}for(;h=t.lastChild;)t.removeChild(h);if(typeof c=="function"){var k=c;c=function(){var se=Zo(z);k.call(se)}}var z=vu(t,0,!1,null,null,!1,!1,"",Up);return t._reactRootContainer=z,t[Ri]=z.current,ma(t.nodeType===8?t.parentNode:t),jr(function(){Ko(i,z,a,c)}),z}function el(t,i,a,c,h){var x=a._reactRootContainer;if(x){var w=x;if(typeof h=="function"){var k=h;h=function(){var z=Zo(w);k.call(z)}}Ko(i,w,t,h)}else w=y0(a,i,t,h,c);return Zo(w)}mh=function(t){switch(t.tag){case 3:var i=t.stateNode;if(i.current.memoizedState.isDehydrated){var a=Qt(i.pendingLanes);a!==0&&(Wl(i,a|1),Rn(i,be()),(wt&6)===0&&(Es=be()+500,sr()))}break;case 13:jr(function(){var c=Ii(t,1);if(c!==null){var h=wn();ui(c,t,1,h)}}),_u(t,1)}},Xl=function(t){if(t.tag===13){var i=Ii(t,134217728);if(i!==null){var a=wn();ui(i,t,134217728,a)}_u(t,134217728)}},xh=function(t){if(t.tag===13){var i=dr(t),a=Ii(t,i);if(a!==null){var c=wn();ui(a,t,i,c)}_u(t,i)}},gh=function(){return Dt},vh=function(t,i){var a=Dt;try{return Dt=t,i()}finally{Dt=a}},ue=function(t,i,a){switch(i){case"input":if(ct(t,a),i=a.name,a.type==="radio"&&i!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==t&&c.form===t.form){var h=go(c);if(!h)throw Error(n(90));mt(c),ct(c,h)}}}break;case"textarea":xe(t,a);break;case"select":i=a.value,i!=null&&D(t,!!a.multiple,i,!1)}},lt=hu,Mt=jr;var S0={usingClientEntryPoint:!1,Events:[va,ds,go,Te,Ge,hu]},Da={findFiberByHostInstance:Rr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},M0={bundleType:Da.bundleType,version:Da.version,rendererPackageName:Da.rendererPackageName,rendererConfig:Da.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=N(t),t===null?null:t.stateNode},findFiberByHostInstance:Da.findFiberByHostInstance||_0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tl.isDisabled&&tl.supportsFiber)try{At=tl.inject(M0),vt=tl}catch{}}return Pn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=S0,Pn.createPortal=function(t,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Su(i))throw Error(n(200));return v0(t,i,null,a)},Pn.createRoot=function(t,i){if(!Su(t))throw Error(n(299));var a=!1,c="",h=Fp;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(h=i.onRecoverableError)),i=vu(t,1,!1,null,null,a,!1,c,h),t[Ri]=i.current,ma(t.nodeType===8?t.parentNode:t),new yu(i)},Pn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=N(i),t=t===null?null:t.stateNode,t},Pn.flushSync=function(t){return jr(t)},Pn.hydrate=function(t,i,a){if(!Jo(i))throw Error(n(200));return el(null,t,i,!0,a)},Pn.hydrateRoot=function(t,i,a){if(!Su(t))throw Error(n(405));var c=a!=null&&a.hydratedSources||null,h=!1,x="",w=Fp;if(a!=null&&(a.unstable_strictMode===!0&&(h=!0),a.identifierPrefix!==void 0&&(x=a.identifierPrefix),a.onRecoverableError!==void 0&&(w=a.onRecoverableError)),i=Lp(i,null,t,1,a??null,h,!1,x,w),t[Ri]=i.current,ma(t),c)for(t=0;t<c.length;t++)a=c[t],h=a._getVersion,h=h(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,h]:i.mutableSourceEagerHydrationData.push(a,h);return new Qo(i)},Pn.render=function(t,i,a){if(!Jo(i))throw Error(n(200));return el(null,t,i,!1,a)},Pn.unmountComponentAtNode=function(t){if(!Jo(t))throw Error(n(40));return t._reactRootContainer?(jr(function(){el(null,null,t,!1,function(){t._reactRootContainer=null,t[Ri]=null})}),!0):!1},Pn.unstable_batchedUpdates=hu,Pn.unstable_renderSubtreeIntoContainer=function(t,i,a,c){if(!Jo(a))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return el(t,i,a,!1,c)},Pn.version="18.3.1-next-f1338f8080-20240426",Pn}var Gp;function R0(){if(Gp)return Eu.exports;Gp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Eu.exports=C0(),Eu.exports}var Wp;function P0(){if(Wp)return nl;Wp=1;var s=R0();return nl.createRoot=s.createRoot,nl.hydrateRoot=s.hydrateRoot,nl}var D0=P0();const L0=tx(D0);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I0=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),ix=(...s)=>s.filter((e,n,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var F0={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U0=Ne.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:l="",children:u,iconNode:d,...f},p)=>Ne.createElement("svg",{ref:p,...F0,width:e,height:e,stroke:s,strokeWidth:r?Number(n)*24/Number(e):n,className:ix("lucide",l),...f},[...d.map(([g,y])=>Ne.createElement(g,y)),...Array.isArray(u)?u:[u]]));/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yt=(s,e)=>{const n=Ne.forwardRef(({className:r,...l},u)=>Ne.createElement(U0,{ref:u,iconNode:e,className:ix(`lucide-${I0(s)}`,r),...l}));return n.displayName=`${s}`,n};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k0=yt("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ba=yt("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rx=yt("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sx=yt("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j0=yt("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bs=yt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zd=yt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O0=yt("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B0=yt("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z0=yt("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V0=yt("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xp=yt("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H0=yt("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qd=yt("FileCode",[["path",{d:"M10 12.5 8 15l2 2.5",key:"1tg20x"}],["path",{d:"m14 12.5 2 2.5-2 2.5",key:"yinavb"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z",key:"1mlx9k"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G0=yt("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W0=yt("GitBranch",[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Il=yt("GitFork",[["circle",{cx:"12",cy:"18",r:"3",key:"1mpf1b"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["path",{d:"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9",key:"1uq4wg"}],["path",{d:"M12 12v3",key:"158kv8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ax=yt("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ox=yt("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const br=yt("Layers",[["path",{d:"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",key:"8b97xw"}],["path",{d:"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",key:"dd6zsq"}],["path",{d:"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",key:"ep9fru"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X0=yt("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jd=yt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lx=yt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cx=yt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ws=yt("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ux=yt("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ad=yt("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const od=yt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q0=yt("Table",[["path",{d:"M12 3v18",key:"108xh3"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nl=yt("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y0=yt("TrendingDown",[["polyline",{points:"22 17 13.5 8.5 8.5 13.5 2 7",key:"1r2t7k"}],["polyline",{points:"16 17 22 17 22 11",key:"11uiuu"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $0=yt("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const es=yt("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K0=yt("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dx=yt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Wt="/api";async function Xt(s,e){const n=await fetch(s,e);if(!n.ok){const r=await n.json().catch(()=>({}));throw new Error(r.detail||`API Error ${n.status}: ${n.statusText}`)}return n.json()}const ln={getOverview:()=>Xt(`${Wt}/overview`),get3DGraphData:(s="runtime_induced",e=400,n)=>{let r=`${Wt}/graph/data?view=${s}&limit=${e}`;return n&&(r+=`&focus=${encodeURIComponent(n)}`),Xt(r)},getPackageDetail:s=>Xt(`${Wt}/graph/package/${encodeURIComponent(s)}`),searchPackages:s=>Xt(`${Wt}/graph/search?q=${encodeURIComponent(s)}`),getVulnerabilities:(s=1,e=50,n,r)=>{let l=`${Wt}/vulnerabilities?page=${s}&page_size=${e}`;return n&&(l+=`&status=${encodeURIComponent(n)}`),r&&(l+=`&search=${encodeURIComponent(r)}`),Xt(l)},getPositiveCases:()=>Xt(`${Wt}/vulnerabilities/positives`),getPrioritizationScores:(s="M7",e=.5,n=1,r=50,l)=>{let u=`${Wt}/prioritization/scores?model=${s}&alpha=${e}&page=${n}&page_size=${r}`;return l&&(u+=`&search=${encodeURIComponent(l)}`),Xt(u)},getCorrelations:()=>Xt(`${Wt}/prioritization/correlations`),getAlphaSweep:()=>Xt(`${Wt}/prioritization/alpha-sweep`),getSimulations:()=>Xt(`${Wt}/simulation/scenarios`),getSimulationDetail:s=>Xt(`${Wt}/simulation/scenarios/${encodeURIComponent(s)}`),getOptimizations:()=>Xt(`${Wt}/optimization/solutions`),getBudgetSensitivity:()=>Xt(`${Wt}/optimization/budget-sensitivity`),getAbout:()=>Xt(`${Wt}/about`),runInteractiveSimulation:s=>Xt(`${Wt}/simulation/run`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}),liveLookup:s=>Xt(`${Wt}/vulnerabilities/live-lookup`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}),analyzeProject:s=>Xt(`${Wt}/project/analyze`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}),getMLMetrics:()=>Xt(`${Wt}/ml/metrics`),getSixModels:()=>Xt(`${Wt}/ml/six-models`),getBestModel:()=>Xt(`${Wt}/ml/best-model`),predictExposure:(s,e=!0)=>Xt(`${Wt}/ml/predict?compare_ground_truth=${e}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}),comparePredictionVsActual:s=>Xt(`${Wt}/ml/predict-vs-actual/${encodeURIComponent(s)}`)},Ga=({message:s="Absence of Evidence != Evidence of Absence: Exactly 6 package versions in the canonical 1,000-package sample matched published OSV advisories. The remaining 994 packages (NO_KNOWN_MATCH) are not verified safe. Two packages failed registry collection (QUERY_FAILED).",variant:e="warning"})=>{const n=e==="warning";return o.jsxs("div",{className:`p-3.5 rounded-xl border flex items-start gap-3 my-4 text-xs leading-relaxed ${n?"bg-amber-500/10 border-amber-500/30 text-amber-200":"bg-cyan-500/10 border-cyan-500/30 text-cyan-200"}`,children:[n?o.jsx(es,{className:"w-4 h-4 text-amber-400 shrink-0 mt-0.5"}):o.jsx(ux,{className:"w-4 h-4 text-cyan-400 shrink-0 mt-0.5"}),o.jsxs("div",{children:[o.jsx("span",{className:"font-semibold uppercase tracking-wider font-mono mr-1.5",children:n?"Scientific Integrity Mandate:":"Research Specification:"}),o.jsx("span",{className:"text-slate-300",children:s})]})]})},Z0=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=Ne.useState(null),[l,u]=Ne.useState(!0),[d,f]=Ne.useState(null);return Ne.useEffect(()=>{ln.getOverview().then(p=>{r(p),u(!1)}).catch(p=>{f(p.message),u(!1)})},[]),l?o.jsxs("div",{className:"flex flex-col items-center justify-center min-h-[50vh] gap-3",children:[o.jsx("div",{className:"w-10 h-10 border-2 border-[#D4FF32]/20 border-t-[#D4FF32] rounded-full animate-spin"}),o.jsx("p",{className:"text-xs font-mono text-[#D4FF32] tracking-widest uppercase",children:"Loading Supply Chain Matrix..."})]}):d||!n?o.jsxs("div",{className:"p-8 text-center glass-panel glass-panel-threat max-w-xl mx-auto my-12",children:[o.jsx(Ws,{className:"w-10 h-10 text-[#FF1A75] mx-auto mb-3"}),o.jsx("h3",{className:"text-base font-bold text-white mb-2",children:"Supply Chain Telemetry Unavailable"}),o.jsx("p",{className:"text-xs text-slate-400 mb-4",children:d||"Failed to load command center KPIs."}),o.jsx("button",{onClick:()=>window.location.reload(),className:"btn-lime text-xs",children:"Retry Ingestion"})]}):o.jsxs("div",{className:"space-y-8 animate-fadeIn pb-14",children:[o.jsxs("div",{className:"p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0F121C] via-[#090A10] to-[#07080C] border border-white/10 relative overflow-hidden",children:[o.jsx("div",{className:"absolute top-0 right-0 w-96 h-96 bg-[#D4FF32]/[0.025] rounded-full blur-3xl pointer-events-none"}),o.jsx("div",{className:"absolute bottom-0 right-1/3 w-80 h-80 bg-[#FF1A75]/[0.025] rounded-full blur-3xl pointer-events-none"}),o.jsxs("div",{className:"flex flex-col lg:flex-row lg:items-end justify-between gap-6 relative z-10",children:[o.jsxs("div",{className:"max-w-4xl space-y-3",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsxs("span",{className:"editorial-hero-tag",children:[o.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[#D4FF32] animate-pulse"}),"EMPIRICAL SUPPLY CHAIN INTELLIGENCE"]}),o.jsx("span",{className:"text-[11px] font-mono text-slate-500",children:"// POPULATION: DIST-TAGS.LATEST"})]}),o.jsxs("h1",{className:"text-3xl sm:text-4xl md:text-5xl font-black text-[#F5F4EE] tracking-tight leading-[1.08] uppercase",children:["TOPOLOGICAL ",o.jsx("span",{className:"text-[#D4FF32]",children:"ATTACK SURFACE"})," ARCHITECTURE"]}),o.jsx("p",{className:"text-sm text-slate-300 leading-relaxed max-w-3xl font-normal pt-1",children:"SentinelGraph evaluates how vulnerability blast radius concentrates in recursive structural hubs. Conventional CVE triage without topological modeling fundamentally misallocates security engineering effort."})]}),o.jsxs("div",{className:"bg-[#07080C]/80 border border-white/10 p-4 rounded-xl font-mono text-xs text-slate-400 space-y-2 w-full lg:w-auto lg:min-w-[280px]",children:[o.jsx("div",{className:"text-[10px] text-slate-500 uppercase font-bold tracking-wider",children:"// Research Spec"}),o.jsxs("div",{className:"flex items-center justify-between gap-4",children:[o.jsx("span",{className:"text-slate-400",children:"CANONICAL SAMPLE:"}),o.jsx("span",{className:"text-white font-bold",children:"1,000 PKGS"})]}),o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1",children:[o.jsx("span",{className:"text-slate-400",children:"GRAPH CONVENTION:"}),o.jsx("span",{className:"text-[#D4FF32] font-bold text-[11px]",children:"A ──► B (A depends on B)"})]}),o.jsxs("div",{className:"flex items-center justify-between gap-4",children:[o.jsx("span",{className:"text-slate-400",children:"OSV MATCHES:"}),o.jsx("span",{className:"text-[#FF1A75] font-bold",children:"6 VERIFIED (0.6%)"})]})]})]})]}),o.jsx(Ga,{message:n.scientific_integrity_notice,variant:"warning"}),o.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-12 gap-5",children:[o.jsxs("div",{className:"md:col-span-4 glass-panel p-6 flex flex-col justify-between border-t-2 border-t-[#D4FF32]",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center justify-between text-slate-400 mb-2",children:[o.jsx("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-slate-300",children:"01 // Population"}),o.jsx(br,{className:"w-4 h-4 text-[#D4FF32]"})]}),o.jsx("div",{className:"text-5xl font-black text-white font-mono tracking-tighter",children:n.canonical_packages_count.toLocaleString()}),o.jsx("div",{className:"text-xs text-slate-400 mt-2 font-medium",children:"Canonical npm Packages Assessed"})]}),o.jsxs("div",{className:"mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-500",children:[o.jsx("span",{children:"dist-tags.latest"}),o.jsx("span",{className:"text-[#D4FF32] font-semibold",children:"100% Ingestion"})]})]}),o.jsxs("div",{className:"md:col-span-5 glass-panel p-6 flex flex-col justify-between border-t-2 border-t-slate-500",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center justify-between text-slate-400 mb-2",children:[o.jsx("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-slate-300",children:"02 // Graph Topology"}),o.jsx(W0,{className:"w-4 h-4 text-slate-300"})]}),o.jsx("div",{className:"text-5xl font-black text-[#D4FF32] font-mono tracking-tighter",children:n.runtime_induced_edges.toLocaleString()}),o.jsx("div",{className:"text-xs text-slate-400 mt-2 font-medium",children:"Runtime Induced Edges (14,733 raw declarations)"})]}),o.jsxs("div",{className:"mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-400",children:[o.jsx("span",{children:"Giant Component:"}),o.jsxs("span",{className:"text-white font-bold",children:[(n.giant_component_fraction*100).toFixed(1),"% (",n.giant_component_size," pkgs)"]})]})]}),o.jsxs("div",{className:"md:col-span-3 glass-panel glass-panel-magenta p-6 flex flex-col justify-between border-t-2 border-t-[#FF1A75]",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center justify-between text-slate-400 mb-2",children:[o.jsx("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-[#FF4D94]",children:"03 // Threat Reality"}),o.jsx(Ws,{className:"w-4 h-4 text-[#FF1A75]"})]}),o.jsxs("div",{className:"text-5xl font-black text-[#FF1A75] font-mono tracking-tighter flex items-baseline gap-2",children:[n.status_counts.MATCHED_VULNERABILITY,o.jsx("span",{className:"text-xs font-normal text-slate-400 font-mono",children:"/ 1,000"})]}),o.jsx("div",{className:"text-xs text-slate-300 mt-2 font-medium",children:"Verified OSV Advisory Matches (0.6%)"})]}),o.jsx("div",{className:"mt-5 pt-3 border-t border-[#FF1A75]/20 text-[11px] text-[#FF4D94] font-mono",children:"Absence of evidence != Safe"})]})]}),o.jsxs("div",{className:"space-y-3",children:[o.jsxs("div",{className:"flex items-center justify-between text-xs font-mono font-bold text-slate-400 uppercase tracking-widest",children:[o.jsx("span",{children:"// Interactive Analysis Workspaces"}),o.jsx("span",{children:"Click to Launch"})]}),o.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",children:[o.jsxs("button",{onClick:()=>e("simulation"),className:"p-5 rounded-xl bg-[#0E1017] border border-white/10 hover:border-[#D4FF32] transition-all group text-left flex flex-col justify-between",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center justify-between mb-3",children:[o.jsx("span",{className:"text-[10px] font-mono font-bold text-[#D4FF32]",children:"01 // DYNAMIC"}),o.jsx(Bs,{className:"w-4 h-4 text-slate-600 group-hover:text-[#D4FF32] transition-colors"})]}),o.jsx("h4",{className:"text-sm font-bold text-white group-hover:text-[#D4FF32] transition-colors",children:"What-If Simulator"}),o.jsx("p",{className:"text-xs text-slate-400 mt-1.5 leading-relaxed",children:"Sever nodes and edges in-memory; compute real-time NetworkX topological deltas and severed dependents."})]}),o.jsxs("div",{className:"text-xs font-mono font-bold text-[#D4FF32] mt-4 flex items-center gap-1.5",children:["Launch Simulator ",o.jsx(Ba,{className:"w-3.5 h-3.5"})]})]}),o.jsxs("button",{onClick:()=>e("graph3d"),className:"p-5 rounded-xl bg-[#0E1017] border border-white/10 hover:border-violet-400 transition-all group text-left flex flex-col justify-between",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center justify-between mb-3",children:[o.jsx("span",{className:"text-[10px] font-mono font-bold text-violet-400",children:"02 // WEBGL"}),o.jsx(Bs,{className:"w-4 h-4 text-slate-600 group-hover:text-violet-400 transition-colors"})]}),o.jsx("h4",{className:"text-sm font-bold text-white group-hover:text-violet-300 transition-colors",children:"3D Topology Universe"}),o.jsx("p",{className:"text-xs text-slate-400 mt-1.5 leading-relaxed",children:"Sculptural 3D exploration with deterministic positioning, neighborhood highlight filters, and node telemetry."})]}),o.jsxs("div",{className:"text-xs font-mono font-bold text-violet-400 mt-4 flex items-center gap-1.5",children:["Explore 3D Graph ",o.jsx(Ba,{className:"w-3.5 h-3.5"})]})]}),o.jsxs("button",{onClick:()=>e("project"),className:"p-5 rounded-xl bg-[#0E1017] border border-white/10 hover:border-[#D4FF32] transition-all group text-left flex flex-col justify-between",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center justify-between mb-3",children:[o.jsx("span",{className:"text-[10px] font-mono font-bold text-[#D4FF32]",children:"03 // INGESTION"}),o.jsx(Bs,{className:"w-4 h-4 text-slate-600 group-hover:text-[#D4FF32] transition-colors"})]}),o.jsx("h4",{className:"text-sm font-bold text-white group-hover:text-[#D4FF32] transition-colors",children:"Project Manifest Scanner"}),o.jsxs("p",{className:"text-xs text-slate-400 mt-1.5 leading-relaxed",children:["Upload or paste ",o.jsx("code",{className:"text-slate-300 font-mono",children:"package.json"})," to evaluate exposure against the SentinelGraph knowledge base."]})]}),o.jsxs("div",{className:"text-xs font-mono font-bold text-[#D4FF32] mt-4 flex items-center gap-1.5",children:["Analyze Manifest ",o.jsx(Ba,{className:"w-3.5 h-3.5"})]})]}),o.jsxs("button",{onClick:()=>e("vulnerabilities"),className:"p-5 rounded-xl bg-[#0E1017] border border-white/10 hover:border-[#FF1A75] transition-all group text-left flex flex-col justify-between",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center justify-between mb-3",children:[o.jsx("span",{className:"text-[10px] font-mono font-bold text-[#FF1A75]",children:"04 // INTELLIGENCE"}),o.jsx(Bs,{className:"w-4 h-4 text-slate-600 group-hover:text-[#FF1A75] transition-colors"})]}),o.jsx("h4",{className:"text-sm font-bold text-white group-hover:text-[#FF4D94] transition-colors",children:"Vulnerability Intel & OSV"}),o.jsx("p",{className:"text-xs text-slate-400 mt-1.5 leading-relaxed",children:"Dynamic α-parameter weighting (M1–M8), verified positive spotlight, and live Google OSV queries."})]}),o.jsxs("div",{className:"text-xs font-mono font-bold text-[#FF1A75] mt-4 flex items-center gap-1.5",children:["Inspect Advisories ",o.jsx(Ba,{className:"w-3.5 h-3.5"})]})]})]})]}),o.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[o.jsxs("div",{className:"lg:col-span-5 xl:col-span-4 glass-panel p-6 space-y-4",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[o.jsxs("div",{children:[o.jsx("h3",{className:"text-sm font-bold text-white uppercase tracking-wider font-mono",children:"// Vulnerability Assessment Breakdown"}),o.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Assessed against official Google OSV advisory feeds"})]}),o.jsx("span",{className:"text-xs font-mono text-slate-500",children:"N=1,002"})]}),o.jsxs("div",{className:"space-y-3 pt-1",children:[o.jsxs("div",{className:"p-4 rounded-xl bg-[#FF1A75]/[0.08] border border-[#FF1A75]/30 space-y-2",children:[o.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[o.jsx("span",{className:"font-bold text-[#FF4D94]",children:"MATCHED_VULNERABILITY"}),o.jsxs("span",{className:"font-extrabold text-[#FF1A75] text-sm",children:[n.status_counts.MATCHED_VULNERABILITY," packages"]})]}),o.jsx("div",{className:"w-full bg-slate-900 rounded-full h-2 overflow-hidden",children:o.jsx("div",{className:"bg-[#FF1A75] h-2 rounded-full",style:{width:"2%"}})}),o.jsxs("div",{className:"text-[11px] font-mono text-slate-300 pt-1",children:["Verified: ",o.jsx("span",{className:"text-[#FF4D94] font-bold",children:"hoek, ammo, hapi, node-forge, urllib, request"})]})]}),o.jsxs("div",{className:"p-4 rounded-xl bg-[#0E1017] border border-white/10 space-y-2",children:[o.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[o.jsx("span",{className:"font-bold text-slate-300",children:"NO_KNOWN_MATCH"}),o.jsxs("span",{className:"font-extrabold text-white text-sm",children:[n.status_counts.NO_KNOWN_MATCH," packages"]})]}),o.jsx("div",{className:"w-full bg-slate-900 rounded-full h-2 overflow-hidden",children:o.jsx("div",{className:"bg-[#D4FF32] h-2 rounded-full",style:{width:"99.2%"}})}),o.jsxs("p",{className:"text-xs text-slate-400 pt-1 leading-relaxed",children:["No matching advisory found in current OSV feeds. ",o.jsx("em",{children:"Absence of advisory evidence does NOT constitute proof of security."})]})]}),o.jsxs("div",{className:"p-3.5 rounded-xl bg-amber-500/[0.08] border border-amber-500/25 space-y-1.5",children:[o.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[o.jsx("span",{className:"font-bold text-amber-300",children:"QUERY_FAILED"}),o.jsxs("span",{className:"font-bold text-amber-400",children:[n.status_counts.QUERY_FAILED," packages"]})]}),o.jsx("p",{className:"text-[11px] text-slate-400 font-mono",children:"@types/inquirer, inquirer (npm registry collection failure)"})]})]})]}),o.jsxs("div",{className:"lg:col-span-7 xl:col-span-8 glass-panel p-6 space-y-4",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[o.jsxs("div",{children:[o.jsx("h3",{className:"text-sm font-bold text-white uppercase tracking-wider font-mono",children:"// Structural Backbone Centrality Leaders"}),o.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Topological authority vs immediate blast radius"})]}),o.jsx("span",{className:"text-xs font-mono text-[#D4FF32]",children:"Runtime Induced"})]}),o.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5 pt-1",children:[o.jsxs("div",{className:"space-y-2",children:[o.jsx("div",{className:"text-xs font-bold text-slate-300 font-mono uppercase tracking-wide",children:"Top 5 // PageRank"}),o.jsx("div",{className:"overflow-x-auto",children:o.jsxs("table",{className:"cyber-table",children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Package"}),o.jsx("th",{children:"PageRank"}),o.jsx("th",{children:"In-Deg"}),o.jsx("th",{children:"View"})]})}),o.jsx("tbody",{children:n.top_packages_pagerank.map((p,g)=>o.jsxs("tr",{children:[o.jsx("td",{children:o.jsxs("div",{className:"flex items-center gap-1.5 font-mono font-medium text-white",children:[o.jsxs("span",{className:"text-slate-500 text-[10px]",children:[g+1,"."]}),p.package_name]})}),o.jsx("td",{className:"font-mono text-[#D4FF32] text-xs font-bold",children:p.pagerank.toFixed(5)}),o.jsx("td",{className:"font-mono text-slate-400 text-xs",children:p.in_degree}),o.jsx("td",{children:o.jsx("button",{onClick:()=>{s(p.package_name),e("graph3d")},className:"text-xs text-[#D4FF32] hover:underline font-mono",children:"Inspect →"})})]},p.package_name))})]})})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsx("div",{className:"text-xs font-bold text-slate-300 font-mono uppercase tracking-wide",children:"Top 5 // In-Degree (Blast Radius)"}),o.jsx("div",{className:"overflow-x-auto",children:o.jsxs("table",{className:"cyber-table",children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Package"}),o.jsx("th",{children:"Dependents"}),o.jsx("th",{children:"View"})]})}),o.jsx("tbody",{children:n.top_packages_indegree.map((p,g)=>o.jsxs("tr",{children:[o.jsx("td",{children:o.jsxs("div",{className:"flex items-center gap-1.5 font-mono font-medium text-white",children:[o.jsxs("span",{className:"text-slate-500 text-[10px]",children:[g+1,"."]}),p.package_name]})}),o.jsxs("td",{className:"font-mono font-bold text-white text-xs",children:[p.in_degree," pkgs"]}),o.jsx("td",{children:o.jsx("button",{onClick:()=>{s(p.package_name),e("graph3d")},className:"text-xs text-[#D4FF32] hover:underline font-mono",children:"Inspect →"})})]},p.package_name))})]})})]})]})]})]})]})};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const eh="170",Q0=0,qp=1,J0=2,hx=1,ev=2,Hi=3,Tr=0,In=1,Gi=2,wr=0,Vs=1,Yp=2,$p=3,Kp=4,tv=5,Kr=100,nv=101,iv=102,rv=103,sv=104,av=200,ov=201,lv=202,cv=203,ld=204,cd=205,uv=206,dv=207,hv=208,fv=209,pv=210,mv=211,xv=212,gv=213,vv=214,ud=0,dd=1,hd=2,Xs=3,fd=4,pd=5,md=6,xd=7,fx=0,_v=1,yv=2,Er=0,Sv=1,Mv=2,wv=3,Ev=4,bv=5,Tv=6,Nv=7,px=300,qs=301,Ys=302,gd=303,vd=304,Ol=306,_d=1e3,Qr=1001,yd=1002,gi=1003,Av=1004,il=1005,Ti=1006,Nu=1007,Jr=1008,Yi=1009,mx=1010,xx=1011,Ha=1012,th=1013,ts=1014,Wi=1015,Wa=1016,nh=1017,ih=1018,$s=1020,gx=35902,vx=1021,_x=1022,mi=1023,yx=1024,Sx=1025,Hs=1026,Ks=1027,Mx=1028,rh=1029,wx=1030,sh=1031,ah=1033,Al=33776,Cl=33777,Rl=33778,Pl=33779,Sd=35840,Md=35841,wd=35842,Ed=35843,bd=36196,Td=37492,Nd=37496,Ad=37808,Cd=37809,Rd=37810,Pd=37811,Dd=37812,Ld=37813,Id=37814,Fd=37815,Ud=37816,kd=37817,jd=37818,Od=37819,Bd=37820,zd=37821,Dl=36492,Vd=36494,Hd=36495,Ex=36283,Gd=36284,Wd=36285,Xd=36286,Cv=3200,Rv=3201,bx=0,Pv=1,Mr="",ei="srgb",Qs="srgb-linear",Bl="linear",Lt="srgb",Ts=7680,Zp=519,Dv=512,Lv=513,Iv=514,Tx=515,Fv=516,Uv=517,kv=518,jv=519,Qp=35044,Jp="300 es",Xi=2e3,Fl=2001;class Js{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(n)===-1&&r[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const u=l.indexOf(n);u!==-1&&l.splice(u,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let u=0,d=l.length;u<d;u++)l[u].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Au=Math.PI/180,qd=180/Math.PI;function Xa(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(_n[s&255]+_n[s>>8&255]+_n[s>>16&255]+_n[s>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[n&63|128]+_n[n>>8&255]+"-"+_n[n>>16&255]+_n[n>>24&255]+_n[r&255]+_n[r>>8&255]+_n[r>>16&255]+_n[r>>24&255]).toLowerCase()}function Ln(s,e,n){return Math.max(e,Math.min(n,s))}function Ov(s,e){return(s%e+e)%e}function Cu(s,e,n){return(1-n)*s+n*e}function Ia(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Dn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Ct{constructor(e=0,n=0){Ct.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,r=this.y,l=e.elements;return this.x=l[0]*n+l[3]*r+l[6],this.y=l[1]*n+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(Ln(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y;return n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const r=Math.cos(n),l=Math.sin(n),u=this.x-e.x,d=this.y-e.y;return this.x=u*r-d*l+e.x,this.y=u*l+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ft{constructor(e,n,r,l,u,d,f,p,g){ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,r,l,u,d,f,p,g)}set(e,n,r,l,u,d,f,p,g){const y=this.elements;return y[0]=e,y[1]=l,y[2]=f,y[3]=n,y[4]=u,y[5]=p,y[6]=r,y[7]=d,y[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(e,n,r){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,l=n.elements,u=this.elements,d=r[0],f=r[3],p=r[6],g=r[1],y=r[4],_=r[7],v=r[2],M=r[5],b=r[8],E=l[0],S=l[3],m=l[6],F=l[1],L=l[4],C=l[7],Q=l[2],B=l[5],O=l[8];return u[0]=d*E+f*F+p*Q,u[3]=d*S+f*L+p*B,u[6]=d*m+f*C+p*O,u[1]=g*E+y*F+_*Q,u[4]=g*S+y*L+_*B,u[7]=g*m+y*C+_*O,u[2]=v*E+M*F+b*Q,u[5]=v*S+M*L+b*B,u[8]=v*m+M*C+b*O,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[1],l=e[2],u=e[3],d=e[4],f=e[5],p=e[6],g=e[7],y=e[8];return n*d*y-n*f*g-r*u*y+r*f*p+l*u*g-l*d*p}invert(){const e=this.elements,n=e[0],r=e[1],l=e[2],u=e[3],d=e[4],f=e[5],p=e[6],g=e[7],y=e[8],_=y*d-f*g,v=f*p-y*u,M=g*u-d*p,b=n*_+r*v+l*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/b;return e[0]=_*E,e[1]=(l*g-y*r)*E,e[2]=(f*r-l*d)*E,e[3]=v*E,e[4]=(y*n-l*p)*E,e[5]=(l*u-f*n)*E,e[6]=M*E,e[7]=(r*p-g*n)*E,e[8]=(d*n-r*u)*E,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,r,l,u,d,f){const p=Math.cos(u),g=Math.sin(u);return this.set(r*p,r*g,-r*(p*d+g*f)+d+e,-l*g,l*p,-l*(-g*d+p*f)+f+n,0,0,1),this}scale(e,n){return this.premultiply(Ru.makeScale(e,n)),this}rotate(e){return this.premultiply(Ru.makeRotation(-e)),this}translate(e,n){return this.premultiply(Ru.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,r=e.elements;for(let l=0;l<9;l++)if(n[l]!==r[l])return!1;return!0}fromArray(e,n=0){for(let r=0;r<9;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ru=new ft;function Nx(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ul(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Bv(){const s=Ul("canvas");return s.style.display="block",s}const em={};function za(s){s in em||(em[s]=!0,console.warn(s))}function zv(s,e,n){return new Promise(function(r,l){function u(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:l();break;case s.TIMEOUT_EXPIRED:setTimeout(u,n);break;default:r()}}setTimeout(u,n)})}function Vv(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Hv(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Et={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(s,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===Lt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Lt&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mr?Bl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,n){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function qi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Gs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const tm=[.64,.33,.3,.6,.15,.06],nm=[.2126,.7152,.0722],im=[.3127,.329],rm=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sm=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Et.define({[Qs]:{primaries:tm,whitePoint:im,transfer:Bl,toXYZ:rm,fromXYZ:sm,luminanceCoefficients:nm,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:tm,whitePoint:im,transfer:Lt,toXYZ:rm,fromXYZ:sm,luminanceCoefficients:nm,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}});let Ns;class Gv{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ns===void 0&&(Ns=Ul("canvas")),Ns.width=e.width,Ns.height=e.height;const r=Ns.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ns}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Ul("canvas");n.width=e.width,n.height=e.height;const r=n.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),u=l.data;for(let d=0;d<u.length;d++)u[d]=qi(u[d]/255)*255;return r.putImageData(l,0,0),n}else if(e.data){const n=e.data.slice(0);for(let r=0;r<n.length;r++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[r]=Math.floor(qi(n[r]/255)*255):n[r]=qi(n[r]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wv=0;class Ax{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=Xa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let d=0,f=l.length;d<f;d++)l[d].isDataTexture?u.push(Pu(l[d].image)):u.push(Pu(l[d]))}else u=Pu(l);r.url=u}return n||(e.images[this.uuid]=r),r}}function Pu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Gv.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xv=0;class Fn extends Js{constructor(e=Fn.DEFAULT_IMAGE,n=Fn.DEFAULT_MAPPING,r=Qr,l=Qr,u=Ti,d=Jr,f=mi,p=Yi,g=Fn.DEFAULT_ANISOTROPY,y=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=Xa(),this.name="",this.source=new Ax(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=u,this.minFilter=d,this.anisotropy=g,this.format=f,this.internalFormat=null,this.type=p,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=y,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==px)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _d:e.x=e.x-Math.floor(e.x);break;case Qr:e.x=e.x<0?0:1;break;case yd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _d:e.y=e.y-Math.floor(e.y);break;case Qr:e.y=e.y<0?0:1;break;case yd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=px;Fn.DEFAULT_ANISOTROPY=1;class qt{constructor(e=0,n=0,r=0,l=1){qt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,r,l){return this.x=e,this.y=n,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,r=this.y,l=this.z,u=this.w,d=e.elements;return this.x=d[0]*n+d[4]*r+d[8]*l+d[12]*u,this.y=d[1]*n+d[5]*r+d[9]*l+d[13]*u,this.z=d[2]*n+d[6]*r+d[10]*l+d[14]*u,this.w=d[3]*n+d[7]*r+d[11]*l+d[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,r,l,u;const p=e.elements,g=p[0],y=p[4],_=p[8],v=p[1],M=p[5],b=p[9],E=p[2],S=p[6],m=p[10];if(Math.abs(y-v)<.01&&Math.abs(_-E)<.01&&Math.abs(b-S)<.01){if(Math.abs(y+v)<.1&&Math.abs(_+E)<.1&&Math.abs(b+S)<.1&&Math.abs(g+M+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const L=(g+1)/2,C=(M+1)/2,Q=(m+1)/2,B=(y+v)/4,O=(_+E)/4,j=(b+S)/4;return L>C&&L>Q?L<.01?(r=0,l=.707106781,u=.707106781):(r=Math.sqrt(L),l=B/r,u=O/r):C>Q?C<.01?(r=.707106781,l=0,u=.707106781):(l=Math.sqrt(C),r=B/l,u=j/l):Q<.01?(r=.707106781,l=.707106781,u=0):(u=Math.sqrt(Q),r=O/u,l=j/u),this.set(r,l,u,n),this}let F=Math.sqrt((S-b)*(S-b)+(_-E)*(_-E)+(v-y)*(v-y));return Math.abs(F)<.001&&(F=1),this.x=(S-b)/F,this.y=(_-E)/F,this.z=(v-y)/F,this.w=Math.acos((g+M+m-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this.w=e.w+(n.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qv extends Js{constructor(e=1,n=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new qt(0,0,e,n),this.scissorTest=!1,this.viewport=new qt(0,0,e,n);const l={width:e,height:n,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const u=new Fn(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);u.flipY=!1,u.generateMipmaps=r.generateMipmaps,u.internalFormat=r.internalFormat,this.textures=[];const d=r.count;for(let f=0;f<d;f++)this.textures[f]=u.clone(),this.textures[f].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,r=1){if(this.width!==e||this.height!==n||this.depth!==r){this.width=e,this.height=n,this.depth=r;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=n,this.textures[l].image.depth=r;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,l=e.textures.length;r<l;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new Ax(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ns extends qv{constructor(e=1,n=1,r={}){super(e,n,r),this.isWebGLRenderTarget=!0}}class Cx extends Fn{constructor(e=null,n=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:r,depth:l},this.magFilter=gi,this.minFilter=gi,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yv extends Fn{constructor(e=null,n=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:r,depth:l},this.magFilter=gi,this.minFilter=gi,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qa{constructor(e=0,n=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=r,this._w=l}static slerpFlat(e,n,r,l,u,d,f){let p=r[l+0],g=r[l+1],y=r[l+2],_=r[l+3];const v=u[d+0],M=u[d+1],b=u[d+2],E=u[d+3];if(f===0){e[n+0]=p,e[n+1]=g,e[n+2]=y,e[n+3]=_;return}if(f===1){e[n+0]=v,e[n+1]=M,e[n+2]=b,e[n+3]=E;return}if(_!==E||p!==v||g!==M||y!==b){let S=1-f;const m=p*v+g*M+y*b+_*E,F=m>=0?1:-1,L=1-m*m;if(L>Number.EPSILON){const Q=Math.sqrt(L),B=Math.atan2(Q,m*F);S=Math.sin(S*B)/Q,f=Math.sin(f*B)/Q}const C=f*F;if(p=p*S+v*C,g=g*S+M*C,y=y*S+b*C,_=_*S+E*C,S===1-f){const Q=1/Math.sqrt(p*p+g*g+y*y+_*_);p*=Q,g*=Q,y*=Q,_*=Q}}e[n]=p,e[n+1]=g,e[n+2]=y,e[n+3]=_}static multiplyQuaternionsFlat(e,n,r,l,u,d){const f=r[l],p=r[l+1],g=r[l+2],y=r[l+3],_=u[d],v=u[d+1],M=u[d+2],b=u[d+3];return e[n]=f*b+y*_+p*M-g*v,e[n+1]=p*b+y*v+g*_-f*M,e[n+2]=g*b+y*M+f*v-p*_,e[n+3]=y*b-f*_-p*v-g*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,r,l){return this._x=e,this._y=n,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const r=e._x,l=e._y,u=e._z,d=e._order,f=Math.cos,p=Math.sin,g=f(r/2),y=f(l/2),_=f(u/2),v=p(r/2),M=p(l/2),b=p(u/2);switch(d){case"XYZ":this._x=v*y*_+g*M*b,this._y=g*M*_-v*y*b,this._z=g*y*b+v*M*_,this._w=g*y*_-v*M*b;break;case"YXZ":this._x=v*y*_+g*M*b,this._y=g*M*_-v*y*b,this._z=g*y*b-v*M*_,this._w=g*y*_+v*M*b;break;case"ZXY":this._x=v*y*_-g*M*b,this._y=g*M*_+v*y*b,this._z=g*y*b+v*M*_,this._w=g*y*_-v*M*b;break;case"ZYX":this._x=v*y*_-g*M*b,this._y=g*M*_+v*y*b,this._z=g*y*b-v*M*_,this._w=g*y*_+v*M*b;break;case"YZX":this._x=v*y*_+g*M*b,this._y=g*M*_+v*y*b,this._z=g*y*b-v*M*_,this._w=g*y*_-v*M*b;break;case"XZY":this._x=v*y*_-g*M*b,this._y=g*M*_-v*y*b,this._z=g*y*b+v*M*_,this._w=g*y*_+v*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const r=n/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,r=n[0],l=n[4],u=n[8],d=n[1],f=n[5],p=n[9],g=n[2],y=n[6],_=n[10],v=r+f+_;if(v>0){const M=.5/Math.sqrt(v+1);this._w=.25/M,this._x=(y-p)*M,this._y=(u-g)*M,this._z=(d-l)*M}else if(r>f&&r>_){const M=2*Math.sqrt(1+r-f-_);this._w=(y-p)/M,this._x=.25*M,this._y=(l+d)/M,this._z=(u+g)/M}else if(f>_){const M=2*Math.sqrt(1+f-r-_);this._w=(u-g)/M,this._x=(l+d)/M,this._y=.25*M,this._z=(p+y)/M}else{const M=2*Math.sqrt(1+_-r-f);this._w=(d-l)/M,this._x=(u+g)/M,this._y=(p+y)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let r=e.dot(n)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ln(this.dot(e),-1,1)))}rotateTowards(e,n){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,n/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const r=e._x,l=e._y,u=e._z,d=e._w,f=n._x,p=n._y,g=n._z,y=n._w;return this._x=r*y+d*f+l*g-u*p,this._y=l*y+d*p+u*f-r*g,this._z=u*y+d*g+r*p-l*f,this._w=d*y-r*f-l*p-u*g,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const r=this._x,l=this._y,u=this._z,d=this._w;let f=d*e._w+r*e._x+l*e._y+u*e._z;if(f<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,f=-f):this.copy(e),f>=1)return this._w=d,this._x=r,this._y=l,this._z=u,this;const p=1-f*f;if(p<=Number.EPSILON){const M=1-n;return this._w=M*d+n*this._w,this._x=M*r+n*this._x,this._y=M*l+n*this._y,this._z=M*u+n*this._z,this.normalize(),this}const g=Math.sqrt(p),y=Math.atan2(g,f),_=Math.sin((1-n)*y)/g,v=Math.sin(n*y)/g;return this._w=d*_+this._w*v,this._x=r*_+this._x*v,this._y=l*_+this._y*v,this._z=u*_+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,n,r){return this.copy(e).slerp(n,r)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),u=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(n),u*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ne{constructor(e=0,n=0,r=0){ne.prototype.isVector3=!0,this.x=e,this.y=n,this.z=r}set(e,n,r){return r===void 0&&(r=this.z),this.x=e,this.y=n,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(am.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(am.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,r=this.y,l=this.z,u=e.elements;return this.x=u[0]*n+u[3]*r+u[6]*l,this.y=u[1]*n+u[4]*r+u[7]*l,this.z=u[2]*n+u[5]*r+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,r=this.y,l=this.z,u=e.elements,d=1/(u[3]*n+u[7]*r+u[11]*l+u[15]);return this.x=(u[0]*n+u[4]*r+u[8]*l+u[12])*d,this.y=(u[1]*n+u[5]*r+u[9]*l+u[13])*d,this.z=(u[2]*n+u[6]*r+u[10]*l+u[14])*d,this}applyQuaternion(e){const n=this.x,r=this.y,l=this.z,u=e.x,d=e.y,f=e.z,p=e.w,g=2*(d*l-f*r),y=2*(f*n-u*l),_=2*(u*r-d*n);return this.x=n+p*g+d*_-f*y,this.y=r+p*y+f*g-u*_,this.z=l+p*_+u*y-d*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,r=this.y,l=this.z,u=e.elements;return this.x=u[0]*n+u[4]*r+u[8]*l,this.y=u[1]*n+u[5]*r+u[9]*l,this.z=u[2]*n+u[6]*r+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const r=e.x,l=e.y,u=e.z,d=n.x,f=n.y,p=n.z;return this.x=l*p-u*f,this.y=u*d-r*p,this.z=r*f-l*d,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const r=e.dot(this)/n;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Du.copy(this).projectOnVector(e),this.sub(Du)}reflect(e){return this.sub(Du.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(Ln(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return n*n+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,r){const l=Math.sin(n)*e;return this.x=l*Math.sin(r),this.y=Math.cos(n)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,r){return this.x=e*Math.sin(n),this.y=r,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=r,this.z=l,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(e),this.y=n,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Du=new ne,am=new qa;class Ya{constructor(e=new ne(1/0,1/0,1/0),n=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n+=3)this.expandByPoint(di.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,r=e.count;n<r;n++)this.expandByPoint(di.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const r=di.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const u=r.getAttribute("position");if(n===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let d=0,f=u.count;d<f;d++)e.isMesh===!0?e.getVertexPosition(d,di):di.fromBufferAttribute(u,d),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),rl.copy(r.boundingBox)),rl.applyMatrix4(e.matrixWorld),this.union(rl)}const l=e.children;for(let u=0,d=l.length;u<d;u++)this.expandByObject(l[u],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,r;return e.normal.x>0?(n=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),n<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fa),sl.subVectors(this.max,Fa),As.subVectors(e.a,Fa),Cs.subVectors(e.b,Fa),Rs.subVectors(e.c,Fa),mr.subVectors(Cs,As),xr.subVectors(Rs,Cs),Vr.subVectors(As,Rs);let n=[0,-mr.z,mr.y,0,-xr.z,xr.y,0,-Vr.z,Vr.y,mr.z,0,-mr.x,xr.z,0,-xr.x,Vr.z,0,-Vr.x,-mr.y,mr.x,0,-xr.y,xr.x,0,-Vr.y,Vr.x,0];return!Lu(n,As,Cs,Rs,sl)||(n=[1,0,0,0,1,0,0,0,1],!Lu(n,As,Cs,Rs,sl))?!1:(al.crossVectors(mr,xr),n=[al.x,al.y,al.z],Lu(n,As,Cs,Rs,sl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ji=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],di=new ne,rl=new Ya,As=new ne,Cs=new ne,Rs=new ne,mr=new ne,xr=new ne,Vr=new ne,Fa=new ne,sl=new ne,al=new ne,Hr=new ne;function Lu(s,e,n,r,l){for(let u=0,d=s.length-3;u<=d;u+=3){Hr.fromArray(s,u);const f=l.x*Math.abs(Hr.x)+l.y*Math.abs(Hr.y)+l.z*Math.abs(Hr.z),p=e.dot(Hr),g=n.dot(Hr),y=r.dot(Hr);if(Math.max(-Math.max(p,g,y),Math.min(p,g,y))>f)return!1}return!0}const $v=new Ya,Ua=new ne,Iu=new ne;class zl{constructor(e=new ne,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const r=this.center;n!==void 0?r.copy(n):$v.setFromPoints(e).getCenter(r);let l=0;for(let u=0,d=e.length;u<d;u++)l=Math.max(l,r.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const r=this.center.distanceToSquared(e);return n.copy(e),r>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ua.subVectors(e,this.center);const n=Ua.lengthSq();if(n>this.radius*this.radius){const r=Math.sqrt(n),l=(r-this.radius)*.5;this.center.addScaledVector(Ua,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Iu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ua.copy(e.center).add(Iu)),this.expandByPoint(Ua.copy(e.center).sub(Iu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Oi=new ne,Fu=new ne,ol=new ne,gr=new ne,Uu=new ne,ll=new ne,ku=new ne;class oh{constructor(e=new ne,n=new ne(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const r=n.dot(this.direction);return r<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Oi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,n),Oi.distanceToSquared(e))}distanceSqToSegment(e,n,r,l){Fu.copy(e).add(n).multiplyScalar(.5),ol.copy(n).sub(e).normalize(),gr.copy(this.origin).sub(Fu);const u=e.distanceTo(n)*.5,d=-this.direction.dot(ol),f=gr.dot(this.direction),p=-gr.dot(ol),g=gr.lengthSq(),y=Math.abs(1-d*d);let _,v,M,b;if(y>0)if(_=d*p-f,v=d*f-p,b=u*y,_>=0)if(v>=-b)if(v<=b){const E=1/y;_*=E,v*=E,M=_*(_+d*v+2*f)+v*(d*_+v+2*p)+g}else v=u,_=Math.max(0,-(d*v+f)),M=-_*_+v*(v+2*p)+g;else v=-u,_=Math.max(0,-(d*v+f)),M=-_*_+v*(v+2*p)+g;else v<=-b?(_=Math.max(0,-(-d*u+f)),v=_>0?-u:Math.min(Math.max(-u,-p),u),M=-_*_+v*(v+2*p)+g):v<=b?(_=0,v=Math.min(Math.max(-u,-p),u),M=v*(v+2*p)+g):(_=Math.max(0,-(d*u+f)),v=_>0?u:Math.min(Math.max(-u,-p),u),M=-_*_+v*(v+2*p)+g);else v=d>0?-u:u,_=Math.max(0,-(d*v+f)),M=-_*_+v*(v+2*p)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(Fu).addScaledVector(ol,v),M}intersectSphere(e,n){Oi.subVectors(e.center,this.origin);const r=Oi.dot(this.direction),l=Oi.dot(Oi)-r*r,u=e.radius*e.radius;if(l>u)return null;const d=Math.sqrt(u-l),f=r-d,p=r+d;return p<0?null:f<0?this.at(p,n):this.at(f,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/n;return r>=0?r:null}intersectPlane(e,n){const r=this.distanceToPlane(e);return r===null?null:this.at(r,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let r,l,u,d,f,p;const g=1/this.direction.x,y=1/this.direction.y,_=1/this.direction.z,v=this.origin;return g>=0?(r=(e.min.x-v.x)*g,l=(e.max.x-v.x)*g):(r=(e.max.x-v.x)*g,l=(e.min.x-v.x)*g),y>=0?(u=(e.min.y-v.y)*y,d=(e.max.y-v.y)*y):(u=(e.max.y-v.y)*y,d=(e.min.y-v.y)*y),r>d||u>l||((u>r||isNaN(r))&&(r=u),(d<l||isNaN(l))&&(l=d),_>=0?(f=(e.min.z-v.z)*_,p=(e.max.z-v.z)*_):(f=(e.max.z-v.z)*_,p=(e.min.z-v.z)*_),r>p||f>l)||((f>r||r!==r)&&(r=f),(p<l||l!==l)&&(l=p),l<0)?null:this.at(r>=0?r:l,n)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,n,r,l,u){Uu.subVectors(n,e),ll.subVectors(r,e),ku.crossVectors(Uu,ll);let d=this.direction.dot(ku),f;if(d>0){if(l)return null;f=1}else if(d<0)f=-1,d=-d;else return null;gr.subVectors(this.origin,e);const p=f*this.direction.dot(ll.crossVectors(gr,ll));if(p<0)return null;const g=f*this.direction.dot(Uu.cross(gr));if(g<0||p+g>d)return null;const y=-f*gr.dot(ku);return y<0?null:this.at(y/d,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Bt{constructor(e,n,r,l,u,d,f,p,g,y,_,v,M,b,E,S){Bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,r,l,u,d,f,p,g,y,_,v,M,b,E,S)}set(e,n,r,l,u,d,f,p,g,y,_,v,M,b,E,S){const m=this.elements;return m[0]=e,m[4]=n,m[8]=r,m[12]=l,m[1]=u,m[5]=d,m[9]=f,m[13]=p,m[2]=g,m[6]=y,m[10]=_,m[14]=v,m[3]=M,m[7]=b,m[11]=E,m[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bt().fromArray(this.elements)}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(e){const n=this.elements,r=e.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,r){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,n,r){return this.set(e.x,n.x,r.x,0,e.y,n.y,r.y,0,e.z,n.z,r.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,r=e.elements,l=1/Ps.setFromMatrixColumn(e,0).length(),u=1/Ps.setFromMatrixColumn(e,1).length(),d=1/Ps.setFromMatrixColumn(e,2).length();return n[0]=r[0]*l,n[1]=r[1]*l,n[2]=r[2]*l,n[3]=0,n[4]=r[4]*u,n[5]=r[5]*u,n[6]=r[6]*u,n[7]=0,n[8]=r[8]*d,n[9]=r[9]*d,n[10]=r[10]*d,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,r=e.x,l=e.y,u=e.z,d=Math.cos(r),f=Math.sin(r),p=Math.cos(l),g=Math.sin(l),y=Math.cos(u),_=Math.sin(u);if(e.order==="XYZ"){const v=d*y,M=d*_,b=f*y,E=f*_;n[0]=p*y,n[4]=-p*_,n[8]=g,n[1]=M+b*g,n[5]=v-E*g,n[9]=-f*p,n[2]=E-v*g,n[6]=b+M*g,n[10]=d*p}else if(e.order==="YXZ"){const v=p*y,M=p*_,b=g*y,E=g*_;n[0]=v+E*f,n[4]=b*f-M,n[8]=d*g,n[1]=d*_,n[5]=d*y,n[9]=-f,n[2]=M*f-b,n[6]=E+v*f,n[10]=d*p}else if(e.order==="ZXY"){const v=p*y,M=p*_,b=g*y,E=g*_;n[0]=v-E*f,n[4]=-d*_,n[8]=b+M*f,n[1]=M+b*f,n[5]=d*y,n[9]=E-v*f,n[2]=-d*g,n[6]=f,n[10]=d*p}else if(e.order==="ZYX"){const v=d*y,M=d*_,b=f*y,E=f*_;n[0]=p*y,n[4]=b*g-M,n[8]=v*g+E,n[1]=p*_,n[5]=E*g+v,n[9]=M*g-b,n[2]=-g,n[6]=f*p,n[10]=d*p}else if(e.order==="YZX"){const v=d*p,M=d*g,b=f*p,E=f*g;n[0]=p*y,n[4]=E-v*_,n[8]=b*_+M,n[1]=_,n[5]=d*y,n[9]=-f*y,n[2]=-g*y,n[6]=M*_+b,n[10]=v-E*_}else if(e.order==="XZY"){const v=d*p,M=d*g,b=f*p,E=f*g;n[0]=p*y,n[4]=-_,n[8]=g*y,n[1]=v*_+E,n[5]=d*y,n[9]=M*_-b,n[2]=b*_-M,n[6]=f*y,n[10]=E*_+v}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kv,e,Zv)}lookAt(e,n,r){const l=this.elements;return zn.subVectors(e,n),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),vr.crossVectors(r,zn),vr.lengthSq()===0&&(Math.abs(r.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),vr.crossVectors(r,zn)),vr.normalize(),cl.crossVectors(zn,vr),l[0]=vr.x,l[4]=cl.x,l[8]=zn.x,l[1]=vr.y,l[5]=cl.y,l[9]=zn.y,l[2]=vr.z,l[6]=cl.z,l[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,l=n.elements,u=this.elements,d=r[0],f=r[4],p=r[8],g=r[12],y=r[1],_=r[5],v=r[9],M=r[13],b=r[2],E=r[6],S=r[10],m=r[14],F=r[3],L=r[7],C=r[11],Q=r[15],B=l[0],O=l[4],j=l[8],P=l[12],A=l[1],I=l[5],ie=l[9],J=l[13],de=l[2],fe=l[6],H=l[10],he=l[14],U=l[3],ce=l[7],oe=l[11],R=l[15];return u[0]=d*B+f*A+p*de+g*U,u[4]=d*O+f*I+p*fe+g*ce,u[8]=d*j+f*ie+p*H+g*oe,u[12]=d*P+f*J+p*he+g*R,u[1]=y*B+_*A+v*de+M*U,u[5]=y*O+_*I+v*fe+M*ce,u[9]=y*j+_*ie+v*H+M*oe,u[13]=y*P+_*J+v*he+M*R,u[2]=b*B+E*A+S*de+m*U,u[6]=b*O+E*I+S*fe+m*ce,u[10]=b*j+E*ie+S*H+m*oe,u[14]=b*P+E*J+S*he+m*R,u[3]=F*B+L*A+C*de+Q*U,u[7]=F*O+L*I+C*fe+Q*ce,u[11]=F*j+L*ie+C*H+Q*oe,u[15]=F*P+L*J+C*he+Q*R,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[4],l=e[8],u=e[12],d=e[1],f=e[5],p=e[9],g=e[13],y=e[2],_=e[6],v=e[10],M=e[14],b=e[3],E=e[7],S=e[11],m=e[15];return b*(+u*p*_-l*g*_-u*f*v+r*g*v+l*f*M-r*p*M)+E*(+n*p*M-n*g*v+u*d*v-l*d*M+l*g*y-u*p*y)+S*(+n*g*_-n*f*M-u*d*_+r*d*M+u*f*y-r*g*y)+m*(-l*f*y-n*p*_+n*f*v+l*d*_-r*d*v+r*p*y)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=n,l[14]=r),this}invert(){const e=this.elements,n=e[0],r=e[1],l=e[2],u=e[3],d=e[4],f=e[5],p=e[6],g=e[7],y=e[8],_=e[9],v=e[10],M=e[11],b=e[12],E=e[13],S=e[14],m=e[15],F=_*S*g-E*v*g+E*p*M-f*S*M-_*p*m+f*v*m,L=b*v*g-y*S*g-b*p*M+d*S*M+y*p*m-d*v*m,C=y*E*g-b*_*g+b*f*M-d*E*M-y*f*m+d*_*m,Q=b*_*p-y*E*p-b*f*v+d*E*v+y*f*S-d*_*S,B=n*F+r*L+l*C+u*Q;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/B;return e[0]=F*O,e[1]=(E*v*u-_*S*u-E*l*M+r*S*M+_*l*m-r*v*m)*O,e[2]=(f*S*u-E*p*u+E*l*g-r*S*g-f*l*m+r*p*m)*O,e[3]=(_*p*u-f*v*u-_*l*g+r*v*g+f*l*M-r*p*M)*O,e[4]=L*O,e[5]=(y*S*u-b*v*u+b*l*M-n*S*M-y*l*m+n*v*m)*O,e[6]=(b*p*u-d*S*u-b*l*g+n*S*g+d*l*m-n*p*m)*O,e[7]=(d*v*u-y*p*u+y*l*g-n*v*g-d*l*M+n*p*M)*O,e[8]=C*O,e[9]=(b*_*u-y*E*u-b*r*M+n*E*M+y*r*m-n*_*m)*O,e[10]=(d*E*u-b*f*u+b*r*g-n*E*g-d*r*m+n*f*m)*O,e[11]=(y*f*u-d*_*u-y*r*g+n*_*g+d*r*M-n*f*M)*O,e[12]=Q*O,e[13]=(y*E*l-b*_*l+b*r*v-n*E*v-y*r*S+n*_*S)*O,e[14]=(b*f*l-d*E*l-b*r*p+n*E*p+d*r*S-n*f*S)*O,e[15]=(d*_*l-y*f*l+y*r*p-n*_*p-d*r*v+n*f*v)*O,this}scale(e){const n=this.elements,r=e.x,l=e.y,u=e.z;return n[0]*=r,n[4]*=l,n[8]*=u,n[1]*=r,n[5]*=l,n[9]*=u,n[2]*=r,n[6]*=l,n[10]*=u,n[3]*=r,n[7]*=l,n[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,r,l))}makeTranslation(e,n,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const r=Math.cos(n),l=Math.sin(n),u=1-r,d=e.x,f=e.y,p=e.z,g=u*d,y=u*f;return this.set(g*d+r,g*f-l*p,g*p+l*f,0,g*f+l*p,y*f+r,y*p-l*d,0,g*p-l*f,y*p+l*d,u*p*p+r,0,0,0,0,1),this}makeScale(e,n,r){return this.set(e,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,n,r,l,u,d){return this.set(1,r,u,0,e,1,d,0,n,l,1,0,0,0,0,1),this}compose(e,n,r){const l=this.elements,u=n._x,d=n._y,f=n._z,p=n._w,g=u+u,y=d+d,_=f+f,v=u*g,M=u*y,b=u*_,E=d*y,S=d*_,m=f*_,F=p*g,L=p*y,C=p*_,Q=r.x,B=r.y,O=r.z;return l[0]=(1-(E+m))*Q,l[1]=(M+C)*Q,l[2]=(b-L)*Q,l[3]=0,l[4]=(M-C)*B,l[5]=(1-(v+m))*B,l[6]=(S+F)*B,l[7]=0,l[8]=(b+L)*O,l[9]=(S-F)*O,l[10]=(1-(v+E))*O,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,n,r){const l=this.elements;let u=Ps.set(l[0],l[1],l[2]).length();const d=Ps.set(l[4],l[5],l[6]).length(),f=Ps.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),e.x=l[12],e.y=l[13],e.z=l[14],hi.copy(this);const g=1/u,y=1/d,_=1/f;return hi.elements[0]*=g,hi.elements[1]*=g,hi.elements[2]*=g,hi.elements[4]*=y,hi.elements[5]*=y,hi.elements[6]*=y,hi.elements[8]*=_,hi.elements[9]*=_,hi.elements[10]*=_,n.setFromRotationMatrix(hi),r.x=u,r.y=d,r.z=f,this}makePerspective(e,n,r,l,u,d,f=Xi){const p=this.elements,g=2*u/(n-e),y=2*u/(r-l),_=(n+e)/(n-e),v=(r+l)/(r-l);let M,b;if(f===Xi)M=-(d+u)/(d-u),b=-2*d*u/(d-u);else if(f===Fl)M=-d/(d-u),b=-d*u/(d-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return p[0]=g,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=y,p[9]=v,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,n,r,l,u,d,f=Xi){const p=this.elements,g=1/(n-e),y=1/(r-l),_=1/(d-u),v=(n+e)*g,M=(r+l)*y;let b,E;if(f===Xi)b=(d+u)*_,E=-2*_;else if(f===Fl)b=u*_,E=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-v,p[1]=0,p[5]=2*y,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=E,p[14]=-b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const n=this.elements,r=e.elements;for(let l=0;l<16;l++)if(n[l]!==r[l])return!1;return!0}fromArray(e,n=0){for(let r=0;r<16;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e[n+9]=r[9],e[n+10]=r[10],e[n+11]=r[11],e[n+12]=r[12],e[n+13]=r[13],e[n+14]=r[14],e[n+15]=r[15],e}}const Ps=new ne,hi=new Bt,Kv=new ne(0,0,0),Zv=new ne(1,1,1),vr=new ne,cl=new ne,zn=new ne,om=new Bt,lm=new qa;class Ai{constructor(e=0,n=0,r=0,l=Ai.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,r,l=this._order){return this._x=e,this._y=n,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,r=!0){const l=e.elements,u=l[0],d=l[4],f=l[8],p=l[1],g=l[5],y=l[9],_=l[2],v=l[6],M=l[10];switch(n){case"XYZ":this._y=Math.asin(Ln(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-y,M),this._z=Math.atan2(-d,u)):(this._x=Math.atan2(v,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Ln(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(f,M),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-_,u),this._z=0);break;case"ZXY":this._x=Math.asin(Ln(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,M),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Ln(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,M),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(Ln(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-y,g),this._y=Math.atan2(-_,u)):(this._x=0,this._y=Math.atan2(f,M));break;case"XZY":this._z=Math.asin(-Ln(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(v,g),this._y=Math.atan2(f,u)):(this._x=Math.atan2(-y,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,r){return om.makeRotationFromQuaternion(e),this.setFromRotationMatrix(om,n,r)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return lm.setFromEuler(this),this.setFromQuaternion(lm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ai.DEFAULT_ORDER="XYZ";class lh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Qv=0;const cm=new ne,Ds=new qa,Bi=new Bt,ul=new ne,ka=new ne,Jv=new ne,e_=new qa,um=new ne(1,0,0),dm=new ne(0,1,0),hm=new ne(0,0,1),fm={type:"added"},t_={type:"removed"},Ls={type:"childadded",child:null},ju={type:"childremoved",child:null};class dn extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qv++}),this.uuid=Xa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const e=new ne,n=new Ai,r=new qa,l=new ne(1,1,1);function u(){r.setFromEuler(n,!1)}function d(){n.setFromQuaternion(r,void 0,!1)}n._onChange(u),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Bt},normalMatrix:{value:new ft}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ds.setFromAxisAngle(e,n),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,n){return Ds.setFromAxisAngle(e,n),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(um,e)}rotateY(e){return this.rotateOnAxis(dm,e)}rotateZ(e){return this.rotateOnAxis(hm,e)}translateOnAxis(e,n){return cm.copy(e).applyQuaternion(this.quaternion),this.position.add(cm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(um,e)}translateY(e){return this.translateOnAxis(dm,e)}translateZ(e){return this.translateOnAxis(hm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,n,r){e.isVector3?ul.copy(e):ul.set(e,n,r);const l=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(ka,ul,this.up):Bi.lookAt(ul,ka,this.up),this.quaternion.setFromRotationMatrix(Bi),l&&(Bi.extractRotation(l.matrixWorld),Ds.setFromRotationMatrix(Bi),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fm),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(t_),ju.child=e,this.dispatchEvent(ju),ju.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fm),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let r=0,l=this.children.length;r<l;r++){const d=this.children[r].getObjectByProperty(e,n);if(d!==void 0)return d}}getObjectsByProperty(e,n,r=[]){this[e]===n&&r.push(this);const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].getObjectsByProperty(e,n,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,e,Jv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,e_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let r=0,l=n.length;r<l;r++)n[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let r=0,l=n.length;r<l;r++)n[r].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let r=0,l=n.length;r<l;r++)n[r].updateMatrixWorld(e)}updateWorldMatrix(e,n){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",r={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(f=>({boxInitialized:f.boxInitialized,boxMin:f.box.min.toArray(),boxMax:f.box.max.toArray(),sphereInitialized:f.sphereInitialized,sphereRadius:f.sphere.radius,sphereCenter:f.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function u(f,p){return f[p.uuid]===void 0&&(f[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const p=f.shapes;if(Array.isArray(p))for(let g=0,y=p.length;g<y;g++){const _=p[g];u(e.shapes,_)}else u(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let p=0,g=this.material.length;p<g;p++)f.push(u(e.materials,this.material[p]));l.material=f}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let f=0;f<this.children.length;f++)l.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let f=0;f<this.animations.length;f++){const p=this.animations[f];l.animations.push(u(e.animations,p))}}if(n){const f=d(e.geometries),p=d(e.materials),g=d(e.textures),y=d(e.images),_=d(e.shapes),v=d(e.skeletons),M=d(e.animations),b=d(e.nodes);f.length>0&&(r.geometries=f),p.length>0&&(r.materials=p),g.length>0&&(r.textures=g),y.length>0&&(r.images=y),_.length>0&&(r.shapes=_),v.length>0&&(r.skeletons=v),M.length>0&&(r.animations=M),b.length>0&&(r.nodes=b)}return r.object=l,r;function d(f){const p=[];for(const g in f){const y=f[g];delete y.metadata,p.push(y)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}dn.DEFAULT_UP=new ne(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fi=new ne,zi=new ne,Ou=new ne,Vi=new ne,Is=new ne,Fs=new ne,pm=new ne,Bu=new ne,zu=new ne,Vu=new ne,Hu=new qt,Gu=new qt,Wu=new qt;class pi{constructor(e=new ne,n=new ne,r=new ne){this.a=e,this.b=n,this.c=r}static getNormal(e,n,r,l){l.subVectors(r,n),fi.subVectors(e,n),l.cross(fi);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,n,r,l,u){fi.subVectors(l,n),zi.subVectors(r,n),Ou.subVectors(e,n);const d=fi.dot(fi),f=fi.dot(zi),p=fi.dot(Ou),g=zi.dot(zi),y=zi.dot(Ou),_=d*g-f*f;if(_===0)return u.set(0,0,0),null;const v=1/_,M=(g*p-f*y)*v,b=(d*y-f*p)*v;return u.set(1-M-b,b,M)}static containsPoint(e,n,r,l){return this.getBarycoord(e,n,r,l,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,n,r,l,u,d,f,p){return this.getBarycoord(e,n,r,l,Vi)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,Vi.x),p.addScaledVector(d,Vi.y),p.addScaledVector(f,Vi.z),p)}static getInterpolatedAttribute(e,n,r,l,u,d){return Hu.setScalar(0),Gu.setScalar(0),Wu.setScalar(0),Hu.fromBufferAttribute(e,n),Gu.fromBufferAttribute(e,r),Wu.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Hu,u.x),d.addScaledVector(Gu,u.y),d.addScaledVector(Wu,u.z),d}static isFrontFacing(e,n,r,l){return fi.subVectors(r,n),zi.subVectors(e,n),fi.cross(zi).dot(l)<0}set(e,n,r){return this.a.copy(e),this.b.copy(n),this.c.copy(r),this}setFromPointsAndIndices(e,n,r,l){return this.a.copy(e[n]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,n,r,l){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),fi.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return pi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,r,l,u){return pi.getInterpolation(e,this.a,this.b,this.c,n,r,l,u)}containsPoint(e){return pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const r=this.a,l=this.b,u=this.c;let d,f;Is.subVectors(l,r),Fs.subVectors(u,r),Bu.subVectors(e,r);const p=Is.dot(Bu),g=Fs.dot(Bu);if(p<=0&&g<=0)return n.copy(r);zu.subVectors(e,l);const y=Is.dot(zu),_=Fs.dot(zu);if(y>=0&&_<=y)return n.copy(l);const v=p*_-y*g;if(v<=0&&p>=0&&y<=0)return d=p/(p-y),n.copy(r).addScaledVector(Is,d);Vu.subVectors(e,u);const M=Is.dot(Vu),b=Fs.dot(Vu);if(b>=0&&M<=b)return n.copy(u);const E=M*g-p*b;if(E<=0&&g>=0&&b<=0)return f=g/(g-b),n.copy(r).addScaledVector(Fs,f);const S=y*b-M*_;if(S<=0&&_-y>=0&&M-b>=0)return pm.subVectors(u,l),f=(_-y)/(_-y+(M-b)),n.copy(l).addScaledVector(pm,f);const m=1/(S+E+v);return d=E*m,f=v*m,n.copy(r).addScaledVector(Is,d).addScaledVector(Fs,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Rx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},dl={h:0,s:0,l:0};function Xu(s,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(e-s)*6*n:n<1/2?e:n<2/3?s+(e-s)*6*(2/3-n):s}class gt{constructor(e,n,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,r)}set(e,n,r){if(n===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,n,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.toWorkingColorSpace(this,n),this}setRGB(e,n,r,l=Et.workingColorSpace){return this.r=e,this.g=n,this.b=r,Et.toWorkingColorSpace(this,l),this}setHSL(e,n,r,l=Et.workingColorSpace){if(e=Ov(e,1),n=Ln(n,0,1),r=Ln(r,0,1),n===0)this.r=this.g=this.b=r;else{const u=r<=.5?r*(1+n):r+n-r*n,d=2*r-u;this.r=Xu(d,u,e+1/3),this.g=Xu(d,u,e),this.b=Xu(d,u,e-1/3)}return Et.toWorkingColorSpace(this,l),this}setStyle(e,n=ei){function r(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const d=l[1],f=l[2];switch(d){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,n);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,n);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],d=u.length;if(d===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,n);if(d===6)return this.setHex(parseInt(u,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=ei){const r=Rx[e.toLowerCase()];return r!==void 0?this.setHex(r,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return Et.fromWorkingColorSpace(yn.copy(this),e),Math.round(Ln(yn.r*255,0,255))*65536+Math.round(Ln(yn.g*255,0,255))*256+Math.round(Ln(yn.b*255,0,255))}getHexString(e=ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Et.workingColorSpace){Et.fromWorkingColorSpace(yn.copy(this),n);const r=yn.r,l=yn.g,u=yn.b,d=Math.max(r,l,u),f=Math.min(r,l,u);let p,g;const y=(f+d)/2;if(f===d)p=0,g=0;else{const _=d-f;switch(g=y<=.5?_/(d+f):_/(2-d-f),d){case r:p=(l-u)/_+(l<u?6:0);break;case l:p=(u-r)/_+2;break;case u:p=(r-l)/_+4;break}p/=6}return e.h=p,e.s=g,e.l=y,e}getRGB(e,n=Et.workingColorSpace){return Et.fromWorkingColorSpace(yn.copy(this),n),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=ei){Et.fromWorkingColorSpace(yn.copy(this),e);const n=yn.r,r=yn.g,l=yn.b;return e!==ei?`color(${e} ${n.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,n,r){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+n,_r.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,r){return this.r=e.r+(n.r-e.r)*r,this.g=e.g+(n.g-e.g)*r,this.b=e.b+(n.b-e.b)*r,this}lerpHSL(e,n){this.getHSL(_r),e.getHSL(dl);const r=Cu(_r.h,dl.h,n),l=Cu(_r.s,dl.s,n),u=Cu(_r.l,dl.l,n);return this.setHSL(r,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,r=this.g,l=this.b,u=e.elements;return this.r=u[0]*n+u[3]*r+u[6]*l,this.g=u[1]*n+u[4]*r+u[7]*l,this.b=u[2]*n+u[5]*r+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new gt;gt.NAMES=Rx;let n_=0;class ea extends Js{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=Xa(),this.name="",this.blending=Vs,this.side=Tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ld,this.blendDst=cd,this.blendEquation=Kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const r=e[n];if(r===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const l=this[n];if(l===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[n]=r}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(r.blending=this.blending),this.side!==Tr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==ld&&(r.blendSrc=this.blendSrc),this.blendDst!==cd&&(r.blendDst=this.blendDst),this.blendEquation!==Kr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zp&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(u){const d=[];for(const f in u){const p=u[f];delete p.metadata,d.push(p)}return d}if(n){const u=l(e.textures),d=l(e.images);u.length>0&&(r.textures=u),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let r=null;if(n!==null){const l=n.length;r=new Array(l);for(let u=0;u!==l;++u)r[u]=n[u].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Px extends ea{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=fx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Kt=new ne,hl=new Ct;class Ni{constructor(e,n,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=r,this.usage=Qp,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,r){e*=this.itemSize,r*=n.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=n.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,r=this.count;n<r;n++)hl.fromBufferAttribute(this,n),hl.applyMatrix3(e),this.setXY(n,hl.x,hl.y);else if(this.itemSize===3)for(let n=0,r=this.count;n<r;n++)Kt.fromBufferAttribute(this,n),Kt.applyMatrix3(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let n=0,r=this.count;n<r;n++)Kt.fromBufferAttribute(this,n),Kt.applyMatrix4(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let n=0,r=this.count;n<r;n++)Kt.fromBufferAttribute(this,n),Kt.applyNormalMatrix(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let n=0,r=this.count;n<r;n++)Kt.fromBufferAttribute(this,n),Kt.transformDirection(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let r=this.array[e*this.itemSize+n];return this.normalized&&(r=Ia(r,this.array)),r}setComponent(e,n,r){return this.normalized&&(r=Dn(r,this.array)),this.array[e*this.itemSize+n]=r,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Ia(n,this.array)),n}setX(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Ia(n,this.array)),n}setY(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Ia(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Ia(n,this.array)),n}setW(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,r){return e*=this.itemSize,this.normalized&&(n=Dn(n,this.array),r=Dn(r,this.array)),this.array[e+0]=n,this.array[e+1]=r,this}setXYZ(e,n,r,l){return e*=this.itemSize,this.normalized&&(n=Dn(n,this.array),r=Dn(r,this.array),l=Dn(l,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,n,r,l,u){return e*=this.itemSize,this.normalized&&(n=Dn(n,this.array),r=Dn(r,this.array),l=Dn(l,this.array),u=Dn(u,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qp&&(e.usage=this.usage),e}}class Dx extends Ni{constructor(e,n,r){super(new Uint16Array(e),n,r)}}class Lx extends Ni{constructor(e,n,r){super(new Uint32Array(e),n,r)}}class hn extends Ni{constructor(e,n,r){super(new Float32Array(e),n,r)}}let i_=0;const Jn=new Bt,qu=new dn,Us=new ne,Vn=new Ya,ja=new Ya,on=new ne;class vi extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=Xa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nx(e)?Lx:Dx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,r=0){this.groups.push({start:e,count:n,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const u=new ft().getNormalMatrix(e);r.applyNormalMatrix(u),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,n,r){return Jn.makeTranslation(e,n,r),this.applyMatrix4(Jn),this}scale(e,n,r){return Jn.makeScale(e,n,r),this.applyMatrix4(Jn),this}lookAt(e){return qu.lookAt(e),qu.updateMatrix(),this.applyMatrix4(qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const r=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new hn(r,3))}else{for(let r=0,l=n.count;r<l;r++){const u=e[r];n.setXYZ(r,u.x,u.y,u.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ya);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let r=0,l=n.length;r<l;r++){const u=n[r];Vn.setFromBufferAttribute(u),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zl);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){const r=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),n)for(let u=0,d=n.length;u<d;u++){const f=n[u];ja.setFromBufferAttribute(f),this.morphTargetsRelative?(on.addVectors(Vn.min,ja.min),Vn.expandByPoint(on),on.addVectors(Vn.max,ja.max),Vn.expandByPoint(on)):(Vn.expandByPoint(ja.min),Vn.expandByPoint(ja.max))}Vn.getCenter(r);let l=0;for(let u=0,d=e.count;u<d;u++)on.fromBufferAttribute(e,u),l=Math.max(l,r.distanceToSquared(on));if(n)for(let u=0,d=n.length;u<d;u++){const f=n[u],p=this.morphTargetsRelative;for(let g=0,y=f.count;g<y;g++)on.fromBufferAttribute(f,g),p&&(Us.fromBufferAttribute(e,g),on.add(Us)),l=Math.max(l,r.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=n.position,l=n.normal,u=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ni(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),f=[],p=[];for(let j=0;j<r.count;j++)f[j]=new ne,p[j]=new ne;const g=new ne,y=new ne,_=new ne,v=new Ct,M=new Ct,b=new Ct,E=new ne,S=new ne;function m(j,P,A){g.fromBufferAttribute(r,j),y.fromBufferAttribute(r,P),_.fromBufferAttribute(r,A),v.fromBufferAttribute(u,j),M.fromBufferAttribute(u,P),b.fromBufferAttribute(u,A),y.sub(g),_.sub(g),M.sub(v),b.sub(v);const I=1/(M.x*b.y-b.x*M.y);isFinite(I)&&(E.copy(y).multiplyScalar(b.y).addScaledVector(_,-M.y).multiplyScalar(I),S.copy(_).multiplyScalar(M.x).addScaledVector(y,-b.x).multiplyScalar(I),f[j].add(E),f[P].add(E),f[A].add(E),p[j].add(S),p[P].add(S),p[A].add(S))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let j=0,P=F.length;j<P;++j){const A=F[j],I=A.start,ie=A.count;for(let J=I,de=I+ie;J<de;J+=3)m(e.getX(J+0),e.getX(J+1),e.getX(J+2))}const L=new ne,C=new ne,Q=new ne,B=new ne;function O(j){Q.fromBufferAttribute(l,j),B.copy(Q);const P=f[j];L.copy(P),L.sub(Q.multiplyScalar(Q.dot(P))).normalize(),C.crossVectors(B,P);const I=C.dot(p[j])<0?-1:1;d.setXYZW(j,L.x,L.y,L.z,I)}for(let j=0,P=F.length;j<P;++j){const A=F[j],I=A.start,ie=A.count;for(let J=I,de=I+ie;J<de;J+=3)O(e.getX(J+0)),O(e.getX(J+1)),O(e.getX(J+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ni(new Float32Array(n.count*3),3),this.setAttribute("normal",r);else for(let v=0,M=r.count;v<M;v++)r.setXYZ(v,0,0,0);const l=new ne,u=new ne,d=new ne,f=new ne,p=new ne,g=new ne,y=new ne,_=new ne;if(e)for(let v=0,M=e.count;v<M;v+=3){const b=e.getX(v+0),E=e.getX(v+1),S=e.getX(v+2);l.fromBufferAttribute(n,b),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,S),y.subVectors(d,u),_.subVectors(l,u),y.cross(_),f.fromBufferAttribute(r,b),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,S),f.add(y),p.add(y),g.add(y),r.setXYZ(b,f.x,f.y,f.z),r.setXYZ(E,p.x,p.y,p.z),r.setXYZ(S,g.x,g.y,g.z)}else for(let v=0,M=n.count;v<M;v+=3)l.fromBufferAttribute(n,v+0),u.fromBufferAttribute(n,v+1),d.fromBufferAttribute(n,v+2),y.subVectors(d,u),_.subVectors(l,u),y.cross(_),r.setXYZ(v+0,y.x,y.y,y.z),r.setXYZ(v+1,y.x,y.y,y.z),r.setXYZ(v+2,y.x,y.y,y.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,r=e.count;n<r;n++)on.fromBufferAttribute(e,n),on.normalize(),e.setXYZ(n,on.x,on.y,on.z)}toNonIndexed(){function e(f,p){const g=f.array,y=f.itemSize,_=f.normalized,v=new g.constructor(p.length*y);let M=0,b=0;for(let E=0,S=p.length;E<S;E++){f.isInterleavedBufferAttribute?M=p[E]*f.data.stride+f.offset:M=p[E]*y;for(let m=0;m<y;m++)v[b++]=g[M++]}return new Ni(v,y,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new vi,r=this.index.array,l=this.attributes;for(const f in l){const p=l[f],g=e(p,r);n.setAttribute(f,g)}const u=this.morphAttributes;for(const f in u){const p=[],g=u[f];for(let y=0,_=g.length;y<_;y++){const v=g[y],M=e(v,r);p.push(M)}n.morphAttributes[f]=p}n.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let f=0,p=d.length;f<p;f++){const g=d[f];n.addGroup(g.start,g.count,g.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const r=this.attributes;for(const p in r){const g=r[p];e.data.attributes[p]=g.toJSON(e.data)}const l={};let u=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],y=[];for(let _=0,v=g.length;_<v;_++){const M=g[_];y.push(M.toJSON(e.data))}y.length>0&&(l[p]=y,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere={center:f.center.toArray(),radius:f.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(n));const l=e.attributes;for(const g in l){const y=l[g];this.setAttribute(g,y.clone(n))}const u=e.morphAttributes;for(const g in u){const y=[],_=u[g];for(let v=0,M=_.length;v<M;v++)y.push(_[v].clone(n));this.morphAttributes[g]=y}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let g=0,y=d.length;g<y;g++){const _=d[g];this.addGroup(_.start,_.count,_.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const mm=new Bt,Gr=new oh,fl=new zl,xm=new ne,pl=new ne,ml=new ne,xl=new ne,Yu=new ne,gl=new ne,gm=new ne,vl=new ne;class xi extends dn{constructor(e=new vi,n=new Px){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const l=n[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const f=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=u}}}}getVertexPosition(e,n){const r=this.geometry,l=r.attributes.position,u=r.morphAttributes.position,d=r.morphTargetsRelative;n.fromBufferAttribute(l,e);const f=this.morphTargetInfluences;if(u&&f){gl.set(0,0,0);for(let p=0,g=u.length;p<g;p++){const y=f[p],_=u[p];y!==0&&(Yu.fromBufferAttribute(_,e),d?gl.addScaledVector(Yu,y):gl.addScaledVector(Yu.sub(n),y))}n.add(gl)}return n}raycast(e,n){const r=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),fl.copy(r.boundingSphere),fl.applyMatrix4(u),Gr.copy(e.ray).recast(e.near),!(fl.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(fl,xm)===null||Gr.origin.distanceToSquared(xm)>(e.far-e.near)**2))&&(mm.copy(u).invert(),Gr.copy(e.ray).applyMatrix4(mm),!(r.boundingBox!==null&&Gr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,n,Gr)))}_computeIntersections(e,n,r){let l;const u=this.geometry,d=this.material,f=u.index,p=u.attributes.position,g=u.attributes.uv,y=u.attributes.uv1,_=u.attributes.normal,v=u.groups,M=u.drawRange;if(f!==null)if(Array.isArray(d))for(let b=0,E=v.length;b<E;b++){const S=v[b],m=d[S.materialIndex],F=Math.max(S.start,M.start),L=Math.min(f.count,Math.min(S.start+S.count,M.start+M.count));for(let C=F,Q=L;C<Q;C+=3){const B=f.getX(C),O=f.getX(C+1),j=f.getX(C+2);l=_l(this,m,e,r,g,y,_,B,O,j),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=S.materialIndex,n.push(l))}}else{const b=Math.max(0,M.start),E=Math.min(f.count,M.start+M.count);for(let S=b,m=E;S<m;S+=3){const F=f.getX(S),L=f.getX(S+1),C=f.getX(S+2);l=_l(this,d,e,r,g,y,_,F,L,C),l&&(l.faceIndex=Math.floor(S/3),n.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let b=0,E=v.length;b<E;b++){const S=v[b],m=d[S.materialIndex],F=Math.max(S.start,M.start),L=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let C=F,Q=L;C<Q;C+=3){const B=C,O=C+1,j=C+2;l=_l(this,m,e,r,g,y,_,B,O,j),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=S.materialIndex,n.push(l))}}else{const b=Math.max(0,M.start),E=Math.min(p.count,M.start+M.count);for(let S=b,m=E;S<m;S+=3){const F=S,L=S+1,C=S+2;l=_l(this,d,e,r,g,y,_,F,L,C),l&&(l.faceIndex=Math.floor(S/3),n.push(l))}}}}function r_(s,e,n,r,l,u,d,f){let p;if(e.side===In?p=r.intersectTriangle(d,u,l,!0,f):p=r.intersectTriangle(l,u,d,e.side===Tr,f),p===null)return null;vl.copy(f),vl.applyMatrix4(s.matrixWorld);const g=n.ray.origin.distanceTo(vl);return g<n.near||g>n.far?null:{distance:g,point:vl.clone(),object:s}}function _l(s,e,n,r,l,u,d,f,p,g){s.getVertexPosition(f,pl),s.getVertexPosition(p,ml),s.getVertexPosition(g,xl);const y=r_(s,e,n,r,pl,ml,xl,gm);if(y){const _=new ne;pi.getBarycoord(gm,pl,ml,xl,_),l&&(y.uv=pi.getInterpolatedAttribute(l,f,p,g,_,new Ct)),u&&(y.uv1=pi.getInterpolatedAttribute(u,f,p,g,_,new Ct)),d&&(y.normal=pi.getInterpolatedAttribute(d,f,p,g,_,new ne),y.normal.dot(r.direction)>0&&y.normal.multiplyScalar(-1));const v={a:f,b:p,c:g,normal:new ne,materialIndex:0};pi.getNormal(pl,ml,xl,v.normal),y.face=v,y.barycoord=_}return y}class $a extends vi{constructor(e=1,n=1,r=1,l=1,u=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:r,widthSegments:l,heightSegments:u,depthSegments:d};const f=this;l=Math.floor(l),u=Math.floor(u),d=Math.floor(d);const p=[],g=[],y=[],_=[];let v=0,M=0;b("z","y","x",-1,-1,r,n,e,d,u,0),b("z","y","x",1,-1,r,n,-e,d,u,1),b("x","z","y",1,1,e,r,n,l,d,2),b("x","z","y",1,-1,e,r,-n,l,d,3),b("x","y","z",1,-1,e,n,r,l,u,4),b("x","y","z",-1,-1,e,n,-r,l,u,5),this.setIndex(p),this.setAttribute("position",new hn(g,3)),this.setAttribute("normal",new hn(y,3)),this.setAttribute("uv",new hn(_,2));function b(E,S,m,F,L,C,Q,B,O,j,P){const A=C/O,I=Q/j,ie=C/2,J=Q/2,de=B/2,fe=O+1,H=j+1;let he=0,U=0;const ce=new ne;for(let oe=0;oe<H;oe++){const R=oe*I-J;for(let Z=0;Z<fe;Z++){const Ae=Z*A-ie;ce[E]=Ae*F,ce[S]=R*L,ce[m]=de,g.push(ce.x,ce.y,ce.z),ce[E]=0,ce[S]=0,ce[m]=B>0?1:-1,y.push(ce.x,ce.y,ce.z),_.push(Z/O),_.push(1-oe/j),he+=1}}for(let oe=0;oe<j;oe++)for(let R=0;R<O;R++){const Z=v+R+fe*oe,Ae=v+R+fe*(oe+1),$=v+(R+1)+fe*(oe+1),pe=v+(R+1)+fe*oe;p.push(Z,Ae,pe),p.push(Ae,$,pe),U+=6}f.addGroup(M,U,P),M+=U,v+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $a(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zs(s){const e={};for(const n in s){e[n]={};for(const r in s[n]){const l=s[n][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][r]=null):e[n][r]=l.clone():Array.isArray(l)?e[n][r]=l.slice():e[n][r]=l}}return e}function En(s){const e={};for(let n=0;n<s.length;n++){const r=Zs(s[n]);for(const l in r)e[l]=r[l]}return e}function s_(s){const e=[];for(let n=0;n<s.length;n++)e.push(s[n].clone());return e}function Ix(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}const a_={clone:Zs,merge:En};var o_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nr extends ea{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o_,this.fragmentShader=l_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=s_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?n.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?n.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?n.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?n.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?n.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?n.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?n.uniforms[l]={type:"m4",value:d.toArray()}:n.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(n.extensions=r),n}}class Fx extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Xi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const yr=new ne,vm=new Ct,_m=new Ct;class ti extends Fx{constructor(e=50,n=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=qd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Au*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qd*2*Math.atan(Math.tan(Au*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,r){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,n){return this.getViewBounds(e,vm,_m),n.subVectors(_m,vm)}setViewOffset(e,n,r,l,u,d){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Au*.5*this.fov)/this.zoom,r=2*n,l=this.aspect*r,u=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,g=d.fullHeight;u+=d.offsetX*l/p,n-=d.offsetY*r/g,l*=d.width/p,r*=d.height/g}const f=this.filmOffset;f!==0&&(u+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,n,n-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const ks=-90,js=1;class c_ extends dn{constructor(e,n,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ti(ks,js,e,n);l.layers=this.layers,this.add(l);const u=new ti(ks,js,e,n);u.layers=this.layers,this.add(u);const d=new ti(ks,js,e,n);d.layers=this.layers,this.add(d);const f=new ti(ks,js,e,n);f.layers=this.layers,this.add(f);const p=new ti(ks,js,e,n);p.layers=this.layers,this.add(p);const g=new ti(ks,js,e,n);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[r,l,u,d,f,p]=n;for(const g of n)this.remove(g);if(e===Xi)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Fl)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of n)this.add(g),g.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,d,f,p,g,y]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const E=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(n,u),e.setRenderTarget(r,1,l),e.render(n,d),e.setRenderTarget(r,2,l),e.render(n,f),e.setRenderTarget(r,3,l),e.render(n,p),e.setRenderTarget(r,4,l),e.render(n,g),r.texture.generateMipmaps=E,e.setRenderTarget(r,5,l),e.render(n,y),e.setRenderTarget(_,v,M),e.xr.enabled=b,r.texture.needsPMREMUpdate=!0}}class Ux extends Fn{constructor(e,n,r,l,u,d,f,p,g,y){e=e!==void 0?e:[],n=n!==void 0?n:qs,super(e,n,r,l,u,d,f,p,g,y),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class u_ extends ns{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new Ux(l,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Ti}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new $a(5,5,5),u=new Nr({name:"CubemapFromEquirect",uniforms:Zs(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:In,blending:wr});u.uniforms.tEquirect.value=n;const d=new xi(l,u),f=n.minFilter;return n.minFilter===Jr&&(n.minFilter=Ti),new c_(1,10,this).update(e,d),n.minFilter=f,d.geometry.dispose(),d.material.dispose(),this}clear(e,n,r,l){const u=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(n,r,l);e.setRenderTarget(u)}}const $u=new ne,d_=new ne,h_=new ft;class Yr{constructor(e=new ne(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,r,l){return this.normal.set(e,n,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,r){const l=$u.subVectors(r,n).cross(d_.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const r=e.delta($u),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:n.copy(e.start).addScaledVector(r,u)}intersectsLine(e){const n=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return n<0&&r>0||r<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const r=n||h_.getNormalMatrix(e),l=this.coplanarPoint($u).applyMatrix4(e),u=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wr=new zl,yl=new ne;class ch{constructor(e=new Yr,n=new Yr,r=new Yr,l=new Yr,u=new Yr,d=new Yr){this.planes=[e,n,r,l,u,d]}set(e,n,r,l,u,d){const f=this.planes;return f[0].copy(e),f[1].copy(n),f[2].copy(r),f[3].copy(l),f[4].copy(u),f[5].copy(d),this}copy(e){const n=this.planes;for(let r=0;r<6;r++)n[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,n=Xi){const r=this.planes,l=e.elements,u=l[0],d=l[1],f=l[2],p=l[3],g=l[4],y=l[5],_=l[6],v=l[7],M=l[8],b=l[9],E=l[10],S=l[11],m=l[12],F=l[13],L=l[14],C=l[15];if(r[0].setComponents(p-u,v-g,S-M,C-m).normalize(),r[1].setComponents(p+u,v+g,S+M,C+m).normalize(),r[2].setComponents(p+d,v+y,S+b,C+F).normalize(),r[3].setComponents(p-d,v-y,S-b,C-F).normalize(),r[4].setComponents(p-f,v-_,S-E,C-L).normalize(),n===Xi)r[5].setComponents(p+f,v+_,S+E,C+L).normalize();else if(n===Fl)r[5].setComponents(f,_,E,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(e){return Wr.center.set(0,0,0),Wr.radius=.7071067811865476,Wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(e){const n=this.planes,r=e.center,l=-e.radius;for(let u=0;u<6;u++)if(n[u].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const n=this.planes;for(let r=0;r<6;r++){const l=n[r];if(yl.x=l.normal.x>0?e.max.x:e.min.x,yl.y=l.normal.y>0?e.max.y:e.min.y,yl.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(yl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let r=0;r<6;r++)if(n[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function kx(){let s=null,e=!1,n=null,r=null;function l(u,d){n(u,d),r=s.requestAnimationFrame(l)}return{start:function(){e!==!0&&n!==null&&(r=s.requestAnimationFrame(l),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(u){n=u},setContext:function(u){s=u}}}function f_(s){const e=new WeakMap;function n(f,p){const g=f.array,y=f.usage,_=g.byteLength,v=s.createBuffer();s.bindBuffer(p,v),s.bufferData(p,g,y),f.onUploadCallback();let M;if(g instanceof Float32Array)M=s.FLOAT;else if(g instanceof Uint16Array)f.isFloat16BufferAttribute?M=s.HALF_FLOAT:M=s.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=s.SHORT;else if(g instanceof Uint32Array)M=s.UNSIGNED_INT;else if(g instanceof Int32Array)M=s.INT;else if(g instanceof Int8Array)M=s.BYTE;else if(g instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:v,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:f.version,size:_}}function r(f,p,g){const y=p.array,_=p.updateRanges;if(s.bindBuffer(g,f),_.length===0)s.bufferSubData(g,0,y);else{_.sort((M,b)=>M.start-b.start);let v=0;for(let M=1;M<_.length;M++){const b=_[v],E=_[M];E.start<=b.start+b.count+1?b.count=Math.max(b.count,E.start+E.count-b.start):(++v,_[v]=E)}_.length=v+1;for(let M=0,b=_.length;M<b;M++){const E=_[M];s.bufferSubData(g,E.start*y.BYTES_PER_ELEMENT,y,E.start,E.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function u(f){f.isInterleavedBufferAttribute&&(f=f.data);const p=e.get(f);p&&(s.deleteBuffer(p.buffer),e.delete(f))}function d(f,p){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const y=e.get(f);(!y||y.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const g=e.get(f);if(g===void 0)e.set(f,n(f,p));else if(g.version<f.version){if(g.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,f,p),g.version=f.version}}return{get:l,remove:u,update:d}}class Vl extends vi{constructor(e=1,n=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:r,heightSegments:l};const u=e/2,d=n/2,f=Math.floor(r),p=Math.floor(l),g=f+1,y=p+1,_=e/f,v=n/p,M=[],b=[],E=[],S=[];for(let m=0;m<y;m++){const F=m*v-d;for(let L=0;L<g;L++){const C=L*_-u;b.push(C,-F,0),E.push(0,0,1),S.push(L/f),S.push(1-m/p)}}for(let m=0;m<p;m++)for(let F=0;F<f;F++){const L=F+g*m,C=F+g*(m+1),Q=F+1+g*(m+1),B=F+1+g*m;M.push(L,C,B),M.push(C,Q,B)}this.setIndex(M),this.setAttribute("position",new hn(b,3)),this.setAttribute("normal",new hn(E,3)),this.setAttribute("uv",new hn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vl(e.width,e.height,e.widthSegments,e.heightSegments)}}var p_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,x_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,__=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,S_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,w_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,N_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,A_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,I_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,F_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,U_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,k_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,j_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,O_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,B_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G_="gl_FragColor = linearToOutputTexel( gl_FragColor );",W_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,q_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Y_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Z_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ey=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ty=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ny=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ry=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,ay=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,oy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ly=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,hy=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,fy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,py=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,my=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_y=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,My=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,wy=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ey=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,by=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ty=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ny=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ay=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cy=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ry=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Py=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Dy=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Uy=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ky=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Oy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,By=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Hy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$y=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Zy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Qy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Jy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eS=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,tS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nS=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,iS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,aS=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,oS=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,lS=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,cS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,hS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pS=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xS=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_S=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,yS=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,SS=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,MS=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,wS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ES=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bS=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,TS=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,NS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,AS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,CS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,RS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,PS=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,DS=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,LS=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,IS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,FS=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,US=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kS=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,jS=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,OS=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,BS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zS=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,VS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,HS=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,GS=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,WS=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,XS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pt={alphahash_fragment:p_,alphahash_pars_fragment:m_,alphamap_fragment:x_,alphamap_pars_fragment:g_,alphatest_fragment:v_,alphatest_pars_fragment:__,aomap_fragment:y_,aomap_pars_fragment:S_,batching_pars_vertex:M_,batching_vertex:w_,begin_vertex:E_,beginnormal_vertex:b_,bsdfs:T_,iridescence_fragment:N_,bumpmap_pars_fragment:A_,clipping_planes_fragment:C_,clipping_planes_pars_fragment:R_,clipping_planes_pars_vertex:P_,clipping_planes_vertex:D_,color_fragment:L_,color_pars_fragment:I_,color_pars_vertex:F_,color_vertex:U_,common:k_,cube_uv_reflection_fragment:j_,defaultnormal_vertex:O_,displacementmap_pars_vertex:B_,displacementmap_vertex:z_,emissivemap_fragment:V_,emissivemap_pars_fragment:H_,colorspace_fragment:G_,colorspace_pars_fragment:W_,envmap_fragment:X_,envmap_common_pars_fragment:q_,envmap_pars_fragment:Y_,envmap_pars_vertex:$_,envmap_physical_pars_fragment:ay,envmap_vertex:K_,fog_vertex:Z_,fog_pars_vertex:Q_,fog_fragment:J_,fog_pars_fragment:ey,gradientmap_pars_fragment:ty,lightmap_pars_fragment:ny,lights_lambert_fragment:iy,lights_lambert_pars_fragment:ry,lights_pars_begin:sy,lights_toon_fragment:oy,lights_toon_pars_fragment:ly,lights_phong_fragment:cy,lights_phong_pars_fragment:uy,lights_physical_fragment:dy,lights_physical_pars_fragment:hy,lights_fragment_begin:fy,lights_fragment_maps:py,lights_fragment_end:my,logdepthbuf_fragment:xy,logdepthbuf_pars_fragment:gy,logdepthbuf_pars_vertex:vy,logdepthbuf_vertex:_y,map_fragment:yy,map_pars_fragment:Sy,map_particle_fragment:My,map_particle_pars_fragment:wy,metalnessmap_fragment:Ey,metalnessmap_pars_fragment:by,morphinstance_vertex:Ty,morphcolor_vertex:Ny,morphnormal_vertex:Ay,morphtarget_pars_vertex:Cy,morphtarget_vertex:Ry,normal_fragment_begin:Py,normal_fragment_maps:Dy,normal_pars_fragment:Ly,normal_pars_vertex:Iy,normal_vertex:Fy,normalmap_pars_fragment:Uy,clearcoat_normal_fragment_begin:ky,clearcoat_normal_fragment_maps:jy,clearcoat_pars_fragment:Oy,iridescence_pars_fragment:By,opaque_fragment:zy,packing:Vy,premultiplied_alpha_fragment:Hy,project_vertex:Gy,dithering_fragment:Wy,dithering_pars_fragment:Xy,roughnessmap_fragment:qy,roughnessmap_pars_fragment:Yy,shadowmap_pars_fragment:$y,shadowmap_pars_vertex:Ky,shadowmap_vertex:Zy,shadowmask_pars_fragment:Qy,skinbase_vertex:Jy,skinning_pars_vertex:eS,skinning_vertex:tS,skinnormal_vertex:nS,specularmap_fragment:iS,specularmap_pars_fragment:rS,tonemapping_fragment:sS,tonemapping_pars_fragment:aS,transmission_fragment:oS,transmission_pars_fragment:lS,uv_pars_fragment:cS,uv_pars_vertex:uS,uv_vertex:dS,worldpos_vertex:hS,background_vert:fS,background_frag:pS,backgroundCube_vert:mS,backgroundCube_frag:xS,cube_vert:gS,cube_frag:vS,depth_vert:_S,depth_frag:yS,distanceRGBA_vert:SS,distanceRGBA_frag:MS,equirect_vert:wS,equirect_frag:ES,linedashed_vert:bS,linedashed_frag:TS,meshbasic_vert:NS,meshbasic_frag:AS,meshlambert_vert:CS,meshlambert_frag:RS,meshmatcap_vert:PS,meshmatcap_frag:DS,meshnormal_vert:LS,meshnormal_frag:IS,meshphong_vert:FS,meshphong_frag:US,meshphysical_vert:kS,meshphysical_frag:jS,meshtoon_vert:OS,meshtoon_frag:BS,points_vert:zS,points_frag:VS,shadow_vert:HS,shadow_frag:GS,sprite_vert:WS,sprite_frag:XS},Le={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},bi={basic:{uniforms:En([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:En([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new gt(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:En([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:En([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:En([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new gt(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:En([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:En([Le.points,Le.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:En([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:En([Le.common,Le.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:En([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:En([Le.sprite,Le.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:En([Le.common,Le.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:En([Le.lights,Le.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};bi.physical={uniforms:En([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};const Sl={r:0,b:0,g:0},Xr=new Ai,qS=new Bt;function YS(s,e,n,r,l,u,d){const f=new gt(0);let p=u===!0?0:1,g,y,_=null,v=0,M=null;function b(F){let L=F.isScene===!0?F.background:null;return L&&L.isTexture&&(L=(F.backgroundBlurriness>0?n:e).get(L)),L}function E(F){let L=!1;const C=b(F);C===null?m(f,p):C&&C.isColor&&(m(C,1),L=!0);const Q=s.xr.getEnvironmentBlendMode();Q==="additive"?r.buffers.color.setClear(0,0,0,1,d):Q==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,d),(s.autoClear||L)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(F,L){const C=b(L);C&&(C.isCubeTexture||C.mapping===Ol)?(y===void 0&&(y=new xi(new $a(1,1,1),new Nr({name:"BackgroundCubeMaterial",uniforms:Zs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),y.geometry.deleteAttribute("normal"),y.geometry.deleteAttribute("uv"),y.onBeforeRender=function(Q,B,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(y.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(y)),Xr.copy(L.backgroundRotation),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),y.material.uniforms.envMap.value=C,y.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,y.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,y.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,y.material.uniforms.backgroundRotation.value.setFromMatrix4(qS.makeRotationFromEuler(Xr)),y.material.toneMapped=Et.getTransfer(C.colorSpace)!==Lt,(_!==C||v!==C.version||M!==s.toneMapping)&&(y.material.needsUpdate=!0,_=C,v=C.version,M=s.toneMapping),y.layers.enableAll(),F.unshift(y,y.geometry,y.material,0,0,null)):C&&C.isTexture&&(g===void 0&&(g=new xi(new Vl(2,2),new Nr({name:"BackgroundMaterial",uniforms:Zs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Tr,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=C,g.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,g.material.toneMapped=Et.getTransfer(C.colorSpace)!==Lt,C.matrixAutoUpdate===!0&&C.updateMatrix(),g.material.uniforms.uvTransform.value.copy(C.matrix),(_!==C||v!==C.version||M!==s.toneMapping)&&(g.material.needsUpdate=!0,_=C,v=C.version,M=s.toneMapping),g.layers.enableAll(),F.unshift(g,g.geometry,g.material,0,0,null))}function m(F,L){F.getRGB(Sl,Ix(s)),r.buffers.color.setClear(Sl.r,Sl.g,Sl.b,L,d)}return{getClearColor:function(){return f},setClearColor:function(F,L=1){f.set(F),p=L,m(f,p)},getClearAlpha:function(){return p},setClearAlpha:function(F){p=F,m(f,p)},render:E,addToRenderList:S}}function $S(s,e){const n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},l=v(null);let u=l,d=!1;function f(A,I,ie,J,de){let fe=!1;const H=_(J,ie,I);u!==H&&(u=H,g(u.object)),fe=M(A,J,ie,de),fe&&b(A,J,ie,de),de!==null&&e.update(de,s.ELEMENT_ARRAY_BUFFER),(fe||d)&&(d=!1,C(A,I,ie,J),de!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(de).buffer))}function p(){return s.createVertexArray()}function g(A){return s.bindVertexArray(A)}function y(A){return s.deleteVertexArray(A)}function _(A,I,ie){const J=ie.wireframe===!0;let de=r[A.id];de===void 0&&(de={},r[A.id]=de);let fe=de[I.id];fe===void 0&&(fe={},de[I.id]=fe);let H=fe[J];return H===void 0&&(H=v(p()),fe[J]=H),H}function v(A){const I=[],ie=[],J=[];for(let de=0;de<n;de++)I[de]=0,ie[de]=0,J[de]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:ie,attributeDivisors:J,object:A,attributes:{},index:null}}function M(A,I,ie,J){const de=u.attributes,fe=I.attributes;let H=0;const he=ie.getAttributes();for(const U in he)if(he[U].location>=0){const oe=de[U];let R=fe[U];if(R===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(R=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(R=A.instanceColor)),oe===void 0||oe.attribute!==R||R&&oe.data!==R.data)return!0;H++}return u.attributesNum!==H||u.index!==J}function b(A,I,ie,J){const de={},fe=I.attributes;let H=0;const he=ie.getAttributes();for(const U in he)if(he[U].location>=0){let oe=fe[U];oe===void 0&&(U==="instanceMatrix"&&A.instanceMatrix&&(oe=A.instanceMatrix),U==="instanceColor"&&A.instanceColor&&(oe=A.instanceColor));const R={};R.attribute=oe,oe&&oe.data&&(R.data=oe.data),de[U]=R,H++}u.attributes=de,u.attributesNum=H,u.index=J}function E(){const A=u.newAttributes;for(let I=0,ie=A.length;I<ie;I++)A[I]=0}function S(A){m(A,0)}function m(A,I){const ie=u.newAttributes,J=u.enabledAttributes,de=u.attributeDivisors;ie[A]=1,J[A]===0&&(s.enableVertexAttribArray(A),J[A]=1),de[A]!==I&&(s.vertexAttribDivisor(A,I),de[A]=I)}function F(){const A=u.newAttributes,I=u.enabledAttributes;for(let ie=0,J=I.length;ie<J;ie++)I[ie]!==A[ie]&&(s.disableVertexAttribArray(ie),I[ie]=0)}function L(A,I,ie,J,de,fe,H){H===!0?s.vertexAttribIPointer(A,I,ie,de,fe):s.vertexAttribPointer(A,I,ie,J,de,fe)}function C(A,I,ie,J){E();const de=J.attributes,fe=ie.getAttributes(),H=I.defaultAttributeValues;for(const he in fe){const U=fe[he];if(U.location>=0){let ce=de[he];if(ce===void 0&&(he==="instanceMatrix"&&A.instanceMatrix&&(ce=A.instanceMatrix),he==="instanceColor"&&A.instanceColor&&(ce=A.instanceColor)),ce!==void 0){const oe=ce.normalized,R=ce.itemSize,Z=e.get(ce);if(Z===void 0)continue;const Ae=Z.buffer,$=Z.type,pe=Z.bytesPerElement,Ee=$===s.INT||$===s.UNSIGNED_INT||ce.gpuType===th;if(ce.isInterleavedBufferAttribute){const _e=ce.data,De=_e.stride,Fe=ce.offset;if(_e.isInstancedInterleavedBuffer){for(let Ke=0;Ke<U.locationSize;Ke++)m(U.location+Ke,_e.meshPerAttribute);A.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ke=0;Ke<U.locationSize;Ke++)S(U.location+Ke);s.bindBuffer(s.ARRAY_BUFFER,Ae);for(let Ke=0;Ke<U.locationSize;Ke++)L(U.location+Ke,R/U.locationSize,$,oe,De*pe,(Fe+R/U.locationSize*Ke)*pe,Ee)}else{if(ce.isInstancedBufferAttribute){for(let _e=0;_e<U.locationSize;_e++)m(U.location+_e,ce.meshPerAttribute);A.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let _e=0;_e<U.locationSize;_e++)S(U.location+_e);s.bindBuffer(s.ARRAY_BUFFER,Ae);for(let _e=0;_e<U.locationSize;_e++)L(U.location+_e,R/U.locationSize,$,oe,R*pe,R/U.locationSize*_e*pe,Ee)}}else if(H!==void 0){const oe=H[he];if(oe!==void 0)switch(oe.length){case 2:s.vertexAttrib2fv(U.location,oe);break;case 3:s.vertexAttrib3fv(U.location,oe);break;case 4:s.vertexAttrib4fv(U.location,oe);break;default:s.vertexAttrib1fv(U.location,oe)}}}}F()}function Q(){j();for(const A in r){const I=r[A];for(const ie in I){const J=I[ie];for(const de in J)y(J[de].object),delete J[de];delete I[ie]}delete r[A]}}function B(A){if(r[A.id]===void 0)return;const I=r[A.id];for(const ie in I){const J=I[ie];for(const de in J)y(J[de].object),delete J[de];delete I[ie]}delete r[A.id]}function O(A){for(const I in r){const ie=r[I];if(ie[A.id]===void 0)continue;const J=ie[A.id];for(const de in J)y(J[de].object),delete J[de];delete ie[A.id]}}function j(){P(),d=!0,u!==l&&(u=l,g(u.object))}function P(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:j,resetDefaultState:P,dispose:Q,releaseStatesOfGeometry:B,releaseStatesOfProgram:O,initAttributes:E,enableAttribute:S,disableUnusedAttributes:F}}function KS(s,e,n){let r;function l(g){r=g}function u(g,y){s.drawArrays(r,g,y),n.update(y,r,1)}function d(g,y,_){_!==0&&(s.drawArraysInstanced(r,g,y,_),n.update(y,r,_))}function f(g,y,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,y,0,_);let M=0;for(let b=0;b<_;b++)M+=y[b];n.update(M,r,1)}function p(g,y,_,v){if(_===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<g.length;b++)d(g[b],y[b],v[b]);else{M.multiDrawArraysInstancedWEBGL(r,g,0,y,0,v,0,_);let b=0;for(let E=0;E<_;E++)b+=y[E]*v[E];n.update(b,r,1)}}this.setMode=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=f,this.renderMultiDrawInstances=p}function ZS(s,e,n,r){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");l=s.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(O){return!(O!==mi&&r.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(O){const j=O===Wa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==Yi&&r.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Wi&&!j)}function p(O){if(O==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=n.precision!==void 0?n.precision:"highp";const y=p(g);y!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",y,"instead."),g=y);const _=n.logarithmicDepthBuffer===!0,v=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),F=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),L=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),Q=b>0,B=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:f,precision:g,logarithmicDepthBuffer:_,reverseDepthBuffer:v,maxTextures:M,maxVertexTextures:b,maxTextureSize:E,maxCubemapSize:S,maxAttributes:m,maxVertexUniforms:F,maxVaryings:L,maxFragmentUniforms:C,vertexTextures:Q,maxSamples:B}}function QS(s){const e=this;let n=null,r=0,l=!1,u=!1;const d=new Yr,f=new ft,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const M=_.length!==0||v||r!==0||l;return l=v,r=_.length,M},this.beginShadows=function(){u=!0,y(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(_,v){n=y(_,v,0)},this.setState=function(_,v,M){const b=_.clippingPlanes,E=_.clipIntersection,S=_.clipShadows,m=s.get(_);if(!l||b===null||b.length===0||u&&!S)u?y(null):g();else{const F=u?0:r,L=F*4;let C=m.clippingState||null;p.value=C,C=y(b,v,L,M);for(let Q=0;Q!==L;++Q)C[Q]=n[Q];m.clippingState=C,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=F}};function g(){p.value!==n&&(p.value=n,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function y(_,v,M,b){const E=_!==null?_.length:0;let S=null;if(E!==0){if(S=p.value,b!==!0||S===null){const m=M+E*4,F=v.matrixWorldInverse;f.getNormalMatrix(F),(S===null||S.length<m)&&(S=new Float32Array(m));for(let L=0,C=M;L!==E;++L,C+=4)d.copy(_[L]).applyMatrix4(F,f),d.normal.toArray(S,C),S[C+3]=d.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,S}}function JS(s){let e=new WeakMap;function n(d,f){return f===gd?d.mapping=qs:f===vd&&(d.mapping=Ys),d}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===gd||f===vd)if(e.has(d)){const p=e.get(d).texture;return n(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const g=new u_(p.height);return g.fromEquirectangularTexture(s,d),e.set(d,g),d.addEventListener("dispose",l),n(g.texture,d.mapping)}else return null}}return d}function l(d){const f=d.target;f.removeEventListener("dispose",l);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){e=new WeakMap}return{get:r,dispose:u}}class jx extends Fx{constructor(e=-1,n=1,r=1,l=-1,u=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=r,this.bottom=l,this.near=u,this.far=d,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,r,l,u,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=r-e,d=r+e,f=l+n,p=l-n;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,y=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=g*this.view.offsetX,d=u+g*this.view.width,f-=y*this.view.offsetY,p=f-y*this.view.height}this.projectionMatrix.makeOrthographic(u,d,f,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const zs=4,ym=[.125,.215,.35,.446,.526,.582],Zr=20,Ku=new jx,Sm=new gt;let Zu=null,Qu=0,Ju=0,ed=!1;const $r=(1+Math.sqrt(5))/2,Os=1/$r,Mm=[new ne(-$r,Os,0),new ne($r,Os,0),new ne(-Os,0,$r),new ne(Os,0,$r),new ne(0,$r,-Os),new ne(0,$r,Os),new ne(-1,1,-1),new ne(1,1,-1),new ne(-1,1,1),new ne(1,1,1)];class wm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,r=.1,l=100){Zu=this._renderer.getRenderTarget(),Qu=this._renderer.getActiveCubeFace(),Ju=this._renderer.getActiveMipmapLevel(),ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,r,l,u),n>0&&this._blur(u,0,0,n),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zu,Qu,Ju),this._renderer.xr.enabled=ed,e.scissorTest=!1,Ml(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===qs||e.mapping===Ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zu=this._renderer.getRenderTarget(),Qu=this._renderer.getActiveCubeFace(),Ju=this._renderer.getActiveMipmapLevel(),ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=n||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:Ti,minFilter:Ti,generateMipmaps:!1,type:Wa,format:mi,colorSpace:Qs,depthBuffer:!1},l=Em(e,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Em(e,n,r);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=e1(u)),this._blurMaterial=t1(u,e,n)}return l}_compileMaterial(e){const n=new xi(this._lodPlanes[0],e);this._renderer.compile(n,Ku)}_sceneToCubeUV(e,n,r,l){const f=new ti(90,1,n,r),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],y=this._renderer,_=y.autoClear,v=y.toneMapping;y.getClearColor(Sm),y.toneMapping=Er,y.autoClear=!1;const M=new Px({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),b=new xi(new $a,M);let E=!1;const S=e.background;S?S.isColor&&(M.color.copy(S),e.background=null,E=!0):(M.color.copy(Sm),E=!0);for(let m=0;m<6;m++){const F=m%3;F===0?(f.up.set(0,p[m],0),f.lookAt(g[m],0,0)):F===1?(f.up.set(0,0,p[m]),f.lookAt(0,g[m],0)):(f.up.set(0,p[m],0),f.lookAt(0,0,g[m]));const L=this._cubeSize;Ml(l,F*L,m>2?L:0,L,L),y.setRenderTarget(l),E&&y.render(b,f),y.render(e,f)}b.geometry.dispose(),b.material.dispose(),y.toneMapping=v,y.autoClear=_,e.background=S}_textureToCubeUV(e,n){const r=this._renderer,l=e.mapping===qs||e.mapping===Ys;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bm());const u=l?this._cubemapMaterial:this._equirectMaterial,d=new xi(this._lodPlanes[0],u),f=u.uniforms;f.envMap.value=e;const p=this._cubeSize;Ml(n,0,0,3*p,2*p),r.setRenderTarget(n),r.render(d,Ku)}_applyPMREM(e){const n=this._renderer,r=n.autoClear;n.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const d=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),f=Mm[(l-u-1)%Mm.length];this._blur(e,u-1,u,d,f)}n.autoClear=r}_blur(e,n,r,l,u){const d=this._pingPongRenderTarget;this._halfBlur(e,d,n,r,l,"latitudinal",u),this._halfBlur(d,e,r,r,l,"longitudinal",u)}_halfBlur(e,n,r,l,u,d,f){const p=this._renderer,g=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const y=3,_=new xi(this._lodPlanes[l],g),v=g.uniforms,M=this._sizeLods[r]-1,b=isFinite(u)?Math.PI/(2*M):2*Math.PI/(2*Zr-1),E=u/b,S=isFinite(u)?1+Math.floor(y*E):Zr;S>Zr&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Zr}`);const m=[];let F=0;for(let O=0;O<Zr;++O){const j=O/E,P=Math.exp(-j*j/2);m.push(P),O===0?F+=P:O<S&&(F+=2*P)}for(let O=0;O<m.length;O++)m[O]=m[O]/F;v.envMap.value=e.texture,v.samples.value=S,v.weights.value=m,v.latitudinal.value=d==="latitudinal",f&&(v.poleAxis.value=f);const{_lodMax:L}=this;v.dTheta.value=b,v.mipInt.value=L-r;const C=this._sizeLods[l],Q=3*C*(l>L-zs?l-L+zs:0),B=4*(this._cubeSize-C);Ml(n,Q,B,3*C,2*C),p.setRenderTarget(n),p.render(_,Ku)}}function e1(s){const e=[],n=[],r=[];let l=s;const u=s-zs+1+ym.length;for(let d=0;d<u;d++){const f=Math.pow(2,l);n.push(f);let p=1/f;d>s-zs?p=ym[d-s+zs-1]:d===0&&(p=0),r.push(p);const g=1/(f-2),y=-g,_=1+g,v=[y,y,_,y,_,_,y,y,_,_,y,_],M=6,b=6,E=3,S=2,m=1,F=new Float32Array(E*b*M),L=new Float32Array(S*b*M),C=new Float32Array(m*b*M);for(let B=0;B<M;B++){const O=B%3*2/3-1,j=B>2?0:-1,P=[O,j,0,O+2/3,j,0,O+2/3,j+1,0,O,j,0,O+2/3,j+1,0,O,j+1,0];F.set(P,E*b*B),L.set(v,S*b*B);const A=[B,B,B,B,B,B];C.set(A,m*b*B)}const Q=new vi;Q.setAttribute("position",new Ni(F,E)),Q.setAttribute("uv",new Ni(L,S)),Q.setAttribute("faceIndex",new Ni(C,m)),e.push(Q),l>zs&&l--}return{lodPlanes:e,sizeLods:n,sigmas:r}}function Em(s,e,n){const r=new ns(s,e,n);return r.texture.mapping=Ol,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Ml(s,e,n,r,l){s.viewport.set(e,n,r,l),s.scissor.set(e,n,r,l)}function t1(s,e,n){const r=new Float32Array(Zr),l=new ne(0,1,0);return new Nr({name:"SphericalGaussianBlur",defines:{n:Zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:wr,depthTest:!1,depthWrite:!1})}function bm(){return new Nr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:wr,depthTest:!1,depthWrite:!1})}function Tm(){return new Nr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wr,depthTest:!1,depthWrite:!1})}function uh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function n1(s){let e=new WeakMap,n=null;function r(f){if(f&&f.isTexture){const p=f.mapping,g=p===gd||p===vd,y=p===qs||p===Ys;if(g||y){let _=e.get(f);const v=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==v)return n===null&&(n=new wm(s)),_=g?n.fromEquirectangular(f,_):n.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,e.set(f,_),_.texture;if(_!==void 0)return _.texture;{const M=f.image;return g&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new wm(s)),_=g?n.fromEquirectangular(f):n.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,e.set(f,_),f.addEventListener("dispose",u),_.texture):null}}}return f}function l(f){let p=0;const g=6;for(let y=0;y<g;y++)f[y]!==void 0&&p++;return p===g}function u(f){const p=f.target;p.removeEventListener("dispose",u);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function i1(s){const e={};function n(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=s.getExtension(r)}return e[r]=l,l}return{has:function(r){return n(r)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(r){const l=n(r);return l===null&&za("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function r1(s,e,n,r){const l={},u=new WeakMap;function d(_){const v=_.target;v.index!==null&&e.remove(v.index);for(const b in v.attributes)e.remove(v.attributes[b]);for(const b in v.morphAttributes){const E=v.morphAttributes[b];for(let S=0,m=E.length;S<m;S++)e.remove(E[S])}v.removeEventListener("dispose",d),delete l[v.id];const M=u.get(v);M&&(e.remove(M),u.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function f(_,v){return l[v.id]===!0||(v.addEventListener("dispose",d),l[v.id]=!0,n.memory.geometries++),v}function p(_){const v=_.attributes;for(const b in v)e.update(v[b],s.ARRAY_BUFFER);const M=_.morphAttributes;for(const b in M){const E=M[b];for(let S=0,m=E.length;S<m;S++)e.update(E[S],s.ARRAY_BUFFER)}}function g(_){const v=[],M=_.index,b=_.attributes.position;let E=0;if(M!==null){const F=M.array;E=M.version;for(let L=0,C=F.length;L<C;L+=3){const Q=F[L+0],B=F[L+1],O=F[L+2];v.push(Q,B,B,O,O,Q)}}else if(b!==void 0){const F=b.array;E=b.version;for(let L=0,C=F.length/3-1;L<C;L+=3){const Q=L+0,B=L+1,O=L+2;v.push(Q,B,B,O,O,Q)}}else return;const S=new(Nx(v)?Lx:Dx)(v,1);S.version=E;const m=u.get(_);m&&e.remove(m),u.set(_,S)}function y(_){const v=u.get(_);if(v){const M=_.index;M!==null&&v.version<M.version&&g(_)}else g(_);return u.get(_)}return{get:f,update:p,getWireframeAttribute:y}}function s1(s,e,n){let r;function l(v){r=v}let u,d;function f(v){u=v.type,d=v.bytesPerElement}function p(v,M){s.drawElements(r,M,u,v*d),n.update(M,r,1)}function g(v,M,b){b!==0&&(s.drawElementsInstanced(r,M,u,v*d,b),n.update(M,r,b))}function y(v,M,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,u,v,0,b);let S=0;for(let m=0;m<b;m++)S+=M[m];n.update(S,r,1)}function _(v,M,b,E){if(b===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let m=0;m<v.length;m++)g(v[m]/d,M[m],E[m]);else{S.multiDrawElementsInstancedWEBGL(r,M,0,u,v,0,E,0,b);let m=0;for(let F=0;F<b;F++)m+=M[F]*E[F];n.update(m,r,1)}}this.setMode=l,this.setIndex=f,this.render=p,this.renderInstances=g,this.renderMultiDraw=y,this.renderMultiDrawInstances=_}function a1(s){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(u,d,f){switch(n.calls++,d){case s.TRIANGLES:n.triangles+=f*(u/3);break;case s.LINES:n.lines+=f*(u/2);break;case s.LINE_STRIP:n.lines+=f*(u-1);break;case s.LINE_LOOP:n.lines+=f*u;break;case s.POINTS:n.points+=f*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:l,update:r}}function o1(s,e,n){const r=new WeakMap,l=new qt;function u(d,f,p){const g=d.morphTargetInfluences,y=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,_=y!==void 0?y.length:0;let v=r.get(f);if(v===void 0||v.count!==_){let A=function(){j.dispose(),r.delete(f),f.removeEventListener("dispose",A)};var M=A;v!==void 0&&v.texture.dispose();const b=f.morphAttributes.position!==void 0,E=f.morphAttributes.normal!==void 0,S=f.morphAttributes.color!==void 0,m=f.morphAttributes.position||[],F=f.morphAttributes.normal||[],L=f.morphAttributes.color||[];let C=0;b===!0&&(C=1),E===!0&&(C=2),S===!0&&(C=3);let Q=f.attributes.position.count*C,B=1;Q>e.maxTextureSize&&(B=Math.ceil(Q/e.maxTextureSize),Q=e.maxTextureSize);const O=new Float32Array(Q*B*4*_),j=new Cx(O,Q,B,_);j.type=Wi,j.needsUpdate=!0;const P=C*4;for(let I=0;I<_;I++){const ie=m[I],J=F[I],de=L[I],fe=Q*B*4*I;for(let H=0;H<ie.count;H++){const he=H*P;b===!0&&(l.fromBufferAttribute(ie,H),O[fe+he+0]=l.x,O[fe+he+1]=l.y,O[fe+he+2]=l.z,O[fe+he+3]=0),E===!0&&(l.fromBufferAttribute(J,H),O[fe+he+4]=l.x,O[fe+he+5]=l.y,O[fe+he+6]=l.z,O[fe+he+7]=0),S===!0&&(l.fromBufferAttribute(de,H),O[fe+he+8]=l.x,O[fe+he+9]=l.y,O[fe+he+10]=l.z,O[fe+he+11]=de.itemSize===4?l.w:1)}}v={count:_,texture:j,size:new Ct(Q,B)},r.set(f,v),f.addEventListener("dispose",A)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",d.morphTexture,n);else{let b=0;for(let S=0;S<g.length;S++)b+=g[S];const E=f.morphTargetsRelative?1:1-b;p.getUniforms().setValue(s,"morphTargetBaseInfluence",E),p.getUniforms().setValue(s,"morphTargetInfluences",g)}p.getUniforms().setValue(s,"morphTargetsTexture",v.texture,n),p.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:u}}function l1(s,e,n,r){let l=new WeakMap;function u(p){const g=r.render.frame,y=p.geometry,_=e.get(p,y);if(l.get(_)!==g&&(e.update(_),l.set(_,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",f)===!1&&p.addEventListener("dispose",f),l.get(p)!==g&&(n.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,s.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const v=p.skeleton;l.get(v)!==g&&(v.update(),l.set(v,g))}return _}function d(){l=new WeakMap}function f(p){const g=p.target;g.removeEventListener("dispose",f),n.remove(g.instanceMatrix),g.instanceColor!==null&&n.remove(g.instanceColor)}return{update:u,dispose:d}}class Ox extends Fn{constructor(e,n,r,l,u,d,f,p,g,y=Hs){if(y!==Hs&&y!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&y===Hs&&(r=ts),r===void 0&&y===Ks&&(r=$s),super(null,l,u,d,f,p,y,r,g),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=f!==void 0?f:gi,this.minFilter=p!==void 0?p:gi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const Bx=new Fn,Nm=new Ox(1,1),zx=new Cx,Vx=new Yv,Hx=new Ux,Am=[],Cm=[],Rm=new Float32Array(16),Pm=new Float32Array(9),Dm=new Float32Array(4);function ta(s,e,n){const r=s[0];if(r<=0||r>0)return s;const l=e*n;let u=Am[l];if(u===void 0&&(u=new Float32Array(l),Am[l]=u),e!==0){r.toArray(u,0);for(let d=1,f=0;d!==e;++d)f+=n,s[d].toArray(u,f)}return u}function tn(s,e){if(s.length!==e.length)return!1;for(let n=0,r=s.length;n<r;n++)if(s[n]!==e[n])return!1;return!0}function nn(s,e){for(let n=0,r=e.length;n<r;n++)s[n]=e[n]}function Hl(s,e){let n=Cm[e];n===void 0&&(n=new Int32Array(e),Cm[e]=n);for(let r=0;r!==e;++r)n[r]=s.allocateTextureUnit();return n}function c1(s,e){const n=this.cache;n[0]!==e&&(s.uniform1f(this.addr,e),n[0]=e)}function u1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(tn(n,e))return;s.uniform2fv(this.addr,e),nn(n,e)}}function d1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(tn(n,e))return;s.uniform3fv(this.addr,e),nn(n,e)}}function h1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(tn(n,e))return;s.uniform4fv(this.addr,e),nn(n,e)}}function f1(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(tn(n,e))return;s.uniformMatrix2fv(this.addr,!1,e),nn(n,e)}else{if(tn(n,r))return;Dm.set(r),s.uniformMatrix2fv(this.addr,!1,Dm),nn(n,r)}}function p1(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(tn(n,e))return;s.uniformMatrix3fv(this.addr,!1,e),nn(n,e)}else{if(tn(n,r))return;Pm.set(r),s.uniformMatrix3fv(this.addr,!1,Pm),nn(n,r)}}function m1(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(tn(n,e))return;s.uniformMatrix4fv(this.addr,!1,e),nn(n,e)}else{if(tn(n,r))return;Rm.set(r),s.uniformMatrix4fv(this.addr,!1,Rm),nn(n,r)}}function x1(s,e){const n=this.cache;n[0]!==e&&(s.uniform1i(this.addr,e),n[0]=e)}function g1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(tn(n,e))return;s.uniform2iv(this.addr,e),nn(n,e)}}function v1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(tn(n,e))return;s.uniform3iv(this.addr,e),nn(n,e)}}function _1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(tn(n,e))return;s.uniform4iv(this.addr,e),nn(n,e)}}function y1(s,e){const n=this.cache;n[0]!==e&&(s.uniform1ui(this.addr,e),n[0]=e)}function S1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(tn(n,e))return;s.uniform2uiv(this.addr,e),nn(n,e)}}function M1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(tn(n,e))return;s.uniform3uiv(this.addr,e),nn(n,e)}}function w1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(tn(n,e))return;s.uniform4uiv(this.addr,e),nn(n,e)}}function E1(s,e,n){const r=this.cache,l=n.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let u;this.type===s.SAMPLER_2D_SHADOW?(Nm.compareFunction=Tx,u=Nm):u=Bx,n.setTexture2D(e||u,l)}function b1(s,e,n){const r=this.cache,l=n.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),n.setTexture3D(e||Vx,l)}function T1(s,e,n){const r=this.cache,l=n.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),n.setTextureCube(e||Hx,l)}function N1(s,e,n){const r=this.cache,l=n.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),n.setTexture2DArray(e||zx,l)}function A1(s){switch(s){case 5126:return c1;case 35664:return u1;case 35665:return d1;case 35666:return h1;case 35674:return f1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return x1;case 35667:case 35671:return g1;case 35668:case 35672:return v1;case 35669:case 35673:return _1;case 5125:return y1;case 36294:return S1;case 36295:return M1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return N1}}function C1(s,e){s.uniform1fv(this.addr,e)}function R1(s,e){const n=ta(e,this.size,2);s.uniform2fv(this.addr,n)}function P1(s,e){const n=ta(e,this.size,3);s.uniform3fv(this.addr,n)}function D1(s,e){const n=ta(e,this.size,4);s.uniform4fv(this.addr,n)}function L1(s,e){const n=ta(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function I1(s,e){const n=ta(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function F1(s,e){const n=ta(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function U1(s,e){s.uniform1iv(this.addr,e)}function k1(s,e){s.uniform2iv(this.addr,e)}function j1(s,e){s.uniform3iv(this.addr,e)}function O1(s,e){s.uniform4iv(this.addr,e)}function B1(s,e){s.uniform1uiv(this.addr,e)}function z1(s,e){s.uniform2uiv(this.addr,e)}function V1(s,e){s.uniform3uiv(this.addr,e)}function H1(s,e){s.uniform4uiv(this.addr,e)}function G1(s,e,n){const r=this.cache,l=e.length,u=Hl(n,l);tn(r,u)||(s.uniform1iv(this.addr,u),nn(r,u));for(let d=0;d!==l;++d)n.setTexture2D(e[d]||Bx,u[d])}function W1(s,e,n){const r=this.cache,l=e.length,u=Hl(n,l);tn(r,u)||(s.uniform1iv(this.addr,u),nn(r,u));for(let d=0;d!==l;++d)n.setTexture3D(e[d]||Vx,u[d])}function X1(s,e,n){const r=this.cache,l=e.length,u=Hl(n,l);tn(r,u)||(s.uniform1iv(this.addr,u),nn(r,u));for(let d=0;d!==l;++d)n.setTextureCube(e[d]||Hx,u[d])}function q1(s,e,n){const r=this.cache,l=e.length,u=Hl(n,l);tn(r,u)||(s.uniform1iv(this.addr,u),nn(r,u));for(let d=0;d!==l;++d)n.setTexture2DArray(e[d]||zx,u[d])}function Y1(s){switch(s){case 5126:return C1;case 35664:return R1;case 35665:return P1;case 35666:return D1;case 35674:return L1;case 35675:return I1;case 35676:return F1;case 5124:case 35670:return U1;case 35667:case 35671:return k1;case 35668:case 35672:return j1;case 35669:case 35673:return O1;case 5125:return B1;case 36294:return z1;case 36295:return V1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return q1}}class $1{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.setValue=A1(n.type)}}class K1{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Y1(n.type)}}class Z1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,r){const l=this.seq;for(let u=0,d=l.length;u!==d;++u){const f=l[u];f.setValue(e,n[f.id],r)}}}const td=/(\w+)(\])?(\[|\.)?/g;function Lm(s,e){s.seq.push(e),s.map[e.id]=e}function Q1(s,e,n){const r=s.name,l=r.length;for(td.lastIndex=0;;){const u=td.exec(r),d=td.lastIndex;let f=u[1];const p=u[2]==="]",g=u[3];if(p&&(f=f|0),g===void 0||g==="["&&d+2===l){Lm(n,g===void 0?new $1(f,s,e):new K1(f,s,e));break}else{let _=n.map[f];_===void 0&&(_=new Z1(f),Lm(n,_)),n=_}}}class Ll{constructor(e,n){this.seq=[],this.map={};const r=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const u=e.getActiveUniform(n,l),d=e.getUniformLocation(n,u.name);Q1(u,d,this)}}setValue(e,n,r,l){const u=this.map[n];u!==void 0&&u.setValue(e,r,l)}setOptional(e,n,r){const l=n[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,n,r,l){for(let u=0,d=n.length;u!==d;++u){const f=n[u],p=r[f.id];p.needsUpdate!==!1&&f.setValue(e,p.value,l)}}static seqWithValue(e,n){const r=[];for(let l=0,u=e.length;l!==u;++l){const d=e[l];d.id in n&&r.push(d)}return r}}function Im(s,e,n){const r=s.createShader(e);return s.shaderSource(r,n),s.compileShader(r),r}const J1=37297;let eM=0;function tM(s,e){const n=s.split(`
`),r=[],l=Math.max(e-6,0),u=Math.min(e+6,n.length);for(let d=l;d<u;d++){const f=d+1;r.push(`${f===e?">":" "} ${f}: ${n[d]}`)}return r.join(`
`)}const Fm=new ft;function nM(s){Et._getMatrix(Fm,Et.workingColorSpace,s);const e=`mat3( ${Fm.elements.map(n=>n.toFixed(4))} )`;switch(Et.getTransfer(s)){case Bl:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Um(s,e,n){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=s.getShaderInfoLog(e).trim();if(r&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const d=parseInt(u[1]);return n.toUpperCase()+`

`+l+`

`+tM(s.getShaderSource(e),d)}else return l}function iM(s,e){const n=nM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function rM(s,e){let n;switch(e){case Sv:n="Linear";break;case Mv:n="Reinhard";break;case wv:n="Cineon";break;case Ev:n="ACESFilmic";break;case Tv:n="AgX";break;case Nv:n="Neutral";break;case bv:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const wl=new ne;function sM(){Et.getLuminanceCoefficients(wl);const s=wl.x.toFixed(4),e=wl.y.toFixed(4),n=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function oM(s){const e=[];for(const n in s){const r=s[n];r!==!1&&e.push("#define "+n+" "+r)}return e.join(`
`)}function lM(s,e){const n={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const u=s.getActiveAttrib(e,l),d=u.name;let f=1;u.type===s.FLOAT_MAT2&&(f=2),u.type===s.FLOAT_MAT3&&(f=3),u.type===s.FLOAT_MAT4&&(f=4),n[d]={type:u.type,location:s.getAttribLocation(e,d),locationSize:f}}return n}function Va(s){return s!==""}function km(s,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yd(s){return s.replace(cM,dM)}const uM=new Map;function dM(s,e){let n=pt[e];if(n===void 0){const r=uM.get(e);if(r!==void 0)n=pt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Yd(n)}const hM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Om(s){return s.replace(hM,fM)}function fM(s,e,n,r){let l="";for(let u=parseInt(e);u<parseInt(n);u++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function Bm(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function pM(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===hx?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ev?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Hi&&(e="SHADOWMAP_TYPE_VSM"),e}function mM(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case qs:case Ys:e="ENVMAP_TYPE_CUBE";break;case Ol:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xM(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ys:e="ENVMAP_MODE_REFRACTION";break}return e}function gM(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case fx:e="ENVMAP_BLENDING_MULTIPLY";break;case _v:e="ENVMAP_BLENDING_MIX";break;case yv:e="ENVMAP_BLENDING_ADD";break}return e}function vM(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:r,maxMip:n}}function _M(s,e,n,r){const l=s.getContext(),u=n.defines;let d=n.vertexShader,f=n.fragmentShader;const p=pM(n),g=mM(n),y=xM(n),_=gM(n),v=vM(n),M=aM(n),b=oM(u),E=l.createProgram();let S,m,F=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(Va).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(Va).join(`
`),m.length>0&&(m+=`
`)):(S=[Bm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+y:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),m=[Bm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.envMap?"#define "+y:"",n.envMap?"#define "+_:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Er?"#define TONE_MAPPING":"",n.toneMapping!==Er?pt.tonemapping_pars_fragment:"",n.toneMapping!==Er?rM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,iM("linearToOutputTexel",n.outputColorSpace),sM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Va).join(`
`)),d=Yd(d),d=km(d,n),d=jm(d,n),f=Yd(f),f=km(f,n),f=jm(f,n),d=Om(d),f=Om(f),n.isRawShaderMaterial!==!0&&(F=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",n.glslVersion===Jp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Jp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const L=F+S+d,C=F+m+f,Q=Im(l,l.VERTEX_SHADER,L),B=Im(l,l.FRAGMENT_SHADER,C);l.attachShader(E,Q),l.attachShader(E,B),n.index0AttributeName!==void 0?l.bindAttribLocation(E,0,n.index0AttributeName):n.morphTargets===!0&&l.bindAttribLocation(E,0,"position"),l.linkProgram(E);function O(I){if(s.debug.checkShaderErrors){const ie=l.getProgramInfoLog(E).trim(),J=l.getShaderInfoLog(Q).trim(),de=l.getShaderInfoLog(B).trim();let fe=!0,H=!0;if(l.getProgramParameter(E,l.LINK_STATUS)===!1)if(fe=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(l,E,Q,B);else{const he=Um(l,Q,"vertex"),U=Um(l,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(E,l.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+ie+`
`+he+`
`+U)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):(J===""||de==="")&&(H=!1);H&&(I.diagnostics={runnable:fe,programLog:ie,vertexShader:{log:J,prefix:S},fragmentShader:{log:de,prefix:m}})}l.deleteShader(Q),l.deleteShader(B),j=new Ll(l,E),P=lM(l,E)}let j;this.getUniforms=function(){return j===void 0&&O(this),j};let P;this.getAttributes=function(){return P===void 0&&O(this),P};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=l.getProgramParameter(E,J1)),A},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(E),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=eM++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=Q,this.fragmentShader=B,this}let yM=0;class SM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(n),u=this._getShaderStage(r),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(u)===!1&&(d.add(u),u.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const r of n)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let r=n.get(e);return r===void 0&&(r=new Set,n.set(e,r)),r}_getShaderStage(e){const n=this.shaderCache;let r=n.get(e);return r===void 0&&(r=new MM(e),n.set(e,r)),r}}class MM{constructor(e){this.id=yM++,this.code=e,this.usedTimes=0}}function wM(s,e,n,r,l,u,d){const f=new lh,p=new SM,g=new Set,y=[],_=l.logarithmicDepthBuffer,v=l.vertexTextures;let M=l.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(P){return g.add(P),P===0?"uv":`uv${P}`}function S(P,A,I,ie,J){const de=ie.fog,fe=J.geometry,H=P.isMeshStandardMaterial?ie.environment:null,he=(P.isMeshStandardMaterial?n:e).get(P.envMap||H),U=he&&he.mapping===Ol?he.image.height:null,ce=b[P.type];P.precision!==null&&(M=l.getMaxPrecision(P.precision),M!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",M,"instead."));const oe=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,R=oe!==void 0?oe.length:0;let Z=0;fe.morphAttributes.position!==void 0&&(Z=1),fe.morphAttributes.normal!==void 0&&(Z=2),fe.morphAttributes.color!==void 0&&(Z=3);let Ae,$,pe,Ee;if(ce){const it=bi[ce];Ae=it.vertexShader,$=it.fragmentShader}else Ae=P.vertexShader,$=P.fragmentShader,p.update(P),pe=p.getVertexShaderID(P),Ee=p.getFragmentShaderID(P);const _e=s.getRenderTarget(),De=s.state.buffers.depth.getReversed(),Fe=J.isInstancedMesh===!0,Ke=J.isBatchedMesh===!0,Rt=!!P.map,mt=!!P.matcap,Pt=!!he,W=!!P.aoMap,Zt=!!P.lightMap,ht=!!P.bumpMap,ct=!!P.normalMap,Ze=!!P.displacementMap,Nt=!!P.emissiveMap,Ye=!!P.metalnessMap,D=!!P.roughnessMap,T=P.anisotropy>0,te=P.clearcoat>0,xe=P.dispersion>0,ve=P.iridescence>0,me=P.sheen>0,ze=P.transmission>0,Pe=T&&!!P.anisotropyMap,Ie=te&&!!P.clearcoatMap,at=te&&!!P.clearcoatNormalMap,we=te&&!!P.clearcoatRoughnessMap,ke=ve&&!!P.iridescenceMap,Qe=ve&&!!P.iridescenceThicknessMap,tt=me&&!!P.sheenColorMap,je=me&&!!P.sheenRoughnessMap,ut=!!P.specularMap,nt=!!P.specularColorMap,St=!!P.specularIntensityMap,G=ze&&!!P.transmissionMap,ue=ze&&!!P.thicknessMap,Y=!!P.gradientMap,re=!!P.alphaMap,ge=P.alphaTest>0,Te=!!P.alphaHash,Ge=!!P.extensions;let lt=Er;P.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(lt=s.toneMapping);const Mt={shaderID:ce,shaderType:P.type,shaderName:P.name,vertexShader:Ae,fragmentShader:$,defines:P.defines,customVertexShaderID:pe,customFragmentShaderID:Ee,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:M,batching:Ke,batchingColor:Ke&&J._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&J.instanceColor!==null,instancingMorph:Fe&&J.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:_e===null?s.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Qs,alphaToCoverage:!!P.alphaToCoverage,map:Rt,matcap:mt,envMap:Pt,envMapMode:Pt&&he.mapping,envMapCubeUVHeight:U,aoMap:W,lightMap:Zt,bumpMap:ht,normalMap:ct,displacementMap:v&&Ze,emissiveMap:Nt,normalMapObjectSpace:ct&&P.normalMapType===Pv,normalMapTangentSpace:ct&&P.normalMapType===bx,metalnessMap:Ye,roughnessMap:D,anisotropy:T,anisotropyMap:Pe,clearcoat:te,clearcoatMap:Ie,clearcoatNormalMap:at,clearcoatRoughnessMap:we,dispersion:xe,iridescence:ve,iridescenceMap:ke,iridescenceThicknessMap:Qe,sheen:me,sheenColorMap:tt,sheenRoughnessMap:je,specularMap:ut,specularColorMap:nt,specularIntensityMap:St,transmission:ze,transmissionMap:G,thicknessMap:ue,gradientMap:Y,opaque:P.transparent===!1&&P.blending===Vs&&P.alphaToCoverage===!1,alphaMap:re,alphaTest:ge,alphaHash:Te,combine:P.combine,mapUv:Rt&&E(P.map.channel),aoMapUv:W&&E(P.aoMap.channel),lightMapUv:Zt&&E(P.lightMap.channel),bumpMapUv:ht&&E(P.bumpMap.channel),normalMapUv:ct&&E(P.normalMap.channel),displacementMapUv:Ze&&E(P.displacementMap.channel),emissiveMapUv:Nt&&E(P.emissiveMap.channel),metalnessMapUv:Ye&&E(P.metalnessMap.channel),roughnessMapUv:D&&E(P.roughnessMap.channel),anisotropyMapUv:Pe&&E(P.anisotropyMap.channel),clearcoatMapUv:Ie&&E(P.clearcoatMap.channel),clearcoatNormalMapUv:at&&E(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&E(P.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&E(P.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&E(P.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&E(P.sheenColorMap.channel),sheenRoughnessMapUv:je&&E(P.sheenRoughnessMap.channel),specularMapUv:ut&&E(P.specularMap.channel),specularColorMapUv:nt&&E(P.specularColorMap.channel),specularIntensityMapUv:St&&E(P.specularIntensityMap.channel),transmissionMapUv:G&&E(P.transmissionMap.channel),thicknessMapUv:ue&&E(P.thicknessMap.channel),alphaMapUv:re&&E(P.alphaMap.channel),vertexTangents:!!fe.attributes.tangent&&(ct||T),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!fe.attributes.uv&&(Rt||re),fog:!!de,useFog:P.fog===!0,fogExp2:!!de&&de.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:De,skinning:J.isSkinnedMesh===!0,morphTargets:fe.morphAttributes.position!==void 0,morphNormals:fe.morphAttributes.normal!==void 0,morphColors:fe.morphAttributes.color!==void 0,morphTargetsCount:R,morphTextureStride:Z,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:P.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:lt,decodeVideoTexture:Rt&&P.map.isVideoTexture===!0&&Et.getTransfer(P.map.colorSpace)===Lt,decodeVideoTextureEmissive:Nt&&P.emissiveMap.isVideoTexture===!0&&Et.getTransfer(P.emissiveMap.colorSpace)===Lt,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===Gi,flipSided:P.side===In,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:Ge&&P.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&P.extensions.multiDraw===!0||Ke)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Mt.vertexUv1s=g.has(1),Mt.vertexUv2s=g.has(2),Mt.vertexUv3s=g.has(3),g.clear(),Mt}function m(P){const A=[];if(P.shaderID?A.push(P.shaderID):(A.push(P.customVertexShaderID),A.push(P.customFragmentShaderID)),P.defines!==void 0)for(const I in P.defines)A.push(I),A.push(P.defines[I]);return P.isRawShaderMaterial===!1&&(F(A,P),L(A,P),A.push(s.outputColorSpace)),A.push(P.customProgramCacheKey),A.join()}function F(P,A){P.push(A.precision),P.push(A.outputColorSpace),P.push(A.envMapMode),P.push(A.envMapCubeUVHeight),P.push(A.mapUv),P.push(A.alphaMapUv),P.push(A.lightMapUv),P.push(A.aoMapUv),P.push(A.bumpMapUv),P.push(A.normalMapUv),P.push(A.displacementMapUv),P.push(A.emissiveMapUv),P.push(A.metalnessMapUv),P.push(A.roughnessMapUv),P.push(A.anisotropyMapUv),P.push(A.clearcoatMapUv),P.push(A.clearcoatNormalMapUv),P.push(A.clearcoatRoughnessMapUv),P.push(A.iridescenceMapUv),P.push(A.iridescenceThicknessMapUv),P.push(A.sheenColorMapUv),P.push(A.sheenRoughnessMapUv),P.push(A.specularMapUv),P.push(A.specularColorMapUv),P.push(A.specularIntensityMapUv),P.push(A.transmissionMapUv),P.push(A.thicknessMapUv),P.push(A.combine),P.push(A.fogExp2),P.push(A.sizeAttenuation),P.push(A.morphTargetsCount),P.push(A.morphAttributeCount),P.push(A.numDirLights),P.push(A.numPointLights),P.push(A.numSpotLights),P.push(A.numSpotLightMaps),P.push(A.numHemiLights),P.push(A.numRectAreaLights),P.push(A.numDirLightShadows),P.push(A.numPointLightShadows),P.push(A.numSpotLightShadows),P.push(A.numSpotLightShadowsWithMaps),P.push(A.numLightProbes),P.push(A.shadowMapType),P.push(A.toneMapping),P.push(A.numClippingPlanes),P.push(A.numClipIntersection),P.push(A.depthPacking)}function L(P,A){f.disableAll(),A.supportsVertexTextures&&f.enable(0),A.instancing&&f.enable(1),A.instancingColor&&f.enable(2),A.instancingMorph&&f.enable(3),A.matcap&&f.enable(4),A.envMap&&f.enable(5),A.normalMapObjectSpace&&f.enable(6),A.normalMapTangentSpace&&f.enable(7),A.clearcoat&&f.enable(8),A.iridescence&&f.enable(9),A.alphaTest&&f.enable(10),A.vertexColors&&f.enable(11),A.vertexAlphas&&f.enable(12),A.vertexUv1s&&f.enable(13),A.vertexUv2s&&f.enable(14),A.vertexUv3s&&f.enable(15),A.vertexTangents&&f.enable(16),A.anisotropy&&f.enable(17),A.alphaHash&&f.enable(18),A.batching&&f.enable(19),A.dispersion&&f.enable(20),A.batchingColor&&f.enable(21),P.push(f.mask),f.disableAll(),A.fog&&f.enable(0),A.useFog&&f.enable(1),A.flatShading&&f.enable(2),A.logarithmicDepthBuffer&&f.enable(3),A.reverseDepthBuffer&&f.enable(4),A.skinning&&f.enable(5),A.morphTargets&&f.enable(6),A.morphNormals&&f.enable(7),A.morphColors&&f.enable(8),A.premultipliedAlpha&&f.enable(9),A.shadowMapEnabled&&f.enable(10),A.doubleSided&&f.enable(11),A.flipSided&&f.enable(12),A.useDepthPacking&&f.enable(13),A.dithering&&f.enable(14),A.transmission&&f.enable(15),A.sheen&&f.enable(16),A.opaque&&f.enable(17),A.pointsUvs&&f.enable(18),A.decodeVideoTexture&&f.enable(19),A.decodeVideoTextureEmissive&&f.enable(20),A.alphaToCoverage&&f.enable(21),P.push(f.mask)}function C(P){const A=b[P.type];let I;if(A){const ie=bi[A];I=a_.clone(ie.uniforms)}else I=P.uniforms;return I}function Q(P,A){let I;for(let ie=0,J=y.length;ie<J;ie++){const de=y[ie];if(de.cacheKey===A){I=de,++I.usedTimes;break}}return I===void 0&&(I=new _M(s,A,P,u),y.push(I)),I}function B(P){if(--P.usedTimes===0){const A=y.indexOf(P);y[A]=y[y.length-1],y.pop(),P.destroy()}}function O(P){p.remove(P)}function j(){p.dispose()}return{getParameters:S,getProgramCacheKey:m,getUniforms:C,acquireProgram:Q,releaseProgram:B,releaseShaderCache:O,programs:y,dispose:j}}function EM(){let s=new WeakMap;function e(d){return s.has(d)}function n(d){let f=s.get(d);return f===void 0&&(f={},s.set(d,f)),f}function r(d){s.delete(d)}function l(d,f,p){s.get(d)[f]=p}function u(){s=new WeakMap}return{has:e,get:n,remove:r,update:l,dispose:u}}function bM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function zm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Vm(){const s=[];let e=0;const n=[],r=[],l=[];function u(){e=0,n.length=0,r.length=0,l.length=0}function d(_,v,M,b,E,S){let m=s[e];return m===void 0?(m={id:_.id,object:_,geometry:v,material:M,groupOrder:b,renderOrder:_.renderOrder,z:E,group:S},s[e]=m):(m.id=_.id,m.object=_,m.geometry=v,m.material=M,m.groupOrder=b,m.renderOrder=_.renderOrder,m.z=E,m.group=S),e++,m}function f(_,v,M,b,E,S){const m=d(_,v,M,b,E,S);M.transmission>0?r.push(m):M.transparent===!0?l.push(m):n.push(m)}function p(_,v,M,b,E,S){const m=d(_,v,M,b,E,S);M.transmission>0?r.unshift(m):M.transparent===!0?l.unshift(m):n.unshift(m)}function g(_,v){n.length>1&&n.sort(_||bM),r.length>1&&r.sort(v||zm),l.length>1&&l.sort(v||zm)}function y(){for(let _=e,v=s.length;_<v;_++){const M=s[_];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:n,transmissive:r,transparent:l,init:u,push:f,unshift:p,finish:y,sort:g}}function TM(){let s=new WeakMap;function e(r,l){const u=s.get(r);let d;return u===void 0?(d=new Vm,s.set(r,[d])):l>=u.length?(d=new Vm,u.push(d)):d=u[l],d}function n(){s=new WeakMap}return{get:e,dispose:n}}function NM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new ne,color:new gt};break;case"SpotLight":n={position:new ne,direction:new ne,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new ne,color:new gt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new ne,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":n={color:new gt,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return s[e.id]=n,n}}}function AM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=n,n}}}let CM=0;function RM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function PM(s){const e=new NM,n=AM(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new ne);const l=new ne,u=new Bt,d=new Bt;function f(g){let y=0,_=0,v=0;for(let P=0;P<9;P++)r.probe[P].set(0,0,0);let M=0,b=0,E=0,S=0,m=0,F=0,L=0,C=0,Q=0,B=0,O=0;g.sort(RM);for(let P=0,A=g.length;P<A;P++){const I=g[P],ie=I.color,J=I.intensity,de=I.distance,fe=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)y+=ie.r*J,_+=ie.g*J,v+=ie.b*J;else if(I.isLightProbe){for(let H=0;H<9;H++)r.probe[H].addScaledVector(I.sh.coefficients[H],J);O++}else if(I.isDirectionalLight){const H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const he=I.shadow,U=n.get(I);U.shadowIntensity=he.intensity,U.shadowBias=he.bias,U.shadowNormalBias=he.normalBias,U.shadowRadius=he.radius,U.shadowMapSize=he.mapSize,r.directionalShadow[M]=U,r.directionalShadowMap[M]=fe,r.directionalShadowMatrix[M]=I.shadow.matrix,F++}r.directional[M]=H,M++}else if(I.isSpotLight){const H=e.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(ie).multiplyScalar(J),H.distance=de,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,r.spot[E]=H;const he=I.shadow;if(I.map&&(r.spotLightMap[Q]=I.map,Q++,he.updateMatrices(I),I.castShadow&&B++),r.spotLightMatrix[E]=he.matrix,I.castShadow){const U=n.get(I);U.shadowIntensity=he.intensity,U.shadowBias=he.bias,U.shadowNormalBias=he.normalBias,U.shadowRadius=he.radius,U.shadowMapSize=he.mapSize,r.spotShadow[E]=U,r.spotShadowMap[E]=fe,C++}E++}else if(I.isRectAreaLight){const H=e.get(I);H.color.copy(ie).multiplyScalar(J),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),r.rectArea[S]=H,S++}else if(I.isPointLight){const H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){const he=I.shadow,U=n.get(I);U.shadowIntensity=he.intensity,U.shadowBias=he.bias,U.shadowNormalBias=he.normalBias,U.shadowRadius=he.radius,U.shadowMapSize=he.mapSize,U.shadowCameraNear=he.camera.near,U.shadowCameraFar=he.camera.far,r.pointShadow[b]=U,r.pointShadowMap[b]=fe,r.pointShadowMatrix[b]=I.shadow.matrix,L++}r.point[b]=H,b++}else if(I.isHemisphereLight){const H=e.get(I);H.skyColor.copy(I.color).multiplyScalar(J),H.groundColor.copy(I.groundColor).multiplyScalar(J),r.hemi[m]=H,m++}}S>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Le.LTC_FLOAT_1,r.rectAreaLTC2=Le.LTC_FLOAT_2):(r.rectAreaLTC1=Le.LTC_HALF_1,r.rectAreaLTC2=Le.LTC_HALF_2)),r.ambient[0]=y,r.ambient[1]=_,r.ambient[2]=v;const j=r.hash;(j.directionalLength!==M||j.pointLength!==b||j.spotLength!==E||j.rectAreaLength!==S||j.hemiLength!==m||j.numDirectionalShadows!==F||j.numPointShadows!==L||j.numSpotShadows!==C||j.numSpotMaps!==Q||j.numLightProbes!==O)&&(r.directional.length=M,r.spot.length=E,r.rectArea.length=S,r.point.length=b,r.hemi.length=m,r.directionalShadow.length=F,r.directionalShadowMap.length=F,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=F,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=C+Q-B,r.spotLightMap.length=Q,r.numSpotLightShadowsWithMaps=B,r.numLightProbes=O,j.directionalLength=M,j.pointLength=b,j.spotLength=E,j.rectAreaLength=S,j.hemiLength=m,j.numDirectionalShadows=F,j.numPointShadows=L,j.numSpotShadows=C,j.numSpotMaps=Q,j.numLightProbes=O,r.version=CM++)}function p(g,y){let _=0,v=0,M=0,b=0,E=0;const S=y.matrixWorldInverse;for(let m=0,F=g.length;m<F;m++){const L=g[m];if(L.isDirectionalLight){const C=r.directional[_];C.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(S),_++}else if(L.isSpotLight){const C=r.spot[M];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(S),C.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(S),M++}else if(L.isRectAreaLight){const C=r.rectArea[b];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(S),d.identity(),u.copy(L.matrixWorld),u.premultiply(S),d.extractRotation(u),C.halfWidth.set(L.width*.5,0,0),C.halfHeight.set(0,L.height*.5,0),C.halfWidth.applyMatrix4(d),C.halfHeight.applyMatrix4(d),b++}else if(L.isPointLight){const C=r.point[v];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(S),v++}else if(L.isHemisphereLight){const C=r.hemi[E];C.direction.setFromMatrixPosition(L.matrixWorld),C.direction.transformDirection(S),E++}}}return{setup:f,setupView:p,state:r}}function Hm(s){const e=new PM(s),n=[],r=[];function l(y){g.camera=y,n.length=0,r.length=0}function u(y){n.push(y)}function d(y){r.push(y)}function f(){e.setup(n)}function p(y){e.setupView(n,y)}const g={lightsArray:n,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:f,setupLightsView:p,pushLight:u,pushShadow:d}}function DM(s){let e=new WeakMap;function n(l,u=0){const d=e.get(l);let f;return d===void 0?(f=new Hm(s),e.set(l,[f])):u>=d.length?(f=new Hm(s),d.push(f)):f=d[u],f}function r(){e=new WeakMap}return{get:n,dispose:r}}class LM extends ea{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Cv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class IM extends ea{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const FM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function kM(s,e,n){let r=new ch;const l=new Ct,u=new Ct,d=new qt,f=new LM({depthPacking:Rv}),p=new IM,g={},y=n.maxTextureSize,_={[Tr]:In,[In]:Tr,[Gi]:Gi},v=new Nr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:FM,fragmentShader:UM}),M=v.clone();M.defines.HORIZONTAL_PASS=1;const b=new vi;b.setAttribute("position",new Ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new xi(b,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hx;let m=this.type;this.render=function(B,O,j){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||B.length===0)return;const P=s.getRenderTarget(),A=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),ie=s.state;ie.setBlending(wr),ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);const J=m!==Hi&&this.type===Hi,de=m===Hi&&this.type!==Hi;for(let fe=0,H=B.length;fe<H;fe++){const he=B[fe],U=he.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;l.copy(U.mapSize);const ce=U.getFrameExtents();if(l.multiply(ce),u.copy(U.mapSize),(l.x>y||l.y>y)&&(l.x>y&&(u.x=Math.floor(y/ce.x),l.x=u.x*ce.x,U.mapSize.x=u.x),l.y>y&&(u.y=Math.floor(y/ce.y),l.y=u.y*ce.y,U.mapSize.y=u.y)),U.map===null||J===!0||de===!0){const R=this.type!==Hi?{minFilter:gi,magFilter:gi}:{};U.map!==null&&U.map.dispose(),U.map=new ns(l.x,l.y,R),U.map.texture.name=he.name+".shadowMap",U.camera.updateProjectionMatrix()}s.setRenderTarget(U.map),s.clear();const oe=U.getViewportCount();for(let R=0;R<oe;R++){const Z=U.getViewport(R);d.set(u.x*Z.x,u.y*Z.y,u.x*Z.z,u.y*Z.w),ie.viewport(d),U.updateMatrices(he,R),r=U.getFrustum(),C(O,j,U.camera,he,this.type)}U.isPointLightShadow!==!0&&this.type===Hi&&F(U,j),U.needsUpdate=!1}m=this.type,S.needsUpdate=!1,s.setRenderTarget(P,A,I)};function F(B,O){const j=e.update(E);v.defines.VSM_SAMPLES!==B.blurSamples&&(v.defines.VSM_SAMPLES=B.blurSamples,M.defines.VSM_SAMPLES=B.blurSamples,v.needsUpdate=!0,M.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new ns(l.x,l.y)),v.uniforms.shadow_pass.value=B.map.texture,v.uniforms.resolution.value=B.mapSize,v.uniforms.radius.value=B.radius,s.setRenderTarget(B.mapPass),s.clear(),s.renderBufferDirect(O,null,j,v,E,null),M.uniforms.shadow_pass.value=B.mapPass.texture,M.uniforms.resolution.value=B.mapSize,M.uniforms.radius.value=B.radius,s.setRenderTarget(B.map),s.clear(),s.renderBufferDirect(O,null,j,M,E,null)}function L(B,O,j,P){let A=null;const I=j.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(I!==void 0)A=I;else if(A=j.isPointLight===!0?p:f,s.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const ie=A.uuid,J=O.uuid;let de=g[ie];de===void 0&&(de={},g[ie]=de);let fe=de[J];fe===void 0&&(fe=A.clone(),de[J]=fe,O.addEventListener("dispose",Q)),A=fe}if(A.visible=O.visible,A.wireframe=O.wireframe,P===Hi?A.side=O.shadowSide!==null?O.shadowSide:O.side:A.side=O.shadowSide!==null?O.shadowSide:_[O.side],A.alphaMap=O.alphaMap,A.alphaTest=O.alphaTest,A.map=O.map,A.clipShadows=O.clipShadows,A.clippingPlanes=O.clippingPlanes,A.clipIntersection=O.clipIntersection,A.displacementMap=O.displacementMap,A.displacementScale=O.displacementScale,A.displacementBias=O.displacementBias,A.wireframeLinewidth=O.wireframeLinewidth,A.linewidth=O.linewidth,j.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const ie=s.properties.get(A);ie.light=j}return A}function C(B,O,j,P,A){if(B.visible===!1)return;if(B.layers.test(O.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&A===Hi)&&(!B.frustumCulled||r.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,B.matrixWorld);const J=e.update(B),de=B.material;if(Array.isArray(de)){const fe=J.groups;for(let H=0,he=fe.length;H<he;H++){const U=fe[H],ce=de[U.materialIndex];if(ce&&ce.visible){const oe=L(B,ce,P,A);B.onBeforeShadow(s,B,O,j,J,oe,U),s.renderBufferDirect(j,null,J,oe,B,U),B.onAfterShadow(s,B,O,j,J,oe,U)}}}else if(de.visible){const fe=L(B,de,P,A);B.onBeforeShadow(s,B,O,j,J,fe,null),s.renderBufferDirect(j,null,J,fe,B,null),B.onAfterShadow(s,B,O,j,J,fe,null)}}const ie=B.children;for(let J=0,de=ie.length;J<de;J++)C(ie[J],O,j,P,A)}function Q(B){B.target.removeEventListener("dispose",Q);for(const j in g){const P=g[j],A=B.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}const jM={[ud]:dd,[hd]:md,[fd]:xd,[Xs]:pd,[dd]:ud,[md]:hd,[xd]:fd,[pd]:Xs};function OM(s,e){function n(){let G=!1;const ue=new qt;let Y=null;const re=new qt(0,0,0,0);return{setMask:function(ge){Y!==ge&&!G&&(s.colorMask(ge,ge,ge,ge),Y=ge)},setLocked:function(ge){G=ge},setClear:function(ge,Te,Ge,lt,Mt){Mt===!0&&(ge*=lt,Te*=lt,Ge*=lt),ue.set(ge,Te,Ge,lt),re.equals(ue)===!1&&(s.clearColor(ge,Te,Ge,lt),re.copy(ue))},reset:function(){G=!1,Y=null,re.set(-1,0,0,0)}}}function r(){let G=!1,ue=!1,Y=null,re=null,ge=null;return{setReversed:function(Te){if(ue!==Te){const Ge=e.get("EXT_clip_control");ue?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);const lt=ge;ge=null,this.setClear(lt)}ue=Te},getReversed:function(){return ue},setTest:function(Te){Te?_e(s.DEPTH_TEST):De(s.DEPTH_TEST)},setMask:function(Te){Y!==Te&&!G&&(s.depthMask(Te),Y=Te)},setFunc:function(Te){if(ue&&(Te=jM[Te]),re!==Te){switch(Te){case ud:s.depthFunc(s.NEVER);break;case dd:s.depthFunc(s.ALWAYS);break;case hd:s.depthFunc(s.LESS);break;case Xs:s.depthFunc(s.LEQUAL);break;case fd:s.depthFunc(s.EQUAL);break;case pd:s.depthFunc(s.GEQUAL);break;case md:s.depthFunc(s.GREATER);break;case xd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}re=Te}},setLocked:function(Te){G=Te},setClear:function(Te){ge!==Te&&(ue&&(Te=1-Te),s.clearDepth(Te),ge=Te)},reset:function(){G=!1,Y=null,re=null,ge=null,ue=!1}}}function l(){let G=!1,ue=null,Y=null,re=null,ge=null,Te=null,Ge=null,lt=null,Mt=null;return{setTest:function(it){G||(it?_e(s.STENCIL_TEST):De(s.STENCIL_TEST))},setMask:function(it){ue!==it&&!G&&(s.stencilMask(it),ue=it)},setFunc:function(it,jt,Ht){(Y!==it||re!==jt||ge!==Ht)&&(s.stencilFunc(it,jt,Ht),Y=it,re=jt,ge=Ht)},setOp:function(it,jt,Ht){(Te!==it||Ge!==jt||lt!==Ht)&&(s.stencilOp(it,jt,Ht),Te=it,Ge=jt,lt=Ht)},setLocked:function(it){G=it},setClear:function(it){Mt!==it&&(s.clearStencil(it),Mt=it)},reset:function(){G=!1,ue=null,Y=null,re=null,ge=null,Te=null,Ge=null,lt=null,Mt=null}}}const u=new n,d=new r,f=new l,p=new WeakMap,g=new WeakMap;let y={},_={},v=new WeakMap,M=[],b=null,E=!1,S=null,m=null,F=null,L=null,C=null,Q=null,B=null,O=new gt(0,0,0),j=0,P=!1,A=null,I=null,ie=null,J=null,de=null;const fe=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,he=0;const U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(U)[1]),H=he>=1):U.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),H=he>=2);let ce=null,oe={};const R=s.getParameter(s.SCISSOR_BOX),Z=s.getParameter(s.VIEWPORT),Ae=new qt().fromArray(R),$=new qt().fromArray(Z);function pe(G,ue,Y,re){const ge=new Uint8Array(4),Te=s.createTexture();s.bindTexture(G,Te),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ge=0;Ge<Y;Ge++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(ue,0,s.RGBA,1,1,re,0,s.RGBA,s.UNSIGNED_BYTE,ge):s.texImage2D(ue+Ge,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ge);return Te}const Ee={};Ee[s.TEXTURE_2D]=pe(s.TEXTURE_2D,s.TEXTURE_2D,1),Ee[s.TEXTURE_CUBE_MAP]=pe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[s.TEXTURE_2D_ARRAY]=pe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ee[s.TEXTURE_3D]=pe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),f.setClear(0),_e(s.DEPTH_TEST),d.setFunc(Xs),ht(!1),ct(qp),_e(s.CULL_FACE),W(wr);function _e(G){y[G]!==!0&&(s.enable(G),y[G]=!0)}function De(G){y[G]!==!1&&(s.disable(G),y[G]=!1)}function Fe(G,ue){return _[G]!==ue?(s.bindFramebuffer(G,ue),_[G]=ue,G===s.DRAW_FRAMEBUFFER&&(_[s.FRAMEBUFFER]=ue),G===s.FRAMEBUFFER&&(_[s.DRAW_FRAMEBUFFER]=ue),!0):!1}function Ke(G,ue){let Y=M,re=!1;if(G){Y=v.get(ue),Y===void 0&&(Y=[],v.set(ue,Y));const ge=G.textures;if(Y.length!==ge.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let Te=0,Ge=ge.length;Te<Ge;Te++)Y[Te]=s.COLOR_ATTACHMENT0+Te;Y.length=ge.length,re=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,re=!0);re&&s.drawBuffers(Y)}function Rt(G){return b!==G?(s.useProgram(G),b=G,!0):!1}const mt={[Kr]:s.FUNC_ADD,[nv]:s.FUNC_SUBTRACT,[iv]:s.FUNC_REVERSE_SUBTRACT};mt[rv]=s.MIN,mt[sv]=s.MAX;const Pt={[av]:s.ZERO,[ov]:s.ONE,[lv]:s.SRC_COLOR,[ld]:s.SRC_ALPHA,[pv]:s.SRC_ALPHA_SATURATE,[hv]:s.DST_COLOR,[uv]:s.DST_ALPHA,[cv]:s.ONE_MINUS_SRC_COLOR,[cd]:s.ONE_MINUS_SRC_ALPHA,[fv]:s.ONE_MINUS_DST_COLOR,[dv]:s.ONE_MINUS_DST_ALPHA,[mv]:s.CONSTANT_COLOR,[xv]:s.ONE_MINUS_CONSTANT_COLOR,[gv]:s.CONSTANT_ALPHA,[vv]:s.ONE_MINUS_CONSTANT_ALPHA};function W(G,ue,Y,re,ge,Te,Ge,lt,Mt,it){if(G===wr){E===!0&&(De(s.BLEND),E=!1);return}if(E===!1&&(_e(s.BLEND),E=!0),G!==tv){if(G!==S||it!==P){if((m!==Kr||C!==Kr)&&(s.blendEquation(s.FUNC_ADD),m=Kr,C=Kr),it)switch(G){case Vs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yp:s.blendFunc(s.ONE,s.ONE);break;case $p:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kp:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Vs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yp:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case $p:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kp:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}F=null,L=null,Q=null,B=null,O.set(0,0,0),j=0,S=G,P=it}return}ge=ge||ue,Te=Te||Y,Ge=Ge||re,(ue!==m||ge!==C)&&(s.blendEquationSeparate(mt[ue],mt[ge]),m=ue,C=ge),(Y!==F||re!==L||Te!==Q||Ge!==B)&&(s.blendFuncSeparate(Pt[Y],Pt[re],Pt[Te],Pt[Ge]),F=Y,L=re,Q=Te,B=Ge),(lt.equals(O)===!1||Mt!==j)&&(s.blendColor(lt.r,lt.g,lt.b,Mt),O.copy(lt),j=Mt),S=G,P=!1}function Zt(G,ue){G.side===Gi?De(s.CULL_FACE):_e(s.CULL_FACE);let Y=G.side===In;ue&&(Y=!Y),ht(Y),G.blending===Vs&&G.transparent===!1?W(wr):W(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),d.setFunc(G.depthFunc),d.setTest(G.depthTest),d.setMask(G.depthWrite),u.setMask(G.colorWrite);const re=G.stencilWrite;f.setTest(re),re&&(f.setMask(G.stencilWriteMask),f.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),f.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Nt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):De(s.SAMPLE_ALPHA_TO_COVERAGE)}function ht(G){A!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),A=G)}function ct(G){G!==Q0?(_e(s.CULL_FACE),G!==I&&(G===qp?s.cullFace(s.BACK):G===J0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):De(s.CULL_FACE),I=G}function Ze(G){G!==ie&&(H&&s.lineWidth(G),ie=G)}function Nt(G,ue,Y){G?(_e(s.POLYGON_OFFSET_FILL),(J!==ue||de!==Y)&&(s.polygonOffset(ue,Y),J=ue,de=Y)):De(s.POLYGON_OFFSET_FILL)}function Ye(G){G?_e(s.SCISSOR_TEST):De(s.SCISSOR_TEST)}function D(G){G===void 0&&(G=s.TEXTURE0+fe-1),ce!==G&&(s.activeTexture(G),ce=G)}function T(G,ue,Y){Y===void 0&&(ce===null?Y=s.TEXTURE0+fe-1:Y=ce);let re=oe[Y];re===void 0&&(re={type:void 0,texture:void 0},oe[Y]=re),(re.type!==G||re.texture!==ue)&&(ce!==Y&&(s.activeTexture(Y),ce=Y),s.bindTexture(G,ue||Ee[G]),re.type=G,re.texture=ue)}function te(){const G=oe[ce];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function xe(){try{s.compressedTexImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{s.compressedTexImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function me(){try{s.texSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ze(){try{s.texSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ie(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function at(){try{s.texStorage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function we(){try{s.texStorage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ke(){try{s.texImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Qe(){try{s.texImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function tt(G){Ae.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),Ae.copy(G))}function je(G){$.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),$.copy(G))}function ut(G,ue){let Y=g.get(ue);Y===void 0&&(Y=new WeakMap,g.set(ue,Y));let re=Y.get(G);re===void 0&&(re=s.getUniformBlockIndex(ue,G.name),Y.set(G,re))}function nt(G,ue){const re=g.get(ue).get(G);p.get(ue)!==re&&(s.uniformBlockBinding(ue,re,G.__bindingPointIndex),p.set(ue,re))}function St(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),d.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),y={},ce=null,oe={},_={},v=new WeakMap,M=[],b=null,E=!1,S=null,m=null,F=null,L=null,C=null,Q=null,B=null,O=new gt(0,0,0),j=0,P=!1,A=null,I=null,ie=null,J=null,de=null,Ae.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),u.reset(),d.reset(),f.reset()}return{buffers:{color:u,depth:d,stencil:f},enable:_e,disable:De,bindFramebuffer:Fe,drawBuffers:Ke,useProgram:Rt,setBlending:W,setMaterial:Zt,setFlipSided:ht,setCullFace:ct,setLineWidth:Ze,setPolygonOffset:Nt,setScissorTest:Ye,activeTexture:D,bindTexture:T,unbindTexture:te,compressedTexImage2D:xe,compressedTexImage3D:ve,texImage2D:ke,texImage3D:Qe,updateUBOMapping:ut,uniformBlockBinding:nt,texStorage2D:at,texStorage3D:we,texSubImage2D:me,texSubImage3D:ze,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Ie,scissor:tt,viewport:je,reset:St}}function Gm(s,e,n,r){const l=BM(r);switch(n){case vx:return s*e;case yx:return s*e;case Sx:return s*e*2;case Mx:return s*e/l.components*l.byteLength;case rh:return s*e/l.components*l.byteLength;case wx:return s*e*2/l.components*l.byteLength;case sh:return s*e*2/l.components*l.byteLength;case _x:return s*e*3/l.components*l.byteLength;case mi:return s*e*4/l.components*l.byteLength;case ah:return s*e*4/l.components*l.byteLength;case Al:case Cl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Rl:case Pl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Md:case Ed:return Math.max(s,16)*Math.max(e,8)/4;case Sd:case wd:return Math.max(s,8)*Math.max(e,8)/2;case bd:case Td:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Nd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ad:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Cd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Rd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Pd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Dd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ld:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Id:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Fd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ud:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case kd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case jd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Od:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Bd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case zd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Dl:case Vd:case Hd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ex:case Gd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Wd:case Xd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function BM(s){switch(s){case Yi:case mx:return{byteLength:1,components:1};case Ha:case xx:case Wa:return{byteLength:2,components:1};case nh:case ih:return{byteLength:2,components:4};case ts:case th:case Wi:return{byteLength:4,components:1};case gx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function zM(s,e,n,r,l,u,d){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Ct,y=new WeakMap;let _;const v=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(D,T){return M?new OffscreenCanvas(D,T):Ul("canvas")}function E(D,T,te){let xe=1;const ve=Ye(D);if((ve.width>te||ve.height>te)&&(xe=te/Math.max(ve.width,ve.height)),xe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const me=Math.floor(xe*ve.width),ze=Math.floor(xe*ve.height);_===void 0&&(_=b(me,ze));const Pe=T?b(me,ze):_;return Pe.width=me,Pe.height=ze,Pe.getContext("2d").drawImage(D,0,0,me,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+me+"x"+ze+")."),Pe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),D;return D}function S(D){return D.generateMipmaps}function m(D){s.generateMipmap(D)}function F(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function L(D,T,te,xe,ve=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let me=T;if(T===s.RED&&(te===s.FLOAT&&(me=s.R32F),te===s.HALF_FLOAT&&(me=s.R16F),te===s.UNSIGNED_BYTE&&(me=s.R8)),T===s.RED_INTEGER&&(te===s.UNSIGNED_BYTE&&(me=s.R8UI),te===s.UNSIGNED_SHORT&&(me=s.R16UI),te===s.UNSIGNED_INT&&(me=s.R32UI),te===s.BYTE&&(me=s.R8I),te===s.SHORT&&(me=s.R16I),te===s.INT&&(me=s.R32I)),T===s.RG&&(te===s.FLOAT&&(me=s.RG32F),te===s.HALF_FLOAT&&(me=s.RG16F),te===s.UNSIGNED_BYTE&&(me=s.RG8)),T===s.RG_INTEGER&&(te===s.UNSIGNED_BYTE&&(me=s.RG8UI),te===s.UNSIGNED_SHORT&&(me=s.RG16UI),te===s.UNSIGNED_INT&&(me=s.RG32UI),te===s.BYTE&&(me=s.RG8I),te===s.SHORT&&(me=s.RG16I),te===s.INT&&(me=s.RG32I)),T===s.RGB_INTEGER&&(te===s.UNSIGNED_BYTE&&(me=s.RGB8UI),te===s.UNSIGNED_SHORT&&(me=s.RGB16UI),te===s.UNSIGNED_INT&&(me=s.RGB32UI),te===s.BYTE&&(me=s.RGB8I),te===s.SHORT&&(me=s.RGB16I),te===s.INT&&(me=s.RGB32I)),T===s.RGBA_INTEGER&&(te===s.UNSIGNED_BYTE&&(me=s.RGBA8UI),te===s.UNSIGNED_SHORT&&(me=s.RGBA16UI),te===s.UNSIGNED_INT&&(me=s.RGBA32UI),te===s.BYTE&&(me=s.RGBA8I),te===s.SHORT&&(me=s.RGBA16I),te===s.INT&&(me=s.RGBA32I)),T===s.RGB&&te===s.UNSIGNED_INT_5_9_9_9_REV&&(me=s.RGB9_E5),T===s.RGBA){const ze=ve?Bl:Et.getTransfer(xe);te===s.FLOAT&&(me=s.RGBA32F),te===s.HALF_FLOAT&&(me=s.RGBA16F),te===s.UNSIGNED_BYTE&&(me=ze===Lt?s.SRGB8_ALPHA8:s.RGBA8),te===s.UNSIGNED_SHORT_4_4_4_4&&(me=s.RGBA4),te===s.UNSIGNED_SHORT_5_5_5_1&&(me=s.RGB5_A1)}return(me===s.R16F||me===s.R32F||me===s.RG16F||me===s.RG32F||me===s.RGBA16F||me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function C(D,T){let te;return D?T===null||T===ts||T===$s?te=s.DEPTH24_STENCIL8:T===Wi?te=s.DEPTH32F_STENCIL8:T===Ha&&(te=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ts||T===$s?te=s.DEPTH_COMPONENT24:T===Wi?te=s.DEPTH_COMPONENT32F:T===Ha&&(te=s.DEPTH_COMPONENT16),te}function Q(D,T){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==gi&&D.minFilter!==Ti?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function B(D){const T=D.target;T.removeEventListener("dispose",B),j(T),T.isVideoTexture&&y.delete(T)}function O(D){const T=D.target;T.removeEventListener("dispose",O),A(T)}function j(D){const T=r.get(D);if(T.__webglInit===void 0)return;const te=D.source,xe=v.get(te);if(xe){const ve=xe[T.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&P(D),Object.keys(xe).length===0&&v.delete(te)}r.remove(D)}function P(D){const T=r.get(D);s.deleteTexture(T.__webglTexture);const te=D.source,xe=v.get(te);delete xe[T.__cacheKey],d.memory.textures--}function A(D){const T=r.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),r.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(T.__webglFramebuffer[xe]))for(let ve=0;ve<T.__webglFramebuffer[xe].length;ve++)s.deleteFramebuffer(T.__webglFramebuffer[xe][ve]);else s.deleteFramebuffer(T.__webglFramebuffer[xe]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[xe])}else{if(Array.isArray(T.__webglFramebuffer))for(let xe=0;xe<T.__webglFramebuffer.length;xe++)s.deleteFramebuffer(T.__webglFramebuffer[xe]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let xe=0;xe<T.__webglColorRenderbuffer.length;xe++)T.__webglColorRenderbuffer[xe]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[xe]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const te=D.textures;for(let xe=0,ve=te.length;xe<ve;xe++){const me=r.get(te[xe]);me.__webglTexture&&(s.deleteTexture(me.__webglTexture),d.memory.textures--),r.remove(te[xe])}r.remove(D)}let I=0;function ie(){I=0}function J(){const D=I;return D>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+l.maxTextures),I+=1,D}function de(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function fe(D,T){const te=r.get(D);if(D.isVideoTexture&&Ze(D),D.isRenderTargetTexture===!1&&D.version>0&&te.__version!==D.version){const xe=D.image;if(xe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(te,D,T);return}}n.bindTexture(s.TEXTURE_2D,te.__webglTexture,s.TEXTURE0+T)}function H(D,T){const te=r.get(D);if(D.version>0&&te.__version!==D.version){$(te,D,T);return}n.bindTexture(s.TEXTURE_2D_ARRAY,te.__webglTexture,s.TEXTURE0+T)}function he(D,T){const te=r.get(D);if(D.version>0&&te.__version!==D.version){$(te,D,T);return}n.bindTexture(s.TEXTURE_3D,te.__webglTexture,s.TEXTURE0+T)}function U(D,T){const te=r.get(D);if(D.version>0&&te.__version!==D.version){pe(te,D,T);return}n.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture,s.TEXTURE0+T)}const ce={[_d]:s.REPEAT,[Qr]:s.CLAMP_TO_EDGE,[yd]:s.MIRRORED_REPEAT},oe={[gi]:s.NEAREST,[Av]:s.NEAREST_MIPMAP_NEAREST,[il]:s.NEAREST_MIPMAP_LINEAR,[Ti]:s.LINEAR,[Nu]:s.LINEAR_MIPMAP_NEAREST,[Jr]:s.LINEAR_MIPMAP_LINEAR},R={[Dv]:s.NEVER,[jv]:s.ALWAYS,[Lv]:s.LESS,[Tx]:s.LEQUAL,[Iv]:s.EQUAL,[kv]:s.GEQUAL,[Fv]:s.GREATER,[Uv]:s.NOTEQUAL};function Z(D,T){if(T.type===Wi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ti||T.magFilter===Nu||T.magFilter===il||T.magFilter===Jr||T.minFilter===Ti||T.minFilter===Nu||T.minFilter===il||T.minFilter===Jr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,ce[T.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,ce[T.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,ce[T.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,oe[T.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,oe[T.minFilter]),T.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,R[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===gi||T.minFilter!==il&&T.minFilter!==Jr||T.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function Ae(D,T){let te=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",B));const xe=T.source;let ve=v.get(xe);ve===void 0&&(ve={},v.set(xe,ve));const me=de(T);if(me!==D.__cacheKey){ve[me]===void 0&&(ve[me]={texture:s.createTexture(),usedTimes:0},d.memory.textures++,te=!0),ve[me].usedTimes++;const ze=ve[D.__cacheKey];ze!==void 0&&(ve[D.__cacheKey].usedTimes--,ze.usedTimes===0&&P(T)),D.__cacheKey=me,D.__webglTexture=ve[me].texture}return te}function $(D,T,te){let xe=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(xe=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(xe=s.TEXTURE_3D);const ve=Ae(D,T),me=T.source;n.bindTexture(xe,D.__webglTexture,s.TEXTURE0+te);const ze=r.get(me);if(me.version!==ze.__version||ve===!0){n.activeTexture(s.TEXTURE0+te);const Pe=Et.getPrimaries(Et.workingColorSpace),Ie=T.colorSpace===Mr?null:Et.getPrimaries(T.colorSpace),at=T.colorSpace===Mr||Pe===Ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let we=E(T.image,!1,l.maxTextureSize);we=Nt(T,we);const ke=u.convert(T.format,T.colorSpace),Qe=u.convert(T.type);let tt=L(T.internalFormat,ke,Qe,T.colorSpace,T.isVideoTexture);Z(xe,T);let je;const ut=T.mipmaps,nt=T.isVideoTexture!==!0,St=ze.__version===void 0||ve===!0,G=me.dataReady,ue=Q(T,we);if(T.isDepthTexture)tt=C(T.format===Ks,T.type),St&&(nt?n.texStorage2D(s.TEXTURE_2D,1,tt,we.width,we.height):n.texImage2D(s.TEXTURE_2D,0,tt,we.width,we.height,0,ke,Qe,null));else if(T.isDataTexture)if(ut.length>0){nt&&St&&n.texStorage2D(s.TEXTURE_2D,ue,tt,ut[0].width,ut[0].height);for(let Y=0,re=ut.length;Y<re;Y++)je=ut[Y],nt?G&&n.texSubImage2D(s.TEXTURE_2D,Y,0,0,je.width,je.height,ke,Qe,je.data):n.texImage2D(s.TEXTURE_2D,Y,tt,je.width,je.height,0,ke,Qe,je.data);T.generateMipmaps=!1}else nt?(St&&n.texStorage2D(s.TEXTURE_2D,ue,tt,we.width,we.height),G&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,we.width,we.height,ke,Qe,we.data)):n.texImage2D(s.TEXTURE_2D,0,tt,we.width,we.height,0,ke,Qe,we.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){nt&&St&&n.texStorage3D(s.TEXTURE_2D_ARRAY,ue,tt,ut[0].width,ut[0].height,we.depth);for(let Y=0,re=ut.length;Y<re;Y++)if(je=ut[Y],T.format!==mi)if(ke!==null)if(nt){if(G)if(T.layerUpdates.size>0){const ge=Gm(je.width,je.height,T.format,T.type);for(const Te of T.layerUpdates){const Ge=je.data.subarray(Te*ge/je.data.BYTES_PER_ELEMENT,(Te+1)*ge/je.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,Te,je.width,je.height,1,ke,Ge)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,je.width,je.height,we.depth,ke,je.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,tt,je.width,je.height,we.depth,0,je.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?G&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,je.width,je.height,we.depth,ke,Qe,je.data):n.texImage3D(s.TEXTURE_2D_ARRAY,Y,tt,je.width,je.height,we.depth,0,ke,Qe,je.data)}else{nt&&St&&n.texStorage2D(s.TEXTURE_2D,ue,tt,ut[0].width,ut[0].height);for(let Y=0,re=ut.length;Y<re;Y++)je=ut[Y],T.format!==mi?ke!==null?nt?G&&n.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,je.width,je.height,ke,je.data):n.compressedTexImage2D(s.TEXTURE_2D,Y,tt,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?G&&n.texSubImage2D(s.TEXTURE_2D,Y,0,0,je.width,je.height,ke,Qe,je.data):n.texImage2D(s.TEXTURE_2D,Y,tt,je.width,je.height,0,ke,Qe,je.data)}else if(T.isDataArrayTexture)if(nt){if(St&&n.texStorage3D(s.TEXTURE_2D_ARRAY,ue,tt,we.width,we.height,we.depth),G)if(T.layerUpdates.size>0){const Y=Gm(we.width,we.height,T.format,T.type);for(const re of T.layerUpdates){const ge=we.data.subarray(re*Y/we.data.BYTES_PER_ELEMENT,(re+1)*Y/we.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,re,we.width,we.height,1,ke,Qe,ge)}T.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,ke,Qe,we.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,tt,we.width,we.height,we.depth,0,ke,Qe,we.data);else if(T.isData3DTexture)nt?(St&&n.texStorage3D(s.TEXTURE_3D,ue,tt,we.width,we.height,we.depth),G&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,ke,Qe,we.data)):n.texImage3D(s.TEXTURE_3D,0,tt,we.width,we.height,we.depth,0,ke,Qe,we.data);else if(T.isFramebufferTexture){if(St)if(nt)n.texStorage2D(s.TEXTURE_2D,ue,tt,we.width,we.height);else{let Y=we.width,re=we.height;for(let ge=0;ge<ue;ge++)n.texImage2D(s.TEXTURE_2D,ge,tt,Y,re,0,ke,Qe,null),Y>>=1,re>>=1}}else if(ut.length>0){if(nt&&St){const Y=Ye(ut[0]);n.texStorage2D(s.TEXTURE_2D,ue,tt,Y.width,Y.height)}for(let Y=0,re=ut.length;Y<re;Y++)je=ut[Y],nt?G&&n.texSubImage2D(s.TEXTURE_2D,Y,0,0,ke,Qe,je):n.texImage2D(s.TEXTURE_2D,Y,tt,ke,Qe,je);T.generateMipmaps=!1}else if(nt){if(St){const Y=Ye(we);n.texStorage2D(s.TEXTURE_2D,ue,tt,Y.width,Y.height)}G&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,ke,Qe,we)}else n.texImage2D(s.TEXTURE_2D,0,tt,ke,Qe,we);S(T)&&m(xe),ze.__version=me.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function pe(D,T,te){if(T.image.length!==6)return;const xe=Ae(D,T),ve=T.source;n.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+te);const me=r.get(ve);if(ve.version!==me.__version||xe===!0){n.activeTexture(s.TEXTURE0+te);const ze=Et.getPrimaries(Et.workingColorSpace),Pe=T.colorSpace===Mr?null:Et.getPrimaries(T.colorSpace),Ie=T.colorSpace===Mr||ze===Pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const at=T.isCompressedTexture||T.image[0].isCompressedTexture,we=T.image[0]&&T.image[0].isDataTexture,ke=[];for(let re=0;re<6;re++)!at&&!we?ke[re]=E(T.image[re],!0,l.maxCubemapSize):ke[re]=we?T.image[re].image:T.image[re],ke[re]=Nt(T,ke[re]);const Qe=ke[0],tt=u.convert(T.format,T.colorSpace),je=u.convert(T.type),ut=L(T.internalFormat,tt,je,T.colorSpace),nt=T.isVideoTexture!==!0,St=me.__version===void 0||xe===!0,G=ve.dataReady;let ue=Q(T,Qe);Z(s.TEXTURE_CUBE_MAP,T);let Y;if(at){nt&&St&&n.texStorage2D(s.TEXTURE_CUBE_MAP,ue,ut,Qe.width,Qe.height);for(let re=0;re<6;re++){Y=ke[re].mipmaps;for(let ge=0;ge<Y.length;ge++){const Te=Y[ge];T.format!==mi?tt!==null?nt?G&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ge,0,0,Te.width,Te.height,tt,Te.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ge,ut,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?G&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ge,0,0,Te.width,Te.height,tt,je,Te.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ge,ut,Te.width,Te.height,0,tt,je,Te.data)}}}else{if(Y=T.mipmaps,nt&&St){Y.length>0&&ue++;const re=Ye(ke[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,ue,ut,re.width,re.height)}for(let re=0;re<6;re++)if(we){nt?G&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ke[re].width,ke[re].height,tt,je,ke[re].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ut,ke[re].width,ke[re].height,0,tt,je,ke[re].data);for(let ge=0;ge<Y.length;ge++){const Ge=Y[ge].image[re].image;nt?G&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ge+1,0,0,Ge.width,Ge.height,tt,je,Ge.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ge+1,ut,Ge.width,Ge.height,0,tt,je,Ge.data)}}else{nt?G&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,tt,je,ke[re]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ut,tt,je,ke[re]);for(let ge=0;ge<Y.length;ge++){const Te=Y[ge];nt?G&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ge+1,0,0,tt,je,Te.image[re]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ge+1,ut,tt,je,Te.image[re])}}}S(T)&&m(s.TEXTURE_CUBE_MAP),me.__version=ve.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Ee(D,T,te,xe,ve,me){const ze=u.convert(te.format,te.colorSpace),Pe=u.convert(te.type),Ie=L(te.internalFormat,ze,Pe,te.colorSpace),at=r.get(T),we=r.get(te);if(we.__renderTarget=T,!at.__hasExternalTextures){const ke=Math.max(1,T.width>>me),Qe=Math.max(1,T.height>>me);ve===s.TEXTURE_3D||ve===s.TEXTURE_2D_ARRAY?n.texImage3D(ve,me,Ie,ke,Qe,T.depth,0,ze,Pe,null):n.texImage2D(ve,me,Ie,ke,Qe,0,ze,Pe,null)}n.bindFramebuffer(s.FRAMEBUFFER,D),ct(T)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,ve,we.__webglTexture,0,ht(T)):(ve===s.TEXTURE_2D||ve>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,xe,ve,we.__webglTexture,me),n.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(D,T,te){if(s.bindRenderbuffer(s.RENDERBUFFER,D),T.depthBuffer){const xe=T.depthTexture,ve=xe&&xe.isDepthTexture?xe.type:null,me=C(T.stencilBuffer,ve),ze=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=ht(T);ct(T)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe,me,T.width,T.height):te?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,me,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,me,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ze,s.RENDERBUFFER,D)}else{const xe=T.textures;for(let ve=0;ve<xe.length;ve++){const me=xe[ve],ze=u.convert(me.format,me.colorSpace),Pe=u.convert(me.type),Ie=L(me.internalFormat,ze,Pe,me.colorSpace),at=ht(T);te&&ct(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,at,Ie,T.width,T.height):ct(T)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,Ie,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ie,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function De(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(s.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xe=r.get(T.depthTexture);xe.__renderTarget=T,(!xe.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),fe(T.depthTexture,0);const ve=xe.__webglTexture,me=ht(T);if(T.depthTexture.format===Hs)ct(T)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ve,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ve,0);else if(T.depthTexture.format===Ks)ct(T)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ve,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function Fe(D){const T=r.get(D),te=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const xe=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),xe){const ve=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,xe.removeEventListener("dispose",ve)};xe.addEventListener("dispose",ve),T.__depthDisposeCallback=ve}T.__boundDepthTexture=xe}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");De(T.__webglFramebuffer,D)}else if(te){T.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(n.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[xe]),T.__webglDepthbuffer[xe]===void 0)T.__webglDepthbuffer[xe]=s.createRenderbuffer(),_e(T.__webglDepthbuffer[xe],D,!1);else{const ve=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer[xe];s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,me)}}else if(n.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),_e(T.__webglDepthbuffer,D,!1);else{const xe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ve),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,ve)}n.bindFramebuffer(s.FRAMEBUFFER,null)}function Ke(D,T,te){const xe=r.get(D);T!==void 0&&Ee(xe.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),te!==void 0&&Fe(D)}function Rt(D){const T=D.texture,te=r.get(D),xe=r.get(T);D.addEventListener("dispose",O);const ve=D.textures,me=D.isWebGLCubeRenderTarget===!0,ze=ve.length>1;if(ze||(xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture()),xe.__version=T.version,d.memory.textures++),me){te.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(T.mipmaps&&T.mipmaps.length>0){te.__webglFramebuffer[Pe]=[];for(let Ie=0;Ie<T.mipmaps.length;Ie++)te.__webglFramebuffer[Pe][Ie]=s.createFramebuffer()}else te.__webglFramebuffer[Pe]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){te.__webglFramebuffer=[];for(let Pe=0;Pe<T.mipmaps.length;Pe++)te.__webglFramebuffer[Pe]=s.createFramebuffer()}else te.__webglFramebuffer=s.createFramebuffer();if(ze)for(let Pe=0,Ie=ve.length;Pe<Ie;Pe++){const at=r.get(ve[Pe]);at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture(),d.memory.textures++)}if(D.samples>0&&ct(D)===!1){te.__webglMultisampledFramebuffer=s.createFramebuffer(),te.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Pe=0;Pe<ve.length;Pe++){const Ie=ve[Pe];te.__webglColorRenderbuffer[Pe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,te.__webglColorRenderbuffer[Pe]);const at=u.convert(Ie.format,Ie.colorSpace),we=u.convert(Ie.type),ke=L(Ie.internalFormat,at,we,Ie.colorSpace,D.isXRRenderTarget===!0),Qe=ht(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Qe,ke,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,te.__webglColorRenderbuffer[Pe])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(te.__webglDepthRenderbuffer=s.createRenderbuffer(),_e(te.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(me){n.bindTexture(s.TEXTURE_CUBE_MAP,xe.__webglTexture),Z(s.TEXTURE_CUBE_MAP,T);for(let Pe=0;Pe<6;Pe++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ie=0;Ie<T.mipmaps.length;Ie++)Ee(te.__webglFramebuffer[Pe][Ie],D,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ie);else Ee(te.__webglFramebuffer[Pe],D,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);S(T)&&m(s.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ze){for(let Pe=0,Ie=ve.length;Pe<Ie;Pe++){const at=ve[Pe],we=r.get(at);n.bindTexture(s.TEXTURE_2D,we.__webglTexture),Z(s.TEXTURE_2D,at),Ee(te.__webglFramebuffer,D,at,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,0),S(at)&&m(s.TEXTURE_2D)}n.unbindTexture()}else{let Pe=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Pe=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(Pe,xe.__webglTexture),Z(Pe,T),T.mipmaps&&T.mipmaps.length>0)for(let Ie=0;Ie<T.mipmaps.length;Ie++)Ee(te.__webglFramebuffer[Ie],D,T,s.COLOR_ATTACHMENT0,Pe,Ie);else Ee(te.__webglFramebuffer,D,T,s.COLOR_ATTACHMENT0,Pe,0);S(T)&&m(Pe),n.unbindTexture()}D.depthBuffer&&Fe(D)}function mt(D){const T=D.textures;for(let te=0,xe=T.length;te<xe;te++){const ve=T[te];if(S(ve)){const me=F(D),ze=r.get(ve).__webglTexture;n.bindTexture(me,ze),m(me),n.unbindTexture()}}}const Pt=[],W=[];function Zt(D){if(D.samples>0){if(ct(D)===!1){const T=D.textures,te=D.width,xe=D.height;let ve=s.COLOR_BUFFER_BIT;const me=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ze=r.get(D),Pe=T.length>1;if(Pe)for(let Ie=0;Ie<T.length;Ie++)n.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Ie=0;Ie<T.length;Ie++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ve|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ve|=s.STENCIL_BUFFER_BIT)),Pe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ze.__webglColorRenderbuffer[Ie]);const at=r.get(T[Ie]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,at,0)}s.blitFramebuffer(0,0,te,xe,0,0,te,xe,ve,s.NEAREST),p===!0&&(Pt.length=0,W.length=0,Pt.push(s.COLOR_ATTACHMENT0+Ie),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Pt.push(me),W.push(me),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,W)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Pt))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Pe)for(let Ie=0;Ie<T.length;Ie++){n.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,ze.__webglColorRenderbuffer[Ie]);const at=r.get(T[Ie]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,at,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&p){const T=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ht(D){return Math.min(l.maxSamples,D.samples)}function ct(D){const T=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ze(D){const T=d.render.frame;y.get(D)!==T&&(y.set(D,T),D.update())}function Nt(D,T){const te=D.colorSpace,xe=D.format,ve=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||te!==Qs&&te!==Mr&&(Et.getTransfer(te)===Lt?(xe!==mi||ve!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),T}function Ye(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(g.width=D.naturalWidth||D.width,g.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(g.width=D.displayWidth,g.height=D.displayHeight):(g.width=D.width,g.height=D.height),g}this.allocateTextureUnit=J,this.resetTextureUnits=ie,this.setTexture2D=fe,this.setTexture2DArray=H,this.setTexture3D=he,this.setTextureCube=U,this.rebindTextures=Ke,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ct}function VM(s,e){function n(r,l=Mr){let u;const d=Et.getTransfer(l);if(r===Yi)return s.UNSIGNED_BYTE;if(r===nh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===ih)return s.UNSIGNED_SHORT_5_5_5_1;if(r===gx)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===mx)return s.BYTE;if(r===xx)return s.SHORT;if(r===Ha)return s.UNSIGNED_SHORT;if(r===th)return s.INT;if(r===ts)return s.UNSIGNED_INT;if(r===Wi)return s.FLOAT;if(r===Wa)return s.HALF_FLOAT;if(r===vx)return s.ALPHA;if(r===_x)return s.RGB;if(r===mi)return s.RGBA;if(r===yx)return s.LUMINANCE;if(r===Sx)return s.LUMINANCE_ALPHA;if(r===Hs)return s.DEPTH_COMPONENT;if(r===Ks)return s.DEPTH_STENCIL;if(r===Mx)return s.RED;if(r===rh)return s.RED_INTEGER;if(r===wx)return s.RG;if(r===sh)return s.RG_INTEGER;if(r===ah)return s.RGBA_INTEGER;if(r===Al||r===Cl||r===Rl||r===Pl)if(d===Lt)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(r===Al)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Cl)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Rl)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Pl)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(r===Al)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Cl)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Rl)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Pl)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Sd||r===Md||r===wd||r===Ed)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(r===Sd)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Md)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===wd)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ed)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===bd||r===Td||r===Nd)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(r===bd||r===Td)return d===Lt?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(r===Nd)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ad||r===Cd||r===Rd||r===Pd||r===Dd||r===Ld||r===Id||r===Fd||r===Ud||r===kd||r===jd||r===Od||r===Bd||r===zd)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(r===Ad)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Cd)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Rd)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Pd)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Dd)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ld)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Id)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Fd)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ud)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===kd)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===jd)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Od)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Bd)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===zd)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Dl||r===Vd||r===Hd)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(r===Dl)return d===Lt?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Vd)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Hd)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ex||r===Gd||r===Wd||r===Xd)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(r===Dl)return u.COMPRESSED_RED_RGTC1_EXT;if(r===Gd)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Wd)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Xd)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===$s?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:n}}class HM extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class El extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const GM={type:"move"};class nd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new El,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new El,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new El,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const r of e.hand.values())this._getHandJoint(n,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,r){let l=null,u=null,d=null;const f=this._targetRay,p=this._grip,g=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(g&&e.hand){d=!0;for(const E of e.hand.values()){const S=n.getJointPose(E,r),m=this._getHandJoint(g,E);S!==null&&(m.matrix.fromArray(S.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=S.radius),m.visible=S!==null}const y=g.joints["index-finger-tip"],_=g.joints["thumb-tip"],v=y.position.distanceTo(_.position),M=.02,b=.005;g.inputState.pinching&&v>M+b?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&v<=M-b&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(u=n.getPose(e.gripSpace,r),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1));f!==null&&(l=n.getPose(e.targetRaySpace,r),l===null&&u!==null&&(l=u),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(GM)))}return f!==null&&(f.visible=l!==null),p!==null&&(p.visible=u!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const r=new El;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[n.jointName]=r,e.add(r)}return e.joints[n.jointName]}}const WM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class qM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,r){if(this.texture===null){const l=new Fn,u=e.properties.get(l);u.__webglTexture=n.texture,(n.depthNear!=r.depthNear||n.depthFar!=r.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,r=new Nr({vertexShader:WM,fragmentShader:XM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new xi(new Vl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class YM extends Js{constructor(e,n){super();const r=this;let l=null,u=1,d=null,f="local-floor",p=1,g=null,y=null,_=null,v=null,M=null,b=null;const E=new qM,S=n.getContextAttributes();let m=null,F=null;const L=[],C=[],Q=new Ct;let B=null;const O=new ti;O.viewport=new qt;const j=new ti;j.viewport=new qt;const P=[O,j],A=new HM;let I=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let pe=L[$];return pe===void 0&&(pe=new nd,L[$]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function($){let pe=L[$];return pe===void 0&&(pe=new nd,L[$]=pe),pe.getGripSpace()},this.getHand=function($){let pe=L[$];return pe===void 0&&(pe=new nd,L[$]=pe),pe.getHandSpace()};function J($){const pe=C.indexOf($.inputSource);if(pe===-1)return;const Ee=L[pe];Ee!==void 0&&(Ee.update($.inputSource,$.frame,g||d),Ee.dispatchEvent({type:$.type,data:$.inputSource}))}function de(){l.removeEventListener("select",J),l.removeEventListener("selectstart",J),l.removeEventListener("selectend",J),l.removeEventListener("squeeze",J),l.removeEventListener("squeezestart",J),l.removeEventListener("squeezeend",J),l.removeEventListener("end",de),l.removeEventListener("inputsourceschange",fe);for(let $=0;$<L.length;$++){const pe=C[$];pe!==null&&(C[$]=null,L[$].disconnect(pe))}I=null,ie=null,E.reset(),e.setRenderTarget(m),M=null,v=null,_=null,l=null,F=null,Ae.stop(),r.isPresenting=!1,e.setPixelRatio(B),e.setSize(Q.width,Q.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){u=$,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){f=$,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function($){g=$},this.getBaseLayer=function(){return v!==null?v:M},this.getBinding=function(){return _},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function($){if(l=$,l!==null){if(m=e.getRenderTarget(),l.addEventListener("select",J),l.addEventListener("selectstart",J),l.addEventListener("selectend",J),l.addEventListener("squeeze",J),l.addEventListener("squeezestart",J),l.addEventListener("squeezeend",J),l.addEventListener("end",de),l.addEventListener("inputsourceschange",fe),S.xrCompatible!==!0&&await n.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(Q),l.renderState.layers===void 0){const pe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:u};M=new XRWebGLLayer(l,n,pe),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),F=new ns(M.framebufferWidth,M.framebufferHeight,{format:mi,type:Yi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let pe=null,Ee=null,_e=null;S.depth&&(_e=S.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,pe=S.stencil?Ks:Hs,Ee=S.stencil?$s:ts);const De={colorFormat:n.RGBA8,depthFormat:_e,scaleFactor:u};_=new XRWebGLBinding(l,n),v=_.createProjectionLayer(De),l.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),F=new ns(v.textureWidth,v.textureHeight,{format:mi,type:Yi,depthTexture:new Ox(v.textureWidth,v.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}F.isXRRenderTarget=!0,this.setFoveation(p),g=null,d=await l.requestReferenceSpace(f),Ae.setContext(l),Ae.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function fe($){for(let pe=0;pe<$.removed.length;pe++){const Ee=$.removed[pe],_e=C.indexOf(Ee);_e>=0&&(C[_e]=null,L[_e].disconnect(Ee))}for(let pe=0;pe<$.added.length;pe++){const Ee=$.added[pe];let _e=C.indexOf(Ee);if(_e===-1){for(let Fe=0;Fe<L.length;Fe++)if(Fe>=C.length){C.push(Ee),_e=Fe;break}else if(C[Fe]===null){C[Fe]=Ee,_e=Fe;break}if(_e===-1)break}const De=L[_e];De&&De.connect(Ee)}}const H=new ne,he=new ne;function U($,pe,Ee){H.setFromMatrixPosition(pe.matrixWorld),he.setFromMatrixPosition(Ee.matrixWorld);const _e=H.distanceTo(he),De=pe.projectionMatrix.elements,Fe=Ee.projectionMatrix.elements,Ke=De[14]/(De[10]-1),Rt=De[14]/(De[10]+1),mt=(De[9]+1)/De[5],Pt=(De[9]-1)/De[5],W=(De[8]-1)/De[0],Zt=(Fe[8]+1)/Fe[0],ht=Ke*W,ct=Ke*Zt,Ze=_e/(-W+Zt),Nt=Ze*-W;if(pe.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Nt),$.translateZ(Ze),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),De[10]===-1)$.projectionMatrix.copy(pe.projectionMatrix),$.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const Ye=Ke+Ze,D=Rt+Ze,T=ht-Nt,te=ct+(_e-Nt),xe=mt*Rt/D*Ye,ve=Pt*Rt/D*Ye;$.projectionMatrix.makePerspective(T,te,xe,ve,Ye,D),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ce($,pe){pe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(pe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(l===null)return;let pe=$.near,Ee=$.far;E.texture!==null&&(E.depthNear>0&&(pe=E.depthNear),E.depthFar>0&&(Ee=E.depthFar)),A.near=j.near=O.near=pe,A.far=j.far=O.far=Ee,(I!==A.near||ie!==A.far)&&(l.updateRenderState({depthNear:A.near,depthFar:A.far}),I=A.near,ie=A.far),O.layers.mask=$.layers.mask|2,j.layers.mask=$.layers.mask|4,A.layers.mask=O.layers.mask|j.layers.mask;const _e=$.parent,De=A.cameras;ce(A,_e);for(let Fe=0;Fe<De.length;Fe++)ce(De[Fe],_e);De.length===2?U(A,O,j):A.projectionMatrix.copy(O.projectionMatrix),oe($,A,_e)};function oe($,pe,Ee){Ee===null?$.matrix.copy(pe.matrixWorld):($.matrix.copy(Ee.matrixWorld),$.matrix.invert(),$.matrix.multiply(pe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(pe.projectionMatrix),$.projectionMatrixInverse.copy(pe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=qd*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(v===null&&M===null))return p},this.setFoveation=function($){p=$,v!==null&&(v.fixedFoveation=$),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=$)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(A)};let R=null;function Z($,pe){if(y=pe.getViewerPose(g||d),b=pe,y!==null){const Ee=y.views;M!==null&&(e.setRenderTargetFramebuffer(F,M.framebuffer),e.setRenderTarget(F));let _e=!1;Ee.length!==A.cameras.length&&(A.cameras.length=0,_e=!0);for(let Fe=0;Fe<Ee.length;Fe++){const Ke=Ee[Fe];let Rt=null;if(M!==null)Rt=M.getViewport(Ke);else{const Pt=_.getViewSubImage(v,Ke);Rt=Pt.viewport,Fe===0&&(e.setRenderTargetTextures(F,Pt.colorTexture,v.ignoreDepthValues?void 0:Pt.depthStencilTexture),e.setRenderTarget(F))}let mt=P[Fe];mt===void 0&&(mt=new ti,mt.layers.enable(Fe),mt.viewport=new qt,P[Fe]=mt),mt.matrix.fromArray(Ke.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(Ke.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),Fe===0&&(A.matrix.copy(mt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),_e===!0&&A.cameras.push(mt)}const De=l.enabledFeatures;if(De&&De.includes("depth-sensing")){const Fe=_.getDepthInformation(Ee[0]);Fe&&Fe.isValid&&Fe.texture&&E.init(e,Fe,l.renderState)}}for(let Ee=0;Ee<L.length;Ee++){const _e=C[Ee],De=L[Ee];_e!==null&&De!==void 0&&De.update(_e,pe,g||d)}R&&R($,pe),pe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:pe}),b=null}const Ae=new kx;Ae.setAnimationLoop(Z),this.setAnimationLoop=function($){R=$},this.dispose=function(){}}}const qr=new Ai,$M=new Bt;function KM(s,e){function n(S,m){S.matrixAutoUpdate===!0&&S.updateMatrix(),m.value.copy(S.matrix)}function r(S,m){m.color.getRGB(S.fogColor.value,Ix(s)),m.isFog?(S.fogNear.value=m.near,S.fogFar.value=m.far):m.isFogExp2&&(S.fogDensity.value=m.density)}function l(S,m,F,L,C){m.isMeshBasicMaterial||m.isMeshLambertMaterial?u(S,m):m.isMeshToonMaterial?(u(S,m),_(S,m)):m.isMeshPhongMaterial?(u(S,m),y(S,m)):m.isMeshStandardMaterial?(u(S,m),v(S,m),m.isMeshPhysicalMaterial&&M(S,m,C)):m.isMeshMatcapMaterial?(u(S,m),b(S,m)):m.isMeshDepthMaterial?u(S,m):m.isMeshDistanceMaterial?(u(S,m),E(S,m)):m.isMeshNormalMaterial?u(S,m):m.isLineBasicMaterial?(d(S,m),m.isLineDashedMaterial&&f(S,m)):m.isPointsMaterial?p(S,m,F,L):m.isSpriteMaterial?g(S,m):m.isShadowMaterial?(S.color.value.copy(m.color),S.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function u(S,m){S.opacity.value=m.opacity,m.color&&S.diffuse.value.copy(m.color),m.emissive&&S.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(S.map.value=m.map,n(m.map,S.mapTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,n(m.alphaMap,S.alphaMapTransform)),m.bumpMap&&(S.bumpMap.value=m.bumpMap,n(m.bumpMap,S.bumpMapTransform),S.bumpScale.value=m.bumpScale,m.side===In&&(S.bumpScale.value*=-1)),m.normalMap&&(S.normalMap.value=m.normalMap,n(m.normalMap,S.normalMapTransform),S.normalScale.value.copy(m.normalScale),m.side===In&&S.normalScale.value.negate()),m.displacementMap&&(S.displacementMap.value=m.displacementMap,n(m.displacementMap,S.displacementMapTransform),S.displacementScale.value=m.displacementScale,S.displacementBias.value=m.displacementBias),m.emissiveMap&&(S.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,S.emissiveMapTransform)),m.specularMap&&(S.specularMap.value=m.specularMap,n(m.specularMap,S.specularMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest);const F=e.get(m),L=F.envMap,C=F.envMapRotation;L&&(S.envMap.value=L,qr.copy(C),qr.x*=-1,qr.y*=-1,qr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),S.envMapRotation.value.setFromMatrix4($M.makeRotationFromEuler(qr)),S.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=m.reflectivity,S.ior.value=m.ior,S.refractionRatio.value=m.refractionRatio),m.lightMap&&(S.lightMap.value=m.lightMap,S.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,S.lightMapTransform)),m.aoMap&&(S.aoMap.value=m.aoMap,S.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,S.aoMapTransform))}function d(S,m){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,m.map&&(S.map.value=m.map,n(m.map,S.mapTransform))}function f(S,m){S.dashSize.value=m.dashSize,S.totalSize.value=m.dashSize+m.gapSize,S.scale.value=m.scale}function p(S,m,F,L){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,S.size.value=m.size*F,S.scale.value=L*.5,m.map&&(S.map.value=m.map,n(m.map,S.uvTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,n(m.alphaMap,S.alphaMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest)}function g(S,m){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,S.rotation.value=m.rotation,m.map&&(S.map.value=m.map,n(m.map,S.mapTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,n(m.alphaMap,S.alphaMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest)}function y(S,m){S.specular.value.copy(m.specular),S.shininess.value=Math.max(m.shininess,1e-4)}function _(S,m){m.gradientMap&&(S.gradientMap.value=m.gradientMap)}function v(S,m){S.metalness.value=m.metalness,m.metalnessMap&&(S.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,S.metalnessMapTransform)),S.roughness.value=m.roughness,m.roughnessMap&&(S.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,S.roughnessMapTransform)),m.envMap&&(S.envMapIntensity.value=m.envMapIntensity)}function M(S,m,F){S.ior.value=m.ior,m.sheen>0&&(S.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),S.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(S.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,S.sheenColorMapTransform)),m.sheenRoughnessMap&&(S.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,S.sheenRoughnessMapTransform))),m.clearcoat>0&&(S.clearcoat.value=m.clearcoat,S.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(S.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,S.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(S.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===In&&S.clearcoatNormalScale.value.negate())),m.dispersion>0&&(S.dispersion.value=m.dispersion),m.iridescence>0&&(S.iridescence.value=m.iridescence,S.iridescenceIOR.value=m.iridescenceIOR,S.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(S.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,S.iridescenceMapTransform)),m.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),m.transmission>0&&(S.transmission.value=m.transmission,S.transmissionSamplerMap.value=F.texture,S.transmissionSamplerSize.value.set(F.width,F.height),m.transmissionMap&&(S.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,S.transmissionMapTransform)),S.thickness.value=m.thickness,m.thicknessMap&&(S.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=m.attenuationDistance,S.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(S.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(S.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=m.specularIntensity,S.specularColor.value.copy(m.specularColor),m.specularColorMap&&(S.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,S.specularColorMapTransform)),m.specularIntensityMap&&(S.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,m){m.matcap&&(S.matcap.value=m.matcap)}function E(S,m){const F=e.get(m).light;S.referencePosition.value.setFromMatrixPosition(F.matrixWorld),S.nearDistance.value=F.shadow.camera.near,S.farDistance.value=F.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function ZM(s,e,n,r){let l={},u={},d=[];const f=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function p(F,L){const C=L.program;r.uniformBlockBinding(F,C)}function g(F,L){let C=l[F.id];C===void 0&&(b(F),C=y(F),l[F.id]=C,F.addEventListener("dispose",S));const Q=L.program;r.updateUBOMapping(F,Q);const B=e.render.frame;u[F.id]!==B&&(v(F),u[F.id]=B)}function y(F){const L=_();F.__bindingPointIndex=L;const C=s.createBuffer(),Q=F.__size,B=F.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,Q,B),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,L,C),C}function _(){for(let F=0;F<f;F++)if(d.indexOf(F)===-1)return d.push(F),F;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(F){const L=l[F.id],C=F.uniforms,Q=F.__cache;s.bindBuffer(s.UNIFORM_BUFFER,L);for(let B=0,O=C.length;B<O;B++){const j=Array.isArray(C[B])?C[B]:[C[B]];for(let P=0,A=j.length;P<A;P++){const I=j[P];if(M(I,B,P,Q)===!0){const ie=I.__offset,J=Array.isArray(I.value)?I.value:[I.value];let de=0;for(let fe=0;fe<J.length;fe++){const H=J[fe],he=E(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,ie+de,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,de),de+=he.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,ie,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function M(F,L,C,Q){const B=F.value,O=L+"_"+C;if(Q[O]===void 0)return typeof B=="number"||typeof B=="boolean"?Q[O]=B:Q[O]=B.clone(),!0;{const j=Q[O];if(typeof B=="number"||typeof B=="boolean"){if(j!==B)return Q[O]=B,!0}else if(j.equals(B)===!1)return j.copy(B),!0}return!1}function b(F){const L=F.uniforms;let C=0;const Q=16;for(let O=0,j=L.length;O<j;O++){const P=Array.isArray(L[O])?L[O]:[L[O]];for(let A=0,I=P.length;A<I;A++){const ie=P[A],J=Array.isArray(ie.value)?ie.value:[ie.value];for(let de=0,fe=J.length;de<fe;de++){const H=J[de],he=E(H),U=C%Q,ce=U%he.boundary,oe=U+ce;C+=ce,oe!==0&&Q-oe<he.storage&&(C+=Q-oe),ie.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),ie.__offset=C,C+=he.storage}}}const B=C%Q;return B>0&&(C+=Q-B),F.__size=C,F.__cache={},this}function E(F){const L={boundary:0,storage:0};return typeof F=="number"||typeof F=="boolean"?(L.boundary=4,L.storage=4):F.isVector2?(L.boundary=8,L.storage=8):F.isVector3||F.isColor?(L.boundary=16,L.storage=12):F.isVector4?(L.boundary=16,L.storage=16):F.isMatrix3?(L.boundary=48,L.storage=48):F.isMatrix4?(L.boundary=64,L.storage=64):F.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",F),L}function S(F){const L=F.target;L.removeEventListener("dispose",S);const C=d.indexOf(L.__bindingPointIndex);d.splice(C,1),s.deleteBuffer(l[L.id]),delete l[L.id],delete u[L.id]}function m(){for(const F in l)s.deleteBuffer(l[F]);d=[],l={},u={}}return{bind:p,update:g,dispose:m}}class QM{constructor(e={}){const{canvas:n=Bv(),context:r=null,depth:l=!0,stencil:u=!1,alpha:d=!1,antialias:f=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:y="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=d;const b=new Uint32Array(4),E=new Int32Array(4);let S=null,m=null;const F=[],L=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ei,this.toneMapping=Er,this.toneMappingExposure=1;const C=this;let Q=!1,B=0,O=0,j=null,P=-1,A=null;const I=new qt,ie=new qt;let J=null;const de=new gt(0);let fe=0,H=n.width,he=n.height,U=1,ce=null,oe=null;const R=new qt(0,0,H,he),Z=new qt(0,0,H,he);let Ae=!1;const $=new ch;let pe=!1,Ee=!1;const _e=new Bt,De=new Bt,Fe=new ne,Ke=new qt,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function Pt(){return j===null?U:1}let W=r;function Zt(N,X){return n.getContext(N,X)}try{const N={alpha:!0,depth:l,stencil:u,antialias:f,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:y,failIfMajorPerformanceCaveat:_};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${eh}`),n.addEventListener("webglcontextlost",re,!1),n.addEventListener("webglcontextrestored",ge,!1),n.addEventListener("webglcontextcreationerror",Te,!1),W===null){const X="webgl2";if(W=Zt(X,N),W===null)throw Zt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let ht,ct,Ze,Nt,Ye,D,T,te,xe,ve,me,ze,Pe,Ie,at,we,ke,Qe,tt,je,ut,nt,St,G;function ue(){ht=new i1(W),ht.init(),nt=new VM(W,ht),ct=new ZS(W,ht,e,nt),Ze=new OM(W,ht),ct.reverseDepthBuffer&&v&&Ze.buffers.depth.setReversed(!0),Nt=new a1(W),Ye=new EM,D=new zM(W,ht,Ze,Ye,ct,nt,Nt),T=new JS(C),te=new n1(C),xe=new f_(W),St=new $S(W,xe),ve=new r1(W,xe,Nt,St),me=new l1(W,ve,xe,Nt),tt=new o1(W,ct,D),we=new QS(Ye),ze=new wM(C,T,te,ht,ct,St,we),Pe=new KM(C,Ye),Ie=new TM,at=new DM(ht),Qe=new YS(C,T,te,Ze,me,M,p),ke=new kM(C,me,ct),G=new ZM(W,Nt,ct,Ze),je=new KS(W,ht,Nt),ut=new s1(W,ht,Nt),Nt.programs=ze.programs,C.capabilities=ct,C.extensions=ht,C.properties=Ye,C.renderLists=Ie,C.shadowMap=ke,C.state=Ze,C.info=Nt}ue();const Y=new YM(C,W);this.xr=Y,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const N=ht.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=ht.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(N){N!==void 0&&(U=N,this.setSize(H,he,!1))},this.getSize=function(N){return N.set(H,he)},this.setSize=function(N,X,ae=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=N,he=X,n.width=Math.floor(N*U),n.height=Math.floor(X*U),ae===!0&&(n.style.width=N+"px",n.style.height=X+"px"),this.setViewport(0,0,N,X)},this.getDrawingBufferSize=function(N){return N.set(H*U,he*U).floor()},this.setDrawingBufferSize=function(N,X,ae){H=N,he=X,U=ae,n.width=Math.floor(N*ae),n.height=Math.floor(X*ae),this.setViewport(0,0,N,X)},this.getCurrentViewport=function(N){return N.copy(I)},this.getViewport=function(N){return N.copy(R)},this.setViewport=function(N,X,ae,le){N.isVector4?R.set(N.x,N.y,N.z,N.w):R.set(N,X,ae,le),Ze.viewport(I.copy(R).multiplyScalar(U).round())},this.getScissor=function(N){return N.copy(Z)},this.setScissor=function(N,X,ae,le){N.isVector4?Z.set(N.x,N.y,N.z,N.w):Z.set(N,X,ae,le),Ze.scissor(ie.copy(Z).multiplyScalar(U).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(N){Ze.setScissorTest(Ae=N)},this.setOpaqueSort=function(N){ce=N},this.setTransparentSort=function(N){oe=N},this.getClearColor=function(N){return N.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor.apply(Qe,arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha.apply(Qe,arguments)},this.clear=function(N=!0,X=!0,ae=!0){let le=0;if(N){let q=!1;if(j!==null){const Re=j.texture.format;q=Re===ah||Re===sh||Re===rh}if(q){const Re=j.texture.type,be=Re===Yi||Re===ts||Re===Ha||Re===$s||Re===nh||Re===ih,We=Qe.getClearColor(),Ve=Qe.getClearAlpha(),rt=We.r,ot=We.g,Xe=We.b;be?(b[0]=rt,b[1]=ot,b[2]=Xe,b[3]=Ve,W.clearBufferuiv(W.COLOR,0,b)):(E[0]=rt,E[1]=ot,E[2]=Xe,E[3]=Ve,W.clearBufferiv(W.COLOR,0,E))}else le|=W.COLOR_BUFFER_BIT}X&&(le|=W.DEPTH_BUFFER_BIT),ae&&(le|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",re,!1),n.removeEventListener("webglcontextrestored",ge,!1),n.removeEventListener("webglcontextcreationerror",Te,!1),Ie.dispose(),at.dispose(),Ye.dispose(),T.dispose(),te.dispose(),me.dispose(),St.dispose(),G.dispose(),ze.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Un),Y.removeEventListener("sessionend",ni),Hn.stop()};function re(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Q=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),Q=!1;const N=Nt.autoReset,X=ke.enabled,ae=ke.autoUpdate,le=ke.needsUpdate,q=ke.type;ue(),Nt.autoReset=N,ke.enabled=X,ke.autoUpdate=ae,ke.needsUpdate=le,ke.type=q}function Te(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Ge(N){const X=N.target;X.removeEventListener("dispose",Ge),lt(X)}function lt(N){Mt(N),Ye.remove(N)}function Mt(N){const X=Ye.get(N).programs;X!==void 0&&(X.forEach(function(ae){ze.releaseProgram(ae)}),N.isShaderMaterial&&ze.releaseShaderCache(N))}this.renderBufferDirect=function(N,X,ae,le,q,Re){X===null&&(X=Rt);const be=q.isMesh&&q.matrixWorld.determinant()<0,We=Qa(N,X,ae,le,q);Ze.setMaterial(le,be);let Ve=ae.index,rt=1;if(le.wireframe===!0){if(Ve=ve.getWireframeAttribute(ae),Ve===void 0)return;rt=2}const ot=ae.drawRange,Xe=ae.attributes.position;let _t=ot.start*rt,At=(ot.start+ot.count)*rt;Re!==null&&(_t=Math.max(_t,Re.start*rt),At=Math.min(At,(Re.start+Re.count)*rt)),Ve!==null?(_t=Math.max(_t,0),At=Math.min(At,Ve.count)):Xe!=null&&(_t=Math.max(_t,0),At=Math.min(At,Xe.count));const vt=At-_t;if(vt<0||vt===1/0)return;St.setup(q,le,We,ae,Ve);let fn,dt=je;if(Ve!==null&&(fn=xe.get(Ve),dt=ut,dt.setIndex(fn)),q.isMesh)le.wireframe===!0?(Ze.setLineWidth(le.wireframeLinewidth*Pt()),dt.setMode(W.LINES)):dt.setMode(W.TRIANGLES);else if(q.isLine){let $e=le.linewidth;$e===void 0&&($e=1),Ze.setLineWidth($e*Pt()),q.isLineSegments?dt.setMode(W.LINES):q.isLineLoop?dt.setMode(W.LINE_LOOP):dt.setMode(W.LINE_STRIP)}else q.isPoints?dt.setMode(W.POINTS):q.isSprite&&dt.setMode(W.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)dt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))dt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const $e=q._multiDrawStarts,ii=q._multiDrawCounts,bt=q._multiDrawCount,pn=Ve?xe.get(Ve).bytesPerElement:1,ri=Ye.get(le).currentProgram.getUniforms();for(let Qt=0;Qt<bt;Qt++)ri.setValue(W,"_gl_DrawID",Qt),dt.render($e[Qt]/pn,ii[Qt])}else if(q.isInstancedMesh)dt.renderInstances(_t,vt,q.count);else if(ae.isInstancedBufferGeometry){const $e=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,ii=Math.min(ae.instanceCount,$e);dt.renderInstances(_t,vt,ii)}else dt.render(_t,vt)};function it(N,X,ae){N.transparent===!0&&N.side===Gi&&N.forceSinglePass===!1?(N.side=In,N.needsUpdate=!0,is(N,X,ae),N.side=Tr,N.needsUpdate=!0,is(N,X,ae),N.side=Gi):is(N,X,ae)}this.compile=function(N,X,ae=null){ae===null&&(ae=N),m=at.get(ae),m.init(X),L.push(m),ae.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),N!==ae&&N.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();const le=new Set;return N.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Re=q.material;if(Re)if(Array.isArray(Re))for(let be=0;be<Re.length;be++){const We=Re[be];it(We,ae,q),le.add(We)}else it(Re,ae,q),le.add(Re)}),L.pop(),m=null,le},this.compileAsync=function(N,X,ae=null){const le=this.compile(N,X,ae);return new Promise(q=>{function Re(){if(le.forEach(function(be){Ye.get(be).currentProgram.isReady()&&le.delete(be)}),le.size===0){q(N);return}setTimeout(Re,10)}ht.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let jt=null;function Ht(N){jt&&jt(N)}function Un(){Hn.stop()}function ni(){Hn.start()}const Hn=new kx;Hn.setAnimationLoop(Ht),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(N){jt=N,Y.setAnimationLoop(N),N===null?Hn.stop():Hn.start()},Y.addEventListener("sessionstart",Un),Y.addEventListener("sessionend",ni),this.render=function(N,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(X),X=Y.getCamera()),N.isScene===!0&&N.onBeforeRender(C,N,X,j),m=at.get(N,L.length),m.init(X),L.push(m),De.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),$.setFromProjectionMatrix(De),Ee=this.localClippingEnabled,pe=we.init(this.clippingPlanes,Ee),S=Ie.get(N,F.length),S.init(),F.push(S),Y.enabled===!0&&Y.isPresenting===!0){const Re=C.xr.getDepthSensingMesh();Re!==null&&Gn(Re,X,-1/0,C.sortObjects)}Gn(N,X,0,C.sortObjects),S.finish(),C.sortObjects===!0&&S.sort(ce,oe),mt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,mt&&Qe.addToRenderList(S,N),this.info.render.frame++,pe===!0&&we.beginShadows();const ae=m.state.shadowsArray;ke.render(ae,N,X),pe===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();const le=S.opaque,q=S.transmissive;if(m.setupLights(),X.isArrayCamera){const Re=X.cameras;if(q.length>0)for(let be=0,We=Re.length;be<We;be++){const Ve=Re[be];Cr(le,q,N,Ve)}mt&&Qe.render(N);for(let be=0,We=Re.length;be<We;be++){const Ve=Re[be];Ar(S,N,Ve,Ve.viewport)}}else q.length>0&&Cr(le,q,N,X),mt&&Qe.render(N),Ar(S,N,X);j!==null&&(D.updateMultisampleRenderTarget(j),D.updateRenderTargetMipmap(j)),N.isScene===!0&&N.onAfterRender(C,N,X),St.resetDefaultState(),P=-1,A=null,L.pop(),L.length>0?(m=L[L.length-1],pe===!0&&we.setGlobalState(C.clippingPlanes,m.state.camera)):m=null,F.pop(),F.length>0?S=F[F.length-1]:S=null};function Gn(N,X,ae,le){if(N.visible===!1)return;if(N.layers.test(X.layers)){if(N.isGroup)ae=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(X);else if(N.isLight)m.pushLight(N),N.castShadow&&m.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||$.intersectsSprite(N)){le&&Ke.setFromMatrixPosition(N.matrixWorld).applyMatrix4(De);const be=me.update(N),We=N.material;We.visible&&S.push(N,be,We,ae,Ke.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||$.intersectsObject(N))){const be=me.update(N),We=N.material;if(le&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Ke.copy(N.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Ke.copy(be.boundingSphere.center)),Ke.applyMatrix4(N.matrixWorld).applyMatrix4(De)),Array.isArray(We)){const Ve=be.groups;for(let rt=0,ot=Ve.length;rt<ot;rt++){const Xe=Ve[rt],_t=We[Xe.materialIndex];_t&&_t.visible&&S.push(N,be,_t,ae,Ke.z,Xe)}}else We.visible&&S.push(N,be,We,ae,Ke.z,null)}}const Re=N.children;for(let be=0,We=Re.length;be<We;be++)Gn(Re[be],X,ae,le)}function Ar(N,X,ae,le){const q=N.opaque,Re=N.transmissive,be=N.transparent;m.setupLightsView(ae),pe===!0&&we.setGlobalState(C.clippingPlanes,ae),le&&Ze.viewport(I.copy(le)),q.length>0&&$i(q,X,ae),Re.length>0&&$i(Re,X,ae),be.length>0&&$i(be,X,ae),Ze.buffers.depth.setTest(!0),Ze.buffers.depth.setMask(!0),Ze.buffers.color.setMask(!0),Ze.setPolygonOffset(!1)}function Cr(N,X,ae,le){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[le.id]===void 0&&(m.state.transmissionRenderTarget[le.id]=new ns(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?Wa:Yi,minFilter:Jr,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Et.workingColorSpace}));const Re=m.state.transmissionRenderTarget[le.id],be=le.viewport||I;Re.setSize(be.z,be.w);const We=C.getRenderTarget();C.setRenderTarget(Re),C.getClearColor(de),fe=C.getClearAlpha(),fe<1&&C.setClearColor(16777215,.5),C.clear(),mt&&Qe.render(ae);const Ve=C.toneMapping;C.toneMapping=Er;const rt=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),m.setupLightsView(le),pe===!0&&we.setGlobalState(C.clippingPlanes,le),$i(N,ae,le),D.updateMultisampleRenderTarget(Re),D.updateRenderTargetMipmap(Re),ht.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let Xe=0,_t=X.length;Xe<_t;Xe++){const At=X[Xe],vt=At.object,fn=At.geometry,dt=At.material,$e=At.group;if(dt.side===Gi&&vt.layers.test(le.layers)){const ii=dt.side;dt.side=In,dt.needsUpdate=!0,Ka(vt,ae,le,fn,dt,$e),dt.side=ii,dt.needsUpdate=!0,ot=!0}}ot===!0&&(D.updateMultisampleRenderTarget(Re),D.updateRenderTargetMipmap(Re))}C.setRenderTarget(We),C.setClearColor(de,fe),rt!==void 0&&(le.viewport=rt),C.toneMapping=Ve}function $i(N,X,ae){const le=X.isScene===!0?X.overrideMaterial:null;for(let q=0,Re=N.length;q<Re;q++){const be=N[q],We=be.object,Ve=be.geometry,rt=le===null?be.material:le,ot=be.group;We.layers.test(ae.layers)&&Ka(We,X,ae,Ve,rt,ot)}}function Ka(N,X,ae,le,q,Re){N.onBeforeRender(C,X,ae,le,q,Re),N.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),q.onBeforeRender(C,X,ae,le,N,Re),q.transparent===!0&&q.side===Gi&&q.forceSinglePass===!1?(q.side=In,q.needsUpdate=!0,C.renderBufferDirect(ae,X,le,q,N,Re),q.side=Tr,q.needsUpdate=!0,C.renderBufferDirect(ae,X,le,q,N,Re),q.side=Gi):C.renderBufferDirect(ae,X,le,q,N,Re),N.onAfterRender(C,X,ae,le,q,Re)}function is(N,X,ae){X.isScene!==!0&&(X=Rt);const le=Ye.get(N),q=m.state.lights,Re=m.state.shadowsArray,be=q.state.version,We=ze.getParameters(N,q.state,Re,X,ae),Ve=ze.getProgramCacheKey(We);let rt=le.programs;le.environment=N.isMeshStandardMaterial?X.environment:null,le.fog=X.fog,le.envMap=(N.isMeshStandardMaterial?te:T).get(N.envMap||le.environment),le.envMapRotation=le.environment!==null&&N.envMap===null?X.environmentRotation:N.envMapRotation,rt===void 0&&(N.addEventListener("dispose",Ge),rt=new Map,le.programs=rt);let ot=rt.get(Ve);if(ot!==void 0){if(le.currentProgram===ot&&le.lightsStateVersion===be)return _i(N,We),ot}else We.uniforms=ze.getUniforms(N),N.onBeforeCompile(We,C),ot=ze.acquireProgram(We,Ve),rt.set(Ve,ot),le.uniforms=We.uniforms;const Xe=le.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Xe.clippingPlanes=we.uniform),_i(N,We),le.needsLights=Gl(N),le.lightsStateVersion=be,le.needsLights&&(Xe.ambientLightColor.value=q.state.ambient,Xe.lightProbe.value=q.state.probe,Xe.directionalLights.value=q.state.directional,Xe.directionalLightShadows.value=q.state.directionalShadow,Xe.spotLights.value=q.state.spot,Xe.spotLightShadows.value=q.state.spotShadow,Xe.rectAreaLights.value=q.state.rectArea,Xe.ltc_1.value=q.state.rectAreaLTC1,Xe.ltc_2.value=q.state.rectAreaLTC2,Xe.pointLights.value=q.state.point,Xe.pointLightShadows.value=q.state.pointShadow,Xe.hemisphereLights.value=q.state.hemi,Xe.directionalShadowMap.value=q.state.directionalShadowMap,Xe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Xe.spotShadowMap.value=q.state.spotShadowMap,Xe.spotLightMatrix.value=q.state.spotLightMatrix,Xe.spotLightMap.value=q.state.spotLightMap,Xe.pointShadowMap.value=q.state.pointShadowMap,Xe.pointShadowMatrix.value=q.state.pointShadowMatrix),le.currentProgram=ot,le.uniformsList=null,ot}function Za(N){if(N.uniformsList===null){const X=N.currentProgram.getUniforms();N.uniformsList=Ll.seqWithValue(X.seq,N.uniforms)}return N.uniformsList}function _i(N,X){const ae=Ye.get(N);ae.outputColorSpace=X.outputColorSpace,ae.batching=X.batching,ae.batchingColor=X.batchingColor,ae.instancing=X.instancing,ae.instancingColor=X.instancingColor,ae.instancingMorph=X.instancingMorph,ae.skinning=X.skinning,ae.morphTargets=X.morphTargets,ae.morphNormals=X.morphNormals,ae.morphColors=X.morphColors,ae.morphTargetsCount=X.morphTargetsCount,ae.numClippingPlanes=X.numClippingPlanes,ae.numIntersection=X.numClipIntersection,ae.vertexAlphas=X.vertexAlphas,ae.vertexTangents=X.vertexTangents,ae.toneMapping=X.toneMapping}function Qa(N,X,ae,le,q){X.isScene!==!0&&(X=Rt),D.resetTextureUnits();const Re=X.fog,be=le.isMeshStandardMaterial?X.environment:null,We=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Qs,Ve=(le.isMeshStandardMaterial?te:T).get(le.envMap||be),rt=le.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ot=!!ae.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Xe=!!ae.morphAttributes.position,_t=!!ae.morphAttributes.normal,At=!!ae.morphAttributes.color;let vt=Er;le.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(vt=C.toneMapping);const fn=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,dt=fn!==void 0?fn.length:0,$e=Ye.get(le),ii=m.state.lights;if(pe===!0&&(Ee===!0||N!==A)){const Sn=N===A&&le.id===P;we.setState(le,N,Sn)}let bt=!1;le.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==ii.state.version||$e.outputColorSpace!==We||q.isBatchedMesh&&$e.batching===!1||!q.isBatchedMesh&&$e.batching===!0||q.isBatchedMesh&&$e.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&$e.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&$e.instancing===!1||!q.isInstancedMesh&&$e.instancing===!0||q.isSkinnedMesh&&$e.skinning===!1||!q.isSkinnedMesh&&$e.skinning===!0||q.isInstancedMesh&&$e.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&$e.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&$e.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&$e.instancingMorph===!1&&q.morphTexture!==null||$e.envMap!==Ve||le.fog===!0&&$e.fog!==Re||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==we.numPlanes||$e.numIntersection!==we.numIntersection)||$e.vertexAlphas!==rt||$e.vertexTangents!==ot||$e.morphTargets!==Xe||$e.morphNormals!==_t||$e.morphColors!==At||$e.toneMapping!==vt||$e.morphTargetsCount!==dt)&&(bt=!0):(bt=!0,$e.__version=le.version);let pn=$e.currentProgram;bt===!0&&(pn=is(le,X,q));let ri=!1,Qt=!1,yi=!1;const It=pn.getUniforms(),Wn=$e.uniforms;if(Ze.useProgram(pn.program)&&(ri=!0,Qt=!0,yi=!0),le.id!==P&&(P=le.id,Qt=!0),ri||A!==N){Ze.buffers.depth.getReversed()?(_e.copy(N.projectionMatrix),Vv(_e),Hv(_e),It.setValue(W,"projectionMatrix",_e)):It.setValue(W,"projectionMatrix",N.projectionMatrix),It.setValue(W,"viewMatrix",N.matrixWorldInverse);const Xn=It.map.cameraPosition;Xn!==void 0&&Xn.setValue(W,Fe.setFromMatrixPosition(N.matrixWorld)),ct.logarithmicDepthBuffer&&It.setValue(W,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&It.setValue(W,"isOrthographic",N.isOrthographicCamera===!0),A!==N&&(A=N,Qt=!0,yi=!0)}if(q.isSkinnedMesh){It.setOptional(W,q,"bindMatrix"),It.setOptional(W,q,"bindMatrixInverse");const Sn=q.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),It.setValue(W,"boneTexture",Sn.boneTexture,D))}q.isBatchedMesh&&(It.setOptional(W,q,"batchingTexture"),It.setValue(W,"batchingTexture",q._matricesTexture,D),It.setOptional(W,q,"batchingIdTexture"),It.setValue(W,"batchingIdTexture",q._indirectTexture,D),It.setOptional(W,q,"batchingColorTexture"),q._colorsTexture!==null&&It.setValue(W,"batchingColorTexture",q._colorsTexture,D));const Ci=ae.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&tt.update(q,ae,pn),(Qt||$e.receiveShadow!==q.receiveShadow)&&($e.receiveShadow=q.receiveShadow,It.setValue(W,"receiveShadow",q.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Wn.envMap.value=Ve,Wn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&X.environment!==null&&(Wn.envMapIntensity.value=X.environmentIntensity),Qt&&(It.setValue(W,"toneMappingExposure",C.toneMappingExposure),$e.needsLights&&Ja(Wn,yi),Re&&le.fog===!0&&Pe.refreshFogUniforms(Wn,Re),Pe.refreshMaterialUniforms(Wn,le,U,he,m.state.transmissionRenderTarget[N.id]),Ll.upload(W,Za($e),Wn,D)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Ll.upload(W,Za($e),Wn,D),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&It.setValue(W,"center",q.center),It.setValue(W,"modelViewMatrix",q.modelViewMatrix),It.setValue(W,"normalMatrix",q.normalMatrix),It.setValue(W,"modelMatrix",q.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){const Sn=le.uniformsGroups;for(let Xn=0,bn=Sn.length;Xn<bn;Xn++){const eo=Sn[Xn];G.update(eo,pn),G.bind(eo,pn)}}return pn}function Ja(N,X){N.ambientLightColor.needsUpdate=X,N.lightProbe.needsUpdate=X,N.directionalLights.needsUpdate=X,N.directionalLightShadows.needsUpdate=X,N.pointLights.needsUpdate=X,N.pointLightShadows.needsUpdate=X,N.spotLights.needsUpdate=X,N.spotLightShadows.needsUpdate=X,N.rectAreaLights.needsUpdate=X,N.hemisphereLights.needsUpdate=X}function Gl(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(N,X,ae){Ye.get(N.texture).__webglTexture=X,Ye.get(N.depthTexture).__webglTexture=ae;const le=Ye.get(N);le.__hasExternalTextures=!0,le.__autoAllocateDepthBuffer=ae===void 0,le.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,X){const ae=Ye.get(N);ae.__webglFramebuffer=X,ae.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(N,X=0,ae=0){j=N,B=X,O=ae;let le=!0,q=null,Re=!1,be=!1;if(N){const Ve=Ye.get(N);if(Ve.__useDefaultFramebuffer!==void 0)Ze.bindFramebuffer(W.FRAMEBUFFER,null),le=!1;else if(Ve.__webglFramebuffer===void 0)D.setupRenderTarget(N);else if(Ve.__hasExternalTextures)D.rebindTextures(N,Ye.get(N.texture).__webglTexture,Ye.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const Xe=N.depthTexture;if(Ve.__boundDepthTexture!==Xe){if(Xe!==null&&Ye.has(Xe)&&(N.width!==Xe.image.width||N.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(N)}}const rt=N.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(be=!0);const ot=Ye.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ot[X])?q=ot[X][ae]:q=ot[X],Re=!0):N.samples>0&&D.useMultisampledRTT(N)===!1?q=Ye.get(N).__webglMultisampledFramebuffer:Array.isArray(ot)?q=ot[ae]:q=ot,I.copy(N.viewport),ie.copy(N.scissor),J=N.scissorTest}else I.copy(R).multiplyScalar(U).floor(),ie.copy(Z).multiplyScalar(U).floor(),J=Ae;if(Ze.bindFramebuffer(W.FRAMEBUFFER,q)&&le&&Ze.drawBuffers(N,q),Ze.viewport(I),Ze.scissor(ie),Ze.setScissorTest(J),Re){const Ve=Ye.get(N.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ve.__webglTexture,ae)}else if(be){const Ve=Ye.get(N.texture),rt=X||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ve.__webglTexture,ae||0,rt)}P=-1},this.readRenderTargetPixels=function(N,X,ae,le,q,Re,be){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Ye.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&be!==void 0&&(We=We[be]),We){Ze.bindFramebuffer(W.FRAMEBUFFER,We);try{const Ve=N.texture,rt=Ve.format,ot=Ve.type;if(!ct.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=N.width-le&&ae>=0&&ae<=N.height-q&&W.readPixels(X,ae,le,q,nt.convert(rt),nt.convert(ot),Re)}finally{const Ve=j!==null?Ye.get(j).__webglFramebuffer:null;Ze.bindFramebuffer(W.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(N,X,ae,le,q,Re,be){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Ye.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&be!==void 0&&(We=We[be]),We){const Ve=N.texture,rt=Ve.format,ot=Ve.type;if(!ct.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=N.width-le&&ae>=0&&ae<=N.height-q){Ze.bindFramebuffer(W.FRAMEBUFFER,We);const Xe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Xe),W.bufferData(W.PIXEL_PACK_BUFFER,Re.byteLength,W.STREAM_READ),W.readPixels(X,ae,le,q,nt.convert(rt),nt.convert(ot),0);const _t=j!==null?Ye.get(j).__webglFramebuffer:null;Ze.bindFramebuffer(W.FRAMEBUFFER,_t);const At=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await zv(W,At,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Xe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Re),W.deleteBuffer(Xe),W.deleteSync(At),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,X=null,ae=0){N.isTexture!==!0&&(za("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,N=arguments[1]);const le=Math.pow(2,-ae),q=Math.floor(N.image.width*le),Re=Math.floor(N.image.height*le),be=X!==null?X.x:0,We=X!==null?X.y:0;D.setTexture2D(N,0),W.copyTexSubImage2D(W.TEXTURE_2D,ae,0,0,be,We,q,Re),Ze.unbindTexture()},this.copyTextureToTexture=function(N,X,ae=null,le=null,q=0){N.isTexture!==!0&&(za("WebGLRenderer: copyTextureToTexture function signature has changed."),le=arguments[0]||null,N=arguments[1],X=arguments[2],q=arguments[3]||0,ae=null);let Re,be,We,Ve,rt,ot,Xe,_t,At;const vt=N.isCompressedTexture?N.mipmaps[q]:N.image;ae!==null?(Re=ae.max.x-ae.min.x,be=ae.max.y-ae.min.y,We=ae.isBox3?ae.max.z-ae.min.z:1,Ve=ae.min.x,rt=ae.min.y,ot=ae.isBox3?ae.min.z:0):(Re=vt.width,be=vt.height,We=vt.depth||1,Ve=0,rt=0,ot=0),le!==null?(Xe=le.x,_t=le.y,At=le.z):(Xe=0,_t=0,At=0);const fn=nt.convert(X.format),dt=nt.convert(X.type);let $e;X.isData3DTexture?(D.setTexture3D(X,0),$e=W.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(D.setTexture2DArray(X,0),$e=W.TEXTURE_2D_ARRAY):(D.setTexture2D(X,0),$e=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment);const ii=W.getParameter(W.UNPACK_ROW_LENGTH),bt=W.getParameter(W.UNPACK_IMAGE_HEIGHT),pn=W.getParameter(W.UNPACK_SKIP_PIXELS),ri=W.getParameter(W.UNPACK_SKIP_ROWS),Qt=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,vt.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,vt.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Ve),W.pixelStorei(W.UNPACK_SKIP_ROWS,rt),W.pixelStorei(W.UNPACK_SKIP_IMAGES,ot);const yi=N.isDataArrayTexture||N.isData3DTexture,It=X.isDataArrayTexture||X.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){const Wn=Ye.get(N),Ci=Ye.get(X),Sn=Ye.get(Wn.__renderTarget),Xn=Ye.get(Ci.__renderTarget);Ze.bindFramebuffer(W.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Ze.bindFramebuffer(W.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let bn=0;bn<We;bn++)yi&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ye.get(N).__webglTexture,q,ot+bn),N.isDepthTexture?(It&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ye.get(X).__webglTexture,q,At+bn),W.blitFramebuffer(Ve,rt,Re,be,Xe,_t,Re,be,W.DEPTH_BUFFER_BIT,W.NEAREST)):It?W.copyTexSubImage3D($e,q,Xe,_t,At+bn,Ve,rt,Re,be):W.copyTexSubImage2D($e,q,Xe,_t,At+bn,Ve,rt,Re,be);Ze.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else It?N.isDataTexture||N.isData3DTexture?W.texSubImage3D($e,q,Xe,_t,At,Re,be,We,fn,dt,vt.data):X.isCompressedArrayTexture?W.compressedTexSubImage3D($e,q,Xe,_t,At,Re,be,We,fn,vt.data):W.texSubImage3D($e,q,Xe,_t,At,Re,be,We,fn,dt,vt):N.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,q,Xe,_t,Re,be,fn,dt,vt.data):N.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,q,Xe,_t,vt.width,vt.height,fn,vt.data):W.texSubImage2D(W.TEXTURE_2D,q,Xe,_t,Re,be,fn,dt,vt);W.pixelStorei(W.UNPACK_ROW_LENGTH,ii),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,bt),W.pixelStorei(W.UNPACK_SKIP_PIXELS,pn),W.pixelStorei(W.UNPACK_SKIP_ROWS,ri),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Qt),q===0&&X.generateMipmaps&&W.generateMipmap($e),Ze.unbindTexture()},this.copyTextureToTexture3D=function(N,X,ae=null,le=null,q=0){return N.isTexture!==!0&&(za("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,le=arguments[1]||null,N=arguments[2],X=arguments[3],q=arguments[4]||0),za('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,X,ae,le,q)},this.initRenderTarget=function(N){Ye.get(N).__webglFramebuffer===void 0&&D.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?D.setTextureCube(N,0):N.isData3DTexture?D.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?D.setTexture2DArray(N,0):D.setTexture2D(N,0),Ze.unbindTexture()},this.resetState=function(){B=0,O=0,j=null,Ze.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=Et._getDrawingBufferColorSpace(e),n.unpackColorSpace=Et._getUnpackColorSpace()}}class dh{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new gt(e),this.density=n}clone(){return new dh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class JM extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Gx extends ea{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const kl=new ne,jl=new ne,Wm=new Bt,Oa=new oh,bl=new zl,id=new ne,Xm=new ne;class ew extends dn{constructor(e=new vi,n=new Gx){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,r=[0];for(let l=1,u=n.count;l<u;l++)kl.fromBufferAttribute(n,l-1),jl.fromBufferAttribute(n,l),r[l]=r[l-1],r[l]+=kl.distanceTo(jl);e.setAttribute("lineDistance",new hn(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const r=this.geometry,l=this.matrixWorld,u=e.params.Line.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),bl.copy(r.boundingSphere),bl.applyMatrix4(l),bl.radius+=u,e.ray.intersectsSphere(bl)===!1)return;Wm.copy(l).invert(),Oa.copy(e.ray).applyMatrix4(Wm);const f=u/((this.scale.x+this.scale.y+this.scale.z)/3),p=f*f,g=this.isLineSegments?2:1,y=r.index,v=r.attributes.position;if(y!==null){const M=Math.max(0,d.start),b=Math.min(y.count,d.start+d.count);for(let E=M,S=b-1;E<S;E+=g){const m=y.getX(E),F=y.getX(E+1),L=Tl(this,e,Oa,p,m,F);L&&n.push(L)}if(this.isLineLoop){const E=y.getX(b-1),S=y.getX(M),m=Tl(this,e,Oa,p,E,S);m&&n.push(m)}}else{const M=Math.max(0,d.start),b=Math.min(v.count,d.start+d.count);for(let E=M,S=b-1;E<S;E+=g){const m=Tl(this,e,Oa,p,E,E+1);m&&n.push(m)}if(this.isLineLoop){const E=Tl(this,e,Oa,p,b-1,M);E&&n.push(E)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const l=n[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const f=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=u}}}}}function Tl(s,e,n,r,l,u){const d=s.geometry.attributes.position;if(kl.fromBufferAttribute(d,l),jl.fromBufferAttribute(d,u),n.distanceSqToSegment(kl,jl,id,Xm)>r)return;id.applyMatrix4(s.matrixWorld);const p=e.ray.origin.distanceTo(id);if(!(p<e.near||p>e.far))return{distance:p,point:Xm.clone().applyMatrix4(s.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:s}}const qm=new ne,Ym=new ne;class tw extends ew{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,r=[];for(let l=0,u=n.count;l<u;l+=2)qm.fromBufferAttribute(n,l),Ym.fromBufferAttribute(n,l+1),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+qm.distanceTo(Ym);e.setAttribute("lineDistance",new hn(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class hh extends vi{constructor(e=1,n=32,r=16,l=0,u=Math.PI*2,d=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:r,phiStart:l,phiLength:u,thetaStart:d,thetaLength:f},n=Math.max(3,Math.floor(n)),r=Math.max(2,Math.floor(r));const p=Math.min(d+f,Math.PI);let g=0;const y=[],_=new ne,v=new ne,M=[],b=[],E=[],S=[];for(let m=0;m<=r;m++){const F=[],L=m/r;let C=0;m===0&&d===0?C=.5/n:m===r&&p===Math.PI&&(C=-.5/n);for(let Q=0;Q<=n;Q++){const B=Q/n;_.x=-e*Math.cos(l+B*u)*Math.sin(d+L*f),_.y=e*Math.cos(d+L*f),_.z=e*Math.sin(l+B*u)*Math.sin(d+L*f),b.push(_.x,_.y,_.z),v.copy(_).normalize(),E.push(v.x,v.y,v.z),S.push(B+C,1-L),F.push(g++)}y.push(F)}for(let m=0;m<r;m++)for(let F=0;F<n;F++){const L=y[m][F+1],C=y[m][F],Q=y[m+1][F],B=y[m+1][F+1];(m!==0||d>0)&&M.push(L,C,B),(m!==r-1||p<Math.PI)&&M.push(C,Q,B)}this.setIndex(M),this.setAttribute("position",new hn(b,3)),this.setAttribute("normal",new hn(E,3)),this.setAttribute("uv",new hn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hh(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class fh extends vi{constructor(e=1,n=.4,r=12,l=48,u=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:r,tubularSegments:l,arc:u},r=Math.floor(r),l=Math.floor(l);const d=[],f=[],p=[],g=[],y=new ne,_=new ne,v=new ne;for(let M=0;M<=r;M++)for(let b=0;b<=l;b++){const E=b/l*u,S=M/r*Math.PI*2;_.x=(e+n*Math.cos(S))*Math.cos(E),_.y=(e+n*Math.cos(S))*Math.sin(E),_.z=n*Math.sin(S),f.push(_.x,_.y,_.z),y.x=e*Math.cos(E),y.y=e*Math.sin(E),v.subVectors(_,y).normalize(),p.push(v.x,v.y,v.z),g.push(b/l),g.push(M/r)}for(let M=1;M<=r;M++)for(let b=1;b<=l;b++){const E=(l+1)*M+b-1,S=(l+1)*(M-1)+b-1,m=(l+1)*(M-1)+b,F=(l+1)*M+b;d.push(E,S,F),d.push(S,m,F)}this.setIndex(d),this.setAttribute("position",new hn(f,3)),this.setAttribute("normal",new hn(p,3)),this.setAttribute("uv",new hn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Sr extends ea{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bx,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wx extends dn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}const rd=new Bt,$m=new ne,Km=new ne;class nw{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ch,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,r=this.matrix;$m.setFromMatrixPosition(e.matrixWorld),n.position.copy($m),Km.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Km),n.updateMatrixWorld(),rd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(rd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class iw extends nw{constructor(){super(new jx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sd extends Wx{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new iw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class rw extends Wx{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}const Zm=new Bt;class sw{constructor(e,n,r=0,l=1/0){this.ray=new oh(e,n),this.near=r,this.far=l,this.camera=null,this.layers=new lh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Zm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zm),this}intersectObject(e,n=!0,r=[]){return $d(e,this,r,n),r.sort(Qm),r}intersectObjects(e,n=!0,r=[]){for(let l=0,u=e.length;l<u;l++)$d(e[l],this,r,n);return r.sort(Qm),r}}function Qm(s,e){return s.distance-e.distance}function $d(s,e,n,r){let l=!0;if(s.layers.test(e.layers)&&s.raycast(e,n)===!1&&(l=!1),l===!0&&r===!0){const u=s.children;for(let d=0,f=u.length;d<f;d++)$d(u[d],e,n,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:eh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=eh);function Jm(s,e=0){let n=e;for(let r=0;r<s.length;r++)n=(n<<5)-n+s.charCodeAt(r),n|=0;return(n&2147483647)%1e4/1e4}const aw=({initialPackage:s,onClearInitialPackage:e})=>{const n=Ne.useRef(null),[r,l]=Ne.useState(null),[u,d]=Ne.useState(!0),[f,p]=Ne.useState("runtime_induced"),[g,y]=Ne.useState(400),[_,v]=Ne.useState(""),[M,b]=Ne.useState([]),[E,S]=Ne.useState(s||null),[m,F]=Ne.useState(null),[L,C]=Ne.useState(!1),[Q,B]=Ne.useState(null),[O,j]=Ne.useState("all");Ne.useEffect(()=>{d(!0),ln.get3DGraphData(f,g,E||void 0).then(I=>{l(I),d(!1)}).catch(I=>{console.error("Graph fetch failed:",I),d(!1)})},[f,g,E]),Ne.useEffect(()=>{E?ln.getPackageDetail(E).then(I=>F(I)).catch(()=>F(null)):F(null)},[E]);const P=I=>{const ie=I.target.value;v(ie),ie.trim().length>1?ln.searchPackages(ie).then(J=>b(J.results)).catch(()=>b([])):b([])},A=I=>{S(I),v(""),b([]),j("all"),e&&e()};return Ne.useEffect(()=>{if(L||!r||!n.current)return;const I=n.current,ie=I.clientWidth,J=I.clientHeight,de=new JM;de.background=new gt(460812),de.fog=new dh(460812,.0014);const fe=new ti(55,ie/J,.1,2500);fe.position.set(0,0,420);const H=new rw(2106419,1.5);de.add(H);const he=new sd(16777215,2.2);he.position.set(200,350,400),de.add(he);const U=new sd(13958962,1.4);U.position.set(-350,-250,-250),de.add(U);const ce=new sd(9133302,1.2);ce.position.set(100,-300,200),de.add(ce);const oe=new QM({antialias:!0,powerPreference:"high-performance"});oe.setSize(ie,J),oe.setPixelRatio(Math.min(window.devicePixelRatio,2)),I.innerHTML="",I.appendChild(oe.domElement);const R=r.nodes,Z=r.links,Ae=new Map,$=new Set,pe=new Set;E&&Z.forEach(ue=>{ue.source===E&&$.add(ue.target),ue.target===E&&pe.add(ue.source)});const Ee=R.length;R.forEach((ue,Y)=>{const ge=60+Y/Math.max(1,Ee-1)*260,Te=Jm(ue.id,1),Ge=Jm(ue.id,2),lt=Math.acos(2*Te-1),Mt=2*Math.PI*Ge;let it=Math.max(2.2,Math.min(8.5,1.8+Math.log(ue.in_degree+1)*2.2));ue.is_positive&&(it=8),ue.id===E&&(it=11),Ae.set(ue.id,{x:ge*Math.sin(lt)*Math.cos(Mt),y:ge*Math.sin(lt)*Math.sin(Mt),z:ge*Math.cos(lt),node:ue,scale:it})});const _e=Array.from(Ae.values());for(let ue=0;ue<25;ue++){for(let Y=0;Y<_e.length;Y++){const re=Math.min(_e.length,Y+20);for(let ge=Y+1;ge<re;ge++){const Te=_e[Y],Ge=_e[ge],lt=Ge.x-Te.x,Mt=Ge.y-Te.y,it=Ge.z-Te.z,jt=lt*lt+Mt*Mt+it*it+80,Ht=180/jt,Un=Math.sqrt(jt),ni=lt/Un*Ht,Hn=Mt/Un*Ht,Gn=it/Un*Ht;Te.x-=ni,Te.y-=Hn,Te.z-=Gn,Ge.x+=ni,Ge.y+=Hn,Ge.z+=Gn}}Z.forEach(Y=>{const re=Ae.get(Y.source),ge=Ae.get(Y.target);if(re&&ge){const Te=ge.x-re.x,Ge=ge.y-re.y,lt=ge.z-re.z,Mt=Math.sqrt(Te*Te+Ge*Ge+lt*lt)+.1,it=(Mt-45)*.04,jt=Te/Mt*it,Ht=Ge/Mt*it,Un=lt/Mt*it;re.x+=jt,re.y+=Ht,re.z+=Un,ge.x-=jt,ge.y-=Ht,ge.z-=Un}})}const De=new hh(1,16,16),Fe=[],Ke=new Sr({color:16718453,roughness:.22,metalness:.12,emissive:5570594}),Rt=new Sr({color:13958962,roughness:.25,metalness:.18}),mt=new Sr({color:3718648,roughness:.3,metalness:.1}),Pt=new Sr({color:12616956,roughness:.3,metalness:.1}),W=new Sr({color:4674921,roughness:.45,metalness:.2}),Zt=new Sr({color:1316642,roughness:.85,transparent:!0,opacity:.25});Ae.forEach((ue,Y)=>{let re=W;const ge=Y===E,Te=$.has(Y),Ge=pe.has(Y);E?ge?re=new Sr({color:13958962,roughness:.15,metalness:.25,emissive:3359744}):O==="dependencies"?re=Te?mt:Zt:O==="dependents"?re=Ge?Pt:Zt:Te?re=mt:Ge?re=Pt:ue.node.is_positive?re=Ke:re=Zt:ue.node.is_positive?re=Ke:ue.node.in_degree>=18?re=Rt:re=W;const lt=new xi(De,re);if(lt.position.set(ue.x,ue.y,ue.z),lt.scale.set(ue.scale,ue.scale,ue.scale),lt.userData={id:Y,name:ue.node.name,node:ue.node},de.add(lt),Fe.push(lt),ge){const Mt=new fh(ue.scale*1.5,.35,12,36),it=new Sr({color:13958962,emissive:3359744,roughness:.15,metalness:.3}),jt=new xi(Mt,it);jt.position.set(ue.x,ue.y,ue.z),jt.rotation.x=Math.PI/3,de.add(jt)}});const ht=[],ct=[],Ze=new gt(1580848),Nt=new gt(13958962),Ye=new gt(16718453),D=new gt(658709);Z.forEach(ue=>{const Y=Ae.get(ue.source),re=Ae.get(ue.target);if(Y&&re){ht.push(Y.x,Y.y,Y.z),ht.push(re.x,re.y,re.z);let ge=Ze;E&&(ue.source===E?ge=Nt:ue.target===E?ge=Ye:ge=D),ct.push(ge.r,ge.g,ge.b),ct.push(ge.r,ge.g,ge.b)}});const T=new vi;T.setAttribute("position",new hn(ht,3)),T.setAttribute("color",new hn(ct,3));const te=new Gx({vertexColors:!0,transparent:!0,opacity:E?.7:.25}),xe=new tw(T,te);de.add(xe);let ve=!1,me={x:0,y:0},ze=0,Pe=0;const Ie=new sw,at=new Ct,we=ue=>{ve=!0,me={x:ue.clientX,y:ue.clientY}},ke=ue=>{const Y=I.getBoundingClientRect();if(Y.width>0&&Y.height>0&&(at.x=(ue.clientX-Y.left)/Y.width*2-1,at.y=-((ue.clientY-Y.top)/Y.height)*2+1),ve){const ge=ue.clientX-me.x,Te=ue.clientY-me.y;Pe+=ge*.004,ze+=Te*.004,me={x:ue.clientX,y:ue.clientY}}Ie.setFromCamera(at,fe);const re=Ie.intersectObjects(Fe);if(re.length>0){const ge=re[0].object.userData.node;B({name:ge.name,in_deg:ge.in_degree,pr:ge.pagerank,is_pos:ge.is_positive}),I.style.cursor="pointer"}else B(null),I.style.cursor="grab"},Qe=()=>{ve=!1},tt=ue=>{const Y=I.getBoundingClientRect();Y.width>0&&Y.height>0&&(at.x=(ue.clientX-Y.left)/Y.width*2-1,at.y=-((ue.clientY-Y.top)/Y.height)*2+1),Ie.setFromCamera(at,fe);const re=Ie.intersectObjects(Fe);if(re.length>0){const ge=re[0].object.userData.name;S(ge)}},je=ue=>{ue.preventDefault(),fe.position.z=Math.max(70,Math.min(1200,fe.position.z+ue.deltaY*.45))};I.addEventListener("mousedown",we),window.addEventListener("mousemove",ke),window.addEventListener("mouseup",Qe),I.addEventListener("click",tt),I.addEventListener("wheel",je,{passive:!1});const ut=()=>{if(!I||!oe||!fe)return;const ue=I.clientWidth,Y=I.clientHeight;ue<=0||Y<=0||(fe.aspect=ue/Y,fe.updateProjectionMatrix(),oe.setSize(ue,Y,!1))},nt=new ResizeObserver(()=>{ut()});nt.observe(I),window.addEventListener("resize",ut);let St;const G=()=>{St=requestAnimationFrame(G),ve||(Pe+=8e-4),de.rotation.y=Pe,de.rotation.x=ze,oe.render(de,fe)};return G(),()=>{cancelAnimationFrame(St),nt.disconnect(),window.removeEventListener("resize",ut),I.removeEventListener("mousedown",we),window.removeEventListener("mousemove",ke),window.removeEventListener("mouseup",Qe),I.removeEventListener("click",tt),I.removeEventListener("wheel",je),oe.dispose(),I.contains(oe.domElement)&&I.removeChild(oe.domElement)}},[r,L,E,O]),o.jsxs("div",{className:"space-y-4 animate-fadeIn pb-8",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3",children:[o.jsxs("div",{children:[o.jsxs("h2",{className:"text-xl font-bold tracking-tight text-white font-mono flex items-center gap-2",children:[o.jsx(ax,{className:"w-5 h-5 text-[#D4FF32]"}),"SCULPTURAL TOPOLOGY UNIVERSE // 3D"]}),o.jsxs("p",{className:"text-xs text-slate-400",children:["Deterministic force-directed topological simulation • ",(r==null?void 0:r.rendered_nodes_count)||0," nodes rendered"]})]}),o.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[o.jsxs("div",{className:"bg-[#0B0D14] border border-white/10 rounded-lg p-0.5 flex text-xs",children:[o.jsx("button",{onClick:()=>p("runtime_induced"),className:`px-2.5 py-1 rounded font-mono transition-colors ${f==="runtime_induced"?"bg-[#D4FF32]/20 text-[#D4FF32] font-semibold":"text-slate-400 hover:text-white"}`,children:"Runtime (2,223 Edges)"}),o.jsx("button",{onClick:()=>p("all"),className:`px-2.5 py-1 rounded font-mono transition-colors ${f==="all"?"bg-[#D4FF32]/20 text-[#D4FF32] font-semibold":"text-slate-400 hover:text-white"}`,children:"All Declarations (14,328 Edges)"})]}),o.jsxs("select",{value:g,onChange:I=>y(Number(I.target.value)),className:"bg-[#0B0D14] border border-white/10 rounded-lg px-2.5 py-1 text-xs text-slate-300 font-mono focus:outline-none focus:border-[#D4FF32]",children:[o.jsx("option",{value:200,children:"200 Hubs"}),o.jsx("option",{value:400,children:"400 Nodes (Optimal)"}),o.jsx("option",{value:800,children:"800 Nodes"}),o.jsx("option",{value:1e3,children:"1,000 Canonical"})]}),o.jsxs("button",{onClick:()=>C(!L),className:"btn-secondary text-xs px-2.5 py-1 flex items-center gap-1.5",children:[o.jsx(q0,{className:"w-3.5 h-3.5 text-slate-400"}),L?"3D Universe":"2D Table Mode"]})]})]}),o.jsxs("div",{className:"flex flex-col lg:flex-row gap-5 items-stretch w-full",children:[o.jsxs("div",{className:"flex-1 min-w-0 relative glass-panel overflow-hidden flex flex-col h-[650px] lg:h-[calc(100vh-230px)] min-h-[580px] max-h-[880px]",children:[o.jsxs("div",{className:"absolute top-3 left-3 right-3 z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pointer-events-none",children:[o.jsxs("div",{className:"relative pointer-events-auto w-full sm:w-72",children:[o.jsxs("div",{className:"flex items-center bg-[#07080C]/90 backdrop-blur-md border border-white/10 rounded-xl px-3 py-1.5 shadow-xl",children:[o.jsx(cx,{className:"w-3.5 h-3.5 text-slate-400 mr-2 shrink-0"}),o.jsx("input",{type:"text",placeholder:"Search package (e.g. hoek, chalk)...",value:_,onChange:P,className:"bg-transparent border-none text-xs text-white placeholder-slate-500 focus:outline-none w-full font-mono"}),_&&o.jsx("button",{onClick:()=>v(""),className:"text-slate-500 hover:text-slate-300",children:o.jsx(dx,{className:"w-3 h-3"})})]}),M.length>0&&o.jsx("div",{className:"absolute top-full left-0 right-0 mt-1.5 bg-[#0B0D14] border border-white/10 rounded-xl max-h-52 overflow-y-auto shadow-2xl z-30",children:M.map(I=>o.jsxs("div",{onClick:()=>A(I),className:"px-3 py-2 text-xs font-mono text-slate-300 hover:bg-[#D4FF32]/20 hover:text-[#D4FF32] cursor-pointer border-b border-white/5 flex items-center justify-between",children:[o.jsx("span",{children:I}),o.jsx(Ba,{className:"w-3 h-3 opacity-50"})]},I))})]}),o.jsxs("div",{className:"pointer-events-auto bg-[#07080C]/90 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl text-[10px] font-mono text-slate-300 flex items-center gap-3 shadow-xl",children:[o.jsxs("span",{className:"flex items-center gap-1.5",children:[o.jsx("span",{className:"w-2 h-2 rounded-full bg-[#FF1A75]"})," Verified Vuln (6)"]}),o.jsxs("span",{className:"flex items-center gap-1.5",children:[o.jsx("span",{className:"w-2 h-2 rounded-full bg-[#D4FF32]"})," Structural Hub (≥18)"]}),o.jsxs("span",{className:"flex items-center gap-1.5",children:[o.jsx("span",{className:"w-2 h-2 rounded-full bg-[#475569]"})," Standard Package"]})]})]}),E&&!L&&o.jsxs("div",{className:"absolute top-14 left-3 z-10 flex items-center gap-1.5 bg-[#07080C]/90 backdrop-blur-md border border-white/10 p-1 rounded-lg text-[10px] font-mono shadow-xl",children:[o.jsx("span",{className:"text-slate-400 px-1.5",children:"Highlight:"}),o.jsx("button",{onClick:()=>j("all"),className:`px-2 py-0.5 rounded transition-colors ${O==="all"?"bg-[#D4FF32]/20 text-[#D4FF32] font-bold":"text-slate-400 hover:text-white"}`,children:"All Neighbors"}),o.jsx("button",{onClick:()=>j("dependencies"),className:`px-2 py-0.5 rounded transition-colors ${O==="dependencies"?"bg-sky-500/20 text-sky-300 font-bold":"text-slate-400 hover:text-white"}`,children:"Dependencies (Out)"}),o.jsx("button",{onClick:()=>j("dependents"),className:`px-2 py-0.5 rounded transition-colors ${O==="dependents"?"bg-[#FF1A75]/20 text-[#FF4D94] font-bold":"text-slate-400 hover:text-white"}`,children:"Dependents (In)"})]}),Q&&o.jsxs("div",{className:"absolute bottom-12 left-4 z-20 pointer-events-none bg-[#090E1A]/95 backdrop-blur-md border border-cyan-500/40 p-2.5 rounded-xl text-xs font-mono shadow-2xl space-y-1 animate-fadeIn",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"font-bold text-white text-sm",children:Q.name}),Q.is_pos&&o.jsx("span",{className:"badge badge-threat text-[9px]",children:"VULNERABLE"})]}),o.jsxs("div",{className:"text-[11px] text-slate-400 flex items-center gap-3",children:[o.jsxs("span",{children:["In-Degree: ",o.jsx("strong",{className:"text-slate-200",children:Q.in_deg})]}),o.jsxs("span",{children:["PageRank: ",o.jsx("strong",{className:"text-cyan-400",children:Q.pr.toFixed(5)})]})]})]}),L?o.jsxs("div",{className:"flex-1 overflow-auto p-4",children:[o.jsx("div",{className:"text-xs font-mono text-slate-400 mb-2",children:"2D Tabular Subgraph View • Showing top nodes and metrics"}),o.jsxs("table",{className:"cyber-table",children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Package Name"}),o.jsx("th",{children:"Status"}),o.jsx("th",{children:"In-Degree"}),o.jsx("th",{children:"Out-Degree"}),o.jsx("th",{children:"PageRank"}),o.jsx("th",{children:"Transitive Reach"}),o.jsx("th",{children:"Action"})]})}),o.jsx("tbody",{children:r==null?void 0:r.nodes.slice(0,50).map(I=>o.jsxs("tr",{className:I.id===E?"bg-cyan-500/10":"",children:[o.jsx("td",{className:"font-mono font-medium text-white",children:I.name}),o.jsx("td",{children:o.jsx("span",{className:`badge ${I.is_positive?"badge-threat":"badge-neutral"}`,children:I.status})}),o.jsx("td",{className:"font-mono text-slate-300",children:I.in_degree}),o.jsx("td",{className:"font-mono text-slate-300",children:I.out_degree}),o.jsx("td",{className:"font-mono text-slate-400",children:I.pagerank.toFixed(5)}),o.jsx("td",{className:"font-mono text-slate-300",children:I.downstream_reach}),o.jsx("td",{children:o.jsx("button",{onClick:()=>A(I.id),className:"text-[11px] font-mono text-cyan-400 hover:underline",children:"Inspect →"})})]},I.id))})]})]}):o.jsx("div",{ref:n,className:"flex-1 w-full h-full cursor-grab active:cursor-grabbing"}),o.jsxs("div",{className:"bg-[#080D18] border-t border-white/5 px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-400 font-mono",children:[o.jsxs("span",{children:["Orientation: ",o.jsx("strong",{className:"text-cyan-400",children:"A -> B"})," denotes: Package A declares dependency on Package B."]}),o.jsxs("div",{className:"flex items-center gap-3",children:[o.jsx("span",{className:"text-[10px] text-slate-500",children:"Drag to rotate • Wheel to zoom • Click node to inspect"}),E&&o.jsxs("button",{onClick:()=>{S(null),j("all")},className:"text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 font-semibold",children:[o.jsx(lx,{className:"w-3 h-3"})," Clear Selection"]})]})]})]}),o.jsxs("div",{className:"w-full lg:w-80 xl:w-96 2xl:w-[420px] shrink-0 glass-panel p-4 flex flex-col h-[650px] lg:h-[calc(100vh-230px)] min-h-[580px] max-h-[880px] overflow-y-auto space-y-4",children:[o.jsxs("div",{className:"border-b border-white/10 pb-2.5 flex items-center justify-between",children:[o.jsxs("h3",{className:"text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-1.5",children:[o.jsx(ox,{className:"w-3.5 h-3.5 text-cyan-400"}),"Node Intelligence"]}),E&&o.jsx("span",{className:"text-[10px] font-mono text-cyan-400 font-semibold uppercase",children:"Active Node"})]}),m?o.jsxs("div",{className:"space-y-4 text-xs",children:[o.jsxs("div",{className:"p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2",children:[o.jsxs("div",{className:"flex items-start justify-between gap-2",children:[o.jsx("span",{className:"font-bold text-white text-base font-mono break-all",children:m.package_name}),o.jsx("span",{className:`badge shrink-0 ${m.status==="MATCHED_VULNERABILITY"?"badge-threat":"badge-neutral"}`,children:m.status})]}),o.jsxs("div",{className:"text-[11px] font-mono text-slate-400 flex items-center gap-2",children:[o.jsxs("span",{children:["v",m.version]}),m.is_scoped&&o.jsx("span",{className:"text-violet-400",children:"[Scoped]"})]})]}),m.advisories.length>0&&o.jsxs("div",{className:"p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-2",children:[o.jsxs("div",{className:"flex items-center gap-1.5 text-rose-300 font-mono font-bold text-[11px]",children:[o.jsx(Ws,{className:"w-3.5 h-3.5 text-rose-400"}),"MATCHED OSV ADVISORY"]}),m.advisories.map(I=>o.jsxs("div",{className:"text-[11px] space-y-1",children:[o.jsx("div",{className:"font-mono font-bold text-rose-200",children:I.advisory_id}),o.jsx("div",{className:"text-slate-200 leading-tight",children:I.summary}),o.jsxs("div",{className:"text-[10px] text-slate-400 font-mono",children:["Aliases: ",I.aliases||"None"]})]},I.advisory_id))]}),o.jsxs("div",{className:"space-y-2",children:[o.jsx("div",{className:"text-[11px] font-mono font-semibold text-cyan-400 uppercase tracking-wide",children:"Topological Centrality"}),o.jsxs("div",{className:"grid grid-cols-2 gap-2 text-[11px] font-mono",children:[o.jsxs("div",{className:"p-2.5 rounded-lg bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[10px]",children:"In-Degree (N_in)"}),o.jsx("div",{className:"text-white text-sm font-bold mt-0.5",children:m.metrics.in_degree_runtime}),o.jsx("div",{className:"text-[9px] text-slate-500",children:"Direct dependents"})]}),o.jsxs("div",{className:"p-2.5 rounded-lg bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[10px]",children:"Out-Degree (N_out)"}),o.jsx("div",{className:"text-white text-sm font-bold mt-0.5",children:m.metrics.out_degree_runtime}),o.jsx("div",{className:"text-[9px] text-slate-500",children:"Declared deps"})]}),o.jsxs("div",{className:"p-2.5 rounded-lg bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[10px]",children:"PageRank"}),o.jsx("div",{className:"text-cyan-400 text-sm font-bold mt-0.5",children:m.metrics.pagerank_runtime.toFixed(5)})]}),o.jsxs("div",{className:"p-2.5 rounded-lg bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[10px]",children:"Downstream Reach"}),o.jsx("div",{className:"text-violet-400 text-sm font-bold mt-0.5",children:m.metrics.downstream_reach_count})]})]})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsx("div",{className:"text-[11px] font-mono font-semibold text-violet-400 uppercase tracking-wide",children:"Model Prioritization Scores"}),o.jsxs("div",{className:"space-y-1 font-mono text-[11px] bg-white/[0.01] p-2.5 rounded-lg border border-white/5",children:[o.jsxs("div",{className:"flex justify-between py-1 border-b border-white/5",children:[o.jsx("span",{className:"text-slate-400",children:"M1 (Vuln Severity):"}),o.jsxs("span",{className:"text-white font-bold",children:[m.scores.m1_score.toFixed(3)," (Rank #",m.scores.m1_rank,")"]})]}),o.jsxs("div",{className:"flex justify-between py-1 border-b border-white/5",children:[o.jsx("span",{className:"text-slate-400",children:"M5 (Graph Composite):"}),o.jsxs("span",{className:"text-white font-bold",children:[m.scores.m5_score.toFixed(3)," (Rank #",m.scores.m5_rank,")"]})]}),o.jsxs("div",{className:"flex justify-between py-1 border-b border-white/5",children:[o.jsx("span",{className:"text-slate-400",children:"M6 (Gated Multiplier):"}),o.jsxs("span",{className:"text-white font-bold",children:[m.scores.m6_score.toFixed(3)," (Rank #",m.scores.m6_rank,")"]})]}),o.jsxs("div",{className:"flex justify-between py-1",children:[o.jsx("span",{className:"text-slate-400",children:"M7 (Additive Hybrid):"}),o.jsxs("span",{className:"text-cyan-400 font-bold",children:[m.scores.m7_score.toFixed(3)," (Rank #",m.scores.m7_rank,")"]})]})]})]}),o.jsxs("div",{className:"space-y-1.5 pt-2 border-t border-white/5",children:[o.jsxs("div",{className:"text-[11px] font-mono text-cyan-400 font-semibold flex items-center justify-between",children:[o.jsxs("span",{children:["Declared Dependencies (",m.dependencies_count,"):"]}),o.jsx("span",{className:"text-[10px] text-slate-500",children:"Out-Edges"})]}),o.jsxs("div",{className:"max-h-24 overflow-y-auto space-y-1",children:[m.dependencies.slice(0,15).map(I=>o.jsx("div",{onClick:()=>A(I),className:"px-2 py-1 rounded bg-white/[0.02] hover:bg-cyan-500/10 text-slate-300 hover:text-cyan-300 font-mono text-[10px] cursor-pointer flex items-center justify-between",children:o.jsxs("span",{children:["→ ",I]})},I)),m.dependencies.length===0&&o.jsx("div",{className:"text-[10px] text-slate-500 italic",children:"No dependencies declared in runtime view."})]})]}),o.jsxs("div",{className:"space-y-1.5 pt-2 border-t border-white/5",children:[o.jsxs("div",{className:"text-[11px] font-mono text-violet-400 font-semibold flex items-center justify-between",children:[o.jsxs("span",{children:["Direct Dependents (",m.dependents_count,"):"]}),o.jsx("span",{className:"text-[10px] text-slate-500",children:"In-Edges"})]}),o.jsxs("div",{className:"max-h-24 overflow-y-auto space-y-1",children:[m.dependents.slice(0,15).map(I=>o.jsx("div",{onClick:()=>A(I),className:"px-2 py-1 rounded bg-white/[0.02] hover:bg-violet-500/10 text-slate-300 hover:text-violet-300 font-mono text-[10px] cursor-pointer flex items-center justify-between",children:o.jsxs("span",{children:["← ",I]})},I)),m.dependents.length===0&&o.jsx("div",{className:"text-[10px] text-slate-500 italic",children:"No direct dependents in runtime view."})]})]})]}):o.jsxs("div",{className:"flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-500",children:[o.jsx(Il,{className:"w-10 h-10 text-slate-600 mb-3"}),o.jsx("p",{className:"text-xs font-mono",children:"No package selected."}),o.jsx("p",{className:"text-[11px] text-slate-600 mt-1",children:"Click any sphere in the 3D scene or search a package to view complete supply chain intelligence."})]})]})]})]})},ow=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=Ne.useState([]),[l,u]=Ne.useState([]),[d,f]=Ne.useState(!0),[p,g]=Ne.useState("ALL"),[y,_]=Ne.useState(""),[v,M]=Ne.useState(1),[b,E]=Ne.useState(1),[S,m]=Ne.useState(0),[F,L]=Ne.useState(.5),[C,Q]=Ne.useState(null),[B,O]=Ne.useState("request"),[j,P]=Ne.useState("2.88.2"),[A,I]=Ne.useState(!1),[ie,J]=Ne.useState(null),[de,fe]=Ne.useState(null);Ne.useEffect(()=>{ln.getPositiveCases().then(U=>{r(U.positive_packages),U.positive_packages.length>0&&Q(U.positive_packages[0])})},[]),Ne.useEffect(()=>{f(!0);const U=p==="ALL"?void 0:p;ln.getVulnerabilities(v,25,U,y||void 0).then(ce=>{u(ce.items),E(ce.total_pages),m(ce.total),f(!1)}).catch(()=>f(!1))},[v,p,y]);const H=()=>{if(l.length===0)return;const U=["Package Name","Version","Status","Matched Advisories","In-Degree","Out-Degree","PageRank","Downstream Reach"],ce=l.map($=>[$.package_name,$.version,$.status,$.matched_advisories_count,$.in_degree_runtime,$.out_degree_runtime,$.pagerank_runtime.toFixed(5),$.downstream_reach]),oe=[U.join(","),...ce.map($=>$.join(","))].join(`
`),R=new Blob([oe],{type:"text/csv;charset=utf-8;"}),Z=URL.createObjectURL(R),Ae=document.createElement("a");Ae.href=Z,Ae.setAttribute("download",`sentinelgraph_vulnerabilities_page_${v}.csv`),document.body.appendChild(Ae),Ae.click(),document.body.removeChild(Ae)},he=async()=>{if(!(!B.trim()||!j.trim())){I(!0),fe(null);try{const U=await ln.liveLookup({package_name:B.trim(),version:j.trim(),ecosystem:"npm"});J(U)}catch(U){fe(U.message||"Failed to query Google OSV API.")}finally{I(!1)}}};return o.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4",children:[o.jsxs("div",{children:[o.jsxs("h2",{className:"text-xl font-bold tracking-tight text-white flex items-center gap-2",children:[o.jsx(Ws,{className:"w-5 h-5 text-rose-400"}),"Vulnerability Intelligence & Advisory Auditing"]}),o.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Exact-version Google OSV advisory matching, multi-model exposure rankings (M1–M8), and live external queries"})]}),o.jsx("div",{className:"flex items-center gap-2",children:o.jsxs("button",{onClick:H,className:"btn-secondary text-xs flex items-center gap-1.5",children:[o.jsx(H0,{className:"w-3.5 h-3.5"}),"Export Page CSV"]})})]}),o.jsx(Ga,{message:"Absence of Evidence != Evidence of Absence: In the 1,000 canonical package baseline (dist-tags.latest), exactly 6 package versions matched active OSV advisories. The remaining 994 packages (NO_KNOWN_MATCH) must NOT be interpreted as proven vulnerability-free.",variant:"warning"}),o.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-indigo-500",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx(ax,{className:"w-4 h-4 text-indigo-400"}),o.jsx("h3",{className:"text-sm font-semibold text-white",children:"External Live OSV Advisory Query"})]}),o.jsx("span",{className:"text-xs font-mono text-slate-400",children:"Target: https://api.osv.dev/v1/query (Bounded 6.0s)"})]}),o.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[o.jsxs("div",{children:[o.jsx("label",{className:"block text-xs font-medium text-slate-300 mb-1",children:"Package Name"}),o.jsx("input",{type:"text",value:B,onChange:U=>O(U.target.value),placeholder:"e.g. request, urllib, lodash",className:"w-full bg-[#0B0F17] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-indigo-500"})]}),o.jsxs("div",{children:[o.jsx("label",{className:"block text-xs font-medium text-slate-300 mb-1",children:"Exact Version"}),o.jsx("input",{type:"text",value:j,onChange:U=>P(U.target.value),placeholder:"e.g. 2.88.2, 2.38.0",className:"w-full bg-[#0B0F17] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-indigo-500"})]}),o.jsx("div",{className:"flex items-end",children:o.jsx("button",{onClick:he,disabled:A,className:"w-full btn-primary text-xs py-2",children:A?o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"}),"Querying OSV..."]}):o.jsxs(o.Fragment,{children:[o.jsx(Jd,{className:"w-3.5 h-3.5 fill-current"}),"Query Live OSV"]})})})]}),de&&o.jsxs("div",{className:"p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2",children:[o.jsx(es,{className:"w-4 h-4 shrink-0"}),o.jsx("span",{children:de})]}),ie&&o.jsxs("div",{className:"p-4 rounded-lg bg-[#0B0F17] border border-white/10 space-y-3 animate-fadeIn",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2.5",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:`badge ${ie.status==="MATCHED_VULNERABILITY"?"badge-threat":ie.status==="NO_KNOWN_MATCH"?"badge-safe":"badge-warning"}`,children:ie.status}),o.jsxs("span",{className:"text-xs font-mono font-bold text-white",children:[ie.package_name,"@",ie.version]})]}),o.jsxs("div",{className:"text-xs font-mono text-slate-400 flex items-center gap-1",children:[o.jsx(B0,{className:"w-3.5 h-3.5 text-slate-500"}),"Query Time: ",ie.query_timestamp?new Date(ie.query_timestamp).toLocaleTimeString():"Now"]})]}),ie.advisories.length>0?o.jsx("div",{className:"space-y-2",children:ie.advisories.map(U=>o.jsxs("div",{className:"p-3 rounded bg-rose-500/[0.05] border border-rose-500/20 text-xs space-y-1",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("span",{className:"font-mono font-bold text-rose-400",children:U.advisory_id}),o.jsx("span",{className:"badge badge-threat text-[9px]",children:U.severity})]}),o.jsx("p",{className:"text-slate-200 leading-relaxed",children:U.summary}),U.cve_aliases.length>0&&o.jsxs("div",{className:"text-[11px] font-mono text-slate-400 pt-1",children:["CVE Aliases: ",o.jsx("span",{className:"text-slate-300",children:U.cve_aliases.join(", ")})]})]},U.advisory_id))}):o.jsx("p",{className:"text-xs text-slate-400",children:ie.message||"Zero matching vulnerability advisories returned by Google OSV for this exact package version."}),o.jsx("p",{className:"text-[11px] text-slate-500 italic pt-1",children:ie.integrity_note})]})]}),o.jsxs("div",{className:"glass-panel p-5 border-l-4 border-l-rose-500 space-y-4",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3",children:[o.jsxs("div",{children:[o.jsxs("h3",{className:"text-sm font-bold text-white flex items-center gap-2",children:[o.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"}),"Verified Positive Matches Spotlight (6 Packages)"]}),o.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Exact semantic version matches confirmed against active Google OSV feeds in the canonical 1,000 baseline"})]}),o.jsx("span",{className:"badge badge-threat",children:"6 of 1,000 Assessed"})]}),o.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-6 gap-2",children:n.map(U=>{const ce=(C==null?void 0:C.package_name)===U.package_name;return o.jsxs("button",{onClick:()=>Q(U),className:`p-2.5 rounded-lg text-left transition-all border ${ce?"bg-rose-500/20 border-rose-500 text-white shadow-sm ring-1 ring-rose-500/40":"bg-[#0B0F17] border-white/10 hover:border-white/20 text-slate-400 hover:text-slate-200"}`,children:[o.jsx("div",{className:"font-mono font-bold text-xs truncate",children:U.package_name}),o.jsxs("div",{className:"text-[11px] font-mono text-slate-400 mt-1",children:["v",U.canonical_version]}),o.jsx("div",{className:"text-[10px] text-rose-400 mt-1 uppercase font-semibold",children:U.severity})]},U.package_name)})}),C&&o.jsxs("div",{className:"p-4 rounded-xl bg-[#0B0F17] border border-white/10 space-y-3",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2.5",children:[o.jsxs("div",{children:[o.jsx("span",{className:"font-mono text-base font-bold text-white",children:C.package_name}),o.jsxs("span",{className:"text-xs font-mono text-slate-400 ml-2",children:["v",C.canonical_version]})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"badge badge-threat",children:C.advisory_id}),o.jsx("button",{onClick:()=>{s(C.package_name),e("graph3d")},className:"btn-primary text-xs py-1",children:"Locate in 3D Universe →"})]})]}),o.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:C.advisory_summary||"Active vulnerability advisory recorded in OSV feeds."}),o.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono pt-1",children:[o.jsxs("div",{className:"p-2.5 rounded bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-500 text-[11px]",children:"CVE Alias"}),o.jsx("div",{className:"text-rose-400 font-bold mt-0.5",children:C.aliases||"CVE Pending"})]}),o.jsxs("div",{className:"p-2.5 rounded bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-500 text-[11px]",children:"CVSS Severity"}),o.jsx("div",{className:"text-white font-bold mt-0.5",children:C.severity})]}),o.jsxs("div",{className:"p-2.5 rounded bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-500 text-[11px]",children:"M1 Rank (Pure CVE)"}),o.jsxs("div",{className:"text-white font-bold mt-0.5",children:["#",C.m1_rank.toFixed(0)]})]}),o.jsxs("div",{className:"p-2.5 rounded bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-500 text-[11px]",children:"M7 Rank (Hybrid)"}),o.jsxs("div",{className:"text-indigo-400 font-bold mt-0.5",children:["#",C.m7_rank.toFixed(0)]})]})]}),C.trajectory_narrative&&o.jsxs("p",{className:"text-xs text-slate-400 italic bg-[#0F172A] p-2.5 rounded border border-white/5",children:[o.jsx("strong",{children:"Ranking Trajectory:"})," ",C.trajectory_narrative]})]})]}),o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3",children:[o.jsxs("div",{children:[o.jsxs("h3",{className:"text-sm font-semibold text-white flex items-center gap-2",children:[o.jsx(ad,{className:"w-4 h-4 text-indigo-400"}),"Dynamic Risk Prioritization Weight (Model M7)"]}),o.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Balance CVE severity (M1) against topological graph exposure (M5) via parameter α ∈ [0.0, 1.0]"})]}),o.jsxs("div",{className:"font-mono text-xs px-3 py-1 rounded bg-indigo-500/10 border border-indigo-500/30 text-indigo-300",children:["Current α = ",F.toFixed(2)]})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:F,onChange:U=>L(parseFloat(U.target.value)),className:"w-full accent-indigo-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"}),o.jsxs("div",{className:"flex justify-between text-[11px] text-slate-500 font-mono",children:[o.jsx("span",{children:"α = 0.0 (Pure Graph Exposure: M5)"}),o.jsx("span",{children:"α = 0.5 (Balanced Hybrid)"}),o.jsx("span",{children:"α = 1.0 (Pure Vulnerability Severity: M1)"})]})]})]}),o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3",children:[o.jsx("div",{className:"flex items-center gap-1.5 overflow-x-auto pb-1 text-xs",children:["ALL","MATCHED_VULNERABILITY","NO_KNOWN_MATCH","QUERY_FAILED"].map(U=>o.jsx("button",{onClick:()=>{g(U),M(1)},className:`px-3 py-1.5 rounded-md font-medium transition-all ${p===U?"bg-indigo-600 text-white":"bg-[#0B0F17] text-slate-400 hover:text-white border border-white/10"}`,children:U},U))}),o.jsxs("div",{className:"relative min-w-[220px]",children:[o.jsx(cx,{className:"w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5"}),o.jsx("input",{type:"text",placeholder:"Search package name...",value:y,onChange:U=>{_(U.target.value),M(1)},className:"w-full bg-[#0B0F17] border border-white/10 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 font-mono"})]})]}),o.jsx("div",{className:"overflow-x-auto",children:o.jsxs("table",{className:"cyber-table",children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Package Name"}),o.jsx("th",{children:"Version"}),o.jsx("th",{children:"Status"}),o.jsx("th",{children:"Advisories"}),o.jsx("th",{children:"In-Degree"}),o.jsx("th",{children:"PageRank"}),o.jsx("th",{children:"Reach"}),o.jsx("th",{children:"Action"})]})}),o.jsxs("tbody",{children:[l.map(U=>o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-medium text-white",children:U.package_name}),o.jsxs("td",{className:"font-mono text-slate-400 text-xs",children:["v",U.version]}),o.jsx("td",{children:o.jsx("span",{className:`badge ${U.status==="MATCHED_VULNERABILITY"?"badge-threat":U.status==="QUERY_FAILED"?"badge-warning":"badge-neutral"}`,children:U.status})}),o.jsx("td",{children:U.matched_advisories_count>0?o.jsxs("span",{className:"text-xs font-mono text-rose-400 font-bold",children:[U.matched_advisories_count," advisory"]}):o.jsx("span",{className:"text-xs font-mono text-slate-500",children:"—"})}),o.jsx("td",{className:"font-mono text-slate-300",children:U.in_degree_runtime}),o.jsx("td",{className:"font-mono text-slate-400",children:U.pagerank_runtime.toFixed(5)}),o.jsx("td",{className:"font-mono text-slate-300",children:U.downstream_reach}),o.jsx("td",{children:o.jsx("button",{onClick:()=>{s(U.package_name),e("graph3d")},className:"text-xs font-mono text-indigo-400 hover:underline font-semibold",children:"Inspect →"})})]},U.package_name)),l.length===0&&!d&&o.jsx("tr",{children:o.jsx("td",{colSpan:8,className:"text-center py-8 text-slate-500 font-mono text-xs",children:"No packages found matching query filters."})})]})]})}),o.jsxs("div",{className:"flex items-center justify-between text-xs font-mono text-slate-400 pt-3 border-t border-white/5",children:[o.jsxs("div",{children:["Showing ",(v-1)*25+1," to ",Math.min(v*25,S)," of ",S," records"]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("button",{disabled:v<=1,onClick:()=>M(v-1),className:"p-1.5 rounded-lg border border-white/10 hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed",children:o.jsx(j0,{className:"w-4 h-4"})}),o.jsxs("span",{className:"px-2 font-bold text-white",children:["Page ",v," of ",b]}),o.jsx("button",{disabled:v>=b,onClick:()=>M(v+1),className:"p-1.5 rounded-lg border border-white/10 hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed",children:o.jsx(Bs,{className:"w-4 h-4"})})]})]})]})]})},lw=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=Ne.useState("interactive"),[l,u]=Ne.useState("runtime_induced"),[d,f]=Ne.useState("REMOVE_NODE"),[p,g]=Ne.useState("request"),[y,_]=Ne.useState("ammo"),[v,M]=Ne.useState("hoek"),[b,E]=Ne.useState(!1),[S,m]=Ne.useState(null),[F,L]=Ne.useState(null),[C,Q]=Ne.useState([]),[B,O]=Ne.useState("SCEN_NODE_HOEK"),[j,P]=Ne.useState(null),[A,I]=Ne.useState(!1),ie=["request","urllib","debug","hoek","hapi","lodash","chalk"],J=[{src:"ammo",tgt:"hoek"},{src:"hapi",tgt:"ammo"},{src:"coveralls",tgt:"request"}];Ne.useEffect(()=>{ln.getSimulations().then(H=>{Q(H.scenarios)}).catch(H=>console.error("Baseline scenarios load error:",H))},[]),Ne.useEffect(()=>{n==="baseline"&&B&&(I(!0),ln.getSimulationDetail(B).then(H=>{P(H),I(!1)}).catch(H=>{console.error("Baseline detail error:",H),I(!1)}))},[B,n]);const de=async()=>{E(!0),L(null);try{const H={graph_view:l,action_type:d};if(d==="REMOVE_NODE"){if(!p.trim())throw new Error("Please specify a target package to remove.");H.target_node=p.trim()}else{if(!y.trim()||!v.trim())throw new Error("Please specify both source and target packages for the edge.");H.source_package=y.trim(),H.target_package=v.trim()}const he=await ln.runInteractiveSimulation(H);m(he)}catch(H){L(H.message||"Simulation execution failed.")}finally{E(!1)}},fe=()=>{m(null),L(null)};return o.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4",children:[o.jsxs("div",{children:[o.jsxs("h2",{className:"text-xl font-bold tracking-tight text-white flex items-center gap-2",children:[o.jsx(Y0,{className:"w-5 h-5 text-indigo-400"}),"What-If Graph Simulation Engine"]}),o.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Evaluate topological resilience, cascading reach reduction, and dependency blast radius on dynamic in-memory graph models"})]}),o.jsxs("div",{className:"flex items-center p-1 rounded-lg bg-[#0F172A] border border-white/10 text-xs",children:[o.jsx("button",{onClick:()=>r("interactive"),className:`px-3 py-1.5 rounded-md font-medium transition-all ${n==="interactive"?"bg-indigo-600 text-white shadow-sm":"text-slate-400 hover:text-white"}`,children:"Live Simulation Runner"}),o.jsx("button",{onClick:()=>r("baseline"),className:`px-3 py-1.5 rounded-md font-medium transition-all ${n==="baseline"?"bg-indigo-600 text-white shadow-sm":"text-slate-400 hover:text-white"}`,children:"Precomputed Benchmark Scenarios (15)"})]})]}),o.jsx(Ga,{message:"Hypothetical Graph State Modeling: Simulated package node and edge removals represent in-memory structural state transitions over the canonical dependency topology. They do not alter production packages or generate verified pull requests.",variant:"warning"}),n==="interactive"&&o.jsxs("div",{className:"space-y-6",children:[o.jsxs("div",{className:"glass-panel p-5 space-y-5 border-l-4 border-l-indigo-500",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx(od,{className:"w-4 h-4 text-indigo-400"}),o.jsx("h3",{className:"text-sm font-semibold text-white",children:"Configure Simulation Parameters"})]}),o.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Engine: NetworkX In-Memory Clone"})]}),o.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[o.jsxs("div",{children:[o.jsx("label",{className:"block text-xs font-medium text-slate-300 mb-1.5",children:"Graph Scope"}),o.jsxs("select",{value:l,onChange:H=>u(H.target.value),className:"w-full bg-[#0B0F17] border border-white/10 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500",children:[o.jsx("option",{value:"runtime_induced",children:"Runtime Induced Graph (1,000 pkgs, 2,223 edges)"}),o.jsx("option",{value:"all",children:"All Declarations Graph (4,488 nodes incl. external, 14,328 edges)"})]}),o.jsx("p",{className:"text-[11px] text-slate-500 mt-1",children:"Select graph boundary to model."})]}),o.jsxs("div",{children:[o.jsx("label",{className:"block text-xs font-medium text-slate-300 mb-1.5",children:"Intervention Type"}),o.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[o.jsx("button",{type:"button",onClick:()=>f("REMOVE_NODE"),className:`px-3 py-2 rounded-lg text-xs font-medium border text-center transition-all ${d==="REMOVE_NODE"?"bg-indigo-600/20 border-indigo-500 text-indigo-300":"bg-[#0B0F17] border-white/10 text-slate-400 hover:text-white"}`,children:"Remove Package Node"}),o.jsx("button",{type:"button",onClick:()=>f("REMOVE_EDGE"),className:`px-3 py-2 rounded-lg text-xs font-medium border text-center transition-all ${d==="REMOVE_EDGE"?"bg-indigo-600/20 border-indigo-500 text-indigo-300":"bg-[#0B0F17] border-white/10 text-slate-400 hover:text-white"}`,children:"Sever Dependency Edge"})]}),o.jsx("p",{className:"text-[11px] text-slate-500 mt-1",children:"Simulate component removal vs dependency refactor."})]}),o.jsx("div",{children:d==="REMOVE_NODE"?o.jsxs(o.Fragment,{children:[o.jsx("label",{className:"block text-xs font-medium text-slate-300 mb-1.5",children:"Target Package"}),o.jsx("input",{type:"text",value:p,onChange:H=>g(H.target.value),placeholder:"e.g. request, urllib, debug",className:"w-full bg-[#0B0F17] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"}),o.jsxs("div",{className:"flex items-center gap-1.5 mt-1.5 overflow-x-auto pb-0.5",children:[o.jsx("span",{className:"text-[10px] text-slate-500",children:"Presets:"}),ie.map(H=>o.jsx("button",{type:"button",onClick:()=>g(H),className:"px-1.5 py-0.5 rounded bg-white/[0.04] text-[10px] font-mono text-slate-300 hover:text-white hover:bg-white/[0.08]",children:H},H))]})]}):o.jsxs(o.Fragment,{children:[o.jsx("label",{className:"block text-xs font-medium text-slate-300 mb-1.5",children:"Directed Edge (Caller ──► Dependency)"}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("input",{type:"text",value:y,onChange:H=>_(H.target.value),placeholder:"Caller",className:"w-1/2 bg-[#0B0F17] border border-white/10 rounded-lg px-2.5 py-2 text-xs font-mono text-white focus:outline-none focus:border-indigo-500"}),o.jsx("span",{className:"text-slate-500 text-xs",children:"──►"}),o.jsx("input",{type:"text",value:v,onChange:H=>M(H.target.value),placeholder:"Target",className:"w-1/2 bg-[#0B0F17] border border-white/10 rounded-lg px-2.5 py-2 text-xs font-mono text-white focus:outline-none focus:border-indigo-500"})]}),o.jsxs("div",{className:"flex items-center gap-1.5 mt-1.5 overflow-x-auto pb-0.5",children:[o.jsx("span",{className:"text-[10px] text-slate-500",children:"Presets:"}),J.map((H,he)=>o.jsxs("button",{type:"button",onClick:()=>{_(H.src),M(H.tgt)},className:"px-1.5 py-0.5 rounded bg-white/[0.04] text-[10px] font-mono text-slate-300 hover:text-white",children:[H.src,"→",H.tgt]},he))]})]})})]}),o.jsxs("div",{className:"flex items-center justify-between pt-2 border-t border-white/5",children:[o.jsx("span",{className:"text-xs text-slate-400",children:"Click to compute exact NetworkX topological deltas and affected downstream packages."}),o.jsxs("div",{className:"flex items-center gap-2",children:[S&&o.jsxs("button",{onClick:fe,className:"btn-secondary text-xs",children:[o.jsx(lx,{className:"w-3.5 h-3.5"}),"Reset"]}),o.jsx("button",{onClick:de,disabled:b,className:"btn-primary text-xs",children:b?o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"}),"Computing Graph Deltas..."]}):o.jsxs(o.Fragment,{children:[o.jsx(Jd,{className:"w-3.5 h-3.5 fill-current"}),"Run Simulation"]})})]})]}),F&&o.jsxs("div",{className:"p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2",children:[o.jsx(es,{className:"w-4 h-4 shrink-0"}),o.jsx("span",{children:F})]})]}),S&&o.jsxs("div",{className:"space-y-5 animate-fadeIn",children:[o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[o.jsx("span",{className:"badge badge-primary",children:S.action_type}),o.jsx("span",{className:"badge badge-neutral",children:S.graph_view})]}),o.jsxs("h3",{className:"text-base font-bold text-white font-mono flex items-center gap-2",children:["Simulated Target: ",o.jsx("span",{className:"text-indigo-400",children:S.target})]})]}),o.jsxs("div",{className:"text-right",children:[o.jsxs("span",{className:"text-xs font-mono text-emerald-400 flex items-center gap-1",children:[o.jsx(Zd,{className:"w-4 h-4"})," Simulation Converged"]}),o.jsx("span",{className:"text-[11px] text-slate-400 font-mono",children:"In-Memory Execution"})]})]}),o.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3",children:[o.jsxs("div",{className:"p-3.5 rounded-lg bg-[#0B0F17] border border-white/5",children:[o.jsx("div",{className:"text-[11px] text-slate-400",children:"Total Nodes"}),o.jsx("div",{className:"text-xl font-bold text-white font-mono mt-1",children:S.metrics.post_nodes}),o.jsxs("div",{className:`text-xs font-mono mt-1 ${S.metrics.delta_nodes<0?"text-rose-400":"text-slate-400"}`,children:[S.metrics.delta_nodes," node delta"]})]}),o.jsxs("div",{className:"p-3.5 rounded-lg bg-[#0B0F17] border border-white/5",children:[o.jsx("div",{className:"text-[11px] text-slate-400",children:"Total Edges"}),o.jsx("div",{className:"text-xl font-bold text-white font-mono mt-1",children:S.metrics.post_edges}),o.jsxs("div",{className:`text-xs font-mono mt-1 ${S.metrics.delta_edges<0?"text-rose-400":"text-slate-400"}`,children:[S.metrics.delta_edges," edge delta"]})]}),o.jsxs("div",{className:"p-3.5 rounded-lg bg-[#0B0F17] border border-white/5",children:[o.jsx("div",{className:"text-[11px] text-slate-400",children:"Giant Component (WCC)"}),o.jsx("div",{className:"text-xl font-bold text-white font-mono mt-1",children:S.metrics.post_largest_wcc_size}),o.jsxs("div",{className:`text-xs font-mono mt-1 ${S.metrics.delta_largest_wcc_size<0?"text-amber-400":"text-slate-400"}`,children:[S.metrics.delta_largest_wcc_size," pkgs shift"]})]}),o.jsxs("div",{className:"p-3.5 rounded-lg bg-[#0B0F17] border border-white/5",children:[o.jsx("div",{className:"text-[11px] text-slate-400",children:"Affected Packages"}),o.jsx("div",{className:"text-xl font-bold text-indigo-400 font-mono mt-1",children:S.metrics.affected_nodes_count}),o.jsx("div",{className:"text-xs text-slate-400 mt-1",children:"Direct & transitive callers"})]})]})]}),o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[o.jsxs("h4",{className:"text-sm font-semibold text-white flex items-center gap-2",children:[o.jsx(br,{className:"w-4 h-4 text-indigo-400"}),"Top Affected Downstream Packages (",S.affected_nodes.length,")"]}),o.jsx("span",{className:"text-xs text-slate-400",children:"Packages whose dependency chains were directly or transitively severed"})]}),o.jsx("div",{className:"overflow-x-auto",children:o.jsxs("table",{className:"cyber-table",children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Package Name"}),o.jsx("th",{children:"Relationship"}),o.jsx("th",{children:"Pre In-Deg"}),o.jsx("th",{children:"Post In-Deg"}),o.jsx("th",{children:"Pre Out-Deg"}),o.jsx("th",{children:"Post Out-Deg"}),o.jsx("th",{children:"Inspect"})]})}),o.jsxs("tbody",{children:[S.affected_nodes.map(H=>o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-medium text-white",children:H.package_name}),o.jsx("td",{children:o.jsx("span",{className:`badge ${H.relationship.includes("DIRECT")?"badge-threat":"badge-neutral"}`,children:H.relationship})}),o.jsx("td",{className:"font-mono text-slate-300",children:H.pre_in_degree}),o.jsx("td",{className:"font-mono text-slate-300",children:H.post_in_degree}),o.jsx("td",{className:"font-mono text-slate-300",children:H.pre_out_degree}),o.jsx("td",{className:"font-mono text-indigo-400 font-semibold",children:H.post_out_degree}),o.jsx("td",{children:o.jsx("button",{onClick:()=>{s(H.package_name),e("graph3d")},className:"text-xs text-indigo-400 hover:underline flex items-center gap-1 font-mono",children:"View in 3D →"})})]},H.package_name)),S.affected_nodes.length===0&&o.jsx("tr",{children:o.jsx("td",{colSpan:7,className:"text-center py-6 text-slate-500 font-mono text-xs",children:"No downstream dependents were severed by this simulation."})})]})]})})]})]})]}),n==="baseline"&&o.jsxs("div",{className:"space-y-6",children:[o.jsxs("div",{className:"glass-panel p-4 space-y-3",children:[o.jsx("div",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wide",children:"Select Precomputed Research Scenario"}),o.jsx("div",{className:"flex items-center gap-2 overflow-x-auto pb-1.5",children:C.map(H=>{const he=H.scenario_id===B;return o.jsxs("button",{onClick:()=>O(H.scenario_id),className:`p-3 rounded-lg text-xs font-mono text-left whitespace-nowrap transition-all border shrink-0 ${he?"bg-indigo-600/20 border-indigo-500 text-white shadow-sm ring-1 ring-indigo-500/40":"bg-[#0B0F17] border-white/10 hover:border-white/20 text-slate-400 hover:text-slate-200"}`,children:[o.jsxs("div",{className:"flex items-center justify-between gap-3",children:[o.jsx("span",{className:"font-semibold text-white",children:H.scenario_id}),o.jsx("span",{className:"badge badge-neutral text-[9px]",children:H.scenario_type})]}),o.jsxs("div",{className:"text-[11px] text-slate-400 mt-1",children:["Target: ",H.target_node||`${H.source_package}→${H.target_package}`," • ΔEdges: ",H.delta_edges]})]},H.scenario_id)})})]}),j&&o.jsxs("div",{className:"space-y-5 animate-fadeIn",children:[o.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-indigo-500",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[o.jsx("span",{className:"badge badge-primary",children:j.scenario_type}),o.jsx("span",{className:"badge badge-safe",children:j.execution_status})]}),o.jsx("h3",{className:"text-base font-bold text-white font-mono",children:j.scenario_id}),o.jsx("p",{className:"text-xs text-slate-300 mt-1",children:j.description})]}),o.jsxs("div",{className:"text-right",children:[o.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Affected Packages:"}),o.jsx("div",{className:"text-xl font-bold text-indigo-400 font-mono",children:j.metrics.affected_nodes_count})]})]}),o.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono",children:[o.jsxs("div",{className:"p-3 rounded-lg bg-[#0B0F17] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[11px]",children:"Nodes (Pre / Post)"}),o.jsxs("div",{className:"text-base font-bold text-white mt-1",children:[j.metrics.baseline_nodes," → ",j.metrics.post_nodes]}),o.jsxs("div",{className:"text-rose-400 text-[11px] mt-1",children:["Δ ",j.metrics.delta_nodes]})]}),o.jsxs("div",{className:"p-3 rounded-lg bg-[#0B0F17] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[11px]",children:"Edges (Pre / Post)"}),o.jsxs("div",{className:"text-base font-bold text-white mt-1",children:[j.metrics.baseline_edges," → ",j.metrics.post_edges]}),o.jsxs("div",{className:"text-rose-400 text-[11px] mt-1",children:["Δ ",j.metrics.delta_edges]})]}),o.jsxs("div",{className:"p-3 rounded-lg bg-[#0B0F17] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[11px]",children:"Giant Component Size"}),o.jsxs("div",{className:"text-base font-bold text-white mt-1",children:[j.metrics.baseline_largest_wcc_size," → ",j.metrics.post_largest_wcc_size]}),o.jsxs("div",{className:"text-amber-400 text-[11px] mt-1",children:["Δ ",j.metrics.delta_wcc_size]})]}),o.jsxs("div",{className:"p-3 rounded-lg bg-[#0B0F17] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[11px]",children:"Isolate Nodes Created"}),o.jsxs("div",{className:"text-base font-bold text-white mt-1",children:["+",j.metrics.delta_isolates," isolates"]}),o.jsx("div",{className:"text-slate-400 text-[11px] mt-1",children:"Orphaned packages"})]})]})]}),o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[o.jsxs("h4",{className:"text-sm font-semibold text-white flex items-center gap-2",children:[o.jsx(br,{className:"w-4 h-4 text-indigo-400"}),"Affected Nodes in Scenario (",j.affected_nodes.length,")"]}),o.jsx("span",{className:"text-xs text-slate-400",children:"Precomputed reachability shifts"})]}),o.jsx("div",{className:"overflow-x-auto",children:o.jsxs("table",{className:"cyber-table",children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Package Name"}),o.jsx("th",{children:"Change Type"}),o.jsx("th",{children:"Pre In-Deg"}),o.jsx("th",{children:"Post In-Deg"}),o.jsx("th",{children:"Δ In-Deg"}),o.jsx("th",{children:"Pre Reach"}),o.jsx("th",{children:"Post Reach"}),o.jsx("th",{children:"Inspect"})]})}),o.jsx("tbody",{children:j.affected_nodes.map(H=>o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-medium text-white",children:H.package_name}),o.jsx("td",{children:o.jsx("span",{className:"badge badge-neutral text-[10px]",children:H.change_type})}),o.jsx("td",{className:"font-mono text-slate-300",children:H.pre_in_degree}),o.jsx("td",{className:"font-mono text-slate-300",children:H.post_in_degree}),o.jsx("td",{className:"font-mono text-rose-400 font-semibold",children:H.delta_in_degree}),o.jsx("td",{className:"font-mono text-slate-300",children:H.pre_downstream_reach}),o.jsx("td",{className:"font-mono text-indigo-400 font-semibold",children:H.post_downstream_reach}),o.jsx("td",{children:o.jsx("button",{onClick:()=>{s(H.package_name),e("graph3d")},className:"text-xs text-indigo-400 hover:underline font-mono",children:"Inspect →"})})]},H.package_name))})]})})]})]})]})]})},ex=`{
  "name": "enterprise-portal-service",
  "version": "2.4.0",
  "dependencies": {
    "express": "^4.18.2",
    "request": "2.88.2",
    "urllib": "^2.38.0",
    "lodash": "^4.17.21",
    "body-parser": "^1.20.1",
    "debug": "^4.3.4"
  },
  "devDependencies": {
    "mocha": "^10.2.0",
    "chai": "^4.3.7"
  }
}`,cw=`{
  "name": "modern-microservice",
  "version": "1.0.0",
  "dependencies": {
    "chalk": "^5.0.0",
    "commander": "^10.0.0",
    "semver": "^7.5.0",
    "uuid": "^9.0.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0"
  }
}`,uw=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=Ne.useState(ex),[l,u]=Ne.useState(!1),[d,f]=Ne.useState(null),[p,g]=Ne.useState(null),y=async()=>{u(!0),g(null);try{const v=await ln.analyzeProject({manifest_content:n,project_label:"Imported Manifest"});f(v)}catch(v){g(v.message||"Failed to analyze project manifest.")}finally{u(!1)}},_=v=>{var E;const M=(E=v.target.files)==null?void 0:E[0];if(!M)return;const b=new FileReader;b.onload=S=>{var F;const m=(F=S.target)==null?void 0:F.result;r(m),g(null)},b.readAsText(M)};return o.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4",children:[o.jsxs("div",{children:[o.jsxs("h2",{className:"text-xl font-bold tracking-tight text-white flex items-center gap-2",children:[o.jsx(Qd,{className:"w-5 h-5 text-indigo-400"}),"Project Dependency Manifest Analyzer"]}),o.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["Import an external ",o.jsx("code",{className:"text-slate-300 font-mono",children:"package.json"})," to evaluate vulnerability overlap and topological exposure against the SentinelGraph knowledge graph"]})]}),o.jsx("div",{className:"flex items-center gap-2",children:o.jsxs("label",{className:"btn-secondary text-xs cursor-pointer",children:[o.jsx(K0,{className:"w-3.5 h-3.5"}),"Upload File",o.jsx("input",{type:"file",accept:".json",onChange:_,className:"hidden"})]})})]}),o.jsx(Ga,{message:"Strict In-Memory Isolation: Uploaded manifests and parsed dependency trees are evaluated strictly in transient memory. No external packages are installed, no scripts are executed, and no data is merged into the frozen canonical research baseline.",variant:"info"}),o.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-indigo-500",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx(z0,{className:"w-4 h-4 text-indigo-400"}),o.jsxs("h3",{className:"text-sm font-semibold text-white",children:["Project Manifest (",o.jsx("span",{className:"font-mono text-xs",children:"package.json"}),")"]})]}),o.jsxs("div",{className:"flex items-center gap-2 text-xs",children:[o.jsx("span",{className:"text-slate-400",children:"Load Template:"}),o.jsx("button",{type:"button",onClick:()=>r(ex),className:"px-2 py-1 rounded bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 font-medium",children:"Enterprise App (Vulnerabilities)"}),o.jsx("button",{type:"button",onClick:()=>r(cw),className:"px-2 py-1 rounded bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 font-medium",children:"Clean Service"})]})]}),o.jsx("textarea",{value:n,onChange:v=>r(v.target.value),rows:9,className:"w-full bg-[#0B0F17] border border-white/10 rounded-lg p-3 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500 leading-relaxed resize-y",placeholder:"Paste package.json contents here..."}),o.jsxs("div",{className:"flex items-center justify-between pt-1",children:[o.jsxs("span",{className:"text-xs text-slate-500",children:["Supports standard npm ",o.jsx("span",{className:"font-mono",children:"dependencies"})," and ",o.jsx("span",{className:"font-mono",children:"devDependencies"}),"."]}),o.jsx("button",{onClick:y,disabled:l,className:"btn-primary text-xs",children:l?o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"}),"Cross-Referencing Knowledge Base..."]}):o.jsxs(o.Fragment,{children:[o.jsx(Jd,{className:"w-3.5 h-3.5 fill-current"}),"Analyze Project Manifest"]})})]}),p&&o.jsxs("div",{className:"p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2",children:[o.jsx(es,{className:"w-4 h-4 shrink-0"}),o.jsx("span",{children:p})]})]}),d&&o.jsxs("div",{className:"space-y-6 animate-fadeIn",children:[o.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4",children:[o.jsxs("div",{className:"p-4 rounded-xl bg-[#0F172A] border border-white/10",children:[o.jsx("div",{className:"text-xs text-slate-400",children:"Total Dependencies"}),o.jsx("div",{className:"text-2xl font-bold text-white font-mono mt-1",children:d.summary.total_dependencies}),o.jsxs("div",{className:"text-[11px] text-slate-400 mt-1",children:[d.summary.runtime_dependencies," runtime • ",d.summary.dev_dependencies," dev"]})]}),o.jsxs("div",{className:"p-4 rounded-xl bg-[#0F172A] border border-white/10",children:[o.jsx("div",{className:"text-xs text-slate-400",children:"Canonical Overlap"}),o.jsxs("div",{className:"text-2xl font-bold text-indigo-400 font-mono mt-1",children:[d.summary.canonical_overlap_pct,"%"]}),o.jsxs("div",{className:"text-[11px] text-slate-400 mt-1",children:[d.summary.canonical_overlap_count," of ",d.summary.total_dependencies," in 1,000 baseline"]})]}),o.jsxs("div",{className:`p-4 rounded-xl border ${d.summary.vulnerable_dependencies_count>0?"bg-rose-500/10 border-rose-500/30":"bg-[#0F172A] border-white/10"}`,children:[o.jsx("div",{className:"text-xs text-slate-400",children:"Confirmed Vulnerabilities"}),o.jsx("div",{className:`text-2xl font-bold font-mono mt-1 ${d.summary.vulnerable_dependencies_count>0?"text-rose-400":"text-emerald-400"}`,children:d.summary.vulnerable_dependencies_count}),o.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:d.summary.vulnerable_dependencies_count>0?"Matches verified advisory":"Zero known matches"})]}),o.jsxs("div",{className:"p-4 rounded-xl bg-[#0F172A] border border-white/10",children:[o.jsx("div",{className:"text-xs text-slate-400",children:"Composite Risk Score"}),o.jsxs("div",{className:"text-2xl font-bold text-amber-400 font-mono mt-1",children:[d.summary.composite_exposure_score," / 100"]}),o.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:"Topological + advisory exposure"})]})]}),d.vulnerable_packages.length>0&&o.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-rose-500",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[o.jsxs("h4",{className:"text-sm font-semibold text-white flex items-center gap-2",children:[o.jsx(Ws,{className:"w-4 h-4 text-rose-400"}),"Confirmed Vulnerable Packages in Project (",d.vulnerable_packages.length,")"]}),o.jsx("span",{className:"badge badge-threat",children:"Action Required"})]}),o.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:d.vulnerable_packages.map(v=>o.jsxs("div",{className:"p-4 rounded-lg bg-rose-500/[0.06] border border-rose-500/20 space-y-2.5",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("span",{className:"font-mono font-bold text-white text-sm",children:v.package_name}),o.jsx("span",{className:"badge badge-threat",children:v.severity})]}),o.jsxs("div",{className:"text-xs text-slate-300 font-mono",children:["Declared Range: ",o.jsx("span",{className:"text-white font-semibold",children:v.declared_version_range}),v.canonical_assessed_version&&o.jsxs("span",{children:[" • Assessed: ",o.jsx("span",{className:"text-rose-300",children:v.canonical_assessed_version})]})]}),o.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:v.advisory_summary||"Active security advisory detected in canonical database."}),o.jsxs("div",{className:"flex items-center justify-between pt-2 border-t border-rose-500/20 text-xs font-mono",children:[o.jsxs("span",{className:"text-slate-400",children:["Blast Radius: ",v.downstream_reach," pkgs"]}),o.jsx("button",{onClick:()=>{s(v.package_name),e("graph3d")},className:"text-rose-400 hover:text-rose-300 hover:underline flex items-center gap-1 font-semibold",children:"Inspect in 3D Universe →"})]})]},v.package_name))})]}),o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[o.jsxs("h4",{className:"text-sm font-semibold text-white flex items-center gap-2",children:[o.jsx(br,{className:"w-4 h-4 text-indigo-400"}),"Parsed Project Dependencies Breakdown (",d.dependencies.length,")"]}),o.jsx("span",{className:"text-xs text-slate-400",children:"Cross-referenced against SentinelGraph"})]}),o.jsx("div",{className:"overflow-x-auto",children:o.jsxs("table",{className:"cyber-table",children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Package Name"}),o.jsx("th",{children:"Declared Range"}),o.jsx("th",{children:"Type"}),o.jsx("th",{children:"SentinelGraph Baseline"}),o.jsx("th",{children:"In-Degree"}),o.jsx("th",{children:"Downstream Reach"}),o.jsx("th",{children:"Risk (M7)"}),o.jsx("th",{children:"Action"})]})}),o.jsx("tbody",{children:d.dependencies.map(v=>o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-medium text-white",children:v.package_name}),o.jsx("td",{className:"font-mono text-slate-300 text-xs",children:v.declared_version_range}),o.jsx("td",{children:o.jsx("span",{className:"badge badge-neutral text-[10px]",children:v.dep_type})}),o.jsx("td",{children:o.jsx("span",{className:`badge ${v.is_vulnerable?"badge-threat":v.in_canonical_baseline?"badge-safe":"badge-neutral"}`,children:v.is_vulnerable?"MATCHED_VULNERABILITY":v.in_canonical_baseline?"CANONICAL (NO KNOWN MATCH)":"EXTERNAL (UNASSESSED)"})}),o.jsx("td",{className:"font-mono text-slate-300",children:v.in_degree_runtime}),o.jsx("td",{className:"font-mono text-slate-300",children:v.downstream_reach}),o.jsx("td",{className:"font-mono font-semibold text-indigo-400",children:v.in_canonical_baseline?v.m7_score.toFixed(3):"—"}),o.jsx("td",{children:v.in_canonical_baseline?o.jsx("button",{onClick:()=>{s(v.package_name),e("graph3d")},className:"text-xs text-indigo-400 hover:underline font-mono",children:"View Node →"}):o.jsx("span",{className:"text-xs text-slate-600 font-mono",children:"External"})})]},v.package_name))})]})})]})]})]})},dw=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=Ne.useState([]),[l,u]=Ne.useState([]),[d,f]=Ne.useState("SOL-01"),[p,g]=Ne.useState("ALL"),[y,_]=Ne.useState(!0);Ne.useEffect(()=>{Promise.all([ln.getOptimizations(),ln.getBudgetSensitivity()]).then(([m,F])=>{r(m.solutions),u(F.sensitivity_records),m.solutions.length>0&&f(m.solutions[0].solution_id),_(!1)}).catch(m=>console.error("Optimization load error:",m))},[]);const v=n.find(m=>m.solution_id===d),M=n.filter(m=>p==="ALL"?!0:m.cost_model===p),b=m=>{g(m);const F=n.filter(L=>m==="ALL"||L.cost_model===m);F.length>0&&!F.some(L=>L.solution_id===d)&&f(F[0].solution_id)},E=m=>{switch(m){case"EXACT_OPTIMAL":return"Exact ILP";case"GREEDY_EFFICIENCY":return"Greedy Heuristic";case"RANK_M7":return"Rank Baseline (M7)";case"RANK_M1":return"Rank Baseline (M1)";default:return m}},S=m=>{const L=m.solution_id.split("_").find(C=>C.startsWith("B"))||`B${m.budget}`;return`${E(m.method)} • ${L}`};return o.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[o.jsxs("div",{className:"flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/5 pb-3",children:[o.jsxs("div",{children:[o.jsxs("h2",{className:"text-xl font-bold tracking-tight text-white font-mono flex items-center gap-2",children:[o.jsx(rx,{className:"w-5 h-5 text-violet-400"}),"REMEDIATION OPTIMIZATION & PARETO TRADEOFFS"]}),o.jsx("p",{className:"text-xs text-slate-400",children:"Combinatorial ILP & greedy heuristic solvers optimizing structural mitigation under budget constraints"})]}),o.jsx("div",{className:"flex items-center gap-2",children:o.jsx("span",{className:"text-xs font-mono text-violet-400 px-3 py-1 rounded bg-violet-500/10 border border-violet-500/30",children:"16 Precomputed Solutions Available"})})]}),o.jsx(Ga,{message:"Hypothetical Optimization Heuristics: Modeled effort units (1.0 uniform cost, degree-weighted complexity) represent mathematical heuristics over static dependency graphs. They do NOT represent verified pull requests, developer refactoring hours, or semantic compatibility checks.",variant:"warning"}),o.jsxs("div",{className:"glass-panel p-4 space-y-3",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[o.jsx("div",{className:"text-xs font-mono font-semibold text-slate-300 uppercase tracking-wide",children:"Select Optimization Solution Run"}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Cost Model:"}),o.jsxs("select",{value:p,onChange:m=>b(m.target.value),className:"bg-[#070B14] border border-white/10 rounded-lg px-2.5 py-1 text-xs text-slate-300 font-mono focus:outline-none focus:border-cyan-500",children:[o.jsx("option",{value:"ALL",children:"All Cost Models (16)"}),o.jsx("option",{value:"UNIFORM",children:"Uniform Cost Model (11)"}),o.jsx("option",{value:"BY_TYPE",children:"By Type Cost Model (3)"}),o.jsx("option",{value:"BY_DEGREE",children:"By Degree Cost Model (2)"})]})]})]}),o.jsx("div",{className:"flex items-center gap-2.5 overflow-x-auto pb-1.5 pt-0.5",children:M.map(m=>{const F=m.solution_id===d;return o.jsxs("button",{onClick:()=>f(m.solution_id),className:`p-3 rounded-lg text-xs font-mono text-left whitespace-nowrap transition-all border shrink-0 ${F?"bg-violet-500/20 border-violet-500 text-white shadow-lg shadow-violet-500/15 ring-1 ring-violet-500/50":"bg-[#090E1A] border-white/10 hover:border-white/20 text-slate-400 hover:text-slate-200"}`,children:[o.jsxs("div",{className:"flex items-center justify-between gap-3",children:[o.jsx("span",{className:"font-bold text-white text-xs",children:S(m)}),o.jsx("span",{className:"badge badge-violet text-[9px]",children:m.solver_status})]}),o.jsxs("div",{className:"text-[11px] text-slate-400 mt-1.5 flex items-center gap-2",children:[o.jsxs("span",{children:["Budget: ",o.jsx("strong",{className:"text-slate-200",children:m.budget})]}),o.jsx("span",{children:"•"}),o.jsxs("span",{children:["Cost: ",o.jsx("strong",{className:"text-slate-200",children:m.total_cost.toFixed(1)})]}),o.jsx("span",{children:"•"}),o.jsxs("span",{children:["Mitigated: ",o.jsxs("strong",{className:"text-emerald-400",children:["+",m.reach_mitigated_total]})]})]})]},m.solution_id)})})]}),v&&o.jsxs("div",{className:"space-y-6",children:[o.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-violet-500",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[o.jsx("span",{className:"badge badge-violet",children:E(v.method)}),o.jsxs("span",{className:"badge badge-cyan",children:[v.cost_model," COST MODEL"]})]}),o.jsx("h3",{className:"text-base font-bold text-white font-mono",children:v.solution_id}),o.jsxs("p",{className:"text-xs text-slate-300 mt-1",children:["Objective: ",v.objective_type]})]}),o.jsxs("div",{className:"text-right",children:[o.jsx("div",{className:"text-[11px] font-mono text-slate-400",children:"Solver Status:"}),o.jsxs("div",{className:"text-sm font-mono font-bold text-emerald-400 flex items-center justify-end gap-1",children:[o.jsx(Zd,{className:"w-3.5 h-3.5"})," ",v.solver_status," (",v.computation_time_ms.toFixed(1)," ms)"]})]})]}),o.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono",children:[o.jsxs("div",{className:"p-3 rounded-lg bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[11px]",children:"Budget Consumption"}),o.jsxs("div",{className:"text-base font-bold text-white mt-1",children:[v.total_cost.toFixed(1)," / ",v.budget.toFixed(1)]}),o.jsxs("div",{className:"text-[11px] text-cyan-400 mt-1",children:[(v.budget_utilized<=1?v.budget_utilized*100:v.budget_utilized).toFixed(1),"% utilized"]})]}),o.jsxs("div",{className:"p-3 rounded-lg bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[11px]",children:"Actions Selected"}),o.jsxs("div",{className:"text-base font-bold text-white mt-1",children:[v.actions_selected_count," actions"]}),o.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:"From candidate pool"})]}),o.jsxs("div",{className:"p-3 rounded-lg bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[11px]",children:"Total Reach Mitigated"}),o.jsx("div",{className:"text-base font-bold text-emerald-400 mt-1",children:v.reach_mitigated_total}),o.jsxs("div",{className:"text-[11px] text-slate-400 mt-1",children:[v.packages_reach_reduced," packages benefited"]})]}),o.jsxs("div",{className:"p-3 rounded-lg bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[11px]",children:"Advisories Addressed"}),o.jsxs("div",{className:"text-base font-bold text-rose-400 mt-1",children:[v.positive_advisories_addressed," of 6"]}),o.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:"Known positive matches"})]})]})]}),o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-white/5 pb-3",children:[o.jsxs("h4",{className:"text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2",children:[o.jsx(Nl,{className:"w-4 h-4 text-violet-400"}),"Funded Remediation Actions (",v.actions.length,")"]}),o.jsx("span",{className:"text-[11px] font-mono text-slate-400",children:"Order of execution priority"})]}),o.jsx("div",{className:"overflow-x-auto",children:o.jsxs("table",{className:"cyber-table",children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Action ID"}),o.jsx("th",{children:"Action Type"}),o.jsx("th",{children:"Target Package / Edge"}),o.jsx("th",{children:"Cost Allocated"}),o.jsx("th",{children:"Vulnerability Status"}),o.jsx("th",{children:"Standalone Reach Mitigated"}),o.jsx("th",{children:"Inspect"})]})}),o.jsxs("tbody",{children:[v.actions.map(m=>o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-bold text-violet-300",children:m.action_id}),o.jsx("td",{children:o.jsx("span",{className:"badge badge-neutral text-[10px]",children:m.action_type})}),o.jsx("td",{className:"font-mono text-white font-medium",children:m.target_entity}),o.jsxs("td",{className:"font-mono text-slate-300",children:[m.cost_allocated.toFixed(1)," units"]}),o.jsx("td",{children:o.jsx("span",{className:`badge ${m.vulnerability_status==="MATCHED_VULNERABILITY"?"badge-threat":"badge-neutral"}`,children:m.vulnerability_status})}),o.jsx("td",{className:"font-mono text-emerald-400 font-bold",children:m.standalone_reach_mitigated}),o.jsx("td",{children:o.jsx("button",{onClick:()=>{s(m.target_entity.split(" ")[0]),e("graph3d")},className:"text-xs font-mono text-cyan-400 hover:underline",children:"View Node →"})})]},m.action_id)),v.actions.length===0&&o.jsx("tr",{children:o.jsx("td",{colSpan:7,className:"text-center py-6 text-slate-500 font-mono text-xs",children:"Zero actions funded under this budget tier."})})]})]})})]}),o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-white/5 pb-3",children:[o.jsxs("h4",{className:"text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2",children:[o.jsx($0,{className:"w-4 h-4 text-cyan-400"}),"Budget Sensitivity & Diminishing Marginal Returns"]}),o.jsx("span",{className:"text-[11px] font-mono text-slate-400",children:"Empirical Pareto Frontier Table (Uniform Cost Model)"})]}),o.jsx("div",{className:"overflow-x-auto",children:o.jsxs("table",{className:"cyber-table",children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Budget Tier"}),o.jsx("th",{children:"Cost Model"}),o.jsx("th",{children:"Solver Method"}),o.jsx("th",{children:"Total Cost"}),o.jsx("th",{children:"Actions Funded"}),o.jsx("th",{children:"Reach Mitigated"}),o.jsx("th",{children:"Advisories Addressed"}),o.jsx("th",{children:"Marginal Gain"}),o.jsx("th",{children:"Inspect Run"})]})}),o.jsx("tbody",{children:l.slice(0,10).map((m,F)=>o.jsxs("tr",{children:[o.jsxs("td",{className:"font-mono font-bold text-white",children:["Tier ",m.budget_tier.toFixed(1)]}),o.jsx("td",{className:"font-mono text-xs text-slate-400",children:m.cost_model}),o.jsx("td",{children:o.jsx("span",{className:"badge badge-neutral text-[9px]",children:E(m.solver_method)})}),o.jsx("td",{className:"font-mono text-slate-300",children:m.total_cost.toFixed(1)}),o.jsx("td",{className:"font-mono text-slate-300",children:m.selected_actions_count}),o.jsx("td",{className:"font-mono text-emerald-400 font-bold",children:m.reach_mitigated}),o.jsx("td",{className:"font-mono text-rose-400",children:m.advisories_addressed}),o.jsxs("td",{className:"font-mono text-cyan-400 font-semibold",children:["+",m.marginal_gain.toFixed(2)]}),o.jsx("td",{children:o.jsx("button",{onClick:()=>{const L=n.find(C=>Math.abs(C.budget-m.budget_tier)<.001&&C.cost_model===m.cost_model);L&&(f(L.solution_id),window.scrollTo({top:180,behavior:"smooth"}))},className:"text-xs font-mono text-violet-400 hover:text-violet-300 hover:underline",children:"Load Solution →"})})]},F))})]})})]})]})]})},hw=({onNavigateTab:s})=>{const[e,n]=Ne.useState(null);return Ne.useEffect(()=>{ln.getAbout().then(r=>n(r))},[]),o.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[o.jsxs("div",{className:"border-b border-white/5 pb-3",children:[o.jsxs("h2",{className:"text-xl font-bold tracking-tight text-white font-mono flex items-center gap-2",children:[o.jsx(sx,{className:"w-5 h-5 text-cyan-400"}),"RESEARCH METHODOLOGY & ARCHITECTURAL SPECIFICATION"]}),o.jsx("p",{className:"text-xs text-slate-400",children:"Formal academic foundations, graph orientation conventions, scoring algorithms, and scientific limitations"})]}),o.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex items-center gap-2 border-b border-white/5 pb-2.5",children:[o.jsx(Il,{className:"w-4 h-4 text-cyan-400"}),o.jsx("h3",{className:"text-xs font-mono font-bold text-white uppercase tracking-wider",children:"Graph Direction & Topological Conventions"})]}),o.jsxs("div",{className:"space-y-3 text-xs leading-relaxed text-slate-300",children:[o.jsxs("div",{className:"p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/30 font-mono",children:[o.jsx("strong",{className:"text-cyan-300",children:"Edge Direction (A -> B):"}),o.jsx("div",{className:"my-2 p-2 rounded bg-[#060911] border border-white/5 text-[11px] text-center text-cyan-400",children:"Package A [Consumer / Caller] ────► Package B [Dependency / Library]"}),o.jsxs("p",{className:"text-slate-300",children:["A directed edge from Package A to Package B denotes that ",o.jsx("em",{children:"Package A declares a dependency on Package B"}),"."]})]}),o.jsxs("ul",{className:"space-y-2 list-disc list-inside text-slate-400 font-mono text-[11px]",children:[o.jsxs("li",{children:[o.jsx("strong",{className:"text-slate-200",children:"In-Degree (N_in):"})," Count of packages declaring a direct dependency on this package. Directly measures immediate blast radius."]}),o.jsxs("li",{children:[o.jsx("strong",{className:"text-slate-200",children:"Out-Degree (N_out):"})," Count of packages this package depends upon. Measures inherited transitive attack surface."]}),o.jsxs("li",{children:[o.jsx("strong",{className:"text-slate-200",children:"PageRank:"})," Power-iteration centrality measuring how recursive structural authority concentrates in this package."]}),o.jsxs("li",{children:[o.jsx("strong",{className:"text-slate-200",children:"Downstream Reach:"})," Total unique packages reachable in the reverse dependency graph (full cascading blast radius)."]})]}),s&&o.jsx("button",{onClick:()=>s("graph3d"),className:"text-xs font-mono text-cyan-400 hover:underline flex items-center gap-1 pt-1",children:"Inspect Topological Graph in 3D Universe →"})]})]}),o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex items-center gap-2 border-b border-white/5 pb-2.5",children:[o.jsx(ux,{className:"w-4 h-4 text-rose-400"}),o.jsx("h3",{className:"text-xs font-mono font-bold text-white uppercase tracking-wider",children:"Vulnerability Assessment Semantics"})]}),o.jsxs("div",{className:"space-y-2.5 text-xs",children:[o.jsxs("div",{className:"p-3 rounded-lg bg-rose-500/10 border border-rose-500/25",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("span",{className:"font-mono font-bold text-rose-400",children:"MATCHED_VULNERABILITY (n=6)"}),o.jsx("span",{className:"badge badge-threat text-[9px]",children:"Verified Threat"})]}),o.jsxs("p",{className:"text-[11px] text-slate-300 mt-1",children:["Exact semantic version matched an active, non-withdrawn Google OSV advisory. Verified packages: ",o.jsx("code",{className:"text-rose-300",children:"hoek"}),", ",o.jsx("code",{className:"text-rose-300",children:"ammo"}),", ",o.jsx("code",{className:"text-rose-300",children:"hapi"}),", ",o.jsx("code",{className:"text-rose-300",children:"node-forge"}),", ",o.jsx("code",{className:"text-rose-300",children:"urllib"}),", ",o.jsx("code",{className:"text-rose-300",children:"request"}),"."]}),s&&o.jsx("button",{onClick:()=>s("vulnerabilities"),className:"mt-2 text-xs font-mono text-rose-300 hover:underline flex items-center gap-1 font-semibold",children:"View 6 Positives in Vulnerability Intel →"})]}),o.jsxs("div",{className:"p-3 rounded-lg bg-slate-800/40 border border-white/5",children:[o.jsx("span",{className:"font-mono font-bold text-slate-300",children:"NO_KNOWN_MATCH (n=994)"}),o.jsxs("p",{className:"text-[11px] text-slate-400 mt-1",children:["No matching advisory found in OSV feeds for this version. ",o.jsx("em",{children:"Crucially, absence of advisory evidence is NOT proof of security."})]})]}),o.jsxs("div",{className:"p-3 rounded-lg bg-amber-500/10 border border-amber-500/25",children:[o.jsx("span",{className:"font-mono font-bold text-amber-400",children:"QUERY_FAILED (n=2)"}),o.jsxs("p",{className:"text-[11px] text-slate-300 mt-1",children:["Metadata collection from npm registry failed (",o.jsx("code",{className:"text-amber-300",children:"@types/inquirer"}),", ",o.jsx("code",{className:"text-amber-300",children:"inquirer"}),"). Strictly segregated from negative outcomes."]})]})]})]})]}),o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2.5",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx(br,{className:"w-4 h-4 text-violet-400"}),o.jsx("h3",{className:"text-xs font-mono font-bold text-white uppercase tracking-wider",children:"Risk Prioritization Models (M1 through M8)"})]}),s&&o.jsx("button",{onClick:()=>s("vulnerabilities"),className:"text-xs font-mono text-violet-400 hover:underline flex items-center gap-1",children:"Interactive α-Slider & Model Comparison →"})]}),o.jsx("div",{className:"overflow-x-auto",children:o.jsxs("table",{className:"cyber-table",children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Model ID"}),o.jsx("th",{children:"Model Designation"}),o.jsx("th",{children:"Mathematical Formulation"}),o.jsx("th",{children:"Academic Purpose"})]})}),o.jsxs("tbody",{children:[o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-bold text-white",children:"M1"}),o.jsx("td",{className:"font-mono text-xs text-slate-300",children:"Maximum OSV Severity"}),o.jsx("td",{className:"font-mono text-xs text-cyan-400",children:"max(MappedSeverity(a)) ∈ [0.0, 1.0]"}),o.jsx("td",{className:"text-xs text-slate-400",children:"Traditional CVE/OSV advisory triage ranking"})]}),o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-bold text-white",children:"M2"}),o.jsx("td",{className:"font-mono text-xs text-slate-300",children:"Runtime PageRank Percentile"}),o.jsx("td",{className:"font-mono text-xs text-cyan-400",children:"PctRank(PageRank_runtime)"}),o.jsx("td",{className:"text-xs text-slate-400",children:"Pure graph centrality triage"})]}),o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-bold text-white",children:"M3"}),o.jsx("td",{className:"font-mono text-xs text-slate-300",children:"Runtime In-Degree Percentile"}),o.jsx("td",{className:"font-mono text-xs text-cyan-400",children:"PctRank(InDegree_runtime)"}),o.jsx("td",{className:"text-xs text-slate-400",children:"Direct popularity triage"})]}),o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-bold text-white",children:"M4"}),o.jsx("td",{className:"font-mono text-xs text-slate-300",children:"Runtime Downstream Reach"}),o.jsx("td",{className:"font-mono text-xs text-cyan-400",children:"PctRank(DownstreamReach_runtime)"}),o.jsx("td",{className:"text-xs text-slate-400",children:"Full transitive blast radius"})]}),o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-bold text-white",children:"M5"}),o.jsx("td",{className:"font-mono text-xs text-slate-300",children:"Composite Exposure Baseline"}),o.jsx("td",{className:"font-mono text-xs text-cyan-400",children:"(M2 + M3 + M4) / 3"}),o.jsx("td",{className:"text-xs text-slate-400",children:"Equal-weighted average of PR, In-Degree, and Reach percentiles"})]}),o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-bold text-white",children:"M6"}),o.jsx("td",{className:"font-mono text-xs text-slate-300",children:"Gated Remediation Multiplier"}),o.jsx("td",{className:"font-mono text-xs text-rose-400",children:"S_vuln · (1 + S_graph)"}),o.jsx("td",{className:"text-xs text-slate-400",children:"Zeroes unlabelled nodes; graph structure breaks ties among confirmed flaws"})]}),o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-bold text-white",children:"M7"}),o.jsx("td",{className:"font-mono text-xs text-slate-300",children:"Additive Hybrid Model"}),o.jsx("td",{className:"font-mono text-xs text-cyan-400",children:"α·S_vuln + (1 - α)·S_graph"}),o.jsx("td",{className:"text-xs text-slate-400",children:"Additive hybrid (default α = 0.5) for proactive attack-surface monitoring"})]}),o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-bold text-white",children:"M8"}),o.jsx("td",{className:"font-mono text-xs text-slate-300",children:"All-Declarations Sensitivity"}),o.jsx("td",{className:"font-mono text-xs text-violet-400",children:"S_vuln · (1 + S_graph_all)"}),o.jsx("td",{className:"text-xs text-slate-400",children:"Sensitivity variant testing dev/peer/optional dependency distortion"})]})]})]})})]}),o.jsxs("div",{className:"glass-panel p-5 space-y-3 border-l-4 border-l-amber-500",children:[o.jsxs("div",{className:"flex items-center gap-2 border-b border-white/5 pb-2.5",children:[o.jsx(O0,{className:"w-4 h-4 text-amber-400"}),o.jsx("h3",{className:"text-xs font-mono font-bold text-white uppercase tracking-wider",children:"Scientific Limitations & Boundary Disclosures"})]}),o.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300 leading-relaxed",children:[o.jsxs("div",{className:"space-y-1",children:[o.jsx("strong",{className:"text-amber-300 font-mono",children:"1. Open-World Graph Truncation:"}),o.jsx("p",{className:"text-slate-400",children:"Dependencies pointing outside the canonical 1,000 package population are modeled as boundary leaves in induced views."})]}),o.jsxs("div",{className:"space-y-1",children:[o.jsx("strong",{className:"text-amber-300 font-mono",children:"2. Static Package-Level Topologies:"}),o.jsx("p",{className:"text-slate-400",children:"SentinelGraph evaluates package manifest declarations, not dynamic execution call-trees or dead-code elimination."})]}),o.jsxs("div",{className:"space-y-1",children:[o.jsx("strong",{className:"text-amber-300 font-mono",children:"3. No Zero-Day Synthesis:"}),o.jsx("p",{className:"text-slate-400",children:"The platform matches published advisories (CVE/GHSA) and measures structural exposure; it does not claim zero-day forecasting."})]}),o.jsxs("div",{className:"space-y-1",children:[o.jsx("strong",{className:"text-amber-300 font-mono",children:"4. Hypothetical Remediation Heuristics:"}),o.jsx("p",{className:"text-slate-400",children:"Simulations and optimization actions represent mathematical graph state transitions, not verified production code refactorings."})]})]})]})]})},fw=()=>{const[s,e]=Ne.useState("predict"),[n,r]=Ne.useState([]),[l,u]=Ne.useState("CatBoost"),[d,f]=Ne.useState("VIEW_B"),[p,g]=Ne.useState(null),[y,_]=Ne.useState(null),[v,M]=Ne.useState("chalk"),[b,E]=Ne.useState("5.3.0"),[S,m]=Ne.useState(0),[F,L]=Ne.useState(10),[C,Q]=Ne.useState(0),[B,O]=Ne.useState(0),[j,P]=Ne.useState(null),[A,I]=Ne.useState(!1),[ie,J]=Ne.useState(null),[de,fe]=Ne.useState(!0),[H,he]=Ne.useState(null);Ne.useEffect(()=>{let R=!0;return fe(!0),Promise.allSettled([ln.getSixModels(),ln.getBestModel(),ln.getMLMetrics()]).then(([Z,Ae,$])=>{R&&(Z.status==="fulfilled"&&(r(Z.value.metrics),u(Z.value.selected_model)),Ae.status==="fulfilled"&&g(Ae.value),$.status==="fulfilled"&&_($.value),fe(!1))}).catch(Z=>{R&&(he(Z.message||"Failed to load ML artifacts."),fe(!1))}),()=>{R=!1}},[]);const U=(R,Z,Ae,$,pe=0,Ee=0)=>{M(R),E(Z),m(Ae),L($),Q(pe),O(Ee),J(null)},ce=async()=>{I(!0),J(null);try{const R=await ln.predictExposure({package_name:v,latest_version:b,direct_dependencies_count:S,dev_dependencies_count:F,peer_dependencies_count:C,optional_dependencies_count:B},!0);P(R)}catch(R){J(R.message||"Prediction execution failed.")}finally{I(!1)}};Ne.useEffect(()=>{j||ce()},[]);const oe=n.filter(R=>d==="ALL"?!0:d==="VIEW_B"?R.view.includes("View B"):d==="VIEW_A"?R.view.includes("View A"):!0);return o.jsxs("div",{className:"space-y-6 max-w-7xl mx-auto pb-12",children:[o.jsxs("div",{className:"glass-panel p-6 space-y-4 border-l-4 border-l-[#D4FF32]",children:[o.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4",children:[o.jsxs("div",{className:"space-y-1",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"text-[10px] font-mono font-bold text-[#D4FF32] bg-[#D4FF32]/10 px-2 py-0.5 rounded border border-[#D4FF32]/20 uppercase",children:"Machine Learning Module"}),o.jsx("span",{className:"text-[10px] font-mono text-slate-400",children:"Six Evaluated Approaches • Calibrated CatBoost In Production"})]}),o.jsx("h1",{className:"text-xl md:text-2xl font-extrabold text-white tracking-tight",children:"Topological Exposure Prediction & Model Benchmark"}),o.jsx("p",{className:"text-xs text-slate-400",children:"Inference pipeline predicting transitive supply chain blast radius (≥ 8 dependents) from publish-time manifest metadata."})]}),o.jsx("div",{className:"flex items-center gap-2",children:o.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-black/40 border border-white/10 flex items-center gap-2 text-xs font-mono",children:[o.jsx(Nl,{className:"w-3.5 h-3.5 text-[#D4FF32]"}),o.jsx("span",{className:"text-slate-400",children:"Production Model:"}),o.jsx("span",{className:"text-white font-bold",children:l}),o.jsx("span",{className:"text-[#D4FF32] text-[11px]",children:"(τ*=0.29)"})]})})]}),o.jsxs("div",{className:"p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3.5",children:[o.jsx(es,{className:"w-5 h-5 text-amber-400 shrink-0 mt-0.5"}),o.jsxs("div",{className:"space-y-1 text-xs",children:[o.jsx("div",{className:"font-bold text-amber-300 font-mono tracking-wide uppercase",children:"Scientific Framing & Boundary Notice"}),o.jsx("p",{className:"text-amber-200/90 font-medium leading-relaxed",children:'"Offline experiment. Predicts a graph-derived label from manifest metadata. Weak but real signal; not used by the risk scores."'}),o.jsxs("p",{className:"text-slate-300 text-[11px] leading-relaxed pt-1",children:[o.jsx("strong",{children:"Exposure Prominence vs. Vulnerability:"})," This ML pipeline predicts whether a package will occupy the top ~20% of downstream dependency blast radius in the verified runtime network (transitive reach ≥ 8),",o.jsx("strong",{children:" NOT whether a package contains security vulnerabilities (CVEs)"}),". Manifest signals (such as dependency counts and SemVer stability) reflect developer usage patterns, not software defect frequency. All M1–M8 risk prioritizations and remediation knapsack solvers operate strictly independently."]})]})]}),o.jsxs("div",{className:"flex items-center gap-2 pt-2 border-t border-white/5 overflow-x-auto text-xs font-mono",children:[o.jsxs("button",{onClick:()=>e("predict"),className:`px-3.5 py-2 rounded-lg font-bold transition-all flex items-center gap-2 ${s==="predict"?"bg-[#D4FF32] text-[#07080C] shadow-sm":"text-slate-400 hover:text-white hover:bg-white/[0.04]"}`,children:[o.jsx(G0,{className:"w-3.5 h-3.5"}),"Live Exposure Predictor"]}),o.jsxs("button",{onClick:()=>e("six_models"),className:`px-3.5 py-2 rounded-lg font-bold transition-all flex items-center gap-2 ${s==="six_models"?"bg-[#D4FF32] text-[#07080C] shadow-sm":"text-slate-400 hover:text-white hover:bg-white/[0.04]"}`,children:[o.jsx(ad,{className:"w-3.5 h-3.5"}),"Six-Model Benchmark"]}),o.jsxs("button",{onClick:()=>e("best_model"),className:`px-3.5 py-2 rounded-lg font-bold transition-all flex items-center gap-2 ${s==="best_model"?"bg-[#D4FF32] text-[#07080C] shadow-sm":"text-slate-400 hover:text-white hover:bg-white/[0.04]"}`,children:[o.jsx(od,{className:"w-3.5 h-3.5"}),"Best Model & Selection Rationale"]}),o.jsxs("button",{onClick:()=>e("nine_models"),className:`px-3.5 py-2 rounded-lg font-bold transition-all flex items-center gap-2 ${s==="nine_models"?"bg-[#D4FF32] text-[#07080C] shadow-sm":"text-slate-400 hover:text-white hover:bg-white/[0.04]"}`,children:[o.jsx(br,{className:"w-3.5 h-3.5"}),"Historical Baseline (9 Models)"]})]})]}),s==="predict"&&o.jsx("div",{className:"space-y-6",children:o.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[o.jsxs("div",{className:"lg:col-span-5 glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx(Qd,{className:"w-4 h-4 text-[#D4FF32]"}),o.jsx("h3",{className:"text-sm font-bold text-white font-mono uppercase tracking-wide",children:"Package Manifest Input"})]}),o.jsx("span",{className:"text-[10px] text-slate-500 font-mono",children:"11 Pure Manifest Predictors"})]}),o.jsxs("div",{className:"space-y-1.5",children:[o.jsx("label",{className:"text-[10px] font-mono text-slate-400 uppercase tracking-wider",children:"Load Preset Scenarios:"}),o.jsxs("div",{className:"flex flex-wrap gap-1.5",children:[o.jsx("button",{type:"button",onClick:()=>U("chalk","5.3.0",0,10,0,0),className:"px-2 py-1 rounded bg-white/[0.04] hover:bg-[#D4FF32]/20 hover:text-[#D4FF32] text-[11px] font-mono text-slate-300 border border-white/5 transition-all",children:"chalk (High Reach=54)"}),o.jsx("button",{type:"button",onClick:()=>U("semver","7.6.3",0,8,0,0),className:"px-2 py-1 rounded bg-white/[0.04] hover:bg-[#D4FF32]/20 hover:text-[#D4FF32] text-[11px] font-mono text-slate-300 border border-white/5 transition-all",children:"semver (High Reach=67)"}),o.jsx("button",{type:"button",onClick:()=>U("picomatch","4.0.2",0,12,0,0),className:"px-2 py-1 rounded bg-white/[0.04] hover:bg-[#D4FF32]/20 hover:text-[#D4FF32] text-[11px] font-mono text-slate-300 border border-white/5 transition-all",children:"picomatch (High Reach=96)"}),o.jsx("button",{type:"button",onClick:()=>U("express","4.18.2",28,16,0,0),className:"px-2 py-1 rounded bg-white/[0.04] hover:bg-[#D4FF32]/20 hover:text-[#D4FF32] text-[11px] font-mono text-slate-300 border border-white/5 transition-all",children:"express (Low Reach=5)"}),o.jsx("button",{type:"button",onClick:()=>U("internal-auth-service","0.9.1",4,18,1,0),className:"px-2 py-1 rounded bg-white/[0.04] hover:bg-cyan-500/20 hover:text-cyan-400 text-[11px] font-mono text-slate-300 border border-white/5 transition-all",children:"custom-app (External)"})]})]}),o.jsxs("div",{className:"space-y-3 pt-2",children:[o.jsxs("div",{children:[o.jsx("label",{className:"text-[11px] font-mono text-slate-400 block mb-1",children:"Package Name"}),o.jsx("input",{type:"text",value:v,onChange:R=>M(R.target.value),className:"w-full bg-[#07080C] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#D4FF32]",placeholder:"e.g. lodash, @babel/core"})]}),o.jsxs("div",{children:[o.jsx("label",{className:"text-[11px] font-mono text-slate-400 block mb-1",children:"Latest Version (SemVer)"}),o.jsx("input",{type:"text",value:b,onChange:R=>E(R.target.value),className:"w-full bg-[#07080C] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#D4FF32]",placeholder:"e.g. 1.0.0, 0.4.2"})]}),o.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[o.jsxs("div",{children:[o.jsx("label",{className:"text-[11px] font-mono text-slate-400 block mb-1",children:"Direct Dependencies"}),o.jsx("input",{type:"number",min:"0",value:S,onChange:R=>m(Math.max(0,parseInt(R.target.value)||0)),className:"w-full bg-[#07080C] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#D4FF32]"})]}),o.jsxs("div",{children:[o.jsx("label",{className:"text-[11px] font-mono text-slate-400 block mb-1",children:"Dev Dependencies"}),o.jsx("input",{type:"number",min:"0",value:F,onChange:R=>L(Math.max(0,parseInt(R.target.value)||0)),className:"w-full bg-[#07080C] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#D4FF32]"})]})]}),o.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[o.jsxs("div",{children:[o.jsx("label",{className:"text-[11px] font-mono text-slate-400 block mb-1",children:"Peer Dependencies"}),o.jsx("input",{type:"number",min:"0",value:C,onChange:R=>Q(Math.max(0,parseInt(R.target.value)||0)),className:"w-full bg-[#07080C] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#D4FF32]"})]}),o.jsxs("div",{children:[o.jsx("label",{className:"text-[11px] font-mono text-slate-400 block mb-1",children:"Optional Dependencies"}),o.jsx("input",{type:"number",min:"0",value:B,onChange:R=>O(Math.max(0,parseInt(R.target.value)||0)),className:"w-full bg-[#07080C] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#D4FF32]"})]})]})]}),ie&&o.jsx("div",{className:"p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs",children:ie}),o.jsx("button",{type:"button",onClick:ce,disabled:A,className:"w-full btn-primary text-xs flex items-center justify-center gap-2 mt-2",children:A?o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"w-3.5 h-3.5 border-2 border-[#07080C]/30 border-t-[#07080C] rounded-full animate-spin"}),"Running In-Memory Inference..."]}):o.jsxs(o.Fragment,{children:[o.jsx(Nl,{className:"w-4 h-4 fill-current"}),"Predict Systemic Exposure"]})})]}),o.jsx("div",{className:"lg:col-span-7 space-y-6",children:j?o.jsxs("div",{className:"glass-panel p-5 space-y-5 animate-fadeIn",children:[o.jsxs("div",{className:`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${j.predicted_label===1?"bg-rose-500/10 border-rose-500/30 text-rose-200":"bg-emerald-500/10 border-emerald-500/30 text-emerald-200"}`,children:[o.jsxs("div",{className:"space-y-1",children:[o.jsx("div",{className:"text-[10px] font-mono uppercase tracking-wider opacity-80",children:"Predicted Exposure Classification"}),o.jsxs("div",{className:"text-lg font-extrabold font-mono tracking-tight flex items-center gap-2",children:[j.exposure_classification,j.predicted_label===1?o.jsx(es,{className:"w-5 h-5 text-rose-400"}):o.jsx(Zd,{className:"w-5 h-5 text-emerald-400"})]})]}),o.jsxs("div",{className:"text-right sm:text-right",children:[o.jsx("div",{className:"text-[10px] font-mono uppercase tracking-wider opacity-80",children:"Confidence Tier"}),o.jsxs("div",{className:"text-sm font-bold font-mono",children:[j.confidence_tier," Confidence"]})]})]}),o.jsxs("div",{className:"p-4 rounded-xl bg-black/40 border border-white/10 space-y-2",children:[o.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[o.jsx("span",{className:"text-slate-400",children:"Calibrated Exposure Probability:"}),o.jsxs("span",{className:"text-white font-bold",children:[(j.calibrated_probability*100).toFixed(2),"%"]})]}),o.jsx("div",{className:"relative w-full h-3 bg-white/10 rounded-full overflow-hidden",children:o.jsx("div",{className:`h-full transition-all duration-500 rounded-full ${j.predicted_label===1?"bg-rose-500":"bg-emerald-500"}`,style:{width:`${Math.min(100,j.calibrated_probability*100)}%`}})}),o.jsxs("div",{className:"flex items-center justify-between text-[10px] font-mono text-slate-500",children:[o.jsx("span",{children:"0%"}),o.jsxs("span",{className:"text-amber-400 font-bold",children:["Calibrated Threshold τ* = ",j.decision_threshold.toFixed(2)]}),o.jsx("span",{children:"100%"})]})]}),j.ground_truth&&o.jsxs("div",{className:"p-4 rounded-xl bg-black/40 border border-white/10 space-y-3",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-2",children:[o.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono font-bold text-white uppercase",children:[o.jsx(Xp,{className:"w-3.5 h-3.5 text-[#D4FF32]"}),"Empirical Graph Ground-Truth Comparison"]}),j.ground_truth.ground_truth_available&&o.jsx("span",{className:`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${j.ground_truth.prediction_matches_actual?"bg-emerald-500/20 text-emerald-400 border border-emerald-500/30":"bg-rose-500/20 text-rose-400 border border-rose-500/30"}`,children:j.ground_truth.assessment})]}),j.ground_truth.ground_truth_available?o.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono",children:[o.jsxs("div",{className:"p-2.5 rounded bg-white/[0.02] border border-white/5",children:[o.jsx("span",{className:"text-[10px] text-slate-500 block uppercase",children:"Measured Reach"}),o.jsx("span",{className:"text-white font-bold text-sm",children:j.ground_truth.measured_downstream_reach}),o.jsx("span",{className:"text-[10px] text-slate-500 block",children:"runtime dependents"})]}),o.jsxs("div",{className:"p-2.5 rounded bg-white/[0.02] border border-white/5",children:[o.jsx("span",{className:"text-[10px] text-slate-500 block uppercase",children:"Measured In-Degree"}),o.jsx("span",{className:"text-white font-bold text-sm",children:j.ground_truth.measured_in_degree}),o.jsx("span",{className:"text-[10px] text-slate-500 block",children:"direct callers"})]}),o.jsxs("div",{className:"p-2.5 rounded bg-white/[0.02] border border-white/5",children:[o.jsx("span",{className:"text-[10px] text-slate-500 block uppercase",children:"Measured PageRank"}),o.jsx("span",{className:"text-white font-bold text-sm",children:j.ground_truth.measured_pagerank}),o.jsx("span",{className:"text-[10px] text-slate-500 block",children:"α=0.85 centrality"})]}),o.jsxs("div",{className:"p-2.5 rounded bg-white/[0.02] border border-white/5",children:[o.jsx("span",{className:"text-[10px] text-slate-500 block uppercase",children:"Observed Tier"}),o.jsx("span",{className:"text-white font-bold text-xs truncate",title:j.ground_truth.ground_truth_exposure,children:j.ground_truth.ground_truth_exposure}),o.jsxs("span",{className:"text-[10px] text-slate-500 block",children:["Y=",j.ground_truth.ground_truth_label]})]})]}):o.jsx("div",{className:"p-3 rounded bg-white/[0.02] text-xs text-slate-400",children:j.ground_truth.note})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsx("div",{className:"text-xs font-mono font-bold text-slate-400 uppercase tracking-wide",children:"Extracted Manifest Predictors (X):"}),o.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono",children:Object.entries(j.extracted_features).map(([R,Z])=>o.jsxs("div",{className:"p-2 rounded bg-white/[0.02] border border-white/5 flex justify-between items-center",children:[o.jsxs("span",{className:"text-slate-500 truncate mr-2",title:R,children:[R,":"]}),o.jsx("span",{className:"text-white font-bold",children:Z})]},R))})]}),j.warnings&&j.warnings.length>0&&o.jsxs("div",{className:"p-3 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs space-y-1",children:[o.jsxs("div",{className:"font-bold flex items-center gap-1.5 font-mono",children:[o.jsx(es,{className:"w-3.5 h-3.5"}),"Input Diagnostics:"]}),j.warnings.map((R,Z)=>o.jsxs("div",{children:["• ",R]},Z))]})]}):o.jsx("div",{className:"glass-panel p-12 text-center text-slate-500 text-xs font-mono",children:"Loading prediction engine..."})})]})}),s==="six_models"&&o.jsxs("div",{className:"glass-panel p-6 space-y-5 animate-fadeIn",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4",children:[o.jsxs("div",{children:[o.jsxs("h3",{className:"text-sm font-bold text-white font-mono uppercase tracking-wide flex items-center gap-2",children:[o.jsx(ad,{className:"w-4 h-4 text-[#D4FF32]"}),"Six Evaluated Machine Learning Approaches"]}),o.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Evaluated under identical stratified partitions (700 Train / 150 Val / 150 Test) with training-only MaxAbs scaling."})]}),o.jsxs("div",{className:"flex items-center gap-1.5 bg-black/40 p-1 rounded-lg border border-white/10 text-xs font-mono",children:[o.jsx("button",{onClick:()=>f("VIEW_B"),className:`px-2.5 py-1 rounded transition-all ${d==="VIEW_B"?"bg-[#D4FF32] text-[#07080C] font-bold":"text-slate-400 hover:text-white"}`,children:"View B (Tuned τ*)"}),o.jsx("button",{onClick:()=>f("VIEW_A"),className:`px-2.5 py-1 rounded transition-all ${d==="VIEW_A"?"bg-[#D4FF32] text-[#07080C] font-bold":"text-slate-400 hover:text-white"}`,children:"View A (Default 0.50)"}),o.jsx("button",{onClick:()=>f("ALL"),className:`px-2.5 py-1 rounded transition-all ${d==="ALL"?"bg-[#D4FF32] text-[#07080C] font-bold":"text-slate-400 hover:text-white"}`,children:"All Views"})]})]}),o.jsx("div",{className:"overflow-x-auto",children:o.jsxs("table",{className:"w-full text-left text-xs font-mono border-collapse",children:[o.jsx("thead",{children:o.jsxs("tr",{className:"border-b border-white/10 bg-white/[0.02] text-slate-400 text-[11px]",children:[o.jsx("th",{className:"py-2.5 px-3",children:"Model Approach"}),o.jsx("th",{className:"py-2.5 px-3",children:"Evaluation View"}),o.jsx("th",{className:"py-2.5 px-3",children:"τ"}),o.jsx("th",{className:"py-2.5 px-3",children:"Accuracy"}),o.jsx("th",{className:"py-2.5 px-3",children:"Precision"}),o.jsx("th",{className:"py-2.5 px-3",children:"Recall"}),o.jsx("th",{className:"py-2.5 px-3",children:"F1-Score"}),o.jsx("th",{className:"py-2.5 px-3",children:"PR-AUC"}),o.jsx("th",{className:"py-2.5 px-3",children:"ROC-AUC"}),o.jsx("th",{className:"py-2.5 px-3",children:"TP/FP/TN/FN"}),o.jsx("th",{className:"py-2.5 px-3",children:"Train Time"})]})}),o.jsx("tbody",{className:"divide-y divide-white/5",children:oe.map((R,Z)=>{const Ae=R.model_name===l&&R.view.includes("View B");return o.jsxs("tr",{className:`hover:bg-white/[0.02] transition-colors ${Ae?"bg-[#D4FF32]/5 border-l-2 border-l-[#D4FF32]":""}`,children:[o.jsxs("td",{className:"py-2.5 px-3 font-bold text-white flex items-center gap-2",children:[R.model_name,Ae&&o.jsx("span",{className:"text-[9px] px-1.5 py-0.5 rounded bg-[#D4FF32]/20 text-[#D4FF32] border border-[#D4FF32]/30 font-bold uppercase",children:"Selected"})]}),o.jsx("td",{className:"py-2.5 px-3 text-slate-300",children:R.view}),o.jsx("td",{className:"py-2.5 px-3 text-amber-400 font-bold",children:R.decision_threshold.toFixed(2)}),o.jsxs("td",{className:"py-2.5 px-3 text-slate-200",children:[(R.accuracy*100).toFixed(1),"%"]}),o.jsxs("td",{className:"py-2.5 px-3 text-slate-200",children:[(R.precision*100).toFixed(1),"%"]}),o.jsxs("td",{className:"py-2.5 px-3 text-slate-200",children:[(R.recall*100).toFixed(1),"%"]}),o.jsx("td",{className:`py-2.5 px-3 font-bold ${Ae?"text-[#D4FF32]":"text-white"}`,children:R.f1_score.toFixed(4)}),o.jsx("td",{className:"py-2.5 px-3 text-slate-300",children:R.pr_auc.toFixed(4)}),o.jsx("td",{className:"py-2.5 px-3 text-slate-300",children:R.roc_auc.toFixed(4)}),o.jsxs("td",{className:"py-2.5 px-3 text-slate-400",children:[R.true_positives,"/",R.false_positives,"/",R.true_negatives,"/",R.false_negatives]}),o.jsxs("td",{className:"py-2.5 px-3 text-slate-500",children:[R.training_time_seconds.toFixed(2),"s"]})]},Z)})})]})}),o.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 text-xs",children:[o.jsxs("div",{className:"p-4 rounded-xl bg-black/40 border border-white/10 space-y-1.5",children:[o.jsxs("div",{className:"font-bold text-white font-mono flex items-center gap-1.5",children:[o.jsx(ox,{className:"w-4 h-4 text-[#D4FF32]"}),"Class Imbalance & Threshold Calibration"]}),o.jsx("p",{className:"text-slate-400 leading-relaxed text-[11px]",children:"Under the empirical 19.6% positive prior, View A (τ=0.50) collapses into degenerate majority-class predictions (80% accuracy with 0% recall and F1=0.00). Calibrating decision thresholds on the validation set (τ* &approx; 0.22–0.29) restores balanced positive detection (recall ≥ 50%)."})]}),o.jsxs("div",{className:"p-4 rounded-xl bg-black/40 border border-white/10 space-y-1.5",children:[o.jsxs("div",{className:"font-bold text-white font-mono flex items-center gap-1.5",children:[o.jsx(Nl,{className:"w-4 h-4 text-[#D4FF32]"}),"Individual vs. Ensemble Hybrid Performance"]}),o.jsx("p",{className:"text-slate-400 leading-relaxed text-[11px]",children:"While the hybrid ensemble (CatBoost + Extra Trees) achieves the highest raw discrimination (ROC-AUC 0.6789), standalone CatBoost significantly outperforms the ensemble on F1-score (0.4225 vs. 0.3662) and precision (36.6% vs. 31.7%), demonstrating that ensembles do not uniformly improve performance under small, imbalanced distributions."})]})]})]}),s==="best_model"&&p&&o.jsx("div",{className:"space-y-6 animate-fadeIn",children:o.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[o.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-[#D4FF32]",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx(od,{className:"w-4 h-4 text-[#D4FF32]"}),o.jsx("h3",{className:"text-sm font-bold text-white font-mono uppercase",children:"Selected Model Artifact"})]}),o.jsxs("span",{className:"text-[10px] font-mono text-[#D4FF32] bg-[#D4FF32]/10 px-2 py-0.5 rounded",children:["v",p.model_metadata.version]})]}),o.jsxs("div",{className:"space-y-3 text-xs font-mono",children:[o.jsxs("div",{children:[o.jsx("span",{className:"text-slate-500 block",children:"Model Architecture:"}),o.jsxs("span",{className:"text-white font-bold text-sm",children:[p.model_metadata.selected_model," (",p.model_metadata.algorithm_class,")"]})]}),o.jsxs("div",{children:[o.jsx("span",{className:"text-slate-500 block",children:"Calibrated Decision Threshold:"}),o.jsxs("span",{className:"text-amber-400 font-bold",children:["τ* = ",p.model_metadata.calibrated_decision_threshold.toFixed(2)]})]}),o.jsxs("div",{children:[o.jsx("span",{className:"text-slate-500 block",children:"Trained & Validated Metrics (View B):"}),o.jsxs("div",{className:"grid grid-cols-3 gap-2 pt-1 text-slate-300",children:[o.jsxs("div",{className:"p-2 rounded bg-black/40 border border-white/5",children:["F1-Score: ",o.jsx("span",{className:"text-white font-bold",children:p.model_metadata.performance_summary.view_b_calibrated.f1_score.toFixed(4)})]}),o.jsxs("div",{className:"p-2 rounded bg-black/40 border border-white/5",children:["Precision: ",o.jsx("span",{className:"text-white font-bold",children:p.model_metadata.performance_summary.view_b_calibrated.precision.toFixed(4)})]}),o.jsxs("div",{className:"p-2 rounded bg-black/40 border border-white/5",children:["Recall: ",o.jsx("span",{className:"text-white font-bold",children:p.model_metadata.performance_summary.view_b_calibrated.recall.toFixed(4)})]})]})]})]}),o.jsxs("div",{className:"p-3.5 rounded-lg bg-black/50 border border-white/10 text-xs text-slate-300 space-y-1 leading-relaxed",children:[o.jsx("span",{className:"text-[10px] font-mono font-bold text-slate-400 uppercase block",children:"Selection Rationale:"}),o.jsx("p",{className:"text-[11px] text-slate-300",children:p.model_metadata.selection_rationale})]})]}),o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx(Xp,{className:"w-4 h-4 text-cyan-400"}),o.jsx("h3",{className:"text-sm font-bold text-white font-mono uppercase",children:"11-Feature Invariance Contract"})]}),o.jsx("span",{className:"text-[10px] font-mono text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded",children:"Zero Network Leakage"})]}),o.jsx("div",{className:"space-y-2 max-h-[380px] overflow-y-auto pr-1",children:p.feature_schema.features.map((R,Z)=>o.jsxs("div",{className:"p-2 rounded bg-white/[0.02] border border-white/5 text-xs font-mono",children:[o.jsx("div",{className:"flex items-center justify-between text-white font-bold",children:o.jsxs("span",{children:[Z+1,". ",R]})}),o.jsx("p",{className:"text-[10px] text-slate-400 mt-0.5",children:p.feature_schema.feature_descriptions[R]||"Manifest predictor"})]},R))})]})]})}),s==="nine_models"&&o.jsxs("div",{className:"glass-panel p-6 space-y-5 animate-fadeIn",children:[o.jsx("div",{className:"flex items-center justify-between border-b border-white/10 pb-4",children:o.jsxs("div",{children:[o.jsxs("h3",{className:"text-sm font-bold text-white font-mono uppercase tracking-wide flex items-center gap-2",children:[o.jsx(br,{className:"w-4 h-4 text-indigo-400"}),"Historical 9-Model Benchmark (Coursework Baseline)"]}),o.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Archival benchmark comparing 7 PySpark MLlib models and 2 native boosting libraries from all_model_metrics.csv."})]})}),y?o.jsx("div",{className:"overflow-x-auto",children:o.jsxs("table",{className:"w-full text-left text-xs font-mono border-collapse",children:[o.jsx("thead",{children:o.jsxs("tr",{className:"border-b border-white/10 bg-white/[0.02] text-slate-400 text-[11px]",children:[o.jsx("th",{className:"py-2.5 px-3",children:"#"}),o.jsx("th",{className:"py-2.5 px-3",children:"Model Name"}),o.jsx("th",{className:"py-2.5 px-3",children:"Family / Library"}),o.jsx("th",{className:"py-2.5 px-3",children:"View"}),o.jsx("th",{className:"py-2.5 px-3",children:"τ"}),o.jsx("th",{className:"py-2.5 px-3",children:"Accuracy"}),o.jsx("th",{className:"py-2.5 px-3",children:"Precision"}),o.jsx("th",{className:"py-2.5 px-3",children:"Recall"}),o.jsx("th",{className:"py-2.5 px-3",children:"F1-Score"}),o.jsx("th",{className:"py-2.5 px-3",children:"PR-AUC"}),o.jsx("th",{className:"py-2.5 px-3",children:"ROC-AUC"}),o.jsx("th",{className:"py-2.5 px-3",children:"TP/FP/TN/FN"})]})}),o.jsx("tbody",{className:"divide-y divide-white/5",children:y.metrics.map((R,Z)=>o.jsxs("tr",{className:"hover:bg-white/[0.02] transition-colors",children:[o.jsx("td",{className:"py-2 px-3 text-slate-500",children:R.model_id}),o.jsx("td",{className:"py-2 px-3 font-bold text-white",children:R.model_name}),o.jsxs("td",{className:"py-2 px-3 text-slate-400 text-[11px]",children:[R.algorithm_family," (",R.implementation_library,")"]}),o.jsx("td",{className:"py-2 px-3 text-slate-300",children:R.evaluation_view}),o.jsx("td",{className:"py-2 px-3 text-amber-400 font-bold",children:R.decision_threshold.toFixed(2)}),o.jsxs("td",{className:"py-2 px-3 text-slate-200",children:[(R.accuracy*100).toFixed(1),"%"]}),o.jsxs("td",{className:"py-2 px-3 text-slate-200",children:[(R.precision*100).toFixed(1),"%"]}),o.jsxs("td",{className:"py-2 px-3 text-slate-200",children:[(R.recall*100).toFixed(1),"%"]}),o.jsx("td",{className:"py-2 px-3 text-white font-bold",children:R.f1_score.toFixed(4)}),o.jsx("td",{className:"py-2 px-3 text-slate-300",children:R.pr_auc.toFixed(4)}),o.jsx("td",{className:"py-2 px-3 text-slate-300",children:R.roc_auc.toFixed(4)}),o.jsxs("td",{className:"py-2 px-3 text-slate-400",children:[R.tp,"/",R.fp,"/",R.tn,"/",R.fn]})]},Z))})]})}):o.jsx("div",{className:"p-8 text-center text-slate-500 text-xs font-mono",children:"Loading historical baseline data..."})]})]})},pw=()=>{const s=()=>{const _=window.location.hash.replace("#","").trim();return["overview","graph3d","vulnerabilities","simulation","project","optimization","about","ml"].includes(_)?_:"overview"},[e,n]=Ne.useState(s),[r,l]=Ne.useState(null),[u,d]=Ne.useState(!1);nx.useEffect(()=>{const _=()=>{const v=window.location.hash.replace("#","").trim();["overview","graph3d","vulnerabilities","simulation","project","optimization","about","ml"].includes(v)&&n(v)};return window.addEventListener("hashchange",_),()=>window.removeEventListener("hashchange",_)},[]);const f=[{id:"overview",num:"01",label:"Overview",subtitle:"Global Risk Architecture",icon:k0},{id:"graph3d",num:"02",label:"3D Universe",subtitle:"Sculptural Topology Explorer",icon:Il},{id:"vulnerabilities",num:"03",label:"Vulnerability Intel",subtitle:"OSV Matching & M1–M8",icon:Ws},{id:"simulation",num:"04",label:"What-If Simulator",subtitle:"Dynamic Cascade Modeling",icon:V0},{id:"project",num:"05",label:"Project Scanner",subtitle:"package.json Deep Triage",icon:Qd},{id:"optimization",num:"06",label:"Remediation",subtitle:"Pareto Frontier Solver",icon:rx},{id:"about",num:"07",label:"Methodology",subtitle:"Topological Conventions & Integrity",icon:sx},{id:"ml",num:"08",label:"ML Experiment",subtitle:"Offline Model Benchmark",icon:br}],p=_=>{l(_)},g=_=>{n(_),window.location.hash=_,d(!1),window.scrollTo({top:0,behavior:"smooth"})},y=f.find(_=>_.id===e)||f[0];return o.jsxs("div",{className:"min-h-screen flex bg-[#07080C] text-[#F5F4EE] font-sans selection:bg-[#D4FF32] selection:text-[#07080C]",children:[o.jsxs("aside",{className:"hidden lg:flex flex-col w-64 fixed left-0 top-0 bottom-0 bg-[#0B0D14] border-r border-white/10 z-40",children:[o.jsxs("div",{className:"p-5 border-b border-white/10 flex items-center gap-3",children:[o.jsx("div",{className:"w-9 h-9 rounded-lg bg-[#D4FF32]/10 border border-[#D4FF32]/30 flex items-center justify-center",children:o.jsx(Il,{className:"w-5 h-5 text-[#D4FF32] transform -rotate-45"})}),o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsx("span",{className:"text-sm font-extrabold text-white tracking-wider font-mono",children:"SENTINEL"}),o.jsx("span",{className:"text-sm font-extrabold text-[#D4FF32] tracking-wider font-mono",children:"GRAPH"})]}),o.jsx("p",{className:"text-[10px] text-slate-400 font-mono tracking-widest uppercase",children:"Supply Chain Intel"})]})]}),o.jsxs("nav",{className:"flex-1 p-3 space-y-1.5 overflow-y-auto",children:[o.jsx("div",{className:"text-[10px] font-bold text-slate-500 px-3 py-1 uppercase tracking-widest font-mono",children:"// Command Modules"}),f.map(_=>{_.icon;const v=e===_.id;return o.jsxs("button",{onClick:()=>g(_.id),className:`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-all ${v?"bg-[#141722] border-l-2 border-[#D4FF32] text-white font-bold shadow-sm":"text-slate-400 hover:text-white hover:bg-white/[0.04] border-l-2 border-transparent"}`,children:[o.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[o.jsx("span",{className:`text-[10px] font-mono font-bold ${v?"text-[#D4FF32]":"text-slate-600"}`,children:_.num}),o.jsxs("div",{className:"truncate",children:[o.jsxs("div",{className:"text-xs tracking-tight flex items-center gap-1.5",children:[_.label,_.id==="vulnerabilities"&&o.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[#FF1A75]"})]}),o.jsx("div",{className:"text-[10px] text-slate-500 truncate",children:_.subtitle})]})]}),v&&o.jsx(Bs,{className:"w-3.5 h-3.5 text-[#D4FF32] shrink-0"})]},_.id)})]}),o.jsxs("div",{className:"p-4 border-t border-white/10 bg-[#07080C]",children:[o.jsxs("div",{className:"flex items-center justify-between mb-2",children:[o.jsxs("span",{className:"text-[10px] font-mono font-bold text-[#D4FF32] uppercase tracking-wider flex items-center gap-1.5",children:[o.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[#D4FF32] animate-pulse"}),"Verified Baseline"]}),o.jsx("span",{className:"text-[9px] font-mono text-slate-500",children:"SHA-256"})]}),o.jsxs("div",{className:"text-[10px] font-mono text-slate-400 space-y-0.5 bg-[#0E1017] p-2.5 rounded-md border border-white/5",children:[o.jsxs("div",{children:["Commit: ",o.jsx("span",{className:"text-slate-200 font-semibold",children:"2c045c9"})]}),o.jsxs("div",{children:["Sample: ",o.jsx("span",{className:"text-slate-200",children:"1,000 pkgs"})]}),o.jsxs("div",{children:["Artifacts: ",o.jsx("span",{className:"text-[#D4FF32] font-semibold",children:"36 verified"})]})]})]})]}),o.jsxs("div",{className:"flex-1 flex flex-col min-w-0 lg:ml-64",children:[o.jsxs("header",{className:"sticky top-0 z-30 bg-[#07080C]/90 backdrop-blur-md border-b border-white/10 px-4 sm:px-6 lg:px-8 py-3.5",children:[o.jsxs("div",{className:"w-full flex items-center justify-between gap-4",children:[o.jsxs("div",{className:"flex items-center gap-3",children:[o.jsx("button",{onClick:()=>d(!u),className:"lg:hidden p-2 rounded-lg bg-white/[0.05] border border-white/10 text-slate-300",children:u?o.jsx(dx,{className:"w-4 h-4"}):o.jsx(X0,{className:"w-4 h-4"})}),o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono text-slate-400",children:[o.jsx("span",{className:"text-slate-500",children:"SENTINELGRAPH"}),o.jsx("span",{className:"text-slate-600",children:"//"}),o.jsxs("span",{className:"text-[#D4FF32] font-bold",children:[y.num," ",y.label.toUpperCase()]})]}),o.jsx("h2",{className:"text-sm font-bold text-white tracking-tight",children:y.subtitle})]})]}),o.jsxs("div",{className:"flex items-center gap-2.5",children:[o.jsxs("span",{className:"hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-[#0E1017] text-slate-300 border border-white/10",children:[o.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[#D4FF32]"}),"Graph Engine: Active"]}),o.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-[#0E1017] text-[#D4FF32] border border-[#D4FF32]/30",children:[o.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[#D4FF32] animate-ping"}),"Live OSV: Available"]})]})]}),u&&o.jsx("div",{className:"lg:hidden mt-3 pt-3 border-t border-white/10 space-y-1",children:f.map(_=>{const v=_.icon,M=e===_.id;return o.jsxs("button",{onClick:()=>g(_.id),className:`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium ${M?"bg-[#D4FF32]/10 text-[#D4FF32] border border-[#D4FF32]/40":"text-slate-400"}`,children:[o.jsx(v,{className:"w-4 h-4"}),o.jsxs("span",{children:[_.num," // ",_.label]})]},_.id)})})]}),o.jsxs("main",{className:"flex-1 w-full min-w-0 px-4 sm:px-6 lg:px-8 2xl:px-10 py-6 space-y-6",children:[e==="overview"&&o.jsx(Z0,{onSelectPackage:p,onNavigateTab:g}),e==="graph3d"&&o.jsx(aw,{initialPackage:r,onClearInitialPackage:()=>l(null)}),e==="vulnerabilities"&&o.jsx(ow,{onSelectPackage:p,onNavigateTab:g}),e==="simulation"&&o.jsx(lw,{onSelectPackage:p,onNavigateTab:g}),e==="project"&&o.jsx(uw,{onSelectPackage:p,onNavigateTab:g}),e==="optimization"&&o.jsx(dw,{onSelectPackage:p,onNavigateTab:g}),e==="about"&&o.jsx(hw,{onNavigateTab:g}),e==="ml"&&o.jsx(fw,{})]}),o.jsx("footer",{className:"mt-auto bg-[#07080C] border-t border-white/10 px-4 sm:px-6 lg:px-8 py-4 text-xs font-mono text-slate-500",children:o.jsxs("div",{className:"w-full flex flex-col sm:flex-row items-center justify-between gap-3",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"text-white font-bold tracking-wider",children:"SENTINELGRAPH"}),o.jsx("span",{children:"//"}),o.jsx("span",{className:"text-slate-400",children:"RESEARCH MILESTONE 2c045c9"})]}),o.jsxs("div",{className:"flex items-center gap-3 text-slate-500 text-[11px]",children:[o.jsx("span",{children:"N=1,000 Canonical npm Packages"}),o.jsx("span",{children:"•"}),o.jsx("span",{className:"text-[#FF1A75] font-semibold",children:"6 Verified Positives"}),o.jsx("span",{children:"•"}),o.jsx("span",{children:"NetworkX Memory Engine"})]})]})})]})]})};L0.createRoot(document.getElementById("root")).render(o.jsx(nx.StrictMode,{children:o.jsx(pw,{})}));

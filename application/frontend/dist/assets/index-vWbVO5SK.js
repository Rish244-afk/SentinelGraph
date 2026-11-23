(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function n(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function r(l){if(l.ep)return;l.ep=!0;const u=n(l);fetch(l.href,u)}})();function Jm(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Su={exports:{}},Da={},Mu={exports:{}},xt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ip;function T0(){if(Ip)return xt;Ip=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.provider"),d=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),_=Symbol.iterator;function v(j){return j===null||typeof j!="object"?null:(j=_&&j[_]||j["@@iterator"],typeof j=="function"?j:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,w={};function S(j,ie,Re){this.props=j,this.context=ie,this.refs=w,this.updater=Re||M}S.prototype.isReactComponent={},S.prototype.setState=function(j,ie){if(typeof j!="object"&&typeof j!="function"&&j!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,j,ie,"setState")},S.prototype.forceUpdate=function(j){this.updater.enqueueForceUpdate(this,j,"forceUpdate")};function m(){}m.prototype=S.prototype;function U(j,ie,Re){this.props=j,this.context=ie,this.refs=w,this.updater=Re||M}var L=U.prototype=new m;L.constructor=U,b(L,S.prototype),L.isPureReactComponent=!0;var C=Array.isArray,Q=Object.prototype.hasOwnProperty,B={current:null},O={key:!0,ref:!0,__self:!0,__source:!0};function V(j,ie,Re){var K,ge={},Ee=null,_e=null;if(ie!=null)for(K in ie.ref!==void 0&&(_e=ie.ref),ie.key!==void 0&&(Ee=""+ie.key),ie)Q.call(ie,K)&&!O.hasOwnProperty(K)&&(ge[K]=ie[K]);var Pe=arguments.length-2;if(Pe===1)ge.children=Re;else if(1<Pe){for(var Le=Array(Pe),Ke=0;Ke<Pe;Ke++)Le[Ke]=arguments[Ke+2];ge.children=Le}if(j&&j.defaultProps)for(K in Pe=j.defaultProps,Pe)ge[K]===void 0&&(ge[K]=Pe[K]);return{$$typeof:s,type:j,key:Ee,ref:_e,props:ge,_owner:B.current}}function P(j,ie){return{$$typeof:s,type:j.type,key:ie,ref:j.ref,props:j.props,_owner:j._owner}}function A(j){return typeof j=="object"&&j!==null&&j.$$typeof===s}function I(j){var ie={"=":"=0",":":"=2"};return"$"+j.replace(/[=:]/g,function(Re){return ie[Re]})}var re=/\/+/g;function ee(j,ie){return typeof j=="object"&&j!==null&&j.key!=null?I(""+j.key):ie.toString(36)}function ue(j,ie,Re,K,ge){var Ee=typeof j;(Ee==="undefined"||Ee==="boolean")&&(j=null);var _e=!1;if(j===null)_e=!0;else switch(Ee){case"string":case"number":_e=!0;break;case"object":switch(j.$$typeof){case s:case e:_e=!0}}if(_e)return _e=j,ge=ge(_e),j=K===""?"."+ee(_e,0):K,C(ge)?(Re="",j!=null&&(Re=j.replace(re,"$&/")+"/"),ue(ge,ie,Re,"",function(Ke){return Ke})):ge!=null&&(A(ge)&&(ge=P(ge,Re+(!ge.key||_e&&_e.key===ge.key?"":(""+ge.key).replace(re,"$&/")+"/")+j)),ie.push(ge)),1;if(_e=0,K=K===""?".":K+":",C(j))for(var Pe=0;Pe<j.length;Pe++){Ee=j[Pe];var Le=K+ee(Ee,Pe);_e+=ue(Ee,ie,Re,Le,ge)}else if(Le=v(j),typeof Le=="function")for(j=Le.call(j),Pe=0;!(Ee=j.next()).done;)Ee=Ee.value,Le=K+ee(Ee,Pe++),_e+=ue(Ee,ie,Re,Le,ge);else if(Ee==="object")throw ie=String(j),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(j).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.");return _e}function pe(j,ie,Re){if(j==null)return j;var K=[],ge=0;return ue(j,K,"","",function(Ee){return ie.call(Re,Ee,ge++)}),K}function G(j){if(j._status===-1){var ie=j._result;ie=ie(),ie.then(function(Re){(j._status===0||j._status===-1)&&(j._status=1,j._result=Re)},function(Re){(j._status===0||j._status===-1)&&(j._status=2,j._result=Re)}),j._status===-1&&(j._status=0,j._result=ie)}if(j._status===1)return j._result.default;throw j._result}var he={current:null},F={transition:null},ce={ReactCurrentDispatcher:he,ReactCurrentBatchConfig:F,ReactCurrentOwner:B};function te(){throw Error("act(...) is not supported in production builds of React.")}return xt.Children={map:pe,forEach:function(j,ie,Re){pe(j,function(){ie.apply(this,arguments)},Re)},count:function(j){var ie=0;return pe(j,function(){ie++}),ie},toArray:function(j){return pe(j,function(ie){return ie})||[]},only:function(j){if(!A(j))throw Error("React.Children.only expected to receive a single React element child.");return j}},xt.Component=S,xt.Fragment=n,xt.Profiler=l,xt.PureComponent=U,xt.StrictMode=r,xt.Suspense=p,xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ce,xt.act=te,xt.cloneElement=function(j,ie,Re){if(j==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+j+".");var K=b({},j.props),ge=j.key,Ee=j.ref,_e=j._owner;if(ie!=null){if(ie.ref!==void 0&&(Ee=ie.ref,_e=B.current),ie.key!==void 0&&(ge=""+ie.key),j.type&&j.type.defaultProps)var Pe=j.type.defaultProps;for(Le in ie)Q.call(ie,Le)&&!O.hasOwnProperty(Le)&&(K[Le]=ie[Le]===void 0&&Pe!==void 0?Pe[Le]:ie[Le])}var Le=arguments.length-2;if(Le===1)K.children=Re;else if(1<Le){Pe=Array(Le);for(var Ke=0;Ke<Le;Ke++)Pe[Ke]=arguments[Ke+2];K.children=Pe}return{$$typeof:s,type:j.type,key:ge,ref:Ee,props:K,_owner:_e}},xt.createContext=function(j){return j={$$typeof:d,_currentValue:j,_currentValue2:j,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},j.Provider={$$typeof:u,_context:j},j.Consumer=j},xt.createElement=V,xt.createFactory=function(j){var ie=V.bind(null,j);return ie.type=j,ie},xt.createRef=function(){return{current:null}},xt.forwardRef=function(j){return{$$typeof:f,render:j}},xt.isValidElement=A,xt.lazy=function(j){return{$$typeof:y,_payload:{_status:-1,_result:j},_init:G}},xt.memo=function(j,ie){return{$$typeof:g,type:j,compare:ie===void 0?null:ie}},xt.startTransition=function(j){var ie=F.transition;F.transition={};try{j()}finally{F.transition=ie}},xt.unstable_act=te,xt.useCallback=function(j,ie){return he.current.useCallback(j,ie)},xt.useContext=function(j){return he.current.useContext(j)},xt.useDebugValue=function(){},xt.useDeferredValue=function(j){return he.current.useDeferredValue(j)},xt.useEffect=function(j,ie){return he.current.useEffect(j,ie)},xt.useId=function(){return he.current.useId()},xt.useImperativeHandle=function(j,ie,Re){return he.current.useImperativeHandle(j,ie,Re)},xt.useInsertionEffect=function(j,ie){return he.current.useInsertionEffect(j,ie)},xt.useLayoutEffect=function(j,ie){return he.current.useLayoutEffect(j,ie)},xt.useMemo=function(j,ie){return he.current.useMemo(j,ie)},xt.useReducer=function(j,ie,Re){return he.current.useReducer(j,ie,Re)},xt.useRef=function(j){return he.current.useRef(j)},xt.useState=function(j){return he.current.useState(j)},xt.useSyncExternalStore=function(j,ie,Re){return he.current.useSyncExternalStore(j,ie,Re)},xt.useTransition=function(){return he.current.useTransition()},xt.version="18.3.1",xt}var Up;function $d(){return Up||(Up=1,Mu.exports=T0()),Mu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fp;function N0(){if(Fp)return Da;Fp=1;var s=$d(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,l=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,u={key:!0,ref:!0,__self:!0,__source:!0};function d(f,p,g){var y,_={},v=null,M=null;g!==void 0&&(v=""+g),p.key!==void 0&&(v=""+p.key),p.ref!==void 0&&(M=p.ref);for(y in p)r.call(p,y)&&!u.hasOwnProperty(y)&&(_[y]=p[y]);if(f&&f.defaultProps)for(y in p=f.defaultProps,p)_[y]===void 0&&(_[y]=p[y]);return{$$typeof:e,type:f,key:v,ref:M,props:_,_owner:l.current}}return Da.Fragment=n,Da.jsx=d,Da.jsxs=d,Da}var kp;function A0(){return kp||(kp=1,Su.exports=N0()),Su.exports}var a=A0(),Me=$d();const ex=Jm(Me);var nl={},Eu={exports:{}},Pn={},wu={exports:{}},bu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jp;function C0(){return jp||(jp=1,(function(s){function e(F,ce){var te=F.length;F.push(ce);e:for(;0<te;){var j=te-1>>>1,ie=F[j];if(0<l(ie,ce))F[j]=ce,F[te]=ie,te=j;else break e}}function n(F){return F.length===0?null:F[0]}function r(F){if(F.length===0)return null;var ce=F[0],te=F.pop();if(te!==ce){F[0]=te;e:for(var j=0,ie=F.length,Re=ie>>>1;j<Re;){var K=2*(j+1)-1,ge=F[K],Ee=K+1,_e=F[Ee];if(0>l(ge,te))Ee<ie&&0>l(_e,ge)?(F[j]=_e,F[Ee]=te,j=Ee):(F[j]=ge,F[K]=te,j=K);else if(Ee<ie&&0>l(_e,te))F[j]=_e,F[Ee]=te,j=Ee;else break e}}return ce}function l(F,ce){var te=F.sortIndex-ce.sortIndex;return te!==0?te:F.id-ce.id}if(typeof performance=="object"&&typeof performance.now=="function"){var u=performance;s.unstable_now=function(){return u.now()}}else{var d=Date,f=d.now();s.unstable_now=function(){return d.now()-f}}var p=[],g=[],y=1,_=null,v=3,M=!1,b=!1,w=!1,S=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function L(F){for(var ce=n(g);ce!==null;){if(ce.callback===null)r(g);else if(ce.startTime<=F)r(g),ce.sortIndex=ce.expirationTime,e(p,ce);else break;ce=n(g)}}function C(F){if(w=!1,L(F),!b)if(n(p)!==null)b=!0,G(Q);else{var ce=n(g);ce!==null&&he(C,ce.startTime-F)}}function Q(F,ce){b=!1,w&&(w=!1,m(V),V=-1),M=!0;var te=v;try{for(L(ce),_=n(p);_!==null&&(!(_.expirationTime>ce)||F&&!I());){var j=_.callback;if(typeof j=="function"){_.callback=null,v=_.priorityLevel;var ie=j(_.expirationTime<=ce);ce=s.unstable_now(),typeof ie=="function"?_.callback=ie:_===n(p)&&r(p),L(ce)}else r(p);_=n(p)}if(_!==null)var Re=!0;else{var K=n(g);K!==null&&he(C,K.startTime-ce),Re=!1}return Re}finally{_=null,v=te,M=!1}}var B=!1,O=null,V=-1,P=5,A=-1;function I(){return!(s.unstable_now()-A<P)}function re(){if(O!==null){var F=s.unstable_now();A=F;var ce=!0;try{ce=O(!0,F)}finally{ce?ee():(B=!1,O=null)}}else B=!1}var ee;if(typeof U=="function")ee=function(){U(re)};else if(typeof MessageChannel<"u"){var ue=new MessageChannel,pe=ue.port2;ue.port1.onmessage=re,ee=function(){pe.postMessage(null)}}else ee=function(){S(re,0)};function G(F){O=F,B||(B=!0,ee())}function he(F,ce){V=S(function(){F(s.unstable_now())},ce)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(F){F.callback=null},s.unstable_continueExecution=function(){b||M||(b=!0,G(Q))},s.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<F?Math.floor(1e3/F):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_getFirstCallbackNode=function(){return n(p)},s.unstable_next=function(F){switch(v){case 1:case 2:case 3:var ce=3;break;default:ce=v}var te=v;v=ce;try{return F()}finally{v=te}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(F,ce){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var te=v;v=F;try{return ce()}finally{v=te}},s.unstable_scheduleCallback=function(F,ce,te){var j=s.unstable_now();switch(typeof te=="object"&&te!==null?(te=te.delay,te=typeof te=="number"&&0<te?j+te:j):te=j,F){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=te+ie,F={id:y++,callback:ce,priorityLevel:F,startTime:te,expirationTime:ie,sortIndex:-1},te>j?(F.sortIndex=te,e(g,F),n(p)===null&&F===n(g)&&(w?(m(V),V=-1):w=!0,he(C,te-j))):(F.sortIndex=ie,e(p,F),b||M||(b=!0,G(Q))),F},s.unstable_shouldYield=I,s.unstable_wrapCallback=function(F){var ce=v;return function(){var te=v;v=ce;try{return F.apply(this,arguments)}finally{v=te}}}})(bu)),bu}var Op;function R0(){return Op||(Op=1,wu.exports=C0()),wu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bp;function P0(){if(Bp)return Pn;Bp=1;var s=$d(),e=R0();function n(t){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,l={};function u(t,i){d(t,i),d(t+"Capture",i)}function d(t,i){for(l[t]=i,t=0;t<i.length;t++)r.add(i[t])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,y={},_={};function v(t){return p.call(_,t)?!0:p.call(y,t)?!1:g.test(t)?_[t]=!0:(y[t]=!0,!1)}function M(t,i,o,c){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function b(t,i,o,c){if(i===null||typeof i>"u"||M(t,i,o,c))return!0;if(c)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(t,i,o,c,h,x,E){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=h,this.mustUseProperty=o,this.propertyName=t,this.type=i,this.sanitizeURL=x,this.removeEmptyString=E}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){S[t]=new w(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var i=t[0];S[i]=new w(i,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){S[t]=new w(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){S[t]=new w(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){S[t]=new w(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){S[t]=new w(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){S[t]=new w(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){S[t]=new w(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){S[t]=new w(t,5,!1,t.toLowerCase(),null,!1,!1)});var m=/[\-:]([a-z])/g;function U(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var i=t.replace(m,U);S[i]=new w(i,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var i=t.replace(m,U);S[i]=new w(i,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var i=t.replace(m,U);S[i]=new w(i,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){S[t]=new w(t,1,!1,t.toLowerCase(),null,!1,!1)}),S.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){S[t]=new w(t,1,!1,t.toLowerCase(),null,!0,!0)});function L(t,i,o,c){var h=S.hasOwnProperty(i)?S[i]:null;(h!==null?h.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(b(i,o,h,c)&&(o=null),c||h===null?v(i)&&(o===null?t.removeAttribute(i):t.setAttribute(i,""+o)):h.mustUseProperty?t[h.propertyName]=o===null?h.type===3?!1:"":o:(i=h.attributeName,c=h.attributeNamespace,o===null?t.removeAttribute(i):(h=h.type,o=h===3||h===4&&o===!0?"":""+o,c?t.setAttributeNS(c,i,o):t.setAttribute(i,o))))}var C=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Q=Symbol.for("react.element"),B=Symbol.for("react.portal"),O=Symbol.for("react.fragment"),V=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),I=Symbol.for("react.context"),re=Symbol.for("react.forward_ref"),ee=Symbol.for("react.suspense"),ue=Symbol.for("react.suspense_list"),pe=Symbol.for("react.memo"),G=Symbol.for("react.lazy"),he=Symbol.for("react.offscreen"),F=Symbol.iterator;function ce(t){return t===null||typeof t!="object"?null:(t=F&&t[F]||t["@@iterator"],typeof t=="function"?t:null)}var te=Object.assign,j;function ie(t){if(j===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);j=i&&i[1]||""}return`
`+j+t}var Re=!1;function K(t,i){if(!t||Re)return"";Re=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ae){var c=ae}Reflect.construct(t,[],i)}else{try{i.call()}catch(ae){c=ae}t.call(i.prototype)}else{try{throw Error()}catch(ae){c=ae}t()}}catch(ae){if(ae&&c&&typeof ae.stack=="string"){for(var h=ae.stack.split(`
`),x=c.stack.split(`
`),E=h.length-1,k=x.length-1;1<=E&&0<=k&&h[E]!==x[k];)k--;for(;1<=E&&0<=k;E--,k--)if(h[E]!==x[k]){if(E!==1||k!==1)do if(E--,k--,0>k||h[E]!==x[k]){var z=`
`+h[E].replace(" at new "," at ");return t.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",t.displayName)),z}while(1<=E&&0<=k);break}}}finally{Re=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?ie(t):""}function ge(t){switch(t.tag){case 5:return ie(t.type);case 16:return ie("Lazy");case 13:return ie("Suspense");case 19:return ie("SuspenseList");case 0:case 2:case 15:return t=K(t.type,!1),t;case 11:return t=K(t.type.render,!1),t;case 1:return t=K(t.type,!0),t;default:return""}}function Ee(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case O:return"Fragment";case B:return"Portal";case P:return"Profiler";case V:return"StrictMode";case ee:return"Suspense";case ue:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case I:return(t.displayName||"Context")+".Consumer";case A:return(t._context.displayName||"Context")+".Provider";case re:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case pe:return i=t.displayName||null,i!==null?i:Ee(t.type)||"Memo";case G:i=t._payload,t=t._init;try{return Ee(t(i))}catch{}}return null}function _e(t){var i=t.type;switch(t.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=i.render,t=t.displayName||t.name||"",i.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ee(i);case 8:return i===V?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Pe(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Le(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ke(t){var i=Le(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,i),c=""+t[i];if(!t.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var h=o.get,x=o.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return h.call(this)},set:function(E){c=""+E,x.call(this,E)}}),Object.defineProperty(t,i,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(E){c=""+E},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function Tt(t){t._valueTracker||(t._valueTracker=Ke(t))}function dt(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var o=i.getValue(),c="";return t&&(c=Le(t)?t.checked?"true":"false":t.value),t=c,t!==o?(i.setValue(t),!0):!1}function Nt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function X(t,i){var o=i.checked;return te({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function $t(t,i){var o=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;o=Pe(i.value!=null?i.value:o),t._wrapperState={initialChecked:c,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function ct(t,i){i=i.checked,i!=null&&L(t,"checked",i,!1)}function lt(t,i){ct(t,i);var o=Pe(i.value),c=i.type;if(o!=null)c==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(c==="submit"||c==="reset"){t.removeAttribute("value");return}i.hasOwnProperty("value")?St(t,i.type,o):i.hasOwnProperty("defaultValue")&&St(t,i.type,Pe(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(t.defaultChecked=!!i.defaultChecked)}function Ze(t,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+t._wrapperState.initialValue,o||i===t.value||(t.value=i),t.defaultValue=i}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function St(t,i,o){(i!=="number"||Nt(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var Ge=Array.isArray;function D(t,i,o,c){if(t=t.options,i){i={};for(var h=0;h<o.length;h++)i["$"+o[h]]=!0;for(o=0;o<t.length;o++)h=i.hasOwnProperty("$"+t[o].value),t[o].selected!==h&&(t[o].selected=h),h&&c&&(t[o].defaultSelected=!0)}else{for(o=""+Pe(o),i=null,h=0;h<t.length;h++){if(t[h].value===o){t[h].selected=!0,c&&(t[h].defaultSelected=!0);return}i!==null||t[h].disabled||(i=t[h])}i!==null&&(i.selected=!0)}}function T(t,i){if(i.dangerouslySetInnerHTML!=null)throw Error(n(91));return te({},i,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function R(t,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(n(92));if(Ge(o)){if(1<o.length)throw Error(n(93));o=o[0]}i=o}i==null&&(i=""),o=i}t._wrapperState={initialValue:Pe(o)}}function de(t,i){var o=Pe(i.value),c=Pe(i.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),i.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),c!=null&&(t.defaultValue=""+c)}function xe(t){var i=t.textContent;i===t._wrapperState.initialValue&&i!==""&&i!==null&&(t.value=i)}function me(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ze(t,i){return t==null||t==="http://www.w3.org/1999/xhtml"?me(i):t==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var De,Ue=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,c,h){MSApp.execUnsafeLocalFunction(function(){return t(i,o,c,h)})}:t})(function(t,i){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=i;else{for(De=De||document.createElement("div"),De.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=De.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;i.firstChild;)t.appendChild(i.firstChild)}});function at(t,i){if(i){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=i;return}}t.textContent=i}var be={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ke=["Webkit","ms","Moz","O"];Object.keys(be).forEach(function(t){ke.forEach(function(i){i=i+t.charAt(0).toUpperCase()+t.substring(1),be[i]=be[t]})});function Qe(t,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||be.hasOwnProperty(t)&&be[t]?(""+i).trim():i+"px"}function tt(t,i){t=t.style;for(var o in i)if(i.hasOwnProperty(o)){var c=o.indexOf("--")===0,h=Qe(o,i[o],c);o==="float"&&(o="cssFloat"),c?t.setProperty(o,h):t[o]=h}}var je=te({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ht(t,i){if(i){if(je[t]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(n(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(n(61))}if(i.style!=null&&typeof i.style!="object")throw Error(n(62))}}function nt(t,i){if(t.indexOf("-")===-1)return typeof i.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Mt=null;function W(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var fe=null,Y=null,se=null;function ve(t){if(t=ga(t)){if(typeof fe!="function")throw Error(n(280));var i=t.stateNode;i&&(i=go(i),fe(t.stateNode,t.type,i))}}function Ne(t){Y?se?se.push(t):se=[t]:Y=t}function We(){if(Y){var t=Y,i=se;if(se=Y=null,ve(t),i)for(t=0;t<i.length;t++)ve(i[t])}}function ut(t,i){return t(i)}function Et(){}var it=!1;function Bt(t,i,o){if(it)return t(i,o);it=!0;try{return ut(t,i,o)}finally{it=!1,(Y!==null||se!==null)&&(Et(),We())}}function Wt(t,i){var o=t.stateNode;if(o===null)return null;var c=go(o);if(c===null)return null;o=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(t=t.type,c=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!c;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(n(231,i,typeof o));return o}var Fn=!1;if(f)try{var ni={};Object.defineProperty(ni,"passive",{get:function(){Fn=!0}}),window.addEventListener("test",ni,ni),window.removeEventListener("test",ni,ni)}catch{Fn=!1}function Hn(t,i,o,c,h,x,E,k,z){var ae=Array.prototype.slice.call(arguments,3);try{i.apply(o,ae)}catch(Se){this.onError(Se)}}var Gn=!1,Ar=null,Cr=!1,Ki=null,Ka={onError:function(t){Gn=!0,Ar=t}};function ns(t,i,o,c,h,x,E,k,z){Gn=!1,Ar=null,Hn.apply(Ka,arguments)}function Za(t,i,o,c,h,x,E,k,z){if(ns.apply(this,arguments),Gn){if(Gn){var ae=Ar;Gn=!1,Ar=null}else throw Error(n(198));Cr||(Cr=!0,Ki=ae)}}function _i(t){var i=t,o=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(o=i.return),t=i.return;while(t)}return i.tag===3?o:null}function Qa(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function Ja(t){if(_i(t)!==t)throw Error(n(188))}function Hl(t){var i=t.alternate;if(!i){if(i=_i(t),i===null)throw Error(n(188));return i!==t?null:t}for(var o=t,c=i;;){var h=o.return;if(h===null)break;var x=h.alternate;if(x===null){if(c=h.return,c!==null){o=c;continue}break}if(h.child===x.child){for(x=h.child;x;){if(x===o)return Ja(h),t;if(x===c)return Ja(h),i;x=x.sibling}throw Error(n(188))}if(o.return!==c.return)o=h,c=x;else{for(var E=!1,k=h.child;k;){if(k===o){E=!0,o=h,c=x;break}if(k===c){E=!0,c=h,o=x;break}k=k.sibling}if(!E){for(k=x.child;k;){if(k===o){E=!0,o=x,c=h;break}if(k===c){E=!0,c=x,o=h;break}k=k.sibling}if(!E)throw Error(n(189))}}if(o.alternate!==c)throw Error(n(190))}if(o.tag!==3)throw Error(n(188));return o.stateNode.current===o?t:i}function N(t){return t=Hl(t),t!==null?q(t):null}function q(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var i=q(t);if(i!==null)return i;t=t.sibling}return null}var oe=e.unstable_scheduleCallback,le=e.unstable_cancelCallback,$=e.unstable_shouldYield,Ce=e.unstable_requestPaint,Te=e.unstable_now,Xe=e.unstable_getCurrentPriorityLevel,Ve=e.unstable_ImmediatePriority,rt=e.unstable_UserBlockingPriority,ot=e.unstable_NormalPriority,qe=e.unstable_LowPriority,yt=e.unstable_IdlePriority,Rt=null,_t=null;function fn(t){if(_t&&typeof _t.onCommitFiberRoot=="function")try{_t.onCommitFiberRoot(Rt,t,void 0,(t.current.flags&128)===128)}catch{}}var ft=Math.clz32?Math.clz32:At,Ye=Math.log,ii=Math.LN2;function At(t){return t>>>=0,t===0?32:31-(Ye(t)/ii|0)|0}var pn=64,ri=4194304;function Qt(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function yi(t,i){var o=t.pendingLanes;if(o===0)return 0;var c=0,h=t.suspendedLanes,x=t.pingedLanes,E=o&268435455;if(E!==0){var k=E&~h;k!==0?c=Qt(k):(x&=E,x!==0&&(c=Qt(x)))}else E=o&~h,E!==0?c=Qt(E):x!==0&&(c=Qt(x));if(c===0)return 0;if(i!==0&&i!==c&&(i&h)===0&&(h=c&-c,x=i&-i,h>=x||h===16&&(x&4194240)!==0))return i;if((c&4)!==0&&(c|=o&16),i=t.entangledLanes,i!==0)for(t=t.entanglements,i&=c;0<i;)o=31-ft(i),h=1<<o,c|=t[o],i&=~h;return c}function Ft(t,i){switch(t){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Wn(t,i){for(var o=t.suspendedLanes,c=t.pingedLanes,h=t.expirationTimes,x=t.pendingLanes;0<x;){var E=31-ft(x),k=1<<E,z=h[E];z===-1?((k&o)===0||(k&c)!==0)&&(h[E]=Ft(k,i)):z<=i&&(t.expiredLanes|=k),x&=~k}}function Ci(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Sn(){var t=pn;return pn<<=1,(pn&4194240)===0&&(pn=64),t}function Xn(t){for(var i=[],o=0;31>o;o++)i.push(t);return i}function bn(t,i,o){t.pendingLanes|=i,i!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,i=31-ft(i),t[i]=o}function eo(t,i){var o=t.pendingLanes&~i;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=i,t.mutableReadLanes&=i,t.entangledLanes&=i,i=t.entanglements;var c=t.eventTimes;for(t=t.expirationTimes;0<o;){var h=31-ft(o),x=1<<h;i[h]=0,c[h]=-1,t[h]=-1,o&=~x}}function Gl(t,i){var o=t.entangledLanes|=i;for(t=t.entanglements;o;){var c=31-ft(o),h=1<<c;h&i|t[c]&i&&(t[c]|=i),o&=~h}}var It=0;function dh(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var hh,Wl,fh,ph,mh,Xl=!1,to=[],Zi=null,Qi=null,Ji=null,ta=new Map,na=new Map,er=[],$x="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function xh(t,i){switch(t){case"focusin":case"focusout":Zi=null;break;case"dragenter":case"dragleave":Qi=null;break;case"mouseover":case"mouseout":Ji=null;break;case"pointerover":case"pointerout":ta.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":na.delete(i.pointerId)}}function ia(t,i,o,c,h,x){return t===null||t.nativeEvent!==x?(t={blockedOn:i,domEventName:o,eventSystemFlags:c,nativeEvent:x,targetContainers:[h]},i!==null&&(i=ga(i),i!==null&&Wl(i)),t):(t.eventSystemFlags|=c,i=t.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),t)}function Yx(t,i,o,c,h){switch(i){case"focusin":return Zi=ia(Zi,t,i,o,c,h),!0;case"dragenter":return Qi=ia(Qi,t,i,o,c,h),!0;case"mouseover":return Ji=ia(Ji,t,i,o,c,h),!0;case"pointerover":var x=h.pointerId;return ta.set(x,ia(ta.get(x)||null,t,i,o,c,h)),!0;case"gotpointercapture":return x=h.pointerId,na.set(x,ia(na.get(x)||null,t,i,o,c,h)),!0}return!1}function gh(t){var i=Rr(t.target);if(i!==null){var o=_i(i);if(o!==null){if(i=o.tag,i===13){if(i=Qa(o),i!==null){t.blockedOn=i,mh(t.priority,function(){fh(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function no(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var o=$l(t.domEventName,t.eventSystemFlags,i[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var c=new o.constructor(o.type,o);Mt=c,o.target.dispatchEvent(c),Mt=null}else return i=ga(o),i!==null&&Wl(i),t.blockedOn=o,!1;i.shift()}return!0}function vh(t,i,o){no(t)&&o.delete(i)}function Kx(){Xl=!1,Zi!==null&&no(Zi)&&(Zi=null),Qi!==null&&no(Qi)&&(Qi=null),Ji!==null&&no(Ji)&&(Ji=null),ta.forEach(vh),na.forEach(vh)}function ra(t,i){t.blockedOn===i&&(t.blockedOn=null,Xl||(Xl=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Kx)))}function sa(t){function i(h){return ra(h,t)}if(0<to.length){ra(to[0],t);for(var o=1;o<to.length;o++){var c=to[o];c.blockedOn===t&&(c.blockedOn=null)}}for(Zi!==null&&ra(Zi,t),Qi!==null&&ra(Qi,t),Ji!==null&&ra(Ji,t),ta.forEach(i),na.forEach(i),o=0;o<er.length;o++)c=er[o],c.blockedOn===t&&(c.blockedOn=null);for(;0<er.length&&(o=er[0],o.blockedOn===null);)gh(o),o.blockedOn===null&&er.shift()}var is=C.ReactCurrentBatchConfig,io=!0;function Zx(t,i,o,c){var h=It,x=is.transition;is.transition=null;try{It=1,ql(t,i,o,c)}finally{It=h,is.transition=x}}function Qx(t,i,o,c){var h=It,x=is.transition;is.transition=null;try{It=4,ql(t,i,o,c)}finally{It=h,is.transition=x}}function ql(t,i,o,c){if(io){var h=$l(t,i,o,c);if(h===null)dc(t,i,c,ro,o),xh(t,c);else if(Yx(h,t,i,o,c))c.stopPropagation();else if(xh(t,c),i&4&&-1<$x.indexOf(t)){for(;h!==null;){var x=ga(h);if(x!==null&&hh(x),x=$l(t,i,o,c),x===null&&dc(t,i,c,ro,o),x===h)break;h=x}h!==null&&c.stopPropagation()}else dc(t,i,c,null,o)}}var ro=null;function $l(t,i,o,c){if(ro=null,t=W(c),t=Rr(t),t!==null)if(i=_i(t),i===null)t=null;else if(o=i.tag,o===13){if(t=Qa(i),t!==null)return t;t=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null);return ro=t,null}function _h(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Xe()){case Ve:return 1;case rt:return 4;case ot:case qe:return 16;case yt:return 536870912;default:return 16}default:return 16}}var tr=null,Yl=null,so=null;function yh(){if(so)return so;var t,i=Yl,o=i.length,c,h="value"in tr?tr.value:tr.textContent,x=h.length;for(t=0;t<o&&i[t]===h[t];t++);var E=o-t;for(c=1;c<=E&&i[o-c]===h[x-c];c++);return so=h.slice(t,1<c?1-c:void 0)}function ao(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function oo(){return!0}function Sh(){return!1}function kn(t){function i(o,c,h,x,E){this._reactName=o,this._targetInst=h,this.type=c,this.nativeEvent=x,this.target=E,this.currentTarget=null;for(var k in t)t.hasOwnProperty(k)&&(o=t[k],this[k]=o?o(x):x[k]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?oo:Sh,this.isPropagationStopped=Sh,this}return te(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=oo)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=oo)},persist:function(){},isPersistent:oo}),i}var rs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Kl=kn(rs),aa=te({},rs,{view:0,detail:0}),Jx=kn(aa),Zl,Ql,oa,lo=te({},aa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ec,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==oa&&(oa&&t.type==="mousemove"?(Zl=t.screenX-oa.screenX,Ql=t.screenY-oa.screenY):Ql=Zl=0,oa=t),Zl)},movementY:function(t){return"movementY"in t?t.movementY:Ql}}),Mh=kn(lo),eg=te({},lo,{dataTransfer:0}),tg=kn(eg),ng=te({},aa,{relatedTarget:0}),Jl=kn(ng),ig=te({},rs,{animationName:0,elapsedTime:0,pseudoElement:0}),rg=kn(ig),sg=te({},rs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),ag=kn(sg),og=te({},rs,{data:0}),Eh=kn(og),lg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ug={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function dg(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=ug[t])?!!i[t]:!1}function ec(){return dg}var hg=te({},aa,{key:function(t){if(t.key){var i=lg[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=ao(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?cg[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ec,charCode:function(t){return t.type==="keypress"?ao(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ao(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),fg=kn(hg),pg=te({},lo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wh=kn(pg),mg=te({},aa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ec}),xg=kn(mg),gg=te({},rs,{propertyName:0,elapsedTime:0,pseudoElement:0}),vg=kn(gg),_g=te({},lo,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),yg=kn(_g),Sg=[9,13,27,32],tc=f&&"CompositionEvent"in window,la=null;f&&"documentMode"in document&&(la=document.documentMode);var Mg=f&&"TextEvent"in window&&!la,bh=f&&(!tc||la&&8<la&&11>=la),Th=" ",Nh=!1;function Ah(t,i){switch(t){case"keyup":return Sg.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ch(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ss=!1;function Eg(t,i){switch(t){case"compositionend":return Ch(i);case"keypress":return i.which!==32?null:(Nh=!0,Th);case"textInput":return t=i.data,t===Th&&Nh?null:t;default:return null}}function wg(t,i){if(ss)return t==="compositionend"||!tc&&Ah(t,i)?(t=yh(),so=Yl=tr=null,ss=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return bh&&i.locale!=="ko"?null:i.data;default:return null}}var bg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Rh(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!bg[t.type]:i==="textarea"}function Ph(t,i,o,c){Ne(c),i=po(i,"onChange"),0<i.length&&(o=new Kl("onChange","change",null,o,c),t.push({event:o,listeners:i}))}var ca=null,ua=null;function Tg(t){Yh(t,0)}function co(t){var i=us(t);if(dt(i))return t}function Ng(t,i){if(t==="change")return i}var Dh=!1;if(f){var nc;if(f){var ic="oninput"in document;if(!ic){var Lh=document.createElement("div");Lh.setAttribute("oninput","return;"),ic=typeof Lh.oninput=="function"}nc=ic}else nc=!1;Dh=nc&&(!document.documentMode||9<document.documentMode)}function Ih(){ca&&(ca.detachEvent("onpropertychange",Uh),ua=ca=null)}function Uh(t){if(t.propertyName==="value"&&co(ua)){var i=[];Ph(i,ua,t,W(t)),Bt(Tg,i)}}function Ag(t,i,o){t==="focusin"?(Ih(),ca=i,ua=o,ca.attachEvent("onpropertychange",Uh)):t==="focusout"&&Ih()}function Cg(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return co(ua)}function Rg(t,i){if(t==="click")return co(i)}function Pg(t,i){if(t==="input"||t==="change")return co(i)}function Dg(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var si=typeof Object.is=="function"?Object.is:Dg;function da(t,i){if(si(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var o=Object.keys(t),c=Object.keys(i);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var h=o[c];if(!p.call(i,h)||!si(t[h],i[h]))return!1}return!0}function Fh(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function kh(t,i){var o=Fh(t);t=0;for(var c;o;){if(o.nodeType===3){if(c=t+o.textContent.length,t<=i&&c>=i)return{node:o,offset:i-t};t=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Fh(o)}}function jh(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?jh(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function Oh(){for(var t=window,i=Nt();i instanceof t.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)t=i.contentWindow;else break;i=Nt(t.document)}return i}function rc(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}function Lg(t){var i=Oh(),o=t.focusedElem,c=t.selectionRange;if(i!==o&&o&&o.ownerDocument&&jh(o.ownerDocument.documentElement,o)){if(c!==null&&rc(o)){if(i=c.start,t=c.end,t===void 0&&(t=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(t,o.value.length);else if(t=(i=o.ownerDocument||document)&&i.defaultView||window,t.getSelection){t=t.getSelection();var h=o.textContent.length,x=Math.min(c.start,h);c=c.end===void 0?x:Math.min(c.end,h),!t.extend&&x>c&&(h=c,c=x,x=h),h=kh(o,x);var E=kh(o,c);h&&E&&(t.rangeCount!==1||t.anchorNode!==h.node||t.anchorOffset!==h.offset||t.focusNode!==E.node||t.focusOffset!==E.offset)&&(i=i.createRange(),i.setStart(h.node,h.offset),t.removeAllRanges(),x>c?(t.addRange(i),t.extend(E.node,E.offset)):(i.setEnd(E.node,E.offset),t.addRange(i)))}}for(i=[],t=o;t=t.parentNode;)t.nodeType===1&&i.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)t=i[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Ig=f&&"documentMode"in document&&11>=document.documentMode,as=null,sc=null,ha=null,ac=!1;function Bh(t,i,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;ac||as==null||as!==Nt(c)||(c=as,"selectionStart"in c&&rc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),ha&&da(ha,c)||(ha=c,c=po(sc,"onSelect"),0<c.length&&(i=new Kl("onSelect","select",null,i,o),t.push({event:i,listeners:c}),i.target=as)))}function uo(t,i){var o={};return o[t.toLowerCase()]=i.toLowerCase(),o["Webkit"+t]="webkit"+i,o["Moz"+t]="moz"+i,o}var os={animationend:uo("Animation","AnimationEnd"),animationiteration:uo("Animation","AnimationIteration"),animationstart:uo("Animation","AnimationStart"),transitionend:uo("Transition","TransitionEnd")},oc={},zh={};f&&(zh=document.createElement("div").style,"AnimationEvent"in window||(delete os.animationend.animation,delete os.animationiteration.animation,delete os.animationstart.animation),"TransitionEvent"in window||delete os.transitionend.transition);function ho(t){if(oc[t])return oc[t];if(!os[t])return t;var i=os[t],o;for(o in i)if(i.hasOwnProperty(o)&&o in zh)return oc[t]=i[o];return t}var Vh=ho("animationend"),Hh=ho("animationiteration"),Gh=ho("animationstart"),Wh=ho("transitionend"),Xh=new Map,qh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function nr(t,i){Xh.set(t,i),u(i,[t])}for(var lc=0;lc<qh.length;lc++){var cc=qh[lc],Ug=cc.toLowerCase(),Fg=cc[0].toUpperCase()+cc.slice(1);nr(Ug,"on"+Fg)}nr(Vh,"onAnimationEnd"),nr(Hh,"onAnimationIteration"),nr(Gh,"onAnimationStart"),nr("dblclick","onDoubleClick"),nr("focusin","onFocus"),nr("focusout","onBlur"),nr(Wh,"onTransitionEnd"),d("onMouseEnter",["mouseout","mouseover"]),d("onMouseLeave",["mouseout","mouseover"]),d("onPointerEnter",["pointerout","pointerover"]),d("onPointerLeave",["pointerout","pointerover"]),u("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),u("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),u("onBeforeInput",["compositionend","keypress","textInput","paste"]),u("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),u("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),u("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var fa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),kg=new Set("cancel close invalid load scroll toggle".split(" ").concat(fa));function $h(t,i,o){var c=t.type||"unknown-event";t.currentTarget=o,Za(c,i,void 0,t),t.currentTarget=null}function Yh(t,i){i=(i&4)!==0;for(var o=0;o<t.length;o++){var c=t[o],h=c.event;c=c.listeners;e:{var x=void 0;if(i)for(var E=c.length-1;0<=E;E--){var k=c[E],z=k.instance,ae=k.currentTarget;if(k=k.listener,z!==x&&h.isPropagationStopped())break e;$h(h,k,ae),x=z}else for(E=0;E<c.length;E++){if(k=c[E],z=k.instance,ae=k.currentTarget,k=k.listener,z!==x&&h.isPropagationStopped())break e;$h(h,k,ae),x=z}}}if(Cr)throw t=Ki,Cr=!1,Ki=null,t}function jt(t,i){var o=i[gc];o===void 0&&(o=i[gc]=new Set);var c=t+"__bubble";o.has(c)||(Kh(i,t,2,!1),o.add(c))}function uc(t,i,o){var c=0;i&&(c|=4),Kh(o,t,c,i)}var fo="_reactListening"+Math.random().toString(36).slice(2);function pa(t){if(!t[fo]){t[fo]=!0,r.forEach(function(o){o!=="selectionchange"&&(kg.has(o)||uc(o,!1,t),uc(o,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[fo]||(i[fo]=!0,uc("selectionchange",!1,i))}}function Kh(t,i,o,c){switch(_h(i)){case 1:var h=Zx;break;case 4:h=Qx;break;default:h=ql}o=h.bind(null,i,o,t),h=void 0,!Fn||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),c?h!==void 0?t.addEventListener(i,o,{capture:!0,passive:h}):t.addEventListener(i,o,!0):h!==void 0?t.addEventListener(i,o,{passive:h}):t.addEventListener(i,o,!1)}function dc(t,i,o,c,h){var x=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var E=c.tag;if(E===3||E===4){var k=c.stateNode.containerInfo;if(k===h||k.nodeType===8&&k.parentNode===h)break;if(E===4)for(E=c.return;E!==null;){var z=E.tag;if((z===3||z===4)&&(z=E.stateNode.containerInfo,z===h||z.nodeType===8&&z.parentNode===h))return;E=E.return}for(;k!==null;){if(E=Rr(k),E===null)return;if(z=E.tag,z===5||z===6){c=x=E;continue e}k=k.parentNode}}c=c.return}Bt(function(){var ae=x,Se=W(o),we=[];e:{var ye=Xh.get(t);if(ye!==void 0){var Fe=Kl,Be=t;switch(t){case"keypress":if(ao(o)===0)break e;case"keydown":case"keyup":Fe=fg;break;case"focusin":Be="focus",Fe=Jl;break;case"focusout":Be="blur",Fe=Jl;break;case"beforeblur":case"afterblur":Fe=Jl;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Fe=Mh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Fe=tg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Fe=xg;break;case Vh:case Hh:case Gh:Fe=rg;break;case Wh:Fe=vg;break;case"scroll":Fe=Jx;break;case"wheel":Fe=yg;break;case"copy":case"cut":case"paste":Fe=ag;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Fe=wh}var He=(i&4)!==0,Yt=!He&&t==="scroll",Z=He?ye!==null?ye+"Capture":null:ye;He=[];for(var H=ae,J;H!==null;){J=H;var Ae=J.stateNode;if(J.tag===5&&Ae!==null&&(J=Ae,Z!==null&&(Ae=Wt(H,Z),Ae!=null&&He.push(ma(H,Ae,J)))),Yt)break;H=H.return}0<He.length&&(ye=new Fe(ye,Be,null,o,Se),we.push({event:ye,listeners:He}))}}if((i&7)===0){e:{if(ye=t==="mouseover"||t==="pointerover",Fe=t==="mouseout"||t==="pointerout",ye&&o!==Mt&&(Be=o.relatedTarget||o.fromElement)&&(Rr(Be)||Be[Ri]))break e;if((Fe||ye)&&(ye=Se.window===Se?Se:(ye=Se.ownerDocument)?ye.defaultView||ye.parentWindow:window,Fe?(Be=o.relatedTarget||o.toElement,Fe=ae,Be=Be?Rr(Be):null,Be!==null&&(Yt=_i(Be),Be!==Yt||Be.tag!==5&&Be.tag!==6)&&(Be=null)):(Fe=null,Be=ae),Fe!==Be)){if(He=Mh,Ae="onMouseLeave",Z="onMouseEnter",H="mouse",(t==="pointerout"||t==="pointerover")&&(He=wh,Ae="onPointerLeave",Z="onPointerEnter",H="pointer"),Yt=Fe==null?ye:us(Fe),J=Be==null?ye:us(Be),ye=new He(Ae,H+"leave",Fe,o,Se),ye.target=Yt,ye.relatedTarget=J,Ae=null,Rr(Se)===ae&&(He=new He(Z,H+"enter",Be,o,Se),He.target=J,He.relatedTarget=Yt,Ae=He),Yt=Ae,Fe&&Be)t:{for(He=Fe,Z=Be,H=0,J=He;J;J=ls(J))H++;for(J=0,Ae=Z;Ae;Ae=ls(Ae))J++;for(;0<H-J;)He=ls(He),H--;for(;0<J-H;)Z=ls(Z),J--;for(;H--;){if(He===Z||Z!==null&&He===Z.alternate)break t;He=ls(He),Z=ls(Z)}He=null}else He=null;Fe!==null&&Zh(we,ye,Fe,He,!1),Be!==null&&Yt!==null&&Zh(we,Yt,Be,He,!0)}}e:{if(ye=ae?us(ae):window,Fe=ye.nodeName&&ye.nodeName.toLowerCase(),Fe==="select"||Fe==="input"&&ye.type==="file")var $e=Ng;else if(Rh(ye))if(Dh)$e=Pg;else{$e=Cg;var Je=Ag}else(Fe=ye.nodeName)&&Fe.toLowerCase()==="input"&&(ye.type==="checkbox"||ye.type==="radio")&&($e=Rg);if($e&&($e=$e(t,ae))){Ph(we,$e,o,Se);break e}Je&&Je(t,ye,ae),t==="focusout"&&(Je=ye._wrapperState)&&Je.controlled&&ye.type==="number"&&St(ye,"number",ye.value)}switch(Je=ae?us(ae):window,t){case"focusin":(Rh(Je)||Je.contentEditable==="true")&&(as=Je,sc=ae,ha=null);break;case"focusout":ha=sc=as=null;break;case"mousedown":ac=!0;break;case"contextmenu":case"mouseup":case"dragend":ac=!1,Bh(we,o,Se);break;case"selectionchange":if(Ig)break;case"keydown":case"keyup":Bh(we,o,Se)}var et;if(tc)e:{switch(t){case"compositionstart":var st="onCompositionStart";break e;case"compositionend":st="onCompositionEnd";break e;case"compositionupdate":st="onCompositionUpdate";break e}st=void 0}else ss?Ah(t,o)&&(st="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(st="onCompositionStart");st&&(bh&&o.locale!=="ko"&&(ss||st!=="onCompositionStart"?st==="onCompositionEnd"&&ss&&(et=yh()):(tr=Se,Yl="value"in tr?tr.value:tr.textContent,ss=!0)),Je=po(ae,st),0<Je.length&&(st=new Eh(st,t,null,o,Se),we.push({event:st,listeners:Je}),et?st.data=et:(et=Ch(o),et!==null&&(st.data=et)))),(et=Mg?Eg(t,o):wg(t,o))&&(ae=po(ae,"onBeforeInput"),0<ae.length&&(Se=new Eh("onBeforeInput","beforeinput",null,o,Se),we.push({event:Se,listeners:ae}),Se.data=et))}Yh(we,i)})}function ma(t,i,o){return{instance:t,listener:i,currentTarget:o}}function po(t,i){for(var o=i+"Capture",c=[];t!==null;){var h=t,x=h.stateNode;h.tag===5&&x!==null&&(h=x,x=Wt(t,o),x!=null&&c.unshift(ma(t,x,h)),x=Wt(t,i),x!=null&&c.push(ma(t,x,h))),t=t.return}return c}function ls(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Zh(t,i,o,c,h){for(var x=i._reactName,E=[];o!==null&&o!==c;){var k=o,z=k.alternate,ae=k.stateNode;if(z!==null&&z===c)break;k.tag===5&&ae!==null&&(k=ae,h?(z=Wt(o,x),z!=null&&E.unshift(ma(o,z,k))):h||(z=Wt(o,x),z!=null&&E.push(ma(o,z,k)))),o=o.return}E.length!==0&&t.push({event:i,listeners:E})}var jg=/\r\n?/g,Og=/\u0000|\uFFFD/g;function Qh(t){return(typeof t=="string"?t:""+t).replace(jg,`
`).replace(Og,"")}function mo(t,i,o){if(i=Qh(i),Qh(t)!==i&&o)throw Error(n(425))}function xo(){}var hc=null,fc=null;function pc(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var mc=typeof setTimeout=="function"?setTimeout:void 0,Bg=typeof clearTimeout=="function"?clearTimeout:void 0,Jh=typeof Promise=="function"?Promise:void 0,zg=typeof queueMicrotask=="function"?queueMicrotask:typeof Jh<"u"?function(t){return Jh.resolve(null).then(t).catch(Vg)}:mc;function Vg(t){setTimeout(function(){throw t})}function xc(t,i){var o=i,c=0;do{var h=o.nextSibling;if(t.removeChild(o),h&&h.nodeType===8)if(o=h.data,o==="/$"){if(c===0){t.removeChild(h),sa(i);return}c--}else o!=="$"&&o!=="$?"&&o!=="$!"||c++;o=h}while(o);sa(i)}function ir(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return t}function ef(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return t;i--}else o==="/$"&&i++}t=t.previousSibling}return null}var cs=Math.random().toString(36).slice(2),Si="__reactFiber$"+cs,xa="__reactProps$"+cs,Ri="__reactContainer$"+cs,gc="__reactEvents$"+cs,Hg="__reactListeners$"+cs,Gg="__reactHandles$"+cs;function Rr(t){var i=t[Si];if(i)return i;for(var o=t.parentNode;o;){if(i=o[Ri]||o[Si]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(t=ef(t);t!==null;){if(o=t[Si])return o;t=ef(t)}return i}t=o,o=t.parentNode}return null}function ga(t){return t=t[Si]||t[Ri],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function us(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function go(t){return t[xa]||null}var vc=[],ds=-1;function rr(t){return{current:t}}function Ot(t){0>ds||(t.current=vc[ds],vc[ds]=null,ds--)}function kt(t,i){ds++,vc[ds]=t.current,t.current=i}var sr={},mn=rr(sr),Tn=rr(!1),Pr=sr;function hs(t,i){var o=t.type.contextTypes;if(!o)return sr;var c=t.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var h={},x;for(x in o)h[x]=i[x];return c&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=h),h}function Nn(t){return t=t.childContextTypes,t!=null}function vo(){Ot(Tn),Ot(mn)}function tf(t,i,o){if(mn.current!==sr)throw Error(n(168));kt(mn,i),kt(Tn,o)}function nf(t,i,o){var c=t.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return o;c=c.getChildContext();for(var h in c)if(!(h in i))throw Error(n(108,_e(t)||"Unknown",h));return te({},o,c)}function _o(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||sr,Pr=mn.current,kt(mn,t),kt(Tn,Tn.current),!0}function rf(t,i,o){var c=t.stateNode;if(!c)throw Error(n(169));o?(t=nf(t,i,Pr),c.__reactInternalMemoizedMergedChildContext=t,Ot(Tn),Ot(mn),kt(mn,t)):Ot(Tn),kt(Tn,o)}var Pi=null,yo=!1,_c=!1;function sf(t){Pi===null?Pi=[t]:Pi.push(t)}function Wg(t){yo=!0,sf(t)}function ar(){if(!_c&&Pi!==null){_c=!0;var t=0,i=It;try{var o=Pi;for(It=1;t<o.length;t++){var c=o[t];do c=c(!0);while(c!==null)}Pi=null,yo=!1}catch(h){throw Pi!==null&&(Pi=Pi.slice(t+1)),oe(Ve,ar),h}finally{It=i,_c=!1}}return null}var fs=[],ps=0,So=null,Mo=0,qn=[],$n=0,Dr=null,Di=1,Li="";function Lr(t,i){fs[ps++]=Mo,fs[ps++]=So,So=t,Mo=i}function af(t,i,o){qn[$n++]=Di,qn[$n++]=Li,qn[$n++]=Dr,Dr=t;var c=Di;t=Li;var h=32-ft(c)-1;c&=~(1<<h),o+=1;var x=32-ft(i)+h;if(30<x){var E=h-h%5;x=(c&(1<<E)-1).toString(32),c>>=E,h-=E,Di=1<<32-ft(i)+h|o<<h|c,Li=x+t}else Di=1<<x|o<<h|c,Li=t}function yc(t){t.return!==null&&(Lr(t,1),af(t,1,0))}function Sc(t){for(;t===So;)So=fs[--ps],fs[ps]=null,Mo=fs[--ps],fs[ps]=null;for(;t===Dr;)Dr=qn[--$n],qn[$n]=null,Li=qn[--$n],qn[$n]=null,Di=qn[--$n],qn[$n]=null}var jn=null,On=null,zt=!1,ai=null;function of(t,i){var o=Qn(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=t,i=t.deletions,i===null?(t.deletions=[o],t.flags|=16):i.push(o)}function lf(t,i){switch(t.tag){case 5:var o=t.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(t.stateNode=i,jn=t,On=ir(i.firstChild),!0):!1;case 6:return i=t.pendingProps===""||i.nodeType!==3?null:i,i!==null?(t.stateNode=i,jn=t,On=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=Dr!==null?{id:Di,overflow:Li}:null,t.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=Qn(18,null,null,0),o.stateNode=i,o.return=t,t.child=o,jn=t,On=null,!0):!1;default:return!1}}function Mc(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Ec(t){if(zt){var i=On;if(i){var o=i;if(!lf(t,i)){if(Mc(t))throw Error(n(418));i=ir(o.nextSibling);var c=jn;i&&lf(t,i)?of(c,o):(t.flags=t.flags&-4097|2,zt=!1,jn=t)}}else{if(Mc(t))throw Error(n(418));t.flags=t.flags&-4097|2,zt=!1,jn=t}}}function cf(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;jn=t}function Eo(t){if(t!==jn)return!1;if(!zt)return cf(t),zt=!0,!1;var i;if((i=t.tag!==3)&&!(i=t.tag!==5)&&(i=t.type,i=i!=="head"&&i!=="body"&&!pc(t.type,t.memoizedProps)),i&&(i=On)){if(Mc(t))throw uf(),Error(n(418));for(;i;)of(t,i),i=ir(i.nextSibling)}if(cf(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,i=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(i===0){On=ir(t.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}t=t.nextSibling}On=null}}else On=jn?ir(t.stateNode.nextSibling):null;return!0}function uf(){for(var t=On;t;)t=ir(t.nextSibling)}function ms(){On=jn=null,zt=!1}function wc(t){ai===null?ai=[t]:ai.push(t)}var Xg=C.ReactCurrentBatchConfig;function va(t,i,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(n(309));var c=o.stateNode}if(!c)throw Error(n(147,t));var h=c,x=""+t;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===x?i.ref:(i=function(E){var k=h.refs;E===null?delete k[x]:k[x]=E},i._stringRef=x,i)}if(typeof t!="string")throw Error(n(284));if(!o._owner)throw Error(n(290,t))}return t}function wo(t,i){throw t=Object.prototype.toString.call(i),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t))}function df(t){var i=t._init;return i(t._payload)}function hf(t){function i(Z,H){if(t){var J=Z.deletions;J===null?(Z.deletions=[H],Z.flags|=16):J.push(H)}}function o(Z,H){if(!t)return null;for(;H!==null;)i(Z,H),H=H.sibling;return null}function c(Z,H){for(Z=new Map;H!==null;)H.key!==null?Z.set(H.key,H):Z.set(H.index,H),H=H.sibling;return Z}function h(Z,H){return Z=pr(Z,H),Z.index=0,Z.sibling=null,Z}function x(Z,H,J){return Z.index=J,t?(J=Z.alternate,J!==null?(J=J.index,J<H?(Z.flags|=2,H):J):(Z.flags|=2,H)):(Z.flags|=1048576,H)}function E(Z){return t&&Z.alternate===null&&(Z.flags|=2),Z}function k(Z,H,J,Ae){return H===null||H.tag!==6?(H=mu(J,Z.mode,Ae),H.return=Z,H):(H=h(H,J),H.return=Z,H)}function z(Z,H,J,Ae){var $e=J.type;return $e===O?Se(Z,H,J.props.children,Ae,J.key):H!==null&&(H.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===G&&df($e)===H.type)?(Ae=h(H,J.props),Ae.ref=va(Z,H,J),Ae.return=Z,Ae):(Ae=$o(J.type,J.key,J.props,null,Z.mode,Ae),Ae.ref=va(Z,H,J),Ae.return=Z,Ae)}function ae(Z,H,J,Ae){return H===null||H.tag!==4||H.stateNode.containerInfo!==J.containerInfo||H.stateNode.implementation!==J.implementation?(H=xu(J,Z.mode,Ae),H.return=Z,H):(H=h(H,J.children||[]),H.return=Z,H)}function Se(Z,H,J,Ae,$e){return H===null||H.tag!==7?(H=zr(J,Z.mode,Ae,$e),H.return=Z,H):(H=h(H,J),H.return=Z,H)}function we(Z,H,J){if(typeof H=="string"&&H!==""||typeof H=="number")return H=mu(""+H,Z.mode,J),H.return=Z,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case Q:return J=$o(H.type,H.key,H.props,null,Z.mode,J),J.ref=va(Z,null,H),J.return=Z,J;case B:return H=xu(H,Z.mode,J),H.return=Z,H;case G:var Ae=H._init;return we(Z,Ae(H._payload),J)}if(Ge(H)||ce(H))return H=zr(H,Z.mode,J,null),H.return=Z,H;wo(Z,H)}return null}function ye(Z,H,J,Ae){var $e=H!==null?H.key:null;if(typeof J=="string"&&J!==""||typeof J=="number")return $e!==null?null:k(Z,H,""+J,Ae);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case Q:return J.key===$e?z(Z,H,J,Ae):null;case B:return J.key===$e?ae(Z,H,J,Ae):null;case G:return $e=J._init,ye(Z,H,$e(J._payload),Ae)}if(Ge(J)||ce(J))return $e!==null?null:Se(Z,H,J,Ae,null);wo(Z,J)}return null}function Fe(Z,H,J,Ae,$e){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return Z=Z.get(J)||null,k(H,Z,""+Ae,$e);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case Q:return Z=Z.get(Ae.key===null?J:Ae.key)||null,z(H,Z,Ae,$e);case B:return Z=Z.get(Ae.key===null?J:Ae.key)||null,ae(H,Z,Ae,$e);case G:var Je=Ae._init;return Fe(Z,H,J,Je(Ae._payload),$e)}if(Ge(Ae)||ce(Ae))return Z=Z.get(J)||null,Se(H,Z,Ae,$e,null);wo(H,Ae)}return null}function Be(Z,H,J,Ae){for(var $e=null,Je=null,et=H,st=H=0,on=null;et!==null&&st<J.length;st++){et.index>st?(on=et,et=null):on=et.sibling;var Ct=ye(Z,et,J[st],Ae);if(Ct===null){et===null&&(et=on);break}t&&et&&Ct.alternate===null&&i(Z,et),H=x(Ct,H,st),Je===null?$e=Ct:Je.sibling=Ct,Je=Ct,et=on}if(st===J.length)return o(Z,et),zt&&Lr(Z,st),$e;if(et===null){for(;st<J.length;st++)et=we(Z,J[st],Ae),et!==null&&(H=x(et,H,st),Je===null?$e=et:Je.sibling=et,Je=et);return zt&&Lr(Z,st),$e}for(et=c(Z,et);st<J.length;st++)on=Fe(et,Z,st,J[st],Ae),on!==null&&(t&&on.alternate!==null&&et.delete(on.key===null?st:on.key),H=x(on,H,st),Je===null?$e=on:Je.sibling=on,Je=on);return t&&et.forEach(function(mr){return i(Z,mr)}),zt&&Lr(Z,st),$e}function He(Z,H,J,Ae){var $e=ce(J);if(typeof $e!="function")throw Error(n(150));if(J=$e.call(J),J==null)throw Error(n(151));for(var Je=$e=null,et=H,st=H=0,on=null,Ct=J.next();et!==null&&!Ct.done;st++,Ct=J.next()){et.index>st?(on=et,et=null):on=et.sibling;var mr=ye(Z,et,Ct.value,Ae);if(mr===null){et===null&&(et=on);break}t&&et&&mr.alternate===null&&i(Z,et),H=x(mr,H,st),Je===null?$e=mr:Je.sibling=mr,Je=mr,et=on}if(Ct.done)return o(Z,et),zt&&Lr(Z,st),$e;if(et===null){for(;!Ct.done;st++,Ct=J.next())Ct=we(Z,Ct.value,Ae),Ct!==null&&(H=x(Ct,H,st),Je===null?$e=Ct:Je.sibling=Ct,Je=Ct);return zt&&Lr(Z,st),$e}for(et=c(Z,et);!Ct.done;st++,Ct=J.next())Ct=Fe(et,Z,st,Ct.value,Ae),Ct!==null&&(t&&Ct.alternate!==null&&et.delete(Ct.key===null?st:Ct.key),H=x(Ct,H,st),Je===null?$e=Ct:Je.sibling=Ct,Je=Ct);return t&&et.forEach(function(b0){return i(Z,b0)}),zt&&Lr(Z,st),$e}function Yt(Z,H,J,Ae){if(typeof J=="object"&&J!==null&&J.type===O&&J.key===null&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case Q:e:{for(var $e=J.key,Je=H;Je!==null;){if(Je.key===$e){if($e=J.type,$e===O){if(Je.tag===7){o(Z,Je.sibling),H=h(Je,J.props.children),H.return=Z,Z=H;break e}}else if(Je.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===G&&df($e)===Je.type){o(Z,Je.sibling),H=h(Je,J.props),H.ref=va(Z,Je,J),H.return=Z,Z=H;break e}o(Z,Je);break}else i(Z,Je);Je=Je.sibling}J.type===O?(H=zr(J.props.children,Z.mode,Ae,J.key),H.return=Z,Z=H):(Ae=$o(J.type,J.key,J.props,null,Z.mode,Ae),Ae.ref=va(Z,H,J),Ae.return=Z,Z=Ae)}return E(Z);case B:e:{for(Je=J.key;H!==null;){if(H.key===Je)if(H.tag===4&&H.stateNode.containerInfo===J.containerInfo&&H.stateNode.implementation===J.implementation){o(Z,H.sibling),H=h(H,J.children||[]),H.return=Z,Z=H;break e}else{o(Z,H);break}else i(Z,H);H=H.sibling}H=xu(J,Z.mode,Ae),H.return=Z,Z=H}return E(Z);case G:return Je=J._init,Yt(Z,H,Je(J._payload),Ae)}if(Ge(J))return Be(Z,H,J,Ae);if(ce(J))return He(Z,H,J,Ae);wo(Z,J)}return typeof J=="string"&&J!==""||typeof J=="number"?(J=""+J,H!==null&&H.tag===6?(o(Z,H.sibling),H=h(H,J),H.return=Z,Z=H):(o(Z,H),H=mu(J,Z.mode,Ae),H.return=Z,Z=H),E(Z)):o(Z,H)}return Yt}var xs=hf(!0),ff=hf(!1),bo=rr(null),To=null,gs=null,bc=null;function Tc(){bc=gs=To=null}function Nc(t){var i=bo.current;Ot(bo),t._currentValue=i}function Ac(t,i,o){for(;t!==null;){var c=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),t===o)break;t=t.return}}function vs(t,i){To=t,bc=gs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&i)!==0&&(An=!0),t.firstContext=null)}function Yn(t){var i=t._currentValue;if(bc!==t)if(t={context:t,memoizedValue:i,next:null},gs===null){if(To===null)throw Error(n(308));gs=t,To.dependencies={lanes:0,firstContext:t}}else gs=gs.next=t;return i}var Ir=null;function Cc(t){Ir===null?Ir=[t]:Ir.push(t)}function pf(t,i,o,c){var h=i.interleaved;return h===null?(o.next=o,Cc(i)):(o.next=h.next,h.next=o),i.interleaved=o,Ii(t,c)}function Ii(t,i){t.lanes|=i;var o=t.alternate;for(o!==null&&(o.lanes|=i),o=t,t=t.return;t!==null;)t.childLanes|=i,o=t.alternate,o!==null&&(o.childLanes|=i),o=t,t=t.return;return o.tag===3?o.stateNode:null}var or=!1;function Rc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function mf(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ui(t,i){return{eventTime:t,lane:i,tag:0,payload:null,callback:null,next:null}}function lr(t,i,o){var c=t.updateQueue;if(c===null)return null;if(c=c.shared,(wt&2)!==0){var h=c.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),c.pending=i,Ii(t,o)}return h=c.interleaved,h===null?(i.next=i,Cc(c)):(i.next=h.next,h.next=i),c.interleaved=i,Ii(t,o)}function No(t,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var c=i.lanes;c&=t.pendingLanes,o|=c,i.lanes=o,Gl(t,o)}}function xf(t,i){var o=t.updateQueue,c=t.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var h=null,x=null;if(o=o.firstBaseUpdate,o!==null){do{var E={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};x===null?h=x=E:x=x.next=E,o=o.next}while(o!==null);x===null?h=x=i:x=x.next=i}else h=x=i;o={baseState:c.baseState,firstBaseUpdate:h,lastBaseUpdate:x,shared:c.shared,effects:c.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=i:t.next=i,o.lastBaseUpdate=i}function Ao(t,i,o,c){var h=t.updateQueue;or=!1;var x=h.firstBaseUpdate,E=h.lastBaseUpdate,k=h.shared.pending;if(k!==null){h.shared.pending=null;var z=k,ae=z.next;z.next=null,E===null?x=ae:E.next=ae,E=z;var Se=t.alternate;Se!==null&&(Se=Se.updateQueue,k=Se.lastBaseUpdate,k!==E&&(k===null?Se.firstBaseUpdate=ae:k.next=ae,Se.lastBaseUpdate=z))}if(x!==null){var we=h.baseState;E=0,Se=ae=z=null,k=x;do{var ye=k.lane,Fe=k.eventTime;if((c&ye)===ye){Se!==null&&(Se=Se.next={eventTime:Fe,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var Be=t,He=k;switch(ye=i,Fe=o,He.tag){case 1:if(Be=He.payload,typeof Be=="function"){we=Be.call(Fe,we,ye);break e}we=Be;break e;case 3:Be.flags=Be.flags&-65537|128;case 0:if(Be=He.payload,ye=typeof Be=="function"?Be.call(Fe,we,ye):Be,ye==null)break e;we=te({},we,ye);break e;case 2:or=!0}}k.callback!==null&&k.lane!==0&&(t.flags|=64,ye=h.effects,ye===null?h.effects=[k]:ye.push(k))}else Fe={eventTime:Fe,lane:ye,tag:k.tag,payload:k.payload,callback:k.callback,next:null},Se===null?(ae=Se=Fe,z=we):Se=Se.next=Fe,E|=ye;if(k=k.next,k===null){if(k=h.shared.pending,k===null)break;ye=k,k=ye.next,ye.next=null,h.lastBaseUpdate=ye,h.shared.pending=null}}while(!0);if(Se===null&&(z=we),h.baseState=z,h.firstBaseUpdate=ae,h.lastBaseUpdate=Se,i=h.shared.interleaved,i!==null){h=i;do E|=h.lane,h=h.next;while(h!==i)}else x===null&&(h.shared.lanes=0);kr|=E,t.lanes=E,t.memoizedState=we}}function gf(t,i,o){if(t=i.effects,i.effects=null,t!==null)for(i=0;i<t.length;i++){var c=t[i],h=c.callback;if(h!==null){if(c.callback=null,c=o,typeof h!="function")throw Error(n(191,h));h.call(c)}}}var _a={},Mi=rr(_a),ya=rr(_a),Sa=rr(_a);function Ur(t){if(t===_a)throw Error(n(174));return t}function Pc(t,i){switch(kt(Sa,i),kt(ya,t),kt(Mi,_a),t=i.nodeType,t){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:ze(null,"");break;default:t=t===8?i.parentNode:i,i=t.namespaceURI||null,t=t.tagName,i=ze(i,t)}Ot(Mi),kt(Mi,i)}function _s(){Ot(Mi),Ot(ya),Ot(Sa)}function vf(t){Ur(Sa.current);var i=Ur(Mi.current),o=ze(i,t.type);i!==o&&(kt(ya,t),kt(Mi,o))}function Dc(t){ya.current===t&&(Ot(Mi),Ot(ya))}var Ht=rr(0);function Co(t){for(var i=t;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Lc=[];function Ic(){for(var t=0;t<Lc.length;t++)Lc[t]._workInProgressVersionPrimary=null;Lc.length=0}var Ro=C.ReactCurrentDispatcher,Uc=C.ReactCurrentBatchConfig,Fr=0,Gt=null,Jt=null,sn=null,Po=!1,Ma=!1,Ea=0,qg=0;function xn(){throw Error(n(321))}function Fc(t,i){if(i===null)return!1;for(var o=0;o<i.length&&o<t.length;o++)if(!si(t[o],i[o]))return!1;return!0}function kc(t,i,o,c,h,x){if(Fr=x,Gt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Ro.current=t===null||t.memoizedState===null?Zg:Qg,t=o(c,h),Ma){x=0;do{if(Ma=!1,Ea=0,25<=x)throw Error(n(301));x+=1,sn=Jt=null,i.updateQueue=null,Ro.current=Jg,t=o(c,h)}while(Ma)}if(Ro.current=Io,i=Jt!==null&&Jt.next!==null,Fr=0,sn=Jt=Gt=null,Po=!1,i)throw Error(n(300));return t}function jc(){var t=Ea!==0;return Ea=0,t}function Ei(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?Gt.memoizedState=sn=t:sn=sn.next=t,sn}function Kn(){if(Jt===null){var t=Gt.alternate;t=t!==null?t.memoizedState:null}else t=Jt.next;var i=sn===null?Gt.memoizedState:sn.next;if(i!==null)sn=i,Jt=t;else{if(t===null)throw Error(n(310));Jt=t,t={memoizedState:Jt.memoizedState,baseState:Jt.baseState,baseQueue:Jt.baseQueue,queue:Jt.queue,next:null},sn===null?Gt.memoizedState=sn=t:sn=sn.next=t}return sn}function wa(t,i){return typeof i=="function"?i(t):i}function Oc(t){var i=Kn(),o=i.queue;if(o===null)throw Error(n(311));o.lastRenderedReducer=t;var c=Jt,h=c.baseQueue,x=o.pending;if(x!==null){if(h!==null){var E=h.next;h.next=x.next,x.next=E}c.baseQueue=h=x,o.pending=null}if(h!==null){x=h.next,c=c.baseState;var k=E=null,z=null,ae=x;do{var Se=ae.lane;if((Fr&Se)===Se)z!==null&&(z=z.next={lane:0,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null}),c=ae.hasEagerState?ae.eagerState:t(c,ae.action);else{var we={lane:Se,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null};z===null?(k=z=we,E=c):z=z.next=we,Gt.lanes|=Se,kr|=Se}ae=ae.next}while(ae!==null&&ae!==x);z===null?E=c:z.next=k,si(c,i.memoizedState)||(An=!0),i.memoizedState=c,i.baseState=E,i.baseQueue=z,o.lastRenderedState=c}if(t=o.interleaved,t!==null){h=t;do x=h.lane,Gt.lanes|=x,kr|=x,h=h.next;while(h!==t)}else h===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function Bc(t){var i=Kn(),o=i.queue;if(o===null)throw Error(n(311));o.lastRenderedReducer=t;var c=o.dispatch,h=o.pending,x=i.memoizedState;if(h!==null){o.pending=null;var E=h=h.next;do x=t(x,E.action),E=E.next;while(E!==h);si(x,i.memoizedState)||(An=!0),i.memoizedState=x,i.baseQueue===null&&(i.baseState=x),o.lastRenderedState=x}return[x,c]}function _f(){}function yf(t,i){var o=Gt,c=Kn(),h=i(),x=!si(c.memoizedState,h);if(x&&(c.memoizedState=h,An=!0),c=c.queue,zc(Ef.bind(null,o,c,t),[t]),c.getSnapshot!==i||x||sn!==null&&sn.memoizedState.tag&1){if(o.flags|=2048,ba(9,Mf.bind(null,o,c,h,i),void 0,null),an===null)throw Error(n(349));(Fr&30)!==0||Sf(o,i,h)}return h}function Sf(t,i,o){t.flags|=16384,t={getSnapshot:i,value:o},i=Gt.updateQueue,i===null?(i={lastEffect:null,stores:null},Gt.updateQueue=i,i.stores=[t]):(o=i.stores,o===null?i.stores=[t]:o.push(t))}function Mf(t,i,o,c){i.value=o,i.getSnapshot=c,wf(i)&&bf(t)}function Ef(t,i,o){return o(function(){wf(i)&&bf(t)})}function wf(t){var i=t.getSnapshot;t=t.value;try{var o=i();return!si(t,o)}catch{return!0}}function bf(t){var i=Ii(t,1);i!==null&&ui(i,t,1,-1)}function Tf(t){var i=Ei();return typeof t=="function"&&(t=t()),i.memoizedState=i.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:wa,lastRenderedState:t},i.queue=t,t=t.dispatch=Kg.bind(null,Gt,t),[i.memoizedState,t]}function ba(t,i,o,c){return t={tag:t,create:i,destroy:o,deps:c,next:null},i=Gt.updateQueue,i===null?(i={lastEffect:null,stores:null},Gt.updateQueue=i,i.lastEffect=t.next=t):(o=i.lastEffect,o===null?i.lastEffect=t.next=t:(c=o.next,o.next=t,t.next=c,i.lastEffect=t)),t}function Nf(){return Kn().memoizedState}function Do(t,i,o,c){var h=Ei();Gt.flags|=t,h.memoizedState=ba(1|i,o,void 0,c===void 0?null:c)}function Lo(t,i,o,c){var h=Kn();c=c===void 0?null:c;var x=void 0;if(Jt!==null){var E=Jt.memoizedState;if(x=E.destroy,c!==null&&Fc(c,E.deps)){h.memoizedState=ba(i,o,x,c);return}}Gt.flags|=t,h.memoizedState=ba(1|i,o,x,c)}function Af(t,i){return Do(8390656,8,t,i)}function zc(t,i){return Lo(2048,8,t,i)}function Cf(t,i){return Lo(4,2,t,i)}function Rf(t,i){return Lo(4,4,t,i)}function Pf(t,i){if(typeof i=="function")return t=t(),i(t),function(){i(null)};if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Df(t,i,o){return o=o!=null?o.concat([t]):null,Lo(4,4,Pf.bind(null,i,t),o)}function Vc(){}function Lf(t,i){var o=Kn();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Fc(i,c[1])?c[0]:(o.memoizedState=[t,i],t)}function If(t,i){var o=Kn();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Fc(i,c[1])?c[0]:(t=t(),o.memoizedState=[t,i],t)}function Uf(t,i,o){return(Fr&21)===0?(t.baseState&&(t.baseState=!1,An=!0),t.memoizedState=o):(si(o,i)||(o=Sn(),Gt.lanes|=o,kr|=o,t.baseState=!0),i)}function $g(t,i){var o=It;It=o!==0&&4>o?o:4,t(!0);var c=Uc.transition;Uc.transition={};try{t(!1),i()}finally{It=o,Uc.transition=c}}function Ff(){return Kn().memoizedState}function Yg(t,i,o){var c=hr(t);if(o={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null},kf(t))jf(i,o);else if(o=pf(t,i,o,c),o!==null){var h=En();ui(o,t,c,h),Of(o,i,c)}}function Kg(t,i,o){var c=hr(t),h={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null};if(kf(t))jf(i,h);else{var x=t.alternate;if(t.lanes===0&&(x===null||x.lanes===0)&&(x=i.lastRenderedReducer,x!==null))try{var E=i.lastRenderedState,k=x(E,o);if(h.hasEagerState=!0,h.eagerState=k,si(k,E)){var z=i.interleaved;z===null?(h.next=h,Cc(i)):(h.next=z.next,z.next=h),i.interleaved=h;return}}catch{}finally{}o=pf(t,i,h,c),o!==null&&(h=En(),ui(o,t,c,h),Of(o,i,c))}}function kf(t){var i=t.alternate;return t===Gt||i!==null&&i===Gt}function jf(t,i){Ma=Po=!0;var o=t.pending;o===null?i.next=i:(i.next=o.next,o.next=i),t.pending=i}function Of(t,i,o){if((o&4194240)!==0){var c=i.lanes;c&=t.pendingLanes,o|=c,i.lanes=o,Gl(t,o)}}var Io={readContext:Yn,useCallback:xn,useContext:xn,useEffect:xn,useImperativeHandle:xn,useInsertionEffect:xn,useLayoutEffect:xn,useMemo:xn,useReducer:xn,useRef:xn,useState:xn,useDebugValue:xn,useDeferredValue:xn,useTransition:xn,useMutableSource:xn,useSyncExternalStore:xn,useId:xn,unstable_isNewReconciler:!1},Zg={readContext:Yn,useCallback:function(t,i){return Ei().memoizedState=[t,i===void 0?null:i],t},useContext:Yn,useEffect:Af,useImperativeHandle:function(t,i,o){return o=o!=null?o.concat([t]):null,Do(4194308,4,Pf.bind(null,i,t),o)},useLayoutEffect:function(t,i){return Do(4194308,4,t,i)},useInsertionEffect:function(t,i){return Do(4,2,t,i)},useMemo:function(t,i){var o=Ei();return i=i===void 0?null:i,t=t(),o.memoizedState=[t,i],t},useReducer:function(t,i,o){var c=Ei();return i=o!==void 0?o(i):i,c.memoizedState=c.baseState=i,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},c.queue=t,t=t.dispatch=Yg.bind(null,Gt,t),[c.memoizedState,t]},useRef:function(t){var i=Ei();return t={current:t},i.memoizedState=t},useState:Tf,useDebugValue:Vc,useDeferredValue:function(t){return Ei().memoizedState=t},useTransition:function(){var t=Tf(!1),i=t[0];return t=$g.bind(null,t[1]),Ei().memoizedState=t,[i,t]},useMutableSource:function(){},useSyncExternalStore:function(t,i,o){var c=Gt,h=Ei();if(zt){if(o===void 0)throw Error(n(407));o=o()}else{if(o=i(),an===null)throw Error(n(349));(Fr&30)!==0||Sf(c,i,o)}h.memoizedState=o;var x={value:o,getSnapshot:i};return h.queue=x,Af(Ef.bind(null,c,x,t),[t]),c.flags|=2048,ba(9,Mf.bind(null,c,x,o,i),void 0,null),o},useId:function(){var t=Ei(),i=an.identifierPrefix;if(zt){var o=Li,c=Di;o=(c&~(1<<32-ft(c)-1)).toString(32)+o,i=":"+i+"R"+o,o=Ea++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=qg++,i=":"+i+"r"+o.toString(32)+":";return t.memoizedState=i},unstable_isNewReconciler:!1},Qg={readContext:Yn,useCallback:Lf,useContext:Yn,useEffect:zc,useImperativeHandle:Df,useInsertionEffect:Cf,useLayoutEffect:Rf,useMemo:If,useReducer:Oc,useRef:Nf,useState:function(){return Oc(wa)},useDebugValue:Vc,useDeferredValue:function(t){var i=Kn();return Uf(i,Jt.memoizedState,t)},useTransition:function(){var t=Oc(wa)[0],i=Kn().memoizedState;return[t,i]},useMutableSource:_f,useSyncExternalStore:yf,useId:Ff,unstable_isNewReconciler:!1},Jg={readContext:Yn,useCallback:Lf,useContext:Yn,useEffect:zc,useImperativeHandle:Df,useInsertionEffect:Cf,useLayoutEffect:Rf,useMemo:If,useReducer:Bc,useRef:Nf,useState:function(){return Bc(wa)},useDebugValue:Vc,useDeferredValue:function(t){var i=Kn();return Jt===null?i.memoizedState=t:Uf(i,Jt.memoizedState,t)},useTransition:function(){var t=Bc(wa)[0],i=Kn().memoizedState;return[t,i]},useMutableSource:_f,useSyncExternalStore:yf,useId:Ff,unstable_isNewReconciler:!1};function oi(t,i){if(t&&t.defaultProps){i=te({},i),t=t.defaultProps;for(var o in t)i[o]===void 0&&(i[o]=t[o]);return i}return i}function Hc(t,i,o,c){i=t.memoizedState,o=o(c,i),o=o==null?i:te({},i,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var Uo={isMounted:function(t){return(t=t._reactInternals)?_i(t)===t:!1},enqueueSetState:function(t,i,o){t=t._reactInternals;var c=En(),h=hr(t),x=Ui(c,h);x.payload=i,o!=null&&(x.callback=o),i=lr(t,x,h),i!==null&&(ui(i,t,h,c),No(i,t,h))},enqueueReplaceState:function(t,i,o){t=t._reactInternals;var c=En(),h=hr(t),x=Ui(c,h);x.tag=1,x.payload=i,o!=null&&(x.callback=o),i=lr(t,x,h),i!==null&&(ui(i,t,h,c),No(i,t,h))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var o=En(),c=hr(t),h=Ui(o,c);h.tag=2,i!=null&&(h.callback=i),i=lr(t,h,c),i!==null&&(ui(i,t,c,o),No(i,t,c))}};function Bf(t,i,o,c,h,x,E){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(c,x,E):i.prototype&&i.prototype.isPureReactComponent?!da(o,c)||!da(h,x):!0}function zf(t,i,o){var c=!1,h=sr,x=i.contextType;return typeof x=="object"&&x!==null?x=Yn(x):(h=Nn(i)?Pr:mn.current,c=i.contextTypes,x=(c=c!=null)?hs(t,h):sr),i=new i(o,x),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Uo,t.stateNode=i,i._reactInternals=t,c&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=h,t.__reactInternalMemoizedMaskedChildContext=x),i}function Vf(t,i,o,c){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,c),i.state!==t&&Uo.enqueueReplaceState(i,i.state,null)}function Gc(t,i,o,c){var h=t.stateNode;h.props=o,h.state=t.memoizedState,h.refs={},Rc(t);var x=i.contextType;typeof x=="object"&&x!==null?h.context=Yn(x):(x=Nn(i)?Pr:mn.current,h.context=hs(t,x)),h.state=t.memoizedState,x=i.getDerivedStateFromProps,typeof x=="function"&&(Hc(t,i,x,o),h.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(i=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),i!==h.state&&Uo.enqueueReplaceState(h,h.state,null),Ao(t,o,h,c),h.state=t.memoizedState),typeof h.componentDidMount=="function"&&(t.flags|=4194308)}function ys(t,i){try{var o="",c=i;do o+=ge(c),c=c.return;while(c);var h=o}catch(x){h=`
Error generating stack: `+x.message+`
`+x.stack}return{value:t,source:i,stack:h,digest:null}}function Wc(t,i,o){return{value:t,source:null,stack:o??null,digest:i??null}}function Xc(t,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var e0=typeof WeakMap=="function"?WeakMap:Map;function Hf(t,i,o){o=Ui(-1,o),o.tag=3,o.payload={element:null};var c=i.value;return o.callback=function(){Vo||(Vo=!0,ou=c),Xc(t,i)},o}function Gf(t,i,o){o=Ui(-1,o),o.tag=3;var c=t.type.getDerivedStateFromError;if(typeof c=="function"){var h=i.value;o.payload=function(){return c(h)},o.callback=function(){Xc(t,i)}}var x=t.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(o.callback=function(){Xc(t,i),typeof c!="function"&&(ur===null?ur=new Set([this]):ur.add(this));var E=i.stack;this.componentDidCatch(i.value,{componentStack:E!==null?E:""})}),o}function Wf(t,i,o){var c=t.pingCache;if(c===null){c=t.pingCache=new e0;var h=new Set;c.set(i,h)}else h=c.get(i),h===void 0&&(h=new Set,c.set(i,h));h.has(o)||(h.add(o),t=p0.bind(null,t,i,o),i.then(t,t))}function Xf(t){do{var i;if((i=t.tag===13)&&(i=t.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return t;t=t.return}while(t!==null);return null}function qf(t,i,o,c,h){return(t.mode&1)===0?(t===i?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=Ui(-1,1),i.tag=2,lr(o,i,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=h,t)}var t0=C.ReactCurrentOwner,An=!1;function Mn(t,i,o,c){i.child=t===null?ff(i,null,o,c):xs(i,t.child,o,c)}function $f(t,i,o,c,h){o=o.render;var x=i.ref;return vs(i,h),c=kc(t,i,o,c,x,h),o=jc(),t!==null&&!An?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~h,Fi(t,i,h)):(zt&&o&&yc(i),i.flags|=1,Mn(t,i,c,h),i.child)}function Yf(t,i,o,c,h){if(t===null){var x=o.type;return typeof x=="function"&&!pu(x)&&x.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=x,Kf(t,i,x,c,h)):(t=$o(o.type,null,c,i,i.mode,h),t.ref=i.ref,t.return=i,i.child=t)}if(x=t.child,(t.lanes&h)===0){var E=x.memoizedProps;if(o=o.compare,o=o!==null?o:da,o(E,c)&&t.ref===i.ref)return Fi(t,i,h)}return i.flags|=1,t=pr(x,c),t.ref=i.ref,t.return=i,i.child=t}function Kf(t,i,o,c,h){if(t!==null){var x=t.memoizedProps;if(da(x,c)&&t.ref===i.ref)if(An=!1,i.pendingProps=c=x,(t.lanes&h)!==0)(t.flags&131072)!==0&&(An=!0);else return i.lanes=t.lanes,Fi(t,i,h)}return qc(t,i,o,c,h)}function Zf(t,i,o){var c=i.pendingProps,h=c.children,x=t!==null?t.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},kt(Ms,Bn),Bn|=o;else{if((o&1073741824)===0)return t=x!==null?x.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:t,cachePool:null,transitions:null},i.updateQueue=null,kt(Ms,Bn),Bn|=t,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=x!==null?x.baseLanes:o,kt(Ms,Bn),Bn|=c}else x!==null?(c=x.baseLanes|o,i.memoizedState=null):c=o,kt(Ms,Bn),Bn|=c;return Mn(t,i,h,o),i.child}function Qf(t,i){var o=i.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function qc(t,i,o,c,h){var x=Nn(o)?Pr:mn.current;return x=hs(i,x),vs(i,h),o=kc(t,i,o,c,x,h),c=jc(),t!==null&&!An?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~h,Fi(t,i,h)):(zt&&c&&yc(i),i.flags|=1,Mn(t,i,o,h),i.child)}function Jf(t,i,o,c,h){if(Nn(o)){var x=!0;_o(i)}else x=!1;if(vs(i,h),i.stateNode===null)ko(t,i),zf(i,o,c),Gc(i,o,c,h),c=!0;else if(t===null){var E=i.stateNode,k=i.memoizedProps;E.props=k;var z=E.context,ae=o.contextType;typeof ae=="object"&&ae!==null?ae=Yn(ae):(ae=Nn(o)?Pr:mn.current,ae=hs(i,ae));var Se=o.getDerivedStateFromProps,we=typeof Se=="function"||typeof E.getSnapshotBeforeUpdate=="function";we||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(k!==c||z!==ae)&&Vf(i,E,c,ae),or=!1;var ye=i.memoizedState;E.state=ye,Ao(i,c,E,h),z=i.memoizedState,k!==c||ye!==z||Tn.current||or?(typeof Se=="function"&&(Hc(i,o,Se,c),z=i.memoizedState),(k=or||Bf(i,o,k,c,ye,z,ae))?(we||typeof E.UNSAFE_componentWillMount!="function"&&typeof E.componentWillMount!="function"||(typeof E.componentWillMount=="function"&&E.componentWillMount(),typeof E.UNSAFE_componentWillMount=="function"&&E.UNSAFE_componentWillMount()),typeof E.componentDidMount=="function"&&(i.flags|=4194308)):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=z),E.props=c,E.state=z,E.context=ae,c=k):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{E=i.stateNode,mf(t,i),k=i.memoizedProps,ae=i.type===i.elementType?k:oi(i.type,k),E.props=ae,we=i.pendingProps,ye=E.context,z=o.contextType,typeof z=="object"&&z!==null?z=Yn(z):(z=Nn(o)?Pr:mn.current,z=hs(i,z));var Fe=o.getDerivedStateFromProps;(Se=typeof Fe=="function"||typeof E.getSnapshotBeforeUpdate=="function")||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(k!==we||ye!==z)&&Vf(i,E,c,z),or=!1,ye=i.memoizedState,E.state=ye,Ao(i,c,E,h);var Be=i.memoizedState;k!==we||ye!==Be||Tn.current||or?(typeof Fe=="function"&&(Hc(i,o,Fe,c),Be=i.memoizedState),(ae=or||Bf(i,o,ae,c,ye,Be,z)||!1)?(Se||typeof E.UNSAFE_componentWillUpdate!="function"&&typeof E.componentWillUpdate!="function"||(typeof E.componentWillUpdate=="function"&&E.componentWillUpdate(c,Be,z),typeof E.UNSAFE_componentWillUpdate=="function"&&E.UNSAFE_componentWillUpdate(c,Be,z)),typeof E.componentDidUpdate=="function"&&(i.flags|=4),typeof E.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof E.componentDidUpdate!="function"||k===t.memoizedProps&&ye===t.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||k===t.memoizedProps&&ye===t.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Be),E.props=c,E.state=Be,E.context=z,c=ae):(typeof E.componentDidUpdate!="function"||k===t.memoizedProps&&ye===t.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||k===t.memoizedProps&&ye===t.memoizedState||(i.flags|=1024),c=!1)}return $c(t,i,o,c,x,h)}function $c(t,i,o,c,h,x){Qf(t,i);var E=(i.flags&128)!==0;if(!c&&!E)return h&&rf(i,o,!1),Fi(t,i,x);c=i.stateNode,t0.current=i;var k=E&&typeof o.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,t!==null&&E?(i.child=xs(i,t.child,null,x),i.child=xs(i,null,k,x)):Mn(t,i,k,x),i.memoizedState=c.state,h&&rf(i,o,!0),i.child}function ep(t){var i=t.stateNode;i.pendingContext?tf(t,i.pendingContext,i.pendingContext!==i.context):i.context&&tf(t,i.context,!1),Pc(t,i.containerInfo)}function tp(t,i,o,c,h){return ms(),wc(h),i.flags|=256,Mn(t,i,o,c),i.child}var Yc={dehydrated:null,treeContext:null,retryLane:0};function Kc(t){return{baseLanes:t,cachePool:null,transitions:null}}function np(t,i,o){var c=i.pendingProps,h=Ht.current,x=!1,E=(i.flags&128)!==0,k;if((k=E)||(k=t!==null&&t.memoizedState===null?!1:(h&2)!==0),k?(x=!0,i.flags&=-129):(t===null||t.memoizedState!==null)&&(h|=1),kt(Ht,h&1),t===null)return Ec(i),t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((i.mode&1)===0?i.lanes=1:t.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(E=c.children,t=c.fallback,x?(c=i.mode,x=i.child,E={mode:"hidden",children:E},(c&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=E):x=Yo(E,c,0,null),t=zr(t,c,o,null),x.return=i,t.return=i,x.sibling=t,i.child=x,i.child.memoizedState=Kc(o),i.memoizedState=Yc,t):Zc(i,E));if(h=t.memoizedState,h!==null&&(k=h.dehydrated,k!==null))return n0(t,i,E,c,k,h,o);if(x){x=c.fallback,E=i.mode,h=t.child,k=h.sibling;var z={mode:"hidden",children:c.children};return(E&1)===0&&i.child!==h?(c=i.child,c.childLanes=0,c.pendingProps=z,i.deletions=null):(c=pr(h,z),c.subtreeFlags=h.subtreeFlags&14680064),k!==null?x=pr(k,x):(x=zr(x,E,o,null),x.flags|=2),x.return=i,c.return=i,c.sibling=x,i.child=c,c=x,x=i.child,E=t.child.memoizedState,E=E===null?Kc(o):{baseLanes:E.baseLanes|o,cachePool:null,transitions:E.transitions},x.memoizedState=E,x.childLanes=t.childLanes&~o,i.memoizedState=Yc,c}return x=t.child,t=x.sibling,c=pr(x,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=o),c.return=i,c.sibling=null,t!==null&&(o=i.deletions,o===null?(i.deletions=[t],i.flags|=16):o.push(t)),i.child=c,i.memoizedState=null,c}function Zc(t,i){return i=Yo({mode:"visible",children:i},t.mode,0,null),i.return=t,t.child=i}function Fo(t,i,o,c){return c!==null&&wc(c),xs(i,t.child,null,o),t=Zc(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function n0(t,i,o,c,h,x,E){if(o)return i.flags&256?(i.flags&=-257,c=Wc(Error(n(422))),Fo(t,i,E,c)):i.memoizedState!==null?(i.child=t.child,i.flags|=128,null):(x=c.fallback,h=i.mode,c=Yo({mode:"visible",children:c.children},h,0,null),x=zr(x,h,E,null),x.flags|=2,c.return=i,x.return=i,c.sibling=x,i.child=c,(i.mode&1)!==0&&xs(i,t.child,null,E),i.child.memoizedState=Kc(E),i.memoizedState=Yc,x);if((i.mode&1)===0)return Fo(t,i,E,null);if(h.data==="$!"){if(c=h.nextSibling&&h.nextSibling.dataset,c)var k=c.dgst;return c=k,x=Error(n(419)),c=Wc(x,c,void 0),Fo(t,i,E,c)}if(k=(E&t.childLanes)!==0,An||k){if(c=an,c!==null){switch(E&-E){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(c.suspendedLanes|E))!==0?0:h,h!==0&&h!==x.retryLane&&(x.retryLane=h,Ii(t,h),ui(c,t,h,-1))}return fu(),c=Wc(Error(n(421))),Fo(t,i,E,c)}return h.data==="$?"?(i.flags|=128,i.child=t.child,i=m0.bind(null,t),h._reactRetry=i,null):(t=x.treeContext,On=ir(h.nextSibling),jn=i,zt=!0,ai=null,t!==null&&(qn[$n++]=Di,qn[$n++]=Li,qn[$n++]=Dr,Di=t.id,Li=t.overflow,Dr=i),i=Zc(i,c.children),i.flags|=4096,i)}function ip(t,i,o){t.lanes|=i;var c=t.alternate;c!==null&&(c.lanes|=i),Ac(t.return,i,o)}function Qc(t,i,o,c,h){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:h}:(x.isBackwards=i,x.rendering=null,x.renderingStartTime=0,x.last=c,x.tail=o,x.tailMode=h)}function rp(t,i,o){var c=i.pendingProps,h=c.revealOrder,x=c.tail;if(Mn(t,i,c.children,o),c=Ht.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ip(t,o,i);else if(t.tag===19)ip(t,o,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}c&=1}if(kt(Ht,c),(i.mode&1)===0)i.memoizedState=null;else switch(h){case"forwards":for(o=i.child,h=null;o!==null;)t=o.alternate,t!==null&&Co(t)===null&&(h=o),o=o.sibling;o=h,o===null?(h=i.child,i.child=null):(h=o.sibling,o.sibling=null),Qc(i,!1,h,o,x);break;case"backwards":for(o=null,h=i.child,i.child=null;h!==null;){if(t=h.alternate,t!==null&&Co(t)===null){i.child=h;break}t=h.sibling,h.sibling=o,o=h,h=t}Qc(i,!0,o,null,x);break;case"together":Qc(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function ko(t,i){(i.mode&1)===0&&t!==null&&(t.alternate=null,i.alternate=null,i.flags|=2)}function Fi(t,i,o){if(t!==null&&(i.dependencies=t.dependencies),kr|=i.lanes,(o&i.childLanes)===0)return null;if(t!==null&&i.child!==t.child)throw Error(n(153));if(i.child!==null){for(t=i.child,o=pr(t,t.pendingProps),i.child=o,o.return=i;t.sibling!==null;)t=t.sibling,o=o.sibling=pr(t,t.pendingProps),o.return=i;o.sibling=null}return i.child}function i0(t,i,o){switch(i.tag){case 3:ep(i),ms();break;case 5:vf(i);break;case 1:Nn(i.type)&&_o(i);break;case 4:Pc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,h=i.memoizedProps.value;kt(bo,c._currentValue),c._currentValue=h;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(kt(Ht,Ht.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?np(t,i,o):(kt(Ht,Ht.current&1),t=Fi(t,i,o),t!==null?t.sibling:null);kt(Ht,Ht.current&1);break;case 19:if(c=(o&i.childLanes)!==0,(t.flags&128)!==0){if(c)return rp(t,i,o);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),kt(Ht,Ht.current),c)break;return null;case 22:case 23:return i.lanes=0,Zf(t,i,o)}return Fi(t,i,o)}var sp,Jc,ap,op;sp=function(t,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Jc=function(){},ap=function(t,i,o,c){var h=t.memoizedProps;if(h!==c){t=i.stateNode,Ur(Mi.current);var x=null;switch(o){case"input":h=X(t,h),c=X(t,c),x=[];break;case"select":h=te({},h,{value:void 0}),c=te({},c,{value:void 0}),x=[];break;case"textarea":h=T(t,h),c=T(t,c),x=[];break;default:typeof h.onClick!="function"&&typeof c.onClick=="function"&&(t.onclick=xo)}ht(o,c);var E;o=null;for(ae in h)if(!c.hasOwnProperty(ae)&&h.hasOwnProperty(ae)&&h[ae]!=null)if(ae==="style"){var k=h[ae];for(E in k)k.hasOwnProperty(E)&&(o||(o={}),o[E]="")}else ae!=="dangerouslySetInnerHTML"&&ae!=="children"&&ae!=="suppressContentEditableWarning"&&ae!=="suppressHydrationWarning"&&ae!=="autoFocus"&&(l.hasOwnProperty(ae)?x||(x=[]):(x=x||[]).push(ae,null));for(ae in c){var z=c[ae];if(k=h!=null?h[ae]:void 0,c.hasOwnProperty(ae)&&z!==k&&(z!=null||k!=null))if(ae==="style")if(k){for(E in k)!k.hasOwnProperty(E)||z&&z.hasOwnProperty(E)||(o||(o={}),o[E]="");for(E in z)z.hasOwnProperty(E)&&k[E]!==z[E]&&(o||(o={}),o[E]=z[E])}else o||(x||(x=[]),x.push(ae,o)),o=z;else ae==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,k=k?k.__html:void 0,z!=null&&k!==z&&(x=x||[]).push(ae,z)):ae==="children"?typeof z!="string"&&typeof z!="number"||(x=x||[]).push(ae,""+z):ae!=="suppressContentEditableWarning"&&ae!=="suppressHydrationWarning"&&(l.hasOwnProperty(ae)?(z!=null&&ae==="onScroll"&&jt("scroll",t),x||k===z||(x=[])):(x=x||[]).push(ae,z))}o&&(x=x||[]).push("style",o);var ae=x;(i.updateQueue=ae)&&(i.flags|=4)}},op=function(t,i,o,c){o!==c&&(i.flags|=4)};function Ta(t,i){if(!zt)switch(t.tailMode){case"hidden":i=t.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:c.sibling=null}}function gn(t){var i=t.alternate!==null&&t.alternate.child===t.child,o=0,c=0;if(i)for(var h=t.child;h!==null;)o|=h.lanes|h.childLanes,c|=h.subtreeFlags&14680064,c|=h.flags&14680064,h.return=t,h=h.sibling;else for(h=t.child;h!==null;)o|=h.lanes|h.childLanes,c|=h.subtreeFlags,c|=h.flags,h.return=t,h=h.sibling;return t.subtreeFlags|=c,t.childLanes=o,i}function r0(t,i,o){var c=i.pendingProps;switch(Sc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gn(i),null;case 1:return Nn(i.type)&&vo(),gn(i),null;case 3:return c=i.stateNode,_s(),Ot(Tn),Ot(mn),Ic(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(t===null||t.child===null)&&(Eo(i)?i.flags|=4:t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ai!==null&&(uu(ai),ai=null))),Jc(t,i),gn(i),null;case 5:Dc(i);var h=Ur(Sa.current);if(o=i.type,t!==null&&i.stateNode!=null)ap(t,i,o,c,h),t.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(n(166));return gn(i),null}if(t=Ur(Mi.current),Eo(i)){c=i.stateNode,o=i.type;var x=i.memoizedProps;switch(c[Si]=i,c[xa]=x,t=(i.mode&1)!==0,o){case"dialog":jt("cancel",c),jt("close",c);break;case"iframe":case"object":case"embed":jt("load",c);break;case"video":case"audio":for(h=0;h<fa.length;h++)jt(fa[h],c);break;case"source":jt("error",c);break;case"img":case"image":case"link":jt("error",c),jt("load",c);break;case"details":jt("toggle",c);break;case"input":$t(c,x),jt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!x.multiple},jt("invalid",c);break;case"textarea":R(c,x),jt("invalid",c)}ht(o,x),h=null;for(var E in x)if(x.hasOwnProperty(E)){var k=x[E];E==="children"?typeof k=="string"?c.textContent!==k&&(x.suppressHydrationWarning!==!0&&mo(c.textContent,k,t),h=["children",k]):typeof k=="number"&&c.textContent!==""+k&&(x.suppressHydrationWarning!==!0&&mo(c.textContent,k,t),h=["children",""+k]):l.hasOwnProperty(E)&&k!=null&&E==="onScroll"&&jt("scroll",c)}switch(o){case"input":Tt(c),Ze(c,x,!0);break;case"textarea":Tt(c),xe(c);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(c.onclick=xo)}c=h,i.updateQueue=c,c!==null&&(i.flags|=4)}else{E=h.nodeType===9?h:h.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=me(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=E.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof c.is=="string"?t=E.createElement(o,{is:c.is}):(t=E.createElement(o),o==="select"&&(E=t,c.multiple?E.multiple=!0:c.size&&(E.size=c.size))):t=E.createElementNS(t,o),t[Si]=i,t[xa]=c,sp(t,i,!1,!1),i.stateNode=t;e:{switch(E=nt(o,c),o){case"dialog":jt("cancel",t),jt("close",t),h=c;break;case"iframe":case"object":case"embed":jt("load",t),h=c;break;case"video":case"audio":for(h=0;h<fa.length;h++)jt(fa[h],t);h=c;break;case"source":jt("error",t),h=c;break;case"img":case"image":case"link":jt("error",t),jt("load",t),h=c;break;case"details":jt("toggle",t),h=c;break;case"input":$t(t,c),h=X(t,c),jt("invalid",t);break;case"option":h=c;break;case"select":t._wrapperState={wasMultiple:!!c.multiple},h=te({},c,{value:void 0}),jt("invalid",t);break;case"textarea":R(t,c),h=T(t,c),jt("invalid",t);break;default:h=c}ht(o,h),k=h;for(x in k)if(k.hasOwnProperty(x)){var z=k[x];x==="style"?tt(t,z):x==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,z!=null&&Ue(t,z)):x==="children"?typeof z=="string"?(o!=="textarea"||z!=="")&&at(t,z):typeof z=="number"&&at(t,""+z):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(l.hasOwnProperty(x)?z!=null&&x==="onScroll"&&jt("scroll",t):z!=null&&L(t,x,z,E))}switch(o){case"input":Tt(t),Ze(t,c,!1);break;case"textarea":Tt(t),xe(t);break;case"option":c.value!=null&&t.setAttribute("value",""+Pe(c.value));break;case"select":t.multiple=!!c.multiple,x=c.value,x!=null?D(t,!!c.multiple,x,!1):c.defaultValue!=null&&D(t,!!c.multiple,c.defaultValue,!0);break;default:typeof h.onClick=="function"&&(t.onclick=xo)}switch(o){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return gn(i),null;case 6:if(t&&i.stateNode!=null)op(t,i,t.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(n(166));if(o=Ur(Sa.current),Ur(Mi.current),Eo(i)){if(c=i.stateNode,o=i.memoizedProps,c[Si]=i,(x=c.nodeValue!==o)&&(t=jn,t!==null))switch(t.tag){case 3:mo(c.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&mo(c.nodeValue,o,(t.mode&1)!==0)}x&&(i.flags|=4)}else c=(o.nodeType===9?o:o.ownerDocument).createTextNode(c),c[Si]=i,i.stateNode=c}return gn(i),null;case 13:if(Ot(Ht),c=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(zt&&On!==null&&(i.mode&1)!==0&&(i.flags&128)===0)uf(),ms(),i.flags|=98560,x=!1;else if(x=Eo(i),c!==null&&c.dehydrated!==null){if(t===null){if(!x)throw Error(n(318));if(x=i.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(n(317));x[Si]=i}else ms(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;gn(i),x=!1}else ai!==null&&(uu(ai),ai=null),x=!0;if(!x)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(c=c!==null,c!==(t!==null&&t.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(t===null||(Ht.current&1)!==0?en===0&&(en=3):fu())),i.updateQueue!==null&&(i.flags|=4),gn(i),null);case 4:return _s(),Jc(t,i),t===null&&pa(i.stateNode.containerInfo),gn(i),null;case 10:return Nc(i.type._context),gn(i),null;case 17:return Nn(i.type)&&vo(),gn(i),null;case 19:if(Ot(Ht),x=i.memoizedState,x===null)return gn(i),null;if(c=(i.flags&128)!==0,E=x.rendering,E===null)if(c)Ta(x,!1);else{if(en!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(E=Co(t),E!==null){for(i.flags|=128,Ta(x,!1),c=E.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=o,o=i.child;o!==null;)x=o,t=c,x.flags&=14680066,E=x.alternate,E===null?(x.childLanes=0,x.lanes=t,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=E.childLanes,x.lanes=E.lanes,x.child=E.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=E.memoizedProps,x.memoizedState=E.memoizedState,x.updateQueue=E.updateQueue,x.type=E.type,t=E.dependencies,x.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return kt(Ht,Ht.current&1|2),i.child}t=t.sibling}x.tail!==null&&Te()>Es&&(i.flags|=128,c=!0,Ta(x,!1),i.lanes=4194304)}else{if(!c)if(t=Co(E),t!==null){if(i.flags|=128,c=!0,o=t.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),Ta(x,!0),x.tail===null&&x.tailMode==="hidden"&&!E.alternate&&!zt)return gn(i),null}else 2*Te()-x.renderingStartTime>Es&&o!==1073741824&&(i.flags|=128,c=!0,Ta(x,!1),i.lanes=4194304);x.isBackwards?(E.sibling=i.child,i.child=E):(o=x.last,o!==null?o.sibling=E:i.child=E,x.last=E)}return x.tail!==null?(i=x.tail,x.rendering=i,x.tail=i.sibling,x.renderingStartTime=Te(),i.sibling=null,o=Ht.current,kt(Ht,c?o&1|2:o&1),i):(gn(i),null);case 22:case 23:return hu(),c=i.memoizedState!==null,t!==null&&t.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Bn&1073741824)!==0&&(gn(i),i.subtreeFlags&6&&(i.flags|=8192)):gn(i),null;case 24:return null;case 25:return null}throw Error(n(156,i.tag))}function s0(t,i){switch(Sc(i),i.tag){case 1:return Nn(i.type)&&vo(),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return _s(),Ot(Tn),Ot(mn),Ic(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 5:return Dc(i),null;case 13:if(Ot(Ht),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(n(340));ms()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return Ot(Ht),null;case 4:return _s(),null;case 10:return Nc(i.type._context),null;case 22:case 23:return hu(),null;case 24:return null;default:return null}}var jo=!1,vn=!1,a0=typeof WeakSet=="function"?WeakSet:Set,Oe=null;function Ss(t,i){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(c){Xt(t,i,c)}else o.current=null}function eu(t,i,o){try{o()}catch(c){Xt(t,i,c)}}var lp=!1;function o0(t,i){if(hc=io,t=Oh(),rc(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var h=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{o.nodeType,x.nodeType}catch{o=null;break e}var E=0,k=-1,z=-1,ae=0,Se=0,we=t,ye=null;t:for(;;){for(var Fe;we!==o||h!==0&&we.nodeType!==3||(k=E+h),we!==x||c!==0&&we.nodeType!==3||(z=E+c),we.nodeType===3&&(E+=we.nodeValue.length),(Fe=we.firstChild)!==null;)ye=we,we=Fe;for(;;){if(we===t)break t;if(ye===o&&++ae===h&&(k=E),ye===x&&++Se===c&&(z=E),(Fe=we.nextSibling)!==null)break;we=ye,ye=we.parentNode}we=Fe}o=k===-1||z===-1?null:{start:k,end:z}}else o=null}o=o||{start:0,end:0}}else o=null;for(fc={focusedElem:t,selectionRange:o},io=!1,Oe=i;Oe!==null;)if(i=Oe,t=i.child,(i.subtreeFlags&1028)!==0&&t!==null)t.return=i,Oe=t;else for(;Oe!==null;){i=Oe;try{var Be=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Be!==null){var He=Be.memoizedProps,Yt=Be.memoizedState,Z=i.stateNode,H=Z.getSnapshotBeforeUpdate(i.elementType===i.type?He:oi(i.type,He),Yt);Z.__reactInternalSnapshotBeforeUpdate=H}break;case 3:var J=i.stateNode.containerInfo;J.nodeType===1?J.textContent="":J.nodeType===9&&J.documentElement&&J.removeChild(J.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(Ae){Xt(i,i.return,Ae)}if(t=i.sibling,t!==null){t.return=i.return,Oe=t;break}Oe=i.return}return Be=lp,lp=!1,Be}function Na(t,i,o){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var h=c=c.next;do{if((h.tag&t)===t){var x=h.destroy;h.destroy=void 0,x!==void 0&&eu(i,o,x)}h=h.next}while(h!==c)}}function Oo(t,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&t)===t){var c=o.create;o.destroy=c()}o=o.next}while(o!==i)}}function tu(t){var i=t.ref;if(i!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof i=="function"?i(t):i.current=t}}function cp(t){var i=t.alternate;i!==null&&(t.alternate=null,cp(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&(delete i[Si],delete i[xa],delete i[gc],delete i[Hg],delete i[Gg])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function up(t){return t.tag===5||t.tag===3||t.tag===4}function dp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||up(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function nu(t,i,o){var c=t.tag;if(c===5||c===6)t=t.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(t,i):o.insertBefore(t,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(t,o)):(i=o,i.appendChild(t)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=xo));else if(c!==4&&(t=t.child,t!==null))for(nu(t,i,o),t=t.sibling;t!==null;)nu(t,i,o),t=t.sibling}function iu(t,i,o){var c=t.tag;if(c===5||c===6)t=t.stateNode,i?o.insertBefore(t,i):o.appendChild(t);else if(c!==4&&(t=t.child,t!==null))for(iu(t,i,o),t=t.sibling;t!==null;)iu(t,i,o),t=t.sibling}var cn=null,li=!1;function cr(t,i,o){for(o=o.child;o!==null;)hp(t,i,o),o=o.sibling}function hp(t,i,o){if(_t&&typeof _t.onCommitFiberUnmount=="function")try{_t.onCommitFiberUnmount(Rt,o)}catch{}switch(o.tag){case 5:vn||Ss(o,i);case 6:var c=cn,h=li;cn=null,cr(t,i,o),cn=c,li=h,cn!==null&&(li?(t=cn,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):cn.removeChild(o.stateNode));break;case 18:cn!==null&&(li?(t=cn,o=o.stateNode,t.nodeType===8?xc(t.parentNode,o):t.nodeType===1&&xc(t,o),sa(t)):xc(cn,o.stateNode));break;case 4:c=cn,h=li,cn=o.stateNode.containerInfo,li=!0,cr(t,i,o),cn=c,li=h;break;case 0:case 11:case 14:case 15:if(!vn&&(c=o.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){h=c=c.next;do{var x=h,E=x.destroy;x=x.tag,E!==void 0&&((x&2)!==0||(x&4)!==0)&&eu(o,i,E),h=h.next}while(h!==c)}cr(t,i,o);break;case 1:if(!vn&&(Ss(o,i),c=o.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=o.memoizedProps,c.state=o.memoizedState,c.componentWillUnmount()}catch(k){Xt(o,i,k)}cr(t,i,o);break;case 21:cr(t,i,o);break;case 22:o.mode&1?(vn=(c=vn)||o.memoizedState!==null,cr(t,i,o),vn=c):cr(t,i,o);break;default:cr(t,i,o)}}function fp(t){var i=t.updateQueue;if(i!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new a0),i.forEach(function(c){var h=x0.bind(null,t,c);o.has(c)||(o.add(c),c.then(h,h))})}}function ci(t,i){var o=i.deletions;if(o!==null)for(var c=0;c<o.length;c++){var h=o[c];try{var x=t,E=i,k=E;e:for(;k!==null;){switch(k.tag){case 5:cn=k.stateNode,li=!1;break e;case 3:cn=k.stateNode.containerInfo,li=!0;break e;case 4:cn=k.stateNode.containerInfo,li=!0;break e}k=k.return}if(cn===null)throw Error(n(160));hp(x,E,h),cn=null,li=!1;var z=h.alternate;z!==null&&(z.return=null),h.return=null}catch(ae){Xt(h,i,ae)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)pp(i,t),i=i.sibling}function pp(t,i){var o=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ci(i,t),wi(t),c&4){try{Na(3,t,t.return),Oo(3,t)}catch(He){Xt(t,t.return,He)}try{Na(5,t,t.return)}catch(He){Xt(t,t.return,He)}}break;case 1:ci(i,t),wi(t),c&512&&o!==null&&Ss(o,o.return);break;case 5:if(ci(i,t),wi(t),c&512&&o!==null&&Ss(o,o.return),t.flags&32){var h=t.stateNode;try{at(h,"")}catch(He){Xt(t,t.return,He)}}if(c&4&&(h=t.stateNode,h!=null)){var x=t.memoizedProps,E=o!==null?o.memoizedProps:x,k=t.type,z=t.updateQueue;if(t.updateQueue=null,z!==null)try{k==="input"&&x.type==="radio"&&x.name!=null&&ct(h,x),nt(k,E);var ae=nt(k,x);for(E=0;E<z.length;E+=2){var Se=z[E],we=z[E+1];Se==="style"?tt(h,we):Se==="dangerouslySetInnerHTML"?Ue(h,we):Se==="children"?at(h,we):L(h,Se,we,ae)}switch(k){case"input":lt(h,x);break;case"textarea":de(h,x);break;case"select":var ye=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!x.multiple;var Fe=x.value;Fe!=null?D(h,!!x.multiple,Fe,!1):ye!==!!x.multiple&&(x.defaultValue!=null?D(h,!!x.multiple,x.defaultValue,!0):D(h,!!x.multiple,x.multiple?[]:"",!1))}h[xa]=x}catch(He){Xt(t,t.return,He)}}break;case 6:if(ci(i,t),wi(t),c&4){if(t.stateNode===null)throw Error(n(162));h=t.stateNode,x=t.memoizedProps;try{h.nodeValue=x}catch(He){Xt(t,t.return,He)}}break;case 3:if(ci(i,t),wi(t),c&4&&o!==null&&o.memoizedState.isDehydrated)try{sa(i.containerInfo)}catch(He){Xt(t,t.return,He)}break;case 4:ci(i,t),wi(t);break;case 13:ci(i,t),wi(t),h=t.child,h.flags&8192&&(x=h.memoizedState!==null,h.stateNode.isHidden=x,!x||h.alternate!==null&&h.alternate.memoizedState!==null||(au=Te())),c&4&&fp(t);break;case 22:if(Se=o!==null&&o.memoizedState!==null,t.mode&1?(vn=(ae=vn)||Se,ci(i,t),vn=ae):ci(i,t),wi(t),c&8192){if(ae=t.memoizedState!==null,(t.stateNode.isHidden=ae)&&!Se&&(t.mode&1)!==0)for(Oe=t,Se=t.child;Se!==null;){for(we=Oe=Se;Oe!==null;){switch(ye=Oe,Fe=ye.child,ye.tag){case 0:case 11:case 14:case 15:Na(4,ye,ye.return);break;case 1:Ss(ye,ye.return);var Be=ye.stateNode;if(typeof Be.componentWillUnmount=="function"){c=ye,o=ye.return;try{i=c,Be.props=i.memoizedProps,Be.state=i.memoizedState,Be.componentWillUnmount()}catch(He){Xt(c,o,He)}}break;case 5:Ss(ye,ye.return);break;case 22:if(ye.memoizedState!==null){gp(we);continue}}Fe!==null?(Fe.return=ye,Oe=Fe):gp(we)}Se=Se.sibling}e:for(Se=null,we=t;;){if(we.tag===5){if(Se===null){Se=we;try{h=we.stateNode,ae?(x=h.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(k=we.stateNode,z=we.memoizedProps.style,E=z!=null&&z.hasOwnProperty("display")?z.display:null,k.style.display=Qe("display",E))}catch(He){Xt(t,t.return,He)}}}else if(we.tag===6){if(Se===null)try{we.stateNode.nodeValue=ae?"":we.memoizedProps}catch(He){Xt(t,t.return,He)}}else if((we.tag!==22&&we.tag!==23||we.memoizedState===null||we===t)&&we.child!==null){we.child.return=we,we=we.child;continue}if(we===t)break e;for(;we.sibling===null;){if(we.return===null||we.return===t)break e;Se===we&&(Se=null),we=we.return}Se===we&&(Se=null),we.sibling.return=we.return,we=we.sibling}}break;case 19:ci(i,t),wi(t),c&4&&fp(t);break;case 21:break;default:ci(i,t),wi(t)}}function wi(t){var i=t.flags;if(i&2){try{e:{for(var o=t.return;o!==null;){if(up(o)){var c=o;break e}o=o.return}throw Error(n(160))}switch(c.tag){case 5:var h=c.stateNode;c.flags&32&&(at(h,""),c.flags&=-33);var x=dp(t);iu(t,x,h);break;case 3:case 4:var E=c.stateNode.containerInfo,k=dp(t);nu(t,k,E);break;default:throw Error(n(161))}}catch(z){Xt(t,t.return,z)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function l0(t,i,o){Oe=t,mp(t)}function mp(t,i,o){for(var c=(t.mode&1)!==0;Oe!==null;){var h=Oe,x=h.child;if(h.tag===22&&c){var E=h.memoizedState!==null||jo;if(!E){var k=h.alternate,z=k!==null&&k.memoizedState!==null||vn;k=jo;var ae=vn;if(jo=E,(vn=z)&&!ae)for(Oe=h;Oe!==null;)E=Oe,z=E.child,E.tag===22&&E.memoizedState!==null?vp(h):z!==null?(z.return=E,Oe=z):vp(h);for(;x!==null;)Oe=x,mp(x),x=x.sibling;Oe=h,jo=k,vn=ae}xp(t)}else(h.subtreeFlags&8772)!==0&&x!==null?(x.return=h,Oe=x):xp(t)}}function xp(t){for(;Oe!==null;){var i=Oe;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:vn||Oo(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!vn)if(o===null)c.componentDidMount();else{var h=i.elementType===i.type?o.memoizedProps:oi(i.type,o.memoizedProps);c.componentDidUpdate(h,o.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var x=i.updateQueue;x!==null&&gf(i,x,c);break;case 3:var E=i.updateQueue;if(E!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}gf(i,E,o)}break;case 5:var k=i.stateNode;if(o===null&&i.flags&4){o=k;var z=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":z.autoFocus&&o.focus();break;case"img":z.src&&(o.src=z.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ae=i.alternate;if(ae!==null){var Se=ae.memoizedState;if(Se!==null){var we=Se.dehydrated;we!==null&&sa(we)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}vn||i.flags&512&&tu(i)}catch(ye){Xt(i,i.return,ye)}}if(i===t){Oe=null;break}if(o=i.sibling,o!==null){o.return=i.return,Oe=o;break}Oe=i.return}}function gp(t){for(;Oe!==null;){var i=Oe;if(i===t){Oe=null;break}var o=i.sibling;if(o!==null){o.return=i.return,Oe=o;break}Oe=i.return}}function vp(t){for(;Oe!==null;){var i=Oe;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{Oo(4,i)}catch(z){Xt(i,o,z)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var h=i.return;try{c.componentDidMount()}catch(z){Xt(i,h,z)}}var x=i.return;try{tu(i)}catch(z){Xt(i,x,z)}break;case 5:var E=i.return;try{tu(i)}catch(z){Xt(i,E,z)}}}catch(z){Xt(i,i.return,z)}if(i===t){Oe=null;break}var k=i.sibling;if(k!==null){k.return=i.return,Oe=k;break}Oe=i.return}}var c0=Math.ceil,Bo=C.ReactCurrentDispatcher,ru=C.ReactCurrentOwner,Zn=C.ReactCurrentBatchConfig,wt=0,an=null,Kt=null,un=0,Bn=0,Ms=rr(0),en=0,Aa=null,kr=0,zo=0,su=0,Ca=null,Cn=null,au=0,Es=1/0,ki=null,Vo=!1,ou=null,ur=null,Ho=!1,dr=null,Go=0,Ra=0,lu=null,Wo=-1,Xo=0;function En(){return(wt&6)!==0?Te():Wo!==-1?Wo:Wo=Te()}function hr(t){return(t.mode&1)===0?1:(wt&2)!==0&&un!==0?un&-un:Xg.transition!==null?(Xo===0&&(Xo=Sn()),Xo):(t=It,t!==0||(t=window.event,t=t===void 0?16:_h(t.type)),t)}function ui(t,i,o,c){if(50<Ra)throw Ra=0,lu=null,Error(n(185));bn(t,o,c),((wt&2)===0||t!==an)&&(t===an&&((wt&2)===0&&(zo|=o),en===4&&fr(t,un)),Rn(t,c),o===1&&wt===0&&(i.mode&1)===0&&(Es=Te()+500,yo&&ar()))}function Rn(t,i){var o=t.callbackNode;Wn(t,i);var c=yi(t,t===an?un:0);if(c===0)o!==null&&le(o),t.callbackNode=null,t.callbackPriority=0;else if(i=c&-c,t.callbackPriority!==i){if(o!=null&&le(o),i===1)t.tag===0?Wg(yp.bind(null,t)):sf(yp.bind(null,t)),zg(function(){(wt&6)===0&&ar()}),o=null;else{switch(dh(c)){case 1:o=Ve;break;case 4:o=rt;break;case 16:o=ot;break;case 536870912:o=yt;break;default:o=ot}o=Ap(o,_p.bind(null,t))}t.callbackPriority=i,t.callbackNode=o}}function _p(t,i){if(Wo=-1,Xo=0,(wt&6)!==0)throw Error(n(327));var o=t.callbackNode;if(ws()&&t.callbackNode!==o)return null;var c=yi(t,t===an?un:0);if(c===0)return null;if((c&30)!==0||(c&t.expiredLanes)!==0||i)i=qo(t,c);else{i=c;var h=wt;wt|=2;var x=Mp();(an!==t||un!==i)&&(ki=null,Es=Te()+500,Or(t,i));do try{h0();break}catch(k){Sp(t,k)}while(!0);Tc(),Bo.current=x,wt=h,Kt!==null?i=0:(an=null,un=0,i=en)}if(i!==0){if(i===2&&(h=Ci(t),h!==0&&(c=h,i=cu(t,h))),i===1)throw o=Aa,Or(t,0),fr(t,c),Rn(t,Te()),o;if(i===6)fr(t,c);else{if(h=t.current.alternate,(c&30)===0&&!u0(h)&&(i=qo(t,c),i===2&&(x=Ci(t),x!==0&&(c=x,i=cu(t,x))),i===1))throw o=Aa,Or(t,0),fr(t,c),Rn(t,Te()),o;switch(t.finishedWork=h,t.finishedLanes=c,i){case 0:case 1:throw Error(n(345));case 2:Br(t,Cn,ki);break;case 3:if(fr(t,c),(c&130023424)===c&&(i=au+500-Te(),10<i)){if(yi(t,0)!==0)break;if(h=t.suspendedLanes,(h&c)!==c){En(),t.pingedLanes|=t.suspendedLanes&h;break}t.timeoutHandle=mc(Br.bind(null,t,Cn,ki),i);break}Br(t,Cn,ki);break;case 4:if(fr(t,c),(c&4194240)===c)break;for(i=t.eventTimes,h=-1;0<c;){var E=31-ft(c);x=1<<E,E=i[E],E>h&&(h=E),c&=~x}if(c=h,c=Te()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*c0(c/1960))-c,10<c){t.timeoutHandle=mc(Br.bind(null,t,Cn,ki),c);break}Br(t,Cn,ki);break;case 5:Br(t,Cn,ki);break;default:throw Error(n(329))}}}return Rn(t,Te()),t.callbackNode===o?_p.bind(null,t):null}function cu(t,i){var o=Ca;return t.current.memoizedState.isDehydrated&&(Or(t,i).flags|=256),t=qo(t,i),t!==2&&(i=Cn,Cn=o,i!==null&&uu(i)),t}function uu(t){Cn===null?Cn=t:Cn.push.apply(Cn,t)}function u0(t){for(var i=t;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var c=0;c<o.length;c++){var h=o[c],x=h.getSnapshot;h=h.value;try{if(!si(x(),h))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function fr(t,i){for(i&=~su,i&=~zo,t.suspendedLanes|=i,t.pingedLanes&=~i,t=t.expirationTimes;0<i;){var o=31-ft(i),c=1<<o;t[o]=-1,i&=~c}}function yp(t){if((wt&6)!==0)throw Error(n(327));ws();var i=yi(t,0);if((i&1)===0)return Rn(t,Te()),null;var o=qo(t,i);if(t.tag!==0&&o===2){var c=Ci(t);c!==0&&(i=c,o=cu(t,c))}if(o===1)throw o=Aa,Or(t,0),fr(t,i),Rn(t,Te()),o;if(o===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=i,Br(t,Cn,ki),Rn(t,Te()),null}function du(t,i){var o=wt;wt|=1;try{return t(i)}finally{wt=o,wt===0&&(Es=Te()+500,yo&&ar())}}function jr(t){dr!==null&&dr.tag===0&&(wt&6)===0&&ws();var i=wt;wt|=1;var o=Zn.transition,c=It;try{if(Zn.transition=null,It=1,t)return t()}finally{It=c,Zn.transition=o,wt=i,(wt&6)===0&&ar()}}function hu(){Bn=Ms.current,Ot(Ms)}function Or(t,i){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,Bg(o)),Kt!==null)for(o=Kt.return;o!==null;){var c=o;switch(Sc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&vo();break;case 3:_s(),Ot(Tn),Ot(mn),Ic();break;case 5:Dc(c);break;case 4:_s();break;case 13:Ot(Ht);break;case 19:Ot(Ht);break;case 10:Nc(c.type._context);break;case 22:case 23:hu()}o=o.return}if(an=t,Kt=t=pr(t.current,null),un=Bn=i,en=0,Aa=null,su=zo=kr=0,Cn=Ca=null,Ir!==null){for(i=0;i<Ir.length;i++)if(o=Ir[i],c=o.interleaved,c!==null){o.interleaved=null;var h=c.next,x=o.pending;if(x!==null){var E=x.next;x.next=h,c.next=E}o.pending=c}Ir=null}return t}function Sp(t,i){do{var o=Kt;try{if(Tc(),Ro.current=Io,Po){for(var c=Gt.memoizedState;c!==null;){var h=c.queue;h!==null&&(h.pending=null),c=c.next}Po=!1}if(Fr=0,sn=Jt=Gt=null,Ma=!1,Ea=0,ru.current=null,o===null||o.return===null){en=1,Aa=i,Kt=null;break}e:{var x=t,E=o.return,k=o,z=i;if(i=un,k.flags|=32768,z!==null&&typeof z=="object"&&typeof z.then=="function"){var ae=z,Se=k,we=Se.tag;if((Se.mode&1)===0&&(we===0||we===11||we===15)){var ye=Se.alternate;ye?(Se.updateQueue=ye.updateQueue,Se.memoizedState=ye.memoizedState,Se.lanes=ye.lanes):(Se.updateQueue=null,Se.memoizedState=null)}var Fe=Xf(E);if(Fe!==null){Fe.flags&=-257,qf(Fe,E,k,x,i),Fe.mode&1&&Wf(x,ae,i),i=Fe,z=ae;var Be=i.updateQueue;if(Be===null){var He=new Set;He.add(z),i.updateQueue=He}else Be.add(z);break e}else{if((i&1)===0){Wf(x,ae,i),fu();break e}z=Error(n(426))}}else if(zt&&k.mode&1){var Yt=Xf(E);if(Yt!==null){(Yt.flags&65536)===0&&(Yt.flags|=256),qf(Yt,E,k,x,i),wc(ys(z,k));break e}}x=z=ys(z,k),en!==4&&(en=2),Ca===null?Ca=[x]:Ca.push(x),x=E;do{switch(x.tag){case 3:x.flags|=65536,i&=-i,x.lanes|=i;var Z=Hf(x,z,i);xf(x,Z);break e;case 1:k=z;var H=x.type,J=x.stateNode;if((x.flags&128)===0&&(typeof H.getDerivedStateFromError=="function"||J!==null&&typeof J.componentDidCatch=="function"&&(ur===null||!ur.has(J)))){x.flags|=65536,i&=-i,x.lanes|=i;var Ae=Gf(x,k,i);xf(x,Ae);break e}}x=x.return}while(x!==null)}wp(o)}catch($e){i=$e,Kt===o&&o!==null&&(Kt=o=o.return);continue}break}while(!0)}function Mp(){var t=Bo.current;return Bo.current=Io,t===null?Io:t}function fu(){(en===0||en===3||en===2)&&(en=4),an===null||(kr&268435455)===0&&(zo&268435455)===0||fr(an,un)}function qo(t,i){var o=wt;wt|=2;var c=Mp();(an!==t||un!==i)&&(ki=null,Or(t,i));do try{d0();break}catch(h){Sp(t,h)}while(!0);if(Tc(),wt=o,Bo.current=c,Kt!==null)throw Error(n(261));return an=null,un=0,en}function d0(){for(;Kt!==null;)Ep(Kt)}function h0(){for(;Kt!==null&&!$();)Ep(Kt)}function Ep(t){var i=Np(t.alternate,t,Bn);t.memoizedProps=t.pendingProps,i===null?wp(t):Kt=i,ru.current=null}function wp(t){var i=t;do{var o=i.alternate;if(t=i.return,(i.flags&32768)===0){if(o=r0(o,i,Bn),o!==null){Kt=o;return}}else{if(o=s0(o,i),o!==null){o.flags&=32767,Kt=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{en=6,Kt=null;return}}if(i=i.sibling,i!==null){Kt=i;return}Kt=i=t}while(i!==null);en===0&&(en=5)}function Br(t,i,o){var c=It,h=Zn.transition;try{Zn.transition=null,It=1,f0(t,i,o,c)}finally{Zn.transition=h,It=c}return null}function f0(t,i,o,c){do ws();while(dr!==null);if((wt&6)!==0)throw Error(n(327));o=t.finishedWork;var h=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var x=o.lanes|o.childLanes;if(eo(t,x),t===an&&(Kt=an=null,un=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Ho||(Ho=!0,Ap(ot,function(){return ws(),null})),x=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||x){x=Zn.transition,Zn.transition=null;var E=It;It=1;var k=wt;wt|=4,ru.current=null,o0(t,o),pp(o,t),Lg(fc),io=!!hc,fc=hc=null,t.current=o,l0(o),Ce(),wt=k,It=E,Zn.transition=x}else t.current=o;if(Ho&&(Ho=!1,dr=t,Go=h),x=t.pendingLanes,x===0&&(ur=null),fn(o.stateNode),Rn(t,Te()),i!==null)for(c=t.onRecoverableError,o=0;o<i.length;o++)h=i[o],c(h.value,{componentStack:h.stack,digest:h.digest});if(Vo)throw Vo=!1,t=ou,ou=null,t;return(Go&1)!==0&&t.tag!==0&&ws(),x=t.pendingLanes,(x&1)!==0?t===lu?Ra++:(Ra=0,lu=t):Ra=0,ar(),null}function ws(){if(dr!==null){var t=dh(Go),i=Zn.transition,o=It;try{if(Zn.transition=null,It=16>t?16:t,dr===null)var c=!1;else{if(t=dr,dr=null,Go=0,(wt&6)!==0)throw Error(n(331));var h=wt;for(wt|=4,Oe=t.current;Oe!==null;){var x=Oe,E=x.child;if((Oe.flags&16)!==0){var k=x.deletions;if(k!==null){for(var z=0;z<k.length;z++){var ae=k[z];for(Oe=ae;Oe!==null;){var Se=Oe;switch(Se.tag){case 0:case 11:case 15:Na(8,Se,x)}var we=Se.child;if(we!==null)we.return=Se,Oe=we;else for(;Oe!==null;){Se=Oe;var ye=Se.sibling,Fe=Se.return;if(cp(Se),Se===ae){Oe=null;break}if(ye!==null){ye.return=Fe,Oe=ye;break}Oe=Fe}}}var Be=x.alternate;if(Be!==null){var He=Be.child;if(He!==null){Be.child=null;do{var Yt=He.sibling;He.sibling=null,He=Yt}while(He!==null)}}Oe=x}}if((x.subtreeFlags&2064)!==0&&E!==null)E.return=x,Oe=E;else e:for(;Oe!==null;){if(x=Oe,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:Na(9,x,x.return)}var Z=x.sibling;if(Z!==null){Z.return=x.return,Oe=Z;break e}Oe=x.return}}var H=t.current;for(Oe=H;Oe!==null;){E=Oe;var J=E.child;if((E.subtreeFlags&2064)!==0&&J!==null)J.return=E,Oe=J;else e:for(E=H;Oe!==null;){if(k=Oe,(k.flags&2048)!==0)try{switch(k.tag){case 0:case 11:case 15:Oo(9,k)}}catch($e){Xt(k,k.return,$e)}if(k===E){Oe=null;break e}var Ae=k.sibling;if(Ae!==null){Ae.return=k.return,Oe=Ae;break e}Oe=k.return}}if(wt=h,ar(),_t&&typeof _t.onPostCommitFiberRoot=="function")try{_t.onPostCommitFiberRoot(Rt,t)}catch{}c=!0}return c}finally{It=o,Zn.transition=i}}return!1}function bp(t,i,o){i=ys(o,i),i=Hf(t,i,1),t=lr(t,i,1),i=En(),t!==null&&(bn(t,1,i),Rn(t,i))}function Xt(t,i,o){if(t.tag===3)bp(t,t,o);else for(;i!==null;){if(i.tag===3){bp(i,t,o);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(ur===null||!ur.has(c))){t=ys(o,t),t=Gf(i,t,1),i=lr(i,t,1),t=En(),i!==null&&(bn(i,1,t),Rn(i,t));break}}i=i.return}}function p0(t,i,o){var c=t.pingCache;c!==null&&c.delete(i),i=En(),t.pingedLanes|=t.suspendedLanes&o,an===t&&(un&o)===o&&(en===4||en===3&&(un&130023424)===un&&500>Te()-au?Or(t,0):su|=o),Rn(t,i)}function Tp(t,i){i===0&&((t.mode&1)===0?i=1:(i=ri,ri<<=1,(ri&130023424)===0&&(ri=4194304)));var o=En();t=Ii(t,i),t!==null&&(bn(t,i,o),Rn(t,o))}function m0(t){var i=t.memoizedState,o=0;i!==null&&(o=i.retryLane),Tp(t,o)}function x0(t,i){var o=0;switch(t.tag){case 13:var c=t.stateNode,h=t.memoizedState;h!==null&&(o=h.retryLane);break;case 19:c=t.stateNode;break;default:throw Error(n(314))}c!==null&&c.delete(i),Tp(t,o)}var Np;Np=function(t,i,o){if(t!==null)if(t.memoizedProps!==i.pendingProps||Tn.current)An=!0;else{if((t.lanes&o)===0&&(i.flags&128)===0)return An=!1,i0(t,i,o);An=(t.flags&131072)!==0}else An=!1,zt&&(i.flags&1048576)!==0&&af(i,Mo,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;ko(t,i),t=i.pendingProps;var h=hs(i,mn.current);vs(i,o),h=kc(null,i,c,t,h,o);var x=jc();return i.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Nn(c)?(x=!0,_o(i)):x=!1,i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,Rc(i),h.updater=Uo,i.stateNode=h,h._reactInternals=i,Gc(i,c,t,o),i=$c(null,i,c,!0,x,o)):(i.tag=0,zt&&x&&yc(i),Mn(null,i,h,o),i=i.child),i;case 16:c=i.elementType;e:{switch(ko(t,i),t=i.pendingProps,h=c._init,c=h(c._payload),i.type=c,h=i.tag=v0(c),t=oi(c,t),h){case 0:i=qc(null,i,c,t,o);break e;case 1:i=Jf(null,i,c,t,o);break e;case 11:i=$f(null,i,c,t,o);break e;case 14:i=Yf(null,i,c,oi(c.type,t),o);break e}throw Error(n(306,c,""))}return i;case 0:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:oi(c,h),qc(t,i,c,h,o);case 1:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:oi(c,h),Jf(t,i,c,h,o);case 3:e:{if(ep(i),t===null)throw Error(n(387));c=i.pendingProps,x=i.memoizedState,h=x.element,mf(t,i),Ao(i,c,null,o);var E=i.memoizedState;if(c=E.element,x.isDehydrated)if(x={element:c,isDehydrated:!1,cache:E.cache,pendingSuspenseBoundaries:E.pendingSuspenseBoundaries,transitions:E.transitions},i.updateQueue.baseState=x,i.memoizedState=x,i.flags&256){h=ys(Error(n(423)),i),i=tp(t,i,c,o,h);break e}else if(c!==h){h=ys(Error(n(424)),i),i=tp(t,i,c,o,h);break e}else for(On=ir(i.stateNode.containerInfo.firstChild),jn=i,zt=!0,ai=null,o=ff(i,null,c,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(ms(),c===h){i=Fi(t,i,o);break e}Mn(t,i,c,o)}i=i.child}return i;case 5:return vf(i),t===null&&Ec(i),c=i.type,h=i.pendingProps,x=t!==null?t.memoizedProps:null,E=h.children,pc(c,h)?E=null:x!==null&&pc(c,x)&&(i.flags|=32),Qf(t,i),Mn(t,i,E,o),i.child;case 6:return t===null&&Ec(i),null;case 13:return np(t,i,o);case 4:return Pc(i,i.stateNode.containerInfo),c=i.pendingProps,t===null?i.child=xs(i,null,c,o):Mn(t,i,c,o),i.child;case 11:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:oi(c,h),$f(t,i,c,h,o);case 7:return Mn(t,i,i.pendingProps,o),i.child;case 8:return Mn(t,i,i.pendingProps.children,o),i.child;case 12:return Mn(t,i,i.pendingProps.children,o),i.child;case 10:e:{if(c=i.type._context,h=i.pendingProps,x=i.memoizedProps,E=h.value,kt(bo,c._currentValue),c._currentValue=E,x!==null)if(si(x.value,E)){if(x.children===h.children&&!Tn.current){i=Fi(t,i,o);break e}}else for(x=i.child,x!==null&&(x.return=i);x!==null;){var k=x.dependencies;if(k!==null){E=x.child;for(var z=k.firstContext;z!==null;){if(z.context===c){if(x.tag===1){z=Ui(-1,o&-o),z.tag=2;var ae=x.updateQueue;if(ae!==null){ae=ae.shared;var Se=ae.pending;Se===null?z.next=z:(z.next=Se.next,Se.next=z),ae.pending=z}}x.lanes|=o,z=x.alternate,z!==null&&(z.lanes|=o),Ac(x.return,o,i),k.lanes|=o;break}z=z.next}}else if(x.tag===10)E=x.type===i.type?null:x.child;else if(x.tag===18){if(E=x.return,E===null)throw Error(n(341));E.lanes|=o,k=E.alternate,k!==null&&(k.lanes|=o),Ac(E,o,i),E=x.sibling}else E=x.child;if(E!==null)E.return=x;else for(E=x;E!==null;){if(E===i){E=null;break}if(x=E.sibling,x!==null){x.return=E.return,E=x;break}E=E.return}x=E}Mn(t,i,h.children,o),i=i.child}return i;case 9:return h=i.type,c=i.pendingProps.children,vs(i,o),h=Yn(h),c=c(h),i.flags|=1,Mn(t,i,c,o),i.child;case 14:return c=i.type,h=oi(c,i.pendingProps),h=oi(c.type,h),Yf(t,i,c,h,o);case 15:return Kf(t,i,i.type,i.pendingProps,o);case 17:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:oi(c,h),ko(t,i),i.tag=1,Nn(c)?(t=!0,_o(i)):t=!1,vs(i,o),zf(i,c,h),Gc(i,c,h,o),$c(null,i,c,!0,t,o);case 19:return rp(t,i,o);case 22:return Zf(t,i,o)}throw Error(n(156,i.tag))};function Ap(t,i){return oe(t,i)}function g0(t,i,o,c){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(t,i,o,c){return new g0(t,i,o,c)}function pu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function v0(t){if(typeof t=="function")return pu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===re)return 11;if(t===pe)return 14}return 2}function pr(t,i){var o=t.alternate;return o===null?(o=Qn(t.tag,i,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=i,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,i=t.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function $o(t,i,o,c,h,x){var E=2;if(c=t,typeof t=="function")pu(t)&&(E=1);else if(typeof t=="string")E=5;else e:switch(t){case O:return zr(o.children,h,x,i);case V:E=8,h|=8;break;case P:return t=Qn(12,o,i,h|2),t.elementType=P,t.lanes=x,t;case ee:return t=Qn(13,o,i,h),t.elementType=ee,t.lanes=x,t;case ue:return t=Qn(19,o,i,h),t.elementType=ue,t.lanes=x,t;case he:return Yo(o,h,x,i);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case A:E=10;break e;case I:E=9;break e;case re:E=11;break e;case pe:E=14;break e;case G:E=16,c=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return i=Qn(E,o,i,h),i.elementType=t,i.type=c,i.lanes=x,i}function zr(t,i,o,c){return t=Qn(7,t,c,i),t.lanes=o,t}function Yo(t,i,o,c){return t=Qn(22,t,c,i),t.elementType=he,t.lanes=o,t.stateNode={isHidden:!1},t}function mu(t,i,o){return t=Qn(6,t,null,i),t.lanes=o,t}function xu(t,i,o){return i=Qn(4,t.children!==null?t.children:[],t.key,i),i.lanes=o,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}function _0(t,i,o,c,h){this.tag=i,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Xn(0),this.expirationTimes=Xn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Xn(0),this.identifierPrefix=c,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function gu(t,i,o,c,h,x,E,k,z){return t=new _0(t,i,o,k,z),i===1?(i=1,x===!0&&(i|=8)):i=0,x=Qn(3,null,null,i),t.current=x,x.stateNode=t,x.memoizedState={element:c,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Rc(x),t}function y0(t,i,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:B,key:c==null?null:""+c,children:t,containerInfo:i,implementation:o}}function Cp(t){if(!t)return sr;t=t._reactInternals;e:{if(_i(t)!==t||t.tag!==1)throw Error(n(170));var i=t;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Nn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(n(171))}if(t.tag===1){var o=t.type;if(Nn(o))return nf(t,o,i)}return i}function Rp(t,i,o,c,h,x,E,k,z){return t=gu(o,c,!0,t,h,x,E,k,z),t.context=Cp(null),o=t.current,c=En(),h=hr(o),x=Ui(c,h),x.callback=i??null,lr(o,x,h),t.current.lanes=h,bn(t,h,c),Rn(t,c),t}function Ko(t,i,o,c){var h=i.current,x=En(),E=hr(h);return o=Cp(o),i.context===null?i.context=o:i.pendingContext=o,i=Ui(x,E),i.payload={element:t},c=c===void 0?null:c,c!==null&&(i.callback=c),t=lr(h,i,E),t!==null&&(ui(t,h,E,x),No(t,h,E)),E}function Zo(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Pp(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<i?o:i}}function vu(t,i){Pp(t,i),(t=t.alternate)&&Pp(t,i)}function S0(){return null}var Dp=typeof reportError=="function"?reportError:function(t){console.error(t)};function _u(t){this._internalRoot=t}Qo.prototype.render=_u.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(n(409));Ko(t,i,null,null)},Qo.prototype.unmount=_u.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;jr(function(){Ko(null,t,null,null)}),i[Ri]=null}};function Qo(t){this._internalRoot=t}Qo.prototype.unstable_scheduleHydration=function(t){if(t){var i=ph();t={blockedOn:null,target:t,priority:i};for(var o=0;o<er.length&&i!==0&&i<er[o].priority;o++);er.splice(o,0,t),o===0&&gh(t)}};function yu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Jo(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Lp(){}function M0(t,i,o,c,h){if(h){if(typeof c=="function"){var x=c;c=function(){var ae=Zo(E);x.call(ae)}}var E=Rp(i,c,t,0,null,!1,!1,"",Lp);return t._reactRootContainer=E,t[Ri]=E.current,pa(t.nodeType===8?t.parentNode:t),jr(),E}for(;h=t.lastChild;)t.removeChild(h);if(typeof c=="function"){var k=c;c=function(){var ae=Zo(z);k.call(ae)}}var z=gu(t,0,!1,null,null,!1,!1,"",Lp);return t._reactRootContainer=z,t[Ri]=z.current,pa(t.nodeType===8?t.parentNode:t),jr(function(){Ko(i,z,o,c)}),z}function el(t,i,o,c,h){var x=o._reactRootContainer;if(x){var E=x;if(typeof h=="function"){var k=h;h=function(){var z=Zo(E);k.call(z)}}Ko(i,E,t,h)}else E=M0(o,i,t,h,c);return Zo(E)}hh=function(t){switch(t.tag){case 3:var i=t.stateNode;if(i.current.memoizedState.isDehydrated){var o=Qt(i.pendingLanes);o!==0&&(Gl(i,o|1),Rn(i,Te()),(wt&6)===0&&(Es=Te()+500,ar()))}break;case 13:jr(function(){var c=Ii(t,1);if(c!==null){var h=En();ui(c,t,1,h)}}),vu(t,1)}},Wl=function(t){if(t.tag===13){var i=Ii(t,134217728);if(i!==null){var o=En();ui(i,t,134217728,o)}vu(t,134217728)}},fh=function(t){if(t.tag===13){var i=hr(t),o=Ii(t,i);if(o!==null){var c=En();ui(o,t,i,c)}vu(t,i)}},ph=function(){return It},mh=function(t,i){var o=It;try{return It=t,i()}finally{It=o}},fe=function(t,i,o){switch(i){case"input":if(lt(t,o),i=o.name,o.type==="radio"&&i!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var c=o[i];if(c!==t&&c.form===t.form){var h=go(c);if(!h)throw Error(n(90));dt(c),lt(c,h)}}}break;case"textarea":de(t,o);break;case"select":i=o.value,i!=null&&D(t,!!o.multiple,i,!1)}},ut=du,Et=jr;var E0={usingClientEntryPoint:!1,Events:[ga,us,go,Ne,We,du]},Pa={findFiberByHostInstance:Rr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},w0={bundleType:Pa.bundleType,version:Pa.version,rendererPackageName:Pa.rendererPackageName,rendererConfig:Pa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=N(t),t===null?null:t.stateNode},findFiberByHostInstance:Pa.findFiberByHostInstance||S0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tl.isDisabled&&tl.supportsFiber)try{Rt=tl.inject(w0),_t=tl}catch{}}return Pn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=E0,Pn.createPortal=function(t,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!yu(i))throw Error(n(200));return y0(t,i,null,o)},Pn.createRoot=function(t,i){if(!yu(t))throw Error(n(299));var o=!1,c="",h=Dp;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(h=i.onRecoverableError)),i=gu(t,1,!1,null,null,o,!1,c,h),t[Ri]=i.current,pa(t.nodeType===8?t.parentNode:t),new _u(i)},Pn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=N(i),t=t===null?null:t.stateNode,t},Pn.flushSync=function(t){return jr(t)},Pn.hydrate=function(t,i,o){if(!Jo(i))throw Error(n(200));return el(null,t,i,!0,o)},Pn.hydrateRoot=function(t,i,o){if(!yu(t))throw Error(n(405));var c=o!=null&&o.hydratedSources||null,h=!1,x="",E=Dp;if(o!=null&&(o.unstable_strictMode===!0&&(h=!0),o.identifierPrefix!==void 0&&(x=o.identifierPrefix),o.onRecoverableError!==void 0&&(E=o.onRecoverableError)),i=Rp(i,null,t,1,o??null,h,!1,x,E),t[Ri]=i.current,pa(t),c)for(t=0;t<c.length;t++)o=c[t],h=o._getVersion,h=h(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,h]:i.mutableSourceEagerHydrationData.push(o,h);return new Qo(i)},Pn.render=function(t,i,o){if(!Jo(i))throw Error(n(200));return el(null,t,i,!1,o)},Pn.unmountComponentAtNode=function(t){if(!Jo(t))throw Error(n(40));return t._reactRootContainer?(jr(function(){el(null,null,t,!1,function(){t._reactRootContainer=null,t[Ri]=null})}),!0):!1},Pn.unstable_batchedUpdates=du,Pn.unstable_renderSubtreeIntoContainer=function(t,i,o,c){if(!Jo(o))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return el(t,i,o,!1,c)},Pn.version="18.3.1-next-f1338f8080-20240426",Pn}var zp;function D0(){if(zp)return Eu.exports;zp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Eu.exports=P0(),Eu.exports}var Vp;function L0(){if(Vp)return nl;Vp=1;var s=D0();return nl.createRoot=s.createRoot,nl.hydrateRoot=s.hydrateRoot,nl}var I0=L0();const U0=Jm(I0);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F0=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),tx=(...s)=>s.filter((e,n,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var k0={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j0=Me.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:l="",children:u,iconNode:d,...f},p)=>Me.createElement("svg",{ref:p,...k0,width:e,height:e,stroke:s,strokeWidth:r?Number(n)*24/Number(e):n,className:tx("lucide",l),...f},[...d.map(([g,y])=>Me.createElement(g,y)),...Array.isArray(u)?u:[u]]));/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vt=(s,e)=>{const n=Me.forwardRef(({className:r,...l},u)=>Me.createElement(j0,{ref:u,iconNode:e,className:tx(`lucide-${F0(s)}`,r),...l}));return n.displayName=`${s}`,n};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O0=vt("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oa=vt("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nx=vt("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ix=vt("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hp=vt("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B0=vt("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Os=vt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yd=vt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z0=vt("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V0=vt("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H0=vt("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G0=vt("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W0=vt("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X0=vt("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rx=vt("FileCode",[["path",{d:"M10 12.5 8 15l2 2.5",key:"1tg20x"}],["path",{d:"m14 12.5 2 2.5-2 2.5",key:"yinavb"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z",key:"1mlx9k"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gp=vt("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q0=vt("GitBranch",[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ll=vt("GitFork",[["circle",{cx:"12",cy:"18",r:"3",key:"1mpf1b"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["path",{d:"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9",key:"1uq4wg"}],["path",{d:"M12 12v3",key:"158kv8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sx=vt("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sd=vt("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gs=vt("Layers",[["path",{d:"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",key:"8b97xw"}],["path",{d:"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",key:"dd6zsq"}],["path",{d:"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",key:"ep9fru"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $0=vt("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y0=vt("Network",[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kd=vt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ax=vt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ox=vt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qi=vt("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lx=vt("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cx=vt("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ux=vt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K0=vt("Table",[["path",{d:"M12 3v18",key:"108xh3"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dx=vt("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z0=vt("TrendingDown",[["polyline",{points:"22 17 13.5 8.5 8.5 13.5 2 7",key:"1r2t7k"}],["polyline",{points:"16 17 22 17 22 11",key:"11uiuu"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hx=vt("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ha=vt("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q0=vt("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fx=vt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Dt="/api";async function Lt(s,e){const n=await fetch(s,e);if(!n.ok){const r=await n.json().catch(()=>({}));throw new Error(r.detail||`API Error ${n.status}: ${n.statusText}`)}return n.json()}const tn={getOverview:()=>Lt(`${Dt}/overview`),get3DGraphData:(s="runtime_induced",e=400,n)=>{let r=`${Dt}/graph/data?view=${s}&limit=${e}`;return n&&(r+=`&focus=${encodeURIComponent(n)}`),Lt(r)},getPackageDetail:s=>Lt(`${Dt}/graph/package/${encodeURIComponent(s)}`),searchPackages:s=>Lt(`${Dt}/graph/search?q=${encodeURIComponent(s)}`),getVulnerabilities:(s=1,e=50,n,r)=>{let l=`${Dt}/vulnerabilities?page=${s}&page_size=${e}`;return n&&(l+=`&status=${encodeURIComponent(n)}`),r&&(l+=`&search=${encodeURIComponent(r)}`),Lt(l)},getPositiveCases:()=>Lt(`${Dt}/vulnerabilities/positives`),getPrioritizationScores:(s="M7",e=.5,n=1,r=50,l)=>{let u=`${Dt}/prioritization/scores?model=${s}&alpha=${e}&page=${n}&page_size=${r}`;return l&&(u+=`&search=${encodeURIComponent(l)}`),Lt(u)},getCorrelations:()=>Lt(`${Dt}/prioritization/correlations`),getAlphaSweep:()=>Lt(`${Dt}/prioritization/alpha-sweep`),getSimulations:()=>Lt(`${Dt}/simulation/scenarios`),getSimulationDetail:s=>Lt(`${Dt}/simulation/scenarios/${encodeURIComponent(s)}`),getOptimizations:()=>Lt(`${Dt}/optimization/solutions`),getBudgetSensitivity:()=>Lt(`${Dt}/optimization/budget-sensitivity`),getAbout:()=>Lt(`${Dt}/about`),runInteractiveSimulation:s=>Lt(`${Dt}/simulation/run`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}),liveLookup:s=>Lt(`${Dt}/vulnerabilities/live-lookup`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}),analyzeProject:s=>Lt(`${Dt}/project/analyze`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}),getMLMetrics:()=>Lt(`${Dt}/ml/metrics`),getSixModels:()=>Lt(`${Dt}/ml/six-models`),getBestModel:()=>Lt(`${Dt}/ml/best-model`),predictExposure:(s,e=!0)=>Lt(`${Dt}/ml/predict?compare_ground_truth=${e}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}),comparePredictionVsActual:s=>Lt(`${Dt}/ml/predict-vs-actual/${encodeURIComponent(s)}`),getExposureExperiments:()=>Lt(`${Dt}/ml/exposure/experiments`),getExposureBestModel:()=>Lt(`${Dt}/ml/exposure/best-model`),predictExposureV2:(s,e,n=!0)=>{const r=new URLSearchParams({compare_ground_truth:String(n)});return e&&r.append("experiment_id",e),Lt(`${Dt}/ml/exposure/predict?${r.toString()}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)})},compareExposurePredictionVsActual:(s,e)=>{const n=e?`?experiment_id=${encodeURIComponent(e)}`:"";return Lt(`${Dt}/ml/exposure/predict-vs-actual/${encodeURIComponent(s)}${n}`)},getRiskExperiments:()=>Lt(`${Dt}/ml/risk/experiments`),getRiskBestModel:()=>Lt(`${Dt}/ml/risk/best-model`),predictRisk:(s,e,n=!0)=>{const r=new URLSearchParams({compare_ground_truth:String(n)});return e&&r.append("experiment_id",e),Lt(`${Dt}/ml/risk/predict?${r.toString()}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)})},compareRiskPredictionVsActual:(s,e)=>{const n=e?`?experiment_id=${encodeURIComponent(e)}`:"";return Lt(`${Dt}/ml/risk/predict-vs-actual/${encodeURIComponent(s)}${n}`)}},Ga=({message:s="Absence of Evidence != Evidence of Absence: Exactly 6 package versions in the canonical 1,000-package sample matched published OSV advisories. The remaining 994 packages (NO_KNOWN_MATCH) are not verified safe. Two packages failed registry collection (QUERY_FAILED).",variant:e="warning"})=>{const n=e==="warning";return a.jsxs("div",{className:`p-3.5 rounded-xl border flex items-start gap-3 my-4 text-xs leading-relaxed ${n?"bg-amber-500/10 border-amber-500/30 text-amber-200":"bg-cyan-500/10 border-cyan-500/30 text-cyan-200"}`,children:[n?a.jsx(Ha,{className:"w-4 h-4 text-amber-400 shrink-0 mt-0.5"}):a.jsx(lx,{className:"w-4 h-4 text-cyan-400 shrink-0 mt-0.5"}),a.jsxs("div",{children:[a.jsx("span",{className:"font-semibold uppercase tracking-wider font-mono mr-1.5",children:n?"Scientific Integrity Mandate:":"Research Specification:"}),a.jsx("span",{className:"text-slate-300",children:s})]})]})},J0=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=Me.useState(null),[l,u]=Me.useState(!0),[d,f]=Me.useState(null);return Me.useEffect(()=>{tn.getOverview().then(p=>{r(p),u(!1)}).catch(p=>{f(p.message),u(!1)})},[]),l?a.jsxs("div",{className:"flex flex-col items-center justify-center min-h-[50vh] gap-3",children:[a.jsx("div",{className:"w-10 h-10 border-2 border-[#D4FF32]/20 border-t-[#D4FF32] rounded-full animate-spin"}),a.jsx("p",{className:"text-xs font-mono text-[#D4FF32] tracking-widest uppercase",children:"Loading Supply Chain Matrix..."})]}):d||!n?a.jsxs("div",{className:"p-8 text-center glass-panel glass-panel-threat max-w-xl mx-auto my-12",children:[a.jsx(qi,{className:"w-10 h-10 text-[#FF1A75] mx-auto mb-3"}),a.jsx("h3",{className:"text-base font-bold text-white mb-2",children:"Supply Chain Telemetry Unavailable"}),a.jsx("p",{className:"text-xs text-slate-400 mb-4",children:d||"Failed to load command center KPIs."}),a.jsx("button",{onClick:()=>window.location.reload(),className:"btn-lime text-xs",children:"Retry Ingestion"})]}):a.jsxs("div",{className:"space-y-8 animate-fadeIn pb-14",children:[a.jsxs("div",{className:"p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0F121C] via-[#090A10] to-[#07080C] border border-white/10 relative overflow-hidden",children:[a.jsx("div",{className:"absolute top-0 right-0 w-96 h-96 bg-[#D4FF32]/[0.025] rounded-full blur-3xl pointer-events-none"}),a.jsx("div",{className:"absolute bottom-0 right-1/3 w-80 h-80 bg-[#FF1A75]/[0.025] rounded-full blur-3xl pointer-events-none"}),a.jsxs("div",{className:"flex flex-col lg:flex-row lg:items-end justify-between gap-6 relative z-10",children:[a.jsxs("div",{className:"max-w-4xl space-y-3",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsxs("span",{className:"editorial-hero-tag",children:[a.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[#D4FF32] animate-pulse"}),"EMPIRICAL SUPPLY CHAIN INTELLIGENCE"]}),a.jsx("span",{className:"text-[11px] font-mono text-slate-500",children:"// POPULATION: DIST-TAGS.LATEST"})]}),a.jsxs("h1",{className:"text-3xl sm:text-4xl md:text-5xl font-black text-[#F5F4EE] tracking-tight leading-[1.08] uppercase",children:["TOPOLOGICAL ",a.jsx("span",{className:"text-[#D4FF32]",children:"ATTACK SURFACE"})," ARCHITECTURE"]}),a.jsx("p",{className:"text-sm text-slate-300 leading-relaxed max-w-3xl font-normal pt-1",children:"SentinelGraph evaluates how vulnerability blast radius concentrates in recursive structural hubs. Conventional CVE triage without topological modeling fundamentally misallocates security engineering effort."})]}),a.jsxs("div",{className:"bg-[#07080C]/80 border border-white/10 p-4 rounded-xl font-mono text-xs text-slate-400 space-y-2 w-full lg:w-auto lg:min-w-[280px]",children:[a.jsx("div",{className:"text-[10px] text-slate-500 uppercase font-bold tracking-wider",children:"// Research Spec"}),a.jsxs("div",{className:"flex items-center justify-between gap-4",children:[a.jsx("span",{className:"text-slate-400",children:"CANONICAL SAMPLE:"}),a.jsx("span",{className:"text-white font-bold",children:"1,000 PKGS"})]}),a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1",children:[a.jsx("span",{className:"text-slate-400",children:"GRAPH CONVENTION:"}),a.jsx("span",{className:"text-[#D4FF32] font-bold text-[11px]",children:"A ──► B (A depends on B)"})]}),a.jsxs("div",{className:"flex items-center justify-between gap-4",children:[a.jsx("span",{className:"text-slate-400",children:"OSV MATCHES:"}),a.jsx("span",{className:"text-[#FF1A75] font-bold",children:"6 VERIFIED (0.6%)"})]})]})]})]}),a.jsx(Ga,{message:n.scientific_integrity_notice,variant:"warning"}),a.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-12 gap-5",children:[a.jsxs("div",{className:"md:col-span-4 glass-panel p-6 flex flex-col justify-between border-t-2 border-t-[#D4FF32]",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center justify-between text-slate-400 mb-2",children:[a.jsx("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-slate-300",children:"01 // Population"}),a.jsx(Gs,{className:"w-4 h-4 text-[#D4FF32]"})]}),a.jsx("div",{className:"text-5xl font-black text-white font-mono tracking-tighter",children:n.canonical_packages_count.toLocaleString()}),a.jsx("div",{className:"text-xs text-slate-400 mt-2 font-medium",children:"Canonical npm Packages Assessed"})]}),a.jsxs("div",{className:"mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-500",children:[a.jsx("span",{children:"dist-tags.latest"}),a.jsx("span",{className:"text-[#D4FF32] font-semibold",children:"100% Ingestion"})]})]}),a.jsxs("div",{className:"md:col-span-5 glass-panel p-6 flex flex-col justify-between border-t-2 border-t-slate-500",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center justify-between text-slate-400 mb-2",children:[a.jsx("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-slate-300",children:"02 // Graph Topology"}),a.jsx(q0,{className:"w-4 h-4 text-slate-300"})]}),a.jsx("div",{className:"text-5xl font-black text-[#D4FF32] font-mono tracking-tighter",children:n.runtime_induced_edges.toLocaleString()}),a.jsx("div",{className:"text-xs text-slate-400 mt-2 font-medium",children:"Runtime Induced Edges (14,733 raw declarations)"})]}),a.jsxs("div",{className:"mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-400",children:[a.jsx("span",{children:"Giant Component:"}),a.jsxs("span",{className:"text-white font-bold",children:[(n.giant_component_fraction*100).toFixed(1),"% (",n.giant_component_size," pkgs)"]})]})]}),a.jsxs("div",{className:"md:col-span-3 glass-panel glass-panel-magenta p-6 flex flex-col justify-between border-t-2 border-t-[#FF1A75]",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center justify-between text-slate-400 mb-2",children:[a.jsx("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-[#FF4D94]",children:"03 // Threat Reality"}),a.jsx(qi,{className:"w-4 h-4 text-[#FF1A75]"})]}),a.jsxs("div",{className:"text-5xl font-black text-[#FF1A75] font-mono tracking-tighter flex items-baseline gap-2",children:[n.status_counts.MATCHED_VULNERABILITY,a.jsx("span",{className:"text-xs font-normal text-slate-400 font-mono",children:"/ 1,000"})]}),a.jsx("div",{className:"text-xs text-slate-300 mt-2 font-medium",children:"Verified OSV Advisory Matches (0.6%)"})]}),a.jsx("div",{className:"mt-5 pt-3 border-t border-[#FF1A75]/20 text-[11px] text-[#FF4D94] font-mono",children:"Absence of evidence != Safe"})]})]}),a.jsxs("div",{className:"space-y-3",children:[a.jsxs("div",{className:"flex items-center justify-between text-xs font-mono font-bold text-slate-400 uppercase tracking-widest",children:[a.jsx("span",{children:"// Interactive Analysis Workspaces"}),a.jsx("span",{children:"Click to Launch"})]}),a.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",children:[a.jsxs("button",{onClick:()=>e("simulation"),className:"p-5 rounded-xl bg-[#0E1017] border border-white/10 hover:border-[#D4FF32] transition-all group text-left flex flex-col justify-between",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center justify-between mb-3",children:[a.jsx("span",{className:"text-[10px] font-mono font-bold text-[#D4FF32]",children:"01 // DYNAMIC"}),a.jsx(Os,{className:"w-4 h-4 text-slate-600 group-hover:text-[#D4FF32] transition-colors"})]}),a.jsx("h4",{className:"text-sm font-bold text-white group-hover:text-[#D4FF32] transition-colors",children:"What-If Simulator"}),a.jsx("p",{className:"text-xs text-slate-400 mt-1.5 leading-relaxed",children:"Sever nodes and edges in-memory; compute real-time NetworkX topological deltas and severed dependents."})]}),a.jsxs("div",{className:"text-xs font-mono font-bold text-[#D4FF32] mt-4 flex items-center gap-1.5",children:["Launch Simulator ",a.jsx(Oa,{className:"w-3.5 h-3.5"})]})]}),a.jsxs("button",{onClick:()=>e("graph3d"),className:"p-5 rounded-xl bg-[#0E1017] border border-white/10 hover:border-violet-400 transition-all group text-left flex flex-col justify-between",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center justify-between mb-3",children:[a.jsx("span",{className:"text-[10px] font-mono font-bold text-violet-400",children:"02 // WEBGL"}),a.jsx(Os,{className:"w-4 h-4 text-slate-600 group-hover:text-violet-400 transition-colors"})]}),a.jsx("h4",{className:"text-sm font-bold text-white group-hover:text-violet-300 transition-colors",children:"3D Topology Universe"}),a.jsx("p",{className:"text-xs text-slate-400 mt-1.5 leading-relaxed",children:"Sculptural 3D exploration with deterministic positioning, neighborhood highlight filters, and node telemetry."})]}),a.jsxs("div",{className:"text-xs font-mono font-bold text-violet-400 mt-4 flex items-center gap-1.5",children:["Explore 3D Graph ",a.jsx(Oa,{className:"w-3.5 h-3.5"})]})]}),a.jsxs("button",{onClick:()=>e("project"),className:"p-5 rounded-xl bg-[#0E1017] border border-white/10 hover:border-[#D4FF32] transition-all group text-left flex flex-col justify-between",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center justify-between mb-3",children:[a.jsx("span",{className:"text-[10px] font-mono font-bold text-[#D4FF32]",children:"03 // INGESTION"}),a.jsx(Os,{className:"w-4 h-4 text-slate-600 group-hover:text-[#D4FF32] transition-colors"})]}),a.jsx("h4",{className:"text-sm font-bold text-white group-hover:text-[#D4FF32] transition-colors",children:"Project Manifest Scanner"}),a.jsxs("p",{className:"text-xs text-slate-400 mt-1.5 leading-relaxed",children:["Upload or paste ",a.jsx("code",{className:"text-slate-300 font-mono",children:"package.json"})," to evaluate exposure against the SentinelGraph knowledge base."]})]}),a.jsxs("div",{className:"text-xs font-mono font-bold text-[#D4FF32] mt-4 flex items-center gap-1.5",children:["Analyze Manifest ",a.jsx(Oa,{className:"w-3.5 h-3.5"})]})]}),a.jsxs("button",{onClick:()=>e("vulnerabilities"),className:"p-5 rounded-xl bg-[#0E1017] border border-white/10 hover:border-[#FF1A75] transition-all group text-left flex flex-col justify-between",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center justify-between mb-3",children:[a.jsx("span",{className:"text-[10px] font-mono font-bold text-[#FF1A75]",children:"04 // INTELLIGENCE"}),a.jsx(Os,{className:"w-4 h-4 text-slate-600 group-hover:text-[#FF1A75] transition-colors"})]}),a.jsx("h4",{className:"text-sm font-bold text-white group-hover:text-[#FF4D94] transition-colors",children:"Vulnerability Intel & OSV"}),a.jsx("p",{className:"text-xs text-slate-400 mt-1.5 leading-relaxed",children:"Dynamic α-parameter weighting (M1–M8), verified positive spotlight, and live Google OSV queries."})]}),a.jsxs("div",{className:"text-xs font-mono font-bold text-[#FF1A75] mt-4 flex items-center gap-1.5",children:["Inspect Advisories ",a.jsx(Oa,{className:"w-3.5 h-3.5"})]})]})]})]}),a.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[a.jsxs("div",{className:"lg:col-span-5 xl:col-span-4 glass-panel p-6 space-y-4",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[a.jsxs("div",{children:[a.jsx("h3",{className:"text-sm font-bold text-white uppercase tracking-wider font-mono",children:"// Vulnerability Assessment Breakdown"}),a.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Assessed against official Google OSV advisory feeds"})]}),a.jsx("span",{className:"text-xs font-mono text-slate-500",children:"N=1,002"})]}),a.jsxs("div",{className:"space-y-3 pt-1",children:[a.jsxs("div",{className:"p-4 rounded-xl bg-[#FF1A75]/[0.08] border border-[#FF1A75]/30 space-y-2",children:[a.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[a.jsx("span",{className:"font-bold text-[#FF4D94]",children:"MATCHED_VULNERABILITY"}),a.jsxs("span",{className:"font-extrabold text-[#FF1A75] text-sm",children:[n.status_counts.MATCHED_VULNERABILITY," packages"]})]}),a.jsx("div",{className:"w-full bg-slate-900 rounded-full h-2 overflow-hidden",children:a.jsx("div",{className:"bg-[#FF1A75] h-2 rounded-full",style:{width:"2%"}})}),a.jsxs("div",{className:"text-[11px] font-mono text-slate-300 pt-1",children:["Verified: ",a.jsx("span",{className:"text-[#FF4D94] font-bold",children:"hoek, ammo, hapi, node-forge, urllib, request"})]})]}),a.jsxs("div",{className:"p-4 rounded-xl bg-[#0E1017] border border-white/10 space-y-2",children:[a.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[a.jsx("span",{className:"font-bold text-slate-300",children:"NO_KNOWN_MATCH"}),a.jsxs("span",{className:"font-extrabold text-white text-sm",children:[n.status_counts.NO_KNOWN_MATCH," packages"]})]}),a.jsx("div",{className:"w-full bg-slate-900 rounded-full h-2 overflow-hidden",children:a.jsx("div",{className:"bg-[#D4FF32] h-2 rounded-full",style:{width:"99.2%"}})}),a.jsxs("p",{className:"text-xs text-slate-400 pt-1 leading-relaxed",children:["No matching advisory found in current OSV feeds. ",a.jsx("em",{children:"Absence of advisory evidence does NOT constitute proof of security."})]})]}),a.jsxs("div",{className:"p-3.5 rounded-xl bg-amber-500/[0.08] border border-amber-500/25 space-y-1.5",children:[a.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[a.jsx("span",{className:"font-bold text-amber-300",children:"QUERY_FAILED"}),a.jsxs("span",{className:"font-bold text-amber-400",children:[n.status_counts.QUERY_FAILED," packages"]})]}),a.jsx("p",{className:"text-[11px] text-slate-400 font-mono",children:"@types/inquirer, inquirer (npm registry collection failure)"})]})]})]}),a.jsxs("div",{className:"lg:col-span-7 xl:col-span-8 glass-panel p-6 space-y-4",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[a.jsxs("div",{children:[a.jsx("h3",{className:"text-sm font-bold text-white uppercase tracking-wider font-mono",children:"// Structural Backbone Centrality Leaders"}),a.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Topological authority vs immediate blast radius"})]}),a.jsx("span",{className:"text-xs font-mono text-[#D4FF32]",children:"Runtime Induced"})]}),a.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5 pt-1",children:[a.jsxs("div",{className:"space-y-2",children:[a.jsx("div",{className:"text-xs font-bold text-slate-300 font-mono uppercase tracking-wide",children:"Top 5 // PageRank"}),a.jsx("div",{className:"overflow-x-auto",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Package"}),a.jsx("th",{children:"PageRank"}),a.jsx("th",{children:"In-Deg"}),a.jsx("th",{children:"View"})]})}),a.jsx("tbody",{children:n.top_packages_pagerank.map((p,g)=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsxs("div",{className:"flex items-center gap-1.5 font-mono font-medium text-white",children:[a.jsxs("span",{className:"text-slate-500 text-[10px]",children:[g+1,"."]}),p.package_name]})}),a.jsx("td",{className:"font-mono text-[#D4FF32] text-xs font-bold",children:p.pagerank.toFixed(5)}),a.jsx("td",{className:"font-mono text-slate-400 text-xs",children:p.in_degree}),a.jsx("td",{children:a.jsx("button",{onClick:()=>{s(p.package_name),e("graph3d")},className:"text-xs text-[#D4FF32] hover:underline font-mono",children:"Inspect →"})})]},p.package_name))})]})})]}),a.jsxs("div",{className:"space-y-2",children:[a.jsx("div",{className:"text-xs font-bold text-slate-300 font-mono uppercase tracking-wide",children:"Top 5 // In-Degree (Blast Radius)"}),a.jsx("div",{className:"overflow-x-auto",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Package"}),a.jsx("th",{children:"Dependents"}),a.jsx("th",{children:"View"})]})}),a.jsx("tbody",{children:n.top_packages_indegree.map((p,g)=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsxs("div",{className:"flex items-center gap-1.5 font-mono font-medium text-white",children:[a.jsxs("span",{className:"text-slate-500 text-[10px]",children:[g+1,"."]}),p.package_name]})}),a.jsxs("td",{className:"font-mono font-bold text-white text-xs",children:[p.in_degree," pkgs"]}),a.jsx("td",{children:a.jsx("button",{onClick:()=>{s(p.package_name),e("graph3d")},className:"text-xs text-[#D4FF32] hover:underline font-mono",children:"Inspect →"})})]},p.package_name))})]})})]})]})]})]})]})};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Zd="170",ev=0,Wp=1,tv=2,px=1,nv=2,Hi=3,Tr=0,In=1,Gi=2,wr=0,zs=1,Xp=2,qp=3,$p=4,iv=5,Kr=100,rv=101,sv=102,av=103,ov=104,lv=200,cv=201,uv=202,dv=203,ad=204,od=205,hv=206,fv=207,pv=208,mv=209,xv=210,gv=211,vv=212,_v=213,yv=214,ld=0,cd=1,ud=2,Ws=3,dd=4,hd=5,fd=6,pd=7,mx=0,Sv=1,Mv=2,br=0,Ev=1,wv=2,bv=3,Tv=4,Nv=5,Av=6,Cv=7,xx=300,Xs=301,qs=302,md=303,xd=304,jl=306,gd=1e3,Qr=1001,vd=1002,gi=1003,Rv=1004,il=1005,Ti=1006,Tu=1007,Jr=1008,Yi=1009,gx=1010,vx=1011,Va=1012,Qd=1013,es=1014,Wi=1015,Wa=1016,Jd=1017,eh=1018,$s=1020,_x=35902,yx=1021,Sx=1022,mi=1023,Mx=1024,Ex=1025,Vs=1026,Ys=1027,wx=1028,th=1029,bx=1030,nh=1031,ih=1033,Nl=33776,Al=33777,Cl=33778,Rl=33779,_d=35840,yd=35841,Sd=35842,Md=35843,Ed=36196,wd=37492,bd=37496,Td=37808,Nd=37809,Ad=37810,Cd=37811,Rd=37812,Pd=37813,Dd=37814,Ld=37815,Id=37816,Ud=37817,Fd=37818,kd=37819,jd=37820,Od=37821,Pl=36492,Bd=36494,zd=36495,Tx=36283,Vd=36284,Hd=36285,Gd=36286,Pv=3200,Dv=3201,Nx=0,Lv=1,Er="",ei="srgb",Zs="srgb-linear",Ol="linear",Ut="srgb",bs=7680,Yp=519,Iv=512,Uv=513,Fv=514,Ax=515,kv=516,jv=517,Ov=518,Bv=519,Kp=35044,Zp="300 es",Xi=2e3,Il=2001;class Qs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(n)===-1&&r[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const u=l.indexOf(n);u!==-1&&l.splice(u,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let u=0,d=l.length;u<d;u++)l[u].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nu=Math.PI/180,Wd=180/Math.PI;function Xa(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(_n[s&255]+_n[s>>8&255]+_n[s>>16&255]+_n[s>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[n&63|128]+_n[n>>8&255]+"-"+_n[n>>16&255]+_n[n>>24&255]+_n[r&255]+_n[r>>8&255]+_n[r>>16&255]+_n[r>>24&255]).toLowerCase()}function Ln(s,e,n){return Math.max(e,Math.min(n,s))}function zv(s,e){return(s%e+e)%e}function Au(s,e,n){return(1-n)*s+n*e}function La(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Dn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Pt{constructor(e=0,n=0){Pt.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,r=this.y,l=e.elements;return this.x=l[0]*n+l[3]*r+l[6],this.y=l[1]*n+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(Ln(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y;return n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const r=Math.cos(n),l=Math.sin(n),u=this.x-e.x,d=this.y-e.y;return this.x=u*r-d*l+e.x,this.y=u*l+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pt{constructor(e,n,r,l,u,d,f,p,g){pt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,r,l,u,d,f,p,g)}set(e,n,r,l,u,d,f,p,g){const y=this.elements;return y[0]=e,y[1]=l,y[2]=f,y[3]=n,y[4]=u,y[5]=p,y[6]=r,y[7]=d,y[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(e,n,r){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,l=n.elements,u=this.elements,d=r[0],f=r[3],p=r[6],g=r[1],y=r[4],_=r[7],v=r[2],M=r[5],b=r[8],w=l[0],S=l[3],m=l[6],U=l[1],L=l[4],C=l[7],Q=l[2],B=l[5],O=l[8];return u[0]=d*w+f*U+p*Q,u[3]=d*S+f*L+p*B,u[6]=d*m+f*C+p*O,u[1]=g*w+y*U+_*Q,u[4]=g*S+y*L+_*B,u[7]=g*m+y*C+_*O,u[2]=v*w+M*U+b*Q,u[5]=v*S+M*L+b*B,u[8]=v*m+M*C+b*O,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[1],l=e[2],u=e[3],d=e[4],f=e[5],p=e[6],g=e[7],y=e[8];return n*d*y-n*f*g-r*u*y+r*f*p+l*u*g-l*d*p}invert(){const e=this.elements,n=e[0],r=e[1],l=e[2],u=e[3],d=e[4],f=e[5],p=e[6],g=e[7],y=e[8],_=y*d-f*g,v=f*p-y*u,M=g*u-d*p,b=n*_+r*v+l*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/b;return e[0]=_*w,e[1]=(l*g-y*r)*w,e[2]=(f*r-l*d)*w,e[3]=v*w,e[4]=(y*n-l*p)*w,e[5]=(l*u-f*n)*w,e[6]=M*w,e[7]=(r*p-g*n)*w,e[8]=(d*n-r*u)*w,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,r,l,u,d,f){const p=Math.cos(u),g=Math.sin(u);return this.set(r*p,r*g,-r*(p*d+g*f)+d+e,-l*g,l*p,-l*(-g*d+p*f)+f+n,0,0,1),this}scale(e,n){return this.premultiply(Cu.makeScale(e,n)),this}rotate(e){return this.premultiply(Cu.makeRotation(-e)),this}translate(e,n){return this.premultiply(Cu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,r=e.elements;for(let l=0;l<9;l++)if(n[l]!==r[l])return!1;return!0}fromArray(e,n=0){for(let r=0;r<9;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Cu=new pt;function Cx(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ul(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Vv(){const s=Ul("canvas");return s.style.display="block",s}const Qp={};function Ba(s){s in Qp||(Qp[s]=!0,console.warn(s))}function Hv(s,e,n){return new Promise(function(r,l){function u(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:l();break;case s.TIMEOUT_EXPIRED:setTimeout(u,n);break;default:r()}}setTimeout(u,n)})}function Gv(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wv(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const bt={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(s,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===Ut&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Ut&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Er?Ol:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,n){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function $i(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Hs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Jp=[.64,.33,.3,.6,.15,.06],em=[.2126,.7152,.0722],tm=[.3127,.329],nm=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),im=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);bt.define({[Zs]:{primaries:Jp,whitePoint:tm,transfer:Ol,toXYZ:nm,fromXYZ:im,luminanceCoefficients:em,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:Jp,whitePoint:tm,transfer:Ut,toXYZ:nm,fromXYZ:im,luminanceCoefficients:em,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}});let Ts;class Xv{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ts===void 0&&(Ts=Ul("canvas")),Ts.width=e.width,Ts.height=e.height;const r=Ts.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ts}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Ul("canvas");n.width=e.width,n.height=e.height;const r=n.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),u=l.data;for(let d=0;d<u.length;d++)u[d]=$i(u[d]/255)*255;return r.putImageData(l,0,0),n}else if(e.data){const n=e.data.slice(0);for(let r=0;r<n.length;r++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[r]=Math.floor($i(n[r]/255)*255):n[r]=$i(n[r]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qv=0;class Rx{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qv++}),this.uuid=Xa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let d=0,f=l.length;d<f;d++)l[d].isDataTexture?u.push(Ru(l[d].image)):u.push(Ru(l[d]))}else u=Ru(l);r.url=u}return n||(e.images[this.uuid]=r),r}}function Ru(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xv.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $v=0;class Un extends Qs{constructor(e=Un.DEFAULT_IMAGE,n=Un.DEFAULT_MAPPING,r=Qr,l=Qr,u=Ti,d=Jr,f=mi,p=Yi,g=Un.DEFAULT_ANISOTROPY,y=Er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=Xa(),this.name="",this.source=new Rx(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=u,this.minFilter=d,this.anisotropy=g,this.format=f,this.internalFormat=null,this.type=p,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=y,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gd:e.x=e.x-Math.floor(e.x);break;case Qr:e.x=e.x<0?0:1;break;case vd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gd:e.y=e.y-Math.floor(e.y);break;case Qr:e.y=e.y<0?0:1;break;case vd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=xx;Un.DEFAULT_ANISOTROPY=1;class qt{constructor(e=0,n=0,r=0,l=1){qt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,r,l){return this.x=e,this.y=n,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,r=this.y,l=this.z,u=this.w,d=e.elements;return this.x=d[0]*n+d[4]*r+d[8]*l+d[12]*u,this.y=d[1]*n+d[5]*r+d[9]*l+d[13]*u,this.z=d[2]*n+d[6]*r+d[10]*l+d[14]*u,this.w=d[3]*n+d[7]*r+d[11]*l+d[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,r,l,u;const p=e.elements,g=p[0],y=p[4],_=p[8],v=p[1],M=p[5],b=p[9],w=p[2],S=p[6],m=p[10];if(Math.abs(y-v)<.01&&Math.abs(_-w)<.01&&Math.abs(b-S)<.01){if(Math.abs(y+v)<.1&&Math.abs(_+w)<.1&&Math.abs(b+S)<.1&&Math.abs(g+M+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const L=(g+1)/2,C=(M+1)/2,Q=(m+1)/2,B=(y+v)/4,O=(_+w)/4,V=(b+S)/4;return L>C&&L>Q?L<.01?(r=0,l=.707106781,u=.707106781):(r=Math.sqrt(L),l=B/r,u=O/r):C>Q?C<.01?(r=.707106781,l=0,u=.707106781):(l=Math.sqrt(C),r=B/l,u=V/l):Q<.01?(r=.707106781,l=.707106781,u=0):(u=Math.sqrt(Q),r=O/u,l=V/u),this.set(r,l,u,n),this}let U=Math.sqrt((S-b)*(S-b)+(_-w)*(_-w)+(v-y)*(v-y));return Math.abs(U)<.001&&(U=1),this.x=(S-b)/U,this.y=(_-w)/U,this.z=(v-y)/U,this.w=Math.acos((g+M+m-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this.w=e.w+(n.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yv extends Qs{constructor(e=1,n=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new qt(0,0,e,n),this.scissorTest=!1,this.viewport=new qt(0,0,e,n);const l={width:e,height:n,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const u=new Un(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);u.flipY=!1,u.generateMipmaps=r.generateMipmaps,u.internalFormat=r.internalFormat,this.textures=[];const d=r.count;for(let f=0;f<d;f++)this.textures[f]=u.clone(),this.textures[f].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,r=1){if(this.width!==e||this.height!==n||this.depth!==r){this.width=e,this.height=n,this.depth=r;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=n,this.textures[l].image.depth=r;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,l=e.textures.length;r<l;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new Rx(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ts extends Yv{constructor(e=1,n=1,r={}){super(e,n,r),this.isWebGLRenderTarget=!0}}class Px extends Un{constructor(e=null,n=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:r,depth:l},this.magFilter=gi,this.minFilter=gi,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kv extends Un{constructor(e=null,n=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:r,depth:l},this.magFilter=gi,this.minFilter=gi,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qa{constructor(e=0,n=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=r,this._w=l}static slerpFlat(e,n,r,l,u,d,f){let p=r[l+0],g=r[l+1],y=r[l+2],_=r[l+3];const v=u[d+0],M=u[d+1],b=u[d+2],w=u[d+3];if(f===0){e[n+0]=p,e[n+1]=g,e[n+2]=y,e[n+3]=_;return}if(f===1){e[n+0]=v,e[n+1]=M,e[n+2]=b,e[n+3]=w;return}if(_!==w||p!==v||g!==M||y!==b){let S=1-f;const m=p*v+g*M+y*b+_*w,U=m>=0?1:-1,L=1-m*m;if(L>Number.EPSILON){const Q=Math.sqrt(L),B=Math.atan2(Q,m*U);S=Math.sin(S*B)/Q,f=Math.sin(f*B)/Q}const C=f*U;if(p=p*S+v*C,g=g*S+M*C,y=y*S+b*C,_=_*S+w*C,S===1-f){const Q=1/Math.sqrt(p*p+g*g+y*y+_*_);p*=Q,g*=Q,y*=Q,_*=Q}}e[n]=p,e[n+1]=g,e[n+2]=y,e[n+3]=_}static multiplyQuaternionsFlat(e,n,r,l,u,d){const f=r[l],p=r[l+1],g=r[l+2],y=r[l+3],_=u[d],v=u[d+1],M=u[d+2],b=u[d+3];return e[n]=f*b+y*_+p*M-g*v,e[n+1]=p*b+y*v+g*_-f*M,e[n+2]=g*b+y*M+f*v-p*_,e[n+3]=y*b-f*_-p*v-g*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,r,l){return this._x=e,this._y=n,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const r=e._x,l=e._y,u=e._z,d=e._order,f=Math.cos,p=Math.sin,g=f(r/2),y=f(l/2),_=f(u/2),v=p(r/2),M=p(l/2),b=p(u/2);switch(d){case"XYZ":this._x=v*y*_+g*M*b,this._y=g*M*_-v*y*b,this._z=g*y*b+v*M*_,this._w=g*y*_-v*M*b;break;case"YXZ":this._x=v*y*_+g*M*b,this._y=g*M*_-v*y*b,this._z=g*y*b-v*M*_,this._w=g*y*_+v*M*b;break;case"ZXY":this._x=v*y*_-g*M*b,this._y=g*M*_+v*y*b,this._z=g*y*b+v*M*_,this._w=g*y*_-v*M*b;break;case"ZYX":this._x=v*y*_-g*M*b,this._y=g*M*_+v*y*b,this._z=g*y*b-v*M*_,this._w=g*y*_+v*M*b;break;case"YZX":this._x=v*y*_+g*M*b,this._y=g*M*_+v*y*b,this._z=g*y*b-v*M*_,this._w=g*y*_-v*M*b;break;case"XZY":this._x=v*y*_-g*M*b,this._y=g*M*_-v*y*b,this._z=g*y*b+v*M*_,this._w=g*y*_+v*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const r=n/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,r=n[0],l=n[4],u=n[8],d=n[1],f=n[5],p=n[9],g=n[2],y=n[6],_=n[10],v=r+f+_;if(v>0){const M=.5/Math.sqrt(v+1);this._w=.25/M,this._x=(y-p)*M,this._y=(u-g)*M,this._z=(d-l)*M}else if(r>f&&r>_){const M=2*Math.sqrt(1+r-f-_);this._w=(y-p)/M,this._x=.25*M,this._y=(l+d)/M,this._z=(u+g)/M}else if(f>_){const M=2*Math.sqrt(1+f-r-_);this._w=(u-g)/M,this._x=(l+d)/M,this._y=.25*M,this._z=(p+y)/M}else{const M=2*Math.sqrt(1+_-r-f);this._w=(d-l)/M,this._x=(u+g)/M,this._y=(p+y)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let r=e.dot(n)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ln(this.dot(e),-1,1)))}rotateTowards(e,n){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,n/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const r=e._x,l=e._y,u=e._z,d=e._w,f=n._x,p=n._y,g=n._z,y=n._w;return this._x=r*y+d*f+l*g-u*p,this._y=l*y+d*p+u*f-r*g,this._z=u*y+d*g+r*p-l*f,this._w=d*y-r*f-l*p-u*g,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const r=this._x,l=this._y,u=this._z,d=this._w;let f=d*e._w+r*e._x+l*e._y+u*e._z;if(f<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,f=-f):this.copy(e),f>=1)return this._w=d,this._x=r,this._y=l,this._z=u,this;const p=1-f*f;if(p<=Number.EPSILON){const M=1-n;return this._w=M*d+n*this._w,this._x=M*r+n*this._x,this._y=M*l+n*this._y,this._z=M*u+n*this._z,this.normalize(),this}const g=Math.sqrt(p),y=Math.atan2(g,f),_=Math.sin((1-n)*y)/g,v=Math.sin(n*y)/g;return this._w=d*_+this._w*v,this._x=r*_+this._x*v,this._y=l*_+this._y*v,this._z=u*_+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,n,r){return this.copy(e).slerp(n,r)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),u=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(n),u*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ne{constructor(e=0,n=0,r=0){ne.prototype.isVector3=!0,this.x=e,this.y=n,this.z=r}set(e,n,r){return r===void 0&&(r=this.z),this.x=e,this.y=n,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(rm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(rm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,r=this.y,l=this.z,u=e.elements;return this.x=u[0]*n+u[3]*r+u[6]*l,this.y=u[1]*n+u[4]*r+u[7]*l,this.z=u[2]*n+u[5]*r+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,r=this.y,l=this.z,u=e.elements,d=1/(u[3]*n+u[7]*r+u[11]*l+u[15]);return this.x=(u[0]*n+u[4]*r+u[8]*l+u[12])*d,this.y=(u[1]*n+u[5]*r+u[9]*l+u[13])*d,this.z=(u[2]*n+u[6]*r+u[10]*l+u[14])*d,this}applyQuaternion(e){const n=this.x,r=this.y,l=this.z,u=e.x,d=e.y,f=e.z,p=e.w,g=2*(d*l-f*r),y=2*(f*n-u*l),_=2*(u*r-d*n);return this.x=n+p*g+d*_-f*y,this.y=r+p*y+f*g-u*_,this.z=l+p*_+u*y-d*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,r=this.y,l=this.z,u=e.elements;return this.x=u[0]*n+u[4]*r+u[8]*l,this.y=u[1]*n+u[5]*r+u[9]*l,this.z=u[2]*n+u[6]*r+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const r=e.x,l=e.y,u=e.z,d=n.x,f=n.y,p=n.z;return this.x=l*p-u*f,this.y=u*d-r*p,this.z=r*f-l*d,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const r=e.dot(this)/n;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Pu.copy(this).projectOnVector(e),this.sub(Pu)}reflect(e){return this.sub(Pu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(Ln(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return n*n+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,r){const l=Math.sin(n)*e;return this.x=l*Math.sin(r),this.y=Math.cos(n)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,r){return this.x=e*Math.sin(n),this.y=r,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=r,this.z=l,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(e),this.y=n,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pu=new ne,rm=new qa;class $a{constructor(e=new ne(1/0,1/0,1/0),n=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n+=3)this.expandByPoint(di.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,r=e.count;n<r;n++)this.expandByPoint(di.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const r=di.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const u=r.getAttribute("position");if(n===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let d=0,f=u.count;d<f;d++)e.isMesh===!0?e.getVertexPosition(d,di):di.fromBufferAttribute(u,d),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),rl.copy(r.boundingBox)),rl.applyMatrix4(e.matrixWorld),this.union(rl)}const l=e.children;for(let u=0,d=l.length;u<d;u++)this.expandByObject(l[u],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,r;return e.normal.x>0?(n=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),n<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ia),sl.subVectors(this.max,Ia),Ns.subVectors(e.a,Ia),As.subVectors(e.b,Ia),Cs.subVectors(e.c,Ia),xr.subVectors(As,Ns),gr.subVectors(Cs,As),Vr.subVectors(Ns,Cs);let n=[0,-xr.z,xr.y,0,-gr.z,gr.y,0,-Vr.z,Vr.y,xr.z,0,-xr.x,gr.z,0,-gr.x,Vr.z,0,-Vr.x,-xr.y,xr.x,0,-gr.y,gr.x,0,-Vr.y,Vr.x,0];return!Du(n,Ns,As,Cs,sl)||(n=[1,0,0,0,1,0,0,0,1],!Du(n,Ns,As,Cs,sl))?!1:(al.crossVectors(xr,gr),n=[al.x,al.y,al.z],Du(n,Ns,As,Cs,sl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ji=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],di=new ne,rl=new $a,Ns=new ne,As=new ne,Cs=new ne,xr=new ne,gr=new ne,Vr=new ne,Ia=new ne,sl=new ne,al=new ne,Hr=new ne;function Du(s,e,n,r,l){for(let u=0,d=s.length-3;u<=d;u+=3){Hr.fromArray(s,u);const f=l.x*Math.abs(Hr.x)+l.y*Math.abs(Hr.y)+l.z*Math.abs(Hr.z),p=e.dot(Hr),g=n.dot(Hr),y=r.dot(Hr);if(Math.max(-Math.max(p,g,y),Math.min(p,g,y))>f)return!1}return!0}const Zv=new $a,Ua=new ne,Lu=new ne;class Bl{constructor(e=new ne,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const r=this.center;n!==void 0?r.copy(n):Zv.setFromPoints(e).getCenter(r);let l=0;for(let u=0,d=e.length;u<d;u++)l=Math.max(l,r.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const r=this.center.distanceToSquared(e);return n.copy(e),r>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ua.subVectors(e,this.center);const n=Ua.lengthSq();if(n>this.radius*this.radius){const r=Math.sqrt(n),l=(r-this.radius)*.5;this.center.addScaledVector(Ua,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ua.copy(e.center).add(Lu)),this.expandByPoint(Ua.copy(e.center).sub(Lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Oi=new ne,Iu=new ne,ol=new ne,vr=new ne,Uu=new ne,ll=new ne,Fu=new ne;class rh{constructor(e=new ne,n=new ne(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const r=n.dot(this.direction);return r<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Oi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,n),Oi.distanceToSquared(e))}distanceSqToSegment(e,n,r,l){Iu.copy(e).add(n).multiplyScalar(.5),ol.copy(n).sub(e).normalize(),vr.copy(this.origin).sub(Iu);const u=e.distanceTo(n)*.5,d=-this.direction.dot(ol),f=vr.dot(this.direction),p=-vr.dot(ol),g=vr.lengthSq(),y=Math.abs(1-d*d);let _,v,M,b;if(y>0)if(_=d*p-f,v=d*f-p,b=u*y,_>=0)if(v>=-b)if(v<=b){const w=1/y;_*=w,v*=w,M=_*(_+d*v+2*f)+v*(d*_+v+2*p)+g}else v=u,_=Math.max(0,-(d*v+f)),M=-_*_+v*(v+2*p)+g;else v=-u,_=Math.max(0,-(d*v+f)),M=-_*_+v*(v+2*p)+g;else v<=-b?(_=Math.max(0,-(-d*u+f)),v=_>0?-u:Math.min(Math.max(-u,-p),u),M=-_*_+v*(v+2*p)+g):v<=b?(_=0,v=Math.min(Math.max(-u,-p),u),M=v*(v+2*p)+g):(_=Math.max(0,-(d*u+f)),v=_>0?u:Math.min(Math.max(-u,-p),u),M=-_*_+v*(v+2*p)+g);else v=d>0?-u:u,_=Math.max(0,-(d*v+f)),M=-_*_+v*(v+2*p)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(Iu).addScaledVector(ol,v),M}intersectSphere(e,n){Oi.subVectors(e.center,this.origin);const r=Oi.dot(this.direction),l=Oi.dot(Oi)-r*r,u=e.radius*e.radius;if(l>u)return null;const d=Math.sqrt(u-l),f=r-d,p=r+d;return p<0?null:f<0?this.at(p,n):this.at(f,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/n;return r>=0?r:null}intersectPlane(e,n){const r=this.distanceToPlane(e);return r===null?null:this.at(r,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let r,l,u,d,f,p;const g=1/this.direction.x,y=1/this.direction.y,_=1/this.direction.z,v=this.origin;return g>=0?(r=(e.min.x-v.x)*g,l=(e.max.x-v.x)*g):(r=(e.max.x-v.x)*g,l=(e.min.x-v.x)*g),y>=0?(u=(e.min.y-v.y)*y,d=(e.max.y-v.y)*y):(u=(e.max.y-v.y)*y,d=(e.min.y-v.y)*y),r>d||u>l||((u>r||isNaN(r))&&(r=u),(d<l||isNaN(l))&&(l=d),_>=0?(f=(e.min.z-v.z)*_,p=(e.max.z-v.z)*_):(f=(e.max.z-v.z)*_,p=(e.min.z-v.z)*_),r>p||f>l)||((f>r||r!==r)&&(r=f),(p<l||l!==l)&&(l=p),l<0)?null:this.at(r>=0?r:l,n)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,n,r,l,u){Uu.subVectors(n,e),ll.subVectors(r,e),Fu.crossVectors(Uu,ll);let d=this.direction.dot(Fu),f;if(d>0){if(l)return null;f=1}else if(d<0)f=-1,d=-d;else return null;vr.subVectors(this.origin,e);const p=f*this.direction.dot(ll.crossVectors(vr,ll));if(p<0)return null;const g=f*this.direction.dot(Uu.cross(vr));if(g<0||p+g>d)return null;const y=-f*vr.dot(Fu);return y<0?null:this.at(y/d,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vt{constructor(e,n,r,l,u,d,f,p,g,y,_,v,M,b,w,S){Vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,r,l,u,d,f,p,g,y,_,v,M,b,w,S)}set(e,n,r,l,u,d,f,p,g,y,_,v,M,b,w,S){const m=this.elements;return m[0]=e,m[4]=n,m[8]=r,m[12]=l,m[1]=u,m[5]=d,m[9]=f,m[13]=p,m[2]=g,m[6]=y,m[10]=_,m[14]=v,m[3]=M,m[7]=b,m[11]=w,m[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vt().fromArray(this.elements)}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(e){const n=this.elements,r=e.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,r){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,n,r){return this.set(e.x,n.x,r.x,0,e.y,n.y,r.y,0,e.z,n.z,r.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,r=e.elements,l=1/Rs.setFromMatrixColumn(e,0).length(),u=1/Rs.setFromMatrixColumn(e,1).length(),d=1/Rs.setFromMatrixColumn(e,2).length();return n[0]=r[0]*l,n[1]=r[1]*l,n[2]=r[2]*l,n[3]=0,n[4]=r[4]*u,n[5]=r[5]*u,n[6]=r[6]*u,n[7]=0,n[8]=r[8]*d,n[9]=r[9]*d,n[10]=r[10]*d,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,r=e.x,l=e.y,u=e.z,d=Math.cos(r),f=Math.sin(r),p=Math.cos(l),g=Math.sin(l),y=Math.cos(u),_=Math.sin(u);if(e.order==="XYZ"){const v=d*y,M=d*_,b=f*y,w=f*_;n[0]=p*y,n[4]=-p*_,n[8]=g,n[1]=M+b*g,n[5]=v-w*g,n[9]=-f*p,n[2]=w-v*g,n[6]=b+M*g,n[10]=d*p}else if(e.order==="YXZ"){const v=p*y,M=p*_,b=g*y,w=g*_;n[0]=v+w*f,n[4]=b*f-M,n[8]=d*g,n[1]=d*_,n[5]=d*y,n[9]=-f,n[2]=M*f-b,n[6]=w+v*f,n[10]=d*p}else if(e.order==="ZXY"){const v=p*y,M=p*_,b=g*y,w=g*_;n[0]=v-w*f,n[4]=-d*_,n[8]=b+M*f,n[1]=M+b*f,n[5]=d*y,n[9]=w-v*f,n[2]=-d*g,n[6]=f,n[10]=d*p}else if(e.order==="ZYX"){const v=d*y,M=d*_,b=f*y,w=f*_;n[0]=p*y,n[4]=b*g-M,n[8]=v*g+w,n[1]=p*_,n[5]=w*g+v,n[9]=M*g-b,n[2]=-g,n[6]=f*p,n[10]=d*p}else if(e.order==="YZX"){const v=d*p,M=d*g,b=f*p,w=f*g;n[0]=p*y,n[4]=w-v*_,n[8]=b*_+M,n[1]=_,n[5]=d*y,n[9]=-f*y,n[2]=-g*y,n[6]=M*_+b,n[10]=v-w*_}else if(e.order==="XZY"){const v=d*p,M=d*g,b=f*p,w=f*g;n[0]=p*y,n[4]=-_,n[8]=g*y,n[1]=v*_+w,n[5]=d*y,n[9]=M*_-b,n[2]=b*_-M,n[6]=f*y,n[10]=w*_+v}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qv,e,Jv)}lookAt(e,n,r){const l=this.elements;return zn.subVectors(e,n),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),_r.crossVectors(r,zn),_r.lengthSq()===0&&(Math.abs(r.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),_r.crossVectors(r,zn)),_r.normalize(),cl.crossVectors(zn,_r),l[0]=_r.x,l[4]=cl.x,l[8]=zn.x,l[1]=_r.y,l[5]=cl.y,l[9]=zn.y,l[2]=_r.z,l[6]=cl.z,l[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,l=n.elements,u=this.elements,d=r[0],f=r[4],p=r[8],g=r[12],y=r[1],_=r[5],v=r[9],M=r[13],b=r[2],w=r[6],S=r[10],m=r[14],U=r[3],L=r[7],C=r[11],Q=r[15],B=l[0],O=l[4],V=l[8],P=l[12],A=l[1],I=l[5],re=l[9],ee=l[13],ue=l[2],pe=l[6],G=l[10],he=l[14],F=l[3],ce=l[7],te=l[11],j=l[15];return u[0]=d*B+f*A+p*ue+g*F,u[4]=d*O+f*I+p*pe+g*ce,u[8]=d*V+f*re+p*G+g*te,u[12]=d*P+f*ee+p*he+g*j,u[1]=y*B+_*A+v*ue+M*F,u[5]=y*O+_*I+v*pe+M*ce,u[9]=y*V+_*re+v*G+M*te,u[13]=y*P+_*ee+v*he+M*j,u[2]=b*B+w*A+S*ue+m*F,u[6]=b*O+w*I+S*pe+m*ce,u[10]=b*V+w*re+S*G+m*te,u[14]=b*P+w*ee+S*he+m*j,u[3]=U*B+L*A+C*ue+Q*F,u[7]=U*O+L*I+C*pe+Q*ce,u[11]=U*V+L*re+C*G+Q*te,u[15]=U*P+L*ee+C*he+Q*j,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[4],l=e[8],u=e[12],d=e[1],f=e[5],p=e[9],g=e[13],y=e[2],_=e[6],v=e[10],M=e[14],b=e[3],w=e[7],S=e[11],m=e[15];return b*(+u*p*_-l*g*_-u*f*v+r*g*v+l*f*M-r*p*M)+w*(+n*p*M-n*g*v+u*d*v-l*d*M+l*g*y-u*p*y)+S*(+n*g*_-n*f*M-u*d*_+r*d*M+u*f*y-r*g*y)+m*(-l*f*y-n*p*_+n*f*v+l*d*_-r*d*v+r*p*y)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=n,l[14]=r),this}invert(){const e=this.elements,n=e[0],r=e[1],l=e[2],u=e[3],d=e[4],f=e[5],p=e[6],g=e[7],y=e[8],_=e[9],v=e[10],M=e[11],b=e[12],w=e[13],S=e[14],m=e[15],U=_*S*g-w*v*g+w*p*M-f*S*M-_*p*m+f*v*m,L=b*v*g-y*S*g-b*p*M+d*S*M+y*p*m-d*v*m,C=y*w*g-b*_*g+b*f*M-d*w*M-y*f*m+d*_*m,Q=b*_*p-y*w*p-b*f*v+d*w*v+y*f*S-d*_*S,B=n*U+r*L+l*C+u*Q;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/B;return e[0]=U*O,e[1]=(w*v*u-_*S*u-w*l*M+r*S*M+_*l*m-r*v*m)*O,e[2]=(f*S*u-w*p*u+w*l*g-r*S*g-f*l*m+r*p*m)*O,e[3]=(_*p*u-f*v*u-_*l*g+r*v*g+f*l*M-r*p*M)*O,e[4]=L*O,e[5]=(y*S*u-b*v*u+b*l*M-n*S*M-y*l*m+n*v*m)*O,e[6]=(b*p*u-d*S*u-b*l*g+n*S*g+d*l*m-n*p*m)*O,e[7]=(d*v*u-y*p*u+y*l*g-n*v*g-d*l*M+n*p*M)*O,e[8]=C*O,e[9]=(b*_*u-y*w*u-b*r*M+n*w*M+y*r*m-n*_*m)*O,e[10]=(d*w*u-b*f*u+b*r*g-n*w*g-d*r*m+n*f*m)*O,e[11]=(y*f*u-d*_*u-y*r*g+n*_*g+d*r*M-n*f*M)*O,e[12]=Q*O,e[13]=(y*w*l-b*_*l+b*r*v-n*w*v-y*r*S+n*_*S)*O,e[14]=(b*f*l-d*w*l-b*r*p+n*w*p+d*r*S-n*f*S)*O,e[15]=(d*_*l-y*f*l+y*r*p-n*_*p-d*r*v+n*f*v)*O,this}scale(e){const n=this.elements,r=e.x,l=e.y,u=e.z;return n[0]*=r,n[4]*=l,n[8]*=u,n[1]*=r,n[5]*=l,n[9]*=u,n[2]*=r,n[6]*=l,n[10]*=u,n[3]*=r,n[7]*=l,n[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,r,l))}makeTranslation(e,n,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const r=Math.cos(n),l=Math.sin(n),u=1-r,d=e.x,f=e.y,p=e.z,g=u*d,y=u*f;return this.set(g*d+r,g*f-l*p,g*p+l*f,0,g*f+l*p,y*f+r,y*p-l*d,0,g*p-l*f,y*p+l*d,u*p*p+r,0,0,0,0,1),this}makeScale(e,n,r){return this.set(e,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,n,r,l,u,d){return this.set(1,r,u,0,e,1,d,0,n,l,1,0,0,0,0,1),this}compose(e,n,r){const l=this.elements,u=n._x,d=n._y,f=n._z,p=n._w,g=u+u,y=d+d,_=f+f,v=u*g,M=u*y,b=u*_,w=d*y,S=d*_,m=f*_,U=p*g,L=p*y,C=p*_,Q=r.x,B=r.y,O=r.z;return l[0]=(1-(w+m))*Q,l[1]=(M+C)*Q,l[2]=(b-L)*Q,l[3]=0,l[4]=(M-C)*B,l[5]=(1-(v+m))*B,l[6]=(S+U)*B,l[7]=0,l[8]=(b+L)*O,l[9]=(S-U)*O,l[10]=(1-(v+w))*O,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,n,r){const l=this.elements;let u=Rs.set(l[0],l[1],l[2]).length();const d=Rs.set(l[4],l[5],l[6]).length(),f=Rs.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),e.x=l[12],e.y=l[13],e.z=l[14],hi.copy(this);const g=1/u,y=1/d,_=1/f;return hi.elements[0]*=g,hi.elements[1]*=g,hi.elements[2]*=g,hi.elements[4]*=y,hi.elements[5]*=y,hi.elements[6]*=y,hi.elements[8]*=_,hi.elements[9]*=_,hi.elements[10]*=_,n.setFromRotationMatrix(hi),r.x=u,r.y=d,r.z=f,this}makePerspective(e,n,r,l,u,d,f=Xi){const p=this.elements,g=2*u/(n-e),y=2*u/(r-l),_=(n+e)/(n-e),v=(r+l)/(r-l);let M,b;if(f===Xi)M=-(d+u)/(d-u),b=-2*d*u/(d-u);else if(f===Il)M=-d/(d-u),b=-d*u/(d-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return p[0]=g,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=y,p[9]=v,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,n,r,l,u,d,f=Xi){const p=this.elements,g=1/(n-e),y=1/(r-l),_=1/(d-u),v=(n+e)*g,M=(r+l)*y;let b,w;if(f===Xi)b=(d+u)*_,w=-2*_;else if(f===Il)b=u*_,w=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-v,p[1]=0,p[5]=2*y,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=w,p[14]=-b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const n=this.elements,r=e.elements;for(let l=0;l<16;l++)if(n[l]!==r[l])return!1;return!0}fromArray(e,n=0){for(let r=0;r<16;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e[n+9]=r[9],e[n+10]=r[10],e[n+11]=r[11],e[n+12]=r[12],e[n+13]=r[13],e[n+14]=r[14],e[n+15]=r[15],e}}const Rs=new ne,hi=new Vt,Qv=new ne(0,0,0),Jv=new ne(1,1,1),_r=new ne,cl=new ne,zn=new ne,sm=new Vt,am=new qa;class Ai{constructor(e=0,n=0,r=0,l=Ai.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,r,l=this._order){return this._x=e,this._y=n,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,r=!0){const l=e.elements,u=l[0],d=l[4],f=l[8],p=l[1],g=l[5],y=l[9],_=l[2],v=l[6],M=l[10];switch(n){case"XYZ":this._y=Math.asin(Ln(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-y,M),this._z=Math.atan2(-d,u)):(this._x=Math.atan2(v,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Ln(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(f,M),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-_,u),this._z=0);break;case"ZXY":this._x=Math.asin(Ln(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,M),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Ln(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,M),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(Ln(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-y,g),this._y=Math.atan2(-_,u)):(this._x=0,this._y=Math.atan2(f,M));break;case"XZY":this._z=Math.asin(-Ln(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(v,g),this._y=Math.atan2(f,u)):(this._x=Math.atan2(-y,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,r){return sm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sm,n,r)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return am.setFromEuler(this),this.setFromQuaternion(am,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ai.DEFAULT_ORDER="XYZ";class sh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let e_=0;const om=new ne,Ps=new qa,Bi=new Vt,ul=new ne,Fa=new ne,t_=new ne,n_=new qa,lm=new ne(1,0,0),cm=new ne(0,1,0),um=new ne(0,0,1),dm={type:"added"},i_={type:"removed"},Ds={type:"childadded",child:null},ku={type:"childremoved",child:null};class dn extends Qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=Xa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const e=new ne,n=new Ai,r=new qa,l=new ne(1,1,1);function u(){r.setFromEuler(n,!1)}function d(){n.setFromQuaternion(r,void 0,!1)}n._onChange(u),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Vt},normalMatrix:{value:new pt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ps.setFromAxisAngle(e,n),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,n){return Ps.setFromAxisAngle(e,n),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(lm,e)}rotateY(e){return this.rotateOnAxis(cm,e)}rotateZ(e){return this.rotateOnAxis(um,e)}translateOnAxis(e,n){return om.copy(e).applyQuaternion(this.quaternion),this.position.add(om.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(lm,e)}translateY(e){return this.translateOnAxis(cm,e)}translateZ(e){return this.translateOnAxis(um,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,n,r){e.isVector3?ul.copy(e):ul.set(e,n,r);const l=this.parent;this.updateWorldMatrix(!0,!1),Fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Fa,ul,this.up):Bi.lookAt(ul,Fa,this.up),this.quaternion.setFromRotationMatrix(Bi),l&&(Bi.extractRotation(l.matrixWorld),Ps.setFromRotationMatrix(Bi),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dm),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(i_),ku.child=e,this.dispatchEvent(ku),ku.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dm),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let r=0,l=this.children.length;r<l;r++){const d=this.children[r].getObjectByProperty(e,n);if(d!==void 0)return d}}getObjectsByProperty(e,n,r=[]){this[e]===n&&r.push(this);const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].getObjectsByProperty(e,n,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,e,t_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,n_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let r=0,l=n.length;r<l;r++)n[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let r=0,l=n.length;r<l;r++)n[r].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let r=0,l=n.length;r<l;r++)n[r].updateMatrixWorld(e)}updateWorldMatrix(e,n){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",r={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(f=>({boxInitialized:f.boxInitialized,boxMin:f.box.min.toArray(),boxMax:f.box.max.toArray(),sphereInitialized:f.sphereInitialized,sphereRadius:f.sphere.radius,sphereCenter:f.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function u(f,p){return f[p.uuid]===void 0&&(f[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const p=f.shapes;if(Array.isArray(p))for(let g=0,y=p.length;g<y;g++){const _=p[g];u(e.shapes,_)}else u(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let p=0,g=this.material.length;p<g;p++)f.push(u(e.materials,this.material[p]));l.material=f}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let f=0;f<this.children.length;f++)l.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let f=0;f<this.animations.length;f++){const p=this.animations[f];l.animations.push(u(e.animations,p))}}if(n){const f=d(e.geometries),p=d(e.materials),g=d(e.textures),y=d(e.images),_=d(e.shapes),v=d(e.skeletons),M=d(e.animations),b=d(e.nodes);f.length>0&&(r.geometries=f),p.length>0&&(r.materials=p),g.length>0&&(r.textures=g),y.length>0&&(r.images=y),_.length>0&&(r.shapes=_),v.length>0&&(r.skeletons=v),M.length>0&&(r.animations=M),b.length>0&&(r.nodes=b)}return r.object=l,r;function d(f){const p=[];for(const g in f){const y=f[g];delete y.metadata,p.push(y)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}dn.DEFAULT_UP=new ne(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fi=new ne,zi=new ne,ju=new ne,Vi=new ne,Ls=new ne,Is=new ne,hm=new ne,Ou=new ne,Bu=new ne,zu=new ne,Vu=new qt,Hu=new qt,Gu=new qt;class pi{constructor(e=new ne,n=new ne,r=new ne){this.a=e,this.b=n,this.c=r}static getNormal(e,n,r,l){l.subVectors(r,n),fi.subVectors(e,n),l.cross(fi);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,n,r,l,u){fi.subVectors(l,n),zi.subVectors(r,n),ju.subVectors(e,n);const d=fi.dot(fi),f=fi.dot(zi),p=fi.dot(ju),g=zi.dot(zi),y=zi.dot(ju),_=d*g-f*f;if(_===0)return u.set(0,0,0),null;const v=1/_,M=(g*p-f*y)*v,b=(d*y-f*p)*v;return u.set(1-M-b,b,M)}static containsPoint(e,n,r,l){return this.getBarycoord(e,n,r,l,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,n,r,l,u,d,f,p){return this.getBarycoord(e,n,r,l,Vi)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,Vi.x),p.addScaledVector(d,Vi.y),p.addScaledVector(f,Vi.z),p)}static getInterpolatedAttribute(e,n,r,l,u,d){return Vu.setScalar(0),Hu.setScalar(0),Gu.setScalar(0),Vu.fromBufferAttribute(e,n),Hu.fromBufferAttribute(e,r),Gu.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Vu,u.x),d.addScaledVector(Hu,u.y),d.addScaledVector(Gu,u.z),d}static isFrontFacing(e,n,r,l){return fi.subVectors(r,n),zi.subVectors(e,n),fi.cross(zi).dot(l)<0}set(e,n,r){return this.a.copy(e),this.b.copy(n),this.c.copy(r),this}setFromPointsAndIndices(e,n,r,l){return this.a.copy(e[n]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,n,r,l){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),fi.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return pi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,r,l,u){return pi.getInterpolation(e,this.a,this.b,this.c,n,r,l,u)}containsPoint(e){return pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const r=this.a,l=this.b,u=this.c;let d,f;Ls.subVectors(l,r),Is.subVectors(u,r),Ou.subVectors(e,r);const p=Ls.dot(Ou),g=Is.dot(Ou);if(p<=0&&g<=0)return n.copy(r);Bu.subVectors(e,l);const y=Ls.dot(Bu),_=Is.dot(Bu);if(y>=0&&_<=y)return n.copy(l);const v=p*_-y*g;if(v<=0&&p>=0&&y<=0)return d=p/(p-y),n.copy(r).addScaledVector(Ls,d);zu.subVectors(e,u);const M=Ls.dot(zu),b=Is.dot(zu);if(b>=0&&M<=b)return n.copy(u);const w=M*g-p*b;if(w<=0&&g>=0&&b<=0)return f=g/(g-b),n.copy(r).addScaledVector(Is,f);const S=y*b-M*_;if(S<=0&&_-y>=0&&M-b>=0)return hm.subVectors(u,l),f=(_-y)/(_-y+(M-b)),n.copy(l).addScaledVector(hm,f);const m=1/(S+w+v);return d=w*m,f=v*m,n.copy(r).addScaledVector(Ls,d).addScaledVector(Is,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Dx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yr={h:0,s:0,l:0},dl={h:0,s:0,l:0};function Wu(s,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(e-s)*6*n:n<1/2?e:n<2/3?s+(e-s)*6*(2/3-n):s}class gt{constructor(e,n,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,r)}set(e,n,r){if(n===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,n,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.toWorkingColorSpace(this,n),this}setRGB(e,n,r,l=bt.workingColorSpace){return this.r=e,this.g=n,this.b=r,bt.toWorkingColorSpace(this,l),this}setHSL(e,n,r,l=bt.workingColorSpace){if(e=zv(e,1),n=Ln(n,0,1),r=Ln(r,0,1),n===0)this.r=this.g=this.b=r;else{const u=r<=.5?r*(1+n):r+n-r*n,d=2*r-u;this.r=Wu(d,u,e+1/3),this.g=Wu(d,u,e),this.b=Wu(d,u,e-1/3)}return bt.toWorkingColorSpace(this,l),this}setStyle(e,n=ei){function r(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const d=l[1],f=l[2];switch(d){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,n);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,n);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],d=u.length;if(d===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,n);if(d===6)return this.setHex(parseInt(u,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=ei){const r=Dx[e.toLowerCase()];return r!==void 0?this.setHex(r,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return bt.fromWorkingColorSpace(yn.copy(this),e),Math.round(Ln(yn.r*255,0,255))*65536+Math.round(Ln(yn.g*255,0,255))*256+Math.round(Ln(yn.b*255,0,255))}getHexString(e=ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=bt.workingColorSpace){bt.fromWorkingColorSpace(yn.copy(this),n);const r=yn.r,l=yn.g,u=yn.b,d=Math.max(r,l,u),f=Math.min(r,l,u);let p,g;const y=(f+d)/2;if(f===d)p=0,g=0;else{const _=d-f;switch(g=y<=.5?_/(d+f):_/(2-d-f),d){case r:p=(l-u)/_+(l<u?6:0);break;case l:p=(u-r)/_+2;break;case u:p=(r-l)/_+4;break}p/=6}return e.h=p,e.s=g,e.l=y,e}getRGB(e,n=bt.workingColorSpace){return bt.fromWorkingColorSpace(yn.copy(this),n),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=ei){bt.fromWorkingColorSpace(yn.copy(this),e);const n=yn.r,r=yn.g,l=yn.b;return e!==ei?`color(${e} ${n.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,n,r){return this.getHSL(yr),this.setHSL(yr.h+e,yr.s+n,yr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,r){return this.r=e.r+(n.r-e.r)*r,this.g=e.g+(n.g-e.g)*r,this.b=e.b+(n.b-e.b)*r,this}lerpHSL(e,n){this.getHSL(yr),e.getHSL(dl);const r=Au(yr.h,dl.h,n),l=Au(yr.s,dl.s,n),u=Au(yr.l,dl.l,n);return this.setHSL(r,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,r=this.g,l=this.b,u=e.elements;return this.r=u[0]*n+u[3]*r+u[6]*l,this.g=u[1]*n+u[4]*r+u[7]*l,this.b=u[2]*n+u[5]*r+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new gt;gt.NAMES=Dx;let r_=0;class Js extends Qs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r_++}),this.uuid=Xa(),this.name="",this.blending=zs,this.side=Tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ad,this.blendDst=od,this.blendEquation=Kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const r=e[n];if(r===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const l=this[n];if(l===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[n]=r}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(r.blending=this.blending),this.side!==Tr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==ad&&(r.blendSrc=this.blendSrc),this.blendDst!==od&&(r.blendDst=this.blendDst),this.blendEquation!==Kr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yp&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(u){const d=[];for(const f in u){const p=u[f];delete p.metadata,d.push(p)}return d}if(n){const u=l(e.textures),d=l(e.images);u.length>0&&(r.textures=u),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let r=null;if(n!==null){const l=n.length;r=new Array(l);for(let u=0;u!==l;++u)r[u]=n[u].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Lx extends Js{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=mx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zt=new ne,hl=new Pt;class Ni{constructor(e,n,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=r,this.usage=Kp,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,r){e*=this.itemSize,r*=n.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=n.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,r=this.count;n<r;n++)hl.fromBufferAttribute(this,n),hl.applyMatrix3(e),this.setXY(n,hl.x,hl.y);else if(this.itemSize===3)for(let n=0,r=this.count;n<r;n++)Zt.fromBufferAttribute(this,n),Zt.applyMatrix3(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let n=0,r=this.count;n<r;n++)Zt.fromBufferAttribute(this,n),Zt.applyMatrix4(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let n=0,r=this.count;n<r;n++)Zt.fromBufferAttribute(this,n),Zt.applyNormalMatrix(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let n=0,r=this.count;n<r;n++)Zt.fromBufferAttribute(this,n),Zt.transformDirection(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let r=this.array[e*this.itemSize+n];return this.normalized&&(r=La(r,this.array)),r}setComponent(e,n,r){return this.normalized&&(r=Dn(r,this.array)),this.array[e*this.itemSize+n]=r,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=La(n,this.array)),n}setX(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=La(n,this.array)),n}setY(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=La(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=La(n,this.array)),n}setW(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,r){return e*=this.itemSize,this.normalized&&(n=Dn(n,this.array),r=Dn(r,this.array)),this.array[e+0]=n,this.array[e+1]=r,this}setXYZ(e,n,r,l){return e*=this.itemSize,this.normalized&&(n=Dn(n,this.array),r=Dn(r,this.array),l=Dn(l,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,n,r,l,u){return e*=this.itemSize,this.normalized&&(n=Dn(n,this.array),r=Dn(r,this.array),l=Dn(l,this.array),u=Dn(u,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kp&&(e.usage=this.usage),e}}class Ix extends Ni{constructor(e,n,r){super(new Uint16Array(e),n,r)}}class Ux extends Ni{constructor(e,n,r){super(new Uint32Array(e),n,r)}}class hn extends Ni{constructor(e,n,r){super(new Float32Array(e),n,r)}}let s_=0;const Jn=new Vt,Xu=new dn,Us=new ne,Vn=new $a,ka=new $a,ln=new ne;class vi extends Qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s_++}),this.uuid=Xa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cx(e)?Ux:Ix)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,r=0){this.groups.push({start:e,count:n,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const u=new pt().getNormalMatrix(e);r.applyNormalMatrix(u),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,n,r){return Jn.makeTranslation(e,n,r),this.applyMatrix4(Jn),this}scale(e,n,r){return Jn.makeScale(e,n,r),this.applyMatrix4(Jn),this}lookAt(e){return Xu.lookAt(e),Xu.updateMatrix(),this.applyMatrix4(Xu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const r=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new hn(r,3))}else{for(let r=0,l=n.count;r<l;r++){const u=e[r];n.setXYZ(r,u.x,u.y,u.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $a);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let r=0,l=n.length;r<l;r++){const u=n[r];Vn.setFromBufferAttribute(u),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bl);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){const r=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),n)for(let u=0,d=n.length;u<d;u++){const f=n[u];ka.setFromBufferAttribute(f),this.morphTargetsRelative?(ln.addVectors(Vn.min,ka.min),Vn.expandByPoint(ln),ln.addVectors(Vn.max,ka.max),Vn.expandByPoint(ln)):(Vn.expandByPoint(ka.min),Vn.expandByPoint(ka.max))}Vn.getCenter(r);let l=0;for(let u=0,d=e.count;u<d;u++)ln.fromBufferAttribute(e,u),l=Math.max(l,r.distanceToSquared(ln));if(n)for(let u=0,d=n.length;u<d;u++){const f=n[u],p=this.morphTargetsRelative;for(let g=0,y=f.count;g<y;g++)ln.fromBufferAttribute(f,g),p&&(Us.fromBufferAttribute(e,g),ln.add(Us)),l=Math.max(l,r.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=n.position,l=n.normal,u=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ni(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),f=[],p=[];for(let V=0;V<r.count;V++)f[V]=new ne,p[V]=new ne;const g=new ne,y=new ne,_=new ne,v=new Pt,M=new Pt,b=new Pt,w=new ne,S=new ne;function m(V,P,A){g.fromBufferAttribute(r,V),y.fromBufferAttribute(r,P),_.fromBufferAttribute(r,A),v.fromBufferAttribute(u,V),M.fromBufferAttribute(u,P),b.fromBufferAttribute(u,A),y.sub(g),_.sub(g),M.sub(v),b.sub(v);const I=1/(M.x*b.y-b.x*M.y);isFinite(I)&&(w.copy(y).multiplyScalar(b.y).addScaledVector(_,-M.y).multiplyScalar(I),S.copy(_).multiplyScalar(M.x).addScaledVector(y,-b.x).multiplyScalar(I),f[V].add(w),f[P].add(w),f[A].add(w),p[V].add(S),p[P].add(S),p[A].add(S))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let V=0,P=U.length;V<P;++V){const A=U[V],I=A.start,re=A.count;for(let ee=I,ue=I+re;ee<ue;ee+=3)m(e.getX(ee+0),e.getX(ee+1),e.getX(ee+2))}const L=new ne,C=new ne,Q=new ne,B=new ne;function O(V){Q.fromBufferAttribute(l,V),B.copy(Q);const P=f[V];L.copy(P),L.sub(Q.multiplyScalar(Q.dot(P))).normalize(),C.crossVectors(B,P);const I=C.dot(p[V])<0?-1:1;d.setXYZW(V,L.x,L.y,L.z,I)}for(let V=0,P=U.length;V<P;++V){const A=U[V],I=A.start,re=A.count;for(let ee=I,ue=I+re;ee<ue;ee+=3)O(e.getX(ee+0)),O(e.getX(ee+1)),O(e.getX(ee+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ni(new Float32Array(n.count*3),3),this.setAttribute("normal",r);else for(let v=0,M=r.count;v<M;v++)r.setXYZ(v,0,0,0);const l=new ne,u=new ne,d=new ne,f=new ne,p=new ne,g=new ne,y=new ne,_=new ne;if(e)for(let v=0,M=e.count;v<M;v+=3){const b=e.getX(v+0),w=e.getX(v+1),S=e.getX(v+2);l.fromBufferAttribute(n,b),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,S),y.subVectors(d,u),_.subVectors(l,u),y.cross(_),f.fromBufferAttribute(r,b),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,S),f.add(y),p.add(y),g.add(y),r.setXYZ(b,f.x,f.y,f.z),r.setXYZ(w,p.x,p.y,p.z),r.setXYZ(S,g.x,g.y,g.z)}else for(let v=0,M=n.count;v<M;v+=3)l.fromBufferAttribute(n,v+0),u.fromBufferAttribute(n,v+1),d.fromBufferAttribute(n,v+2),y.subVectors(d,u),_.subVectors(l,u),y.cross(_),r.setXYZ(v+0,y.x,y.y,y.z),r.setXYZ(v+1,y.x,y.y,y.z),r.setXYZ(v+2,y.x,y.y,y.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,r=e.count;n<r;n++)ln.fromBufferAttribute(e,n),ln.normalize(),e.setXYZ(n,ln.x,ln.y,ln.z)}toNonIndexed(){function e(f,p){const g=f.array,y=f.itemSize,_=f.normalized,v=new g.constructor(p.length*y);let M=0,b=0;for(let w=0,S=p.length;w<S;w++){f.isInterleavedBufferAttribute?M=p[w]*f.data.stride+f.offset:M=p[w]*y;for(let m=0;m<y;m++)v[b++]=g[M++]}return new Ni(v,y,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new vi,r=this.index.array,l=this.attributes;for(const f in l){const p=l[f],g=e(p,r);n.setAttribute(f,g)}const u=this.morphAttributes;for(const f in u){const p=[],g=u[f];for(let y=0,_=g.length;y<_;y++){const v=g[y],M=e(v,r);p.push(M)}n.morphAttributes[f]=p}n.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let f=0,p=d.length;f<p;f++){const g=d[f];n.addGroup(g.start,g.count,g.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const r=this.attributes;for(const p in r){const g=r[p];e.data.attributes[p]=g.toJSON(e.data)}const l={};let u=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],y=[];for(let _=0,v=g.length;_<v;_++){const M=g[_];y.push(M.toJSON(e.data))}y.length>0&&(l[p]=y,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere={center:f.center.toArray(),radius:f.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(n));const l=e.attributes;for(const g in l){const y=l[g];this.setAttribute(g,y.clone(n))}const u=e.morphAttributes;for(const g in u){const y=[],_=u[g];for(let v=0,M=_.length;v<M;v++)y.push(_[v].clone(n));this.morphAttributes[g]=y}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let g=0,y=d.length;g<y;g++){const _=d[g];this.addGroup(_.start,_.count,_.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fm=new Vt,Gr=new rh,fl=new Bl,pm=new ne,pl=new ne,ml=new ne,xl=new ne,qu=new ne,gl=new ne,mm=new ne,vl=new ne;class xi extends dn{constructor(e=new vi,n=new Lx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const l=n[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const f=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=u}}}}getVertexPosition(e,n){const r=this.geometry,l=r.attributes.position,u=r.morphAttributes.position,d=r.morphTargetsRelative;n.fromBufferAttribute(l,e);const f=this.morphTargetInfluences;if(u&&f){gl.set(0,0,0);for(let p=0,g=u.length;p<g;p++){const y=f[p],_=u[p];y!==0&&(qu.fromBufferAttribute(_,e),d?gl.addScaledVector(qu,y):gl.addScaledVector(qu.sub(n),y))}n.add(gl)}return n}raycast(e,n){const r=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),fl.copy(r.boundingSphere),fl.applyMatrix4(u),Gr.copy(e.ray).recast(e.near),!(fl.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(fl,pm)===null||Gr.origin.distanceToSquared(pm)>(e.far-e.near)**2))&&(fm.copy(u).invert(),Gr.copy(e.ray).applyMatrix4(fm),!(r.boundingBox!==null&&Gr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,n,Gr)))}_computeIntersections(e,n,r){let l;const u=this.geometry,d=this.material,f=u.index,p=u.attributes.position,g=u.attributes.uv,y=u.attributes.uv1,_=u.attributes.normal,v=u.groups,M=u.drawRange;if(f!==null)if(Array.isArray(d))for(let b=0,w=v.length;b<w;b++){const S=v[b],m=d[S.materialIndex],U=Math.max(S.start,M.start),L=Math.min(f.count,Math.min(S.start+S.count,M.start+M.count));for(let C=U,Q=L;C<Q;C+=3){const B=f.getX(C),O=f.getX(C+1),V=f.getX(C+2);l=_l(this,m,e,r,g,y,_,B,O,V),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=S.materialIndex,n.push(l))}}else{const b=Math.max(0,M.start),w=Math.min(f.count,M.start+M.count);for(let S=b,m=w;S<m;S+=3){const U=f.getX(S),L=f.getX(S+1),C=f.getX(S+2);l=_l(this,d,e,r,g,y,_,U,L,C),l&&(l.faceIndex=Math.floor(S/3),n.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let b=0,w=v.length;b<w;b++){const S=v[b],m=d[S.materialIndex],U=Math.max(S.start,M.start),L=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let C=U,Q=L;C<Q;C+=3){const B=C,O=C+1,V=C+2;l=_l(this,m,e,r,g,y,_,B,O,V),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=S.materialIndex,n.push(l))}}else{const b=Math.max(0,M.start),w=Math.min(p.count,M.start+M.count);for(let S=b,m=w;S<m;S+=3){const U=S,L=S+1,C=S+2;l=_l(this,d,e,r,g,y,_,U,L,C),l&&(l.faceIndex=Math.floor(S/3),n.push(l))}}}}function a_(s,e,n,r,l,u,d,f){let p;if(e.side===In?p=r.intersectTriangle(d,u,l,!0,f):p=r.intersectTriangle(l,u,d,e.side===Tr,f),p===null)return null;vl.copy(f),vl.applyMatrix4(s.matrixWorld);const g=n.ray.origin.distanceTo(vl);return g<n.near||g>n.far?null:{distance:g,point:vl.clone(),object:s}}function _l(s,e,n,r,l,u,d,f,p,g){s.getVertexPosition(f,pl),s.getVertexPosition(p,ml),s.getVertexPosition(g,xl);const y=a_(s,e,n,r,pl,ml,xl,mm);if(y){const _=new ne;pi.getBarycoord(mm,pl,ml,xl,_),l&&(y.uv=pi.getInterpolatedAttribute(l,f,p,g,_,new Pt)),u&&(y.uv1=pi.getInterpolatedAttribute(u,f,p,g,_,new Pt)),d&&(y.normal=pi.getInterpolatedAttribute(d,f,p,g,_,new ne),y.normal.dot(r.direction)>0&&y.normal.multiplyScalar(-1));const v={a:f,b:p,c:g,normal:new ne,materialIndex:0};pi.getNormal(pl,ml,xl,v.normal),y.face=v,y.barycoord=_}return y}class Ya extends vi{constructor(e=1,n=1,r=1,l=1,u=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:r,widthSegments:l,heightSegments:u,depthSegments:d};const f=this;l=Math.floor(l),u=Math.floor(u),d=Math.floor(d);const p=[],g=[],y=[],_=[];let v=0,M=0;b("z","y","x",-1,-1,r,n,e,d,u,0),b("z","y","x",1,-1,r,n,-e,d,u,1),b("x","z","y",1,1,e,r,n,l,d,2),b("x","z","y",1,-1,e,r,-n,l,d,3),b("x","y","z",1,-1,e,n,r,l,u,4),b("x","y","z",-1,-1,e,n,-r,l,u,5),this.setIndex(p),this.setAttribute("position",new hn(g,3)),this.setAttribute("normal",new hn(y,3)),this.setAttribute("uv",new hn(_,2));function b(w,S,m,U,L,C,Q,B,O,V,P){const A=C/O,I=Q/V,re=C/2,ee=Q/2,ue=B/2,pe=O+1,G=V+1;let he=0,F=0;const ce=new ne;for(let te=0;te<G;te++){const j=te*I-ee;for(let ie=0;ie<pe;ie++){const Re=ie*A-re;ce[w]=Re*U,ce[S]=j*L,ce[m]=ue,g.push(ce.x,ce.y,ce.z),ce[w]=0,ce[S]=0,ce[m]=B>0?1:-1,y.push(ce.x,ce.y,ce.z),_.push(ie/O),_.push(1-te/V),he+=1}}for(let te=0;te<V;te++)for(let j=0;j<O;j++){const ie=v+j+pe*te,Re=v+j+pe*(te+1),K=v+(j+1)+pe*(te+1),ge=v+(j+1)+pe*te;p.push(ie,Re,ge),p.push(Re,K,ge),F+=6}f.addGroup(M,F,P),M+=F,v+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ya(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ks(s){const e={};for(const n in s){e[n]={};for(const r in s[n]){const l=s[n][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][r]=null):e[n][r]=l.clone():Array.isArray(l)?e[n][r]=l.slice():e[n][r]=l}}return e}function wn(s){const e={};for(let n=0;n<s.length;n++){const r=Ks(s[n]);for(const l in r)e[l]=r[l]}return e}function o_(s){const e=[];for(let n=0;n<s.length;n++)e.push(s[n].clone());return e}function Fx(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}const l_={clone:Ks,merge:wn};var c_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nr extends Js{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c_,this.fragmentShader=u_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=o_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?n.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?n.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?n.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?n.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?n.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?n.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?n.uniforms[l]={type:"m4",value:d.toArray()}:n.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(n.extensions=r),n}}class kx extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Xi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Sr=new ne,xm=new Pt,gm=new Pt;class ti extends kx{constructor(e=50,n=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Wd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Nu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wd*2*Math.atan(Math.tan(Nu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,r){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z)}getViewSize(e,n){return this.getViewBounds(e,xm,gm),n.subVectors(gm,xm)}setViewOffset(e,n,r,l,u,d){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Nu*.5*this.fov)/this.zoom,r=2*n,l=this.aspect*r,u=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,g=d.fullHeight;u+=d.offsetX*l/p,n-=d.offsetY*r/g,l*=d.width/p,r*=d.height/g}const f=this.filmOffset;f!==0&&(u+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,n,n-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Fs=-90,ks=1;class d_ extends dn{constructor(e,n,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ti(Fs,ks,e,n);l.layers=this.layers,this.add(l);const u=new ti(Fs,ks,e,n);u.layers=this.layers,this.add(u);const d=new ti(Fs,ks,e,n);d.layers=this.layers,this.add(d);const f=new ti(Fs,ks,e,n);f.layers=this.layers,this.add(f);const p=new ti(Fs,ks,e,n);p.layers=this.layers,this.add(p);const g=new ti(Fs,ks,e,n);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[r,l,u,d,f,p]=n;for(const g of n)this.remove(g);if(e===Xi)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Il)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of n)this.add(g),g.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,d,f,p,g,y]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(n,u),e.setRenderTarget(r,1,l),e.render(n,d),e.setRenderTarget(r,2,l),e.render(n,f),e.setRenderTarget(r,3,l),e.render(n,p),e.setRenderTarget(r,4,l),e.render(n,g),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,l),e.render(n,y),e.setRenderTarget(_,v,M),e.xr.enabled=b,r.texture.needsPMREMUpdate=!0}}class jx extends Un{constructor(e,n,r,l,u,d,f,p,g,y){e=e!==void 0?e:[],n=n!==void 0?n:Xs,super(e,n,r,l,u,d,f,p,g,y),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class h_ extends ts{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new jx(l,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Ti}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Ya(5,5,5),u=new Nr({name:"CubemapFromEquirect",uniforms:Ks(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:In,blending:wr});u.uniforms.tEquirect.value=n;const d=new xi(l,u),f=n.minFilter;return n.minFilter===Jr&&(n.minFilter=Ti),new d_(1,10,this).update(e,d),n.minFilter=f,d.geometry.dispose(),d.material.dispose(),this}clear(e,n,r,l){const u=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(n,r,l);e.setRenderTarget(u)}}const $u=new ne,f_=new ne,p_=new pt;class $r{constructor(e=new ne(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,r,l){return this.normal.set(e,n,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,r){const l=$u.subVectors(r,n).cross(f_.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const r=e.delta($u),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:n.copy(e.start).addScaledVector(r,u)}intersectsLine(e){const n=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return n<0&&r>0||r<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const r=n||p_.getNormalMatrix(e),l=this.coplanarPoint($u).applyMatrix4(e),u=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wr=new Bl,yl=new ne;class ah{constructor(e=new $r,n=new $r,r=new $r,l=new $r,u=new $r,d=new $r){this.planes=[e,n,r,l,u,d]}set(e,n,r,l,u,d){const f=this.planes;return f[0].copy(e),f[1].copy(n),f[2].copy(r),f[3].copy(l),f[4].copy(u),f[5].copy(d),this}copy(e){const n=this.planes;for(let r=0;r<6;r++)n[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,n=Xi){const r=this.planes,l=e.elements,u=l[0],d=l[1],f=l[2],p=l[3],g=l[4],y=l[5],_=l[6],v=l[7],M=l[8],b=l[9],w=l[10],S=l[11],m=l[12],U=l[13],L=l[14],C=l[15];if(r[0].setComponents(p-u,v-g,S-M,C-m).normalize(),r[1].setComponents(p+u,v+g,S+M,C+m).normalize(),r[2].setComponents(p+d,v+y,S+b,C+U).normalize(),r[3].setComponents(p-d,v-y,S-b,C-U).normalize(),r[4].setComponents(p-f,v-_,S-w,C-L).normalize(),n===Xi)r[5].setComponents(p+f,v+_,S+w,C+L).normalize();else if(n===Il)r[5].setComponents(f,_,w,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(e){return Wr.center.set(0,0,0),Wr.radius=.7071067811865476,Wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(e){const n=this.planes,r=e.center,l=-e.radius;for(let u=0;u<6;u++)if(n[u].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const n=this.planes;for(let r=0;r<6;r++){const l=n[r];if(yl.x=l.normal.x>0?e.max.x:e.min.x,yl.y=l.normal.y>0?e.max.y:e.min.y,yl.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(yl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let r=0;r<6;r++)if(n[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ox(){let s=null,e=!1,n=null,r=null;function l(u,d){n(u,d),r=s.requestAnimationFrame(l)}return{start:function(){e!==!0&&n!==null&&(r=s.requestAnimationFrame(l),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(u){n=u},setContext:function(u){s=u}}}function m_(s){const e=new WeakMap;function n(f,p){const g=f.array,y=f.usage,_=g.byteLength,v=s.createBuffer();s.bindBuffer(p,v),s.bufferData(p,g,y),f.onUploadCallback();let M;if(g instanceof Float32Array)M=s.FLOAT;else if(g instanceof Uint16Array)f.isFloat16BufferAttribute?M=s.HALF_FLOAT:M=s.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=s.SHORT;else if(g instanceof Uint32Array)M=s.UNSIGNED_INT;else if(g instanceof Int32Array)M=s.INT;else if(g instanceof Int8Array)M=s.BYTE;else if(g instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:v,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:f.version,size:_}}function r(f,p,g){const y=p.array,_=p.updateRanges;if(s.bindBuffer(g,f),_.length===0)s.bufferSubData(g,0,y);else{_.sort((M,b)=>M.start-b.start);let v=0;for(let M=1;M<_.length;M++){const b=_[v],w=_[M];w.start<=b.start+b.count+1?b.count=Math.max(b.count,w.start+w.count-b.start):(++v,_[v]=w)}_.length=v+1;for(let M=0,b=_.length;M<b;M++){const w=_[M];s.bufferSubData(g,w.start*y.BYTES_PER_ELEMENT,y,w.start,w.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function u(f){f.isInterleavedBufferAttribute&&(f=f.data);const p=e.get(f);p&&(s.deleteBuffer(p.buffer),e.delete(f))}function d(f,p){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const y=e.get(f);(!y||y.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const g=e.get(f);if(g===void 0)e.set(f,n(f,p));else if(g.version<f.version){if(g.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,f,p),g.version=f.version}}return{get:l,remove:u,update:d}}class zl extends vi{constructor(e=1,n=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:r,heightSegments:l};const u=e/2,d=n/2,f=Math.floor(r),p=Math.floor(l),g=f+1,y=p+1,_=e/f,v=n/p,M=[],b=[],w=[],S=[];for(let m=0;m<y;m++){const U=m*v-d;for(let L=0;L<g;L++){const C=L*_-u;b.push(C,-U,0),w.push(0,0,1),S.push(L/f),S.push(1-m/p)}}for(let m=0;m<p;m++)for(let U=0;U<f;U++){const L=U+g*m,C=U+g*(m+1),Q=U+1+g*(m+1),B=U+1+g*m;M.push(L,C,B),M.push(C,Q,B)}this.setIndex(M),this.setAttribute("position",new hn(b,3)),this.setAttribute("normal",new hn(w,3)),this.setAttribute("uv",new hn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zl(e.width,e.height,e.widthSegments,e.heightSegments)}}var x_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g_=`#ifdef USE_ALPHAHASH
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
#endif`,v_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,__=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M_=`#ifdef USE_AOMAP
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
#endif`,E_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w_=`#ifdef USE_BATCHING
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
#endif`,b_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C_=`#ifdef USE_IRIDESCENCE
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
#endif`,R_=`#ifdef USE_BUMPMAP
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
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,F_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,k_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,j_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,O_=`#define PI 3.141592653589793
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
} // validated`,B_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,z_=`vec3 transformedNormal = objectNormal;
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
#endif`,V_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X_="gl_FragColor = linearToOutputTexel( gl_FragColor );",q_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$_=`#ifdef USE_ENVMAP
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
#endif`,Y_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,K_=`#ifdef USE_ENVMAP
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
#endif`,Z_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q_=`#ifdef USE_ENVMAP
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
#endif`,J_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ey=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ty=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ny=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iy=`#ifdef USE_GRADIENTMAP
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
}`,ry=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,oy=`uniform bool receiveShadow;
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
#endif`,ly=`#ifdef USE_ENVMAP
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
#endif`,cy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fy=`PhysicalMaterial material;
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
#endif`,py=`struct PhysicalMaterial {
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
}`,my=`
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
#endif`,xy=`#if defined( RE_IndirectDiffuse )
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
#endif`,gy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_y=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,My=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ey=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,by=`#if defined( USE_POINTS_UV )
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
#endif`,Ty=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ny=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ay=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ry=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Py=`#ifdef USE_MORPHTARGETS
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
#endif`,Dy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ly=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Iy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ky=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jy=`#ifdef USE_NORMALMAP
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
#endif`,Oy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,By=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$y=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eS=`float getShadowMask() {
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
}`,tS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nS=`#ifdef USE_SKINNING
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
#endif`,iS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rS=`#ifdef USE_SKINNING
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
#endif`,sS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cS=`#ifdef USE_TRANSMISSION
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
#endif`,uS=`#ifdef USE_TRANSMISSION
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
#endif`,dS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xS=`uniform sampler2D t2D;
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
}`,gS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_S=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SS=`#include <common>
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
}`,MS=`#if DEPTH_PACKING == 3200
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
}`,ES=`#define DISTANCE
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
}`,wS=`#define DISTANCE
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
}`,bS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,TS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NS=`uniform float scale;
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
}`,AS=`uniform vec3 diffuse;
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
}`,CS=`#include <common>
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
}`,RS=`uniform vec3 diffuse;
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
}`,PS=`#define LAMBERT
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
}`,DS=`#define LAMBERT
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
}`,LS=`#define MATCAP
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
}`,IS=`#define MATCAP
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
}`,US=`#define NORMAL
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
}`,FS=`#define NORMAL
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
}`,kS=`#define PHONG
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
}`,jS=`#define PHONG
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
}`,OS=`#define STANDARD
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
}`,BS=`#define STANDARD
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
}`,zS=`#define TOON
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
}`,VS=`#define TOON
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
}`,HS=`uniform float size;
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
}`,GS=`uniform vec3 diffuse;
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
}`,WS=`#include <common>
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
}`,XS=`uniform vec3 color;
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
}`,qS=`uniform float rotation;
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
}`,$S=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:x_,alphahash_pars_fragment:g_,alphamap_fragment:v_,alphamap_pars_fragment:__,alphatest_fragment:y_,alphatest_pars_fragment:S_,aomap_fragment:M_,aomap_pars_fragment:E_,batching_pars_vertex:w_,batching_vertex:b_,begin_vertex:T_,beginnormal_vertex:N_,bsdfs:A_,iridescence_fragment:C_,bumpmap_pars_fragment:R_,clipping_planes_fragment:P_,clipping_planes_pars_fragment:D_,clipping_planes_pars_vertex:L_,clipping_planes_vertex:I_,color_fragment:U_,color_pars_fragment:F_,color_pars_vertex:k_,color_vertex:j_,common:O_,cube_uv_reflection_fragment:B_,defaultnormal_vertex:z_,displacementmap_pars_vertex:V_,displacementmap_vertex:H_,emissivemap_fragment:G_,emissivemap_pars_fragment:W_,colorspace_fragment:X_,colorspace_pars_fragment:q_,envmap_fragment:$_,envmap_common_pars_fragment:Y_,envmap_pars_fragment:K_,envmap_pars_vertex:Z_,envmap_physical_pars_fragment:ly,envmap_vertex:Q_,fog_vertex:J_,fog_pars_vertex:ey,fog_fragment:ty,fog_pars_fragment:ny,gradientmap_pars_fragment:iy,lightmap_pars_fragment:ry,lights_lambert_fragment:sy,lights_lambert_pars_fragment:ay,lights_pars_begin:oy,lights_toon_fragment:cy,lights_toon_pars_fragment:uy,lights_phong_fragment:dy,lights_phong_pars_fragment:hy,lights_physical_fragment:fy,lights_physical_pars_fragment:py,lights_fragment_begin:my,lights_fragment_maps:xy,lights_fragment_end:gy,logdepthbuf_fragment:vy,logdepthbuf_pars_fragment:_y,logdepthbuf_pars_vertex:yy,logdepthbuf_vertex:Sy,map_fragment:My,map_pars_fragment:Ey,map_particle_fragment:wy,map_particle_pars_fragment:by,metalnessmap_fragment:Ty,metalnessmap_pars_fragment:Ny,morphinstance_vertex:Ay,morphcolor_vertex:Cy,morphnormal_vertex:Ry,morphtarget_pars_vertex:Py,morphtarget_vertex:Dy,normal_fragment_begin:Ly,normal_fragment_maps:Iy,normal_pars_fragment:Uy,normal_pars_vertex:Fy,normal_vertex:ky,normalmap_pars_fragment:jy,clearcoat_normal_fragment_begin:Oy,clearcoat_normal_fragment_maps:By,clearcoat_pars_fragment:zy,iridescence_pars_fragment:Vy,opaque_fragment:Hy,packing:Gy,premultiplied_alpha_fragment:Wy,project_vertex:Xy,dithering_fragment:qy,dithering_pars_fragment:$y,roughnessmap_fragment:Yy,roughnessmap_pars_fragment:Ky,shadowmap_pars_fragment:Zy,shadowmap_pars_vertex:Qy,shadowmap_vertex:Jy,shadowmask_pars_fragment:eS,skinbase_vertex:tS,skinning_pars_vertex:nS,skinning_vertex:iS,skinnormal_vertex:rS,specularmap_fragment:sS,specularmap_pars_fragment:aS,tonemapping_fragment:oS,tonemapping_pars_fragment:lS,transmission_fragment:cS,transmission_pars_fragment:uS,uv_pars_fragment:dS,uv_pars_vertex:hS,uv_vertex:fS,worldpos_vertex:pS,background_vert:mS,background_frag:xS,backgroundCube_vert:gS,backgroundCube_frag:vS,cube_vert:_S,cube_frag:yS,depth_vert:SS,depth_frag:MS,distanceRGBA_vert:ES,distanceRGBA_frag:wS,equirect_vert:bS,equirect_frag:TS,linedashed_vert:NS,linedashed_frag:AS,meshbasic_vert:CS,meshbasic_frag:RS,meshlambert_vert:PS,meshlambert_frag:DS,meshmatcap_vert:LS,meshmatcap_frag:IS,meshnormal_vert:US,meshnormal_frag:FS,meshphong_vert:kS,meshphong_frag:jS,meshphysical_vert:OS,meshphysical_frag:BS,meshtoon_vert:zS,meshtoon_frag:VS,points_vert:HS,points_frag:GS,shadow_vert:WS,shadow_frag:XS,sprite_vert:qS,sprite_frag:$S},Ie={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},bi={basic:{uniforms:wn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:wn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new gt(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:wn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:wn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:wn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new gt(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:wn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:wn([Ie.points,Ie.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:wn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:wn([Ie.common,Ie.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:wn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:wn([Ie.sprite,Ie.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:wn([Ie.common,Ie.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:wn([Ie.lights,Ie.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};bi.physical={uniforms:wn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};const Sl={r:0,b:0,g:0},Xr=new Ai,YS=new Vt;function KS(s,e,n,r,l,u,d){const f=new gt(0);let p=u===!0?0:1,g,y,_=null,v=0,M=null;function b(U){let L=U.isScene===!0?U.background:null;return L&&L.isTexture&&(L=(U.backgroundBlurriness>0?n:e).get(L)),L}function w(U){let L=!1;const C=b(U);C===null?m(f,p):C&&C.isColor&&(m(C,1),L=!0);const Q=s.xr.getEnvironmentBlendMode();Q==="additive"?r.buffers.color.setClear(0,0,0,1,d):Q==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,d),(s.autoClear||L)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(U,L){const C=b(L);C&&(C.isCubeTexture||C.mapping===jl)?(y===void 0&&(y=new xi(new Ya(1,1,1),new Nr({name:"BackgroundCubeMaterial",uniforms:Ks(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),y.geometry.deleteAttribute("normal"),y.geometry.deleteAttribute("uv"),y.onBeforeRender=function(Q,B,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(y.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(y)),Xr.copy(L.backgroundRotation),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),y.material.uniforms.envMap.value=C,y.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,y.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,y.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,y.material.uniforms.backgroundRotation.value.setFromMatrix4(YS.makeRotationFromEuler(Xr)),y.material.toneMapped=bt.getTransfer(C.colorSpace)!==Ut,(_!==C||v!==C.version||M!==s.toneMapping)&&(y.material.needsUpdate=!0,_=C,v=C.version,M=s.toneMapping),y.layers.enableAll(),U.unshift(y,y.geometry,y.material,0,0,null)):C&&C.isTexture&&(g===void 0&&(g=new xi(new zl(2,2),new Nr({name:"BackgroundMaterial",uniforms:Ks(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Tr,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=C,g.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,g.material.toneMapped=bt.getTransfer(C.colorSpace)!==Ut,C.matrixAutoUpdate===!0&&C.updateMatrix(),g.material.uniforms.uvTransform.value.copy(C.matrix),(_!==C||v!==C.version||M!==s.toneMapping)&&(g.material.needsUpdate=!0,_=C,v=C.version,M=s.toneMapping),g.layers.enableAll(),U.unshift(g,g.geometry,g.material,0,0,null))}function m(U,L){U.getRGB(Sl,Fx(s)),r.buffers.color.setClear(Sl.r,Sl.g,Sl.b,L,d)}return{getClearColor:function(){return f},setClearColor:function(U,L=1){f.set(U),p=L,m(f,p)},getClearAlpha:function(){return p},setClearAlpha:function(U){p=U,m(f,p)},render:w,addToRenderList:S}}function ZS(s,e){const n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},l=v(null);let u=l,d=!1;function f(A,I,re,ee,ue){let pe=!1;const G=_(ee,re,I);u!==G&&(u=G,g(u.object)),pe=M(A,ee,re,ue),pe&&b(A,ee,re,ue),ue!==null&&e.update(ue,s.ELEMENT_ARRAY_BUFFER),(pe||d)&&(d=!1,C(A,I,re,ee),ue!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ue).buffer))}function p(){return s.createVertexArray()}function g(A){return s.bindVertexArray(A)}function y(A){return s.deleteVertexArray(A)}function _(A,I,re){const ee=re.wireframe===!0;let ue=r[A.id];ue===void 0&&(ue={},r[A.id]=ue);let pe=ue[I.id];pe===void 0&&(pe={},ue[I.id]=pe);let G=pe[ee];return G===void 0&&(G=v(p()),pe[ee]=G),G}function v(A){const I=[],re=[],ee=[];for(let ue=0;ue<n;ue++)I[ue]=0,re[ue]=0,ee[ue]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:re,attributeDivisors:ee,object:A,attributes:{},index:null}}function M(A,I,re,ee){const ue=u.attributes,pe=I.attributes;let G=0;const he=re.getAttributes();for(const F in he)if(he[F].location>=0){const te=ue[F];let j=pe[F];if(j===void 0&&(F==="instanceMatrix"&&A.instanceMatrix&&(j=A.instanceMatrix),F==="instanceColor"&&A.instanceColor&&(j=A.instanceColor)),te===void 0||te.attribute!==j||j&&te.data!==j.data)return!0;G++}return u.attributesNum!==G||u.index!==ee}function b(A,I,re,ee){const ue={},pe=I.attributes;let G=0;const he=re.getAttributes();for(const F in he)if(he[F].location>=0){let te=pe[F];te===void 0&&(F==="instanceMatrix"&&A.instanceMatrix&&(te=A.instanceMatrix),F==="instanceColor"&&A.instanceColor&&(te=A.instanceColor));const j={};j.attribute=te,te&&te.data&&(j.data=te.data),ue[F]=j,G++}u.attributes=ue,u.attributesNum=G,u.index=ee}function w(){const A=u.newAttributes;for(let I=0,re=A.length;I<re;I++)A[I]=0}function S(A){m(A,0)}function m(A,I){const re=u.newAttributes,ee=u.enabledAttributes,ue=u.attributeDivisors;re[A]=1,ee[A]===0&&(s.enableVertexAttribArray(A),ee[A]=1),ue[A]!==I&&(s.vertexAttribDivisor(A,I),ue[A]=I)}function U(){const A=u.newAttributes,I=u.enabledAttributes;for(let re=0,ee=I.length;re<ee;re++)I[re]!==A[re]&&(s.disableVertexAttribArray(re),I[re]=0)}function L(A,I,re,ee,ue,pe,G){G===!0?s.vertexAttribIPointer(A,I,re,ue,pe):s.vertexAttribPointer(A,I,re,ee,ue,pe)}function C(A,I,re,ee){w();const ue=ee.attributes,pe=re.getAttributes(),G=I.defaultAttributeValues;for(const he in pe){const F=pe[he];if(F.location>=0){let ce=ue[he];if(ce===void 0&&(he==="instanceMatrix"&&A.instanceMatrix&&(ce=A.instanceMatrix),he==="instanceColor"&&A.instanceColor&&(ce=A.instanceColor)),ce!==void 0){const te=ce.normalized,j=ce.itemSize,ie=e.get(ce);if(ie===void 0)continue;const Re=ie.buffer,K=ie.type,ge=ie.bytesPerElement,Ee=K===s.INT||K===s.UNSIGNED_INT||ce.gpuType===Qd;if(ce.isInterleavedBufferAttribute){const _e=ce.data,Pe=_e.stride,Le=ce.offset;if(_e.isInstancedInterleavedBuffer){for(let Ke=0;Ke<F.locationSize;Ke++)m(F.location+Ke,_e.meshPerAttribute);A.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ke=0;Ke<F.locationSize;Ke++)S(F.location+Ke);s.bindBuffer(s.ARRAY_BUFFER,Re);for(let Ke=0;Ke<F.locationSize;Ke++)L(F.location+Ke,j/F.locationSize,K,te,Pe*ge,(Le+j/F.locationSize*Ke)*ge,Ee)}else{if(ce.isInstancedBufferAttribute){for(let _e=0;_e<F.locationSize;_e++)m(F.location+_e,ce.meshPerAttribute);A.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let _e=0;_e<F.locationSize;_e++)S(F.location+_e);s.bindBuffer(s.ARRAY_BUFFER,Re);for(let _e=0;_e<F.locationSize;_e++)L(F.location+_e,j/F.locationSize,K,te,j*ge,j/F.locationSize*_e*ge,Ee)}}else if(G!==void 0){const te=G[he];if(te!==void 0)switch(te.length){case 2:s.vertexAttrib2fv(F.location,te);break;case 3:s.vertexAttrib3fv(F.location,te);break;case 4:s.vertexAttrib4fv(F.location,te);break;default:s.vertexAttrib1fv(F.location,te)}}}}U()}function Q(){V();for(const A in r){const I=r[A];for(const re in I){const ee=I[re];for(const ue in ee)y(ee[ue].object),delete ee[ue];delete I[re]}delete r[A]}}function B(A){if(r[A.id]===void 0)return;const I=r[A.id];for(const re in I){const ee=I[re];for(const ue in ee)y(ee[ue].object),delete ee[ue];delete I[re]}delete r[A.id]}function O(A){for(const I in r){const re=r[I];if(re[A.id]===void 0)continue;const ee=re[A.id];for(const ue in ee)y(ee[ue].object),delete ee[ue];delete re[A.id]}}function V(){P(),d=!0,u!==l&&(u=l,g(u.object))}function P(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:V,resetDefaultState:P,dispose:Q,releaseStatesOfGeometry:B,releaseStatesOfProgram:O,initAttributes:w,enableAttribute:S,disableUnusedAttributes:U}}function QS(s,e,n){let r;function l(g){r=g}function u(g,y){s.drawArrays(r,g,y),n.update(y,r,1)}function d(g,y,_){_!==0&&(s.drawArraysInstanced(r,g,y,_),n.update(y,r,_))}function f(g,y,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,y,0,_);let M=0;for(let b=0;b<_;b++)M+=y[b];n.update(M,r,1)}function p(g,y,_,v){if(_===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<g.length;b++)d(g[b],y[b],v[b]);else{M.multiDrawArraysInstancedWEBGL(r,g,0,y,0,v,0,_);let b=0;for(let w=0;w<_;w++)b+=y[w]*v[w];n.update(b,r,1)}}this.setMode=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=f,this.renderMultiDrawInstances=p}function JS(s,e,n,r){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");l=s.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(O){return!(O!==mi&&r.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(O){const V=O===Wa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==Yi&&r.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Wi&&!V)}function p(O){if(O==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=n.precision!==void 0?n.precision:"highp";const y=p(g);y!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",y,"instead."),g=y);const _=n.logarithmicDepthBuffer===!0,v=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),U=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),L=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),Q=b>0,B=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:f,precision:g,logarithmicDepthBuffer:_,reverseDepthBuffer:v,maxTextures:M,maxVertexTextures:b,maxTextureSize:w,maxCubemapSize:S,maxAttributes:m,maxVertexUniforms:U,maxVaryings:L,maxFragmentUniforms:C,vertexTextures:Q,maxSamples:B}}function e1(s){const e=this;let n=null,r=0,l=!1,u=!1;const d=new $r,f=new pt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const M=_.length!==0||v||r!==0||l;return l=v,r=_.length,M},this.beginShadows=function(){u=!0,y(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(_,v){n=y(_,v,0)},this.setState=function(_,v,M){const b=_.clippingPlanes,w=_.clipIntersection,S=_.clipShadows,m=s.get(_);if(!l||b===null||b.length===0||u&&!S)u?y(null):g();else{const U=u?0:r,L=U*4;let C=m.clippingState||null;p.value=C,C=y(b,v,L,M);for(let Q=0;Q!==L;++Q)C[Q]=n[Q];m.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=U}};function g(){p.value!==n&&(p.value=n,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function y(_,v,M,b){const w=_!==null?_.length:0;let S=null;if(w!==0){if(S=p.value,b!==!0||S===null){const m=M+w*4,U=v.matrixWorldInverse;f.getNormalMatrix(U),(S===null||S.length<m)&&(S=new Float32Array(m));for(let L=0,C=M;L!==w;++L,C+=4)d.copy(_[L]).applyMatrix4(U,f),d.normal.toArray(S,C),S[C+3]=d.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,S}}function t1(s){let e=new WeakMap;function n(d,f){return f===md?d.mapping=Xs:f===xd&&(d.mapping=qs),d}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===md||f===xd)if(e.has(d)){const p=e.get(d).texture;return n(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const g=new h_(p.height);return g.fromEquirectangularTexture(s,d),e.set(d,g),d.addEventListener("dispose",l),n(g.texture,d.mapping)}else return null}}return d}function l(d){const f=d.target;f.removeEventListener("dispose",l);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){e=new WeakMap}return{get:r,dispose:u}}class Bx extends kx{constructor(e=-1,n=1,r=1,l=-1,u=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=r,this.bottom=l,this.near=u,this.far=d,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,r,l,u,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=r-e,d=r+e,f=l+n,p=l-n;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,y=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=g*this.view.offsetX,d=u+g*this.view.width,f-=y*this.view.offsetY,p=f-y*this.view.height}this.projectionMatrix.makeOrthographic(u,d,f,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Bs=4,vm=[.125,.215,.35,.446,.526,.582],Zr=20,Yu=new Bx,_m=new gt;let Ku=null,Zu=0,Qu=0,Ju=!1;const Yr=(1+Math.sqrt(5))/2,js=1/Yr,ym=[new ne(-Yr,js,0),new ne(Yr,js,0),new ne(-js,0,Yr),new ne(js,0,Yr),new ne(0,Yr,-js),new ne(0,Yr,js),new ne(-1,1,-1),new ne(1,1,-1),new ne(-1,1,1),new ne(1,1,1)];class Sm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,r=.1,l=100){Ku=this._renderer.getRenderTarget(),Zu=this._renderer.getActiveCubeFace(),Qu=this._renderer.getActiveMipmapLevel(),Ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,r,l,u),n>0&&this._blur(u,0,0,n),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Em(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ku,Zu,Qu),this._renderer.xr.enabled=Ju,e.scissorTest=!1,Ml(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Xs||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ku=this._renderer.getRenderTarget(),Zu=this._renderer.getActiveCubeFace(),Qu=this._renderer.getActiveMipmapLevel(),Ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=n||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:Ti,minFilter:Ti,generateMipmaps:!1,type:Wa,format:mi,colorSpace:Zs,depthBuffer:!1},l=Mm(e,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mm(e,n,r);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=n1(u)),this._blurMaterial=i1(u,e,n)}return l}_compileMaterial(e){const n=new xi(this._lodPlanes[0],e);this._renderer.compile(n,Yu)}_sceneToCubeUV(e,n,r,l){const f=new ti(90,1,n,r),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],y=this._renderer,_=y.autoClear,v=y.toneMapping;y.getClearColor(_m),y.toneMapping=br,y.autoClear=!1;const M=new Lx({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),b=new xi(new Ya,M);let w=!1;const S=e.background;S?S.isColor&&(M.color.copy(S),e.background=null,w=!0):(M.color.copy(_m),w=!0);for(let m=0;m<6;m++){const U=m%3;U===0?(f.up.set(0,p[m],0),f.lookAt(g[m],0,0)):U===1?(f.up.set(0,0,p[m]),f.lookAt(0,g[m],0)):(f.up.set(0,p[m],0),f.lookAt(0,0,g[m]));const L=this._cubeSize;Ml(l,U*L,m>2?L:0,L,L),y.setRenderTarget(l),w&&y.render(b,f),y.render(e,f)}b.geometry.dispose(),b.material.dispose(),y.toneMapping=v,y.autoClear=_,e.background=S}_textureToCubeUV(e,n){const r=this._renderer,l=e.mapping===Xs||e.mapping===qs;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=wm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Em());const u=l?this._cubemapMaterial:this._equirectMaterial,d=new xi(this._lodPlanes[0],u),f=u.uniforms;f.envMap.value=e;const p=this._cubeSize;Ml(n,0,0,3*p,2*p),r.setRenderTarget(n),r.render(d,Yu)}_applyPMREM(e){const n=this._renderer,r=n.autoClear;n.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const d=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),f=ym[(l-u-1)%ym.length];this._blur(e,u-1,u,d,f)}n.autoClear=r}_blur(e,n,r,l,u){const d=this._pingPongRenderTarget;this._halfBlur(e,d,n,r,l,"latitudinal",u),this._halfBlur(d,e,r,r,l,"longitudinal",u)}_halfBlur(e,n,r,l,u,d,f){const p=this._renderer,g=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const y=3,_=new xi(this._lodPlanes[l],g),v=g.uniforms,M=this._sizeLods[r]-1,b=isFinite(u)?Math.PI/(2*M):2*Math.PI/(2*Zr-1),w=u/b,S=isFinite(u)?1+Math.floor(y*w):Zr;S>Zr&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Zr}`);const m=[];let U=0;for(let O=0;O<Zr;++O){const V=O/w,P=Math.exp(-V*V/2);m.push(P),O===0?U+=P:O<S&&(U+=2*P)}for(let O=0;O<m.length;O++)m[O]=m[O]/U;v.envMap.value=e.texture,v.samples.value=S,v.weights.value=m,v.latitudinal.value=d==="latitudinal",f&&(v.poleAxis.value=f);const{_lodMax:L}=this;v.dTheta.value=b,v.mipInt.value=L-r;const C=this._sizeLods[l],Q=3*C*(l>L-Bs?l-L+Bs:0),B=4*(this._cubeSize-C);Ml(n,Q,B,3*C,2*C),p.setRenderTarget(n),p.render(_,Yu)}}function n1(s){const e=[],n=[],r=[];let l=s;const u=s-Bs+1+vm.length;for(let d=0;d<u;d++){const f=Math.pow(2,l);n.push(f);let p=1/f;d>s-Bs?p=vm[d-s+Bs-1]:d===0&&(p=0),r.push(p);const g=1/(f-2),y=-g,_=1+g,v=[y,y,_,y,_,_,y,y,_,_,y,_],M=6,b=6,w=3,S=2,m=1,U=new Float32Array(w*b*M),L=new Float32Array(S*b*M),C=new Float32Array(m*b*M);for(let B=0;B<M;B++){const O=B%3*2/3-1,V=B>2?0:-1,P=[O,V,0,O+2/3,V,0,O+2/3,V+1,0,O,V,0,O+2/3,V+1,0,O,V+1,0];U.set(P,w*b*B),L.set(v,S*b*B);const A=[B,B,B,B,B,B];C.set(A,m*b*B)}const Q=new vi;Q.setAttribute("position",new Ni(U,w)),Q.setAttribute("uv",new Ni(L,S)),Q.setAttribute("faceIndex",new Ni(C,m)),e.push(Q),l>Bs&&l--}return{lodPlanes:e,sizeLods:n,sigmas:r}}function Mm(s,e,n){const r=new ts(s,e,n);return r.texture.mapping=jl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Ml(s,e,n,r,l){s.viewport.set(e,n,r,l),s.scissor.set(e,n,r,l)}function i1(s,e,n){const r=new Float32Array(Zr),l=new ne(0,1,0);return new Nr({name:"SphericalGaussianBlur",defines:{n:Zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:oh(),fragmentShader:`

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
		`,blending:wr,depthTest:!1,depthWrite:!1})}function Em(){return new Nr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oh(),fragmentShader:`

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
		`,blending:wr,depthTest:!1,depthWrite:!1})}function wm(){return new Nr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wr,depthTest:!1,depthWrite:!1})}function oh(){return`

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
	`}function r1(s){let e=new WeakMap,n=null;function r(f){if(f&&f.isTexture){const p=f.mapping,g=p===md||p===xd,y=p===Xs||p===qs;if(g||y){let _=e.get(f);const v=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==v)return n===null&&(n=new Sm(s)),_=g?n.fromEquirectangular(f,_):n.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,e.set(f,_),_.texture;if(_!==void 0)return _.texture;{const M=f.image;return g&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new Sm(s)),_=g?n.fromEquirectangular(f):n.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,e.set(f,_),f.addEventListener("dispose",u),_.texture):null}}}return f}function l(f){let p=0;const g=6;for(let y=0;y<g;y++)f[y]!==void 0&&p++;return p===g}function u(f){const p=f.target;p.removeEventListener("dispose",u);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function s1(s){const e={};function n(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=s.getExtension(r)}return e[r]=l,l}return{has:function(r){return n(r)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(r){const l=n(r);return l===null&&Ba("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function a1(s,e,n,r){const l={},u=new WeakMap;function d(_){const v=_.target;v.index!==null&&e.remove(v.index);for(const b in v.attributes)e.remove(v.attributes[b]);for(const b in v.morphAttributes){const w=v.morphAttributes[b];for(let S=0,m=w.length;S<m;S++)e.remove(w[S])}v.removeEventListener("dispose",d),delete l[v.id];const M=u.get(v);M&&(e.remove(M),u.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function f(_,v){return l[v.id]===!0||(v.addEventListener("dispose",d),l[v.id]=!0,n.memory.geometries++),v}function p(_){const v=_.attributes;for(const b in v)e.update(v[b],s.ARRAY_BUFFER);const M=_.morphAttributes;for(const b in M){const w=M[b];for(let S=0,m=w.length;S<m;S++)e.update(w[S],s.ARRAY_BUFFER)}}function g(_){const v=[],M=_.index,b=_.attributes.position;let w=0;if(M!==null){const U=M.array;w=M.version;for(let L=0,C=U.length;L<C;L+=3){const Q=U[L+0],B=U[L+1],O=U[L+2];v.push(Q,B,B,O,O,Q)}}else if(b!==void 0){const U=b.array;w=b.version;for(let L=0,C=U.length/3-1;L<C;L+=3){const Q=L+0,B=L+1,O=L+2;v.push(Q,B,B,O,O,Q)}}else return;const S=new(Cx(v)?Ux:Ix)(v,1);S.version=w;const m=u.get(_);m&&e.remove(m),u.set(_,S)}function y(_){const v=u.get(_);if(v){const M=_.index;M!==null&&v.version<M.version&&g(_)}else g(_);return u.get(_)}return{get:f,update:p,getWireframeAttribute:y}}function o1(s,e,n){let r;function l(v){r=v}let u,d;function f(v){u=v.type,d=v.bytesPerElement}function p(v,M){s.drawElements(r,M,u,v*d),n.update(M,r,1)}function g(v,M,b){b!==0&&(s.drawElementsInstanced(r,M,u,v*d,b),n.update(M,r,b))}function y(v,M,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,u,v,0,b);let S=0;for(let m=0;m<b;m++)S+=M[m];n.update(S,r,1)}function _(v,M,b,w){if(b===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let m=0;m<v.length;m++)g(v[m]/d,M[m],w[m]);else{S.multiDrawElementsInstancedWEBGL(r,M,0,u,v,0,w,0,b);let m=0;for(let U=0;U<b;U++)m+=M[U]*w[U];n.update(m,r,1)}}this.setMode=l,this.setIndex=f,this.render=p,this.renderInstances=g,this.renderMultiDraw=y,this.renderMultiDrawInstances=_}function l1(s){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(u,d,f){switch(n.calls++,d){case s.TRIANGLES:n.triangles+=f*(u/3);break;case s.LINES:n.lines+=f*(u/2);break;case s.LINE_STRIP:n.lines+=f*(u-1);break;case s.LINE_LOOP:n.lines+=f*u;break;case s.POINTS:n.points+=f*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:l,update:r}}function c1(s,e,n){const r=new WeakMap,l=new qt;function u(d,f,p){const g=d.morphTargetInfluences,y=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,_=y!==void 0?y.length:0;let v=r.get(f);if(v===void 0||v.count!==_){let A=function(){V.dispose(),r.delete(f),f.removeEventListener("dispose",A)};var M=A;v!==void 0&&v.texture.dispose();const b=f.morphAttributes.position!==void 0,w=f.morphAttributes.normal!==void 0,S=f.morphAttributes.color!==void 0,m=f.morphAttributes.position||[],U=f.morphAttributes.normal||[],L=f.morphAttributes.color||[];let C=0;b===!0&&(C=1),w===!0&&(C=2),S===!0&&(C=3);let Q=f.attributes.position.count*C,B=1;Q>e.maxTextureSize&&(B=Math.ceil(Q/e.maxTextureSize),Q=e.maxTextureSize);const O=new Float32Array(Q*B*4*_),V=new Px(O,Q,B,_);V.type=Wi,V.needsUpdate=!0;const P=C*4;for(let I=0;I<_;I++){const re=m[I],ee=U[I],ue=L[I],pe=Q*B*4*I;for(let G=0;G<re.count;G++){const he=G*P;b===!0&&(l.fromBufferAttribute(re,G),O[pe+he+0]=l.x,O[pe+he+1]=l.y,O[pe+he+2]=l.z,O[pe+he+3]=0),w===!0&&(l.fromBufferAttribute(ee,G),O[pe+he+4]=l.x,O[pe+he+5]=l.y,O[pe+he+6]=l.z,O[pe+he+7]=0),S===!0&&(l.fromBufferAttribute(ue,G),O[pe+he+8]=l.x,O[pe+he+9]=l.y,O[pe+he+10]=l.z,O[pe+he+11]=ue.itemSize===4?l.w:1)}}v={count:_,texture:V,size:new Pt(Q,B)},r.set(f,v),f.addEventListener("dispose",A)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",d.morphTexture,n);else{let b=0;for(let S=0;S<g.length;S++)b+=g[S];const w=f.morphTargetsRelative?1:1-b;p.getUniforms().setValue(s,"morphTargetBaseInfluence",w),p.getUniforms().setValue(s,"morphTargetInfluences",g)}p.getUniforms().setValue(s,"morphTargetsTexture",v.texture,n),p.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:u}}function u1(s,e,n,r){let l=new WeakMap;function u(p){const g=r.render.frame,y=p.geometry,_=e.get(p,y);if(l.get(_)!==g&&(e.update(_),l.set(_,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",f)===!1&&p.addEventListener("dispose",f),l.get(p)!==g&&(n.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,s.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const v=p.skeleton;l.get(v)!==g&&(v.update(),l.set(v,g))}return _}function d(){l=new WeakMap}function f(p){const g=p.target;g.removeEventListener("dispose",f),n.remove(g.instanceMatrix),g.instanceColor!==null&&n.remove(g.instanceColor)}return{update:u,dispose:d}}class zx extends Un{constructor(e,n,r,l,u,d,f,p,g,y=Vs){if(y!==Vs&&y!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&y===Vs&&(r=es),r===void 0&&y===Ys&&(r=$s),super(null,l,u,d,f,p,y,r,g),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=f!==void 0?f:gi,this.minFilter=p!==void 0?p:gi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const Vx=new Un,bm=new zx(1,1),Hx=new Px,Gx=new Kv,Wx=new jx,Tm=[],Nm=[],Am=new Float32Array(16),Cm=new Float32Array(9),Rm=new Float32Array(4);function ea(s,e,n){const r=s[0];if(r<=0||r>0)return s;const l=e*n;let u=Tm[l];if(u===void 0&&(u=new Float32Array(l),Tm[l]=u),e!==0){r.toArray(u,0);for(let d=1,f=0;d!==e;++d)f+=n,s[d].toArray(u,f)}return u}function nn(s,e){if(s.length!==e.length)return!1;for(let n=0,r=s.length;n<r;n++)if(s[n]!==e[n])return!1;return!0}function rn(s,e){for(let n=0,r=e.length;n<r;n++)s[n]=e[n]}function Vl(s,e){let n=Nm[e];n===void 0&&(n=new Int32Array(e),Nm[e]=n);for(let r=0;r!==e;++r)n[r]=s.allocateTextureUnit();return n}function d1(s,e){const n=this.cache;n[0]!==e&&(s.uniform1f(this.addr,e),n[0]=e)}function h1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;s.uniform2fv(this.addr,e),rn(n,e)}}function f1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(nn(n,e))return;s.uniform3fv(this.addr,e),rn(n,e)}}function p1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;s.uniform4fv(this.addr,e),rn(n,e)}}function m1(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(nn(n,e))return;s.uniformMatrix2fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,r))return;Rm.set(r),s.uniformMatrix2fv(this.addr,!1,Rm),rn(n,r)}}function x1(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(nn(n,e))return;s.uniformMatrix3fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,r))return;Cm.set(r),s.uniformMatrix3fv(this.addr,!1,Cm),rn(n,r)}}function g1(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(nn(n,e))return;s.uniformMatrix4fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,r))return;Am.set(r),s.uniformMatrix4fv(this.addr,!1,Am),rn(n,r)}}function v1(s,e){const n=this.cache;n[0]!==e&&(s.uniform1i(this.addr,e),n[0]=e)}function _1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;s.uniform2iv(this.addr,e),rn(n,e)}}function y1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(nn(n,e))return;s.uniform3iv(this.addr,e),rn(n,e)}}function S1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;s.uniform4iv(this.addr,e),rn(n,e)}}function M1(s,e){const n=this.cache;n[0]!==e&&(s.uniform1ui(this.addr,e),n[0]=e)}function E1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;s.uniform2uiv(this.addr,e),rn(n,e)}}function w1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(nn(n,e))return;s.uniform3uiv(this.addr,e),rn(n,e)}}function b1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;s.uniform4uiv(this.addr,e),rn(n,e)}}function T1(s,e,n){const r=this.cache,l=n.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let u;this.type===s.SAMPLER_2D_SHADOW?(bm.compareFunction=Ax,u=bm):u=Vx,n.setTexture2D(e||u,l)}function N1(s,e,n){const r=this.cache,l=n.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),n.setTexture3D(e||Gx,l)}function A1(s,e,n){const r=this.cache,l=n.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),n.setTextureCube(e||Wx,l)}function C1(s,e,n){const r=this.cache,l=n.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),n.setTexture2DArray(e||Hx,l)}function R1(s){switch(s){case 5126:return d1;case 35664:return h1;case 35665:return f1;case 35666:return p1;case 35674:return m1;case 35675:return x1;case 35676:return g1;case 5124:case 35670:return v1;case 35667:case 35671:return _1;case 35668:case 35672:return y1;case 35669:case 35673:return S1;case 5125:return M1;case 36294:return E1;case 36295:return w1;case 36296:return b1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return A1;case 36289:case 36303:case 36311:case 36292:return C1}}function P1(s,e){s.uniform1fv(this.addr,e)}function D1(s,e){const n=ea(e,this.size,2);s.uniform2fv(this.addr,n)}function L1(s,e){const n=ea(e,this.size,3);s.uniform3fv(this.addr,n)}function I1(s,e){const n=ea(e,this.size,4);s.uniform4fv(this.addr,n)}function U1(s,e){const n=ea(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function F1(s,e){const n=ea(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function k1(s,e){const n=ea(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function j1(s,e){s.uniform1iv(this.addr,e)}function O1(s,e){s.uniform2iv(this.addr,e)}function B1(s,e){s.uniform3iv(this.addr,e)}function z1(s,e){s.uniform4iv(this.addr,e)}function V1(s,e){s.uniform1uiv(this.addr,e)}function H1(s,e){s.uniform2uiv(this.addr,e)}function G1(s,e){s.uniform3uiv(this.addr,e)}function W1(s,e){s.uniform4uiv(this.addr,e)}function X1(s,e,n){const r=this.cache,l=e.length,u=Vl(n,l);nn(r,u)||(s.uniform1iv(this.addr,u),rn(r,u));for(let d=0;d!==l;++d)n.setTexture2D(e[d]||Vx,u[d])}function q1(s,e,n){const r=this.cache,l=e.length,u=Vl(n,l);nn(r,u)||(s.uniform1iv(this.addr,u),rn(r,u));for(let d=0;d!==l;++d)n.setTexture3D(e[d]||Gx,u[d])}function $1(s,e,n){const r=this.cache,l=e.length,u=Vl(n,l);nn(r,u)||(s.uniform1iv(this.addr,u),rn(r,u));for(let d=0;d!==l;++d)n.setTextureCube(e[d]||Wx,u[d])}function Y1(s,e,n){const r=this.cache,l=e.length,u=Vl(n,l);nn(r,u)||(s.uniform1iv(this.addr,u),rn(r,u));for(let d=0;d!==l;++d)n.setTexture2DArray(e[d]||Hx,u[d])}function K1(s){switch(s){case 5126:return P1;case 35664:return D1;case 35665:return L1;case 35666:return I1;case 35674:return U1;case 35675:return F1;case 35676:return k1;case 5124:case 35670:return j1;case 35667:case 35671:return O1;case 35668:case 35672:return B1;case 35669:case 35673:return z1;case 5125:return V1;case 36294:return H1;case 36295:return G1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return Y1}}class Z1{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.setValue=R1(n.type)}}class Q1{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=K1(n.type)}}class J1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,r){const l=this.seq;for(let u=0,d=l.length;u!==d;++u){const f=l[u];f.setValue(e,n[f.id],r)}}}const ed=/(\w+)(\])?(\[|\.)?/g;function Pm(s,e){s.seq.push(e),s.map[e.id]=e}function eM(s,e,n){const r=s.name,l=r.length;for(ed.lastIndex=0;;){const u=ed.exec(r),d=ed.lastIndex;let f=u[1];const p=u[2]==="]",g=u[3];if(p&&(f=f|0),g===void 0||g==="["&&d+2===l){Pm(n,g===void 0?new Z1(f,s,e):new Q1(f,s,e));break}else{let _=n.map[f];_===void 0&&(_=new J1(f),Pm(n,_)),n=_}}}class Dl{constructor(e,n){this.seq=[],this.map={};const r=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const u=e.getActiveUniform(n,l),d=e.getUniformLocation(n,u.name);eM(u,d,this)}}setValue(e,n,r,l){const u=this.map[n];u!==void 0&&u.setValue(e,r,l)}setOptional(e,n,r){const l=n[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,n,r,l){for(let u=0,d=n.length;u!==d;++u){const f=n[u],p=r[f.id];p.needsUpdate!==!1&&f.setValue(e,p.value,l)}}static seqWithValue(e,n){const r=[];for(let l=0,u=e.length;l!==u;++l){const d=e[l];d.id in n&&r.push(d)}return r}}function Dm(s,e,n){const r=s.createShader(e);return s.shaderSource(r,n),s.compileShader(r),r}const tM=37297;let nM=0;function iM(s,e){const n=s.split(`
`),r=[],l=Math.max(e-6,0),u=Math.min(e+6,n.length);for(let d=l;d<u;d++){const f=d+1;r.push(`${f===e?">":" "} ${f}: ${n[d]}`)}return r.join(`
`)}const Lm=new pt;function rM(s){bt._getMatrix(Lm,bt.workingColorSpace,s);const e=`mat3( ${Lm.elements.map(n=>n.toFixed(4))} )`;switch(bt.getTransfer(s)){case Ol:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Im(s,e,n){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=s.getShaderInfoLog(e).trim();if(r&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const d=parseInt(u[1]);return n.toUpperCase()+`

`+l+`

`+iM(s.getShaderSource(e),d)}else return l}function sM(s,e){const n=rM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function aM(s,e){let n;switch(e){case Ev:n="Linear";break;case wv:n="Reinhard";break;case bv:n="Cineon";break;case Tv:n="ACESFilmic";break;case Av:n="AgX";break;case Cv:n="Neutral";break;case Nv:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const El=new ne;function oM(){bt.getLuminanceCoefficients(El);const s=El.x.toFixed(4),e=El.y.toFixed(4),n=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function cM(s){const e=[];for(const n in s){const r=s[n];r!==!1&&e.push("#define "+n+" "+r)}return e.join(`
`)}function uM(s,e){const n={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const u=s.getActiveAttrib(e,l),d=u.name;let f=1;u.type===s.FLOAT_MAT2&&(f=2),u.type===s.FLOAT_MAT3&&(f=3),u.type===s.FLOAT_MAT4&&(f=4),n[d]={type:u.type,location:s.getAttribLocation(e,d),locationSize:f}}return n}function za(s){return s!==""}function Um(s,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xd(s){return s.replace(dM,fM)}const hM=new Map;function fM(s,e){let n=mt[e];if(n===void 0){const r=hM.get(e);if(r!==void 0)n=mt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Xd(n)}const pM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function km(s){return s.replace(pM,mM)}function mM(s,e,n,r){let l="";for(let u=parseInt(e);u<parseInt(n);u++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function jm(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function xM(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===px?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===nv?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Hi&&(e="SHADOWMAP_TYPE_VSM"),e}function gM(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Xs:case qs:e="ENVMAP_TYPE_CUBE";break;case jl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vM(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case qs:e="ENVMAP_MODE_REFRACTION";break}return e}function _M(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case mx:e="ENVMAP_BLENDING_MULTIPLY";break;case Sv:e="ENVMAP_BLENDING_MIX";break;case Mv:e="ENVMAP_BLENDING_ADD";break}return e}function yM(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:r,maxMip:n}}function SM(s,e,n,r){const l=s.getContext(),u=n.defines;let d=n.vertexShader,f=n.fragmentShader;const p=xM(n),g=gM(n),y=vM(n),_=_M(n),v=yM(n),M=lM(n),b=cM(u),w=l.createProgram();let S,m,U=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(za).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(za).join(`
`),m.length>0&&(m+=`
`)):(S=[jm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+y:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),m=[jm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.envMap?"#define "+y:"",n.envMap?"#define "+_:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==br?"#define TONE_MAPPING":"",n.toneMapping!==br?mt.tonemapping_pars_fragment:"",n.toneMapping!==br?aM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,sM("linearToOutputTexel",n.outputColorSpace),oM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(za).join(`
`)),d=Xd(d),d=Um(d,n),d=Fm(d,n),f=Xd(f),f=Um(f,n),f=Fm(f,n),d=km(d),f=km(f),n.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",n.glslVersion===Zp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Zp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const L=U+S+d,C=U+m+f,Q=Dm(l,l.VERTEX_SHADER,L),B=Dm(l,l.FRAGMENT_SHADER,C);l.attachShader(w,Q),l.attachShader(w,B),n.index0AttributeName!==void 0?l.bindAttribLocation(w,0,n.index0AttributeName):n.morphTargets===!0&&l.bindAttribLocation(w,0,"position"),l.linkProgram(w);function O(I){if(s.debug.checkShaderErrors){const re=l.getProgramInfoLog(w).trim(),ee=l.getShaderInfoLog(Q).trim(),ue=l.getShaderInfoLog(B).trim();let pe=!0,G=!0;if(l.getProgramParameter(w,l.LINK_STATUS)===!1)if(pe=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(l,w,Q,B);else{const he=Im(l,Q,"vertex"),F=Im(l,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(w,l.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+re+`
`+he+`
`+F)}else re!==""?console.warn("THREE.WebGLProgram: Program Info Log:",re):(ee===""||ue==="")&&(G=!1);G&&(I.diagnostics={runnable:pe,programLog:re,vertexShader:{log:ee,prefix:S},fragmentShader:{log:ue,prefix:m}})}l.deleteShader(Q),l.deleteShader(B),V=new Dl(l,w),P=uM(l,w)}let V;this.getUniforms=function(){return V===void 0&&O(this),V};let P;this.getAttributes=function(){return P===void 0&&O(this),P};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=l.getProgramParameter(w,tM)),A},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(w),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=nM++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=Q,this.fragmentShader=B,this}let MM=0;class EM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(n),u=this._getShaderStage(r),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(u)===!1&&(d.add(u),u.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const r of n)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let r=n.get(e);return r===void 0&&(r=new Set,n.set(e,r)),r}_getShaderStage(e){const n=this.shaderCache;let r=n.get(e);return r===void 0&&(r=new wM(e),n.set(e,r)),r}}class wM{constructor(e){this.id=MM++,this.code=e,this.usedTimes=0}}function bM(s,e,n,r,l,u,d){const f=new sh,p=new EM,g=new Set,y=[],_=l.logarithmicDepthBuffer,v=l.vertexTextures;let M=l.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(P){return g.add(P),P===0?"uv":`uv${P}`}function S(P,A,I,re,ee){const ue=re.fog,pe=ee.geometry,G=P.isMeshStandardMaterial?re.environment:null,he=(P.isMeshStandardMaterial?n:e).get(P.envMap||G),F=he&&he.mapping===jl?he.image.height:null,ce=b[P.type];P.precision!==null&&(M=l.getMaxPrecision(P.precision),M!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",M,"instead."));const te=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,j=te!==void 0?te.length:0;let ie=0;pe.morphAttributes.position!==void 0&&(ie=1),pe.morphAttributes.normal!==void 0&&(ie=2),pe.morphAttributes.color!==void 0&&(ie=3);let Re,K,ge,Ee;if(ce){const it=bi[ce];Re=it.vertexShader,K=it.fragmentShader}else Re=P.vertexShader,K=P.fragmentShader,p.update(P),ge=p.getVertexShaderID(P),Ee=p.getFragmentShaderID(P);const _e=s.getRenderTarget(),Pe=s.state.buffers.depth.getReversed(),Le=ee.isInstancedMesh===!0,Ke=ee.isBatchedMesh===!0,Tt=!!P.map,dt=!!P.matcap,Nt=!!he,X=!!P.aoMap,$t=!!P.lightMap,ct=!!P.bumpMap,lt=!!P.normalMap,Ze=!!P.displacementMap,St=!!P.emissiveMap,Ge=!!P.metalnessMap,D=!!P.roughnessMap,T=P.anisotropy>0,R=P.clearcoat>0,de=P.dispersion>0,xe=P.iridescence>0,me=P.sheen>0,ze=P.transmission>0,De=T&&!!P.anisotropyMap,Ue=R&&!!P.clearcoatMap,at=R&&!!P.clearcoatNormalMap,be=R&&!!P.clearcoatRoughnessMap,ke=xe&&!!P.iridescenceMap,Qe=xe&&!!P.iridescenceThicknessMap,tt=me&&!!P.sheenColorMap,je=me&&!!P.sheenRoughnessMap,ht=!!P.specularMap,nt=!!P.specularColorMap,Mt=!!P.specularIntensityMap,W=ze&&!!P.transmissionMap,fe=ze&&!!P.thicknessMap,Y=!!P.gradientMap,se=!!P.alphaMap,ve=P.alphaTest>0,Ne=!!P.alphaHash,We=!!P.extensions;let ut=br;P.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(ut=s.toneMapping);const Et={shaderID:ce,shaderType:P.type,shaderName:P.name,vertexShader:Re,fragmentShader:K,defines:P.defines,customVertexShaderID:ge,customFragmentShaderID:Ee,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:M,batching:Ke,batchingColor:Ke&&ee._colorsTexture!==null,instancing:Le,instancingColor:Le&&ee.instanceColor!==null,instancingMorph:Le&&ee.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:_e===null?s.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Zs,alphaToCoverage:!!P.alphaToCoverage,map:Tt,matcap:dt,envMap:Nt,envMapMode:Nt&&he.mapping,envMapCubeUVHeight:F,aoMap:X,lightMap:$t,bumpMap:ct,normalMap:lt,displacementMap:v&&Ze,emissiveMap:St,normalMapObjectSpace:lt&&P.normalMapType===Lv,normalMapTangentSpace:lt&&P.normalMapType===Nx,metalnessMap:Ge,roughnessMap:D,anisotropy:T,anisotropyMap:De,clearcoat:R,clearcoatMap:Ue,clearcoatNormalMap:at,clearcoatRoughnessMap:be,dispersion:de,iridescence:xe,iridescenceMap:ke,iridescenceThicknessMap:Qe,sheen:me,sheenColorMap:tt,sheenRoughnessMap:je,specularMap:ht,specularColorMap:nt,specularIntensityMap:Mt,transmission:ze,transmissionMap:W,thicknessMap:fe,gradientMap:Y,opaque:P.transparent===!1&&P.blending===zs&&P.alphaToCoverage===!1,alphaMap:se,alphaTest:ve,alphaHash:Ne,combine:P.combine,mapUv:Tt&&w(P.map.channel),aoMapUv:X&&w(P.aoMap.channel),lightMapUv:$t&&w(P.lightMap.channel),bumpMapUv:ct&&w(P.bumpMap.channel),normalMapUv:lt&&w(P.normalMap.channel),displacementMapUv:Ze&&w(P.displacementMap.channel),emissiveMapUv:St&&w(P.emissiveMap.channel),metalnessMapUv:Ge&&w(P.metalnessMap.channel),roughnessMapUv:D&&w(P.roughnessMap.channel),anisotropyMapUv:De&&w(P.anisotropyMap.channel),clearcoatMapUv:Ue&&w(P.clearcoatMap.channel),clearcoatNormalMapUv:at&&w(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&w(P.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&w(P.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&w(P.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&w(P.sheenColorMap.channel),sheenRoughnessMapUv:je&&w(P.sheenRoughnessMap.channel),specularMapUv:ht&&w(P.specularMap.channel),specularColorMapUv:nt&&w(P.specularColorMap.channel),specularIntensityMapUv:Mt&&w(P.specularIntensityMap.channel),transmissionMapUv:W&&w(P.transmissionMap.channel),thicknessMapUv:fe&&w(P.thicknessMap.channel),alphaMapUv:se&&w(P.alphaMap.channel),vertexTangents:!!pe.attributes.tangent&&(lt||T),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,pointsUvs:ee.isPoints===!0&&!!pe.attributes.uv&&(Tt||se),fog:!!ue,useFog:P.fog===!0,fogExp2:!!ue&&ue.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:Pe,skinning:ee.isSkinnedMesh===!0,morphTargets:pe.morphAttributes.position!==void 0,morphNormals:pe.morphAttributes.normal!==void 0,morphColors:pe.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ie,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:P.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ut,decodeVideoTexture:Tt&&P.map.isVideoTexture===!0&&bt.getTransfer(P.map.colorSpace)===Ut,decodeVideoTextureEmissive:St&&P.emissiveMap.isVideoTexture===!0&&bt.getTransfer(P.emissiveMap.colorSpace)===Ut,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===Gi,flipSided:P.side===In,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:We&&P.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&P.extensions.multiDraw===!0||Ke)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Et.vertexUv1s=g.has(1),Et.vertexUv2s=g.has(2),Et.vertexUv3s=g.has(3),g.clear(),Et}function m(P){const A=[];if(P.shaderID?A.push(P.shaderID):(A.push(P.customVertexShaderID),A.push(P.customFragmentShaderID)),P.defines!==void 0)for(const I in P.defines)A.push(I),A.push(P.defines[I]);return P.isRawShaderMaterial===!1&&(U(A,P),L(A,P),A.push(s.outputColorSpace)),A.push(P.customProgramCacheKey),A.join()}function U(P,A){P.push(A.precision),P.push(A.outputColorSpace),P.push(A.envMapMode),P.push(A.envMapCubeUVHeight),P.push(A.mapUv),P.push(A.alphaMapUv),P.push(A.lightMapUv),P.push(A.aoMapUv),P.push(A.bumpMapUv),P.push(A.normalMapUv),P.push(A.displacementMapUv),P.push(A.emissiveMapUv),P.push(A.metalnessMapUv),P.push(A.roughnessMapUv),P.push(A.anisotropyMapUv),P.push(A.clearcoatMapUv),P.push(A.clearcoatNormalMapUv),P.push(A.clearcoatRoughnessMapUv),P.push(A.iridescenceMapUv),P.push(A.iridescenceThicknessMapUv),P.push(A.sheenColorMapUv),P.push(A.sheenRoughnessMapUv),P.push(A.specularMapUv),P.push(A.specularColorMapUv),P.push(A.specularIntensityMapUv),P.push(A.transmissionMapUv),P.push(A.thicknessMapUv),P.push(A.combine),P.push(A.fogExp2),P.push(A.sizeAttenuation),P.push(A.morphTargetsCount),P.push(A.morphAttributeCount),P.push(A.numDirLights),P.push(A.numPointLights),P.push(A.numSpotLights),P.push(A.numSpotLightMaps),P.push(A.numHemiLights),P.push(A.numRectAreaLights),P.push(A.numDirLightShadows),P.push(A.numPointLightShadows),P.push(A.numSpotLightShadows),P.push(A.numSpotLightShadowsWithMaps),P.push(A.numLightProbes),P.push(A.shadowMapType),P.push(A.toneMapping),P.push(A.numClippingPlanes),P.push(A.numClipIntersection),P.push(A.depthPacking)}function L(P,A){f.disableAll(),A.supportsVertexTextures&&f.enable(0),A.instancing&&f.enable(1),A.instancingColor&&f.enable(2),A.instancingMorph&&f.enable(3),A.matcap&&f.enable(4),A.envMap&&f.enable(5),A.normalMapObjectSpace&&f.enable(6),A.normalMapTangentSpace&&f.enable(7),A.clearcoat&&f.enable(8),A.iridescence&&f.enable(9),A.alphaTest&&f.enable(10),A.vertexColors&&f.enable(11),A.vertexAlphas&&f.enable(12),A.vertexUv1s&&f.enable(13),A.vertexUv2s&&f.enable(14),A.vertexUv3s&&f.enable(15),A.vertexTangents&&f.enable(16),A.anisotropy&&f.enable(17),A.alphaHash&&f.enable(18),A.batching&&f.enable(19),A.dispersion&&f.enable(20),A.batchingColor&&f.enable(21),P.push(f.mask),f.disableAll(),A.fog&&f.enable(0),A.useFog&&f.enable(1),A.flatShading&&f.enable(2),A.logarithmicDepthBuffer&&f.enable(3),A.reverseDepthBuffer&&f.enable(4),A.skinning&&f.enable(5),A.morphTargets&&f.enable(6),A.morphNormals&&f.enable(7),A.morphColors&&f.enable(8),A.premultipliedAlpha&&f.enable(9),A.shadowMapEnabled&&f.enable(10),A.doubleSided&&f.enable(11),A.flipSided&&f.enable(12),A.useDepthPacking&&f.enable(13),A.dithering&&f.enable(14),A.transmission&&f.enable(15),A.sheen&&f.enable(16),A.opaque&&f.enable(17),A.pointsUvs&&f.enable(18),A.decodeVideoTexture&&f.enable(19),A.decodeVideoTextureEmissive&&f.enable(20),A.alphaToCoverage&&f.enable(21),P.push(f.mask)}function C(P){const A=b[P.type];let I;if(A){const re=bi[A];I=l_.clone(re.uniforms)}else I=P.uniforms;return I}function Q(P,A){let I;for(let re=0,ee=y.length;re<ee;re++){const ue=y[re];if(ue.cacheKey===A){I=ue,++I.usedTimes;break}}return I===void 0&&(I=new SM(s,A,P,u),y.push(I)),I}function B(P){if(--P.usedTimes===0){const A=y.indexOf(P);y[A]=y[y.length-1],y.pop(),P.destroy()}}function O(P){p.remove(P)}function V(){p.dispose()}return{getParameters:S,getProgramCacheKey:m,getUniforms:C,acquireProgram:Q,releaseProgram:B,releaseShaderCache:O,programs:y,dispose:V}}function TM(){let s=new WeakMap;function e(d){return s.has(d)}function n(d){let f=s.get(d);return f===void 0&&(f={},s.set(d,f)),f}function r(d){s.delete(d)}function l(d,f,p){s.get(d)[f]=p}function u(){s=new WeakMap}return{has:e,get:n,remove:r,update:l,dispose:u}}function NM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Om(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Bm(){const s=[];let e=0;const n=[],r=[],l=[];function u(){e=0,n.length=0,r.length=0,l.length=0}function d(_,v,M,b,w,S){let m=s[e];return m===void 0?(m={id:_.id,object:_,geometry:v,material:M,groupOrder:b,renderOrder:_.renderOrder,z:w,group:S},s[e]=m):(m.id=_.id,m.object=_,m.geometry=v,m.material=M,m.groupOrder=b,m.renderOrder=_.renderOrder,m.z=w,m.group=S),e++,m}function f(_,v,M,b,w,S){const m=d(_,v,M,b,w,S);M.transmission>0?r.push(m):M.transparent===!0?l.push(m):n.push(m)}function p(_,v,M,b,w,S){const m=d(_,v,M,b,w,S);M.transmission>0?r.unshift(m):M.transparent===!0?l.unshift(m):n.unshift(m)}function g(_,v){n.length>1&&n.sort(_||NM),r.length>1&&r.sort(v||Om),l.length>1&&l.sort(v||Om)}function y(){for(let _=e,v=s.length;_<v;_++){const M=s[_];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:n,transmissive:r,transparent:l,init:u,push:f,unshift:p,finish:y,sort:g}}function AM(){let s=new WeakMap;function e(r,l){const u=s.get(r);let d;return u===void 0?(d=new Bm,s.set(r,[d])):l>=u.length?(d=new Bm,u.push(d)):d=u[l],d}function n(){s=new WeakMap}return{get:e,dispose:n}}function CM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new ne,color:new gt};break;case"SpotLight":n={position:new ne,direction:new ne,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new ne,color:new gt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new ne,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":n={color:new gt,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return s[e.id]=n,n}}}function RM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=n,n}}}let PM=0;function DM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function LM(s){const e=new CM,n=RM(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new ne);const l=new ne,u=new Vt,d=new Vt;function f(g){let y=0,_=0,v=0;for(let P=0;P<9;P++)r.probe[P].set(0,0,0);let M=0,b=0,w=0,S=0,m=0,U=0,L=0,C=0,Q=0,B=0,O=0;g.sort(DM);for(let P=0,A=g.length;P<A;P++){const I=g[P],re=I.color,ee=I.intensity,ue=I.distance,pe=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)y+=re.r*ee,_+=re.g*ee,v+=re.b*ee;else if(I.isLightProbe){for(let G=0;G<9;G++)r.probe[G].addScaledVector(I.sh.coefficients[G],ee);O++}else if(I.isDirectionalLight){const G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const he=I.shadow,F=n.get(I);F.shadowIntensity=he.intensity,F.shadowBias=he.bias,F.shadowNormalBias=he.normalBias,F.shadowRadius=he.radius,F.shadowMapSize=he.mapSize,r.directionalShadow[M]=F,r.directionalShadowMap[M]=pe,r.directionalShadowMatrix[M]=I.shadow.matrix,U++}r.directional[M]=G,M++}else if(I.isSpotLight){const G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(re).multiplyScalar(ee),G.distance=ue,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,r.spot[w]=G;const he=I.shadow;if(I.map&&(r.spotLightMap[Q]=I.map,Q++,he.updateMatrices(I),I.castShadow&&B++),r.spotLightMatrix[w]=he.matrix,I.castShadow){const F=n.get(I);F.shadowIntensity=he.intensity,F.shadowBias=he.bias,F.shadowNormalBias=he.normalBias,F.shadowRadius=he.radius,F.shadowMapSize=he.mapSize,r.spotShadow[w]=F,r.spotShadowMap[w]=pe,C++}w++}else if(I.isRectAreaLight){const G=e.get(I);G.color.copy(re).multiplyScalar(ee),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),r.rectArea[S]=G,S++}else if(I.isPointLight){const G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){const he=I.shadow,F=n.get(I);F.shadowIntensity=he.intensity,F.shadowBias=he.bias,F.shadowNormalBias=he.normalBias,F.shadowRadius=he.radius,F.shadowMapSize=he.mapSize,F.shadowCameraNear=he.camera.near,F.shadowCameraFar=he.camera.far,r.pointShadow[b]=F,r.pointShadowMap[b]=pe,r.pointShadowMatrix[b]=I.shadow.matrix,L++}r.point[b]=G,b++}else if(I.isHemisphereLight){const G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(ee),G.groundColor.copy(I.groundColor).multiplyScalar(ee),r.hemi[m]=G,m++}}S>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ie.LTC_FLOAT_1,r.rectAreaLTC2=Ie.LTC_FLOAT_2):(r.rectAreaLTC1=Ie.LTC_HALF_1,r.rectAreaLTC2=Ie.LTC_HALF_2)),r.ambient[0]=y,r.ambient[1]=_,r.ambient[2]=v;const V=r.hash;(V.directionalLength!==M||V.pointLength!==b||V.spotLength!==w||V.rectAreaLength!==S||V.hemiLength!==m||V.numDirectionalShadows!==U||V.numPointShadows!==L||V.numSpotShadows!==C||V.numSpotMaps!==Q||V.numLightProbes!==O)&&(r.directional.length=M,r.spot.length=w,r.rectArea.length=S,r.point.length=b,r.hemi.length=m,r.directionalShadow.length=U,r.directionalShadowMap.length=U,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=U,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=C+Q-B,r.spotLightMap.length=Q,r.numSpotLightShadowsWithMaps=B,r.numLightProbes=O,V.directionalLength=M,V.pointLength=b,V.spotLength=w,V.rectAreaLength=S,V.hemiLength=m,V.numDirectionalShadows=U,V.numPointShadows=L,V.numSpotShadows=C,V.numSpotMaps=Q,V.numLightProbes=O,r.version=PM++)}function p(g,y){let _=0,v=0,M=0,b=0,w=0;const S=y.matrixWorldInverse;for(let m=0,U=g.length;m<U;m++){const L=g[m];if(L.isDirectionalLight){const C=r.directional[_];C.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(S),_++}else if(L.isSpotLight){const C=r.spot[M];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(S),C.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(S),M++}else if(L.isRectAreaLight){const C=r.rectArea[b];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(S),d.identity(),u.copy(L.matrixWorld),u.premultiply(S),d.extractRotation(u),C.halfWidth.set(L.width*.5,0,0),C.halfHeight.set(0,L.height*.5,0),C.halfWidth.applyMatrix4(d),C.halfHeight.applyMatrix4(d),b++}else if(L.isPointLight){const C=r.point[v];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(S),v++}else if(L.isHemisphereLight){const C=r.hemi[w];C.direction.setFromMatrixPosition(L.matrixWorld),C.direction.transformDirection(S),w++}}}return{setup:f,setupView:p,state:r}}function zm(s){const e=new LM(s),n=[],r=[];function l(y){g.camera=y,n.length=0,r.length=0}function u(y){n.push(y)}function d(y){r.push(y)}function f(){e.setup(n)}function p(y){e.setupView(n,y)}const g={lightsArray:n,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:f,setupLightsView:p,pushLight:u,pushShadow:d}}function IM(s){let e=new WeakMap;function n(l,u=0){const d=e.get(l);let f;return d===void 0?(f=new zm(s),e.set(l,[f])):u>=d.length?(f=new zm(s),d.push(f)):f=d[u],f}function r(){e=new WeakMap}return{get:n,dispose:r}}class UM extends Js{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Pv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class FM extends Js{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const kM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jM=`uniform sampler2D shadow_pass;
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
}`;function OM(s,e,n){let r=new ah;const l=new Pt,u=new Pt,d=new qt,f=new UM({depthPacking:Dv}),p=new FM,g={},y=n.maxTextureSize,_={[Tr]:In,[In]:Tr,[Gi]:Gi},v=new Nr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:kM,fragmentShader:jM}),M=v.clone();M.defines.HORIZONTAL_PASS=1;const b=new vi;b.setAttribute("position",new Ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new xi(b,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=px;let m=this.type;this.render=function(B,O,V){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||B.length===0)return;const P=s.getRenderTarget(),A=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),re=s.state;re.setBlending(wr),re.buffers.color.setClear(1,1,1,1),re.buffers.depth.setTest(!0),re.setScissorTest(!1);const ee=m!==Hi&&this.type===Hi,ue=m===Hi&&this.type!==Hi;for(let pe=0,G=B.length;pe<G;pe++){const he=B[pe],F=he.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;l.copy(F.mapSize);const ce=F.getFrameExtents();if(l.multiply(ce),u.copy(F.mapSize),(l.x>y||l.y>y)&&(l.x>y&&(u.x=Math.floor(y/ce.x),l.x=u.x*ce.x,F.mapSize.x=u.x),l.y>y&&(u.y=Math.floor(y/ce.y),l.y=u.y*ce.y,F.mapSize.y=u.y)),F.map===null||ee===!0||ue===!0){const j=this.type!==Hi?{minFilter:gi,magFilter:gi}:{};F.map!==null&&F.map.dispose(),F.map=new ts(l.x,l.y,j),F.map.texture.name=he.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();const te=F.getViewportCount();for(let j=0;j<te;j++){const ie=F.getViewport(j);d.set(u.x*ie.x,u.y*ie.y,u.x*ie.z,u.y*ie.w),re.viewport(d),F.updateMatrices(he,j),r=F.getFrustum(),C(O,V,F.camera,he,this.type)}F.isPointLightShadow!==!0&&this.type===Hi&&U(F,V),F.needsUpdate=!1}m=this.type,S.needsUpdate=!1,s.setRenderTarget(P,A,I)};function U(B,O){const V=e.update(w);v.defines.VSM_SAMPLES!==B.blurSamples&&(v.defines.VSM_SAMPLES=B.blurSamples,M.defines.VSM_SAMPLES=B.blurSamples,v.needsUpdate=!0,M.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new ts(l.x,l.y)),v.uniforms.shadow_pass.value=B.map.texture,v.uniforms.resolution.value=B.mapSize,v.uniforms.radius.value=B.radius,s.setRenderTarget(B.mapPass),s.clear(),s.renderBufferDirect(O,null,V,v,w,null),M.uniforms.shadow_pass.value=B.mapPass.texture,M.uniforms.resolution.value=B.mapSize,M.uniforms.radius.value=B.radius,s.setRenderTarget(B.map),s.clear(),s.renderBufferDirect(O,null,V,M,w,null)}function L(B,O,V,P){let A=null;const I=V.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(I!==void 0)A=I;else if(A=V.isPointLight===!0?p:f,s.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const re=A.uuid,ee=O.uuid;let ue=g[re];ue===void 0&&(ue={},g[re]=ue);let pe=ue[ee];pe===void 0&&(pe=A.clone(),ue[ee]=pe,O.addEventListener("dispose",Q)),A=pe}if(A.visible=O.visible,A.wireframe=O.wireframe,P===Hi?A.side=O.shadowSide!==null?O.shadowSide:O.side:A.side=O.shadowSide!==null?O.shadowSide:_[O.side],A.alphaMap=O.alphaMap,A.alphaTest=O.alphaTest,A.map=O.map,A.clipShadows=O.clipShadows,A.clippingPlanes=O.clippingPlanes,A.clipIntersection=O.clipIntersection,A.displacementMap=O.displacementMap,A.displacementScale=O.displacementScale,A.displacementBias=O.displacementBias,A.wireframeLinewidth=O.wireframeLinewidth,A.linewidth=O.linewidth,V.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const re=s.properties.get(A);re.light=V}return A}function C(B,O,V,P,A){if(B.visible===!1)return;if(B.layers.test(O.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&A===Hi)&&(!B.frustumCulled||r.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,B.matrixWorld);const ee=e.update(B),ue=B.material;if(Array.isArray(ue)){const pe=ee.groups;for(let G=0,he=pe.length;G<he;G++){const F=pe[G],ce=ue[F.materialIndex];if(ce&&ce.visible){const te=L(B,ce,P,A);B.onBeforeShadow(s,B,O,V,ee,te,F),s.renderBufferDirect(V,null,ee,te,B,F),B.onAfterShadow(s,B,O,V,ee,te,F)}}}else if(ue.visible){const pe=L(B,ue,P,A);B.onBeforeShadow(s,B,O,V,ee,pe,null),s.renderBufferDirect(V,null,ee,pe,B,null),B.onAfterShadow(s,B,O,V,ee,pe,null)}}const re=B.children;for(let ee=0,ue=re.length;ee<ue;ee++)C(re[ee],O,V,P,A)}function Q(B){B.target.removeEventListener("dispose",Q);for(const V in g){const P=g[V],A=B.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}const BM={[ld]:cd,[ud]:fd,[dd]:pd,[Ws]:hd,[cd]:ld,[fd]:ud,[pd]:dd,[hd]:Ws};function zM(s,e){function n(){let W=!1;const fe=new qt;let Y=null;const se=new qt(0,0,0,0);return{setMask:function(ve){Y!==ve&&!W&&(s.colorMask(ve,ve,ve,ve),Y=ve)},setLocked:function(ve){W=ve},setClear:function(ve,Ne,We,ut,Et){Et===!0&&(ve*=ut,Ne*=ut,We*=ut),fe.set(ve,Ne,We,ut),se.equals(fe)===!1&&(s.clearColor(ve,Ne,We,ut),se.copy(fe))},reset:function(){W=!1,Y=null,se.set(-1,0,0,0)}}}function r(){let W=!1,fe=!1,Y=null,se=null,ve=null;return{setReversed:function(Ne){if(fe!==Ne){const We=e.get("EXT_clip_control");fe?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);const ut=ve;ve=null,this.setClear(ut)}fe=Ne},getReversed:function(){return fe},setTest:function(Ne){Ne?_e(s.DEPTH_TEST):Pe(s.DEPTH_TEST)},setMask:function(Ne){Y!==Ne&&!W&&(s.depthMask(Ne),Y=Ne)},setFunc:function(Ne){if(fe&&(Ne=BM[Ne]),se!==Ne){switch(Ne){case ld:s.depthFunc(s.NEVER);break;case cd:s.depthFunc(s.ALWAYS);break;case ud:s.depthFunc(s.LESS);break;case Ws:s.depthFunc(s.LEQUAL);break;case dd:s.depthFunc(s.EQUAL);break;case hd:s.depthFunc(s.GEQUAL);break;case fd:s.depthFunc(s.GREATER);break;case pd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}se=Ne}},setLocked:function(Ne){W=Ne},setClear:function(Ne){ve!==Ne&&(fe&&(Ne=1-Ne),s.clearDepth(Ne),ve=Ne)},reset:function(){W=!1,Y=null,se=null,ve=null,fe=!1}}}function l(){let W=!1,fe=null,Y=null,se=null,ve=null,Ne=null,We=null,ut=null,Et=null;return{setTest:function(it){W||(it?_e(s.STENCIL_TEST):Pe(s.STENCIL_TEST))},setMask:function(it){fe!==it&&!W&&(s.stencilMask(it),fe=it)},setFunc:function(it,Bt,Wt){(Y!==it||se!==Bt||ve!==Wt)&&(s.stencilFunc(it,Bt,Wt),Y=it,se=Bt,ve=Wt)},setOp:function(it,Bt,Wt){(Ne!==it||We!==Bt||ut!==Wt)&&(s.stencilOp(it,Bt,Wt),Ne=it,We=Bt,ut=Wt)},setLocked:function(it){W=it},setClear:function(it){Et!==it&&(s.clearStencil(it),Et=it)},reset:function(){W=!1,fe=null,Y=null,se=null,ve=null,Ne=null,We=null,ut=null,Et=null}}}const u=new n,d=new r,f=new l,p=new WeakMap,g=new WeakMap;let y={},_={},v=new WeakMap,M=[],b=null,w=!1,S=null,m=null,U=null,L=null,C=null,Q=null,B=null,O=new gt(0,0,0),V=0,P=!1,A=null,I=null,re=null,ee=null,ue=null;const pe=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,he=0;const F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(F)[1]),G=he>=1):F.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),G=he>=2);let ce=null,te={};const j=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),Re=new qt().fromArray(j),K=new qt().fromArray(ie);function ge(W,fe,Y,se){const ve=new Uint8Array(4),Ne=s.createTexture();s.bindTexture(W,Ne),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let We=0;We<Y;We++)W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?s.texImage3D(fe,0,s.RGBA,1,1,se,0,s.RGBA,s.UNSIGNED_BYTE,ve):s.texImage2D(fe+We,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ve);return Ne}const Ee={};Ee[s.TEXTURE_2D]=ge(s.TEXTURE_2D,s.TEXTURE_2D,1),Ee[s.TEXTURE_CUBE_MAP]=ge(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[s.TEXTURE_2D_ARRAY]=ge(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ee[s.TEXTURE_3D]=ge(s.TEXTURE_3D,s.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),f.setClear(0),_e(s.DEPTH_TEST),d.setFunc(Ws),ct(!1),lt(Wp),_e(s.CULL_FACE),X(wr);function _e(W){y[W]!==!0&&(s.enable(W),y[W]=!0)}function Pe(W){y[W]!==!1&&(s.disable(W),y[W]=!1)}function Le(W,fe){return _[W]!==fe?(s.bindFramebuffer(W,fe),_[W]=fe,W===s.DRAW_FRAMEBUFFER&&(_[s.FRAMEBUFFER]=fe),W===s.FRAMEBUFFER&&(_[s.DRAW_FRAMEBUFFER]=fe),!0):!1}function Ke(W,fe){let Y=M,se=!1;if(W){Y=v.get(fe),Y===void 0&&(Y=[],v.set(fe,Y));const ve=W.textures;if(Y.length!==ve.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let Ne=0,We=ve.length;Ne<We;Ne++)Y[Ne]=s.COLOR_ATTACHMENT0+Ne;Y.length=ve.length,se=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,se=!0);se&&s.drawBuffers(Y)}function Tt(W){return b!==W?(s.useProgram(W),b=W,!0):!1}const dt={[Kr]:s.FUNC_ADD,[rv]:s.FUNC_SUBTRACT,[sv]:s.FUNC_REVERSE_SUBTRACT};dt[av]=s.MIN,dt[ov]=s.MAX;const Nt={[lv]:s.ZERO,[cv]:s.ONE,[uv]:s.SRC_COLOR,[ad]:s.SRC_ALPHA,[xv]:s.SRC_ALPHA_SATURATE,[pv]:s.DST_COLOR,[hv]:s.DST_ALPHA,[dv]:s.ONE_MINUS_SRC_COLOR,[od]:s.ONE_MINUS_SRC_ALPHA,[mv]:s.ONE_MINUS_DST_COLOR,[fv]:s.ONE_MINUS_DST_ALPHA,[gv]:s.CONSTANT_COLOR,[vv]:s.ONE_MINUS_CONSTANT_COLOR,[_v]:s.CONSTANT_ALPHA,[yv]:s.ONE_MINUS_CONSTANT_ALPHA};function X(W,fe,Y,se,ve,Ne,We,ut,Et,it){if(W===wr){w===!0&&(Pe(s.BLEND),w=!1);return}if(w===!1&&(_e(s.BLEND),w=!0),W!==iv){if(W!==S||it!==P){if((m!==Kr||C!==Kr)&&(s.blendEquation(s.FUNC_ADD),m=Kr,C=Kr),it)switch(W){case zs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xp:s.blendFunc(s.ONE,s.ONE);break;case qp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $p:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case zs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xp:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case qp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $p:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}U=null,L=null,Q=null,B=null,O.set(0,0,0),V=0,S=W,P=it}return}ve=ve||fe,Ne=Ne||Y,We=We||se,(fe!==m||ve!==C)&&(s.blendEquationSeparate(dt[fe],dt[ve]),m=fe,C=ve),(Y!==U||se!==L||Ne!==Q||We!==B)&&(s.blendFuncSeparate(Nt[Y],Nt[se],Nt[Ne],Nt[We]),U=Y,L=se,Q=Ne,B=We),(ut.equals(O)===!1||Et!==V)&&(s.blendColor(ut.r,ut.g,ut.b,Et),O.copy(ut),V=Et),S=W,P=!1}function $t(W,fe){W.side===Gi?Pe(s.CULL_FACE):_e(s.CULL_FACE);let Y=W.side===In;fe&&(Y=!Y),ct(Y),W.blending===zs&&W.transparent===!1?X(wr):X(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),d.setFunc(W.depthFunc),d.setTest(W.depthTest),d.setMask(W.depthWrite),u.setMask(W.colorWrite);const se=W.stencilWrite;f.setTest(se),se&&(f.setMask(W.stencilWriteMask),f.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),f.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),St(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):Pe(s.SAMPLE_ALPHA_TO_COVERAGE)}function ct(W){A!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),A=W)}function lt(W){W!==ev?(_e(s.CULL_FACE),W!==I&&(W===Wp?s.cullFace(s.BACK):W===tv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pe(s.CULL_FACE),I=W}function Ze(W){W!==re&&(G&&s.lineWidth(W),re=W)}function St(W,fe,Y){W?(_e(s.POLYGON_OFFSET_FILL),(ee!==fe||ue!==Y)&&(s.polygonOffset(fe,Y),ee=fe,ue=Y)):Pe(s.POLYGON_OFFSET_FILL)}function Ge(W){W?_e(s.SCISSOR_TEST):Pe(s.SCISSOR_TEST)}function D(W){W===void 0&&(W=s.TEXTURE0+pe-1),ce!==W&&(s.activeTexture(W),ce=W)}function T(W,fe,Y){Y===void 0&&(ce===null?Y=s.TEXTURE0+pe-1:Y=ce);let se=te[Y];se===void 0&&(se={type:void 0,texture:void 0},te[Y]=se),(se.type!==W||se.texture!==fe)&&(ce!==Y&&(s.activeTexture(Y),ce=Y),s.bindTexture(W,fe||Ee[W]),se.type=W,se.texture=fe)}function R(){const W=te[ce];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function de(){try{s.compressedTexImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function me(){try{s.texSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ze(){try{s.texSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function De(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ue(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{s.texStorage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function be(){try{s.texStorage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ke(){try{s.texImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Qe(){try{s.texImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function tt(W){Re.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),Re.copy(W))}function je(W){K.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),K.copy(W))}function ht(W,fe){let Y=g.get(fe);Y===void 0&&(Y=new WeakMap,g.set(fe,Y));let se=Y.get(W);se===void 0&&(se=s.getUniformBlockIndex(fe,W.name),Y.set(W,se))}function nt(W,fe){const se=g.get(fe).get(W);p.get(fe)!==se&&(s.uniformBlockBinding(fe,se,W.__bindingPointIndex),p.set(fe,se))}function Mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),d.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),y={},ce=null,te={},_={},v=new WeakMap,M=[],b=null,w=!1,S=null,m=null,U=null,L=null,C=null,Q=null,B=null,O=new gt(0,0,0),V=0,P=!1,A=null,I=null,re=null,ee=null,ue=null,Re.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),u.reset(),d.reset(),f.reset()}return{buffers:{color:u,depth:d,stencil:f},enable:_e,disable:Pe,bindFramebuffer:Le,drawBuffers:Ke,useProgram:Tt,setBlending:X,setMaterial:$t,setFlipSided:ct,setCullFace:lt,setLineWidth:Ze,setPolygonOffset:St,setScissorTest:Ge,activeTexture:D,bindTexture:T,unbindTexture:R,compressedTexImage2D:de,compressedTexImage3D:xe,texImage2D:ke,texImage3D:Qe,updateUBOMapping:ht,uniformBlockBinding:nt,texStorage2D:at,texStorage3D:be,texSubImage2D:me,texSubImage3D:ze,compressedTexSubImage2D:De,compressedTexSubImage3D:Ue,scissor:tt,viewport:je,reset:Mt}}function Vm(s,e,n,r){const l=VM(r);switch(n){case yx:return s*e;case Mx:return s*e;case Ex:return s*e*2;case wx:return s*e/l.components*l.byteLength;case th:return s*e/l.components*l.byteLength;case bx:return s*e*2/l.components*l.byteLength;case nh:return s*e*2/l.components*l.byteLength;case Sx:return s*e*3/l.components*l.byteLength;case mi:return s*e*4/l.components*l.byteLength;case ih:return s*e*4/l.components*l.byteLength;case Nl:case Al:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Cl:case Rl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yd:case Md:return Math.max(s,16)*Math.max(e,8)/4;case _d:case Sd:return Math.max(s,8)*Math.max(e,8)/2;case Ed:case wd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case bd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Td:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ad:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Cd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Rd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Pd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Dd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ld:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Id:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ud:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Fd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case kd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case jd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Od:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Pl:case Bd:case zd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Tx:case Vd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Hd:case Gd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function VM(s){switch(s){case Yi:case gx:return{byteLength:1,components:1};case Va:case vx:case Wa:return{byteLength:2,components:1};case Jd:case eh:return{byteLength:2,components:4};case es:case Qd:case Wi:return{byteLength:4,components:1};case _x:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function HM(s,e,n,r,l,u,d){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Pt,y=new WeakMap;let _;const v=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(D,T){return M?new OffscreenCanvas(D,T):Ul("canvas")}function w(D,T,R){let de=1;const xe=Ge(D);if((xe.width>R||xe.height>R)&&(de=R/Math.max(xe.width,xe.height)),de<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const me=Math.floor(de*xe.width),ze=Math.floor(de*xe.height);_===void 0&&(_=b(me,ze));const De=T?b(me,ze):_;return De.width=me,De.height=ze,De.getContext("2d").drawImage(D,0,0,me,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+me+"x"+ze+")."),De}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),D;return D}function S(D){return D.generateMipmaps}function m(D){s.generateMipmap(D)}function U(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function L(D,T,R,de,xe=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let me=T;if(T===s.RED&&(R===s.FLOAT&&(me=s.R32F),R===s.HALF_FLOAT&&(me=s.R16F),R===s.UNSIGNED_BYTE&&(me=s.R8)),T===s.RED_INTEGER&&(R===s.UNSIGNED_BYTE&&(me=s.R8UI),R===s.UNSIGNED_SHORT&&(me=s.R16UI),R===s.UNSIGNED_INT&&(me=s.R32UI),R===s.BYTE&&(me=s.R8I),R===s.SHORT&&(me=s.R16I),R===s.INT&&(me=s.R32I)),T===s.RG&&(R===s.FLOAT&&(me=s.RG32F),R===s.HALF_FLOAT&&(me=s.RG16F),R===s.UNSIGNED_BYTE&&(me=s.RG8)),T===s.RG_INTEGER&&(R===s.UNSIGNED_BYTE&&(me=s.RG8UI),R===s.UNSIGNED_SHORT&&(me=s.RG16UI),R===s.UNSIGNED_INT&&(me=s.RG32UI),R===s.BYTE&&(me=s.RG8I),R===s.SHORT&&(me=s.RG16I),R===s.INT&&(me=s.RG32I)),T===s.RGB_INTEGER&&(R===s.UNSIGNED_BYTE&&(me=s.RGB8UI),R===s.UNSIGNED_SHORT&&(me=s.RGB16UI),R===s.UNSIGNED_INT&&(me=s.RGB32UI),R===s.BYTE&&(me=s.RGB8I),R===s.SHORT&&(me=s.RGB16I),R===s.INT&&(me=s.RGB32I)),T===s.RGBA_INTEGER&&(R===s.UNSIGNED_BYTE&&(me=s.RGBA8UI),R===s.UNSIGNED_SHORT&&(me=s.RGBA16UI),R===s.UNSIGNED_INT&&(me=s.RGBA32UI),R===s.BYTE&&(me=s.RGBA8I),R===s.SHORT&&(me=s.RGBA16I),R===s.INT&&(me=s.RGBA32I)),T===s.RGB&&R===s.UNSIGNED_INT_5_9_9_9_REV&&(me=s.RGB9_E5),T===s.RGBA){const ze=xe?Ol:bt.getTransfer(de);R===s.FLOAT&&(me=s.RGBA32F),R===s.HALF_FLOAT&&(me=s.RGBA16F),R===s.UNSIGNED_BYTE&&(me=ze===Ut?s.SRGB8_ALPHA8:s.RGBA8),R===s.UNSIGNED_SHORT_4_4_4_4&&(me=s.RGBA4),R===s.UNSIGNED_SHORT_5_5_5_1&&(me=s.RGB5_A1)}return(me===s.R16F||me===s.R32F||me===s.RG16F||me===s.RG32F||me===s.RGBA16F||me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function C(D,T){let R;return D?T===null||T===es||T===$s?R=s.DEPTH24_STENCIL8:T===Wi?R=s.DEPTH32F_STENCIL8:T===Va&&(R=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===es||T===$s?R=s.DEPTH_COMPONENT24:T===Wi?R=s.DEPTH_COMPONENT32F:T===Va&&(R=s.DEPTH_COMPONENT16),R}function Q(D,T){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==gi&&D.minFilter!==Ti?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function B(D){const T=D.target;T.removeEventListener("dispose",B),V(T),T.isVideoTexture&&y.delete(T)}function O(D){const T=D.target;T.removeEventListener("dispose",O),A(T)}function V(D){const T=r.get(D);if(T.__webglInit===void 0)return;const R=D.source,de=v.get(R);if(de){const xe=de[T.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&P(D),Object.keys(de).length===0&&v.delete(R)}r.remove(D)}function P(D){const T=r.get(D);s.deleteTexture(T.__webglTexture);const R=D.source,de=v.get(R);delete de[T.__cacheKey],d.memory.textures--}function A(D){const T=r.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),r.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(T.__webglFramebuffer[de]))for(let xe=0;xe<T.__webglFramebuffer[de].length;xe++)s.deleteFramebuffer(T.__webglFramebuffer[de][xe]);else s.deleteFramebuffer(T.__webglFramebuffer[de]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[de])}else{if(Array.isArray(T.__webglFramebuffer))for(let de=0;de<T.__webglFramebuffer.length;de++)s.deleteFramebuffer(T.__webglFramebuffer[de]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let de=0;de<T.__webglColorRenderbuffer.length;de++)T.__webglColorRenderbuffer[de]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[de]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const R=D.textures;for(let de=0,xe=R.length;de<xe;de++){const me=r.get(R[de]);me.__webglTexture&&(s.deleteTexture(me.__webglTexture),d.memory.textures--),r.remove(R[de])}r.remove(D)}let I=0;function re(){I=0}function ee(){const D=I;return D>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+l.maxTextures),I+=1,D}function ue(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function pe(D,T){const R=r.get(D);if(D.isVideoTexture&&Ze(D),D.isRenderTargetTexture===!1&&D.version>0&&R.__version!==D.version){const de=D.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(R,D,T);return}}n.bindTexture(s.TEXTURE_2D,R.__webglTexture,s.TEXTURE0+T)}function G(D,T){const R=r.get(D);if(D.version>0&&R.__version!==D.version){K(R,D,T);return}n.bindTexture(s.TEXTURE_2D_ARRAY,R.__webglTexture,s.TEXTURE0+T)}function he(D,T){const R=r.get(D);if(D.version>0&&R.__version!==D.version){K(R,D,T);return}n.bindTexture(s.TEXTURE_3D,R.__webglTexture,s.TEXTURE0+T)}function F(D,T){const R=r.get(D);if(D.version>0&&R.__version!==D.version){ge(R,D,T);return}n.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+T)}const ce={[gd]:s.REPEAT,[Qr]:s.CLAMP_TO_EDGE,[vd]:s.MIRRORED_REPEAT},te={[gi]:s.NEAREST,[Rv]:s.NEAREST_MIPMAP_NEAREST,[il]:s.NEAREST_MIPMAP_LINEAR,[Ti]:s.LINEAR,[Tu]:s.LINEAR_MIPMAP_NEAREST,[Jr]:s.LINEAR_MIPMAP_LINEAR},j={[Iv]:s.NEVER,[Bv]:s.ALWAYS,[Uv]:s.LESS,[Ax]:s.LEQUAL,[Fv]:s.EQUAL,[Ov]:s.GEQUAL,[kv]:s.GREATER,[jv]:s.NOTEQUAL};function ie(D,T){if(T.type===Wi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ti||T.magFilter===Tu||T.magFilter===il||T.magFilter===Jr||T.minFilter===Ti||T.minFilter===Tu||T.minFilter===il||T.minFilter===Jr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,ce[T.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,ce[T.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,ce[T.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,te[T.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,te[T.minFilter]),T.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,j[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===gi||T.minFilter!==il&&T.minFilter!==Jr||T.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const R=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function Re(D,T){let R=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",B));const de=T.source;let xe=v.get(de);xe===void 0&&(xe={},v.set(de,xe));const me=ue(T);if(me!==D.__cacheKey){xe[me]===void 0&&(xe[me]={texture:s.createTexture(),usedTimes:0},d.memory.textures++,R=!0),xe[me].usedTimes++;const ze=xe[D.__cacheKey];ze!==void 0&&(xe[D.__cacheKey].usedTimes--,ze.usedTimes===0&&P(T)),D.__cacheKey=me,D.__webglTexture=xe[me].texture}return R}function K(D,T,R){let de=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(de=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(de=s.TEXTURE_3D);const xe=Re(D,T),me=T.source;n.bindTexture(de,D.__webglTexture,s.TEXTURE0+R);const ze=r.get(me);if(me.version!==ze.__version||xe===!0){n.activeTexture(s.TEXTURE0+R);const De=bt.getPrimaries(bt.workingColorSpace),Ue=T.colorSpace===Er?null:bt.getPrimaries(T.colorSpace),at=T.colorSpace===Er||De===Ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let be=w(T.image,!1,l.maxTextureSize);be=St(T,be);const ke=u.convert(T.format,T.colorSpace),Qe=u.convert(T.type);let tt=L(T.internalFormat,ke,Qe,T.colorSpace,T.isVideoTexture);ie(de,T);let je;const ht=T.mipmaps,nt=T.isVideoTexture!==!0,Mt=ze.__version===void 0||xe===!0,W=me.dataReady,fe=Q(T,be);if(T.isDepthTexture)tt=C(T.format===Ys,T.type),Mt&&(nt?n.texStorage2D(s.TEXTURE_2D,1,tt,be.width,be.height):n.texImage2D(s.TEXTURE_2D,0,tt,be.width,be.height,0,ke,Qe,null));else if(T.isDataTexture)if(ht.length>0){nt&&Mt&&n.texStorage2D(s.TEXTURE_2D,fe,tt,ht[0].width,ht[0].height);for(let Y=0,se=ht.length;Y<se;Y++)je=ht[Y],nt?W&&n.texSubImage2D(s.TEXTURE_2D,Y,0,0,je.width,je.height,ke,Qe,je.data):n.texImage2D(s.TEXTURE_2D,Y,tt,je.width,je.height,0,ke,Qe,je.data);T.generateMipmaps=!1}else nt?(Mt&&n.texStorage2D(s.TEXTURE_2D,fe,tt,be.width,be.height),W&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,be.width,be.height,ke,Qe,be.data)):n.texImage2D(s.TEXTURE_2D,0,tt,be.width,be.height,0,ke,Qe,be.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){nt&&Mt&&n.texStorage3D(s.TEXTURE_2D_ARRAY,fe,tt,ht[0].width,ht[0].height,be.depth);for(let Y=0,se=ht.length;Y<se;Y++)if(je=ht[Y],T.format!==mi)if(ke!==null)if(nt){if(W)if(T.layerUpdates.size>0){const ve=Vm(je.width,je.height,T.format,T.type);for(const Ne of T.layerUpdates){const We=je.data.subarray(Ne*ve/je.data.BYTES_PER_ELEMENT,(Ne+1)*ve/je.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,Ne,je.width,je.height,1,ke,We)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,je.width,je.height,be.depth,ke,je.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,tt,je.width,je.height,be.depth,0,je.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?W&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,je.width,je.height,be.depth,ke,Qe,je.data):n.texImage3D(s.TEXTURE_2D_ARRAY,Y,tt,je.width,je.height,be.depth,0,ke,Qe,je.data)}else{nt&&Mt&&n.texStorage2D(s.TEXTURE_2D,fe,tt,ht[0].width,ht[0].height);for(let Y=0,se=ht.length;Y<se;Y++)je=ht[Y],T.format!==mi?ke!==null?nt?W&&n.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,je.width,je.height,ke,je.data):n.compressedTexImage2D(s.TEXTURE_2D,Y,tt,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?W&&n.texSubImage2D(s.TEXTURE_2D,Y,0,0,je.width,je.height,ke,Qe,je.data):n.texImage2D(s.TEXTURE_2D,Y,tt,je.width,je.height,0,ke,Qe,je.data)}else if(T.isDataArrayTexture)if(nt){if(Mt&&n.texStorage3D(s.TEXTURE_2D_ARRAY,fe,tt,be.width,be.height,be.depth),W)if(T.layerUpdates.size>0){const Y=Vm(be.width,be.height,T.format,T.type);for(const se of T.layerUpdates){const ve=be.data.subarray(se*Y/be.data.BYTES_PER_ELEMENT,(se+1)*Y/be.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,se,be.width,be.height,1,ke,Qe,ve)}T.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,ke,Qe,be.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,tt,be.width,be.height,be.depth,0,ke,Qe,be.data);else if(T.isData3DTexture)nt?(Mt&&n.texStorage3D(s.TEXTURE_3D,fe,tt,be.width,be.height,be.depth),W&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,ke,Qe,be.data)):n.texImage3D(s.TEXTURE_3D,0,tt,be.width,be.height,be.depth,0,ke,Qe,be.data);else if(T.isFramebufferTexture){if(Mt)if(nt)n.texStorage2D(s.TEXTURE_2D,fe,tt,be.width,be.height);else{let Y=be.width,se=be.height;for(let ve=0;ve<fe;ve++)n.texImage2D(s.TEXTURE_2D,ve,tt,Y,se,0,ke,Qe,null),Y>>=1,se>>=1}}else if(ht.length>0){if(nt&&Mt){const Y=Ge(ht[0]);n.texStorage2D(s.TEXTURE_2D,fe,tt,Y.width,Y.height)}for(let Y=0,se=ht.length;Y<se;Y++)je=ht[Y],nt?W&&n.texSubImage2D(s.TEXTURE_2D,Y,0,0,ke,Qe,je):n.texImage2D(s.TEXTURE_2D,Y,tt,ke,Qe,je);T.generateMipmaps=!1}else if(nt){if(Mt){const Y=Ge(be);n.texStorage2D(s.TEXTURE_2D,fe,tt,Y.width,Y.height)}W&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,ke,Qe,be)}else n.texImage2D(s.TEXTURE_2D,0,tt,ke,Qe,be);S(T)&&m(de),ze.__version=me.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function ge(D,T,R){if(T.image.length!==6)return;const de=Re(D,T),xe=T.source;n.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+R);const me=r.get(xe);if(xe.version!==me.__version||de===!0){n.activeTexture(s.TEXTURE0+R);const ze=bt.getPrimaries(bt.workingColorSpace),De=T.colorSpace===Er?null:bt.getPrimaries(T.colorSpace),Ue=T.colorSpace===Er||ze===De?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const at=T.isCompressedTexture||T.image[0].isCompressedTexture,be=T.image[0]&&T.image[0].isDataTexture,ke=[];for(let se=0;se<6;se++)!at&&!be?ke[se]=w(T.image[se],!0,l.maxCubemapSize):ke[se]=be?T.image[se].image:T.image[se],ke[se]=St(T,ke[se]);const Qe=ke[0],tt=u.convert(T.format,T.colorSpace),je=u.convert(T.type),ht=L(T.internalFormat,tt,je,T.colorSpace),nt=T.isVideoTexture!==!0,Mt=me.__version===void 0||de===!0,W=xe.dataReady;let fe=Q(T,Qe);ie(s.TEXTURE_CUBE_MAP,T);let Y;if(at){nt&&Mt&&n.texStorage2D(s.TEXTURE_CUBE_MAP,fe,ht,Qe.width,Qe.height);for(let se=0;se<6;se++){Y=ke[se].mipmaps;for(let ve=0;ve<Y.length;ve++){const Ne=Y[ve];T.format!==mi?tt!==null?nt?W&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve,0,0,Ne.width,Ne.height,tt,Ne.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve,ht,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?W&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve,0,0,Ne.width,Ne.height,tt,je,Ne.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve,ht,Ne.width,Ne.height,0,tt,je,Ne.data)}}}else{if(Y=T.mipmaps,nt&&Mt){Y.length>0&&fe++;const se=Ge(ke[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,fe,ht,se.width,se.height)}for(let se=0;se<6;se++)if(be){nt?W&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ke[se].width,ke[se].height,tt,je,ke[se].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ht,ke[se].width,ke[se].height,0,tt,je,ke[se].data);for(let ve=0;ve<Y.length;ve++){const We=Y[ve].image[se].image;nt?W&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve+1,0,0,We.width,We.height,tt,je,We.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve+1,ht,We.width,We.height,0,tt,je,We.data)}}else{nt?W&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,tt,je,ke[se]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ht,tt,je,ke[se]);for(let ve=0;ve<Y.length;ve++){const Ne=Y[ve];nt?W&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve+1,0,0,tt,je,Ne.image[se]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve+1,ht,tt,je,Ne.image[se])}}}S(T)&&m(s.TEXTURE_CUBE_MAP),me.__version=xe.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Ee(D,T,R,de,xe,me){const ze=u.convert(R.format,R.colorSpace),De=u.convert(R.type),Ue=L(R.internalFormat,ze,De,R.colorSpace),at=r.get(T),be=r.get(R);if(be.__renderTarget=T,!at.__hasExternalTextures){const ke=Math.max(1,T.width>>me),Qe=Math.max(1,T.height>>me);xe===s.TEXTURE_3D||xe===s.TEXTURE_2D_ARRAY?n.texImage3D(xe,me,Ue,ke,Qe,T.depth,0,ze,De,null):n.texImage2D(xe,me,Ue,ke,Qe,0,ze,De,null)}n.bindFramebuffer(s.FRAMEBUFFER,D),lt(T)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,xe,be.__webglTexture,0,ct(T)):(xe===s.TEXTURE_2D||xe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,de,xe,be.__webglTexture,me),n.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(D,T,R){if(s.bindRenderbuffer(s.RENDERBUFFER,D),T.depthBuffer){const de=T.depthTexture,xe=de&&de.isDepthTexture?de.type:null,me=C(T.stencilBuffer,xe),ze=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=ct(T);lt(T)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,De,me,T.width,T.height):R?s.renderbufferStorageMultisample(s.RENDERBUFFER,De,me,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,me,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ze,s.RENDERBUFFER,D)}else{const de=T.textures;for(let xe=0;xe<de.length;xe++){const me=de[xe],ze=u.convert(me.format,me.colorSpace),De=u.convert(me.type),Ue=L(me.internalFormat,ze,De,me.colorSpace),at=ct(T);R&&lt(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,at,Ue,T.width,T.height):lt(T)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,Ue,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ue,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pe(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(s.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const de=r.get(T.depthTexture);de.__renderTarget=T,(!de.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),pe(T.depthTexture,0);const xe=de.__webglTexture,me=ct(T);if(T.depthTexture.format===Vs)lt(T)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0);else if(T.depthTexture.format===Ys)lt(T)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function Le(D){const T=r.get(D),R=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const de=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),de){const xe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,de.removeEventListener("dispose",xe)};de.addEventListener("dispose",xe),T.__depthDisposeCallback=xe}T.__boundDepthTexture=de}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");Pe(T.__webglFramebuffer,D)}else if(R){T.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(n.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[de]),T.__webglDepthbuffer[de]===void 0)T.__webglDepthbuffer[de]=s.createRenderbuffer(),_e(T.__webglDepthbuffer[de],D,!1);else{const xe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer[de];s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,me)}}else if(n.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),_e(T.__webglDepthbuffer,D,!1);else{const de=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xe),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,xe)}n.bindFramebuffer(s.FRAMEBUFFER,null)}function Ke(D,T,R){const de=r.get(D);T!==void 0&&Ee(de.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),R!==void 0&&Le(D)}function Tt(D){const T=D.texture,R=r.get(D),de=r.get(T);D.addEventListener("dispose",O);const xe=D.textures,me=D.isWebGLCubeRenderTarget===!0,ze=xe.length>1;if(ze||(de.__webglTexture===void 0&&(de.__webglTexture=s.createTexture()),de.__version=T.version,d.memory.textures++),me){R.__webglFramebuffer=[];for(let De=0;De<6;De++)if(T.mipmaps&&T.mipmaps.length>0){R.__webglFramebuffer[De]=[];for(let Ue=0;Ue<T.mipmaps.length;Ue++)R.__webglFramebuffer[De][Ue]=s.createFramebuffer()}else R.__webglFramebuffer[De]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){R.__webglFramebuffer=[];for(let De=0;De<T.mipmaps.length;De++)R.__webglFramebuffer[De]=s.createFramebuffer()}else R.__webglFramebuffer=s.createFramebuffer();if(ze)for(let De=0,Ue=xe.length;De<Ue;De++){const at=r.get(xe[De]);at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture(),d.memory.textures++)}if(D.samples>0&&lt(D)===!1){R.__webglMultisampledFramebuffer=s.createFramebuffer(),R.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let De=0;De<xe.length;De++){const Ue=xe[De];R.__webglColorRenderbuffer[De]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,R.__webglColorRenderbuffer[De]);const at=u.convert(Ue.format,Ue.colorSpace),be=u.convert(Ue.type),ke=L(Ue.internalFormat,at,be,Ue.colorSpace,D.isXRRenderTarget===!0),Qe=ct(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Qe,ke,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,R.__webglColorRenderbuffer[De])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(R.__webglDepthRenderbuffer=s.createRenderbuffer(),_e(R.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(me){n.bindTexture(s.TEXTURE_CUBE_MAP,de.__webglTexture),ie(s.TEXTURE_CUBE_MAP,T);for(let De=0;De<6;De++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ue=0;Ue<T.mipmaps.length;Ue++)Ee(R.__webglFramebuffer[De][Ue],D,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+De,Ue);else Ee(R.__webglFramebuffer[De],D,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+De,0);S(T)&&m(s.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ze){for(let De=0,Ue=xe.length;De<Ue;De++){const at=xe[De],be=r.get(at);n.bindTexture(s.TEXTURE_2D,be.__webglTexture),ie(s.TEXTURE_2D,at),Ee(R.__webglFramebuffer,D,at,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,0),S(at)&&m(s.TEXTURE_2D)}n.unbindTexture()}else{let De=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(De=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(De,de.__webglTexture),ie(De,T),T.mipmaps&&T.mipmaps.length>0)for(let Ue=0;Ue<T.mipmaps.length;Ue++)Ee(R.__webglFramebuffer[Ue],D,T,s.COLOR_ATTACHMENT0,De,Ue);else Ee(R.__webglFramebuffer,D,T,s.COLOR_ATTACHMENT0,De,0);S(T)&&m(De),n.unbindTexture()}D.depthBuffer&&Le(D)}function dt(D){const T=D.textures;for(let R=0,de=T.length;R<de;R++){const xe=T[R];if(S(xe)){const me=U(D),ze=r.get(xe).__webglTexture;n.bindTexture(me,ze),m(me),n.unbindTexture()}}}const Nt=[],X=[];function $t(D){if(D.samples>0){if(lt(D)===!1){const T=D.textures,R=D.width,de=D.height;let xe=s.COLOR_BUFFER_BIT;const me=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ze=r.get(D),De=T.length>1;if(De)for(let Ue=0;Ue<T.length;Ue++)n.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Ue=0;Ue<T.length;Ue++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(xe|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(xe|=s.STENCIL_BUFFER_BIT)),De){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ze.__webglColorRenderbuffer[Ue]);const at=r.get(T[Ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,at,0)}s.blitFramebuffer(0,0,R,de,0,0,R,de,xe,s.NEAREST),p===!0&&(Nt.length=0,X.length=0,Nt.push(s.COLOR_ATTACHMENT0+Ue),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Nt.push(me),X.push(me),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,X)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Nt))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),De)for(let Ue=0;Ue<T.length;Ue++){n.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,ze.__webglColorRenderbuffer[Ue]);const at=r.get(T[Ue]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,at,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&p){const T=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ct(D){return Math.min(l.maxSamples,D.samples)}function lt(D){const T=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ze(D){const T=d.render.frame;y.get(D)!==T&&(y.set(D,T),D.update())}function St(D,T){const R=D.colorSpace,de=D.format,xe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||R!==Zs&&R!==Er&&(bt.getTransfer(R)===Ut?(de!==mi||xe!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",R)),T}function Ge(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(g.width=D.naturalWidth||D.width,g.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(g.width=D.displayWidth,g.height=D.displayHeight):(g.width=D.width,g.height=D.height),g}this.allocateTextureUnit=ee,this.resetTextureUnits=re,this.setTexture2D=pe,this.setTexture2DArray=G,this.setTexture3D=he,this.setTextureCube=F,this.rebindTextures=Ke,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=lt}function GM(s,e){function n(r,l=Er){let u;const d=bt.getTransfer(l);if(r===Yi)return s.UNSIGNED_BYTE;if(r===Jd)return s.UNSIGNED_SHORT_4_4_4_4;if(r===eh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===_x)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===gx)return s.BYTE;if(r===vx)return s.SHORT;if(r===Va)return s.UNSIGNED_SHORT;if(r===Qd)return s.INT;if(r===es)return s.UNSIGNED_INT;if(r===Wi)return s.FLOAT;if(r===Wa)return s.HALF_FLOAT;if(r===yx)return s.ALPHA;if(r===Sx)return s.RGB;if(r===mi)return s.RGBA;if(r===Mx)return s.LUMINANCE;if(r===Ex)return s.LUMINANCE_ALPHA;if(r===Vs)return s.DEPTH_COMPONENT;if(r===Ys)return s.DEPTH_STENCIL;if(r===wx)return s.RED;if(r===th)return s.RED_INTEGER;if(r===bx)return s.RG;if(r===nh)return s.RG_INTEGER;if(r===ih)return s.RGBA_INTEGER;if(r===Nl||r===Al||r===Cl||r===Rl)if(d===Ut)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(r===Nl)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Al)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Cl)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Rl)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(r===Nl)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Al)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Cl)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Rl)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===_d||r===yd||r===Sd||r===Md)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(r===_d)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===yd)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Sd)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Md)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ed||r===wd||r===bd)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(r===Ed||r===wd)return d===Ut?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(r===bd)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Td||r===Nd||r===Ad||r===Cd||r===Rd||r===Pd||r===Dd||r===Ld||r===Id||r===Ud||r===Fd||r===kd||r===jd||r===Od)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(r===Td)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Nd)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ad)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Cd)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Rd)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Pd)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Dd)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ld)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Id)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ud)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Fd)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===kd)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===jd)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Od)return d===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Pl||r===Bd||r===zd)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(r===Pl)return d===Ut?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Bd)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===zd)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Tx||r===Vd||r===Hd||r===Gd)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(r===Pl)return u.COMPRESSED_RED_RGTC1_EXT;if(r===Vd)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Hd)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Gd)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===$s?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:n}}class WM extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class wl extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const XM={type:"move"};class td{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const r of e.hand.values())this._getHandJoint(n,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,r){let l=null,u=null,d=null;const f=this._targetRay,p=this._grip,g=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(g&&e.hand){d=!0;for(const w of e.hand.values()){const S=n.getJointPose(w,r),m=this._getHandJoint(g,w);S!==null&&(m.matrix.fromArray(S.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=S.radius),m.visible=S!==null}const y=g.joints["index-finger-tip"],_=g.joints["thumb-tip"],v=y.position.distanceTo(_.position),M=.02,b=.005;g.inputState.pinching&&v>M+b?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&v<=M-b&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(u=n.getPose(e.gripSpace,r),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1));f!==null&&(l=n.getPose(e.targetRaySpace,r),l===null&&u!==null&&(l=u),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(XM)))}return f!==null&&(f.visible=l!==null),p!==null&&(p.visible=u!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const r=new wl;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[n.jointName]=r,e.add(r)}return e.joints[n.jointName]}}const qM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$M=`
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

}`;class YM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,r){if(this.texture===null){const l=new Un,u=e.properties.get(l);u.__webglTexture=n.texture,(n.depthNear!=r.depthNear||n.depthFar!=r.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,r=new Nr({vertexShader:qM,fragmentShader:$M,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new xi(new zl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class KM extends Qs{constructor(e,n){super();const r=this;let l=null,u=1,d=null,f="local-floor",p=1,g=null,y=null,_=null,v=null,M=null,b=null;const w=new YM,S=n.getContextAttributes();let m=null,U=null;const L=[],C=[],Q=new Pt;let B=null;const O=new ti;O.viewport=new qt;const V=new ti;V.viewport=new qt;const P=[O,V],A=new WM;let I=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ge=L[K];return ge===void 0&&(ge=new td,L[K]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(K){let ge=L[K];return ge===void 0&&(ge=new td,L[K]=ge),ge.getGripSpace()},this.getHand=function(K){let ge=L[K];return ge===void 0&&(ge=new td,L[K]=ge),ge.getHandSpace()};function ee(K){const ge=C.indexOf(K.inputSource);if(ge===-1)return;const Ee=L[ge];Ee!==void 0&&(Ee.update(K.inputSource,K.frame,g||d),Ee.dispatchEvent({type:K.type,data:K.inputSource}))}function ue(){l.removeEventListener("select",ee),l.removeEventListener("selectstart",ee),l.removeEventListener("selectend",ee),l.removeEventListener("squeeze",ee),l.removeEventListener("squeezestart",ee),l.removeEventListener("squeezeend",ee),l.removeEventListener("end",ue),l.removeEventListener("inputsourceschange",pe);for(let K=0;K<L.length;K++){const ge=C[K];ge!==null&&(C[K]=null,L[K].disconnect(ge))}I=null,re=null,w.reset(),e.setRenderTarget(m),M=null,v=null,_=null,l=null,U=null,Re.stop(),r.isPresenting=!1,e.setPixelRatio(B),e.setSize(Q.width,Q.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){u=K,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){f=K,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function(K){g=K},this.getBaseLayer=function(){return v!==null?v:M},this.getBinding=function(){return _},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(K){if(l=K,l!==null){if(m=e.getRenderTarget(),l.addEventListener("select",ee),l.addEventListener("selectstart",ee),l.addEventListener("selectend",ee),l.addEventListener("squeeze",ee),l.addEventListener("squeezestart",ee),l.addEventListener("squeezeend",ee),l.addEventListener("end",ue),l.addEventListener("inputsourceschange",pe),S.xrCompatible!==!0&&await n.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(Q),l.renderState.layers===void 0){const ge={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:u};M=new XRWebGLLayer(l,n,ge),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),U=new ts(M.framebufferWidth,M.framebufferHeight,{format:mi,type:Yi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let ge=null,Ee=null,_e=null;S.depth&&(_e=S.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ge=S.stencil?Ys:Vs,Ee=S.stencil?$s:es);const Pe={colorFormat:n.RGBA8,depthFormat:_e,scaleFactor:u};_=new XRWebGLBinding(l,n),v=_.createProjectionLayer(Pe),l.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),U=new ts(v.textureWidth,v.textureHeight,{format:mi,type:Yi,depthTexture:new zx(v.textureWidth,v.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(p),g=null,d=await l.requestReferenceSpace(f),Re.setContext(l),Re.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function pe(K){for(let ge=0;ge<K.removed.length;ge++){const Ee=K.removed[ge],_e=C.indexOf(Ee);_e>=0&&(C[_e]=null,L[_e].disconnect(Ee))}for(let ge=0;ge<K.added.length;ge++){const Ee=K.added[ge];let _e=C.indexOf(Ee);if(_e===-1){for(let Le=0;Le<L.length;Le++)if(Le>=C.length){C.push(Ee),_e=Le;break}else if(C[Le]===null){C[Le]=Ee,_e=Le;break}if(_e===-1)break}const Pe=L[_e];Pe&&Pe.connect(Ee)}}const G=new ne,he=new ne;function F(K,ge,Ee){G.setFromMatrixPosition(ge.matrixWorld),he.setFromMatrixPosition(Ee.matrixWorld);const _e=G.distanceTo(he),Pe=ge.projectionMatrix.elements,Le=Ee.projectionMatrix.elements,Ke=Pe[14]/(Pe[10]-1),Tt=Pe[14]/(Pe[10]+1),dt=(Pe[9]+1)/Pe[5],Nt=(Pe[9]-1)/Pe[5],X=(Pe[8]-1)/Pe[0],$t=(Le[8]+1)/Le[0],ct=Ke*X,lt=Ke*$t,Ze=_e/(-X+$t),St=Ze*-X;if(ge.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(St),K.translateZ(Ze),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Pe[10]===-1)K.projectionMatrix.copy(ge.projectionMatrix),K.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{const Ge=Ke+Ze,D=Tt+Ze,T=ct-St,R=lt+(_e-St),de=dt*Tt/D*Ge,xe=Nt*Tt/D*Ge;K.projectionMatrix.makePerspective(T,R,de,xe,Ge,D),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ce(K,ge){ge===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ge.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(l===null)return;let ge=K.near,Ee=K.far;w.texture!==null&&(w.depthNear>0&&(ge=w.depthNear),w.depthFar>0&&(Ee=w.depthFar)),A.near=V.near=O.near=ge,A.far=V.far=O.far=Ee,(I!==A.near||re!==A.far)&&(l.updateRenderState({depthNear:A.near,depthFar:A.far}),I=A.near,re=A.far),O.layers.mask=K.layers.mask|2,V.layers.mask=K.layers.mask|4,A.layers.mask=O.layers.mask|V.layers.mask;const _e=K.parent,Pe=A.cameras;ce(A,_e);for(let Le=0;Le<Pe.length;Le++)ce(Pe[Le],_e);Pe.length===2?F(A,O,V):A.projectionMatrix.copy(O.projectionMatrix),te(K,A,_e)};function te(K,ge,Ee){Ee===null?K.matrix.copy(ge.matrixWorld):(K.matrix.copy(Ee.matrixWorld),K.matrix.invert(),K.matrix.multiply(ge.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ge.projectionMatrix),K.projectionMatrixInverse.copy(ge.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Wd*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(v===null&&M===null))return p},this.setFoveation=function(K){p=K,v!==null&&(v.fixedFoveation=K),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=K)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(A)};let j=null;function ie(K,ge){if(y=ge.getViewerPose(g||d),b=ge,y!==null){const Ee=y.views;M!==null&&(e.setRenderTargetFramebuffer(U,M.framebuffer),e.setRenderTarget(U));let _e=!1;Ee.length!==A.cameras.length&&(A.cameras.length=0,_e=!0);for(let Le=0;Le<Ee.length;Le++){const Ke=Ee[Le];let Tt=null;if(M!==null)Tt=M.getViewport(Ke);else{const Nt=_.getViewSubImage(v,Ke);Tt=Nt.viewport,Le===0&&(e.setRenderTargetTextures(U,Nt.colorTexture,v.ignoreDepthValues?void 0:Nt.depthStencilTexture),e.setRenderTarget(U))}let dt=P[Le];dt===void 0&&(dt=new ti,dt.layers.enable(Le),dt.viewport=new qt,P[Le]=dt),dt.matrix.fromArray(Ke.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(Ke.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),Le===0&&(A.matrix.copy(dt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),_e===!0&&A.cameras.push(dt)}const Pe=l.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")){const Le=_.getDepthInformation(Ee[0]);Le&&Le.isValid&&Le.texture&&w.init(e,Le,l.renderState)}}for(let Ee=0;Ee<L.length;Ee++){const _e=C[Ee],Pe=L[Ee];_e!==null&&Pe!==void 0&&Pe.update(_e,ge,g||d)}j&&j(K,ge),ge.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ge}),b=null}const Re=new Ox;Re.setAnimationLoop(ie),this.setAnimationLoop=function(K){j=K},this.dispose=function(){}}}const qr=new Ai,ZM=new Vt;function QM(s,e){function n(S,m){S.matrixAutoUpdate===!0&&S.updateMatrix(),m.value.copy(S.matrix)}function r(S,m){m.color.getRGB(S.fogColor.value,Fx(s)),m.isFog?(S.fogNear.value=m.near,S.fogFar.value=m.far):m.isFogExp2&&(S.fogDensity.value=m.density)}function l(S,m,U,L,C){m.isMeshBasicMaterial||m.isMeshLambertMaterial?u(S,m):m.isMeshToonMaterial?(u(S,m),_(S,m)):m.isMeshPhongMaterial?(u(S,m),y(S,m)):m.isMeshStandardMaterial?(u(S,m),v(S,m),m.isMeshPhysicalMaterial&&M(S,m,C)):m.isMeshMatcapMaterial?(u(S,m),b(S,m)):m.isMeshDepthMaterial?u(S,m):m.isMeshDistanceMaterial?(u(S,m),w(S,m)):m.isMeshNormalMaterial?u(S,m):m.isLineBasicMaterial?(d(S,m),m.isLineDashedMaterial&&f(S,m)):m.isPointsMaterial?p(S,m,U,L):m.isSpriteMaterial?g(S,m):m.isShadowMaterial?(S.color.value.copy(m.color),S.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function u(S,m){S.opacity.value=m.opacity,m.color&&S.diffuse.value.copy(m.color),m.emissive&&S.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(S.map.value=m.map,n(m.map,S.mapTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,n(m.alphaMap,S.alphaMapTransform)),m.bumpMap&&(S.bumpMap.value=m.bumpMap,n(m.bumpMap,S.bumpMapTransform),S.bumpScale.value=m.bumpScale,m.side===In&&(S.bumpScale.value*=-1)),m.normalMap&&(S.normalMap.value=m.normalMap,n(m.normalMap,S.normalMapTransform),S.normalScale.value.copy(m.normalScale),m.side===In&&S.normalScale.value.negate()),m.displacementMap&&(S.displacementMap.value=m.displacementMap,n(m.displacementMap,S.displacementMapTransform),S.displacementScale.value=m.displacementScale,S.displacementBias.value=m.displacementBias),m.emissiveMap&&(S.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,S.emissiveMapTransform)),m.specularMap&&(S.specularMap.value=m.specularMap,n(m.specularMap,S.specularMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest);const U=e.get(m),L=U.envMap,C=U.envMapRotation;L&&(S.envMap.value=L,qr.copy(C),qr.x*=-1,qr.y*=-1,qr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),S.envMapRotation.value.setFromMatrix4(ZM.makeRotationFromEuler(qr)),S.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=m.reflectivity,S.ior.value=m.ior,S.refractionRatio.value=m.refractionRatio),m.lightMap&&(S.lightMap.value=m.lightMap,S.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,S.lightMapTransform)),m.aoMap&&(S.aoMap.value=m.aoMap,S.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,S.aoMapTransform))}function d(S,m){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,m.map&&(S.map.value=m.map,n(m.map,S.mapTransform))}function f(S,m){S.dashSize.value=m.dashSize,S.totalSize.value=m.dashSize+m.gapSize,S.scale.value=m.scale}function p(S,m,U,L){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,S.size.value=m.size*U,S.scale.value=L*.5,m.map&&(S.map.value=m.map,n(m.map,S.uvTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,n(m.alphaMap,S.alphaMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest)}function g(S,m){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,S.rotation.value=m.rotation,m.map&&(S.map.value=m.map,n(m.map,S.mapTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,n(m.alphaMap,S.alphaMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest)}function y(S,m){S.specular.value.copy(m.specular),S.shininess.value=Math.max(m.shininess,1e-4)}function _(S,m){m.gradientMap&&(S.gradientMap.value=m.gradientMap)}function v(S,m){S.metalness.value=m.metalness,m.metalnessMap&&(S.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,S.metalnessMapTransform)),S.roughness.value=m.roughness,m.roughnessMap&&(S.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,S.roughnessMapTransform)),m.envMap&&(S.envMapIntensity.value=m.envMapIntensity)}function M(S,m,U){S.ior.value=m.ior,m.sheen>0&&(S.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),S.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(S.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,S.sheenColorMapTransform)),m.sheenRoughnessMap&&(S.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,S.sheenRoughnessMapTransform))),m.clearcoat>0&&(S.clearcoat.value=m.clearcoat,S.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(S.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,S.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(S.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===In&&S.clearcoatNormalScale.value.negate())),m.dispersion>0&&(S.dispersion.value=m.dispersion),m.iridescence>0&&(S.iridescence.value=m.iridescence,S.iridescenceIOR.value=m.iridescenceIOR,S.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(S.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,S.iridescenceMapTransform)),m.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),m.transmission>0&&(S.transmission.value=m.transmission,S.transmissionSamplerMap.value=U.texture,S.transmissionSamplerSize.value.set(U.width,U.height),m.transmissionMap&&(S.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,S.transmissionMapTransform)),S.thickness.value=m.thickness,m.thicknessMap&&(S.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=m.attenuationDistance,S.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(S.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(S.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=m.specularIntensity,S.specularColor.value.copy(m.specularColor),m.specularColorMap&&(S.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,S.specularColorMapTransform)),m.specularIntensityMap&&(S.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,m){m.matcap&&(S.matcap.value=m.matcap)}function w(S,m){const U=e.get(m).light;S.referencePosition.value.setFromMatrixPosition(U.matrixWorld),S.nearDistance.value=U.shadow.camera.near,S.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function JM(s,e,n,r){let l={},u={},d=[];const f=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function p(U,L){const C=L.program;r.uniformBlockBinding(U,C)}function g(U,L){let C=l[U.id];C===void 0&&(b(U),C=y(U),l[U.id]=C,U.addEventListener("dispose",S));const Q=L.program;r.updateUBOMapping(U,Q);const B=e.render.frame;u[U.id]!==B&&(v(U),u[U.id]=B)}function y(U){const L=_();U.__bindingPointIndex=L;const C=s.createBuffer(),Q=U.__size,B=U.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,Q,B),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,L,C),C}function _(){for(let U=0;U<f;U++)if(d.indexOf(U)===-1)return d.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(U){const L=l[U.id],C=U.uniforms,Q=U.__cache;s.bindBuffer(s.UNIFORM_BUFFER,L);for(let B=0,O=C.length;B<O;B++){const V=Array.isArray(C[B])?C[B]:[C[B]];for(let P=0,A=V.length;P<A;P++){const I=V[P];if(M(I,B,P,Q)===!0){const re=I.__offset,ee=Array.isArray(I.value)?I.value:[I.value];let ue=0;for(let pe=0;pe<ee.length;pe++){const G=ee[pe],he=w(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,re+ue,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,ue),ue+=he.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,re,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function M(U,L,C,Q){const B=U.value,O=L+"_"+C;if(Q[O]===void 0)return typeof B=="number"||typeof B=="boolean"?Q[O]=B:Q[O]=B.clone(),!0;{const V=Q[O];if(typeof B=="number"||typeof B=="boolean"){if(V!==B)return Q[O]=B,!0}else if(V.equals(B)===!1)return V.copy(B),!0}return!1}function b(U){const L=U.uniforms;let C=0;const Q=16;for(let O=0,V=L.length;O<V;O++){const P=Array.isArray(L[O])?L[O]:[L[O]];for(let A=0,I=P.length;A<I;A++){const re=P[A],ee=Array.isArray(re.value)?re.value:[re.value];for(let ue=0,pe=ee.length;ue<pe;ue++){const G=ee[ue],he=w(G),F=C%Q,ce=F%he.boundary,te=F+ce;C+=ce,te!==0&&Q-te<he.storage&&(C+=Q-te),re.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),re.__offset=C,C+=he.storage}}}const B=C%Q;return B>0&&(C+=Q-B),U.__size=C,U.__cache={},this}function w(U){const L={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(L.boundary=4,L.storage=4):U.isVector2?(L.boundary=8,L.storage=8):U.isVector3||U.isColor?(L.boundary=16,L.storage=12):U.isVector4?(L.boundary=16,L.storage=16):U.isMatrix3?(L.boundary=48,L.storage=48):U.isMatrix4?(L.boundary=64,L.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),L}function S(U){const L=U.target;L.removeEventListener("dispose",S);const C=d.indexOf(L.__bindingPointIndex);d.splice(C,1),s.deleteBuffer(l[L.id]),delete l[L.id],delete u[L.id]}function m(){for(const U in l)s.deleteBuffer(l[U]);d=[],l={},u={}}return{bind:p,update:g,dispose:m}}class eE{constructor(e={}){const{canvas:n=Vv(),context:r=null,depth:l=!0,stencil:u=!1,alpha:d=!1,antialias:f=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:y="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=d;const b=new Uint32Array(4),w=new Int32Array(4);let S=null,m=null;const U=[],L=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ei,this.toneMapping=br,this.toneMappingExposure=1;const C=this;let Q=!1,B=0,O=0,V=null,P=-1,A=null;const I=new qt,re=new qt;let ee=null;const ue=new gt(0);let pe=0,G=n.width,he=n.height,F=1,ce=null,te=null;const j=new qt(0,0,G,he),ie=new qt(0,0,G,he);let Re=!1;const K=new ah;let ge=!1,Ee=!1;const _e=new Vt,Pe=new Vt,Le=new ne,Ke=new qt,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function Nt(){return V===null?F:1}let X=r;function $t(N,q){return n.getContext(N,q)}try{const N={alpha:!0,depth:l,stencil:u,antialias:f,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:y,failIfMajorPerformanceCaveat:_};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Zd}`),n.addEventListener("webglcontextlost",se,!1),n.addEventListener("webglcontextrestored",ve,!1),n.addEventListener("webglcontextcreationerror",Ne,!1),X===null){const q="webgl2";if(X=$t(q,N),X===null)throw $t(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let ct,lt,Ze,St,Ge,D,T,R,de,xe,me,ze,De,Ue,at,be,ke,Qe,tt,je,ht,nt,Mt,W;function fe(){ct=new s1(X),ct.init(),nt=new GM(X,ct),lt=new JS(X,ct,e,nt),Ze=new zM(X,ct),lt.reverseDepthBuffer&&v&&Ze.buffers.depth.setReversed(!0),St=new l1(X),Ge=new TM,D=new HM(X,ct,Ze,Ge,lt,nt,St),T=new t1(C),R=new r1(C),de=new m_(X),Mt=new ZS(X,de),xe=new a1(X,de,St,Mt),me=new u1(X,xe,de,St),tt=new c1(X,lt,D),be=new e1(Ge),ze=new bM(C,T,R,ct,lt,Mt,be),De=new QM(C,Ge),Ue=new AM,at=new IM(ct),Qe=new KS(C,T,R,Ze,me,M,p),ke=new OM(C,me,lt),W=new JM(X,St,lt,Ze),je=new QS(X,ct,St),ht=new o1(X,ct,St),St.programs=ze.programs,C.capabilities=lt,C.extensions=ct,C.properties=Ge,C.renderLists=Ue,C.shadowMap=ke,C.state=Ze,C.info=St}fe();const Y=new KM(C,X);this.xr=Y,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const N=ct.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=ct.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(N){N!==void 0&&(F=N,this.setSize(G,he,!1))},this.getSize=function(N){return N.set(G,he)},this.setSize=function(N,q,oe=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=N,he=q,n.width=Math.floor(N*F),n.height=Math.floor(q*F),oe===!0&&(n.style.width=N+"px",n.style.height=q+"px"),this.setViewport(0,0,N,q)},this.getDrawingBufferSize=function(N){return N.set(G*F,he*F).floor()},this.setDrawingBufferSize=function(N,q,oe){G=N,he=q,F=oe,n.width=Math.floor(N*oe),n.height=Math.floor(q*oe),this.setViewport(0,0,N,q)},this.getCurrentViewport=function(N){return N.copy(I)},this.getViewport=function(N){return N.copy(j)},this.setViewport=function(N,q,oe,le){N.isVector4?j.set(N.x,N.y,N.z,N.w):j.set(N,q,oe,le),Ze.viewport(I.copy(j).multiplyScalar(F).round())},this.getScissor=function(N){return N.copy(ie)},this.setScissor=function(N,q,oe,le){N.isVector4?ie.set(N.x,N.y,N.z,N.w):ie.set(N,q,oe,le),Ze.scissor(re.copy(ie).multiplyScalar(F).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(N){Ze.setScissorTest(Re=N)},this.setOpaqueSort=function(N){ce=N},this.setTransparentSort=function(N){te=N},this.getClearColor=function(N){return N.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor.apply(Qe,arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha.apply(Qe,arguments)},this.clear=function(N=!0,q=!0,oe=!0){let le=0;if(N){let $=!1;if(V!==null){const Ce=V.texture.format;$=Ce===ih||Ce===nh||Ce===th}if($){const Ce=V.texture.type,Te=Ce===Yi||Ce===es||Ce===Va||Ce===$s||Ce===Jd||Ce===eh,Xe=Qe.getClearColor(),Ve=Qe.getClearAlpha(),rt=Xe.r,ot=Xe.g,qe=Xe.b;Te?(b[0]=rt,b[1]=ot,b[2]=qe,b[3]=Ve,X.clearBufferuiv(X.COLOR,0,b)):(w[0]=rt,w[1]=ot,w[2]=qe,w[3]=Ve,X.clearBufferiv(X.COLOR,0,w))}else le|=X.COLOR_BUFFER_BIT}q&&(le|=X.DEPTH_BUFFER_BIT),oe&&(le|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",se,!1),n.removeEventListener("webglcontextrestored",ve,!1),n.removeEventListener("webglcontextcreationerror",Ne,!1),Ue.dispose(),at.dispose(),Ge.dispose(),T.dispose(),R.dispose(),me.dispose(),Mt.dispose(),W.dispose(),ze.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Fn),Y.removeEventListener("sessionend",ni),Hn.stop()};function se(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Q=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),Q=!1;const N=St.autoReset,q=ke.enabled,oe=ke.autoUpdate,le=ke.needsUpdate,$=ke.type;fe(),St.autoReset=N,ke.enabled=q,ke.autoUpdate=oe,ke.needsUpdate=le,ke.type=$}function Ne(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function We(N){const q=N.target;q.removeEventListener("dispose",We),ut(q)}function ut(N){Et(N),Ge.remove(N)}function Et(N){const q=Ge.get(N).programs;q!==void 0&&(q.forEach(function(oe){ze.releaseProgram(oe)}),N.isShaderMaterial&&ze.releaseShaderCache(N))}this.renderBufferDirect=function(N,q,oe,le,$,Ce){q===null&&(q=Tt);const Te=$.isMesh&&$.matrixWorld.determinant()<0,Xe=Qa(N,q,oe,le,$);Ze.setMaterial(le,Te);let Ve=oe.index,rt=1;if(le.wireframe===!0){if(Ve=xe.getWireframeAttribute(oe),Ve===void 0)return;rt=2}const ot=oe.drawRange,qe=oe.attributes.position;let yt=ot.start*rt,Rt=(ot.start+ot.count)*rt;Ce!==null&&(yt=Math.max(yt,Ce.start*rt),Rt=Math.min(Rt,(Ce.start+Ce.count)*rt)),Ve!==null?(yt=Math.max(yt,0),Rt=Math.min(Rt,Ve.count)):qe!=null&&(yt=Math.max(yt,0),Rt=Math.min(Rt,qe.count));const _t=Rt-yt;if(_t<0||_t===1/0)return;Mt.setup($,le,Xe,oe,Ve);let fn,ft=je;if(Ve!==null&&(fn=de.get(Ve),ft=ht,ft.setIndex(fn)),$.isMesh)le.wireframe===!0?(Ze.setLineWidth(le.wireframeLinewidth*Nt()),ft.setMode(X.LINES)):ft.setMode(X.TRIANGLES);else if($.isLine){let Ye=le.linewidth;Ye===void 0&&(Ye=1),Ze.setLineWidth(Ye*Nt()),$.isLineSegments?ft.setMode(X.LINES):$.isLineLoop?ft.setMode(X.LINE_LOOP):ft.setMode(X.LINE_STRIP)}else $.isPoints?ft.setMode(X.POINTS):$.isSprite&&ft.setMode(X.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)ft.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))ft.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Ye=$._multiDrawStarts,ii=$._multiDrawCounts,At=$._multiDrawCount,pn=Ve?de.get(Ve).bytesPerElement:1,ri=Ge.get(le).currentProgram.getUniforms();for(let Qt=0;Qt<At;Qt++)ri.setValue(X,"_gl_DrawID",Qt),ft.render(Ye[Qt]/pn,ii[Qt])}else if($.isInstancedMesh)ft.renderInstances(yt,_t,$.count);else if(oe.isInstancedBufferGeometry){const Ye=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,ii=Math.min(oe.instanceCount,Ye);ft.renderInstances(yt,_t,ii)}else ft.render(yt,_t)};function it(N,q,oe){N.transparent===!0&&N.side===Gi&&N.forceSinglePass===!1?(N.side=In,N.needsUpdate=!0,ns(N,q,oe),N.side=Tr,N.needsUpdate=!0,ns(N,q,oe),N.side=Gi):ns(N,q,oe)}this.compile=function(N,q,oe=null){oe===null&&(oe=N),m=at.get(oe),m.init(q),L.push(m),oe.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),N!==oe&&N.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights();const le=new Set;return N.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Ce=$.material;if(Ce)if(Array.isArray(Ce))for(let Te=0;Te<Ce.length;Te++){const Xe=Ce[Te];it(Xe,oe,$),le.add(Xe)}else it(Ce,oe,$),le.add(Ce)}),L.pop(),m=null,le},this.compileAsync=function(N,q,oe=null){const le=this.compile(N,q,oe);return new Promise($=>{function Ce(){if(le.forEach(function(Te){Ge.get(Te).currentProgram.isReady()&&le.delete(Te)}),le.size===0){$(N);return}setTimeout(Ce,10)}ct.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Bt=null;function Wt(N){Bt&&Bt(N)}function Fn(){Hn.stop()}function ni(){Hn.start()}const Hn=new Ox;Hn.setAnimationLoop(Wt),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(N){Bt=N,Y.setAnimationLoop(N),N===null?Hn.stop():Hn.start()},Y.addEventListener("sessionstart",Fn),Y.addEventListener("sessionend",ni),this.render=function(N,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(q),q=Y.getCamera()),N.isScene===!0&&N.onBeforeRender(C,N,q,V),m=at.get(N,L.length),m.init(q),L.push(m),Pe.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),K.setFromProjectionMatrix(Pe),Ee=this.localClippingEnabled,ge=be.init(this.clippingPlanes,Ee),S=Ue.get(N,U.length),S.init(),U.push(S),Y.enabled===!0&&Y.isPresenting===!0){const Ce=C.xr.getDepthSensingMesh();Ce!==null&&Gn(Ce,q,-1/0,C.sortObjects)}Gn(N,q,0,C.sortObjects),S.finish(),C.sortObjects===!0&&S.sort(ce,te),dt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,dt&&Qe.addToRenderList(S,N),this.info.render.frame++,ge===!0&&be.beginShadows();const oe=m.state.shadowsArray;ke.render(oe,N,q),ge===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();const le=S.opaque,$=S.transmissive;if(m.setupLights(),q.isArrayCamera){const Ce=q.cameras;if($.length>0)for(let Te=0,Xe=Ce.length;Te<Xe;Te++){const Ve=Ce[Te];Cr(le,$,N,Ve)}dt&&Qe.render(N);for(let Te=0,Xe=Ce.length;Te<Xe;Te++){const Ve=Ce[Te];Ar(S,N,Ve,Ve.viewport)}}else $.length>0&&Cr(le,$,N,q),dt&&Qe.render(N),Ar(S,N,q);V!==null&&(D.updateMultisampleRenderTarget(V),D.updateRenderTargetMipmap(V)),N.isScene===!0&&N.onAfterRender(C,N,q),Mt.resetDefaultState(),P=-1,A=null,L.pop(),L.length>0?(m=L[L.length-1],ge===!0&&be.setGlobalState(C.clippingPlanes,m.state.camera)):m=null,U.pop(),U.length>0?S=U[U.length-1]:S=null};function Gn(N,q,oe,le){if(N.visible===!1)return;if(N.layers.test(q.layers)){if(N.isGroup)oe=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(q);else if(N.isLight)m.pushLight(N),N.castShadow&&m.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||K.intersectsSprite(N)){le&&Ke.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Pe);const Te=me.update(N),Xe=N.material;Xe.visible&&S.push(N,Te,Xe,oe,Ke.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||K.intersectsObject(N))){const Te=me.update(N),Xe=N.material;if(le&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Ke.copy(N.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Ke.copy(Te.boundingSphere.center)),Ke.applyMatrix4(N.matrixWorld).applyMatrix4(Pe)),Array.isArray(Xe)){const Ve=Te.groups;for(let rt=0,ot=Ve.length;rt<ot;rt++){const qe=Ve[rt],yt=Xe[qe.materialIndex];yt&&yt.visible&&S.push(N,Te,yt,oe,Ke.z,qe)}}else Xe.visible&&S.push(N,Te,Xe,oe,Ke.z,null)}}const Ce=N.children;for(let Te=0,Xe=Ce.length;Te<Xe;Te++)Gn(Ce[Te],q,oe,le)}function Ar(N,q,oe,le){const $=N.opaque,Ce=N.transmissive,Te=N.transparent;m.setupLightsView(oe),ge===!0&&be.setGlobalState(C.clippingPlanes,oe),le&&Ze.viewport(I.copy(le)),$.length>0&&Ki($,q,oe),Ce.length>0&&Ki(Ce,q,oe),Te.length>0&&Ki(Te,q,oe),Ze.buffers.depth.setTest(!0),Ze.buffers.depth.setMask(!0),Ze.buffers.color.setMask(!0),Ze.setPolygonOffset(!1)}function Cr(N,q,oe,le){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[le.id]===void 0&&(m.state.transmissionRenderTarget[le.id]=new ts(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?Wa:Yi,minFilter:Jr,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bt.workingColorSpace}));const Ce=m.state.transmissionRenderTarget[le.id],Te=le.viewport||I;Ce.setSize(Te.z,Te.w);const Xe=C.getRenderTarget();C.setRenderTarget(Ce),C.getClearColor(ue),pe=C.getClearAlpha(),pe<1&&C.setClearColor(16777215,.5),C.clear(),dt&&Qe.render(oe);const Ve=C.toneMapping;C.toneMapping=br;const rt=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),m.setupLightsView(le),ge===!0&&be.setGlobalState(C.clippingPlanes,le),Ki(N,oe,le),D.updateMultisampleRenderTarget(Ce),D.updateRenderTargetMipmap(Ce),ct.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let qe=0,yt=q.length;qe<yt;qe++){const Rt=q[qe],_t=Rt.object,fn=Rt.geometry,ft=Rt.material,Ye=Rt.group;if(ft.side===Gi&&_t.layers.test(le.layers)){const ii=ft.side;ft.side=In,ft.needsUpdate=!0,Ka(_t,oe,le,fn,ft,Ye),ft.side=ii,ft.needsUpdate=!0,ot=!0}}ot===!0&&(D.updateMultisampleRenderTarget(Ce),D.updateRenderTargetMipmap(Ce))}C.setRenderTarget(Xe),C.setClearColor(ue,pe),rt!==void 0&&(le.viewport=rt),C.toneMapping=Ve}function Ki(N,q,oe){const le=q.isScene===!0?q.overrideMaterial:null;for(let $=0,Ce=N.length;$<Ce;$++){const Te=N[$],Xe=Te.object,Ve=Te.geometry,rt=le===null?Te.material:le,ot=Te.group;Xe.layers.test(oe.layers)&&Ka(Xe,q,oe,Ve,rt,ot)}}function Ka(N,q,oe,le,$,Ce){N.onBeforeRender(C,q,oe,le,$,Ce),N.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),$.onBeforeRender(C,q,oe,le,N,Ce),$.transparent===!0&&$.side===Gi&&$.forceSinglePass===!1?($.side=In,$.needsUpdate=!0,C.renderBufferDirect(oe,q,le,$,N,Ce),$.side=Tr,$.needsUpdate=!0,C.renderBufferDirect(oe,q,le,$,N,Ce),$.side=Gi):C.renderBufferDirect(oe,q,le,$,N,Ce),N.onAfterRender(C,q,oe,le,$,Ce)}function ns(N,q,oe){q.isScene!==!0&&(q=Tt);const le=Ge.get(N),$=m.state.lights,Ce=m.state.shadowsArray,Te=$.state.version,Xe=ze.getParameters(N,$.state,Ce,q,oe),Ve=ze.getProgramCacheKey(Xe);let rt=le.programs;le.environment=N.isMeshStandardMaterial?q.environment:null,le.fog=q.fog,le.envMap=(N.isMeshStandardMaterial?R:T).get(N.envMap||le.environment),le.envMapRotation=le.environment!==null&&N.envMap===null?q.environmentRotation:N.envMapRotation,rt===void 0&&(N.addEventListener("dispose",We),rt=new Map,le.programs=rt);let ot=rt.get(Ve);if(ot!==void 0){if(le.currentProgram===ot&&le.lightsStateVersion===Te)return _i(N,Xe),ot}else Xe.uniforms=ze.getUniforms(N),N.onBeforeCompile(Xe,C),ot=ze.acquireProgram(Xe,Ve),rt.set(Ve,ot),le.uniforms=Xe.uniforms;const qe=le.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(qe.clippingPlanes=be.uniform),_i(N,Xe),le.needsLights=Hl(N),le.lightsStateVersion=Te,le.needsLights&&(qe.ambientLightColor.value=$.state.ambient,qe.lightProbe.value=$.state.probe,qe.directionalLights.value=$.state.directional,qe.directionalLightShadows.value=$.state.directionalShadow,qe.spotLights.value=$.state.spot,qe.spotLightShadows.value=$.state.spotShadow,qe.rectAreaLights.value=$.state.rectArea,qe.ltc_1.value=$.state.rectAreaLTC1,qe.ltc_2.value=$.state.rectAreaLTC2,qe.pointLights.value=$.state.point,qe.pointLightShadows.value=$.state.pointShadow,qe.hemisphereLights.value=$.state.hemi,qe.directionalShadowMap.value=$.state.directionalShadowMap,qe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,qe.spotShadowMap.value=$.state.spotShadowMap,qe.spotLightMatrix.value=$.state.spotLightMatrix,qe.spotLightMap.value=$.state.spotLightMap,qe.pointShadowMap.value=$.state.pointShadowMap,qe.pointShadowMatrix.value=$.state.pointShadowMatrix),le.currentProgram=ot,le.uniformsList=null,ot}function Za(N){if(N.uniformsList===null){const q=N.currentProgram.getUniforms();N.uniformsList=Dl.seqWithValue(q.seq,N.uniforms)}return N.uniformsList}function _i(N,q){const oe=Ge.get(N);oe.outputColorSpace=q.outputColorSpace,oe.batching=q.batching,oe.batchingColor=q.batchingColor,oe.instancing=q.instancing,oe.instancingColor=q.instancingColor,oe.instancingMorph=q.instancingMorph,oe.skinning=q.skinning,oe.morphTargets=q.morphTargets,oe.morphNormals=q.morphNormals,oe.morphColors=q.morphColors,oe.morphTargetsCount=q.morphTargetsCount,oe.numClippingPlanes=q.numClippingPlanes,oe.numIntersection=q.numClipIntersection,oe.vertexAlphas=q.vertexAlphas,oe.vertexTangents=q.vertexTangents,oe.toneMapping=q.toneMapping}function Qa(N,q,oe,le,$){q.isScene!==!0&&(q=Tt),D.resetTextureUnits();const Ce=q.fog,Te=le.isMeshStandardMaterial?q.environment:null,Xe=V===null?C.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Zs,Ve=(le.isMeshStandardMaterial?R:T).get(le.envMap||Te),rt=le.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,ot=!!oe.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),qe=!!oe.morphAttributes.position,yt=!!oe.morphAttributes.normal,Rt=!!oe.morphAttributes.color;let _t=br;le.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(_t=C.toneMapping);const fn=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,ft=fn!==void 0?fn.length:0,Ye=Ge.get(le),ii=m.state.lights;if(ge===!0&&(Ee===!0||N!==A)){const Sn=N===A&&le.id===P;be.setState(le,N,Sn)}let At=!1;le.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==ii.state.version||Ye.outputColorSpace!==Xe||$.isBatchedMesh&&Ye.batching===!1||!$.isBatchedMesh&&Ye.batching===!0||$.isBatchedMesh&&Ye.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ye.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ye.instancing===!1||!$.isInstancedMesh&&Ye.instancing===!0||$.isSkinnedMesh&&Ye.skinning===!1||!$.isSkinnedMesh&&Ye.skinning===!0||$.isInstancedMesh&&Ye.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ye.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ye.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ye.instancingMorph===!1&&$.morphTexture!==null||Ye.envMap!==Ve||le.fog===!0&&Ye.fog!==Ce||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==be.numPlanes||Ye.numIntersection!==be.numIntersection)||Ye.vertexAlphas!==rt||Ye.vertexTangents!==ot||Ye.morphTargets!==qe||Ye.morphNormals!==yt||Ye.morphColors!==Rt||Ye.toneMapping!==_t||Ye.morphTargetsCount!==ft)&&(At=!0):(At=!0,Ye.__version=le.version);let pn=Ye.currentProgram;At===!0&&(pn=ns(le,q,$));let ri=!1,Qt=!1,yi=!1;const Ft=pn.getUniforms(),Wn=Ye.uniforms;if(Ze.useProgram(pn.program)&&(ri=!0,Qt=!0,yi=!0),le.id!==P&&(P=le.id,Qt=!0),ri||A!==N){Ze.buffers.depth.getReversed()?(_e.copy(N.projectionMatrix),Gv(_e),Wv(_e),Ft.setValue(X,"projectionMatrix",_e)):Ft.setValue(X,"projectionMatrix",N.projectionMatrix),Ft.setValue(X,"viewMatrix",N.matrixWorldInverse);const Xn=Ft.map.cameraPosition;Xn!==void 0&&Xn.setValue(X,Le.setFromMatrixPosition(N.matrixWorld)),lt.logarithmicDepthBuffer&&Ft.setValue(X,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Ft.setValue(X,"isOrthographic",N.isOrthographicCamera===!0),A!==N&&(A=N,Qt=!0,yi=!0)}if($.isSkinnedMesh){Ft.setOptional(X,$,"bindMatrix"),Ft.setOptional(X,$,"bindMatrixInverse");const Sn=$.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),Ft.setValue(X,"boneTexture",Sn.boneTexture,D))}$.isBatchedMesh&&(Ft.setOptional(X,$,"batchingTexture"),Ft.setValue(X,"batchingTexture",$._matricesTexture,D),Ft.setOptional(X,$,"batchingIdTexture"),Ft.setValue(X,"batchingIdTexture",$._indirectTexture,D),Ft.setOptional(X,$,"batchingColorTexture"),$._colorsTexture!==null&&Ft.setValue(X,"batchingColorTexture",$._colorsTexture,D));const Ci=oe.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&tt.update($,oe,pn),(Qt||Ye.receiveShadow!==$.receiveShadow)&&(Ye.receiveShadow=$.receiveShadow,Ft.setValue(X,"receiveShadow",$.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Wn.envMap.value=Ve,Wn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&q.environment!==null&&(Wn.envMapIntensity.value=q.environmentIntensity),Qt&&(Ft.setValue(X,"toneMappingExposure",C.toneMappingExposure),Ye.needsLights&&Ja(Wn,yi),Ce&&le.fog===!0&&De.refreshFogUniforms(Wn,Ce),De.refreshMaterialUniforms(Wn,le,F,he,m.state.transmissionRenderTarget[N.id]),Dl.upload(X,Za(Ye),Wn,D)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Dl.upload(X,Za(Ye),Wn,D),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Ft.setValue(X,"center",$.center),Ft.setValue(X,"modelViewMatrix",$.modelViewMatrix),Ft.setValue(X,"normalMatrix",$.normalMatrix),Ft.setValue(X,"modelMatrix",$.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){const Sn=le.uniformsGroups;for(let Xn=0,bn=Sn.length;Xn<bn;Xn++){const eo=Sn[Xn];W.update(eo,pn),W.bind(eo,pn)}}return pn}function Ja(N,q){N.ambientLightColor.needsUpdate=q,N.lightProbe.needsUpdate=q,N.directionalLights.needsUpdate=q,N.directionalLightShadows.needsUpdate=q,N.pointLights.needsUpdate=q,N.pointLightShadows.needsUpdate=q,N.spotLights.needsUpdate=q,N.spotLightShadows.needsUpdate=q,N.rectAreaLights.needsUpdate=q,N.hemisphereLights.needsUpdate=q}function Hl(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(N,q,oe){Ge.get(N.texture).__webglTexture=q,Ge.get(N.depthTexture).__webglTexture=oe;const le=Ge.get(N);le.__hasExternalTextures=!0,le.__autoAllocateDepthBuffer=oe===void 0,le.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,q){const oe=Ge.get(N);oe.__webglFramebuffer=q,oe.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(N,q=0,oe=0){V=N,B=q,O=oe;let le=!0,$=null,Ce=!1,Te=!1;if(N){const Ve=Ge.get(N);if(Ve.__useDefaultFramebuffer!==void 0)Ze.bindFramebuffer(X.FRAMEBUFFER,null),le=!1;else if(Ve.__webglFramebuffer===void 0)D.setupRenderTarget(N);else if(Ve.__hasExternalTextures)D.rebindTextures(N,Ge.get(N.texture).__webglTexture,Ge.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const qe=N.depthTexture;if(Ve.__boundDepthTexture!==qe){if(qe!==null&&Ge.has(qe)&&(N.width!==qe.image.width||N.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(N)}}const rt=N.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(Te=!0);const ot=Ge.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ot[q])?$=ot[q][oe]:$=ot[q],Ce=!0):N.samples>0&&D.useMultisampledRTT(N)===!1?$=Ge.get(N).__webglMultisampledFramebuffer:Array.isArray(ot)?$=ot[oe]:$=ot,I.copy(N.viewport),re.copy(N.scissor),ee=N.scissorTest}else I.copy(j).multiplyScalar(F).floor(),re.copy(ie).multiplyScalar(F).floor(),ee=Re;if(Ze.bindFramebuffer(X.FRAMEBUFFER,$)&&le&&Ze.drawBuffers(N,$),Ze.viewport(I),Ze.scissor(re),Ze.setScissorTest(ee),Ce){const Ve=Ge.get(N.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ve.__webglTexture,oe)}else if(Te){const Ve=Ge.get(N.texture),rt=q||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ve.__webglTexture,oe||0,rt)}P=-1},this.readRenderTargetPixels=function(N,q,oe,le,$,Ce,Te){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Ge.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Te!==void 0&&(Xe=Xe[Te]),Xe){Ze.bindFramebuffer(X.FRAMEBUFFER,Xe);try{const Ve=N.texture,rt=Ve.format,ot=Ve.type;if(!lt.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=N.width-le&&oe>=0&&oe<=N.height-$&&X.readPixels(q,oe,le,$,nt.convert(rt),nt.convert(ot),Ce)}finally{const Ve=V!==null?Ge.get(V).__webglFramebuffer:null;Ze.bindFramebuffer(X.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(N,q,oe,le,$,Ce,Te){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Ge.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Te!==void 0&&(Xe=Xe[Te]),Xe){const Ve=N.texture,rt=Ve.format,ot=Ve.type;if(!lt.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=N.width-le&&oe>=0&&oe<=N.height-$){Ze.bindFramebuffer(X.FRAMEBUFFER,Xe);const qe=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,qe),X.bufferData(X.PIXEL_PACK_BUFFER,Ce.byteLength,X.STREAM_READ),X.readPixels(q,oe,le,$,nt.convert(rt),nt.convert(ot),0);const yt=V!==null?Ge.get(V).__webglFramebuffer:null;Ze.bindFramebuffer(X.FRAMEBUFFER,yt);const Rt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Hv(X,Rt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,qe),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ce),X.deleteBuffer(qe),X.deleteSync(Rt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,q=null,oe=0){N.isTexture!==!0&&(Ba("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,N=arguments[1]);const le=Math.pow(2,-oe),$=Math.floor(N.image.width*le),Ce=Math.floor(N.image.height*le),Te=q!==null?q.x:0,Xe=q!==null?q.y:0;D.setTexture2D(N,0),X.copyTexSubImage2D(X.TEXTURE_2D,oe,0,0,Te,Xe,$,Ce),Ze.unbindTexture()},this.copyTextureToTexture=function(N,q,oe=null,le=null,$=0){N.isTexture!==!0&&(Ba("WebGLRenderer: copyTextureToTexture function signature has changed."),le=arguments[0]||null,N=arguments[1],q=arguments[2],$=arguments[3]||0,oe=null);let Ce,Te,Xe,Ve,rt,ot,qe,yt,Rt;const _t=N.isCompressedTexture?N.mipmaps[$]:N.image;oe!==null?(Ce=oe.max.x-oe.min.x,Te=oe.max.y-oe.min.y,Xe=oe.isBox3?oe.max.z-oe.min.z:1,Ve=oe.min.x,rt=oe.min.y,ot=oe.isBox3?oe.min.z:0):(Ce=_t.width,Te=_t.height,Xe=_t.depth||1,Ve=0,rt=0,ot=0),le!==null?(qe=le.x,yt=le.y,Rt=le.z):(qe=0,yt=0,Rt=0);const fn=nt.convert(q.format),ft=nt.convert(q.type);let Ye;q.isData3DTexture?(D.setTexture3D(q,0),Ye=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(D.setTexture2DArray(q,0),Ye=X.TEXTURE_2D_ARRAY):(D.setTexture2D(q,0),Ye=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);const ii=X.getParameter(X.UNPACK_ROW_LENGTH),At=X.getParameter(X.UNPACK_IMAGE_HEIGHT),pn=X.getParameter(X.UNPACK_SKIP_PIXELS),ri=X.getParameter(X.UNPACK_SKIP_ROWS),Qt=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,_t.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,_t.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Ve),X.pixelStorei(X.UNPACK_SKIP_ROWS,rt),X.pixelStorei(X.UNPACK_SKIP_IMAGES,ot);const yi=N.isDataArrayTexture||N.isData3DTexture,Ft=q.isDataArrayTexture||q.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){const Wn=Ge.get(N),Ci=Ge.get(q),Sn=Ge.get(Wn.__renderTarget),Xn=Ge.get(Ci.__renderTarget);Ze.bindFramebuffer(X.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Ze.bindFramebuffer(X.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let bn=0;bn<Xe;bn++)yi&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ge.get(N).__webglTexture,$,ot+bn),N.isDepthTexture?(Ft&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ge.get(q).__webglTexture,$,Rt+bn),X.blitFramebuffer(Ve,rt,Ce,Te,qe,yt,Ce,Te,X.DEPTH_BUFFER_BIT,X.NEAREST)):Ft?X.copyTexSubImage3D(Ye,$,qe,yt,Rt+bn,Ve,rt,Ce,Te):X.copyTexSubImage2D(Ye,$,qe,yt,Rt+bn,Ve,rt,Ce,Te);Ze.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ft?N.isDataTexture||N.isData3DTexture?X.texSubImage3D(Ye,$,qe,yt,Rt,Ce,Te,Xe,fn,ft,_t.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(Ye,$,qe,yt,Rt,Ce,Te,Xe,fn,_t.data):X.texSubImage3D(Ye,$,qe,yt,Rt,Ce,Te,Xe,fn,ft,_t):N.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,$,qe,yt,Ce,Te,fn,ft,_t.data):N.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,$,qe,yt,_t.width,_t.height,fn,_t.data):X.texSubImage2D(X.TEXTURE_2D,$,qe,yt,Ce,Te,fn,ft,_t);X.pixelStorei(X.UNPACK_ROW_LENGTH,ii),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,At),X.pixelStorei(X.UNPACK_SKIP_PIXELS,pn),X.pixelStorei(X.UNPACK_SKIP_ROWS,ri),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Qt),$===0&&q.generateMipmaps&&X.generateMipmap(Ye),Ze.unbindTexture()},this.copyTextureToTexture3D=function(N,q,oe=null,le=null,$=0){return N.isTexture!==!0&&(Ba("WebGLRenderer: copyTextureToTexture3D function signature has changed."),oe=arguments[0]||null,le=arguments[1]||null,N=arguments[2],q=arguments[3],$=arguments[4]||0),Ba('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,q,oe,le,$)},this.initRenderTarget=function(N){Ge.get(N).__webglFramebuffer===void 0&&D.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?D.setTextureCube(N,0):N.isData3DTexture?D.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?D.setTexture2DArray(N,0):D.setTexture2D(N,0),Ze.unbindTexture()},this.resetState=function(){B=0,O=0,V=null,Ze.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=bt._getDrawingBufferColorSpace(e),n.unpackColorSpace=bt._getUnpackColorSpace()}}class lh{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new gt(e),this.density=n}clone(){return new lh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class tE extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Xx extends Js{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Fl=new ne,kl=new ne,Hm=new Vt,ja=new rh,bl=new Bl,nd=new ne,Gm=new ne;class nE extends dn{constructor(e=new vi,n=new Xx){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,r=[0];for(let l=1,u=n.count;l<u;l++)Fl.fromBufferAttribute(n,l-1),kl.fromBufferAttribute(n,l),r[l]=r[l-1],r[l]+=Fl.distanceTo(kl);e.setAttribute("lineDistance",new hn(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const r=this.geometry,l=this.matrixWorld,u=e.params.Line.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),bl.copy(r.boundingSphere),bl.applyMatrix4(l),bl.radius+=u,e.ray.intersectsSphere(bl)===!1)return;Hm.copy(l).invert(),ja.copy(e.ray).applyMatrix4(Hm);const f=u/((this.scale.x+this.scale.y+this.scale.z)/3),p=f*f,g=this.isLineSegments?2:1,y=r.index,v=r.attributes.position;if(y!==null){const M=Math.max(0,d.start),b=Math.min(y.count,d.start+d.count);for(let w=M,S=b-1;w<S;w+=g){const m=y.getX(w),U=y.getX(w+1),L=Tl(this,e,ja,p,m,U);L&&n.push(L)}if(this.isLineLoop){const w=y.getX(b-1),S=y.getX(M),m=Tl(this,e,ja,p,w,S);m&&n.push(m)}}else{const M=Math.max(0,d.start),b=Math.min(v.count,d.start+d.count);for(let w=M,S=b-1;w<S;w+=g){const m=Tl(this,e,ja,p,w,w+1);m&&n.push(m)}if(this.isLineLoop){const w=Tl(this,e,ja,p,b-1,M);w&&n.push(w)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const l=n[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const f=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=u}}}}}function Tl(s,e,n,r,l,u){const d=s.geometry.attributes.position;if(Fl.fromBufferAttribute(d,l),kl.fromBufferAttribute(d,u),n.distanceSqToSegment(Fl,kl,nd,Gm)>r)return;nd.applyMatrix4(s.matrixWorld);const p=e.ray.origin.distanceTo(nd);if(!(p<e.near||p>e.far))return{distance:p,point:Gm.clone().applyMatrix4(s.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:s}}const Wm=new ne,Xm=new ne;class iE extends nE{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,r=[];for(let l=0,u=n.count;l<u;l+=2)Wm.fromBufferAttribute(n,l),Xm.fromBufferAttribute(n,l+1),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+Wm.distanceTo(Xm);e.setAttribute("lineDistance",new hn(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ch extends vi{constructor(e=1,n=32,r=16,l=0,u=Math.PI*2,d=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:r,phiStart:l,phiLength:u,thetaStart:d,thetaLength:f},n=Math.max(3,Math.floor(n)),r=Math.max(2,Math.floor(r));const p=Math.min(d+f,Math.PI);let g=0;const y=[],_=new ne,v=new ne,M=[],b=[],w=[],S=[];for(let m=0;m<=r;m++){const U=[],L=m/r;let C=0;m===0&&d===0?C=.5/n:m===r&&p===Math.PI&&(C=-.5/n);for(let Q=0;Q<=n;Q++){const B=Q/n;_.x=-e*Math.cos(l+B*u)*Math.sin(d+L*f),_.y=e*Math.cos(d+L*f),_.z=e*Math.sin(l+B*u)*Math.sin(d+L*f),b.push(_.x,_.y,_.z),v.copy(_).normalize(),w.push(v.x,v.y,v.z),S.push(B+C,1-L),U.push(g++)}y.push(U)}for(let m=0;m<r;m++)for(let U=0;U<n;U++){const L=y[m][U+1],C=y[m][U],Q=y[m+1][U],B=y[m+1][U+1];(m!==0||d>0)&&M.push(L,C,B),(m!==r-1||p<Math.PI)&&M.push(C,Q,B)}this.setIndex(M),this.setAttribute("position",new hn(b,3)),this.setAttribute("normal",new hn(w,3)),this.setAttribute("uv",new hn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ch(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class uh extends vi{constructor(e=1,n=.4,r=12,l=48,u=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:r,tubularSegments:l,arc:u},r=Math.floor(r),l=Math.floor(l);const d=[],f=[],p=[],g=[],y=new ne,_=new ne,v=new ne;for(let M=0;M<=r;M++)for(let b=0;b<=l;b++){const w=b/l*u,S=M/r*Math.PI*2;_.x=(e+n*Math.cos(S))*Math.cos(w),_.y=(e+n*Math.cos(S))*Math.sin(w),_.z=n*Math.sin(S),f.push(_.x,_.y,_.z),y.x=e*Math.cos(w),y.y=e*Math.sin(w),v.subVectors(_,y).normalize(),p.push(v.x,v.y,v.z),g.push(b/l),g.push(M/r)}for(let M=1;M<=r;M++)for(let b=1;b<=l;b++){const w=(l+1)*M+b-1,S=(l+1)*(M-1)+b-1,m=(l+1)*(M-1)+b,U=(l+1)*M+b;d.push(w,S,U),d.push(S,m,U)}this.setIndex(d),this.setAttribute("position",new hn(f,3)),this.setAttribute("normal",new hn(p,3)),this.setAttribute("uv",new hn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Mr extends Js{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nx,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qx extends dn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}const id=new Vt,qm=new ne,$m=new ne;class rE{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ah,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,r=this.matrix;qm.setFromMatrixPosition(e.matrixWorld),n.position.copy(qm),$m.setFromMatrixPosition(e.target.matrixWorld),n.lookAt($m),n.updateMatrixWorld(),id.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(id),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(id)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class sE extends rE{constructor(){super(new Bx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rd extends qx{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new sE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class aE extends qx{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}const Ym=new Vt;class oE{constructor(e,n,r=0,l=1/0){this.ray=new rh(e,n),this.near=r,this.far=l,this.camera=null,this.layers=new sh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Ym.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ym),this}intersectObject(e,n=!0,r=[]){return qd(e,this,r,n),r.sort(Km),r}intersectObjects(e,n=!0,r=[]){for(let l=0,u=e.length;l<u;l++)qd(e[l],this,r,n);return r.sort(Km),r}}function Km(s,e){return s.distance-e.distance}function qd(s,e,n,r){let l=!0;if(s.layers.test(e.layers)&&s.raycast(e,n)===!1&&(l=!1),l===!0&&r===!0){const u=s.children;for(let d=0,f=u.length;d<f;d++)qd(u[d],e,n,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zd);function Zm(s,e=0){let n=e;for(let r=0;r<s.length;r++)n=(n<<5)-n+s.charCodeAt(r),n|=0;return(n&2147483647)%1e4/1e4}const lE=({initialPackage:s,onClearInitialPackage:e})=>{const n=Me.useRef(null),[r,l]=Me.useState(null),[u,d]=Me.useState(!0),[f,p]=Me.useState("runtime_induced"),[g,y]=Me.useState(400),[_,v]=Me.useState(""),[M,b]=Me.useState([]),[w,S]=Me.useState(s||null),[m,U]=Me.useState(null),[L,C]=Me.useState(!1),[Q,B]=Me.useState(null),[O,V]=Me.useState("all");Me.useEffect(()=>{d(!0),tn.get3DGraphData(f,g,w||void 0).then(I=>{l(I),d(!1)}).catch(I=>{console.error("Graph fetch failed:",I),d(!1)})},[f,g,w]),Me.useEffect(()=>{w?tn.getPackageDetail(w).then(I=>U(I)).catch(()=>U(null)):U(null)},[w]);const P=I=>{const re=I.target.value;v(re),re.trim().length>1?tn.searchPackages(re).then(ee=>b(ee.results)).catch(()=>b([])):b([])},A=I=>{S(I),v(""),b([]),V("all"),e&&e()};return Me.useEffect(()=>{if(L||!r||!n.current)return;const I=n.current,re=I.clientWidth,ee=I.clientHeight,ue=new tE;ue.background=new gt(460812),ue.fog=new lh(460812,.0014);const pe=new ti(55,re/ee,.1,2500);pe.position.set(0,0,420);const G=new aE(2106419,1.5);ue.add(G);const he=new rd(16777215,2.2);he.position.set(200,350,400),ue.add(he);const F=new rd(13958962,1.4);F.position.set(-350,-250,-250),ue.add(F);const ce=new rd(9133302,1.2);ce.position.set(100,-300,200),ue.add(ce);const te=new eE({antialias:!0,powerPreference:"high-performance"});te.setSize(re,ee),te.setPixelRatio(Math.min(window.devicePixelRatio,2)),I.innerHTML="",I.appendChild(te.domElement);const j=r.nodes,ie=r.links,Re=new Map,K=new Set,ge=new Set;w&&ie.forEach(fe=>{fe.source===w&&K.add(fe.target),fe.target===w&&ge.add(fe.source)});const Ee=j.length;j.forEach((fe,Y)=>{const ve=60+Y/Math.max(1,Ee-1)*260,Ne=Zm(fe.id,1),We=Zm(fe.id,2),ut=Math.acos(2*Ne-1),Et=2*Math.PI*We;let it=Math.max(2.2,Math.min(8.5,1.8+Math.log(fe.in_degree+1)*2.2));fe.is_positive&&(it=8),fe.id===w&&(it=11),Re.set(fe.id,{x:ve*Math.sin(ut)*Math.cos(Et),y:ve*Math.sin(ut)*Math.sin(Et),z:ve*Math.cos(ut),node:fe,scale:it})});const _e=Array.from(Re.values());for(let fe=0;fe<25;fe++){for(let Y=0;Y<_e.length;Y++){const se=Math.min(_e.length,Y+20);for(let ve=Y+1;ve<se;ve++){const Ne=_e[Y],We=_e[ve],ut=We.x-Ne.x,Et=We.y-Ne.y,it=We.z-Ne.z,Bt=ut*ut+Et*Et+it*it+80,Wt=180/Bt,Fn=Math.sqrt(Bt),ni=ut/Fn*Wt,Hn=Et/Fn*Wt,Gn=it/Fn*Wt;Ne.x-=ni,Ne.y-=Hn,Ne.z-=Gn,We.x+=ni,We.y+=Hn,We.z+=Gn}}ie.forEach(Y=>{const se=Re.get(Y.source),ve=Re.get(Y.target);if(se&&ve){const Ne=ve.x-se.x,We=ve.y-se.y,ut=ve.z-se.z,Et=Math.sqrt(Ne*Ne+We*We+ut*ut)+.1,it=(Et-45)*.04,Bt=Ne/Et*it,Wt=We/Et*it,Fn=ut/Et*it;se.x+=Bt,se.y+=Wt,se.z+=Fn,ve.x-=Bt,ve.y-=Wt,ve.z-=Fn}})}const Pe=new ch(1,16,16),Le=[],Ke=new Mr({color:16718453,roughness:.22,metalness:.12,emissive:5570594}),Tt=new Mr({color:13958962,roughness:.25,metalness:.18}),dt=new Mr({color:3718648,roughness:.3,metalness:.1}),Nt=new Mr({color:12616956,roughness:.3,metalness:.1}),X=new Mr({color:4674921,roughness:.45,metalness:.2}),$t=new Mr({color:1316642,roughness:.85,transparent:!0,opacity:.25});Re.forEach((fe,Y)=>{let se=X;const ve=Y===w,Ne=K.has(Y),We=ge.has(Y);w?ve?se=new Mr({color:13958962,roughness:.15,metalness:.25,emissive:3359744}):O==="dependencies"?se=Ne?dt:$t:O==="dependents"?se=We?Nt:$t:Ne?se=dt:We?se=Nt:fe.node.is_positive?se=Ke:se=$t:fe.node.is_positive?se=Ke:fe.node.in_degree>=18?se=Tt:se=X;const ut=new xi(Pe,se);if(ut.position.set(fe.x,fe.y,fe.z),ut.scale.set(fe.scale,fe.scale,fe.scale),ut.userData={id:Y,name:fe.node.name,node:fe.node},ue.add(ut),Le.push(ut),ve){const Et=new uh(fe.scale*1.5,.35,12,36),it=new Mr({color:13958962,emissive:3359744,roughness:.15,metalness:.3}),Bt=new xi(Et,it);Bt.position.set(fe.x,fe.y,fe.z),Bt.rotation.x=Math.PI/3,ue.add(Bt)}});const ct=[],lt=[],Ze=new gt(1580848),St=new gt(13958962),Ge=new gt(16718453),D=new gt(658709);ie.forEach(fe=>{const Y=Re.get(fe.source),se=Re.get(fe.target);if(Y&&se){ct.push(Y.x,Y.y,Y.z),ct.push(se.x,se.y,se.z);let ve=Ze;w&&(fe.source===w?ve=St:fe.target===w?ve=Ge:ve=D),lt.push(ve.r,ve.g,ve.b),lt.push(ve.r,ve.g,ve.b)}});const T=new vi;T.setAttribute("position",new hn(ct,3)),T.setAttribute("color",new hn(lt,3));const R=new Xx({vertexColors:!0,transparent:!0,opacity:w?.7:.25}),de=new iE(T,R);ue.add(de);let xe=!1,me={x:0,y:0},ze=0,De=0;const Ue=new oE,at=new Pt,be=fe=>{xe=!0,me={x:fe.clientX,y:fe.clientY}},ke=fe=>{const Y=I.getBoundingClientRect();if(Y.width>0&&Y.height>0&&(at.x=(fe.clientX-Y.left)/Y.width*2-1,at.y=-((fe.clientY-Y.top)/Y.height)*2+1),xe){const ve=fe.clientX-me.x,Ne=fe.clientY-me.y;De+=ve*.004,ze+=Ne*.004,me={x:fe.clientX,y:fe.clientY}}Ue.setFromCamera(at,pe);const se=Ue.intersectObjects(Le);if(se.length>0){const ve=se[0].object.userData.node;B({name:ve.name,in_deg:ve.in_degree,pr:ve.pagerank,is_pos:ve.is_positive}),I.style.cursor="pointer"}else B(null),I.style.cursor="grab"},Qe=()=>{xe=!1},tt=fe=>{const Y=I.getBoundingClientRect();Y.width>0&&Y.height>0&&(at.x=(fe.clientX-Y.left)/Y.width*2-1,at.y=-((fe.clientY-Y.top)/Y.height)*2+1),Ue.setFromCamera(at,pe);const se=Ue.intersectObjects(Le);if(se.length>0){const ve=se[0].object.userData.name;S(ve)}},je=fe=>{fe.preventDefault(),pe.position.z=Math.max(70,Math.min(1200,pe.position.z+fe.deltaY*.45))};I.addEventListener("mousedown",be),window.addEventListener("mousemove",ke),window.addEventListener("mouseup",Qe),I.addEventListener("click",tt),I.addEventListener("wheel",je,{passive:!1});const ht=()=>{if(!I||!te||!pe)return;const fe=I.clientWidth,Y=I.clientHeight;fe<=0||Y<=0||(pe.aspect=fe/Y,pe.updateProjectionMatrix(),te.setSize(fe,Y,!1))},nt=new ResizeObserver(()=>{ht()});nt.observe(I),window.addEventListener("resize",ht);let Mt;const W=()=>{Mt=requestAnimationFrame(W),xe||(De+=8e-4),ue.rotation.y=De,ue.rotation.x=ze,te.render(ue,pe)};return W(),()=>{cancelAnimationFrame(Mt),nt.disconnect(),window.removeEventListener("resize",ht),I.removeEventListener("mousedown",be),window.removeEventListener("mousemove",ke),window.removeEventListener("mouseup",Qe),I.removeEventListener("click",tt),I.removeEventListener("wheel",je),te.dispose(),I.contains(te.domElement)&&I.removeChild(te.domElement)}},[r,L,w,O]),a.jsxs("div",{className:"space-y-4 animate-fadeIn pb-8",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"text-xl font-bold tracking-tight text-white font-mono flex items-center gap-2",children:[a.jsx(sx,{className:"w-5 h-5 text-[#D4FF32]"}),"SCULPTURAL TOPOLOGY UNIVERSE // 3D"]}),a.jsxs("p",{className:"text-xs text-slate-400",children:["Deterministic force-directed topological simulation • ",(r==null?void 0:r.rendered_nodes_count)||0," nodes rendered"]})]}),a.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[a.jsxs("div",{className:"bg-[#0B0D14] border border-white/10 rounded-lg p-0.5 flex text-xs",children:[a.jsx("button",{onClick:()=>p("runtime_induced"),className:`px-2.5 py-1 rounded font-mono transition-colors ${f==="runtime_induced"?"bg-[#D4FF32]/20 text-[#D4FF32] font-semibold":"text-slate-400 hover:text-white"}`,children:"Runtime (2,223 Edges)"}),a.jsx("button",{onClick:()=>p("all"),className:`px-2.5 py-1 rounded font-mono transition-colors ${f==="all"?"bg-[#D4FF32]/20 text-[#D4FF32] font-semibold":"text-slate-400 hover:text-white"}`,children:"All Declarations (14,328 Edges)"})]}),a.jsxs("select",{value:g,onChange:I=>y(Number(I.target.value)),className:"bg-[#0B0D14] border border-white/10 rounded-lg px-2.5 py-1 text-xs text-slate-300 font-mono focus:outline-none focus:border-[#D4FF32]",children:[a.jsx("option",{value:200,children:"200 Hubs"}),a.jsx("option",{value:400,children:"400 Nodes (Optimal)"}),a.jsx("option",{value:800,children:"800 Nodes"}),a.jsx("option",{value:1e3,children:"1,000 Canonical"})]}),a.jsxs("button",{onClick:()=>C(!L),className:"btn-secondary text-xs px-2.5 py-1 flex items-center gap-1.5",children:[a.jsx(K0,{className:"w-3.5 h-3.5 text-slate-400"}),L?"3D Universe":"2D Table Mode"]})]})]}),a.jsxs("div",{className:"flex flex-col lg:flex-row gap-5 items-stretch w-full",children:[a.jsxs("div",{className:"flex-1 min-w-0 relative glass-panel overflow-hidden flex flex-col h-[650px] lg:h-[calc(100vh-230px)] min-h-[580px] max-h-[880px]",children:[a.jsxs("div",{className:"absolute top-3 left-3 right-3 z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pointer-events-none",children:[a.jsxs("div",{className:"relative pointer-events-auto w-full sm:w-72",children:[a.jsxs("div",{className:"flex items-center bg-[#07080C]/90 backdrop-blur-md border border-white/10 rounded-xl px-3 py-1.5 shadow-xl",children:[a.jsx(ox,{className:"w-3.5 h-3.5 text-slate-400 mr-2 shrink-0"}),a.jsx("input",{type:"text",placeholder:"Search package (e.g. hoek, chalk)...",value:_,onChange:P,className:"bg-transparent border-none text-xs text-white placeholder-slate-500 focus:outline-none w-full font-mono"}),_&&a.jsx("button",{onClick:()=>v(""),className:"text-slate-500 hover:text-slate-300",children:a.jsx(fx,{className:"w-3 h-3"})})]}),M.length>0&&a.jsx("div",{className:"absolute top-full left-0 right-0 mt-1.5 bg-[#0B0D14] border border-white/10 rounded-xl max-h-52 overflow-y-auto shadow-2xl z-30",children:M.map(I=>a.jsxs("div",{onClick:()=>A(I),className:"px-3 py-2 text-xs font-mono text-slate-300 hover:bg-[#D4FF32]/20 hover:text-[#D4FF32] cursor-pointer border-b border-white/5 flex items-center justify-between",children:[a.jsx("span",{children:I}),a.jsx(Oa,{className:"w-3 h-3 opacity-50"})]},I))})]}),a.jsxs("div",{className:"pointer-events-auto bg-[#07080C]/90 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl text-[10px] font-mono text-slate-300 flex items-center gap-3 shadow-xl",children:[a.jsxs("span",{className:"flex items-center gap-1.5",children:[a.jsx("span",{className:"w-2 h-2 rounded-full bg-[#FF1A75]"})," Verified Vuln (6)"]}),a.jsxs("span",{className:"flex items-center gap-1.5",children:[a.jsx("span",{className:"w-2 h-2 rounded-full bg-[#D4FF32]"})," Structural Hub (≥18)"]}),a.jsxs("span",{className:"flex items-center gap-1.5",children:[a.jsx("span",{className:"w-2 h-2 rounded-full bg-[#475569]"})," Standard Package"]})]})]}),w&&!L&&a.jsxs("div",{className:"absolute top-14 left-3 z-10 flex items-center gap-1.5 bg-[#07080C]/90 backdrop-blur-md border border-white/10 p-1 rounded-lg text-[10px] font-mono shadow-xl",children:[a.jsx("span",{className:"text-slate-400 px-1.5",children:"Highlight:"}),a.jsx("button",{onClick:()=>V("all"),className:`px-2 py-0.5 rounded transition-colors ${O==="all"?"bg-[#D4FF32]/20 text-[#D4FF32] font-bold":"text-slate-400 hover:text-white"}`,children:"All Neighbors"}),a.jsx("button",{onClick:()=>V("dependencies"),className:`px-2 py-0.5 rounded transition-colors ${O==="dependencies"?"bg-sky-500/20 text-sky-300 font-bold":"text-slate-400 hover:text-white"}`,children:"Dependencies (Out)"}),a.jsx("button",{onClick:()=>V("dependents"),className:`px-2 py-0.5 rounded transition-colors ${O==="dependents"?"bg-[#FF1A75]/20 text-[#FF4D94] font-bold":"text-slate-400 hover:text-white"}`,children:"Dependents (In)"})]}),Q&&a.jsxs("div",{className:"absolute bottom-12 left-4 z-20 pointer-events-none bg-[#090E1A]/95 backdrop-blur-md border border-cyan-500/40 p-2.5 rounded-xl text-xs font-mono shadow-2xl space-y-1 animate-fadeIn",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("span",{className:"font-bold text-white text-sm",children:Q.name}),Q.is_pos&&a.jsx("span",{className:"badge badge-threat text-[9px]",children:"VULNERABLE"})]}),a.jsxs("div",{className:"text-[11px] text-slate-400 flex items-center gap-3",children:[a.jsxs("span",{children:["In-Degree: ",a.jsx("strong",{className:"text-slate-200",children:Q.in_deg})]}),a.jsxs("span",{children:["PageRank: ",a.jsx("strong",{className:"text-cyan-400",children:Q.pr.toFixed(5)})]})]})]}),L?a.jsxs("div",{className:"flex-1 overflow-auto p-4",children:[a.jsx("div",{className:"text-xs font-mono text-slate-400 mb-2",children:"2D Tabular Subgraph View • Showing top nodes and metrics"}),a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Package Name"}),a.jsx("th",{children:"Status"}),a.jsx("th",{children:"In-Degree"}),a.jsx("th",{children:"Out-Degree"}),a.jsx("th",{children:"PageRank"}),a.jsx("th",{children:"Transitive Reach"}),a.jsx("th",{children:"Action"})]})}),a.jsx("tbody",{children:r==null?void 0:r.nodes.slice(0,50).map(I=>a.jsxs("tr",{className:I.id===w?"bg-cyan-500/10":"",children:[a.jsx("td",{className:"font-mono font-medium text-white",children:I.name}),a.jsx("td",{children:a.jsx("span",{className:`badge ${I.is_positive?"badge-threat":"badge-neutral"}`,children:I.status})}),a.jsx("td",{className:"font-mono text-slate-300",children:I.in_degree}),a.jsx("td",{className:"font-mono text-slate-300",children:I.out_degree}),a.jsx("td",{className:"font-mono text-slate-400",children:I.pagerank.toFixed(5)}),a.jsx("td",{className:"font-mono text-slate-300",children:I.downstream_reach}),a.jsx("td",{children:a.jsx("button",{onClick:()=>A(I.id),className:"text-[11px] font-mono text-cyan-400 hover:underline",children:"Inspect →"})})]},I.id))})]})]}):a.jsx("div",{ref:n,className:"flex-1 w-full h-full cursor-grab active:cursor-grabbing"}),a.jsxs("div",{className:"bg-[#080D18] border-t border-white/5 px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-400 font-mono",children:[a.jsxs("span",{children:["Orientation: ",a.jsx("strong",{className:"text-cyan-400",children:"A -> B"})," denotes: Package A declares dependency on Package B."]}),a.jsxs("div",{className:"flex items-center gap-3",children:[a.jsx("span",{className:"text-[10px] text-slate-500",children:"Drag to rotate • Wheel to zoom • Click node to inspect"}),w&&a.jsxs("button",{onClick:()=>{S(null),V("all")},className:"text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 font-semibold",children:[a.jsx(ax,{className:"w-3 h-3"})," Clear Selection"]})]})]})]}),a.jsxs("div",{className:"w-full lg:w-80 xl:w-96 2xl:w-[420px] shrink-0 glass-panel p-4 flex flex-col h-[650px] lg:h-[calc(100vh-230px)] min-h-[580px] max-h-[880px] overflow-y-auto space-y-4",children:[a.jsxs("div",{className:"border-b border-white/10 pb-2.5 flex items-center justify-between",children:[a.jsxs("h3",{className:"text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-1.5",children:[a.jsx(sd,{className:"w-3.5 h-3.5 text-cyan-400"}),"Node Intelligence"]}),w&&a.jsx("span",{className:"text-[10px] font-mono text-cyan-400 font-semibold uppercase",children:"Active Node"})]}),m?a.jsxs("div",{className:"space-y-4 text-xs",children:[a.jsxs("div",{className:"p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2",children:[a.jsxs("div",{className:"flex items-start justify-between gap-2",children:[a.jsx("span",{className:"font-bold text-white text-base font-mono break-all",children:m.package_name}),a.jsx("span",{className:`badge shrink-0 ${m.status==="MATCHED_VULNERABILITY"?"badge-threat":"badge-neutral"}`,children:m.status})]}),a.jsxs("div",{className:"text-[11px] font-mono text-slate-400 flex items-center gap-2",children:[a.jsxs("span",{children:["v",m.version]}),m.is_scoped&&a.jsx("span",{className:"text-violet-400",children:"[Scoped]"})]})]}),m.advisories.length>0&&a.jsxs("div",{className:"p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-2",children:[a.jsxs("div",{className:"flex items-center gap-1.5 text-rose-300 font-mono font-bold text-[11px]",children:[a.jsx(qi,{className:"w-3.5 h-3.5 text-rose-400"}),"MATCHED OSV ADVISORY"]}),m.advisories.map(I=>a.jsxs("div",{className:"text-[11px] space-y-1",children:[a.jsx("div",{className:"font-mono font-bold text-rose-200",children:I.advisory_id}),a.jsx("div",{className:"text-slate-200 leading-tight",children:I.summary}),a.jsxs("div",{className:"text-[10px] text-slate-400 font-mono",children:["Aliases: ",I.aliases||"None"]})]},I.advisory_id))]}),a.jsxs("div",{className:"space-y-2",children:[a.jsx("div",{className:"text-[11px] font-mono font-semibold text-cyan-400 uppercase tracking-wide",children:"Topological Centrality"}),a.jsxs("div",{className:"grid grid-cols-2 gap-2 text-[11px] font-mono",children:[a.jsxs("div",{className:"p-2.5 rounded-lg bg-white/[0.02] border border-white/5",children:[a.jsx("div",{className:"text-slate-400 text-[10px]",children:"In-Degree (N_in)"}),a.jsx("div",{className:"text-white text-sm font-bold mt-0.5",children:m.metrics.in_degree_runtime}),a.jsx("div",{className:"text-[9px] text-slate-500",children:"Direct dependents"})]}),a.jsxs("div",{className:"p-2.5 rounded-lg bg-white/[0.02] border border-white/5",children:[a.jsx("div",{className:"text-slate-400 text-[10px]",children:"Out-Degree (N_out)"}),a.jsx("div",{className:"text-white text-sm font-bold mt-0.5",children:m.metrics.out_degree_runtime}),a.jsx("div",{className:"text-[9px] text-slate-500",children:"Declared deps"})]}),a.jsxs("div",{className:"p-2.5 rounded-lg bg-white/[0.02] border border-white/5",children:[a.jsx("div",{className:"text-slate-400 text-[10px]",children:"PageRank"}),a.jsx("div",{className:"text-cyan-400 text-sm font-bold mt-0.5",children:m.metrics.pagerank_runtime.toFixed(5)})]}),a.jsxs("div",{className:"p-2.5 rounded-lg bg-white/[0.02] border border-white/5",children:[a.jsx("div",{className:"text-slate-400 text-[10px]",children:"Downstream Reach"}),a.jsx("div",{className:"text-violet-400 text-sm font-bold mt-0.5",children:m.metrics.downstream_reach_count})]})]})]}),a.jsxs("div",{className:"space-y-2",children:[a.jsx("div",{className:"text-[11px] font-mono font-semibold text-violet-400 uppercase tracking-wide",children:"Model Prioritization Scores"}),a.jsxs("div",{className:"space-y-1 font-mono text-[11px] bg-white/[0.01] p-2.5 rounded-lg border border-white/5",children:[a.jsxs("div",{className:"flex justify-between py-1 border-b border-white/5",children:[a.jsx("span",{className:"text-slate-400",children:"M1 (Vuln Severity):"}),a.jsxs("span",{className:"text-white font-bold",children:[m.scores.m1_score.toFixed(3)," (Rank #",m.scores.m1_rank,")"]})]}),a.jsxs("div",{className:"flex justify-between py-1 border-b border-white/5",children:[a.jsx("span",{className:"text-slate-400",children:"M5 (Graph Composite):"}),a.jsxs("span",{className:"text-white font-bold",children:[m.scores.m5_score.toFixed(3)," (Rank #",m.scores.m5_rank,")"]})]}),a.jsxs("div",{className:"flex justify-between py-1 border-b border-white/5",children:[a.jsx("span",{className:"text-slate-400",children:"M6 (Gated Multiplier):"}),a.jsxs("span",{className:"text-white font-bold",children:[m.scores.m6_score.toFixed(3)," (Rank #",m.scores.m6_rank,")"]})]}),a.jsxs("div",{className:"flex justify-between py-1",children:[a.jsx("span",{className:"text-slate-400",children:"M7 (Additive Hybrid):"}),a.jsxs("span",{className:"text-cyan-400 font-bold",children:[m.scores.m7_score.toFixed(3)," (Rank #",m.scores.m7_rank,")"]})]})]})]}),a.jsxs("div",{className:"space-y-1.5 pt-2 border-t border-white/5",children:[a.jsxs("div",{className:"text-[11px] font-mono text-cyan-400 font-semibold flex items-center justify-between",children:[a.jsxs("span",{children:["Declared Dependencies (",m.dependencies_count,"):"]}),a.jsx("span",{className:"text-[10px] text-slate-500",children:"Out-Edges"})]}),a.jsxs("div",{className:"max-h-24 overflow-y-auto space-y-1",children:[m.dependencies.slice(0,15).map(I=>a.jsx("div",{onClick:()=>A(I),className:"px-2 py-1 rounded bg-white/[0.02] hover:bg-cyan-500/10 text-slate-300 hover:text-cyan-300 font-mono text-[10px] cursor-pointer flex items-center justify-between",children:a.jsxs("span",{children:["→ ",I]})},I)),m.dependencies.length===0&&a.jsx("div",{className:"text-[10px] text-slate-500 italic",children:"No dependencies declared in runtime view."})]})]}),a.jsxs("div",{className:"space-y-1.5 pt-2 border-t border-white/5",children:[a.jsxs("div",{className:"text-[11px] font-mono text-violet-400 font-semibold flex items-center justify-between",children:[a.jsxs("span",{children:["Direct Dependents (",m.dependents_count,"):"]}),a.jsx("span",{className:"text-[10px] text-slate-500",children:"In-Edges"})]}),a.jsxs("div",{className:"max-h-24 overflow-y-auto space-y-1",children:[m.dependents.slice(0,15).map(I=>a.jsx("div",{onClick:()=>A(I),className:"px-2 py-1 rounded bg-white/[0.02] hover:bg-violet-500/10 text-slate-300 hover:text-violet-300 font-mono text-[10px] cursor-pointer flex items-center justify-between",children:a.jsxs("span",{children:["← ",I]})},I)),m.dependents.length===0&&a.jsx("div",{className:"text-[10px] text-slate-500 italic",children:"No direct dependents in runtime view."})]})]})]}):a.jsxs("div",{className:"flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-500",children:[a.jsx(Ll,{className:"w-10 h-10 text-slate-600 mb-3"}),a.jsx("p",{className:"text-xs font-mono",children:"No package selected."}),a.jsx("p",{className:"text-[11px] text-slate-600 mt-1",children:"Click any sphere in the 3D scene or search a package to view complete supply chain intelligence."})]})]})]})]})},cE=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=Me.useState([]),[l,u]=Me.useState([]),[d,f]=Me.useState(!0),[p,g]=Me.useState("ALL"),[y,_]=Me.useState(""),[v,M]=Me.useState(1),[b,w]=Me.useState(1),[S,m]=Me.useState(0),[U,L]=Me.useState(.5),[C,Q]=Me.useState(null),[B,O]=Me.useState("request"),[V,P]=Me.useState("2.88.2"),[A,I]=Me.useState(!1),[re,ee]=Me.useState(null),[ue,pe]=Me.useState(null);Me.useEffect(()=>{tn.getPositiveCases().then(F=>{r(F.positive_packages),F.positive_packages.length>0&&Q(F.positive_packages[0])})},[]),Me.useEffect(()=>{f(!0);const F=p==="ALL"?void 0:p;tn.getVulnerabilities(v,25,F,y||void 0).then(ce=>{u(ce.items),w(ce.total_pages),m(ce.total),f(!1)}).catch(()=>f(!1))},[v,p,y]);const G=()=>{if(l.length===0)return;const F=["Package Name","Version","Status","Matched Advisories","In-Degree","Out-Degree","PageRank","Downstream Reach"],ce=l.map(K=>[K.package_name,K.version,K.status,K.matched_advisories_count,K.in_degree_runtime,K.out_degree_runtime,K.pagerank_runtime.toFixed(5),K.downstream_reach]),te=[F.join(","),...ce.map(K=>K.join(","))].join(`
`),j=new Blob([te],{type:"text/csv;charset=utf-8;"}),ie=URL.createObjectURL(j),Re=document.createElement("a");Re.href=ie,Re.setAttribute("download",`sentinelgraph_vulnerabilities_page_${v}.csv`),document.body.appendChild(Re),Re.click(),document.body.removeChild(Re)},he=async()=>{if(!(!B.trim()||!V.trim())){I(!0),pe(null);try{const F=await tn.liveLookup({package_name:B.trim(),version:V.trim(),ecosystem:"npm"});ee(F)}catch(F){pe(F.message||"Failed to query Google OSV API.")}finally{I(!1)}}};return a.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"text-xl font-bold tracking-tight text-white flex items-center gap-2",children:[a.jsx(qi,{className:"w-5 h-5 text-rose-400"}),"Vulnerability Intelligence & Advisory Auditing"]}),a.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Exact-version Google OSV advisory matching, multi-model exposure rankings (M1–M8), and live external queries"})]}),a.jsx("div",{className:"flex items-center gap-2",children:a.jsxs("button",{onClick:G,className:"btn-secondary text-xs flex items-center gap-1.5",children:[a.jsx(X0,{className:"w-3.5 h-3.5"}),"Export Page CSV"]})})]}),a.jsx(Ga,{message:"Absence of Evidence != Evidence of Absence: In the 1,000 canonical package baseline (dist-tags.latest), exactly 6 package versions matched active OSV advisories. The remaining 994 packages (NO_KNOWN_MATCH) must NOT be interpreted as proven vulnerability-free.",variant:"warning"}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-indigo-500",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx(sx,{className:"w-4 h-4 text-indigo-400"}),a.jsx("h3",{className:"text-sm font-semibold text-white",children:"External Live OSV Advisory Query"})]}),a.jsx("span",{className:"text-xs font-mono text-slate-400",children:"Target: https://api.osv.dev/v1/query (Bounded 6.0s)"})]}),a.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[a.jsxs("div",{children:[a.jsx("label",{className:"block text-xs font-medium text-slate-300 mb-1",children:"Package Name"}),a.jsx("input",{type:"text",value:B,onChange:F=>O(F.target.value),placeholder:"e.g. request, urllib, lodash",className:"w-full bg-[#0B0F17] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-indigo-500"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-xs font-medium text-slate-300 mb-1",children:"Exact Version"}),a.jsx("input",{type:"text",value:V,onChange:F=>P(F.target.value),placeholder:"e.g. 2.88.2, 2.38.0",className:"w-full bg-[#0B0F17] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-indigo-500"})]}),a.jsx("div",{className:"flex items-end",children:a.jsx("button",{onClick:he,disabled:A,className:"w-full btn-primary text-xs py-2",children:A?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"}),"Querying OSV..."]}):a.jsxs(a.Fragment,{children:[a.jsx(Kd,{className:"w-3.5 h-3.5 fill-current"}),"Query Live OSV"]})})})]}),ue&&a.jsxs("div",{className:"p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2",children:[a.jsx(Ha,{className:"w-4 h-4 shrink-0"}),a.jsx("span",{children:ue})]}),re&&a.jsxs("div",{className:"p-4 rounded-lg bg-[#0B0F17] border border-white/10 space-y-3 animate-fadeIn",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2.5",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("span",{className:`badge ${re.status==="MATCHED_VULNERABILITY"?"badge-threat":re.status==="NO_KNOWN_MATCH"?"badge-safe":"badge-warning"}`,children:re.status}),a.jsxs("span",{className:"text-xs font-mono font-bold text-white",children:[re.package_name,"@",re.version]})]}),a.jsxs("div",{className:"text-xs font-mono text-slate-400 flex items-center gap-1",children:[a.jsx(V0,{className:"w-3.5 h-3.5 text-slate-500"}),"Query Time: ",re.query_timestamp?new Date(re.query_timestamp).toLocaleTimeString():"Now"]})]}),re.advisories.length>0?a.jsx("div",{className:"space-y-2",children:re.advisories.map(F=>a.jsxs("div",{className:"p-3 rounded bg-rose-500/[0.05] border border-rose-500/20 text-xs space-y-1",children:[a.jsxs("div",{className:"flex items-center justify-between",children:[a.jsx("span",{className:"font-mono font-bold text-rose-400",children:F.advisory_id}),a.jsx("span",{className:"badge badge-threat text-[9px]",children:F.severity})]}),a.jsx("p",{className:"text-slate-200 leading-relaxed",children:F.summary}),F.cve_aliases.length>0&&a.jsxs("div",{className:"text-[11px] font-mono text-slate-400 pt-1",children:["CVE Aliases: ",a.jsx("span",{className:"text-slate-300",children:F.cve_aliases.join(", ")})]})]},F.advisory_id))}):a.jsx("p",{className:"text-xs text-slate-400",children:re.message||"Zero matching vulnerability advisories returned by Google OSV for this exact package version."}),a.jsx("p",{className:"text-[11px] text-slate-500 italic pt-1",children:re.integrity_note})]})]}),a.jsxs("div",{className:"glass-panel p-5 border-l-4 border-l-rose-500 space-y-4",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3",children:[a.jsxs("div",{children:[a.jsxs("h3",{className:"text-sm font-bold text-white flex items-center gap-2",children:[a.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"}),"Verified Positive Matches Spotlight (6 Packages)"]}),a.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Exact semantic version matches confirmed against active Google OSV feeds in the canonical 1,000 baseline"})]}),a.jsx("span",{className:"badge badge-threat",children:"6 of 1,000 Assessed"})]}),a.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-6 gap-2",children:n.map(F=>{const ce=(C==null?void 0:C.package_name)===F.package_name;return a.jsxs("button",{onClick:()=>Q(F),className:`p-2.5 rounded-lg text-left transition-all border ${ce?"bg-rose-500/20 border-rose-500 text-white shadow-sm ring-1 ring-rose-500/40":"bg-[#0B0F17] border-white/10 hover:border-white/20 text-slate-400 hover:text-slate-200"}`,children:[a.jsx("div",{className:"font-mono font-bold text-xs truncate",children:F.package_name}),a.jsxs("div",{className:"text-[11px] font-mono text-slate-400 mt-1",children:["v",F.canonical_version]}),a.jsx("div",{className:"text-[10px] text-rose-400 mt-1 uppercase font-semibold",children:F.severity})]},F.package_name)})}),C&&a.jsxs("div",{className:"p-4 rounded-xl bg-[#0B0F17] border border-white/10 space-y-3",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2.5",children:[a.jsxs("div",{children:[a.jsx("span",{className:"font-mono text-base font-bold text-white",children:C.package_name}),a.jsxs("span",{className:"text-xs font-mono text-slate-400 ml-2",children:["v",C.canonical_version]})]}),a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("span",{className:"badge badge-threat",children:C.advisory_id}),a.jsx("button",{onClick:()=>{s(C.package_name),e("graph3d")},className:"btn-primary text-xs py-1",children:"Locate in 3D Universe →"})]})]}),a.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:C.advisory_summary||"Active vulnerability advisory recorded in OSV feeds."}),a.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono pt-1",children:[a.jsxs("div",{className:"p-2.5 rounded bg-white/[0.02] border border-white/5",children:[a.jsx("div",{className:"text-slate-500 text-[11px]",children:"CVE Alias"}),a.jsx("div",{className:"text-rose-400 font-bold mt-0.5",children:C.aliases||"CVE Pending"})]}),a.jsxs("div",{className:"p-2.5 rounded bg-white/[0.02] border border-white/5",children:[a.jsx("div",{className:"text-slate-500 text-[11px]",children:"CVSS Severity"}),a.jsx("div",{className:"text-white font-bold mt-0.5",children:C.severity})]}),a.jsxs("div",{className:"p-2.5 rounded bg-white/[0.02] border border-white/5",children:[a.jsx("div",{className:"text-slate-500 text-[11px]",children:"M1 Rank (Pure CVE)"}),a.jsxs("div",{className:"text-white font-bold mt-0.5",children:["#",C.m1_rank.toFixed(0)]})]}),a.jsxs("div",{className:"p-2.5 rounded bg-white/[0.02] border border-white/5",children:[a.jsx("div",{className:"text-slate-500 text-[11px]",children:"M7 Rank (Hybrid)"}),a.jsxs("div",{className:"text-indigo-400 font-bold mt-0.5",children:["#",C.m7_rank.toFixed(0)]})]})]}),C.trajectory_narrative&&a.jsxs("p",{className:"text-xs text-slate-400 italic bg-[#0F172A] p-2.5 rounded border border-white/5",children:[a.jsx("strong",{children:"Ranking Trajectory:"})," ",C.trajectory_narrative]})]})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3",children:[a.jsxs("div",{children:[a.jsxs("h3",{className:"text-sm font-semibold text-white flex items-center gap-2",children:[a.jsx(cx,{className:"w-4 h-4 text-indigo-400"}),"Dynamic Risk Prioritization Weight (Model M7)"]}),a.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Balance CVE severity (M1) against topological graph exposure (M5) via parameter α ∈ [0.0, 1.0]"})]}),a.jsxs("div",{className:"font-mono text-xs px-3 py-1 rounded bg-indigo-500/10 border border-indigo-500/30 text-indigo-300",children:["Current α = ",U.toFixed(2)]})]}),a.jsxs("div",{className:"space-y-2",children:[a.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:U,onChange:F=>L(parseFloat(F.target.value)),className:"w-full accent-indigo-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"}),a.jsxs("div",{className:"flex justify-between text-[11px] text-slate-500 font-mono",children:[a.jsx("span",{children:"α = 0.0 (Pure Graph Exposure: M5)"}),a.jsx("span",{children:"α = 0.5 (Balanced Hybrid)"}),a.jsx("span",{children:"α = 1.0 (Pure Vulnerability Severity: M1)"})]})]})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3",children:[a.jsx("div",{className:"flex items-center gap-1.5 overflow-x-auto pb-1 text-xs",children:["ALL","MATCHED_VULNERABILITY","NO_KNOWN_MATCH","QUERY_FAILED"].map(F=>a.jsx("button",{onClick:()=>{g(F),M(1)},className:`px-3 py-1.5 rounded-md font-medium transition-all ${p===F?"bg-indigo-600 text-white":"bg-[#0B0F17] text-slate-400 hover:text-white border border-white/10"}`,children:F},F))}),a.jsxs("div",{className:"relative min-w-[220px]",children:[a.jsx(ox,{className:"w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5"}),a.jsx("input",{type:"text",placeholder:"Search package name...",value:y,onChange:F=>{_(F.target.value),M(1)},className:"w-full bg-[#0B0F17] border border-white/10 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 font-mono"})]})]}),a.jsx("div",{className:"overflow-x-auto",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Package Name"}),a.jsx("th",{children:"Version"}),a.jsx("th",{children:"Status"}),a.jsx("th",{children:"Advisories"}),a.jsx("th",{children:"In-Degree"}),a.jsx("th",{children:"PageRank"}),a.jsx("th",{children:"Reach"}),a.jsx("th",{children:"Action"})]})}),a.jsxs("tbody",{children:[l.map(F=>a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-medium text-white",children:F.package_name}),a.jsxs("td",{className:"font-mono text-slate-400 text-xs",children:["v",F.version]}),a.jsx("td",{children:a.jsx("span",{className:`badge ${F.status==="MATCHED_VULNERABILITY"?"badge-threat":F.status==="QUERY_FAILED"?"badge-warning":"badge-neutral"}`,children:F.status})}),a.jsx("td",{children:F.matched_advisories_count>0?a.jsxs("span",{className:"text-xs font-mono text-rose-400 font-bold",children:[F.matched_advisories_count," advisory"]}):a.jsx("span",{className:"text-xs font-mono text-slate-500",children:"—"})}),a.jsx("td",{className:"font-mono text-slate-300",children:F.in_degree_runtime}),a.jsx("td",{className:"font-mono text-slate-400",children:F.pagerank_runtime.toFixed(5)}),a.jsx("td",{className:"font-mono text-slate-300",children:F.downstream_reach}),a.jsx("td",{children:a.jsx("button",{onClick:()=>{s(F.package_name),e("graph3d")},className:"text-xs font-mono text-indigo-400 hover:underline font-semibold",children:"Inspect →"})})]},F.package_name)),l.length===0&&!d&&a.jsx("tr",{children:a.jsx("td",{colSpan:8,className:"text-center py-8 text-slate-500 font-mono text-xs",children:"No packages found matching query filters."})})]})]})}),a.jsxs("div",{className:"flex items-center justify-between text-xs font-mono text-slate-400 pt-3 border-t border-white/5",children:[a.jsxs("div",{children:["Showing ",(v-1)*25+1," to ",Math.min(v*25,S)," of ",S," records"]}),a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("button",{disabled:v<=1,onClick:()=>M(v-1),className:"p-1.5 rounded-lg border border-white/10 hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed",children:a.jsx(B0,{className:"w-4 h-4"})}),a.jsxs("span",{className:"px-2 font-bold text-white",children:["Page ",v," of ",b]}),a.jsx("button",{disabled:v>=b,onClick:()=>M(v+1),className:"p-1.5 rounded-lg border border-white/10 hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed",children:a.jsx(Os,{className:"w-4 h-4"})})]})]})]})]})},uE=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=Me.useState("interactive"),[l,u]=Me.useState("runtime_induced"),[d,f]=Me.useState("REMOVE_NODE"),[p,g]=Me.useState("request"),[y,_]=Me.useState("ammo"),[v,M]=Me.useState("hoek"),[b,w]=Me.useState(!1),[S,m]=Me.useState(null),[U,L]=Me.useState(null),[C,Q]=Me.useState([]),[B,O]=Me.useState("SCEN_NODE_HOEK"),[V,P]=Me.useState(null),[A,I]=Me.useState(!1),re=["request","urllib","debug","hoek","hapi","lodash","chalk"],ee=[{src:"ammo",tgt:"hoek"},{src:"hapi",tgt:"ammo"},{src:"coveralls",tgt:"request"}];Me.useEffect(()=>{tn.getSimulations().then(G=>{Q(G.scenarios)}).catch(G=>console.error("Baseline scenarios load error:",G))},[]),Me.useEffect(()=>{n==="baseline"&&B&&(I(!0),tn.getSimulationDetail(B).then(G=>{P(G),I(!1)}).catch(G=>{console.error("Baseline detail error:",G),I(!1)}))},[B,n]);const ue=async()=>{w(!0),L(null);try{const G={graph_view:l,action_type:d};if(d==="REMOVE_NODE"){if(!p.trim())throw new Error("Please specify a target package to remove.");G.target_node=p.trim()}else{if(!y.trim()||!v.trim())throw new Error("Please specify both source and target packages for the edge.");G.source_package=y.trim(),G.target_package=v.trim()}const he=await tn.runInteractiveSimulation(G);m(he)}catch(G){L(G.message||"Simulation execution failed.")}finally{w(!1)}},pe=()=>{m(null),L(null)};return a.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"text-xl font-bold tracking-tight text-white flex items-center gap-2",children:[a.jsx(Z0,{className:"w-5 h-5 text-indigo-400"}),"What-If Graph Simulation Engine"]}),a.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Evaluate topological resilience, cascading reach reduction, and dependency blast radius on dynamic in-memory graph models"})]}),a.jsxs("div",{className:"flex items-center p-1 rounded-lg bg-[#0F172A] border border-white/10 text-xs",children:[a.jsx("button",{onClick:()=>r("interactive"),className:`px-3 py-1.5 rounded-md font-medium transition-all ${n==="interactive"?"bg-indigo-600 text-white shadow-sm":"text-slate-400 hover:text-white"}`,children:"Live Simulation Runner"}),a.jsx("button",{onClick:()=>r("baseline"),className:`px-3 py-1.5 rounded-md font-medium transition-all ${n==="baseline"?"bg-indigo-600 text-white shadow-sm":"text-slate-400 hover:text-white"}`,children:"Precomputed Benchmark Scenarios (15)"})]})]}),a.jsx(Ga,{message:"Hypothetical Graph State Modeling: Simulated package node and edge removals represent in-memory structural state transitions over the canonical dependency topology. They do not alter production packages or generate verified pull requests.",variant:"warning"}),n==="interactive"&&a.jsxs("div",{className:"space-y-6",children:[a.jsxs("div",{className:"glass-panel p-5 space-y-5 border-l-4 border-l-indigo-500",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx(ux,{className:"w-4 h-4 text-indigo-400"}),a.jsx("h3",{className:"text-sm font-semibold text-white",children:"Configure Simulation Parameters"})]}),a.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Engine: NetworkX In-Memory Clone"})]}),a.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[a.jsxs("div",{children:[a.jsx("label",{className:"block text-xs font-medium text-slate-300 mb-1.5",children:"Graph Scope"}),a.jsxs("select",{value:l,onChange:G=>u(G.target.value),className:"w-full bg-[#0B0F17] border border-white/10 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500",children:[a.jsx("option",{value:"runtime_induced",children:"Runtime Induced Graph (1,000 pkgs, 2,223 edges)"}),a.jsx("option",{value:"all",children:"All Declarations Graph (4,488 nodes incl. external, 14,328 edges)"})]}),a.jsx("p",{className:"text-[11px] text-slate-500 mt-1",children:"Select graph boundary to model."})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-xs font-medium text-slate-300 mb-1.5",children:"Intervention Type"}),a.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[a.jsx("button",{type:"button",onClick:()=>f("REMOVE_NODE"),className:`px-3 py-2 rounded-lg text-xs font-medium border text-center transition-all ${d==="REMOVE_NODE"?"bg-indigo-600/20 border-indigo-500 text-indigo-300":"bg-[#0B0F17] border-white/10 text-slate-400 hover:text-white"}`,children:"Remove Package Node"}),a.jsx("button",{type:"button",onClick:()=>f("REMOVE_EDGE"),className:`px-3 py-2 rounded-lg text-xs font-medium border text-center transition-all ${d==="REMOVE_EDGE"?"bg-indigo-600/20 border-indigo-500 text-indigo-300":"bg-[#0B0F17] border-white/10 text-slate-400 hover:text-white"}`,children:"Sever Dependency Edge"})]}),a.jsx("p",{className:"text-[11px] text-slate-500 mt-1",children:"Simulate component removal vs dependency refactor."})]}),a.jsx("div",{children:d==="REMOVE_NODE"?a.jsxs(a.Fragment,{children:[a.jsx("label",{className:"block text-xs font-medium text-slate-300 mb-1.5",children:"Target Package"}),a.jsx("input",{type:"text",value:p,onChange:G=>g(G.target.value),placeholder:"e.g. request, urllib, debug",className:"w-full bg-[#0B0F17] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"}),a.jsxs("div",{className:"flex items-center gap-1.5 mt-1.5 overflow-x-auto pb-0.5",children:[a.jsx("span",{className:"text-[10px] text-slate-500",children:"Presets:"}),re.map(G=>a.jsx("button",{type:"button",onClick:()=>g(G),className:"px-1.5 py-0.5 rounded bg-white/[0.04] text-[10px] font-mono text-slate-300 hover:text-white hover:bg-white/[0.08]",children:G},G))]})]}):a.jsxs(a.Fragment,{children:[a.jsx("label",{className:"block text-xs font-medium text-slate-300 mb-1.5",children:"Directed Edge (Caller ──► Dependency)"}),a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("input",{type:"text",value:y,onChange:G=>_(G.target.value),placeholder:"Caller",className:"w-1/2 bg-[#0B0F17] border border-white/10 rounded-lg px-2.5 py-2 text-xs font-mono text-white focus:outline-none focus:border-indigo-500"}),a.jsx("span",{className:"text-slate-500 text-xs",children:"──►"}),a.jsx("input",{type:"text",value:v,onChange:G=>M(G.target.value),placeholder:"Target",className:"w-1/2 bg-[#0B0F17] border border-white/10 rounded-lg px-2.5 py-2 text-xs font-mono text-white focus:outline-none focus:border-indigo-500"})]}),a.jsxs("div",{className:"flex items-center gap-1.5 mt-1.5 overflow-x-auto pb-0.5",children:[a.jsx("span",{className:"text-[10px] text-slate-500",children:"Presets:"}),ee.map((G,he)=>a.jsxs("button",{type:"button",onClick:()=>{_(G.src),M(G.tgt)},className:"px-1.5 py-0.5 rounded bg-white/[0.04] text-[10px] font-mono text-slate-300 hover:text-white",children:[G.src,"→",G.tgt]},he))]})]})})]}),a.jsxs("div",{className:"flex items-center justify-between pt-2 border-t border-white/5",children:[a.jsx("span",{className:"text-xs text-slate-400",children:"Click to compute exact NetworkX topological deltas and affected downstream packages."}),a.jsxs("div",{className:"flex items-center gap-2",children:[S&&a.jsxs("button",{onClick:pe,className:"btn-secondary text-xs",children:[a.jsx(ax,{className:"w-3.5 h-3.5"}),"Reset"]}),a.jsx("button",{onClick:ue,disabled:b,className:"btn-primary text-xs",children:b?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"}),"Computing Graph Deltas..."]}):a.jsxs(a.Fragment,{children:[a.jsx(Kd,{className:"w-3.5 h-3.5 fill-current"}),"Run Simulation"]})})]})]}),U&&a.jsxs("div",{className:"p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2",children:[a.jsx(Ha,{className:"w-4 h-4 shrink-0"}),a.jsx("span",{children:U})]})]}),S&&a.jsxs("div",{className:"space-y-5 animate-fadeIn",children:[a.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[a.jsx("span",{className:"badge badge-primary",children:S.action_type}),a.jsx("span",{className:"badge badge-neutral",children:S.graph_view})]}),a.jsxs("h3",{className:"text-base font-bold text-white font-mono flex items-center gap-2",children:["Simulated Target: ",a.jsx("span",{className:"text-indigo-400",children:S.target})]})]}),a.jsxs("div",{className:"text-right",children:[a.jsxs("span",{className:"text-xs font-mono text-emerald-400 flex items-center gap-1",children:[a.jsx(Yd,{className:"w-4 h-4"})," Simulation Converged"]}),a.jsx("span",{className:"text-[11px] text-slate-400 font-mono",children:"In-Memory Execution"})]})]}),a.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3",children:[a.jsxs("div",{className:"p-3.5 rounded-lg bg-[#0B0F17] border border-white/5",children:[a.jsx("div",{className:"text-[11px] text-slate-400",children:"Total Nodes"}),a.jsx("div",{className:"text-xl font-bold text-white font-mono mt-1",children:S.metrics.post_nodes}),a.jsxs("div",{className:`text-xs font-mono mt-1 ${S.metrics.delta_nodes<0?"text-rose-400":"text-slate-400"}`,children:[S.metrics.delta_nodes," node delta"]})]}),a.jsxs("div",{className:"p-3.5 rounded-lg bg-[#0B0F17] border border-white/5",children:[a.jsx("div",{className:"text-[11px] text-slate-400",children:"Total Edges"}),a.jsx("div",{className:"text-xl font-bold text-white font-mono mt-1",children:S.metrics.post_edges}),a.jsxs("div",{className:`text-xs font-mono mt-1 ${S.metrics.delta_edges<0?"text-rose-400":"text-slate-400"}`,children:[S.metrics.delta_edges," edge delta"]})]}),a.jsxs("div",{className:"p-3.5 rounded-lg bg-[#0B0F17] border border-white/5",children:[a.jsx("div",{className:"text-[11px] text-slate-400",children:"Giant Component (WCC)"}),a.jsx("div",{className:"text-xl font-bold text-white font-mono mt-1",children:S.metrics.post_largest_wcc_size}),a.jsxs("div",{className:`text-xs font-mono mt-1 ${S.metrics.delta_largest_wcc_size<0?"text-amber-400":"text-slate-400"}`,children:[S.metrics.delta_largest_wcc_size," pkgs shift"]})]}),a.jsxs("div",{className:"p-3.5 rounded-lg bg-[#0B0F17] border border-white/5",children:[a.jsx("div",{className:"text-[11px] text-slate-400",children:"Affected Packages"}),a.jsx("div",{className:"text-xl font-bold text-indigo-400 font-mono mt-1",children:S.metrics.affected_nodes_count}),a.jsx("div",{className:"text-xs text-slate-400 mt-1",children:"Direct & transitive callers"})]})]})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[a.jsxs("h4",{className:"text-sm font-semibold text-white flex items-center gap-2",children:[a.jsx(Gs,{className:"w-4 h-4 text-indigo-400"}),"Top Affected Downstream Packages (",S.affected_nodes.length,")"]}),a.jsx("span",{className:"text-xs text-slate-400",children:"Packages whose dependency chains were directly or transitively severed"})]}),a.jsx("div",{className:"overflow-x-auto",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Package Name"}),a.jsx("th",{children:"Relationship"}),a.jsx("th",{children:"Pre In-Deg"}),a.jsx("th",{children:"Post In-Deg"}),a.jsx("th",{children:"Pre Out-Deg"}),a.jsx("th",{children:"Post Out-Deg"}),a.jsx("th",{children:"Inspect"})]})}),a.jsxs("tbody",{children:[S.affected_nodes.map(G=>a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-medium text-white",children:G.package_name}),a.jsx("td",{children:a.jsx("span",{className:`badge ${G.relationship.includes("DIRECT")?"badge-threat":"badge-neutral"}`,children:G.relationship})}),a.jsx("td",{className:"font-mono text-slate-300",children:G.pre_in_degree}),a.jsx("td",{className:"font-mono text-slate-300",children:G.post_in_degree}),a.jsx("td",{className:"font-mono text-slate-300",children:G.pre_out_degree}),a.jsx("td",{className:"font-mono text-indigo-400 font-semibold",children:G.post_out_degree}),a.jsx("td",{children:a.jsx("button",{onClick:()=>{s(G.package_name),e("graph3d")},className:"text-xs text-indigo-400 hover:underline flex items-center gap-1 font-mono",children:"View in 3D →"})})]},G.package_name)),S.affected_nodes.length===0&&a.jsx("tr",{children:a.jsx("td",{colSpan:7,className:"text-center py-6 text-slate-500 font-mono text-xs",children:"No downstream dependents were severed by this simulation."})})]})]})})]})]})]}),n==="baseline"&&a.jsxs("div",{className:"space-y-6",children:[a.jsxs("div",{className:"glass-panel p-4 space-y-3",children:[a.jsx("div",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wide",children:"Select Precomputed Research Scenario"}),a.jsx("div",{className:"flex items-center gap-2 overflow-x-auto pb-1.5",children:C.map(G=>{const he=G.scenario_id===B;return a.jsxs("button",{onClick:()=>O(G.scenario_id),className:`p-3 rounded-lg text-xs font-mono text-left whitespace-nowrap transition-all border shrink-0 ${he?"bg-indigo-600/20 border-indigo-500 text-white shadow-sm ring-1 ring-indigo-500/40":"bg-[#0B0F17] border-white/10 hover:border-white/20 text-slate-400 hover:text-slate-200"}`,children:[a.jsxs("div",{className:"flex items-center justify-between gap-3",children:[a.jsx("span",{className:"font-semibold text-white",children:G.scenario_id}),a.jsx("span",{className:"badge badge-neutral text-[9px]",children:G.scenario_type})]}),a.jsxs("div",{className:"text-[11px] text-slate-400 mt-1",children:["Target: ",G.target_node||`${G.source_package}→${G.target_package}`," • ΔEdges: ",G.delta_edges]})]},G.scenario_id)})})]}),V&&a.jsxs("div",{className:"space-y-5 animate-fadeIn",children:[a.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-indigo-500",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[a.jsx("span",{className:"badge badge-primary",children:V.scenario_type}),a.jsx("span",{className:"badge badge-safe",children:V.execution_status})]}),a.jsx("h3",{className:"text-base font-bold text-white font-mono",children:V.scenario_id}),a.jsx("p",{className:"text-xs text-slate-300 mt-1",children:V.description})]}),a.jsxs("div",{className:"text-right",children:[a.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Affected Packages:"}),a.jsx("div",{className:"text-xl font-bold text-indigo-400 font-mono",children:V.metrics.affected_nodes_count})]})]}),a.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono",children:[a.jsxs("div",{className:"p-3 rounded-lg bg-[#0B0F17] border border-white/5",children:[a.jsx("div",{className:"text-slate-400 text-[11px]",children:"Nodes (Pre / Post)"}),a.jsxs("div",{className:"text-base font-bold text-white mt-1",children:[V.metrics.baseline_nodes," → ",V.metrics.post_nodes]}),a.jsxs("div",{className:"text-rose-400 text-[11px] mt-1",children:["Δ ",V.metrics.delta_nodes]})]}),a.jsxs("div",{className:"p-3 rounded-lg bg-[#0B0F17] border border-white/5",children:[a.jsx("div",{className:"text-slate-400 text-[11px]",children:"Edges (Pre / Post)"}),a.jsxs("div",{className:"text-base font-bold text-white mt-1",children:[V.metrics.baseline_edges," → ",V.metrics.post_edges]}),a.jsxs("div",{className:"text-rose-400 text-[11px] mt-1",children:["Δ ",V.metrics.delta_edges]})]}),a.jsxs("div",{className:"p-3 rounded-lg bg-[#0B0F17] border border-white/5",children:[a.jsx("div",{className:"text-slate-400 text-[11px]",children:"Giant Component Size"}),a.jsxs("div",{className:"text-base font-bold text-white mt-1",children:[V.metrics.baseline_largest_wcc_size," → ",V.metrics.post_largest_wcc_size]}),a.jsxs("div",{className:"text-amber-400 text-[11px] mt-1",children:["Δ ",V.metrics.delta_wcc_size]})]}),a.jsxs("div",{className:"p-3 rounded-lg bg-[#0B0F17] border border-white/5",children:[a.jsx("div",{className:"text-slate-400 text-[11px]",children:"Isolate Nodes Created"}),a.jsxs("div",{className:"text-base font-bold text-white mt-1",children:["+",V.metrics.delta_isolates," isolates"]}),a.jsx("div",{className:"text-slate-400 text-[11px] mt-1",children:"Orphaned packages"})]})]})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[a.jsxs("h4",{className:"text-sm font-semibold text-white flex items-center gap-2",children:[a.jsx(Gs,{className:"w-4 h-4 text-indigo-400"}),"Affected Nodes in Scenario (",V.affected_nodes.length,")"]}),a.jsx("span",{className:"text-xs text-slate-400",children:"Precomputed reachability shifts"})]}),a.jsx("div",{className:"overflow-x-auto",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Package Name"}),a.jsx("th",{children:"Change Type"}),a.jsx("th",{children:"Pre In-Deg"}),a.jsx("th",{children:"Post In-Deg"}),a.jsx("th",{children:"Δ In-Deg"}),a.jsx("th",{children:"Pre Reach"}),a.jsx("th",{children:"Post Reach"}),a.jsx("th",{children:"Inspect"})]})}),a.jsx("tbody",{children:V.affected_nodes.map(G=>a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-medium text-white",children:G.package_name}),a.jsx("td",{children:a.jsx("span",{className:"badge badge-neutral text-[10px]",children:G.change_type})}),a.jsx("td",{className:"font-mono text-slate-300",children:G.pre_in_degree}),a.jsx("td",{className:"font-mono text-slate-300",children:G.post_in_degree}),a.jsx("td",{className:"font-mono text-rose-400 font-semibold",children:G.delta_in_degree}),a.jsx("td",{className:"font-mono text-slate-300",children:G.pre_downstream_reach}),a.jsx("td",{className:"font-mono text-indigo-400 font-semibold",children:G.post_downstream_reach}),a.jsx("td",{children:a.jsx("button",{onClick:()=>{s(G.package_name),e("graph3d")},className:"text-xs text-indigo-400 hover:underline font-mono",children:"Inspect →"})})]},G.package_name))})]})})]})]})]})]})},Qm=`{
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
}`,dE=`{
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
}`,hE=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=Me.useState(Qm),[l,u]=Me.useState(!1),[d,f]=Me.useState(null),[p,g]=Me.useState(null),y=async()=>{u(!0),g(null);try{const v=await tn.analyzeProject({manifest_content:n,project_label:"Imported Manifest"});f(v)}catch(v){g(v.message||"Failed to analyze project manifest.")}finally{u(!1)}},_=v=>{var w;const M=(w=v.target.files)==null?void 0:w[0];if(!M)return;const b=new FileReader;b.onload=S=>{var U;const m=(U=S.target)==null?void 0:U.result;r(m),g(null)},b.readAsText(M)};return a.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"text-xl font-bold tracking-tight text-white flex items-center gap-2",children:[a.jsx(rx,{className:"w-5 h-5 text-indigo-400"}),"Project Dependency Manifest Analyzer"]}),a.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["Import an external ",a.jsx("code",{className:"text-slate-300 font-mono",children:"package.json"})," to evaluate vulnerability overlap and topological exposure against the SentinelGraph knowledge graph"]})]}),a.jsx("div",{className:"flex items-center gap-2",children:a.jsxs("label",{className:"btn-secondary text-xs cursor-pointer",children:[a.jsx(Q0,{className:"w-3.5 h-3.5"}),"Upload File",a.jsx("input",{type:"file",accept:".json",onChange:_,className:"hidden"})]})})]}),a.jsx(Ga,{message:"Strict In-Memory Isolation: Uploaded manifests and parsed dependency trees are evaluated strictly in transient memory. No external packages are installed, no scripts are executed, and no data is merged into the frozen canonical research baseline.",variant:"info"}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-indigo-500",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx(H0,{className:"w-4 h-4 text-indigo-400"}),a.jsxs("h3",{className:"text-sm font-semibold text-white",children:["Project Manifest (",a.jsx("span",{className:"font-mono text-xs",children:"package.json"}),")"]})]}),a.jsxs("div",{className:"flex items-center gap-2 text-xs",children:[a.jsx("span",{className:"text-slate-400",children:"Load Template:"}),a.jsx("button",{type:"button",onClick:()=>r(Qm),className:"px-2 py-1 rounded bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 font-medium",children:"Enterprise App (Vulnerabilities)"}),a.jsx("button",{type:"button",onClick:()=>r(dE),className:"px-2 py-1 rounded bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 font-medium",children:"Clean Service"})]})]}),a.jsx("textarea",{value:n,onChange:v=>r(v.target.value),rows:9,className:"w-full bg-[#0B0F17] border border-white/10 rounded-lg p-3 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500 leading-relaxed resize-y",placeholder:"Paste package.json contents here..."}),a.jsxs("div",{className:"flex items-center justify-between pt-1",children:[a.jsxs("span",{className:"text-xs text-slate-500",children:["Supports standard npm ",a.jsx("span",{className:"font-mono",children:"dependencies"})," and ",a.jsx("span",{className:"font-mono",children:"devDependencies"}),"."]}),a.jsx("button",{onClick:y,disabled:l,className:"btn-primary text-xs",children:l?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"}),"Cross-Referencing Knowledge Base..."]}):a.jsxs(a.Fragment,{children:[a.jsx(Kd,{className:"w-3.5 h-3.5 fill-current"}),"Analyze Project Manifest"]})})]}),p&&a.jsxs("div",{className:"p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2",children:[a.jsx(Ha,{className:"w-4 h-4 shrink-0"}),a.jsx("span",{children:p})]})]}),d&&a.jsxs("div",{className:"space-y-6 animate-fadeIn",children:[a.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4",children:[a.jsxs("div",{className:"p-4 rounded-xl bg-[#0F172A] border border-white/10",children:[a.jsx("div",{className:"text-xs text-slate-400",children:"Total Dependencies"}),a.jsx("div",{className:"text-2xl font-bold text-white font-mono mt-1",children:d.summary.total_dependencies}),a.jsxs("div",{className:"text-[11px] text-slate-400 mt-1",children:[d.summary.runtime_dependencies," runtime • ",d.summary.dev_dependencies," dev"]})]}),a.jsxs("div",{className:"p-4 rounded-xl bg-[#0F172A] border border-white/10",children:[a.jsx("div",{className:"text-xs text-slate-400",children:"Canonical Overlap"}),a.jsxs("div",{className:"text-2xl font-bold text-indigo-400 font-mono mt-1",children:[d.summary.canonical_overlap_pct,"%"]}),a.jsxs("div",{className:"text-[11px] text-slate-400 mt-1",children:[d.summary.canonical_overlap_count," of ",d.summary.total_dependencies," in 1,000 baseline"]})]}),a.jsxs("div",{className:`p-4 rounded-xl border ${d.summary.vulnerable_dependencies_count>0?"bg-rose-500/10 border-rose-500/30":"bg-[#0F172A] border-white/10"}`,children:[a.jsx("div",{className:"text-xs text-slate-400",children:"Confirmed Vulnerabilities"}),a.jsx("div",{className:`text-2xl font-bold font-mono mt-1 ${d.summary.vulnerable_dependencies_count>0?"text-rose-400":"text-emerald-400"}`,children:d.summary.vulnerable_dependencies_count}),a.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:d.summary.vulnerable_dependencies_count>0?"Matches verified advisory":"Zero known matches"})]}),a.jsxs("div",{className:"p-4 rounded-xl bg-[#0F172A] border border-white/10",children:[a.jsx("div",{className:"text-xs text-slate-400",children:"Composite Risk Score"}),a.jsxs("div",{className:"text-2xl font-bold text-amber-400 font-mono mt-1",children:[d.summary.composite_exposure_score," / 100"]}),a.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:"Topological + advisory exposure"})]})]}),d.vulnerable_packages.length>0&&a.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-rose-500",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[a.jsxs("h4",{className:"text-sm font-semibold text-white flex items-center gap-2",children:[a.jsx(qi,{className:"w-4 h-4 text-rose-400"}),"Confirmed Vulnerable Packages in Project (",d.vulnerable_packages.length,")"]}),a.jsx("span",{className:"badge badge-threat",children:"Action Required"})]}),a.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:d.vulnerable_packages.map(v=>a.jsxs("div",{className:"p-4 rounded-lg bg-rose-500/[0.06] border border-rose-500/20 space-y-2.5",children:[a.jsxs("div",{className:"flex items-center justify-between",children:[a.jsx("span",{className:"font-mono font-bold text-white text-sm",children:v.package_name}),a.jsx("span",{className:"badge badge-threat",children:v.severity})]}),a.jsxs("div",{className:"text-xs text-slate-300 font-mono",children:["Declared Range: ",a.jsx("span",{className:"text-white font-semibold",children:v.declared_version_range}),v.canonical_assessed_version&&a.jsxs("span",{children:[" • Assessed: ",a.jsx("span",{className:"text-rose-300",children:v.canonical_assessed_version})]})]}),a.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:v.advisory_summary||"Active security advisory detected in canonical database."}),a.jsxs("div",{className:"flex items-center justify-between pt-2 border-t border-rose-500/20 text-xs font-mono",children:[a.jsxs("span",{className:"text-slate-400",children:["Blast Radius: ",v.downstream_reach," pkgs"]}),a.jsx("button",{onClick:()=>{s(v.package_name),e("graph3d")},className:"text-rose-400 hover:text-rose-300 hover:underline flex items-center gap-1 font-semibold",children:"Inspect in 3D Universe →"})]})]},v.package_name))})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[a.jsxs("h4",{className:"text-sm font-semibold text-white flex items-center gap-2",children:[a.jsx(Gs,{className:"w-4 h-4 text-indigo-400"}),"Parsed Project Dependencies Breakdown (",d.dependencies.length,")"]}),a.jsx("span",{className:"text-xs text-slate-400",children:"Cross-referenced against SentinelGraph"})]}),a.jsx("div",{className:"overflow-x-auto",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Package Name"}),a.jsx("th",{children:"Declared Range"}),a.jsx("th",{children:"Type"}),a.jsx("th",{children:"SentinelGraph Baseline"}),a.jsx("th",{children:"In-Degree"}),a.jsx("th",{children:"Downstream Reach"}),a.jsx("th",{children:"Risk (M7)"}),a.jsx("th",{children:"Action"})]})}),a.jsx("tbody",{children:d.dependencies.map(v=>a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-medium text-white",children:v.package_name}),a.jsx("td",{className:"font-mono text-slate-300 text-xs",children:v.declared_version_range}),a.jsx("td",{children:a.jsx("span",{className:"badge badge-neutral text-[10px]",children:v.dep_type})}),a.jsx("td",{children:a.jsx("span",{className:`badge ${v.is_vulnerable?"badge-threat":v.in_canonical_baseline?"badge-safe":"badge-neutral"}`,children:v.is_vulnerable?"MATCHED_VULNERABILITY":v.in_canonical_baseline?"CANONICAL (NO KNOWN MATCH)":"EXTERNAL (UNASSESSED)"})}),a.jsx("td",{className:"font-mono text-slate-300",children:v.in_degree_runtime}),a.jsx("td",{className:"font-mono text-slate-300",children:v.downstream_reach}),a.jsx("td",{className:"font-mono font-semibold text-indigo-400",children:v.in_canonical_baseline?v.m7_score.toFixed(3):"—"}),a.jsx("td",{children:v.in_canonical_baseline?a.jsx("button",{onClick:()=>{s(v.package_name),e("graph3d")},className:"text-xs text-indigo-400 hover:underline font-mono",children:"View Node →"}):a.jsx("span",{className:"text-xs text-slate-600 font-mono",children:"External"})})]},v.package_name))})]})})]})]})]})},fE=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=Me.useState([]),[l,u]=Me.useState([]),[d,f]=Me.useState("SOL-01"),[p,g]=Me.useState("ALL"),[y,_]=Me.useState(!0);Me.useEffect(()=>{Promise.all([tn.getOptimizations(),tn.getBudgetSensitivity()]).then(([m,U])=>{r(m.solutions),u(U.sensitivity_records),m.solutions.length>0&&f(m.solutions[0].solution_id),_(!1)}).catch(m=>console.error("Optimization load error:",m))},[]);const v=n.find(m=>m.solution_id===d),M=n.filter(m=>p==="ALL"?!0:m.cost_model===p),b=m=>{g(m);const U=n.filter(L=>m==="ALL"||L.cost_model===m);U.length>0&&!U.some(L=>L.solution_id===d)&&f(U[0].solution_id)},w=m=>{switch(m){case"EXACT_OPTIMAL":return"Exact ILP";case"GREEDY_EFFICIENCY":return"Greedy Heuristic";case"RANK_M7":return"Rank Baseline (M7)";case"RANK_M1":return"Rank Baseline (M1)";default:return m}},S=m=>{const L=m.solution_id.split("_").find(C=>C.startsWith("B"))||`B${m.budget}`;return`${w(m.method)} • ${L}`};return a.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[a.jsxs("div",{className:"flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/5 pb-3",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"text-xl font-bold tracking-tight text-white font-mono flex items-center gap-2",children:[a.jsx(nx,{className:"w-5 h-5 text-violet-400"}),"REMEDIATION OPTIMIZATION & PARETO TRADEOFFS"]}),a.jsx("p",{className:"text-xs text-slate-400",children:"Combinatorial ILP & greedy heuristic solvers optimizing structural mitigation under budget constraints"})]}),a.jsx("div",{className:"flex items-center gap-2",children:a.jsx("span",{className:"text-xs font-mono text-violet-400 px-3 py-1 rounded bg-violet-500/10 border border-violet-500/30",children:"16 Precomputed Solutions Available"})})]}),a.jsx(Ga,{message:"Hypothetical Optimization Heuristics: Modeled effort units (1.0 uniform cost, degree-weighted complexity) represent mathematical heuristics over static dependency graphs. They do NOT represent verified pull requests, developer refactoring hours, or semantic compatibility checks.",variant:"warning"}),a.jsxs("div",{className:"glass-panel p-4 space-y-3",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[a.jsx("div",{className:"text-xs font-mono font-semibold text-slate-300 uppercase tracking-wide",children:"Select Optimization Solution Run"}),a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Cost Model:"}),a.jsxs("select",{value:p,onChange:m=>b(m.target.value),className:"bg-[#070B14] border border-white/10 rounded-lg px-2.5 py-1 text-xs text-slate-300 font-mono focus:outline-none focus:border-cyan-500",children:[a.jsx("option",{value:"ALL",children:"All Cost Models (16)"}),a.jsx("option",{value:"UNIFORM",children:"Uniform Cost Model (11)"}),a.jsx("option",{value:"BY_TYPE",children:"By Type Cost Model (3)"}),a.jsx("option",{value:"BY_DEGREE",children:"By Degree Cost Model (2)"})]})]})]}),a.jsx("div",{className:"flex items-center gap-2.5 overflow-x-auto pb-1.5 pt-0.5",children:M.map(m=>{const U=m.solution_id===d;return a.jsxs("button",{onClick:()=>f(m.solution_id),className:`p-3 rounded-lg text-xs font-mono text-left whitespace-nowrap transition-all border shrink-0 ${U?"bg-violet-500/20 border-violet-500 text-white shadow-lg shadow-violet-500/15 ring-1 ring-violet-500/50":"bg-[#090E1A] border-white/10 hover:border-white/20 text-slate-400 hover:text-slate-200"}`,children:[a.jsxs("div",{className:"flex items-center justify-between gap-3",children:[a.jsx("span",{className:"font-bold text-white text-xs",children:S(m)}),a.jsx("span",{className:"badge badge-violet text-[9px]",children:m.solver_status})]}),a.jsxs("div",{className:"text-[11px] text-slate-400 mt-1.5 flex items-center gap-2",children:[a.jsxs("span",{children:["Budget: ",a.jsx("strong",{className:"text-slate-200",children:m.budget})]}),a.jsx("span",{children:"•"}),a.jsxs("span",{children:["Cost: ",a.jsx("strong",{className:"text-slate-200",children:m.total_cost.toFixed(1)})]}),a.jsx("span",{children:"•"}),a.jsxs("span",{children:["Mitigated: ",a.jsxs("strong",{className:"text-emerald-400",children:["+",m.reach_mitigated_total]})]})]})]},m.solution_id)})})]}),v&&a.jsxs("div",{className:"space-y-6",children:[a.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-violet-500",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[a.jsx("span",{className:"badge badge-violet",children:w(v.method)}),a.jsxs("span",{className:"badge badge-cyan",children:[v.cost_model," COST MODEL"]})]}),a.jsx("h3",{className:"text-base font-bold text-white font-mono",children:v.solution_id}),a.jsxs("p",{className:"text-xs text-slate-300 mt-1",children:["Objective: ",v.objective_type]})]}),a.jsxs("div",{className:"text-right",children:[a.jsx("div",{className:"text-[11px] font-mono text-slate-400",children:"Solver Status:"}),a.jsxs("div",{className:"text-sm font-mono font-bold text-emerald-400 flex items-center justify-end gap-1",children:[a.jsx(Yd,{className:"w-3.5 h-3.5"})," ",v.solver_status," (",v.computation_time_ms.toFixed(1)," ms)"]})]})]}),a.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono",children:[a.jsxs("div",{className:"p-3 rounded-lg bg-white/[0.02] border border-white/5",children:[a.jsx("div",{className:"text-slate-400 text-[11px]",children:"Budget Consumption"}),a.jsxs("div",{className:"text-base font-bold text-white mt-1",children:[v.total_cost.toFixed(1)," / ",v.budget.toFixed(1)]}),a.jsxs("div",{className:"text-[11px] text-cyan-400 mt-1",children:[(v.budget_utilized<=1?v.budget_utilized*100:v.budget_utilized).toFixed(1),"% utilized"]})]}),a.jsxs("div",{className:"p-3 rounded-lg bg-white/[0.02] border border-white/5",children:[a.jsx("div",{className:"text-slate-400 text-[11px]",children:"Actions Selected"}),a.jsxs("div",{className:"text-base font-bold text-white mt-1",children:[v.actions_selected_count," actions"]}),a.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:"From candidate pool"})]}),a.jsxs("div",{className:"p-3 rounded-lg bg-white/[0.02] border border-white/5",children:[a.jsx("div",{className:"text-slate-400 text-[11px]",children:"Total Reach Mitigated"}),a.jsx("div",{className:"text-base font-bold text-emerald-400 mt-1",children:v.reach_mitigated_total}),a.jsxs("div",{className:"text-[11px] text-slate-400 mt-1",children:[v.packages_reach_reduced," packages benefited"]})]}),a.jsxs("div",{className:"p-3 rounded-lg bg-white/[0.02] border border-white/5",children:[a.jsx("div",{className:"text-slate-400 text-[11px]",children:"Advisories Addressed"}),a.jsxs("div",{className:"text-base font-bold text-rose-400 mt-1",children:[v.positive_advisories_addressed," of 6"]}),a.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:"Known positive matches"})]})]})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-white/5 pb-3",children:[a.jsxs("h4",{className:"text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2",children:[a.jsx(dx,{className:"w-4 h-4 text-violet-400"}),"Funded Remediation Actions (",v.actions.length,")"]}),a.jsx("span",{className:"text-[11px] font-mono text-slate-400",children:"Order of execution priority"})]}),a.jsx("div",{className:"overflow-x-auto",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Action ID"}),a.jsx("th",{children:"Action Type"}),a.jsx("th",{children:"Target Package / Edge"}),a.jsx("th",{children:"Cost Allocated"}),a.jsx("th",{children:"Vulnerability Status"}),a.jsx("th",{children:"Standalone Reach Mitigated"}),a.jsx("th",{children:"Inspect"})]})}),a.jsxs("tbody",{children:[v.actions.map(m=>a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-violet-300",children:m.action_id}),a.jsx("td",{children:a.jsx("span",{className:"badge badge-neutral text-[10px]",children:m.action_type})}),a.jsx("td",{className:"font-mono text-white font-medium",children:m.target_entity}),a.jsxs("td",{className:"font-mono text-slate-300",children:[m.cost_allocated.toFixed(1)," units"]}),a.jsx("td",{children:a.jsx("span",{className:`badge ${m.vulnerability_status==="MATCHED_VULNERABILITY"?"badge-threat":"badge-neutral"}`,children:m.vulnerability_status})}),a.jsx("td",{className:"font-mono text-emerald-400 font-bold",children:m.standalone_reach_mitigated}),a.jsx("td",{children:a.jsx("button",{onClick:()=>{s(m.target_entity.split(" ")[0]),e("graph3d")},className:"text-xs font-mono text-cyan-400 hover:underline",children:"View Node →"})})]},m.action_id)),v.actions.length===0&&a.jsx("tr",{children:a.jsx("td",{colSpan:7,className:"text-center py-6 text-slate-500 font-mono text-xs",children:"Zero actions funded under this budget tier."})})]})]})})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-white/5 pb-3",children:[a.jsxs("h4",{className:"text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2",children:[a.jsx(hx,{className:"w-4 h-4 text-cyan-400"}),"Budget Sensitivity & Diminishing Marginal Returns"]}),a.jsx("span",{className:"text-[11px] font-mono text-slate-400",children:"Empirical Pareto Frontier Table (Uniform Cost Model)"})]}),a.jsx("div",{className:"overflow-x-auto",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Budget Tier"}),a.jsx("th",{children:"Cost Model"}),a.jsx("th",{children:"Solver Method"}),a.jsx("th",{children:"Total Cost"}),a.jsx("th",{children:"Actions Funded"}),a.jsx("th",{children:"Reach Mitigated"}),a.jsx("th",{children:"Advisories Addressed"}),a.jsx("th",{children:"Marginal Gain"}),a.jsx("th",{children:"Inspect Run"})]})}),a.jsx("tbody",{children:l.slice(0,10).map((m,U)=>a.jsxs("tr",{children:[a.jsxs("td",{className:"font-mono font-bold text-white",children:["Tier ",m.budget_tier.toFixed(1)]}),a.jsx("td",{className:"font-mono text-xs text-slate-400",children:m.cost_model}),a.jsx("td",{children:a.jsx("span",{className:"badge badge-neutral text-[9px]",children:w(m.solver_method)})}),a.jsx("td",{className:"font-mono text-slate-300",children:m.total_cost.toFixed(1)}),a.jsx("td",{className:"font-mono text-slate-300",children:m.selected_actions_count}),a.jsx("td",{className:"font-mono text-emerald-400 font-bold",children:m.reach_mitigated}),a.jsx("td",{className:"font-mono text-rose-400",children:m.advisories_addressed}),a.jsxs("td",{className:"font-mono text-cyan-400 font-semibold",children:["+",m.marginal_gain.toFixed(2)]}),a.jsx("td",{children:a.jsx("button",{onClick:()=>{const L=n.find(C=>Math.abs(C.budget-m.budget_tier)<.001&&C.cost_model===m.cost_model);L&&(f(L.solution_id),window.scrollTo({top:180,behavior:"smooth"}))},className:"text-xs font-mono text-violet-400 hover:text-violet-300 hover:underline",children:"Load Solution →"})})]},U))})]})})]})]})]})},pE=({onNavigateTab:s})=>{const[e,n]=Me.useState(null);return Me.useEffect(()=>{tn.getAbout().then(r=>n(r))},[]),a.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[a.jsxs("div",{className:"border-b border-white/5 pb-3",children:[a.jsxs("h2",{className:"text-xl font-bold tracking-tight text-white font-mono flex items-center gap-2",children:[a.jsx(ix,{className:"w-5 h-5 text-cyan-400"}),"RESEARCH METHODOLOGY & ARCHITECTURAL SPECIFICATION"]}),a.jsx("p",{className:"text-xs text-slate-400",children:"Formal academic foundations, graph orientation conventions, scoring algorithms, and scientific limitations"})]}),a.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[a.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[a.jsxs("div",{className:"flex items-center gap-2 border-b border-white/5 pb-2.5",children:[a.jsx(Ll,{className:"w-4 h-4 text-cyan-400"}),a.jsx("h3",{className:"text-xs font-mono font-bold text-white uppercase tracking-wider",children:"Graph Direction & Topological Conventions"})]}),a.jsxs("div",{className:"space-y-3 text-xs leading-relaxed text-slate-300",children:[a.jsxs("div",{className:"p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/30 font-mono",children:[a.jsx("strong",{className:"text-cyan-300",children:"Edge Direction (A -> B):"}),a.jsx("div",{className:"my-2 p-2 rounded bg-[#060911] border border-white/5 text-[11px] text-center text-cyan-400",children:"Package A [Consumer / Caller] ────► Package B [Dependency / Library]"}),a.jsxs("p",{className:"text-slate-300",children:["A directed edge from Package A to Package B denotes that ",a.jsx("em",{children:"Package A declares a dependency on Package B"}),"."]})]}),a.jsxs("ul",{className:"space-y-2 list-disc list-inside text-slate-400 font-mono text-[11px]",children:[a.jsxs("li",{children:[a.jsx("strong",{className:"text-slate-200",children:"In-Degree (N_in):"})," Count of packages declaring a direct dependency on this package. Directly measures immediate blast radius."]}),a.jsxs("li",{children:[a.jsx("strong",{className:"text-slate-200",children:"Out-Degree (N_out):"})," Count of packages this package depends upon. Measures inherited transitive attack surface."]}),a.jsxs("li",{children:[a.jsx("strong",{className:"text-slate-200",children:"PageRank:"})," Power-iteration centrality measuring how recursive structural authority concentrates in this package."]}),a.jsxs("li",{children:[a.jsx("strong",{className:"text-slate-200",children:"Downstream Reach:"})," Total unique packages reachable in the reverse dependency graph (full cascading blast radius)."]})]}),s&&a.jsx("button",{onClick:()=>s("graph3d"),className:"text-xs font-mono text-cyan-400 hover:underline flex items-center gap-1 pt-1",children:"Inspect Topological Graph in 3D Universe →"})]})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[a.jsxs("div",{className:"flex items-center gap-2 border-b border-white/5 pb-2.5",children:[a.jsx(lx,{className:"w-4 h-4 text-rose-400"}),a.jsx("h3",{className:"text-xs font-mono font-bold text-white uppercase tracking-wider",children:"Vulnerability Assessment Semantics"})]}),a.jsxs("div",{className:"space-y-2.5 text-xs",children:[a.jsxs("div",{className:"p-3 rounded-lg bg-rose-500/10 border border-rose-500/25",children:[a.jsxs("div",{className:"flex items-center justify-between",children:[a.jsx("span",{className:"font-mono font-bold text-rose-400",children:"MATCHED_VULNERABILITY (n=6)"}),a.jsx("span",{className:"badge badge-threat text-[9px]",children:"Verified Threat"})]}),a.jsxs("p",{className:"text-[11px] text-slate-300 mt-1",children:["Exact semantic version matched an active, non-withdrawn Google OSV advisory. Verified packages: ",a.jsx("code",{className:"text-rose-300",children:"hoek"}),", ",a.jsx("code",{className:"text-rose-300",children:"ammo"}),", ",a.jsx("code",{className:"text-rose-300",children:"hapi"}),", ",a.jsx("code",{className:"text-rose-300",children:"node-forge"}),", ",a.jsx("code",{className:"text-rose-300",children:"urllib"}),", ",a.jsx("code",{className:"text-rose-300",children:"request"}),"."]}),s&&a.jsx("button",{onClick:()=>s("vulnerabilities"),className:"mt-2 text-xs font-mono text-rose-300 hover:underline flex items-center gap-1 font-semibold",children:"View 6 Positives in Vulnerability Intel →"})]}),a.jsxs("div",{className:"p-3 rounded-lg bg-slate-800/40 border border-white/5",children:[a.jsx("span",{className:"font-mono font-bold text-slate-300",children:"NO_KNOWN_MATCH (n=994)"}),a.jsxs("p",{className:"text-[11px] text-slate-400 mt-1",children:["No matching advisory found in OSV feeds for this version. ",a.jsx("em",{children:"Crucially, absence of advisory evidence is NOT proof of security."})]})]}),a.jsxs("div",{className:"p-3 rounded-lg bg-amber-500/10 border border-amber-500/25",children:[a.jsx("span",{className:"font-mono font-bold text-amber-400",children:"QUERY_FAILED (n=2)"}),a.jsxs("p",{className:"text-[11px] text-slate-300 mt-1",children:["Metadata collection from npm registry failed (",a.jsx("code",{className:"text-amber-300",children:"@types/inquirer"}),", ",a.jsx("code",{className:"text-amber-300",children:"inquirer"}),"). Strictly segregated from negative outcomes."]})]})]})]})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2.5",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx(Gs,{className:"w-4 h-4 text-violet-400"}),a.jsx("h3",{className:"text-xs font-mono font-bold text-white uppercase tracking-wider",children:"Risk Prioritization Models (M1 through M8)"})]}),s&&a.jsx("button",{onClick:()=>s("vulnerabilities"),className:"text-xs font-mono text-violet-400 hover:underline flex items-center gap-1",children:"Interactive α-Slider & Model Comparison →"})]}),a.jsx("div",{className:"overflow-x-auto",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Model ID"}),a.jsx("th",{children:"Model Designation"}),a.jsx("th",{children:"Mathematical Formulation"}),a.jsx("th",{children:"Academic Purpose"})]})}),a.jsxs("tbody",{children:[a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-white",children:"M1"}),a.jsx("td",{className:"font-mono text-xs text-slate-300",children:"Maximum OSV Severity"}),a.jsx("td",{className:"font-mono text-xs text-cyan-400",children:"max(MappedSeverity(a)) ∈ [0.0, 1.0]"}),a.jsx("td",{className:"text-xs text-slate-400",children:"Traditional CVE/OSV advisory triage ranking"})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-white",children:"M2"}),a.jsx("td",{className:"font-mono text-xs text-slate-300",children:"Runtime PageRank Percentile"}),a.jsx("td",{className:"font-mono text-xs text-cyan-400",children:"PctRank(PageRank_runtime)"}),a.jsx("td",{className:"text-xs text-slate-400",children:"Pure graph centrality triage"})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-white",children:"M3"}),a.jsx("td",{className:"font-mono text-xs text-slate-300",children:"Runtime In-Degree Percentile"}),a.jsx("td",{className:"font-mono text-xs text-cyan-400",children:"PctRank(InDegree_runtime)"}),a.jsx("td",{className:"text-xs text-slate-400",children:"Direct popularity triage"})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-white",children:"M4"}),a.jsx("td",{className:"font-mono text-xs text-slate-300",children:"Runtime Downstream Reach"}),a.jsx("td",{className:"font-mono text-xs text-cyan-400",children:"PctRank(DownstreamReach_runtime)"}),a.jsx("td",{className:"text-xs text-slate-400",children:"Full transitive blast radius"})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-white",children:"M5"}),a.jsx("td",{className:"font-mono text-xs text-slate-300",children:"Composite Exposure Baseline"}),a.jsx("td",{className:"font-mono text-xs text-cyan-400",children:"(M2 + M3 + M4) / 3"}),a.jsx("td",{className:"text-xs text-slate-400",children:"Equal-weighted average of PR, In-Degree, and Reach percentiles"})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-white",children:"M6"}),a.jsx("td",{className:"font-mono text-xs text-slate-300",children:"Gated Remediation Multiplier"}),a.jsx("td",{className:"font-mono text-xs text-rose-400",children:"S_vuln · (1 + S_graph)"}),a.jsx("td",{className:"text-xs text-slate-400",children:"Zeroes unlabelled nodes; graph structure breaks ties among confirmed flaws"})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-white",children:"M7"}),a.jsx("td",{className:"font-mono text-xs text-slate-300",children:"Additive Hybrid Model"}),a.jsx("td",{className:"font-mono text-xs text-cyan-400",children:"α·S_vuln + (1 - α)·S_graph"}),a.jsx("td",{className:"text-xs text-slate-400",children:"Additive hybrid (default α = 0.5) for proactive attack-surface monitoring"})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-white",children:"M8"}),a.jsx("td",{className:"font-mono text-xs text-slate-300",children:"All-Declarations Sensitivity"}),a.jsx("td",{className:"font-mono text-xs text-violet-400",children:"S_vuln · (1 + S_graph_all)"}),a.jsx("td",{className:"text-xs text-slate-400",children:"Sensitivity variant testing dev/peer/optional dependency distortion"})]})]})]})})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-3 border-l-4 border-l-amber-500",children:[a.jsxs("div",{className:"flex items-center gap-2 border-b border-white/5 pb-2.5",children:[a.jsx(z0,{className:"w-4 h-4 text-amber-400"}),a.jsx("h3",{className:"text-xs font-mono font-bold text-white uppercase tracking-wider",children:"Scientific Limitations & Boundary Disclosures"})]}),a.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300 leading-relaxed",children:[a.jsxs("div",{className:"space-y-1",children:[a.jsx("strong",{className:"text-amber-300 font-mono",children:"1. Open-World Graph Truncation:"}),a.jsx("p",{className:"text-slate-400",children:"Dependencies pointing outside the canonical 1,000 package population are modeled as boundary leaves in induced views."})]}),a.jsxs("div",{className:"space-y-1",children:[a.jsx("strong",{className:"text-amber-300 font-mono",children:"2. Static Package-Level Topologies:"}),a.jsx("p",{className:"text-slate-400",children:"SentinelGraph evaluates package manifest declarations, not dynamic execution call-trees or dead-code elimination."})]}),a.jsxs("div",{className:"space-y-1",children:[a.jsx("strong",{className:"text-amber-300 font-mono",children:"3. No Zero-Day Synthesis:"}),a.jsx("p",{className:"text-slate-400",children:"The platform matches published advisories (CVE/GHSA) and measures structural exposure; it does not claim zero-day forecasting."})]}),a.jsxs("div",{className:"space-y-1",children:[a.jsx("strong",{className:"text-amber-300 font-mono",children:"4. Hypothetical Remediation Heuristics:"}),a.jsx("p",{className:"text-slate-400",children:"Simulations and optimization actions represent mathematical graph state transitions, not verified production code refactorings."})]})]})]})]})},mE=()=>{var St,Ge,D,T;const[s,e]=Me.useState("exposure"),[n,r]=Me.useState(null),[l,u]=Me.useState("E3"),[d,f]=Me.useState("VIEW_B"),[p,g]=Me.useState("chalk"),[y,_]=Me.useState("5.3.0"),[v,M]=Me.useState(0),[b,w]=Me.useState(10),[S,m]=Me.useState(null),[U,L]=Me.useState(!1),[C,Q]=Me.useState(null),[B,O]=Me.useState(null),[V,P]=Me.useState("R4"),[A,I]=Me.useState("Top 20% (Primary)"),[re,ee]=Me.useState("chalk"),[ue,pe]=Me.useState("5.3.0"),[G,he]=Me.useState(0),[F,ce]=Me.useState(0),[te,j]=Me.useState(null),[ie,Re]=Me.useState(!1),[K,ge]=Me.useState(null),[Ee,_e]=Me.useState(null),[Pe,Le]=Me.useState(!0),[Ke,Tt]=Me.useState(null);Me.useEffect(()=>{let R=!0;return Le(!0),Promise.allSettled([tn.getExposureExperiments(),tn.getRiskExperiments(),tn.getMLMetrics()]).then(([de,xe,me])=>{R&&(de.status==="fulfilled"&&(r(de.value),de.value.selected_experiment&&u(de.value.selected_experiment)),xe.status==="fulfilled"&&O(xe.value),me.status==="fulfilled"&&_e(me.value),Le(!1))}).catch(de=>{R&&(Tt(de.message||"Failed to load ML artifacts."),Le(!1))}),()=>{R=!1}},[]);const dt=async R=>{const de=R||p;L(!0),Q(null);try{const xe=await tn.predictExposureV2({package_name:de,latest_version:y,direct_dependencies_count:Number(v),dev_dependencies_count:Number(b)},l,!0);m(xe)}catch(xe){Q(xe.message||"Prediction failed.")}finally{L(!1)}},Nt=async R=>{const de=R||re;Re(!0),ge(null);try{const xe=await tn.predictRisk({package_name:de,latest_version:ue,direct_dependencies_count:Number(G),matched_advisories_count:Number(F)},V,!0);j(xe)}catch(xe){ge(xe.message||"Risk prediction failed.")}finally{Re(!1)}},X=(R,de,xe)=>{g(R),_(de),M(xe),dt(R)},$t=(R,de,xe,me)=>{ee(R),pe(de),he(xe),ce(me),Nt(R)};if(Pe)return a.jsxs("div",{className:"flex flex-col items-center justify-center p-16 space-y-4",children:[a.jsx("div",{className:"animate-spin rounded-full h-10 w-10 border-4 border-indigo-500 border-t-transparent"}),a.jsx("p",{className:"text-gray-400 font-medium",children:"Loading SentinelGraph Dual ML Research Benchmarks..."})]});if(Ke)return a.jsxs("div",{className:"p-6 bg-red-900/20 border border-red-500/30 rounded-xl m-6 text-red-300 flex items-center space-x-3",children:[a.jsx(Ha,{className:"w-6 h-6 flex-shrink-0 text-red-400"}),a.jsxs("div",{children:[a.jsx("h4",{className:"font-semibold",children:"Failed to Load ML Benchmarks"}),a.jsx("p",{className:"text-sm opacity-90",children:Ke})]})]});const ct=((n==null?void 0:n.metrics)||[]).filter(R=>R.experiment_id!==l?!1:d==="VIEW_B"?R.view.includes("View B"):d==="VIEW_A"?R.view.includes("View A"):!0),lt=((B==null?void 0:B.regression_metrics)||[]).filter(R=>R.experiment_id===V),Ze=((B==null?void 0:B.classification_metrics)||[]).filter(R=>R.experiment_id===V&&R.cutoff_tier.includes(A.split(" ")[0]));return a.jsxs("div",{className:"space-y-6 pb-12",children:[a.jsxs("div",{className:"bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/20 rounded-2xl p-6 shadow-xl",children:[a.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center space-x-2 text-indigo-400 font-semibold tracking-wider text-xs uppercase mb-1",children:[a.jsx(ux,{className:"w-4 h-4"}),a.jsx("span",{children:"SentinelGraph Dual ML Research Suite"})]}),a.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-white",children:"Graph-Aware Exposure & Risk Prioritization"}),a.jsx("p",{className:"text-slate-400 text-sm mt-1 max-w-3xl",children:"Rigorous comparative investigation of package metadata, graph topology, and vulnerability features for structural systemic exposure prediction and M7 multi-metric risk ranking surrogate learning."})]}),a.jsxs("div",{className:"flex items-center space-x-2 bg-slate-800/80 border border-slate-700/60 rounded-xl px-4 py-2.5",children:[a.jsx(W0,{className:"w-5 h-5 text-indigo-400"}),a.jsxs("div",{className:"text-xs",children:[a.jsx("div",{className:"text-slate-400",children:"Canonical Cohort"}),a.jsx("div",{className:"text-white font-bold",children:"1,000 Packages (700/150/150)"})]})]})]}),a.jsxs("div",{className:"flex space-x-2 mt-6 border-b border-slate-800 pb-3",children:[a.jsxs("button",{onClick:()=>e("exposure"),className:`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${s==="exposure"?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30":"bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800"}`,children:[a.jsx(Y0,{className:"w-4 h-4"}),a.jsx("span",{children:"Task 1: Systemic Exposure (E1–E5)"})]}),a.jsxs("button",{onClick:()=>e("risk"),className:`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${s==="risk"?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30":"bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800"}`,children:[a.jsx(qi,{className:"w-4 h-4"}),a.jsx("span",{children:"Task 2: Risk Prioritization (R1–R4)"})]}),a.jsxs("button",{onClick:()=>e("historical"),className:`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${s==="historical"?"bg-indigo-600 text-white shadow-lg shadow-indigo-600/30":"bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800"}`,children:[a.jsx(Hp,{className:"w-4 h-4"}),a.jsx("span",{children:"Historical 9-Model Baseline"})]})]})]}),s==="exposure"&&a.jsxs("div",{className:"space-y-6",children:[a.jsx("div",{className:"grid grid-cols-1 md:grid-cols-5 gap-3",children:[{id:"E1",name:"Manifest Baseline",feats:"11 feats",f1:"0.4660",prauc:"0.2880",roc:"0.6418",highlight:!1},{id:"E2",name:"Enhanced Metadata",feats:"21 feats",f1:"0.5517",prauc:"0.5237",roc:"0.8062",highlight:!1},{id:"E3",name:"Graph-Aware (Best)",feats:"11 feats",f1:"0.8475",prauc:"0.8984",roc:"0.9700",highlight:!0},{id:"E4",name:"Metadata + Graph",feats:"32 feats",f1:"0.8136",prauc:"0.8923",roc:"0.9681",highlight:!1},{id:"E5",name:"Full Features + Vuln",feats:"40 feats",f1:"0.8136",prauc:"0.8923",roc:"0.9681",highlight:!1}].map(R=>a.jsxs("div",{onClick:()=>u(R.id),className:`cursor-pointer p-4 rounded-xl border transition-all ${l===R.id?"bg-indigo-950/60 border-indigo-500 shadow-md ring-1 ring-indigo-500":"bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40"}`,children:[a.jsxs("div",{className:"flex items-center justify-between text-xs mb-1",children:[a.jsx("span",{className:"font-bold text-indigo-400",children:R.id}),a.jsx("span",{className:"text-slate-500",children:R.feats})]}),a.jsx("div",{className:"text-sm font-semibold text-white truncate",children:R.name}),a.jsxs("div",{className:"mt-2 flex items-baseline justify-between",children:[a.jsx("span",{className:"text-xs text-slate-400",children:"Best F1:"}),a.jsx("span",{className:`text-base font-bold ${R.highlight?"text-emerald-400":"text-slate-200"}`,children:R.f1})]}),a.jsxs("div",{className:"flex items-baseline justify-between text-xs text-slate-400 mt-0.5",children:[a.jsx("span",{children:"PR-AUC:"}),a.jsx("span",{className:"font-medium text-slate-300",children:R.prauc})]})]},R.id))}),a.jsxs("div",{className:"p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-start space-x-3 text-amber-200 text-xs",children:[a.jsx(sd,{className:"w-5 h-5 flex-shrink-0 text-amber-400 mt-0.5"}),a.jsxs("div",{className:"space-y-1",children:[a.jsxs("div",{children:[a.jsx("span",{className:"font-bold text-amber-300 uppercase tracking-wide mr-2",children:"Scientific Framing:"}),"Task 1 predicts ",a.jsx("strong",{children:"graph-derived systemic exposure"})," (downstream dependents blast radius ≥ 8) derived from the induced runtime dependency network. It does ",a.jsx("em",{children:"not"})," predict software vulnerability presence or malware."]}),a.jsxs("div",{className:"text-amber-200/80",children:[a.jsx("strong",{children:"Transductive & Temporal Disclosures:"})," Graph metrics (E3–E5) are evaluated in a transductive setting on the observed 1,000-node graph (inductive cold-start generalization to unobserved external nodes is not claimed). Enhanced metadata features reflect cumulative cross-sectional snapshot state. Adding available OSV vulnerability features (E5 vs E4) did not produce a measurable improvement in exposure prediction."]})]})]}),a.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[a.jsxs("div",{className:"lg:col-span-2 bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4",children:[a.jsxs("div",{children:[a.jsxs("h3",{className:"text-lg font-bold text-white flex items-center space-x-2",children:[a.jsx(cx,{className:"w-5 h-5 text-indigo-400"}),a.jsxs("span",{children:["Six-Model Benchmark — ",l]})]}),a.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:n==null?void 0:n.experiment_descriptions[l]})]}),a.jsxs("div",{className:"flex items-center space-x-1 bg-slate-800 p-1 rounded-lg text-xs",children:[a.jsx("button",{onClick:()=>f("VIEW_B"),className:`px-2.5 py-1 rounded font-medium ${d==="VIEW_B"?"bg-indigo-600 text-white":"text-slate-400 hover:text-white"}`,children:"View B (τ*)"}),a.jsx("button",{onClick:()=>f("VIEW_A"),className:`px-2.5 py-1 rounded font-medium ${d==="VIEW_A"?"bg-indigo-600 text-white":"text-slate-400 hover:text-white"}`,children:"View A (0.50)"}),a.jsx("button",{onClick:()=>f("ALL"),className:`px-2.5 py-1 rounded font-medium ${d==="ALL"?"bg-indigo-600 text-white":"text-slate-400 hover:text-white"}`,children:"All Views"})]})]}),a.jsx("div",{className:"overflow-x-auto",children:a.jsxs("table",{className:"w-full text-left text-xs border-collapse",children:[a.jsx("thead",{children:a.jsxs("tr",{className:"border-b border-slate-800 text-slate-400 font-semibold bg-slate-800/40",children:[a.jsx("th",{className:"py-2.5 px-3",children:"Model"}),a.jsx("th",{className:"py-2.5 px-2",children:"View (τ)"}),a.jsx("th",{className:"py-2.5 px-2",children:"Accuracy"}),a.jsx("th",{className:"py-2.5 px-2",children:"Precision"}),a.jsx("th",{className:"py-2.5 px-2",children:"Recall"}),a.jsx("th",{className:"py-2.5 px-2 font-bold text-white",children:"F1 Score"}),a.jsx("th",{className:"py-2.5 px-2",children:"PR-AUC"}),a.jsx("th",{className:"py-2.5 px-2",children:"ROC-AUC"}),a.jsx("th",{className:"py-2.5 px-2",children:"CM (TP/FP/TN/FN)"}),a.jsx("th",{className:"py-2.5 px-2",children:"Time"})]})}),a.jsx("tbody",{className:"divide-y divide-slate-800/60",children:ct.map((R,de)=>{const xe=R.f1_score>=.84||l==="E1"&&R.f1_score>=.46;return a.jsxs("tr",{className:`hover:bg-slate-800/30 transition-colors ${xe&&R.view.includes("View B")?"bg-emerald-950/20":""}`,children:[a.jsxs("td",{className:"py-2 px-3 font-medium text-white flex items-center space-x-1.5",children:[xe&&R.view.includes("View B")&&a.jsx(Yd,{className:"w-3.5 h-3.5 text-emerald-400"}),a.jsx("span",{children:R.model_name})]}),a.jsxs("td",{className:"py-2 px-2 text-slate-400 whitespace-nowrap",children:["τ=",R.decision_threshold.toFixed(2)]}),a.jsxs("td",{className:"py-2 px-2 text-slate-300",children:[(R.accuracy*100).toFixed(1),"%"]}),a.jsx("td",{className:"py-2 px-2 text-slate-300",children:R.precision.toFixed(4)}),a.jsx("td",{className:"py-2 px-2 text-slate-300",children:R.recall.toFixed(4)}),a.jsx("td",{className:"py-2 px-2 font-bold text-emerald-400",children:R.f1_score.toFixed(4)}),a.jsx("td",{className:"py-2 px-2 text-indigo-300 font-medium",children:R.pr_auc.toFixed(4)}),a.jsx("td",{className:"py-2 px-2 text-slate-300",children:R.roc_auc.toFixed(4)}),a.jsxs("td",{className:"py-2 px-2 text-slate-400 font-mono text-[11px]",children:[R.true_positives,"/",R.false_positives,"/",R.true_negatives,"/",R.false_negatives]}),a.jsxs("td",{className:"py-2 px-2 text-slate-500",children:[R.training_time_seconds.toFixed(2),"s"]})]},de)})})]})})]}),a.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between",children:a.jsxs("div",{children:[a.jsxs("h3",{className:"text-lg font-bold text-white flex items-center space-x-2",children:[a.jsx(Gp,{className:"w-5 h-5 text-indigo-400"}),a.jsx("span",{children:"Live Exposure Predictor"})]}),a.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Interactive prediction across E1–E5 with ground-truth comparison."}),a.jsxs("div",{className:"mt-3",children:[a.jsx("div",{className:"text-xs text-slate-500 font-semibold mb-1",children:"Quick Benchmarks:"}),a.jsx("div",{className:"flex flex-wrap gap-1.5",children:[{name:"chalk",ver:"5.3.0",deps:0},{name:"express",ver:"4.19.2",deps:31},{name:"semver",ver:"7.6.0",deps:0},{name:"lodash",ver:"4.17.21",deps:0},{name:"yargs",ver:"17.7.2",deps:8}].map(R=>a.jsx("button",{onClick:()=>X(R.name,R.ver,R.deps),className:"px-2 py-1 bg-slate-800 hover:bg-indigo-600/30 text-slate-300 hover:text-white rounded text-xs transition",children:R.name},R.name))})]}),a.jsxs("div",{className:"space-y-3 mt-4",children:[a.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-slate-400",children:"Package Name"}),a.jsx("input",{type:"text",value:p,onChange:R=>g(R.target.value),className:"w-full mt-1 bg-slate-800/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-slate-400",children:"SemVer Release"}),a.jsx("input",{type:"text",value:y,onChange:R=>_(R.target.value),className:"w-full mt-1 bg-slate-800/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"})]})]}),a.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-slate-400",children:"Direct Deps"}),a.jsx("input",{type:"number",min:"0",value:v,onChange:R=>M(Number(R.target.value)),className:"w-full mt-1 bg-slate-800/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-slate-400",children:"Active Feature Set"}),a.jsxs("select",{value:l,onChange:R=>u(R.target.value),className:"w-full mt-1 bg-slate-800/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500",children:[a.jsx("option",{value:"E1",children:"E1: Manifest Baseline (11 feats)"}),a.jsx("option",{value:"E2",children:"E2: Enhanced Metadata (21 feats)"}),a.jsx("option",{value:"E3",children:"E3: Graph-Aware (11 feats - Best)"}),a.jsx("option",{value:"E4",children:"E4: Metadata + Graph (32 feats)"}),a.jsx("option",{value:"E5",children:"E5: Full Features (40 feats)"})]})]})]}),a.jsx("button",{onClick:()=>dt(),disabled:U,className:"w-full py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold rounded-lg text-xs shadow-md transition flex items-center justify-center space-x-2",children:U?a.jsx("span",{children:"Running Inference..."}):a.jsxs(a.Fragment,{children:[a.jsx(dx,{className:"w-4 h-4"}),a.jsx("span",{children:"Predict Systemic Exposure"})]})}),C&&a.jsx("div",{className:"text-red-400 text-xs mt-1",children:C})]}),S&&a.jsxs("div",{className:"mt-4 p-3 bg-slate-800/80 border border-slate-700/60 rounded-xl space-y-2.5",children:[a.jsxs("div",{className:"flex items-center justify-between",children:[a.jsx("span",{className:"text-xs text-slate-400",children:"Predicted Classification:"}),a.jsx("span",{className:`px-2 py-0.5 rounded text-xs font-bold ${S.predicted_label===1?"bg-red-500/20 text-red-400 border border-red-500/30":"bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"}`,children:S.exposure_classification})]}),a.jsxs("div",{className:"flex items-center justify-between text-xs",children:[a.jsx("span",{className:"text-slate-400",children:"Calibrated Probability:"}),a.jsxs("span",{className:"font-mono font-bold text-white",children:[(S.calibrated_probability*100).toFixed(1),"% (Threshold: ≥"," ",(S.decision_threshold*100).toFixed(1),"%)"]})]}),((St=S.ground_truth)==null?void 0:St.ground_truth_available)&&a.jsxs("div",{className:"pt-2 border-t border-slate-700/50 text-[11px] space-y-1",children:[a.jsx("div",{className:"text-slate-400 font-semibold",children:"Observed Ground Truth:"}),a.jsxs("div",{className:"flex justify-between text-slate-300",children:[a.jsx("span",{children:"Downstream Reach:"}),a.jsxs("span",{className:"font-bold",children:[S.ground_truth.measured_downstream_reach," packages"]})]}),a.jsxs("div",{className:"flex justify-between text-slate-300",children:[a.jsx("span",{children:"Validation Assessment:"}),a.jsx("span",{className:"font-bold text-emerald-400",children:S.ground_truth.assessment})]})]})]})]})})]})]}),s==="risk"&&a.jsxs("div",{className:"space-y-6",children:[a.jsxs("div",{className:"p-4 bg-indigo-950/40 border border-indigo-500/30 rounded-xl flex items-start space-x-3 text-indigo-200 text-xs",children:[a.jsx(sd,{className:"w-5 h-5 flex-shrink-0 text-indigo-400 mt-0.5"}),a.jsxs("div",{className:"space-y-1",children:[a.jsxs("div",{children:[a.jsx("span",{className:"font-bold text-white uppercase tracking-wide mr-2",children:"M7 Surrogate Framing:"}),"Task 2 investigates learning SentinelGraph's multi-metric risk ranking formula:",a.jsx("code",{className:"mx-1 px-1.5 py-0.5 bg-slate-800 rounded text-amber-300 font-mono",children:"M7 = 0.5 × S_vuln + 0.5 × S_graph"}),"This operates as an explicit machine learning surrogate to evaluate whether ML models can approximate analytical multi-metric cybersecurity triage when graph or vulnerability features are withheld or provided."]}),a.jsxs("div",{className:"text-indigo-200/80",children:[a.jsx("strong",{children:"Cutoff & Real-World Disclosures:"})," Evaluated across retrospective cohort-relative cutoffs (Top 20% = 40.17) and prospective-safe training-derived cutoffs (Top 20% = 40.34, F1=0.9388). High surrogate accuracy demonstrates formula learnability without direct target leakage, NOT real-world incident probabilities."]})]})]}),a.jsx("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4",children:[{id:"R1",name:"Metadata Only",feats:"21 feats",r2:"0.1582",f1:"0.4086",sp:"0.4245"},{id:"R2",name:"Metadata + Graph",feats:"32 feats",r2:"0.9925",f1:"0.9412",sp:"0.9641"},{id:"R3",name:"Metadata + Vulnerability",feats:"29 feats",r2:"0.1650",f1:"0.4000",sp:"0.4324"},{id:"R4",name:"All Signals Combined",feats:"40 feats",r2:"0.9948",f1:"0.9615",sp:"0.9960"}].map(R=>a.jsxs("div",{onClick:()=>P(R.id),className:`cursor-pointer p-4 rounded-xl border transition-all ${V===R.id?"bg-indigo-950/60 border-indigo-500 shadow-md ring-1 ring-indigo-500":"bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40"}`,children:[a.jsxs("div",{className:"flex items-center justify-between text-xs mb-1",children:[a.jsx("span",{className:"font-bold text-indigo-400",children:R.id}),a.jsx("span",{className:"text-slate-500",children:R.feats})]}),a.jsx("div",{className:"text-sm font-semibold text-white",children:R.name}),a.jsxs("div",{className:"mt-2.5 space-y-1 text-xs",children:[a.jsxs("div",{className:"flex justify-between",children:[a.jsx("span",{className:"text-slate-400",children:"Regression R²:"}),a.jsx("span",{className:`font-bold ${parseFloat(R.r2)>.9?"text-emerald-400":"text-amber-400"}`,children:R.r2})]}),a.jsxs("div",{className:"flex justify-between",children:[a.jsx("span",{className:"text-slate-400",children:"Spearman ρ:"}),a.jsx("span",{className:"font-medium text-slate-300",children:R.sp})]}),a.jsxs("div",{className:"flex justify-between",children:[a.jsx("span",{className:"text-slate-400",children:"Top 20% F1:"}),a.jsx("span",{className:`font-bold ${parseFloat(R.f1)>.9?"text-emerald-400":"text-slate-300"}`,children:R.f1})]})]})]},R.id))}),a.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[a.jsxs("div",{className:"lg:col-span-2 space-y-6",children:[a.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg",children:[a.jsxs("h3",{className:"text-lg font-bold text-white flex items-center space-x-2 mb-1",children:[a.jsx(hx,{className:"w-5 h-5 text-indigo-400"}),a.jsxs("span",{children:["Continuous M7 Regression — ",V]})]}),a.jsx("p",{className:"text-xs text-slate-400 mb-3",children:"Predicting continuous risk score M7 ∈ [0, 100]. Notice how R² leaps from 0.16 to >0.99 when dependency graph metrics are provided."}),a.jsx("div",{className:"overflow-x-auto",children:a.jsxs("table",{className:"w-full text-left text-xs border-collapse",children:[a.jsx("thead",{children:a.jsxs("tr",{className:"border-b border-slate-800 text-slate-400 font-semibold bg-slate-800/40",children:[a.jsx("th",{className:"py-2.5 px-3",children:"Model"}),a.jsx("th",{className:"py-2.5 px-2",children:"MAE"}),a.jsx("th",{className:"py-2.5 px-2",children:"RMSE"}),a.jsx("th",{className:"py-2.5 px-2 font-bold text-white",children:"R² Score"}),a.jsx("th",{className:"py-2.5 px-2 font-bold text-indigo-300",children:"Spearman ρ"}),a.jsx("th",{className:"py-2.5 px-2",children:"Time"})]})}),a.jsx("tbody",{className:"divide-y divide-slate-800/60",children:lt.map((R,de)=>a.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[a.jsx("td",{className:"py-2 px-3 font-medium text-white",children:R.model_name}),a.jsx("td",{className:"py-2 px-2 text-slate-300",children:R.mae.toFixed(4)}),a.jsx("td",{className:"py-2 px-2 text-slate-300",children:R.rmse.toFixed(4)}),a.jsx("td",{className:`py-2 px-2 font-bold ${R.r2_score>.9?"text-emerald-400":"text-amber-400"}`,children:R.r2_score.toFixed(4)}),a.jsx("td",{className:"py-2 px-2 font-bold text-indigo-300",children:R.spearman_rho.toFixed(4)}),a.jsxs("td",{className:"py-2 px-2 text-slate-500",children:[R.training_time_seconds.toFixed(2),"s"]})]},de))})]})})]}),a.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2",children:[a.jsxs("div",{children:[a.jsxs("h3",{className:"text-lg font-bold text-white flex items-center space-x-2",children:[a.jsx(qi,{className:"w-5 h-5 text-indigo-400"}),a.jsxs("span",{children:["High-Priority Classification & Sensitivity — ",V]})]}),a.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Classifying packages into cohort-relative top priority tiers."})]}),a.jsx("div",{className:"flex items-center space-x-1 bg-slate-800 p-1 rounded-lg text-xs",children:["Top 20% (Primary)","Top 10%","Top 25%"].map(R=>a.jsx("button",{onClick:()=>I(R),className:`px-2.5 py-1 rounded font-medium ${A.startsWith(R.split(" ")[0])?"bg-indigo-600 text-white":"text-slate-400 hover:text-white"}`,children:R},R))})]}),a.jsx("div",{className:"overflow-x-auto",children:a.jsxs("table",{className:"w-full text-left text-xs border-collapse",children:[a.jsx("thead",{children:a.jsxs("tr",{className:"border-b border-slate-800 text-slate-400 font-semibold bg-slate-800/40",children:[a.jsx("th",{className:"py-2.5 px-3",children:"Model"}),a.jsx("th",{className:"py-2.5 px-2",children:"Threshold (τ*)"}),a.jsx("th",{className:"py-2.5 px-2",children:"Accuracy"}),a.jsx("th",{className:"py-2.5 px-2",children:"Precision"}),a.jsx("th",{className:"py-2.5 px-2",children:"Recall"}),a.jsx("th",{className:"py-2.5 px-2 font-bold text-white",children:"F1 Score"}),a.jsx("th",{className:"py-2.5 px-2",children:"PR-AUC"}),a.jsx("th",{className:"py-2.5 px-2",children:"ROC-AUC"})]})}),a.jsx("tbody",{className:"divide-y divide-slate-800/60",children:Ze.map((R,de)=>a.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[a.jsx("td",{className:"py-2 px-3 font-medium text-white",children:R.model_name}),a.jsxs("td",{className:"py-2 px-2 text-slate-400",children:["τ=",R.decision_threshold.toFixed(2)]}),a.jsxs("td",{className:"py-2 px-2 text-slate-300",children:[(R.accuracy*100).toFixed(1),"%"]}),a.jsx("td",{className:"py-2 px-2 text-slate-300",children:R.precision.toFixed(4)}),a.jsx("td",{className:"py-2 px-2 text-slate-300",children:R.recall.toFixed(4)}),a.jsx("td",{className:`py-2 px-2 font-bold ${R.f1_score>.9?"text-emerald-400":"text-amber-400"}`,children:R.f1_score.toFixed(4)}),a.jsx("td",{className:"py-2 px-2 text-indigo-300 font-medium",children:R.pr_auc.toFixed(4)}),a.jsx("td",{className:"py-2 px-2 text-slate-300",children:R.roc_auc.toFixed(4)})]},de))})]})})]})]}),a.jsx("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between",children:a.jsxs("div",{children:[a.jsxs("h3",{className:"text-lg font-bold text-white flex items-center space-x-2",children:[a.jsx(Gp,{className:"w-5 h-5 text-indigo-400"}),a.jsx("span",{children:"Live Risk Prioritizer"})]}),a.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Evaluate package continuous M7 risk score and high-priority classification."}),a.jsxs("div",{className:"mt-3",children:[a.jsx("div",{className:"text-xs text-slate-500 font-semibold mb-1",children:"Canonical Benchmarks:"}),a.jsx("div",{className:"flex flex-wrap gap-1.5",children:[{name:"hoek",ver:"6.1.3",deps:0,advs:1},{name:"request",ver:"2.88.2",deps:18,advs:1},{name:"express",ver:"4.19.2",deps:31,advs:0},{name:"chalk",ver:"5.3.0",deps:0,advs:0}].map(R=>a.jsxs("button",{onClick:()=>$t(R.name,R.ver,R.deps,R.advs),className:"px-2 py-1 bg-slate-800 hover:bg-indigo-600/30 text-slate-300 hover:text-white rounded text-xs transition",children:[R.name," (",R.advs>0?"CVE":"No CVE",")"]},R.name))})]}),a.jsxs("div",{className:"space-y-3 mt-4",children:[a.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-slate-400",children:"Package Name"}),a.jsx("input",{type:"text",value:re,onChange:R=>ee(R.target.value),className:"w-full mt-1 bg-slate-800/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-slate-400",children:"Version"}),a.jsx("input",{type:"text",value:ue,onChange:R=>pe(R.target.value),className:"w-full mt-1 bg-slate-800/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"})]})]}),a.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-slate-400",children:"Direct Deps"}),a.jsx("input",{type:"number",min:"0",value:G,onChange:R=>he(Number(R.target.value)),className:"w-full mt-1 bg-slate-800/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-slate-400",children:"OSV Advisories"}),a.jsx("input",{type:"number",min:"0",value:F,onChange:R=>ce(Number(R.target.value)),className:"w-full mt-1 bg-slate-800/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"})]})]}),a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-slate-400",children:"Feature Group"}),a.jsxs("select",{value:V,onChange:R=>P(R.target.value),className:"w-full mt-1 bg-slate-800/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500",children:[a.jsx("option",{value:"R1",children:"R1: Metadata Only (21 feats)"}),a.jsx("option",{value:"R2",children:"R2: Metadata + Graph (32 feats)"}),a.jsx("option",{value:"R3",children:"R3: Metadata + Vulnerability (29 feats)"}),a.jsx("option",{value:"R4",children:"R4: All Signals Combined (40 feats - Best)"})]})]}),a.jsx("button",{onClick:()=>Nt(),disabled:ie,className:"w-full py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold rounded-lg text-xs shadow-md transition flex items-center justify-center space-x-2",children:ie?a.jsx("span",{children:"Computing Risk..."}):a.jsxs(a.Fragment,{children:[a.jsx(qi,{className:"w-4 h-4"}),a.jsx("span",{children:"Predict Overall Risk Prioritization"})]})}),K&&a.jsx("div",{className:"text-red-400 text-xs mt-1",children:K})]}),te&&a.jsxs("div",{className:"mt-4 p-3.5 bg-slate-800/80 border border-slate-700/60 rounded-xl space-y-2.5",children:[a.jsxs("div",{className:"flex items-center justify-between",children:[a.jsx("span",{className:"text-xs text-slate-400",children:"Predicted M7 Risk Score:"}),a.jsxs("span",{className:"text-lg font-extrabold text-white font-mono",children:[te.predicted_risk_score.toFixed(2)," / 100"]})]}),a.jsxs("div",{className:"flex items-center justify-between",children:[a.jsx("span",{className:"text-xs text-slate-400",children:"Risk Tier & Priority:"}),a.jsxs("div",{className:"flex space-x-1.5",children:[a.jsx("span",{className:`px-2 py-0.5 rounded text-[11px] font-bold ${te.risk_tier.includes("CRITICAL")?"bg-red-500/20 text-red-400 border border-red-500/30":te.risk_tier.includes("HIGH")?"bg-amber-500/20 text-amber-400 border border-amber-500/30":"bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"}`,children:te.risk_tier}),te.is_high_priority&&a.jsx("span",{className:"px-2 py-0.5 rounded text-[11px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",children:"Top 20%"})]})]}),((Ge=te.ground_truth)==null?void 0:Ge.ground_truth_available)&&a.jsxs("div",{className:"pt-2 border-t border-slate-700/50 text-[11px] space-y-1",children:[a.jsx("div",{className:"text-slate-400 font-semibold",children:"Canonical M7 Ground Truth:"}),a.jsxs("div",{className:"flex justify-between text-slate-300",children:[a.jsx("span",{children:"Analytical M7 Score:"}),a.jsx("span",{className:"font-bold",children:(D=te.ground_truth.canonical_m7_score)==null?void 0:D.toFixed(2)})]}),a.jsxs("div",{className:"flex justify-between text-slate-300",children:[a.jsx("span",{children:"Canonical Rank:"}),a.jsxs("span",{className:"font-bold",children:["Rank #",te.ground_truth.canonical_m7_rank]})]}),a.jsxs("div",{className:"flex justify-between text-slate-300",children:[a.jsx("span",{children:"Surrogate Absolute Error:"}),a.jsxs("span",{className:"font-bold text-emerald-400",children:["Δ = ",(T=te.ground_truth.score_absolute_error)==null?void 0:T.toFixed(2)]})]})]})]})]})})]})]}),s==="historical"&&a.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4",children:[a.jsxs("div",{className:"flex items-center space-x-3 text-slate-300",children:[a.jsx(Hp,{className:"w-6 h-6 text-indigo-400"}),a.jsxs("div",{children:[a.jsx("h3",{className:"text-xl font-bold text-white",children:"Historical 9-Model Benchmark Provenance"}),a.jsx("p",{className:"text-xs text-slate-400",children:"Authoritative evaluation records across 7 Apache Spark MLlib implementations and 2 native models (all_model_metrics.csv)."})]})]}),a.jsx("div",{className:"overflow-x-auto mt-4",children:a.jsxs("table",{className:"w-full text-left text-xs border-collapse",children:[a.jsx("thead",{children:a.jsxs("tr",{className:"border-b border-slate-800 text-slate-400 font-semibold bg-slate-800/40",children:[a.jsx("th",{className:"py-2.5 px-3",children:"ID"}),a.jsx("th",{className:"py-2.5 px-3",children:"Model"}),a.jsx("th",{className:"py-2.5 px-2",children:"Library"}),a.jsx("th",{className:"py-2.5 px-2",children:"View (τ)"}),a.jsx("th",{className:"py-2.5 px-2",children:"Accuracy"}),a.jsx("th",{className:"py-2.5 px-2",children:"Precision"}),a.jsx("th",{className:"py-2.5 px-2",children:"Recall"}),a.jsx("th",{className:"py-2.5 px-2 font-bold text-white",children:"F1 Score"}),a.jsx("th",{className:"py-2.5 px-2",children:"ROC-AUC"}),a.jsx("th",{className:"py-2.5 px-2",children:"PR-AUC"})]})}),a.jsx("tbody",{className:"divide-y divide-slate-800/60",children:((Ee==null?void 0:Ee.metrics)||[]).map((R,de)=>a.jsxs("tr",{className:"hover:bg-slate-800/30 transition-colors",children:[a.jsxs("td",{className:"py-2 px-3 text-slate-500 font-mono",children:["#",R.model_id]}),a.jsx("td",{className:"py-2 px-3 font-medium text-white",children:R.model_name}),a.jsx("td",{className:"py-2 px-2 text-slate-400",children:R.implementation_library}),a.jsxs("td",{className:"py-2 px-2 text-slate-400",children:["τ=",R.decision_threshold.toFixed(2)]}),a.jsxs("td",{className:"py-2 px-2 text-slate-300",children:[(R.accuracy*100).toFixed(1),"%"]}),a.jsx("td",{className:"py-2 px-2 text-slate-300",children:R.precision.toFixed(4)}),a.jsx("td",{className:"py-2 px-2 text-slate-300",children:R.recall.toFixed(4)}),a.jsx("td",{className:"py-2 px-2 font-bold text-emerald-400",children:R.f1_score.toFixed(4)}),a.jsx("td",{className:"py-2 px-2 text-slate-300",children:R.roc_auc.toFixed(4)}),a.jsx("td",{className:"py-2 px-2 text-indigo-300 font-medium",children:R.pr_auc.toFixed(4)})]},de))})]})})]})]})},xE=()=>{const s=()=>{const _=window.location.hash.replace("#","").trim();return["overview","graph3d","vulnerabilities","simulation","project","optimization","about","ml"].includes(_)?_:"overview"},[e,n]=Me.useState(s),[r,l]=Me.useState(null),[u,d]=Me.useState(!1);ex.useEffect(()=>{const _=()=>{const v=window.location.hash.replace("#","").trim();["overview","graph3d","vulnerabilities","simulation","project","optimization","about","ml"].includes(v)&&n(v)};return window.addEventListener("hashchange",_),()=>window.removeEventListener("hashchange",_)},[]);const f=[{id:"overview",num:"01",label:"Overview",subtitle:"Global Risk Architecture",icon:O0},{id:"graph3d",num:"02",label:"3D Universe",subtitle:"Sculptural Topology Explorer",icon:Ll},{id:"vulnerabilities",num:"03",label:"Vulnerability Intel",subtitle:"OSV Matching & M1–M8",icon:qi},{id:"simulation",num:"04",label:"What-If Simulator",subtitle:"Dynamic Cascade Modeling",icon:G0},{id:"project",num:"05",label:"Project Scanner",subtitle:"package.json Deep Triage",icon:rx},{id:"optimization",num:"06",label:"Remediation",subtitle:"Pareto Frontier Solver",icon:nx},{id:"about",num:"07",label:"Methodology",subtitle:"Topological Conventions & Integrity",icon:ix},{id:"ml",num:"08",label:"ML Experiment",subtitle:"Offline Model Benchmark",icon:Gs}],p=_=>{l(_)},g=_=>{n(_),window.location.hash=_,d(!1),window.scrollTo({top:0,behavior:"smooth"})},y=f.find(_=>_.id===e)||f[0];return a.jsxs("div",{className:"min-h-screen flex bg-[#07080C] text-[#F5F4EE] font-sans selection:bg-[#D4FF32] selection:text-[#07080C]",children:[a.jsxs("aside",{className:"hidden lg:flex flex-col w-64 fixed left-0 top-0 bottom-0 bg-[#0B0D14] border-r border-white/10 z-40",children:[a.jsxs("div",{className:"p-5 border-b border-white/10 flex items-center gap-3",children:[a.jsx("div",{className:"w-9 h-9 rounded-lg bg-[#D4FF32]/10 border border-[#D4FF32]/30 flex items-center justify-center",children:a.jsx(Ll,{className:"w-5 h-5 text-[#D4FF32] transform -rotate-45"})}),a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center gap-1.5",children:[a.jsx("span",{className:"text-sm font-extrabold text-white tracking-wider font-mono",children:"SENTINEL"}),a.jsx("span",{className:"text-sm font-extrabold text-[#D4FF32] tracking-wider font-mono",children:"GRAPH"})]}),a.jsx("p",{className:"text-[10px] text-slate-400 font-mono tracking-widest uppercase",children:"Supply Chain Intel"})]})]}),a.jsxs("nav",{className:"flex-1 p-3 space-y-1.5 overflow-y-auto",children:[a.jsx("div",{className:"text-[10px] font-bold text-slate-500 px-3 py-1 uppercase tracking-widest font-mono",children:"// Command Modules"}),f.map(_=>{_.icon;const v=e===_.id;return a.jsxs("button",{onClick:()=>g(_.id),className:`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-all ${v?"bg-[#141722] border-l-2 border-[#D4FF32] text-white font-bold shadow-sm":"text-slate-400 hover:text-white hover:bg-white/[0.04] border-l-2 border-transparent"}`,children:[a.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[a.jsx("span",{className:`text-[10px] font-mono font-bold ${v?"text-[#D4FF32]":"text-slate-600"}`,children:_.num}),a.jsxs("div",{className:"truncate",children:[a.jsxs("div",{className:"text-xs tracking-tight flex items-center gap-1.5",children:[_.label,_.id==="vulnerabilities"&&a.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[#FF1A75]"})]}),a.jsx("div",{className:"text-[10px] text-slate-500 truncate",children:_.subtitle})]})]}),v&&a.jsx(Os,{className:"w-3.5 h-3.5 text-[#D4FF32] shrink-0"})]},_.id)})]}),a.jsxs("div",{className:"p-4 border-t border-white/10 bg-[#07080C]",children:[a.jsxs("div",{className:"flex items-center justify-between mb-2",children:[a.jsxs("span",{className:"text-[10px] font-mono font-bold text-[#D4FF32] uppercase tracking-wider flex items-center gap-1.5",children:[a.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[#D4FF32] animate-pulse"}),"Verified Baseline"]}),a.jsx("span",{className:"text-[9px] font-mono text-slate-500",children:"SHA-256"})]}),a.jsxs("div",{className:"text-[10px] font-mono text-slate-400 space-y-0.5 bg-[#0E1017] p-2.5 rounded-md border border-white/5",children:[a.jsxs("div",{children:["Commit: ",a.jsx("span",{className:"text-slate-200 font-semibold",children:"2c045c9"})]}),a.jsxs("div",{children:["Sample: ",a.jsx("span",{className:"text-slate-200",children:"1,000 pkgs"})]}),a.jsxs("div",{children:["Artifacts: ",a.jsx("span",{className:"text-[#D4FF32] font-semibold",children:"36 verified"})]})]})]})]}),a.jsxs("div",{className:"flex-1 flex flex-col min-w-0 lg:ml-64",children:[a.jsxs("header",{className:"sticky top-0 z-30 bg-[#07080C]/90 backdrop-blur-md border-b border-white/10 px-4 sm:px-6 lg:px-8 py-3.5",children:[a.jsxs("div",{className:"w-full flex items-center justify-between gap-4",children:[a.jsxs("div",{className:"flex items-center gap-3",children:[a.jsx("button",{onClick:()=>d(!u),className:"lg:hidden p-2 rounded-lg bg-white/[0.05] border border-white/10 text-slate-300",children:u?a.jsx(fx,{className:"w-4 h-4"}):a.jsx($0,{className:"w-4 h-4"})}),a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono text-slate-400",children:[a.jsx("span",{className:"text-slate-500",children:"SENTINELGRAPH"}),a.jsx("span",{className:"text-slate-600",children:"//"}),a.jsxs("span",{className:"text-[#D4FF32] font-bold",children:[y.num," ",y.label.toUpperCase()]})]}),a.jsx("h2",{className:"text-sm font-bold text-white tracking-tight",children:y.subtitle})]})]}),a.jsxs("div",{className:"flex items-center gap-2.5",children:[a.jsxs("span",{className:"hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-[#0E1017] text-slate-300 border border-white/10",children:[a.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[#D4FF32]"}),"Graph Engine: Active"]}),a.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-[#0E1017] text-[#D4FF32] border border-[#D4FF32]/30",children:[a.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[#D4FF32] animate-ping"}),"Live OSV: Available"]})]})]}),u&&a.jsx("div",{className:"lg:hidden mt-3 pt-3 border-t border-white/10 space-y-1",children:f.map(_=>{const v=_.icon,M=e===_.id;return a.jsxs("button",{onClick:()=>g(_.id),className:`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium ${M?"bg-[#D4FF32]/10 text-[#D4FF32] border border-[#D4FF32]/40":"text-slate-400"}`,children:[a.jsx(v,{className:"w-4 h-4"}),a.jsxs("span",{children:[_.num," // ",_.label]})]},_.id)})})]}),a.jsxs("main",{className:"flex-1 w-full min-w-0 px-4 sm:px-6 lg:px-8 2xl:px-10 py-6 space-y-6",children:[e==="overview"&&a.jsx(J0,{onSelectPackage:p,onNavigateTab:g}),e==="graph3d"&&a.jsx(lE,{initialPackage:r,onClearInitialPackage:()=>l(null)}),e==="vulnerabilities"&&a.jsx(cE,{onSelectPackage:p,onNavigateTab:g}),e==="simulation"&&a.jsx(uE,{onSelectPackage:p,onNavigateTab:g}),e==="project"&&a.jsx(hE,{onSelectPackage:p,onNavigateTab:g}),e==="optimization"&&a.jsx(fE,{onSelectPackage:p,onNavigateTab:g}),e==="about"&&a.jsx(pE,{onNavigateTab:g}),e==="ml"&&a.jsx(mE,{})]}),a.jsx("footer",{className:"mt-auto bg-[#07080C] border-t border-white/10 px-4 sm:px-6 lg:px-8 py-4 text-xs font-mono text-slate-500",children:a.jsxs("div",{className:"w-full flex flex-col sm:flex-row items-center justify-between gap-3",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("span",{className:"text-white font-bold tracking-wider",children:"SENTINELGRAPH"}),a.jsx("span",{children:"//"}),a.jsx("span",{className:"text-slate-400",children:"RESEARCH MILESTONE 2c045c9"})]}),a.jsxs("div",{className:"flex items-center gap-3 text-slate-500 text-[11px]",children:[a.jsx("span",{children:"N=1,000 Canonical npm Packages"}),a.jsx("span",{children:"•"}),a.jsx("span",{className:"text-[#FF1A75] font-semibold",children:"6 Verified Positives"}),a.jsx("span",{children:"•"}),a.jsx("span",{children:"NetworkX Memory Engine"})]})]})})]})]})};U0.createRoot(document.getElementById("root")).render(a.jsx(ex.StrictMode,{children:a.jsx(xE,{})}));

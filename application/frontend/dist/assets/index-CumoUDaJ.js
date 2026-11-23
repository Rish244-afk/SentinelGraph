(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const d of l)if(d.type==="childList")for(const u of d.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function n(l){const d={};return l.integrity&&(d.integrity=l.integrity),l.referrerPolicy&&(d.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?d.credentials="include":l.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function r(l){if(l.ep)return;l.ep=!0;const d=n(l);fetch(l.href,d)}})();function Jm(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Sd={exports:{}},La={},Ed={exports:{}},xt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fp;function A0(){if(Fp)return xt;Fp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),d=Symbol.for("react.provider"),u=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),_=Symbol.iterator;function v(j){return j===null||typeof j!="object"?null:(j=_&&j[_]||j["@@iterator"],typeof j=="function"?j:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,b={};function S(j,ie,Re){this.props=j,this.context=ie,this.refs=b,this.updater=Re||E}S.prototype.isReactComponent={},S.prototype.setState=function(j,ie){if(typeof j!="object"&&typeof j!="function"&&j!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,j,ie,"setState")},S.prototype.forceUpdate=function(j){this.updater.enqueueForceUpdate(this,j,"forceUpdate")};function m(){}m.prototype=S.prototype;function I(j,ie,Re){this.props=j,this.context=ie,this.refs=b,this.updater=Re||E}var D=I.prototype=new m;D.constructor=I,w(D,S.prototype),D.isPureReactComponent=!0;var C=Array.isArray,Q=Object.prototype.hasOwnProperty,B={current:null},O={key:!0,ref:!0,__self:!0,__source:!0};function V(j,ie,Re){var K,ge={},Me=null,_e=null;if(ie!=null)for(K in ie.ref!==void 0&&(_e=ie.ref),ie.key!==void 0&&(Me=""+ie.key),ie)Q.call(ie,K)&&!O.hasOwnProperty(K)&&(ge[K]=ie[K]);var Pe=arguments.length-2;if(Pe===1)ge.children=Re;else if(1<Pe){for(var De=Array(Pe),Ke=0;Ke<Pe;Ke++)De[Ke]=arguments[Ke+2];ge.children=De}if(j&&j.defaultProps)for(K in Pe=j.defaultProps,Pe)ge[K]===void 0&&(ge[K]=Pe[K]);return{$$typeof:s,type:j,key:Me,ref:_e,props:ge,_owner:B.current}}function P(j,ie){return{$$typeof:s,type:j.type,key:ie,ref:j.ref,props:j.props,_owner:j._owner}}function N(j){return typeof j=="object"&&j!==null&&j.$$typeof===s}function F(j){var ie={"=":"=0",":":"=2"};return"$"+j.replace(/[=:]/g,function(Re){return ie[Re]})}var re=/\/+/g;function ee(j,ie){return typeof j=="object"&&j!==null&&j.key!=null?F(""+j.key):ie.toString(36)}function de(j,ie,Re,K,ge){var Me=typeof j;(Me==="undefined"||Me==="boolean")&&(j=null);var _e=!1;if(j===null)_e=!0;else switch(Me){case"string":case"number":_e=!0;break;case"object":switch(j.$$typeof){case s:case e:_e=!0}}if(_e)return _e=j,ge=ge(_e),j=K===""?"."+ee(_e,0):K,C(ge)?(Re="",j!=null&&(Re=j.replace(re,"$&/")+"/"),de(ge,ie,Re,"",function(Ke){return Ke})):ge!=null&&(N(ge)&&(ge=P(ge,Re+(!ge.key||_e&&_e.key===ge.key?"":(""+ge.key).replace(re,"$&/")+"/")+j)),ie.push(ge)),1;if(_e=0,K=K===""?".":K+":",C(j))for(var Pe=0;Pe<j.length;Pe++){Me=j[Pe];var De=K+ee(Me,Pe);_e+=de(Me,ie,Re,De,ge)}else if(De=v(j),typeof De=="function")for(j=De.call(j),Pe=0;!(Me=j.next()).done;)Me=Me.value,De=K+ee(Me,Pe++),_e+=de(Me,ie,Re,De,ge);else if(Me==="object")throw ie=String(j),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(j).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.");return _e}function pe(j,ie,Re){if(j==null)return j;var K=[],ge=0;return de(j,K,"","",function(Me){return ie.call(Re,Me,ge++)}),K}function G(j){if(j._status===-1){var ie=j._result;ie=ie(),ie.then(function(Re){(j._status===0||j._status===-1)&&(j._status=1,j._result=Re)},function(Re){(j._status===0||j._status===-1)&&(j._status=2,j._result=Re)}),j._status===-1&&(j._status=0,j._result=ie)}if(j._status===1)return j._result.default;throw j._result}var fe={current:null},U={transition:null},ce={ReactCurrentDispatcher:fe,ReactCurrentBatchConfig:U,ReactCurrentOwner:B};function te(){throw Error("act(...) is not supported in production builds of React.")}return xt.Children={map:pe,forEach:function(j,ie,Re){pe(j,function(){ie.apply(this,arguments)},Re)},count:function(j){var ie=0;return pe(j,function(){ie++}),ie},toArray:function(j){return pe(j,function(ie){return ie})||[]},only:function(j){if(!N(j))throw Error("React.Children.only expected to receive a single React element child.");return j}},xt.Component=S,xt.Fragment=n,xt.Profiler=l,xt.PureComponent=I,xt.StrictMode=r,xt.Suspense=p,xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ce,xt.act=te,xt.cloneElement=function(j,ie,Re){if(j==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+j+".");var K=w({},j.props),ge=j.key,Me=j.ref,_e=j._owner;if(ie!=null){if(ie.ref!==void 0&&(Me=ie.ref,_e=B.current),ie.key!==void 0&&(ge=""+ie.key),j.type&&j.type.defaultProps)var Pe=j.type.defaultProps;for(De in ie)Q.call(ie,De)&&!O.hasOwnProperty(De)&&(K[De]=ie[De]===void 0&&Pe!==void 0?Pe[De]:ie[De])}var De=arguments.length-2;if(De===1)K.children=Re;else if(1<De){Pe=Array(De);for(var Ke=0;Ke<De;Ke++)Pe[Ke]=arguments[Ke+2];K.children=Pe}return{$$typeof:s,type:j.type,key:ge,ref:Me,props:K,_owner:_e}},xt.createContext=function(j){return j={$$typeof:u,_currentValue:j,_currentValue2:j,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},j.Provider={$$typeof:d,_context:j},j.Consumer=j},xt.createElement=V,xt.createFactory=function(j){var ie=V.bind(null,j);return ie.type=j,ie},xt.createRef=function(){return{current:null}},xt.forwardRef=function(j){return{$$typeof:h,render:j}},xt.isValidElement=N,xt.lazy=function(j){return{$$typeof:y,_payload:{_status:-1,_result:j},_init:G}},xt.memo=function(j,ie){return{$$typeof:g,type:j,compare:ie===void 0?null:ie}},xt.startTransition=function(j){var ie=U.transition;U.transition={};try{j()}finally{U.transition=ie}},xt.unstable_act=te,xt.useCallback=function(j,ie){return fe.current.useCallback(j,ie)},xt.useContext=function(j){return fe.current.useContext(j)},xt.useDebugValue=function(){},xt.useDeferredValue=function(j){return fe.current.useDeferredValue(j)},xt.useEffect=function(j,ie){return fe.current.useEffect(j,ie)},xt.useId=function(){return fe.current.useId()},xt.useImperativeHandle=function(j,ie,Re){return fe.current.useImperativeHandle(j,ie,Re)},xt.useInsertionEffect=function(j,ie){return fe.current.useInsertionEffect(j,ie)},xt.useLayoutEffect=function(j,ie){return fe.current.useLayoutEffect(j,ie)},xt.useMemo=function(j,ie){return fe.current.useMemo(j,ie)},xt.useReducer=function(j,ie,Re){return fe.current.useReducer(j,ie,Re)},xt.useRef=function(j){return fe.current.useRef(j)},xt.useState=function(j){return fe.current.useState(j)},xt.useSyncExternalStore=function(j,ie,Re){return fe.current.useSyncExternalStore(j,ie,Re)},xt.useTransition=function(){return fe.current.useTransition()},xt.version="18.3.1",xt}var Ip;function $u(){return Ip||(Ip=1,Ed.exports=A0()),Ed.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Up;function N0(){if(Up)return La;Up=1;var s=$u(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,l=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function u(h,p,g){var y,_={},v=null,E=null;g!==void 0&&(v=""+g),p.key!==void 0&&(v=""+p.key),p.ref!==void 0&&(E=p.ref);for(y in p)r.call(p,y)&&!d.hasOwnProperty(y)&&(_[y]=p[y]);if(h&&h.defaultProps)for(y in p=h.defaultProps,p)_[y]===void 0&&(_[y]=p[y]);return{$$typeof:e,type:h,key:v,ref:E,props:_,_owner:l.current}}return La.Fragment=n,La.jsx=u,La.jsxs=u,La}var kp;function C0(){return kp||(kp=1,Sd.exports=N0()),Sd.exports}var a=C0(),Ee=$u();const ex=Jm(Ee);var nl={},Md={exports:{}},Pn={},bd={exports:{}},wd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jp;function R0(){return jp||(jp=1,(function(s){function e(U,ce){var te=U.length;U.push(ce);e:for(;0<te;){var j=te-1>>>1,ie=U[j];if(0<l(ie,ce))U[j]=ce,U[te]=ie,te=j;else break e}}function n(U){return U.length===0?null:U[0]}function r(U){if(U.length===0)return null;var ce=U[0],te=U.pop();if(te!==ce){U[0]=te;e:for(var j=0,ie=U.length,Re=ie>>>1;j<Re;){var K=2*(j+1)-1,ge=U[K],Me=K+1,_e=U[Me];if(0>l(ge,te))Me<ie&&0>l(_e,ge)?(U[j]=_e,U[Me]=te,j=Me):(U[j]=ge,U[K]=te,j=K);else if(Me<ie&&0>l(_e,te))U[j]=_e,U[Me]=te,j=Me;else break e}}return ce}function l(U,ce){var te=U.sortIndex-ce.sortIndex;return te!==0?te:U.id-ce.id}if(typeof performance=="object"&&typeof performance.now=="function"){var d=performance;s.unstable_now=function(){return d.now()}}else{var u=Date,h=u.now();s.unstable_now=function(){return u.now()-h}}var p=[],g=[],y=1,_=null,v=3,E=!1,w=!1,b=!1,S=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function D(U){for(var ce=n(g);ce!==null;){if(ce.callback===null)r(g);else if(ce.startTime<=U)r(g),ce.sortIndex=ce.expirationTime,e(p,ce);else break;ce=n(g)}}function C(U){if(b=!1,D(U),!w)if(n(p)!==null)w=!0,G(Q);else{var ce=n(g);ce!==null&&fe(C,ce.startTime-U)}}function Q(U,ce){w=!1,b&&(b=!1,m(V),V=-1),E=!0;var te=v;try{for(D(ce),_=n(p);_!==null&&(!(_.expirationTime>ce)||U&&!F());){var j=_.callback;if(typeof j=="function"){_.callback=null,v=_.priorityLevel;var ie=j(_.expirationTime<=ce);ce=s.unstable_now(),typeof ie=="function"?_.callback=ie:_===n(p)&&r(p),D(ce)}else r(p);_=n(p)}if(_!==null)var Re=!0;else{var K=n(g);K!==null&&fe(C,K.startTime-ce),Re=!1}return Re}finally{_=null,v=te,E=!1}}var B=!1,O=null,V=-1,P=5,N=-1;function F(){return!(s.unstable_now()-N<P)}function re(){if(O!==null){var U=s.unstable_now();N=U;var ce=!0;try{ce=O(!0,U)}finally{ce?ee():(B=!1,O=null)}}else B=!1}var ee;if(typeof I=="function")ee=function(){I(re)};else if(typeof MessageChannel<"u"){var de=new MessageChannel,pe=de.port2;de.port1.onmessage=re,ee=function(){pe.postMessage(null)}}else ee=function(){S(re,0)};function G(U){O=U,B||(B=!0,ee())}function fe(U,ce){V=S(function(){U(s.unstable_now())},ce)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(U){U.callback=null},s.unstable_continueExecution=function(){w||E||(w=!0,G(Q))},s.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<U?Math.floor(1e3/U):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_getFirstCallbackNode=function(){return n(p)},s.unstable_next=function(U){switch(v){case 1:case 2:case 3:var ce=3;break;default:ce=v}var te=v;v=ce;try{return U()}finally{v=te}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(U,ce){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var te=v;v=U;try{return ce()}finally{v=te}},s.unstable_scheduleCallback=function(U,ce,te){var j=s.unstable_now();switch(typeof te=="object"&&te!==null?(te=te.delay,te=typeof te=="number"&&0<te?j+te:j):te=j,U){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=te+ie,U={id:y++,callback:ce,priorityLevel:U,startTime:te,expirationTime:ie,sortIndex:-1},te>j?(U.sortIndex=te,e(g,U),n(p)===null&&U===n(g)&&(b?(m(V),V=-1):b=!0,fe(C,te-j))):(U.sortIndex=ie,e(p,U),w||E||(w=!0,G(Q))),U},s.unstable_shouldYield=F,s.unstable_wrapCallback=function(U){var ce=v;return function(){var te=v;v=ce;try{return U.apply(this,arguments)}finally{v=te}}}})(wd)),wd}var Op;function P0(){return Op||(Op=1,bd.exports=R0()),bd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bp;function L0(){if(Bp)return Pn;Bp=1;var s=$u(),e=P0();function n(t){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,l={};function d(t,i){u(t,i),u(t+"Capture",i)}function u(t,i){for(l[t]=i,t=0;t<i.length;t++)r.add(i[t])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,y={},_={};function v(t){return p.call(_,t)?!0:p.call(y,t)?!1:g.test(t)?_[t]=!0:(y[t]=!0,!1)}function E(t,i,o,c){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function w(t,i,o,c){if(i===null||typeof i>"u"||E(t,i,o,c))return!0;if(c)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function b(t,i,o,c,f,x,M){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=f,this.mustUseProperty=o,this.propertyName=t,this.type=i,this.sanitizeURL=x,this.removeEmptyString=M}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){S[t]=new b(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var i=t[0];S[i]=new b(i,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){S[t]=new b(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){S[t]=new b(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){S[t]=new b(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){S[t]=new b(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){S[t]=new b(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){S[t]=new b(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){S[t]=new b(t,5,!1,t.toLowerCase(),null,!1,!1)});var m=/[\-:]([a-z])/g;function I(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var i=t.replace(m,I);S[i]=new b(i,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var i=t.replace(m,I);S[i]=new b(i,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var i=t.replace(m,I);S[i]=new b(i,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){S[t]=new b(t,1,!1,t.toLowerCase(),null,!1,!1)}),S.xlinkHref=new b("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){S[t]=new b(t,1,!1,t.toLowerCase(),null,!0,!0)});function D(t,i,o,c){var f=S.hasOwnProperty(i)?S[i]:null;(f!==null?f.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(w(i,o,f,c)&&(o=null),c||f===null?v(i)&&(o===null?t.removeAttribute(i):t.setAttribute(i,""+o)):f.mustUseProperty?t[f.propertyName]=o===null?f.type===3?!1:"":o:(i=f.attributeName,c=f.attributeNamespace,o===null?t.removeAttribute(i):(f=f.type,o=f===3||f===4&&o===!0?"":""+o,c?t.setAttributeNS(c,i,o):t.setAttribute(i,o))))}var C=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Q=Symbol.for("react.element"),B=Symbol.for("react.portal"),O=Symbol.for("react.fragment"),V=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),N=Symbol.for("react.provider"),F=Symbol.for("react.context"),re=Symbol.for("react.forward_ref"),ee=Symbol.for("react.suspense"),de=Symbol.for("react.suspense_list"),pe=Symbol.for("react.memo"),G=Symbol.for("react.lazy"),fe=Symbol.for("react.offscreen"),U=Symbol.iterator;function ce(t){return t===null||typeof t!="object"?null:(t=U&&t[U]||t["@@iterator"],typeof t=="function"?t:null)}var te=Object.assign,j;function ie(t){if(j===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);j=i&&i[1]||""}return`
`+j+t}var Re=!1;function K(t,i){if(!t||Re)return"";Re=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ae){var c=ae}Reflect.construct(t,[],i)}else{try{i.call()}catch(ae){c=ae}t.call(i.prototype)}else{try{throw Error()}catch(ae){c=ae}t()}}catch(ae){if(ae&&c&&typeof ae.stack=="string"){for(var f=ae.stack.split(`
`),x=c.stack.split(`
`),M=f.length-1,k=x.length-1;1<=M&&0<=k&&f[M]!==x[k];)k--;for(;1<=M&&0<=k;M--,k--)if(f[M]!==x[k]){if(M!==1||k!==1)do if(M--,k--,0>k||f[M]!==x[k]){var z=`
`+f[M].replace(" at new "," at ");return t.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",t.displayName)),z}while(1<=M&&0<=k);break}}}finally{Re=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?ie(t):""}function ge(t){switch(t.tag){case 5:return ie(t.type);case 16:return ie("Lazy");case 13:return ie("Suspense");case 19:return ie("SuspenseList");case 0:case 2:case 15:return t=K(t.type,!1),t;case 11:return t=K(t.type.render,!1),t;case 1:return t=K(t.type,!0),t;default:return""}}function Me(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case O:return"Fragment";case B:return"Portal";case P:return"Profiler";case V:return"StrictMode";case ee:return"Suspense";case de:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case F:return(t.displayName||"Context")+".Consumer";case N:return(t._context.displayName||"Context")+".Provider";case re:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case pe:return i=t.displayName||null,i!==null?i:Me(t.type)||"Memo";case G:i=t._payload,t=t._init;try{return Me(t(i))}catch{}}return null}function _e(t){var i=t.type;switch(t.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=i.render,t=t.displayName||t.name||"",i.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Me(i);case 8:return i===V?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Pe(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function De(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ke(t){var i=De(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,i),c=""+t[i];if(!t.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var f=o.get,x=o.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return f.call(this)},set:function(M){c=""+M,x.call(this,M)}}),Object.defineProperty(t,i,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(M){c=""+M},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function Tt(t){t._valueTracker||(t._valueTracker=Ke(t))}function ut(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var o=i.getValue(),c="";return t&&(c=De(t)?t.checked?"true":"false":t.value),t=c,t!==o?(i.setValue(t),!0):!1}function At(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function X(t,i){var o=i.checked;return te({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function $t(t,i){var o=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;o=Pe(i.value!=null?i.value:o),t._wrapperState={initialChecked:c,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function ct(t,i){i=i.checked,i!=null&&D(t,"checked",i,!1)}function lt(t,i){ct(t,i);var o=Pe(i.value),c=i.type;if(o!=null)c==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(c==="submit"||c==="reset"){t.removeAttribute("value");return}i.hasOwnProperty("value")?St(t,i.type,o):i.hasOwnProperty("defaultValue")&&St(t,i.type,Pe(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(t.defaultChecked=!!i.defaultChecked)}function Ze(t,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+t._wrapperState.initialValue,o||i===t.value||(t.value=i),t.defaultValue=i}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function St(t,i,o){(i!=="number"||At(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var Ge=Array.isArray;function L(t,i,o,c){if(t=t.options,i){i={};for(var f=0;f<o.length;f++)i["$"+o[f]]=!0;for(o=0;o<t.length;o++)f=i.hasOwnProperty("$"+t[o].value),t[o].selected!==f&&(t[o].selected=f),f&&c&&(t[o].defaultSelected=!0)}else{for(o=""+Pe(o),i=null,f=0;f<t.length;f++){if(t[f].value===o){t[f].selected=!0,c&&(t[f].defaultSelected=!0);return}i!==null||t[f].disabled||(i=t[f])}i!==null&&(i.selected=!0)}}function T(t,i){if(i.dangerouslySetInnerHTML!=null)throw Error(n(91));return te({},i,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function R(t,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(n(92));if(Ge(o)){if(1<o.length)throw Error(n(93));o=o[0]}i=o}i==null&&(i=""),o=i}t._wrapperState={initialValue:Pe(o)}}function ue(t,i){var o=Pe(i.value),c=Pe(i.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),i.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),c!=null&&(t.defaultValue=""+c)}function xe(t){var i=t.textContent;i===t._wrapperState.initialValue&&i!==""&&i!==null&&(t.value=i)}function me(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ze(t,i){return t==null||t==="http://www.w3.org/1999/xhtml"?me(i):t==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Le,Ie=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,c,f){MSApp.execUnsafeLocalFunction(function(){return t(i,o,c,f)})}:t})(function(t,i){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=i;else{for(Le=Le||document.createElement("div"),Le.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Le.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;i.firstChild;)t.appendChild(i.firstChild)}});function at(t,i){if(i){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=i;return}}t.textContent=i}var we={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ke=["Webkit","ms","Moz","O"];Object.keys(we).forEach(function(t){ke.forEach(function(i){i=i+t.charAt(0).toUpperCase()+t.substring(1),we[i]=we[t]})});function Qe(t,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||we.hasOwnProperty(t)&&we[t]?(""+i).trim():i+"px"}function tt(t,i){t=t.style;for(var o in i)if(i.hasOwnProperty(o)){var c=o.indexOf("--")===0,f=Qe(o,i[o],c);o==="float"&&(o="cssFloat"),c?t.setProperty(o,f):t[o]=f}}var je=te({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ft(t,i){if(i){if(je[t]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(n(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(n(61))}if(i.style!=null&&typeof i.style!="object")throw Error(n(62))}}function nt(t,i){if(t.indexOf("-")===-1)return typeof i.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Et=null;function W(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var he=null,Y=null,se=null;function ve(t){if(t=ga(t)){if(typeof he!="function")throw Error(n(280));var i=t.stateNode;i&&(i=go(i),he(t.stateNode,t.type,i))}}function Ae(t){Y?se?se.push(t):se=[t]:Y=t}function We(){if(Y){var t=Y,i=se;if(se=Y=null,ve(t),i)for(t=0;t<i.length;t++)ve(i[t])}}function dt(t,i){return t(i)}function Mt(){}var it=!1;function Bt(t,i,o){if(it)return t(i,o);it=!0;try{return dt(t,i,o)}finally{it=!1,(Y!==null||se!==null)&&(Mt(),We())}}function Wt(t,i){var o=t.stateNode;if(o===null)return null;var c=go(o);if(c===null)return null;o=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(t=t.type,c=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!c;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(n(231,i,typeof o));return o}var Un=!1;if(h)try{var ni={};Object.defineProperty(ni,"passive",{get:function(){Un=!0}}),window.addEventListener("test",ni,ni),window.removeEventListener("test",ni,ni)}catch{Un=!1}function Hn(t,i,o,c,f,x,M,k,z){var ae=Array.prototype.slice.call(arguments,3);try{i.apply(o,ae)}catch(Se){this.onError(Se)}}var Gn=!1,Nr=null,Cr=!1,Ki=null,Ka={onError:function(t){Gn=!0,Nr=t}};function ns(t,i,o,c,f,x,M,k,z){Gn=!1,Nr=null,Hn.apply(Ka,arguments)}function Za(t,i,o,c,f,x,M,k,z){if(ns.apply(this,arguments),Gn){if(Gn){var ae=Nr;Gn=!1,Nr=null}else throw Error(n(198));Cr||(Cr=!0,Ki=ae)}}function _i(t){var i=t,o=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(o=i.return),t=i.return;while(t)}return i.tag===3?o:null}function Qa(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function Ja(t){if(_i(t)!==t)throw Error(n(188))}function Hl(t){var i=t.alternate;if(!i){if(i=_i(t),i===null)throw Error(n(188));return i!==t?null:t}for(var o=t,c=i;;){var f=o.return;if(f===null)break;var x=f.alternate;if(x===null){if(c=f.return,c!==null){o=c;continue}break}if(f.child===x.child){for(x=f.child;x;){if(x===o)return Ja(f),t;if(x===c)return Ja(f),i;x=x.sibling}throw Error(n(188))}if(o.return!==c.return)o=f,c=x;else{for(var M=!1,k=f.child;k;){if(k===o){M=!0,o=f,c=x;break}if(k===c){M=!0,c=f,o=x;break}k=k.sibling}if(!M){for(k=x.child;k;){if(k===o){M=!0,o=x,c=f;break}if(k===c){M=!0,c=x,o=f;break}k=k.sibling}if(!M)throw Error(n(189))}}if(o.alternate!==c)throw Error(n(190))}if(o.tag!==3)throw Error(n(188));return o.stateNode.current===o?t:i}function A(t){return t=Hl(t),t!==null?q(t):null}function q(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var i=q(t);if(i!==null)return i;t=t.sibling}return null}var oe=e.unstable_scheduleCallback,le=e.unstable_cancelCallback,$=e.unstable_shouldYield,Ce=e.unstable_requestPaint,Te=e.unstable_now,Xe=e.unstable_getCurrentPriorityLevel,Ve=e.unstable_ImmediatePriority,rt=e.unstable_UserBlockingPriority,ot=e.unstable_NormalPriority,qe=e.unstable_LowPriority,yt=e.unstable_IdlePriority,Rt=null,_t=null;function hn(t){if(_t&&typeof _t.onCommitFiberRoot=="function")try{_t.onCommitFiberRoot(Rt,t,void 0,(t.current.flags&128)===128)}catch{}}var ht=Math.clz32?Math.clz32:Nt,Ye=Math.log,ii=Math.LN2;function Nt(t){return t>>>=0,t===0?32:31-(Ye(t)/ii|0)|0}var pn=64,ri=4194304;function Qt(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function yi(t,i){var o=t.pendingLanes;if(o===0)return 0;var c=0,f=t.suspendedLanes,x=t.pingedLanes,M=o&268435455;if(M!==0){var k=M&~f;k!==0?c=Qt(k):(x&=M,x!==0&&(c=Qt(x)))}else M=o&~f,M!==0?c=Qt(M):x!==0&&(c=Qt(x));if(c===0)return 0;if(i!==0&&i!==c&&(i&f)===0&&(f=c&-c,x=i&-i,f>=x||f===16&&(x&4194240)!==0))return i;if((c&4)!==0&&(c|=o&16),i=t.entangledLanes,i!==0)for(t=t.entanglements,i&=c;0<i;)o=31-ht(i),f=1<<o,c|=t[o],i&=~f;return c}function Ut(t,i){switch(t){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Wn(t,i){for(var o=t.suspendedLanes,c=t.pingedLanes,f=t.expirationTimes,x=t.pendingLanes;0<x;){var M=31-ht(x),k=1<<M,z=f[M];z===-1?((k&o)===0||(k&c)!==0)&&(f[M]=Ut(k,i)):z<=i&&(t.expiredLanes|=k),x&=~k}}function Ci(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Sn(){var t=pn;return pn<<=1,(pn&4194240)===0&&(pn=64),t}function Xn(t){for(var i=[],o=0;31>o;o++)i.push(t);return i}function wn(t,i,o){t.pendingLanes|=i,i!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,i=31-ht(i),t[i]=o}function eo(t,i){var o=t.pendingLanes&~i;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=i,t.mutableReadLanes&=i,t.entangledLanes&=i,i=t.entanglements;var c=t.eventTimes;for(t=t.expirationTimes;0<o;){var f=31-ht(o),x=1<<f;i[f]=0,c[f]=-1,t[f]=-1,o&=~x}}function Gl(t,i){var o=t.entangledLanes|=i;for(t=t.entanglements;o;){var c=31-ht(o),f=1<<c;f&i|t[c]&i&&(t[c]|=i),o&=~f}}var Ft=0;function ff(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var hf,Wl,pf,mf,xf,Xl=!1,to=[],Zi=null,Qi=null,Ji=null,ta=new Map,na=new Map,er=[],Yx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function gf(t,i){switch(t){case"focusin":case"focusout":Zi=null;break;case"dragenter":case"dragleave":Qi=null;break;case"mouseover":case"mouseout":Ji=null;break;case"pointerover":case"pointerout":ta.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":na.delete(i.pointerId)}}function ia(t,i,o,c,f,x){return t===null||t.nativeEvent!==x?(t={blockedOn:i,domEventName:o,eventSystemFlags:c,nativeEvent:x,targetContainers:[f]},i!==null&&(i=ga(i),i!==null&&Wl(i)),t):(t.eventSystemFlags|=c,i=t.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),t)}function Kx(t,i,o,c,f){switch(i){case"focusin":return Zi=ia(Zi,t,i,o,c,f),!0;case"dragenter":return Qi=ia(Qi,t,i,o,c,f),!0;case"mouseover":return Ji=ia(Ji,t,i,o,c,f),!0;case"pointerover":var x=f.pointerId;return ta.set(x,ia(ta.get(x)||null,t,i,o,c,f)),!0;case"gotpointercapture":return x=f.pointerId,na.set(x,ia(na.get(x)||null,t,i,o,c,f)),!0}return!1}function vf(t){var i=Rr(t.target);if(i!==null){var o=_i(i);if(o!==null){if(i=o.tag,i===13){if(i=Qa(o),i!==null){t.blockedOn=i,xf(t.priority,function(){pf(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function no(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var o=$l(t.domEventName,t.eventSystemFlags,i[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var c=new o.constructor(o.type,o);Et=c,o.target.dispatchEvent(c),Et=null}else return i=ga(o),i!==null&&Wl(i),t.blockedOn=o,!1;i.shift()}return!0}function _f(t,i,o){no(t)&&o.delete(i)}function Zx(){Xl=!1,Zi!==null&&no(Zi)&&(Zi=null),Qi!==null&&no(Qi)&&(Qi=null),Ji!==null&&no(Ji)&&(Ji=null),ta.forEach(_f),na.forEach(_f)}function ra(t,i){t.blockedOn===i&&(t.blockedOn=null,Xl||(Xl=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Zx)))}function sa(t){function i(f){return ra(f,t)}if(0<to.length){ra(to[0],t);for(var o=1;o<to.length;o++){var c=to[o];c.blockedOn===t&&(c.blockedOn=null)}}for(Zi!==null&&ra(Zi,t),Qi!==null&&ra(Qi,t),Ji!==null&&ra(Ji,t),ta.forEach(i),na.forEach(i),o=0;o<er.length;o++)c=er[o],c.blockedOn===t&&(c.blockedOn=null);for(;0<er.length&&(o=er[0],o.blockedOn===null);)vf(o),o.blockedOn===null&&er.shift()}var is=C.ReactCurrentBatchConfig,io=!0;function Qx(t,i,o,c){var f=Ft,x=is.transition;is.transition=null;try{Ft=1,ql(t,i,o,c)}finally{Ft=f,is.transition=x}}function Jx(t,i,o,c){var f=Ft,x=is.transition;is.transition=null;try{Ft=4,ql(t,i,o,c)}finally{Ft=f,is.transition=x}}function ql(t,i,o,c){if(io){var f=$l(t,i,o,c);if(f===null)uc(t,i,c,ro,o),gf(t,c);else if(Kx(f,t,i,o,c))c.stopPropagation();else if(gf(t,c),i&4&&-1<Yx.indexOf(t)){for(;f!==null;){var x=ga(f);if(x!==null&&hf(x),x=$l(t,i,o,c),x===null&&uc(t,i,c,ro,o),x===f)break;f=x}f!==null&&c.stopPropagation()}else uc(t,i,c,null,o)}}var ro=null;function $l(t,i,o,c){if(ro=null,t=W(c),t=Rr(t),t!==null)if(i=_i(t),i===null)t=null;else if(o=i.tag,o===13){if(t=Qa(i),t!==null)return t;t=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null);return ro=t,null}function yf(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Xe()){case Ve:return 1;case rt:return 4;case ot:case qe:return 16;case yt:return 536870912;default:return 16}default:return 16}}var tr=null,Yl=null,so=null;function Sf(){if(so)return so;var t,i=Yl,o=i.length,c,f="value"in tr?tr.value:tr.textContent,x=f.length;for(t=0;t<o&&i[t]===f[t];t++);var M=o-t;for(c=1;c<=M&&i[o-c]===f[x-c];c++);return so=f.slice(t,1<c?1-c:void 0)}function ao(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function oo(){return!0}function Ef(){return!1}function kn(t){function i(o,c,f,x,M){this._reactName=o,this._targetInst=f,this.type=c,this.nativeEvent=x,this.target=M,this.currentTarget=null;for(var k in t)t.hasOwnProperty(k)&&(o=t[k],this[k]=o?o(x):x[k]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?oo:Ef,this.isPropagationStopped=Ef,this}return te(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=oo)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=oo)},persist:function(){},isPersistent:oo}),i}var rs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Kl=kn(rs),aa=te({},rs,{view:0,detail:0}),eg=kn(aa),Zl,Ql,oa,lo=te({},aa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ec,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==oa&&(oa&&t.type==="mousemove"?(Zl=t.screenX-oa.screenX,Ql=t.screenY-oa.screenY):Ql=Zl=0,oa=t),Zl)},movementY:function(t){return"movementY"in t?t.movementY:Ql}}),Mf=kn(lo),tg=te({},lo,{dataTransfer:0}),ng=kn(tg),ig=te({},aa,{relatedTarget:0}),Jl=kn(ig),rg=te({},rs,{animationName:0,elapsedTime:0,pseudoElement:0}),sg=kn(rg),ag=te({},rs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),og=kn(ag),lg=te({},rs,{data:0}),bf=kn(lg),cg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},dg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ug={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function fg(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=ug[t])?!!i[t]:!1}function ec(){return fg}var hg=te({},aa,{key:function(t){if(t.key){var i=cg[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=ao(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?dg[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ec,charCode:function(t){return t.type==="keypress"?ao(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ao(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),pg=kn(hg),mg=te({},lo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wf=kn(mg),xg=te({},aa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ec}),gg=kn(xg),vg=te({},rs,{propertyName:0,elapsedTime:0,pseudoElement:0}),_g=kn(vg),yg=te({},lo,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Sg=kn(yg),Eg=[9,13,27,32],tc=h&&"CompositionEvent"in window,la=null;h&&"documentMode"in document&&(la=document.documentMode);var Mg=h&&"TextEvent"in window&&!la,Tf=h&&(!tc||la&&8<la&&11>=la),Af=" ",Nf=!1;function Cf(t,i){switch(t){case"keyup":return Eg.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Rf(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ss=!1;function bg(t,i){switch(t){case"compositionend":return Rf(i);case"keypress":return i.which!==32?null:(Nf=!0,Af);case"textInput":return t=i.data,t===Af&&Nf?null:t;default:return null}}function wg(t,i){if(ss)return t==="compositionend"||!tc&&Cf(t,i)?(t=Sf(),so=Yl=tr=null,ss=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Tf&&i.locale!=="ko"?null:i.data;default:return null}}var Tg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Pf(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!Tg[t.type]:i==="textarea"}function Lf(t,i,o,c){Ae(c),i=po(i,"onChange"),0<i.length&&(o=new Kl("onChange","change",null,o,c),t.push({event:o,listeners:i}))}var ca=null,da=null;function Ag(t){Kf(t,0)}function co(t){var i=ds(t);if(ut(i))return t}function Ng(t,i){if(t==="change")return i}var Df=!1;if(h){var nc;if(h){var ic="oninput"in document;if(!ic){var Ff=document.createElement("div");Ff.setAttribute("oninput","return;"),ic=typeof Ff.oninput=="function"}nc=ic}else nc=!1;Df=nc&&(!document.documentMode||9<document.documentMode)}function If(){ca&&(ca.detachEvent("onpropertychange",Uf),da=ca=null)}function Uf(t){if(t.propertyName==="value"&&co(da)){var i=[];Lf(i,da,t,W(t)),Bt(Ag,i)}}function Cg(t,i,o){t==="focusin"?(If(),ca=i,da=o,ca.attachEvent("onpropertychange",Uf)):t==="focusout"&&If()}function Rg(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return co(da)}function Pg(t,i){if(t==="click")return co(i)}function Lg(t,i){if(t==="input"||t==="change")return co(i)}function Dg(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var si=typeof Object.is=="function"?Object.is:Dg;function ua(t,i){if(si(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var o=Object.keys(t),c=Object.keys(i);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var f=o[c];if(!p.call(i,f)||!si(t[f],i[f]))return!1}return!0}function kf(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function jf(t,i){var o=kf(t);t=0;for(var c;o;){if(o.nodeType===3){if(c=t+o.textContent.length,t<=i&&c>=i)return{node:o,offset:i-t};t=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=kf(o)}}function Of(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?Of(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function Bf(){for(var t=window,i=At();i instanceof t.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)t=i.contentWindow;else break;i=At(t.document)}return i}function rc(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}function Fg(t){var i=Bf(),o=t.focusedElem,c=t.selectionRange;if(i!==o&&o&&o.ownerDocument&&Of(o.ownerDocument.documentElement,o)){if(c!==null&&rc(o)){if(i=c.start,t=c.end,t===void 0&&(t=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(t,o.value.length);else if(t=(i=o.ownerDocument||document)&&i.defaultView||window,t.getSelection){t=t.getSelection();var f=o.textContent.length,x=Math.min(c.start,f);c=c.end===void 0?x:Math.min(c.end,f),!t.extend&&x>c&&(f=c,c=x,x=f),f=jf(o,x);var M=jf(o,c);f&&M&&(t.rangeCount!==1||t.anchorNode!==f.node||t.anchorOffset!==f.offset||t.focusNode!==M.node||t.focusOffset!==M.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),t.removeAllRanges(),x>c?(t.addRange(i),t.extend(M.node,M.offset)):(i.setEnd(M.node,M.offset),t.addRange(i)))}}for(i=[],t=o;t=t.parentNode;)t.nodeType===1&&i.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)t=i[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Ig=h&&"documentMode"in document&&11>=document.documentMode,as=null,sc=null,fa=null,ac=!1;function zf(t,i,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;ac||as==null||as!==At(c)||(c=as,"selectionStart"in c&&rc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),fa&&ua(fa,c)||(fa=c,c=po(sc,"onSelect"),0<c.length&&(i=new Kl("onSelect","select",null,i,o),t.push({event:i,listeners:c}),i.target=as)))}function uo(t,i){var o={};return o[t.toLowerCase()]=i.toLowerCase(),o["Webkit"+t]="webkit"+i,o["Moz"+t]="moz"+i,o}var os={animationend:uo("Animation","AnimationEnd"),animationiteration:uo("Animation","AnimationIteration"),animationstart:uo("Animation","AnimationStart"),transitionend:uo("Transition","TransitionEnd")},oc={},Vf={};h&&(Vf=document.createElement("div").style,"AnimationEvent"in window||(delete os.animationend.animation,delete os.animationiteration.animation,delete os.animationstart.animation),"TransitionEvent"in window||delete os.transitionend.transition);function fo(t){if(oc[t])return oc[t];if(!os[t])return t;var i=os[t],o;for(o in i)if(i.hasOwnProperty(o)&&o in Vf)return oc[t]=i[o];return t}var Hf=fo("animationend"),Gf=fo("animationiteration"),Wf=fo("animationstart"),Xf=fo("transitionend"),qf=new Map,$f="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function nr(t,i){qf.set(t,i),d(i,[t])}for(var lc=0;lc<$f.length;lc++){var cc=$f[lc],Ug=cc.toLowerCase(),kg=cc[0].toUpperCase()+cc.slice(1);nr(Ug,"on"+kg)}nr(Hf,"onAnimationEnd"),nr(Gf,"onAnimationIteration"),nr(Wf,"onAnimationStart"),nr("dblclick","onDoubleClick"),nr("focusin","onFocus"),nr("focusout","onBlur"),nr(Xf,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),d("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),d("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),d("onBeforeInput",["compositionend","keypress","textInput","paste"]),d("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),d("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),d("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ha="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),jg=new Set("cancel close invalid load scroll toggle".split(" ").concat(ha));function Yf(t,i,o){var c=t.type||"unknown-event";t.currentTarget=o,Za(c,i,void 0,t),t.currentTarget=null}function Kf(t,i){i=(i&4)!==0;for(var o=0;o<t.length;o++){var c=t[o],f=c.event;c=c.listeners;e:{var x=void 0;if(i)for(var M=c.length-1;0<=M;M--){var k=c[M],z=k.instance,ae=k.currentTarget;if(k=k.listener,z!==x&&f.isPropagationStopped())break e;Yf(f,k,ae),x=z}else for(M=0;M<c.length;M++){if(k=c[M],z=k.instance,ae=k.currentTarget,k=k.listener,z!==x&&f.isPropagationStopped())break e;Yf(f,k,ae),x=z}}}if(Cr)throw t=Ki,Cr=!1,Ki=null,t}function jt(t,i){var o=i[gc];o===void 0&&(o=i[gc]=new Set);var c=t+"__bubble";o.has(c)||(Zf(i,t,2,!1),o.add(c))}function dc(t,i,o){var c=0;i&&(c|=4),Zf(o,t,c,i)}var ho="_reactListening"+Math.random().toString(36).slice(2);function pa(t){if(!t[ho]){t[ho]=!0,r.forEach(function(o){o!=="selectionchange"&&(jg.has(o)||dc(o,!1,t),dc(o,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[ho]||(i[ho]=!0,dc("selectionchange",!1,i))}}function Zf(t,i,o,c){switch(yf(i)){case 1:var f=Qx;break;case 4:f=Jx;break;default:f=ql}o=f.bind(null,i,o,t),f=void 0,!Un||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),c?f!==void 0?t.addEventListener(i,o,{capture:!0,passive:f}):t.addEventListener(i,o,!0):f!==void 0?t.addEventListener(i,o,{passive:f}):t.addEventListener(i,o,!1)}function uc(t,i,o,c,f){var x=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var M=c.tag;if(M===3||M===4){var k=c.stateNode.containerInfo;if(k===f||k.nodeType===8&&k.parentNode===f)break;if(M===4)for(M=c.return;M!==null;){var z=M.tag;if((z===3||z===4)&&(z=M.stateNode.containerInfo,z===f||z.nodeType===8&&z.parentNode===f))return;M=M.return}for(;k!==null;){if(M=Rr(k),M===null)return;if(z=M.tag,z===5||z===6){c=x=M;continue e}k=k.parentNode}}c=c.return}Bt(function(){var ae=x,Se=W(o),be=[];e:{var ye=qf.get(t);if(ye!==void 0){var Ue=Kl,Be=t;switch(t){case"keypress":if(ao(o)===0)break e;case"keydown":case"keyup":Ue=pg;break;case"focusin":Be="focus",Ue=Jl;break;case"focusout":Be="blur",Ue=Jl;break;case"beforeblur":case"afterblur":Ue=Jl;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ue=Mf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ue=ng;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ue=gg;break;case Hf:case Gf:case Wf:Ue=sg;break;case Xf:Ue=_g;break;case"scroll":Ue=eg;break;case"wheel":Ue=Sg;break;case"copy":case"cut":case"paste":Ue=og;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ue=wf}var He=(i&4)!==0,Yt=!He&&t==="scroll",Z=He?ye!==null?ye+"Capture":null:ye;He=[];for(var H=ae,J;H!==null;){J=H;var Ne=J.stateNode;if(J.tag===5&&Ne!==null&&(J=Ne,Z!==null&&(Ne=Wt(H,Z),Ne!=null&&He.push(ma(H,Ne,J)))),Yt)break;H=H.return}0<He.length&&(ye=new Ue(ye,Be,null,o,Se),be.push({event:ye,listeners:He}))}}if((i&7)===0){e:{if(ye=t==="mouseover"||t==="pointerover",Ue=t==="mouseout"||t==="pointerout",ye&&o!==Et&&(Be=o.relatedTarget||o.fromElement)&&(Rr(Be)||Be[Ri]))break e;if((Ue||ye)&&(ye=Se.window===Se?Se:(ye=Se.ownerDocument)?ye.defaultView||ye.parentWindow:window,Ue?(Be=o.relatedTarget||o.toElement,Ue=ae,Be=Be?Rr(Be):null,Be!==null&&(Yt=_i(Be),Be!==Yt||Be.tag!==5&&Be.tag!==6)&&(Be=null)):(Ue=null,Be=ae),Ue!==Be)){if(He=Mf,Ne="onMouseLeave",Z="onMouseEnter",H="mouse",(t==="pointerout"||t==="pointerover")&&(He=wf,Ne="onPointerLeave",Z="onPointerEnter",H="pointer"),Yt=Ue==null?ye:ds(Ue),J=Be==null?ye:ds(Be),ye=new He(Ne,H+"leave",Ue,o,Se),ye.target=Yt,ye.relatedTarget=J,Ne=null,Rr(Se)===ae&&(He=new He(Z,H+"enter",Be,o,Se),He.target=J,He.relatedTarget=Yt,Ne=He),Yt=Ne,Ue&&Be)t:{for(He=Ue,Z=Be,H=0,J=He;J;J=ls(J))H++;for(J=0,Ne=Z;Ne;Ne=ls(Ne))J++;for(;0<H-J;)He=ls(He),H--;for(;0<J-H;)Z=ls(Z),J--;for(;H--;){if(He===Z||Z!==null&&He===Z.alternate)break t;He=ls(He),Z=ls(Z)}He=null}else He=null;Ue!==null&&Qf(be,ye,Ue,He,!1),Be!==null&&Yt!==null&&Qf(be,Yt,Be,He,!0)}}e:{if(ye=ae?ds(ae):window,Ue=ye.nodeName&&ye.nodeName.toLowerCase(),Ue==="select"||Ue==="input"&&ye.type==="file")var $e=Ng;else if(Pf(ye))if(Df)$e=Lg;else{$e=Rg;var Je=Cg}else(Ue=ye.nodeName)&&Ue.toLowerCase()==="input"&&(ye.type==="checkbox"||ye.type==="radio")&&($e=Pg);if($e&&($e=$e(t,ae))){Lf(be,$e,o,Se);break e}Je&&Je(t,ye,ae),t==="focusout"&&(Je=ye._wrapperState)&&Je.controlled&&ye.type==="number"&&St(ye,"number",ye.value)}switch(Je=ae?ds(ae):window,t){case"focusin":(Pf(Je)||Je.contentEditable==="true")&&(as=Je,sc=ae,fa=null);break;case"focusout":fa=sc=as=null;break;case"mousedown":ac=!0;break;case"contextmenu":case"mouseup":case"dragend":ac=!1,zf(be,o,Se);break;case"selectionchange":if(Ig)break;case"keydown":case"keyup":zf(be,o,Se)}var et;if(tc)e:{switch(t){case"compositionstart":var st="onCompositionStart";break e;case"compositionend":st="onCompositionEnd";break e;case"compositionupdate":st="onCompositionUpdate";break e}st=void 0}else ss?Cf(t,o)&&(st="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(st="onCompositionStart");st&&(Tf&&o.locale!=="ko"&&(ss||st!=="onCompositionStart"?st==="onCompositionEnd"&&ss&&(et=Sf()):(tr=Se,Yl="value"in tr?tr.value:tr.textContent,ss=!0)),Je=po(ae,st),0<Je.length&&(st=new bf(st,t,null,o,Se),be.push({event:st,listeners:Je}),et?st.data=et:(et=Rf(o),et!==null&&(st.data=et)))),(et=Mg?bg(t,o):wg(t,o))&&(ae=po(ae,"onBeforeInput"),0<ae.length&&(Se=new bf("onBeforeInput","beforeinput",null,o,Se),be.push({event:Se,listeners:ae}),Se.data=et))}Kf(be,i)})}function ma(t,i,o){return{instance:t,listener:i,currentTarget:o}}function po(t,i){for(var o=i+"Capture",c=[];t!==null;){var f=t,x=f.stateNode;f.tag===5&&x!==null&&(f=x,x=Wt(t,o),x!=null&&c.unshift(ma(t,x,f)),x=Wt(t,i),x!=null&&c.push(ma(t,x,f))),t=t.return}return c}function ls(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Qf(t,i,o,c,f){for(var x=i._reactName,M=[];o!==null&&o!==c;){var k=o,z=k.alternate,ae=k.stateNode;if(z!==null&&z===c)break;k.tag===5&&ae!==null&&(k=ae,f?(z=Wt(o,x),z!=null&&M.unshift(ma(o,z,k))):f||(z=Wt(o,x),z!=null&&M.push(ma(o,z,k)))),o=o.return}M.length!==0&&t.push({event:i,listeners:M})}var Og=/\r\n?/g,Bg=/\u0000|\uFFFD/g;function Jf(t){return(typeof t=="string"?t:""+t).replace(Og,`
`).replace(Bg,"")}function mo(t,i,o){if(i=Jf(i),Jf(t)!==i&&o)throw Error(n(425))}function xo(){}var fc=null,hc=null;function pc(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var mc=typeof setTimeout=="function"?setTimeout:void 0,zg=typeof clearTimeout=="function"?clearTimeout:void 0,eh=typeof Promise=="function"?Promise:void 0,Vg=typeof queueMicrotask=="function"?queueMicrotask:typeof eh<"u"?function(t){return eh.resolve(null).then(t).catch(Hg)}:mc;function Hg(t){setTimeout(function(){throw t})}function xc(t,i){var o=i,c=0;do{var f=o.nextSibling;if(t.removeChild(o),f&&f.nodeType===8)if(o=f.data,o==="/$"){if(c===0){t.removeChild(f),sa(i);return}c--}else o!=="$"&&o!=="$?"&&o!=="$!"||c++;o=f}while(o);sa(i)}function ir(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return t}function th(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return t;i--}else o==="/$"&&i++}t=t.previousSibling}return null}var cs=Math.random().toString(36).slice(2),Si="__reactFiber$"+cs,xa="__reactProps$"+cs,Ri="__reactContainer$"+cs,gc="__reactEvents$"+cs,Gg="__reactListeners$"+cs,Wg="__reactHandles$"+cs;function Rr(t){var i=t[Si];if(i)return i;for(var o=t.parentNode;o;){if(i=o[Ri]||o[Si]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(t=th(t);t!==null;){if(o=t[Si])return o;t=th(t)}return i}t=o,o=t.parentNode}return null}function ga(t){return t=t[Si]||t[Ri],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ds(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function go(t){return t[xa]||null}var vc=[],us=-1;function rr(t){return{current:t}}function Ot(t){0>us||(t.current=vc[us],vc[us]=null,us--)}function kt(t,i){us++,vc[us]=t.current,t.current=i}var sr={},mn=rr(sr),Tn=rr(!1),Pr=sr;function fs(t,i){var o=t.type.contextTypes;if(!o)return sr;var c=t.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var f={},x;for(x in o)f[x]=i[x];return c&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=f),f}function An(t){return t=t.childContextTypes,t!=null}function vo(){Ot(Tn),Ot(mn)}function nh(t,i,o){if(mn.current!==sr)throw Error(n(168));kt(mn,i),kt(Tn,o)}function ih(t,i,o){var c=t.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return o;c=c.getChildContext();for(var f in c)if(!(f in i))throw Error(n(108,_e(t)||"Unknown",f));return te({},o,c)}function _o(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||sr,Pr=mn.current,kt(mn,t),kt(Tn,Tn.current),!0}function rh(t,i,o){var c=t.stateNode;if(!c)throw Error(n(169));o?(t=ih(t,i,Pr),c.__reactInternalMemoizedMergedChildContext=t,Ot(Tn),Ot(mn),kt(mn,t)):Ot(Tn),kt(Tn,o)}var Pi=null,yo=!1,_c=!1;function sh(t){Pi===null?Pi=[t]:Pi.push(t)}function Xg(t){yo=!0,sh(t)}function ar(){if(!_c&&Pi!==null){_c=!0;var t=0,i=Ft;try{var o=Pi;for(Ft=1;t<o.length;t++){var c=o[t];do c=c(!0);while(c!==null)}Pi=null,yo=!1}catch(f){throw Pi!==null&&(Pi=Pi.slice(t+1)),oe(Ve,ar),f}finally{Ft=i,_c=!1}}return null}var hs=[],ps=0,So=null,Eo=0,qn=[],$n=0,Lr=null,Li=1,Di="";function Dr(t,i){hs[ps++]=Eo,hs[ps++]=So,So=t,Eo=i}function ah(t,i,o){qn[$n++]=Li,qn[$n++]=Di,qn[$n++]=Lr,Lr=t;var c=Li;t=Di;var f=32-ht(c)-1;c&=~(1<<f),o+=1;var x=32-ht(i)+f;if(30<x){var M=f-f%5;x=(c&(1<<M)-1).toString(32),c>>=M,f-=M,Li=1<<32-ht(i)+f|o<<f|c,Di=x+t}else Li=1<<x|o<<f|c,Di=t}function yc(t){t.return!==null&&(Dr(t,1),ah(t,1,0))}function Sc(t){for(;t===So;)So=hs[--ps],hs[ps]=null,Eo=hs[--ps],hs[ps]=null;for(;t===Lr;)Lr=qn[--$n],qn[$n]=null,Di=qn[--$n],qn[$n]=null,Li=qn[--$n],qn[$n]=null}var jn=null,On=null,zt=!1,ai=null;function oh(t,i){var o=Qn(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=t,i=t.deletions,i===null?(t.deletions=[o],t.flags|=16):i.push(o)}function lh(t,i){switch(t.tag){case 5:var o=t.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(t.stateNode=i,jn=t,On=ir(i.firstChild),!0):!1;case 6:return i=t.pendingProps===""||i.nodeType!==3?null:i,i!==null?(t.stateNode=i,jn=t,On=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=Lr!==null?{id:Li,overflow:Di}:null,t.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=Qn(18,null,null,0),o.stateNode=i,o.return=t,t.child=o,jn=t,On=null,!0):!1;default:return!1}}function Ec(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Mc(t){if(zt){var i=On;if(i){var o=i;if(!lh(t,i)){if(Ec(t))throw Error(n(418));i=ir(o.nextSibling);var c=jn;i&&lh(t,i)?oh(c,o):(t.flags=t.flags&-4097|2,zt=!1,jn=t)}}else{if(Ec(t))throw Error(n(418));t.flags=t.flags&-4097|2,zt=!1,jn=t}}}function ch(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;jn=t}function Mo(t){if(t!==jn)return!1;if(!zt)return ch(t),zt=!0,!1;var i;if((i=t.tag!==3)&&!(i=t.tag!==5)&&(i=t.type,i=i!=="head"&&i!=="body"&&!pc(t.type,t.memoizedProps)),i&&(i=On)){if(Ec(t))throw dh(),Error(n(418));for(;i;)oh(t,i),i=ir(i.nextSibling)}if(ch(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,i=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(i===0){On=ir(t.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}t=t.nextSibling}On=null}}else On=jn?ir(t.stateNode.nextSibling):null;return!0}function dh(){for(var t=On;t;)t=ir(t.nextSibling)}function ms(){On=jn=null,zt=!1}function bc(t){ai===null?ai=[t]:ai.push(t)}var qg=C.ReactCurrentBatchConfig;function va(t,i,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(n(309));var c=o.stateNode}if(!c)throw Error(n(147,t));var f=c,x=""+t;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===x?i.ref:(i=function(M){var k=f.refs;M===null?delete k[x]:k[x]=M},i._stringRef=x,i)}if(typeof t!="string")throw Error(n(284));if(!o._owner)throw Error(n(290,t))}return t}function bo(t,i){throw t=Object.prototype.toString.call(i),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t))}function uh(t){var i=t._init;return i(t._payload)}function fh(t){function i(Z,H){if(t){var J=Z.deletions;J===null?(Z.deletions=[H],Z.flags|=16):J.push(H)}}function o(Z,H){if(!t)return null;for(;H!==null;)i(Z,H),H=H.sibling;return null}function c(Z,H){for(Z=new Map;H!==null;)H.key!==null?Z.set(H.key,H):Z.set(H.index,H),H=H.sibling;return Z}function f(Z,H){return Z=pr(Z,H),Z.index=0,Z.sibling=null,Z}function x(Z,H,J){return Z.index=J,t?(J=Z.alternate,J!==null?(J=J.index,J<H?(Z.flags|=2,H):J):(Z.flags|=2,H)):(Z.flags|=1048576,H)}function M(Z){return t&&Z.alternate===null&&(Z.flags|=2),Z}function k(Z,H,J,Ne){return H===null||H.tag!==6?(H=md(J,Z.mode,Ne),H.return=Z,H):(H=f(H,J),H.return=Z,H)}function z(Z,H,J,Ne){var $e=J.type;return $e===O?Se(Z,H,J.props.children,Ne,J.key):H!==null&&(H.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===G&&uh($e)===H.type)?(Ne=f(H,J.props),Ne.ref=va(Z,H,J),Ne.return=Z,Ne):(Ne=$o(J.type,J.key,J.props,null,Z.mode,Ne),Ne.ref=va(Z,H,J),Ne.return=Z,Ne)}function ae(Z,H,J,Ne){return H===null||H.tag!==4||H.stateNode.containerInfo!==J.containerInfo||H.stateNode.implementation!==J.implementation?(H=xd(J,Z.mode,Ne),H.return=Z,H):(H=f(H,J.children||[]),H.return=Z,H)}function Se(Z,H,J,Ne,$e){return H===null||H.tag!==7?(H=zr(J,Z.mode,Ne,$e),H.return=Z,H):(H=f(H,J),H.return=Z,H)}function be(Z,H,J){if(typeof H=="string"&&H!==""||typeof H=="number")return H=md(""+H,Z.mode,J),H.return=Z,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case Q:return J=$o(H.type,H.key,H.props,null,Z.mode,J),J.ref=va(Z,null,H),J.return=Z,J;case B:return H=xd(H,Z.mode,J),H.return=Z,H;case G:var Ne=H._init;return be(Z,Ne(H._payload),J)}if(Ge(H)||ce(H))return H=zr(H,Z.mode,J,null),H.return=Z,H;bo(Z,H)}return null}function ye(Z,H,J,Ne){var $e=H!==null?H.key:null;if(typeof J=="string"&&J!==""||typeof J=="number")return $e!==null?null:k(Z,H,""+J,Ne);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case Q:return J.key===$e?z(Z,H,J,Ne):null;case B:return J.key===$e?ae(Z,H,J,Ne):null;case G:return $e=J._init,ye(Z,H,$e(J._payload),Ne)}if(Ge(J)||ce(J))return $e!==null?null:Se(Z,H,J,Ne,null);bo(Z,J)}return null}function Ue(Z,H,J,Ne,$e){if(typeof Ne=="string"&&Ne!==""||typeof Ne=="number")return Z=Z.get(J)||null,k(H,Z,""+Ne,$e);if(typeof Ne=="object"&&Ne!==null){switch(Ne.$$typeof){case Q:return Z=Z.get(Ne.key===null?J:Ne.key)||null,z(H,Z,Ne,$e);case B:return Z=Z.get(Ne.key===null?J:Ne.key)||null,ae(H,Z,Ne,$e);case G:var Je=Ne._init;return Ue(Z,H,J,Je(Ne._payload),$e)}if(Ge(Ne)||ce(Ne))return Z=Z.get(J)||null,Se(H,Z,Ne,$e,null);bo(H,Ne)}return null}function Be(Z,H,J,Ne){for(var $e=null,Je=null,et=H,st=H=0,on=null;et!==null&&st<J.length;st++){et.index>st?(on=et,et=null):on=et.sibling;var Ct=ye(Z,et,J[st],Ne);if(Ct===null){et===null&&(et=on);break}t&&et&&Ct.alternate===null&&i(Z,et),H=x(Ct,H,st),Je===null?$e=Ct:Je.sibling=Ct,Je=Ct,et=on}if(st===J.length)return o(Z,et),zt&&Dr(Z,st),$e;if(et===null){for(;st<J.length;st++)et=be(Z,J[st],Ne),et!==null&&(H=x(et,H,st),Je===null?$e=et:Je.sibling=et,Je=et);return zt&&Dr(Z,st),$e}for(et=c(Z,et);st<J.length;st++)on=Ue(et,Z,st,J[st],Ne),on!==null&&(t&&on.alternate!==null&&et.delete(on.key===null?st:on.key),H=x(on,H,st),Je===null?$e=on:Je.sibling=on,Je=on);return t&&et.forEach(function(mr){return i(Z,mr)}),zt&&Dr(Z,st),$e}function He(Z,H,J,Ne){var $e=ce(J);if(typeof $e!="function")throw Error(n(150));if(J=$e.call(J),J==null)throw Error(n(151));for(var Je=$e=null,et=H,st=H=0,on=null,Ct=J.next();et!==null&&!Ct.done;st++,Ct=J.next()){et.index>st?(on=et,et=null):on=et.sibling;var mr=ye(Z,et,Ct.value,Ne);if(mr===null){et===null&&(et=on);break}t&&et&&mr.alternate===null&&i(Z,et),H=x(mr,H,st),Je===null?$e=mr:Je.sibling=mr,Je=mr,et=on}if(Ct.done)return o(Z,et),zt&&Dr(Z,st),$e;if(et===null){for(;!Ct.done;st++,Ct=J.next())Ct=be(Z,Ct.value,Ne),Ct!==null&&(H=x(Ct,H,st),Je===null?$e=Ct:Je.sibling=Ct,Je=Ct);return zt&&Dr(Z,st),$e}for(et=c(Z,et);!Ct.done;st++,Ct=J.next())Ct=Ue(et,Z,st,Ct.value,Ne),Ct!==null&&(t&&Ct.alternate!==null&&et.delete(Ct.key===null?st:Ct.key),H=x(Ct,H,st),Je===null?$e=Ct:Je.sibling=Ct,Je=Ct);return t&&et.forEach(function(T0){return i(Z,T0)}),zt&&Dr(Z,st),$e}function Yt(Z,H,J,Ne){if(typeof J=="object"&&J!==null&&J.type===O&&J.key===null&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case Q:e:{for(var $e=J.key,Je=H;Je!==null;){if(Je.key===$e){if($e=J.type,$e===O){if(Je.tag===7){o(Z,Je.sibling),H=f(Je,J.props.children),H.return=Z,Z=H;break e}}else if(Je.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===G&&uh($e)===Je.type){o(Z,Je.sibling),H=f(Je,J.props),H.ref=va(Z,Je,J),H.return=Z,Z=H;break e}o(Z,Je);break}else i(Z,Je);Je=Je.sibling}J.type===O?(H=zr(J.props.children,Z.mode,Ne,J.key),H.return=Z,Z=H):(Ne=$o(J.type,J.key,J.props,null,Z.mode,Ne),Ne.ref=va(Z,H,J),Ne.return=Z,Z=Ne)}return M(Z);case B:e:{for(Je=J.key;H!==null;){if(H.key===Je)if(H.tag===4&&H.stateNode.containerInfo===J.containerInfo&&H.stateNode.implementation===J.implementation){o(Z,H.sibling),H=f(H,J.children||[]),H.return=Z,Z=H;break e}else{o(Z,H);break}else i(Z,H);H=H.sibling}H=xd(J,Z.mode,Ne),H.return=Z,Z=H}return M(Z);case G:return Je=J._init,Yt(Z,H,Je(J._payload),Ne)}if(Ge(J))return Be(Z,H,J,Ne);if(ce(J))return He(Z,H,J,Ne);bo(Z,J)}return typeof J=="string"&&J!==""||typeof J=="number"?(J=""+J,H!==null&&H.tag===6?(o(Z,H.sibling),H=f(H,J),H.return=Z,Z=H):(o(Z,H),H=md(J,Z.mode,Ne),H.return=Z,Z=H),M(Z)):o(Z,H)}return Yt}var xs=fh(!0),hh=fh(!1),wo=rr(null),To=null,gs=null,wc=null;function Tc(){wc=gs=To=null}function Ac(t){var i=wo.current;Ot(wo),t._currentValue=i}function Nc(t,i,o){for(;t!==null;){var c=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),t===o)break;t=t.return}}function vs(t,i){To=t,wc=gs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&i)!==0&&(Nn=!0),t.firstContext=null)}function Yn(t){var i=t._currentValue;if(wc!==t)if(t={context:t,memoizedValue:i,next:null},gs===null){if(To===null)throw Error(n(308));gs=t,To.dependencies={lanes:0,firstContext:t}}else gs=gs.next=t;return i}var Fr=null;function Cc(t){Fr===null?Fr=[t]:Fr.push(t)}function ph(t,i,o,c){var f=i.interleaved;return f===null?(o.next=o,Cc(i)):(o.next=f.next,f.next=o),i.interleaved=o,Fi(t,c)}function Fi(t,i){t.lanes|=i;var o=t.alternate;for(o!==null&&(o.lanes|=i),o=t,t=t.return;t!==null;)t.childLanes|=i,o=t.alternate,o!==null&&(o.childLanes|=i),o=t,t=t.return;return o.tag===3?o.stateNode:null}var or=!1;function Rc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function mh(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ii(t,i){return{eventTime:t,lane:i,tag:0,payload:null,callback:null,next:null}}function lr(t,i,o){var c=t.updateQueue;if(c===null)return null;if(c=c.shared,(bt&2)!==0){var f=c.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),c.pending=i,Fi(t,o)}return f=c.interleaved,f===null?(i.next=i,Cc(c)):(i.next=f.next,f.next=i),c.interleaved=i,Fi(t,o)}function Ao(t,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var c=i.lanes;c&=t.pendingLanes,o|=c,i.lanes=o,Gl(t,o)}}function xh(t,i){var o=t.updateQueue,c=t.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var f=null,x=null;if(o=o.firstBaseUpdate,o!==null){do{var M={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};x===null?f=x=M:x=x.next=M,o=o.next}while(o!==null);x===null?f=x=i:x=x.next=i}else f=x=i;o={baseState:c.baseState,firstBaseUpdate:f,lastBaseUpdate:x,shared:c.shared,effects:c.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=i:t.next=i,o.lastBaseUpdate=i}function No(t,i,o,c){var f=t.updateQueue;or=!1;var x=f.firstBaseUpdate,M=f.lastBaseUpdate,k=f.shared.pending;if(k!==null){f.shared.pending=null;var z=k,ae=z.next;z.next=null,M===null?x=ae:M.next=ae,M=z;var Se=t.alternate;Se!==null&&(Se=Se.updateQueue,k=Se.lastBaseUpdate,k!==M&&(k===null?Se.firstBaseUpdate=ae:k.next=ae,Se.lastBaseUpdate=z))}if(x!==null){var be=f.baseState;M=0,Se=ae=z=null,k=x;do{var ye=k.lane,Ue=k.eventTime;if((c&ye)===ye){Se!==null&&(Se=Se.next={eventTime:Ue,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var Be=t,He=k;switch(ye=i,Ue=o,He.tag){case 1:if(Be=He.payload,typeof Be=="function"){be=Be.call(Ue,be,ye);break e}be=Be;break e;case 3:Be.flags=Be.flags&-65537|128;case 0:if(Be=He.payload,ye=typeof Be=="function"?Be.call(Ue,be,ye):Be,ye==null)break e;be=te({},be,ye);break e;case 2:or=!0}}k.callback!==null&&k.lane!==0&&(t.flags|=64,ye=f.effects,ye===null?f.effects=[k]:ye.push(k))}else Ue={eventTime:Ue,lane:ye,tag:k.tag,payload:k.payload,callback:k.callback,next:null},Se===null?(ae=Se=Ue,z=be):Se=Se.next=Ue,M|=ye;if(k=k.next,k===null){if(k=f.shared.pending,k===null)break;ye=k,k=ye.next,ye.next=null,f.lastBaseUpdate=ye,f.shared.pending=null}}while(!0);if(Se===null&&(z=be),f.baseState=z,f.firstBaseUpdate=ae,f.lastBaseUpdate=Se,i=f.shared.interleaved,i!==null){f=i;do M|=f.lane,f=f.next;while(f!==i)}else x===null&&(f.shared.lanes=0);kr|=M,t.lanes=M,t.memoizedState=be}}function gh(t,i,o){if(t=i.effects,i.effects=null,t!==null)for(i=0;i<t.length;i++){var c=t[i],f=c.callback;if(f!==null){if(c.callback=null,c=o,typeof f!="function")throw Error(n(191,f));f.call(c)}}}var _a={},Ei=rr(_a),ya=rr(_a),Sa=rr(_a);function Ir(t){if(t===_a)throw Error(n(174));return t}function Pc(t,i){switch(kt(Sa,i),kt(ya,t),kt(Ei,_a),t=i.nodeType,t){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:ze(null,"");break;default:t=t===8?i.parentNode:i,i=t.namespaceURI||null,t=t.tagName,i=ze(i,t)}Ot(Ei),kt(Ei,i)}function _s(){Ot(Ei),Ot(ya),Ot(Sa)}function vh(t){Ir(Sa.current);var i=Ir(Ei.current),o=ze(i,t.type);i!==o&&(kt(ya,t),kt(Ei,o))}function Lc(t){ya.current===t&&(Ot(Ei),Ot(ya))}var Ht=rr(0);function Co(t){for(var i=t;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Dc=[];function Fc(){for(var t=0;t<Dc.length;t++)Dc[t]._workInProgressVersionPrimary=null;Dc.length=0}var Ro=C.ReactCurrentDispatcher,Ic=C.ReactCurrentBatchConfig,Ur=0,Gt=null,Jt=null,sn=null,Po=!1,Ea=!1,Ma=0,$g=0;function xn(){throw Error(n(321))}function Uc(t,i){if(i===null)return!1;for(var o=0;o<i.length&&o<t.length;o++)if(!si(t[o],i[o]))return!1;return!0}function kc(t,i,o,c,f,x){if(Ur=x,Gt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Ro.current=t===null||t.memoizedState===null?Qg:Jg,t=o(c,f),Ea){x=0;do{if(Ea=!1,Ma=0,25<=x)throw Error(n(301));x+=1,sn=Jt=null,i.updateQueue=null,Ro.current=e0,t=o(c,f)}while(Ea)}if(Ro.current=Fo,i=Jt!==null&&Jt.next!==null,Ur=0,sn=Jt=Gt=null,Po=!1,i)throw Error(n(300));return t}function jc(){var t=Ma!==0;return Ma=0,t}function Mi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?Gt.memoizedState=sn=t:sn=sn.next=t,sn}function Kn(){if(Jt===null){var t=Gt.alternate;t=t!==null?t.memoizedState:null}else t=Jt.next;var i=sn===null?Gt.memoizedState:sn.next;if(i!==null)sn=i,Jt=t;else{if(t===null)throw Error(n(310));Jt=t,t={memoizedState:Jt.memoizedState,baseState:Jt.baseState,baseQueue:Jt.baseQueue,queue:Jt.queue,next:null},sn===null?Gt.memoizedState=sn=t:sn=sn.next=t}return sn}function ba(t,i){return typeof i=="function"?i(t):i}function Oc(t){var i=Kn(),o=i.queue;if(o===null)throw Error(n(311));o.lastRenderedReducer=t;var c=Jt,f=c.baseQueue,x=o.pending;if(x!==null){if(f!==null){var M=f.next;f.next=x.next,x.next=M}c.baseQueue=f=x,o.pending=null}if(f!==null){x=f.next,c=c.baseState;var k=M=null,z=null,ae=x;do{var Se=ae.lane;if((Ur&Se)===Se)z!==null&&(z=z.next={lane:0,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null}),c=ae.hasEagerState?ae.eagerState:t(c,ae.action);else{var be={lane:Se,action:ae.action,hasEagerState:ae.hasEagerState,eagerState:ae.eagerState,next:null};z===null?(k=z=be,M=c):z=z.next=be,Gt.lanes|=Se,kr|=Se}ae=ae.next}while(ae!==null&&ae!==x);z===null?M=c:z.next=k,si(c,i.memoizedState)||(Nn=!0),i.memoizedState=c,i.baseState=M,i.baseQueue=z,o.lastRenderedState=c}if(t=o.interleaved,t!==null){f=t;do x=f.lane,Gt.lanes|=x,kr|=x,f=f.next;while(f!==t)}else f===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function Bc(t){var i=Kn(),o=i.queue;if(o===null)throw Error(n(311));o.lastRenderedReducer=t;var c=o.dispatch,f=o.pending,x=i.memoizedState;if(f!==null){o.pending=null;var M=f=f.next;do x=t(x,M.action),M=M.next;while(M!==f);si(x,i.memoizedState)||(Nn=!0),i.memoizedState=x,i.baseQueue===null&&(i.baseState=x),o.lastRenderedState=x}return[x,c]}function _h(){}function yh(t,i){var o=Gt,c=Kn(),f=i(),x=!si(c.memoizedState,f);if(x&&(c.memoizedState=f,Nn=!0),c=c.queue,zc(Mh.bind(null,o,c,t),[t]),c.getSnapshot!==i||x||sn!==null&&sn.memoizedState.tag&1){if(o.flags|=2048,wa(9,Eh.bind(null,o,c,f,i),void 0,null),an===null)throw Error(n(349));(Ur&30)!==0||Sh(o,i,f)}return f}function Sh(t,i,o){t.flags|=16384,t={getSnapshot:i,value:o},i=Gt.updateQueue,i===null?(i={lastEffect:null,stores:null},Gt.updateQueue=i,i.stores=[t]):(o=i.stores,o===null?i.stores=[t]:o.push(t))}function Eh(t,i,o,c){i.value=o,i.getSnapshot=c,bh(i)&&wh(t)}function Mh(t,i,o){return o(function(){bh(i)&&wh(t)})}function bh(t){var i=t.getSnapshot;t=t.value;try{var o=i();return!si(t,o)}catch{return!0}}function wh(t){var i=Fi(t,1);i!==null&&di(i,t,1,-1)}function Th(t){var i=Mi();return typeof t=="function"&&(t=t()),i.memoizedState=i.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:t},i.queue=t,t=t.dispatch=Zg.bind(null,Gt,t),[i.memoizedState,t]}function wa(t,i,o,c){return t={tag:t,create:i,destroy:o,deps:c,next:null},i=Gt.updateQueue,i===null?(i={lastEffect:null,stores:null},Gt.updateQueue=i,i.lastEffect=t.next=t):(o=i.lastEffect,o===null?i.lastEffect=t.next=t:(c=o.next,o.next=t,t.next=c,i.lastEffect=t)),t}function Ah(){return Kn().memoizedState}function Lo(t,i,o,c){var f=Mi();Gt.flags|=t,f.memoizedState=wa(1|i,o,void 0,c===void 0?null:c)}function Do(t,i,o,c){var f=Kn();c=c===void 0?null:c;var x=void 0;if(Jt!==null){var M=Jt.memoizedState;if(x=M.destroy,c!==null&&Uc(c,M.deps)){f.memoizedState=wa(i,o,x,c);return}}Gt.flags|=t,f.memoizedState=wa(1|i,o,x,c)}function Nh(t,i){return Lo(8390656,8,t,i)}function zc(t,i){return Do(2048,8,t,i)}function Ch(t,i){return Do(4,2,t,i)}function Rh(t,i){return Do(4,4,t,i)}function Ph(t,i){if(typeof i=="function")return t=t(),i(t),function(){i(null)};if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Lh(t,i,o){return o=o!=null?o.concat([t]):null,Do(4,4,Ph.bind(null,i,t),o)}function Vc(){}function Dh(t,i){var o=Kn();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Uc(i,c[1])?c[0]:(o.memoizedState=[t,i],t)}function Fh(t,i){var o=Kn();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Uc(i,c[1])?c[0]:(t=t(),o.memoizedState=[t,i],t)}function Ih(t,i,o){return(Ur&21)===0?(t.baseState&&(t.baseState=!1,Nn=!0),t.memoizedState=o):(si(o,i)||(o=Sn(),Gt.lanes|=o,kr|=o,t.baseState=!0),i)}function Yg(t,i){var o=Ft;Ft=o!==0&&4>o?o:4,t(!0);var c=Ic.transition;Ic.transition={};try{t(!1),i()}finally{Ft=o,Ic.transition=c}}function Uh(){return Kn().memoizedState}function Kg(t,i,o){var c=fr(t);if(o={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null},kh(t))jh(i,o);else if(o=ph(t,i,o,c),o!==null){var f=Mn();di(o,t,c,f),Oh(o,i,c)}}function Zg(t,i,o){var c=fr(t),f={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null};if(kh(t))jh(i,f);else{var x=t.alternate;if(t.lanes===0&&(x===null||x.lanes===0)&&(x=i.lastRenderedReducer,x!==null))try{var M=i.lastRenderedState,k=x(M,o);if(f.hasEagerState=!0,f.eagerState=k,si(k,M)){var z=i.interleaved;z===null?(f.next=f,Cc(i)):(f.next=z.next,z.next=f),i.interleaved=f;return}}catch{}finally{}o=ph(t,i,f,c),o!==null&&(f=Mn(),di(o,t,c,f),Oh(o,i,c))}}function kh(t){var i=t.alternate;return t===Gt||i!==null&&i===Gt}function jh(t,i){Ea=Po=!0;var o=t.pending;o===null?i.next=i:(i.next=o.next,o.next=i),t.pending=i}function Oh(t,i,o){if((o&4194240)!==0){var c=i.lanes;c&=t.pendingLanes,o|=c,i.lanes=o,Gl(t,o)}}var Fo={readContext:Yn,useCallback:xn,useContext:xn,useEffect:xn,useImperativeHandle:xn,useInsertionEffect:xn,useLayoutEffect:xn,useMemo:xn,useReducer:xn,useRef:xn,useState:xn,useDebugValue:xn,useDeferredValue:xn,useTransition:xn,useMutableSource:xn,useSyncExternalStore:xn,useId:xn,unstable_isNewReconciler:!1},Qg={readContext:Yn,useCallback:function(t,i){return Mi().memoizedState=[t,i===void 0?null:i],t},useContext:Yn,useEffect:Nh,useImperativeHandle:function(t,i,o){return o=o!=null?o.concat([t]):null,Lo(4194308,4,Ph.bind(null,i,t),o)},useLayoutEffect:function(t,i){return Lo(4194308,4,t,i)},useInsertionEffect:function(t,i){return Lo(4,2,t,i)},useMemo:function(t,i){var o=Mi();return i=i===void 0?null:i,t=t(),o.memoizedState=[t,i],t},useReducer:function(t,i,o){var c=Mi();return i=o!==void 0?o(i):i,c.memoizedState=c.baseState=i,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},c.queue=t,t=t.dispatch=Kg.bind(null,Gt,t),[c.memoizedState,t]},useRef:function(t){var i=Mi();return t={current:t},i.memoizedState=t},useState:Th,useDebugValue:Vc,useDeferredValue:function(t){return Mi().memoizedState=t},useTransition:function(){var t=Th(!1),i=t[0];return t=Yg.bind(null,t[1]),Mi().memoizedState=t,[i,t]},useMutableSource:function(){},useSyncExternalStore:function(t,i,o){var c=Gt,f=Mi();if(zt){if(o===void 0)throw Error(n(407));o=o()}else{if(o=i(),an===null)throw Error(n(349));(Ur&30)!==0||Sh(c,i,o)}f.memoizedState=o;var x={value:o,getSnapshot:i};return f.queue=x,Nh(Mh.bind(null,c,x,t),[t]),c.flags|=2048,wa(9,Eh.bind(null,c,x,o,i),void 0,null),o},useId:function(){var t=Mi(),i=an.identifierPrefix;if(zt){var o=Di,c=Li;o=(c&~(1<<32-ht(c)-1)).toString(32)+o,i=":"+i+"R"+o,o=Ma++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=$g++,i=":"+i+"r"+o.toString(32)+":";return t.memoizedState=i},unstable_isNewReconciler:!1},Jg={readContext:Yn,useCallback:Dh,useContext:Yn,useEffect:zc,useImperativeHandle:Lh,useInsertionEffect:Ch,useLayoutEffect:Rh,useMemo:Fh,useReducer:Oc,useRef:Ah,useState:function(){return Oc(ba)},useDebugValue:Vc,useDeferredValue:function(t){var i=Kn();return Ih(i,Jt.memoizedState,t)},useTransition:function(){var t=Oc(ba)[0],i=Kn().memoizedState;return[t,i]},useMutableSource:_h,useSyncExternalStore:yh,useId:Uh,unstable_isNewReconciler:!1},e0={readContext:Yn,useCallback:Dh,useContext:Yn,useEffect:zc,useImperativeHandle:Lh,useInsertionEffect:Ch,useLayoutEffect:Rh,useMemo:Fh,useReducer:Bc,useRef:Ah,useState:function(){return Bc(ba)},useDebugValue:Vc,useDeferredValue:function(t){var i=Kn();return Jt===null?i.memoizedState=t:Ih(i,Jt.memoizedState,t)},useTransition:function(){var t=Bc(ba)[0],i=Kn().memoizedState;return[t,i]},useMutableSource:_h,useSyncExternalStore:yh,useId:Uh,unstable_isNewReconciler:!1};function oi(t,i){if(t&&t.defaultProps){i=te({},i),t=t.defaultProps;for(var o in t)i[o]===void 0&&(i[o]=t[o]);return i}return i}function Hc(t,i,o,c){i=t.memoizedState,o=o(c,i),o=o==null?i:te({},i,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var Io={isMounted:function(t){return(t=t._reactInternals)?_i(t)===t:!1},enqueueSetState:function(t,i,o){t=t._reactInternals;var c=Mn(),f=fr(t),x=Ii(c,f);x.payload=i,o!=null&&(x.callback=o),i=lr(t,x,f),i!==null&&(di(i,t,f,c),Ao(i,t,f))},enqueueReplaceState:function(t,i,o){t=t._reactInternals;var c=Mn(),f=fr(t),x=Ii(c,f);x.tag=1,x.payload=i,o!=null&&(x.callback=o),i=lr(t,x,f),i!==null&&(di(i,t,f,c),Ao(i,t,f))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var o=Mn(),c=fr(t),f=Ii(o,c);f.tag=2,i!=null&&(f.callback=i),i=lr(t,f,c),i!==null&&(di(i,t,c,o),Ao(i,t,c))}};function Bh(t,i,o,c,f,x,M){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(c,x,M):i.prototype&&i.prototype.isPureReactComponent?!ua(o,c)||!ua(f,x):!0}function zh(t,i,o){var c=!1,f=sr,x=i.contextType;return typeof x=="object"&&x!==null?x=Yn(x):(f=An(i)?Pr:mn.current,c=i.contextTypes,x=(c=c!=null)?fs(t,f):sr),i=new i(o,x),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Io,t.stateNode=i,i._reactInternals=t,c&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=f,t.__reactInternalMemoizedMaskedChildContext=x),i}function Vh(t,i,o,c){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,c),i.state!==t&&Io.enqueueReplaceState(i,i.state,null)}function Gc(t,i,o,c){var f=t.stateNode;f.props=o,f.state=t.memoizedState,f.refs={},Rc(t);var x=i.contextType;typeof x=="object"&&x!==null?f.context=Yn(x):(x=An(i)?Pr:mn.current,f.context=fs(t,x)),f.state=t.memoizedState,x=i.getDerivedStateFromProps,typeof x=="function"&&(Hc(t,i,x,o),f.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&Io.enqueueReplaceState(f,f.state,null),No(t,o,f,c),f.state=t.memoizedState),typeof f.componentDidMount=="function"&&(t.flags|=4194308)}function ys(t,i){try{var o="",c=i;do o+=ge(c),c=c.return;while(c);var f=o}catch(x){f=`
Error generating stack: `+x.message+`
`+x.stack}return{value:t,source:i,stack:f,digest:null}}function Wc(t,i,o){return{value:t,source:null,stack:o??null,digest:i??null}}function Xc(t,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var t0=typeof WeakMap=="function"?WeakMap:Map;function Hh(t,i,o){o=Ii(-1,o),o.tag=3,o.payload={element:null};var c=i.value;return o.callback=function(){Vo||(Vo=!0,od=c),Xc(t,i)},o}function Gh(t,i,o){o=Ii(-1,o),o.tag=3;var c=t.type.getDerivedStateFromError;if(typeof c=="function"){var f=i.value;o.payload=function(){return c(f)},o.callback=function(){Xc(t,i)}}var x=t.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(o.callback=function(){Xc(t,i),typeof c!="function"&&(dr===null?dr=new Set([this]):dr.add(this));var M=i.stack;this.componentDidCatch(i.value,{componentStack:M!==null?M:""})}),o}function Wh(t,i,o){var c=t.pingCache;if(c===null){c=t.pingCache=new t0;var f=new Set;c.set(i,f)}else f=c.get(i),f===void 0&&(f=new Set,c.set(i,f));f.has(o)||(f.add(o),t=m0.bind(null,t,i,o),i.then(t,t))}function Xh(t){do{var i;if((i=t.tag===13)&&(i=t.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return t;t=t.return}while(t!==null);return null}function qh(t,i,o,c,f){return(t.mode&1)===0?(t===i?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=Ii(-1,1),i.tag=2,lr(o,i,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=f,t)}var n0=C.ReactCurrentOwner,Nn=!1;function En(t,i,o,c){i.child=t===null?hh(i,null,o,c):xs(i,t.child,o,c)}function $h(t,i,o,c,f){o=o.render;var x=i.ref;return vs(i,f),c=kc(t,i,o,c,x,f),o=jc(),t!==null&&!Nn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~f,Ui(t,i,f)):(zt&&o&&yc(i),i.flags|=1,En(t,i,c,f),i.child)}function Yh(t,i,o,c,f){if(t===null){var x=o.type;return typeof x=="function"&&!pd(x)&&x.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=x,Kh(t,i,x,c,f)):(t=$o(o.type,null,c,i,i.mode,f),t.ref=i.ref,t.return=i,i.child=t)}if(x=t.child,(t.lanes&f)===0){var M=x.memoizedProps;if(o=o.compare,o=o!==null?o:ua,o(M,c)&&t.ref===i.ref)return Ui(t,i,f)}return i.flags|=1,t=pr(x,c),t.ref=i.ref,t.return=i,i.child=t}function Kh(t,i,o,c,f){if(t!==null){var x=t.memoizedProps;if(ua(x,c)&&t.ref===i.ref)if(Nn=!1,i.pendingProps=c=x,(t.lanes&f)!==0)(t.flags&131072)!==0&&(Nn=!0);else return i.lanes=t.lanes,Ui(t,i,f)}return qc(t,i,o,c,f)}function Zh(t,i,o){var c=i.pendingProps,f=c.children,x=t!==null?t.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},kt(Es,Bn),Bn|=o;else{if((o&1073741824)===0)return t=x!==null?x.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:t,cachePool:null,transitions:null},i.updateQueue=null,kt(Es,Bn),Bn|=t,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=x!==null?x.baseLanes:o,kt(Es,Bn),Bn|=c}else x!==null?(c=x.baseLanes|o,i.memoizedState=null):c=o,kt(Es,Bn),Bn|=c;return En(t,i,f,o),i.child}function Qh(t,i){var o=i.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function qc(t,i,o,c,f){var x=An(o)?Pr:mn.current;return x=fs(i,x),vs(i,f),o=kc(t,i,o,c,x,f),c=jc(),t!==null&&!Nn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~f,Ui(t,i,f)):(zt&&c&&yc(i),i.flags|=1,En(t,i,o,f),i.child)}function Jh(t,i,o,c,f){if(An(o)){var x=!0;_o(i)}else x=!1;if(vs(i,f),i.stateNode===null)ko(t,i),zh(i,o,c),Gc(i,o,c,f),c=!0;else if(t===null){var M=i.stateNode,k=i.memoizedProps;M.props=k;var z=M.context,ae=o.contextType;typeof ae=="object"&&ae!==null?ae=Yn(ae):(ae=An(o)?Pr:mn.current,ae=fs(i,ae));var Se=o.getDerivedStateFromProps,be=typeof Se=="function"||typeof M.getSnapshotBeforeUpdate=="function";be||typeof M.UNSAFE_componentWillReceiveProps!="function"&&typeof M.componentWillReceiveProps!="function"||(k!==c||z!==ae)&&Vh(i,M,c,ae),or=!1;var ye=i.memoizedState;M.state=ye,No(i,c,M,f),z=i.memoizedState,k!==c||ye!==z||Tn.current||or?(typeof Se=="function"&&(Hc(i,o,Se,c),z=i.memoizedState),(k=or||Bh(i,o,k,c,ye,z,ae))?(be||typeof M.UNSAFE_componentWillMount!="function"&&typeof M.componentWillMount!="function"||(typeof M.componentWillMount=="function"&&M.componentWillMount(),typeof M.UNSAFE_componentWillMount=="function"&&M.UNSAFE_componentWillMount()),typeof M.componentDidMount=="function"&&(i.flags|=4194308)):(typeof M.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=z),M.props=c,M.state=z,M.context=ae,c=k):(typeof M.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{M=i.stateNode,mh(t,i),k=i.memoizedProps,ae=i.type===i.elementType?k:oi(i.type,k),M.props=ae,be=i.pendingProps,ye=M.context,z=o.contextType,typeof z=="object"&&z!==null?z=Yn(z):(z=An(o)?Pr:mn.current,z=fs(i,z));var Ue=o.getDerivedStateFromProps;(Se=typeof Ue=="function"||typeof M.getSnapshotBeforeUpdate=="function")||typeof M.UNSAFE_componentWillReceiveProps!="function"&&typeof M.componentWillReceiveProps!="function"||(k!==be||ye!==z)&&Vh(i,M,c,z),or=!1,ye=i.memoizedState,M.state=ye,No(i,c,M,f);var Be=i.memoizedState;k!==be||ye!==Be||Tn.current||or?(typeof Ue=="function"&&(Hc(i,o,Ue,c),Be=i.memoizedState),(ae=or||Bh(i,o,ae,c,ye,Be,z)||!1)?(Se||typeof M.UNSAFE_componentWillUpdate!="function"&&typeof M.componentWillUpdate!="function"||(typeof M.componentWillUpdate=="function"&&M.componentWillUpdate(c,Be,z),typeof M.UNSAFE_componentWillUpdate=="function"&&M.UNSAFE_componentWillUpdate(c,Be,z)),typeof M.componentDidUpdate=="function"&&(i.flags|=4),typeof M.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof M.componentDidUpdate!="function"||k===t.memoizedProps&&ye===t.memoizedState||(i.flags|=4),typeof M.getSnapshotBeforeUpdate!="function"||k===t.memoizedProps&&ye===t.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Be),M.props=c,M.state=Be,M.context=z,c=ae):(typeof M.componentDidUpdate!="function"||k===t.memoizedProps&&ye===t.memoizedState||(i.flags|=4),typeof M.getSnapshotBeforeUpdate!="function"||k===t.memoizedProps&&ye===t.memoizedState||(i.flags|=1024),c=!1)}return $c(t,i,o,c,x,f)}function $c(t,i,o,c,f,x){Qh(t,i);var M=(i.flags&128)!==0;if(!c&&!M)return f&&rh(i,o,!1),Ui(t,i,x);c=i.stateNode,n0.current=i;var k=M&&typeof o.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,t!==null&&M?(i.child=xs(i,t.child,null,x),i.child=xs(i,null,k,x)):En(t,i,k,x),i.memoizedState=c.state,f&&rh(i,o,!0),i.child}function ep(t){var i=t.stateNode;i.pendingContext?nh(t,i.pendingContext,i.pendingContext!==i.context):i.context&&nh(t,i.context,!1),Pc(t,i.containerInfo)}function tp(t,i,o,c,f){return ms(),bc(f),i.flags|=256,En(t,i,o,c),i.child}var Yc={dehydrated:null,treeContext:null,retryLane:0};function Kc(t){return{baseLanes:t,cachePool:null,transitions:null}}function np(t,i,o){var c=i.pendingProps,f=Ht.current,x=!1,M=(i.flags&128)!==0,k;if((k=M)||(k=t!==null&&t.memoizedState===null?!1:(f&2)!==0),k?(x=!0,i.flags&=-129):(t===null||t.memoizedState!==null)&&(f|=1),kt(Ht,f&1),t===null)return Mc(i),t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((i.mode&1)===0?i.lanes=1:t.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(M=c.children,t=c.fallback,x?(c=i.mode,x=i.child,M={mode:"hidden",children:M},(c&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=M):x=Yo(M,c,0,null),t=zr(t,c,o,null),x.return=i,t.return=i,x.sibling=t,i.child=x,i.child.memoizedState=Kc(o),i.memoizedState=Yc,t):Zc(i,M));if(f=t.memoizedState,f!==null&&(k=f.dehydrated,k!==null))return i0(t,i,M,c,k,f,o);if(x){x=c.fallback,M=i.mode,f=t.child,k=f.sibling;var z={mode:"hidden",children:c.children};return(M&1)===0&&i.child!==f?(c=i.child,c.childLanes=0,c.pendingProps=z,i.deletions=null):(c=pr(f,z),c.subtreeFlags=f.subtreeFlags&14680064),k!==null?x=pr(k,x):(x=zr(x,M,o,null),x.flags|=2),x.return=i,c.return=i,c.sibling=x,i.child=c,c=x,x=i.child,M=t.child.memoizedState,M=M===null?Kc(o):{baseLanes:M.baseLanes|o,cachePool:null,transitions:M.transitions},x.memoizedState=M,x.childLanes=t.childLanes&~o,i.memoizedState=Yc,c}return x=t.child,t=x.sibling,c=pr(x,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=o),c.return=i,c.sibling=null,t!==null&&(o=i.deletions,o===null?(i.deletions=[t],i.flags|=16):o.push(t)),i.child=c,i.memoizedState=null,c}function Zc(t,i){return i=Yo({mode:"visible",children:i},t.mode,0,null),i.return=t,t.child=i}function Uo(t,i,o,c){return c!==null&&bc(c),xs(i,t.child,null,o),t=Zc(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function i0(t,i,o,c,f,x,M){if(o)return i.flags&256?(i.flags&=-257,c=Wc(Error(n(422))),Uo(t,i,M,c)):i.memoizedState!==null?(i.child=t.child,i.flags|=128,null):(x=c.fallback,f=i.mode,c=Yo({mode:"visible",children:c.children},f,0,null),x=zr(x,f,M,null),x.flags|=2,c.return=i,x.return=i,c.sibling=x,i.child=c,(i.mode&1)!==0&&xs(i,t.child,null,M),i.child.memoizedState=Kc(M),i.memoizedState=Yc,x);if((i.mode&1)===0)return Uo(t,i,M,null);if(f.data==="$!"){if(c=f.nextSibling&&f.nextSibling.dataset,c)var k=c.dgst;return c=k,x=Error(n(419)),c=Wc(x,c,void 0),Uo(t,i,M,c)}if(k=(M&t.childLanes)!==0,Nn||k){if(c=an,c!==null){switch(M&-M){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(c.suspendedLanes|M))!==0?0:f,f!==0&&f!==x.retryLane&&(x.retryLane=f,Fi(t,f),di(c,t,f,-1))}return hd(),c=Wc(Error(n(421))),Uo(t,i,M,c)}return f.data==="$?"?(i.flags|=128,i.child=t.child,i=x0.bind(null,t),f._reactRetry=i,null):(t=x.treeContext,On=ir(f.nextSibling),jn=i,zt=!0,ai=null,t!==null&&(qn[$n++]=Li,qn[$n++]=Di,qn[$n++]=Lr,Li=t.id,Di=t.overflow,Lr=i),i=Zc(i,c.children),i.flags|=4096,i)}function ip(t,i,o){t.lanes|=i;var c=t.alternate;c!==null&&(c.lanes|=i),Nc(t.return,i,o)}function Qc(t,i,o,c,f){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:f}:(x.isBackwards=i,x.rendering=null,x.renderingStartTime=0,x.last=c,x.tail=o,x.tailMode=f)}function rp(t,i,o){var c=i.pendingProps,f=c.revealOrder,x=c.tail;if(En(t,i,c.children,o),c=Ht.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ip(t,o,i);else if(t.tag===19)ip(t,o,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}c&=1}if(kt(Ht,c),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(o=i.child,f=null;o!==null;)t=o.alternate,t!==null&&Co(t)===null&&(f=o),o=o.sibling;o=f,o===null?(f=i.child,i.child=null):(f=o.sibling,o.sibling=null),Qc(i,!1,f,o,x);break;case"backwards":for(o=null,f=i.child,i.child=null;f!==null;){if(t=f.alternate,t!==null&&Co(t)===null){i.child=f;break}t=f.sibling,f.sibling=o,o=f,f=t}Qc(i,!0,o,null,x);break;case"together":Qc(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function ko(t,i){(i.mode&1)===0&&t!==null&&(t.alternate=null,i.alternate=null,i.flags|=2)}function Ui(t,i,o){if(t!==null&&(i.dependencies=t.dependencies),kr|=i.lanes,(o&i.childLanes)===0)return null;if(t!==null&&i.child!==t.child)throw Error(n(153));if(i.child!==null){for(t=i.child,o=pr(t,t.pendingProps),i.child=o,o.return=i;t.sibling!==null;)t=t.sibling,o=o.sibling=pr(t,t.pendingProps),o.return=i;o.sibling=null}return i.child}function r0(t,i,o){switch(i.tag){case 3:ep(i),ms();break;case 5:vh(i);break;case 1:An(i.type)&&_o(i);break;case 4:Pc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,f=i.memoizedProps.value;kt(wo,c._currentValue),c._currentValue=f;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(kt(Ht,Ht.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?np(t,i,o):(kt(Ht,Ht.current&1),t=Ui(t,i,o),t!==null?t.sibling:null);kt(Ht,Ht.current&1);break;case 19:if(c=(o&i.childLanes)!==0,(t.flags&128)!==0){if(c)return rp(t,i,o);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),kt(Ht,Ht.current),c)break;return null;case 22:case 23:return i.lanes=0,Zh(t,i,o)}return Ui(t,i,o)}var sp,Jc,ap,op;sp=function(t,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Jc=function(){},ap=function(t,i,o,c){var f=t.memoizedProps;if(f!==c){t=i.stateNode,Ir(Ei.current);var x=null;switch(o){case"input":f=X(t,f),c=X(t,c),x=[];break;case"select":f=te({},f,{value:void 0}),c=te({},c,{value:void 0}),x=[];break;case"textarea":f=T(t,f),c=T(t,c),x=[];break;default:typeof f.onClick!="function"&&typeof c.onClick=="function"&&(t.onclick=xo)}ft(o,c);var M;o=null;for(ae in f)if(!c.hasOwnProperty(ae)&&f.hasOwnProperty(ae)&&f[ae]!=null)if(ae==="style"){var k=f[ae];for(M in k)k.hasOwnProperty(M)&&(o||(o={}),o[M]="")}else ae!=="dangerouslySetInnerHTML"&&ae!=="children"&&ae!=="suppressContentEditableWarning"&&ae!=="suppressHydrationWarning"&&ae!=="autoFocus"&&(l.hasOwnProperty(ae)?x||(x=[]):(x=x||[]).push(ae,null));for(ae in c){var z=c[ae];if(k=f!=null?f[ae]:void 0,c.hasOwnProperty(ae)&&z!==k&&(z!=null||k!=null))if(ae==="style")if(k){for(M in k)!k.hasOwnProperty(M)||z&&z.hasOwnProperty(M)||(o||(o={}),o[M]="");for(M in z)z.hasOwnProperty(M)&&k[M]!==z[M]&&(o||(o={}),o[M]=z[M])}else o||(x||(x=[]),x.push(ae,o)),o=z;else ae==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,k=k?k.__html:void 0,z!=null&&k!==z&&(x=x||[]).push(ae,z)):ae==="children"?typeof z!="string"&&typeof z!="number"||(x=x||[]).push(ae,""+z):ae!=="suppressContentEditableWarning"&&ae!=="suppressHydrationWarning"&&(l.hasOwnProperty(ae)?(z!=null&&ae==="onScroll"&&jt("scroll",t),x||k===z||(x=[])):(x=x||[]).push(ae,z))}o&&(x=x||[]).push("style",o);var ae=x;(i.updateQueue=ae)&&(i.flags|=4)}},op=function(t,i,o,c){o!==c&&(i.flags|=4)};function Ta(t,i){if(!zt)switch(t.tailMode){case"hidden":i=t.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:c.sibling=null}}function gn(t){var i=t.alternate!==null&&t.alternate.child===t.child,o=0,c=0;if(i)for(var f=t.child;f!==null;)o|=f.lanes|f.childLanes,c|=f.subtreeFlags&14680064,c|=f.flags&14680064,f.return=t,f=f.sibling;else for(f=t.child;f!==null;)o|=f.lanes|f.childLanes,c|=f.subtreeFlags,c|=f.flags,f.return=t,f=f.sibling;return t.subtreeFlags|=c,t.childLanes=o,i}function s0(t,i,o){var c=i.pendingProps;switch(Sc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gn(i),null;case 1:return An(i.type)&&vo(),gn(i),null;case 3:return c=i.stateNode,_s(),Ot(Tn),Ot(mn),Fc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(t===null||t.child===null)&&(Mo(i)?i.flags|=4:t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ai!==null&&(dd(ai),ai=null))),Jc(t,i),gn(i),null;case 5:Lc(i);var f=Ir(Sa.current);if(o=i.type,t!==null&&i.stateNode!=null)ap(t,i,o,c,f),t.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(n(166));return gn(i),null}if(t=Ir(Ei.current),Mo(i)){c=i.stateNode,o=i.type;var x=i.memoizedProps;switch(c[Si]=i,c[xa]=x,t=(i.mode&1)!==0,o){case"dialog":jt("cancel",c),jt("close",c);break;case"iframe":case"object":case"embed":jt("load",c);break;case"video":case"audio":for(f=0;f<ha.length;f++)jt(ha[f],c);break;case"source":jt("error",c);break;case"img":case"image":case"link":jt("error",c),jt("load",c);break;case"details":jt("toggle",c);break;case"input":$t(c,x),jt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!x.multiple},jt("invalid",c);break;case"textarea":R(c,x),jt("invalid",c)}ft(o,x),f=null;for(var M in x)if(x.hasOwnProperty(M)){var k=x[M];M==="children"?typeof k=="string"?c.textContent!==k&&(x.suppressHydrationWarning!==!0&&mo(c.textContent,k,t),f=["children",k]):typeof k=="number"&&c.textContent!==""+k&&(x.suppressHydrationWarning!==!0&&mo(c.textContent,k,t),f=["children",""+k]):l.hasOwnProperty(M)&&k!=null&&M==="onScroll"&&jt("scroll",c)}switch(o){case"input":Tt(c),Ze(c,x,!0);break;case"textarea":Tt(c),xe(c);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(c.onclick=xo)}c=f,i.updateQueue=c,c!==null&&(i.flags|=4)}else{M=f.nodeType===9?f:f.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=me(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=M.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof c.is=="string"?t=M.createElement(o,{is:c.is}):(t=M.createElement(o),o==="select"&&(M=t,c.multiple?M.multiple=!0:c.size&&(M.size=c.size))):t=M.createElementNS(t,o),t[Si]=i,t[xa]=c,sp(t,i,!1,!1),i.stateNode=t;e:{switch(M=nt(o,c),o){case"dialog":jt("cancel",t),jt("close",t),f=c;break;case"iframe":case"object":case"embed":jt("load",t),f=c;break;case"video":case"audio":for(f=0;f<ha.length;f++)jt(ha[f],t);f=c;break;case"source":jt("error",t),f=c;break;case"img":case"image":case"link":jt("error",t),jt("load",t),f=c;break;case"details":jt("toggle",t),f=c;break;case"input":$t(t,c),f=X(t,c),jt("invalid",t);break;case"option":f=c;break;case"select":t._wrapperState={wasMultiple:!!c.multiple},f=te({},c,{value:void 0}),jt("invalid",t);break;case"textarea":R(t,c),f=T(t,c),jt("invalid",t);break;default:f=c}ft(o,f),k=f;for(x in k)if(k.hasOwnProperty(x)){var z=k[x];x==="style"?tt(t,z):x==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,z!=null&&Ie(t,z)):x==="children"?typeof z=="string"?(o!=="textarea"||z!=="")&&at(t,z):typeof z=="number"&&at(t,""+z):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(l.hasOwnProperty(x)?z!=null&&x==="onScroll"&&jt("scroll",t):z!=null&&D(t,x,z,M))}switch(o){case"input":Tt(t),Ze(t,c,!1);break;case"textarea":Tt(t),xe(t);break;case"option":c.value!=null&&t.setAttribute("value",""+Pe(c.value));break;case"select":t.multiple=!!c.multiple,x=c.value,x!=null?L(t,!!c.multiple,x,!1):c.defaultValue!=null&&L(t,!!c.multiple,c.defaultValue,!0);break;default:typeof f.onClick=="function"&&(t.onclick=xo)}switch(o){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return gn(i),null;case 6:if(t&&i.stateNode!=null)op(t,i,t.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(n(166));if(o=Ir(Sa.current),Ir(Ei.current),Mo(i)){if(c=i.stateNode,o=i.memoizedProps,c[Si]=i,(x=c.nodeValue!==o)&&(t=jn,t!==null))switch(t.tag){case 3:mo(c.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&mo(c.nodeValue,o,(t.mode&1)!==0)}x&&(i.flags|=4)}else c=(o.nodeType===9?o:o.ownerDocument).createTextNode(c),c[Si]=i,i.stateNode=c}return gn(i),null;case 13:if(Ot(Ht),c=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(zt&&On!==null&&(i.mode&1)!==0&&(i.flags&128)===0)dh(),ms(),i.flags|=98560,x=!1;else if(x=Mo(i),c!==null&&c.dehydrated!==null){if(t===null){if(!x)throw Error(n(318));if(x=i.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(n(317));x[Si]=i}else ms(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;gn(i),x=!1}else ai!==null&&(dd(ai),ai=null),x=!0;if(!x)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(c=c!==null,c!==(t!==null&&t.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(t===null||(Ht.current&1)!==0?en===0&&(en=3):hd())),i.updateQueue!==null&&(i.flags|=4),gn(i),null);case 4:return _s(),Jc(t,i),t===null&&pa(i.stateNode.containerInfo),gn(i),null;case 10:return Ac(i.type._context),gn(i),null;case 17:return An(i.type)&&vo(),gn(i),null;case 19:if(Ot(Ht),x=i.memoizedState,x===null)return gn(i),null;if(c=(i.flags&128)!==0,M=x.rendering,M===null)if(c)Ta(x,!1);else{if(en!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(M=Co(t),M!==null){for(i.flags|=128,Ta(x,!1),c=M.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=o,o=i.child;o!==null;)x=o,t=c,x.flags&=14680066,M=x.alternate,M===null?(x.childLanes=0,x.lanes=t,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=M.childLanes,x.lanes=M.lanes,x.child=M.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=M.memoizedProps,x.memoizedState=M.memoizedState,x.updateQueue=M.updateQueue,x.type=M.type,t=M.dependencies,x.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return kt(Ht,Ht.current&1|2),i.child}t=t.sibling}x.tail!==null&&Te()>Ms&&(i.flags|=128,c=!0,Ta(x,!1),i.lanes=4194304)}else{if(!c)if(t=Co(M),t!==null){if(i.flags|=128,c=!0,o=t.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),Ta(x,!0),x.tail===null&&x.tailMode==="hidden"&&!M.alternate&&!zt)return gn(i),null}else 2*Te()-x.renderingStartTime>Ms&&o!==1073741824&&(i.flags|=128,c=!0,Ta(x,!1),i.lanes=4194304);x.isBackwards?(M.sibling=i.child,i.child=M):(o=x.last,o!==null?o.sibling=M:i.child=M,x.last=M)}return x.tail!==null?(i=x.tail,x.rendering=i,x.tail=i.sibling,x.renderingStartTime=Te(),i.sibling=null,o=Ht.current,kt(Ht,c?o&1|2:o&1),i):(gn(i),null);case 22:case 23:return fd(),c=i.memoizedState!==null,t!==null&&t.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Bn&1073741824)!==0&&(gn(i),i.subtreeFlags&6&&(i.flags|=8192)):gn(i),null;case 24:return null;case 25:return null}throw Error(n(156,i.tag))}function a0(t,i){switch(Sc(i),i.tag){case 1:return An(i.type)&&vo(),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return _s(),Ot(Tn),Ot(mn),Fc(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 5:return Lc(i),null;case 13:if(Ot(Ht),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(n(340));ms()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return Ot(Ht),null;case 4:return _s(),null;case 10:return Ac(i.type._context),null;case 22:case 23:return fd(),null;case 24:return null;default:return null}}var jo=!1,vn=!1,o0=typeof WeakSet=="function"?WeakSet:Set,Oe=null;function Ss(t,i){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(c){Xt(t,i,c)}else o.current=null}function ed(t,i,o){try{o()}catch(c){Xt(t,i,c)}}var lp=!1;function l0(t,i){if(fc=io,t=Bf(),rc(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var f=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{o.nodeType,x.nodeType}catch{o=null;break e}var M=0,k=-1,z=-1,ae=0,Se=0,be=t,ye=null;t:for(;;){for(var Ue;be!==o||f!==0&&be.nodeType!==3||(k=M+f),be!==x||c!==0&&be.nodeType!==3||(z=M+c),be.nodeType===3&&(M+=be.nodeValue.length),(Ue=be.firstChild)!==null;)ye=be,be=Ue;for(;;){if(be===t)break t;if(ye===o&&++ae===f&&(k=M),ye===x&&++Se===c&&(z=M),(Ue=be.nextSibling)!==null)break;be=ye,ye=be.parentNode}be=Ue}o=k===-1||z===-1?null:{start:k,end:z}}else o=null}o=o||{start:0,end:0}}else o=null;for(hc={focusedElem:t,selectionRange:o},io=!1,Oe=i;Oe!==null;)if(i=Oe,t=i.child,(i.subtreeFlags&1028)!==0&&t!==null)t.return=i,Oe=t;else for(;Oe!==null;){i=Oe;try{var Be=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Be!==null){var He=Be.memoizedProps,Yt=Be.memoizedState,Z=i.stateNode,H=Z.getSnapshotBeforeUpdate(i.elementType===i.type?He:oi(i.type,He),Yt);Z.__reactInternalSnapshotBeforeUpdate=H}break;case 3:var J=i.stateNode.containerInfo;J.nodeType===1?J.textContent="":J.nodeType===9&&J.documentElement&&J.removeChild(J.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(Ne){Xt(i,i.return,Ne)}if(t=i.sibling,t!==null){t.return=i.return,Oe=t;break}Oe=i.return}return Be=lp,lp=!1,Be}function Aa(t,i,o){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var f=c=c.next;do{if((f.tag&t)===t){var x=f.destroy;f.destroy=void 0,x!==void 0&&ed(i,o,x)}f=f.next}while(f!==c)}}function Oo(t,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&t)===t){var c=o.create;o.destroy=c()}o=o.next}while(o!==i)}}function td(t){var i=t.ref;if(i!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof i=="function"?i(t):i.current=t}}function cp(t){var i=t.alternate;i!==null&&(t.alternate=null,cp(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&(delete i[Si],delete i[xa],delete i[gc],delete i[Gg],delete i[Wg])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function dp(t){return t.tag===5||t.tag===3||t.tag===4}function up(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||dp(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function nd(t,i,o){var c=t.tag;if(c===5||c===6)t=t.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(t,i):o.insertBefore(t,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(t,o)):(i=o,i.appendChild(t)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=xo));else if(c!==4&&(t=t.child,t!==null))for(nd(t,i,o),t=t.sibling;t!==null;)nd(t,i,o),t=t.sibling}function id(t,i,o){var c=t.tag;if(c===5||c===6)t=t.stateNode,i?o.insertBefore(t,i):o.appendChild(t);else if(c!==4&&(t=t.child,t!==null))for(id(t,i,o),t=t.sibling;t!==null;)id(t,i,o),t=t.sibling}var cn=null,li=!1;function cr(t,i,o){for(o=o.child;o!==null;)fp(t,i,o),o=o.sibling}function fp(t,i,o){if(_t&&typeof _t.onCommitFiberUnmount=="function")try{_t.onCommitFiberUnmount(Rt,o)}catch{}switch(o.tag){case 5:vn||Ss(o,i);case 6:var c=cn,f=li;cn=null,cr(t,i,o),cn=c,li=f,cn!==null&&(li?(t=cn,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):cn.removeChild(o.stateNode));break;case 18:cn!==null&&(li?(t=cn,o=o.stateNode,t.nodeType===8?xc(t.parentNode,o):t.nodeType===1&&xc(t,o),sa(t)):xc(cn,o.stateNode));break;case 4:c=cn,f=li,cn=o.stateNode.containerInfo,li=!0,cr(t,i,o),cn=c,li=f;break;case 0:case 11:case 14:case 15:if(!vn&&(c=o.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){f=c=c.next;do{var x=f,M=x.destroy;x=x.tag,M!==void 0&&((x&2)!==0||(x&4)!==0)&&ed(o,i,M),f=f.next}while(f!==c)}cr(t,i,o);break;case 1:if(!vn&&(Ss(o,i),c=o.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=o.memoizedProps,c.state=o.memoizedState,c.componentWillUnmount()}catch(k){Xt(o,i,k)}cr(t,i,o);break;case 21:cr(t,i,o);break;case 22:o.mode&1?(vn=(c=vn)||o.memoizedState!==null,cr(t,i,o),vn=c):cr(t,i,o);break;default:cr(t,i,o)}}function hp(t){var i=t.updateQueue;if(i!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new o0),i.forEach(function(c){var f=g0.bind(null,t,c);o.has(c)||(o.add(c),c.then(f,f))})}}function ci(t,i){var o=i.deletions;if(o!==null)for(var c=0;c<o.length;c++){var f=o[c];try{var x=t,M=i,k=M;e:for(;k!==null;){switch(k.tag){case 5:cn=k.stateNode,li=!1;break e;case 3:cn=k.stateNode.containerInfo,li=!0;break e;case 4:cn=k.stateNode.containerInfo,li=!0;break e}k=k.return}if(cn===null)throw Error(n(160));fp(x,M,f),cn=null,li=!1;var z=f.alternate;z!==null&&(z.return=null),f.return=null}catch(ae){Xt(f,i,ae)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)pp(i,t),i=i.sibling}function pp(t,i){var o=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ci(i,t),bi(t),c&4){try{Aa(3,t,t.return),Oo(3,t)}catch(He){Xt(t,t.return,He)}try{Aa(5,t,t.return)}catch(He){Xt(t,t.return,He)}}break;case 1:ci(i,t),bi(t),c&512&&o!==null&&Ss(o,o.return);break;case 5:if(ci(i,t),bi(t),c&512&&o!==null&&Ss(o,o.return),t.flags&32){var f=t.stateNode;try{at(f,"")}catch(He){Xt(t,t.return,He)}}if(c&4&&(f=t.stateNode,f!=null)){var x=t.memoizedProps,M=o!==null?o.memoizedProps:x,k=t.type,z=t.updateQueue;if(t.updateQueue=null,z!==null)try{k==="input"&&x.type==="radio"&&x.name!=null&&ct(f,x),nt(k,M);var ae=nt(k,x);for(M=0;M<z.length;M+=2){var Se=z[M],be=z[M+1];Se==="style"?tt(f,be):Se==="dangerouslySetInnerHTML"?Ie(f,be):Se==="children"?at(f,be):D(f,Se,be,ae)}switch(k){case"input":lt(f,x);break;case"textarea":ue(f,x);break;case"select":var ye=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!x.multiple;var Ue=x.value;Ue!=null?L(f,!!x.multiple,Ue,!1):ye!==!!x.multiple&&(x.defaultValue!=null?L(f,!!x.multiple,x.defaultValue,!0):L(f,!!x.multiple,x.multiple?[]:"",!1))}f[xa]=x}catch(He){Xt(t,t.return,He)}}break;case 6:if(ci(i,t),bi(t),c&4){if(t.stateNode===null)throw Error(n(162));f=t.stateNode,x=t.memoizedProps;try{f.nodeValue=x}catch(He){Xt(t,t.return,He)}}break;case 3:if(ci(i,t),bi(t),c&4&&o!==null&&o.memoizedState.isDehydrated)try{sa(i.containerInfo)}catch(He){Xt(t,t.return,He)}break;case 4:ci(i,t),bi(t);break;case 13:ci(i,t),bi(t),f=t.child,f.flags&8192&&(x=f.memoizedState!==null,f.stateNode.isHidden=x,!x||f.alternate!==null&&f.alternate.memoizedState!==null||(ad=Te())),c&4&&hp(t);break;case 22:if(Se=o!==null&&o.memoizedState!==null,t.mode&1?(vn=(ae=vn)||Se,ci(i,t),vn=ae):ci(i,t),bi(t),c&8192){if(ae=t.memoizedState!==null,(t.stateNode.isHidden=ae)&&!Se&&(t.mode&1)!==0)for(Oe=t,Se=t.child;Se!==null;){for(be=Oe=Se;Oe!==null;){switch(ye=Oe,Ue=ye.child,ye.tag){case 0:case 11:case 14:case 15:Aa(4,ye,ye.return);break;case 1:Ss(ye,ye.return);var Be=ye.stateNode;if(typeof Be.componentWillUnmount=="function"){c=ye,o=ye.return;try{i=c,Be.props=i.memoizedProps,Be.state=i.memoizedState,Be.componentWillUnmount()}catch(He){Xt(c,o,He)}}break;case 5:Ss(ye,ye.return);break;case 22:if(ye.memoizedState!==null){gp(be);continue}}Ue!==null?(Ue.return=ye,Oe=Ue):gp(be)}Se=Se.sibling}e:for(Se=null,be=t;;){if(be.tag===5){if(Se===null){Se=be;try{f=be.stateNode,ae?(x=f.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(k=be.stateNode,z=be.memoizedProps.style,M=z!=null&&z.hasOwnProperty("display")?z.display:null,k.style.display=Qe("display",M))}catch(He){Xt(t,t.return,He)}}}else if(be.tag===6){if(Se===null)try{be.stateNode.nodeValue=ae?"":be.memoizedProps}catch(He){Xt(t,t.return,He)}}else if((be.tag!==22&&be.tag!==23||be.memoizedState===null||be===t)&&be.child!==null){be.child.return=be,be=be.child;continue}if(be===t)break e;for(;be.sibling===null;){if(be.return===null||be.return===t)break e;Se===be&&(Se=null),be=be.return}Se===be&&(Se=null),be.sibling.return=be.return,be=be.sibling}}break;case 19:ci(i,t),bi(t),c&4&&hp(t);break;case 21:break;default:ci(i,t),bi(t)}}function bi(t){var i=t.flags;if(i&2){try{e:{for(var o=t.return;o!==null;){if(dp(o)){var c=o;break e}o=o.return}throw Error(n(160))}switch(c.tag){case 5:var f=c.stateNode;c.flags&32&&(at(f,""),c.flags&=-33);var x=up(t);id(t,x,f);break;case 3:case 4:var M=c.stateNode.containerInfo,k=up(t);nd(t,k,M);break;default:throw Error(n(161))}}catch(z){Xt(t,t.return,z)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function c0(t,i,o){Oe=t,mp(t)}function mp(t,i,o){for(var c=(t.mode&1)!==0;Oe!==null;){var f=Oe,x=f.child;if(f.tag===22&&c){var M=f.memoizedState!==null||jo;if(!M){var k=f.alternate,z=k!==null&&k.memoizedState!==null||vn;k=jo;var ae=vn;if(jo=M,(vn=z)&&!ae)for(Oe=f;Oe!==null;)M=Oe,z=M.child,M.tag===22&&M.memoizedState!==null?vp(f):z!==null?(z.return=M,Oe=z):vp(f);for(;x!==null;)Oe=x,mp(x),x=x.sibling;Oe=f,jo=k,vn=ae}xp(t)}else(f.subtreeFlags&8772)!==0&&x!==null?(x.return=f,Oe=x):xp(t)}}function xp(t){for(;Oe!==null;){var i=Oe;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:vn||Oo(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!vn)if(o===null)c.componentDidMount();else{var f=i.elementType===i.type?o.memoizedProps:oi(i.type,o.memoizedProps);c.componentDidUpdate(f,o.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var x=i.updateQueue;x!==null&&gh(i,x,c);break;case 3:var M=i.updateQueue;if(M!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}gh(i,M,o)}break;case 5:var k=i.stateNode;if(o===null&&i.flags&4){o=k;var z=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":z.autoFocus&&o.focus();break;case"img":z.src&&(o.src=z.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ae=i.alternate;if(ae!==null){var Se=ae.memoizedState;if(Se!==null){var be=Se.dehydrated;be!==null&&sa(be)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}vn||i.flags&512&&td(i)}catch(ye){Xt(i,i.return,ye)}}if(i===t){Oe=null;break}if(o=i.sibling,o!==null){o.return=i.return,Oe=o;break}Oe=i.return}}function gp(t){for(;Oe!==null;){var i=Oe;if(i===t){Oe=null;break}var o=i.sibling;if(o!==null){o.return=i.return,Oe=o;break}Oe=i.return}}function vp(t){for(;Oe!==null;){var i=Oe;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{Oo(4,i)}catch(z){Xt(i,o,z)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var f=i.return;try{c.componentDidMount()}catch(z){Xt(i,f,z)}}var x=i.return;try{td(i)}catch(z){Xt(i,x,z)}break;case 5:var M=i.return;try{td(i)}catch(z){Xt(i,M,z)}}}catch(z){Xt(i,i.return,z)}if(i===t){Oe=null;break}var k=i.sibling;if(k!==null){k.return=i.return,Oe=k;break}Oe=i.return}}var d0=Math.ceil,Bo=C.ReactCurrentDispatcher,rd=C.ReactCurrentOwner,Zn=C.ReactCurrentBatchConfig,bt=0,an=null,Kt=null,dn=0,Bn=0,Es=rr(0),en=0,Na=null,kr=0,zo=0,sd=0,Ca=null,Cn=null,ad=0,Ms=1/0,ki=null,Vo=!1,od=null,dr=null,Ho=!1,ur=null,Go=0,Ra=0,ld=null,Wo=-1,Xo=0;function Mn(){return(bt&6)!==0?Te():Wo!==-1?Wo:Wo=Te()}function fr(t){return(t.mode&1)===0?1:(bt&2)!==0&&dn!==0?dn&-dn:qg.transition!==null?(Xo===0&&(Xo=Sn()),Xo):(t=Ft,t!==0||(t=window.event,t=t===void 0?16:yf(t.type)),t)}function di(t,i,o,c){if(50<Ra)throw Ra=0,ld=null,Error(n(185));wn(t,o,c),((bt&2)===0||t!==an)&&(t===an&&((bt&2)===0&&(zo|=o),en===4&&hr(t,dn)),Rn(t,c),o===1&&bt===0&&(i.mode&1)===0&&(Ms=Te()+500,yo&&ar()))}function Rn(t,i){var o=t.callbackNode;Wn(t,i);var c=yi(t,t===an?dn:0);if(c===0)o!==null&&le(o),t.callbackNode=null,t.callbackPriority=0;else if(i=c&-c,t.callbackPriority!==i){if(o!=null&&le(o),i===1)t.tag===0?Xg(yp.bind(null,t)):sh(yp.bind(null,t)),Vg(function(){(bt&6)===0&&ar()}),o=null;else{switch(ff(c)){case 1:o=Ve;break;case 4:o=rt;break;case 16:o=ot;break;case 536870912:o=yt;break;default:o=ot}o=Np(o,_p.bind(null,t))}t.callbackPriority=i,t.callbackNode=o}}function _p(t,i){if(Wo=-1,Xo=0,(bt&6)!==0)throw Error(n(327));var o=t.callbackNode;if(bs()&&t.callbackNode!==o)return null;var c=yi(t,t===an?dn:0);if(c===0)return null;if((c&30)!==0||(c&t.expiredLanes)!==0||i)i=qo(t,c);else{i=c;var f=bt;bt|=2;var x=Ep();(an!==t||dn!==i)&&(ki=null,Ms=Te()+500,Or(t,i));do try{h0();break}catch(k){Sp(t,k)}while(!0);Tc(),Bo.current=x,bt=f,Kt!==null?i=0:(an=null,dn=0,i=en)}if(i!==0){if(i===2&&(f=Ci(t),f!==0&&(c=f,i=cd(t,f))),i===1)throw o=Na,Or(t,0),hr(t,c),Rn(t,Te()),o;if(i===6)hr(t,c);else{if(f=t.current.alternate,(c&30)===0&&!u0(f)&&(i=qo(t,c),i===2&&(x=Ci(t),x!==0&&(c=x,i=cd(t,x))),i===1))throw o=Na,Or(t,0),hr(t,c),Rn(t,Te()),o;switch(t.finishedWork=f,t.finishedLanes=c,i){case 0:case 1:throw Error(n(345));case 2:Br(t,Cn,ki);break;case 3:if(hr(t,c),(c&130023424)===c&&(i=ad+500-Te(),10<i)){if(yi(t,0)!==0)break;if(f=t.suspendedLanes,(f&c)!==c){Mn(),t.pingedLanes|=t.suspendedLanes&f;break}t.timeoutHandle=mc(Br.bind(null,t,Cn,ki),i);break}Br(t,Cn,ki);break;case 4:if(hr(t,c),(c&4194240)===c)break;for(i=t.eventTimes,f=-1;0<c;){var M=31-ht(c);x=1<<M,M=i[M],M>f&&(f=M),c&=~x}if(c=f,c=Te()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*d0(c/1960))-c,10<c){t.timeoutHandle=mc(Br.bind(null,t,Cn,ki),c);break}Br(t,Cn,ki);break;case 5:Br(t,Cn,ki);break;default:throw Error(n(329))}}}return Rn(t,Te()),t.callbackNode===o?_p.bind(null,t):null}function cd(t,i){var o=Ca;return t.current.memoizedState.isDehydrated&&(Or(t,i).flags|=256),t=qo(t,i),t!==2&&(i=Cn,Cn=o,i!==null&&dd(i)),t}function dd(t){Cn===null?Cn=t:Cn.push.apply(Cn,t)}function u0(t){for(var i=t;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var c=0;c<o.length;c++){var f=o[c],x=f.getSnapshot;f=f.value;try{if(!si(x(),f))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function hr(t,i){for(i&=~sd,i&=~zo,t.suspendedLanes|=i,t.pingedLanes&=~i,t=t.expirationTimes;0<i;){var o=31-ht(i),c=1<<o;t[o]=-1,i&=~c}}function yp(t){if((bt&6)!==0)throw Error(n(327));bs();var i=yi(t,0);if((i&1)===0)return Rn(t,Te()),null;var o=qo(t,i);if(t.tag!==0&&o===2){var c=Ci(t);c!==0&&(i=c,o=cd(t,c))}if(o===1)throw o=Na,Or(t,0),hr(t,i),Rn(t,Te()),o;if(o===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=i,Br(t,Cn,ki),Rn(t,Te()),null}function ud(t,i){var o=bt;bt|=1;try{return t(i)}finally{bt=o,bt===0&&(Ms=Te()+500,yo&&ar())}}function jr(t){ur!==null&&ur.tag===0&&(bt&6)===0&&bs();var i=bt;bt|=1;var o=Zn.transition,c=Ft;try{if(Zn.transition=null,Ft=1,t)return t()}finally{Ft=c,Zn.transition=o,bt=i,(bt&6)===0&&ar()}}function fd(){Bn=Es.current,Ot(Es)}function Or(t,i){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,zg(o)),Kt!==null)for(o=Kt.return;o!==null;){var c=o;switch(Sc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&vo();break;case 3:_s(),Ot(Tn),Ot(mn),Fc();break;case 5:Lc(c);break;case 4:_s();break;case 13:Ot(Ht);break;case 19:Ot(Ht);break;case 10:Ac(c.type._context);break;case 22:case 23:fd()}o=o.return}if(an=t,Kt=t=pr(t.current,null),dn=Bn=i,en=0,Na=null,sd=zo=kr=0,Cn=Ca=null,Fr!==null){for(i=0;i<Fr.length;i++)if(o=Fr[i],c=o.interleaved,c!==null){o.interleaved=null;var f=c.next,x=o.pending;if(x!==null){var M=x.next;x.next=f,c.next=M}o.pending=c}Fr=null}return t}function Sp(t,i){do{var o=Kt;try{if(Tc(),Ro.current=Fo,Po){for(var c=Gt.memoizedState;c!==null;){var f=c.queue;f!==null&&(f.pending=null),c=c.next}Po=!1}if(Ur=0,sn=Jt=Gt=null,Ea=!1,Ma=0,rd.current=null,o===null||o.return===null){en=1,Na=i,Kt=null;break}e:{var x=t,M=o.return,k=o,z=i;if(i=dn,k.flags|=32768,z!==null&&typeof z=="object"&&typeof z.then=="function"){var ae=z,Se=k,be=Se.tag;if((Se.mode&1)===0&&(be===0||be===11||be===15)){var ye=Se.alternate;ye?(Se.updateQueue=ye.updateQueue,Se.memoizedState=ye.memoizedState,Se.lanes=ye.lanes):(Se.updateQueue=null,Se.memoizedState=null)}var Ue=Xh(M);if(Ue!==null){Ue.flags&=-257,qh(Ue,M,k,x,i),Ue.mode&1&&Wh(x,ae,i),i=Ue,z=ae;var Be=i.updateQueue;if(Be===null){var He=new Set;He.add(z),i.updateQueue=He}else Be.add(z);break e}else{if((i&1)===0){Wh(x,ae,i),hd();break e}z=Error(n(426))}}else if(zt&&k.mode&1){var Yt=Xh(M);if(Yt!==null){(Yt.flags&65536)===0&&(Yt.flags|=256),qh(Yt,M,k,x,i),bc(ys(z,k));break e}}x=z=ys(z,k),en!==4&&(en=2),Ca===null?Ca=[x]:Ca.push(x),x=M;do{switch(x.tag){case 3:x.flags|=65536,i&=-i,x.lanes|=i;var Z=Hh(x,z,i);xh(x,Z);break e;case 1:k=z;var H=x.type,J=x.stateNode;if((x.flags&128)===0&&(typeof H.getDerivedStateFromError=="function"||J!==null&&typeof J.componentDidCatch=="function"&&(dr===null||!dr.has(J)))){x.flags|=65536,i&=-i,x.lanes|=i;var Ne=Gh(x,k,i);xh(x,Ne);break e}}x=x.return}while(x!==null)}bp(o)}catch($e){i=$e,Kt===o&&o!==null&&(Kt=o=o.return);continue}break}while(!0)}function Ep(){var t=Bo.current;return Bo.current=Fo,t===null?Fo:t}function hd(){(en===0||en===3||en===2)&&(en=4),an===null||(kr&268435455)===0&&(zo&268435455)===0||hr(an,dn)}function qo(t,i){var o=bt;bt|=2;var c=Ep();(an!==t||dn!==i)&&(ki=null,Or(t,i));do try{f0();break}catch(f){Sp(t,f)}while(!0);if(Tc(),bt=o,Bo.current=c,Kt!==null)throw Error(n(261));return an=null,dn=0,en}function f0(){for(;Kt!==null;)Mp(Kt)}function h0(){for(;Kt!==null&&!$();)Mp(Kt)}function Mp(t){var i=Ap(t.alternate,t,Bn);t.memoizedProps=t.pendingProps,i===null?bp(t):Kt=i,rd.current=null}function bp(t){var i=t;do{var o=i.alternate;if(t=i.return,(i.flags&32768)===0){if(o=s0(o,i,Bn),o!==null){Kt=o;return}}else{if(o=a0(o,i),o!==null){o.flags&=32767,Kt=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{en=6,Kt=null;return}}if(i=i.sibling,i!==null){Kt=i;return}Kt=i=t}while(i!==null);en===0&&(en=5)}function Br(t,i,o){var c=Ft,f=Zn.transition;try{Zn.transition=null,Ft=1,p0(t,i,o,c)}finally{Zn.transition=f,Ft=c}return null}function p0(t,i,o,c){do bs();while(ur!==null);if((bt&6)!==0)throw Error(n(327));o=t.finishedWork;var f=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var x=o.lanes|o.childLanes;if(eo(t,x),t===an&&(Kt=an=null,dn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Ho||(Ho=!0,Np(ot,function(){return bs(),null})),x=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||x){x=Zn.transition,Zn.transition=null;var M=Ft;Ft=1;var k=bt;bt|=4,rd.current=null,l0(t,o),pp(o,t),Fg(hc),io=!!fc,hc=fc=null,t.current=o,c0(o),Ce(),bt=k,Ft=M,Zn.transition=x}else t.current=o;if(Ho&&(Ho=!1,ur=t,Go=f),x=t.pendingLanes,x===0&&(dr=null),hn(o.stateNode),Rn(t,Te()),i!==null)for(c=t.onRecoverableError,o=0;o<i.length;o++)f=i[o],c(f.value,{componentStack:f.stack,digest:f.digest});if(Vo)throw Vo=!1,t=od,od=null,t;return(Go&1)!==0&&t.tag!==0&&bs(),x=t.pendingLanes,(x&1)!==0?t===ld?Ra++:(Ra=0,ld=t):Ra=0,ar(),null}function bs(){if(ur!==null){var t=ff(Go),i=Zn.transition,o=Ft;try{if(Zn.transition=null,Ft=16>t?16:t,ur===null)var c=!1;else{if(t=ur,ur=null,Go=0,(bt&6)!==0)throw Error(n(331));var f=bt;for(bt|=4,Oe=t.current;Oe!==null;){var x=Oe,M=x.child;if((Oe.flags&16)!==0){var k=x.deletions;if(k!==null){for(var z=0;z<k.length;z++){var ae=k[z];for(Oe=ae;Oe!==null;){var Se=Oe;switch(Se.tag){case 0:case 11:case 15:Aa(8,Se,x)}var be=Se.child;if(be!==null)be.return=Se,Oe=be;else for(;Oe!==null;){Se=Oe;var ye=Se.sibling,Ue=Se.return;if(cp(Se),Se===ae){Oe=null;break}if(ye!==null){ye.return=Ue,Oe=ye;break}Oe=Ue}}}var Be=x.alternate;if(Be!==null){var He=Be.child;if(He!==null){Be.child=null;do{var Yt=He.sibling;He.sibling=null,He=Yt}while(He!==null)}}Oe=x}}if((x.subtreeFlags&2064)!==0&&M!==null)M.return=x,Oe=M;else e:for(;Oe!==null;){if(x=Oe,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:Aa(9,x,x.return)}var Z=x.sibling;if(Z!==null){Z.return=x.return,Oe=Z;break e}Oe=x.return}}var H=t.current;for(Oe=H;Oe!==null;){M=Oe;var J=M.child;if((M.subtreeFlags&2064)!==0&&J!==null)J.return=M,Oe=J;else e:for(M=H;Oe!==null;){if(k=Oe,(k.flags&2048)!==0)try{switch(k.tag){case 0:case 11:case 15:Oo(9,k)}}catch($e){Xt(k,k.return,$e)}if(k===M){Oe=null;break e}var Ne=k.sibling;if(Ne!==null){Ne.return=k.return,Oe=Ne;break e}Oe=k.return}}if(bt=f,ar(),_t&&typeof _t.onPostCommitFiberRoot=="function")try{_t.onPostCommitFiberRoot(Rt,t)}catch{}c=!0}return c}finally{Ft=o,Zn.transition=i}}return!1}function wp(t,i,o){i=ys(o,i),i=Hh(t,i,1),t=lr(t,i,1),i=Mn(),t!==null&&(wn(t,1,i),Rn(t,i))}function Xt(t,i,o){if(t.tag===3)wp(t,t,o);else for(;i!==null;){if(i.tag===3){wp(i,t,o);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(dr===null||!dr.has(c))){t=ys(o,t),t=Gh(i,t,1),i=lr(i,t,1),t=Mn(),i!==null&&(wn(i,1,t),Rn(i,t));break}}i=i.return}}function m0(t,i,o){var c=t.pingCache;c!==null&&c.delete(i),i=Mn(),t.pingedLanes|=t.suspendedLanes&o,an===t&&(dn&o)===o&&(en===4||en===3&&(dn&130023424)===dn&&500>Te()-ad?Or(t,0):sd|=o),Rn(t,i)}function Tp(t,i){i===0&&((t.mode&1)===0?i=1:(i=ri,ri<<=1,(ri&130023424)===0&&(ri=4194304)));var o=Mn();t=Fi(t,i),t!==null&&(wn(t,i,o),Rn(t,o))}function x0(t){var i=t.memoizedState,o=0;i!==null&&(o=i.retryLane),Tp(t,o)}function g0(t,i){var o=0;switch(t.tag){case 13:var c=t.stateNode,f=t.memoizedState;f!==null&&(o=f.retryLane);break;case 19:c=t.stateNode;break;default:throw Error(n(314))}c!==null&&c.delete(i),Tp(t,o)}var Ap;Ap=function(t,i,o){if(t!==null)if(t.memoizedProps!==i.pendingProps||Tn.current)Nn=!0;else{if((t.lanes&o)===0&&(i.flags&128)===0)return Nn=!1,r0(t,i,o);Nn=(t.flags&131072)!==0}else Nn=!1,zt&&(i.flags&1048576)!==0&&ah(i,Eo,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;ko(t,i),t=i.pendingProps;var f=fs(i,mn.current);vs(i,o),f=kc(null,i,c,t,f,o);var x=jc();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,An(c)?(x=!0,_o(i)):x=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Rc(i),f.updater=Io,i.stateNode=f,f._reactInternals=i,Gc(i,c,t,o),i=$c(null,i,c,!0,x,o)):(i.tag=0,zt&&x&&yc(i),En(null,i,f,o),i=i.child),i;case 16:c=i.elementType;e:{switch(ko(t,i),t=i.pendingProps,f=c._init,c=f(c._payload),i.type=c,f=i.tag=_0(c),t=oi(c,t),f){case 0:i=qc(null,i,c,t,o);break e;case 1:i=Jh(null,i,c,t,o);break e;case 11:i=$h(null,i,c,t,o);break e;case 14:i=Yh(null,i,c,oi(c.type,t),o);break e}throw Error(n(306,c,""))}return i;case 0:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:oi(c,f),qc(t,i,c,f,o);case 1:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:oi(c,f),Jh(t,i,c,f,o);case 3:e:{if(ep(i),t===null)throw Error(n(387));c=i.pendingProps,x=i.memoizedState,f=x.element,mh(t,i),No(i,c,null,o);var M=i.memoizedState;if(c=M.element,x.isDehydrated)if(x={element:c,isDehydrated:!1,cache:M.cache,pendingSuspenseBoundaries:M.pendingSuspenseBoundaries,transitions:M.transitions},i.updateQueue.baseState=x,i.memoizedState=x,i.flags&256){f=ys(Error(n(423)),i),i=tp(t,i,c,o,f);break e}else if(c!==f){f=ys(Error(n(424)),i),i=tp(t,i,c,o,f);break e}else for(On=ir(i.stateNode.containerInfo.firstChild),jn=i,zt=!0,ai=null,o=hh(i,null,c,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(ms(),c===f){i=Ui(t,i,o);break e}En(t,i,c,o)}i=i.child}return i;case 5:return vh(i),t===null&&Mc(i),c=i.type,f=i.pendingProps,x=t!==null?t.memoizedProps:null,M=f.children,pc(c,f)?M=null:x!==null&&pc(c,x)&&(i.flags|=32),Qh(t,i),En(t,i,M,o),i.child;case 6:return t===null&&Mc(i),null;case 13:return np(t,i,o);case 4:return Pc(i,i.stateNode.containerInfo),c=i.pendingProps,t===null?i.child=xs(i,null,c,o):En(t,i,c,o),i.child;case 11:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:oi(c,f),$h(t,i,c,f,o);case 7:return En(t,i,i.pendingProps,o),i.child;case 8:return En(t,i,i.pendingProps.children,o),i.child;case 12:return En(t,i,i.pendingProps.children,o),i.child;case 10:e:{if(c=i.type._context,f=i.pendingProps,x=i.memoizedProps,M=f.value,kt(wo,c._currentValue),c._currentValue=M,x!==null)if(si(x.value,M)){if(x.children===f.children&&!Tn.current){i=Ui(t,i,o);break e}}else for(x=i.child,x!==null&&(x.return=i);x!==null;){var k=x.dependencies;if(k!==null){M=x.child;for(var z=k.firstContext;z!==null;){if(z.context===c){if(x.tag===1){z=Ii(-1,o&-o),z.tag=2;var ae=x.updateQueue;if(ae!==null){ae=ae.shared;var Se=ae.pending;Se===null?z.next=z:(z.next=Se.next,Se.next=z),ae.pending=z}}x.lanes|=o,z=x.alternate,z!==null&&(z.lanes|=o),Nc(x.return,o,i),k.lanes|=o;break}z=z.next}}else if(x.tag===10)M=x.type===i.type?null:x.child;else if(x.tag===18){if(M=x.return,M===null)throw Error(n(341));M.lanes|=o,k=M.alternate,k!==null&&(k.lanes|=o),Nc(M,o,i),M=x.sibling}else M=x.child;if(M!==null)M.return=x;else for(M=x;M!==null;){if(M===i){M=null;break}if(x=M.sibling,x!==null){x.return=M.return,M=x;break}M=M.return}x=M}En(t,i,f.children,o),i=i.child}return i;case 9:return f=i.type,c=i.pendingProps.children,vs(i,o),f=Yn(f),c=c(f),i.flags|=1,En(t,i,c,o),i.child;case 14:return c=i.type,f=oi(c,i.pendingProps),f=oi(c.type,f),Yh(t,i,c,f,o);case 15:return Kh(t,i,i.type,i.pendingProps,o);case 17:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:oi(c,f),ko(t,i),i.tag=1,An(c)?(t=!0,_o(i)):t=!1,vs(i,o),zh(i,c,f),Gc(i,c,f,o),$c(null,i,c,!0,t,o);case 19:return rp(t,i,o);case 22:return Zh(t,i,o)}throw Error(n(156,i.tag))};function Np(t,i){return oe(t,i)}function v0(t,i,o,c){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(t,i,o,c){return new v0(t,i,o,c)}function pd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function _0(t){if(typeof t=="function")return pd(t)?1:0;if(t!=null){if(t=t.$$typeof,t===re)return 11;if(t===pe)return 14}return 2}function pr(t,i){var o=t.alternate;return o===null?(o=Qn(t.tag,i,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=i,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,i=t.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function $o(t,i,o,c,f,x){var M=2;if(c=t,typeof t=="function")pd(t)&&(M=1);else if(typeof t=="string")M=5;else e:switch(t){case O:return zr(o.children,f,x,i);case V:M=8,f|=8;break;case P:return t=Qn(12,o,i,f|2),t.elementType=P,t.lanes=x,t;case ee:return t=Qn(13,o,i,f),t.elementType=ee,t.lanes=x,t;case de:return t=Qn(19,o,i,f),t.elementType=de,t.lanes=x,t;case fe:return Yo(o,f,x,i);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case N:M=10;break e;case F:M=9;break e;case re:M=11;break e;case pe:M=14;break e;case G:M=16,c=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return i=Qn(M,o,i,f),i.elementType=t,i.type=c,i.lanes=x,i}function zr(t,i,o,c){return t=Qn(7,t,c,i),t.lanes=o,t}function Yo(t,i,o,c){return t=Qn(22,t,c,i),t.elementType=fe,t.lanes=o,t.stateNode={isHidden:!1},t}function md(t,i,o){return t=Qn(6,t,null,i),t.lanes=o,t}function xd(t,i,o){return i=Qn(4,t.children!==null?t.children:[],t.key,i),i.lanes=o,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}function y0(t,i,o,c,f){this.tag=i,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Xn(0),this.expirationTimes=Xn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Xn(0),this.identifierPrefix=c,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function gd(t,i,o,c,f,x,M,k,z){return t=new y0(t,i,o,k,z),i===1?(i=1,x===!0&&(i|=8)):i=0,x=Qn(3,null,null,i),t.current=x,x.stateNode=t,x.memoizedState={element:c,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Rc(x),t}function S0(t,i,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:B,key:c==null?null:""+c,children:t,containerInfo:i,implementation:o}}function Cp(t){if(!t)return sr;t=t._reactInternals;e:{if(_i(t)!==t||t.tag!==1)throw Error(n(170));var i=t;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(An(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(n(171))}if(t.tag===1){var o=t.type;if(An(o))return ih(t,o,i)}return i}function Rp(t,i,o,c,f,x,M,k,z){return t=gd(o,c,!0,t,f,x,M,k,z),t.context=Cp(null),o=t.current,c=Mn(),f=fr(o),x=Ii(c,f),x.callback=i??null,lr(o,x,f),t.current.lanes=f,wn(t,f,c),Rn(t,c),t}function Ko(t,i,o,c){var f=i.current,x=Mn(),M=fr(f);return o=Cp(o),i.context===null?i.context=o:i.pendingContext=o,i=Ii(x,M),i.payload={element:t},c=c===void 0?null:c,c!==null&&(i.callback=c),t=lr(f,i,M),t!==null&&(di(t,f,M,x),Ao(t,f,M)),M}function Zo(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Pp(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<i?o:i}}function vd(t,i){Pp(t,i),(t=t.alternate)&&Pp(t,i)}function E0(){return null}var Lp=typeof reportError=="function"?reportError:function(t){console.error(t)};function _d(t){this._internalRoot=t}Qo.prototype.render=_d.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(n(409));Ko(t,i,null,null)},Qo.prototype.unmount=_d.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;jr(function(){Ko(null,t,null,null)}),i[Ri]=null}};function Qo(t){this._internalRoot=t}Qo.prototype.unstable_scheduleHydration=function(t){if(t){var i=mf();t={blockedOn:null,target:t,priority:i};for(var o=0;o<er.length&&i!==0&&i<er[o].priority;o++);er.splice(o,0,t),o===0&&vf(t)}};function yd(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Jo(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Dp(){}function M0(t,i,o,c,f){if(f){if(typeof c=="function"){var x=c;c=function(){var ae=Zo(M);x.call(ae)}}var M=Rp(i,c,t,0,null,!1,!1,"",Dp);return t._reactRootContainer=M,t[Ri]=M.current,pa(t.nodeType===8?t.parentNode:t),jr(),M}for(;f=t.lastChild;)t.removeChild(f);if(typeof c=="function"){var k=c;c=function(){var ae=Zo(z);k.call(ae)}}var z=gd(t,0,!1,null,null,!1,!1,"",Dp);return t._reactRootContainer=z,t[Ri]=z.current,pa(t.nodeType===8?t.parentNode:t),jr(function(){Ko(i,z,o,c)}),z}function el(t,i,o,c,f){var x=o._reactRootContainer;if(x){var M=x;if(typeof f=="function"){var k=f;f=function(){var z=Zo(M);k.call(z)}}Ko(i,M,t,f)}else M=M0(o,i,t,f,c);return Zo(M)}hf=function(t){switch(t.tag){case 3:var i=t.stateNode;if(i.current.memoizedState.isDehydrated){var o=Qt(i.pendingLanes);o!==0&&(Gl(i,o|1),Rn(i,Te()),(bt&6)===0&&(Ms=Te()+500,ar()))}break;case 13:jr(function(){var c=Fi(t,1);if(c!==null){var f=Mn();di(c,t,1,f)}}),vd(t,1)}},Wl=function(t){if(t.tag===13){var i=Fi(t,134217728);if(i!==null){var o=Mn();di(i,t,134217728,o)}vd(t,134217728)}},pf=function(t){if(t.tag===13){var i=fr(t),o=Fi(t,i);if(o!==null){var c=Mn();di(o,t,i,c)}vd(t,i)}},mf=function(){return Ft},xf=function(t,i){var o=Ft;try{return Ft=t,i()}finally{Ft=o}},he=function(t,i,o){switch(i){case"input":if(lt(t,o),i=o.name,o.type==="radio"&&i!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var c=o[i];if(c!==t&&c.form===t.form){var f=go(c);if(!f)throw Error(n(90));ut(c),lt(c,f)}}}break;case"textarea":ue(t,o);break;case"select":i=o.value,i!=null&&L(t,!!o.multiple,i,!1)}},dt=ud,Mt=jr;var b0={usingClientEntryPoint:!1,Events:[ga,ds,go,Ae,We,ud]},Pa={findFiberByHostInstance:Rr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},w0={bundleType:Pa.bundleType,version:Pa.version,rendererPackageName:Pa.rendererPackageName,rendererConfig:Pa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=A(t),t===null?null:t.stateNode},findFiberByHostInstance:Pa.findFiberByHostInstance||E0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tl.isDisabled&&tl.supportsFiber)try{Rt=tl.inject(w0),_t=tl}catch{}}return Pn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=b0,Pn.createPortal=function(t,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!yd(i))throw Error(n(200));return S0(t,i,null,o)},Pn.createRoot=function(t,i){if(!yd(t))throw Error(n(299));var o=!1,c="",f=Lp;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=gd(t,1,!1,null,null,o,!1,c,f),t[Ri]=i.current,pa(t.nodeType===8?t.parentNode:t),new _d(i)},Pn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=A(i),t=t===null?null:t.stateNode,t},Pn.flushSync=function(t){return jr(t)},Pn.hydrate=function(t,i,o){if(!Jo(i))throw Error(n(200));return el(null,t,i,!0,o)},Pn.hydrateRoot=function(t,i,o){if(!yd(t))throw Error(n(405));var c=o!=null&&o.hydratedSources||null,f=!1,x="",M=Lp;if(o!=null&&(o.unstable_strictMode===!0&&(f=!0),o.identifierPrefix!==void 0&&(x=o.identifierPrefix),o.onRecoverableError!==void 0&&(M=o.onRecoverableError)),i=Rp(i,null,t,1,o??null,f,!1,x,M),t[Ri]=i.current,pa(t),c)for(t=0;t<c.length;t++)o=c[t],f=o._getVersion,f=f(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,f]:i.mutableSourceEagerHydrationData.push(o,f);return new Qo(i)},Pn.render=function(t,i,o){if(!Jo(i))throw Error(n(200));return el(null,t,i,!1,o)},Pn.unmountComponentAtNode=function(t){if(!Jo(t))throw Error(n(40));return t._reactRootContainer?(jr(function(){el(null,null,t,!1,function(){t._reactRootContainer=null,t[Ri]=null})}),!0):!1},Pn.unstable_batchedUpdates=ud,Pn.unstable_renderSubtreeIntoContainer=function(t,i,o,c){if(!Jo(o))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return el(t,i,o,!1,c)},Pn.version="18.3.1-next-f1338f8080-20240426",Pn}var zp;function D0(){if(zp)return Md.exports;zp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Md.exports=L0(),Md.exports}var Vp;function F0(){if(Vp)return nl;Vp=1;var s=D0();return nl.createRoot=s.createRoot,nl.hydrateRoot=s.hydrateRoot,nl}var I0=F0();const U0=Jm(I0);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k0=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),tx=(...s)=>s.filter((e,n,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var j0={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O0=Ee.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:l="",children:d,iconNode:u,...h},p)=>Ee.createElement("svg",{ref:p,...j0,width:e,height:e,stroke:s,strokeWidth:r?Number(n)*24/Number(e):n,className:tx("lucide",l),...h},[...u.map(([g,y])=>Ee.createElement(g,y)),...Array.isArray(d)?d:[d]]));/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vt=(s,e)=>{const n=Ee.forwardRef(({className:r,...l},d)=>Ee.createElement(O0,{ref:d,iconNode:e,className:tx(`lucide-${k0(s)}`,r),...l}));return n.displayName=`${s}`,n};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B0=vt("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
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
 */const z0=vt("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Os=vt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yu=vt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V0=vt("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H0=vt("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G0=vt("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W0=vt("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rx=vt("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X0=vt("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sx=vt("FileCode",[["path",{d:"M10 12.5 8 15l2 2.5",key:"1tg20x"}],["path",{d:"m14 12.5 2 2.5-2 2.5",key:"yinavb"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z",key:"1mlx9k"}]]);/**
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
 */const Dl=vt("GitFork",[["circle",{cx:"12",cy:"18",r:"3",key:"1mpf1b"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["path",{d:"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9",key:"1uq4wg"}],["path",{d:"M12 12v3",key:"158kv8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ax=vt("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const su=vt("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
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
 */const Ku=vt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ox=vt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lx=vt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qi=vt("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cx=vt("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dx=vt("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]);/**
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
 */const fx=vt("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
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
 */const px=vt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Lt="/api";async function Dt(s,e){const n=await fetch(s,e);if(!n.ok){const r=await n.json().catch(()=>({}));throw new Error(r.detail||`API Error ${n.status}: ${n.statusText}`)}return n.json()}const tn={getOverview:()=>Dt(`${Lt}/overview`),get3DGraphData:(s="runtime_induced",e=400,n)=>{let r=`${Lt}/graph/data?view=${s}&limit=${e}`;return n&&(r+=`&focus=${encodeURIComponent(n)}`),Dt(r)},getPackageDetail:s=>Dt(`${Lt}/graph/package/${encodeURIComponent(s)}`),searchPackages:s=>Dt(`${Lt}/graph/search?q=${encodeURIComponent(s)}`),getVulnerabilities:(s=1,e=50,n,r)=>{let l=`${Lt}/vulnerabilities?page=${s}&page_size=${e}`;return n&&(l+=`&status=${encodeURIComponent(n)}`),r&&(l+=`&search=${encodeURIComponent(r)}`),Dt(l)},getPositiveCases:()=>Dt(`${Lt}/vulnerabilities/positives`),getPrioritizationScores:(s="M7",e=.5,n=1,r=50,l)=>{let d=`${Lt}/prioritization/scores?model=${s}&alpha=${e}&page=${n}&page_size=${r}`;return l&&(d+=`&search=${encodeURIComponent(l)}`),Dt(d)},getCorrelations:()=>Dt(`${Lt}/prioritization/correlations`),getAlphaSweep:()=>Dt(`${Lt}/prioritization/alpha-sweep`),getSimulations:()=>Dt(`${Lt}/simulation/scenarios`),getSimulationDetail:s=>Dt(`${Lt}/simulation/scenarios/${encodeURIComponent(s)}`),getOptimizations:()=>Dt(`${Lt}/optimization/solutions`),getBudgetSensitivity:()=>Dt(`${Lt}/optimization/budget-sensitivity`),getAbout:()=>Dt(`${Lt}/about`),runInteractiveSimulation:s=>Dt(`${Lt}/simulation/run`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}),liveLookup:s=>Dt(`${Lt}/vulnerabilities/live-lookup`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}),analyzeProject:s=>Dt(`${Lt}/project/analyze`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}),getMLMetrics:()=>Dt(`${Lt}/ml/metrics`),getSixModels:()=>Dt(`${Lt}/ml/six-models`),getBestModel:()=>Dt(`${Lt}/ml/best-model`),predictExposure:(s,e=!0)=>Dt(`${Lt}/ml/predict?compare_ground_truth=${e}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}),comparePredictionVsActual:s=>Dt(`${Lt}/ml/predict-vs-actual/${encodeURIComponent(s)}`),getExposureExperiments:()=>Dt(`${Lt}/ml/exposure/experiments`),getExposureBestModel:()=>Dt(`${Lt}/ml/exposure/best-model`),predictExposureV2:(s,e,n=!0)=>{const r=new URLSearchParams({compare_ground_truth:String(n)});return e&&r.append("experiment_id",e),Dt(`${Lt}/ml/exposure/predict?${r.toString()}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)})},compareExposurePredictionVsActual:(s,e)=>{const n=e?`?experiment_id=${encodeURIComponent(e)}`:"";return Dt(`${Lt}/ml/exposure/predict-vs-actual/${encodeURIComponent(s)}${n}`)},getRiskExperiments:()=>Dt(`${Lt}/ml/risk/experiments`),getRiskBestModel:()=>Dt(`${Lt}/ml/risk/best-model`),predictRisk:(s,e,n=!0)=>{const r=new URLSearchParams({compare_ground_truth:String(n)});return e&&r.append("experiment_id",e),Dt(`${Lt}/ml/risk/predict?${r.toString()}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)})},compareRiskPredictionVsActual:(s,e)=>{const n=e?`?experiment_id=${encodeURIComponent(e)}`:"";return Dt(`${Lt}/ml/risk/predict-vs-actual/${encodeURIComponent(s)}${n}`)}},Ga=({message:s="Absence of Evidence != Evidence of Absence: Exactly 6 package versions in the canonical 1,000-package sample matched published OSV advisories. The remaining 994 packages (NO_KNOWN_MATCH) are not verified safe. Two packages failed registry collection (QUERY_FAILED).",variant:e="warning"})=>{const n=e==="warning";return a.jsxs("div",{className:`p-4 rounded-xl border flex items-start gap-3 my-4 text-xs leading-relaxed shadow-sm ${n?"bg-amber-50/80 border-amber-200 text-amber-950":"bg-indigo-50/80 border-indigo-200 text-indigo-950"}`,children:[n?a.jsx(Ha,{className:"w-4 h-4 text-amber-600 shrink-0 mt-0.5"}):a.jsx(cx,{className:"w-4 h-4 text-indigo-600 shrink-0 mt-0.5"}),a.jsxs("div",{children:[a.jsx("span",{className:"font-bold tracking-wide mr-1.5 uppercase text-[11px] font-mono",children:n?"Scientific Integrity Mandate:":"Research Specification:"}),a.jsx("span",{className:n?"text-amber-900 font-medium":"text-indigo-900 font-medium",children:s})]})]})},J0=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=Ee.useState(null),[l,d]=Ee.useState(!0),[u,h]=Ee.useState(null);return Ee.useEffect(()=>{tn.getOverview().then(p=>{r(p),d(!1)}).catch(p=>{h(p.message),d(!1)})},[]),l?a.jsxs("div",{className:"flex flex-col items-center justify-center min-h-[50vh] gap-3",children:[a.jsx("div",{className:"w-9 h-9 border-3 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"}),a.jsx("p",{className:"text-xs font-mono text-[#667085] tracking-wider uppercase font-medium",children:"Loading Supply Chain Telemetry..."})]}):u||!n?a.jsxs("div",{className:"p-8 text-center glass-panel glass-panel-threat max-w-xl mx-auto my-12 bg-white",children:[a.jsx(qi,{className:"w-10 h-10 text-red-600 mx-auto mb-3"}),a.jsx("h3",{className:"text-base font-bold text-[#172033] mb-2",children:"Supply Chain Telemetry Unavailable"}),a.jsx("p",{className:"text-xs text-[#667085] mb-4",children:u||"Failed to load command center KPIs."}),a.jsx("button",{onClick:()=>window.location.reload(),className:"btn-primary text-xs",children:"Retry Ingestion"})]}):a.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[a.jsxs("div",{className:"p-6 sm:p-8 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm relative overflow-hidden",children:[a.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-indigo-50/60 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"}),a.jsx("div",{className:"absolute bottom-0 right-1/4 w-60 h-60 bg-blue-50/50 rounded-full blur-2xl pointer-events-none"}),a.jsxs("div",{className:"flex flex-col lg:flex-row lg:items-end justify-between gap-6 relative z-10",children:[a.jsxs("div",{className:"max-w-4xl space-y-3",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsxs("span",{className:"editorial-hero-tag",children:[a.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse"}),"Empirical Supply Chain Intelligence"]}),a.jsx("span",{className:"text-[11px] font-mono text-[#94A3B8] font-medium",children:"// Population: dist-tags.latest"})]}),a.jsxs("h2",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#172033] tracking-tight leading-tight uppercase font-sans",children:["Topological ",a.jsx("span",{className:"text-indigo-600",children:"Attack Surface"})," Architecture"]}),a.jsx("p",{className:"text-sm text-[#475569] leading-relaxed max-w-3xl font-normal pt-0.5",children:"SentinelGraph evaluates how vulnerability blast radius concentrates in recursive structural hubs. Conventional CVE triage without topological modeling fundamentally misallocates security engineering effort."})]}),a.jsxs("div",{className:"bg-[#F8FAFC] border border-[#E2E8F0] p-4 rounded-xl font-mono text-xs text-[#475569] space-y-2 w-full lg:w-auto lg:min-w-[280px] shadow-2xs",children:[a.jsx("div",{className:"text-[10px] text-[#94A3B8] uppercase font-bold tracking-wider",children:"// Research Specification"}),a.jsxs("div",{className:"flex items-center justify-between gap-4",children:[a.jsx("span",{className:"text-[#64748B]",children:"Canonical Sample:"}),a.jsx("span",{className:"text-[#172033] font-bold",children:"1,000 Pkgs"})]}),a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1",children:[a.jsx("span",{className:"text-[#64748B]",children:"Graph Convention:"}),a.jsx("span",{className:"text-indigo-600 font-bold text-[11px]",children:"A ──► B (A depends on B)"})]}),a.jsxs("div",{className:"flex items-center justify-between gap-4",children:[a.jsx("span",{className:"text-[#64748B]",children:"OSV Matches:"}),a.jsx("span",{className:"text-red-600 font-bold",children:"6 Verified (0.6%)"})]})]})]})]}),a.jsx(Ga,{message:n.scientific_integrity_notice,variant:"warning"}),a.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-12 gap-5",children:[a.jsxs("div",{className:"md:col-span-4 glass-panel p-6 flex flex-col justify-between border-t-4 border-t-indigo-600 bg-white",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center justify-between text-[#64748B] mb-2",children:[a.jsx("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-[#475569]",children:"01 // Population"}),a.jsx("div",{className:"w-7 h-7 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600",children:a.jsx(Gs,{className:"w-4 h-4"})})]}),a.jsx("div",{className:"text-4xl sm:text-5xl font-black text-[#172033] font-mono tracking-tight",children:n.canonical_packages_count.toLocaleString()}),a.jsx("div",{className:"text-xs text-[#64748B] mt-2 font-medium",children:"Canonical npm Packages Assessed"})]}),a.jsxs("div",{className:"mt-5 pt-3 border-t border-[#F1F5F9] flex items-center justify-between text-xs font-mono text-[#64748B]",children:[a.jsx("span",{children:"dist-tags.latest"}),a.jsx("span",{className:"text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200",children:"100% Ingestion"})]})]}),a.jsxs("div",{className:"md:col-span-5 glass-panel p-6 flex flex-col justify-between border-t-4 border-t-slate-700 bg-white",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center justify-between text-[#64748B] mb-2",children:[a.jsx("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-[#475569]",children:"02 // Graph Topology"}),a.jsx("div",{className:"w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700",children:a.jsx(q0,{className:"w-4 h-4"})})]}),a.jsx("div",{className:"text-4xl sm:text-5xl font-black text-indigo-600 font-mono tracking-tight",children:n.runtime_induced_edges.toLocaleString()}),a.jsx("div",{className:"text-xs text-[#64748B] mt-2 font-medium",children:"Runtime Induced Edges (14,733 raw declarations)"})]}),a.jsxs("div",{className:"mt-5 pt-3 border-t border-[#F1F5F9] flex items-center justify-between text-xs font-mono text-[#475569]",children:[a.jsx("span",{children:"Giant Component:"}),a.jsxs("span",{className:"text-[#172033] font-bold bg-[#F1F5F9] px-2 py-0.5 rounded",children:[(n.giant_component_fraction*100).toFixed(1),"% (",n.giant_component_size," pkgs)"]})]})]}),a.jsxs("div",{className:"md:col-span-3 glass-panel p-6 flex flex-col justify-between border-t-4 border-t-red-600 bg-white",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center justify-between text-[#64748B] mb-2",children:[a.jsx("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-red-700",children:"03 // Threat Reality"}),a.jsx("div",{className:"w-7 h-7 rounded-lg bg-red-50 flex items-center justify-center text-red-600",children:a.jsx(qi,{className:"w-4 h-4"})})]}),a.jsxs("div",{className:"text-4xl sm:text-5xl font-black text-red-600 font-mono tracking-tight flex items-baseline gap-2",children:[n.status_counts.MATCHED_VULNERABILITY,a.jsx("span",{className:"text-xs font-normal text-[#94A3B8] font-mono",children:"/ 1,000"})]}),a.jsx("div",{className:"text-xs text-[#475569] mt-2 font-medium",children:"Verified OSV Advisory Matches (0.6%)"})]}),a.jsx("div",{className:"mt-5 pt-3 border-t border-red-100 text-[11px] text-red-700 font-mono font-medium",children:"Absence of evidence != Safe"})]})]}),a.jsxs("div",{className:"space-y-3",children:[a.jsxs("div",{className:"flex items-center justify-between text-xs font-mono font-bold text-[#64748B] uppercase tracking-wider",children:[a.jsx("span",{children:"// Interactive Analysis Workspaces"}),a.jsx("span",{children:"Click to Launch"})]}),a.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",children:[a.jsxs("button",{onClick:()=>e("simulation"),className:"p-5 rounded-xl bg-white border border-[#E2E8F0] hover:border-indigo-500 hover:shadow-card-hover transition-all group text-left flex flex-col justify-between shadow-xs",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center justify-between mb-3",children:[a.jsx("span",{className:"text-[10px] font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200/60",children:"01 // DYNAMIC"}),a.jsx(Os,{className:"w-4 h-4 text-[#CBD5E1] group-hover:text-indigo-600 transition-colors"})]}),a.jsx("h4",{className:"text-sm font-bold text-[#172033] group-hover:text-indigo-600 transition-colors",children:"What-If Simulator"}),a.jsx("p",{className:"text-xs text-[#667085] mt-1.5 leading-relaxed",children:"Sever nodes and edges in-memory; compute real-time NetworkX topological deltas and severed dependents."})]}),a.jsxs("div",{className:"text-xs font-mono font-bold text-indigo-600 mt-4 flex items-center gap-1.5",children:["Launch Simulator ",a.jsx(Oa,{className:"w-3.5 h-3.5"})]})]}),a.jsxs("button",{onClick:()=>e("graph3d"),className:"p-5 rounded-xl bg-white border border-[#E2E8F0] hover:border-indigo-500 hover:shadow-card-hover transition-all group text-left flex flex-col justify-between shadow-xs",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center justify-between mb-3",children:[a.jsx("span",{className:"text-[10px] font-mono font-bold text-violet-600 bg-violet-50 px-2 py-0.5 rounded border border-violet-200/60",children:"02 // WEBGL"}),a.jsx(Os,{className:"w-4 h-4 text-[#CBD5E1] group-hover:text-violet-600 transition-colors"})]}),a.jsx("h4",{className:"text-sm font-bold text-[#172033] group-hover:text-violet-700 transition-colors",children:"Dependency Graph"}),a.jsx("p",{className:"text-xs text-[#667085] mt-1.5 leading-relaxed",children:"Sculptural 3D exploration with deterministic positioning, neighborhood highlight filters, and node telemetry."})]}),a.jsxs("div",{className:"text-xs font-mono font-bold text-violet-600 mt-4 flex items-center gap-1.5",children:["Explore 3D Graph ",a.jsx(Oa,{className:"w-3.5 h-3.5"})]})]}),a.jsxs("button",{onClick:()=>e("project"),className:"p-5 rounded-xl bg-white border border-[#E2E8F0] hover:border-indigo-500 hover:shadow-card-hover transition-all group text-left flex flex-col justify-between shadow-xs",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center justify-between mb-3",children:[a.jsx("span",{className:"text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60",children:"03 // INGESTION"}),a.jsx(Os,{className:"w-4 h-4 text-[#CBD5E1] group-hover:text-emerald-700 transition-colors"})]}),a.jsx("h4",{className:"text-sm font-bold text-[#172033] group-hover:text-emerald-700 transition-colors",children:"Project Manifest Scanner"}),a.jsxs("p",{className:"text-xs text-[#667085] mt-1.5 leading-relaxed",children:["Upload or paste ",a.jsx("code",{className:"text-[#172033] bg-[#F1F5F9] px-1 py-0.5 rounded font-mono",children:"package.json"})," to evaluate exposure against the SentinelGraph knowledge base."]})]}),a.jsxs("div",{className:"text-xs font-mono font-bold text-emerald-700 mt-4 flex items-center gap-1.5",children:["Analyze Manifest ",a.jsx(Oa,{className:"w-3.5 h-3.5"})]})]}),a.jsxs("button",{onClick:()=>e("vulnerabilities"),className:"p-5 rounded-xl bg-white border border-[#E2E8F0] hover:border-red-400 hover:shadow-card-hover transition-all group text-left flex flex-col justify-between shadow-xs",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center justify-between mb-3",children:[a.jsx("span",{className:"text-[10px] font-mono font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-200/60",children:"04 // INTELLIGENCE"}),a.jsx(Os,{className:"w-4 h-4 text-[#CBD5E1] group-hover:text-red-600 transition-colors"})]}),a.jsx("h4",{className:"text-sm font-bold text-[#172033] group-hover:text-red-600 transition-colors",children:"Vulnerability Analysis"}),a.jsx("p",{className:"text-xs text-[#667085] mt-1.5 leading-relaxed",children:"Dynamic α-parameter weighting (M1–M8), verified positive spotlight, and live Google OSV queries."})]}),a.jsxs("div",{className:"text-xs font-mono font-bold text-red-600 mt-4 flex items-center gap-1.5",children:["Inspect Advisories ",a.jsx(Oa,{className:"w-3.5 h-3.5"})]})]})]})]}),a.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[a.jsxs("div",{className:"lg:col-span-5 xl:col-span-4 glass-panel p-6 space-y-4 bg-white",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{children:[a.jsx("h3",{className:"text-xs font-bold text-[#172033] uppercase tracking-wider font-mono",children:"// Vulnerability Assessment Breakdown"}),a.jsx("p",{className:"text-xs text-[#667085] mt-0.5",children:"Assessed against official Google OSV advisory feeds"})]}),a.jsx("span",{className:"text-xs font-mono text-[#94A3B8]",children:"N=1,002"})]}),a.jsxs("div",{className:"space-y-3 pt-1",children:[a.jsxs("div",{className:"p-4 rounded-xl bg-red-50 border border-red-200 space-y-2",children:[a.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[a.jsx("span",{className:"font-bold text-red-800",children:"MATCHED_VULNERABILITY"}),a.jsxs("span",{className:"font-extrabold text-red-600 text-sm",children:[n.status_counts.MATCHED_VULNERABILITY," packages"]})]}),a.jsx("div",{className:"w-full bg-red-200/60 rounded-full h-2 overflow-hidden",children:a.jsx("div",{className:"bg-red-600 h-2 rounded-full",style:{width:"2%"}})}),a.jsxs("div",{className:"text-[11px] font-mono text-red-900 pt-1",children:["Verified: ",a.jsx("span",{className:"font-bold text-red-700",children:"hoek, ammo, hapi, node-forge, urllib, request"})]})]}),a.jsxs("div",{className:"p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2",children:[a.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[a.jsx("span",{className:"font-bold text-[#172033]",children:"NO_KNOWN_MATCH"}),a.jsxs("span",{className:"font-extrabold text-indigo-700 text-sm",children:[n.status_counts.NO_KNOWN_MATCH," packages"]})]}),a.jsx("div",{className:"w-full bg-[#E2E8F0] rounded-full h-2 overflow-hidden",children:a.jsx("div",{className:"bg-emerald-500 h-2 rounded-full",style:{width:"99.2%"}})}),a.jsxs("p",{className:"text-xs text-[#667085] pt-1 leading-relaxed",children:["No matching advisory found in current OSV feeds. ",a.jsx("em",{className:"text-[#475569] font-medium",children:"Absence of advisory evidence does NOT constitute proof of security."})]})]}),a.jsxs("div",{className:"p-3.5 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5",children:[a.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[a.jsx("span",{className:"font-bold text-amber-900",children:"QUERY_FAILED"}),a.jsxs("span",{className:"font-bold text-amber-700",children:[n.status_counts.QUERY_FAILED," packages"]})]}),a.jsx("p",{className:"text-[11px] text-amber-800 font-mono",children:"@types/inquirer, inquirer (npm registry collection failure)"})]})]})]}),a.jsxs("div",{className:"lg:col-span-7 xl:col-span-8 glass-panel p-6 space-y-4 bg-white",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{children:[a.jsx("h3",{className:"text-xs font-bold text-[#172033] uppercase tracking-wider font-mono",children:"// Structural Backbone Centrality Leaders"}),a.jsx("p",{className:"text-xs text-[#667085] mt-0.5",children:"Topological authority vs immediate blast radius"})]}),a.jsx("span",{className:"text-xs font-mono text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200 font-medium",children:"Runtime Induced"})]}),a.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5 pt-1",children:[a.jsxs("div",{className:"space-y-2",children:[a.jsx("div",{className:"text-xs font-bold text-[#475569] font-mono uppercase tracking-wide",children:"Top 5 // PageRank Authority"}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Package"}),a.jsx("th",{children:"PageRank"}),a.jsx("th",{children:"In-Deg"}),a.jsx("th",{children:"Action"})]})}),a.jsx("tbody",{children:n.top_packages_pagerank.map((p,g)=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsxs("div",{className:"flex items-center gap-1.5 font-mono font-medium text-[#172033]",children:[a.jsxs("span",{className:"text-[#94A3B8] text-[10px]",children:[g+1,"."]}),p.package_name]})}),a.jsx("td",{className:"font-mono text-indigo-600 text-xs font-bold",children:p.pagerank.toFixed(5)}),a.jsx("td",{className:"font-mono text-[#64748B] text-xs",children:p.in_degree}),a.jsx("td",{children:a.jsx("button",{onClick:()=>{s(p.package_name),e("graph3d")},className:"text-xs text-indigo-600 hover:text-indigo-800 font-medium hover:underline font-mono",children:"Inspect →"})})]},p.package_name))})]})})]}),a.jsxs("div",{className:"space-y-2",children:[a.jsx("div",{className:"text-xs font-bold text-[#475569] font-mono uppercase tracking-wide",children:"Top 5 // In-Degree (Blast Radius)"}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Package"}),a.jsx("th",{children:"Dependents"}),a.jsx("th",{children:"Action"})]})}),a.jsx("tbody",{children:n.top_packages_indegree.map((p,g)=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsxs("div",{className:"flex items-center gap-1.5 font-mono font-medium text-[#172033]",children:[a.jsxs("span",{className:"text-[#94A3B8] text-[10px]",children:[g+1,"."]}),p.package_name]})}),a.jsxs("td",{className:"font-mono font-bold text-[#172033] text-xs",children:[p.in_degree," pkgs"]}),a.jsx("td",{children:a.jsx("button",{onClick:()=>{s(p.package_name),e("graph3d")},className:"text-xs text-indigo-600 hover:text-indigo-800 font-medium hover:underline font-mono",children:"Inspect →"})})]},p.package_name))})]})})]})]})]})]})]})};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Zu="170",ev=0,Wp=1,tv=2,mx=1,nv=2,Hi=3,Tr=0,Fn=1,Gi=2,br=0,zs=1,Xp=2,qp=3,$p=4,iv=5,Kr=100,rv=101,sv=102,av=103,ov=104,lv=200,cv=201,dv=202,uv=203,au=204,ou=205,fv=206,hv=207,pv=208,mv=209,xv=210,gv=211,vv=212,_v=213,yv=214,lu=0,cu=1,du=2,Ws=3,uu=4,fu=5,hu=6,pu=7,xx=0,Sv=1,Ev=2,wr=0,Mv=1,bv=2,wv=3,Tv=4,Av=5,Nv=6,Cv=7,gx=300,Xs=301,qs=302,mu=303,xu=304,jl=306,gu=1e3,Qr=1001,vu=1002,gi=1003,Rv=1004,il=1005,Ti=1006,Td=1007,Jr=1008,Yi=1009,vx=1010,_x=1011,Va=1012,Qu=1013,es=1014,Wi=1015,Wa=1016,Ju=1017,ef=1018,$s=1020,yx=35902,Sx=1021,Ex=1022,mi=1023,Mx=1024,bx=1025,Vs=1026,Ys=1027,wx=1028,tf=1029,Tx=1030,nf=1031,rf=1033,Al=33776,Nl=33777,Cl=33778,Rl=33779,_u=35840,yu=35841,Su=35842,Eu=35843,Mu=36196,bu=37492,wu=37496,Tu=37808,Au=37809,Nu=37810,Cu=37811,Ru=37812,Pu=37813,Lu=37814,Du=37815,Fu=37816,Iu=37817,Uu=37818,ku=37819,ju=37820,Ou=37821,Pl=36492,Bu=36494,zu=36495,Ax=36283,Vu=36284,Hu=36285,Gu=36286,Pv=3200,Lv=3201,Nx=0,Dv=1,Mr="",ei="srgb",Zs="srgb-linear",Ol="linear",It="srgb",ws=7680,Yp=519,Fv=512,Iv=513,Uv=514,Cx=515,kv=516,jv=517,Ov=518,Bv=519,Kp=35044,Zp="300 es",Xi=2e3,Fl=2001;class Qs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(n)===-1&&r[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const d=l.indexOf(n);d!==-1&&l.splice(d,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let d=0,u=l.length;d<u;d++)l[d].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ad=Math.PI/180,Wu=180/Math.PI;function Xa(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(_n[s&255]+_n[s>>8&255]+_n[s>>16&255]+_n[s>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[n&63|128]+_n[n>>8&255]+"-"+_n[n>>16&255]+_n[n>>24&255]+_n[r&255]+_n[r>>8&255]+_n[r>>16&255]+_n[r>>24&255]).toLowerCase()}function Dn(s,e,n){return Math.max(e,Math.min(n,s))}function zv(s,e){return(s%e+e)%e}function Nd(s,e,n){return(1-n)*s+n*e}function Da(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ln(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Pt{constructor(e=0,n=0){Pt.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,r=this.y,l=e.elements;return this.x=l[0]*n+l[3]*r+l[6],this.y=l[1]*n+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(Dn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y;return n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const r=Math.cos(n),l=Math.sin(n),d=this.x-e.x,u=this.y-e.y;return this.x=d*r-u*l+e.x,this.y=d*l+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pt{constructor(e,n,r,l,d,u,h,p,g){pt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,r,l,d,u,h,p,g)}set(e,n,r,l,d,u,h,p,g){const y=this.elements;return y[0]=e,y[1]=l,y[2]=h,y[3]=n,y[4]=d,y[5]=p,y[6]=r,y[7]=u,y[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(e,n,r){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,l=n.elements,d=this.elements,u=r[0],h=r[3],p=r[6],g=r[1],y=r[4],_=r[7],v=r[2],E=r[5],w=r[8],b=l[0],S=l[3],m=l[6],I=l[1],D=l[4],C=l[7],Q=l[2],B=l[5],O=l[8];return d[0]=u*b+h*I+p*Q,d[3]=u*S+h*D+p*B,d[6]=u*m+h*C+p*O,d[1]=g*b+y*I+_*Q,d[4]=g*S+y*D+_*B,d[7]=g*m+y*C+_*O,d[2]=v*b+E*I+w*Q,d[5]=v*S+E*D+w*B,d[8]=v*m+E*C+w*O,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[1],l=e[2],d=e[3],u=e[4],h=e[5],p=e[6],g=e[7],y=e[8];return n*u*y-n*h*g-r*d*y+r*h*p+l*d*g-l*u*p}invert(){const e=this.elements,n=e[0],r=e[1],l=e[2],d=e[3],u=e[4],h=e[5],p=e[6],g=e[7],y=e[8],_=y*u-h*g,v=h*p-y*d,E=g*d-u*p,w=n*_+r*v+l*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/w;return e[0]=_*b,e[1]=(l*g-y*r)*b,e[2]=(h*r-l*u)*b,e[3]=v*b,e[4]=(y*n-l*p)*b,e[5]=(l*d-h*n)*b,e[6]=E*b,e[7]=(r*p-g*n)*b,e[8]=(u*n-r*d)*b,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,r,l,d,u,h){const p=Math.cos(d),g=Math.sin(d);return this.set(r*p,r*g,-r*(p*u+g*h)+u+e,-l*g,l*p,-l*(-g*u+p*h)+h+n,0,0,1),this}scale(e,n){return this.premultiply(Cd.makeScale(e,n)),this}rotate(e){return this.premultiply(Cd.makeRotation(-e)),this}translate(e,n){return this.premultiply(Cd.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,r=e.elements;for(let l=0;l<9;l++)if(n[l]!==r[l])return!1;return!0}fromArray(e,n=0){for(let r=0;r<9;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Cd=new pt;function Rx(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Il(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Vv(){const s=Il("canvas");return s.style.display="block",s}const Qp={};function Ba(s){s in Qp||(Qp[s]=!0,console.warn(s))}function Hv(s,e,n){return new Promise(function(r,l){function d(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:l();break;case s.TIMEOUT_EXPIRED:setTimeout(d,n);break;default:r()}}setTimeout(d,n)})}function Gv(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wv(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const wt={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(s,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===It&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===It&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mr?Ol:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,n){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function $i(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Hs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Jp=[.64,.33,.3,.6,.15,.06],em=[.2126,.7152,.0722],tm=[.3127,.329],nm=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),im=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);wt.define({[Zs]:{primaries:Jp,whitePoint:tm,transfer:Ol,toXYZ:nm,fromXYZ:im,luminanceCoefficients:em,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:Jp,whitePoint:tm,transfer:It,toXYZ:nm,fromXYZ:im,luminanceCoefficients:em,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}});let Ts;class Xv{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ts===void 0&&(Ts=Il("canvas")),Ts.width=e.width,Ts.height=e.height;const r=Ts.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ts}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Il("canvas");n.width=e.width,n.height=e.height;const r=n.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),d=l.data;for(let u=0;u<d.length;u++)d[u]=$i(d[u]/255)*255;return r.putImageData(l,0,0),n}else if(e.data){const n=e.data.slice(0);for(let r=0;r<n.length;r++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[r]=Math.floor($i(n[r]/255)*255):n[r]=$i(n[r]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qv=0;class Px{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qv++}),this.uuid=Xa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let d;if(Array.isArray(l)){d=[];for(let u=0,h=l.length;u<h;u++)l[u].isDataTexture?d.push(Rd(l[u].image)):d.push(Rd(l[u]))}else d=Rd(l);r.url=d}return n||(e.images[this.uuid]=r),r}}function Rd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xv.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $v=0;class In extends Qs{constructor(e=In.DEFAULT_IMAGE,n=In.DEFAULT_MAPPING,r=Qr,l=Qr,d=Ti,u=Jr,h=mi,p=Yi,g=In.DEFAULT_ANISOTROPY,y=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=Xa(),this.name="",this.source=new Px(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=d,this.minFilter=u,this.anisotropy=g,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=y,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gu:e.x=e.x-Math.floor(e.x);break;case Qr:e.x=e.x<0?0:1;break;case vu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gu:e.y=e.y-Math.floor(e.y);break;case Qr:e.y=e.y<0?0:1;break;case vu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=gx;In.DEFAULT_ANISOTROPY=1;class qt{constructor(e=0,n=0,r=0,l=1){qt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,r,l){return this.x=e,this.y=n,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,r=this.y,l=this.z,d=this.w,u=e.elements;return this.x=u[0]*n+u[4]*r+u[8]*l+u[12]*d,this.y=u[1]*n+u[5]*r+u[9]*l+u[13]*d,this.z=u[2]*n+u[6]*r+u[10]*l+u[14]*d,this.w=u[3]*n+u[7]*r+u[11]*l+u[15]*d,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,r,l,d;const p=e.elements,g=p[0],y=p[4],_=p[8],v=p[1],E=p[5],w=p[9],b=p[2],S=p[6],m=p[10];if(Math.abs(y-v)<.01&&Math.abs(_-b)<.01&&Math.abs(w-S)<.01){if(Math.abs(y+v)<.1&&Math.abs(_+b)<.1&&Math.abs(w+S)<.1&&Math.abs(g+E+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const D=(g+1)/2,C=(E+1)/2,Q=(m+1)/2,B=(y+v)/4,O=(_+b)/4,V=(w+S)/4;return D>C&&D>Q?D<.01?(r=0,l=.707106781,d=.707106781):(r=Math.sqrt(D),l=B/r,d=O/r):C>Q?C<.01?(r=.707106781,l=0,d=.707106781):(l=Math.sqrt(C),r=B/l,d=V/l):Q<.01?(r=.707106781,l=.707106781,d=0):(d=Math.sqrt(Q),r=O/d,l=V/d),this.set(r,l,d,n),this}let I=Math.sqrt((S-w)*(S-w)+(_-b)*(_-b)+(v-y)*(v-y));return Math.abs(I)<.001&&(I=1),this.x=(S-w)/I,this.y=(_-b)/I,this.z=(v-y)/I,this.w=Math.acos((g+E+m-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this.w=e.w+(n.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yv extends Qs{constructor(e=1,n=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new qt(0,0,e,n),this.scissorTest=!1,this.viewport=new qt(0,0,e,n);const l={width:e,height:n,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const d=new In(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);d.flipY=!1,d.generateMipmaps=r.generateMipmaps,d.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let h=0;h<u;h++)this.textures[h]=d.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,r=1){if(this.width!==e||this.height!==n||this.depth!==r){this.width=e,this.height=n,this.depth=r;for(let l=0,d=this.textures.length;l<d;l++)this.textures[l].image.width=e,this.textures[l].image.height=n,this.textures[l].image.depth=r;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,l=e.textures.length;r<l;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new Px(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ts extends Yv{constructor(e=1,n=1,r={}){super(e,n,r),this.isWebGLRenderTarget=!0}}class Lx extends In{constructor(e=null,n=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:r,depth:l},this.magFilter=gi,this.minFilter=gi,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kv extends In{constructor(e=null,n=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:r,depth:l},this.magFilter=gi,this.minFilter=gi,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qa{constructor(e=0,n=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=r,this._w=l}static slerpFlat(e,n,r,l,d,u,h){let p=r[l+0],g=r[l+1],y=r[l+2],_=r[l+3];const v=d[u+0],E=d[u+1],w=d[u+2],b=d[u+3];if(h===0){e[n+0]=p,e[n+1]=g,e[n+2]=y,e[n+3]=_;return}if(h===1){e[n+0]=v,e[n+1]=E,e[n+2]=w,e[n+3]=b;return}if(_!==b||p!==v||g!==E||y!==w){let S=1-h;const m=p*v+g*E+y*w+_*b,I=m>=0?1:-1,D=1-m*m;if(D>Number.EPSILON){const Q=Math.sqrt(D),B=Math.atan2(Q,m*I);S=Math.sin(S*B)/Q,h=Math.sin(h*B)/Q}const C=h*I;if(p=p*S+v*C,g=g*S+E*C,y=y*S+w*C,_=_*S+b*C,S===1-h){const Q=1/Math.sqrt(p*p+g*g+y*y+_*_);p*=Q,g*=Q,y*=Q,_*=Q}}e[n]=p,e[n+1]=g,e[n+2]=y,e[n+3]=_}static multiplyQuaternionsFlat(e,n,r,l,d,u){const h=r[l],p=r[l+1],g=r[l+2],y=r[l+3],_=d[u],v=d[u+1],E=d[u+2],w=d[u+3];return e[n]=h*w+y*_+p*E-g*v,e[n+1]=p*w+y*v+g*_-h*E,e[n+2]=g*w+y*E+h*v-p*_,e[n+3]=y*w-h*_-p*v-g*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,r,l){return this._x=e,this._y=n,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const r=e._x,l=e._y,d=e._z,u=e._order,h=Math.cos,p=Math.sin,g=h(r/2),y=h(l/2),_=h(d/2),v=p(r/2),E=p(l/2),w=p(d/2);switch(u){case"XYZ":this._x=v*y*_+g*E*w,this._y=g*E*_-v*y*w,this._z=g*y*w+v*E*_,this._w=g*y*_-v*E*w;break;case"YXZ":this._x=v*y*_+g*E*w,this._y=g*E*_-v*y*w,this._z=g*y*w-v*E*_,this._w=g*y*_+v*E*w;break;case"ZXY":this._x=v*y*_-g*E*w,this._y=g*E*_+v*y*w,this._z=g*y*w+v*E*_,this._w=g*y*_-v*E*w;break;case"ZYX":this._x=v*y*_-g*E*w,this._y=g*E*_+v*y*w,this._z=g*y*w-v*E*_,this._w=g*y*_+v*E*w;break;case"YZX":this._x=v*y*_+g*E*w,this._y=g*E*_+v*y*w,this._z=g*y*w-v*E*_,this._w=g*y*_-v*E*w;break;case"XZY":this._x=v*y*_-g*E*w,this._y=g*E*_-v*y*w,this._z=g*y*w+v*E*_,this._w=g*y*_+v*E*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const r=n/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,r=n[0],l=n[4],d=n[8],u=n[1],h=n[5],p=n[9],g=n[2],y=n[6],_=n[10],v=r+h+_;if(v>0){const E=.5/Math.sqrt(v+1);this._w=.25/E,this._x=(y-p)*E,this._y=(d-g)*E,this._z=(u-l)*E}else if(r>h&&r>_){const E=2*Math.sqrt(1+r-h-_);this._w=(y-p)/E,this._x=.25*E,this._y=(l+u)/E,this._z=(d+g)/E}else if(h>_){const E=2*Math.sqrt(1+h-r-_);this._w=(d-g)/E,this._x=(l+u)/E,this._y=.25*E,this._z=(p+y)/E}else{const E=2*Math.sqrt(1+_-r-h);this._w=(u-l)/E,this._x=(d+g)/E,this._y=(p+y)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let r=e.dot(n)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dn(this.dot(e),-1,1)))}rotateTowards(e,n){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,n/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const r=e._x,l=e._y,d=e._z,u=e._w,h=n._x,p=n._y,g=n._z,y=n._w;return this._x=r*y+u*h+l*g-d*p,this._y=l*y+u*p+d*h-r*g,this._z=d*y+u*g+r*p-l*h,this._w=u*y-r*h-l*p-d*g,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const r=this._x,l=this._y,d=this._z,u=this._w;let h=u*e._w+r*e._x+l*e._y+d*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=u,this._x=r,this._y=l,this._z=d,this;const p=1-h*h;if(p<=Number.EPSILON){const E=1-n;return this._w=E*u+n*this._w,this._x=E*r+n*this._x,this._y=E*l+n*this._y,this._z=E*d+n*this._z,this.normalize(),this}const g=Math.sqrt(p),y=Math.atan2(g,h),_=Math.sin((1-n)*y)/g,v=Math.sin(n*y)/g;return this._w=u*_+this._w*v,this._x=r*_+this._x*v,this._y=l*_+this._y*v,this._z=d*_+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,n,r){return this.copy(e).slerp(n,r)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),d=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),d*Math.sin(n),d*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ne{constructor(e=0,n=0,r=0){ne.prototype.isVector3=!0,this.x=e,this.y=n,this.z=r}set(e,n,r){return r===void 0&&(r=this.z),this.x=e,this.y=n,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(rm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(rm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,r=this.y,l=this.z,d=e.elements;return this.x=d[0]*n+d[3]*r+d[6]*l,this.y=d[1]*n+d[4]*r+d[7]*l,this.z=d[2]*n+d[5]*r+d[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,r=this.y,l=this.z,d=e.elements,u=1/(d[3]*n+d[7]*r+d[11]*l+d[15]);return this.x=(d[0]*n+d[4]*r+d[8]*l+d[12])*u,this.y=(d[1]*n+d[5]*r+d[9]*l+d[13])*u,this.z=(d[2]*n+d[6]*r+d[10]*l+d[14])*u,this}applyQuaternion(e){const n=this.x,r=this.y,l=this.z,d=e.x,u=e.y,h=e.z,p=e.w,g=2*(u*l-h*r),y=2*(h*n-d*l),_=2*(d*r-u*n);return this.x=n+p*g+u*_-h*y,this.y=r+p*y+h*g-d*_,this.z=l+p*_+d*y-u*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,r=this.y,l=this.z,d=e.elements;return this.x=d[0]*n+d[4]*r+d[8]*l,this.y=d[1]*n+d[5]*r+d[9]*l,this.z=d[2]*n+d[6]*r+d[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const r=e.x,l=e.y,d=e.z,u=n.x,h=n.y,p=n.z;return this.x=l*p-d*h,this.y=d*u-r*p,this.z=r*h-l*u,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const r=e.dot(this)/n;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Pd.copy(this).projectOnVector(e),this.sub(Pd)}reflect(e){return this.sub(Pd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(Dn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return n*n+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,r){const l=Math.sin(n)*e;return this.x=l*Math.sin(r),this.y=Math.cos(n)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,r){return this.x=e*Math.sin(n),this.y=r,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=r,this.z=l,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(e),this.y=n,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pd=new ne,rm=new qa;class $a{constructor(e=new ne(1/0,1/0,1/0),n=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n+=3)this.expandByPoint(ui.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,r=e.count;n<r;n++)this.expandByPoint(ui.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const r=ui.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const d=r.getAttribute("position");if(n===!0&&d!==void 0&&e.isInstancedMesh!==!0)for(let u=0,h=d.count;u<h;u++)e.isMesh===!0?e.getVertexPosition(u,ui):ui.fromBufferAttribute(d,u),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),rl.copy(r.boundingBox)),rl.applyMatrix4(e.matrixWorld),this.union(rl)}const l=e.children;for(let d=0,u=l.length;d<u;d++)this.expandByObject(l[d],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,r;return e.normal.x>0?(n=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),n<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fa),sl.subVectors(this.max,Fa),As.subVectors(e.a,Fa),Ns.subVectors(e.b,Fa),Cs.subVectors(e.c,Fa),xr.subVectors(Ns,As),gr.subVectors(Cs,Ns),Vr.subVectors(As,Cs);let n=[0,-xr.z,xr.y,0,-gr.z,gr.y,0,-Vr.z,Vr.y,xr.z,0,-xr.x,gr.z,0,-gr.x,Vr.z,0,-Vr.x,-xr.y,xr.x,0,-gr.y,gr.x,0,-Vr.y,Vr.x,0];return!Ld(n,As,Ns,Cs,sl)||(n=[1,0,0,0,1,0,0,0,1],!Ld(n,As,Ns,Cs,sl))?!1:(al.crossVectors(xr,gr),n=[al.x,al.y,al.z],Ld(n,As,Ns,Cs,sl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ji=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],ui=new ne,rl=new $a,As=new ne,Ns=new ne,Cs=new ne,xr=new ne,gr=new ne,Vr=new ne,Fa=new ne,sl=new ne,al=new ne,Hr=new ne;function Ld(s,e,n,r,l){for(let d=0,u=s.length-3;d<=u;d+=3){Hr.fromArray(s,d);const h=l.x*Math.abs(Hr.x)+l.y*Math.abs(Hr.y)+l.z*Math.abs(Hr.z),p=e.dot(Hr),g=n.dot(Hr),y=r.dot(Hr);if(Math.max(-Math.max(p,g,y),Math.min(p,g,y))>h)return!1}return!0}const Zv=new $a,Ia=new ne,Dd=new ne;class Bl{constructor(e=new ne,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const r=this.center;n!==void 0?r.copy(n):Zv.setFromPoints(e).getCenter(r);let l=0;for(let d=0,u=e.length;d<u;d++)l=Math.max(l,r.distanceToSquared(e[d]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const r=this.center.distanceToSquared(e);return n.copy(e),r>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ia.subVectors(e,this.center);const n=Ia.lengthSq();if(n>this.radius*this.radius){const r=Math.sqrt(n),l=(r-this.radius)*.5;this.center.addScaledVector(Ia,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ia.copy(e.center).add(Dd)),this.expandByPoint(Ia.copy(e.center).sub(Dd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Oi=new ne,Fd=new ne,ol=new ne,vr=new ne,Id=new ne,ll=new ne,Ud=new ne;class sf{constructor(e=new ne,n=new ne(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const r=n.dot(this.direction);return r<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Oi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,n),Oi.distanceToSquared(e))}distanceSqToSegment(e,n,r,l){Fd.copy(e).add(n).multiplyScalar(.5),ol.copy(n).sub(e).normalize(),vr.copy(this.origin).sub(Fd);const d=e.distanceTo(n)*.5,u=-this.direction.dot(ol),h=vr.dot(this.direction),p=-vr.dot(ol),g=vr.lengthSq(),y=Math.abs(1-u*u);let _,v,E,w;if(y>0)if(_=u*p-h,v=u*h-p,w=d*y,_>=0)if(v>=-w)if(v<=w){const b=1/y;_*=b,v*=b,E=_*(_+u*v+2*h)+v*(u*_+v+2*p)+g}else v=d,_=Math.max(0,-(u*v+h)),E=-_*_+v*(v+2*p)+g;else v=-d,_=Math.max(0,-(u*v+h)),E=-_*_+v*(v+2*p)+g;else v<=-w?(_=Math.max(0,-(-u*d+h)),v=_>0?-d:Math.min(Math.max(-d,-p),d),E=-_*_+v*(v+2*p)+g):v<=w?(_=0,v=Math.min(Math.max(-d,-p),d),E=v*(v+2*p)+g):(_=Math.max(0,-(u*d+h)),v=_>0?d:Math.min(Math.max(-d,-p),d),E=-_*_+v*(v+2*p)+g);else v=u>0?-d:d,_=Math.max(0,-(u*v+h)),E=-_*_+v*(v+2*p)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(Fd).addScaledVector(ol,v),E}intersectSphere(e,n){Oi.subVectors(e.center,this.origin);const r=Oi.dot(this.direction),l=Oi.dot(Oi)-r*r,d=e.radius*e.radius;if(l>d)return null;const u=Math.sqrt(d-l),h=r-u,p=r+u;return p<0?null:h<0?this.at(p,n):this.at(h,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/n;return r>=0?r:null}intersectPlane(e,n){const r=this.distanceToPlane(e);return r===null?null:this.at(r,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let r,l,d,u,h,p;const g=1/this.direction.x,y=1/this.direction.y,_=1/this.direction.z,v=this.origin;return g>=0?(r=(e.min.x-v.x)*g,l=(e.max.x-v.x)*g):(r=(e.max.x-v.x)*g,l=(e.min.x-v.x)*g),y>=0?(d=(e.min.y-v.y)*y,u=(e.max.y-v.y)*y):(d=(e.max.y-v.y)*y,u=(e.min.y-v.y)*y),r>u||d>l||((d>r||isNaN(r))&&(r=d),(u<l||isNaN(l))&&(l=u),_>=0?(h=(e.min.z-v.z)*_,p=(e.max.z-v.z)*_):(h=(e.max.z-v.z)*_,p=(e.min.z-v.z)*_),r>p||h>l)||((h>r||r!==r)&&(r=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(r>=0?r:l,n)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,n,r,l,d){Id.subVectors(n,e),ll.subVectors(r,e),Ud.crossVectors(Id,ll);let u=this.direction.dot(Ud),h;if(u>0){if(l)return null;h=1}else if(u<0)h=-1,u=-u;else return null;vr.subVectors(this.origin,e);const p=h*this.direction.dot(ll.crossVectors(vr,ll));if(p<0)return null;const g=h*this.direction.dot(Id.cross(vr));if(g<0||p+g>u)return null;const y=-h*vr.dot(Ud);return y<0?null:this.at(y/u,d)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vt{constructor(e,n,r,l,d,u,h,p,g,y,_,v,E,w,b,S){Vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,r,l,d,u,h,p,g,y,_,v,E,w,b,S)}set(e,n,r,l,d,u,h,p,g,y,_,v,E,w,b,S){const m=this.elements;return m[0]=e,m[4]=n,m[8]=r,m[12]=l,m[1]=d,m[5]=u,m[9]=h,m[13]=p,m[2]=g,m[6]=y,m[10]=_,m[14]=v,m[3]=E,m[7]=w,m[11]=b,m[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vt().fromArray(this.elements)}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(e){const n=this.elements,r=e.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,r){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,n,r){return this.set(e.x,n.x,r.x,0,e.y,n.y,r.y,0,e.z,n.z,r.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,r=e.elements,l=1/Rs.setFromMatrixColumn(e,0).length(),d=1/Rs.setFromMatrixColumn(e,1).length(),u=1/Rs.setFromMatrixColumn(e,2).length();return n[0]=r[0]*l,n[1]=r[1]*l,n[2]=r[2]*l,n[3]=0,n[4]=r[4]*d,n[5]=r[5]*d,n[6]=r[6]*d,n[7]=0,n[8]=r[8]*u,n[9]=r[9]*u,n[10]=r[10]*u,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,r=e.x,l=e.y,d=e.z,u=Math.cos(r),h=Math.sin(r),p=Math.cos(l),g=Math.sin(l),y=Math.cos(d),_=Math.sin(d);if(e.order==="XYZ"){const v=u*y,E=u*_,w=h*y,b=h*_;n[0]=p*y,n[4]=-p*_,n[8]=g,n[1]=E+w*g,n[5]=v-b*g,n[9]=-h*p,n[2]=b-v*g,n[6]=w+E*g,n[10]=u*p}else if(e.order==="YXZ"){const v=p*y,E=p*_,w=g*y,b=g*_;n[0]=v+b*h,n[4]=w*h-E,n[8]=u*g,n[1]=u*_,n[5]=u*y,n[9]=-h,n[2]=E*h-w,n[6]=b+v*h,n[10]=u*p}else if(e.order==="ZXY"){const v=p*y,E=p*_,w=g*y,b=g*_;n[0]=v-b*h,n[4]=-u*_,n[8]=w+E*h,n[1]=E+w*h,n[5]=u*y,n[9]=b-v*h,n[2]=-u*g,n[6]=h,n[10]=u*p}else if(e.order==="ZYX"){const v=u*y,E=u*_,w=h*y,b=h*_;n[0]=p*y,n[4]=w*g-E,n[8]=v*g+b,n[1]=p*_,n[5]=b*g+v,n[9]=E*g-w,n[2]=-g,n[6]=h*p,n[10]=u*p}else if(e.order==="YZX"){const v=u*p,E=u*g,w=h*p,b=h*g;n[0]=p*y,n[4]=b-v*_,n[8]=w*_+E,n[1]=_,n[5]=u*y,n[9]=-h*y,n[2]=-g*y,n[6]=E*_+w,n[10]=v-b*_}else if(e.order==="XZY"){const v=u*p,E=u*g,w=h*p,b=h*g;n[0]=p*y,n[4]=-_,n[8]=g*y,n[1]=v*_+b,n[5]=u*y,n[9]=E*_-w,n[2]=w*_-E,n[6]=h*y,n[10]=b*_+v}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qv,e,Jv)}lookAt(e,n,r){const l=this.elements;return zn.subVectors(e,n),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),_r.crossVectors(r,zn),_r.lengthSq()===0&&(Math.abs(r.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),_r.crossVectors(r,zn)),_r.normalize(),cl.crossVectors(zn,_r),l[0]=_r.x,l[4]=cl.x,l[8]=zn.x,l[1]=_r.y,l[5]=cl.y,l[9]=zn.y,l[2]=_r.z,l[6]=cl.z,l[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,l=n.elements,d=this.elements,u=r[0],h=r[4],p=r[8],g=r[12],y=r[1],_=r[5],v=r[9],E=r[13],w=r[2],b=r[6],S=r[10],m=r[14],I=r[3],D=r[7],C=r[11],Q=r[15],B=l[0],O=l[4],V=l[8],P=l[12],N=l[1],F=l[5],re=l[9],ee=l[13],de=l[2],pe=l[6],G=l[10],fe=l[14],U=l[3],ce=l[7],te=l[11],j=l[15];return d[0]=u*B+h*N+p*de+g*U,d[4]=u*O+h*F+p*pe+g*ce,d[8]=u*V+h*re+p*G+g*te,d[12]=u*P+h*ee+p*fe+g*j,d[1]=y*B+_*N+v*de+E*U,d[5]=y*O+_*F+v*pe+E*ce,d[9]=y*V+_*re+v*G+E*te,d[13]=y*P+_*ee+v*fe+E*j,d[2]=w*B+b*N+S*de+m*U,d[6]=w*O+b*F+S*pe+m*ce,d[10]=w*V+b*re+S*G+m*te,d[14]=w*P+b*ee+S*fe+m*j,d[3]=I*B+D*N+C*de+Q*U,d[7]=I*O+D*F+C*pe+Q*ce,d[11]=I*V+D*re+C*G+Q*te,d[15]=I*P+D*ee+C*fe+Q*j,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[4],l=e[8],d=e[12],u=e[1],h=e[5],p=e[9],g=e[13],y=e[2],_=e[6],v=e[10],E=e[14],w=e[3],b=e[7],S=e[11],m=e[15];return w*(+d*p*_-l*g*_-d*h*v+r*g*v+l*h*E-r*p*E)+b*(+n*p*E-n*g*v+d*u*v-l*u*E+l*g*y-d*p*y)+S*(+n*g*_-n*h*E-d*u*_+r*u*E+d*h*y-r*g*y)+m*(-l*h*y-n*p*_+n*h*v+l*u*_-r*u*v+r*p*y)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=n,l[14]=r),this}invert(){const e=this.elements,n=e[0],r=e[1],l=e[2],d=e[3],u=e[4],h=e[5],p=e[6],g=e[7],y=e[8],_=e[9],v=e[10],E=e[11],w=e[12],b=e[13],S=e[14],m=e[15],I=_*S*g-b*v*g+b*p*E-h*S*E-_*p*m+h*v*m,D=w*v*g-y*S*g-w*p*E+u*S*E+y*p*m-u*v*m,C=y*b*g-w*_*g+w*h*E-u*b*E-y*h*m+u*_*m,Q=w*_*p-y*b*p-w*h*v+u*b*v+y*h*S-u*_*S,B=n*I+r*D+l*C+d*Q;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/B;return e[0]=I*O,e[1]=(b*v*d-_*S*d-b*l*E+r*S*E+_*l*m-r*v*m)*O,e[2]=(h*S*d-b*p*d+b*l*g-r*S*g-h*l*m+r*p*m)*O,e[3]=(_*p*d-h*v*d-_*l*g+r*v*g+h*l*E-r*p*E)*O,e[4]=D*O,e[5]=(y*S*d-w*v*d+w*l*E-n*S*E-y*l*m+n*v*m)*O,e[6]=(w*p*d-u*S*d-w*l*g+n*S*g+u*l*m-n*p*m)*O,e[7]=(u*v*d-y*p*d+y*l*g-n*v*g-u*l*E+n*p*E)*O,e[8]=C*O,e[9]=(w*_*d-y*b*d-w*r*E+n*b*E+y*r*m-n*_*m)*O,e[10]=(u*b*d-w*h*d+w*r*g-n*b*g-u*r*m+n*h*m)*O,e[11]=(y*h*d-u*_*d-y*r*g+n*_*g+u*r*E-n*h*E)*O,e[12]=Q*O,e[13]=(y*b*l-w*_*l+w*r*v-n*b*v-y*r*S+n*_*S)*O,e[14]=(w*h*l-u*b*l-w*r*p+n*b*p+u*r*S-n*h*S)*O,e[15]=(u*_*l-y*h*l+y*r*p-n*_*p-u*r*v+n*h*v)*O,this}scale(e){const n=this.elements,r=e.x,l=e.y,d=e.z;return n[0]*=r,n[4]*=l,n[8]*=d,n[1]*=r,n[5]*=l,n[9]*=d,n[2]*=r,n[6]*=l,n[10]*=d,n[3]*=r,n[7]*=l,n[11]*=d,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,r,l))}makeTranslation(e,n,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const r=Math.cos(n),l=Math.sin(n),d=1-r,u=e.x,h=e.y,p=e.z,g=d*u,y=d*h;return this.set(g*u+r,g*h-l*p,g*p+l*h,0,g*h+l*p,y*h+r,y*p-l*u,0,g*p-l*h,y*p+l*u,d*p*p+r,0,0,0,0,1),this}makeScale(e,n,r){return this.set(e,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,n,r,l,d,u){return this.set(1,r,d,0,e,1,u,0,n,l,1,0,0,0,0,1),this}compose(e,n,r){const l=this.elements,d=n._x,u=n._y,h=n._z,p=n._w,g=d+d,y=u+u,_=h+h,v=d*g,E=d*y,w=d*_,b=u*y,S=u*_,m=h*_,I=p*g,D=p*y,C=p*_,Q=r.x,B=r.y,O=r.z;return l[0]=(1-(b+m))*Q,l[1]=(E+C)*Q,l[2]=(w-D)*Q,l[3]=0,l[4]=(E-C)*B,l[5]=(1-(v+m))*B,l[6]=(S+I)*B,l[7]=0,l[8]=(w+D)*O,l[9]=(S-I)*O,l[10]=(1-(v+b))*O,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,n,r){const l=this.elements;let d=Rs.set(l[0],l[1],l[2]).length();const u=Rs.set(l[4],l[5],l[6]).length(),h=Rs.set(l[8],l[9],l[10]).length();this.determinant()<0&&(d=-d),e.x=l[12],e.y=l[13],e.z=l[14],fi.copy(this);const g=1/d,y=1/u,_=1/h;return fi.elements[0]*=g,fi.elements[1]*=g,fi.elements[2]*=g,fi.elements[4]*=y,fi.elements[5]*=y,fi.elements[6]*=y,fi.elements[8]*=_,fi.elements[9]*=_,fi.elements[10]*=_,n.setFromRotationMatrix(fi),r.x=d,r.y=u,r.z=h,this}makePerspective(e,n,r,l,d,u,h=Xi){const p=this.elements,g=2*d/(n-e),y=2*d/(r-l),_=(n+e)/(n-e),v=(r+l)/(r-l);let E,w;if(h===Xi)E=-(u+d)/(u-d),w=-2*u*d/(u-d);else if(h===Fl)E=-u/(u-d),w=-u*d/(u-d);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=g,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=y,p[9]=v,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=w,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,n,r,l,d,u,h=Xi){const p=this.elements,g=1/(n-e),y=1/(r-l),_=1/(u-d),v=(n+e)*g,E=(r+l)*y;let w,b;if(h===Xi)w=(u+d)*_,b=-2*_;else if(h===Fl)w=d*_,b=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-v,p[1]=0,p[5]=2*y,p[9]=0,p[13]=-E,p[2]=0,p[6]=0,p[10]=b,p[14]=-w,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const n=this.elements,r=e.elements;for(let l=0;l<16;l++)if(n[l]!==r[l])return!1;return!0}fromArray(e,n=0){for(let r=0;r<16;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e[n+9]=r[9],e[n+10]=r[10],e[n+11]=r[11],e[n+12]=r[12],e[n+13]=r[13],e[n+14]=r[14],e[n+15]=r[15],e}}const Rs=new ne,fi=new Vt,Qv=new ne(0,0,0),Jv=new ne(1,1,1),_r=new ne,cl=new ne,zn=new ne,sm=new Vt,am=new qa;class Ni{constructor(e=0,n=0,r=0,l=Ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,r,l=this._order){return this._x=e,this._y=n,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,r=!0){const l=e.elements,d=l[0],u=l[4],h=l[8],p=l[1],g=l[5],y=l[9],_=l[2],v=l[6],E=l[10];switch(n){case"XYZ":this._y=Math.asin(Dn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-y,E),this._z=Math.atan2(-u,d)):(this._x=Math.atan2(v,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Dn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-_,d),this._z=0);break;case"ZXY":this._x=Math.asin(Dn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,E),this._z=Math.atan2(-u,g)):(this._y=0,this._z=Math.atan2(p,d));break;case"ZYX":this._y=Math.asin(-Dn(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,E),this._z=Math.atan2(p,d)):(this._x=0,this._z=Math.atan2(-u,g));break;case"YZX":this._z=Math.asin(Dn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-y,g),this._y=Math.atan2(-_,d)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-Dn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,g),this._y=Math.atan2(h,d)):(this._x=Math.atan2(-y,E),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,r){return sm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sm,n,r)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return am.setFromEuler(this),this.setFromQuaternion(am,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ni.DEFAULT_ORDER="XYZ";class af{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let e_=0;const om=new ne,Ps=new qa,Bi=new Vt,dl=new ne,Ua=new ne,t_=new ne,n_=new qa,lm=new ne(1,0,0),cm=new ne(0,1,0),dm=new ne(0,0,1),um={type:"added"},i_={type:"removed"},Ls={type:"childadded",child:null},kd={type:"childremoved",child:null};class un extends Qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=Xa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();const e=new ne,n=new Ni,r=new qa,l=new ne(1,1,1);function d(){r.setFromEuler(n,!1)}function u(){n.setFromQuaternion(r,void 0,!1)}n._onChange(d),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Vt},normalMatrix:{value:new pt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new af,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ps.setFromAxisAngle(e,n),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,n){return Ps.setFromAxisAngle(e,n),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(lm,e)}rotateY(e){return this.rotateOnAxis(cm,e)}rotateZ(e){return this.rotateOnAxis(dm,e)}translateOnAxis(e,n){return om.copy(e).applyQuaternion(this.quaternion),this.position.add(om.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(lm,e)}translateY(e){return this.translateOnAxis(cm,e)}translateZ(e){return this.translateOnAxis(dm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,n,r){e.isVector3?dl.copy(e):dl.set(e,n,r);const l=this.parent;this.updateWorldMatrix(!0,!1),Ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Ua,dl,this.up):Bi.lookAt(dl,Ua,this.up),this.quaternion.setFromRotationMatrix(Bi),l&&(Bi.extractRotation(l.matrixWorld),Ps.setFromRotationMatrix(Bi),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(um),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(i_),kd.child=e,this.dispatchEvent(kd),kd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(um),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let r=0,l=this.children.length;r<l;r++){const u=this.children[r].getObjectByProperty(e,n);if(u!==void 0)return u}}getObjectsByProperty(e,n,r=[]){this[e]===n&&r.push(this);const l=this.children;for(let d=0,u=l.length;d<u;d++)l[d].getObjectsByProperty(e,n,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,e,t_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,n_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let r=0,l=n.length;r<l;r++)n[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let r=0,l=n.length;r<l;r++)n[r].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let r=0,l=n.length;r<l;r++)n[r].updateMatrixWorld(e)}updateWorldMatrix(e,n){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const l=this.children;for(let d=0,u=l.length;d<u;d++)l[d].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",r={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function d(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=d(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let g=0,y=p.length;g<y;g++){const _=p[g];d(e.shapes,_)}else d(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(d(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,g=this.material.length;p<g;p++)h.push(d(e.materials,this.material[p]));l.material=h}else l.material=d(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(d(e.animations,p))}}if(n){const h=u(e.geometries),p=u(e.materials),g=u(e.textures),y=u(e.images),_=u(e.shapes),v=u(e.skeletons),E=u(e.animations),w=u(e.nodes);h.length>0&&(r.geometries=h),p.length>0&&(r.materials=p),g.length>0&&(r.textures=g),y.length>0&&(r.images=y),_.length>0&&(r.shapes=_),v.length>0&&(r.skeletons=v),E.length>0&&(r.animations=E),w.length>0&&(r.nodes=w)}return r.object=l,r;function u(h){const p=[];for(const g in h){const y=h[g];delete y.metadata,p.push(y)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}un.DEFAULT_UP=new ne(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hi=new ne,zi=new ne,jd=new ne,Vi=new ne,Ds=new ne,Fs=new ne,fm=new ne,Od=new ne,Bd=new ne,zd=new ne,Vd=new qt,Hd=new qt,Gd=new qt;class pi{constructor(e=new ne,n=new ne,r=new ne){this.a=e,this.b=n,this.c=r}static getNormal(e,n,r,l){l.subVectors(r,n),hi.subVectors(e,n),l.cross(hi);const d=l.lengthSq();return d>0?l.multiplyScalar(1/Math.sqrt(d)):l.set(0,0,0)}static getBarycoord(e,n,r,l,d){hi.subVectors(l,n),zi.subVectors(r,n),jd.subVectors(e,n);const u=hi.dot(hi),h=hi.dot(zi),p=hi.dot(jd),g=zi.dot(zi),y=zi.dot(jd),_=u*g-h*h;if(_===0)return d.set(0,0,0),null;const v=1/_,E=(g*p-h*y)*v,w=(u*y-h*p)*v;return d.set(1-E-w,w,E)}static containsPoint(e,n,r,l){return this.getBarycoord(e,n,r,l,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,n,r,l,d,u,h,p){return this.getBarycoord(e,n,r,l,Vi)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(d,Vi.x),p.addScaledVector(u,Vi.y),p.addScaledVector(h,Vi.z),p)}static getInterpolatedAttribute(e,n,r,l,d,u){return Vd.setScalar(0),Hd.setScalar(0),Gd.setScalar(0),Vd.fromBufferAttribute(e,n),Hd.fromBufferAttribute(e,r),Gd.fromBufferAttribute(e,l),u.setScalar(0),u.addScaledVector(Vd,d.x),u.addScaledVector(Hd,d.y),u.addScaledVector(Gd,d.z),u}static isFrontFacing(e,n,r,l){return hi.subVectors(r,n),zi.subVectors(e,n),hi.cross(zi).dot(l)<0}set(e,n,r){return this.a.copy(e),this.b.copy(n),this.c.copy(r),this}setFromPointsAndIndices(e,n,r,l){return this.a.copy(e[n]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,n,r,l){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),hi.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return pi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,r,l,d){return pi.getInterpolation(e,this.a,this.b,this.c,n,r,l,d)}containsPoint(e){return pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const r=this.a,l=this.b,d=this.c;let u,h;Ds.subVectors(l,r),Fs.subVectors(d,r),Od.subVectors(e,r);const p=Ds.dot(Od),g=Fs.dot(Od);if(p<=0&&g<=0)return n.copy(r);Bd.subVectors(e,l);const y=Ds.dot(Bd),_=Fs.dot(Bd);if(y>=0&&_<=y)return n.copy(l);const v=p*_-y*g;if(v<=0&&p>=0&&y<=0)return u=p/(p-y),n.copy(r).addScaledVector(Ds,u);zd.subVectors(e,d);const E=Ds.dot(zd),w=Fs.dot(zd);if(w>=0&&E<=w)return n.copy(d);const b=E*g-p*w;if(b<=0&&g>=0&&w<=0)return h=g/(g-w),n.copy(r).addScaledVector(Fs,h);const S=y*w-E*_;if(S<=0&&_-y>=0&&E-w>=0)return fm.subVectors(d,l),h=(_-y)/(_-y+(E-w)),n.copy(l).addScaledVector(fm,h);const m=1/(S+b+v);return u=b*m,h=v*m,n.copy(r).addScaledVector(Ds,u).addScaledVector(Fs,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Dx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yr={h:0,s:0,l:0},ul={h:0,s:0,l:0};function Wd(s,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(e-s)*6*n:n<1/2?e:n<2/3?s+(e-s)*6*(2/3-n):s}class gt{constructor(e,n,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,r)}set(e,n,r){if(n===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,n,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.toWorkingColorSpace(this,n),this}setRGB(e,n,r,l=wt.workingColorSpace){return this.r=e,this.g=n,this.b=r,wt.toWorkingColorSpace(this,l),this}setHSL(e,n,r,l=wt.workingColorSpace){if(e=zv(e,1),n=Dn(n,0,1),r=Dn(r,0,1),n===0)this.r=this.g=this.b=r;else{const d=r<=.5?r*(1+n):r+n-r*n,u=2*r-d;this.r=Wd(u,d,e+1/3),this.g=Wd(u,d,e),this.b=Wd(u,d,e-1/3)}return wt.toWorkingColorSpace(this,l),this}setStyle(e,n=ei){function r(d){d!==void 0&&parseFloat(d)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let d;const u=l[1],h=l[2];switch(u){case"rgb":case"rgba":if(d=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(d[4]),this.setRGB(Math.min(255,parseInt(d[1],10))/255,Math.min(255,parseInt(d[2],10))/255,Math.min(255,parseInt(d[3],10))/255,n);if(d=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(d[4]),this.setRGB(Math.min(100,parseInt(d[1],10))/100,Math.min(100,parseInt(d[2],10))/100,Math.min(100,parseInt(d[3],10))/100,n);break;case"hsl":case"hsla":if(d=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(d[4]),this.setHSL(parseFloat(d[1])/360,parseFloat(d[2])/100,parseFloat(d[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const d=l[1],u=d.length;if(u===3)return this.setRGB(parseInt(d.charAt(0),16)/15,parseInt(d.charAt(1),16)/15,parseInt(d.charAt(2),16)/15,n);if(u===6)return this.setHex(parseInt(d,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=ei){const r=Dx[e.toLowerCase()];return r!==void 0?this.setHex(r,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return wt.fromWorkingColorSpace(yn.copy(this),e),Math.round(Dn(yn.r*255,0,255))*65536+Math.round(Dn(yn.g*255,0,255))*256+Math.round(Dn(yn.b*255,0,255))}getHexString(e=ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=wt.workingColorSpace){wt.fromWorkingColorSpace(yn.copy(this),n);const r=yn.r,l=yn.g,d=yn.b,u=Math.max(r,l,d),h=Math.min(r,l,d);let p,g;const y=(h+u)/2;if(h===u)p=0,g=0;else{const _=u-h;switch(g=y<=.5?_/(u+h):_/(2-u-h),u){case r:p=(l-d)/_+(l<d?6:0);break;case l:p=(d-r)/_+2;break;case d:p=(r-l)/_+4;break}p/=6}return e.h=p,e.s=g,e.l=y,e}getRGB(e,n=wt.workingColorSpace){return wt.fromWorkingColorSpace(yn.copy(this),n),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=ei){wt.fromWorkingColorSpace(yn.copy(this),e);const n=yn.r,r=yn.g,l=yn.b;return e!==ei?`color(${e} ${n.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,n,r){return this.getHSL(yr),this.setHSL(yr.h+e,yr.s+n,yr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,r){return this.r=e.r+(n.r-e.r)*r,this.g=e.g+(n.g-e.g)*r,this.b=e.b+(n.b-e.b)*r,this}lerpHSL(e,n){this.getHSL(yr),e.getHSL(ul);const r=Nd(yr.h,ul.h,n),l=Nd(yr.s,ul.s,n),d=Nd(yr.l,ul.l,n);return this.setHSL(r,l,d),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,r=this.g,l=this.b,d=e.elements;return this.r=d[0]*n+d[3]*r+d[6]*l,this.g=d[1]*n+d[4]*r+d[7]*l,this.b=d[2]*n+d[5]*r+d[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new gt;gt.NAMES=Dx;let r_=0;class Js extends Qs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r_++}),this.uuid=Xa(),this.name="",this.blending=zs,this.side=Tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=au,this.blendDst=ou,this.blendEquation=Kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const r=e[n];if(r===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const l=this[n];if(l===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[n]=r}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(r.blending=this.blending),this.side!==Tr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==au&&(r.blendSrc=this.blendSrc),this.blendDst!==ou&&(r.blendDst=this.blendDst),this.blendEquation!==Kr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yp&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(d){const u=[];for(const h in d){const p=d[h];delete p.metadata,u.push(p)}return u}if(n){const d=l(e.textures),u=l(e.images);d.length>0&&(r.textures=d),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let r=null;if(n!==null){const l=n.length;r=new Array(l);for(let d=0;d!==l;++d)r[d]=n[d].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Fx extends Js{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=xx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zt=new ne,fl=new Pt;class Ai{constructor(e,n,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=r,this.usage=Kp,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,r){e*=this.itemSize,r*=n.itemSize;for(let l=0,d=this.itemSize;l<d;l++)this.array[e+l]=n.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,r=this.count;n<r;n++)fl.fromBufferAttribute(this,n),fl.applyMatrix3(e),this.setXY(n,fl.x,fl.y);else if(this.itemSize===3)for(let n=0,r=this.count;n<r;n++)Zt.fromBufferAttribute(this,n),Zt.applyMatrix3(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let n=0,r=this.count;n<r;n++)Zt.fromBufferAttribute(this,n),Zt.applyMatrix4(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let n=0,r=this.count;n<r;n++)Zt.fromBufferAttribute(this,n),Zt.applyNormalMatrix(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let n=0,r=this.count;n<r;n++)Zt.fromBufferAttribute(this,n),Zt.transformDirection(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let r=this.array[e*this.itemSize+n];return this.normalized&&(r=Da(r,this.array)),r}setComponent(e,n,r){return this.normalized&&(r=Ln(r,this.array)),this.array[e*this.itemSize+n]=r,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Da(n,this.array)),n}setX(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Da(n,this.array)),n}setY(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Da(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Da(n,this.array)),n}setW(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,r){return e*=this.itemSize,this.normalized&&(n=Ln(n,this.array),r=Ln(r,this.array)),this.array[e+0]=n,this.array[e+1]=r,this}setXYZ(e,n,r,l){return e*=this.itemSize,this.normalized&&(n=Ln(n,this.array),r=Ln(r,this.array),l=Ln(l,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,n,r,l,d){return e*=this.itemSize,this.normalized&&(n=Ln(n,this.array),r=Ln(r,this.array),l=Ln(l,this.array),d=Ln(d,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=d,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kp&&(e.usage=this.usage),e}}class Ix extends Ai{constructor(e,n,r){super(new Uint16Array(e),n,r)}}class Ux extends Ai{constructor(e,n,r){super(new Uint32Array(e),n,r)}}class fn extends Ai{constructor(e,n,r){super(new Float32Array(e),n,r)}}let s_=0;const Jn=new Vt,Xd=new un,Is=new ne,Vn=new $a,ka=new $a,ln=new ne;class vi extends Qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s_++}),this.uuid=Xa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rx(e)?Ux:Ix)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,r=0){this.groups.push({start:e,count:n,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const d=new pt().getNormalMatrix(e);r.applyNormalMatrix(d),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,n,r){return Jn.makeTranslation(e,n,r),this.applyMatrix4(Jn),this}scale(e,n,r){return Jn.makeScale(e,n,r),this.applyMatrix4(Jn),this}lookAt(e){return Xd.lookAt(e),Xd.updateMatrix(),this.applyMatrix4(Xd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const r=[];for(let l=0,d=e.length;l<d;l++){const u=e[l];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new fn(r,3))}else{for(let r=0,l=n.count;r<l;r++){const d=e[r];n.setXYZ(r,d.x,d.y,d.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $a);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let r=0,l=n.length;r<l;r++){const d=n[r];Vn.setFromBufferAttribute(d),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bl);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){const r=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),n)for(let d=0,u=n.length;d<u;d++){const h=n[d];ka.setFromBufferAttribute(h),this.morphTargetsRelative?(ln.addVectors(Vn.min,ka.min),Vn.expandByPoint(ln),ln.addVectors(Vn.max,ka.max),Vn.expandByPoint(ln)):(Vn.expandByPoint(ka.min),Vn.expandByPoint(ka.max))}Vn.getCenter(r);let l=0;for(let d=0,u=e.count;d<u;d++)ln.fromBufferAttribute(e,d),l=Math.max(l,r.distanceToSquared(ln));if(n)for(let d=0,u=n.length;d<u;d++){const h=n[d],p=this.morphTargetsRelative;for(let g=0,y=h.count;g<y;g++)ln.fromBufferAttribute(h,g),p&&(Is.fromBufferAttribute(e,g),ln.add(Is)),l=Math.max(l,r.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=n.position,l=n.normal,d=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ai(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),h=[],p=[];for(let V=0;V<r.count;V++)h[V]=new ne,p[V]=new ne;const g=new ne,y=new ne,_=new ne,v=new Pt,E=new Pt,w=new Pt,b=new ne,S=new ne;function m(V,P,N){g.fromBufferAttribute(r,V),y.fromBufferAttribute(r,P),_.fromBufferAttribute(r,N),v.fromBufferAttribute(d,V),E.fromBufferAttribute(d,P),w.fromBufferAttribute(d,N),y.sub(g),_.sub(g),E.sub(v),w.sub(v);const F=1/(E.x*w.y-w.x*E.y);isFinite(F)&&(b.copy(y).multiplyScalar(w.y).addScaledVector(_,-E.y).multiplyScalar(F),S.copy(_).multiplyScalar(E.x).addScaledVector(y,-w.x).multiplyScalar(F),h[V].add(b),h[P].add(b),h[N].add(b),p[V].add(S),p[P].add(S),p[N].add(S))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let V=0,P=I.length;V<P;++V){const N=I[V],F=N.start,re=N.count;for(let ee=F,de=F+re;ee<de;ee+=3)m(e.getX(ee+0),e.getX(ee+1),e.getX(ee+2))}const D=new ne,C=new ne,Q=new ne,B=new ne;function O(V){Q.fromBufferAttribute(l,V),B.copy(Q);const P=h[V];D.copy(P),D.sub(Q.multiplyScalar(Q.dot(P))).normalize(),C.crossVectors(B,P);const F=C.dot(p[V])<0?-1:1;u.setXYZW(V,D.x,D.y,D.z,F)}for(let V=0,P=I.length;V<P;++V){const N=I[V],F=N.start,re=N.count;for(let ee=F,de=F+re;ee<de;ee+=3)O(e.getX(ee+0)),O(e.getX(ee+1)),O(e.getX(ee+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ai(new Float32Array(n.count*3),3),this.setAttribute("normal",r);else for(let v=0,E=r.count;v<E;v++)r.setXYZ(v,0,0,0);const l=new ne,d=new ne,u=new ne,h=new ne,p=new ne,g=new ne,y=new ne,_=new ne;if(e)for(let v=0,E=e.count;v<E;v+=3){const w=e.getX(v+0),b=e.getX(v+1),S=e.getX(v+2);l.fromBufferAttribute(n,w),d.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),y.subVectors(u,d),_.subVectors(l,d),y.cross(_),h.fromBufferAttribute(r,w),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),h.add(y),p.add(y),g.add(y),r.setXYZ(w,h.x,h.y,h.z),r.setXYZ(b,p.x,p.y,p.z),r.setXYZ(S,g.x,g.y,g.z)}else for(let v=0,E=n.count;v<E;v+=3)l.fromBufferAttribute(n,v+0),d.fromBufferAttribute(n,v+1),u.fromBufferAttribute(n,v+2),y.subVectors(u,d),_.subVectors(l,d),y.cross(_),r.setXYZ(v+0,y.x,y.y,y.z),r.setXYZ(v+1,y.x,y.y,y.z),r.setXYZ(v+2,y.x,y.y,y.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,r=e.count;n<r;n++)ln.fromBufferAttribute(e,n),ln.normalize(),e.setXYZ(n,ln.x,ln.y,ln.z)}toNonIndexed(){function e(h,p){const g=h.array,y=h.itemSize,_=h.normalized,v=new g.constructor(p.length*y);let E=0,w=0;for(let b=0,S=p.length;b<S;b++){h.isInterleavedBufferAttribute?E=p[b]*h.data.stride+h.offset:E=p[b]*y;for(let m=0;m<y;m++)v[w++]=g[E++]}return new Ai(v,y,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new vi,r=this.index.array,l=this.attributes;for(const h in l){const p=l[h],g=e(p,r);n.setAttribute(h,g)}const d=this.morphAttributes;for(const h in d){const p=[],g=d[h];for(let y=0,_=g.length;y<_;y++){const v=g[y],E=e(v,r);p.push(E)}n.morphAttributes[h]=p}n.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let h=0,p=u.length;h<p;h++){const g=u[h];n.addGroup(g.start,g.count,g.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const r=this.attributes;for(const p in r){const g=r[p];e.data.attributes[p]=g.toJSON(e.data)}const l={};let d=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],y=[];for(let _=0,v=g.length;_<v;_++){const E=g[_];y.push(E.toJSON(e.data))}y.length>0&&(l[p]=y,d=!0)}d&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(n));const l=e.attributes;for(const g in l){const y=l[g];this.setAttribute(g,y.clone(n))}const d=e.morphAttributes;for(const g in d){const y=[],_=d[g];for(let v=0,E=_.length;v<E;v++)y.push(_[v].clone(n));this.morphAttributes[g]=y}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let g=0,y=u.length;g<y;g++){const _=u[g];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hm=new Vt,Gr=new sf,hl=new Bl,pm=new ne,pl=new ne,ml=new ne,xl=new ne,qd=new ne,gl=new ne,mm=new ne,vl=new ne;class xi extends un{constructor(e=new vi,n=new Fx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const l=n[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let d=0,u=l.length;d<u;d++){const h=l[d].name||String(d);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=d}}}}getVertexPosition(e,n){const r=this.geometry,l=r.attributes.position,d=r.morphAttributes.position,u=r.morphTargetsRelative;n.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(d&&h){gl.set(0,0,0);for(let p=0,g=d.length;p<g;p++){const y=h[p],_=d[p];y!==0&&(qd.fromBufferAttribute(_,e),u?gl.addScaledVector(qd,y):gl.addScaledVector(qd.sub(n),y))}n.add(gl)}return n}raycast(e,n){const r=this.geometry,l=this.material,d=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),hl.copy(r.boundingSphere),hl.applyMatrix4(d),Gr.copy(e.ray).recast(e.near),!(hl.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(hl,pm)===null||Gr.origin.distanceToSquared(pm)>(e.far-e.near)**2))&&(hm.copy(d).invert(),Gr.copy(e.ray).applyMatrix4(hm),!(r.boundingBox!==null&&Gr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,n,Gr)))}_computeIntersections(e,n,r){let l;const d=this.geometry,u=this.material,h=d.index,p=d.attributes.position,g=d.attributes.uv,y=d.attributes.uv1,_=d.attributes.normal,v=d.groups,E=d.drawRange;if(h!==null)if(Array.isArray(u))for(let w=0,b=v.length;w<b;w++){const S=v[w],m=u[S.materialIndex],I=Math.max(S.start,E.start),D=Math.min(h.count,Math.min(S.start+S.count,E.start+E.count));for(let C=I,Q=D;C<Q;C+=3){const B=h.getX(C),O=h.getX(C+1),V=h.getX(C+2);l=_l(this,m,e,r,g,y,_,B,O,V),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=S.materialIndex,n.push(l))}}else{const w=Math.max(0,E.start),b=Math.min(h.count,E.start+E.count);for(let S=w,m=b;S<m;S+=3){const I=h.getX(S),D=h.getX(S+1),C=h.getX(S+2);l=_l(this,u,e,r,g,y,_,I,D,C),l&&(l.faceIndex=Math.floor(S/3),n.push(l))}}else if(p!==void 0)if(Array.isArray(u))for(let w=0,b=v.length;w<b;w++){const S=v[w],m=u[S.materialIndex],I=Math.max(S.start,E.start),D=Math.min(p.count,Math.min(S.start+S.count,E.start+E.count));for(let C=I,Q=D;C<Q;C+=3){const B=C,O=C+1,V=C+2;l=_l(this,m,e,r,g,y,_,B,O,V),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=S.materialIndex,n.push(l))}}else{const w=Math.max(0,E.start),b=Math.min(p.count,E.start+E.count);for(let S=w,m=b;S<m;S+=3){const I=S,D=S+1,C=S+2;l=_l(this,u,e,r,g,y,_,I,D,C),l&&(l.faceIndex=Math.floor(S/3),n.push(l))}}}}function a_(s,e,n,r,l,d,u,h){let p;if(e.side===Fn?p=r.intersectTriangle(u,d,l,!0,h):p=r.intersectTriangle(l,d,u,e.side===Tr,h),p===null)return null;vl.copy(h),vl.applyMatrix4(s.matrixWorld);const g=n.ray.origin.distanceTo(vl);return g<n.near||g>n.far?null:{distance:g,point:vl.clone(),object:s}}function _l(s,e,n,r,l,d,u,h,p,g){s.getVertexPosition(h,pl),s.getVertexPosition(p,ml),s.getVertexPosition(g,xl);const y=a_(s,e,n,r,pl,ml,xl,mm);if(y){const _=new ne;pi.getBarycoord(mm,pl,ml,xl,_),l&&(y.uv=pi.getInterpolatedAttribute(l,h,p,g,_,new Pt)),d&&(y.uv1=pi.getInterpolatedAttribute(d,h,p,g,_,new Pt)),u&&(y.normal=pi.getInterpolatedAttribute(u,h,p,g,_,new ne),y.normal.dot(r.direction)>0&&y.normal.multiplyScalar(-1));const v={a:h,b:p,c:g,normal:new ne,materialIndex:0};pi.getNormal(pl,ml,xl,v.normal),y.face=v,y.barycoord=_}return y}class Ya extends vi{constructor(e=1,n=1,r=1,l=1,d=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:r,widthSegments:l,heightSegments:d,depthSegments:u};const h=this;l=Math.floor(l),d=Math.floor(d),u=Math.floor(u);const p=[],g=[],y=[],_=[];let v=0,E=0;w("z","y","x",-1,-1,r,n,e,u,d,0),w("z","y","x",1,-1,r,n,-e,u,d,1),w("x","z","y",1,1,e,r,n,l,u,2),w("x","z","y",1,-1,e,r,-n,l,u,3),w("x","y","z",1,-1,e,n,r,l,d,4),w("x","y","z",-1,-1,e,n,-r,l,d,5),this.setIndex(p),this.setAttribute("position",new fn(g,3)),this.setAttribute("normal",new fn(y,3)),this.setAttribute("uv",new fn(_,2));function w(b,S,m,I,D,C,Q,B,O,V,P){const N=C/O,F=Q/V,re=C/2,ee=Q/2,de=B/2,pe=O+1,G=V+1;let fe=0,U=0;const ce=new ne;for(let te=0;te<G;te++){const j=te*F-ee;for(let ie=0;ie<pe;ie++){const Re=ie*N-re;ce[b]=Re*I,ce[S]=j*D,ce[m]=de,g.push(ce.x,ce.y,ce.z),ce[b]=0,ce[S]=0,ce[m]=B>0?1:-1,y.push(ce.x,ce.y,ce.z),_.push(ie/O),_.push(1-te/V),fe+=1}}for(let te=0;te<V;te++)for(let j=0;j<O;j++){const ie=v+j+pe*te,Re=v+j+pe*(te+1),K=v+(j+1)+pe*(te+1),ge=v+(j+1)+pe*te;p.push(ie,Re,ge),p.push(Re,K,ge),U+=6}h.addGroup(E,U,P),E+=U,v+=fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ya(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ks(s){const e={};for(const n in s){e[n]={};for(const r in s[n]){const l=s[n][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][r]=null):e[n][r]=l.clone():Array.isArray(l)?e[n][r]=l.slice():e[n][r]=l}}return e}function bn(s){const e={};for(let n=0;n<s.length;n++){const r=Ks(s[n]);for(const l in r)e[l]=r[l]}return e}function o_(s){const e=[];for(let n=0;n<s.length;n++)e.push(s[n].clone());return e}function kx(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}const l_={clone:Ks,merge:bn};var c_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ar extends Js{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c_,this.fragmentShader=d_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=o_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const l in this.uniforms){const u=this.uniforms[l].value;u&&u.isTexture?n.uniforms[l]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?n.uniforms[l]={type:"c",value:u.getHex()}:u&&u.isVector2?n.uniforms[l]={type:"v2",value:u.toArray()}:u&&u.isVector3?n.uniforms[l]={type:"v3",value:u.toArray()}:u&&u.isVector4?n.uniforms[l]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?n.uniforms[l]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?n.uniforms[l]={type:"m4",value:u.toArray()}:n.uniforms[l]={value:u}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(n.extensions=r),n}}class jx extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Xi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Sr=new ne,xm=new Pt,gm=new Pt;class ti extends jx{constructor(e=50,n=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Wu*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ad*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wu*2*Math.atan(Math.tan(Ad*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,r){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z)}getViewSize(e,n){return this.getViewBounds(e,xm,gm),n.subVectors(gm,xm)}setViewOffset(e,n,r,l,d,u){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=l,this.view.width=d,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Ad*.5*this.fov)/this.zoom,r=2*n,l=this.aspect*r,d=-.5*l;const u=this.view;if(this.view!==null&&this.view.enabled){const p=u.fullWidth,g=u.fullHeight;d+=u.offsetX*l/p,n-=u.offsetY*r/g,l*=u.width/p,r*=u.height/g}const h=this.filmOffset;h!==0&&(d+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(d,d+l,n,n-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Us=-90,ks=1;class u_ extends un{constructor(e,n,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ti(Us,ks,e,n);l.layers=this.layers,this.add(l);const d=new ti(Us,ks,e,n);d.layers=this.layers,this.add(d);const u=new ti(Us,ks,e,n);u.layers=this.layers,this.add(u);const h=new ti(Us,ks,e,n);h.layers=this.layers,this.add(h);const p=new ti(Us,ks,e,n);p.layers=this.layers,this.add(p);const g=new ti(Us,ks,e,n);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[r,l,d,u,h,p]=n;for(const g of n)this.remove(g);if(e===Xi)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),d.up.set(0,0,-1),d.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Fl)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),d.up.set(0,0,1),d.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of n)this.add(g),g.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[d,u,h,p,g,y]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const b=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(n,d),e.setRenderTarget(r,1,l),e.render(n,u),e.setRenderTarget(r,2,l),e.render(n,h),e.setRenderTarget(r,3,l),e.render(n,p),e.setRenderTarget(r,4,l),e.render(n,g),r.texture.generateMipmaps=b,e.setRenderTarget(r,5,l),e.render(n,y),e.setRenderTarget(_,v,E),e.xr.enabled=w,r.texture.needsPMREMUpdate=!0}}class Ox extends In{constructor(e,n,r,l,d,u,h,p,g,y){e=e!==void 0?e:[],n=n!==void 0?n:Xs,super(e,n,r,l,d,u,h,p,g,y),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class f_ extends ts{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new Ox(l,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Ti}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Ya(5,5,5),d=new Ar({name:"CubemapFromEquirect",uniforms:Ks(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Fn,blending:br});d.uniforms.tEquirect.value=n;const u=new xi(l,d),h=n.minFilter;return n.minFilter===Jr&&(n.minFilter=Ti),new u_(1,10,this).update(e,u),n.minFilter=h,u.geometry.dispose(),u.material.dispose(),this}clear(e,n,r,l){const d=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(n,r,l);e.setRenderTarget(d)}}const $d=new ne,h_=new ne,p_=new pt;class $r{constructor(e=new ne(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,r,l){return this.normal.set(e,n,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,r){const l=$d.subVectors(r,n).cross(h_.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const r=e.delta($d),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const d=-(e.start.dot(this.normal)+this.constant)/l;return d<0||d>1?null:n.copy(e.start).addScaledVector(r,d)}intersectsLine(e){const n=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return n<0&&r>0||r<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const r=n||p_.getNormalMatrix(e),l=this.coplanarPoint($d).applyMatrix4(e),d=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(d),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wr=new Bl,yl=new ne;class of{constructor(e=new $r,n=new $r,r=new $r,l=new $r,d=new $r,u=new $r){this.planes=[e,n,r,l,d,u]}set(e,n,r,l,d,u){const h=this.planes;return h[0].copy(e),h[1].copy(n),h[2].copy(r),h[3].copy(l),h[4].copy(d),h[5].copy(u),this}copy(e){const n=this.planes;for(let r=0;r<6;r++)n[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,n=Xi){const r=this.planes,l=e.elements,d=l[0],u=l[1],h=l[2],p=l[3],g=l[4],y=l[5],_=l[6],v=l[7],E=l[8],w=l[9],b=l[10],S=l[11],m=l[12],I=l[13],D=l[14],C=l[15];if(r[0].setComponents(p-d,v-g,S-E,C-m).normalize(),r[1].setComponents(p+d,v+g,S+E,C+m).normalize(),r[2].setComponents(p+u,v+y,S+w,C+I).normalize(),r[3].setComponents(p-u,v-y,S-w,C-I).normalize(),r[4].setComponents(p-h,v-_,S-b,C-D).normalize(),n===Xi)r[5].setComponents(p+h,v+_,S+b,C+D).normalize();else if(n===Fl)r[5].setComponents(h,_,b,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(e){return Wr.center.set(0,0,0),Wr.radius=.7071067811865476,Wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(e){const n=this.planes,r=e.center,l=-e.radius;for(let d=0;d<6;d++)if(n[d].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const n=this.planes;for(let r=0;r<6;r++){const l=n[r];if(yl.x=l.normal.x>0?e.max.x:e.min.x,yl.y=l.normal.y>0?e.max.y:e.min.y,yl.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(yl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let r=0;r<6;r++)if(n[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Bx(){let s=null,e=!1,n=null,r=null;function l(d,u){n(d,u),r=s.requestAnimationFrame(l)}return{start:function(){e!==!0&&n!==null&&(r=s.requestAnimationFrame(l),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(d){n=d},setContext:function(d){s=d}}}function m_(s){const e=new WeakMap;function n(h,p){const g=h.array,y=h.usage,_=g.byteLength,v=s.createBuffer();s.bindBuffer(p,v),s.bufferData(p,g,y),h.onUploadCallback();let E;if(g instanceof Float32Array)E=s.FLOAT;else if(g instanceof Uint16Array)h.isFloat16BufferAttribute?E=s.HALF_FLOAT:E=s.UNSIGNED_SHORT;else if(g instanceof Int16Array)E=s.SHORT;else if(g instanceof Uint32Array)E=s.UNSIGNED_INT;else if(g instanceof Int32Array)E=s.INT;else if(g instanceof Int8Array)E=s.BYTE;else if(g instanceof Uint8Array)E=s.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)E=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:v,type:E,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:_}}function r(h,p,g){const y=p.array,_=p.updateRanges;if(s.bindBuffer(g,h),_.length===0)s.bufferSubData(g,0,y);else{_.sort((E,w)=>E.start-w.start);let v=0;for(let E=1;E<_.length;E++){const w=_[v],b=_[E];b.start<=w.start+w.count+1?w.count=Math.max(w.count,b.start+b.count-w.start):(++v,_[v]=b)}_.length=v+1;for(let E=0,w=_.length;E<w;E++){const b=_[E];s.bufferSubData(g,b.start*y.BYTES_PER_ELEMENT,y,b.start,b.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function d(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(s.deleteBuffer(p.buffer),e.delete(h))}function u(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const y=e.get(h);(!y||y.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=e.get(h);if(g===void 0)e.set(h,n(h,p));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,h,p),g.version=h.version}}return{get:l,remove:d,update:u}}class zl extends vi{constructor(e=1,n=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:r,heightSegments:l};const d=e/2,u=n/2,h=Math.floor(r),p=Math.floor(l),g=h+1,y=p+1,_=e/h,v=n/p,E=[],w=[],b=[],S=[];for(let m=0;m<y;m++){const I=m*v-u;for(let D=0;D<g;D++){const C=D*_-d;w.push(C,-I,0),b.push(0,0,1),S.push(D/h),S.push(1-m/p)}}for(let m=0;m<p;m++)for(let I=0;I<h;I++){const D=I+g*m,C=I+g*(m+1),Q=I+1+g*(m+1),B=I+1+g*m;E.push(D,C,B),E.push(C,Q,B)}this.setIndex(E),this.setAttribute("position",new fn(w,3)),this.setAttribute("normal",new fn(b,3)),this.setAttribute("uv",new fn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zl(e.width,e.height,e.widthSegments,e.heightSegments)}}var x_=`#ifdef USE_ALPHAHASH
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
#endif`,E_=`#ifdef USE_AOMAP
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
#endif`,M_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b_=`#ifdef USE_BATCHING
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
#endif`,T_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N_=`float G_BlinnPhong_Implicit( ) {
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
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,U_=`#if defined( USE_COLOR_ALPHA )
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
material.diffuseColor = diffuseColor.rgb;`,dy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hy=`PhysicalMaterial material;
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
#endif`,Ey=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,My=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,by=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ty=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ay=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ny=`#ifdef USE_INSTANCING_MORPH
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
#endif`,Ly=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uy=`#ifndef FLAT_SHADED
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
#endif`,e1=`float getShadowMask() {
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
}`,t1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n1=`#ifdef USE_SKINNING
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
#endif`,i1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r1=`#ifdef USE_SKINNING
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
#endif`,s1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c1=`#ifdef USE_TRANSMISSION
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
#endif`,d1=`#ifdef USE_TRANSMISSION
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const m1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x1=`uniform sampler2D t2D;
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S1=`#include <common>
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
}`,E1=`#if DEPTH_PACKING == 3200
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
}`,M1=`#define DISTANCE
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
}`,b1=`#define DISTANCE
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`uniform float scale;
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
}`,N1=`uniform vec3 diffuse;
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
}`,C1=`#include <common>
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
}`,R1=`uniform vec3 diffuse;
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
}`,P1=`#define LAMBERT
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
}`,L1=`#define LAMBERT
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
}`,D1=`#define MATCAP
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
}`,F1=`#define MATCAP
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
}`,I1=`#define NORMAL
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
}`,U1=`#define NORMAL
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
}`,k1=`#define PHONG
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
}`,j1=`#define PHONG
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
}`,O1=`#define STANDARD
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
}`,B1=`#define STANDARD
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
}`,z1=`#define TOON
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
}`,V1=`#define TOON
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
}`,H1=`uniform float size;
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
}`,G1=`uniform vec3 diffuse;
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
}`,W1=`#include <common>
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
}`,X1=`uniform vec3 color;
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
}`,q1=`uniform float rotation;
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
}`,$1=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:x_,alphahash_pars_fragment:g_,alphamap_fragment:v_,alphamap_pars_fragment:__,alphatest_fragment:y_,alphatest_pars_fragment:S_,aomap_fragment:E_,aomap_pars_fragment:M_,batching_pars_vertex:b_,batching_vertex:w_,begin_vertex:T_,beginnormal_vertex:A_,bsdfs:N_,iridescence_fragment:C_,bumpmap_pars_fragment:R_,clipping_planes_fragment:P_,clipping_planes_pars_fragment:L_,clipping_planes_pars_vertex:D_,clipping_planes_vertex:F_,color_fragment:I_,color_pars_fragment:U_,color_pars_vertex:k_,color_vertex:j_,common:O_,cube_uv_reflection_fragment:B_,defaultnormal_vertex:z_,displacementmap_pars_vertex:V_,displacementmap_vertex:H_,emissivemap_fragment:G_,emissivemap_pars_fragment:W_,colorspace_fragment:X_,colorspace_pars_fragment:q_,envmap_fragment:$_,envmap_common_pars_fragment:Y_,envmap_pars_fragment:K_,envmap_pars_vertex:Z_,envmap_physical_pars_fragment:ly,envmap_vertex:Q_,fog_vertex:J_,fog_pars_vertex:ey,fog_fragment:ty,fog_pars_fragment:ny,gradientmap_pars_fragment:iy,lightmap_pars_fragment:ry,lights_lambert_fragment:sy,lights_lambert_pars_fragment:ay,lights_pars_begin:oy,lights_toon_fragment:cy,lights_toon_pars_fragment:dy,lights_phong_fragment:uy,lights_phong_pars_fragment:fy,lights_physical_fragment:hy,lights_physical_pars_fragment:py,lights_fragment_begin:my,lights_fragment_maps:xy,lights_fragment_end:gy,logdepthbuf_fragment:vy,logdepthbuf_pars_fragment:_y,logdepthbuf_pars_vertex:yy,logdepthbuf_vertex:Sy,map_fragment:Ey,map_pars_fragment:My,map_particle_fragment:by,map_particle_pars_fragment:wy,metalnessmap_fragment:Ty,metalnessmap_pars_fragment:Ay,morphinstance_vertex:Ny,morphcolor_vertex:Cy,morphnormal_vertex:Ry,morphtarget_pars_vertex:Py,morphtarget_vertex:Ly,normal_fragment_begin:Dy,normal_fragment_maps:Fy,normal_pars_fragment:Iy,normal_pars_vertex:Uy,normal_vertex:ky,normalmap_pars_fragment:jy,clearcoat_normal_fragment_begin:Oy,clearcoat_normal_fragment_maps:By,clearcoat_pars_fragment:zy,iridescence_pars_fragment:Vy,opaque_fragment:Hy,packing:Gy,premultiplied_alpha_fragment:Wy,project_vertex:Xy,dithering_fragment:qy,dithering_pars_fragment:$y,roughnessmap_fragment:Yy,roughnessmap_pars_fragment:Ky,shadowmap_pars_fragment:Zy,shadowmap_pars_vertex:Qy,shadowmap_vertex:Jy,shadowmask_pars_fragment:e1,skinbase_vertex:t1,skinning_pars_vertex:n1,skinning_vertex:i1,skinnormal_vertex:r1,specularmap_fragment:s1,specularmap_pars_fragment:a1,tonemapping_fragment:o1,tonemapping_pars_fragment:l1,transmission_fragment:c1,transmission_pars_fragment:d1,uv_pars_fragment:u1,uv_pars_vertex:f1,uv_vertex:h1,worldpos_vertex:p1,background_vert:m1,background_frag:x1,backgroundCube_vert:g1,backgroundCube_frag:v1,cube_vert:_1,cube_frag:y1,depth_vert:S1,depth_frag:E1,distanceRGBA_vert:M1,distanceRGBA_frag:b1,equirect_vert:w1,equirect_frag:T1,linedashed_vert:A1,linedashed_frag:N1,meshbasic_vert:C1,meshbasic_frag:R1,meshlambert_vert:P1,meshlambert_frag:L1,meshmatcap_vert:D1,meshmatcap_frag:F1,meshnormal_vert:I1,meshnormal_frag:U1,meshphong_vert:k1,meshphong_frag:j1,meshphysical_vert:O1,meshphysical_frag:B1,meshtoon_vert:z1,meshtoon_frag:V1,points_vert:H1,points_frag:G1,shadow_vert:W1,shadow_frag:X1,sprite_vert:q1,sprite_frag:$1},Fe={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},wi={basic:{uniforms:bn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:bn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new gt(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:bn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:bn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:bn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new gt(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:bn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:bn([Fe.points,Fe.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:bn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:bn([Fe.common,Fe.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:bn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:bn([Fe.sprite,Fe.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:bn([Fe.common,Fe.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:bn([Fe.lights,Fe.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};wi.physical={uniforms:bn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};const Sl={r:0,b:0,g:0},Xr=new Ni,Y1=new Vt;function K1(s,e,n,r,l,d,u){const h=new gt(0);let p=d===!0?0:1,g,y,_=null,v=0,E=null;function w(I){let D=I.isScene===!0?I.background:null;return D&&D.isTexture&&(D=(I.backgroundBlurriness>0?n:e).get(D)),D}function b(I){let D=!1;const C=w(I);C===null?m(h,p):C&&C.isColor&&(m(C,1),D=!0);const Q=s.xr.getEnvironmentBlendMode();Q==="additive"?r.buffers.color.setClear(0,0,0,1,u):Q==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||D)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(I,D){const C=w(D);C&&(C.isCubeTexture||C.mapping===jl)?(y===void 0&&(y=new xi(new Ya(1,1,1),new Ar({name:"BackgroundCubeMaterial",uniforms:Ks(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),y.geometry.deleteAttribute("normal"),y.geometry.deleteAttribute("uv"),y.onBeforeRender=function(Q,B,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(y.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(y)),Xr.copy(D.backgroundRotation),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),y.material.uniforms.envMap.value=C,y.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,y.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,y.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,y.material.uniforms.backgroundRotation.value.setFromMatrix4(Y1.makeRotationFromEuler(Xr)),y.material.toneMapped=wt.getTransfer(C.colorSpace)!==It,(_!==C||v!==C.version||E!==s.toneMapping)&&(y.material.needsUpdate=!0,_=C,v=C.version,E=s.toneMapping),y.layers.enableAll(),I.unshift(y,y.geometry,y.material,0,0,null)):C&&C.isTexture&&(g===void 0&&(g=new xi(new zl(2,2),new Ar({name:"BackgroundMaterial",uniforms:Ks(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Tr,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=C,g.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,g.material.toneMapped=wt.getTransfer(C.colorSpace)!==It,C.matrixAutoUpdate===!0&&C.updateMatrix(),g.material.uniforms.uvTransform.value.copy(C.matrix),(_!==C||v!==C.version||E!==s.toneMapping)&&(g.material.needsUpdate=!0,_=C,v=C.version,E=s.toneMapping),g.layers.enableAll(),I.unshift(g,g.geometry,g.material,0,0,null))}function m(I,D){I.getRGB(Sl,kx(s)),r.buffers.color.setClear(Sl.r,Sl.g,Sl.b,D,u)}return{getClearColor:function(){return h},setClearColor:function(I,D=1){h.set(I),p=D,m(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(I){p=I,m(h,p)},render:b,addToRenderList:S}}function Z1(s,e){const n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},l=v(null);let d=l,u=!1;function h(N,F,re,ee,de){let pe=!1;const G=_(ee,re,F);d!==G&&(d=G,g(d.object)),pe=E(N,ee,re,de),pe&&w(N,ee,re,de),de!==null&&e.update(de,s.ELEMENT_ARRAY_BUFFER),(pe||u)&&(u=!1,C(N,F,re,ee),de!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(de).buffer))}function p(){return s.createVertexArray()}function g(N){return s.bindVertexArray(N)}function y(N){return s.deleteVertexArray(N)}function _(N,F,re){const ee=re.wireframe===!0;let de=r[N.id];de===void 0&&(de={},r[N.id]=de);let pe=de[F.id];pe===void 0&&(pe={},de[F.id]=pe);let G=pe[ee];return G===void 0&&(G=v(p()),pe[ee]=G),G}function v(N){const F=[],re=[],ee=[];for(let de=0;de<n;de++)F[de]=0,re[de]=0,ee[de]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:re,attributeDivisors:ee,object:N,attributes:{},index:null}}function E(N,F,re,ee){const de=d.attributes,pe=F.attributes;let G=0;const fe=re.getAttributes();for(const U in fe)if(fe[U].location>=0){const te=de[U];let j=pe[U];if(j===void 0&&(U==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),U==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),te===void 0||te.attribute!==j||j&&te.data!==j.data)return!0;G++}return d.attributesNum!==G||d.index!==ee}function w(N,F,re,ee){const de={},pe=F.attributes;let G=0;const fe=re.getAttributes();for(const U in fe)if(fe[U].location>=0){let te=pe[U];te===void 0&&(U==="instanceMatrix"&&N.instanceMatrix&&(te=N.instanceMatrix),U==="instanceColor"&&N.instanceColor&&(te=N.instanceColor));const j={};j.attribute=te,te&&te.data&&(j.data=te.data),de[U]=j,G++}d.attributes=de,d.attributesNum=G,d.index=ee}function b(){const N=d.newAttributes;for(let F=0,re=N.length;F<re;F++)N[F]=0}function S(N){m(N,0)}function m(N,F){const re=d.newAttributes,ee=d.enabledAttributes,de=d.attributeDivisors;re[N]=1,ee[N]===0&&(s.enableVertexAttribArray(N),ee[N]=1),de[N]!==F&&(s.vertexAttribDivisor(N,F),de[N]=F)}function I(){const N=d.newAttributes,F=d.enabledAttributes;for(let re=0,ee=F.length;re<ee;re++)F[re]!==N[re]&&(s.disableVertexAttribArray(re),F[re]=0)}function D(N,F,re,ee,de,pe,G){G===!0?s.vertexAttribIPointer(N,F,re,de,pe):s.vertexAttribPointer(N,F,re,ee,de,pe)}function C(N,F,re,ee){b();const de=ee.attributes,pe=re.getAttributes(),G=F.defaultAttributeValues;for(const fe in pe){const U=pe[fe];if(U.location>=0){let ce=de[fe];if(ce===void 0&&(fe==="instanceMatrix"&&N.instanceMatrix&&(ce=N.instanceMatrix),fe==="instanceColor"&&N.instanceColor&&(ce=N.instanceColor)),ce!==void 0){const te=ce.normalized,j=ce.itemSize,ie=e.get(ce);if(ie===void 0)continue;const Re=ie.buffer,K=ie.type,ge=ie.bytesPerElement,Me=K===s.INT||K===s.UNSIGNED_INT||ce.gpuType===Qu;if(ce.isInterleavedBufferAttribute){const _e=ce.data,Pe=_e.stride,De=ce.offset;if(_e.isInstancedInterleavedBuffer){for(let Ke=0;Ke<U.locationSize;Ke++)m(U.location+Ke,_e.meshPerAttribute);N.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ke=0;Ke<U.locationSize;Ke++)S(U.location+Ke);s.bindBuffer(s.ARRAY_BUFFER,Re);for(let Ke=0;Ke<U.locationSize;Ke++)D(U.location+Ke,j/U.locationSize,K,te,Pe*ge,(De+j/U.locationSize*Ke)*ge,Me)}else{if(ce.isInstancedBufferAttribute){for(let _e=0;_e<U.locationSize;_e++)m(U.location+_e,ce.meshPerAttribute);N.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let _e=0;_e<U.locationSize;_e++)S(U.location+_e);s.bindBuffer(s.ARRAY_BUFFER,Re);for(let _e=0;_e<U.locationSize;_e++)D(U.location+_e,j/U.locationSize,K,te,j*ge,j/U.locationSize*_e*ge,Me)}}else if(G!==void 0){const te=G[fe];if(te!==void 0)switch(te.length){case 2:s.vertexAttrib2fv(U.location,te);break;case 3:s.vertexAttrib3fv(U.location,te);break;case 4:s.vertexAttrib4fv(U.location,te);break;default:s.vertexAttrib1fv(U.location,te)}}}}I()}function Q(){V();for(const N in r){const F=r[N];for(const re in F){const ee=F[re];for(const de in ee)y(ee[de].object),delete ee[de];delete F[re]}delete r[N]}}function B(N){if(r[N.id]===void 0)return;const F=r[N.id];for(const re in F){const ee=F[re];for(const de in ee)y(ee[de].object),delete ee[de];delete F[re]}delete r[N.id]}function O(N){for(const F in r){const re=r[F];if(re[N.id]===void 0)continue;const ee=re[N.id];for(const de in ee)y(ee[de].object),delete ee[de];delete re[N.id]}}function V(){P(),u=!0,d!==l&&(d=l,g(d.object))}function P(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:V,resetDefaultState:P,dispose:Q,releaseStatesOfGeometry:B,releaseStatesOfProgram:O,initAttributes:b,enableAttribute:S,disableUnusedAttributes:I}}function Q1(s,e,n){let r;function l(g){r=g}function d(g,y){s.drawArrays(r,g,y),n.update(y,r,1)}function u(g,y,_){_!==0&&(s.drawArraysInstanced(r,g,y,_),n.update(y,r,_))}function h(g,y,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,y,0,_);let E=0;for(let w=0;w<_;w++)E+=y[w];n.update(E,r,1)}function p(g,y,_,v){if(_===0)return;const E=e.get("WEBGL_multi_draw");if(E===null)for(let w=0;w<g.length;w++)u(g[w],y[w],v[w]);else{E.multiDrawArraysInstancedWEBGL(r,g,0,y,0,v,0,_);let w=0;for(let b=0;b<_;b++)w+=y[b]*v[b];n.update(w,r,1)}}this.setMode=l,this.render=d,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function J1(s,e,n,r){let l;function d(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");l=s.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function u(O){return!(O!==mi&&r.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(O){const V=O===Wa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==Yi&&r.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Wi&&!V)}function p(O){if(O==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=n.precision!==void 0?n.precision:"highp";const y=p(g);y!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",y,"instead."),g=y);const _=n.logarithmicDepthBuffer===!0,v=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),E=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),I=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),D=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),Q=w>0,B=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:d,getMaxPrecision:p,textureFormatReadable:u,textureTypeReadable:h,precision:g,logarithmicDepthBuffer:_,reverseDepthBuffer:v,maxTextures:E,maxVertexTextures:w,maxTextureSize:b,maxCubemapSize:S,maxAttributes:m,maxVertexUniforms:I,maxVaryings:D,maxFragmentUniforms:C,vertexTextures:Q,maxSamples:B}}function eS(s){const e=this;let n=null,r=0,l=!1,d=!1;const u=new $r,h=new pt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const E=_.length!==0||v||r!==0||l;return l=v,r=_.length,E},this.beginShadows=function(){d=!0,y(null)},this.endShadows=function(){d=!1},this.setGlobalState=function(_,v){n=y(_,v,0)},this.setState=function(_,v,E){const w=_.clippingPlanes,b=_.clipIntersection,S=_.clipShadows,m=s.get(_);if(!l||w===null||w.length===0||d&&!S)d?y(null):g();else{const I=d?0:r,D=I*4;let C=m.clippingState||null;p.value=C,C=y(w,v,D,E);for(let Q=0;Q!==D;++Q)C[Q]=n[Q];m.clippingState=C,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=I}};function g(){p.value!==n&&(p.value=n,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function y(_,v,E,w){const b=_!==null?_.length:0;let S=null;if(b!==0){if(S=p.value,w!==!0||S===null){const m=E+b*4,I=v.matrixWorldInverse;h.getNormalMatrix(I),(S===null||S.length<m)&&(S=new Float32Array(m));for(let D=0,C=E;D!==b;++D,C+=4)u.copy(_[D]).applyMatrix4(I,h),u.normal.toArray(S,C),S[C+3]=u.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,S}}function tS(s){let e=new WeakMap;function n(u,h){return h===mu?u.mapping=Xs:h===xu&&(u.mapping=qs),u}function r(u){if(u&&u.isTexture){const h=u.mapping;if(h===mu||h===xu)if(e.has(u)){const p=e.get(u).texture;return n(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const g=new f_(p.height);return g.fromEquirectangularTexture(s,u),e.set(u,g),u.addEventListener("dispose",l),n(g.texture,u.mapping)}else return null}}return u}function l(u){const h=u.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function d(){e=new WeakMap}return{get:r,dispose:d}}class zx extends jx{constructor(e=-1,n=1,r=1,l=-1,d=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=r,this.bottom=l,this.near=d,this.far=u,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,r,l,d,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=l,this.view.width=d,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let d=r-e,u=r+e,h=l+n,p=l-n;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,y=(this.top-this.bottom)/this.view.fullHeight/this.zoom;d+=g*this.view.offsetX,u=d+g*this.view.width,h-=y*this.view.offsetY,p=h-y*this.view.height}this.projectionMatrix.makeOrthographic(d,u,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Bs=4,vm=[.125,.215,.35,.446,.526,.582],Zr=20,Yd=new zx,_m=new gt;let Kd=null,Zd=0,Qd=0,Jd=!1;const Yr=(1+Math.sqrt(5))/2,js=1/Yr,ym=[new ne(-Yr,js,0),new ne(Yr,js,0),new ne(-js,0,Yr),new ne(js,0,Yr),new ne(0,Yr,-js),new ne(0,Yr,js),new ne(-1,1,-1),new ne(1,1,-1),new ne(-1,1,1),new ne(1,1,1)];class Sm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,r=.1,l=100){Kd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),Qd=this._renderer.getActiveMipmapLevel(),Jd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(e,r,l,d),n>0&&this._blur(d,0,0,n),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kd,Zd,Qd),this._renderer.xr.enabled=Jd,e.scissorTest=!1,El(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Xs||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),Qd=this._renderer.getActiveMipmapLevel(),Jd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=n||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:Ti,minFilter:Ti,generateMipmaps:!1,type:Wa,format:mi,colorSpace:Zs,depthBuffer:!1},l=Em(e,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Em(e,n,r);const{_lodMax:d}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nS(d)),this._blurMaterial=iS(d,e,n)}return l}_compileMaterial(e){const n=new xi(this._lodPlanes[0],e);this._renderer.compile(n,Yd)}_sceneToCubeUV(e,n,r,l){const h=new ti(90,1,n,r),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],y=this._renderer,_=y.autoClear,v=y.toneMapping;y.getClearColor(_m),y.toneMapping=wr,y.autoClear=!1;const E=new Fx({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),w=new xi(new Ya,E);let b=!1;const S=e.background;S?S.isColor&&(E.color.copy(S),e.background=null,b=!0):(E.color.copy(_m),b=!0);for(let m=0;m<6;m++){const I=m%3;I===0?(h.up.set(0,p[m],0),h.lookAt(g[m],0,0)):I===1?(h.up.set(0,0,p[m]),h.lookAt(0,g[m],0)):(h.up.set(0,p[m],0),h.lookAt(0,0,g[m]));const D=this._cubeSize;El(l,I*D,m>2?D:0,D,D),y.setRenderTarget(l),b&&y.render(w,h),y.render(e,h)}w.geometry.dispose(),w.material.dispose(),y.toneMapping=v,y.autoClear=_,e.background=S}_textureToCubeUV(e,n){const r=this._renderer,l=e.mapping===Xs||e.mapping===qs;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=bm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mm());const d=l?this._cubemapMaterial:this._equirectMaterial,u=new xi(this._lodPlanes[0],d),h=d.uniforms;h.envMap.value=e;const p=this._cubeSize;El(n,0,0,3*p,2*p),r.setRenderTarget(n),r.render(u,Yd)}_applyPMREM(e){const n=this._renderer,r=n.autoClear;n.autoClear=!1;const l=this._lodPlanes.length;for(let d=1;d<l;d++){const u=Math.sqrt(this._sigmas[d]*this._sigmas[d]-this._sigmas[d-1]*this._sigmas[d-1]),h=ym[(l-d-1)%ym.length];this._blur(e,d-1,d,u,h)}n.autoClear=r}_blur(e,n,r,l,d){const u=this._pingPongRenderTarget;this._halfBlur(e,u,n,r,l,"latitudinal",d),this._halfBlur(u,e,r,r,l,"longitudinal",d)}_halfBlur(e,n,r,l,d,u,h){const p=this._renderer,g=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const y=3,_=new xi(this._lodPlanes[l],g),v=g.uniforms,E=this._sizeLods[r]-1,w=isFinite(d)?Math.PI/(2*E):2*Math.PI/(2*Zr-1),b=d/w,S=isFinite(d)?1+Math.floor(y*b):Zr;S>Zr&&console.warn(`sigmaRadians, ${d}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Zr}`);const m=[];let I=0;for(let O=0;O<Zr;++O){const V=O/b,P=Math.exp(-V*V/2);m.push(P),O===0?I+=P:O<S&&(I+=2*P)}for(let O=0;O<m.length;O++)m[O]=m[O]/I;v.envMap.value=e.texture,v.samples.value=S,v.weights.value=m,v.latitudinal.value=u==="latitudinal",h&&(v.poleAxis.value=h);const{_lodMax:D}=this;v.dTheta.value=w,v.mipInt.value=D-r;const C=this._sizeLods[l],Q=3*C*(l>D-Bs?l-D+Bs:0),B=4*(this._cubeSize-C);El(n,Q,B,3*C,2*C),p.setRenderTarget(n),p.render(_,Yd)}}function nS(s){const e=[],n=[],r=[];let l=s;const d=s-Bs+1+vm.length;for(let u=0;u<d;u++){const h=Math.pow(2,l);n.push(h);let p=1/h;u>s-Bs?p=vm[u-s+Bs-1]:u===0&&(p=0),r.push(p);const g=1/(h-2),y=-g,_=1+g,v=[y,y,_,y,_,_,y,y,_,_,y,_],E=6,w=6,b=3,S=2,m=1,I=new Float32Array(b*w*E),D=new Float32Array(S*w*E),C=new Float32Array(m*w*E);for(let B=0;B<E;B++){const O=B%3*2/3-1,V=B>2?0:-1,P=[O,V,0,O+2/3,V,0,O+2/3,V+1,0,O,V,0,O+2/3,V+1,0,O,V+1,0];I.set(P,b*w*B),D.set(v,S*w*B);const N=[B,B,B,B,B,B];C.set(N,m*w*B)}const Q=new vi;Q.setAttribute("position",new Ai(I,b)),Q.setAttribute("uv",new Ai(D,S)),Q.setAttribute("faceIndex",new Ai(C,m)),e.push(Q),l>Bs&&l--}return{lodPlanes:e,sizeLods:n,sigmas:r}}function Em(s,e,n){const r=new ts(s,e,n);return r.texture.mapping=jl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function El(s,e,n,r,l){s.viewport.set(e,n,r,l),s.scissor.set(e,n,r,l)}function iS(s,e,n){const r=new Float32Array(Zr),l=new ne(0,1,0);return new Ar({name:"SphericalGaussianBlur",defines:{n:Zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:lf(),fragmentShader:`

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
		`,blending:br,depthTest:!1,depthWrite:!1})}function Mm(){return new Ar({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lf(),fragmentShader:`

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
		`,blending:br,depthTest:!1,depthWrite:!1})}function bm(){return new Ar({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:br,depthTest:!1,depthWrite:!1})}function lf(){return`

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
	`}function rS(s){let e=new WeakMap,n=null;function r(h){if(h&&h.isTexture){const p=h.mapping,g=p===mu||p===xu,y=p===Xs||p===qs;if(g||y){let _=e.get(h);const v=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==v)return n===null&&(n=new Sm(s)),_=g?n.fromEquirectangular(h,_):n.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),_.texture;if(_!==void 0)return _.texture;{const E=h.image;return g&&E&&E.height>0||y&&E&&l(E)?(n===null&&(n=new Sm(s)),_=g?n.fromEquirectangular(h):n.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),h.addEventListener("dispose",d),_.texture):null}}}return h}function l(h){let p=0;const g=6;for(let y=0;y<g;y++)h[y]!==void 0&&p++;return p===g}function d(h){const p=h.target;p.removeEventListener("dispose",d);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:u}}function sS(s){const e={};function n(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=s.getExtension(r)}return e[r]=l,l}return{has:function(r){return n(r)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(r){const l=n(r);return l===null&&Ba("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function aS(s,e,n,r){const l={},d=new WeakMap;function u(_){const v=_.target;v.index!==null&&e.remove(v.index);for(const w in v.attributes)e.remove(v.attributes[w]);for(const w in v.morphAttributes){const b=v.morphAttributes[w];for(let S=0,m=b.length;S<m;S++)e.remove(b[S])}v.removeEventListener("dispose",u),delete l[v.id];const E=d.get(v);E&&(e.remove(E),d.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function h(_,v){return l[v.id]===!0||(v.addEventListener("dispose",u),l[v.id]=!0,n.memory.geometries++),v}function p(_){const v=_.attributes;for(const w in v)e.update(v[w],s.ARRAY_BUFFER);const E=_.morphAttributes;for(const w in E){const b=E[w];for(let S=0,m=b.length;S<m;S++)e.update(b[S],s.ARRAY_BUFFER)}}function g(_){const v=[],E=_.index,w=_.attributes.position;let b=0;if(E!==null){const I=E.array;b=E.version;for(let D=0,C=I.length;D<C;D+=3){const Q=I[D+0],B=I[D+1],O=I[D+2];v.push(Q,B,B,O,O,Q)}}else if(w!==void 0){const I=w.array;b=w.version;for(let D=0,C=I.length/3-1;D<C;D+=3){const Q=D+0,B=D+1,O=D+2;v.push(Q,B,B,O,O,Q)}}else return;const S=new(Rx(v)?Ux:Ix)(v,1);S.version=b;const m=d.get(_);m&&e.remove(m),d.set(_,S)}function y(_){const v=d.get(_);if(v){const E=_.index;E!==null&&v.version<E.version&&g(_)}else g(_);return d.get(_)}return{get:h,update:p,getWireframeAttribute:y}}function oS(s,e,n){let r;function l(v){r=v}let d,u;function h(v){d=v.type,u=v.bytesPerElement}function p(v,E){s.drawElements(r,E,d,v*u),n.update(E,r,1)}function g(v,E,w){w!==0&&(s.drawElementsInstanced(r,E,d,v*u,w),n.update(E,r,w))}function y(v,E,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,E,0,d,v,0,w);let S=0;for(let m=0;m<w;m++)S+=E[m];n.update(S,r,1)}function _(v,E,w,b){if(w===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let m=0;m<v.length;m++)g(v[m]/u,E[m],b[m]);else{S.multiDrawElementsInstancedWEBGL(r,E,0,d,v,0,b,0,w);let m=0;for(let I=0;I<w;I++)m+=E[I]*b[I];n.update(m,r,1)}}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=g,this.renderMultiDraw=y,this.renderMultiDrawInstances=_}function lS(s){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(d,u,h){switch(n.calls++,u){case s.TRIANGLES:n.triangles+=h*(d/3);break;case s.LINES:n.lines+=h*(d/2);break;case s.LINE_STRIP:n.lines+=h*(d-1);break;case s.LINE_LOOP:n.lines+=h*d;break;case s.POINTS:n.points+=h*d;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function l(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:l,update:r}}function cS(s,e,n){const r=new WeakMap,l=new qt;function d(u,h,p){const g=u.morphTargetInfluences,y=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=y!==void 0?y.length:0;let v=r.get(h);if(v===void 0||v.count!==_){let N=function(){V.dispose(),r.delete(h),h.removeEventListener("dispose",N)};var E=N;v!==void 0&&v.texture.dispose();const w=h.morphAttributes.position!==void 0,b=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,m=h.morphAttributes.position||[],I=h.morphAttributes.normal||[],D=h.morphAttributes.color||[];let C=0;w===!0&&(C=1),b===!0&&(C=2),S===!0&&(C=3);let Q=h.attributes.position.count*C,B=1;Q>e.maxTextureSize&&(B=Math.ceil(Q/e.maxTextureSize),Q=e.maxTextureSize);const O=new Float32Array(Q*B*4*_),V=new Lx(O,Q,B,_);V.type=Wi,V.needsUpdate=!0;const P=C*4;for(let F=0;F<_;F++){const re=m[F],ee=I[F],de=D[F],pe=Q*B*4*F;for(let G=0;G<re.count;G++){const fe=G*P;w===!0&&(l.fromBufferAttribute(re,G),O[pe+fe+0]=l.x,O[pe+fe+1]=l.y,O[pe+fe+2]=l.z,O[pe+fe+3]=0),b===!0&&(l.fromBufferAttribute(ee,G),O[pe+fe+4]=l.x,O[pe+fe+5]=l.y,O[pe+fe+6]=l.z,O[pe+fe+7]=0),S===!0&&(l.fromBufferAttribute(de,G),O[pe+fe+8]=l.x,O[pe+fe+9]=l.y,O[pe+fe+10]=l.z,O[pe+fe+11]=de.itemSize===4?l.w:1)}}v={count:_,texture:V,size:new Pt(Q,B)},r.set(h,v),h.addEventListener("dispose",N)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",u.morphTexture,n);else{let w=0;for(let S=0;S<g.length;S++)w+=g[S];const b=h.morphTargetsRelative?1:1-w;p.getUniforms().setValue(s,"morphTargetBaseInfluence",b),p.getUniforms().setValue(s,"morphTargetInfluences",g)}p.getUniforms().setValue(s,"morphTargetsTexture",v.texture,n),p.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:d}}function dS(s,e,n,r){let l=new WeakMap;function d(p){const g=r.render.frame,y=p.geometry,_=e.get(p,y);if(l.get(_)!==g&&(e.update(_),l.set(_,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==g&&(n.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,s.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const v=p.skeleton;l.get(v)!==g&&(v.update(),l.set(v,g))}return _}function u(){l=new WeakMap}function h(p){const g=p.target;g.removeEventListener("dispose",h),n.remove(g.instanceMatrix),g.instanceColor!==null&&n.remove(g.instanceColor)}return{update:d,dispose:u}}class Vx extends In{constructor(e,n,r,l,d,u,h,p,g,y=Vs){if(y!==Vs&&y!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&y===Vs&&(r=es),r===void 0&&y===Ys&&(r=$s),super(null,l,d,u,h,p,y,r,g),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=h!==void 0?h:gi,this.minFilter=p!==void 0?p:gi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const Hx=new In,wm=new Vx(1,1),Gx=new Lx,Wx=new Kv,Xx=new Ox,Tm=[],Am=[],Nm=new Float32Array(16),Cm=new Float32Array(9),Rm=new Float32Array(4);function ea(s,e,n){const r=s[0];if(r<=0||r>0)return s;const l=e*n;let d=Tm[l];if(d===void 0&&(d=new Float32Array(l),Tm[l]=d),e!==0){r.toArray(d,0);for(let u=1,h=0;u!==e;++u)h+=n,s[u].toArray(d,h)}return d}function nn(s,e){if(s.length!==e.length)return!1;for(let n=0,r=s.length;n<r;n++)if(s[n]!==e[n])return!1;return!0}function rn(s,e){for(let n=0,r=e.length;n<r;n++)s[n]=e[n]}function Vl(s,e){let n=Am[e];n===void 0&&(n=new Int32Array(e),Am[e]=n);for(let r=0;r!==e;++r)n[r]=s.allocateTextureUnit();return n}function uS(s,e){const n=this.cache;n[0]!==e&&(s.uniform1f(this.addr,e),n[0]=e)}function fS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;s.uniform2fv(this.addr,e),rn(n,e)}}function hS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(nn(n,e))return;s.uniform3fv(this.addr,e),rn(n,e)}}function pS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;s.uniform4fv(this.addr,e),rn(n,e)}}function mS(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(nn(n,e))return;s.uniformMatrix2fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,r))return;Rm.set(r),s.uniformMatrix2fv(this.addr,!1,Rm),rn(n,r)}}function xS(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(nn(n,e))return;s.uniformMatrix3fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,r))return;Cm.set(r),s.uniformMatrix3fv(this.addr,!1,Cm),rn(n,r)}}function gS(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(nn(n,e))return;s.uniformMatrix4fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,r))return;Nm.set(r),s.uniformMatrix4fv(this.addr,!1,Nm),rn(n,r)}}function vS(s,e){const n=this.cache;n[0]!==e&&(s.uniform1i(this.addr,e),n[0]=e)}function _S(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;s.uniform2iv(this.addr,e),rn(n,e)}}function yS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(nn(n,e))return;s.uniform3iv(this.addr,e),rn(n,e)}}function SS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;s.uniform4iv(this.addr,e),rn(n,e)}}function ES(s,e){const n=this.cache;n[0]!==e&&(s.uniform1ui(this.addr,e),n[0]=e)}function MS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;s.uniform2uiv(this.addr,e),rn(n,e)}}function bS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(nn(n,e))return;s.uniform3uiv(this.addr,e),rn(n,e)}}function wS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;s.uniform4uiv(this.addr,e),rn(n,e)}}function TS(s,e,n){const r=this.cache,l=n.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let d;this.type===s.SAMPLER_2D_SHADOW?(wm.compareFunction=Cx,d=wm):d=Hx,n.setTexture2D(e||d,l)}function AS(s,e,n){const r=this.cache,l=n.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),n.setTexture3D(e||Wx,l)}function NS(s,e,n){const r=this.cache,l=n.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),n.setTextureCube(e||Xx,l)}function CS(s,e,n){const r=this.cache,l=n.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),n.setTexture2DArray(e||Gx,l)}function RS(s){switch(s){case 5126:return uS;case 35664:return fS;case 35665:return hS;case 35666:return pS;case 35674:return mS;case 35675:return xS;case 35676:return gS;case 5124:case 35670:return vS;case 35667:case 35671:return _S;case 35668:case 35672:return yS;case 35669:case 35673:return SS;case 5125:return ES;case 36294:return MS;case 36295:return bS;case 36296:return wS;case 35678:case 36198:case 36298:case 36306:case 35682:return TS;case 35679:case 36299:case 36307:return AS;case 35680:case 36300:case 36308:case 36293:return NS;case 36289:case 36303:case 36311:case 36292:return CS}}function PS(s,e){s.uniform1fv(this.addr,e)}function LS(s,e){const n=ea(e,this.size,2);s.uniform2fv(this.addr,n)}function DS(s,e){const n=ea(e,this.size,3);s.uniform3fv(this.addr,n)}function FS(s,e){const n=ea(e,this.size,4);s.uniform4fv(this.addr,n)}function IS(s,e){const n=ea(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function US(s,e){const n=ea(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function kS(s,e){const n=ea(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function jS(s,e){s.uniform1iv(this.addr,e)}function OS(s,e){s.uniform2iv(this.addr,e)}function BS(s,e){s.uniform3iv(this.addr,e)}function zS(s,e){s.uniform4iv(this.addr,e)}function VS(s,e){s.uniform1uiv(this.addr,e)}function HS(s,e){s.uniform2uiv(this.addr,e)}function GS(s,e){s.uniform3uiv(this.addr,e)}function WS(s,e){s.uniform4uiv(this.addr,e)}function XS(s,e,n){const r=this.cache,l=e.length,d=Vl(n,l);nn(r,d)||(s.uniform1iv(this.addr,d),rn(r,d));for(let u=0;u!==l;++u)n.setTexture2D(e[u]||Hx,d[u])}function qS(s,e,n){const r=this.cache,l=e.length,d=Vl(n,l);nn(r,d)||(s.uniform1iv(this.addr,d),rn(r,d));for(let u=0;u!==l;++u)n.setTexture3D(e[u]||Wx,d[u])}function $S(s,e,n){const r=this.cache,l=e.length,d=Vl(n,l);nn(r,d)||(s.uniform1iv(this.addr,d),rn(r,d));for(let u=0;u!==l;++u)n.setTextureCube(e[u]||Xx,d[u])}function YS(s,e,n){const r=this.cache,l=e.length,d=Vl(n,l);nn(r,d)||(s.uniform1iv(this.addr,d),rn(r,d));for(let u=0;u!==l;++u)n.setTexture2DArray(e[u]||Gx,d[u])}function KS(s){switch(s){case 5126:return PS;case 35664:return LS;case 35665:return DS;case 35666:return FS;case 35674:return IS;case 35675:return US;case 35676:return kS;case 5124:case 35670:return jS;case 35667:case 35671:return OS;case 35668:case 35672:return BS;case 35669:case 35673:return zS;case 5125:return VS;case 36294:return HS;case 36295:return GS;case 36296:return WS;case 35678:case 36198:case 36298:case 36306:case 35682:return XS;case 35679:case 36299:case 36307:return qS;case 35680:case 36300:case 36308:case 36293:return $S;case 36289:case 36303:case 36311:case 36292:return YS}}class ZS{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.setValue=RS(n.type)}}class QS{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=KS(n.type)}}class JS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,r){const l=this.seq;for(let d=0,u=l.length;d!==u;++d){const h=l[d];h.setValue(e,n[h.id],r)}}}const eu=/(\w+)(\])?(\[|\.)?/g;function Pm(s,e){s.seq.push(e),s.map[e.id]=e}function eE(s,e,n){const r=s.name,l=r.length;for(eu.lastIndex=0;;){const d=eu.exec(r),u=eu.lastIndex;let h=d[1];const p=d[2]==="]",g=d[3];if(p&&(h=h|0),g===void 0||g==="["&&u+2===l){Pm(n,g===void 0?new ZS(h,s,e):new QS(h,s,e));break}else{let _=n.map[h];_===void 0&&(_=new JS(h),Pm(n,_)),n=_}}}class Ll{constructor(e,n){this.seq=[],this.map={};const r=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const d=e.getActiveUniform(n,l),u=e.getUniformLocation(n,d.name);eE(d,u,this)}}setValue(e,n,r,l){const d=this.map[n];d!==void 0&&d.setValue(e,r,l)}setOptional(e,n,r){const l=n[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,n,r,l){for(let d=0,u=n.length;d!==u;++d){const h=n[d],p=r[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,l)}}static seqWithValue(e,n){const r=[];for(let l=0,d=e.length;l!==d;++l){const u=e[l];u.id in n&&r.push(u)}return r}}function Lm(s,e,n){const r=s.createShader(e);return s.shaderSource(r,n),s.compileShader(r),r}const tE=37297;let nE=0;function iE(s,e){const n=s.split(`
`),r=[],l=Math.max(e-6,0),d=Math.min(e+6,n.length);for(let u=l;u<d;u++){const h=u+1;r.push(`${h===e?">":" "} ${h}: ${n[u]}`)}return r.join(`
`)}const Dm=new pt;function rE(s){wt._getMatrix(Dm,wt.workingColorSpace,s);const e=`mat3( ${Dm.elements.map(n=>n.toFixed(4))} )`;switch(wt.getTransfer(s)){case Ol:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Fm(s,e,n){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=s.getShaderInfoLog(e).trim();if(r&&l==="")return"";const d=/ERROR: 0:(\d+)/.exec(l);if(d){const u=parseInt(d[1]);return n.toUpperCase()+`

`+l+`

`+iE(s.getShaderSource(e),u)}else return l}function sE(s,e){const n=rE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function aE(s,e){let n;switch(e){case Mv:n="Linear";break;case bv:n="Reinhard";break;case wv:n="Cineon";break;case Tv:n="ACESFilmic";break;case Nv:n="AgX";break;case Cv:n="Neutral";break;case Av:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Ml=new ne;function oE(){wt.getLuminanceCoefficients(Ml);const s=Ml.x.toFixed(4),e=Ml.y.toFixed(4),n=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function cE(s){const e=[];for(const n in s){const r=s[n];r!==!1&&e.push("#define "+n+" "+r)}return e.join(`
`)}function dE(s,e){const n={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const d=s.getActiveAttrib(e,l),u=d.name;let h=1;d.type===s.FLOAT_MAT2&&(h=2),d.type===s.FLOAT_MAT3&&(h=3),d.type===s.FLOAT_MAT4&&(h=4),n[u]={type:d.type,location:s.getAttribLocation(e,u),locationSize:h}}return n}function za(s){return s!==""}function Im(s,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Um(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const uE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xu(s){return s.replace(uE,hE)}const fE=new Map;function hE(s,e){let n=mt[e];if(n===void 0){const r=fE.get(e);if(r!==void 0)n=mt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Xu(n)}const pE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function km(s){return s.replace(pE,mE)}function mE(s,e,n,r){let l="";for(let d=parseInt(e);d<parseInt(n);d++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+d+" ]").replace(/UNROLLED_LOOP_INDEX/g,d);return l}function jm(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function xE(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===mx?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===nv?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Hi&&(e="SHADOWMAP_TYPE_VSM"),e}function gE(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Xs:case qs:e="ENVMAP_TYPE_CUBE";break;case jl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vE(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case qs:e="ENVMAP_MODE_REFRACTION";break}return e}function _E(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case xx:e="ENVMAP_BLENDING_MULTIPLY";break;case Sv:e="ENVMAP_BLENDING_MIX";break;case Ev:e="ENVMAP_BLENDING_ADD";break}return e}function yE(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:r,maxMip:n}}function SE(s,e,n,r){const l=s.getContext(),d=n.defines;let u=n.vertexShader,h=n.fragmentShader;const p=xE(n),g=gE(n),y=vE(n),_=_E(n),v=yE(n),E=lE(n),w=cE(d),b=l.createProgram();let S,m,I=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w].filter(za).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w].filter(za).join(`
`),m.length>0&&(m+=`
`)):(S=[jm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+y:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),m=[jm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.envMap?"#define "+y:"",n.envMap?"#define "+_:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==wr?"#define TONE_MAPPING":"",n.toneMapping!==wr?mt.tonemapping_pars_fragment:"",n.toneMapping!==wr?aE("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,sE("linearToOutputTexel",n.outputColorSpace),oE(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(za).join(`
`)),u=Xu(u),u=Im(u,n),u=Um(u,n),h=Xu(h),h=Im(h,n),h=Um(h,n),u=km(u),h=km(h),n.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,S=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",n.glslVersion===Zp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Zp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const D=I+S+u,C=I+m+h,Q=Lm(l,l.VERTEX_SHADER,D),B=Lm(l,l.FRAGMENT_SHADER,C);l.attachShader(b,Q),l.attachShader(b,B),n.index0AttributeName!==void 0?l.bindAttribLocation(b,0,n.index0AttributeName):n.morphTargets===!0&&l.bindAttribLocation(b,0,"position"),l.linkProgram(b);function O(F){if(s.debug.checkShaderErrors){const re=l.getProgramInfoLog(b).trim(),ee=l.getShaderInfoLog(Q).trim(),de=l.getShaderInfoLog(B).trim();let pe=!0,G=!0;if(l.getProgramParameter(b,l.LINK_STATUS)===!1)if(pe=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(l,b,Q,B);else{const fe=Fm(l,Q,"vertex"),U=Fm(l,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(b,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+re+`
`+fe+`
`+U)}else re!==""?console.warn("THREE.WebGLProgram: Program Info Log:",re):(ee===""||de==="")&&(G=!1);G&&(F.diagnostics={runnable:pe,programLog:re,vertexShader:{log:ee,prefix:S},fragmentShader:{log:de,prefix:m}})}l.deleteShader(Q),l.deleteShader(B),V=new Ll(l,b),P=dE(l,b)}let V;this.getUniforms=function(){return V===void 0&&O(this),V};let P;this.getAttributes=function(){return P===void 0&&O(this),P};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=l.getProgramParameter(b,tE)),N},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(b),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=nE++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=Q,this.fragmentShader=B,this}let EE=0;class ME{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(n),d=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(l)===!1&&(u.add(l),l.usedTimes++),u.has(d)===!1&&(u.add(d),d.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const r of n)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let r=n.get(e);return r===void 0&&(r=new Set,n.set(e,r)),r}_getShaderStage(e){const n=this.shaderCache;let r=n.get(e);return r===void 0&&(r=new bE(e),n.set(e,r)),r}}class bE{constructor(e){this.id=EE++,this.code=e,this.usedTimes=0}}function wE(s,e,n,r,l,d,u){const h=new af,p=new ME,g=new Set,y=[],_=l.logarithmicDepthBuffer,v=l.vertexTextures;let E=l.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(P){return g.add(P),P===0?"uv":`uv${P}`}function S(P,N,F,re,ee){const de=re.fog,pe=ee.geometry,G=P.isMeshStandardMaterial?re.environment:null,fe=(P.isMeshStandardMaterial?n:e).get(P.envMap||G),U=fe&&fe.mapping===jl?fe.image.height:null,ce=w[P.type];P.precision!==null&&(E=l.getMaxPrecision(P.precision),E!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",E,"instead."));const te=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,j=te!==void 0?te.length:0;let ie=0;pe.morphAttributes.position!==void 0&&(ie=1),pe.morphAttributes.normal!==void 0&&(ie=2),pe.morphAttributes.color!==void 0&&(ie=3);let Re,K,ge,Me;if(ce){const it=wi[ce];Re=it.vertexShader,K=it.fragmentShader}else Re=P.vertexShader,K=P.fragmentShader,p.update(P),ge=p.getVertexShaderID(P),Me=p.getFragmentShaderID(P);const _e=s.getRenderTarget(),Pe=s.state.buffers.depth.getReversed(),De=ee.isInstancedMesh===!0,Ke=ee.isBatchedMesh===!0,Tt=!!P.map,ut=!!P.matcap,At=!!fe,X=!!P.aoMap,$t=!!P.lightMap,ct=!!P.bumpMap,lt=!!P.normalMap,Ze=!!P.displacementMap,St=!!P.emissiveMap,Ge=!!P.metalnessMap,L=!!P.roughnessMap,T=P.anisotropy>0,R=P.clearcoat>0,ue=P.dispersion>0,xe=P.iridescence>0,me=P.sheen>0,ze=P.transmission>0,Le=T&&!!P.anisotropyMap,Ie=R&&!!P.clearcoatMap,at=R&&!!P.clearcoatNormalMap,we=R&&!!P.clearcoatRoughnessMap,ke=xe&&!!P.iridescenceMap,Qe=xe&&!!P.iridescenceThicknessMap,tt=me&&!!P.sheenColorMap,je=me&&!!P.sheenRoughnessMap,ft=!!P.specularMap,nt=!!P.specularColorMap,Et=!!P.specularIntensityMap,W=ze&&!!P.transmissionMap,he=ze&&!!P.thicknessMap,Y=!!P.gradientMap,se=!!P.alphaMap,ve=P.alphaTest>0,Ae=!!P.alphaHash,We=!!P.extensions;let dt=wr;P.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(dt=s.toneMapping);const Mt={shaderID:ce,shaderType:P.type,shaderName:P.name,vertexShader:Re,fragmentShader:K,defines:P.defines,customVertexShaderID:ge,customFragmentShaderID:Me,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:E,batching:Ke,batchingColor:Ke&&ee._colorsTexture!==null,instancing:De,instancingColor:De&&ee.instanceColor!==null,instancingMorph:De&&ee.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:_e===null?s.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Zs,alphaToCoverage:!!P.alphaToCoverage,map:Tt,matcap:ut,envMap:At,envMapMode:At&&fe.mapping,envMapCubeUVHeight:U,aoMap:X,lightMap:$t,bumpMap:ct,normalMap:lt,displacementMap:v&&Ze,emissiveMap:St,normalMapObjectSpace:lt&&P.normalMapType===Dv,normalMapTangentSpace:lt&&P.normalMapType===Nx,metalnessMap:Ge,roughnessMap:L,anisotropy:T,anisotropyMap:Le,clearcoat:R,clearcoatMap:Ie,clearcoatNormalMap:at,clearcoatRoughnessMap:we,dispersion:ue,iridescence:xe,iridescenceMap:ke,iridescenceThicknessMap:Qe,sheen:me,sheenColorMap:tt,sheenRoughnessMap:je,specularMap:ft,specularColorMap:nt,specularIntensityMap:Et,transmission:ze,transmissionMap:W,thicknessMap:he,gradientMap:Y,opaque:P.transparent===!1&&P.blending===zs&&P.alphaToCoverage===!1,alphaMap:se,alphaTest:ve,alphaHash:Ae,combine:P.combine,mapUv:Tt&&b(P.map.channel),aoMapUv:X&&b(P.aoMap.channel),lightMapUv:$t&&b(P.lightMap.channel),bumpMapUv:ct&&b(P.bumpMap.channel),normalMapUv:lt&&b(P.normalMap.channel),displacementMapUv:Ze&&b(P.displacementMap.channel),emissiveMapUv:St&&b(P.emissiveMap.channel),metalnessMapUv:Ge&&b(P.metalnessMap.channel),roughnessMapUv:L&&b(P.roughnessMap.channel),anisotropyMapUv:Le&&b(P.anisotropyMap.channel),clearcoatMapUv:Ie&&b(P.clearcoatMap.channel),clearcoatNormalMapUv:at&&b(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&b(P.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&b(P.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&b(P.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&b(P.sheenColorMap.channel),sheenRoughnessMapUv:je&&b(P.sheenRoughnessMap.channel),specularMapUv:ft&&b(P.specularMap.channel),specularColorMapUv:nt&&b(P.specularColorMap.channel),specularIntensityMapUv:Et&&b(P.specularIntensityMap.channel),transmissionMapUv:W&&b(P.transmissionMap.channel),thicknessMapUv:he&&b(P.thicknessMap.channel),alphaMapUv:se&&b(P.alphaMap.channel),vertexTangents:!!pe.attributes.tangent&&(lt||T),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,pointsUvs:ee.isPoints===!0&&!!pe.attributes.uv&&(Tt||se),fog:!!de,useFog:P.fog===!0,fogExp2:!!de&&de.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:Pe,skinning:ee.isSkinnedMesh===!0,morphTargets:pe.morphAttributes.position!==void 0,morphNormals:pe.morphAttributes.normal!==void 0,morphColors:pe.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ie,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:P.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:dt,decodeVideoTexture:Tt&&P.map.isVideoTexture===!0&&wt.getTransfer(P.map.colorSpace)===It,decodeVideoTextureEmissive:St&&P.emissiveMap.isVideoTexture===!0&&wt.getTransfer(P.emissiveMap.colorSpace)===It,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===Gi,flipSided:P.side===Fn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:We&&P.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&P.extensions.multiDraw===!0||Ke)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Mt.vertexUv1s=g.has(1),Mt.vertexUv2s=g.has(2),Mt.vertexUv3s=g.has(3),g.clear(),Mt}function m(P){const N=[];if(P.shaderID?N.push(P.shaderID):(N.push(P.customVertexShaderID),N.push(P.customFragmentShaderID)),P.defines!==void 0)for(const F in P.defines)N.push(F),N.push(P.defines[F]);return P.isRawShaderMaterial===!1&&(I(N,P),D(N,P),N.push(s.outputColorSpace)),N.push(P.customProgramCacheKey),N.join()}function I(P,N){P.push(N.precision),P.push(N.outputColorSpace),P.push(N.envMapMode),P.push(N.envMapCubeUVHeight),P.push(N.mapUv),P.push(N.alphaMapUv),P.push(N.lightMapUv),P.push(N.aoMapUv),P.push(N.bumpMapUv),P.push(N.normalMapUv),P.push(N.displacementMapUv),P.push(N.emissiveMapUv),P.push(N.metalnessMapUv),P.push(N.roughnessMapUv),P.push(N.anisotropyMapUv),P.push(N.clearcoatMapUv),P.push(N.clearcoatNormalMapUv),P.push(N.clearcoatRoughnessMapUv),P.push(N.iridescenceMapUv),P.push(N.iridescenceThicknessMapUv),P.push(N.sheenColorMapUv),P.push(N.sheenRoughnessMapUv),P.push(N.specularMapUv),P.push(N.specularColorMapUv),P.push(N.specularIntensityMapUv),P.push(N.transmissionMapUv),P.push(N.thicknessMapUv),P.push(N.combine),P.push(N.fogExp2),P.push(N.sizeAttenuation),P.push(N.morphTargetsCount),P.push(N.morphAttributeCount),P.push(N.numDirLights),P.push(N.numPointLights),P.push(N.numSpotLights),P.push(N.numSpotLightMaps),P.push(N.numHemiLights),P.push(N.numRectAreaLights),P.push(N.numDirLightShadows),P.push(N.numPointLightShadows),P.push(N.numSpotLightShadows),P.push(N.numSpotLightShadowsWithMaps),P.push(N.numLightProbes),P.push(N.shadowMapType),P.push(N.toneMapping),P.push(N.numClippingPlanes),P.push(N.numClipIntersection),P.push(N.depthPacking)}function D(P,N){h.disableAll(),N.supportsVertexTextures&&h.enable(0),N.instancing&&h.enable(1),N.instancingColor&&h.enable(2),N.instancingMorph&&h.enable(3),N.matcap&&h.enable(4),N.envMap&&h.enable(5),N.normalMapObjectSpace&&h.enable(6),N.normalMapTangentSpace&&h.enable(7),N.clearcoat&&h.enable(8),N.iridescence&&h.enable(9),N.alphaTest&&h.enable(10),N.vertexColors&&h.enable(11),N.vertexAlphas&&h.enable(12),N.vertexUv1s&&h.enable(13),N.vertexUv2s&&h.enable(14),N.vertexUv3s&&h.enable(15),N.vertexTangents&&h.enable(16),N.anisotropy&&h.enable(17),N.alphaHash&&h.enable(18),N.batching&&h.enable(19),N.dispersion&&h.enable(20),N.batchingColor&&h.enable(21),P.push(h.mask),h.disableAll(),N.fog&&h.enable(0),N.useFog&&h.enable(1),N.flatShading&&h.enable(2),N.logarithmicDepthBuffer&&h.enable(3),N.reverseDepthBuffer&&h.enable(4),N.skinning&&h.enable(5),N.morphTargets&&h.enable(6),N.morphNormals&&h.enable(7),N.morphColors&&h.enable(8),N.premultipliedAlpha&&h.enable(9),N.shadowMapEnabled&&h.enable(10),N.doubleSided&&h.enable(11),N.flipSided&&h.enable(12),N.useDepthPacking&&h.enable(13),N.dithering&&h.enable(14),N.transmission&&h.enable(15),N.sheen&&h.enable(16),N.opaque&&h.enable(17),N.pointsUvs&&h.enable(18),N.decodeVideoTexture&&h.enable(19),N.decodeVideoTextureEmissive&&h.enable(20),N.alphaToCoverage&&h.enable(21),P.push(h.mask)}function C(P){const N=w[P.type];let F;if(N){const re=wi[N];F=l_.clone(re.uniforms)}else F=P.uniforms;return F}function Q(P,N){let F;for(let re=0,ee=y.length;re<ee;re++){const de=y[re];if(de.cacheKey===N){F=de,++F.usedTimes;break}}return F===void 0&&(F=new SE(s,N,P,d),y.push(F)),F}function B(P){if(--P.usedTimes===0){const N=y.indexOf(P);y[N]=y[y.length-1],y.pop(),P.destroy()}}function O(P){p.remove(P)}function V(){p.dispose()}return{getParameters:S,getProgramCacheKey:m,getUniforms:C,acquireProgram:Q,releaseProgram:B,releaseShaderCache:O,programs:y,dispose:V}}function TE(){let s=new WeakMap;function e(u){return s.has(u)}function n(u){let h=s.get(u);return h===void 0&&(h={},s.set(u,h)),h}function r(u){s.delete(u)}function l(u,h,p){s.get(u)[h]=p}function d(){s=new WeakMap}return{has:e,get:n,remove:r,update:l,dispose:d}}function AE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Om(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Bm(){const s=[];let e=0;const n=[],r=[],l=[];function d(){e=0,n.length=0,r.length=0,l.length=0}function u(_,v,E,w,b,S){let m=s[e];return m===void 0?(m={id:_.id,object:_,geometry:v,material:E,groupOrder:w,renderOrder:_.renderOrder,z:b,group:S},s[e]=m):(m.id=_.id,m.object=_,m.geometry=v,m.material=E,m.groupOrder=w,m.renderOrder=_.renderOrder,m.z=b,m.group=S),e++,m}function h(_,v,E,w,b,S){const m=u(_,v,E,w,b,S);E.transmission>0?r.push(m):E.transparent===!0?l.push(m):n.push(m)}function p(_,v,E,w,b,S){const m=u(_,v,E,w,b,S);E.transmission>0?r.unshift(m):E.transparent===!0?l.unshift(m):n.unshift(m)}function g(_,v){n.length>1&&n.sort(_||AE),r.length>1&&r.sort(v||Om),l.length>1&&l.sort(v||Om)}function y(){for(let _=e,v=s.length;_<v;_++){const E=s[_];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:n,transmissive:r,transparent:l,init:d,push:h,unshift:p,finish:y,sort:g}}function NE(){let s=new WeakMap;function e(r,l){const d=s.get(r);let u;return d===void 0?(u=new Bm,s.set(r,[u])):l>=d.length?(u=new Bm,d.push(u)):u=d[l],u}function n(){s=new WeakMap}return{get:e,dispose:n}}function CE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new ne,color:new gt};break;case"SpotLight":n={position:new ne,direction:new ne,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new ne,color:new gt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new ne,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":n={color:new gt,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return s[e.id]=n,n}}}function RE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=n,n}}}let PE=0;function LE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function DE(s){const e=new CE,n=RE(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new ne);const l=new ne,d=new Vt,u=new Vt;function h(g){let y=0,_=0,v=0;for(let P=0;P<9;P++)r.probe[P].set(0,0,0);let E=0,w=0,b=0,S=0,m=0,I=0,D=0,C=0,Q=0,B=0,O=0;g.sort(LE);for(let P=0,N=g.length;P<N;P++){const F=g[P],re=F.color,ee=F.intensity,de=F.distance,pe=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)y+=re.r*ee,_+=re.g*ee,v+=re.b*ee;else if(F.isLightProbe){for(let G=0;G<9;G++)r.probe[G].addScaledVector(F.sh.coefficients[G],ee);O++}else if(F.isDirectionalLight){const G=e.get(F);if(G.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const fe=F.shadow,U=n.get(F);U.shadowIntensity=fe.intensity,U.shadowBias=fe.bias,U.shadowNormalBias=fe.normalBias,U.shadowRadius=fe.radius,U.shadowMapSize=fe.mapSize,r.directionalShadow[E]=U,r.directionalShadowMap[E]=pe,r.directionalShadowMatrix[E]=F.shadow.matrix,I++}r.directional[E]=G,E++}else if(F.isSpotLight){const G=e.get(F);G.position.setFromMatrixPosition(F.matrixWorld),G.color.copy(re).multiplyScalar(ee),G.distance=de,G.coneCos=Math.cos(F.angle),G.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),G.decay=F.decay,r.spot[b]=G;const fe=F.shadow;if(F.map&&(r.spotLightMap[Q]=F.map,Q++,fe.updateMatrices(F),F.castShadow&&B++),r.spotLightMatrix[b]=fe.matrix,F.castShadow){const U=n.get(F);U.shadowIntensity=fe.intensity,U.shadowBias=fe.bias,U.shadowNormalBias=fe.normalBias,U.shadowRadius=fe.radius,U.shadowMapSize=fe.mapSize,r.spotShadow[b]=U,r.spotShadowMap[b]=pe,C++}b++}else if(F.isRectAreaLight){const G=e.get(F);G.color.copy(re).multiplyScalar(ee),G.halfWidth.set(F.width*.5,0,0),G.halfHeight.set(0,F.height*.5,0),r.rectArea[S]=G,S++}else if(F.isPointLight){const G=e.get(F);if(G.color.copy(F.color).multiplyScalar(F.intensity),G.distance=F.distance,G.decay=F.decay,F.castShadow){const fe=F.shadow,U=n.get(F);U.shadowIntensity=fe.intensity,U.shadowBias=fe.bias,U.shadowNormalBias=fe.normalBias,U.shadowRadius=fe.radius,U.shadowMapSize=fe.mapSize,U.shadowCameraNear=fe.camera.near,U.shadowCameraFar=fe.camera.far,r.pointShadow[w]=U,r.pointShadowMap[w]=pe,r.pointShadowMatrix[w]=F.shadow.matrix,D++}r.point[w]=G,w++}else if(F.isHemisphereLight){const G=e.get(F);G.skyColor.copy(F.color).multiplyScalar(ee),G.groundColor.copy(F.groundColor).multiplyScalar(ee),r.hemi[m]=G,m++}}S>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Fe.LTC_FLOAT_1,r.rectAreaLTC2=Fe.LTC_FLOAT_2):(r.rectAreaLTC1=Fe.LTC_HALF_1,r.rectAreaLTC2=Fe.LTC_HALF_2)),r.ambient[0]=y,r.ambient[1]=_,r.ambient[2]=v;const V=r.hash;(V.directionalLength!==E||V.pointLength!==w||V.spotLength!==b||V.rectAreaLength!==S||V.hemiLength!==m||V.numDirectionalShadows!==I||V.numPointShadows!==D||V.numSpotShadows!==C||V.numSpotMaps!==Q||V.numLightProbes!==O)&&(r.directional.length=E,r.spot.length=b,r.rectArea.length=S,r.point.length=w,r.hemi.length=m,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.pointShadow.length=D,r.pointShadowMap.length=D,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=I,r.pointShadowMatrix.length=D,r.spotLightMatrix.length=C+Q-B,r.spotLightMap.length=Q,r.numSpotLightShadowsWithMaps=B,r.numLightProbes=O,V.directionalLength=E,V.pointLength=w,V.spotLength=b,V.rectAreaLength=S,V.hemiLength=m,V.numDirectionalShadows=I,V.numPointShadows=D,V.numSpotShadows=C,V.numSpotMaps=Q,V.numLightProbes=O,r.version=PE++)}function p(g,y){let _=0,v=0,E=0,w=0,b=0;const S=y.matrixWorldInverse;for(let m=0,I=g.length;m<I;m++){const D=g[m];if(D.isDirectionalLight){const C=r.directional[_];C.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(S),_++}else if(D.isSpotLight){const C=r.spot[E];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(S),C.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(S),E++}else if(D.isRectAreaLight){const C=r.rectArea[w];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(S),u.identity(),d.copy(D.matrixWorld),d.premultiply(S),u.extractRotation(d),C.halfWidth.set(D.width*.5,0,0),C.halfHeight.set(0,D.height*.5,0),C.halfWidth.applyMatrix4(u),C.halfHeight.applyMatrix4(u),w++}else if(D.isPointLight){const C=r.point[v];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(S),v++}else if(D.isHemisphereLight){const C=r.hemi[b];C.direction.setFromMatrixPosition(D.matrixWorld),C.direction.transformDirection(S),b++}}}return{setup:h,setupView:p,state:r}}function zm(s){const e=new DE(s),n=[],r=[];function l(y){g.camera=y,n.length=0,r.length=0}function d(y){n.push(y)}function u(y){r.push(y)}function h(){e.setup(n)}function p(y){e.setupView(n,y)}const g={lightsArray:n,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:h,setupLightsView:p,pushLight:d,pushShadow:u}}function FE(s){let e=new WeakMap;function n(l,d=0){const u=e.get(l);let h;return u===void 0?(h=new zm(s),e.set(l,[h])):d>=u.length?(h=new zm(s),u.push(h)):h=u[d],h}function r(){e=new WeakMap}return{get:n,dispose:r}}class IE extends Js{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Pv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class UE extends Js{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const kE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jE=`uniform sampler2D shadow_pass;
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
}`;function OE(s,e,n){let r=new of;const l=new Pt,d=new Pt,u=new qt,h=new IE({depthPacking:Lv}),p=new UE,g={},y=n.maxTextureSize,_={[Tr]:Fn,[Fn]:Tr,[Gi]:Gi},v=new Ar({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:kE,fragmentShader:jE}),E=v.clone();E.defines.HORIZONTAL_PASS=1;const w=new vi;w.setAttribute("position",new Ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new xi(w,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mx;let m=this.type;this.render=function(B,O,V){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||B.length===0)return;const P=s.getRenderTarget(),N=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),re=s.state;re.setBlending(br),re.buffers.color.setClear(1,1,1,1),re.buffers.depth.setTest(!0),re.setScissorTest(!1);const ee=m!==Hi&&this.type===Hi,de=m===Hi&&this.type!==Hi;for(let pe=0,G=B.length;pe<G;pe++){const fe=B[pe],U=fe.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;l.copy(U.mapSize);const ce=U.getFrameExtents();if(l.multiply(ce),d.copy(U.mapSize),(l.x>y||l.y>y)&&(l.x>y&&(d.x=Math.floor(y/ce.x),l.x=d.x*ce.x,U.mapSize.x=d.x),l.y>y&&(d.y=Math.floor(y/ce.y),l.y=d.y*ce.y,U.mapSize.y=d.y)),U.map===null||ee===!0||de===!0){const j=this.type!==Hi?{minFilter:gi,magFilter:gi}:{};U.map!==null&&U.map.dispose(),U.map=new ts(l.x,l.y,j),U.map.texture.name=fe.name+".shadowMap",U.camera.updateProjectionMatrix()}s.setRenderTarget(U.map),s.clear();const te=U.getViewportCount();for(let j=0;j<te;j++){const ie=U.getViewport(j);u.set(d.x*ie.x,d.y*ie.y,d.x*ie.z,d.y*ie.w),re.viewport(u),U.updateMatrices(fe,j),r=U.getFrustum(),C(O,V,U.camera,fe,this.type)}U.isPointLightShadow!==!0&&this.type===Hi&&I(U,V),U.needsUpdate=!1}m=this.type,S.needsUpdate=!1,s.setRenderTarget(P,N,F)};function I(B,O){const V=e.update(b);v.defines.VSM_SAMPLES!==B.blurSamples&&(v.defines.VSM_SAMPLES=B.blurSamples,E.defines.VSM_SAMPLES=B.blurSamples,v.needsUpdate=!0,E.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new ts(l.x,l.y)),v.uniforms.shadow_pass.value=B.map.texture,v.uniforms.resolution.value=B.mapSize,v.uniforms.radius.value=B.radius,s.setRenderTarget(B.mapPass),s.clear(),s.renderBufferDirect(O,null,V,v,b,null),E.uniforms.shadow_pass.value=B.mapPass.texture,E.uniforms.resolution.value=B.mapSize,E.uniforms.radius.value=B.radius,s.setRenderTarget(B.map),s.clear(),s.renderBufferDirect(O,null,V,E,b,null)}function D(B,O,V,P){let N=null;const F=V.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(F!==void 0)N=F;else if(N=V.isPointLight===!0?p:h,s.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const re=N.uuid,ee=O.uuid;let de=g[re];de===void 0&&(de={},g[re]=de);let pe=de[ee];pe===void 0&&(pe=N.clone(),de[ee]=pe,O.addEventListener("dispose",Q)),N=pe}if(N.visible=O.visible,N.wireframe=O.wireframe,P===Hi?N.side=O.shadowSide!==null?O.shadowSide:O.side:N.side=O.shadowSide!==null?O.shadowSide:_[O.side],N.alphaMap=O.alphaMap,N.alphaTest=O.alphaTest,N.map=O.map,N.clipShadows=O.clipShadows,N.clippingPlanes=O.clippingPlanes,N.clipIntersection=O.clipIntersection,N.displacementMap=O.displacementMap,N.displacementScale=O.displacementScale,N.displacementBias=O.displacementBias,N.wireframeLinewidth=O.wireframeLinewidth,N.linewidth=O.linewidth,V.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const re=s.properties.get(N);re.light=V}return N}function C(B,O,V,P,N){if(B.visible===!1)return;if(B.layers.test(O.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&N===Hi)&&(!B.frustumCulled||r.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,B.matrixWorld);const ee=e.update(B),de=B.material;if(Array.isArray(de)){const pe=ee.groups;for(let G=0,fe=pe.length;G<fe;G++){const U=pe[G],ce=de[U.materialIndex];if(ce&&ce.visible){const te=D(B,ce,P,N);B.onBeforeShadow(s,B,O,V,ee,te,U),s.renderBufferDirect(V,null,ee,te,B,U),B.onAfterShadow(s,B,O,V,ee,te,U)}}}else if(de.visible){const pe=D(B,de,P,N);B.onBeforeShadow(s,B,O,V,ee,pe,null),s.renderBufferDirect(V,null,ee,pe,B,null),B.onAfterShadow(s,B,O,V,ee,pe,null)}}const re=B.children;for(let ee=0,de=re.length;ee<de;ee++)C(re[ee],O,V,P,N)}function Q(B){B.target.removeEventListener("dispose",Q);for(const V in g){const P=g[V],N=B.target.uuid;N in P&&(P[N].dispose(),delete P[N])}}}const BE={[lu]:cu,[du]:hu,[uu]:pu,[Ws]:fu,[cu]:lu,[hu]:du,[pu]:uu,[fu]:Ws};function zE(s,e){function n(){let W=!1;const he=new qt;let Y=null;const se=new qt(0,0,0,0);return{setMask:function(ve){Y!==ve&&!W&&(s.colorMask(ve,ve,ve,ve),Y=ve)},setLocked:function(ve){W=ve},setClear:function(ve,Ae,We,dt,Mt){Mt===!0&&(ve*=dt,Ae*=dt,We*=dt),he.set(ve,Ae,We,dt),se.equals(he)===!1&&(s.clearColor(ve,Ae,We,dt),se.copy(he))},reset:function(){W=!1,Y=null,se.set(-1,0,0,0)}}}function r(){let W=!1,he=!1,Y=null,se=null,ve=null;return{setReversed:function(Ae){if(he!==Ae){const We=e.get("EXT_clip_control");he?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);const dt=ve;ve=null,this.setClear(dt)}he=Ae},getReversed:function(){return he},setTest:function(Ae){Ae?_e(s.DEPTH_TEST):Pe(s.DEPTH_TEST)},setMask:function(Ae){Y!==Ae&&!W&&(s.depthMask(Ae),Y=Ae)},setFunc:function(Ae){if(he&&(Ae=BE[Ae]),se!==Ae){switch(Ae){case lu:s.depthFunc(s.NEVER);break;case cu:s.depthFunc(s.ALWAYS);break;case du:s.depthFunc(s.LESS);break;case Ws:s.depthFunc(s.LEQUAL);break;case uu:s.depthFunc(s.EQUAL);break;case fu:s.depthFunc(s.GEQUAL);break;case hu:s.depthFunc(s.GREATER);break;case pu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}se=Ae}},setLocked:function(Ae){W=Ae},setClear:function(Ae){ve!==Ae&&(he&&(Ae=1-Ae),s.clearDepth(Ae),ve=Ae)},reset:function(){W=!1,Y=null,se=null,ve=null,he=!1}}}function l(){let W=!1,he=null,Y=null,se=null,ve=null,Ae=null,We=null,dt=null,Mt=null;return{setTest:function(it){W||(it?_e(s.STENCIL_TEST):Pe(s.STENCIL_TEST))},setMask:function(it){he!==it&&!W&&(s.stencilMask(it),he=it)},setFunc:function(it,Bt,Wt){(Y!==it||se!==Bt||ve!==Wt)&&(s.stencilFunc(it,Bt,Wt),Y=it,se=Bt,ve=Wt)},setOp:function(it,Bt,Wt){(Ae!==it||We!==Bt||dt!==Wt)&&(s.stencilOp(it,Bt,Wt),Ae=it,We=Bt,dt=Wt)},setLocked:function(it){W=it},setClear:function(it){Mt!==it&&(s.clearStencil(it),Mt=it)},reset:function(){W=!1,he=null,Y=null,se=null,ve=null,Ae=null,We=null,dt=null,Mt=null}}}const d=new n,u=new r,h=new l,p=new WeakMap,g=new WeakMap;let y={},_={},v=new WeakMap,E=[],w=null,b=!1,S=null,m=null,I=null,D=null,C=null,Q=null,B=null,O=new gt(0,0,0),V=0,P=!1,N=null,F=null,re=null,ee=null,de=null;const pe=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,fe=0;const U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(U)[1]),G=fe>=1):U.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),G=fe>=2);let ce=null,te={};const j=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),Re=new qt().fromArray(j),K=new qt().fromArray(ie);function ge(W,he,Y,se){const ve=new Uint8Array(4),Ae=s.createTexture();s.bindTexture(W,Ae),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let We=0;We<Y;We++)W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?s.texImage3D(he,0,s.RGBA,1,1,se,0,s.RGBA,s.UNSIGNED_BYTE,ve):s.texImage2D(he+We,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ve);return Ae}const Me={};Me[s.TEXTURE_2D]=ge(s.TEXTURE_2D,s.TEXTURE_2D,1),Me[s.TEXTURE_CUBE_MAP]=ge(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[s.TEXTURE_2D_ARRAY]=ge(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Me[s.TEXTURE_3D]=ge(s.TEXTURE_3D,s.TEXTURE_3D,1,1),d.setClear(0,0,0,1),u.setClear(1),h.setClear(0),_e(s.DEPTH_TEST),u.setFunc(Ws),ct(!1),lt(Wp),_e(s.CULL_FACE),X(br);function _e(W){y[W]!==!0&&(s.enable(W),y[W]=!0)}function Pe(W){y[W]!==!1&&(s.disable(W),y[W]=!1)}function De(W,he){return _[W]!==he?(s.bindFramebuffer(W,he),_[W]=he,W===s.DRAW_FRAMEBUFFER&&(_[s.FRAMEBUFFER]=he),W===s.FRAMEBUFFER&&(_[s.DRAW_FRAMEBUFFER]=he),!0):!1}function Ke(W,he){let Y=E,se=!1;if(W){Y=v.get(he),Y===void 0&&(Y=[],v.set(he,Y));const ve=W.textures;if(Y.length!==ve.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let Ae=0,We=ve.length;Ae<We;Ae++)Y[Ae]=s.COLOR_ATTACHMENT0+Ae;Y.length=ve.length,se=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,se=!0);se&&s.drawBuffers(Y)}function Tt(W){return w!==W?(s.useProgram(W),w=W,!0):!1}const ut={[Kr]:s.FUNC_ADD,[rv]:s.FUNC_SUBTRACT,[sv]:s.FUNC_REVERSE_SUBTRACT};ut[av]=s.MIN,ut[ov]=s.MAX;const At={[lv]:s.ZERO,[cv]:s.ONE,[dv]:s.SRC_COLOR,[au]:s.SRC_ALPHA,[xv]:s.SRC_ALPHA_SATURATE,[pv]:s.DST_COLOR,[fv]:s.DST_ALPHA,[uv]:s.ONE_MINUS_SRC_COLOR,[ou]:s.ONE_MINUS_SRC_ALPHA,[mv]:s.ONE_MINUS_DST_COLOR,[hv]:s.ONE_MINUS_DST_ALPHA,[gv]:s.CONSTANT_COLOR,[vv]:s.ONE_MINUS_CONSTANT_COLOR,[_v]:s.CONSTANT_ALPHA,[yv]:s.ONE_MINUS_CONSTANT_ALPHA};function X(W,he,Y,se,ve,Ae,We,dt,Mt,it){if(W===br){b===!0&&(Pe(s.BLEND),b=!1);return}if(b===!1&&(_e(s.BLEND),b=!0),W!==iv){if(W!==S||it!==P){if((m!==Kr||C!==Kr)&&(s.blendEquation(s.FUNC_ADD),m=Kr,C=Kr),it)switch(W){case zs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xp:s.blendFunc(s.ONE,s.ONE);break;case qp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $p:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case zs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xp:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case qp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $p:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}I=null,D=null,Q=null,B=null,O.set(0,0,0),V=0,S=W,P=it}return}ve=ve||he,Ae=Ae||Y,We=We||se,(he!==m||ve!==C)&&(s.blendEquationSeparate(ut[he],ut[ve]),m=he,C=ve),(Y!==I||se!==D||Ae!==Q||We!==B)&&(s.blendFuncSeparate(At[Y],At[se],At[Ae],At[We]),I=Y,D=se,Q=Ae,B=We),(dt.equals(O)===!1||Mt!==V)&&(s.blendColor(dt.r,dt.g,dt.b,Mt),O.copy(dt),V=Mt),S=W,P=!1}function $t(W,he){W.side===Gi?Pe(s.CULL_FACE):_e(s.CULL_FACE);let Y=W.side===Fn;he&&(Y=!Y),ct(Y),W.blending===zs&&W.transparent===!1?X(br):X(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),u.setFunc(W.depthFunc),u.setTest(W.depthTest),u.setMask(W.depthWrite),d.setMask(W.colorWrite);const se=W.stencilWrite;h.setTest(se),se&&(h.setMask(W.stencilWriteMask),h.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),h.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),St(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):Pe(s.SAMPLE_ALPHA_TO_COVERAGE)}function ct(W){N!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),N=W)}function lt(W){W!==ev?(_e(s.CULL_FACE),W!==F&&(W===Wp?s.cullFace(s.BACK):W===tv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pe(s.CULL_FACE),F=W}function Ze(W){W!==re&&(G&&s.lineWidth(W),re=W)}function St(W,he,Y){W?(_e(s.POLYGON_OFFSET_FILL),(ee!==he||de!==Y)&&(s.polygonOffset(he,Y),ee=he,de=Y)):Pe(s.POLYGON_OFFSET_FILL)}function Ge(W){W?_e(s.SCISSOR_TEST):Pe(s.SCISSOR_TEST)}function L(W){W===void 0&&(W=s.TEXTURE0+pe-1),ce!==W&&(s.activeTexture(W),ce=W)}function T(W,he,Y){Y===void 0&&(ce===null?Y=s.TEXTURE0+pe-1:Y=ce);let se=te[Y];se===void 0&&(se={type:void 0,texture:void 0},te[Y]=se),(se.type!==W||se.texture!==he)&&(ce!==Y&&(s.activeTexture(Y),ce=Y),s.bindTexture(W,he||Me[W]),se.type=W,se.texture=he)}function R(){const W=te[ce];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ue(){try{s.compressedTexImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function me(){try{s.texSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ze(){try{s.texSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Le(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ie(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{s.texStorage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function we(){try{s.texStorage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ke(){try{s.texImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Qe(){try{s.texImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function tt(W){Re.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),Re.copy(W))}function je(W){K.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),K.copy(W))}function ft(W,he){let Y=g.get(he);Y===void 0&&(Y=new WeakMap,g.set(he,Y));let se=Y.get(W);se===void 0&&(se=s.getUniformBlockIndex(he,W.name),Y.set(W,se))}function nt(W,he){const se=g.get(he).get(W);p.get(he)!==se&&(s.uniformBlockBinding(he,se,W.__bindingPointIndex),p.set(he,se))}function Et(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),y={},ce=null,te={},_={},v=new WeakMap,E=[],w=null,b=!1,S=null,m=null,I=null,D=null,C=null,Q=null,B=null,O=new gt(0,0,0),V=0,P=!1,N=null,F=null,re=null,ee=null,de=null,Re.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),d.reset(),u.reset(),h.reset()}return{buffers:{color:d,depth:u,stencil:h},enable:_e,disable:Pe,bindFramebuffer:De,drawBuffers:Ke,useProgram:Tt,setBlending:X,setMaterial:$t,setFlipSided:ct,setCullFace:lt,setLineWidth:Ze,setPolygonOffset:St,setScissorTest:Ge,activeTexture:L,bindTexture:T,unbindTexture:R,compressedTexImage2D:ue,compressedTexImage3D:xe,texImage2D:ke,texImage3D:Qe,updateUBOMapping:ft,uniformBlockBinding:nt,texStorage2D:at,texStorage3D:we,texSubImage2D:me,texSubImage3D:ze,compressedTexSubImage2D:Le,compressedTexSubImage3D:Ie,scissor:tt,viewport:je,reset:Et}}function Vm(s,e,n,r){const l=VE(r);switch(n){case Sx:return s*e;case Mx:return s*e;case bx:return s*e*2;case wx:return s*e/l.components*l.byteLength;case tf:return s*e/l.components*l.byteLength;case Tx:return s*e*2/l.components*l.byteLength;case nf:return s*e*2/l.components*l.byteLength;case Ex:return s*e*3/l.components*l.byteLength;case mi:return s*e*4/l.components*l.byteLength;case rf:return s*e*4/l.components*l.byteLength;case Al:case Nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Cl:case Rl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yu:case Eu:return Math.max(s,16)*Math.max(e,8)/4;case _u:case Su:return Math.max(s,8)*Math.max(e,8)/2;case Mu:case bu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case wu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Tu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Au:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Nu:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ru:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Pu:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Lu:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Du:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Fu:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Iu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ku:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ju:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ou:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Pl:case Bu:case zu:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ax:case Vu:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Hu:case Gu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function VE(s){switch(s){case Yi:case vx:return{byteLength:1,components:1};case Va:case _x:case Wa:return{byteLength:2,components:1};case Ju:case ef:return{byteLength:2,components:4};case es:case Qu:case Wi:return{byteLength:4,components:1};case yx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function HE(s,e,n,r,l,d,u){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Pt,y=new WeakMap;let _;const v=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(L,T){return E?new OffscreenCanvas(L,T):Il("canvas")}function b(L,T,R){let ue=1;const xe=Ge(L);if((xe.width>R||xe.height>R)&&(ue=R/Math.max(xe.width,xe.height)),ue<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const me=Math.floor(ue*xe.width),ze=Math.floor(ue*xe.height);_===void 0&&(_=w(me,ze));const Le=T?w(me,ze):_;return Le.width=me,Le.height=ze,Le.getContext("2d").drawImage(L,0,0,me,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+me+"x"+ze+")."),Le}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),L;return L}function S(L){return L.generateMipmaps}function m(L){s.generateMipmap(L)}function I(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function D(L,T,R,ue,xe=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let me=T;if(T===s.RED&&(R===s.FLOAT&&(me=s.R32F),R===s.HALF_FLOAT&&(me=s.R16F),R===s.UNSIGNED_BYTE&&(me=s.R8)),T===s.RED_INTEGER&&(R===s.UNSIGNED_BYTE&&(me=s.R8UI),R===s.UNSIGNED_SHORT&&(me=s.R16UI),R===s.UNSIGNED_INT&&(me=s.R32UI),R===s.BYTE&&(me=s.R8I),R===s.SHORT&&(me=s.R16I),R===s.INT&&(me=s.R32I)),T===s.RG&&(R===s.FLOAT&&(me=s.RG32F),R===s.HALF_FLOAT&&(me=s.RG16F),R===s.UNSIGNED_BYTE&&(me=s.RG8)),T===s.RG_INTEGER&&(R===s.UNSIGNED_BYTE&&(me=s.RG8UI),R===s.UNSIGNED_SHORT&&(me=s.RG16UI),R===s.UNSIGNED_INT&&(me=s.RG32UI),R===s.BYTE&&(me=s.RG8I),R===s.SHORT&&(me=s.RG16I),R===s.INT&&(me=s.RG32I)),T===s.RGB_INTEGER&&(R===s.UNSIGNED_BYTE&&(me=s.RGB8UI),R===s.UNSIGNED_SHORT&&(me=s.RGB16UI),R===s.UNSIGNED_INT&&(me=s.RGB32UI),R===s.BYTE&&(me=s.RGB8I),R===s.SHORT&&(me=s.RGB16I),R===s.INT&&(me=s.RGB32I)),T===s.RGBA_INTEGER&&(R===s.UNSIGNED_BYTE&&(me=s.RGBA8UI),R===s.UNSIGNED_SHORT&&(me=s.RGBA16UI),R===s.UNSIGNED_INT&&(me=s.RGBA32UI),R===s.BYTE&&(me=s.RGBA8I),R===s.SHORT&&(me=s.RGBA16I),R===s.INT&&(me=s.RGBA32I)),T===s.RGB&&R===s.UNSIGNED_INT_5_9_9_9_REV&&(me=s.RGB9_E5),T===s.RGBA){const ze=xe?Ol:wt.getTransfer(ue);R===s.FLOAT&&(me=s.RGBA32F),R===s.HALF_FLOAT&&(me=s.RGBA16F),R===s.UNSIGNED_BYTE&&(me=ze===It?s.SRGB8_ALPHA8:s.RGBA8),R===s.UNSIGNED_SHORT_4_4_4_4&&(me=s.RGBA4),R===s.UNSIGNED_SHORT_5_5_5_1&&(me=s.RGB5_A1)}return(me===s.R16F||me===s.R32F||me===s.RG16F||me===s.RG32F||me===s.RGBA16F||me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function C(L,T){let R;return L?T===null||T===es||T===$s?R=s.DEPTH24_STENCIL8:T===Wi?R=s.DEPTH32F_STENCIL8:T===Va&&(R=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===es||T===$s?R=s.DEPTH_COMPONENT24:T===Wi?R=s.DEPTH_COMPONENT32F:T===Va&&(R=s.DEPTH_COMPONENT16),R}function Q(L,T){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==gi&&L.minFilter!==Ti?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function B(L){const T=L.target;T.removeEventListener("dispose",B),V(T),T.isVideoTexture&&y.delete(T)}function O(L){const T=L.target;T.removeEventListener("dispose",O),N(T)}function V(L){const T=r.get(L);if(T.__webglInit===void 0)return;const R=L.source,ue=v.get(R);if(ue){const xe=ue[T.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&P(L),Object.keys(ue).length===0&&v.delete(R)}r.remove(L)}function P(L){const T=r.get(L);s.deleteTexture(T.__webglTexture);const R=L.source,ue=v.get(R);delete ue[T.__cacheKey],u.memory.textures--}function N(L){const T=r.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),r.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(T.__webglFramebuffer[ue]))for(let xe=0;xe<T.__webglFramebuffer[ue].length;xe++)s.deleteFramebuffer(T.__webglFramebuffer[ue][xe]);else s.deleteFramebuffer(T.__webglFramebuffer[ue]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ue])}else{if(Array.isArray(T.__webglFramebuffer))for(let ue=0;ue<T.__webglFramebuffer.length;ue++)s.deleteFramebuffer(T.__webglFramebuffer[ue]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ue=0;ue<T.__webglColorRenderbuffer.length;ue++)T.__webglColorRenderbuffer[ue]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ue]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const R=L.textures;for(let ue=0,xe=R.length;ue<xe;ue++){const me=r.get(R[ue]);me.__webglTexture&&(s.deleteTexture(me.__webglTexture),u.memory.textures--),r.remove(R[ue])}r.remove(L)}let F=0;function re(){F=0}function ee(){const L=F;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),F+=1,L}function de(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function pe(L,T){const R=r.get(L);if(L.isVideoTexture&&Ze(L),L.isRenderTargetTexture===!1&&L.version>0&&R.__version!==L.version){const ue=L.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(R,L,T);return}}n.bindTexture(s.TEXTURE_2D,R.__webglTexture,s.TEXTURE0+T)}function G(L,T){const R=r.get(L);if(L.version>0&&R.__version!==L.version){K(R,L,T);return}n.bindTexture(s.TEXTURE_2D_ARRAY,R.__webglTexture,s.TEXTURE0+T)}function fe(L,T){const R=r.get(L);if(L.version>0&&R.__version!==L.version){K(R,L,T);return}n.bindTexture(s.TEXTURE_3D,R.__webglTexture,s.TEXTURE0+T)}function U(L,T){const R=r.get(L);if(L.version>0&&R.__version!==L.version){ge(R,L,T);return}n.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+T)}const ce={[gu]:s.REPEAT,[Qr]:s.CLAMP_TO_EDGE,[vu]:s.MIRRORED_REPEAT},te={[gi]:s.NEAREST,[Rv]:s.NEAREST_MIPMAP_NEAREST,[il]:s.NEAREST_MIPMAP_LINEAR,[Ti]:s.LINEAR,[Td]:s.LINEAR_MIPMAP_NEAREST,[Jr]:s.LINEAR_MIPMAP_LINEAR},j={[Fv]:s.NEVER,[Bv]:s.ALWAYS,[Iv]:s.LESS,[Cx]:s.LEQUAL,[Uv]:s.EQUAL,[Ov]:s.GEQUAL,[kv]:s.GREATER,[jv]:s.NOTEQUAL};function ie(L,T){if(T.type===Wi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ti||T.magFilter===Td||T.magFilter===il||T.magFilter===Jr||T.minFilter===Ti||T.minFilter===Td||T.minFilter===il||T.minFilter===Jr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,ce[T.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,ce[T.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,ce[T.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,te[T.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,te[T.minFilter]),T.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,j[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===gi||T.minFilter!==il&&T.minFilter!==Jr||T.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const R=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function Re(L,T){let R=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",B));const ue=T.source;let xe=v.get(ue);xe===void 0&&(xe={},v.set(ue,xe));const me=de(T);if(me!==L.__cacheKey){xe[me]===void 0&&(xe[me]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,R=!0),xe[me].usedTimes++;const ze=xe[L.__cacheKey];ze!==void 0&&(xe[L.__cacheKey].usedTimes--,ze.usedTimes===0&&P(T)),L.__cacheKey=me,L.__webglTexture=xe[me].texture}return R}function K(L,T,R){let ue=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ue=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ue=s.TEXTURE_3D);const xe=Re(L,T),me=T.source;n.bindTexture(ue,L.__webglTexture,s.TEXTURE0+R);const ze=r.get(me);if(me.version!==ze.__version||xe===!0){n.activeTexture(s.TEXTURE0+R);const Le=wt.getPrimaries(wt.workingColorSpace),Ie=T.colorSpace===Mr?null:wt.getPrimaries(T.colorSpace),at=T.colorSpace===Mr||Le===Ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let we=b(T.image,!1,l.maxTextureSize);we=St(T,we);const ke=d.convert(T.format,T.colorSpace),Qe=d.convert(T.type);let tt=D(T.internalFormat,ke,Qe,T.colorSpace,T.isVideoTexture);ie(ue,T);let je;const ft=T.mipmaps,nt=T.isVideoTexture!==!0,Et=ze.__version===void 0||xe===!0,W=me.dataReady,he=Q(T,we);if(T.isDepthTexture)tt=C(T.format===Ys,T.type),Et&&(nt?n.texStorage2D(s.TEXTURE_2D,1,tt,we.width,we.height):n.texImage2D(s.TEXTURE_2D,0,tt,we.width,we.height,0,ke,Qe,null));else if(T.isDataTexture)if(ft.length>0){nt&&Et&&n.texStorage2D(s.TEXTURE_2D,he,tt,ft[0].width,ft[0].height);for(let Y=0,se=ft.length;Y<se;Y++)je=ft[Y],nt?W&&n.texSubImage2D(s.TEXTURE_2D,Y,0,0,je.width,je.height,ke,Qe,je.data):n.texImage2D(s.TEXTURE_2D,Y,tt,je.width,je.height,0,ke,Qe,je.data);T.generateMipmaps=!1}else nt?(Et&&n.texStorage2D(s.TEXTURE_2D,he,tt,we.width,we.height),W&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,we.width,we.height,ke,Qe,we.data)):n.texImage2D(s.TEXTURE_2D,0,tt,we.width,we.height,0,ke,Qe,we.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){nt&&Et&&n.texStorage3D(s.TEXTURE_2D_ARRAY,he,tt,ft[0].width,ft[0].height,we.depth);for(let Y=0,se=ft.length;Y<se;Y++)if(je=ft[Y],T.format!==mi)if(ke!==null)if(nt){if(W)if(T.layerUpdates.size>0){const ve=Vm(je.width,je.height,T.format,T.type);for(const Ae of T.layerUpdates){const We=je.data.subarray(Ae*ve/je.data.BYTES_PER_ELEMENT,(Ae+1)*ve/je.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,Ae,je.width,je.height,1,ke,We)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,je.width,je.height,we.depth,ke,je.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,tt,je.width,je.height,we.depth,0,je.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?W&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,je.width,je.height,we.depth,ke,Qe,je.data):n.texImage3D(s.TEXTURE_2D_ARRAY,Y,tt,je.width,je.height,we.depth,0,ke,Qe,je.data)}else{nt&&Et&&n.texStorage2D(s.TEXTURE_2D,he,tt,ft[0].width,ft[0].height);for(let Y=0,se=ft.length;Y<se;Y++)je=ft[Y],T.format!==mi?ke!==null?nt?W&&n.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,je.width,je.height,ke,je.data):n.compressedTexImage2D(s.TEXTURE_2D,Y,tt,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?W&&n.texSubImage2D(s.TEXTURE_2D,Y,0,0,je.width,je.height,ke,Qe,je.data):n.texImage2D(s.TEXTURE_2D,Y,tt,je.width,je.height,0,ke,Qe,je.data)}else if(T.isDataArrayTexture)if(nt){if(Et&&n.texStorage3D(s.TEXTURE_2D_ARRAY,he,tt,we.width,we.height,we.depth),W)if(T.layerUpdates.size>0){const Y=Vm(we.width,we.height,T.format,T.type);for(const se of T.layerUpdates){const ve=we.data.subarray(se*Y/we.data.BYTES_PER_ELEMENT,(se+1)*Y/we.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,se,we.width,we.height,1,ke,Qe,ve)}T.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,ke,Qe,we.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,tt,we.width,we.height,we.depth,0,ke,Qe,we.data);else if(T.isData3DTexture)nt?(Et&&n.texStorage3D(s.TEXTURE_3D,he,tt,we.width,we.height,we.depth),W&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,ke,Qe,we.data)):n.texImage3D(s.TEXTURE_3D,0,tt,we.width,we.height,we.depth,0,ke,Qe,we.data);else if(T.isFramebufferTexture){if(Et)if(nt)n.texStorage2D(s.TEXTURE_2D,he,tt,we.width,we.height);else{let Y=we.width,se=we.height;for(let ve=0;ve<he;ve++)n.texImage2D(s.TEXTURE_2D,ve,tt,Y,se,0,ke,Qe,null),Y>>=1,se>>=1}}else if(ft.length>0){if(nt&&Et){const Y=Ge(ft[0]);n.texStorage2D(s.TEXTURE_2D,he,tt,Y.width,Y.height)}for(let Y=0,se=ft.length;Y<se;Y++)je=ft[Y],nt?W&&n.texSubImage2D(s.TEXTURE_2D,Y,0,0,ke,Qe,je):n.texImage2D(s.TEXTURE_2D,Y,tt,ke,Qe,je);T.generateMipmaps=!1}else if(nt){if(Et){const Y=Ge(we);n.texStorage2D(s.TEXTURE_2D,he,tt,Y.width,Y.height)}W&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,ke,Qe,we)}else n.texImage2D(s.TEXTURE_2D,0,tt,ke,Qe,we);S(T)&&m(ue),ze.__version=me.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ge(L,T,R){if(T.image.length!==6)return;const ue=Re(L,T),xe=T.source;n.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+R);const me=r.get(xe);if(xe.version!==me.__version||ue===!0){n.activeTexture(s.TEXTURE0+R);const ze=wt.getPrimaries(wt.workingColorSpace),Le=T.colorSpace===Mr?null:wt.getPrimaries(T.colorSpace),Ie=T.colorSpace===Mr||ze===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const at=T.isCompressedTexture||T.image[0].isCompressedTexture,we=T.image[0]&&T.image[0].isDataTexture,ke=[];for(let se=0;se<6;se++)!at&&!we?ke[se]=b(T.image[se],!0,l.maxCubemapSize):ke[se]=we?T.image[se].image:T.image[se],ke[se]=St(T,ke[se]);const Qe=ke[0],tt=d.convert(T.format,T.colorSpace),je=d.convert(T.type),ft=D(T.internalFormat,tt,je,T.colorSpace),nt=T.isVideoTexture!==!0,Et=me.__version===void 0||ue===!0,W=xe.dataReady;let he=Q(T,Qe);ie(s.TEXTURE_CUBE_MAP,T);let Y;if(at){nt&&Et&&n.texStorage2D(s.TEXTURE_CUBE_MAP,he,ft,Qe.width,Qe.height);for(let se=0;se<6;se++){Y=ke[se].mipmaps;for(let ve=0;ve<Y.length;ve++){const Ae=Y[ve];T.format!==mi?tt!==null?nt?W&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve,0,0,Ae.width,Ae.height,tt,Ae.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve,ft,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?W&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve,0,0,Ae.width,Ae.height,tt,je,Ae.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve,ft,Ae.width,Ae.height,0,tt,je,Ae.data)}}}else{if(Y=T.mipmaps,nt&&Et){Y.length>0&&he++;const se=Ge(ke[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,he,ft,se.width,se.height)}for(let se=0;se<6;se++)if(we){nt?W&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ke[se].width,ke[se].height,tt,je,ke[se].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ft,ke[se].width,ke[se].height,0,tt,je,ke[se].data);for(let ve=0;ve<Y.length;ve++){const We=Y[ve].image[se].image;nt?W&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve+1,0,0,We.width,We.height,tt,je,We.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve+1,ft,We.width,We.height,0,tt,je,We.data)}}else{nt?W&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,tt,je,ke[se]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ft,tt,je,ke[se]);for(let ve=0;ve<Y.length;ve++){const Ae=Y[ve];nt?W&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve+1,0,0,tt,je,Ae.image[se]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve+1,ft,tt,je,Ae.image[se])}}}S(T)&&m(s.TEXTURE_CUBE_MAP),me.__version=xe.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Me(L,T,R,ue,xe,me){const ze=d.convert(R.format,R.colorSpace),Le=d.convert(R.type),Ie=D(R.internalFormat,ze,Le,R.colorSpace),at=r.get(T),we=r.get(R);if(we.__renderTarget=T,!at.__hasExternalTextures){const ke=Math.max(1,T.width>>me),Qe=Math.max(1,T.height>>me);xe===s.TEXTURE_3D||xe===s.TEXTURE_2D_ARRAY?n.texImage3D(xe,me,Ie,ke,Qe,T.depth,0,ze,Le,null):n.texImage2D(xe,me,Ie,ke,Qe,0,ze,Le,null)}n.bindFramebuffer(s.FRAMEBUFFER,L),lt(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ue,xe,we.__webglTexture,0,ct(T)):(xe===s.TEXTURE_2D||xe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ue,xe,we.__webglTexture,me),n.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(L,T,R){if(s.bindRenderbuffer(s.RENDERBUFFER,L),T.depthBuffer){const ue=T.depthTexture,xe=ue&&ue.isDepthTexture?ue.type:null,me=C(T.stencilBuffer,xe),ze=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=ct(T);lt(T)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le,me,T.width,T.height):R?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le,me,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,me,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ze,s.RENDERBUFFER,L)}else{const ue=T.textures;for(let xe=0;xe<ue.length;xe++){const me=ue[xe],ze=d.convert(me.format,me.colorSpace),Le=d.convert(me.type),Ie=D(me.internalFormat,ze,Le,me.colorSpace),at=ct(T);R&&lt(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,at,Ie,T.width,T.height):lt(T)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,Ie,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ie,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pe(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(s.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ue=r.get(T.depthTexture);ue.__renderTarget=T,(!ue.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),pe(T.depthTexture,0);const xe=ue.__webglTexture,me=ct(T);if(T.depthTexture.format===Vs)lt(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0);else if(T.depthTexture.format===Ys)lt(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function De(L){const T=r.get(L),R=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const ue=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ue){const xe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ue.removeEventListener("dispose",xe)};ue.addEventListener("dispose",xe),T.__depthDisposeCallback=xe}T.__boundDepthTexture=ue}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");Pe(T.__webglFramebuffer,L)}else if(R){T.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(n.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ue]),T.__webglDepthbuffer[ue]===void 0)T.__webglDepthbuffer[ue]=s.createRenderbuffer(),_e(T.__webglDepthbuffer[ue],L,!1);else{const xe=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer[ue];s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,me)}}else if(n.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),_e(T.__webglDepthbuffer,L,!1);else{const ue=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,xe)}n.bindFramebuffer(s.FRAMEBUFFER,null)}function Ke(L,T,R){const ue=r.get(L);T!==void 0&&Me(ue.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),R!==void 0&&De(L)}function Tt(L){const T=L.texture,R=r.get(L),ue=r.get(T);L.addEventListener("dispose",O);const xe=L.textures,me=L.isWebGLCubeRenderTarget===!0,ze=xe.length>1;if(ze||(ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture()),ue.__version=T.version,u.memory.textures++),me){R.__webglFramebuffer=[];for(let Le=0;Le<6;Le++)if(T.mipmaps&&T.mipmaps.length>0){R.__webglFramebuffer[Le]=[];for(let Ie=0;Ie<T.mipmaps.length;Ie++)R.__webglFramebuffer[Le][Ie]=s.createFramebuffer()}else R.__webglFramebuffer[Le]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){R.__webglFramebuffer=[];for(let Le=0;Le<T.mipmaps.length;Le++)R.__webglFramebuffer[Le]=s.createFramebuffer()}else R.__webglFramebuffer=s.createFramebuffer();if(ze)for(let Le=0,Ie=xe.length;Le<Ie;Le++){const at=r.get(xe[Le]);at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture(),u.memory.textures++)}if(L.samples>0&&lt(L)===!1){R.__webglMultisampledFramebuffer=s.createFramebuffer(),R.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let Le=0;Le<xe.length;Le++){const Ie=xe[Le];R.__webglColorRenderbuffer[Le]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,R.__webglColorRenderbuffer[Le]);const at=d.convert(Ie.format,Ie.colorSpace),we=d.convert(Ie.type),ke=D(Ie.internalFormat,at,we,Ie.colorSpace,L.isXRRenderTarget===!0),Qe=ct(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Qe,ke,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,R.__webglColorRenderbuffer[Le])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(R.__webglDepthRenderbuffer=s.createRenderbuffer(),_e(R.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(me){n.bindTexture(s.TEXTURE_CUBE_MAP,ue.__webglTexture),ie(s.TEXTURE_CUBE_MAP,T);for(let Le=0;Le<6;Le++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ie=0;Ie<T.mipmaps.length;Ie++)Me(R.__webglFramebuffer[Le][Ie],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ie);else Me(R.__webglFramebuffer[Le],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0);S(T)&&m(s.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ze){for(let Le=0,Ie=xe.length;Le<Ie;Le++){const at=xe[Le],we=r.get(at);n.bindTexture(s.TEXTURE_2D,we.__webglTexture),ie(s.TEXTURE_2D,at),Me(R.__webglFramebuffer,L,at,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,0),S(at)&&m(s.TEXTURE_2D)}n.unbindTexture()}else{let Le=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Le=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(Le,ue.__webglTexture),ie(Le,T),T.mipmaps&&T.mipmaps.length>0)for(let Ie=0;Ie<T.mipmaps.length;Ie++)Me(R.__webglFramebuffer[Ie],L,T,s.COLOR_ATTACHMENT0,Le,Ie);else Me(R.__webglFramebuffer,L,T,s.COLOR_ATTACHMENT0,Le,0);S(T)&&m(Le),n.unbindTexture()}L.depthBuffer&&De(L)}function ut(L){const T=L.textures;for(let R=0,ue=T.length;R<ue;R++){const xe=T[R];if(S(xe)){const me=I(L),ze=r.get(xe).__webglTexture;n.bindTexture(me,ze),m(me),n.unbindTexture()}}}const At=[],X=[];function $t(L){if(L.samples>0){if(lt(L)===!1){const T=L.textures,R=L.width,ue=L.height;let xe=s.COLOR_BUFFER_BIT;const me=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ze=r.get(L),Le=T.length>1;if(Le)for(let Ie=0;Ie<T.length;Ie++)n.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Ie=0;Ie<T.length;Ie++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(xe|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(xe|=s.STENCIL_BUFFER_BIT)),Le){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ze.__webglColorRenderbuffer[Ie]);const at=r.get(T[Ie]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,at,0)}s.blitFramebuffer(0,0,R,ue,0,0,R,ue,xe,s.NEAREST),p===!0&&(At.length=0,X.length=0,At.push(s.COLOR_ATTACHMENT0+Ie),L.depthBuffer&&L.resolveDepthBuffer===!1&&(At.push(me),X.push(me),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,X)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,At))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Le)for(let Ie=0;Ie<T.length;Ie++){n.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,ze.__webglColorRenderbuffer[Ie]);const at=r.get(T[Ie]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,at,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&p){const T=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ct(L){return Math.min(l.maxSamples,L.samples)}function lt(L){const T=r.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ze(L){const T=u.render.frame;y.get(L)!==T&&(y.set(L,T),L.update())}function St(L,T){const R=L.colorSpace,ue=L.format,xe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||R!==Zs&&R!==Mr&&(wt.getTransfer(R)===It?(ue!==mi||xe!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",R)),T}function Ge(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(g.width=L.naturalWidth||L.width,g.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(g.width=L.displayWidth,g.height=L.displayHeight):(g.width=L.width,g.height=L.height),g}this.allocateTextureUnit=ee,this.resetTextureUnits=re,this.setTexture2D=pe,this.setTexture2DArray=G,this.setTexture3D=fe,this.setTextureCube=U,this.rebindTextures=Ke,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=lt}function GE(s,e){function n(r,l=Mr){let d;const u=wt.getTransfer(l);if(r===Yi)return s.UNSIGNED_BYTE;if(r===Ju)return s.UNSIGNED_SHORT_4_4_4_4;if(r===ef)return s.UNSIGNED_SHORT_5_5_5_1;if(r===yx)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===vx)return s.BYTE;if(r===_x)return s.SHORT;if(r===Va)return s.UNSIGNED_SHORT;if(r===Qu)return s.INT;if(r===es)return s.UNSIGNED_INT;if(r===Wi)return s.FLOAT;if(r===Wa)return s.HALF_FLOAT;if(r===Sx)return s.ALPHA;if(r===Ex)return s.RGB;if(r===mi)return s.RGBA;if(r===Mx)return s.LUMINANCE;if(r===bx)return s.LUMINANCE_ALPHA;if(r===Vs)return s.DEPTH_COMPONENT;if(r===Ys)return s.DEPTH_STENCIL;if(r===wx)return s.RED;if(r===tf)return s.RED_INTEGER;if(r===Tx)return s.RG;if(r===nf)return s.RG_INTEGER;if(r===rf)return s.RGBA_INTEGER;if(r===Al||r===Nl||r===Cl||r===Rl)if(u===It)if(d=e.get("WEBGL_compressed_texture_s3tc_srgb"),d!==null){if(r===Al)return d.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Nl)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Cl)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Rl)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(d=e.get("WEBGL_compressed_texture_s3tc"),d!==null){if(r===Al)return d.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Nl)return d.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Cl)return d.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Rl)return d.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===_u||r===yu||r===Su||r===Eu)if(d=e.get("WEBGL_compressed_texture_pvrtc"),d!==null){if(r===_u)return d.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===yu)return d.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Su)return d.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Eu)return d.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Mu||r===bu||r===wu)if(d=e.get("WEBGL_compressed_texture_etc"),d!==null){if(r===Mu||r===bu)return u===It?d.COMPRESSED_SRGB8_ETC2:d.COMPRESSED_RGB8_ETC2;if(r===wu)return u===It?d.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:d.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Tu||r===Au||r===Nu||r===Cu||r===Ru||r===Pu||r===Lu||r===Du||r===Fu||r===Iu||r===Uu||r===ku||r===ju||r===Ou)if(d=e.get("WEBGL_compressed_texture_astc"),d!==null){if(r===Tu)return u===It?d.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:d.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Au)return u===It?d.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:d.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Nu)return u===It?d.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:d.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Cu)return u===It?d.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:d.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ru)return u===It?d.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:d.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Pu)return u===It?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:d.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Lu)return u===It?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:d.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Du)return u===It?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:d.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Fu)return u===It?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:d.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Iu)return u===It?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:d.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Uu)return u===It?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:d.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ku)return u===It?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:d.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ju)return u===It?d.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:d.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ou)return u===It?d.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:d.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Pl||r===Bu||r===zu)if(d=e.get("EXT_texture_compression_bptc"),d!==null){if(r===Pl)return u===It?d.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:d.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Bu)return d.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===zu)return d.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ax||r===Vu||r===Hu||r===Gu)if(d=e.get("EXT_texture_compression_rgtc"),d!==null){if(r===Pl)return d.COMPRESSED_RED_RGTC1_EXT;if(r===Vu)return d.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Hu)return d.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Gu)return d.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===$s?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:n}}class WE extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class bl extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const XE={type:"move"};class tu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const r of e.hand.values())this._getHandJoint(n,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,r){let l=null,d=null,u=null;const h=this._targetRay,p=this._grip,g=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(g&&e.hand){u=!0;for(const b of e.hand.values()){const S=n.getJointPose(b,r),m=this._getHandJoint(g,b);S!==null&&(m.matrix.fromArray(S.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=S.radius),m.visible=S!==null}const y=g.joints["index-finger-tip"],_=g.joints["thumb-tip"],v=y.position.distanceTo(_.position),E=.02,w=.005;g.inputState.pinching&&v>E+w?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&v<=E-w&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(d=n.getPose(e.gripSpace,r),d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,d.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(d.linearVelocity)):p.hasLinearVelocity=!1,d.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(d.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(l=n.getPose(e.targetRaySpace,r),l===null&&d!==null&&(l=d),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(XE)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=d!==null),g!==null&&(g.visible=u!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const r=new bl;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[n.jointName]=r,e.add(r)}return e.joints[n.jointName]}}const qE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$E=`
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

}`;class YE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,r){if(this.texture===null){const l=new In,d=e.properties.get(l);d.__webglTexture=n.texture,(n.depthNear!=r.depthNear||n.depthFar!=r.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,r=new Ar({vertexShader:qE,fragmentShader:$E,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new xi(new zl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class KE extends Qs{constructor(e,n){super();const r=this;let l=null,d=1,u=null,h="local-floor",p=1,g=null,y=null,_=null,v=null,E=null,w=null;const b=new YE,S=n.getContextAttributes();let m=null,I=null;const D=[],C=[],Q=new Pt;let B=null;const O=new ti;O.viewport=new qt;const V=new ti;V.viewport=new qt;const P=[O,V],N=new WE;let F=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ge=D[K];return ge===void 0&&(ge=new tu,D[K]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(K){let ge=D[K];return ge===void 0&&(ge=new tu,D[K]=ge),ge.getGripSpace()},this.getHand=function(K){let ge=D[K];return ge===void 0&&(ge=new tu,D[K]=ge),ge.getHandSpace()};function ee(K){const ge=C.indexOf(K.inputSource);if(ge===-1)return;const Me=D[ge];Me!==void 0&&(Me.update(K.inputSource,K.frame,g||u),Me.dispatchEvent({type:K.type,data:K.inputSource}))}function de(){l.removeEventListener("select",ee),l.removeEventListener("selectstart",ee),l.removeEventListener("selectend",ee),l.removeEventListener("squeeze",ee),l.removeEventListener("squeezestart",ee),l.removeEventListener("squeezeend",ee),l.removeEventListener("end",de),l.removeEventListener("inputsourceschange",pe);for(let K=0;K<D.length;K++){const ge=C[K];ge!==null&&(C[K]=null,D[K].disconnect(ge))}F=null,re=null,b.reset(),e.setRenderTarget(m),E=null,v=null,_=null,l=null,I=null,Re.stop(),r.isPresenting=!1,e.setPixelRatio(B),e.setSize(Q.width,Q.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){d=K,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){h=K,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||u},this.setReferenceSpace=function(K){g=K},this.getBaseLayer=function(){return v!==null?v:E},this.getBinding=function(){return _},this.getFrame=function(){return w},this.getSession=function(){return l},this.setSession=async function(K){if(l=K,l!==null){if(m=e.getRenderTarget(),l.addEventListener("select",ee),l.addEventListener("selectstart",ee),l.addEventListener("selectend",ee),l.addEventListener("squeeze",ee),l.addEventListener("squeezestart",ee),l.addEventListener("squeezeend",ee),l.addEventListener("end",de),l.addEventListener("inputsourceschange",pe),S.xrCompatible!==!0&&await n.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(Q),l.renderState.layers===void 0){const ge={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:d};E=new XRWebGLLayer(l,n,ge),l.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),I=new ts(E.framebufferWidth,E.framebufferHeight,{format:mi,type:Yi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let ge=null,Me=null,_e=null;S.depth&&(_e=S.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ge=S.stencil?Ys:Vs,Me=S.stencil?$s:es);const Pe={colorFormat:n.RGBA8,depthFormat:_e,scaleFactor:d};_=new XRWebGLBinding(l,n),v=_.createProjectionLayer(Pe),l.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),I=new ts(v.textureWidth,v.textureHeight,{format:mi,type:Yi,depthTexture:new Vx(v.textureWidth,v.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(p),g=null,u=await l.requestReferenceSpace(h),Re.setContext(l),Re.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function pe(K){for(let ge=0;ge<K.removed.length;ge++){const Me=K.removed[ge],_e=C.indexOf(Me);_e>=0&&(C[_e]=null,D[_e].disconnect(Me))}for(let ge=0;ge<K.added.length;ge++){const Me=K.added[ge];let _e=C.indexOf(Me);if(_e===-1){for(let De=0;De<D.length;De++)if(De>=C.length){C.push(Me),_e=De;break}else if(C[De]===null){C[De]=Me,_e=De;break}if(_e===-1)break}const Pe=D[_e];Pe&&Pe.connect(Me)}}const G=new ne,fe=new ne;function U(K,ge,Me){G.setFromMatrixPosition(ge.matrixWorld),fe.setFromMatrixPosition(Me.matrixWorld);const _e=G.distanceTo(fe),Pe=ge.projectionMatrix.elements,De=Me.projectionMatrix.elements,Ke=Pe[14]/(Pe[10]-1),Tt=Pe[14]/(Pe[10]+1),ut=(Pe[9]+1)/Pe[5],At=(Pe[9]-1)/Pe[5],X=(Pe[8]-1)/Pe[0],$t=(De[8]+1)/De[0],ct=Ke*X,lt=Ke*$t,Ze=_e/(-X+$t),St=Ze*-X;if(ge.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(St),K.translateZ(Ze),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Pe[10]===-1)K.projectionMatrix.copy(ge.projectionMatrix),K.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{const Ge=Ke+Ze,L=Tt+Ze,T=ct-St,R=lt+(_e-St),ue=ut*Tt/L*Ge,xe=At*Tt/L*Ge;K.projectionMatrix.makePerspective(T,R,ue,xe,Ge,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ce(K,ge){ge===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ge.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(l===null)return;let ge=K.near,Me=K.far;b.texture!==null&&(b.depthNear>0&&(ge=b.depthNear),b.depthFar>0&&(Me=b.depthFar)),N.near=V.near=O.near=ge,N.far=V.far=O.far=Me,(F!==N.near||re!==N.far)&&(l.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,re=N.far),O.layers.mask=K.layers.mask|2,V.layers.mask=K.layers.mask|4,N.layers.mask=O.layers.mask|V.layers.mask;const _e=K.parent,Pe=N.cameras;ce(N,_e);for(let De=0;De<Pe.length;De++)ce(Pe[De],_e);Pe.length===2?U(N,O,V):N.projectionMatrix.copy(O.projectionMatrix),te(K,N,_e)};function te(K,ge,Me){Me===null?K.matrix.copy(ge.matrixWorld):(K.matrix.copy(Me.matrixWorld),K.matrix.invert(),K.matrix.multiply(ge.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ge.projectionMatrix),K.projectionMatrixInverse.copy(ge.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Wu*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(v===null&&E===null))return p},this.setFoveation=function(K){p=K,v!==null&&(v.fixedFoveation=K),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=K)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(N)};let j=null;function ie(K,ge){if(y=ge.getViewerPose(g||u),w=ge,y!==null){const Me=y.views;E!==null&&(e.setRenderTargetFramebuffer(I,E.framebuffer),e.setRenderTarget(I));let _e=!1;Me.length!==N.cameras.length&&(N.cameras.length=0,_e=!0);for(let De=0;De<Me.length;De++){const Ke=Me[De];let Tt=null;if(E!==null)Tt=E.getViewport(Ke);else{const At=_.getViewSubImage(v,Ke);Tt=At.viewport,De===0&&(e.setRenderTargetTextures(I,At.colorTexture,v.ignoreDepthValues?void 0:At.depthStencilTexture),e.setRenderTarget(I))}let ut=P[De];ut===void 0&&(ut=new ti,ut.layers.enable(De),ut.viewport=new qt,P[De]=ut),ut.matrix.fromArray(Ke.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(Ke.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),De===0&&(N.matrix.copy(ut.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),_e===!0&&N.cameras.push(ut)}const Pe=l.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")){const De=_.getDepthInformation(Me[0]);De&&De.isValid&&De.texture&&b.init(e,De,l.renderState)}}for(let Me=0;Me<D.length;Me++){const _e=C[Me],Pe=D[Me];_e!==null&&Pe!==void 0&&Pe.update(_e,ge,g||u)}j&&j(K,ge),ge.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ge}),w=null}const Re=new Bx;Re.setAnimationLoop(ie),this.setAnimationLoop=function(K){j=K},this.dispose=function(){}}}const qr=new Ni,ZE=new Vt;function QE(s,e){function n(S,m){S.matrixAutoUpdate===!0&&S.updateMatrix(),m.value.copy(S.matrix)}function r(S,m){m.color.getRGB(S.fogColor.value,kx(s)),m.isFog?(S.fogNear.value=m.near,S.fogFar.value=m.far):m.isFogExp2&&(S.fogDensity.value=m.density)}function l(S,m,I,D,C){m.isMeshBasicMaterial||m.isMeshLambertMaterial?d(S,m):m.isMeshToonMaterial?(d(S,m),_(S,m)):m.isMeshPhongMaterial?(d(S,m),y(S,m)):m.isMeshStandardMaterial?(d(S,m),v(S,m),m.isMeshPhysicalMaterial&&E(S,m,C)):m.isMeshMatcapMaterial?(d(S,m),w(S,m)):m.isMeshDepthMaterial?d(S,m):m.isMeshDistanceMaterial?(d(S,m),b(S,m)):m.isMeshNormalMaterial?d(S,m):m.isLineBasicMaterial?(u(S,m),m.isLineDashedMaterial&&h(S,m)):m.isPointsMaterial?p(S,m,I,D):m.isSpriteMaterial?g(S,m):m.isShadowMaterial?(S.color.value.copy(m.color),S.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function d(S,m){S.opacity.value=m.opacity,m.color&&S.diffuse.value.copy(m.color),m.emissive&&S.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(S.map.value=m.map,n(m.map,S.mapTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,n(m.alphaMap,S.alphaMapTransform)),m.bumpMap&&(S.bumpMap.value=m.bumpMap,n(m.bumpMap,S.bumpMapTransform),S.bumpScale.value=m.bumpScale,m.side===Fn&&(S.bumpScale.value*=-1)),m.normalMap&&(S.normalMap.value=m.normalMap,n(m.normalMap,S.normalMapTransform),S.normalScale.value.copy(m.normalScale),m.side===Fn&&S.normalScale.value.negate()),m.displacementMap&&(S.displacementMap.value=m.displacementMap,n(m.displacementMap,S.displacementMapTransform),S.displacementScale.value=m.displacementScale,S.displacementBias.value=m.displacementBias),m.emissiveMap&&(S.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,S.emissiveMapTransform)),m.specularMap&&(S.specularMap.value=m.specularMap,n(m.specularMap,S.specularMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest);const I=e.get(m),D=I.envMap,C=I.envMapRotation;D&&(S.envMap.value=D,qr.copy(C),qr.x*=-1,qr.y*=-1,qr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),S.envMapRotation.value.setFromMatrix4(ZE.makeRotationFromEuler(qr)),S.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=m.reflectivity,S.ior.value=m.ior,S.refractionRatio.value=m.refractionRatio),m.lightMap&&(S.lightMap.value=m.lightMap,S.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,S.lightMapTransform)),m.aoMap&&(S.aoMap.value=m.aoMap,S.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,S.aoMapTransform))}function u(S,m){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,m.map&&(S.map.value=m.map,n(m.map,S.mapTransform))}function h(S,m){S.dashSize.value=m.dashSize,S.totalSize.value=m.dashSize+m.gapSize,S.scale.value=m.scale}function p(S,m,I,D){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,S.size.value=m.size*I,S.scale.value=D*.5,m.map&&(S.map.value=m.map,n(m.map,S.uvTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,n(m.alphaMap,S.alphaMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest)}function g(S,m){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,S.rotation.value=m.rotation,m.map&&(S.map.value=m.map,n(m.map,S.mapTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,n(m.alphaMap,S.alphaMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest)}function y(S,m){S.specular.value.copy(m.specular),S.shininess.value=Math.max(m.shininess,1e-4)}function _(S,m){m.gradientMap&&(S.gradientMap.value=m.gradientMap)}function v(S,m){S.metalness.value=m.metalness,m.metalnessMap&&(S.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,S.metalnessMapTransform)),S.roughness.value=m.roughness,m.roughnessMap&&(S.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,S.roughnessMapTransform)),m.envMap&&(S.envMapIntensity.value=m.envMapIntensity)}function E(S,m,I){S.ior.value=m.ior,m.sheen>0&&(S.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),S.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(S.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,S.sheenColorMapTransform)),m.sheenRoughnessMap&&(S.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,S.sheenRoughnessMapTransform))),m.clearcoat>0&&(S.clearcoat.value=m.clearcoat,S.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(S.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,S.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(S.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Fn&&S.clearcoatNormalScale.value.negate())),m.dispersion>0&&(S.dispersion.value=m.dispersion),m.iridescence>0&&(S.iridescence.value=m.iridescence,S.iridescenceIOR.value=m.iridescenceIOR,S.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(S.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,S.iridescenceMapTransform)),m.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),m.transmission>0&&(S.transmission.value=m.transmission,S.transmissionSamplerMap.value=I.texture,S.transmissionSamplerSize.value.set(I.width,I.height),m.transmissionMap&&(S.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,S.transmissionMapTransform)),S.thickness.value=m.thickness,m.thicknessMap&&(S.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=m.attenuationDistance,S.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(S.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(S.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=m.specularIntensity,S.specularColor.value.copy(m.specularColor),m.specularColorMap&&(S.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,S.specularColorMapTransform)),m.specularIntensityMap&&(S.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,S.specularIntensityMapTransform))}function w(S,m){m.matcap&&(S.matcap.value=m.matcap)}function b(S,m){const I=e.get(m).light;S.referencePosition.value.setFromMatrixPosition(I.matrixWorld),S.nearDistance.value=I.shadow.camera.near,S.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function JE(s,e,n,r){let l={},d={},u=[];const h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function p(I,D){const C=D.program;r.uniformBlockBinding(I,C)}function g(I,D){let C=l[I.id];C===void 0&&(w(I),C=y(I),l[I.id]=C,I.addEventListener("dispose",S));const Q=D.program;r.updateUBOMapping(I,Q);const B=e.render.frame;d[I.id]!==B&&(v(I),d[I.id]=B)}function y(I){const D=_();I.__bindingPointIndex=D;const C=s.createBuffer(),Q=I.__size,B=I.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,Q,B),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,D,C),C}function _(){for(let I=0;I<h;I++)if(u.indexOf(I)===-1)return u.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(I){const D=l[I.id],C=I.uniforms,Q=I.__cache;s.bindBuffer(s.UNIFORM_BUFFER,D);for(let B=0,O=C.length;B<O;B++){const V=Array.isArray(C[B])?C[B]:[C[B]];for(let P=0,N=V.length;P<N;P++){const F=V[P];if(E(F,B,P,Q)===!0){const re=F.__offset,ee=Array.isArray(F.value)?F.value:[F.value];let de=0;for(let pe=0;pe<ee.length;pe++){const G=ee[pe],fe=b(G);typeof G=="number"||typeof G=="boolean"?(F.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,re+de,F.__data)):G.isMatrix3?(F.__data[0]=G.elements[0],F.__data[1]=G.elements[1],F.__data[2]=G.elements[2],F.__data[3]=0,F.__data[4]=G.elements[3],F.__data[5]=G.elements[4],F.__data[6]=G.elements[5],F.__data[7]=0,F.__data[8]=G.elements[6],F.__data[9]=G.elements[7],F.__data[10]=G.elements[8],F.__data[11]=0):(G.toArray(F.__data,de),de+=fe.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,re,F.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function E(I,D,C,Q){const B=I.value,O=D+"_"+C;if(Q[O]===void 0)return typeof B=="number"||typeof B=="boolean"?Q[O]=B:Q[O]=B.clone(),!0;{const V=Q[O];if(typeof B=="number"||typeof B=="boolean"){if(V!==B)return Q[O]=B,!0}else if(V.equals(B)===!1)return V.copy(B),!0}return!1}function w(I){const D=I.uniforms;let C=0;const Q=16;for(let O=0,V=D.length;O<V;O++){const P=Array.isArray(D[O])?D[O]:[D[O]];for(let N=0,F=P.length;N<F;N++){const re=P[N],ee=Array.isArray(re.value)?re.value:[re.value];for(let de=0,pe=ee.length;de<pe;de++){const G=ee[de],fe=b(G),U=C%Q,ce=U%fe.boundary,te=U+ce;C+=ce,te!==0&&Q-te<fe.storage&&(C+=Q-te),re.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),re.__offset=C,C+=fe.storage}}}const B=C%Q;return B>0&&(C+=Q-B),I.__size=C,I.__cache={},this}function b(I){const D={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(D.boundary=4,D.storage=4):I.isVector2?(D.boundary=8,D.storage=8):I.isVector3||I.isColor?(D.boundary=16,D.storage=12):I.isVector4?(D.boundary=16,D.storage=16):I.isMatrix3?(D.boundary=48,D.storage=48):I.isMatrix4?(D.boundary=64,D.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),D}function S(I){const D=I.target;D.removeEventListener("dispose",S);const C=u.indexOf(D.__bindingPointIndex);u.splice(C,1),s.deleteBuffer(l[D.id]),delete l[D.id],delete d[D.id]}function m(){for(const I in l)s.deleteBuffer(l[I]);u=[],l={},d={}}return{bind:p,update:g,dispose:m}}class eM{constructor(e={}){const{canvas:n=Vv(),context:r=null,depth:l=!0,stencil:d=!1,alpha:u=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:y="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=u;const w=new Uint32Array(4),b=new Int32Array(4);let S=null,m=null;const I=[],D=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ei,this.toneMapping=wr,this.toneMappingExposure=1;const C=this;let Q=!1,B=0,O=0,V=null,P=-1,N=null;const F=new qt,re=new qt;let ee=null;const de=new gt(0);let pe=0,G=n.width,fe=n.height,U=1,ce=null,te=null;const j=new qt(0,0,G,fe),ie=new qt(0,0,G,fe);let Re=!1;const K=new of;let ge=!1,Me=!1;const _e=new Vt,Pe=new Vt,De=new ne,Ke=new qt,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function At(){return V===null?U:1}let X=r;function $t(A,q){return n.getContext(A,q)}try{const A={alpha:!0,depth:l,stencil:d,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:y,failIfMajorPerformanceCaveat:_};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Zu}`),n.addEventListener("webglcontextlost",se,!1),n.addEventListener("webglcontextrestored",ve,!1),n.addEventListener("webglcontextcreationerror",Ae,!1),X===null){const q="webgl2";if(X=$t(q,A),X===null)throw $t(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ct,lt,Ze,St,Ge,L,T,R,ue,xe,me,ze,Le,Ie,at,we,ke,Qe,tt,je,ft,nt,Et,W;function he(){ct=new sS(X),ct.init(),nt=new GE(X,ct),lt=new J1(X,ct,e,nt),Ze=new zE(X,ct),lt.reverseDepthBuffer&&v&&Ze.buffers.depth.setReversed(!0),St=new lS(X),Ge=new TE,L=new HE(X,ct,Ze,Ge,lt,nt,St),T=new tS(C),R=new rS(C),ue=new m_(X),Et=new Z1(X,ue),xe=new aS(X,ue,St,Et),me=new dS(X,xe,ue,St),tt=new cS(X,lt,L),we=new eS(Ge),ze=new wE(C,T,R,ct,lt,Et,we),Le=new QE(C,Ge),Ie=new NE,at=new FE(ct),Qe=new K1(C,T,R,Ze,me,E,p),ke=new OE(C,me,lt),W=new JE(X,St,lt,Ze),je=new Q1(X,ct,St),ft=new oS(X,ct,St),St.programs=ze.programs,C.capabilities=lt,C.extensions=ct,C.properties=Ge,C.renderLists=Ie,C.shadowMap=ke,C.state=Ze,C.info=St}he();const Y=new KE(C,X);this.xr=Y,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const A=ct.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ct.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(A){A!==void 0&&(U=A,this.setSize(G,fe,!1))},this.getSize=function(A){return A.set(G,fe)},this.setSize=function(A,q,oe=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,fe=q,n.width=Math.floor(A*U),n.height=Math.floor(q*U),oe===!0&&(n.style.width=A+"px",n.style.height=q+"px"),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(G*U,fe*U).floor()},this.setDrawingBufferSize=function(A,q,oe){G=A,fe=q,U=oe,n.width=Math.floor(A*oe),n.height=Math.floor(q*oe),this.setViewport(0,0,A,q)},this.getCurrentViewport=function(A){return A.copy(F)},this.getViewport=function(A){return A.copy(j)},this.setViewport=function(A,q,oe,le){A.isVector4?j.set(A.x,A.y,A.z,A.w):j.set(A,q,oe,le),Ze.viewport(F.copy(j).multiplyScalar(U).round())},this.getScissor=function(A){return A.copy(ie)},this.setScissor=function(A,q,oe,le){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,q,oe,le),Ze.scissor(re.copy(ie).multiplyScalar(U).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(A){Ze.setScissorTest(Re=A)},this.setOpaqueSort=function(A){ce=A},this.setTransparentSort=function(A){te=A},this.getClearColor=function(A){return A.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor.apply(Qe,arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha.apply(Qe,arguments)},this.clear=function(A=!0,q=!0,oe=!0){let le=0;if(A){let $=!1;if(V!==null){const Ce=V.texture.format;$=Ce===rf||Ce===nf||Ce===tf}if($){const Ce=V.texture.type,Te=Ce===Yi||Ce===es||Ce===Va||Ce===$s||Ce===Ju||Ce===ef,Xe=Qe.getClearColor(),Ve=Qe.getClearAlpha(),rt=Xe.r,ot=Xe.g,qe=Xe.b;Te?(w[0]=rt,w[1]=ot,w[2]=qe,w[3]=Ve,X.clearBufferuiv(X.COLOR,0,w)):(b[0]=rt,b[1]=ot,b[2]=qe,b[3]=Ve,X.clearBufferiv(X.COLOR,0,b))}else le|=X.COLOR_BUFFER_BIT}q&&(le|=X.DEPTH_BUFFER_BIT),oe&&(le|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",se,!1),n.removeEventListener("webglcontextrestored",ve,!1),n.removeEventListener("webglcontextcreationerror",Ae,!1),Ie.dispose(),at.dispose(),Ge.dispose(),T.dispose(),R.dispose(),me.dispose(),Et.dispose(),W.dispose(),ze.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Un),Y.removeEventListener("sessionend",ni),Hn.stop()};function se(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Q=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),Q=!1;const A=St.autoReset,q=ke.enabled,oe=ke.autoUpdate,le=ke.needsUpdate,$=ke.type;he(),St.autoReset=A,ke.enabled=q,ke.autoUpdate=oe,ke.needsUpdate=le,ke.type=$}function Ae(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function We(A){const q=A.target;q.removeEventListener("dispose",We),dt(q)}function dt(A){Mt(A),Ge.remove(A)}function Mt(A){const q=Ge.get(A).programs;q!==void 0&&(q.forEach(function(oe){ze.releaseProgram(oe)}),A.isShaderMaterial&&ze.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,oe,le,$,Ce){q===null&&(q=Tt);const Te=$.isMesh&&$.matrixWorld.determinant()<0,Xe=Qa(A,q,oe,le,$);Ze.setMaterial(le,Te);let Ve=oe.index,rt=1;if(le.wireframe===!0){if(Ve=xe.getWireframeAttribute(oe),Ve===void 0)return;rt=2}const ot=oe.drawRange,qe=oe.attributes.position;let yt=ot.start*rt,Rt=(ot.start+ot.count)*rt;Ce!==null&&(yt=Math.max(yt,Ce.start*rt),Rt=Math.min(Rt,(Ce.start+Ce.count)*rt)),Ve!==null?(yt=Math.max(yt,0),Rt=Math.min(Rt,Ve.count)):qe!=null&&(yt=Math.max(yt,0),Rt=Math.min(Rt,qe.count));const _t=Rt-yt;if(_t<0||_t===1/0)return;Et.setup($,le,Xe,oe,Ve);let hn,ht=je;if(Ve!==null&&(hn=ue.get(Ve),ht=ft,ht.setIndex(hn)),$.isMesh)le.wireframe===!0?(Ze.setLineWidth(le.wireframeLinewidth*At()),ht.setMode(X.LINES)):ht.setMode(X.TRIANGLES);else if($.isLine){let Ye=le.linewidth;Ye===void 0&&(Ye=1),Ze.setLineWidth(Ye*At()),$.isLineSegments?ht.setMode(X.LINES):$.isLineLoop?ht.setMode(X.LINE_LOOP):ht.setMode(X.LINE_STRIP)}else $.isPoints?ht.setMode(X.POINTS):$.isSprite&&ht.setMode(X.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)ht.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))ht.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Ye=$._multiDrawStarts,ii=$._multiDrawCounts,Nt=$._multiDrawCount,pn=Ve?ue.get(Ve).bytesPerElement:1,ri=Ge.get(le).currentProgram.getUniforms();for(let Qt=0;Qt<Nt;Qt++)ri.setValue(X,"_gl_DrawID",Qt),ht.render(Ye[Qt]/pn,ii[Qt])}else if($.isInstancedMesh)ht.renderInstances(yt,_t,$.count);else if(oe.isInstancedBufferGeometry){const Ye=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,ii=Math.min(oe.instanceCount,Ye);ht.renderInstances(yt,_t,ii)}else ht.render(yt,_t)};function it(A,q,oe){A.transparent===!0&&A.side===Gi&&A.forceSinglePass===!1?(A.side=Fn,A.needsUpdate=!0,ns(A,q,oe),A.side=Tr,A.needsUpdate=!0,ns(A,q,oe),A.side=Gi):ns(A,q,oe)}this.compile=function(A,q,oe=null){oe===null&&(oe=A),m=at.get(oe),m.init(q),D.push(m),oe.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),A!==oe&&A.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights();const le=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Ce=$.material;if(Ce)if(Array.isArray(Ce))for(let Te=0;Te<Ce.length;Te++){const Xe=Ce[Te];it(Xe,oe,$),le.add(Xe)}else it(Ce,oe,$),le.add(Ce)}),D.pop(),m=null,le},this.compileAsync=function(A,q,oe=null){const le=this.compile(A,q,oe);return new Promise($=>{function Ce(){if(le.forEach(function(Te){Ge.get(Te).currentProgram.isReady()&&le.delete(Te)}),le.size===0){$(A);return}setTimeout(Ce,10)}ct.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Bt=null;function Wt(A){Bt&&Bt(A)}function Un(){Hn.stop()}function ni(){Hn.start()}const Hn=new Bx;Hn.setAnimationLoop(Wt),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(A){Bt=A,Y.setAnimationLoop(A),A===null?Hn.stop():Hn.start()},Y.addEventListener("sessionstart",Un),Y.addEventListener("sessionend",ni),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(q),q=Y.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,q,V),m=at.get(A,D.length),m.init(q),D.push(m),Pe.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),K.setFromProjectionMatrix(Pe),Me=this.localClippingEnabled,ge=we.init(this.clippingPlanes,Me),S=Ie.get(A,I.length),S.init(),I.push(S),Y.enabled===!0&&Y.isPresenting===!0){const Ce=C.xr.getDepthSensingMesh();Ce!==null&&Gn(Ce,q,-1/0,C.sortObjects)}Gn(A,q,0,C.sortObjects),S.finish(),C.sortObjects===!0&&S.sort(ce,te),ut=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ut&&Qe.addToRenderList(S,A),this.info.render.frame++,ge===!0&&we.beginShadows();const oe=m.state.shadowsArray;ke.render(oe,A,q),ge===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();const le=S.opaque,$=S.transmissive;if(m.setupLights(),q.isArrayCamera){const Ce=q.cameras;if($.length>0)for(let Te=0,Xe=Ce.length;Te<Xe;Te++){const Ve=Ce[Te];Cr(le,$,A,Ve)}ut&&Qe.render(A);for(let Te=0,Xe=Ce.length;Te<Xe;Te++){const Ve=Ce[Te];Nr(S,A,Ve,Ve.viewport)}}else $.length>0&&Cr(le,$,A,q),ut&&Qe.render(A),Nr(S,A,q);V!==null&&(L.updateMultisampleRenderTarget(V),L.updateRenderTargetMipmap(V)),A.isScene===!0&&A.onAfterRender(C,A,q),Et.resetDefaultState(),P=-1,N=null,D.pop(),D.length>0?(m=D[D.length-1],ge===!0&&we.setGlobalState(C.clippingPlanes,m.state.camera)):m=null,I.pop(),I.length>0?S=I[I.length-1]:S=null};function Gn(A,q,oe,le){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)oe=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||K.intersectsSprite(A)){le&&Ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Pe);const Te=me.update(A),Xe=A.material;Xe.visible&&S.push(A,Te,Xe,oe,Ke.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||K.intersectsObject(A))){const Te=me.update(A),Xe=A.material;if(le&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ke.copy(A.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Ke.copy(Te.boundingSphere.center)),Ke.applyMatrix4(A.matrixWorld).applyMatrix4(Pe)),Array.isArray(Xe)){const Ve=Te.groups;for(let rt=0,ot=Ve.length;rt<ot;rt++){const qe=Ve[rt],yt=Xe[qe.materialIndex];yt&&yt.visible&&S.push(A,Te,yt,oe,Ke.z,qe)}}else Xe.visible&&S.push(A,Te,Xe,oe,Ke.z,null)}}const Ce=A.children;for(let Te=0,Xe=Ce.length;Te<Xe;Te++)Gn(Ce[Te],q,oe,le)}function Nr(A,q,oe,le){const $=A.opaque,Ce=A.transmissive,Te=A.transparent;m.setupLightsView(oe),ge===!0&&we.setGlobalState(C.clippingPlanes,oe),le&&Ze.viewport(F.copy(le)),$.length>0&&Ki($,q,oe),Ce.length>0&&Ki(Ce,q,oe),Te.length>0&&Ki(Te,q,oe),Ze.buffers.depth.setTest(!0),Ze.buffers.depth.setMask(!0),Ze.buffers.color.setMask(!0),Ze.setPolygonOffset(!1)}function Cr(A,q,oe,le){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[le.id]===void 0&&(m.state.transmissionRenderTarget[le.id]=new ts(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?Wa:Yi,minFilter:Jr,samples:4,stencilBuffer:d,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace}));const Ce=m.state.transmissionRenderTarget[le.id],Te=le.viewport||F;Ce.setSize(Te.z,Te.w);const Xe=C.getRenderTarget();C.setRenderTarget(Ce),C.getClearColor(de),pe=C.getClearAlpha(),pe<1&&C.setClearColor(16777215,.5),C.clear(),ut&&Qe.render(oe);const Ve=C.toneMapping;C.toneMapping=wr;const rt=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),m.setupLightsView(le),ge===!0&&we.setGlobalState(C.clippingPlanes,le),Ki(A,oe,le),L.updateMultisampleRenderTarget(Ce),L.updateRenderTargetMipmap(Ce),ct.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let qe=0,yt=q.length;qe<yt;qe++){const Rt=q[qe],_t=Rt.object,hn=Rt.geometry,ht=Rt.material,Ye=Rt.group;if(ht.side===Gi&&_t.layers.test(le.layers)){const ii=ht.side;ht.side=Fn,ht.needsUpdate=!0,Ka(_t,oe,le,hn,ht,Ye),ht.side=ii,ht.needsUpdate=!0,ot=!0}}ot===!0&&(L.updateMultisampleRenderTarget(Ce),L.updateRenderTargetMipmap(Ce))}C.setRenderTarget(Xe),C.setClearColor(de,pe),rt!==void 0&&(le.viewport=rt),C.toneMapping=Ve}function Ki(A,q,oe){const le=q.isScene===!0?q.overrideMaterial:null;for(let $=0,Ce=A.length;$<Ce;$++){const Te=A[$],Xe=Te.object,Ve=Te.geometry,rt=le===null?Te.material:le,ot=Te.group;Xe.layers.test(oe.layers)&&Ka(Xe,q,oe,Ve,rt,ot)}}function Ka(A,q,oe,le,$,Ce){A.onBeforeRender(C,q,oe,le,$,Ce),A.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(C,q,oe,le,A,Ce),$.transparent===!0&&$.side===Gi&&$.forceSinglePass===!1?($.side=Fn,$.needsUpdate=!0,C.renderBufferDirect(oe,q,le,$,A,Ce),$.side=Tr,$.needsUpdate=!0,C.renderBufferDirect(oe,q,le,$,A,Ce),$.side=Gi):C.renderBufferDirect(oe,q,le,$,A,Ce),A.onAfterRender(C,q,oe,le,$,Ce)}function ns(A,q,oe){q.isScene!==!0&&(q=Tt);const le=Ge.get(A),$=m.state.lights,Ce=m.state.shadowsArray,Te=$.state.version,Xe=ze.getParameters(A,$.state,Ce,q,oe),Ve=ze.getProgramCacheKey(Xe);let rt=le.programs;le.environment=A.isMeshStandardMaterial?q.environment:null,le.fog=q.fog,le.envMap=(A.isMeshStandardMaterial?R:T).get(A.envMap||le.environment),le.envMapRotation=le.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,rt===void 0&&(A.addEventListener("dispose",We),rt=new Map,le.programs=rt);let ot=rt.get(Ve);if(ot!==void 0){if(le.currentProgram===ot&&le.lightsStateVersion===Te)return _i(A,Xe),ot}else Xe.uniforms=ze.getUniforms(A),A.onBeforeCompile(Xe,C),ot=ze.acquireProgram(Xe,Ve),rt.set(Ve,ot),le.uniforms=Xe.uniforms;const qe=le.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(qe.clippingPlanes=we.uniform),_i(A,Xe),le.needsLights=Hl(A),le.lightsStateVersion=Te,le.needsLights&&(qe.ambientLightColor.value=$.state.ambient,qe.lightProbe.value=$.state.probe,qe.directionalLights.value=$.state.directional,qe.directionalLightShadows.value=$.state.directionalShadow,qe.spotLights.value=$.state.spot,qe.spotLightShadows.value=$.state.spotShadow,qe.rectAreaLights.value=$.state.rectArea,qe.ltc_1.value=$.state.rectAreaLTC1,qe.ltc_2.value=$.state.rectAreaLTC2,qe.pointLights.value=$.state.point,qe.pointLightShadows.value=$.state.pointShadow,qe.hemisphereLights.value=$.state.hemi,qe.directionalShadowMap.value=$.state.directionalShadowMap,qe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,qe.spotShadowMap.value=$.state.spotShadowMap,qe.spotLightMatrix.value=$.state.spotLightMatrix,qe.spotLightMap.value=$.state.spotLightMap,qe.pointShadowMap.value=$.state.pointShadowMap,qe.pointShadowMatrix.value=$.state.pointShadowMatrix),le.currentProgram=ot,le.uniformsList=null,ot}function Za(A){if(A.uniformsList===null){const q=A.currentProgram.getUniforms();A.uniformsList=Ll.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function _i(A,q){const oe=Ge.get(A);oe.outputColorSpace=q.outputColorSpace,oe.batching=q.batching,oe.batchingColor=q.batchingColor,oe.instancing=q.instancing,oe.instancingColor=q.instancingColor,oe.instancingMorph=q.instancingMorph,oe.skinning=q.skinning,oe.morphTargets=q.morphTargets,oe.morphNormals=q.morphNormals,oe.morphColors=q.morphColors,oe.morphTargetsCount=q.morphTargetsCount,oe.numClippingPlanes=q.numClippingPlanes,oe.numIntersection=q.numClipIntersection,oe.vertexAlphas=q.vertexAlphas,oe.vertexTangents=q.vertexTangents,oe.toneMapping=q.toneMapping}function Qa(A,q,oe,le,$){q.isScene!==!0&&(q=Tt),L.resetTextureUnits();const Ce=q.fog,Te=le.isMeshStandardMaterial?q.environment:null,Xe=V===null?C.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Zs,Ve=(le.isMeshStandardMaterial?R:T).get(le.envMap||Te),rt=le.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,ot=!!oe.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),qe=!!oe.morphAttributes.position,yt=!!oe.morphAttributes.normal,Rt=!!oe.morphAttributes.color;let _t=wr;le.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(_t=C.toneMapping);const hn=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,ht=hn!==void 0?hn.length:0,Ye=Ge.get(le),ii=m.state.lights;if(ge===!0&&(Me===!0||A!==N)){const Sn=A===N&&le.id===P;we.setState(le,A,Sn)}let Nt=!1;le.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==ii.state.version||Ye.outputColorSpace!==Xe||$.isBatchedMesh&&Ye.batching===!1||!$.isBatchedMesh&&Ye.batching===!0||$.isBatchedMesh&&Ye.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ye.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ye.instancing===!1||!$.isInstancedMesh&&Ye.instancing===!0||$.isSkinnedMesh&&Ye.skinning===!1||!$.isSkinnedMesh&&Ye.skinning===!0||$.isInstancedMesh&&Ye.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ye.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ye.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ye.instancingMorph===!1&&$.morphTexture!==null||Ye.envMap!==Ve||le.fog===!0&&Ye.fog!==Ce||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==we.numPlanes||Ye.numIntersection!==we.numIntersection)||Ye.vertexAlphas!==rt||Ye.vertexTangents!==ot||Ye.morphTargets!==qe||Ye.morphNormals!==yt||Ye.morphColors!==Rt||Ye.toneMapping!==_t||Ye.morphTargetsCount!==ht)&&(Nt=!0):(Nt=!0,Ye.__version=le.version);let pn=Ye.currentProgram;Nt===!0&&(pn=ns(le,q,$));let ri=!1,Qt=!1,yi=!1;const Ut=pn.getUniforms(),Wn=Ye.uniforms;if(Ze.useProgram(pn.program)&&(ri=!0,Qt=!0,yi=!0),le.id!==P&&(P=le.id,Qt=!0),ri||N!==A){Ze.buffers.depth.getReversed()?(_e.copy(A.projectionMatrix),Gv(_e),Wv(_e),Ut.setValue(X,"projectionMatrix",_e)):Ut.setValue(X,"projectionMatrix",A.projectionMatrix),Ut.setValue(X,"viewMatrix",A.matrixWorldInverse);const Xn=Ut.map.cameraPosition;Xn!==void 0&&Xn.setValue(X,De.setFromMatrixPosition(A.matrixWorld)),lt.logarithmicDepthBuffer&&Ut.setValue(X,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Ut.setValue(X,"isOrthographic",A.isOrthographicCamera===!0),N!==A&&(N=A,Qt=!0,yi=!0)}if($.isSkinnedMesh){Ut.setOptional(X,$,"bindMatrix"),Ut.setOptional(X,$,"bindMatrixInverse");const Sn=$.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),Ut.setValue(X,"boneTexture",Sn.boneTexture,L))}$.isBatchedMesh&&(Ut.setOptional(X,$,"batchingTexture"),Ut.setValue(X,"batchingTexture",$._matricesTexture,L),Ut.setOptional(X,$,"batchingIdTexture"),Ut.setValue(X,"batchingIdTexture",$._indirectTexture,L),Ut.setOptional(X,$,"batchingColorTexture"),$._colorsTexture!==null&&Ut.setValue(X,"batchingColorTexture",$._colorsTexture,L));const Ci=oe.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&tt.update($,oe,pn),(Qt||Ye.receiveShadow!==$.receiveShadow)&&(Ye.receiveShadow=$.receiveShadow,Ut.setValue(X,"receiveShadow",$.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Wn.envMap.value=Ve,Wn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&q.environment!==null&&(Wn.envMapIntensity.value=q.environmentIntensity),Qt&&(Ut.setValue(X,"toneMappingExposure",C.toneMappingExposure),Ye.needsLights&&Ja(Wn,yi),Ce&&le.fog===!0&&Le.refreshFogUniforms(Wn,Ce),Le.refreshMaterialUniforms(Wn,le,U,fe,m.state.transmissionRenderTarget[A.id]),Ll.upload(X,Za(Ye),Wn,L)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Ll.upload(X,Za(Ye),Wn,L),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Ut.setValue(X,"center",$.center),Ut.setValue(X,"modelViewMatrix",$.modelViewMatrix),Ut.setValue(X,"normalMatrix",$.normalMatrix),Ut.setValue(X,"modelMatrix",$.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){const Sn=le.uniformsGroups;for(let Xn=0,wn=Sn.length;Xn<wn;Xn++){const eo=Sn[Xn];W.update(eo,pn),W.bind(eo,pn)}}return pn}function Ja(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function Hl(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(A,q,oe){Ge.get(A.texture).__webglTexture=q,Ge.get(A.depthTexture).__webglTexture=oe;const le=Ge.get(A);le.__hasExternalTextures=!0,le.__autoAllocateDepthBuffer=oe===void 0,le.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,q){const oe=Ge.get(A);oe.__webglFramebuffer=q,oe.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(A,q=0,oe=0){V=A,B=q,O=oe;let le=!0,$=null,Ce=!1,Te=!1;if(A){const Ve=Ge.get(A);if(Ve.__useDefaultFramebuffer!==void 0)Ze.bindFramebuffer(X.FRAMEBUFFER,null),le=!1;else if(Ve.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(Ve.__hasExternalTextures)L.rebindTextures(A,Ge.get(A.texture).__webglTexture,Ge.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const qe=A.depthTexture;if(Ve.__boundDepthTexture!==qe){if(qe!==null&&Ge.has(qe)&&(A.width!==qe.image.width||A.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const rt=A.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(Te=!0);const ot=Ge.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ot[q])?$=ot[q][oe]:$=ot[q],Ce=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?$=Ge.get(A).__webglMultisampledFramebuffer:Array.isArray(ot)?$=ot[oe]:$=ot,F.copy(A.viewport),re.copy(A.scissor),ee=A.scissorTest}else F.copy(j).multiplyScalar(U).floor(),re.copy(ie).multiplyScalar(U).floor(),ee=Re;if(Ze.bindFramebuffer(X.FRAMEBUFFER,$)&&le&&Ze.drawBuffers(A,$),Ze.viewport(F),Ze.scissor(re),Ze.setScissorTest(ee),Ce){const Ve=Ge.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ve.__webglTexture,oe)}else if(Te){const Ve=Ge.get(A.texture),rt=q||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ve.__webglTexture,oe||0,rt)}P=-1},this.readRenderTargetPixels=function(A,q,oe,le,$,Ce,Te){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(Xe=Xe[Te]),Xe){Ze.bindFramebuffer(X.FRAMEBUFFER,Xe);try{const Ve=A.texture,rt=Ve.format,ot=Ve.type;if(!lt.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-le&&oe>=0&&oe<=A.height-$&&X.readPixels(q,oe,le,$,nt.convert(rt),nt.convert(ot),Ce)}finally{const Ve=V!==null?Ge.get(V).__webglFramebuffer:null;Ze.bindFramebuffer(X.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(A,q,oe,le,$,Ce,Te){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(Xe=Xe[Te]),Xe){const Ve=A.texture,rt=Ve.format,ot=Ve.type;if(!lt.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=A.width-le&&oe>=0&&oe<=A.height-$){Ze.bindFramebuffer(X.FRAMEBUFFER,Xe);const qe=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,qe),X.bufferData(X.PIXEL_PACK_BUFFER,Ce.byteLength,X.STREAM_READ),X.readPixels(q,oe,le,$,nt.convert(rt),nt.convert(ot),0);const yt=V!==null?Ge.get(V).__webglFramebuffer:null;Ze.bindFramebuffer(X.FRAMEBUFFER,yt);const Rt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Hv(X,Rt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,qe),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ce),X.deleteBuffer(qe),X.deleteSync(Rt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,q=null,oe=0){A.isTexture!==!0&&(Ba("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,A=arguments[1]);const le=Math.pow(2,-oe),$=Math.floor(A.image.width*le),Ce=Math.floor(A.image.height*le),Te=q!==null?q.x:0,Xe=q!==null?q.y:0;L.setTexture2D(A,0),X.copyTexSubImage2D(X.TEXTURE_2D,oe,0,0,Te,Xe,$,Ce),Ze.unbindTexture()},this.copyTextureToTexture=function(A,q,oe=null,le=null,$=0){A.isTexture!==!0&&(Ba("WebGLRenderer: copyTextureToTexture function signature has changed."),le=arguments[0]||null,A=arguments[1],q=arguments[2],$=arguments[3]||0,oe=null);let Ce,Te,Xe,Ve,rt,ot,qe,yt,Rt;const _t=A.isCompressedTexture?A.mipmaps[$]:A.image;oe!==null?(Ce=oe.max.x-oe.min.x,Te=oe.max.y-oe.min.y,Xe=oe.isBox3?oe.max.z-oe.min.z:1,Ve=oe.min.x,rt=oe.min.y,ot=oe.isBox3?oe.min.z:0):(Ce=_t.width,Te=_t.height,Xe=_t.depth||1,Ve=0,rt=0,ot=0),le!==null?(qe=le.x,yt=le.y,Rt=le.z):(qe=0,yt=0,Rt=0);const hn=nt.convert(q.format),ht=nt.convert(q.type);let Ye;q.isData3DTexture?(L.setTexture3D(q,0),Ye=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(L.setTexture2DArray(q,0),Ye=X.TEXTURE_2D_ARRAY):(L.setTexture2D(q,0),Ye=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);const ii=X.getParameter(X.UNPACK_ROW_LENGTH),Nt=X.getParameter(X.UNPACK_IMAGE_HEIGHT),pn=X.getParameter(X.UNPACK_SKIP_PIXELS),ri=X.getParameter(X.UNPACK_SKIP_ROWS),Qt=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,_t.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,_t.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Ve),X.pixelStorei(X.UNPACK_SKIP_ROWS,rt),X.pixelStorei(X.UNPACK_SKIP_IMAGES,ot);const yi=A.isDataArrayTexture||A.isData3DTexture,Ut=q.isDataArrayTexture||q.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const Wn=Ge.get(A),Ci=Ge.get(q),Sn=Ge.get(Wn.__renderTarget),Xn=Ge.get(Ci.__renderTarget);Ze.bindFramebuffer(X.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Ze.bindFramebuffer(X.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let wn=0;wn<Xe;wn++)yi&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ge.get(A).__webglTexture,$,ot+wn),A.isDepthTexture?(Ut&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ge.get(q).__webglTexture,$,Rt+wn),X.blitFramebuffer(Ve,rt,Ce,Te,qe,yt,Ce,Te,X.DEPTH_BUFFER_BIT,X.NEAREST)):Ut?X.copyTexSubImage3D(Ye,$,qe,yt,Rt+wn,Ve,rt,Ce,Te):X.copyTexSubImage2D(Ye,$,qe,yt,Rt+wn,Ve,rt,Ce,Te);Ze.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ut?A.isDataTexture||A.isData3DTexture?X.texSubImage3D(Ye,$,qe,yt,Rt,Ce,Te,Xe,hn,ht,_t.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(Ye,$,qe,yt,Rt,Ce,Te,Xe,hn,_t.data):X.texSubImage3D(Ye,$,qe,yt,Rt,Ce,Te,Xe,hn,ht,_t):A.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,$,qe,yt,Ce,Te,hn,ht,_t.data):A.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,$,qe,yt,_t.width,_t.height,hn,_t.data):X.texSubImage2D(X.TEXTURE_2D,$,qe,yt,Ce,Te,hn,ht,_t);X.pixelStorei(X.UNPACK_ROW_LENGTH,ii),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Nt),X.pixelStorei(X.UNPACK_SKIP_PIXELS,pn),X.pixelStorei(X.UNPACK_SKIP_ROWS,ri),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Qt),$===0&&q.generateMipmaps&&X.generateMipmap(Ye),Ze.unbindTexture()},this.copyTextureToTexture3D=function(A,q,oe=null,le=null,$=0){return A.isTexture!==!0&&(Ba("WebGLRenderer: copyTextureToTexture3D function signature has changed."),oe=arguments[0]||null,le=arguments[1]||null,A=arguments[2],q=arguments[3],$=arguments[4]||0),Ba('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,q,oe,le,$)},this.initRenderTarget=function(A){Ge.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),Ze.unbindTexture()},this.resetState=function(){B=0,O=0,V=null,Ze.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=wt._getDrawingBufferColorSpace(e),n.unpackColorSpace=wt._getUnpackColorSpace()}}class cf{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new gt(e),this.density=n}clone(){return new cf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class tM extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class qx extends Js{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ul=new ne,kl=new ne,Hm=new Vt,ja=new sf,wl=new Bl,nu=new ne,Gm=new ne;class nM extends un{constructor(e=new vi,n=new qx){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,r=[0];for(let l=1,d=n.count;l<d;l++)Ul.fromBufferAttribute(n,l-1),kl.fromBufferAttribute(n,l),r[l]=r[l-1],r[l]+=Ul.distanceTo(kl);e.setAttribute("lineDistance",new fn(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const r=this.geometry,l=this.matrixWorld,d=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),wl.copy(r.boundingSphere),wl.applyMatrix4(l),wl.radius+=d,e.ray.intersectsSphere(wl)===!1)return;Hm.copy(l).invert(),ja.copy(e.ray).applyMatrix4(Hm);const h=d/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,g=this.isLineSegments?2:1,y=r.index,v=r.attributes.position;if(y!==null){const E=Math.max(0,u.start),w=Math.min(y.count,u.start+u.count);for(let b=E,S=w-1;b<S;b+=g){const m=y.getX(b),I=y.getX(b+1),D=Tl(this,e,ja,p,m,I);D&&n.push(D)}if(this.isLineLoop){const b=y.getX(w-1),S=y.getX(E),m=Tl(this,e,ja,p,b,S);m&&n.push(m)}}else{const E=Math.max(0,u.start),w=Math.min(v.count,u.start+u.count);for(let b=E,S=w-1;b<S;b+=g){const m=Tl(this,e,ja,p,b,b+1);m&&n.push(m)}if(this.isLineLoop){const b=Tl(this,e,ja,p,w-1,E);b&&n.push(b)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const l=n[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let d=0,u=l.length;d<u;d++){const h=l[d].name||String(d);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=d}}}}}function Tl(s,e,n,r,l,d){const u=s.geometry.attributes.position;if(Ul.fromBufferAttribute(u,l),kl.fromBufferAttribute(u,d),n.distanceSqToSegment(Ul,kl,nu,Gm)>r)return;nu.applyMatrix4(s.matrixWorld);const p=e.ray.origin.distanceTo(nu);if(!(p<e.near||p>e.far))return{distance:p,point:Gm.clone().applyMatrix4(s.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:s}}const Wm=new ne,Xm=new ne;class iM extends nM{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,r=[];for(let l=0,d=n.count;l<d;l+=2)Wm.fromBufferAttribute(n,l),Xm.fromBufferAttribute(n,l+1),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+Wm.distanceTo(Xm);e.setAttribute("lineDistance",new fn(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class df extends vi{constructor(e=1,n=32,r=16,l=0,d=Math.PI*2,u=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:r,phiStart:l,phiLength:d,thetaStart:u,thetaLength:h},n=Math.max(3,Math.floor(n)),r=Math.max(2,Math.floor(r));const p=Math.min(u+h,Math.PI);let g=0;const y=[],_=new ne,v=new ne,E=[],w=[],b=[],S=[];for(let m=0;m<=r;m++){const I=[],D=m/r;let C=0;m===0&&u===0?C=.5/n:m===r&&p===Math.PI&&(C=-.5/n);for(let Q=0;Q<=n;Q++){const B=Q/n;_.x=-e*Math.cos(l+B*d)*Math.sin(u+D*h),_.y=e*Math.cos(u+D*h),_.z=e*Math.sin(l+B*d)*Math.sin(u+D*h),w.push(_.x,_.y,_.z),v.copy(_).normalize(),b.push(v.x,v.y,v.z),S.push(B+C,1-D),I.push(g++)}y.push(I)}for(let m=0;m<r;m++)for(let I=0;I<n;I++){const D=y[m][I+1],C=y[m][I],Q=y[m+1][I],B=y[m+1][I+1];(m!==0||u>0)&&E.push(D,C,B),(m!==r-1||p<Math.PI)&&E.push(C,Q,B)}this.setIndex(E),this.setAttribute("position",new fn(w,3)),this.setAttribute("normal",new fn(b,3)),this.setAttribute("uv",new fn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new df(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class uf extends vi{constructor(e=1,n=.4,r=12,l=48,d=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:r,tubularSegments:l,arc:d},r=Math.floor(r),l=Math.floor(l);const u=[],h=[],p=[],g=[],y=new ne,_=new ne,v=new ne;for(let E=0;E<=r;E++)for(let w=0;w<=l;w++){const b=w/l*d,S=E/r*Math.PI*2;_.x=(e+n*Math.cos(S))*Math.cos(b),_.y=(e+n*Math.cos(S))*Math.sin(b),_.z=n*Math.sin(S),h.push(_.x,_.y,_.z),y.x=e*Math.cos(b),y.y=e*Math.sin(b),v.subVectors(_,y).normalize(),p.push(v.x,v.y,v.z),g.push(w/l),g.push(E/r)}for(let E=1;E<=r;E++)for(let w=1;w<=l;w++){const b=(l+1)*E+w-1,S=(l+1)*(E-1)+w-1,m=(l+1)*(E-1)+w,I=(l+1)*E+w;u.push(b,S,I),u.push(S,m,I)}this.setIndex(u),this.setAttribute("position",new fn(h,3)),this.setAttribute("normal",new fn(p,3)),this.setAttribute("uv",new fn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uf(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Er extends Js{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nx,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $x extends un{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}const iu=new Vt,qm=new ne,$m=new ne;class rM{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new of,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,r=this.matrix;qm.setFromMatrixPosition(e.matrixWorld),n.position.copy(qm),$m.setFromMatrixPosition(e.target.matrixWorld),n.lookAt($m),n.updateMatrixWorld(),iu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(iu),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(iu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class sM extends rM{constructor(){super(new zx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ru extends $x{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new sM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class aM extends $x{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}const Ym=new Vt;class oM{constructor(e,n,r=0,l=1/0){this.ray=new sf(e,n),this.near=r,this.far=l,this.camera=null,this.layers=new af,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Ym.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ym),this}intersectObject(e,n=!0,r=[]){return qu(e,this,r,n),r.sort(Km),r}intersectObjects(e,n=!0,r=[]){for(let l=0,d=e.length;l<d;l++)qu(e[l],this,r,n);return r.sort(Km),r}}function Km(s,e){return s.distance-e.distance}function qu(s,e,n,r){let l=!0;if(s.layers.test(e.layers)&&s.raycast(e,n)===!1&&(l=!1),l===!0&&r===!0){const d=s.children;for(let u=0,h=d.length;u<h;u++)qu(d[u],e,n,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zu);function Zm(s,e=0){let n=e;for(let r=0;r<s.length;r++)n=(n<<5)-n+s.charCodeAt(r),n|=0;return(n&2147483647)%1e4/1e4}const lM=({initialPackage:s,onClearInitialPackage:e})=>{const n=Ee.useRef(null),[r,l]=Ee.useState(null),[d,u]=Ee.useState(!0),[h,p]=Ee.useState("runtime_induced"),[g,y]=Ee.useState(400),[_,v]=Ee.useState(""),[E,w]=Ee.useState([]),[b,S]=Ee.useState(s||null),[m,I]=Ee.useState(null),[D,C]=Ee.useState(!1),[Q,B]=Ee.useState(null),[O,V]=Ee.useState("all");Ee.useEffect(()=>{u(!0),tn.get3DGraphData(h,g,b||void 0).then(F=>{l(F),u(!1)}).catch(F=>{console.error("Graph fetch failed:",F),u(!1)})},[h,g,b]),Ee.useEffect(()=>{b?tn.getPackageDetail(b).then(F=>I(F)).catch(()=>I(null)):I(null)},[b]);const P=F=>{const re=F.target.value;v(re),re.trim().length>1?tn.searchPackages(re).then(ee=>w(ee.results)).catch(()=>w([])):w([])},N=F=>{S(F),v(""),w([]),V("all"),e&&e()};return Ee.useEffect(()=>{if(D||!r||!n.current)return;const F=n.current,re=F.clientWidth,ee=F.clientHeight,de=new tM;de.background=new gt(16317180),de.fog=new cf(16317180,.0012);const pe=new ti(55,re/ee,.1,2500);pe.position.set(0,0,420);const G=new aM(14870768,2);de.add(G);const fe=new ru(16777215,2.2);fe.position.set(200,350,400),de.add(fe);const U=new ru(6514417,1.2);U.position.set(-350,-250,-250),de.add(U);const ce=new ru(3718648,.9);ce.position.set(100,-300,200),de.add(ce);const te=new eM({antialias:!0,powerPreference:"high-performance"});te.setSize(re,ee),te.setPixelRatio(Math.min(window.devicePixelRatio,2)),F.innerHTML="",F.appendChild(te.domElement);const j=r.nodes,ie=r.links,Re=new Map,K=new Set,ge=new Set;b&&ie.forEach(he=>{he.source===b&&K.add(he.target),he.target===b&&ge.add(he.source)});const Me=j.length;j.forEach((he,Y)=>{const ve=60+Y/Math.max(1,Me-1)*260,Ae=Zm(he.id,1),We=Zm(he.id,2),dt=Math.acos(2*Ae-1),Mt=2*Math.PI*We;let it=Math.max(2.2,Math.min(8.5,1.8+Math.log(he.in_degree+1)*2.2));he.is_positive&&(it=8),he.id===b&&(it=11),Re.set(he.id,{x:ve*Math.sin(dt)*Math.cos(Mt),y:ve*Math.sin(dt)*Math.sin(Mt),z:ve*Math.cos(dt),node:he,scale:it})});const _e=Array.from(Re.values());for(let he=0;he<25;he++){for(let Y=0;Y<_e.length;Y++){const se=Math.min(_e.length,Y+20);for(let ve=Y+1;ve<se;ve++){const Ae=_e[Y],We=_e[ve],dt=We.x-Ae.x,Mt=We.y-Ae.y,it=We.z-Ae.z,Bt=dt*dt+Mt*Mt+it*it+80,Wt=180/Bt,Un=Math.sqrt(Bt),ni=dt/Un*Wt,Hn=Mt/Un*Wt,Gn=it/Un*Wt;Ae.x-=ni,Ae.y-=Hn,Ae.z-=Gn,We.x+=ni,We.y+=Hn,We.z+=Gn}}ie.forEach(Y=>{const se=Re.get(Y.source),ve=Re.get(Y.target);if(se&&ve){const Ae=ve.x-se.x,We=ve.y-se.y,dt=ve.z-se.z,Mt=Math.sqrt(Ae*Ae+We*We+dt*dt)+.1,it=(Mt-45)*.04,Bt=Ae/Mt*it,Wt=We/Mt*it,Un=dt/Mt*it;se.x+=Bt,se.y+=Wt,se.z+=Un,ve.x-=Bt,ve.y-=Wt,ve.z-=Un}})}const Pe=new df(1,16,16),De=[],Ke=new Er({color:14427686,roughness:.22,metalness:.2,emissive:4524554}),Tt=new Er({color:5195493,roughness:.25,metalness:.25,emissive:1973067}),ut=new Er({color:165063,roughness:.3,metalness:.1}),At=new Er({color:9647082,roughness:.3,metalness:.1}),X=new Er({color:6583435,roughness:.45,metalness:.15}),$t=new Er({color:13358561,roughness:.85,transparent:!0,opacity:.35});Re.forEach((he,Y)=>{let se=X;const ve=Y===b,Ae=K.has(Y),We=ge.has(Y);b?ve?se=new Er({color:4405450,roughness:.15,metalness:.3,emissive:3223169}):O==="dependencies"?se=Ae?ut:$t:O==="dependents"?se=We?At:$t:Ae?se=ut:We?se=At:he.node.is_positive?se=Ke:se=$t:he.node.is_positive?se=Ke:he.node.in_degree>=18?se=Tt:se=X;const dt=new xi(Pe,se);if(dt.position.set(he.x,he.y,he.z),dt.scale.set(he.scale,he.scale,he.scale),dt.userData={id:Y,name:he.node.name,node:he.node},de.add(dt),De.push(dt),ve){const Mt=new uf(he.scale*1.5,.35,12,36),it=new Er({color:5195493,emissive:3223169,roughness:.15,metalness:.3}),Bt=new xi(Mt,it);Bt.position.set(he.x,he.y,he.z),Bt.rotation.x=Math.PI/3,de.add(Bt)}});const ct=[],lt=[],Ze=new gt(13358561),St=new gt(5195493),Ge=new gt(14427686),L=new gt(14870768);ie.forEach(he=>{const Y=Re.get(he.source),se=Re.get(he.target);if(Y&&se){ct.push(Y.x,Y.y,Y.z),ct.push(se.x,se.y,se.z);let ve=Ze;b&&(he.source===b?ve=St:he.target===b?ve=Ge:ve=L),lt.push(ve.r,ve.g,ve.b),lt.push(ve.r,ve.g,ve.b)}});const T=new vi;T.setAttribute("position",new fn(ct,3)),T.setAttribute("color",new fn(lt,3));const R=new qx({vertexColors:!0,transparent:!0,opacity:b?.85:.4}),ue=new iM(T,R);de.add(ue);let xe=!1,me={x:0,y:0},ze=0,Le=0;const Ie=new oM,at=new Pt,we=he=>{xe=!0,me={x:he.clientX,y:he.clientY}},ke=he=>{const Y=F.getBoundingClientRect();if(Y.width>0&&Y.height>0&&(at.x=(he.clientX-Y.left)/Y.width*2-1,at.y=-((he.clientY-Y.top)/Y.height)*2+1),xe){const ve=he.clientX-me.x,Ae=he.clientY-me.y;Le+=ve*.004,ze+=Ae*.004,me={x:he.clientX,y:he.clientY}}Ie.setFromCamera(at,pe);const se=Ie.intersectObjects(De);if(se.length>0){const ve=se[0].object.userData.node;B({name:ve.name,in_deg:ve.in_degree,pr:ve.pagerank,is_pos:ve.is_positive}),F.style.cursor="pointer"}else B(null),F.style.cursor="grab"},Qe=()=>{xe=!1},tt=he=>{const Y=F.getBoundingClientRect();Y.width>0&&Y.height>0&&(at.x=(he.clientX-Y.left)/Y.width*2-1,at.y=-((he.clientY-Y.top)/Y.height)*2+1),Ie.setFromCamera(at,pe);const se=Ie.intersectObjects(De);if(se.length>0){const ve=se[0].object.userData.name;S(ve)}},je=he=>{he.preventDefault(),pe.position.z=Math.max(70,Math.min(1200,pe.position.z+he.deltaY*.45))};F.addEventListener("mousedown",we),window.addEventListener("mousemove",ke),window.addEventListener("mouseup",Qe),F.addEventListener("click",tt),F.addEventListener("wheel",je,{passive:!1});const ft=()=>{if(!F||!te||!pe)return;const he=F.clientWidth,Y=F.clientHeight;he<=0||Y<=0||(pe.aspect=he/Y,pe.updateProjectionMatrix(),te.setSize(he,Y,!1))},nt=new ResizeObserver(()=>{ft()});nt.observe(F),window.addEventListener("resize",ft);let Et;const W=()=>{Et=requestAnimationFrame(W),xe||(Le+=8e-4),de.rotation.y=Le,de.rotation.x=ze,te.render(de,pe)};return W(),()=>{cancelAnimationFrame(Et),nt.disconnect(),window.removeEventListener("resize",ft),F.removeEventListener("mousedown",we),window.removeEventListener("mousemove",ke),window.removeEventListener("mouseup",Qe),F.removeEventListener("click",tt),F.removeEventListener("wheel",je),te.dispose(),F.contains(te.domElement)&&F.removeChild(te.domElement)}},[r,D,b,O]),a.jsxs("div",{className:"space-y-4 animate-fadeIn pb-8",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"text-xl font-bold tracking-tight text-[#172033] flex items-center gap-2",children:[a.jsx(ax,{className:"w-5 h-5 text-indigo-600"}),"Dependency Network Topology // 3D Universe"]}),a.jsxs("p",{className:"text-xs text-[#667085]",children:["Deterministic force-directed topological simulation • ",(r==null?void 0:r.rendered_nodes_count)||0," nodes rendered"]})]}),a.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[a.jsxs("div",{className:"bg-[#F1F5F9] border border-[#E2E8F0] rounded-lg p-0.5 flex text-xs",children:[a.jsx("button",{onClick:()=>p("runtime_induced"),className:`px-3 py-1 rounded text-xs font-medium transition-colors ${h==="runtime_induced"?"bg-white text-indigo-700 font-semibold shadow-xs":"text-[#64748B] hover:text-[#172033]"}`,children:"Runtime (2,223 Edges)"}),a.jsx("button",{onClick:()=>p("all"),className:`px-3 py-1 rounded text-xs font-medium transition-colors ${h==="all"?"bg-white text-indigo-700 font-semibold shadow-xs":"text-[#64748B] hover:text-[#172033]"}`,children:"All Declarations (14,328 Edges)"})]}),a.jsxs("select",{value:g,onChange:F=>y(Number(F.target.value)),className:"bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1 text-xs text-[#172033] font-medium shadow-2xs focus:outline-none focus:border-indigo-500",children:[a.jsx("option",{value:200,children:"200 Hubs"}),a.jsx("option",{value:400,children:"400 Nodes (Optimal)"}),a.jsx("option",{value:800,children:"800 Nodes"}),a.jsx("option",{value:1e3,children:"1,000 Canonical"})]}),a.jsxs("button",{onClick:()=>C(!D),className:"btn-secondary text-xs px-2.5 py-1 flex items-center gap-1.5",children:[a.jsx(K0,{className:"w-3.5 h-3.5 text-[#64748B]"}),D?"3D Universe":"2D Table Mode"]})]})]}),a.jsxs("div",{className:"flex flex-col lg:flex-row gap-5 items-stretch w-full",children:[a.jsxs("div",{className:"flex-1 min-w-0 relative glass-panel bg-white overflow-hidden flex flex-col h-[650px] lg:h-[calc(100vh-230px)] min-h-[580px] max-h-[880px] border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"absolute top-3 left-3 right-3 z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pointer-events-none",children:[a.jsxs("div",{className:"relative pointer-events-auto w-full sm:w-72",children:[a.jsxs("div",{className:"flex items-center bg-white/95 backdrop-blur-md border border-[#E2E8F0] rounded-xl px-3 py-1.5 shadow-md",children:[a.jsx(lx,{className:"w-3.5 h-3.5 text-[#94A3B8] mr-2 shrink-0"}),a.jsx("input",{type:"text",placeholder:"Search package (e.g. hoek, chalk)...",value:_,onChange:P,className:"bg-transparent border-none text-xs text-[#172033] placeholder-[#94A3B8] focus:outline-none w-full font-mono"}),_&&a.jsx("button",{onClick:()=>v(""),className:"text-[#94A3B8] hover:text-[#172033]",children:a.jsx(px,{className:"w-3 h-3"})})]}),E.length>0&&a.jsx("div",{className:"absolute top-full left-0 right-0 mt-1.5 bg-white border border-[#E2E8F0] rounded-xl max-h-52 overflow-y-auto shadow-xl z-30",children:E.map(F=>a.jsxs("div",{onClick:()=>N(F),className:"px-3 py-2 text-xs font-mono text-[#172033] hover:bg-indigo-50 hover:text-indigo-700 cursor-pointer border-b border-[#F1F5F9] flex items-center justify-between",children:[a.jsx("span",{children:F}),a.jsx(Oa,{className:"w-3 h-3 text-[#CBD5E1]"})]},F))})]}),a.jsxs("div",{className:"pointer-events-auto bg-white/95 backdrop-blur-md border border-[#E2E8F0] px-3 py-1.5 rounded-xl text-[10px] font-mono text-[#475569] flex items-center gap-3 shadow-md",children:[a.jsxs("span",{className:"flex items-center gap-1.5",children:[a.jsx("span",{className:"w-2 h-2 rounded-full bg-red-600 ring-2 ring-red-100"})," Verified Vuln (6)"]}),a.jsxs("span",{className:"flex items-center gap-1.5",children:[a.jsx("span",{className:"w-2 h-2 rounded-full bg-indigo-600 ring-2 ring-indigo-100"})," Structural Hub (≥18)"]}),a.jsxs("span",{className:"flex items-center gap-1.5",children:[a.jsx("span",{className:"w-2 h-2 rounded-full bg-slate-500 ring-2 ring-slate-100"})," Standard Package"]})]})]}),b&&!D&&a.jsxs("div",{className:"absolute top-14 left-3 z-10 flex items-center gap-1.5 bg-white/95 backdrop-blur-md border border-[#E2E8F0] p-1 rounded-lg text-[10px] font-mono shadow-md",children:[a.jsx("span",{className:"text-[#64748B] px-1.5 font-medium",children:"Highlight:"}),a.jsx("button",{onClick:()=>V("all"),className:`px-2 py-0.5 rounded transition-colors ${O==="all"?"bg-indigo-100 text-indigo-700 font-bold":"text-[#64748B] hover:text-[#172033]"}`,children:"All Neighbors"}),a.jsx("button",{onClick:()=>V("dependencies"),className:`px-2 py-0.5 rounded transition-colors ${O==="dependencies"?"bg-sky-100 text-sky-800 font-bold":"text-[#64748B] hover:text-[#172033]"}`,children:"Dependencies (Out)"}),a.jsx("button",{onClick:()=>V("dependents"),className:`px-2 py-0.5 rounded transition-colors ${O==="dependents"?"bg-red-100 text-red-800 font-bold":"text-[#64748B] hover:text-[#172033]"}`,children:"Dependents (In)"})]}),Q&&a.jsxs("div",{className:"absolute bottom-12 left-4 z-20 pointer-events-none bg-white/95 backdrop-blur-md border border-indigo-200 p-2.5 rounded-xl text-xs font-mono shadow-xl space-y-1 animate-fadeIn",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("span",{className:"font-bold text-[#172033] text-sm",children:Q.name}),Q.is_pos&&a.jsx("span",{className:"badge badge-threat text-[9px]",children:"VULNERABLE"})]}),a.jsxs("div",{className:"text-[11px] text-[#64748B] flex items-center gap-3",children:[a.jsxs("span",{children:["In-Degree: ",a.jsx("strong",{className:"text-[#172033]",children:Q.in_deg})]}),a.jsxs("span",{children:["PageRank: ",a.jsx("strong",{className:"text-indigo-600",children:Q.pr.toFixed(5)})]})]})]}),D?a.jsxs("div",{className:"flex-1 overflow-auto p-4 bg-white",children:[a.jsx("div",{className:"text-xs font-mono text-[#64748B] mb-2 font-medium",children:"2D Tabular Subgraph View • Showing top nodes and metrics"}),a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Package Name"}),a.jsx("th",{children:"Status"}),a.jsx("th",{children:"In-Degree"}),a.jsx("th",{children:"Out-Degree"}),a.jsx("th",{children:"PageRank"}),a.jsx("th",{children:"Transitive Reach"}),a.jsx("th",{children:"Action"})]})}),a.jsx("tbody",{children:r==null?void 0:r.nodes.slice(0,50).map(F=>a.jsxs("tr",{className:F.id===b?"bg-indigo-50/70":"",children:[a.jsx("td",{className:"font-mono font-medium text-[#172033]",children:F.name}),a.jsx("td",{children:a.jsx("span",{className:`badge ${F.is_positive?"badge-threat":"badge-neutral"}`,children:F.status})}),a.jsx("td",{className:"font-mono text-[#172033]",children:F.in_degree}),a.jsx("td",{className:"font-mono text-[#172033]",children:F.out_degree}),a.jsx("td",{className:"font-mono text-indigo-600 font-medium",children:F.pagerank.toFixed(5)}),a.jsx("td",{className:"font-mono text-[#172033]",children:F.downstream_reach}),a.jsx("td",{children:a.jsx("button",{onClick:()=>N(F.id),className:"text-[11px] font-mono text-indigo-600 hover:underline font-semibold",children:"Inspect →"})})]},F.id))})]})]}):a.jsx("div",{ref:n,className:"flex-1 w-full h-full cursor-grab active:cursor-grabbing bg-[#F8FAFC]"}),a.jsxs("div",{className:"bg-[#F8FAFC] border-t border-[#E2E8F0] px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#64748B] font-mono",children:[a.jsxs("span",{children:["Orientation: ",a.jsx("strong",{className:"text-indigo-600",children:"A -> B"})," denotes: Package A declares dependency on Package B."]}),a.jsxs("div",{className:"flex items-center gap-3",children:[a.jsx("span",{className:"text-[10px] text-[#94A3B8]",children:"Drag to rotate • Wheel to zoom • Click node to inspect"}),b&&a.jsxs("button",{onClick:()=>{S(null),V("all")},className:"text-xs text-red-600 hover:text-red-700 flex items-center gap-1 font-semibold",children:[a.jsx(ox,{className:"w-3 h-3"})," Clear Selection"]})]})]})]}),a.jsxs("div",{className:"w-full lg:w-80 xl:w-96 2xl:w-[420px] shrink-0 glass-panel bg-white p-4 flex flex-col h-[650px] lg:h-[calc(100vh-230px)] min-h-[580px] max-h-[880px] overflow-y-auto space-y-4 border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"border-b border-[#E2E8F0] pb-2.5 flex items-center justify-between",children:[a.jsxs("h3",{className:"text-xs font-mono font-bold uppercase tracking-wider text-[#172033] flex items-center gap-1.5",children:[a.jsx(su,{className:"w-3.5 h-3.5 text-indigo-600"}),"Node Intelligence"]}),b&&a.jsx("span",{className:"text-[10px] font-mono text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200 font-semibold uppercase",children:"Active Node"})]}),m?a.jsxs("div",{className:"space-y-4 text-xs",children:[a.jsxs("div",{className:"p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2 shadow-2xs",children:[a.jsxs("div",{className:"flex items-start justify-between gap-2",children:[a.jsx("span",{className:"font-bold text-[#172033] text-base font-mono break-all",children:m.package_name}),a.jsx("span",{className:`badge shrink-0 ${m.status==="MATCHED_VULNERABILITY"?"badge-threat":"badge-neutral"}`,children:m.status})]}),a.jsxs("div",{className:"text-[11px] font-mono text-[#64748B] flex items-center gap-2",children:[a.jsxs("span",{children:["v",m.version]}),m.is_scoped&&a.jsx("span",{className:"text-indigo-600 font-semibold",children:"[Scoped]"})]})]}),m.advisories.length>0&&a.jsxs("div",{className:"p-3.5 rounded-xl bg-red-50 border border-red-200 space-y-2 text-red-950",children:[a.jsxs("div",{className:"flex items-center gap-1.5 text-red-800 font-mono font-bold text-[11px]",children:[a.jsx(qi,{className:"w-3.5 h-3.5 text-red-600"}),"MATCHED OSV ADVISORY"]}),m.advisories.map(F=>a.jsxs("div",{className:"text-[11px] space-y-1",children:[a.jsx("div",{className:"font-mono font-bold text-red-700",children:F.advisory_id}),a.jsx("div",{className:"text-[#172033] leading-tight font-medium",children:F.summary}),a.jsxs("div",{className:"text-[10px] text-[#64748B] font-mono",children:["Aliases: ",F.aliases||"None"]})]},F.advisory_id))]}),a.jsxs("div",{className:"space-y-2",children:[a.jsx("div",{className:"text-[11px] font-mono font-bold text-indigo-700 uppercase tracking-wide",children:"Topological Centrality"}),a.jsxs("div",{className:"grid grid-cols-2 gap-2 text-[11px] font-mono",children:[a.jsxs("div",{className:"p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[10px]",children:"In-Degree (N_in)"}),a.jsx("div",{className:"text-[#172033] text-sm font-bold mt-0.5",children:m.metrics.in_degree_runtime}),a.jsx("div",{className:"text-[9px] text-[#94A3B8]",children:"Direct dependents"})]}),a.jsxs("div",{className:"p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[10px]",children:"Out-Degree (N_out)"}),a.jsx("div",{className:"text-[#172033] text-sm font-bold mt-0.5",children:m.metrics.out_degree_runtime}),a.jsx("div",{className:"text-[9px] text-[#94A3B8]",children:"Declared deps"})]}),a.jsxs("div",{className:"p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[10px]",children:"PageRank"}),a.jsx("div",{className:"text-indigo-600 text-sm font-bold mt-0.5",children:m.metrics.pagerank_runtime.toFixed(5)})]}),a.jsxs("div",{className:"p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[10px]",children:"Downstream Reach"}),a.jsx("div",{className:"text-indigo-600 text-sm font-bold mt-0.5",children:m.metrics.downstream_reach_count})]})]})]}),a.jsxs("div",{className:"space-y-2",children:[a.jsx("div",{className:"text-[11px] font-mono font-bold text-indigo-700 uppercase tracking-wide",children:"Model Prioritization Scores"}),a.jsxs("div",{className:"space-y-1 font-mono text-[11px] bg-[#F8FAFC] p-2.5 rounded-lg border border-[#E2E8F0]",children:[a.jsxs("div",{className:"flex justify-between py-1 border-b border-[#E2E8F0]",children:[a.jsx("span",{className:"text-[#64748B]",children:"M1 (Vuln Severity):"}),a.jsxs("span",{className:"text-[#172033] font-bold",children:[m.scores.m1_score.toFixed(3)," (Rank #",m.scores.m1_rank,")"]})]}),a.jsxs("div",{className:"flex justify-between py-1 border-b border-[#E2E8F0]",children:[a.jsx("span",{className:"text-[#64748B]",children:"M5 (Graph Composite):"}),a.jsxs("span",{className:"text-[#172033] font-bold",children:[m.scores.m5_score.toFixed(3)," (Rank #",m.scores.m5_rank,")"]})]}),a.jsxs("div",{className:"flex justify-between py-1 border-b border-[#E2E8F0]",children:[a.jsx("span",{className:"text-[#64748B]",children:"M6 (Gated Multiplier):"}),a.jsxs("span",{className:"text-[#172033] font-bold",children:[m.scores.m6_score.toFixed(3)," (Rank #",m.scores.m6_rank,")"]})]}),a.jsxs("div",{className:"flex justify-between py-1",children:[a.jsx("span",{className:"text-[#64748B]",children:"M7 (Additive Hybrid):"}),a.jsxs("span",{className:"text-indigo-600 font-bold",children:[m.scores.m7_score.toFixed(3)," (Rank #",m.scores.m7_rank,")"]})]})]})]}),a.jsxs("div",{className:"space-y-1.5 pt-2 border-t border-[#E2E8F0]",children:[a.jsxs("div",{className:"text-[11px] font-mono text-indigo-700 font-semibold flex items-center justify-between",children:[a.jsxs("span",{children:["Declared Dependencies (",m.dependencies_count,"):"]}),a.jsx("span",{className:"text-[10px] text-[#94A3B8]",children:"Out-Edges"})]}),a.jsxs("div",{className:"max-h-24 overflow-y-auto space-y-1",children:[m.dependencies.slice(0,15).map(F=>a.jsx("div",{onClick:()=>N(F),className:"px-2 py-1 rounded bg-[#F8FAFC] hover:bg-indigo-50 text-[#475569] hover:text-indigo-700 font-mono text-[10px] cursor-pointer flex items-center justify-between border border-[#F1F5F9]",children:a.jsxs("span",{children:["→ ",F]})},F)),m.dependencies.length===0&&a.jsx("div",{className:"text-[10px] text-[#94A3B8] italic",children:"No dependencies declared in runtime view."})]})]}),a.jsxs("div",{className:"space-y-1.5 pt-2 border-t border-[#E2E8F0]",children:[a.jsxs("div",{className:"text-[11px] font-mono text-indigo-700 font-semibold flex items-center justify-between",children:[a.jsxs("span",{children:["Direct Dependents (",m.dependents_count,"):"]}),a.jsx("span",{className:"text-[10px] text-[#94A3B8]",children:"In-Edges"})]}),a.jsxs("div",{className:"max-h-24 overflow-y-auto space-y-1",children:[m.dependents.slice(0,15).map(F=>a.jsx("div",{onClick:()=>N(F),className:"px-2 py-1 rounded bg-[#F8FAFC] hover:bg-indigo-50 text-[#475569] hover:text-indigo-700 font-mono text-[10px] cursor-pointer flex items-center justify-between border border-[#F1F5F9]",children:a.jsxs("span",{children:["← ",F]})},F)),m.dependents.length===0&&a.jsx("div",{className:"text-[10px] text-[#94A3B8] italic",children:"No direct dependents in runtime view."})]})]})]}):a.jsxs("div",{className:"flex-1 flex flex-col items-center justify-center text-center p-6 text-[#94A3B8]",children:[a.jsx(Dl,{className:"w-10 h-10 text-[#CBD5E1] mb-3"}),a.jsx("p",{className:"text-xs font-mono font-medium text-[#64748B]",children:"No package selected."}),a.jsx("p",{className:"text-[11px] text-[#94A3B8] mt-1",children:"Click any sphere in the 3D scene or search a package to view complete supply chain intelligence."})]})]})]})]})},cM=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=Ee.useState([]),[l,d]=Ee.useState([]),[u,h]=Ee.useState(!0),[p,g]=Ee.useState("ALL"),[y,_]=Ee.useState(""),[v,E]=Ee.useState(1),[w,b]=Ee.useState(1),[S,m]=Ee.useState(0),[I,D]=Ee.useState(.5),[C,Q]=Ee.useState(null),[B,O]=Ee.useState("request"),[V,P]=Ee.useState("2.88.2"),[N,F]=Ee.useState(!1),[re,ee]=Ee.useState(null),[de,pe]=Ee.useState(null);Ee.useEffect(()=>{tn.getPositiveCases().then(U=>{r(U.positive_packages),U.positive_packages.length>0&&Q(U.positive_packages[0])})},[]),Ee.useEffect(()=>{h(!0);const U=p==="ALL"?void 0:p;tn.getVulnerabilities(v,25,U,y||void 0).then(ce=>{d(ce.items),b(ce.total_pages),m(ce.total),h(!1)}).catch(()=>h(!1))},[v,p,y]);const G=()=>{if(l.length===0)return;const U=["Package Name","Version","Status","Matched Advisories","In-Degree","Out-Degree","PageRank","Downstream Reach"],ce=l.map(K=>[K.package_name,K.version,K.status,K.matched_advisories_count,K.in_degree_runtime,K.out_degree_runtime,K.pagerank_runtime.toFixed(5),K.downstream_reach]),te=[U.join(","),...ce.map(K=>K.join(","))].join(`
`),j=new Blob([te],{type:"text/csv;charset=utf-8;"}),ie=URL.createObjectURL(j),Re=document.createElement("a");Re.href=ie,Re.setAttribute("download",`sentinelgraph_vulnerabilities_page_${v}.csv`),document.body.appendChild(Re),Re.click(),document.body.removeChild(Re)},fe=async()=>{if(!(!B.trim()||!V.trim())){F(!0),pe(null);try{const U=await tn.liveLookup({package_name:B.trim(),version:V.trim(),ecosystem:"npm"});ee(U)}catch(U){pe(U.message||"Failed to query Google OSV API.")}finally{F(!1)}}};return a.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"text-xl font-bold tracking-tight text-[#172033] flex items-center gap-2",children:[a.jsx(qi,{className:"w-5 h-5 text-red-600"}),"Vulnerability Analysis & Advisory Intelligence"]}),a.jsx("p",{className:"text-xs text-[#667085] mt-1",children:"Exact-version Google OSV advisory matching, multi-model exposure rankings (M1–M8), and live external queries"})]}),a.jsx("div",{className:"flex items-center gap-2",children:a.jsxs("button",{onClick:G,className:"btn-secondary text-xs flex items-center gap-1.5 shadow-2xs",children:[a.jsx(X0,{className:"w-3.5 h-3.5 text-[#64748B]"}),"Export Page CSV"]})})]}),a.jsx(Ga,{message:"Absence of Evidence != Evidence of Absence: In the 1,000 canonical package baseline (dist-tags.latest), exactly 6 package versions matched active OSV advisories. The remaining 994 packages (NO_KNOWN_MATCH) must NOT be interpreted as proven vulnerability-free.",variant:"warning"}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-indigo-600 bg-white shadow-sm border border-[#E2E8F0]",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx(ax,{className:"w-4 h-4 text-indigo-600"}),a.jsx("h3",{className:"text-sm font-bold text-[#172033]",children:"Live Google OSV Advisory Query"})]}),a.jsx("span",{className:"text-xs font-mono text-[#64748B] bg-[#F1F5F9] px-2 py-0.5 rounded border border-[#E2E8F0]",children:"Target: https://api.osv.dev/v1/query (Bounded 6.0s)"})]}),a.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[a.jsxs("div",{children:[a.jsx("label",{className:"block text-xs font-medium text-[#475569] mb-1",children:"Package Name"}),a.jsx("input",{type:"text",value:B,onChange:U=>O(U.target.value),placeholder:"e.g. request, urllib, lodash",className:"w-full bg-white border border-[#E2E8F0] rounded-lg px-3 py-2 text-xs font-mono text-[#172033] shadow-2xs focus:outline-none focus:border-indigo-600"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-xs font-medium text-[#475569] mb-1",children:"Exact Semantic Version"}),a.jsx("input",{type:"text",value:V,onChange:U=>P(U.target.value),placeholder:"e.g. 2.88.2, 2.38.0",className:"w-full bg-white border border-[#E2E8F0] rounded-lg px-3 py-2 text-xs font-mono text-[#172033] shadow-2xs focus:outline-none focus:border-indigo-600"})]}),a.jsx("div",{className:"flex items-end",children:a.jsx("button",{onClick:fe,disabled:N,className:"w-full btn-primary text-xs py-2 shadow-xs",children:N?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-1.5"}),"Querying OSV..."]}):a.jsxs(a.Fragment,{children:[a.jsx(Ku,{className:"w-3.5 h-3.5 fill-current mr-1"}),"Query Live OSV"]})})})]}),de&&a.jsxs("div",{className:"p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2",children:[a.jsx(Ha,{className:"w-4 h-4 shrink-0"}),a.jsx("span",{children:de})]}),re&&a.jsxs("div",{className:"p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3 animate-fadeIn",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2.5",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("span",{className:`badge ${re.status==="MATCHED_VULNERABILITY"?"badge-threat":re.status==="NO_KNOWN_MATCH"?"badge-safe":"badge-warning"}`,children:re.status}),a.jsxs("span",{className:"text-xs font-mono font-bold text-[#172033]",children:[re.package_name,"@",re.version]})]}),a.jsxs("div",{className:"text-xs font-mono text-[#64748B] flex items-center gap-1",children:[a.jsx(H0,{className:"w-3.5 h-3.5 text-[#94A3B8]"}),"Query Time: ",re.query_timestamp?new Date(re.query_timestamp).toLocaleTimeString():"Now"]})]}),re.advisories.length>0?a.jsx("div",{className:"space-y-2",children:re.advisories.map(U=>a.jsxs("div",{className:"p-3 rounded-lg bg-white border border-red-200 text-xs space-y-1 shadow-2xs",children:[a.jsxs("div",{className:"flex items-center justify-between",children:[a.jsx("span",{className:"font-mono font-bold text-red-700",children:U.advisory_id}),a.jsx("span",{className:"badge badge-threat text-[9px]",children:U.severity})]}),a.jsx("p",{className:"text-[#172033] leading-relaxed font-medium",children:U.summary}),U.cve_aliases.length>0&&a.jsxs("div",{className:"text-[11px] font-mono text-[#64748B] pt-1",children:["CVE Aliases: ",a.jsx("span",{className:"text-[#172033] font-semibold",children:U.cve_aliases.join(", ")})]})]},U.advisory_id))}):a.jsx("p",{className:"text-xs text-[#667085]",children:re.message||"Zero matching vulnerability advisories returned by Google OSV for this exact package version."}),a.jsx("p",{className:"text-[11px] text-[#94A3B8] italic pt-1",children:re.integrity_note})]})]}),a.jsxs("div",{className:"glass-panel p-5 border-l-4 border-l-red-600 bg-white space-y-4 shadow-sm border border-[#E2E8F0]",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{children:[a.jsxs("h3",{className:"text-sm font-bold text-[#172033] flex items-center gap-2",children:[a.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-red-600 ring-2 ring-red-100"}),"Verified Positive Matches Spotlight (6 Packages)"]}),a.jsx("p",{className:"text-xs text-[#667085] mt-0.5",children:"Exact semantic version matches confirmed against active Google OSV feeds in the canonical 1,000 baseline"})]}),a.jsx("span",{className:"badge badge-threat",children:"6 of 1,000 Assessed"})]}),a.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-6 gap-2",children:n.map(U=>{const ce=(C==null?void 0:C.package_name)===U.package_name;return a.jsxs("button",{onClick:()=>Q(U),className:`p-2.5 rounded-xl text-left transition-all border ${ce?"bg-red-50 text-red-950 border-red-300 shadow-xs ring-2 ring-red-200":"bg-[#F8FAFC] border-[#E2E8F0] hover:bg-white text-[#475569]"}`,children:[a.jsx("div",{className:"font-mono font-bold text-xs truncate text-[#172033]",children:U.package_name}),a.jsxs("div",{className:"text-[11px] font-mono text-[#64748B] mt-1",children:["v",U.canonical_version]}),a.jsx("div",{className:"text-[10px] text-red-600 mt-1 uppercase font-semibold",children:U.severity})]},U.package_name)})}),C&&a.jsxs("div",{className:"p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3 shadow-2xs",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2.5",children:[a.jsxs("div",{children:[a.jsx("span",{className:"font-mono text-base font-bold text-[#172033]",children:C.package_name}),a.jsxs("span",{className:"text-xs font-mono text-[#64748B] ml-2",children:["v",C.canonical_version]})]}),a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("span",{className:"badge badge-threat",children:C.advisory_id}),a.jsx("button",{onClick:()=>{s(C.package_name),e("graph3d")},className:"btn-primary text-xs py-1",children:"Locate in 3D Universe →"})]})]}),a.jsx("p",{className:"text-xs text-[#475569] leading-relaxed font-medium",children:C.advisory_summary||"Active vulnerability advisory recorded in OSV feeds."}),a.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono pt-1",children:[a.jsxs("div",{className:"p-2.5 rounded-lg bg-white border border-[#E2E8F0] shadow-2xs",children:[a.jsx("div",{className:"text-[#64748B] text-[11px]",children:"CVE Alias"}),a.jsx("div",{className:"text-red-600 font-bold mt-0.5",children:C.aliases||"CVE Pending"})]}),a.jsxs("div",{className:"p-2.5 rounded-lg bg-white border border-[#E2E8F0] shadow-2xs",children:[a.jsx("div",{className:"text-[#64748B] text-[11px]",children:"CVSS Severity"}),a.jsx("div",{className:"text-[#172033] font-bold mt-0.5",children:C.severity})]}),a.jsxs("div",{className:"p-2.5 rounded-lg bg-white border border-[#E2E8F0] shadow-2xs",children:[a.jsx("div",{className:"text-[#64748B] text-[11px]",children:"M1 Rank (Pure CVE)"}),a.jsxs("div",{className:"text-[#172033] font-bold mt-0.5",children:["#",C.m1_rank.toFixed(0)]})]}),a.jsxs("div",{className:"p-2.5 rounded-lg bg-white border border-[#E2E8F0] shadow-2xs",children:[a.jsx("div",{className:"text-[#64748B] text-[11px]",children:"M7 Rank (Hybrid)"}),a.jsxs("div",{className:"text-indigo-600 font-bold mt-0.5",children:["#",C.m7_rank.toFixed(0)]})]})]}),C.trajectory_narrative&&a.jsxs("p",{className:"text-xs text-[#475569] bg-indigo-50/70 p-2.5 rounded-lg border border-indigo-200/60 leading-relaxed",children:[a.jsx("strong",{className:"text-indigo-900",children:"Ranking Trajectory:"})," ",C.trajectory_narrative]})]})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{children:[a.jsxs("h3",{className:"text-sm font-bold text-[#172033] flex items-center gap-2",children:[a.jsx(dx,{className:"w-4 h-4 text-indigo-600"}),"Dynamic Risk Prioritization Weight (Model M7)"]}),a.jsx("p",{className:"text-xs text-[#667085] mt-0.5",children:"Balance CVE severity (M1) against topological graph exposure (M5) via parameter α ∈ [0.0, 1.0]"})]}),a.jsxs("div",{className:"font-mono text-xs px-3 py-1 rounded-md bg-indigo-50 border border-indigo-200 text-indigo-700 font-bold",children:["Current α = ",I.toFixed(2)]})]}),a.jsxs("div",{className:"space-y-2",children:[a.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:I,onChange:U=>D(parseFloat(U.target.value)),className:"w-full accent-indigo-600 cursor-pointer h-2 bg-[#E2E8F0] rounded-lg"}),a.jsxs("div",{className:"flex justify-between text-[11px] text-[#64748B] font-mono",children:[a.jsx("span",{children:"α = 0.0 (Pure Graph Exposure: M5)"}),a.jsx("span",{children:"α = 0.5 (Balanced Hybrid)"}),a.jsx("span",{children:"α = 1.0 (Pure Vulnerability Severity: M1)"})]})]})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3",children:[a.jsx("div",{className:"flex items-center gap-1.5 overflow-x-auto pb-1 text-xs",children:["ALL","MATCHED_VULNERABILITY","NO_KNOWN_MATCH","QUERY_FAILED"].map(U=>a.jsx("button",{onClick:()=>{g(U),E(1)},className:`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${p===U?"bg-indigo-600 text-white shadow-xs":"bg-[#F8FAFC] text-[#475569] hover:text-[#172033] border border-[#E2E8F0]"}`,children:U},U))}),a.jsxs("div",{className:"relative min-w-[220px]",children:[a.jsx(lx,{className:"w-3.5 h-3.5 text-[#94A3B8] absolute left-3 top-2.5"}),a.jsx("input",{type:"text",placeholder:"Search package name...",value:y,onChange:U=>{_(U.target.value),E(1)},className:"w-full bg-white border border-[#E2E8F0] rounded-lg pl-8 pr-3 py-1.5 text-xs text-[#172033] placeholder-[#94A3B8] shadow-2xs focus:outline-none focus:border-indigo-600 font-mono"})]})]}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Package Name"}),a.jsx("th",{children:"Version"}),a.jsx("th",{children:"Status"}),a.jsx("th",{children:"Advisories"}),a.jsx("th",{children:"In-Degree"}),a.jsx("th",{children:"PageRank"}),a.jsx("th",{children:"Reach"}),a.jsx("th",{children:"Action"})]})}),a.jsxs("tbody",{children:[l.map(U=>a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-medium text-[#172033]",children:U.package_name}),a.jsxs("td",{className:"font-mono text-[#64748B] text-xs",children:["v",U.version]}),a.jsx("td",{children:a.jsx("span",{className:`badge ${U.status==="MATCHED_VULNERABILITY"?"badge-threat":U.status==="QUERY_FAILED"?"badge-warning":"badge-neutral"}`,children:U.status})}),a.jsx("td",{children:U.matched_advisories_count>0?a.jsxs("span",{className:"text-xs font-mono text-red-600 font-bold",children:[U.matched_advisories_count," advisory"]}):a.jsx("span",{className:"text-xs font-mono text-[#94A3B8]",children:"—"})}),a.jsx("td",{className:"font-mono text-[#172033]",children:U.in_degree_runtime}),a.jsx("td",{className:"font-mono text-indigo-600 font-medium",children:U.pagerank_runtime.toFixed(5)}),a.jsx("td",{className:"font-mono text-[#172033]",children:U.downstream_reach}),a.jsx("td",{children:a.jsx("button",{onClick:()=>{s(U.package_name),e("graph3d")},className:"text-xs font-mono text-indigo-600 hover:text-indigo-800 hover:underline font-semibold",children:"Inspect →"})})]},U.package_name)),l.length===0&&!u&&a.jsx("tr",{children:a.jsx("td",{colSpan:8,className:"text-center py-8 text-[#94A3B8] font-mono text-xs",children:"No packages found matching query filters."})})]})]})}),a.jsxs("div",{className:"flex items-center justify-between text-xs font-mono text-[#64748B] pt-3 border-t border-[#E2E8F0]",children:[a.jsxs("div",{children:["Showing ",(v-1)*25+1," to ",Math.min(v*25,S)," of ",S," records"]}),a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("button",{disabled:v<=1,onClick:()=>E(v-1),className:"p-1.5 rounded-lg border border-[#E2E8F0] hover:bg-[#F8FAFC] disabled:opacity-30 disabled:cursor-not-allowed text-[#172033]",children:a.jsx(z0,{className:"w-4 h-4"})}),a.jsxs("span",{className:"px-2 font-bold text-[#172033]",children:["Page ",v," of ",w]}),a.jsx("button",{disabled:v>=w,onClick:()=>E(v+1),className:"p-1.5 rounded-lg border border-[#E2E8F0] hover:bg-[#F8FAFC] disabled:opacity-30 disabled:cursor-not-allowed text-[#172033]",children:a.jsx(Os,{className:"w-4 h-4"})})]})]})]})]})},dM=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=Ee.useState("interactive"),[l,d]=Ee.useState("runtime_induced"),[u,h]=Ee.useState("REMOVE_NODE"),[p,g]=Ee.useState("request"),[y,_]=Ee.useState("ammo"),[v,E]=Ee.useState("hoek"),[w,b]=Ee.useState(!1),[S,m]=Ee.useState(null),[I,D]=Ee.useState(null),[C,Q]=Ee.useState([]),[B,O]=Ee.useState("SCEN_NODE_HOEK"),[V,P]=Ee.useState(null),[N,F]=Ee.useState(!1),re=["request","urllib","debug","hoek","hapi","lodash","chalk"],ee=[{src:"ammo",tgt:"hoek"},{src:"hapi",tgt:"ammo"},{src:"coveralls",tgt:"request"}];Ee.useEffect(()=>{tn.getSimulations().then(G=>{Q(G.scenarios)}).catch(G=>console.error("Baseline scenarios load error:",G))},[]),Ee.useEffect(()=>{n==="baseline"&&B&&(F(!0),tn.getSimulationDetail(B).then(G=>{P(G),F(!1)}).catch(G=>{console.error("Baseline detail error:",G),F(!1)}))},[B,n]);const de=async()=>{b(!0),D(null);try{const G={graph_view:l,action_type:u};if(u==="REMOVE_NODE"){if(!p.trim())throw new Error("Please specify a target package to remove.");G.target_node=p.trim()}else{if(!y.trim()||!v.trim())throw new Error("Please specify both source and target packages for the edge.");G.source_package=y.trim(),G.target_package=v.trim()}const fe=await tn.runInteractiveSimulation(G);m(fe)}catch(G){D(G.message||"Simulation execution failed.")}finally{b(!1)}},pe=()=>{m(null),D(null)};return a.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"text-xl font-bold tracking-tight text-[#172033] flex items-center gap-2",children:[a.jsx(Z0,{className:"w-5 h-5 text-indigo-600"}),"What-If Graph Simulation & Cascade Modeling"]}),a.jsx("p",{className:"text-xs text-[#667085] mt-1",children:"Evaluate topological resilience, cascading reach reduction, and dependency blast radius on dynamic in-memory graph models"})]}),a.jsxs("div",{className:"flex items-center p-1 rounded-xl bg-white border border-[#E2E8F0] text-xs shadow-2xs",children:[a.jsx("button",{onClick:()=>r("interactive"),className:`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${n==="interactive"?"bg-indigo-600 text-white shadow-xs":"text-[#64748B] hover:text-[#172033]"}`,children:"Live Simulation Runner"}),a.jsx("button",{onClick:()=>r("baseline"),className:`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${n==="baseline"?"bg-indigo-600 text-white shadow-xs":"text-[#64748B] hover:text-[#172033]"}`,children:"Precomputed Scenarios (15)"})]})]}),a.jsx(Ga,{message:"Hypothetical Graph State Modeling: Simulated package node and edge removals represent in-memory structural state transitions over the canonical dependency topology. They do not alter production packages or generate verified pull requests.",variant:"warning"}),n==="interactive"&&a.jsxs("div",{className:"space-y-6",children:[a.jsxs("div",{className:"glass-panel p-5 space-y-5 border-l-4 border-l-indigo-600 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx(ux,{className:"w-4 h-4 text-indigo-600"}),a.jsx("h3",{className:"text-sm font-bold text-[#172033]",children:"Configure Simulation Parameters"})]}),a.jsx("span",{className:"text-xs text-[#64748B] font-mono bg-[#F8FAFC] px-2 py-0.5 rounded border border-[#E2E8F0]",children:"Engine: NetworkX In-Memory Clone"})]}),a.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[a.jsxs("div",{children:[a.jsx("label",{className:"block text-xs font-semibold text-[#475569] mb-1.5",children:"Graph Scope"}),a.jsxs("select",{value:l,onChange:G=>d(G.target.value),className:"w-full bg-white border border-[#E2E8F0] rounded-lg px-3 py-2 text-xs text-[#172033] shadow-2xs focus:outline-none focus:border-indigo-600 font-medium",children:[a.jsx("option",{value:"runtime_induced",children:"Runtime Induced Graph (1,000 pkgs, 2,223 edges)"}),a.jsx("option",{value:"all",children:"All Declarations Graph (4,488 nodes, 14,328 edges)"})]}),a.jsx("p",{className:"text-[11px] text-[#94A3B8] mt-1",children:"Select graph boundary to model."})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-xs font-semibold text-[#475569] mb-1.5",children:"Intervention Type"}),a.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[a.jsx("button",{type:"button",onClick:()=>h("REMOVE_NODE"),className:`px-3 py-2 rounded-lg text-xs font-semibold border text-center transition-all ${u==="REMOVE_NODE"?"bg-indigo-50 border-indigo-300 text-indigo-700 shadow-2xs ring-1 ring-indigo-200":"bg-white border-[#E2E8F0] text-[#64748B] hover:text-[#172033] hover:bg-[#F8FAFC]"}`,children:"Remove Package Node"}),a.jsx("button",{type:"button",onClick:()=>h("REMOVE_EDGE"),className:`px-3 py-2 rounded-lg text-xs font-semibold border text-center transition-all ${u==="REMOVE_EDGE"?"bg-indigo-50 border-indigo-300 text-indigo-700 shadow-2xs ring-1 ring-indigo-200":"bg-white border-[#E2E8F0] text-[#64748B] hover:text-[#172033] hover:bg-[#F8FAFC]"}`,children:"Sever Dependency Edge"})]}),a.jsx("p",{className:"text-[11px] text-[#94A3B8] mt-1",children:"Simulate component removal vs dependency refactor."})]}),a.jsx("div",{children:u==="REMOVE_NODE"?a.jsxs(a.Fragment,{children:[a.jsx("label",{className:"block text-xs font-semibold text-[#475569] mb-1.5",children:"Target Package"}),a.jsx("input",{type:"text",value:p,onChange:G=>g(G.target.value),placeholder:"e.g. request, urllib, debug",className:"w-full bg-white border border-[#E2E8F0] rounded-lg px-3 py-2 text-xs font-mono text-[#172033] placeholder-[#94A3B8] shadow-2xs focus:outline-none focus:border-indigo-600"}),a.jsxs("div",{className:"flex items-center gap-1.5 mt-1.5 overflow-x-auto pb-0.5",children:[a.jsx("span",{className:"text-[10px] text-[#94A3B8] font-medium",children:"Presets:"}),re.map(G=>a.jsx("button",{type:"button",onClick:()=>g(G),className:"px-1.5 py-0.5 rounded bg-[#F1F5F9] text-[10px] font-mono text-[#475569] hover:text-indigo-700 hover:bg-indigo-50 border border-[#E2E8F0]",children:G},G))]})]}):a.jsxs(a.Fragment,{children:[a.jsx("label",{className:"block text-xs font-semibold text-[#475569] mb-1.5",children:"Directed Edge (Caller ──► Dependency)"}),a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("input",{type:"text",value:y,onChange:G=>_(G.target.value),placeholder:"Caller",className:"w-1/2 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-2 text-xs font-mono text-[#172033] shadow-2xs focus:outline-none focus:border-indigo-600"}),a.jsx("span",{className:"text-[#94A3B8] text-xs",children:"──►"}),a.jsx("input",{type:"text",value:v,onChange:G=>E(G.target.value),placeholder:"Target",className:"w-1/2 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-2 text-xs font-mono text-[#172033] shadow-2xs focus:outline-none focus:border-indigo-600"})]}),a.jsxs("div",{className:"flex items-center gap-1.5 mt-1.5 overflow-x-auto pb-0.5",children:[a.jsx("span",{className:"text-[10px] text-[#94A3B8] font-medium",children:"Presets:"}),ee.map((G,fe)=>a.jsxs("button",{type:"button",onClick:()=>{_(G.src),E(G.tgt)},className:"px-1.5 py-0.5 rounded bg-[#F1F5F9] text-[10px] font-mono text-[#475569] hover:text-indigo-700 hover:bg-indigo-50 border border-[#E2E8F0]",children:[G.src,"→",G.tgt]},fe))]})]})})]}),a.jsxs("div",{className:"flex items-center justify-between pt-3 border-t border-[#E2E8F0]",children:[a.jsx("span",{className:"text-xs text-[#667085]",children:"Click to compute exact NetworkX topological deltas and affected downstream packages."}),a.jsxs("div",{className:"flex items-center gap-2",children:[S&&a.jsxs("button",{onClick:pe,className:"btn-secondary text-xs",children:[a.jsx(ox,{className:"w-3.5 h-3.5"}),"Reset"]}),a.jsx("button",{onClick:de,disabled:w,className:"btn-primary text-xs shadow-xs",children:w?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-1"}),"Computing Graph Deltas..."]}):a.jsxs(a.Fragment,{children:[a.jsx(Ku,{className:"w-3.5 h-3.5 fill-current mr-1"}),"Run Simulation"]})})]})]}),I&&a.jsxs("div",{className:"p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2",children:[a.jsx(Ha,{className:"w-4 h-4 shrink-0"}),a.jsx("span",{children:I})]})]}),S&&a.jsxs("div",{className:"space-y-5 animate-fadeIn",children:[a.jsxs("div",{className:"glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[a.jsx("span",{className:"badge badge-primary",children:S.action_type}),a.jsx("span",{className:"badge badge-neutral",children:S.graph_view})]}),a.jsxs("h3",{className:"text-base font-bold text-[#172033] font-mono flex items-center gap-2",children:["Simulated Target: ",a.jsx("span",{className:"text-indigo-600",children:S.target})]})]}),a.jsxs("div",{className:"text-right",children:[a.jsxs("span",{className:"text-xs font-mono text-emerald-700 font-bold flex items-center justify-end gap-1",children:[a.jsx(Yu,{className:"w-4 h-4 text-emerald-600"})," Simulation Converged"]}),a.jsx("span",{className:"text-[11px] text-[#94A3B8] font-mono",children:"In-Memory Execution"})]})]}),a.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3",children:[a.jsxs("div",{className:"p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[11px] text-[#64748B] font-medium",children:"Total Nodes"}),a.jsx("div",{className:"text-2xl font-bold text-[#172033] font-mono mt-1",children:S.metrics.post_nodes}),a.jsxs("div",{className:`text-xs font-mono mt-1 font-semibold ${S.metrics.delta_nodes<0?"text-red-600":"text-[#64748B]"}`,children:[S.metrics.delta_nodes," node delta"]})]}),a.jsxs("div",{className:"p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[11px] text-[#64748B] font-medium",children:"Total Edges"}),a.jsx("div",{className:"text-2xl font-bold text-[#172033] font-mono mt-1",children:S.metrics.post_edges}),a.jsxs("div",{className:`text-xs font-mono mt-1 font-semibold ${S.metrics.delta_edges<0?"text-red-600":"text-[#64748B]"}`,children:[S.metrics.delta_edges," edge delta"]})]}),a.jsxs("div",{className:"p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[11px] text-[#64748B] font-medium",children:"Giant Component (WCC)"}),a.jsx("div",{className:"text-2xl font-bold text-[#172033] font-mono mt-1",children:S.metrics.post_largest_wcc_size}),a.jsxs("div",{className:`text-xs font-mono mt-1 font-semibold ${S.metrics.delta_largest_wcc_size<0?"text-amber-600":"text-[#64748B]"}`,children:[S.metrics.delta_largest_wcc_size," pkgs shift"]})]}),a.jsxs("div",{className:"p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[11px] text-[#64748B] font-medium",children:"Affected Packages"}),a.jsx("div",{className:"text-2xl font-bold text-indigo-600 font-mono mt-1",children:S.metrics.affected_nodes_count}),a.jsx("div",{className:"text-xs text-[#64748B] mt-1 font-medium",children:"Direct & transitive callers"})]})]})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-[#E2E8F0] pb-3",children:[a.jsxs("h4",{className:"text-sm font-bold text-[#172033] flex items-center gap-2",children:[a.jsx(Gs,{className:"w-4 h-4 text-indigo-600"}),"Top Affected Downstream Packages (",S.affected_nodes.length,")"]}),a.jsx("span",{className:"text-xs text-[#64748B]",children:"Packages whose dependency chains were directly or transitively severed"})]}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Package Name"}),a.jsx("th",{children:"Relationship"}),a.jsx("th",{children:"Pre In-Deg"}),a.jsx("th",{children:"Post In-Deg"}),a.jsx("th",{children:"Pre Out-Deg"}),a.jsx("th",{children:"Post Out-Deg"}),a.jsx("th",{children:"Inspect"})]})}),a.jsxs("tbody",{children:[S.affected_nodes.map(G=>a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-medium text-[#172033]",children:G.package_name}),a.jsx("td",{children:a.jsx("span",{className:`badge ${G.relationship.includes("DIRECT")?"badge-threat":"badge-neutral"}`,children:G.relationship})}),a.jsx("td",{className:"font-mono text-[#172033]",children:G.pre_in_degree}),a.jsx("td",{className:"font-mono text-[#172033]",children:G.post_in_degree}),a.jsx("td",{className:"font-mono text-[#172033]",children:G.pre_out_degree}),a.jsx("td",{className:"font-mono text-indigo-600 font-bold",children:G.post_out_degree}),a.jsx("td",{children:a.jsx("button",{onClick:()=>{s(G.package_name),e("graph3d")},className:"text-xs text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 font-mono font-semibold",children:"View in 3D →"})})]},G.package_name)),S.affected_nodes.length===0&&a.jsx("tr",{children:a.jsx("td",{colSpan:7,className:"text-center py-6 text-[#94A3B8] font-mono text-xs",children:"No downstream dependents were severed by this simulation."})})]})]})})]})]})]}),n==="baseline"&&a.jsxs("div",{className:"space-y-6",children:[a.jsxs("div",{className:"glass-panel p-4 space-y-3 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsx("div",{className:"text-xs font-bold text-[#475569] uppercase tracking-wide",children:"Select Precomputed Research Scenario"}),a.jsx("div",{className:"flex items-center gap-2 overflow-x-auto pb-1.5",children:C.map(G=>{const fe=G.scenario_id===B;return a.jsxs("button",{onClick:()=>O(G.scenario_id),className:`p-3 rounded-xl text-xs font-mono text-left whitespace-nowrap transition-all border shrink-0 ${fe?"bg-indigo-50 border-indigo-300 text-indigo-900 shadow-xs ring-1 ring-indigo-200":"bg-[#F8FAFC] border-[#E2E8F0] hover:bg-white text-[#475569]"}`,children:[a.jsxs("div",{className:"flex items-center justify-between gap-3",children:[a.jsx("span",{className:"font-bold text-[#172033]",children:G.scenario_id}),a.jsx("span",{className:"badge badge-neutral text-[9px]",children:G.scenario_type})]}),a.jsxs("div",{className:"text-[11px] text-[#64748B] mt-1",children:["Target: ",G.target_node||`${G.source_package}→${G.target_package}`," • ΔEdges: ",G.delta_edges]})]},G.scenario_id)})})]}),V&&a.jsxs("div",{className:"space-y-5 animate-fadeIn",children:[a.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-indigo-600 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[a.jsx("span",{className:"badge badge-primary",children:V.scenario_type}),a.jsx("span",{className:"badge badge-safe",children:V.execution_status})]}),a.jsx("h3",{className:"text-base font-bold text-[#172033] font-mono",children:V.scenario_id}),a.jsx("p",{className:"text-xs text-[#475569] mt-1 font-medium",children:V.description})]}),a.jsxs("div",{className:"text-right",children:[a.jsx("span",{className:"text-xs text-[#64748B] font-mono",children:"Affected Packages:"}),a.jsx("div",{className:"text-2xl font-bold text-indigo-600 font-mono",children:V.metrics.affected_nodes_count})]})]}),a.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono",children:[a.jsxs("div",{className:"p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[11px] font-medium",children:"Nodes (Pre / Post)"}),a.jsxs("div",{className:"text-base font-bold text-[#172033] mt-1",children:[V.metrics.baseline_nodes," → ",V.metrics.post_nodes]}),a.jsxs("div",{className:"text-red-600 text-[11px] mt-1 font-semibold",children:["Δ ",V.metrics.delta_nodes]})]}),a.jsxs("div",{className:"p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[11px] font-medium",children:"Edges (Pre / Post)"}),a.jsxs("div",{className:"text-base font-bold text-[#172033] mt-1",children:[V.metrics.baseline_edges," → ",V.metrics.post_edges]}),a.jsxs("div",{className:"text-red-600 text-[11px] mt-1 font-semibold",children:["Δ ",V.metrics.delta_edges]})]}),a.jsxs("div",{className:"p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[11px] font-medium",children:"Giant Component Size"}),a.jsxs("div",{className:"text-base font-bold text-[#172033] mt-1",children:[V.metrics.baseline_largest_wcc_size," → ",V.metrics.post_largest_wcc_size]}),a.jsxs("div",{className:"text-amber-600 text-[11px] mt-1 font-semibold",children:["Δ ",V.metrics.delta_wcc_size]})]}),a.jsxs("div",{className:"p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[11px] font-medium",children:"Isolate Nodes Created"}),a.jsxs("div",{className:"text-base font-bold text-[#172033] mt-1",children:["+",V.metrics.delta_isolates," isolates"]}),a.jsx("div",{className:"text-[#94A3B8] text-[11px] mt-1",children:"Orphaned packages"})]})]})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-[#E2E8F0] pb-3",children:[a.jsxs("h4",{className:"text-sm font-bold text-[#172033] flex items-center gap-2",children:[a.jsx(Gs,{className:"w-4 h-4 text-indigo-600"}),"Affected Nodes in Scenario (",V.affected_nodes.length,")"]}),a.jsx("span",{className:"text-xs text-[#64748B]",children:"Precomputed reachability shifts"})]}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Package Name"}),a.jsx("th",{children:"Change Type"}),a.jsx("th",{children:"Pre In-Deg"}),a.jsx("th",{children:"Post In-Deg"}),a.jsx("th",{children:"Δ In-Deg"}),a.jsx("th",{children:"Pre Reach"}),a.jsx("th",{children:"Post Reach"}),a.jsx("th",{children:"Inspect"})]})}),a.jsx("tbody",{children:V.affected_nodes.map(G=>a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-medium text-[#172033]",children:G.package_name}),a.jsx("td",{children:a.jsx("span",{className:"badge badge-neutral text-[10px]",children:G.change_type})}),a.jsx("td",{className:"font-mono text-[#172033]",children:G.pre_in_degree}),a.jsx("td",{className:"font-mono text-[#172033]",children:G.post_in_degree}),a.jsx("td",{className:"font-mono text-red-600 font-bold",children:G.delta_in_degree}),a.jsx("td",{className:"font-mono text-[#172033]",children:G.pre_downstream_reach}),a.jsx("td",{className:"font-mono text-indigo-600 font-bold",children:G.post_downstream_reach}),a.jsx("td",{children:a.jsx("button",{onClick:()=>{s(G.package_name),e("graph3d")},className:"text-xs text-indigo-600 hover:text-indigo-800 hover:underline font-mono font-semibold",children:"Inspect →"})})]},G.package_name))})]})})]})]})]})]})},Qm=`{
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
}`,uM=`{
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
}`,fM=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=Ee.useState(Qm),[l,d]=Ee.useState(!1),[u,h]=Ee.useState(null),[p,g]=Ee.useState(null),y=async()=>{d(!0),g(null);try{const v=await tn.analyzeProject({manifest_content:n,project_label:"Imported Manifest"});h(v)}catch(v){g(v.message||"Failed to analyze project manifest.")}finally{d(!1)}},_=v=>{var b;const E=(b=v.target.files)==null?void 0:b[0];if(!E)return;const w=new FileReader;w.onload=S=>{var I;const m=(I=S.target)==null?void 0:I.result;r(m),g(null)},w.readAsText(E)};return a.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"text-xl font-bold tracking-tight text-[#172033] flex items-center gap-2",children:[a.jsx(sx,{className:"w-5 h-5 text-indigo-600"}),"Project Dependency Manifest Scanner"]}),a.jsxs("p",{className:"text-xs text-[#667085] mt-1",children:["Import an external ",a.jsx("code",{className:"text-[#172033] bg-[#F1F5F9] px-1 py-0.5 rounded font-mono",children:"package.json"})," to evaluate vulnerability overlap and topological exposure against the SentinelGraph knowledge graph"]})]}),a.jsx("div",{className:"flex items-center gap-2",children:a.jsxs("label",{className:"btn-secondary text-xs cursor-pointer shadow-2xs",children:[a.jsx(Q0,{className:"w-3.5 h-3.5 text-[#64748B]"}),"Upload File",a.jsx("input",{type:"file",accept:".json",onChange:_,className:"hidden"})]})})]}),a.jsx(Ga,{message:"Strict In-Memory Isolation: Uploaded manifests and parsed dependency trees are evaluated strictly in transient memory. No external packages are installed, no scripts are executed, and no data is merged into the frozen canonical research baseline.",variant:"info"}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-indigo-600 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx(G0,{className:"w-4 h-4 text-indigo-600"}),a.jsxs("h3",{className:"text-sm font-bold text-[#172033]",children:["Project Manifest (",a.jsx("span",{className:"font-mono text-xs",children:"package.json"}),")"]})]}),a.jsxs("div",{className:"flex items-center gap-2 text-xs",children:[a.jsx("span",{className:"text-[#64748B]",children:"Load Template:"}),a.jsx("button",{type:"button",onClick:()=>r(Qm),className:"px-2.5 py-1 rounded-lg bg-[#F8FAFC] hover:bg-white text-[#475569] hover:text-indigo-700 font-medium border border-[#E2E8F0] shadow-2xs transition-all",children:"Enterprise App (With Vulnerabilities)"}),a.jsx("button",{type:"button",onClick:()=>r(uM),className:"px-2.5 py-1 rounded-lg bg-[#F8FAFC] hover:bg-white text-[#475569] hover:text-indigo-700 font-medium border border-[#E2E8F0] shadow-2xs transition-all",children:"Clean Microservice"})]})]}),a.jsx("textarea",{value:n,onChange:v=>r(v.target.value),rows:9,className:"w-full bg-white border border-[#E2E8F0] rounded-xl p-3.5 text-xs font-mono text-[#172033] shadow-2xs focus:outline-none focus:border-indigo-600 leading-relaxed resize-y",placeholder:"Paste package.json contents here..."}),a.jsxs("div",{className:"flex items-center justify-between pt-1",children:[a.jsxs("span",{className:"text-xs text-[#64748B]",children:["Supports standard npm ",a.jsx("span",{className:"font-mono text-[#172033]",children:"dependencies"})," and ",a.jsx("span",{className:"font-mono text-[#172033]",children:"devDependencies"}),"."]}),a.jsx("button",{onClick:y,disabled:l,className:"btn-primary text-xs shadow-xs",children:l?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-1"}),"Cross-Referencing Knowledge Base..."]}):a.jsxs(a.Fragment,{children:[a.jsx(Ku,{className:"w-3.5 h-3.5 fill-current mr-1"}),"Analyze Project Manifest"]})})]}),p&&a.jsxs("div",{className:"p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2",children:[a.jsx(Ha,{className:"w-4 h-4 shrink-0"}),a.jsx("span",{children:p})]})]}),u&&a.jsxs("div",{className:"space-y-6 animate-fadeIn",children:[a.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4",children:[a.jsxs("div",{className:"p-4 rounded-xl bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsx("div",{className:"text-xs text-[#64748B] font-medium",children:"Total Dependencies"}),a.jsx("div",{className:"text-2xl font-bold text-[#172033] font-mono mt-1",children:u.summary.total_dependencies}),a.jsxs("div",{className:"text-[11px] text-[#94A3B8] mt-1 font-mono",children:[u.summary.runtime_dependencies," runtime • ",u.summary.dev_dependencies," dev"]})]}),a.jsxs("div",{className:"p-4 rounded-xl bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsx("div",{className:"text-xs text-[#64748B] font-medium",children:"Canonical Overlap"}),a.jsxs("div",{className:"text-2xl font-bold text-indigo-600 font-mono mt-1",children:[u.summary.canonical_overlap_pct,"%"]}),a.jsxs("div",{className:"text-[11px] text-[#64748B] mt-1 font-mono",children:[u.summary.canonical_overlap_count," of ",u.summary.total_dependencies," in 1,000 baseline"]})]}),a.jsxs("div",{className:`p-4 rounded-xl border shadow-sm ${u.summary.vulnerable_dependencies_count>0?"bg-red-50/50 border-red-200":"bg-white border-[#E2E8F0]"}`,children:[a.jsx("div",{className:"text-xs text-[#64748B] font-medium",children:"Confirmed Vulnerabilities"}),a.jsx("div",{className:`text-2xl font-bold font-mono mt-1 ${u.summary.vulnerable_dependencies_count>0?"text-red-600":"text-emerald-700"}`,children:u.summary.vulnerable_dependencies_count}),a.jsx("div",{className:"text-[11px] text-[#64748B] mt-1 font-mono",children:u.summary.vulnerable_dependencies_count>0?"Matches verified advisory":"Zero known matches"})]}),a.jsxs("div",{className:"p-4 rounded-xl bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsx("div",{className:"text-xs text-[#64748B] font-medium",children:"Composite Risk Score"}),a.jsxs("div",{className:"text-2xl font-bold text-indigo-700 font-mono mt-1",children:[u.summary.composite_exposure_score," / 100"]}),a.jsx("div",{className:"text-[11px] text-[#94A3B8] mt-1 font-mono",children:"Topological + advisory exposure"})]})]}),u.vulnerable_packages.length>0&&a.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-red-600 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-[#E2E8F0] pb-3",children:[a.jsxs("h4",{className:"text-sm font-bold text-[#172033] flex items-center gap-2",children:[a.jsx(qi,{className:"w-4 h-4 text-red-600"}),"Confirmed Vulnerable Packages in Project (",u.vulnerable_packages.length,")"]}),a.jsx("span",{className:"badge badge-threat",children:"Action Required"})]}),a.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:u.vulnerable_packages.map(v=>a.jsxs("div",{className:"p-4 rounded-xl bg-red-50/60 border border-red-200 space-y-2.5 shadow-2xs",children:[a.jsxs("div",{className:"flex items-center justify-between",children:[a.jsx("span",{className:"font-mono font-bold text-[#172033] text-sm",children:v.package_name}),a.jsx("span",{className:"badge badge-threat",children:v.severity})]}),a.jsxs("div",{className:"text-xs text-[#475569] font-mono",children:["Declared Range: ",a.jsx("span",{className:"text-[#172033] font-semibold",children:v.declared_version_range}),v.canonical_assessed_version&&a.jsxs("span",{children:[" • Assessed: ",a.jsx("span",{className:"text-red-700 font-bold",children:v.canonical_assessed_version})]})]}),a.jsx("p",{className:"text-xs text-[#475569] leading-relaxed font-medium",children:v.advisory_summary||"Active security advisory detected in canonical database."}),a.jsxs("div",{className:"flex items-center justify-between pt-2 border-t border-red-200 text-xs font-mono",children:[a.jsxs("span",{className:"text-[#64748B]",children:["Blast Radius: ",v.downstream_reach," pkgs"]}),a.jsx("button",{onClick:()=>{s(v.package_name),e("graph3d")},className:"text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 font-semibold",children:"Inspect in 3D Universe →"})]})]},v.package_name))})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-[#E2E8F0] pb-3",children:[a.jsxs("h4",{className:"text-sm font-bold text-[#172033] flex items-center gap-2",children:[a.jsx(Gs,{className:"w-4 h-4 text-indigo-600"}),"Parsed Project Dependencies Breakdown (",u.dependencies.length,")"]}),a.jsx("span",{className:"text-xs text-[#64748B]",children:"Cross-referenced against SentinelGraph"})]}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Package Name"}),a.jsx("th",{children:"Declared Range"}),a.jsx("th",{children:"Type"}),a.jsx("th",{children:"SentinelGraph Baseline"}),a.jsx("th",{children:"In-Degree"}),a.jsx("th",{children:"Downstream Reach"}),a.jsx("th",{children:"Risk (M7)"}),a.jsx("th",{children:"Action"})]})}),a.jsx("tbody",{children:u.dependencies.map(v=>a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-medium text-[#172033]",children:v.package_name}),a.jsx("td",{className:"font-mono text-[#64748B] text-xs",children:v.declared_version_range}),a.jsx("td",{children:a.jsx("span",{className:"badge badge-neutral text-[10px]",children:v.dep_type})}),a.jsx("td",{children:a.jsx("span",{className:`badge ${v.is_vulnerable?"badge-threat":v.in_canonical_baseline?"badge-safe":"badge-neutral"}`,children:v.is_vulnerable?"MATCHED_VULNERABILITY":v.in_canonical_baseline?"CANONICAL (NO KNOWN MATCH)":"EXTERNAL (UNASSESSED)"})}),a.jsx("td",{className:"font-mono text-[#172033]",children:v.in_degree_runtime}),a.jsx("td",{className:"font-mono text-[#172033]",children:v.downstream_reach}),a.jsx("td",{className:"font-mono font-semibold text-indigo-700",children:v.in_canonical_baseline?v.m7_score.toFixed(3):"—"}),a.jsx("td",{children:v.in_canonical_baseline?a.jsx("button",{onClick:()=>{s(v.package_name),e("graph3d")},className:"text-xs text-indigo-600 hover:text-indigo-800 hover:underline font-mono font-semibold",children:"View Node →"}):a.jsx("span",{className:"text-xs text-[#94A3B8] font-mono",children:"External"})})]},v.package_name))})]})})]})]})]})},hM=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=Ee.useState([]),[l,d]=Ee.useState([]),[u,h]=Ee.useState("SOL-01"),[p,g]=Ee.useState("ALL"),[y,_]=Ee.useState(!0);Ee.useEffect(()=>{Promise.all([tn.getOptimizations(),tn.getBudgetSensitivity()]).then(([m,I])=>{r(m.solutions),d(I.sensitivity_records),m.solutions.length>0&&h(m.solutions[0].solution_id),_(!1)}).catch(m=>console.error("Optimization load error:",m))},[]);const v=n.find(m=>m.solution_id===u),E=n.filter(m=>p==="ALL"?!0:m.cost_model===p),w=m=>{g(m);const I=n.filter(D=>m==="ALL"||D.cost_model===m);I.length>0&&!I.some(D=>D.solution_id===u)&&h(I[0].solution_id)},b=m=>{switch(m){case"EXACT_OPTIMAL":return"Exact ILP";case"GREEDY_EFFICIENCY":return"Greedy Heuristic";case"RANK_M7":return"Rank Baseline (M7)";case"RANK_M1":return"Rank Baseline (M1)";default:return m}},S=m=>{const D=m.solution_id.split("_").find(C=>C.startsWith("B"))||`B${m.budget}`;return`${b(m.method)} • ${D}`};return a.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[a.jsxs("div",{className:"flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"text-xl font-bold tracking-tight text-[#172033] flex items-center gap-2",children:[a.jsx(nx,{className:"w-5 h-5 text-indigo-600"}),"Remediation Optimization & Pareto Tradeoffs"]}),a.jsx("p",{className:"text-xs text-[#667085] mt-1",children:"Combinatorial ILP & greedy heuristic solvers optimizing structural mitigation under budget constraints"})]}),a.jsx("div",{className:"flex items-center gap-2",children:a.jsx("span",{className:"text-xs font-mono text-indigo-700 font-semibold px-3 py-1 rounded-md bg-indigo-50 border border-indigo-200",children:"16 Precomputed Solutions Available"})})]}),a.jsx(Ga,{message:"Hypothetical Optimization Heuristics: Modeled effort units (1.0 uniform cost, degree-weighted complexity) represent mathematical heuristics over static dependency graphs. They do NOT represent verified pull requests, developer refactoring hours, or semantic compatibility checks.",variant:"warning"}),a.jsxs("div",{className:"glass-panel p-4 space-y-3 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[a.jsx("div",{className:"text-xs font-semibold text-[#475569] uppercase tracking-wide",children:"Select Optimization Solution Run"}),a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("span",{className:"text-xs text-[#64748B]",children:"Cost Model:"}),a.jsxs("select",{value:p,onChange:m=>w(m.target.value),className:"bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1 text-xs text-[#172033] font-medium shadow-2xs focus:outline-none focus:border-indigo-600",children:[a.jsx("option",{value:"ALL",children:"All Cost Models (16)"}),a.jsx("option",{value:"UNIFORM",children:"Uniform Cost Model (11)"}),a.jsx("option",{value:"BY_TYPE",children:"By Type Cost Model (3)"}),a.jsx("option",{value:"BY_DEGREE",children:"By Degree Cost Model (2)"})]})]})]}),a.jsx("div",{className:"flex items-center gap-2.5 overflow-x-auto pb-1.5 pt-0.5",children:E.map(m=>{const I=m.solution_id===u;return a.jsxs("button",{onClick:()=>h(m.solution_id),className:`p-3 rounded-xl text-xs font-mono text-left whitespace-nowrap transition-all border shrink-0 ${I?"bg-indigo-50 border-indigo-300 text-indigo-950 shadow-xs ring-1 ring-indigo-200":"bg-[#F8FAFC] border-[#E2E8F0] hover:bg-white text-[#475569]"}`,children:[a.jsxs("div",{className:"flex items-center justify-between gap-3",children:[a.jsx("span",{className:"font-bold text-[#172033] text-xs",children:S(m)}),a.jsx("span",{className:"badge badge-primary text-[9px]",children:m.solver_status})]}),a.jsxs("div",{className:"text-[11px] text-[#64748B] mt-1.5 flex items-center gap-2",children:[a.jsxs("span",{children:["Budget: ",a.jsx("strong",{className:"text-[#172033]",children:m.budget})]}),a.jsx("span",{children:"•"}),a.jsxs("span",{children:["Cost: ",a.jsx("strong",{className:"text-[#172033]",children:m.total_cost.toFixed(1)})]}),a.jsx("span",{children:"•"}),a.jsxs("span",{children:["Mitigated: ",a.jsxs("strong",{className:"text-emerald-700",children:["+",m.reach_mitigated_total]})]})]})]},m.solution_id)})})]}),v&&a.jsxs("div",{className:"space-y-6",children:[a.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-indigo-600 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[a.jsx("span",{className:"badge badge-primary",children:b(v.method)}),a.jsxs("span",{className:"badge badge-neutral",children:[v.cost_model," COST MODEL"]})]}),a.jsx("h3",{className:"text-base font-bold text-[#172033] font-mono",children:v.solution_id}),a.jsxs("p",{className:"text-xs text-[#475569] mt-1 font-medium",children:["Objective: ",v.objective_type]})]}),a.jsxs("div",{className:"text-right",children:[a.jsx("div",{className:"text-[11px] font-mono text-[#64748B]",children:"Solver Status:"}),a.jsxs("div",{className:"text-sm font-mono font-bold text-emerald-700 flex items-center justify-end gap-1",children:[a.jsx(Yu,{className:"w-3.5 h-3.5 text-emerald-600"})," ",v.solver_status," (",v.computation_time_ms.toFixed(1)," ms)"]})]})]}),a.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono",children:[a.jsxs("div",{className:"p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[11px] font-medium",children:"Budget Consumption"}),a.jsxs("div",{className:"text-lg font-bold text-[#172033] mt-1",children:[v.total_cost.toFixed(1)," / ",v.budget.toFixed(1)]}),a.jsxs("div",{className:"text-[11px] text-indigo-700 font-semibold mt-1",children:[(v.budget_utilized<=1?v.budget_utilized*100:v.budget_utilized).toFixed(1),"% utilized"]})]}),a.jsxs("div",{className:"p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[11px] font-medium",children:"Actions Selected"}),a.jsxs("div",{className:"text-lg font-bold text-[#172033] mt-1",children:[v.actions_selected_count," actions"]}),a.jsx("div",{className:"text-[11px] text-[#94A3B8] mt-1",children:"From candidate pool"})]}),a.jsxs("div",{className:"p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[11px] font-medium",children:"Total Reach Mitigated"}),a.jsx("div",{className:"text-lg font-bold text-emerald-700 mt-1",children:v.reach_mitigated_total}),a.jsxs("div",{className:"text-[11px] text-[#64748B] mt-1",children:[v.packages_reach_reduced," packages benefited"]})]}),a.jsxs("div",{className:"p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[11px] font-medium",children:"Advisories Addressed"}),a.jsxs("div",{className:"text-lg font-bold text-red-600 mt-1",children:[v.positive_advisories_addressed," of 6"]}),a.jsx("div",{className:"text-[11px] text-[#94A3B8] mt-1",children:"Known positive matches"})]})]})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-[#E2E8F0] pb-3",children:[a.jsxs("h4",{className:"text-xs font-mono font-bold uppercase tracking-wider text-[#172033] flex items-center gap-2",children:[a.jsx(fx,{className:"w-4 h-4 text-indigo-600"}),"Funded Remediation Actions (",v.actions.length,")"]}),a.jsx("span",{className:"text-[11px] font-mono text-[#64748B]",children:"Order of execution priority"})]}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Action ID"}),a.jsx("th",{children:"Action Type"}),a.jsx("th",{children:"Target Package / Edge"}),a.jsx("th",{children:"Cost Allocated"}),a.jsx("th",{children:"Vulnerability Status"}),a.jsx("th",{children:"Reach Mitigated"}),a.jsx("th",{children:"Inspect"})]})}),a.jsxs("tbody",{children:[v.actions.map(m=>a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-indigo-700",children:m.action_id}),a.jsx("td",{children:a.jsx("span",{className:"badge badge-neutral text-[10px]",children:m.action_type})}),a.jsx("td",{className:"font-mono text-[#172033] font-medium",children:m.target_entity}),a.jsxs("td",{className:"font-mono text-[#64748B]",children:[m.cost_allocated.toFixed(1)," units"]}),a.jsx("td",{children:a.jsx("span",{className:`badge ${m.vulnerability_status==="MATCHED_VULNERABILITY"?"badge-threat":"badge-neutral"}`,children:m.vulnerability_status})}),a.jsx("td",{className:"font-mono text-emerald-700 font-bold",children:m.standalone_reach_mitigated}),a.jsx("td",{children:a.jsx("button",{onClick:()=>{s(m.target_entity.split(" ")[0]),e("graph3d")},className:"text-xs font-mono text-indigo-600 hover:text-indigo-800 hover:underline font-semibold",children:"View Node →"})})]},m.action_id)),v.actions.length===0&&a.jsx("tr",{children:a.jsx("td",{colSpan:7,className:"text-center py-6 text-[#94A3B8] font-mono text-xs",children:"Zero actions funded under this budget tier."})})]})]})})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-[#E2E8F0] pb-3",children:[a.jsxs("h4",{className:"text-xs font-mono font-bold uppercase tracking-wider text-[#172033] flex items-center gap-2",children:[a.jsx(hx,{className:"w-4 h-4 text-indigo-600"}),"Budget Sensitivity & Diminishing Marginal Returns"]}),a.jsx("span",{className:"text-[11px] font-mono text-[#64748B]",children:"Empirical Pareto Frontier Table (Uniform Cost Model)"})]}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Budget Tier"}),a.jsx("th",{children:"Cost Model"}),a.jsx("th",{children:"Solver Method"}),a.jsx("th",{children:"Total Cost"}),a.jsx("th",{children:"Actions Funded"}),a.jsx("th",{children:"Reach Mitigated"}),a.jsx("th",{children:"Advisories Addressed"}),a.jsx("th",{children:"Marginal Gain"}),a.jsx("th",{children:"Action"})]})}),a.jsx("tbody",{children:l.slice(0,10).map((m,I)=>a.jsxs("tr",{children:[a.jsxs("td",{className:"font-mono font-bold text-[#172033]",children:["Tier ",m.budget_tier.toFixed(1)]}),a.jsx("td",{className:"font-mono text-xs text-[#64748B]",children:m.cost_model}),a.jsx("td",{children:a.jsx("span",{className:"badge badge-neutral text-[9px]",children:b(m.solver_method)})}),a.jsx("td",{className:"font-mono text-[#172033]",children:m.total_cost.toFixed(1)}),a.jsx("td",{className:"font-mono text-[#172033]",children:m.selected_actions_count}),a.jsx("td",{className:"font-mono text-emerald-700 font-bold",children:m.reach_mitigated}),a.jsx("td",{className:"font-mono text-red-600 font-medium",children:m.advisories_addressed}),a.jsxs("td",{className:"font-mono text-indigo-700 font-semibold",children:["+",m.marginal_gain.toFixed(2)]}),a.jsx("td",{children:a.jsx("button",{onClick:()=>{const D=n.find(C=>Math.abs(C.budget-m.budget_tier)<.001&&C.cost_model===m.cost_model);D&&(h(D.solution_id),window.scrollTo({top:180,behavior:"smooth"}))},className:"text-xs font-mono text-indigo-600 hover:text-indigo-800 hover:underline font-semibold",children:"Load Solution →"})})]},I))})]})})]})]})]})},pM=({onNavigateTab:s})=>{const[e,n]=Ee.useState(null);return Ee.useEffect(()=>{tn.getAbout().then(r=>n(r))},[]),a.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[a.jsxs("div",{className:"border-b border-[#E2E8F0] pb-4",children:[a.jsxs("h2",{className:"text-xl font-bold tracking-tight text-[#172033] flex items-center gap-2",children:[a.jsx(ix,{className:"w-5 h-5 text-indigo-600"}),"Research Methodology & Architectural Specification"]}),a.jsx("p",{className:"text-xs text-[#667085] mt-1",children:"Formal academic foundations, graph orientation conventions, scoring algorithms, and scientific limitations"})]}),a.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[a.jsxs("div",{className:"glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex items-center gap-2 border-b border-[#E2E8F0] pb-2.5",children:[a.jsx(Dl,{className:"w-4 h-4 text-indigo-600"}),a.jsx("h3",{className:"text-xs font-mono font-bold text-[#172033] uppercase tracking-wider",children:"Graph Direction & Topological Conventions"})]}),a.jsxs("div",{className:"space-y-3 text-xs leading-relaxed text-[#475569]",children:[a.jsxs("div",{className:"p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200/80 font-mono",children:[a.jsx("strong",{className:"text-indigo-950 font-bold",children:"Edge Direction (A ──► B):"}),a.jsx("div",{className:"my-2 p-2 rounded-lg bg-white border border-indigo-200/60 text-[11px] text-center text-indigo-700 font-semibold shadow-2xs",children:"Package A [Consumer / Caller] ────► Package B [Dependency / Library]"}),a.jsxs("p",{className:"text-indigo-900 font-normal",children:["A directed edge from Package A to Package B denotes that ",a.jsx("em",{children:"Package A declares a dependency on Package B"}),"."]})]}),a.jsxs("ul",{className:"space-y-2 list-disc list-inside text-[#64748B] font-mono text-[11px]",children:[a.jsxs("li",{children:[a.jsx("strong",{className:"text-[#172033]",children:"In-Degree (N_in):"})," Count of packages declaring a direct dependency on this package. Directly measures immediate blast radius."]}),a.jsxs("li",{children:[a.jsx("strong",{className:"text-[#172033]",children:"Out-Degree (N_out):"})," Count of packages this package depends upon. Measures inherited transitive attack surface."]}),a.jsxs("li",{children:[a.jsx("strong",{className:"text-[#172033]",children:"PageRank:"})," Power-iteration centrality measuring how recursive structural authority concentrates in this package."]}),a.jsxs("li",{children:[a.jsx("strong",{className:"text-[#172033]",children:"Downstream Reach:"})," Total unique packages reachable in the reverse dependency graph (full cascading blast radius)."]})]}),s&&a.jsx("button",{onClick:()=>s("graph3d"),className:"text-xs font-mono text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 pt-1 font-semibold",children:"Inspect Topological Graph in 3D Universe →"})]})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex items-center gap-2 border-b border-[#E2E8F0] pb-2.5",children:[a.jsx(cx,{className:"w-4 h-4 text-red-600"}),a.jsx("h3",{className:"text-xs font-mono font-bold text-[#172033] uppercase tracking-wider",children:"Vulnerability Assessment Semantics"})]}),a.jsxs("div",{className:"space-y-2.5 text-xs",children:[a.jsxs("div",{className:"p-3 rounded-xl bg-red-50/70 border border-red-200",children:[a.jsxs("div",{className:"flex items-center justify-between",children:[a.jsx("span",{className:"font-mono font-bold text-red-800",children:"MATCHED_VULNERABILITY (n=6)"}),a.jsx("span",{className:"badge badge-threat text-[9px]",children:"Verified Threat"})]}),a.jsxs("p",{className:"text-[11px] text-red-950 mt-1 leading-relaxed",children:["Exact semantic version matched an active, non-withdrawn Google OSV advisory. Verified packages: ",a.jsx("code",{className:"text-red-700 font-bold bg-white px-1 py-0.5 rounded border border-red-200",children:"hoek"}),", ",a.jsx("code",{className:"text-red-700 font-bold bg-white px-1 py-0.5 rounded border border-red-200",children:"ammo"}),", ",a.jsx("code",{className:"text-red-700 font-bold bg-white px-1 py-0.5 rounded border border-red-200",children:"hapi"}),", ",a.jsx("code",{className:"text-red-700 font-bold bg-white px-1 py-0.5 rounded border border-red-200",children:"node-forge"}),", ",a.jsx("code",{className:"text-red-700 font-bold bg-white px-1 py-0.5 rounded border border-red-200",children:"urllib"}),", ",a.jsx("code",{className:"text-red-700 font-bold bg-white px-1 py-0.5 rounded border border-red-200",children:"request"}),"."]}),s&&a.jsx("button",{onClick:()=>s("vulnerabilities"),className:"mt-2 text-xs font-mono text-red-700 hover:underline flex items-center gap-1 font-semibold",children:"View 6 Positives in Vulnerability Analysis →"})]}),a.jsxs("div",{className:"p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("span",{className:"font-mono font-bold text-[#172033]",children:"NO_KNOWN_MATCH (n=994)"}),a.jsxs("p",{className:"text-[11px] text-[#667085] mt-1 leading-relaxed",children:["No matching advisory found in OSV feeds for this version. ",a.jsx("em",{className:"text-[#172033] font-medium",children:"Crucially, absence of advisory evidence is NOT proof of security."})]})]}),a.jsxs("div",{className:"p-3 rounded-xl bg-amber-50/70 border border-amber-200",children:[a.jsx("span",{className:"font-mono font-bold text-amber-900",children:"QUERY_FAILED (n=2)"}),a.jsxs("p",{className:"text-[11px] text-amber-900 mt-1 leading-relaxed",children:["Metadata collection from npm registry failed (",a.jsx("code",{className:"text-amber-800 font-semibold bg-white px-1 py-0.5 rounded border border-amber-200",children:"@types/inquirer"}),", ",a.jsx("code",{className:"text-amber-800 font-semibold bg-white px-1 py-0.5 rounded border border-amber-200",children:"inquirer"}),"). Strictly segregated from negative outcomes."]})]})]})]})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2.5",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx(Gs,{className:"w-4 h-4 text-indigo-600"}),a.jsx("h3",{className:"text-xs font-mono font-bold text-[#172033] uppercase tracking-wider",children:"Risk Prioritization Models (M1 through M8)"})]}),s&&a.jsx("button",{onClick:()=>s("vulnerabilities"),className:"text-xs font-mono text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 font-semibold",children:"Interactive α-Slider & Model Comparison →"})]}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Model ID"}),a.jsx("th",{children:"Model Designation"}),a.jsx("th",{children:"Mathematical Formulation"}),a.jsx("th",{children:"Academic Purpose"})]})}),a.jsxs("tbody",{children:[a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-[#172033]",children:"M1"}),a.jsx("td",{className:"font-mono text-xs text-[#475569] font-medium",children:"Maximum OSV Severity"}),a.jsx("td",{className:"font-mono text-xs text-indigo-700 font-semibold",children:"max(MappedSeverity(a)) ∈ [0.0, 1.0]"}),a.jsx("td",{className:"text-xs text-[#667085]",children:"Traditional CVE/OSV advisory triage ranking"})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-[#172033]",children:"M2"}),a.jsx("td",{className:"font-mono text-xs text-[#475569] font-medium",children:"Runtime PageRank Percentile"}),a.jsx("td",{className:"font-mono text-xs text-indigo-700 font-semibold",children:"PctRank(PageRank_runtime)"}),a.jsx("td",{className:"text-xs text-[#667085]",children:"Pure graph centrality triage"})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-[#172033]",children:"M3"}),a.jsx("td",{className:"font-mono text-xs text-[#475569] font-medium",children:"Runtime In-Degree Percentile"}),a.jsx("td",{className:"font-mono text-xs text-indigo-700 font-semibold",children:"PctRank(InDegree_runtime)"}),a.jsx("td",{className:"text-xs text-[#667085]",children:"Direct popularity triage"})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-[#172033]",children:"M4"}),a.jsx("td",{className:"font-mono text-xs text-[#475569] font-medium",children:"Runtime Downstream Reach"}),a.jsx("td",{className:"font-mono text-xs text-indigo-700 font-semibold",children:"PctRank(DownstreamReach_runtime)"}),a.jsx("td",{className:"text-xs text-[#667085]",children:"Full transitive blast radius"})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-[#172033]",children:"M5"}),a.jsx("td",{className:"font-mono text-xs text-[#475569] font-medium",children:"Composite Exposure Baseline"}),a.jsx("td",{className:"font-mono text-xs text-indigo-700 font-semibold",children:"(M2 + M3 + M4) / 3"}),a.jsx("td",{className:"text-xs text-[#667085]",children:"Equal-weighted average of PR, In-Degree, and Reach percentiles"})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-[#172033]",children:"M6"}),a.jsx("td",{className:"font-mono text-xs text-[#475569] font-medium",children:"Gated Remediation Multiplier"}),a.jsx("td",{className:"font-mono text-xs text-red-600 font-semibold",children:"S_vuln · (1 + S_graph)"}),a.jsx("td",{className:"text-xs text-[#667085]",children:"Zeroes unlabelled nodes; graph structure breaks ties among confirmed flaws"})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-[#172033]",children:"M7"}),a.jsx("td",{className:"font-mono text-xs text-[#475569] font-medium",children:"Additive Hybrid Model"}),a.jsx("td",{className:"font-mono text-xs text-indigo-700 font-semibold",children:"α·S_vuln + (1 - α)·S_graph"}),a.jsx("td",{className:"text-xs text-[#667085]",children:"Additive hybrid (default α = 0.5) for proactive attack-surface monitoring"})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-[#172033]",children:"M8"}),a.jsx("td",{className:"font-mono text-xs text-[#475569] font-medium",children:"All-Declarations Sensitivity"}),a.jsx("td",{className:"font-mono text-xs text-indigo-700 font-semibold",children:"S_vuln · (1 + S_graph_all)"}),a.jsx("td",{className:"text-xs text-[#667085]",children:"Sensitivity variant testing dev/peer/optional dependency distortion"})]})]})]})})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-3 border-l-4 border-l-amber-600 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex items-center gap-2 border-b border-[#E2E8F0] pb-2.5",children:[a.jsx(V0,{className:"w-4 h-4 text-amber-600"}),a.jsx("h3",{className:"text-xs font-mono font-bold text-[#172033] uppercase tracking-wider",children:"Scientific Limitations & Boundary Disclosures"})]}),a.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[#475569] leading-relaxed",children:[a.jsxs("div",{className:"space-y-1",children:[a.jsx("strong",{className:"text-amber-900 font-mono",children:"1. Open-World Graph Truncation:"}),a.jsx("p",{className:"text-[#667085]",children:"Dependencies pointing outside the canonical 1,000 package population are modeled as boundary leaves in induced views."})]}),a.jsxs("div",{className:"space-y-1",children:[a.jsx("strong",{className:"text-amber-900 font-mono",children:"2. Static Package-Level Topologies:"}),a.jsx("p",{className:"text-[#667085]",children:"SentinelGraph evaluates package manifest declarations, not dynamic execution call-trees or dead-code elimination."})]}),a.jsxs("div",{className:"space-y-1",children:[a.jsx("strong",{className:"text-amber-900 font-mono",children:"3. No Zero-Day Synthesis:"}),a.jsx("p",{className:"text-[#667085]",children:"The platform matches published advisories (CVE/GHSA) and measures structural exposure; it does not claim zero-day forecasting."})]}),a.jsxs("div",{className:"space-y-1",children:[a.jsx("strong",{className:"text-amber-900 font-mono",children:"4. Hypothetical Remediation Heuristics:"}),a.jsx("p",{className:"text-[#667085]",children:"Simulations and optimization actions represent mathematical graph state transitions, not verified production code refactorings."})]})]})]})]})},mM=()=>{var St,Ge,L,T;const[s,e]=Ee.useState("exposure"),[n,r]=Ee.useState(null),[l,d]=Ee.useState("E3"),[u,h]=Ee.useState("VIEW_B"),[p,g]=Ee.useState("chalk"),[y,_]=Ee.useState("5.3.0"),[v,E]=Ee.useState(0),[w,b]=Ee.useState(10),[S,m]=Ee.useState(null),[I,D]=Ee.useState(!1),[C,Q]=Ee.useState(null),[B,O]=Ee.useState(null),[V,P]=Ee.useState("R4"),[N,F]=Ee.useState("Top 20% (Primary)"),[re,ee]=Ee.useState("chalk"),[de,pe]=Ee.useState("5.3.0"),[G,fe]=Ee.useState(0),[U,ce]=Ee.useState(0),[te,j]=Ee.useState(null),[ie,Re]=Ee.useState(!1),[K,ge]=Ee.useState(null),[Me,_e]=Ee.useState(null),[Pe,De]=Ee.useState(!0),[Ke,Tt]=Ee.useState(null);Ee.useEffect(()=>{let R=!0;return De(!0),Promise.allSettled([tn.getExposureExperiments(),tn.getRiskExperiments(),tn.getMLMetrics()]).then(([ue,xe,me])=>{R&&(ue.status==="fulfilled"&&(r(ue.value),ue.value.selected_experiment&&d(ue.value.selected_experiment)),xe.status==="fulfilled"&&O(xe.value),me.status==="fulfilled"&&_e(me.value),De(!1))}).catch(ue=>{R&&(Tt(ue.message||"Failed to load ML artifacts."),De(!1))}),()=>{R=!1}},[]);const ut=async R=>{const ue=R||p;D(!0),Q(null);try{const xe=await tn.predictExposureV2({package_name:ue,latest_version:y,direct_dependencies_count:Number(v),dev_dependencies_count:Number(w)},l,!0);m(xe)}catch(xe){Q(xe.message||"Prediction failed.")}finally{D(!1)}},At=async R=>{const ue=R||re;Re(!0),ge(null);try{const xe=await tn.predictRisk({package_name:ue,latest_version:de,direct_dependencies_count:Number(G),matched_advisories_count:Number(U)},V,!0);j(xe)}catch(xe){ge(xe.message||"Risk prediction failed.")}finally{Re(!1)}},X=(R,ue,xe)=>{g(R),_(ue),E(xe),ut(R)},$t=(R,ue,xe,me)=>{ee(R),pe(ue),fe(xe),ce(me),At(R)};if(Pe)return a.jsxs("div",{className:"flex flex-col items-center justify-center p-16 space-y-3",children:[a.jsx("div",{className:"animate-spin rounded-full h-9 w-9 border-3 border-indigo-200 border-t-indigo-600"}),a.jsx("p",{className:"text-[#64748B] text-xs font-mono font-medium",children:"Loading Dual ML Research Benchmarks..."})]});if(Ke)return a.jsxs("div",{className:"p-6 bg-red-50 border border-red-200 rounded-xl m-6 text-red-900 flex items-center space-x-3",children:[a.jsx(Ha,{className:"w-6 h-6 flex-shrink-0 text-red-600"}),a.jsxs("div",{children:[a.jsx("h4",{className:"font-bold text-sm",children:"Failed to Load ML Benchmarks"}),a.jsx("p",{className:"text-xs text-red-700 mt-0.5",children:Ke})]})]});const ct=((n==null?void 0:n.metrics)||[]).filter(R=>R.experiment_id!==l?!1:u==="VIEW_B"?R.view.includes("View B"):u==="VIEW_A"?R.view.includes("View A"):!0),lt=((B==null?void 0:B.regression_metrics)||[]).filter(R=>R.experiment_id===V),Ze=((B==null?void 0:B.classification_metrics)||[]).filter(R=>R.experiment_id===V&&R.cutoff_tier.includes(N.split(" ")[0]));return a.jsxs("div",{className:"space-y-6 pb-12 animate-fadeIn",children:[a.jsxs("div",{className:"bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm",children:[a.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center space-x-2 text-indigo-600 font-semibold tracking-wider text-xs uppercase mb-1 font-mono",children:[a.jsx(ux,{className:"w-4 h-4"}),a.jsx("span",{children:"SentinelGraph Dual ML Research Suite"})]}),a.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-[#172033] tracking-tight",children:"Graph-Aware Exposure & Risk Prioritization"}),a.jsx("p",{className:"text-[#667085] text-sm mt-1 max-w-3xl leading-relaxed",children:"Rigorous comparative investigation of package metadata, graph topology, and vulnerability features for structural systemic exposure prediction and M7 multi-metric risk ranking surrogate learning."})]}),a.jsxs("div",{className:"flex items-center space-x-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-2.5 shrink-0 shadow-2xs",children:[a.jsx(rx,{className:"w-5 h-5 text-indigo-600"}),a.jsxs("div",{className:"text-xs",children:[a.jsx("div",{className:"text-[#64748B] font-medium",children:"Canonical Cohort"}),a.jsx("div",{className:"text-[#172033] font-bold font-mono",children:"1,000 Pkgs (700/150/150)"})]})]})]}),a.jsxs("div",{className:"flex flex-wrap gap-2 mt-6 border-t border-[#E2E8F0] pt-4",children:[a.jsxs("button",{onClick:()=>e("exposure"),className:`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${s==="exposure"?"bg-indigo-600 text-white shadow-xs":"bg-[#F8FAFC] text-[#475569] hover:text-[#172033] hover:bg-[#F1F5F9] border border-[#E2E8F0]"}`,children:[a.jsx(Y0,{className:"w-4 h-4"}),a.jsx("span",{children:"Task 1: Systemic Exposure (E1–E5)"})]}),a.jsxs("button",{onClick:()=>e("risk"),className:`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${s==="risk"?"bg-indigo-600 text-white shadow-xs":"bg-[#F8FAFC] text-[#475569] hover:text-[#172033] hover:bg-[#F1F5F9] border border-[#E2E8F0]"}`,children:[a.jsx(qi,{className:"w-4 h-4"}),a.jsx("span",{children:"Task 2: Risk Prioritization (R1–R4)"})]}),a.jsxs("button",{onClick:()=>e("historical"),className:`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${s==="historical"?"bg-indigo-600 text-white shadow-xs":"bg-[#F8FAFC] text-[#475569] hover:text-[#172033] hover:bg-[#F1F5F9] border border-[#E2E8F0]"}`,children:[a.jsx(Hp,{className:"w-4 h-4"}),a.jsx("span",{children:"Historical 9-Model Baseline"})]})]})]}),s==="exposure"&&a.jsxs("div",{className:"space-y-6",children:[a.jsx("div",{className:"grid grid-cols-1 md:grid-cols-5 gap-3",children:[{id:"E1",name:"Manifest Baseline",feats:"11 feats",f1:"0.4660",prauc:"0.2880",roc:"0.6418",highlight:!1},{id:"E2",name:"Enhanced Metadata",feats:"21 feats",f1:"0.5517",prauc:"0.5237",roc:"0.8062",highlight:!1},{id:"E3",name:"Graph-Aware (Best)",feats:"11 feats",f1:"0.8475",prauc:"0.8984",roc:"0.9700",highlight:!0},{id:"E4",name:"Metadata + Graph",feats:"32 feats",f1:"0.8136",prauc:"0.8923",roc:"0.9681",highlight:!1},{id:"E5",name:"Full Features + Vuln",feats:"40 feats",f1:"0.8136",prauc:"0.8923",roc:"0.9681",highlight:!1}].map(R=>a.jsxs("div",{onClick:()=>d(R.id),className:`cursor-pointer p-4 rounded-xl border transition-all ${l===R.id?"bg-indigo-50/70 border-indigo-300 shadow-xs ring-1 ring-indigo-200":"bg-white border-[#E2E8F0] hover:border-slate-300 hover:bg-[#F8FAFC]"}`,children:[a.jsxs("div",{className:"flex items-center justify-between text-xs mb-1",children:[a.jsx("span",{className:"font-bold text-indigo-700 font-mono",children:R.id}),a.jsx("span",{className:"text-[#94A3B8] text-[11px] font-mono",children:R.feats})]}),a.jsx("div",{className:"text-xs font-bold text-[#172033] truncate",children:R.name}),a.jsxs("div",{className:"mt-2 flex items-baseline justify-between font-mono",children:[a.jsx("span",{className:"text-xs text-[#64748B]",children:"Best F1:"}),a.jsx("span",{className:`text-sm font-bold ${R.highlight?"text-emerald-700":"text-[#172033]"}`,children:R.f1})]}),a.jsxs("div",{className:"flex items-baseline justify-between text-xs text-[#64748B] mt-0.5 font-mono",children:[a.jsx("span",{children:"PR-AUC:"}),a.jsx("span",{className:"font-semibold text-indigo-700",children:R.prauc})]})]},R.id))}),a.jsxs("div",{className:"p-4 bg-amber-50/80 border border-amber-200 rounded-xl flex items-start space-x-3 text-amber-950 text-xs shadow-2xs",children:[a.jsx(su,{className:"w-5 h-5 flex-shrink-0 text-amber-600 mt-0.5"}),a.jsxs("div",{className:"space-y-1",children:[a.jsxs("div",{children:[a.jsx("span",{className:"font-bold text-amber-900 uppercase tracking-wide mr-2 font-mono text-[11px]",children:"Scientific Framing:"}),"Task 1 predicts ",a.jsx("strong",{children:"graph-derived systemic exposure"})," (downstream dependents blast radius ≥ 8) derived from the induced runtime dependency network. It does ",a.jsx("em",{children:"not"})," predict software vulnerability presence or malware."]}),a.jsxs("div",{className:"text-amber-900/90 leading-relaxed",children:[a.jsx("strong",{children:"Transductive & Temporal Disclosures:"})," Graph metrics (E3–E5) are evaluated in a transductive setting on the observed 1,000-node graph (inductive cold-start generalization to unobserved external nodes is not claimed). Enhanced metadata features reflect cumulative cross-sectional snapshot state. Adding available OSV vulnerability features (E5 vs E4) did not produce a measurable improvement in exposure prediction."]})]})]}),a.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[a.jsxs("div",{className:"lg:col-span-2 bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-sm",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{children:[a.jsxs("h3",{className:"text-base font-bold text-[#172033] flex items-center space-x-2",children:[a.jsx(dx,{className:"w-4 h-4 text-indigo-600"}),a.jsxs("span",{children:["Six-Model Benchmark — ",l]})]}),a.jsx("p",{className:"text-xs text-[#667085] mt-0.5",children:n==null?void 0:n.experiment_descriptions[l]})]}),a.jsxs("div",{className:"flex items-center space-x-1 bg-[#F1F5F9] p-1 rounded-lg text-xs border border-[#E2E8F0]",children:[a.jsx("button",{onClick:()=>h("VIEW_B"),className:`px-2.5 py-1 rounded font-medium transition-all ${u==="VIEW_B"?"bg-white text-indigo-700 shadow-2xs font-semibold":"text-[#64748B] hover:text-[#172033]"}`,children:"View B (τ*)"}),a.jsx("button",{onClick:()=>h("VIEW_A"),className:`px-2.5 py-1 rounded font-medium transition-all ${u==="VIEW_A"?"bg-white text-indigo-700 shadow-2xs font-semibold":"text-[#64748B] hover:text-[#172033]"}`,children:"View A (0.50)"}),a.jsx("button",{onClick:()=>h("ALL"),className:`px-2.5 py-1 rounded font-medium transition-all ${u==="ALL"?"bg-white text-indigo-700 shadow-2xs font-semibold":"text-[#64748B] hover:text-[#172033]"}`,children:"All Views"})]})]}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Model"}),a.jsx("th",{children:"View (τ)"}),a.jsx("th",{children:"Accuracy"}),a.jsx("th",{children:"Precision"}),a.jsx("th",{children:"Recall"}),a.jsx("th",{children:"F1 Score"}),a.jsx("th",{children:"PR-AUC"}),a.jsx("th",{children:"ROC-AUC"}),a.jsx("th",{children:"CM (TP/FP/TN/FN)"}),a.jsx("th",{children:"Time"})]})}),a.jsx("tbody",{children:ct.map((R,ue)=>{const xe=R.f1_score>=.84||l==="E1"&&R.f1_score>=.46;return a.jsxs("tr",{className:`hover:bg-[#F8FAFC] transition-colors ${xe&&R.view.includes("View B")?"bg-emerald-50/50":""}`,children:[a.jsx("td",{className:"font-medium text-[#172033]",children:a.jsxs("div",{className:"flex items-center space-x-1.5",children:[xe&&R.view.includes("View B")&&a.jsx(Yu,{className:"w-3.5 h-3.5 text-emerald-600 shrink-0"}),a.jsx("span",{children:R.model_name})]})}),a.jsxs("td",{className:"text-[#64748B] whitespace-nowrap font-mono text-[11px]",children:["τ=",R.decision_threshold.toFixed(2)]}),a.jsxs("td",{className:"text-[#172033] font-mono",children:[(R.accuracy*100).toFixed(1),"%"]}),a.jsx("td",{className:"text-[#172033] font-mono",children:R.precision.toFixed(4)}),a.jsx("td",{className:"text-[#172033] font-mono",children:R.recall.toFixed(4)}),a.jsx("td",{className:"font-bold text-emerald-700 font-mono",children:R.f1_score.toFixed(4)}),a.jsx("td",{className:"text-indigo-700 font-medium font-mono",children:R.pr_auc.toFixed(4)}),a.jsx("td",{className:"text-[#172033] font-mono",children:R.roc_auc.toFixed(4)}),a.jsxs("td",{className:"text-[#64748B] font-mono text-[11px]",children:[R.true_positives,"/",R.false_positives,"/",R.true_negatives,"/",R.false_negatives]}),a.jsxs("td",{className:"text-[#94A3B8] font-mono text-[11px]",children:[R.training_time_seconds.toFixed(2),"s"]})]},ue)})})]})})]}),a.jsx("div",{className:"bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-sm flex flex-col justify-between",children:a.jsxs("div",{children:[a.jsxs("h3",{className:"text-base font-bold text-[#172033] flex items-center space-x-2",children:[a.jsx(Gp,{className:"w-4 h-4 text-indigo-600"}),a.jsx("span",{children:"Live Exposure Predictor"})]}),a.jsx("p",{className:"text-xs text-[#667085] mt-0.5",children:"Interactive prediction across E1–E5 with ground-truth comparison."}),a.jsxs("div",{className:"mt-3",children:[a.jsx("div",{className:"text-[11px] text-[#64748B] font-semibold mb-1",children:"Quick Benchmarks:"}),a.jsx("div",{className:"flex flex-wrap gap-1.5",children:[{name:"chalk",ver:"5.3.0",deps:0},{name:"express",ver:"4.19.2",deps:31},{name:"semver",ver:"7.6.0",deps:0},{name:"lodash",ver:"4.17.21",deps:0},{name:"yargs",ver:"17.7.2",deps:8}].map(R=>a.jsx("button",{onClick:()=>X(R.name,R.ver,R.deps),className:"px-2 py-1 bg-[#F1F5F9] hover:bg-indigo-50 text-[#475569] hover:text-indigo-700 rounded text-xs transition border border-[#E2E8F0] font-mono",children:R.name},R.name))})]}),a.jsxs("div",{className:"space-y-3 mt-4",children:[a.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-[#475569]",children:"Package Name"}),a.jsx("input",{type:"text",value:p,onChange:R=>g(R.target.value),className:"w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] font-mono shadow-2xs focus:outline-none focus:border-indigo-600"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-[#475569]",children:"SemVer Release"}),a.jsx("input",{type:"text",value:y,onChange:R=>_(R.target.value),className:"w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] font-mono shadow-2xs focus:outline-none focus:border-indigo-600"})]})]}),a.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-[#475569]",children:"Direct Deps"}),a.jsx("input",{type:"number",min:"0",value:v,onChange:R=>E(Number(R.target.value)),className:"w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] font-mono shadow-2xs focus:outline-none focus:border-indigo-600"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-[#475569]",children:"Active Feature Set"}),a.jsxs("select",{value:l,onChange:R=>d(R.target.value),className:"w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] shadow-2xs focus:outline-none focus:border-indigo-600 font-medium",children:[a.jsx("option",{value:"E1",children:"E1: Manifest Baseline (11 feats)"}),a.jsx("option",{value:"E2",children:"E2: Enhanced Metadata (21 feats)"}),a.jsx("option",{value:"E3",children:"E3: Graph-Aware (11 feats - Best)"}),a.jsx("option",{value:"E4",children:"E4: Metadata + Graph (32 feats)"}),a.jsx("option",{value:"E5",children:"E5: Full Features (40 feats)"})]})]})]}),a.jsx("button",{onClick:()=>ut(),disabled:I,className:"w-full py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold rounded-lg text-xs shadow-xs transition flex items-center justify-center space-x-2",children:I?a.jsx("span",{children:"Running Inference..."}):a.jsxs(a.Fragment,{children:[a.jsx(fx,{className:"w-4 h-4"}),a.jsx("span",{children:"Predict Systemic Exposure"})]})}),C&&a.jsx("div",{className:"text-red-600 text-xs mt-1 font-medium",children:C})]}),S&&a.jsxs("div",{className:"mt-4 p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl space-y-2.5 shadow-2xs",children:[a.jsxs("div",{className:"flex items-center justify-between",children:[a.jsx("span",{className:"text-xs text-[#64748B]",children:"Predicted Classification:"}),a.jsx("span",{className:`px-2 py-0.5 rounded text-xs font-bold ${S.predicted_label===1?"bg-red-50 text-red-700 border border-red-200":"bg-emerald-50 text-emerald-700 border border-emerald-200"}`,children:S.exposure_classification})]}),a.jsxs("div",{className:"flex items-center justify-between text-xs",children:[a.jsx("span",{className:"text-[#64748B]",children:"Calibrated Probability:"}),a.jsxs("span",{className:"font-mono font-bold text-[#172033]",children:[(S.calibrated_probability*100).toFixed(1),"% (Threshold: ≥"," ",(S.decision_threshold*100).toFixed(1),"%)"]})]}),((St=S.ground_truth)==null?void 0:St.ground_truth_available)&&a.jsxs("div",{className:"pt-2 border-t border-[#E2E8F0] text-[11px] space-y-1",children:[a.jsx("div",{className:"text-[#64748B] font-semibold",children:"Observed Ground Truth:"}),a.jsxs("div",{className:"flex justify-between text-[#172033] font-mono",children:[a.jsx("span",{children:"Downstream Reach:"}),a.jsxs("span",{className:"font-bold",children:[S.ground_truth.measured_downstream_reach," packages"]})]}),a.jsxs("div",{className:"flex justify-between text-[#172033] font-mono",children:[a.jsx("span",{children:"Validation Assessment:"}),a.jsx("span",{className:"font-bold text-emerald-700",children:S.ground_truth.assessment})]})]})]})]})})]})]}),s==="risk"&&a.jsxs("div",{className:"space-y-6",children:[a.jsxs("div",{className:"p-4 bg-indigo-50/80 border border-indigo-200 rounded-xl flex items-start space-x-3 text-indigo-950 text-xs shadow-2xs",children:[a.jsx(su,{className:"w-5 h-5 flex-shrink-0 text-indigo-600 mt-0.5"}),a.jsxs("div",{className:"space-y-1",children:[a.jsxs("div",{children:[a.jsx("span",{className:"font-bold text-indigo-900 uppercase tracking-wide mr-2 font-mono text-[11px]",children:"M7 Surrogate Framing:"}),"Task 2 investigates learning SentinelGraph's multi-metric risk ranking formula:",a.jsx("code",{className:"mx-1 px-1.5 py-0.5 bg-white border border-indigo-200 rounded text-indigo-900 font-mono",children:"M7 = 0.5 × S_vuln + 0.5 × S_graph"}),"This operates as an explicit machine learning surrogate to evaluate whether ML models can approximate analytical multi-metric cybersecurity triage when graph or vulnerability features are withheld or provided."]}),a.jsxs("div",{className:"text-indigo-900/90 leading-relaxed",children:[a.jsx("strong",{children:"Cutoff & Real-World Disclosures:"})," Evaluated across retrospective cohort-relative cutoffs (Top 20% = 40.17) and prospective-safe training-derived cutoffs (Top 20% = 40.34, F1=0.9388). High surrogate accuracy demonstrates formula learnability without direct target leakage, NOT real-world incident probabilities."]})]})]}),a.jsx("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4",children:[{id:"R1",name:"Metadata Only",feats:"21 feats",r2:"0.1582",f1:"0.4086",sp:"0.4245"},{id:"R2",name:"Metadata + Graph",feats:"32 feats",r2:"0.9925",f1:"0.9412",sp:"0.9641"},{id:"R3",name:"Metadata + Vulnerability",feats:"29 feats",r2:"0.1650",f1:"0.4000",sp:"0.4324"},{id:"R4",name:"All Signals Combined",feats:"40 feats",r2:"0.9948",f1:"0.9615",sp:"0.9960"}].map(R=>a.jsxs("div",{onClick:()=>P(R.id),className:`cursor-pointer p-4 rounded-xl border transition-all ${V===R.id?"bg-indigo-50/70 border-indigo-300 shadow-xs ring-1 ring-indigo-200":"bg-white border-[#E2E8F0] hover:border-slate-300 hover:bg-[#F8FAFC]"}`,children:[a.jsxs("div",{className:"flex items-center justify-between text-xs mb-1",children:[a.jsx("span",{className:"font-bold text-indigo-700 font-mono",children:R.id}),a.jsx("span",{className:"text-[#94A3B8] text-[11px] font-mono",children:R.feats})]}),a.jsx("div",{className:"text-sm font-bold text-[#172033]",children:R.name}),a.jsxs("div",{className:"mt-2.5 space-y-1 text-xs font-mono",children:[a.jsxs("div",{className:"flex justify-between",children:[a.jsx("span",{className:"text-[#64748B]",children:"Regression R²:"}),a.jsx("span",{className:`font-bold ${parseFloat(R.r2)>.9?"text-emerald-700":"text-amber-700"}`,children:R.r2})]}),a.jsxs("div",{className:"flex justify-between",children:[a.jsx("span",{className:"text-[#64748B]",children:"Spearman ρ:"}),a.jsx("span",{className:"font-semibold text-indigo-700",children:R.sp})]}),a.jsxs("div",{className:"flex justify-between",children:[a.jsx("span",{className:"text-[#64748B]",children:"Top 20% F1:"}),a.jsx("span",{className:`font-bold ${parseFloat(R.f1)>.9?"text-emerald-700":"text-[#172033]"}`,children:R.f1})]})]})]},R.id))}),a.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[a.jsxs("div",{className:"lg:col-span-2 space-y-6",children:[a.jsxs("div",{className:"bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-sm",children:[a.jsxs("div",{className:"border-b border-[#E2E8F0] pb-3 mb-3",children:[a.jsxs("h3",{className:"text-base font-bold text-[#172033] flex items-center space-x-2",children:[a.jsx(hx,{className:"w-4 h-4 text-indigo-600"}),a.jsxs("span",{children:["Continuous M7 Regression — ",V]})]}),a.jsx("p",{className:"text-xs text-[#667085] mt-0.5",children:"Predicting continuous risk score M7 ∈ [0, 100]. Notice how R² leaps from 0.16 to >0.99 when dependency graph metrics are provided."})]}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Model"}),a.jsx("th",{children:"MAE"}),a.jsx("th",{children:"RMSE"}),a.jsx("th",{children:"R² Score"}),a.jsx("th",{children:"Spearman ρ"}),a.jsx("th",{children:"Time"})]})}),a.jsx("tbody",{children:lt.map((R,ue)=>a.jsxs("tr",{className:"hover:bg-[#F8FAFC] transition-colors",children:[a.jsx("td",{className:"font-medium text-[#172033]",children:R.model_name}),a.jsx("td",{className:"text-[#172033] font-mono",children:R.mae.toFixed(4)}),a.jsx("td",{className:"text-[#172033] font-mono",children:R.rmse.toFixed(4)}),a.jsx("td",{className:`font-bold font-mono ${R.r2_score>.9?"text-emerald-700":"text-amber-700"}`,children:R.r2_score.toFixed(4)}),a.jsx("td",{className:"font-bold text-indigo-700 font-mono",children:R.spearman_rho.toFixed(4)}),a.jsxs("td",{className:"text-[#94A3B8] font-mono text-[11px]",children:[R.training_time_seconds.toFixed(2),"s"]})]},ue))})]})})]}),a.jsxs("div",{className:"bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-sm",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3 border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{children:[a.jsxs("h3",{className:"text-base font-bold text-[#172033] flex items-center space-x-2",children:[a.jsx(qi,{className:"w-4 h-4 text-indigo-600"}),a.jsxs("span",{children:["High-Priority Classification & Sensitivity — ",V]})]}),a.jsx("p",{className:"text-xs text-[#667085] mt-0.5",children:"Classifying packages into cohort-relative top priority tiers."})]}),a.jsx("div",{className:"flex items-center space-x-1 bg-[#F1F5F9] p-1 rounded-lg text-xs border border-[#E2E8F0]",children:["Top 20% (Primary)","Top 10%","Top 25%"].map(R=>a.jsx("button",{onClick:()=>F(R),className:`px-2.5 py-1 rounded font-medium transition-all ${N.startsWith(R.split(" ")[0])?"bg-white text-indigo-700 shadow-2xs font-semibold":"text-[#64748B] hover:text-[#172033]"}`,children:R},R))})]}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Model"}),a.jsx("th",{children:"Threshold (τ*)"}),a.jsx("th",{children:"Accuracy"}),a.jsx("th",{children:"Precision"}),a.jsx("th",{children:"Recall"}),a.jsx("th",{children:"F1 Score"}),a.jsx("th",{children:"PR-AUC"}),a.jsx("th",{children:"ROC-AUC"})]})}),a.jsx("tbody",{children:Ze.map((R,ue)=>a.jsxs("tr",{className:"hover:bg-[#F8FAFC] transition-colors",children:[a.jsx("td",{className:"font-medium text-[#172033]",children:R.model_name}),a.jsxs("td",{className:"text-[#64748B] font-mono text-[11px]",children:["τ=",R.decision_threshold.toFixed(2)]}),a.jsxs("td",{className:"text-[#172033] font-mono",children:[(R.accuracy*100).toFixed(1),"%"]}),a.jsx("td",{className:"text-[#172033] font-mono",children:R.precision.toFixed(4)}),a.jsx("td",{className:"text-[#172033] font-mono",children:R.recall.toFixed(4)}),a.jsx("td",{className:`font-bold font-mono ${R.f1_score>.9?"text-emerald-700":"text-amber-700"}`,children:R.f1_score.toFixed(4)}),a.jsx("td",{className:"text-indigo-700 font-medium font-mono",children:R.pr_auc.toFixed(4)}),a.jsx("td",{className:"text-[#172033] font-mono",children:R.roc_auc.toFixed(4)})]},ue))})]})})]})]}),a.jsx("div",{className:"bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-sm flex flex-col justify-between",children:a.jsxs("div",{children:[a.jsxs("h3",{className:"text-base font-bold text-[#172033] flex items-center space-x-2",children:[a.jsx(Gp,{className:"w-4 h-4 text-indigo-600"}),a.jsx("span",{children:"Live Risk Prioritizer"})]}),a.jsx("p",{className:"text-xs text-[#667085] mt-0.5",children:"Evaluate package continuous M7 risk score and high-priority classification."}),a.jsxs("div",{className:"mt-3",children:[a.jsx("div",{className:"text-[11px] text-[#64748B] font-semibold mb-1",children:"Canonical Benchmarks:"}),a.jsx("div",{className:"flex flex-wrap gap-1.5",children:[{name:"hoek",ver:"6.1.3",deps:0,advs:1},{name:"request",ver:"2.88.2",deps:18,advs:1},{name:"express",ver:"4.19.2",deps:31,advs:0},{name:"chalk",ver:"5.3.0",deps:0,advs:0}].map(R=>a.jsxs("button",{onClick:()=>$t(R.name,R.ver,R.deps,R.advs),className:"px-2 py-1 bg-[#F1F5F9] hover:bg-indigo-50 text-[#475569] hover:text-indigo-700 rounded text-xs transition border border-[#E2E8F0] font-mono",children:[R.name," (",R.advs>0?"CVE":"No CVE",")"]},R.name))})]}),a.jsxs("div",{className:"space-y-3 mt-4",children:[a.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-[#475569]",children:"Package Name"}),a.jsx("input",{type:"text",value:re,onChange:R=>ee(R.target.value),className:"w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] font-mono shadow-2xs focus:outline-none focus:border-indigo-600"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-[#475569]",children:"Version"}),a.jsx("input",{type:"text",value:de,onChange:R=>pe(R.target.value),className:"w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] font-mono shadow-2xs focus:outline-none focus:border-indigo-600"})]})]}),a.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-[#475569]",children:"Direct Deps"}),a.jsx("input",{type:"number",min:"0",value:G,onChange:R=>fe(Number(R.target.value)),className:"w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] font-mono shadow-2xs focus:outline-none focus:border-indigo-600"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-[#475569]",children:"OSV Advisories"}),a.jsx("input",{type:"number",min:"0",value:U,onChange:R=>ce(Number(R.target.value)),className:"w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] font-mono shadow-2xs focus:outline-none focus:border-indigo-600"})]})]}),a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-[#475569]",children:"Feature Group"}),a.jsxs("select",{value:V,onChange:R=>P(R.target.value),className:"w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] shadow-2xs focus:outline-none focus:border-indigo-600 font-medium",children:[a.jsx("option",{value:"R1",children:"R1: Metadata Only (21 feats)"}),a.jsx("option",{value:"R2",children:"R2: Metadata + Graph (32 feats)"}),a.jsx("option",{value:"R3",children:"R3: Metadata + Vulnerability (29 feats)"}),a.jsx("option",{value:"R4",children:"R4: All Signals Combined (40 feats - Best)"})]})]}),a.jsx("button",{onClick:()=>At(),disabled:ie,className:"w-full py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold rounded-lg text-xs shadow-xs transition flex items-center justify-center space-x-2",children:ie?a.jsx("span",{children:"Computing Risk..."}):a.jsxs(a.Fragment,{children:[a.jsx(qi,{className:"w-4 h-4"}),a.jsx("span",{children:"Predict Overall Risk Prioritization"})]})}),K&&a.jsx("div",{className:"text-red-600 text-xs mt-1 font-medium",children:K})]}),te&&a.jsxs("div",{className:"mt-4 p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl space-y-2.5 shadow-2xs",children:[a.jsxs("div",{className:"flex items-center justify-between",children:[a.jsx("span",{className:"text-xs text-[#64748B]",children:"Predicted M7 Risk Score:"}),a.jsxs("span",{className:"text-base font-extrabold text-indigo-700 font-mono",children:[te.predicted_risk_score.toFixed(2)," / 100"]})]}),a.jsxs("div",{className:"flex items-center justify-between",children:[a.jsx("span",{className:"text-xs text-[#64748B]",children:"Risk Tier & Priority:"}),a.jsxs("div",{className:"flex space-x-1.5",children:[a.jsx("span",{className:`px-2 py-0.5 rounded text-[11px] font-bold ${te.risk_tier.includes("CRITICAL")?"bg-red-50 text-red-700 border border-red-200":te.risk_tier.includes("HIGH")?"bg-amber-50 text-amber-700 border border-amber-200":"bg-emerald-50 text-emerald-700 border border-emerald-200"}`,children:te.risk_tier}),te.is_high_priority&&a.jsx("span",{className:"px-2 py-0.5 rounded text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200",children:"Top 20%"})]})]}),((Ge=te.ground_truth)==null?void 0:Ge.ground_truth_available)&&a.jsxs("div",{className:"pt-2 border-t border-[#E2E8F0] text-[11px] space-y-1",children:[a.jsx("div",{className:"text-[#64748B] font-semibold",children:"Canonical M7 Ground Truth:"}),a.jsxs("div",{className:"flex justify-between text-[#172033] font-mono",children:[a.jsx("span",{children:"Analytical M7 Score:"}),a.jsx("span",{className:"font-bold",children:(L=te.ground_truth.canonical_m7_score)==null?void 0:L.toFixed(2)})]}),a.jsxs("div",{className:"flex justify-between text-[#172033] font-mono",children:[a.jsx("span",{children:"Canonical Rank:"}),a.jsxs("span",{className:"font-bold",children:["Rank #",te.ground_truth.canonical_m7_rank]})]}),a.jsxs("div",{className:"flex justify-between text-[#172033] font-mono",children:[a.jsx("span",{children:"Surrogate Absolute Error:"}),a.jsxs("span",{className:"font-bold text-emerald-700",children:["Δ = ",(T=te.ground_truth.score_absolute_error)==null?void 0:T.toFixed(2)]})]})]})]})]})})]})]}),s==="historical"&&a.jsxs("div",{className:"bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm space-y-4",children:[a.jsxs("div",{className:"flex items-center space-x-3 text-[#172033] border-b border-[#E2E8F0] pb-3",children:[a.jsx(Hp,{className:"w-5 h-5 text-indigo-600"}),a.jsxs("div",{children:[a.jsx("h3",{className:"text-lg font-bold text-[#172033]",children:"Historical 9-Model Benchmark Provenance"}),a.jsx("p",{className:"text-xs text-[#667085]",children:"Authoritative evaluation records across 7 Apache Spark MLlib implementations and 2 native models (all_model_metrics.csv)."})]})]}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"ID"}),a.jsx("th",{children:"Model"}),a.jsx("th",{children:"Library"}),a.jsx("th",{children:"View (τ)"}),a.jsx("th",{children:"Accuracy"}),a.jsx("th",{children:"Precision"}),a.jsx("th",{children:"Recall"}),a.jsx("th",{children:"F1 Score"}),a.jsx("th",{children:"ROC-AUC"}),a.jsx("th",{children:"PR-AUC"})]})}),a.jsx("tbody",{className:"divide-y divide-[#F1F5F9]",children:((Me==null?void 0:Me.metrics)||[]).map((R,ue)=>a.jsxs("tr",{className:"hover:bg-[#F8FAFC] transition-colors",children:[a.jsxs("td",{className:"text-[#94A3B8] font-mono text-[11px]",children:["#",R.model_id]}),a.jsx("td",{className:"font-medium text-[#172033]",children:R.model_name}),a.jsx("td",{className:"text-[#64748B] text-xs",children:R.implementation_library}),a.jsxs("td",{className:"text-[#64748B] font-mono text-[11px]",children:["τ=",R.decision_threshold.toFixed(2)]}),a.jsxs("td",{className:"text-[#172033] font-mono",children:[(R.accuracy*100).toFixed(1),"%"]}),a.jsx("td",{className:"text-[#172033] font-mono",children:R.precision.toFixed(4)}),a.jsx("td",{className:"text-[#172033] font-mono",children:R.recall.toFixed(4)}),a.jsx("td",{className:"font-bold text-emerald-700 font-mono",children:R.f1_score.toFixed(4)}),a.jsx("td",{className:"text-[#172033] font-mono",children:R.roc_auc.toFixed(4)}),a.jsx("td",{className:"text-indigo-700 font-medium font-mono",children:R.pr_auc.toFixed(4)})]},ue))})]})})]})]})},xM=()=>{const s=()=>{const _=window.location.hash.replace("#","").trim();return["overview","graph3d","vulnerabilities","simulation","project","optimization","about","ml"].includes(_)?_:"overview"},[e,n]=Ee.useState(s),[r,l]=Ee.useState(null),[d,u]=Ee.useState(!1);ex.useEffect(()=>{const _=()=>{const v=window.location.hash.replace("#","").trim();["overview","graph3d","vulnerabilities","simulation","project","optimization","about","ml"].includes(v)&&n(v)};return window.addEventListener("hashchange",_),()=>window.removeEventListener("hashchange",_)},[]);const h=[{id:"overview",num:"01",label:"Overview",subtitle:"Global Risk Architecture",icon:B0},{id:"graph3d",num:"02",label:"Dependency Graph",subtitle:"3D Topology Universe",icon:Dl},{id:"vulnerabilities",num:"03",label:"Vulnerability Analysis",subtitle:"OSV Matching & M1–M8",icon:qi},{id:"simulation",num:"04",label:"What-If Simulator",subtitle:"Dynamic Cascade Modeling",icon:W0},{id:"project",num:"05",label:"Project Scanner",subtitle:"package.json Deep Triage",icon:sx},{id:"optimization",num:"06",label:"Remediation",subtitle:"Pareto Frontier Solver",icon:nx},{id:"ml",num:"07",label:"ML Experiment",subtitle:"Dual Research Suite",icon:Gs},{id:"about",num:"08",label:"Methodology",subtitle:"Topological Conventions & Integrity",icon:ix}],p=_=>{l(_)},g=_=>{n(_),window.location.hash=_,u(!1),window.scrollTo({top:0,behavior:"smooth"})},y=h.find(_=>_.id===e)||h[0];return a.jsxs("div",{className:"min-h-screen flex bg-[#F7F8FC] text-[#172033] font-sans selection:bg-indigo-600 selection:text-white",children:[a.jsxs("aside",{className:"hidden lg:flex flex-col w-64 fixed left-0 top-0 bottom-0 bg-white border-r border-[#E2E8F0] shadow-sm z-40",children:[a.jsxs("div",{className:"p-5 border-b border-[#E2E8F0] flex items-center gap-3",children:[a.jsx("div",{className:"w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200/80 flex items-center justify-center shadow-xs",children:a.jsx(Dl,{className:"w-5 h-5 text-indigo-600 transform -rotate-45"})}),a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center gap-1.5",children:[a.jsx("span",{className:"text-sm font-extrabold text-[#172033] tracking-tight font-sans",children:"Sentinel"}),a.jsx("span",{className:"text-sm font-extrabold text-indigo-600 tracking-tight font-sans",children:"Graph"})]}),a.jsx("p",{className:"text-[10px] text-[#667085] font-mono tracking-wider uppercase font-medium",children:"Supply Chain Intelligence"})]})]}),a.jsxs("nav",{className:"flex-1 p-3 space-y-1 overflow-y-auto",children:[a.jsx("div",{className:"text-[10px] font-bold text-[#94A3B8] px-3 py-1.5 uppercase tracking-wider font-mono",children:"Navigation Modules"}),h.map(_=>{const v=_.icon,E=e===_.id;return a.jsxs("button",{onClick:()=>g(_.id),className:`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-all ${E?"bg-indigo-50/80 text-indigo-700 font-semibold shadow-xs border border-indigo-200/60":"text-[#475569] hover:text-[#172033] hover:bg-[#F8FAFC]"}`,children:[a.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[a.jsx("div",{className:`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${E?"bg-indigo-600 text-white shadow-xs":"bg-[#F1F5F9] text-[#64748B]"}`,children:a.jsx(v,{className:"w-3.5 h-3.5"})}),a.jsxs("div",{className:"truncate",children:[a.jsxs("div",{className:"text-xs tracking-tight flex items-center gap-1.5",children:[a.jsx("span",{children:_.label}),_.id==="vulnerabilities"&&a.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-red-500 ring-2 ring-red-100"})]}),a.jsx("div",{className:"text-[10px] text-[#94A3B8] truncate",children:_.subtitle})]})]}),E&&a.jsx(Os,{className:"w-3.5 h-3.5 text-indigo-600 shrink-0"})]},_.id)})]}),a.jsxs("div",{className:"p-3.5 border-t border-[#E2E8F0] bg-[#F8FAFC]",children:[a.jsxs("div",{className:"flex items-center justify-between mb-1.5",children:[a.jsxs("span",{className:"text-[10px] font-mono font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1.5",children:[a.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-emerald-500 ring-2 ring-emerald-100"}),"Verified Baseline"]}),a.jsx("span",{className:"text-[9px] font-mono text-[#94A3B8] font-semibold",children:"SHA-256"})]}),a.jsxs("div",{className:"text-[10px] font-mono text-[#475569] space-y-0.5 bg-white p-2.5 rounded-lg border border-[#E2E8F0] shadow-2xs",children:[a.jsxs("div",{className:"flex justify-between",children:[a.jsx("span",{children:"Commit:"})," ",a.jsx("span",{className:"text-[#172033] font-semibold",children:"2c045c9"})]}),a.jsxs("div",{className:"flex justify-between",children:[a.jsx("span",{children:"Cohort:"})," ",a.jsx("span",{className:"text-[#172033]",children:"1,000 pkgs"})]}),a.jsxs("div",{className:"flex justify-between",children:[a.jsx("span",{children:"Artifacts:"})," ",a.jsx("span",{className:"text-indigo-600 font-semibold",children:"36 verified"})]})]})]})]}),a.jsxs("div",{className:"flex-1 flex flex-col min-w-0 lg:ml-64",children:[a.jsxs("header",{className:"sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] px-4 sm:px-6 lg:px-8 py-3.5 shadow-2xs",children:[a.jsxs("div",{className:"w-full flex items-center justify-between gap-4",children:[a.jsxs("div",{className:"flex items-center gap-3",children:[a.jsx("button",{onClick:()=>u(!d),className:"lg:hidden p-2 rounded-lg bg-white border border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC] shadow-2xs","aria-label":"Toggle navigation menu",children:d?a.jsx(px,{className:"w-4 h-4"}):a.jsx($0,{className:"w-4 h-4"})}),a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center gap-1.5 text-xs text-[#667085]",children:[a.jsx("span",{className:"font-semibold text-[#172033]",children:"SentinelGraph"}),a.jsx("span",{className:"text-[#CBD5E1]",children:"/"}),a.jsxs("span",{className:"text-indigo-600 font-medium font-mono text-[11px]",children:[y.num," ",y.label]})]}),a.jsx("h1",{className:"text-sm font-bold text-[#172033] tracking-tight",children:y.subtitle})]})]}),a.jsxs("div",{className:"flex items-center gap-2.5",children:[a.jsxs("span",{className:"hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0]",children:[a.jsx(rx,{className:"w-3.5 h-3.5 text-indigo-500"}),a.jsx("span",{children:"N=1,000 pkgs"})]}),a.jsxs("span",{className:"hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-emerald-50 text-emerald-700 border border-emerald-200",children:[a.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-emerald-500"}),"Graph: Active"]}),a.jsxs("span",{className:"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-indigo-50 text-indigo-700 border border-indigo-200",children:[a.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-indigo-600"}),"Live OSV"]})]})]}),d&&a.jsx("div",{className:"lg:hidden mt-3 pt-3 border-t border-[#E2E8F0] space-y-1",children:h.map(_=>{const v=_.icon,E=e===_.id;return a.jsxs("button",{onClick:()=>g(_.id),className:`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium ${E?"bg-indigo-50 text-indigo-700 border border-indigo-200":"text-[#475569] hover:bg-[#F8FAFC]"}`,children:[a.jsx(v,{className:"w-4 h-4 text-indigo-600"}),a.jsxs("span",{children:[_.num," // ",_.label]})]},_.id)})})]}),a.jsxs("main",{className:"flex-1 w-full min-w-0 px-4 sm:px-6 lg:px-8 2xl:px-10 py-6 space-y-6",children:[e==="overview"&&a.jsx(J0,{onSelectPackage:p,onNavigateTab:g}),e==="graph3d"&&a.jsx(lM,{initialPackage:r,onClearInitialPackage:()=>l(null)}),e==="vulnerabilities"&&a.jsx(cM,{onSelectPackage:p,onNavigateTab:g}),e==="simulation"&&a.jsx(dM,{onSelectPackage:p,onNavigateTab:g}),e==="project"&&a.jsx(fM,{onSelectPackage:p,onNavigateTab:g}),e==="optimization"&&a.jsx(hM,{onSelectPackage:p,onNavigateTab:g}),e==="about"&&a.jsx(pM,{onNavigateTab:g}),e==="ml"&&a.jsx(mM,{})]}),a.jsx("footer",{className:"mt-auto bg-white border-t border-[#E2E8F0] px-4 sm:px-6 lg:px-8 py-4 text-xs text-[#667085]",children:a.jsxs("div",{className:"w-full flex flex-col sm:flex-row items-center justify-between gap-3",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("span",{className:"text-[#172033] font-bold tracking-tight",children:"SentinelGraph"}),a.jsx("span",{className:"text-[#CBD5E1]",children:"•"}),a.jsx("span",{className:"text-[#64748B] font-mono text-[11px]",children:"Research Milestone 2c045c9"})]}),a.jsxs("div",{className:"flex items-center gap-3 text-[#64748B] text-[11px] font-mono",children:[a.jsx("span",{children:"N=1,000 Canonical npm Packages"}),a.jsx("span",{className:"text-[#CBD5E1]",children:"•"}),a.jsx("span",{className:"text-red-600 font-semibold",children:"6 Verified Positives"}),a.jsx("span",{className:"text-[#CBD5E1]",children:"•"}),a.jsx("span",{children:"NetworkX Memory Engine"})]})]})})]})]})};U0.createRoot(document.getElementById("root")).render(a.jsx(ex.StrictMode,{children:a.jsx(xM,{})}));

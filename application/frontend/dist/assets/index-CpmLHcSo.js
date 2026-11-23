(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function n(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function r(l){if(l.ep)return;l.ep=!0;const u=n(l);fetch(l.href,u)}})();function $m(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Su={exports:{}},La={},Mu={exports:{}},xt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dp;function _0(){if(Dp)return xt;Dp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.provider"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),_=Symbol.iterator;function v(k){return k===null||typeof k!="object"?null:(k=_&&k[_]||k["@@iterator"],typeof k=="function"?k:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,w={};function S(k,re,Ce){this.props=k,this.context=re,this.refs=w,this.updater=Ce||M}S.prototype.isReactComponent={},S.prototype.setState=function(k,re){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,re,"setState")},S.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function m(){}m.prototype=S.prototype;function I(k,re,Ce){this.props=k,this.context=re,this.refs=w,this.updater=Ce||M}var D=I.prototype=new m;D.constructor=I,b(D,S.prototype),D.isPureReactComponent=!0;var C=Array.isArray,Z=Object.prototype.hasOwnProperty,B={current:null},O={key:!0,ref:!0,__self:!0,__source:!0};function z(k,re,Ce){var K,me={},we=null,_e=null;if(re!=null)for(K in re.ref!==void 0&&(_e=re.ref),re.key!==void 0&&(we=""+re.key),re)Z.call(re,K)&&!O.hasOwnProperty(K)&&(me[K]=re[K]);var Pe=arguments.length-2;if(Pe===1)me.children=Ce;else if(1<Pe){for(var Ue=Array(Pe),Ke=0;Ke<Pe;Ke++)Ue[Ke]=arguments[Ke+2];me.children=Ue}if(k&&k.defaultProps)for(K in Pe=k.defaultProps,Pe)me[K]===void 0&&(me[K]=Pe[K]);return{$$typeof:s,type:k,key:we,ref:_e,props:me,_owner:B.current}}function R(k,re){return{$$typeof:s,type:k.type,key:re,ref:k.ref,props:k.props,_owner:k._owner}}function N(k){return typeof k=="object"&&k!==null&&k.$$typeof===s}function L(k){var re={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(Ce){return re[Ce]})}var ae=/\/+/g;function ee(k,re){return typeof k=="object"&&k!==null&&k.key!=null?L(""+k.key):re.toString(36)}function de(k,re,Ce,K,me){var we=typeof k;(we==="undefined"||we==="boolean")&&(k=null);var _e=!1;if(k===null)_e=!0;else switch(we){case"string":case"number":_e=!0;break;case"object":switch(k.$$typeof){case s:case e:_e=!0}}if(_e)return _e=k,me=me(_e),k=K===""?"."+ee(_e,0):K,C(me)?(Ce="",k!=null&&(Ce=k.replace(ae,"$&/")+"/"),de(me,re,Ce,"",function(Ke){return Ke})):me!=null&&(N(me)&&(me=R(me,Ce+(!me.key||_e&&_e.key===me.key?"":(""+me.key).replace(ae,"$&/")+"/")+k)),re.push(me)),1;if(_e=0,K=K===""?".":K+":",C(k))for(var Pe=0;Pe<k.length;Pe++){we=k[Pe];var Ue=K+ee(we,Pe);_e+=de(we,re,Ce,Ue,me)}else if(Ue=v(k),typeof Ue=="function")for(k=Ue.call(k),Pe=0;!(we=k.next()).done;)we=we.value,Ue=K+ee(we,Pe++),_e+=de(we,re,Ce,Ue,me);else if(we==="object")throw re=String(k),Error("Objects are not valid as a React child (found: "+(re==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":re)+"). If you meant to render a collection of children, use an array instead.");return _e}function he(k,re,Ce){if(k==null)return k;var K=[],me=0;return de(k,K,"","",function(we){return re.call(Ce,we,me++)}),K}function H(k){if(k._status===-1){var re=k._result;re=re(),re.then(function(Ce){(k._status===0||k._status===-1)&&(k._status=1,k._result=Ce)},function(Ce){(k._status===0||k._status===-1)&&(k._status=2,k._result=Ce)}),k._status===-1&&(k._status=0,k._result=re)}if(k._status===1)return k._result.default;throw k._result}var fe={current:null},U={transition:null},ue={ReactCurrentDispatcher:fe,ReactCurrentBatchConfig:U,ReactCurrentOwner:B};function le(){throw Error("act(...) is not supported in production builds of React.")}return xt.Children={map:he,forEach:function(k,re,Ce){he(k,function(){re.apply(this,arguments)},Ce)},count:function(k){var re=0;return he(k,function(){re++}),re},toArray:function(k){return he(k,function(re){return re})||[]},only:function(k){if(!N(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},xt.Component=S,xt.Fragment=n,xt.Profiler=l,xt.PureComponent=I,xt.StrictMode=r,xt.Suspense=p,xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ue,xt.act=le,xt.cloneElement=function(k,re,Ce){if(k==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+k+".");var K=b({},k.props),me=k.key,we=k.ref,_e=k._owner;if(re!=null){if(re.ref!==void 0&&(we=re.ref,_e=B.current),re.key!==void 0&&(me=""+re.key),k.type&&k.type.defaultProps)var Pe=k.type.defaultProps;for(Ue in re)Z.call(re,Ue)&&!O.hasOwnProperty(Ue)&&(K[Ue]=re[Ue]===void 0&&Pe!==void 0?Pe[Ue]:re[Ue])}var Ue=arguments.length-2;if(Ue===1)K.children=Ce;else if(1<Ue){Pe=Array(Ue);for(var Ke=0;Ke<Ue;Ke++)Pe[Ke]=arguments[Ke+2];K.children=Pe}return{$$typeof:s,type:k.type,key:me,ref:we,props:K,_owner:_e}},xt.createContext=function(k){return k={$$typeof:d,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},k.Provider={$$typeof:u,_context:k},k.Consumer=k},xt.createElement=z,xt.createFactory=function(k){var re=z.bind(null,k);return re.type=k,re},xt.createRef=function(){return{current:null}},xt.forwardRef=function(k){return{$$typeof:h,render:k}},xt.isValidElement=N,xt.lazy=function(k){return{$$typeof:y,_payload:{_status:-1,_result:k},_init:H}},xt.memo=function(k,re){return{$$typeof:g,type:k,compare:re===void 0?null:re}},xt.startTransition=function(k){var re=U.transition;U.transition={};try{k()}finally{U.transition=re}},xt.unstable_act=le,xt.useCallback=function(k,re){return fe.current.useCallback(k,re)},xt.useContext=function(k){return fe.current.useContext(k)},xt.useDebugValue=function(){},xt.useDeferredValue=function(k){return fe.current.useDeferredValue(k)},xt.useEffect=function(k,re){return fe.current.useEffect(k,re)},xt.useId=function(){return fe.current.useId()},xt.useImperativeHandle=function(k,re,Ce){return fe.current.useImperativeHandle(k,re,Ce)},xt.useInsertionEffect=function(k,re){return fe.current.useInsertionEffect(k,re)},xt.useLayoutEffect=function(k,re){return fe.current.useLayoutEffect(k,re)},xt.useMemo=function(k,re){return fe.current.useMemo(k,re)},xt.useReducer=function(k,re,Ce){return fe.current.useReducer(k,re,Ce)},xt.useRef=function(k){return fe.current.useRef(k)},xt.useState=function(k){return fe.current.useState(k)},xt.useSyncExternalStore=function(k,re,Ce){return fe.current.useSyncExternalStore(k,re,Ce)},xt.useTransition=function(){return fe.current.useTransition()},xt.version="18.3.1",xt}var Lp;function qd(){return Lp||(Lp=1,Mu.exports=_0()),Mu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ip;function y0(){if(Ip)return La;Ip=1;var s=qd(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,l=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,u={key:!0,ref:!0,__self:!0,__source:!0};function d(h,p,g){var y,_={},v=null,M=null;g!==void 0&&(v=""+g),p.key!==void 0&&(v=""+p.key),p.ref!==void 0&&(M=p.ref);for(y in p)r.call(p,y)&&!u.hasOwnProperty(y)&&(_[y]=p[y]);if(h&&h.defaultProps)for(y in p=h.defaultProps,p)_[y]===void 0&&(_[y]=p[y]);return{$$typeof:e,type:h,key:v,ref:M,props:_,_owner:l.current}}return La.Fragment=n,La.jsx=d,La.jsxs=d,La}var Up;function S0(){return Up||(Up=1,Su.exports=y0()),Su.exports}var o=S0(),De=qd();const Km=$m(De);var nl={},Eu={exports:{}},Pn={},wu={exports:{}},bu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fp;function M0(){return Fp||(Fp=1,(function(s){function e(U,ue){var le=U.length;U.push(ue);e:for(;0<le;){var k=le-1>>>1,re=U[k];if(0<l(re,ue))U[k]=ue,U[le]=re,le=k;else break e}}function n(U){return U.length===0?null:U[0]}function r(U){if(U.length===0)return null;var ue=U[0],le=U.pop();if(le!==ue){U[0]=le;e:for(var k=0,re=U.length,Ce=re>>>1;k<Ce;){var K=2*(k+1)-1,me=U[K],we=K+1,_e=U[we];if(0>l(me,le))we<re&&0>l(_e,me)?(U[k]=_e,U[we]=le,k=we):(U[k]=me,U[K]=le,k=K);else if(we<re&&0>l(_e,le))U[k]=_e,U[we]=le,k=we;else break e}}return ue}function l(U,ue){var le=U.sortIndex-ue.sortIndex;return le!==0?le:U.id-ue.id}if(typeof performance=="object"&&typeof performance.now=="function"){var u=performance;s.unstable_now=function(){return u.now()}}else{var d=Date,h=d.now();s.unstable_now=function(){return d.now()-h}}var p=[],g=[],y=1,_=null,v=3,M=!1,b=!1,w=!1,S=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function D(U){for(var ue=n(g);ue!==null;){if(ue.callback===null)r(g);else if(ue.startTime<=U)r(g),ue.sortIndex=ue.expirationTime,e(p,ue);else break;ue=n(g)}}function C(U){if(w=!1,D(U),!b)if(n(p)!==null)b=!0,H(Z);else{var ue=n(g);ue!==null&&fe(C,ue.startTime-U)}}function Z(U,ue){b=!1,w&&(w=!1,m(z),z=-1),M=!0;var le=v;try{for(D(ue),_=n(p);_!==null&&(!(_.expirationTime>ue)||U&&!L());){var k=_.callback;if(typeof k=="function"){_.callback=null,v=_.priorityLevel;var re=k(_.expirationTime<=ue);ue=s.unstable_now(),typeof re=="function"?_.callback=re:_===n(p)&&r(p),D(ue)}else r(p);_=n(p)}if(_!==null)var Ce=!0;else{var K=n(g);K!==null&&fe(C,K.startTime-ue),Ce=!1}return Ce}finally{_=null,v=le,M=!1}}var B=!1,O=null,z=-1,R=5,N=-1;function L(){return!(s.unstable_now()-N<R)}function ae(){if(O!==null){var U=s.unstable_now();N=U;var ue=!0;try{ue=O(!0,U)}finally{ue?ee():(B=!1,O=null)}}else B=!1}var ee;if(typeof I=="function")ee=function(){I(ae)};else if(typeof MessageChannel<"u"){var de=new MessageChannel,he=de.port2;de.port1.onmessage=ae,ee=function(){he.postMessage(null)}}else ee=function(){S(ae,0)};function H(U){O=U,B||(B=!0,ee())}function fe(U,ue){z=S(function(){U(s.unstable_now())},ue)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(U){U.callback=null},s.unstable_continueExecution=function(){b||M||(b=!0,H(Z))},s.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<U?Math.floor(1e3/U):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_getFirstCallbackNode=function(){return n(p)},s.unstable_next=function(U){switch(v){case 1:case 2:case 3:var ue=3;break;default:ue=v}var le=v;v=ue;try{return U()}finally{v=le}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(U,ue){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var le=v;v=U;try{return ue()}finally{v=le}},s.unstable_scheduleCallback=function(U,ue,le){var k=s.unstable_now();switch(typeof le=="object"&&le!==null?(le=le.delay,le=typeof le=="number"&&0<le?k+le:k):le=k,U){case 1:var re=-1;break;case 2:re=250;break;case 5:re=1073741823;break;case 4:re=1e4;break;default:re=5e3}return re=le+re,U={id:y++,callback:ue,priorityLevel:U,startTime:le,expirationTime:re,sortIndex:-1},le>k?(U.sortIndex=le,e(g,U),n(p)===null&&U===n(g)&&(w?(m(z),z=-1):w=!0,fe(C,le-k))):(U.sortIndex=re,e(p,U),b||M||(b=!0,H(Z))),U},s.unstable_shouldYield=L,s.unstable_wrapCallback=function(U){var ue=v;return function(){var le=v;v=ue;try{return U.apply(this,arguments)}finally{v=le}}}})(bu)),bu}var kp;function E0(){return kp||(kp=1,wu.exports=M0()),wu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Op;function w0(){if(Op)return Pn;Op=1;var s=qd(),e=E0();function n(t){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+t,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,l={};function u(t,i){d(t,i),d(t+"Capture",i)}function d(t,i){for(l[t]=i,t=0;t<i.length;t++)r.add(i[t])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,y={},_={};function v(t){return p.call(_,t)?!0:p.call(y,t)?!1:g.test(t)?_[t]=!0:(y[t]=!0,!1)}function M(t,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function b(t,i,a,c){if(i===null||typeof i>"u"||M(t,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(t,i,a,c,f,x,E){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=f,this.mustUseProperty=a,this.propertyName=t,this.type=i,this.sanitizeURL=x,this.removeEmptyString=E}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){S[t]=new w(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var i=t[0];S[i]=new w(i,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){S[t]=new w(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){S[t]=new w(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){S[t]=new w(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){S[t]=new w(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){S[t]=new w(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){S[t]=new w(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){S[t]=new w(t,5,!1,t.toLowerCase(),null,!1,!1)});var m=/[\-:]([a-z])/g;function I(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var i=t.replace(m,I);S[i]=new w(i,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var i=t.replace(m,I);S[i]=new w(i,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var i=t.replace(m,I);S[i]=new w(i,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){S[t]=new w(t,1,!1,t.toLowerCase(),null,!1,!1)}),S.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){S[t]=new w(t,1,!1,t.toLowerCase(),null,!0,!0)});function D(t,i,a,c){var f=S.hasOwnProperty(i)?S[i]:null;(f!==null?f.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(b(i,a,f,c)&&(a=null),c||f===null?v(i)&&(a===null?t.removeAttribute(i):t.setAttribute(i,""+a)):f.mustUseProperty?t[f.propertyName]=a===null?f.type===3?!1:"":a:(i=f.attributeName,c=f.attributeNamespace,a===null?t.removeAttribute(i):(f=f.type,a=f===3||f===4&&a===!0?"":""+a,c?t.setAttributeNS(c,i,a):t.setAttribute(i,a))))}var C=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Z=Symbol.for("react.element"),B=Symbol.for("react.portal"),O=Symbol.for("react.fragment"),z=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),N=Symbol.for("react.provider"),L=Symbol.for("react.context"),ae=Symbol.for("react.forward_ref"),ee=Symbol.for("react.suspense"),de=Symbol.for("react.suspense_list"),he=Symbol.for("react.memo"),H=Symbol.for("react.lazy"),fe=Symbol.for("react.offscreen"),U=Symbol.iterator;function ue(t){return t===null||typeof t!="object"?null:(t=U&&t[U]||t["@@iterator"],typeof t=="function"?t:null)}var le=Object.assign,k;function re(t){if(k===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);k=i&&i[1]||""}return`
`+k+t}var Ce=!1;function K(t,i){if(!t||Ce)return"";Ce=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ie){var c=ie}Reflect.construct(t,[],i)}else{try{i.call()}catch(ie){c=ie}t.call(i.prototype)}else{try{throw Error()}catch(ie){c=ie}t()}}catch(ie){if(ie&&c&&typeof ie.stack=="string"){for(var f=ie.stack.split(`
`),x=c.stack.split(`
`),E=f.length-1,F=x.length-1;1<=E&&0<=F&&f[E]!==x[F];)F--;for(;1<=E&&0<=F;E--,F--)if(f[E]!==x[F]){if(E!==1||F!==1)do if(E--,F--,0>F||f[E]!==x[F]){var j=`
`+f[E].replace(" at new "," at ");return t.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",t.displayName)),j}while(1<=E&&0<=F);break}}}finally{Ce=!1,Error.prepareStackTrace=a}return(t=t?t.displayName||t.name:"")?re(t):""}function me(t){switch(t.tag){case 5:return re(t.type);case 16:return re("Lazy");case 13:return re("Suspense");case 19:return re("SuspenseList");case 0:case 2:case 15:return t=K(t.type,!1),t;case 11:return t=K(t.type.render,!1),t;case 1:return t=K(t.type,!0),t;default:return""}}function we(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case O:return"Fragment";case B:return"Portal";case R:return"Profiler";case z:return"StrictMode";case ee:return"Suspense";case de:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case L:return(t.displayName||"Context")+".Consumer";case N:return(t._context.displayName||"Context")+".Provider";case ae:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case he:return i=t.displayName||null,i!==null?i:we(t.type)||"Memo";case H:i=t._payload,t=t._init;try{return we(t(i))}catch{}}return null}function _e(t){var i=t.type;switch(t.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=i.render,t=t.displayName||t.name||"",i.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return we(i);case 8:return i===z?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Pe(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ue(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ke(t){var i=Ue(t)?"checked":"value",a=Object.getOwnPropertyDescriptor(t.constructor.prototype,i),c=""+t[i];if(!t.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var f=a.get,x=a.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return f.call(this)},set:function(E){c=""+E,x.call(this,E)}}),Object.defineProperty(t,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(E){c=""+E},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function Rt(t){t._valueTracker||(t._valueTracker=Ke(t))}function mt(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return t&&(c=Ue(t)?t.checked?"true":"false":t.value),t=c,t!==a?(i.setValue(t),!0):!1}function Pt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function W(t,i){var a=i.checked;return le({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??t._wrapperState.initialChecked})}function $t(t,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=Pe(i.value!=null?i.value:a),t._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function ft(t,i){i=i.checked,i!=null&&D(t,"checked",i,!1)}function ct(t,i){ft(t,i);var a=Pe(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&t.value===""||t.value!=a)&&(t.value=""+a):t.value!==""+a&&(t.value=""+a);else if(c==="submit"||c==="reset"){t.removeAttribute("value");return}i.hasOwnProperty("value")?At(t,i.type,a):i.hasOwnProperty("defaultValue")&&At(t,i.type,Pe(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(t.defaultChecked=!!i.defaultChecked)}function Ze(t,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+t._wrapperState.initialValue,a||i===t.value||(t.value=i),t.defaultValue=i}a=t.name,a!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,a!==""&&(t.name=a)}function At(t,i,a){(i!=="number"||Pt(t.ownerDocument)!==t)&&(a==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+a&&(t.defaultValue=""+a))}var Ye=Array.isArray;function P(t,i,a,c){if(t=t.options,i){i={};for(var f=0;f<a.length;f++)i["$"+a[f]]=!0;for(a=0;a<t.length;a++)f=i.hasOwnProperty("$"+t[a].value),t[a].selected!==f&&(t[a].selected=f),f&&c&&(t[a].defaultSelected=!0)}else{for(a=""+Pe(a),i=null,f=0;f<t.length;f++){if(t[f].value===a){t[f].selected=!0,c&&(t[f].defaultSelected=!0);return}i!==null||t[f].disabled||(i=t[f])}i!==null&&(i.selected=!0)}}function T(t,i){if(i.dangerouslySetInnerHTML!=null)throw Error(n(91));return le({},i,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function J(t,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(n(92));if(Ye(a)){if(1<a.length)throw Error(n(93));a=a[0]}i=a}i==null&&(i=""),a=i}t._wrapperState={initialValue:Pe(a)}}function xe(t,i){var a=Pe(i.value),c=Pe(i.defaultValue);a!=null&&(a=""+a,a!==t.value&&(t.value=a),i.defaultValue==null&&t.defaultValue!==a&&(t.defaultValue=a)),c!=null&&(t.defaultValue=""+c)}function ve(t){var i=t.textContent;i===t._wrapperState.initialValue&&i!==""&&i!==null&&(t.value=i)}function pe(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ze(t,i){return t==null||t==="http://www.w3.org/1999/xhtml"?pe(i):t==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Re,Ie=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,f){MSApp.execUnsafeLocalFunction(function(){return t(i,a,c,f)})}:t})(function(t,i){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=i;else{for(Re=Re||document.createElement("div"),Re.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Re.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;i.firstChild;)t.appendChild(i.firstChild)}});function at(t,i){if(i){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=i;return}}t.textContent=i}var Ee={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ke=["Webkit","ms","Moz","O"];Object.keys(Ee).forEach(function(t){ke.forEach(function(i){i=i+t.charAt(0).toUpperCase()+t.substring(1),Ee[i]=Ee[t]})});function Qe(t,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Ee.hasOwnProperty(t)&&Ee[t]?(""+i).trim():i+"px"}function tt(t,i){t=t.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,f=Qe(a,i[a],c);a==="float"&&(a="cssFloat"),c?t.setProperty(a,f):t[a]=f}}var Oe=le({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ut(t,i){if(i){if(Oe[t]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(n(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(n(61))}if(i.style!=null&&typeof i.style!="object")throw Error(n(62))}}function nt(t,i){if(t.indexOf("-")===-1)return typeof i.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var St=null;function G(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ce=null,Y=null,ne=null;function ge(t){if(t=va(t)){if(typeof ce!="function")throw Error(n(280));var i=t.stateNode;i&&(i=go(i),ce(t.stateNode,t.type,i))}}function Te(t){Y?ne?ne.push(t):ne=[t]:Y=t}function Ge(){if(Y){var t=Y,i=ne;if(ne=Y=null,ge(t),i)for(t=0;t<i.length;t++)ge(i[t])}}function lt(t,i){return t(i)}function Mt(){}var it=!1;function Ot(t,i,a){if(it)return t(i,a);it=!0;try{return lt(t,i,a)}finally{it=!1,(Y!==null||ne!==null)&&(Mt(),Ge())}}function Ht(t,i){var a=t.stateNode;if(a===null)return null;var c=go(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(t=t.type,c=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!c;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(n(231,i,typeof a));return a}var Fn=!1;if(h)try{var ni={};Object.defineProperty(ni,"passive",{get:function(){Fn=!0}}),window.addEventListener("test",ni,ni),window.removeEventListener("test",ni,ni)}catch{Fn=!1}function Hn(t,i,a,c,f,x,E,F,j){var ie=Array.prototype.slice.call(arguments,3);try{i.apply(a,ie)}catch(Se){this.onError(Se)}}var Gn=!1,Ar=null,Nr=!1,$i=null,Ka={onError:function(t){Gn=!0,Ar=t}};function ts(t,i,a,c,f,x,E,F,j){Gn=!1,Ar=null,Hn.apply(Ka,arguments)}function Za(t,i,a,c,f,x,E,F,j){if(ts.apply(this,arguments),Gn){if(Gn){var ie=Ar;Gn=!1,Ar=null}else throw Error(n(198));Nr||(Nr=!0,$i=ie)}}function _i(t){var i=t,a=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(a=i.return),t=i.return;while(t)}return i.tag===3?a:null}function Qa(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function Ja(t){if(_i(t)!==t)throw Error(n(188))}function Hl(t){var i=t.alternate;if(!i){if(i=_i(t),i===null)throw Error(n(188));return i!==t?null:t}for(var a=t,c=i;;){var f=a.return;if(f===null)break;var x=f.alternate;if(x===null){if(c=f.return,c!==null){a=c;continue}break}if(f.child===x.child){for(x=f.child;x;){if(x===a)return Ja(f),t;if(x===c)return Ja(f),i;x=x.sibling}throw Error(n(188))}if(a.return!==c.return)a=f,c=x;else{for(var E=!1,F=f.child;F;){if(F===a){E=!0,a=f,c=x;break}if(F===c){E=!0,c=f,a=x;break}F=F.sibling}if(!E){for(F=x.child;F;){if(F===a){E=!0,a=x,c=f;break}if(F===c){E=!0,c=x,a=f;break}F=F.sibling}if(!E)throw Error(n(189))}}if(a.alternate!==c)throw Error(n(190))}if(a.tag!==3)throw Error(n(188));return a.stateNode.current===a?t:i}function A(t){return t=Hl(t),t!==null?X(t):null}function X(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var i=X(t);if(i!==null)return i;t=t.sibling}return null}var se=e.unstable_scheduleCallback,oe=e.unstable_cancelCallback,q=e.unstable_shouldYield,Ne=e.unstable_requestPaint,be=e.unstable_now,We=e.unstable_getCurrentPriorityLevel,Ve=e.unstable_ImmediatePriority,rt=e.unstable_UserBlockingPriority,ot=e.unstable_NormalPriority,Xe=e.unstable_LowPriority,_t=e.unstable_IdlePriority,Nt=null,vt=null;function fn(t){if(vt&&typeof vt.onCommitFiberRoot=="function")try{vt.onCommitFiberRoot(Nt,t,void 0,(t.current.flags&128)===128)}catch{}}var dt=Math.clz32?Math.clz32:bt,$e=Math.log,ii=Math.LN2;function bt(t){return t>>>=0,t===0?32:31-($e(t)/ii|0)|0}var hn=64,ri=4194304;function Kt(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function yi(t,i){var a=t.pendingLanes;if(a===0)return 0;var c=0,f=t.suspendedLanes,x=t.pingedLanes,E=a&268435455;if(E!==0){var F=E&~f;F!==0?c=Kt(F):(x&=E,x!==0&&(c=Kt(x)))}else E=a&~f,E!==0?c=Kt(E):x!==0&&(c=Kt(x));if(c===0)return 0;if(i!==0&&i!==c&&(i&f)===0&&(f=c&-c,x=i&-i,f>=x||f===16&&(x&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=t.entangledLanes,i!==0)for(t=t.entanglements,i&=c;0<i;)a=31-dt(i),f=1<<a,c|=t[a],i&=~f;return c}function It(t,i){switch(t){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Wn(t,i){for(var a=t.suspendedLanes,c=t.pingedLanes,f=t.expirationTimes,x=t.pendingLanes;0<x;){var E=31-dt(x),F=1<<E,j=f[E];j===-1?((F&a)===0||(F&c)!==0)&&(f[E]=It(F,i)):j<=i&&(t.expiredLanes|=F),x&=~F}}function Ci(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function yn(){var t=hn;return hn<<=1,(hn&4194240)===0&&(hn=64),t}function Xn(t){for(var i=[],a=0;31>a;a++)i.push(t);return i}function bn(t,i,a){t.pendingLanes|=i,i!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,i=31-dt(i),t[i]=a}function eo(t,i){var a=t.pendingLanes&~i;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=i,t.mutableReadLanes&=i,t.entangledLanes&=i,i=t.entanglements;var c=t.eventTimes;for(t=t.expirationTimes;0<a;){var f=31-dt(a),x=1<<f;i[f]=0,c[f]=-1,t[f]=-1,a&=~x}}function Gl(t,i){var a=t.entangledLanes|=i;for(t=t.entanglements;a;){var c=31-dt(a),f=1<<c;f&i|t[c]&i&&(t[c]|=i),a&=~f}}var Dt=0;function uf(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var df,Wl,ff,hf,pf,Xl=!1,to=[],Ki=null,Zi=null,Qi=null,na=new Map,ia=new Map,Ji=[],zx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function mf(t,i){switch(t){case"focusin":case"focusout":Ki=null;break;case"dragenter":case"dragleave":Zi=null;break;case"mouseover":case"mouseout":Qi=null;break;case"pointerover":case"pointerout":na.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ia.delete(i.pointerId)}}function ra(t,i,a,c,f,x){return t===null||t.nativeEvent!==x?(t={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:x,targetContainers:[f]},i!==null&&(i=va(i),i!==null&&Wl(i)),t):(t.eventSystemFlags|=c,i=t.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),t)}function Vx(t,i,a,c,f){switch(i){case"focusin":return Ki=ra(Ki,t,i,a,c,f),!0;case"dragenter":return Zi=ra(Zi,t,i,a,c,f),!0;case"mouseover":return Qi=ra(Qi,t,i,a,c,f),!0;case"pointerover":var x=f.pointerId;return na.set(x,ra(na.get(x)||null,t,i,a,c,f)),!0;case"gotpointercapture":return x=f.pointerId,ia.set(x,ra(ia.get(x)||null,t,i,a,c,f)),!0}return!1}function xf(t){var i=Cr(t.target);if(i!==null){var a=_i(i);if(a!==null){if(i=a.tag,i===13){if(i=Qa(a),i!==null){t.blockedOn=i,pf(t.priority,function(){ff(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function no(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var a=Yl(t.domEventName,t.eventSystemFlags,i[0],t.nativeEvent);if(a===null){a=t.nativeEvent;var c=new a.constructor(a.type,a);St=c,a.target.dispatchEvent(c),St=null}else return i=va(a),i!==null&&Wl(i),t.blockedOn=a,!1;i.shift()}return!0}function gf(t,i,a){no(t)&&a.delete(i)}function Hx(){Xl=!1,Ki!==null&&no(Ki)&&(Ki=null),Zi!==null&&no(Zi)&&(Zi=null),Qi!==null&&no(Qi)&&(Qi=null),na.forEach(gf),ia.forEach(gf)}function sa(t,i){t.blockedOn===i&&(t.blockedOn=null,Xl||(Xl=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Hx)))}function aa(t){function i(f){return sa(f,t)}if(0<to.length){sa(to[0],t);for(var a=1;a<to.length;a++){var c=to[a];c.blockedOn===t&&(c.blockedOn=null)}}for(Ki!==null&&sa(Ki,t),Zi!==null&&sa(Zi,t),Qi!==null&&sa(Qi,t),na.forEach(i),ia.forEach(i),a=0;a<Ji.length;a++)c=Ji[a],c.blockedOn===t&&(c.blockedOn=null);for(;0<Ji.length&&(a=Ji[0],a.blockedOn===null);)xf(a),a.blockedOn===null&&Ji.shift()}var ns=C.ReactCurrentBatchConfig,io=!0;function Gx(t,i,a,c){var f=Dt,x=ns.transition;ns.transition=null;try{Dt=1,ql(t,i,a,c)}finally{Dt=f,ns.transition=x}}function Wx(t,i,a,c){var f=Dt,x=ns.transition;ns.transition=null;try{Dt=4,ql(t,i,a,c)}finally{Dt=f,ns.transition=x}}function ql(t,i,a,c){if(io){var f=Yl(t,i,a,c);if(f===null)dc(t,i,c,ro,a),mf(t,c);else if(Vx(f,t,i,a,c))c.stopPropagation();else if(mf(t,c),i&4&&-1<zx.indexOf(t)){for(;f!==null;){var x=va(f);if(x!==null&&df(x),x=Yl(t,i,a,c),x===null&&dc(t,i,c,ro,a),x===f)break;f=x}f!==null&&c.stopPropagation()}else dc(t,i,c,null,a)}}var ro=null;function Yl(t,i,a,c){if(ro=null,t=G(c),t=Cr(t),t!==null)if(i=_i(t),i===null)t=null;else if(a=i.tag,a===13){if(t=Qa(i),t!==null)return t;t=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null);return ro=t,null}function vf(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(We()){case Ve:return 1;case rt:return 4;case ot:case Xe:return 16;case _t:return 536870912;default:return 16}default:return 16}}var er=null,$l=null,so=null;function _f(){if(so)return so;var t,i=$l,a=i.length,c,f="value"in er?er.value:er.textContent,x=f.length;for(t=0;t<a&&i[t]===f[t];t++);var E=a-t;for(c=1;c<=E&&i[a-c]===f[x-c];c++);return so=f.slice(t,1<c?1-c:void 0)}function ao(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function oo(){return!0}function yf(){return!1}function kn(t){function i(a,c,f,x,E){this._reactName=a,this._targetInst=f,this.type=c,this.nativeEvent=x,this.target=E,this.currentTarget=null;for(var F in t)t.hasOwnProperty(F)&&(a=t[F],this[F]=a?a(x):x[F]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?oo:yf,this.isPropagationStopped=yf,this}return le(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=oo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=oo)},persist:function(){},isPersistent:oo}),i}var is={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Kl=kn(is),oa=le({},is,{view:0,detail:0}),Xx=kn(oa),Zl,Ql,la,lo=le({},oa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ec,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==la&&(la&&t.type==="mousemove"?(Zl=t.screenX-la.screenX,Ql=t.screenY-la.screenY):Ql=Zl=0,la=t),Zl)},movementY:function(t){return"movementY"in t?t.movementY:Ql}}),Sf=kn(lo),qx=le({},lo,{dataTransfer:0}),Yx=kn(qx),$x=le({},oa,{relatedTarget:0}),Jl=kn($x),Kx=le({},is,{animationName:0,elapsedTime:0,pseudoElement:0}),Zx=kn(Kx),Qx=le({},is,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Jx=kn(Qx),eg=le({},is,{data:0}),Mf=kn(eg),tg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ng={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ig={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function rg(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=ig[t])?!!i[t]:!1}function ec(){return rg}var sg=le({},oa,{key:function(t){if(t.key){var i=tg[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=ao(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ng[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ec,charCode:function(t){return t.type==="keypress"?ao(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ao(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ag=kn(sg),og=le({},lo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ef=kn(og),lg=le({},oa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ec}),cg=kn(lg),ug=le({},is,{propertyName:0,elapsedTime:0,pseudoElement:0}),dg=kn(ug),fg=le({},lo,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),hg=kn(fg),pg=[9,13,27,32],tc=h&&"CompositionEvent"in window,ca=null;h&&"documentMode"in document&&(ca=document.documentMode);var mg=h&&"TextEvent"in window&&!ca,wf=h&&(!tc||ca&&8<ca&&11>=ca),bf=" ",Tf=!1;function Af(t,i){switch(t){case"keyup":return pg.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Nf(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var rs=!1;function xg(t,i){switch(t){case"compositionend":return Nf(i);case"keypress":return i.which!==32?null:(Tf=!0,bf);case"textInput":return t=i.data,t===bf&&Tf?null:t;default:return null}}function gg(t,i){if(rs)return t==="compositionend"||!tc&&Af(t,i)?(t=_f(),so=$l=er=null,rs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return wf&&i.locale!=="ko"?null:i.data;default:return null}}var vg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cf(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!vg[t.type]:i==="textarea"}function Rf(t,i,a,c){Te(c),i=po(i,"onChange"),0<i.length&&(a=new Kl("onChange","change",null,a,c),t.push({event:a,listeners:i}))}var ua=null,da=null;function _g(t){Yf(t,0)}function co(t){var i=cs(t);if(mt(i))return t}function yg(t,i){if(t==="change")return i}var Pf=!1;if(h){var nc;if(h){var ic="oninput"in document;if(!ic){var Df=document.createElement("div");Df.setAttribute("oninput","return;"),ic=typeof Df.oninput=="function"}nc=ic}else nc=!1;Pf=nc&&(!document.documentMode||9<document.documentMode)}function Lf(){ua&&(ua.detachEvent("onpropertychange",If),da=ua=null)}function If(t){if(t.propertyName==="value"&&co(da)){var i=[];Rf(i,da,t,G(t)),Ot(_g,i)}}function Sg(t,i,a){t==="focusin"?(Lf(),ua=i,da=a,ua.attachEvent("onpropertychange",If)):t==="focusout"&&Lf()}function Mg(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return co(da)}function Eg(t,i){if(t==="click")return co(i)}function wg(t,i){if(t==="input"||t==="change")return co(i)}function bg(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var si=typeof Object.is=="function"?Object.is:bg;function fa(t,i){if(si(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var a=Object.keys(t),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var f=a[c];if(!p.call(i,f)||!si(t[f],i[f]))return!1}return!0}function Uf(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Ff(t,i){var a=Uf(t);t=0;for(var c;a;){if(a.nodeType===3){if(c=t+a.textContent.length,t<=i&&c>=i)return{node:a,offset:i-t};t=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Uf(a)}}function kf(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?kf(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function Of(){for(var t=window,i=Pt();i instanceof t.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)t=i.contentWindow;else break;i=Pt(t.document)}return i}function rc(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}function Tg(t){var i=Of(),a=t.focusedElem,c=t.selectionRange;if(i!==a&&a&&a.ownerDocument&&kf(a.ownerDocument.documentElement,a)){if(c!==null&&rc(a)){if(i=c.start,t=c.end,t===void 0&&(t=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(t,a.value.length);else if(t=(i=a.ownerDocument||document)&&i.defaultView||window,t.getSelection){t=t.getSelection();var f=a.textContent.length,x=Math.min(c.start,f);c=c.end===void 0?x:Math.min(c.end,f),!t.extend&&x>c&&(f=c,c=x,x=f),f=Ff(a,x);var E=Ff(a,c);f&&E&&(t.rangeCount!==1||t.anchorNode!==f.node||t.anchorOffset!==f.offset||t.focusNode!==E.node||t.focusOffset!==E.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),t.removeAllRanges(),x>c?(t.addRange(i),t.extend(E.node,E.offset)):(i.setEnd(E.node,E.offset),t.addRange(i)))}}for(i=[],t=a;t=t.parentNode;)t.nodeType===1&&i.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)t=i[a],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Ag=h&&"documentMode"in document&&11>=document.documentMode,ss=null,sc=null,ha=null,ac=!1;function jf(t,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;ac||ss==null||ss!==Pt(c)||(c=ss,"selectionStart"in c&&rc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),ha&&fa(ha,c)||(ha=c,c=po(sc,"onSelect"),0<c.length&&(i=new Kl("onSelect","select",null,i,a),t.push({event:i,listeners:c}),i.target=ss)))}function uo(t,i){var a={};return a[t.toLowerCase()]=i.toLowerCase(),a["Webkit"+t]="webkit"+i,a["Moz"+t]="moz"+i,a}var as={animationend:uo("Animation","AnimationEnd"),animationiteration:uo("Animation","AnimationIteration"),animationstart:uo("Animation","AnimationStart"),transitionend:uo("Transition","TransitionEnd")},oc={},Bf={};h&&(Bf=document.createElement("div").style,"AnimationEvent"in window||(delete as.animationend.animation,delete as.animationiteration.animation,delete as.animationstart.animation),"TransitionEvent"in window||delete as.transitionend.transition);function fo(t){if(oc[t])return oc[t];if(!as[t])return t;var i=as[t],a;for(a in i)if(i.hasOwnProperty(a)&&a in Bf)return oc[t]=i[a];return t}var zf=fo("animationend"),Vf=fo("animationiteration"),Hf=fo("animationstart"),Gf=fo("transitionend"),Wf=new Map,Xf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function tr(t,i){Wf.set(t,i),u(i,[t])}for(var lc=0;lc<Xf.length;lc++){var cc=Xf[lc],Ng=cc.toLowerCase(),Cg=cc[0].toUpperCase()+cc.slice(1);tr(Ng,"on"+Cg)}tr(zf,"onAnimationEnd"),tr(Vf,"onAnimationIteration"),tr(Hf,"onAnimationStart"),tr("dblclick","onDoubleClick"),tr("focusin","onFocus"),tr("focusout","onBlur"),tr(Gf,"onTransitionEnd"),d("onMouseEnter",["mouseout","mouseover"]),d("onMouseLeave",["mouseout","mouseover"]),d("onPointerEnter",["pointerout","pointerover"]),d("onPointerLeave",["pointerout","pointerover"]),u("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),u("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),u("onBeforeInput",["compositionend","keypress","textInput","paste"]),u("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),u("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),u("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var pa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Rg=new Set("cancel close invalid load scroll toggle".split(" ").concat(pa));function qf(t,i,a){var c=t.type||"unknown-event";t.currentTarget=a,Za(c,i,void 0,t),t.currentTarget=null}function Yf(t,i){i=(i&4)!==0;for(var a=0;a<t.length;a++){var c=t[a],f=c.event;c=c.listeners;e:{var x=void 0;if(i)for(var E=c.length-1;0<=E;E--){var F=c[E],j=F.instance,ie=F.currentTarget;if(F=F.listener,j!==x&&f.isPropagationStopped())break e;qf(f,F,ie),x=j}else for(E=0;E<c.length;E++){if(F=c[E],j=F.instance,ie=F.currentTarget,F=F.listener,j!==x&&f.isPropagationStopped())break e;qf(f,F,ie),x=j}}}if(Nr)throw t=$i,Nr=!1,$i=null,t}function Ft(t,i){var a=i[gc];a===void 0&&(a=i[gc]=new Set);var c=t+"__bubble";a.has(c)||($f(i,t,2,!1),a.add(c))}function uc(t,i,a){var c=0;i&&(c|=4),$f(a,t,c,i)}var ho="_reactListening"+Math.random().toString(36).slice(2);function ma(t){if(!t[ho]){t[ho]=!0,r.forEach(function(a){a!=="selectionchange"&&(Rg.has(a)||uc(a,!1,t),uc(a,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[ho]||(i[ho]=!0,uc("selectionchange",!1,i))}}function $f(t,i,a,c){switch(vf(i)){case 1:var f=Gx;break;case 4:f=Wx;break;default:f=ql}a=f.bind(null,i,a,t),f=void 0,!Fn||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),c?f!==void 0?t.addEventListener(i,a,{capture:!0,passive:f}):t.addEventListener(i,a,!0):f!==void 0?t.addEventListener(i,a,{passive:f}):t.addEventListener(i,a,!1)}function dc(t,i,a,c,f){var x=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var E=c.tag;if(E===3||E===4){var F=c.stateNode.containerInfo;if(F===f||F.nodeType===8&&F.parentNode===f)break;if(E===4)for(E=c.return;E!==null;){var j=E.tag;if((j===3||j===4)&&(j=E.stateNode.containerInfo,j===f||j.nodeType===8&&j.parentNode===f))return;E=E.return}for(;F!==null;){if(E=Cr(F),E===null)return;if(j=E.tag,j===5||j===6){c=x=E;continue e}F=F.parentNode}}c=c.return}Ot(function(){var ie=x,Se=G(a),Me=[];e:{var ye=Wf.get(t);if(ye!==void 0){var Fe=Kl,Be=t;switch(t){case"keypress":if(ao(a)===0)break e;case"keydown":case"keyup":Fe=ag;break;case"focusin":Be="focus",Fe=Jl;break;case"focusout":Be="blur",Fe=Jl;break;case"beforeblur":case"afterblur":Fe=Jl;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Fe=Sf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Fe=Yx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Fe=cg;break;case zf:case Vf:case Hf:Fe=Zx;break;case Gf:Fe=dg;break;case"scroll":Fe=Xx;break;case"wheel":Fe=hg;break;case"copy":case"cut":case"paste":Fe=Jx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Fe=Ef}var He=(i&4)!==0,Xt=!He&&t==="scroll",$=He?ye!==null?ye+"Capture":null:ye;He=[];for(var V=ie,Q;V!==null;){Q=V;var Ae=Q.stateNode;if(Q.tag===5&&Ae!==null&&(Q=Ae,$!==null&&(Ae=Ht(V,$),Ae!=null&&He.push(xa(V,Ae,Q)))),Xt)break;V=V.return}0<He.length&&(ye=new Fe(ye,Be,null,a,Se),Me.push({event:ye,listeners:He}))}}if((i&7)===0){e:{if(ye=t==="mouseover"||t==="pointerover",Fe=t==="mouseout"||t==="pointerout",ye&&a!==St&&(Be=a.relatedTarget||a.fromElement)&&(Cr(Be)||Be[Ri]))break e;if((Fe||ye)&&(ye=Se.window===Se?Se:(ye=Se.ownerDocument)?ye.defaultView||ye.parentWindow:window,Fe?(Be=a.relatedTarget||a.toElement,Fe=ie,Be=Be?Cr(Be):null,Be!==null&&(Xt=_i(Be),Be!==Xt||Be.tag!==5&&Be.tag!==6)&&(Be=null)):(Fe=null,Be=ie),Fe!==Be)){if(He=Sf,Ae="onMouseLeave",$="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(He=Ef,Ae="onPointerLeave",$="onPointerEnter",V="pointer"),Xt=Fe==null?ye:cs(Fe),Q=Be==null?ye:cs(Be),ye=new He(Ae,V+"leave",Fe,a,Se),ye.target=Xt,ye.relatedTarget=Q,Ae=null,Cr(Se)===ie&&(He=new He($,V+"enter",Be,a,Se),He.target=Q,He.relatedTarget=Xt,Ae=He),Xt=Ae,Fe&&Be)t:{for(He=Fe,$=Be,V=0,Q=He;Q;Q=os(Q))V++;for(Q=0,Ae=$;Ae;Ae=os(Ae))Q++;for(;0<V-Q;)He=os(He),V--;for(;0<Q-V;)$=os($),Q--;for(;V--;){if(He===$||$!==null&&He===$.alternate)break t;He=os(He),$=os($)}He=null}else He=null;Fe!==null&&Kf(Me,ye,Fe,He,!1),Be!==null&&Xt!==null&&Kf(Me,Xt,Be,He,!0)}}e:{if(ye=ie?cs(ie):window,Fe=ye.nodeName&&ye.nodeName.toLowerCase(),Fe==="select"||Fe==="input"&&ye.type==="file")var qe=yg;else if(Cf(ye))if(Pf)qe=wg;else{qe=Mg;var Je=Sg}else(Fe=ye.nodeName)&&Fe.toLowerCase()==="input"&&(ye.type==="checkbox"||ye.type==="radio")&&(qe=Eg);if(qe&&(qe=qe(t,ie))){Rf(Me,qe,a,Se);break e}Je&&Je(t,ye,ie),t==="focusout"&&(Je=ye._wrapperState)&&Je.controlled&&ye.type==="number"&&At(ye,"number",ye.value)}switch(Je=ie?cs(ie):window,t){case"focusin":(Cf(Je)||Je.contentEditable==="true")&&(ss=Je,sc=ie,ha=null);break;case"focusout":ha=sc=ss=null;break;case"mousedown":ac=!0;break;case"contextmenu":case"mouseup":case"dragend":ac=!1,jf(Me,a,Se);break;case"selectionchange":if(Ag)break;case"keydown":case"keyup":jf(Me,a,Se)}var et;if(tc)e:{switch(t){case"compositionstart":var st="onCompositionStart";break e;case"compositionend":st="onCompositionEnd";break e;case"compositionupdate":st="onCompositionUpdate";break e}st=void 0}else rs?Af(t,a)&&(st="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(st="onCompositionStart");st&&(wf&&a.locale!=="ko"&&(rs||st!=="onCompositionStart"?st==="onCompositionEnd"&&rs&&(et=_f()):(er=Se,$l="value"in er?er.value:er.textContent,rs=!0)),Je=po(ie,st),0<Je.length&&(st=new Mf(st,t,null,a,Se),Me.push({event:st,listeners:Je}),et?st.data=et:(et=Nf(a),et!==null&&(st.data=et)))),(et=mg?xg(t,a):gg(t,a))&&(ie=po(ie,"onBeforeInput"),0<ie.length&&(Se=new Mf("onBeforeInput","beforeinput",null,a,Se),Me.push({event:Se,listeners:ie}),Se.data=et))}Yf(Me,i)})}function xa(t,i,a){return{instance:t,listener:i,currentTarget:a}}function po(t,i){for(var a=i+"Capture",c=[];t!==null;){var f=t,x=f.stateNode;f.tag===5&&x!==null&&(f=x,x=Ht(t,a),x!=null&&c.unshift(xa(t,x,f)),x=Ht(t,i),x!=null&&c.push(xa(t,x,f))),t=t.return}return c}function os(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Kf(t,i,a,c,f){for(var x=i._reactName,E=[];a!==null&&a!==c;){var F=a,j=F.alternate,ie=F.stateNode;if(j!==null&&j===c)break;F.tag===5&&ie!==null&&(F=ie,f?(j=Ht(a,x),j!=null&&E.unshift(xa(a,j,F))):f||(j=Ht(a,x),j!=null&&E.push(xa(a,j,F)))),a=a.return}E.length!==0&&t.push({event:i,listeners:E})}var Pg=/\r\n?/g,Dg=/\u0000|\uFFFD/g;function Zf(t){return(typeof t=="string"?t:""+t).replace(Pg,`
`).replace(Dg,"")}function mo(t,i,a){if(i=Zf(i),Zf(t)!==i&&a)throw Error(n(425))}function xo(){}var fc=null,hc=null;function pc(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var mc=typeof setTimeout=="function"?setTimeout:void 0,Lg=typeof clearTimeout=="function"?clearTimeout:void 0,Qf=typeof Promise=="function"?Promise:void 0,Ig=typeof queueMicrotask=="function"?queueMicrotask:typeof Qf<"u"?function(t){return Qf.resolve(null).then(t).catch(Ug)}:mc;function Ug(t){setTimeout(function(){throw t})}function xc(t,i){var a=i,c=0;do{var f=a.nextSibling;if(t.removeChild(a),f&&f.nodeType===8)if(a=f.data,a==="/$"){if(c===0){t.removeChild(f),aa(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=f}while(a);aa(i)}function nr(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return t}function Jf(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return t;i--}else a==="/$"&&i++}t=t.previousSibling}return null}var ls=Math.random().toString(36).slice(2),Si="__reactFiber$"+ls,ga="__reactProps$"+ls,Ri="__reactContainer$"+ls,gc="__reactEvents$"+ls,Fg="__reactListeners$"+ls,kg="__reactHandles$"+ls;function Cr(t){var i=t[Si];if(i)return i;for(var a=t.parentNode;a;){if(i=a[Ri]||a[Si]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(t=Jf(t);t!==null;){if(a=t[Si])return a;t=Jf(t)}return i}t=a,a=t.parentNode}return null}function va(t){return t=t[Si]||t[Ri],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function cs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function go(t){return t[ga]||null}var vc=[],us=-1;function ir(t){return{current:t}}function kt(t){0>us||(t.current=vc[us],vc[us]=null,us--)}function Ut(t,i){us++,vc[us]=t.current,t.current=i}var rr={},pn=ir(rr),Tn=ir(!1),Rr=rr;function ds(t,i){var a=t.type.contextTypes;if(!a)return rr;var c=t.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var f={},x;for(x in a)f[x]=i[x];return c&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=f),f}function An(t){return t=t.childContextTypes,t!=null}function vo(){kt(Tn),kt(pn)}function eh(t,i,a){if(pn.current!==rr)throw Error(n(168));Ut(pn,i),Ut(Tn,a)}function th(t,i,a){var c=t.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var f in c)if(!(f in i))throw Error(n(108,_e(t)||"Unknown",f));return le({},a,c)}function _o(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||rr,Rr=pn.current,Ut(pn,t),Ut(Tn,Tn.current),!0}function nh(t,i,a){var c=t.stateNode;if(!c)throw Error(n(169));a?(t=th(t,i,Rr),c.__reactInternalMemoizedMergedChildContext=t,kt(Tn),kt(pn),Ut(pn,t)):kt(Tn),Ut(Tn,a)}var Pi=null,yo=!1,_c=!1;function ih(t){Pi===null?Pi=[t]:Pi.push(t)}function Og(t){yo=!0,ih(t)}function sr(){if(!_c&&Pi!==null){_c=!0;var t=0,i=Dt;try{var a=Pi;for(Dt=1;t<a.length;t++){var c=a[t];do c=c(!0);while(c!==null)}Pi=null,yo=!1}catch(f){throw Pi!==null&&(Pi=Pi.slice(t+1)),se(Ve,sr),f}finally{Dt=i,_c=!1}}return null}var fs=[],hs=0,So=null,Mo=0,qn=[],Yn=0,Pr=null,Di=1,Li="";function Dr(t,i){fs[hs++]=Mo,fs[hs++]=So,So=t,Mo=i}function rh(t,i,a){qn[Yn++]=Di,qn[Yn++]=Li,qn[Yn++]=Pr,Pr=t;var c=Di;t=Li;var f=32-dt(c)-1;c&=~(1<<f),a+=1;var x=32-dt(i)+f;if(30<x){var E=f-f%5;x=(c&(1<<E)-1).toString(32),c>>=E,f-=E,Di=1<<32-dt(i)+f|a<<f|c,Li=x+t}else Di=1<<x|a<<f|c,Li=t}function yc(t){t.return!==null&&(Dr(t,1),rh(t,1,0))}function Sc(t){for(;t===So;)So=fs[--hs],fs[hs]=null,Mo=fs[--hs],fs[hs]=null;for(;t===Pr;)Pr=qn[--Yn],qn[Yn]=null,Li=qn[--Yn],qn[Yn]=null,Di=qn[--Yn],qn[Yn]=null}var On=null,jn=null,jt=!1,ai=null;function sh(t,i){var a=Qn(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=t,i=t.deletions,i===null?(t.deletions=[a],t.flags|=16):i.push(a)}function ah(t,i){switch(t.tag){case 5:var a=t.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(t.stateNode=i,On=t,jn=nr(i.firstChild),!0):!1;case 6:return i=t.pendingProps===""||i.nodeType!==3?null:i,i!==null?(t.stateNode=i,On=t,jn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Pr!==null?{id:Di,overflow:Li}:null,t.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=Qn(18,null,null,0),a.stateNode=i,a.return=t,t.child=a,On=t,jn=null,!0):!1;default:return!1}}function Mc(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Ec(t){if(jt){var i=jn;if(i){var a=i;if(!ah(t,i)){if(Mc(t))throw Error(n(418));i=nr(a.nextSibling);var c=On;i&&ah(t,i)?sh(c,a):(t.flags=t.flags&-4097|2,jt=!1,On=t)}}else{if(Mc(t))throw Error(n(418));t.flags=t.flags&-4097|2,jt=!1,On=t}}}function oh(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;On=t}function Eo(t){if(t!==On)return!1;if(!jt)return oh(t),jt=!0,!1;var i;if((i=t.tag!==3)&&!(i=t.tag!==5)&&(i=t.type,i=i!=="head"&&i!=="body"&&!pc(t.type,t.memoizedProps)),i&&(i=jn)){if(Mc(t))throw lh(),Error(n(418));for(;i;)sh(t,i),i=nr(i.nextSibling)}if(oh(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,i=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"){if(i===0){jn=nr(t.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}t=t.nextSibling}jn=null}}else jn=On?nr(t.stateNode.nextSibling):null;return!0}function lh(){for(var t=jn;t;)t=nr(t.nextSibling)}function ps(){jn=On=null,jt=!1}function wc(t){ai===null?ai=[t]:ai.push(t)}var jg=C.ReactCurrentBatchConfig;function _a(t,i,a){if(t=a.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(n(309));var c=a.stateNode}if(!c)throw Error(n(147,t));var f=c,x=""+t;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===x?i.ref:(i=function(E){var F=f.refs;E===null?delete F[x]:F[x]=E},i._stringRef=x,i)}if(typeof t!="string")throw Error(n(284));if(!a._owner)throw Error(n(290,t))}return t}function wo(t,i){throw t=Object.prototype.toString.call(i),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t))}function ch(t){var i=t._init;return i(t._payload)}function uh(t){function i($,V){if(t){var Q=$.deletions;Q===null?($.deletions=[V],$.flags|=16):Q.push(V)}}function a($,V){if(!t)return null;for(;V!==null;)i($,V),V=V.sibling;return null}function c($,V){for($=new Map;V!==null;)V.key!==null?$.set(V.key,V):$.set(V.index,V),V=V.sibling;return $}function f($,V){return $=hr($,V),$.index=0,$.sibling=null,$}function x($,V,Q){return $.index=Q,t?(Q=$.alternate,Q!==null?(Q=Q.index,Q<V?($.flags|=2,V):Q):($.flags|=2,V)):($.flags|=1048576,V)}function E($){return t&&$.alternate===null&&($.flags|=2),$}function F($,V,Q,Ae){return V===null||V.tag!==6?(V=mu(Q,$.mode,Ae),V.return=$,V):(V=f(V,Q),V.return=$,V)}function j($,V,Q,Ae){var qe=Q.type;return qe===O?Se($,V,Q.props.children,Ae,Q.key):V!==null&&(V.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===H&&ch(qe)===V.type)?(Ae=f(V,Q.props),Ae.ref=_a($,V,Q),Ae.return=$,Ae):(Ae=Yo(Q.type,Q.key,Q.props,null,$.mode,Ae),Ae.ref=_a($,V,Q),Ae.return=$,Ae)}function ie($,V,Q,Ae){return V===null||V.tag!==4||V.stateNode.containerInfo!==Q.containerInfo||V.stateNode.implementation!==Q.implementation?(V=xu(Q,$.mode,Ae),V.return=$,V):(V=f(V,Q.children||[]),V.return=$,V)}function Se($,V,Q,Ae,qe){return V===null||V.tag!==7?(V=Br(Q,$.mode,Ae,qe),V.return=$,V):(V=f(V,Q),V.return=$,V)}function Me($,V,Q){if(typeof V=="string"&&V!==""||typeof V=="number")return V=mu(""+V,$.mode,Q),V.return=$,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case Z:return Q=Yo(V.type,V.key,V.props,null,$.mode,Q),Q.ref=_a($,null,V),Q.return=$,Q;case B:return V=xu(V,$.mode,Q),V.return=$,V;case H:var Ae=V._init;return Me($,Ae(V._payload),Q)}if(Ye(V)||ue(V))return V=Br(V,$.mode,Q,null),V.return=$,V;wo($,V)}return null}function ye($,V,Q,Ae){var qe=V!==null?V.key:null;if(typeof Q=="string"&&Q!==""||typeof Q=="number")return qe!==null?null:F($,V,""+Q,Ae);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case Z:return Q.key===qe?j($,V,Q,Ae):null;case B:return Q.key===qe?ie($,V,Q,Ae):null;case H:return qe=Q._init,ye($,V,qe(Q._payload),Ae)}if(Ye(Q)||ue(Q))return qe!==null?null:Se($,V,Q,Ae,null);wo($,Q)}return null}function Fe($,V,Q,Ae,qe){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return $=$.get(Q)||null,F(V,$,""+Ae,qe);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case Z:return $=$.get(Ae.key===null?Q:Ae.key)||null,j(V,$,Ae,qe);case B:return $=$.get(Ae.key===null?Q:Ae.key)||null,ie(V,$,Ae,qe);case H:var Je=Ae._init;return Fe($,V,Q,Je(Ae._payload),qe)}if(Ye(Ae)||ue(Ae))return $=$.get(Q)||null,Se(V,$,Ae,qe,null);wo(V,Ae)}return null}function Be($,V,Q,Ae){for(var qe=null,Je=null,et=V,st=V=0,rn=null;et!==null&&st<Q.length;st++){et.index>st?(rn=et,et=null):rn=et.sibling;var Tt=ye($,et,Q[st],Ae);if(Tt===null){et===null&&(et=rn);break}t&&et&&Tt.alternate===null&&i($,et),V=x(Tt,V,st),Je===null?qe=Tt:Je.sibling=Tt,Je=Tt,et=rn}if(st===Q.length)return a($,et),jt&&Dr($,st),qe;if(et===null){for(;st<Q.length;st++)et=Me($,Q[st],Ae),et!==null&&(V=x(et,V,st),Je===null?qe=et:Je.sibling=et,Je=et);return jt&&Dr($,st),qe}for(et=c($,et);st<Q.length;st++)rn=Fe(et,$,st,Q[st],Ae),rn!==null&&(t&&rn.alternate!==null&&et.delete(rn.key===null?st:rn.key),V=x(rn,V,st),Je===null?qe=rn:Je.sibling=rn,Je=rn);return t&&et.forEach(function(pr){return i($,pr)}),jt&&Dr($,st),qe}function He($,V,Q,Ae){var qe=ue(Q);if(typeof qe!="function")throw Error(n(150));if(Q=qe.call(Q),Q==null)throw Error(n(151));for(var Je=qe=null,et=V,st=V=0,rn=null,Tt=Q.next();et!==null&&!Tt.done;st++,Tt=Q.next()){et.index>st?(rn=et,et=null):rn=et.sibling;var pr=ye($,et,Tt.value,Ae);if(pr===null){et===null&&(et=rn);break}t&&et&&pr.alternate===null&&i($,et),V=x(pr,V,st),Je===null?qe=pr:Je.sibling=pr,Je=pr,et=rn}if(Tt.done)return a($,et),jt&&Dr($,st),qe;if(et===null){for(;!Tt.done;st++,Tt=Q.next())Tt=Me($,Tt.value,Ae),Tt!==null&&(V=x(Tt,V,st),Je===null?qe=Tt:Je.sibling=Tt,Je=Tt);return jt&&Dr($,st),qe}for(et=c($,et);!Tt.done;st++,Tt=Q.next())Tt=Fe(et,$,st,Tt.value,Ae),Tt!==null&&(t&&Tt.alternate!==null&&et.delete(Tt.key===null?st:Tt.key),V=x(Tt,V,st),Je===null?qe=Tt:Je.sibling=Tt,Je=Tt);return t&&et.forEach(function(v0){return i($,v0)}),jt&&Dr($,st),qe}function Xt($,V,Q,Ae){if(typeof Q=="object"&&Q!==null&&Q.type===O&&Q.key===null&&(Q=Q.props.children),typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case Z:e:{for(var qe=Q.key,Je=V;Je!==null;){if(Je.key===qe){if(qe=Q.type,qe===O){if(Je.tag===7){a($,Je.sibling),V=f(Je,Q.props.children),V.return=$,$=V;break e}}else if(Je.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===H&&ch(qe)===Je.type){a($,Je.sibling),V=f(Je,Q.props),V.ref=_a($,Je,Q),V.return=$,$=V;break e}a($,Je);break}else i($,Je);Je=Je.sibling}Q.type===O?(V=Br(Q.props.children,$.mode,Ae,Q.key),V.return=$,$=V):(Ae=Yo(Q.type,Q.key,Q.props,null,$.mode,Ae),Ae.ref=_a($,V,Q),Ae.return=$,$=Ae)}return E($);case B:e:{for(Je=Q.key;V!==null;){if(V.key===Je)if(V.tag===4&&V.stateNode.containerInfo===Q.containerInfo&&V.stateNode.implementation===Q.implementation){a($,V.sibling),V=f(V,Q.children||[]),V.return=$,$=V;break e}else{a($,V);break}else i($,V);V=V.sibling}V=xu(Q,$.mode,Ae),V.return=$,$=V}return E($);case H:return Je=Q._init,Xt($,V,Je(Q._payload),Ae)}if(Ye(Q))return Be($,V,Q,Ae);if(ue(Q))return He($,V,Q,Ae);wo($,Q)}return typeof Q=="string"&&Q!==""||typeof Q=="number"?(Q=""+Q,V!==null&&V.tag===6?(a($,V.sibling),V=f(V,Q),V.return=$,$=V):(a($,V),V=mu(Q,$.mode,Ae),V.return=$,$=V),E($)):a($,V)}return Xt}var ms=uh(!0),dh=uh(!1),bo=ir(null),To=null,xs=null,bc=null;function Tc(){bc=xs=To=null}function Ac(t){var i=bo.current;kt(bo),t._currentValue=i}function Nc(t,i,a){for(;t!==null;){var c=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),t===a)break;t=t.return}}function gs(t,i){To=t,bc=xs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&i)!==0&&(Nn=!0),t.firstContext=null)}function $n(t){var i=t._currentValue;if(bc!==t)if(t={context:t,memoizedValue:i,next:null},xs===null){if(To===null)throw Error(n(308));xs=t,To.dependencies={lanes:0,firstContext:t}}else xs=xs.next=t;return i}var Lr=null;function Cc(t){Lr===null?Lr=[t]:Lr.push(t)}function fh(t,i,a,c){var f=i.interleaved;return f===null?(a.next=a,Cc(i)):(a.next=f.next,f.next=a),i.interleaved=a,Ii(t,c)}function Ii(t,i){t.lanes|=i;var a=t.alternate;for(a!==null&&(a.lanes|=i),a=t,t=t.return;t!==null;)t.childLanes|=i,a=t.alternate,a!==null&&(a.childLanes|=i),a=t,t=t.return;return a.tag===3?a.stateNode:null}var ar=!1;function Rc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function hh(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ui(t,i){return{eventTime:t,lane:i,tag:0,payload:null,callback:null,next:null}}function or(t,i,a){var c=t.updateQueue;if(c===null)return null;if(c=c.shared,(Et&2)!==0){var f=c.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),c.pending=i,Ii(t,a)}return f=c.interleaved,f===null?(i.next=i,Cc(c)):(i.next=f.next,f.next=i),c.interleaved=i,Ii(t,a)}function Ao(t,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=t.pendingLanes,a|=c,i.lanes=a,Gl(t,a)}}function ph(t,i){var a=t.updateQueue,c=t.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var f=null,x=null;if(a=a.firstBaseUpdate,a!==null){do{var E={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};x===null?f=x=E:x=x.next=E,a=a.next}while(a!==null);x===null?f=x=i:x=x.next=i}else f=x=i;a={baseState:c.baseState,firstBaseUpdate:f,lastBaseUpdate:x,shared:c.shared,effects:c.effects},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=i:t.next=i,a.lastBaseUpdate=i}function No(t,i,a,c){var f=t.updateQueue;ar=!1;var x=f.firstBaseUpdate,E=f.lastBaseUpdate,F=f.shared.pending;if(F!==null){f.shared.pending=null;var j=F,ie=j.next;j.next=null,E===null?x=ie:E.next=ie,E=j;var Se=t.alternate;Se!==null&&(Se=Se.updateQueue,F=Se.lastBaseUpdate,F!==E&&(F===null?Se.firstBaseUpdate=ie:F.next=ie,Se.lastBaseUpdate=j))}if(x!==null){var Me=f.baseState;E=0,Se=ie=j=null,F=x;do{var ye=F.lane,Fe=F.eventTime;if((c&ye)===ye){Se!==null&&(Se=Se.next={eventTime:Fe,lane:0,tag:F.tag,payload:F.payload,callback:F.callback,next:null});e:{var Be=t,He=F;switch(ye=i,Fe=a,He.tag){case 1:if(Be=He.payload,typeof Be=="function"){Me=Be.call(Fe,Me,ye);break e}Me=Be;break e;case 3:Be.flags=Be.flags&-65537|128;case 0:if(Be=He.payload,ye=typeof Be=="function"?Be.call(Fe,Me,ye):Be,ye==null)break e;Me=le({},Me,ye);break e;case 2:ar=!0}}F.callback!==null&&F.lane!==0&&(t.flags|=64,ye=f.effects,ye===null?f.effects=[F]:ye.push(F))}else Fe={eventTime:Fe,lane:ye,tag:F.tag,payload:F.payload,callback:F.callback,next:null},Se===null?(ie=Se=Fe,j=Me):Se=Se.next=Fe,E|=ye;if(F=F.next,F===null){if(F=f.shared.pending,F===null)break;ye=F,F=ye.next,ye.next=null,f.lastBaseUpdate=ye,f.shared.pending=null}}while(!0);if(Se===null&&(j=Me),f.baseState=j,f.firstBaseUpdate=ie,f.lastBaseUpdate=Se,i=f.shared.interleaved,i!==null){f=i;do E|=f.lane,f=f.next;while(f!==i)}else x===null&&(f.shared.lanes=0);Fr|=E,t.lanes=E,t.memoizedState=Me}}function mh(t,i,a){if(t=i.effects,i.effects=null,t!==null)for(i=0;i<t.length;i++){var c=t[i],f=c.callback;if(f!==null){if(c.callback=null,c=a,typeof f!="function")throw Error(n(191,f));f.call(c)}}}var ya={},Mi=ir(ya),Sa=ir(ya),Ma=ir(ya);function Ir(t){if(t===ya)throw Error(n(174));return t}function Pc(t,i){switch(Ut(Ma,i),Ut(Sa,t),Ut(Mi,ya),t=i.nodeType,t){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:ze(null,"");break;default:t=t===8?i.parentNode:i,i=t.namespaceURI||null,t=t.tagName,i=ze(i,t)}kt(Mi),Ut(Mi,i)}function vs(){kt(Mi),kt(Sa),kt(Ma)}function xh(t){Ir(Ma.current);var i=Ir(Mi.current),a=ze(i,t.type);i!==a&&(Ut(Sa,t),Ut(Mi,a))}function Dc(t){Sa.current===t&&(kt(Mi),kt(Sa))}var zt=ir(0);function Co(t){for(var i=t;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Lc=[];function Ic(){for(var t=0;t<Lc.length;t++)Lc[t]._workInProgressVersionPrimary=null;Lc.length=0}var Ro=C.ReactCurrentDispatcher,Uc=C.ReactCurrentBatchConfig,Ur=0,Vt=null,Zt=null,tn=null,Po=!1,Ea=!1,wa=0,Bg=0;function mn(){throw Error(n(321))}function Fc(t,i){if(i===null)return!1;for(var a=0;a<i.length&&a<t.length;a++)if(!si(t[a],i[a]))return!1;return!0}function kc(t,i,a,c,f,x){if(Ur=x,Vt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Ro.current=t===null||t.memoizedState===null?Gg:Wg,t=a(c,f),Ea){x=0;do{if(Ea=!1,wa=0,25<=x)throw Error(n(301));x+=1,tn=Zt=null,i.updateQueue=null,Ro.current=Xg,t=a(c,f)}while(Ea)}if(Ro.current=Io,i=Zt!==null&&Zt.next!==null,Ur=0,tn=Zt=Vt=null,Po=!1,i)throw Error(n(300));return t}function Oc(){var t=wa!==0;return wa=0,t}function Ei(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return tn===null?Vt.memoizedState=tn=t:tn=tn.next=t,tn}function Kn(){if(Zt===null){var t=Vt.alternate;t=t!==null?t.memoizedState:null}else t=Zt.next;var i=tn===null?Vt.memoizedState:tn.next;if(i!==null)tn=i,Zt=t;else{if(t===null)throw Error(n(310));Zt=t,t={memoizedState:Zt.memoizedState,baseState:Zt.baseState,baseQueue:Zt.baseQueue,queue:Zt.queue,next:null},tn===null?Vt.memoizedState=tn=t:tn=tn.next=t}return tn}function ba(t,i){return typeof i=="function"?i(t):i}function jc(t){var i=Kn(),a=i.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var c=Zt,f=c.baseQueue,x=a.pending;if(x!==null){if(f!==null){var E=f.next;f.next=x.next,x.next=E}c.baseQueue=f=x,a.pending=null}if(f!==null){x=f.next,c=c.baseState;var F=E=null,j=null,ie=x;do{var Se=ie.lane;if((Ur&Se)===Se)j!==null&&(j=j.next={lane:0,action:ie.action,hasEagerState:ie.hasEagerState,eagerState:ie.eagerState,next:null}),c=ie.hasEagerState?ie.eagerState:t(c,ie.action);else{var Me={lane:Se,action:ie.action,hasEagerState:ie.hasEagerState,eagerState:ie.eagerState,next:null};j===null?(F=j=Me,E=c):j=j.next=Me,Vt.lanes|=Se,Fr|=Se}ie=ie.next}while(ie!==null&&ie!==x);j===null?E=c:j.next=F,si(c,i.memoizedState)||(Nn=!0),i.memoizedState=c,i.baseState=E,i.baseQueue=j,a.lastRenderedState=c}if(t=a.interleaved,t!==null){f=t;do x=f.lane,Vt.lanes|=x,Fr|=x,f=f.next;while(f!==t)}else f===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Bc(t){var i=Kn(),a=i.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var c=a.dispatch,f=a.pending,x=i.memoizedState;if(f!==null){a.pending=null;var E=f=f.next;do x=t(x,E.action),E=E.next;while(E!==f);si(x,i.memoizedState)||(Nn=!0),i.memoizedState=x,i.baseQueue===null&&(i.baseState=x),a.lastRenderedState=x}return[x,c]}function gh(){}function vh(t,i){var a=Vt,c=Kn(),f=i(),x=!si(c.memoizedState,f);if(x&&(c.memoizedState=f,Nn=!0),c=c.queue,zc(Sh.bind(null,a,c,t),[t]),c.getSnapshot!==i||x||tn!==null&&tn.memoizedState.tag&1){if(a.flags|=2048,Ta(9,yh.bind(null,a,c,f,i),void 0,null),nn===null)throw Error(n(349));(Ur&30)!==0||_h(a,i,f)}return f}function _h(t,i,a){t.flags|=16384,t={getSnapshot:i,value:a},i=Vt.updateQueue,i===null?(i={lastEffect:null,stores:null},Vt.updateQueue=i,i.stores=[t]):(a=i.stores,a===null?i.stores=[t]:a.push(t))}function yh(t,i,a,c){i.value=a,i.getSnapshot=c,Mh(i)&&Eh(t)}function Sh(t,i,a){return a(function(){Mh(i)&&Eh(t)})}function Mh(t){var i=t.getSnapshot;t=t.value;try{var a=i();return!si(t,a)}catch{return!0}}function Eh(t){var i=Ii(t,1);i!==null&&ui(i,t,1,-1)}function wh(t){var i=Ei();return typeof t=="function"&&(t=t()),i.memoizedState=i.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:t},i.queue=t,t=t.dispatch=Hg.bind(null,Vt,t),[i.memoizedState,t]}function Ta(t,i,a,c){return t={tag:t,create:i,destroy:a,deps:c,next:null},i=Vt.updateQueue,i===null?(i={lastEffect:null,stores:null},Vt.updateQueue=i,i.lastEffect=t.next=t):(a=i.lastEffect,a===null?i.lastEffect=t.next=t:(c=a.next,a.next=t,t.next=c,i.lastEffect=t)),t}function bh(){return Kn().memoizedState}function Do(t,i,a,c){var f=Ei();Vt.flags|=t,f.memoizedState=Ta(1|i,a,void 0,c===void 0?null:c)}function Lo(t,i,a,c){var f=Kn();c=c===void 0?null:c;var x=void 0;if(Zt!==null){var E=Zt.memoizedState;if(x=E.destroy,c!==null&&Fc(c,E.deps)){f.memoizedState=Ta(i,a,x,c);return}}Vt.flags|=t,f.memoizedState=Ta(1|i,a,x,c)}function Th(t,i){return Do(8390656,8,t,i)}function zc(t,i){return Lo(2048,8,t,i)}function Ah(t,i){return Lo(4,2,t,i)}function Nh(t,i){return Lo(4,4,t,i)}function Ch(t,i){if(typeof i=="function")return t=t(),i(t),function(){i(null)};if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Rh(t,i,a){return a=a!=null?a.concat([t]):null,Lo(4,4,Ch.bind(null,i,t),a)}function Vc(){}function Ph(t,i){var a=Kn();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Fc(i,c[1])?c[0]:(a.memoizedState=[t,i],t)}function Dh(t,i){var a=Kn();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Fc(i,c[1])?c[0]:(t=t(),a.memoizedState=[t,i],t)}function Lh(t,i,a){return(Ur&21)===0?(t.baseState&&(t.baseState=!1,Nn=!0),t.memoizedState=a):(si(a,i)||(a=yn(),Vt.lanes|=a,Fr|=a,t.baseState=!0),i)}function zg(t,i){var a=Dt;Dt=a!==0&&4>a?a:4,t(!0);var c=Uc.transition;Uc.transition={};try{t(!1),i()}finally{Dt=a,Uc.transition=c}}function Ih(){return Kn().memoizedState}function Vg(t,i,a){var c=dr(t);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},Uh(t))Fh(i,a);else if(a=fh(t,i,a,c),a!==null){var f=Mn();ui(a,t,c,f),kh(a,i,c)}}function Hg(t,i,a){var c=dr(t),f={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(Uh(t))Fh(i,f);else{var x=t.alternate;if(t.lanes===0&&(x===null||x.lanes===0)&&(x=i.lastRenderedReducer,x!==null))try{var E=i.lastRenderedState,F=x(E,a);if(f.hasEagerState=!0,f.eagerState=F,si(F,E)){var j=i.interleaved;j===null?(f.next=f,Cc(i)):(f.next=j.next,j.next=f),i.interleaved=f;return}}catch{}finally{}a=fh(t,i,f,c),a!==null&&(f=Mn(),ui(a,t,c,f),kh(a,i,c))}}function Uh(t){var i=t.alternate;return t===Vt||i!==null&&i===Vt}function Fh(t,i){Ea=Po=!0;var a=t.pending;a===null?i.next=i:(i.next=a.next,a.next=i),t.pending=i}function kh(t,i,a){if((a&4194240)!==0){var c=i.lanes;c&=t.pendingLanes,a|=c,i.lanes=a,Gl(t,a)}}var Io={readContext:$n,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useInsertionEffect:mn,useLayoutEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useMutableSource:mn,useSyncExternalStore:mn,useId:mn,unstable_isNewReconciler:!1},Gg={readContext:$n,useCallback:function(t,i){return Ei().memoizedState=[t,i===void 0?null:i],t},useContext:$n,useEffect:Th,useImperativeHandle:function(t,i,a){return a=a!=null?a.concat([t]):null,Do(4194308,4,Ch.bind(null,i,t),a)},useLayoutEffect:function(t,i){return Do(4194308,4,t,i)},useInsertionEffect:function(t,i){return Do(4,2,t,i)},useMemo:function(t,i){var a=Ei();return i=i===void 0?null:i,t=t(),a.memoizedState=[t,i],t},useReducer:function(t,i,a){var c=Ei();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},c.queue=t,t=t.dispatch=Vg.bind(null,Vt,t),[c.memoizedState,t]},useRef:function(t){var i=Ei();return t={current:t},i.memoizedState=t},useState:wh,useDebugValue:Vc,useDeferredValue:function(t){return Ei().memoizedState=t},useTransition:function(){var t=wh(!1),i=t[0];return t=zg.bind(null,t[1]),Ei().memoizedState=t,[i,t]},useMutableSource:function(){},useSyncExternalStore:function(t,i,a){var c=Vt,f=Ei();if(jt){if(a===void 0)throw Error(n(407));a=a()}else{if(a=i(),nn===null)throw Error(n(349));(Ur&30)!==0||_h(c,i,a)}f.memoizedState=a;var x={value:a,getSnapshot:i};return f.queue=x,Th(Sh.bind(null,c,x,t),[t]),c.flags|=2048,Ta(9,yh.bind(null,c,x,a,i),void 0,null),a},useId:function(){var t=Ei(),i=nn.identifierPrefix;if(jt){var a=Li,c=Di;a=(c&~(1<<32-dt(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=wa++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=Bg++,i=":"+i+"r"+a.toString(32)+":";return t.memoizedState=i},unstable_isNewReconciler:!1},Wg={readContext:$n,useCallback:Ph,useContext:$n,useEffect:zc,useImperativeHandle:Rh,useInsertionEffect:Ah,useLayoutEffect:Nh,useMemo:Dh,useReducer:jc,useRef:bh,useState:function(){return jc(ba)},useDebugValue:Vc,useDeferredValue:function(t){var i=Kn();return Lh(i,Zt.memoizedState,t)},useTransition:function(){var t=jc(ba)[0],i=Kn().memoizedState;return[t,i]},useMutableSource:gh,useSyncExternalStore:vh,useId:Ih,unstable_isNewReconciler:!1},Xg={readContext:$n,useCallback:Ph,useContext:$n,useEffect:zc,useImperativeHandle:Rh,useInsertionEffect:Ah,useLayoutEffect:Nh,useMemo:Dh,useReducer:Bc,useRef:bh,useState:function(){return Bc(ba)},useDebugValue:Vc,useDeferredValue:function(t){var i=Kn();return Zt===null?i.memoizedState=t:Lh(i,Zt.memoizedState,t)},useTransition:function(){var t=Bc(ba)[0],i=Kn().memoizedState;return[t,i]},useMutableSource:gh,useSyncExternalStore:vh,useId:Ih,unstable_isNewReconciler:!1};function oi(t,i){if(t&&t.defaultProps){i=le({},i),t=t.defaultProps;for(var a in t)i[a]===void 0&&(i[a]=t[a]);return i}return i}function Hc(t,i,a,c){i=t.memoizedState,a=a(c,i),a=a==null?i:le({},i,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Uo={isMounted:function(t){return(t=t._reactInternals)?_i(t)===t:!1},enqueueSetState:function(t,i,a){t=t._reactInternals;var c=Mn(),f=dr(t),x=Ui(c,f);x.payload=i,a!=null&&(x.callback=a),i=or(t,x,f),i!==null&&(ui(i,t,f,c),Ao(i,t,f))},enqueueReplaceState:function(t,i,a){t=t._reactInternals;var c=Mn(),f=dr(t),x=Ui(c,f);x.tag=1,x.payload=i,a!=null&&(x.callback=a),i=or(t,x,f),i!==null&&(ui(i,t,f,c),Ao(i,t,f))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var a=Mn(),c=dr(t),f=Ui(a,c);f.tag=2,i!=null&&(f.callback=i),i=or(t,f,c),i!==null&&(ui(i,t,c,a),Ao(i,t,c))}};function Oh(t,i,a,c,f,x,E){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(c,x,E):i.prototype&&i.prototype.isPureReactComponent?!fa(a,c)||!fa(f,x):!0}function jh(t,i,a){var c=!1,f=rr,x=i.contextType;return typeof x=="object"&&x!==null?x=$n(x):(f=An(i)?Rr:pn.current,c=i.contextTypes,x=(c=c!=null)?ds(t,f):rr),i=new i(a,x),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Uo,t.stateNode=i,i._reactInternals=t,c&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=f,t.__reactInternalMemoizedMaskedChildContext=x),i}function Bh(t,i,a,c){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==t&&Uo.enqueueReplaceState(i,i.state,null)}function Gc(t,i,a,c){var f=t.stateNode;f.props=a,f.state=t.memoizedState,f.refs={},Rc(t);var x=i.contextType;typeof x=="object"&&x!==null?f.context=$n(x):(x=An(i)?Rr:pn.current,f.context=ds(t,x)),f.state=t.memoizedState,x=i.getDerivedStateFromProps,typeof x=="function"&&(Hc(t,i,x,a),f.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&Uo.enqueueReplaceState(f,f.state,null),No(t,a,f,c),f.state=t.memoizedState),typeof f.componentDidMount=="function"&&(t.flags|=4194308)}function _s(t,i){try{var a="",c=i;do a+=me(c),c=c.return;while(c);var f=a}catch(x){f=`
Error generating stack: `+x.message+`
`+x.stack}return{value:t,source:i,stack:f,digest:null}}function Wc(t,i,a){return{value:t,source:null,stack:a??null,digest:i??null}}function Xc(t,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var qg=typeof WeakMap=="function"?WeakMap:Map;function zh(t,i,a){a=Ui(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){Vo||(Vo=!0,ou=c),Xc(t,i)},a}function Vh(t,i,a){a=Ui(-1,a),a.tag=3;var c=t.type.getDerivedStateFromError;if(typeof c=="function"){var f=i.value;a.payload=function(){return c(f)},a.callback=function(){Xc(t,i)}}var x=t.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(a.callback=function(){Xc(t,i),typeof c!="function"&&(cr===null?cr=new Set([this]):cr.add(this));var E=i.stack;this.componentDidCatch(i.value,{componentStack:E!==null?E:""})}),a}function Hh(t,i,a){var c=t.pingCache;if(c===null){c=t.pingCache=new qg;var f=new Set;c.set(i,f)}else f=c.get(i),f===void 0&&(f=new Set,c.set(i,f));f.has(a)||(f.add(a),t=o0.bind(null,t,i,a),i.then(t,t))}function Gh(t){do{var i;if((i=t.tag===13)&&(i=t.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return t;t=t.return}while(t!==null);return null}function Wh(t,i,a,c,f){return(t.mode&1)===0?(t===i?t.flags|=65536:(t.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Ui(-1,1),i.tag=2,or(a,i,1))),a.lanes|=1),t):(t.flags|=65536,t.lanes=f,t)}var Yg=C.ReactCurrentOwner,Nn=!1;function Sn(t,i,a,c){i.child=t===null?dh(i,null,a,c):ms(i,t.child,a,c)}function Xh(t,i,a,c,f){a=a.render;var x=i.ref;return gs(i,f),c=kc(t,i,a,c,x,f),a=Oc(),t!==null&&!Nn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~f,Fi(t,i,f)):(jt&&a&&yc(i),i.flags|=1,Sn(t,i,c,f),i.child)}function qh(t,i,a,c,f){if(t===null){var x=a.type;return typeof x=="function"&&!pu(x)&&x.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=x,Yh(t,i,x,c,f)):(t=Yo(a.type,null,c,i,i.mode,f),t.ref=i.ref,t.return=i,i.child=t)}if(x=t.child,(t.lanes&f)===0){var E=x.memoizedProps;if(a=a.compare,a=a!==null?a:fa,a(E,c)&&t.ref===i.ref)return Fi(t,i,f)}return i.flags|=1,t=hr(x,c),t.ref=i.ref,t.return=i,i.child=t}function Yh(t,i,a,c,f){if(t!==null){var x=t.memoizedProps;if(fa(x,c)&&t.ref===i.ref)if(Nn=!1,i.pendingProps=c=x,(t.lanes&f)!==0)(t.flags&131072)!==0&&(Nn=!0);else return i.lanes=t.lanes,Fi(t,i,f)}return qc(t,i,a,c,f)}function $h(t,i,a){var c=i.pendingProps,f=c.children,x=t!==null?t.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ut(Ss,Bn),Bn|=a;else{if((a&1073741824)===0)return t=x!==null?x.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:t,cachePool:null,transitions:null},i.updateQueue=null,Ut(Ss,Bn),Bn|=t,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=x!==null?x.baseLanes:a,Ut(Ss,Bn),Bn|=c}else x!==null?(c=x.baseLanes|a,i.memoizedState=null):c=a,Ut(Ss,Bn),Bn|=c;return Sn(t,i,f,a),i.child}function Kh(t,i){var a=i.ref;(t===null&&a!==null||t!==null&&t.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function qc(t,i,a,c,f){var x=An(a)?Rr:pn.current;return x=ds(i,x),gs(i,f),a=kc(t,i,a,c,x,f),c=Oc(),t!==null&&!Nn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~f,Fi(t,i,f)):(jt&&c&&yc(i),i.flags|=1,Sn(t,i,a,f),i.child)}function Zh(t,i,a,c,f){if(An(a)){var x=!0;_o(i)}else x=!1;if(gs(i,f),i.stateNode===null)ko(t,i),jh(i,a,c),Gc(i,a,c,f),c=!0;else if(t===null){var E=i.stateNode,F=i.memoizedProps;E.props=F;var j=E.context,ie=a.contextType;typeof ie=="object"&&ie!==null?ie=$n(ie):(ie=An(a)?Rr:pn.current,ie=ds(i,ie));var Se=a.getDerivedStateFromProps,Me=typeof Se=="function"||typeof E.getSnapshotBeforeUpdate=="function";Me||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(F!==c||j!==ie)&&Bh(i,E,c,ie),ar=!1;var ye=i.memoizedState;E.state=ye,No(i,c,E,f),j=i.memoizedState,F!==c||ye!==j||Tn.current||ar?(typeof Se=="function"&&(Hc(i,a,Se,c),j=i.memoizedState),(F=ar||Oh(i,a,F,c,ye,j,ie))?(Me||typeof E.UNSAFE_componentWillMount!="function"&&typeof E.componentWillMount!="function"||(typeof E.componentWillMount=="function"&&E.componentWillMount(),typeof E.UNSAFE_componentWillMount=="function"&&E.UNSAFE_componentWillMount()),typeof E.componentDidMount=="function"&&(i.flags|=4194308)):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=j),E.props=c,E.state=j,E.context=ie,c=F):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{E=i.stateNode,hh(t,i),F=i.memoizedProps,ie=i.type===i.elementType?F:oi(i.type,F),E.props=ie,Me=i.pendingProps,ye=E.context,j=a.contextType,typeof j=="object"&&j!==null?j=$n(j):(j=An(a)?Rr:pn.current,j=ds(i,j));var Fe=a.getDerivedStateFromProps;(Se=typeof Fe=="function"||typeof E.getSnapshotBeforeUpdate=="function")||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(F!==Me||ye!==j)&&Bh(i,E,c,j),ar=!1,ye=i.memoizedState,E.state=ye,No(i,c,E,f);var Be=i.memoizedState;F!==Me||ye!==Be||Tn.current||ar?(typeof Fe=="function"&&(Hc(i,a,Fe,c),Be=i.memoizedState),(ie=ar||Oh(i,a,ie,c,ye,Be,j)||!1)?(Se||typeof E.UNSAFE_componentWillUpdate!="function"&&typeof E.componentWillUpdate!="function"||(typeof E.componentWillUpdate=="function"&&E.componentWillUpdate(c,Be,j),typeof E.UNSAFE_componentWillUpdate=="function"&&E.UNSAFE_componentWillUpdate(c,Be,j)),typeof E.componentDidUpdate=="function"&&(i.flags|=4),typeof E.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof E.componentDidUpdate!="function"||F===t.memoizedProps&&ye===t.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||F===t.memoizedProps&&ye===t.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Be),E.props=c,E.state=Be,E.context=j,c=ie):(typeof E.componentDidUpdate!="function"||F===t.memoizedProps&&ye===t.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||F===t.memoizedProps&&ye===t.memoizedState||(i.flags|=1024),c=!1)}return Yc(t,i,a,c,x,f)}function Yc(t,i,a,c,f,x){Kh(t,i);var E=(i.flags&128)!==0;if(!c&&!E)return f&&nh(i,a,!1),Fi(t,i,x);c=i.stateNode,Yg.current=i;var F=E&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,t!==null&&E?(i.child=ms(i,t.child,null,x),i.child=ms(i,null,F,x)):Sn(t,i,F,x),i.memoizedState=c.state,f&&nh(i,a,!0),i.child}function Qh(t){var i=t.stateNode;i.pendingContext?eh(t,i.pendingContext,i.pendingContext!==i.context):i.context&&eh(t,i.context,!1),Pc(t,i.containerInfo)}function Jh(t,i,a,c,f){return ps(),wc(f),i.flags|=256,Sn(t,i,a,c),i.child}var $c={dehydrated:null,treeContext:null,retryLane:0};function Kc(t){return{baseLanes:t,cachePool:null,transitions:null}}function ep(t,i,a){var c=i.pendingProps,f=zt.current,x=!1,E=(i.flags&128)!==0,F;if((F=E)||(F=t!==null&&t.memoizedState===null?!1:(f&2)!==0),F?(x=!0,i.flags&=-129):(t===null||t.memoizedState!==null)&&(f|=1),Ut(zt,f&1),t===null)return Ec(i),t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((i.mode&1)===0?i.lanes=1:t.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(E=c.children,t=c.fallback,x?(c=i.mode,x=i.child,E={mode:"hidden",children:E},(c&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=E):x=$o(E,c,0,null),t=Br(t,c,a,null),x.return=i,t.return=i,x.sibling=t,i.child=x,i.child.memoizedState=Kc(a),i.memoizedState=$c,t):Zc(i,E));if(f=t.memoizedState,f!==null&&(F=f.dehydrated,F!==null))return $g(t,i,E,c,F,f,a);if(x){x=c.fallback,E=i.mode,f=t.child,F=f.sibling;var j={mode:"hidden",children:c.children};return(E&1)===0&&i.child!==f?(c=i.child,c.childLanes=0,c.pendingProps=j,i.deletions=null):(c=hr(f,j),c.subtreeFlags=f.subtreeFlags&14680064),F!==null?x=hr(F,x):(x=Br(x,E,a,null),x.flags|=2),x.return=i,c.return=i,c.sibling=x,i.child=c,c=x,x=i.child,E=t.child.memoizedState,E=E===null?Kc(a):{baseLanes:E.baseLanes|a,cachePool:null,transitions:E.transitions},x.memoizedState=E,x.childLanes=t.childLanes&~a,i.memoizedState=$c,c}return x=t.child,t=x.sibling,c=hr(x,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,t!==null&&(a=i.deletions,a===null?(i.deletions=[t],i.flags|=16):a.push(t)),i.child=c,i.memoizedState=null,c}function Zc(t,i){return i=$o({mode:"visible",children:i},t.mode,0,null),i.return=t,t.child=i}function Fo(t,i,a,c){return c!==null&&wc(c),ms(i,t.child,null,a),t=Zc(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function $g(t,i,a,c,f,x,E){if(a)return i.flags&256?(i.flags&=-257,c=Wc(Error(n(422))),Fo(t,i,E,c)):i.memoizedState!==null?(i.child=t.child,i.flags|=128,null):(x=c.fallback,f=i.mode,c=$o({mode:"visible",children:c.children},f,0,null),x=Br(x,f,E,null),x.flags|=2,c.return=i,x.return=i,c.sibling=x,i.child=c,(i.mode&1)!==0&&ms(i,t.child,null,E),i.child.memoizedState=Kc(E),i.memoizedState=$c,x);if((i.mode&1)===0)return Fo(t,i,E,null);if(f.data==="$!"){if(c=f.nextSibling&&f.nextSibling.dataset,c)var F=c.dgst;return c=F,x=Error(n(419)),c=Wc(x,c,void 0),Fo(t,i,E,c)}if(F=(E&t.childLanes)!==0,Nn||F){if(c=nn,c!==null){switch(E&-E){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(c.suspendedLanes|E))!==0?0:f,f!==0&&f!==x.retryLane&&(x.retryLane=f,Ii(t,f),ui(c,t,f,-1))}return hu(),c=Wc(Error(n(421))),Fo(t,i,E,c)}return f.data==="$?"?(i.flags|=128,i.child=t.child,i=l0.bind(null,t),f._reactRetry=i,null):(t=x.treeContext,jn=nr(f.nextSibling),On=i,jt=!0,ai=null,t!==null&&(qn[Yn++]=Di,qn[Yn++]=Li,qn[Yn++]=Pr,Di=t.id,Li=t.overflow,Pr=i),i=Zc(i,c.children),i.flags|=4096,i)}function tp(t,i,a){t.lanes|=i;var c=t.alternate;c!==null&&(c.lanes|=i),Nc(t.return,i,a)}function Qc(t,i,a,c,f){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:f}:(x.isBackwards=i,x.rendering=null,x.renderingStartTime=0,x.last=c,x.tail=a,x.tailMode=f)}function np(t,i,a){var c=i.pendingProps,f=c.revealOrder,x=c.tail;if(Sn(t,i,c.children,a),c=zt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&tp(t,a,i);else if(t.tag===19)tp(t,a,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}c&=1}if(Ut(zt,c),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(a=i.child,f=null;a!==null;)t=a.alternate,t!==null&&Co(t)===null&&(f=a),a=a.sibling;a=f,a===null?(f=i.child,i.child=null):(f=a.sibling,a.sibling=null),Qc(i,!1,f,a,x);break;case"backwards":for(a=null,f=i.child,i.child=null;f!==null;){if(t=f.alternate,t!==null&&Co(t)===null){i.child=f;break}t=f.sibling,f.sibling=a,a=f,f=t}Qc(i,!0,a,null,x);break;case"together":Qc(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function ko(t,i){(i.mode&1)===0&&t!==null&&(t.alternate=null,i.alternate=null,i.flags|=2)}function Fi(t,i,a){if(t!==null&&(i.dependencies=t.dependencies),Fr|=i.lanes,(a&i.childLanes)===0)return null;if(t!==null&&i.child!==t.child)throw Error(n(153));if(i.child!==null){for(t=i.child,a=hr(t,t.pendingProps),i.child=a,a.return=i;t.sibling!==null;)t=t.sibling,a=a.sibling=hr(t,t.pendingProps),a.return=i;a.sibling=null}return i.child}function Kg(t,i,a){switch(i.tag){case 3:Qh(i),ps();break;case 5:xh(i);break;case 1:An(i.type)&&_o(i);break;case 4:Pc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,f=i.memoizedProps.value;Ut(bo,c._currentValue),c._currentValue=f;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Ut(zt,zt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?ep(t,i,a):(Ut(zt,zt.current&1),t=Fi(t,i,a),t!==null?t.sibling:null);Ut(zt,zt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(t.flags&128)!==0){if(c)return np(t,i,a);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),Ut(zt,zt.current),c)break;return null;case 22:case 23:return i.lanes=0,$h(t,i,a)}return Fi(t,i,a)}var ip,Jc,rp,sp;ip=function(t,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)t.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Jc=function(){},rp=function(t,i,a,c){var f=t.memoizedProps;if(f!==c){t=i.stateNode,Ir(Mi.current);var x=null;switch(a){case"input":f=W(t,f),c=W(t,c),x=[];break;case"select":f=le({},f,{value:void 0}),c=le({},c,{value:void 0}),x=[];break;case"textarea":f=T(t,f),c=T(t,c),x=[];break;default:typeof f.onClick!="function"&&typeof c.onClick=="function"&&(t.onclick=xo)}ut(a,c);var E;a=null;for(ie in f)if(!c.hasOwnProperty(ie)&&f.hasOwnProperty(ie)&&f[ie]!=null)if(ie==="style"){var F=f[ie];for(E in F)F.hasOwnProperty(E)&&(a||(a={}),a[E]="")}else ie!=="dangerouslySetInnerHTML"&&ie!=="children"&&ie!=="suppressContentEditableWarning"&&ie!=="suppressHydrationWarning"&&ie!=="autoFocus"&&(l.hasOwnProperty(ie)?x||(x=[]):(x=x||[]).push(ie,null));for(ie in c){var j=c[ie];if(F=f!=null?f[ie]:void 0,c.hasOwnProperty(ie)&&j!==F&&(j!=null||F!=null))if(ie==="style")if(F){for(E in F)!F.hasOwnProperty(E)||j&&j.hasOwnProperty(E)||(a||(a={}),a[E]="");for(E in j)j.hasOwnProperty(E)&&F[E]!==j[E]&&(a||(a={}),a[E]=j[E])}else a||(x||(x=[]),x.push(ie,a)),a=j;else ie==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,F=F?F.__html:void 0,j!=null&&F!==j&&(x=x||[]).push(ie,j)):ie==="children"?typeof j!="string"&&typeof j!="number"||(x=x||[]).push(ie,""+j):ie!=="suppressContentEditableWarning"&&ie!=="suppressHydrationWarning"&&(l.hasOwnProperty(ie)?(j!=null&&ie==="onScroll"&&Ft("scroll",t),x||F===j||(x=[])):(x=x||[]).push(ie,j))}a&&(x=x||[]).push("style",a);var ie=x;(i.updateQueue=ie)&&(i.flags|=4)}},sp=function(t,i,a,c){a!==c&&(i.flags|=4)};function Aa(t,i){if(!jt)switch(t.tailMode){case"hidden":i=t.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:c.sibling=null}}function xn(t){var i=t.alternate!==null&&t.alternate.child===t.child,a=0,c=0;if(i)for(var f=t.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags&14680064,c|=f.flags&14680064,f.return=t,f=f.sibling;else for(f=t.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags,c|=f.flags,f.return=t,f=f.sibling;return t.subtreeFlags|=c,t.childLanes=a,i}function Zg(t,i,a){var c=i.pendingProps;switch(Sc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return xn(i),null;case 1:return An(i.type)&&vo(),xn(i),null;case 3:return c=i.stateNode,vs(),kt(Tn),kt(pn),Ic(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(t===null||t.child===null)&&(Eo(i)?i.flags|=4:t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ai!==null&&(uu(ai),ai=null))),Jc(t,i),xn(i),null;case 5:Dc(i);var f=Ir(Ma.current);if(a=i.type,t!==null&&i.stateNode!=null)rp(t,i,a,c,f),t.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(n(166));return xn(i),null}if(t=Ir(Mi.current),Eo(i)){c=i.stateNode,a=i.type;var x=i.memoizedProps;switch(c[Si]=i,c[ga]=x,t=(i.mode&1)!==0,a){case"dialog":Ft("cancel",c),Ft("close",c);break;case"iframe":case"object":case"embed":Ft("load",c);break;case"video":case"audio":for(f=0;f<pa.length;f++)Ft(pa[f],c);break;case"source":Ft("error",c);break;case"img":case"image":case"link":Ft("error",c),Ft("load",c);break;case"details":Ft("toggle",c);break;case"input":$t(c,x),Ft("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!x.multiple},Ft("invalid",c);break;case"textarea":J(c,x),Ft("invalid",c)}ut(a,x),f=null;for(var E in x)if(x.hasOwnProperty(E)){var F=x[E];E==="children"?typeof F=="string"?c.textContent!==F&&(x.suppressHydrationWarning!==!0&&mo(c.textContent,F,t),f=["children",F]):typeof F=="number"&&c.textContent!==""+F&&(x.suppressHydrationWarning!==!0&&mo(c.textContent,F,t),f=["children",""+F]):l.hasOwnProperty(E)&&F!=null&&E==="onScroll"&&Ft("scroll",c)}switch(a){case"input":Rt(c),Ze(c,x,!0);break;case"textarea":Rt(c),ve(c);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(c.onclick=xo)}c=f,i.updateQueue=c,c!==null&&(i.flags|=4)}else{E=f.nodeType===9?f:f.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=pe(a)),t==="http://www.w3.org/1999/xhtml"?a==="script"?(t=E.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof c.is=="string"?t=E.createElement(a,{is:c.is}):(t=E.createElement(a),a==="select"&&(E=t,c.multiple?E.multiple=!0:c.size&&(E.size=c.size))):t=E.createElementNS(t,a),t[Si]=i,t[ga]=c,ip(t,i,!1,!1),i.stateNode=t;e:{switch(E=nt(a,c),a){case"dialog":Ft("cancel",t),Ft("close",t),f=c;break;case"iframe":case"object":case"embed":Ft("load",t),f=c;break;case"video":case"audio":for(f=0;f<pa.length;f++)Ft(pa[f],t);f=c;break;case"source":Ft("error",t),f=c;break;case"img":case"image":case"link":Ft("error",t),Ft("load",t),f=c;break;case"details":Ft("toggle",t),f=c;break;case"input":$t(t,c),f=W(t,c),Ft("invalid",t);break;case"option":f=c;break;case"select":t._wrapperState={wasMultiple:!!c.multiple},f=le({},c,{value:void 0}),Ft("invalid",t);break;case"textarea":J(t,c),f=T(t,c),Ft("invalid",t);break;default:f=c}ut(a,f),F=f;for(x in F)if(F.hasOwnProperty(x)){var j=F[x];x==="style"?tt(t,j):x==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&Ie(t,j)):x==="children"?typeof j=="string"?(a!=="textarea"||j!=="")&&at(t,j):typeof j=="number"&&at(t,""+j):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(l.hasOwnProperty(x)?j!=null&&x==="onScroll"&&Ft("scroll",t):j!=null&&D(t,x,j,E))}switch(a){case"input":Rt(t),Ze(t,c,!1);break;case"textarea":Rt(t),ve(t);break;case"option":c.value!=null&&t.setAttribute("value",""+Pe(c.value));break;case"select":t.multiple=!!c.multiple,x=c.value,x!=null?P(t,!!c.multiple,x,!1):c.defaultValue!=null&&P(t,!!c.multiple,c.defaultValue,!0);break;default:typeof f.onClick=="function"&&(t.onclick=xo)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return xn(i),null;case 6:if(t&&i.stateNode!=null)sp(t,i,t.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(n(166));if(a=Ir(Ma.current),Ir(Mi.current),Eo(i)){if(c=i.stateNode,a=i.memoizedProps,c[Si]=i,(x=c.nodeValue!==a)&&(t=On,t!==null))switch(t.tag){case 3:mo(c.nodeValue,a,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&mo(c.nodeValue,a,(t.mode&1)!==0)}x&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Si]=i,i.stateNode=c}return xn(i),null;case 13:if(kt(zt),c=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(jt&&jn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)lh(),ps(),i.flags|=98560,x=!1;else if(x=Eo(i),c!==null&&c.dehydrated!==null){if(t===null){if(!x)throw Error(n(318));if(x=i.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(n(317));x[Si]=i}else ps(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;xn(i),x=!1}else ai!==null&&(uu(ai),ai=null),x=!0;if(!x)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(t!==null&&t.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(t===null||(zt.current&1)!==0?Qt===0&&(Qt=3):hu())),i.updateQueue!==null&&(i.flags|=4),xn(i),null);case 4:return vs(),Jc(t,i),t===null&&ma(i.stateNode.containerInfo),xn(i),null;case 10:return Ac(i.type._context),xn(i),null;case 17:return An(i.type)&&vo(),xn(i),null;case 19:if(kt(zt),x=i.memoizedState,x===null)return xn(i),null;if(c=(i.flags&128)!==0,E=x.rendering,E===null)if(c)Aa(x,!1);else{if(Qt!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(E=Co(t),E!==null){for(i.flags|=128,Aa(x,!1),c=E.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)x=a,t=c,x.flags&=14680066,E=x.alternate,E===null?(x.childLanes=0,x.lanes=t,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=E.childLanes,x.lanes=E.lanes,x.child=E.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=E.memoizedProps,x.memoizedState=E.memoizedState,x.updateQueue=E.updateQueue,x.type=E.type,t=E.dependencies,x.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),a=a.sibling;return Ut(zt,zt.current&1|2),i.child}t=t.sibling}x.tail!==null&&be()>Ms&&(i.flags|=128,c=!0,Aa(x,!1),i.lanes=4194304)}else{if(!c)if(t=Co(E),t!==null){if(i.flags|=128,c=!0,a=t.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Aa(x,!0),x.tail===null&&x.tailMode==="hidden"&&!E.alternate&&!jt)return xn(i),null}else 2*be()-x.renderingStartTime>Ms&&a!==1073741824&&(i.flags|=128,c=!0,Aa(x,!1),i.lanes=4194304);x.isBackwards?(E.sibling=i.child,i.child=E):(a=x.last,a!==null?a.sibling=E:i.child=E,x.last=E)}return x.tail!==null?(i=x.tail,x.rendering=i,x.tail=i.sibling,x.renderingStartTime=be(),i.sibling=null,a=zt.current,Ut(zt,c?a&1|2:a&1),i):(xn(i),null);case 22:case 23:return fu(),c=i.memoizedState!==null,t!==null&&t.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Bn&1073741824)!==0&&(xn(i),i.subtreeFlags&6&&(i.flags|=8192)):xn(i),null;case 24:return null;case 25:return null}throw Error(n(156,i.tag))}function Qg(t,i){switch(Sc(i),i.tag){case 1:return An(i.type)&&vo(),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return vs(),kt(Tn),kt(pn),Ic(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 5:return Dc(i),null;case 13:if(kt(zt),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(n(340));ps()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return kt(zt),null;case 4:return vs(),null;case 10:return Ac(i.type._context),null;case 22:case 23:return fu(),null;case 24:return null;default:return null}}var Oo=!1,gn=!1,Jg=typeof WeakSet=="function"?WeakSet:Set,je=null;function ys(t,i){var a=t.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){Gt(t,i,c)}else a.current=null}function eu(t,i,a){try{a()}catch(c){Gt(t,i,c)}}var ap=!1;function e0(t,i){if(fc=io,t=Of(),rc(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var f=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{a.nodeType,x.nodeType}catch{a=null;break e}var E=0,F=-1,j=-1,ie=0,Se=0,Me=t,ye=null;t:for(;;){for(var Fe;Me!==a||f!==0&&Me.nodeType!==3||(F=E+f),Me!==x||c!==0&&Me.nodeType!==3||(j=E+c),Me.nodeType===3&&(E+=Me.nodeValue.length),(Fe=Me.firstChild)!==null;)ye=Me,Me=Fe;for(;;){if(Me===t)break t;if(ye===a&&++ie===f&&(F=E),ye===x&&++Se===c&&(j=E),(Fe=Me.nextSibling)!==null)break;Me=ye,ye=Me.parentNode}Me=Fe}a=F===-1||j===-1?null:{start:F,end:j}}else a=null}a=a||{start:0,end:0}}else a=null;for(hc={focusedElem:t,selectionRange:a},io=!1,je=i;je!==null;)if(i=je,t=i.child,(i.subtreeFlags&1028)!==0&&t!==null)t.return=i,je=t;else for(;je!==null;){i=je;try{var Be=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Be!==null){var He=Be.memoizedProps,Xt=Be.memoizedState,$=i.stateNode,V=$.getSnapshotBeforeUpdate(i.elementType===i.type?He:oi(i.type,He),Xt);$.__reactInternalSnapshotBeforeUpdate=V}break;case 3:var Q=i.stateNode.containerInfo;Q.nodeType===1?Q.textContent="":Q.nodeType===9&&Q.documentElement&&Q.removeChild(Q.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(Ae){Gt(i,i.return,Ae)}if(t=i.sibling,t!==null){t.return=i.return,je=t;break}je=i.return}return Be=ap,ap=!1,Be}function Na(t,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var f=c=c.next;do{if((f.tag&t)===t){var x=f.destroy;f.destroy=void 0,x!==void 0&&eu(i,a,x)}f=f.next}while(f!==c)}}function jo(t,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&t)===t){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function tu(t){var i=t.ref;if(i!==null){var a=t.stateNode;switch(t.tag){case 5:t=a;break;default:t=a}typeof i=="function"?i(t):i.current=t}}function op(t){var i=t.alternate;i!==null&&(t.alternate=null,op(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&(delete i[Si],delete i[ga],delete i[gc],delete i[Fg],delete i[kg])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function lp(t){return t.tag===5||t.tag===3||t.tag===4}function cp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||lp(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function nu(t,i,a){var c=t.tag;if(c===5||c===6)t=t.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(t,i):a.insertBefore(t,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(t,a)):(i=a,i.appendChild(t)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=xo));else if(c!==4&&(t=t.child,t!==null))for(nu(t,i,a),t=t.sibling;t!==null;)nu(t,i,a),t=t.sibling}function iu(t,i,a){var c=t.tag;if(c===5||c===6)t=t.stateNode,i?a.insertBefore(t,i):a.appendChild(t);else if(c!==4&&(t=t.child,t!==null))for(iu(t,i,a),t=t.sibling;t!==null;)iu(t,i,a),t=t.sibling}var ln=null,li=!1;function lr(t,i,a){for(a=a.child;a!==null;)up(t,i,a),a=a.sibling}function up(t,i,a){if(vt&&typeof vt.onCommitFiberUnmount=="function")try{vt.onCommitFiberUnmount(Nt,a)}catch{}switch(a.tag){case 5:gn||ys(a,i);case 6:var c=ln,f=li;ln=null,lr(t,i,a),ln=c,li=f,ln!==null&&(li?(t=ln,a=a.stateNode,t.nodeType===8?t.parentNode.removeChild(a):t.removeChild(a)):ln.removeChild(a.stateNode));break;case 18:ln!==null&&(li?(t=ln,a=a.stateNode,t.nodeType===8?xc(t.parentNode,a):t.nodeType===1&&xc(t,a),aa(t)):xc(ln,a.stateNode));break;case 4:c=ln,f=li,ln=a.stateNode.containerInfo,li=!0,lr(t,i,a),ln=c,li=f;break;case 0:case 11:case 14:case 15:if(!gn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){f=c=c.next;do{var x=f,E=x.destroy;x=x.tag,E!==void 0&&((x&2)!==0||(x&4)!==0)&&eu(a,i,E),f=f.next}while(f!==c)}lr(t,i,a);break;case 1:if(!gn&&(ys(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(F){Gt(a,i,F)}lr(t,i,a);break;case 21:lr(t,i,a);break;case 22:a.mode&1?(gn=(c=gn)||a.memoizedState!==null,lr(t,i,a),gn=c):lr(t,i,a);break;default:lr(t,i,a)}}function dp(t){var i=t.updateQueue;if(i!==null){t.updateQueue=null;var a=t.stateNode;a===null&&(a=t.stateNode=new Jg),i.forEach(function(c){var f=c0.bind(null,t,c);a.has(c)||(a.add(c),c.then(f,f))})}}function ci(t,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var f=a[c];try{var x=t,E=i,F=E;e:for(;F!==null;){switch(F.tag){case 5:ln=F.stateNode,li=!1;break e;case 3:ln=F.stateNode.containerInfo,li=!0;break e;case 4:ln=F.stateNode.containerInfo,li=!0;break e}F=F.return}if(ln===null)throw Error(n(160));up(x,E,f),ln=null,li=!1;var j=f.alternate;j!==null&&(j.return=null),f.return=null}catch(ie){Gt(f,i,ie)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)fp(i,t),i=i.sibling}function fp(t,i){var a=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ci(i,t),wi(t),c&4){try{Na(3,t,t.return),jo(3,t)}catch(He){Gt(t,t.return,He)}try{Na(5,t,t.return)}catch(He){Gt(t,t.return,He)}}break;case 1:ci(i,t),wi(t),c&512&&a!==null&&ys(a,a.return);break;case 5:if(ci(i,t),wi(t),c&512&&a!==null&&ys(a,a.return),t.flags&32){var f=t.stateNode;try{at(f,"")}catch(He){Gt(t,t.return,He)}}if(c&4&&(f=t.stateNode,f!=null)){var x=t.memoizedProps,E=a!==null?a.memoizedProps:x,F=t.type,j=t.updateQueue;if(t.updateQueue=null,j!==null)try{F==="input"&&x.type==="radio"&&x.name!=null&&ft(f,x),nt(F,E);var ie=nt(F,x);for(E=0;E<j.length;E+=2){var Se=j[E],Me=j[E+1];Se==="style"?tt(f,Me):Se==="dangerouslySetInnerHTML"?Ie(f,Me):Se==="children"?at(f,Me):D(f,Se,Me,ie)}switch(F){case"input":ct(f,x);break;case"textarea":xe(f,x);break;case"select":var ye=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!x.multiple;var Fe=x.value;Fe!=null?P(f,!!x.multiple,Fe,!1):ye!==!!x.multiple&&(x.defaultValue!=null?P(f,!!x.multiple,x.defaultValue,!0):P(f,!!x.multiple,x.multiple?[]:"",!1))}f[ga]=x}catch(He){Gt(t,t.return,He)}}break;case 6:if(ci(i,t),wi(t),c&4){if(t.stateNode===null)throw Error(n(162));f=t.stateNode,x=t.memoizedProps;try{f.nodeValue=x}catch(He){Gt(t,t.return,He)}}break;case 3:if(ci(i,t),wi(t),c&4&&a!==null&&a.memoizedState.isDehydrated)try{aa(i.containerInfo)}catch(He){Gt(t,t.return,He)}break;case 4:ci(i,t),wi(t);break;case 13:ci(i,t),wi(t),f=t.child,f.flags&8192&&(x=f.memoizedState!==null,f.stateNode.isHidden=x,!x||f.alternate!==null&&f.alternate.memoizedState!==null||(au=be())),c&4&&dp(t);break;case 22:if(Se=a!==null&&a.memoizedState!==null,t.mode&1?(gn=(ie=gn)||Se,ci(i,t),gn=ie):ci(i,t),wi(t),c&8192){if(ie=t.memoizedState!==null,(t.stateNode.isHidden=ie)&&!Se&&(t.mode&1)!==0)for(je=t,Se=t.child;Se!==null;){for(Me=je=Se;je!==null;){switch(ye=je,Fe=ye.child,ye.tag){case 0:case 11:case 14:case 15:Na(4,ye,ye.return);break;case 1:ys(ye,ye.return);var Be=ye.stateNode;if(typeof Be.componentWillUnmount=="function"){c=ye,a=ye.return;try{i=c,Be.props=i.memoizedProps,Be.state=i.memoizedState,Be.componentWillUnmount()}catch(He){Gt(c,a,He)}}break;case 5:ys(ye,ye.return);break;case 22:if(ye.memoizedState!==null){mp(Me);continue}}Fe!==null?(Fe.return=ye,je=Fe):mp(Me)}Se=Se.sibling}e:for(Se=null,Me=t;;){if(Me.tag===5){if(Se===null){Se=Me;try{f=Me.stateNode,ie?(x=f.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(F=Me.stateNode,j=Me.memoizedProps.style,E=j!=null&&j.hasOwnProperty("display")?j.display:null,F.style.display=Qe("display",E))}catch(He){Gt(t,t.return,He)}}}else if(Me.tag===6){if(Se===null)try{Me.stateNode.nodeValue=ie?"":Me.memoizedProps}catch(He){Gt(t,t.return,He)}}else if((Me.tag!==22&&Me.tag!==23||Me.memoizedState===null||Me===t)&&Me.child!==null){Me.child.return=Me,Me=Me.child;continue}if(Me===t)break e;for(;Me.sibling===null;){if(Me.return===null||Me.return===t)break e;Se===Me&&(Se=null),Me=Me.return}Se===Me&&(Se=null),Me.sibling.return=Me.return,Me=Me.sibling}}break;case 19:ci(i,t),wi(t),c&4&&dp(t);break;case 21:break;default:ci(i,t),wi(t)}}function wi(t){var i=t.flags;if(i&2){try{e:{for(var a=t.return;a!==null;){if(lp(a)){var c=a;break e}a=a.return}throw Error(n(160))}switch(c.tag){case 5:var f=c.stateNode;c.flags&32&&(at(f,""),c.flags&=-33);var x=cp(t);iu(t,x,f);break;case 3:case 4:var E=c.stateNode.containerInfo,F=cp(t);nu(t,F,E);break;default:throw Error(n(161))}}catch(j){Gt(t,t.return,j)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function t0(t,i,a){je=t,hp(t)}function hp(t,i,a){for(var c=(t.mode&1)!==0;je!==null;){var f=je,x=f.child;if(f.tag===22&&c){var E=f.memoizedState!==null||Oo;if(!E){var F=f.alternate,j=F!==null&&F.memoizedState!==null||gn;F=Oo;var ie=gn;if(Oo=E,(gn=j)&&!ie)for(je=f;je!==null;)E=je,j=E.child,E.tag===22&&E.memoizedState!==null?xp(f):j!==null?(j.return=E,je=j):xp(f);for(;x!==null;)je=x,hp(x),x=x.sibling;je=f,Oo=F,gn=ie}pp(t)}else(f.subtreeFlags&8772)!==0&&x!==null?(x.return=f,je=x):pp(t)}}function pp(t){for(;je!==null;){var i=je;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:gn||jo(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!gn)if(a===null)c.componentDidMount();else{var f=i.elementType===i.type?a.memoizedProps:oi(i.type,a.memoizedProps);c.componentDidUpdate(f,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var x=i.updateQueue;x!==null&&mh(i,x,c);break;case 3:var E=i.updateQueue;if(E!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}mh(i,E,a)}break;case 5:var F=i.stateNode;if(a===null&&i.flags&4){a=F;var j=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&a.focus();break;case"img":j.src&&(a.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ie=i.alternate;if(ie!==null){var Se=ie.memoizedState;if(Se!==null){var Me=Se.dehydrated;Me!==null&&aa(Me)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}gn||i.flags&512&&tu(i)}catch(ye){Gt(i,i.return,ye)}}if(i===t){je=null;break}if(a=i.sibling,a!==null){a.return=i.return,je=a;break}je=i.return}}function mp(t){for(;je!==null;){var i=je;if(i===t){je=null;break}var a=i.sibling;if(a!==null){a.return=i.return,je=a;break}je=i.return}}function xp(t){for(;je!==null;){var i=je;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{jo(4,i)}catch(j){Gt(i,a,j)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var f=i.return;try{c.componentDidMount()}catch(j){Gt(i,f,j)}}var x=i.return;try{tu(i)}catch(j){Gt(i,x,j)}break;case 5:var E=i.return;try{tu(i)}catch(j){Gt(i,E,j)}}}catch(j){Gt(i,i.return,j)}if(i===t){je=null;break}var F=i.sibling;if(F!==null){F.return=i.return,je=F;break}je=i.return}}var n0=Math.ceil,Bo=C.ReactCurrentDispatcher,ru=C.ReactCurrentOwner,Zn=C.ReactCurrentBatchConfig,Et=0,nn=null,qt=null,cn=0,Bn=0,Ss=ir(0),Qt=0,Ca=null,Fr=0,zo=0,su=0,Ra=null,Cn=null,au=0,Ms=1/0,ki=null,Vo=!1,ou=null,cr=null,Ho=!1,ur=null,Go=0,Pa=0,lu=null,Wo=-1,Xo=0;function Mn(){return(Et&6)!==0?be():Wo!==-1?Wo:Wo=be()}function dr(t){return(t.mode&1)===0?1:(Et&2)!==0&&cn!==0?cn&-cn:jg.transition!==null?(Xo===0&&(Xo=yn()),Xo):(t=Dt,t!==0||(t=window.event,t=t===void 0?16:vf(t.type)),t)}function ui(t,i,a,c){if(50<Pa)throw Pa=0,lu=null,Error(n(185));bn(t,a,c),((Et&2)===0||t!==nn)&&(t===nn&&((Et&2)===0&&(zo|=a),Qt===4&&fr(t,cn)),Rn(t,c),a===1&&Et===0&&(i.mode&1)===0&&(Ms=be()+500,yo&&sr()))}function Rn(t,i){var a=t.callbackNode;Wn(t,i);var c=yi(t,t===nn?cn:0);if(c===0)a!==null&&oe(a),t.callbackNode=null,t.callbackPriority=0;else if(i=c&-c,t.callbackPriority!==i){if(a!=null&&oe(a),i===1)t.tag===0?Og(vp.bind(null,t)):ih(vp.bind(null,t)),Ig(function(){(Et&6)===0&&sr()}),a=null;else{switch(uf(c)){case 1:a=Ve;break;case 4:a=rt;break;case 16:a=ot;break;case 536870912:a=_t;break;default:a=ot}a=Tp(a,gp.bind(null,t))}t.callbackPriority=i,t.callbackNode=a}}function gp(t,i){if(Wo=-1,Xo=0,(Et&6)!==0)throw Error(n(327));var a=t.callbackNode;if(Es()&&t.callbackNode!==a)return null;var c=yi(t,t===nn?cn:0);if(c===0)return null;if((c&30)!==0||(c&t.expiredLanes)!==0||i)i=qo(t,c);else{i=c;var f=Et;Et|=2;var x=yp();(nn!==t||cn!==i)&&(ki=null,Ms=be()+500,Or(t,i));do try{s0();break}catch(F){_p(t,F)}while(!0);Tc(),Bo.current=x,Et=f,qt!==null?i=0:(nn=null,cn=0,i=Qt)}if(i!==0){if(i===2&&(f=Ci(t),f!==0&&(c=f,i=cu(t,f))),i===1)throw a=Ca,Or(t,0),fr(t,c),Rn(t,be()),a;if(i===6)fr(t,c);else{if(f=t.current.alternate,(c&30)===0&&!i0(f)&&(i=qo(t,c),i===2&&(x=Ci(t),x!==0&&(c=x,i=cu(t,x))),i===1))throw a=Ca,Or(t,0),fr(t,c),Rn(t,be()),a;switch(t.finishedWork=f,t.finishedLanes=c,i){case 0:case 1:throw Error(n(345));case 2:jr(t,Cn,ki);break;case 3:if(fr(t,c),(c&130023424)===c&&(i=au+500-be(),10<i)){if(yi(t,0)!==0)break;if(f=t.suspendedLanes,(f&c)!==c){Mn(),t.pingedLanes|=t.suspendedLanes&f;break}t.timeoutHandle=mc(jr.bind(null,t,Cn,ki),i);break}jr(t,Cn,ki);break;case 4:if(fr(t,c),(c&4194240)===c)break;for(i=t.eventTimes,f=-1;0<c;){var E=31-dt(c);x=1<<E,E=i[E],E>f&&(f=E),c&=~x}if(c=f,c=be()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*n0(c/1960))-c,10<c){t.timeoutHandle=mc(jr.bind(null,t,Cn,ki),c);break}jr(t,Cn,ki);break;case 5:jr(t,Cn,ki);break;default:throw Error(n(329))}}}return Rn(t,be()),t.callbackNode===a?gp.bind(null,t):null}function cu(t,i){var a=Ra;return t.current.memoizedState.isDehydrated&&(Or(t,i).flags|=256),t=qo(t,i),t!==2&&(i=Cn,Cn=a,i!==null&&uu(i)),t}function uu(t){Cn===null?Cn=t:Cn.push.apply(Cn,t)}function i0(t){for(var i=t;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var f=a[c],x=f.getSnapshot;f=f.value;try{if(!si(x(),f))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function fr(t,i){for(i&=~su,i&=~zo,t.suspendedLanes|=i,t.pingedLanes&=~i,t=t.expirationTimes;0<i;){var a=31-dt(i),c=1<<a;t[a]=-1,i&=~c}}function vp(t){if((Et&6)!==0)throw Error(n(327));Es();var i=yi(t,0);if((i&1)===0)return Rn(t,be()),null;var a=qo(t,i);if(t.tag!==0&&a===2){var c=Ci(t);c!==0&&(i=c,a=cu(t,c))}if(a===1)throw a=Ca,Or(t,0),fr(t,i),Rn(t,be()),a;if(a===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=i,jr(t,Cn,ki),Rn(t,be()),null}function du(t,i){var a=Et;Et|=1;try{return t(i)}finally{Et=a,Et===0&&(Ms=be()+500,yo&&sr())}}function kr(t){ur!==null&&ur.tag===0&&(Et&6)===0&&Es();var i=Et;Et|=1;var a=Zn.transition,c=Dt;try{if(Zn.transition=null,Dt=1,t)return t()}finally{Dt=c,Zn.transition=a,Et=i,(Et&6)===0&&sr()}}function fu(){Bn=Ss.current,kt(Ss)}function Or(t,i){t.finishedWork=null,t.finishedLanes=0;var a=t.timeoutHandle;if(a!==-1&&(t.timeoutHandle=-1,Lg(a)),qt!==null)for(a=qt.return;a!==null;){var c=a;switch(Sc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&vo();break;case 3:vs(),kt(Tn),kt(pn),Ic();break;case 5:Dc(c);break;case 4:vs();break;case 13:kt(zt);break;case 19:kt(zt);break;case 10:Ac(c.type._context);break;case 22:case 23:fu()}a=a.return}if(nn=t,qt=t=hr(t.current,null),cn=Bn=i,Qt=0,Ca=null,su=zo=Fr=0,Cn=Ra=null,Lr!==null){for(i=0;i<Lr.length;i++)if(a=Lr[i],c=a.interleaved,c!==null){a.interleaved=null;var f=c.next,x=a.pending;if(x!==null){var E=x.next;x.next=f,c.next=E}a.pending=c}Lr=null}return t}function _p(t,i){do{var a=qt;try{if(Tc(),Ro.current=Io,Po){for(var c=Vt.memoizedState;c!==null;){var f=c.queue;f!==null&&(f.pending=null),c=c.next}Po=!1}if(Ur=0,tn=Zt=Vt=null,Ea=!1,wa=0,ru.current=null,a===null||a.return===null){Qt=1,Ca=i,qt=null;break}e:{var x=t,E=a.return,F=a,j=i;if(i=cn,F.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var ie=j,Se=F,Me=Se.tag;if((Se.mode&1)===0&&(Me===0||Me===11||Me===15)){var ye=Se.alternate;ye?(Se.updateQueue=ye.updateQueue,Se.memoizedState=ye.memoizedState,Se.lanes=ye.lanes):(Se.updateQueue=null,Se.memoizedState=null)}var Fe=Gh(E);if(Fe!==null){Fe.flags&=-257,Wh(Fe,E,F,x,i),Fe.mode&1&&Hh(x,ie,i),i=Fe,j=ie;var Be=i.updateQueue;if(Be===null){var He=new Set;He.add(j),i.updateQueue=He}else Be.add(j);break e}else{if((i&1)===0){Hh(x,ie,i),hu();break e}j=Error(n(426))}}else if(jt&&F.mode&1){var Xt=Gh(E);if(Xt!==null){(Xt.flags&65536)===0&&(Xt.flags|=256),Wh(Xt,E,F,x,i),wc(_s(j,F));break e}}x=j=_s(j,F),Qt!==4&&(Qt=2),Ra===null?Ra=[x]:Ra.push(x),x=E;do{switch(x.tag){case 3:x.flags|=65536,i&=-i,x.lanes|=i;var $=zh(x,j,i);ph(x,$);break e;case 1:F=j;var V=x.type,Q=x.stateNode;if((x.flags&128)===0&&(typeof V.getDerivedStateFromError=="function"||Q!==null&&typeof Q.componentDidCatch=="function"&&(cr===null||!cr.has(Q)))){x.flags|=65536,i&=-i,x.lanes|=i;var Ae=Vh(x,F,i);ph(x,Ae);break e}}x=x.return}while(x!==null)}Mp(a)}catch(qe){i=qe,qt===a&&a!==null&&(qt=a=a.return);continue}break}while(!0)}function yp(){var t=Bo.current;return Bo.current=Io,t===null?Io:t}function hu(){(Qt===0||Qt===3||Qt===2)&&(Qt=4),nn===null||(Fr&268435455)===0&&(zo&268435455)===0||fr(nn,cn)}function qo(t,i){var a=Et;Et|=2;var c=yp();(nn!==t||cn!==i)&&(ki=null,Or(t,i));do try{r0();break}catch(f){_p(t,f)}while(!0);if(Tc(),Et=a,Bo.current=c,qt!==null)throw Error(n(261));return nn=null,cn=0,Qt}function r0(){for(;qt!==null;)Sp(qt)}function s0(){for(;qt!==null&&!q();)Sp(qt)}function Sp(t){var i=bp(t.alternate,t,Bn);t.memoizedProps=t.pendingProps,i===null?Mp(t):qt=i,ru.current=null}function Mp(t){var i=t;do{var a=i.alternate;if(t=i.return,(i.flags&32768)===0){if(a=Zg(a,i,Bn),a!==null){qt=a;return}}else{if(a=Qg(a,i),a!==null){a.flags&=32767,qt=a;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Qt=6,qt=null;return}}if(i=i.sibling,i!==null){qt=i;return}qt=i=t}while(i!==null);Qt===0&&(Qt=5)}function jr(t,i,a){var c=Dt,f=Zn.transition;try{Zn.transition=null,Dt=1,a0(t,i,a,c)}finally{Zn.transition=f,Dt=c}return null}function a0(t,i,a,c){do Es();while(ur!==null);if((Et&6)!==0)throw Error(n(327));a=t.finishedWork;var f=t.finishedLanes;if(a===null)return null;if(t.finishedWork=null,t.finishedLanes=0,a===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var x=a.lanes|a.childLanes;if(eo(t,x),t===nn&&(qt=nn=null,cn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Ho||(Ho=!0,Tp(ot,function(){return Es(),null})),x=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||x){x=Zn.transition,Zn.transition=null;var E=Dt;Dt=1;var F=Et;Et|=4,ru.current=null,e0(t,a),fp(a,t),Tg(hc),io=!!fc,hc=fc=null,t.current=a,t0(a),Ne(),Et=F,Dt=E,Zn.transition=x}else t.current=a;if(Ho&&(Ho=!1,ur=t,Go=f),x=t.pendingLanes,x===0&&(cr=null),fn(a.stateNode),Rn(t,be()),i!==null)for(c=t.onRecoverableError,a=0;a<i.length;a++)f=i[a],c(f.value,{componentStack:f.stack,digest:f.digest});if(Vo)throw Vo=!1,t=ou,ou=null,t;return(Go&1)!==0&&t.tag!==0&&Es(),x=t.pendingLanes,(x&1)!==0?t===lu?Pa++:(Pa=0,lu=t):Pa=0,sr(),null}function Es(){if(ur!==null){var t=uf(Go),i=Zn.transition,a=Dt;try{if(Zn.transition=null,Dt=16>t?16:t,ur===null)var c=!1;else{if(t=ur,ur=null,Go=0,(Et&6)!==0)throw Error(n(331));var f=Et;for(Et|=4,je=t.current;je!==null;){var x=je,E=x.child;if((je.flags&16)!==0){var F=x.deletions;if(F!==null){for(var j=0;j<F.length;j++){var ie=F[j];for(je=ie;je!==null;){var Se=je;switch(Se.tag){case 0:case 11:case 15:Na(8,Se,x)}var Me=Se.child;if(Me!==null)Me.return=Se,je=Me;else for(;je!==null;){Se=je;var ye=Se.sibling,Fe=Se.return;if(op(Se),Se===ie){je=null;break}if(ye!==null){ye.return=Fe,je=ye;break}je=Fe}}}var Be=x.alternate;if(Be!==null){var He=Be.child;if(He!==null){Be.child=null;do{var Xt=He.sibling;He.sibling=null,He=Xt}while(He!==null)}}je=x}}if((x.subtreeFlags&2064)!==0&&E!==null)E.return=x,je=E;else e:for(;je!==null;){if(x=je,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:Na(9,x,x.return)}var $=x.sibling;if($!==null){$.return=x.return,je=$;break e}je=x.return}}var V=t.current;for(je=V;je!==null;){E=je;var Q=E.child;if((E.subtreeFlags&2064)!==0&&Q!==null)Q.return=E,je=Q;else e:for(E=V;je!==null;){if(F=je,(F.flags&2048)!==0)try{switch(F.tag){case 0:case 11:case 15:jo(9,F)}}catch(qe){Gt(F,F.return,qe)}if(F===E){je=null;break e}var Ae=F.sibling;if(Ae!==null){Ae.return=F.return,je=Ae;break e}je=F.return}}if(Et=f,sr(),vt&&typeof vt.onPostCommitFiberRoot=="function")try{vt.onPostCommitFiberRoot(Nt,t)}catch{}c=!0}return c}finally{Dt=a,Zn.transition=i}}return!1}function Ep(t,i,a){i=_s(a,i),i=zh(t,i,1),t=or(t,i,1),i=Mn(),t!==null&&(bn(t,1,i),Rn(t,i))}function Gt(t,i,a){if(t.tag===3)Ep(t,t,a);else for(;i!==null;){if(i.tag===3){Ep(i,t,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(cr===null||!cr.has(c))){t=_s(a,t),t=Vh(i,t,1),i=or(i,t,1),t=Mn(),i!==null&&(bn(i,1,t),Rn(i,t));break}}i=i.return}}function o0(t,i,a){var c=t.pingCache;c!==null&&c.delete(i),i=Mn(),t.pingedLanes|=t.suspendedLanes&a,nn===t&&(cn&a)===a&&(Qt===4||Qt===3&&(cn&130023424)===cn&&500>be()-au?Or(t,0):su|=a),Rn(t,i)}function wp(t,i){i===0&&((t.mode&1)===0?i=1:(i=ri,ri<<=1,(ri&130023424)===0&&(ri=4194304)));var a=Mn();t=Ii(t,i),t!==null&&(bn(t,i,a),Rn(t,a))}function l0(t){var i=t.memoizedState,a=0;i!==null&&(a=i.retryLane),wp(t,a)}function c0(t,i){var a=0;switch(t.tag){case 13:var c=t.stateNode,f=t.memoizedState;f!==null&&(a=f.retryLane);break;case 19:c=t.stateNode;break;default:throw Error(n(314))}c!==null&&c.delete(i),wp(t,a)}var bp;bp=function(t,i,a){if(t!==null)if(t.memoizedProps!==i.pendingProps||Tn.current)Nn=!0;else{if((t.lanes&a)===0&&(i.flags&128)===0)return Nn=!1,Kg(t,i,a);Nn=(t.flags&131072)!==0}else Nn=!1,jt&&(i.flags&1048576)!==0&&rh(i,Mo,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;ko(t,i),t=i.pendingProps;var f=ds(i,pn.current);gs(i,a),f=kc(null,i,c,t,f,a);var x=Oc();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,An(c)?(x=!0,_o(i)):x=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Rc(i),f.updater=Uo,i.stateNode=f,f._reactInternals=i,Gc(i,c,t,a),i=Yc(null,i,c,!0,x,a)):(i.tag=0,jt&&x&&yc(i),Sn(null,i,f,a),i=i.child),i;case 16:c=i.elementType;e:{switch(ko(t,i),t=i.pendingProps,f=c._init,c=f(c._payload),i.type=c,f=i.tag=d0(c),t=oi(c,t),f){case 0:i=qc(null,i,c,t,a);break e;case 1:i=Zh(null,i,c,t,a);break e;case 11:i=Xh(null,i,c,t,a);break e;case 14:i=qh(null,i,c,oi(c.type,t),a);break e}throw Error(n(306,c,""))}return i;case 0:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:oi(c,f),qc(t,i,c,f,a);case 1:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:oi(c,f),Zh(t,i,c,f,a);case 3:e:{if(Qh(i),t===null)throw Error(n(387));c=i.pendingProps,x=i.memoizedState,f=x.element,hh(t,i),No(i,c,null,a);var E=i.memoizedState;if(c=E.element,x.isDehydrated)if(x={element:c,isDehydrated:!1,cache:E.cache,pendingSuspenseBoundaries:E.pendingSuspenseBoundaries,transitions:E.transitions},i.updateQueue.baseState=x,i.memoizedState=x,i.flags&256){f=_s(Error(n(423)),i),i=Jh(t,i,c,a,f);break e}else if(c!==f){f=_s(Error(n(424)),i),i=Jh(t,i,c,a,f);break e}else for(jn=nr(i.stateNode.containerInfo.firstChild),On=i,jt=!0,ai=null,a=dh(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(ps(),c===f){i=Fi(t,i,a);break e}Sn(t,i,c,a)}i=i.child}return i;case 5:return xh(i),t===null&&Ec(i),c=i.type,f=i.pendingProps,x=t!==null?t.memoizedProps:null,E=f.children,pc(c,f)?E=null:x!==null&&pc(c,x)&&(i.flags|=32),Kh(t,i),Sn(t,i,E,a),i.child;case 6:return t===null&&Ec(i),null;case 13:return ep(t,i,a);case 4:return Pc(i,i.stateNode.containerInfo),c=i.pendingProps,t===null?i.child=ms(i,null,c,a):Sn(t,i,c,a),i.child;case 11:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:oi(c,f),Xh(t,i,c,f,a);case 7:return Sn(t,i,i.pendingProps,a),i.child;case 8:return Sn(t,i,i.pendingProps.children,a),i.child;case 12:return Sn(t,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,f=i.pendingProps,x=i.memoizedProps,E=f.value,Ut(bo,c._currentValue),c._currentValue=E,x!==null)if(si(x.value,E)){if(x.children===f.children&&!Tn.current){i=Fi(t,i,a);break e}}else for(x=i.child,x!==null&&(x.return=i);x!==null;){var F=x.dependencies;if(F!==null){E=x.child;for(var j=F.firstContext;j!==null;){if(j.context===c){if(x.tag===1){j=Ui(-1,a&-a),j.tag=2;var ie=x.updateQueue;if(ie!==null){ie=ie.shared;var Se=ie.pending;Se===null?j.next=j:(j.next=Se.next,Se.next=j),ie.pending=j}}x.lanes|=a,j=x.alternate,j!==null&&(j.lanes|=a),Nc(x.return,a,i),F.lanes|=a;break}j=j.next}}else if(x.tag===10)E=x.type===i.type?null:x.child;else if(x.tag===18){if(E=x.return,E===null)throw Error(n(341));E.lanes|=a,F=E.alternate,F!==null&&(F.lanes|=a),Nc(E,a,i),E=x.sibling}else E=x.child;if(E!==null)E.return=x;else for(E=x;E!==null;){if(E===i){E=null;break}if(x=E.sibling,x!==null){x.return=E.return,E=x;break}E=E.return}x=E}Sn(t,i,f.children,a),i=i.child}return i;case 9:return f=i.type,c=i.pendingProps.children,gs(i,a),f=$n(f),c=c(f),i.flags|=1,Sn(t,i,c,a),i.child;case 14:return c=i.type,f=oi(c,i.pendingProps),f=oi(c.type,f),qh(t,i,c,f,a);case 15:return Yh(t,i,i.type,i.pendingProps,a);case 17:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:oi(c,f),ko(t,i),i.tag=1,An(c)?(t=!0,_o(i)):t=!1,gs(i,a),jh(i,c,f),Gc(i,c,f,a),Yc(null,i,c,!0,t,a);case 19:return np(t,i,a);case 22:return $h(t,i,a)}throw Error(n(156,i.tag))};function Tp(t,i){return se(t,i)}function u0(t,i,a,c){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(t,i,a,c){return new u0(t,i,a,c)}function pu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function d0(t){if(typeof t=="function")return pu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ae)return 11;if(t===he)return 14}return 2}function hr(t,i){var a=t.alternate;return a===null?(a=Qn(t.tag,i,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=i,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&14680064,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,i=t.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a}function Yo(t,i,a,c,f,x){var E=2;if(c=t,typeof t=="function")pu(t)&&(E=1);else if(typeof t=="string")E=5;else e:switch(t){case O:return Br(a.children,f,x,i);case z:E=8,f|=8;break;case R:return t=Qn(12,a,i,f|2),t.elementType=R,t.lanes=x,t;case ee:return t=Qn(13,a,i,f),t.elementType=ee,t.lanes=x,t;case de:return t=Qn(19,a,i,f),t.elementType=de,t.lanes=x,t;case fe:return $o(a,f,x,i);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case N:E=10;break e;case L:E=9;break e;case ae:E=11;break e;case he:E=14;break e;case H:E=16,c=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return i=Qn(E,a,i,f),i.elementType=t,i.type=c,i.lanes=x,i}function Br(t,i,a,c){return t=Qn(7,t,c,i),t.lanes=a,t}function $o(t,i,a,c){return t=Qn(22,t,c,i),t.elementType=fe,t.lanes=a,t.stateNode={isHidden:!1},t}function mu(t,i,a){return t=Qn(6,t,null,i),t.lanes=a,t}function xu(t,i,a){return i=Qn(4,t.children!==null?t.children:[],t.key,i),i.lanes=a,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}function f0(t,i,a,c,f){this.tag=i,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Xn(0),this.expirationTimes=Xn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Xn(0),this.identifierPrefix=c,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function gu(t,i,a,c,f,x,E,F,j){return t=new f0(t,i,a,F,j),i===1?(i=1,x===!0&&(i|=8)):i=0,x=Qn(3,null,null,i),t.current=x,x.stateNode=t,x.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Rc(x),t}function h0(t,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:B,key:c==null?null:""+c,children:t,containerInfo:i,implementation:a}}function Ap(t){if(!t)return rr;t=t._reactInternals;e:{if(_i(t)!==t||t.tag!==1)throw Error(n(170));var i=t;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(An(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(n(171))}if(t.tag===1){var a=t.type;if(An(a))return th(t,a,i)}return i}function Np(t,i,a,c,f,x,E,F,j){return t=gu(a,c,!0,t,f,x,E,F,j),t.context=Ap(null),a=t.current,c=Mn(),f=dr(a),x=Ui(c,f),x.callback=i??null,or(a,x,f),t.current.lanes=f,bn(t,f,c),Rn(t,c),t}function Ko(t,i,a,c){var f=i.current,x=Mn(),E=dr(f);return a=Ap(a),i.context===null?i.context=a:i.pendingContext=a,i=Ui(x,E),i.payload={element:t},c=c===void 0?null:c,c!==null&&(i.callback=c),t=or(f,i,E),t!==null&&(ui(t,f,E,x),Ao(t,f,E)),E}function Zo(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Cp(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<i?a:i}}function vu(t,i){Cp(t,i),(t=t.alternate)&&Cp(t,i)}function p0(){return null}var Rp=typeof reportError=="function"?reportError:function(t){console.error(t)};function _u(t){this._internalRoot=t}Qo.prototype.render=_u.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(n(409));Ko(t,i,null,null)},Qo.prototype.unmount=_u.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;kr(function(){Ko(null,t,null,null)}),i[Ri]=null}};function Qo(t){this._internalRoot=t}Qo.prototype.unstable_scheduleHydration=function(t){if(t){var i=hf();t={blockedOn:null,target:t,priority:i};for(var a=0;a<Ji.length&&i!==0&&i<Ji[a].priority;a++);Ji.splice(a,0,t),a===0&&xf(t)}};function yu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Jo(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Pp(){}function m0(t,i,a,c,f){if(f){if(typeof c=="function"){var x=c;c=function(){var ie=Zo(E);x.call(ie)}}var E=Np(i,c,t,0,null,!1,!1,"",Pp);return t._reactRootContainer=E,t[Ri]=E.current,ma(t.nodeType===8?t.parentNode:t),kr(),E}for(;f=t.lastChild;)t.removeChild(f);if(typeof c=="function"){var F=c;c=function(){var ie=Zo(j);F.call(ie)}}var j=gu(t,0,!1,null,null,!1,!1,"",Pp);return t._reactRootContainer=j,t[Ri]=j.current,ma(t.nodeType===8?t.parentNode:t),kr(function(){Ko(i,j,a,c)}),j}function el(t,i,a,c,f){var x=a._reactRootContainer;if(x){var E=x;if(typeof f=="function"){var F=f;f=function(){var j=Zo(E);F.call(j)}}Ko(i,E,t,f)}else E=m0(a,i,t,f,c);return Zo(E)}df=function(t){switch(t.tag){case 3:var i=t.stateNode;if(i.current.memoizedState.isDehydrated){var a=Kt(i.pendingLanes);a!==0&&(Gl(i,a|1),Rn(i,be()),(Et&6)===0&&(Ms=be()+500,sr()))}break;case 13:kr(function(){var c=Ii(t,1);if(c!==null){var f=Mn();ui(c,t,1,f)}}),vu(t,1)}},Wl=function(t){if(t.tag===13){var i=Ii(t,134217728);if(i!==null){var a=Mn();ui(i,t,134217728,a)}vu(t,134217728)}},ff=function(t){if(t.tag===13){var i=dr(t),a=Ii(t,i);if(a!==null){var c=Mn();ui(a,t,i,c)}vu(t,i)}},hf=function(){return Dt},pf=function(t,i){var a=Dt;try{return Dt=t,i()}finally{Dt=a}},ce=function(t,i,a){switch(i){case"input":if(ct(t,a),i=a.name,a.type==="radio"&&i!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==t&&c.form===t.form){var f=go(c);if(!f)throw Error(n(90));mt(c),ct(c,f)}}}break;case"textarea":xe(t,a);break;case"select":i=a.value,i!=null&&P(t,!!a.multiple,i,!1)}},lt=du,Mt=kr;var x0={usingClientEntryPoint:!1,Events:[va,cs,go,Te,Ge,du]},Da={findFiberByHostInstance:Cr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},g0={bundleType:Da.bundleType,version:Da.version,rendererPackageName:Da.rendererPackageName,rendererConfig:Da.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=A(t),t===null?null:t.stateNode},findFiberByHostInstance:Da.findFiberByHostInstance||p0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tl.isDisabled&&tl.supportsFiber)try{Nt=tl.inject(g0),vt=tl}catch{}}return Pn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=x0,Pn.createPortal=function(t,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!yu(i))throw Error(n(200));return h0(t,i,null,a)},Pn.createRoot=function(t,i){if(!yu(t))throw Error(n(299));var a=!1,c="",f=Rp;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=gu(t,1,!1,null,null,a,!1,c,f),t[Ri]=i.current,ma(t.nodeType===8?t.parentNode:t),new _u(i)},Pn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=A(i),t=t===null?null:t.stateNode,t},Pn.flushSync=function(t){return kr(t)},Pn.hydrate=function(t,i,a){if(!Jo(i))throw Error(n(200));return el(null,t,i,!0,a)},Pn.hydrateRoot=function(t,i,a){if(!yu(t))throw Error(n(405));var c=a!=null&&a.hydratedSources||null,f=!1,x="",E=Rp;if(a!=null&&(a.unstable_strictMode===!0&&(f=!0),a.identifierPrefix!==void 0&&(x=a.identifierPrefix),a.onRecoverableError!==void 0&&(E=a.onRecoverableError)),i=Np(i,null,t,1,a??null,f,!1,x,E),t[Ri]=i.current,ma(t),c)for(t=0;t<c.length;t++)a=c[t],f=a._getVersion,f=f(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,f]:i.mutableSourceEagerHydrationData.push(a,f);return new Qo(i)},Pn.render=function(t,i,a){if(!Jo(i))throw Error(n(200));return el(null,t,i,!1,a)},Pn.unmountComponentAtNode=function(t){if(!Jo(t))throw Error(n(40));return t._reactRootContainer?(kr(function(){el(null,null,t,!1,function(){t._reactRootContainer=null,t[Ri]=null})}),!0):!1},Pn.unstable_batchedUpdates=du,Pn.unstable_renderSubtreeIntoContainer=function(t,i,a,c){if(!Jo(a))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return el(t,i,a,!1,c)},Pn.version="18.3.1-next-f1338f8080-20240426",Pn}var jp;function b0(){if(jp)return Eu.exports;jp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Eu.exports=w0(),Eu.exports}var Bp;function T0(){if(Bp)return nl;Bp=1;var s=b0();return nl.createRoot=s.createRoot,nl.hydrateRoot=s.hydrateRoot,nl}var A0=T0();const N0=$m(A0);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C0=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Zm=(...s)=>s.filter((e,n,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var R0={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P0=De.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:l="",children:u,iconNode:d,...h},p)=>De.createElement("svg",{ref:p,...R0,width:e,height:e,stroke:s,strokeWidth:r?Number(n)*24/Number(e):n,className:Zm("lucide",l),...h},[...d.map(([g,y])=>De.createElement(g,y)),...Array.isArray(u)?u:[u]]));/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yt=(s,e)=>{const n=De.forwardRef(({className:r,...l},u)=>De.createElement(P0,{ref:u,iconNode:e,className:Zm(`lucide-${C0(s)}`,r),...l}));return n.displayName=`${s}`,n};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D0=yt("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ba=yt("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qm=yt("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jm=yt("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L0=yt("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Os=yt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ex=yt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I0=yt("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U0=yt("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F0=yt("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k0=yt("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O0=yt("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j0=yt("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tx=yt("FileCode",[["path",{d:"M10 12.5 8 15l2 2.5",key:"1tg20x"}],["path",{d:"m14 12.5 2 2.5-2 2.5",key:"yinavb"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z",key:"1mlx9k"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B0=yt("GitBranch",[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ll=yt("GitFork",[["circle",{cx:"12",cy:"18",r:"3",key:"1mpf1b"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["path",{d:"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9",key:"1uq4wg"}],["path",{d:"M12 12v3",key:"158kv8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nx=yt("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z0=yt("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hs=yt("Layers",[["path",{d:"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",key:"8b97xw"}],["path",{d:"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",key:"dd6zsq"}],["path",{d:"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",key:"ep9fru"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V0=yt("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yd=yt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ix=yt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rx=yt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gs=yt("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sx=yt("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H0=yt("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G0=yt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W0=yt("Table",[["path",{d:"M12 3v18",key:"108xh3"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X0=yt("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q0=yt("TrendingDown",[["polyline",{points:"22 17 13.5 8.5 8.5 13.5 2 7",key:"1r2t7k"}],["polyline",{points:"16 17 22 17 22 11",key:"11uiuu"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y0=yt("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ws=yt("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $0=yt("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ax=yt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),sn="/api";async function an(s,e){const n=await fetch(s,e);if(!n.ok){const r=await n.json().catch(()=>({}));throw new Error(r.detail||`API Error ${n.status}: ${n.statusText}`)}return n.json()}const wn={getOverview:()=>an(`${sn}/overview`),get3DGraphData:(s="runtime_induced",e=400,n)=>{let r=`${sn}/graph/data?view=${s}&limit=${e}`;return n&&(r+=`&focus=${encodeURIComponent(n)}`),an(r)},getPackageDetail:s=>an(`${sn}/graph/package/${encodeURIComponent(s)}`),searchPackages:s=>an(`${sn}/graph/search?q=${encodeURIComponent(s)}`),getVulnerabilities:(s=1,e=50,n,r)=>{let l=`${sn}/vulnerabilities?page=${s}&page_size=${e}`;return n&&(l+=`&status=${encodeURIComponent(n)}`),r&&(l+=`&search=${encodeURIComponent(r)}`),an(l)},getPositiveCases:()=>an(`${sn}/vulnerabilities/positives`),getPrioritizationScores:(s="M7",e=.5,n=1,r=50,l)=>{let u=`${sn}/prioritization/scores?model=${s}&alpha=${e}&page=${n}&page_size=${r}`;return l&&(u+=`&search=${encodeURIComponent(l)}`),an(u)},getCorrelations:()=>an(`${sn}/prioritization/correlations`),getAlphaSweep:()=>an(`${sn}/prioritization/alpha-sweep`),getSimulations:()=>an(`${sn}/simulation/scenarios`),getSimulationDetail:s=>an(`${sn}/simulation/scenarios/${encodeURIComponent(s)}`),getOptimizations:()=>an(`${sn}/optimization/solutions`),getBudgetSensitivity:()=>an(`${sn}/optimization/budget-sensitivity`),getAbout:()=>an(`${sn}/about`),runInteractiveSimulation:s=>an(`${sn}/simulation/run`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}),liveLookup:s=>an(`${sn}/vulnerabilities/live-lookup`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}),analyzeProject:s=>an(`${sn}/project/analyze`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}),getMLMetrics:()=>an(`${sn}/ml/metrics`)},Ga=({message:s="Absence of Evidence != Evidence of Absence: Exactly 6 package versions in the canonical 1,000-package sample matched published OSV advisories. The remaining 994 packages (NO_KNOWN_MATCH) are not verified safe. Two packages failed registry collection (QUERY_FAILED).",variant:e="warning"})=>{const n=e==="warning";return o.jsxs("div",{className:`p-3.5 rounded-xl border flex items-start gap-3 my-4 text-xs leading-relaxed ${n?"bg-amber-500/10 border-amber-500/30 text-amber-200":"bg-cyan-500/10 border-cyan-500/30 text-cyan-200"}`,children:[n?o.jsx(Ws,{className:"w-4 h-4 text-amber-400 shrink-0 mt-0.5"}):o.jsx(sx,{className:"w-4 h-4 text-cyan-400 shrink-0 mt-0.5"}),o.jsxs("div",{children:[o.jsx("span",{className:"font-semibold uppercase tracking-wider font-mono mr-1.5",children:n?"Scientific Integrity Mandate:":"Research Specification:"}),o.jsx("span",{className:"text-slate-300",children:s})]})]})},K0=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=De.useState(null),[l,u]=De.useState(!0),[d,h]=De.useState(null);return De.useEffect(()=>{wn.getOverview().then(p=>{r(p),u(!1)}).catch(p=>{h(p.message),u(!1)})},[]),l?o.jsxs("div",{className:"flex flex-col items-center justify-center min-h-[50vh] gap-3",children:[o.jsx("div",{className:"w-10 h-10 border-2 border-[#D4FF32]/20 border-t-[#D4FF32] rounded-full animate-spin"}),o.jsx("p",{className:"text-xs font-mono text-[#D4FF32] tracking-widest uppercase",children:"Loading Supply Chain Matrix..."})]}):d||!n?o.jsxs("div",{className:"p-8 text-center glass-panel glass-panel-threat max-w-xl mx-auto my-12",children:[o.jsx(Gs,{className:"w-10 h-10 text-[#FF1A75] mx-auto mb-3"}),o.jsx("h3",{className:"text-base font-bold text-white mb-2",children:"Supply Chain Telemetry Unavailable"}),o.jsx("p",{className:"text-xs text-slate-400 mb-4",children:d||"Failed to load command center KPIs."}),o.jsx("button",{onClick:()=>window.location.reload(),className:"btn-lime text-xs",children:"Retry Ingestion"})]}):o.jsxs("div",{className:"space-y-8 animate-fadeIn pb-14",children:[o.jsxs("div",{className:"p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0F121C] via-[#090A10] to-[#07080C] border border-white/10 relative overflow-hidden",children:[o.jsx("div",{className:"absolute top-0 right-0 w-96 h-96 bg-[#D4FF32]/[0.025] rounded-full blur-3xl pointer-events-none"}),o.jsx("div",{className:"absolute bottom-0 right-1/3 w-80 h-80 bg-[#FF1A75]/[0.025] rounded-full blur-3xl pointer-events-none"}),o.jsxs("div",{className:"flex flex-col lg:flex-row lg:items-end justify-between gap-6 relative z-10",children:[o.jsxs("div",{className:"max-w-4xl space-y-3",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsxs("span",{className:"editorial-hero-tag",children:[o.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[#D4FF32] animate-pulse"}),"EMPIRICAL SUPPLY CHAIN INTELLIGENCE"]}),o.jsx("span",{className:"text-[11px] font-mono text-slate-500",children:"// POPULATION: DIST-TAGS.LATEST"})]}),o.jsxs("h1",{className:"text-3xl sm:text-4xl md:text-5xl font-black text-[#F5F4EE] tracking-tight leading-[1.08] uppercase",children:["TOPOLOGICAL ",o.jsx("span",{className:"text-[#D4FF32]",children:"ATTACK SURFACE"})," ARCHITECTURE"]}),o.jsx("p",{className:"text-sm text-slate-300 leading-relaxed max-w-3xl font-normal pt-1",children:"SentinelGraph evaluates how vulnerability blast radius concentrates in recursive structural hubs. Conventional CVE triage without topological modeling fundamentally misallocates security engineering effort."})]}),o.jsxs("div",{className:"bg-[#07080C]/80 border border-white/10 p-4 rounded-xl font-mono text-xs text-slate-400 space-y-2 w-full lg:w-auto lg:min-w-[280px]",children:[o.jsx("div",{className:"text-[10px] text-slate-500 uppercase font-bold tracking-wider",children:"// Research Spec"}),o.jsxs("div",{className:"flex items-center justify-between gap-4",children:[o.jsx("span",{className:"text-slate-400",children:"CANONICAL SAMPLE:"}),o.jsx("span",{className:"text-white font-bold",children:"1,000 PKGS"})]}),o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1",children:[o.jsx("span",{className:"text-slate-400",children:"GRAPH CONVENTION:"}),o.jsx("span",{className:"text-[#D4FF32] font-bold text-[11px]",children:"A ──► B (A depends on B)"})]}),o.jsxs("div",{className:"flex items-center justify-between gap-4",children:[o.jsx("span",{className:"text-slate-400",children:"OSV MATCHES:"}),o.jsx("span",{className:"text-[#FF1A75] font-bold",children:"6 VERIFIED (0.6%)"})]})]})]})]}),o.jsx(Ga,{message:n.scientific_integrity_notice,variant:"warning"}),o.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-12 gap-5",children:[o.jsxs("div",{className:"md:col-span-4 glass-panel p-6 flex flex-col justify-between border-t-2 border-t-[#D4FF32]",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center justify-between text-slate-400 mb-2",children:[o.jsx("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-slate-300",children:"01 // Population"}),o.jsx(Hs,{className:"w-4 h-4 text-[#D4FF32]"})]}),o.jsx("div",{className:"text-5xl font-black text-white font-mono tracking-tighter",children:n.canonical_packages_count.toLocaleString()}),o.jsx("div",{className:"text-xs text-slate-400 mt-2 font-medium",children:"Canonical npm Packages Assessed"})]}),o.jsxs("div",{className:"mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-500",children:[o.jsx("span",{children:"dist-tags.latest"}),o.jsx("span",{className:"text-[#D4FF32] font-semibold",children:"100% Ingestion"})]})]}),o.jsxs("div",{className:"md:col-span-5 glass-panel p-6 flex flex-col justify-between border-t-2 border-t-slate-500",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center justify-between text-slate-400 mb-2",children:[o.jsx("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-slate-300",children:"02 // Graph Topology"}),o.jsx(B0,{className:"w-4 h-4 text-slate-300"})]}),o.jsx("div",{className:"text-5xl font-black text-[#D4FF32] font-mono tracking-tighter",children:n.runtime_induced_edges.toLocaleString()}),o.jsx("div",{className:"text-xs text-slate-400 mt-2 font-medium",children:"Runtime Induced Edges (14,733 raw declarations)"})]}),o.jsxs("div",{className:"mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-400",children:[o.jsx("span",{children:"Giant Component:"}),o.jsxs("span",{className:"text-white font-bold",children:[(n.giant_component_fraction*100).toFixed(1),"% (",n.giant_component_size," pkgs)"]})]})]}),o.jsxs("div",{className:"md:col-span-3 glass-panel glass-panel-magenta p-6 flex flex-col justify-between border-t-2 border-t-[#FF1A75]",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center justify-between text-slate-400 mb-2",children:[o.jsx("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-[#FF4D94]",children:"03 // Threat Reality"}),o.jsx(Gs,{className:"w-4 h-4 text-[#FF1A75]"})]}),o.jsxs("div",{className:"text-5xl font-black text-[#FF1A75] font-mono tracking-tighter flex items-baseline gap-2",children:[n.status_counts.MATCHED_VULNERABILITY,o.jsx("span",{className:"text-xs font-normal text-slate-400 font-mono",children:"/ 1,000"})]}),o.jsx("div",{className:"text-xs text-slate-300 mt-2 font-medium",children:"Verified OSV Advisory Matches (0.6%)"})]}),o.jsx("div",{className:"mt-5 pt-3 border-t border-[#FF1A75]/20 text-[11px] text-[#FF4D94] font-mono",children:"Absence of evidence != Safe"})]})]}),o.jsxs("div",{className:"space-y-3",children:[o.jsxs("div",{className:"flex items-center justify-between text-xs font-mono font-bold text-slate-400 uppercase tracking-widest",children:[o.jsx("span",{children:"// Interactive Analysis Workspaces"}),o.jsx("span",{children:"Click to Launch"})]}),o.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",children:[o.jsxs("button",{onClick:()=>e("simulation"),className:"p-5 rounded-xl bg-[#0E1017] border border-white/10 hover:border-[#D4FF32] transition-all group text-left flex flex-col justify-between",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center justify-between mb-3",children:[o.jsx("span",{className:"text-[10px] font-mono font-bold text-[#D4FF32]",children:"01 // DYNAMIC"}),o.jsx(Os,{className:"w-4 h-4 text-slate-600 group-hover:text-[#D4FF32] transition-colors"})]}),o.jsx("h4",{className:"text-sm font-bold text-white group-hover:text-[#D4FF32] transition-colors",children:"What-If Simulator"}),o.jsx("p",{className:"text-xs text-slate-400 mt-1.5 leading-relaxed",children:"Sever nodes and edges in-memory; compute real-time NetworkX topological deltas and severed dependents."})]}),o.jsxs("div",{className:"text-xs font-mono font-bold text-[#D4FF32] mt-4 flex items-center gap-1.5",children:["Launch Simulator ",o.jsx(Ba,{className:"w-3.5 h-3.5"})]})]}),o.jsxs("button",{onClick:()=>e("graph3d"),className:"p-5 rounded-xl bg-[#0E1017] border border-white/10 hover:border-violet-400 transition-all group text-left flex flex-col justify-between",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center justify-between mb-3",children:[o.jsx("span",{className:"text-[10px] font-mono font-bold text-violet-400",children:"02 // WEBGL"}),o.jsx(Os,{className:"w-4 h-4 text-slate-600 group-hover:text-violet-400 transition-colors"})]}),o.jsx("h4",{className:"text-sm font-bold text-white group-hover:text-violet-300 transition-colors",children:"3D Topology Universe"}),o.jsx("p",{className:"text-xs text-slate-400 mt-1.5 leading-relaxed",children:"Sculptural 3D exploration with deterministic positioning, neighborhood highlight filters, and node telemetry."})]}),o.jsxs("div",{className:"text-xs font-mono font-bold text-violet-400 mt-4 flex items-center gap-1.5",children:["Explore 3D Graph ",o.jsx(Ba,{className:"w-3.5 h-3.5"})]})]}),o.jsxs("button",{onClick:()=>e("project"),className:"p-5 rounded-xl bg-[#0E1017] border border-white/10 hover:border-[#D4FF32] transition-all group text-left flex flex-col justify-between",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center justify-between mb-3",children:[o.jsx("span",{className:"text-[10px] font-mono font-bold text-[#D4FF32]",children:"03 // INGESTION"}),o.jsx(Os,{className:"w-4 h-4 text-slate-600 group-hover:text-[#D4FF32] transition-colors"})]}),o.jsx("h4",{className:"text-sm font-bold text-white group-hover:text-[#D4FF32] transition-colors",children:"Project Manifest Scanner"}),o.jsxs("p",{className:"text-xs text-slate-400 mt-1.5 leading-relaxed",children:["Upload or paste ",o.jsx("code",{className:"text-slate-300 font-mono",children:"package.json"})," to evaluate exposure against the SentinelGraph knowledge base."]})]}),o.jsxs("div",{className:"text-xs font-mono font-bold text-[#D4FF32] mt-4 flex items-center gap-1.5",children:["Analyze Manifest ",o.jsx(Ba,{className:"w-3.5 h-3.5"})]})]}),o.jsxs("button",{onClick:()=>e("vulnerabilities"),className:"p-5 rounded-xl bg-[#0E1017] border border-white/10 hover:border-[#FF1A75] transition-all group text-left flex flex-col justify-between",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center justify-between mb-3",children:[o.jsx("span",{className:"text-[10px] font-mono font-bold text-[#FF1A75]",children:"04 // INTELLIGENCE"}),o.jsx(Os,{className:"w-4 h-4 text-slate-600 group-hover:text-[#FF1A75] transition-colors"})]}),o.jsx("h4",{className:"text-sm font-bold text-white group-hover:text-[#FF4D94] transition-colors",children:"Vulnerability Intel & OSV"}),o.jsx("p",{className:"text-xs text-slate-400 mt-1.5 leading-relaxed",children:"Dynamic α-parameter weighting (M1–M8), verified positive spotlight, and live Google OSV queries."})]}),o.jsxs("div",{className:"text-xs font-mono font-bold text-[#FF1A75] mt-4 flex items-center gap-1.5",children:["Inspect Advisories ",o.jsx(Ba,{className:"w-3.5 h-3.5"})]})]})]})]}),o.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[o.jsxs("div",{className:"lg:col-span-5 xl:col-span-4 glass-panel p-6 space-y-4",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[o.jsxs("div",{children:[o.jsx("h3",{className:"text-sm font-bold text-white uppercase tracking-wider font-mono",children:"// Vulnerability Assessment Breakdown"}),o.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Assessed against official Google OSV advisory feeds"})]}),o.jsx("span",{className:"text-xs font-mono text-slate-500",children:"N=1,002"})]}),o.jsxs("div",{className:"space-y-3 pt-1",children:[o.jsxs("div",{className:"p-4 rounded-xl bg-[#FF1A75]/[0.08] border border-[#FF1A75]/30 space-y-2",children:[o.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[o.jsx("span",{className:"font-bold text-[#FF4D94]",children:"MATCHED_VULNERABILITY"}),o.jsxs("span",{className:"font-extrabold text-[#FF1A75] text-sm",children:[n.status_counts.MATCHED_VULNERABILITY," packages"]})]}),o.jsx("div",{className:"w-full bg-slate-900 rounded-full h-2 overflow-hidden",children:o.jsx("div",{className:"bg-[#FF1A75] h-2 rounded-full",style:{width:"2%"}})}),o.jsxs("div",{className:"text-[11px] font-mono text-slate-300 pt-1",children:["Verified: ",o.jsx("span",{className:"text-[#FF4D94] font-bold",children:"hoek, ammo, hapi, node-forge, urllib, request"})]})]}),o.jsxs("div",{className:"p-4 rounded-xl bg-[#0E1017] border border-white/10 space-y-2",children:[o.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[o.jsx("span",{className:"font-bold text-slate-300",children:"NO_KNOWN_MATCH"}),o.jsxs("span",{className:"font-extrabold text-white text-sm",children:[n.status_counts.NO_KNOWN_MATCH," packages"]})]}),o.jsx("div",{className:"w-full bg-slate-900 rounded-full h-2 overflow-hidden",children:o.jsx("div",{className:"bg-[#D4FF32] h-2 rounded-full",style:{width:"99.2%"}})}),o.jsxs("p",{className:"text-xs text-slate-400 pt-1 leading-relaxed",children:["No matching advisory found in current OSV feeds. ",o.jsx("em",{children:"Absence of advisory evidence does NOT constitute proof of security."})]})]}),o.jsxs("div",{className:"p-3.5 rounded-xl bg-amber-500/[0.08] border border-amber-500/25 space-y-1.5",children:[o.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[o.jsx("span",{className:"font-bold text-amber-300",children:"QUERY_FAILED"}),o.jsxs("span",{className:"font-bold text-amber-400",children:[n.status_counts.QUERY_FAILED," packages"]})]}),o.jsx("p",{className:"text-[11px] text-slate-400 font-mono",children:"@types/inquirer, inquirer (npm registry collection failure)"})]})]})]}),o.jsxs("div",{className:"lg:col-span-7 xl:col-span-8 glass-panel p-6 space-y-4",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[o.jsxs("div",{children:[o.jsx("h3",{className:"text-sm font-bold text-white uppercase tracking-wider font-mono",children:"// Structural Backbone Centrality Leaders"}),o.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Topological authority vs immediate blast radius"})]}),o.jsx("span",{className:"text-xs font-mono text-[#D4FF32]",children:"Runtime Induced"})]}),o.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5 pt-1",children:[o.jsxs("div",{className:"space-y-2",children:[o.jsx("div",{className:"text-xs font-bold text-slate-300 font-mono uppercase tracking-wide",children:"Top 5 // PageRank"}),o.jsx("div",{className:"overflow-x-auto",children:o.jsxs("table",{className:"cyber-table",children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Package"}),o.jsx("th",{children:"PageRank"}),o.jsx("th",{children:"In-Deg"}),o.jsx("th",{children:"View"})]})}),o.jsx("tbody",{children:n.top_packages_pagerank.map((p,g)=>o.jsxs("tr",{children:[o.jsx("td",{children:o.jsxs("div",{className:"flex items-center gap-1.5 font-mono font-medium text-white",children:[o.jsxs("span",{className:"text-slate-500 text-[10px]",children:[g+1,"."]}),p.package_name]})}),o.jsx("td",{className:"font-mono text-[#D4FF32] text-xs font-bold",children:p.pagerank.toFixed(5)}),o.jsx("td",{className:"font-mono text-slate-400 text-xs",children:p.in_degree}),o.jsx("td",{children:o.jsx("button",{onClick:()=>{s(p.package_name),e("graph3d")},className:"text-xs text-[#D4FF32] hover:underline font-mono",children:"Inspect →"})})]},p.package_name))})]})})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsx("div",{className:"text-xs font-bold text-slate-300 font-mono uppercase tracking-wide",children:"Top 5 // In-Degree (Blast Radius)"}),o.jsx("div",{className:"overflow-x-auto",children:o.jsxs("table",{className:"cyber-table",children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Package"}),o.jsx("th",{children:"Dependents"}),o.jsx("th",{children:"View"})]})}),o.jsx("tbody",{children:n.top_packages_indegree.map((p,g)=>o.jsxs("tr",{children:[o.jsx("td",{children:o.jsxs("div",{className:"flex items-center gap-1.5 font-mono font-medium text-white",children:[o.jsxs("span",{className:"text-slate-500 text-[10px]",children:[g+1,"."]}),p.package_name]})}),o.jsxs("td",{className:"font-mono font-bold text-white text-xs",children:[p.in_degree," pkgs"]}),o.jsx("td",{children:o.jsx("button",{onClick:()=>{s(p.package_name),e("graph3d")},className:"text-xs text-[#D4FF32] hover:underline font-mono",children:"Inspect →"})})]},p.package_name))})]})})]})]})]})]})]})};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $d="170",Z0=0,zp=1,Q0=2,ox=1,J0=2,Hi=3,br=0,In=1,Gi=2,Er=0,Bs=1,Vp=2,Hp=3,Gp=4,ev=5,$r=100,tv=101,nv=102,iv=103,rv=104,sv=200,av=201,ov=202,lv=203,sd=204,ad=205,cv=206,uv=207,dv=208,fv=209,hv=210,pv=211,mv=212,xv=213,gv=214,od=0,ld=1,cd=2,Xs=3,ud=4,dd=5,fd=6,hd=7,lx=0,vv=1,_v=2,wr=0,yv=1,Sv=2,Mv=3,Ev=4,wv=5,bv=6,Tv=7,cx=300,qs=301,Ys=302,pd=303,md=304,Ol=306,xd=1e3,Zr=1001,gd=1002,gi=1003,Av=1004,il=1005,Ti=1006,Tu=1007,Qr=1008,Yi=1009,ux=1010,dx=1011,Ha=1012,Kd=1013,Jr=1014,Wi=1015,Wa=1016,Zd=1017,Qd=1018,$s=1020,fx=35902,hx=1021,px=1022,mi=1023,mx=1024,xx=1025,zs=1026,Ks=1027,gx=1028,Jd=1029,vx=1030,ef=1031,tf=1033,Al=33776,Nl=33777,Cl=33778,Rl=33779,vd=35840,_d=35841,yd=35842,Sd=35843,Md=36196,Ed=37492,wd=37496,bd=37808,Td=37809,Ad=37810,Nd=37811,Cd=37812,Rd=37813,Pd=37814,Dd=37815,Ld=37816,Id=37817,Ud=37818,Fd=37819,kd=37820,Od=37821,Pl=36492,jd=36494,Bd=36495,_x=36283,zd=36284,Vd=36285,Hd=36286,Nv=3200,Cv=3201,yx=0,Rv=1,Mr="",ei="srgb",Qs="srgb-linear",jl="linear",Lt="srgb",ws=7680,Wp=519,Pv=512,Dv=513,Lv=514,Sx=515,Iv=516,Uv=517,Fv=518,kv=519,Xp=35044,qp="300 es",Xi=2e3,Il=2001;class Js{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(n)===-1&&r[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const u=l.indexOf(n);u!==-1&&l.splice(u,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let u=0,d=l.length;u<d;u++)l[u].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Au=Math.PI/180,Gd=180/Math.PI;function Xa(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(vn[s&255]+vn[s>>8&255]+vn[s>>16&255]+vn[s>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[n&63|128]+vn[n>>8&255]+"-"+vn[n>>16&255]+vn[n>>24&255]+vn[r&255]+vn[r>>8&255]+vn[r>>16&255]+vn[r>>24&255]).toLowerCase()}function Ln(s,e,n){return Math.max(e,Math.min(n,s))}function Ov(s,e){return(s%e+e)%e}function Nu(s,e,n){return(1-n)*s+n*e}function Ia(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Dn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Ct{constructor(e=0,n=0){Ct.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,r=this.y,l=e.elements;return this.x=l[0]*n+l[3]*r+l[6],this.y=l[1]*n+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(Ln(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y;return n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const r=Math.cos(n),l=Math.sin(n),u=this.x-e.x,d=this.y-e.y;return this.x=u*r-d*l+e.x,this.y=u*l+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ht{constructor(e,n,r,l,u,d,h,p,g){ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,r,l,u,d,h,p,g)}set(e,n,r,l,u,d,h,p,g){const y=this.elements;return y[0]=e,y[1]=l,y[2]=h,y[3]=n,y[4]=u,y[5]=p,y[6]=r,y[7]=d,y[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(e,n,r){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,l=n.elements,u=this.elements,d=r[0],h=r[3],p=r[6],g=r[1],y=r[4],_=r[7],v=r[2],M=r[5],b=r[8],w=l[0],S=l[3],m=l[6],I=l[1],D=l[4],C=l[7],Z=l[2],B=l[5],O=l[8];return u[0]=d*w+h*I+p*Z,u[3]=d*S+h*D+p*B,u[6]=d*m+h*C+p*O,u[1]=g*w+y*I+_*Z,u[4]=g*S+y*D+_*B,u[7]=g*m+y*C+_*O,u[2]=v*w+M*I+b*Z,u[5]=v*S+M*D+b*B,u[8]=v*m+M*C+b*O,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[1],l=e[2],u=e[3],d=e[4],h=e[5],p=e[6],g=e[7],y=e[8];return n*d*y-n*h*g-r*u*y+r*h*p+l*u*g-l*d*p}invert(){const e=this.elements,n=e[0],r=e[1],l=e[2],u=e[3],d=e[4],h=e[5],p=e[6],g=e[7],y=e[8],_=y*d-h*g,v=h*p-y*u,M=g*u-d*p,b=n*_+r*v+l*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/b;return e[0]=_*w,e[1]=(l*g-y*r)*w,e[2]=(h*r-l*d)*w,e[3]=v*w,e[4]=(y*n-l*p)*w,e[5]=(l*u-h*n)*w,e[6]=M*w,e[7]=(r*p-g*n)*w,e[8]=(d*n-r*u)*w,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,r,l,u,d,h){const p=Math.cos(u),g=Math.sin(u);return this.set(r*p,r*g,-r*(p*d+g*h)+d+e,-l*g,l*p,-l*(-g*d+p*h)+h+n,0,0,1),this}scale(e,n){return this.premultiply(Cu.makeScale(e,n)),this}rotate(e){return this.premultiply(Cu.makeRotation(-e)),this}translate(e,n){return this.premultiply(Cu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,r=e.elements;for(let l=0;l<9;l++)if(n[l]!==r[l])return!1;return!0}fromArray(e,n=0){for(let r=0;r<9;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Cu=new ht;function Mx(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ul(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function jv(){const s=Ul("canvas");return s.style.display="block",s}const Yp={};function za(s){s in Yp||(Yp[s]=!0,console.warn(s))}function Bv(s,e,n){return new Promise(function(r,l){function u(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:l();break;case s.TIMEOUT_EXPIRED:setTimeout(u,n);break;default:r()}}setTimeout(u,n)})}function zv(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Vv(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const wt={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(s,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===Lt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Lt&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mr?jl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,n){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function qi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Vs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const $p=[.64,.33,.3,.6,.15,.06],Kp=[.2126,.7152,.0722],Zp=[.3127,.329],Qp=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jp=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);wt.define({[Qs]:{primaries:$p,whitePoint:Zp,transfer:jl,toXYZ:Qp,fromXYZ:Jp,luminanceCoefficients:Kp,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:$p,whitePoint:Zp,transfer:Lt,toXYZ:Qp,fromXYZ:Jp,luminanceCoefficients:Kp,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}});let bs;class Hv{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bs===void 0&&(bs=Ul("canvas")),bs.width=e.width,bs.height=e.height;const r=bs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=bs}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Ul("canvas");n.width=e.width,n.height=e.height;const r=n.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),u=l.data;for(let d=0;d<u.length;d++)u[d]=qi(u[d]/255)*255;return r.putImageData(l,0,0),n}else if(e.data){const n=e.data.slice(0);for(let r=0;r<n.length;r++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[r]=Math.floor(qi(n[r]/255)*255):n[r]=qi(n[r]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Gv=0;class Ex{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gv++}),this.uuid=Xa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?u.push(Ru(l[d].image)):u.push(Ru(l[d]))}else u=Ru(l);r.url=u}return n||(e.images[this.uuid]=r),r}}function Ru(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Hv.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wv=0;class Un extends Js{constructor(e=Un.DEFAULT_IMAGE,n=Un.DEFAULT_MAPPING,r=Zr,l=Zr,u=Ti,d=Qr,h=mi,p=Yi,g=Un.DEFAULT_ANISOTROPY,y=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=Xa(),this.name="",this.source=new Ex(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=u,this.minFilter=d,this.anisotropy=g,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=y,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xd:e.x=e.x-Math.floor(e.x);break;case Zr:e.x=e.x<0?0:1;break;case gd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xd:e.y=e.y-Math.floor(e.y);break;case Zr:e.y=e.y<0?0:1;break;case gd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=cx;Un.DEFAULT_ANISOTROPY=1;class Wt{constructor(e=0,n=0,r=0,l=1){Wt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,r,l){return this.x=e,this.y=n,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,r=this.y,l=this.z,u=this.w,d=e.elements;return this.x=d[0]*n+d[4]*r+d[8]*l+d[12]*u,this.y=d[1]*n+d[5]*r+d[9]*l+d[13]*u,this.z=d[2]*n+d[6]*r+d[10]*l+d[14]*u,this.w=d[3]*n+d[7]*r+d[11]*l+d[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,r,l,u;const p=e.elements,g=p[0],y=p[4],_=p[8],v=p[1],M=p[5],b=p[9],w=p[2],S=p[6],m=p[10];if(Math.abs(y-v)<.01&&Math.abs(_-w)<.01&&Math.abs(b-S)<.01){if(Math.abs(y+v)<.1&&Math.abs(_+w)<.1&&Math.abs(b+S)<.1&&Math.abs(g+M+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const D=(g+1)/2,C=(M+1)/2,Z=(m+1)/2,B=(y+v)/4,O=(_+w)/4,z=(b+S)/4;return D>C&&D>Z?D<.01?(r=0,l=.707106781,u=.707106781):(r=Math.sqrt(D),l=B/r,u=O/r):C>Z?C<.01?(r=.707106781,l=0,u=.707106781):(l=Math.sqrt(C),r=B/l,u=z/l):Z<.01?(r=.707106781,l=.707106781,u=0):(u=Math.sqrt(Z),r=O/u,l=z/u),this.set(r,l,u,n),this}let I=Math.sqrt((S-b)*(S-b)+(_-w)*(_-w)+(v-y)*(v-y));return Math.abs(I)<.001&&(I=1),this.x=(S-b)/I,this.y=(_-w)/I,this.z=(v-y)/I,this.w=Math.acos((g+M+m-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this.w=e.w+(n.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xv extends Js{constructor(e=1,n=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Wt(0,0,e,n),this.scissorTest=!1,this.viewport=new Wt(0,0,e,n);const l={width:e,height:n,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const u=new Un(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);u.flipY=!1,u.generateMipmaps=r.generateMipmaps,u.internalFormat=r.internalFormat,this.textures=[];const d=r.count;for(let h=0;h<d;h++)this.textures[h]=u.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,r=1){if(this.width!==e||this.height!==n||this.depth!==r){this.width=e,this.height=n,this.depth=r;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=n,this.textures[l].image.depth=r;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,l=e.textures.length;r<l;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new Ex(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class es extends Xv{constructor(e=1,n=1,r={}){super(e,n,r),this.isWebGLRenderTarget=!0}}class wx extends Un{constructor(e=null,n=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:r,depth:l},this.magFilter=gi,this.minFilter=gi,this.wrapR=Zr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qv extends Un{constructor(e=null,n=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:r,depth:l},this.magFilter=gi,this.minFilter=gi,this.wrapR=Zr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qa{constructor(e=0,n=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=r,this._w=l}static slerpFlat(e,n,r,l,u,d,h){let p=r[l+0],g=r[l+1],y=r[l+2],_=r[l+3];const v=u[d+0],M=u[d+1],b=u[d+2],w=u[d+3];if(h===0){e[n+0]=p,e[n+1]=g,e[n+2]=y,e[n+3]=_;return}if(h===1){e[n+0]=v,e[n+1]=M,e[n+2]=b,e[n+3]=w;return}if(_!==w||p!==v||g!==M||y!==b){let S=1-h;const m=p*v+g*M+y*b+_*w,I=m>=0?1:-1,D=1-m*m;if(D>Number.EPSILON){const Z=Math.sqrt(D),B=Math.atan2(Z,m*I);S=Math.sin(S*B)/Z,h=Math.sin(h*B)/Z}const C=h*I;if(p=p*S+v*C,g=g*S+M*C,y=y*S+b*C,_=_*S+w*C,S===1-h){const Z=1/Math.sqrt(p*p+g*g+y*y+_*_);p*=Z,g*=Z,y*=Z,_*=Z}}e[n]=p,e[n+1]=g,e[n+2]=y,e[n+3]=_}static multiplyQuaternionsFlat(e,n,r,l,u,d){const h=r[l],p=r[l+1],g=r[l+2],y=r[l+3],_=u[d],v=u[d+1],M=u[d+2],b=u[d+3];return e[n]=h*b+y*_+p*M-g*v,e[n+1]=p*b+y*v+g*_-h*M,e[n+2]=g*b+y*M+h*v-p*_,e[n+3]=y*b-h*_-p*v-g*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,r,l){return this._x=e,this._y=n,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const r=e._x,l=e._y,u=e._z,d=e._order,h=Math.cos,p=Math.sin,g=h(r/2),y=h(l/2),_=h(u/2),v=p(r/2),M=p(l/2),b=p(u/2);switch(d){case"XYZ":this._x=v*y*_+g*M*b,this._y=g*M*_-v*y*b,this._z=g*y*b+v*M*_,this._w=g*y*_-v*M*b;break;case"YXZ":this._x=v*y*_+g*M*b,this._y=g*M*_-v*y*b,this._z=g*y*b-v*M*_,this._w=g*y*_+v*M*b;break;case"ZXY":this._x=v*y*_-g*M*b,this._y=g*M*_+v*y*b,this._z=g*y*b+v*M*_,this._w=g*y*_-v*M*b;break;case"ZYX":this._x=v*y*_-g*M*b,this._y=g*M*_+v*y*b,this._z=g*y*b-v*M*_,this._w=g*y*_+v*M*b;break;case"YZX":this._x=v*y*_+g*M*b,this._y=g*M*_+v*y*b,this._z=g*y*b-v*M*_,this._w=g*y*_-v*M*b;break;case"XZY":this._x=v*y*_-g*M*b,this._y=g*M*_-v*y*b,this._z=g*y*b+v*M*_,this._w=g*y*_+v*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const r=n/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,r=n[0],l=n[4],u=n[8],d=n[1],h=n[5],p=n[9],g=n[2],y=n[6],_=n[10],v=r+h+_;if(v>0){const M=.5/Math.sqrt(v+1);this._w=.25/M,this._x=(y-p)*M,this._y=(u-g)*M,this._z=(d-l)*M}else if(r>h&&r>_){const M=2*Math.sqrt(1+r-h-_);this._w=(y-p)/M,this._x=.25*M,this._y=(l+d)/M,this._z=(u+g)/M}else if(h>_){const M=2*Math.sqrt(1+h-r-_);this._w=(u-g)/M,this._x=(l+d)/M,this._y=.25*M,this._z=(p+y)/M}else{const M=2*Math.sqrt(1+_-r-h);this._w=(d-l)/M,this._x=(u+g)/M,this._y=(p+y)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let r=e.dot(n)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ln(this.dot(e),-1,1)))}rotateTowards(e,n){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,n/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const r=e._x,l=e._y,u=e._z,d=e._w,h=n._x,p=n._y,g=n._z,y=n._w;return this._x=r*y+d*h+l*g-u*p,this._y=l*y+d*p+u*h-r*g,this._z=u*y+d*g+r*p-l*h,this._w=d*y-r*h-l*p-u*g,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const r=this._x,l=this._y,u=this._z,d=this._w;let h=d*e._w+r*e._x+l*e._y+u*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=r,this._y=l,this._z=u,this;const p=1-h*h;if(p<=Number.EPSILON){const M=1-n;return this._w=M*d+n*this._w,this._x=M*r+n*this._x,this._y=M*l+n*this._y,this._z=M*u+n*this._z,this.normalize(),this}const g=Math.sqrt(p),y=Math.atan2(g,h),_=Math.sin((1-n)*y)/g,v=Math.sin(n*y)/g;return this._w=d*_+this._w*v,this._x=r*_+this._x*v,this._y=l*_+this._y*v,this._z=u*_+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,n,r){return this.copy(e).slerp(n,r)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),u=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(n),u*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class te{constructor(e=0,n=0,r=0){te.prototype.isVector3=!0,this.x=e,this.y=n,this.z=r}set(e,n,r){return r===void 0&&(r=this.z),this.x=e,this.y=n,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(em.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(em.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,r=this.y,l=this.z,u=e.elements;return this.x=u[0]*n+u[3]*r+u[6]*l,this.y=u[1]*n+u[4]*r+u[7]*l,this.z=u[2]*n+u[5]*r+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,r=this.y,l=this.z,u=e.elements,d=1/(u[3]*n+u[7]*r+u[11]*l+u[15]);return this.x=(u[0]*n+u[4]*r+u[8]*l+u[12])*d,this.y=(u[1]*n+u[5]*r+u[9]*l+u[13])*d,this.z=(u[2]*n+u[6]*r+u[10]*l+u[14])*d,this}applyQuaternion(e){const n=this.x,r=this.y,l=this.z,u=e.x,d=e.y,h=e.z,p=e.w,g=2*(d*l-h*r),y=2*(h*n-u*l),_=2*(u*r-d*n);return this.x=n+p*g+d*_-h*y,this.y=r+p*y+h*g-u*_,this.z=l+p*_+u*y-d*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,r=this.y,l=this.z,u=e.elements;return this.x=u[0]*n+u[4]*r+u[8]*l,this.y=u[1]*n+u[5]*r+u[9]*l,this.z=u[2]*n+u[6]*r+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const r=e.x,l=e.y,u=e.z,d=n.x,h=n.y,p=n.z;return this.x=l*p-u*h,this.y=u*d-r*p,this.z=r*h-l*d,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const r=e.dot(this)/n;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Pu.copy(this).projectOnVector(e),this.sub(Pu)}reflect(e){return this.sub(Pu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(Ln(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return n*n+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,r){const l=Math.sin(n)*e;return this.x=l*Math.sin(r),this.y=Math.cos(n)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,r){return this.x=e*Math.sin(n),this.y=r,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=r,this.z=l,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(e),this.y=n,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pu=new te,em=new qa;class Ya{constructor(e=new te(1/0,1/0,1/0),n=new te(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n+=3)this.expandByPoint(di.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,r=e.count;n<r;n++)this.expandByPoint(di.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const r=di.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const u=r.getAttribute("position");if(n===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=u.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,di):di.fromBufferAttribute(u,d),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),rl.copy(r.boundingBox)),rl.applyMatrix4(e.matrixWorld),this.union(rl)}const l=e.children;for(let u=0,d=l.length;u<d;u++)this.expandByObject(l[u],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,r;return e.normal.x>0?(n=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),n<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ua),sl.subVectors(this.max,Ua),Ts.subVectors(e.a,Ua),As.subVectors(e.b,Ua),Ns.subVectors(e.c,Ua),mr.subVectors(As,Ts),xr.subVectors(Ns,As),zr.subVectors(Ts,Ns);let n=[0,-mr.z,mr.y,0,-xr.z,xr.y,0,-zr.z,zr.y,mr.z,0,-mr.x,xr.z,0,-xr.x,zr.z,0,-zr.x,-mr.y,mr.x,0,-xr.y,xr.x,0,-zr.y,zr.x,0];return!Du(n,Ts,As,Ns,sl)||(n=[1,0,0,0,1,0,0,0,1],!Du(n,Ts,As,Ns,sl))?!1:(al.crossVectors(mr,xr),n=[al.x,al.y,al.z],Du(n,Ts,As,Ns,sl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Oi=[new te,new te,new te,new te,new te,new te,new te,new te],di=new te,rl=new Ya,Ts=new te,As=new te,Ns=new te,mr=new te,xr=new te,zr=new te,Ua=new te,sl=new te,al=new te,Vr=new te;function Du(s,e,n,r,l){for(let u=0,d=s.length-3;u<=d;u+=3){Vr.fromArray(s,u);const h=l.x*Math.abs(Vr.x)+l.y*Math.abs(Vr.y)+l.z*Math.abs(Vr.z),p=e.dot(Vr),g=n.dot(Vr),y=r.dot(Vr);if(Math.max(-Math.max(p,g,y),Math.min(p,g,y))>h)return!1}return!0}const Yv=new Ya,Fa=new te,Lu=new te;class Bl{constructor(e=new te,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const r=this.center;n!==void 0?r.copy(n):Yv.setFromPoints(e).getCenter(r);let l=0;for(let u=0,d=e.length;u<d;u++)l=Math.max(l,r.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const r=this.center.distanceToSquared(e);return n.copy(e),r>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fa.subVectors(e,this.center);const n=Fa.lengthSq();if(n>this.radius*this.radius){const r=Math.sqrt(n),l=(r-this.radius)*.5;this.center.addScaledVector(Fa,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fa.copy(e.center).add(Lu)),this.expandByPoint(Fa.copy(e.center).sub(Lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ji=new te,Iu=new te,ol=new te,gr=new te,Uu=new te,ll=new te,Fu=new te;class nf{constructor(e=new te,n=new te(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const r=n.dot(this.direction);return r<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=ji.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,n),ji.distanceToSquared(e))}distanceSqToSegment(e,n,r,l){Iu.copy(e).add(n).multiplyScalar(.5),ol.copy(n).sub(e).normalize(),gr.copy(this.origin).sub(Iu);const u=e.distanceTo(n)*.5,d=-this.direction.dot(ol),h=gr.dot(this.direction),p=-gr.dot(ol),g=gr.lengthSq(),y=Math.abs(1-d*d);let _,v,M,b;if(y>0)if(_=d*p-h,v=d*h-p,b=u*y,_>=0)if(v>=-b)if(v<=b){const w=1/y;_*=w,v*=w,M=_*(_+d*v+2*h)+v*(d*_+v+2*p)+g}else v=u,_=Math.max(0,-(d*v+h)),M=-_*_+v*(v+2*p)+g;else v=-u,_=Math.max(0,-(d*v+h)),M=-_*_+v*(v+2*p)+g;else v<=-b?(_=Math.max(0,-(-d*u+h)),v=_>0?-u:Math.min(Math.max(-u,-p),u),M=-_*_+v*(v+2*p)+g):v<=b?(_=0,v=Math.min(Math.max(-u,-p),u),M=v*(v+2*p)+g):(_=Math.max(0,-(d*u+h)),v=_>0?u:Math.min(Math.max(-u,-p),u),M=-_*_+v*(v+2*p)+g);else v=d>0?-u:u,_=Math.max(0,-(d*v+h)),M=-_*_+v*(v+2*p)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(Iu).addScaledVector(ol,v),M}intersectSphere(e,n){ji.subVectors(e.center,this.origin);const r=ji.dot(this.direction),l=ji.dot(ji)-r*r,u=e.radius*e.radius;if(l>u)return null;const d=Math.sqrt(u-l),h=r-d,p=r+d;return p<0?null:h<0?this.at(p,n):this.at(h,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/n;return r>=0?r:null}intersectPlane(e,n){const r=this.distanceToPlane(e);return r===null?null:this.at(r,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let r,l,u,d,h,p;const g=1/this.direction.x,y=1/this.direction.y,_=1/this.direction.z,v=this.origin;return g>=0?(r=(e.min.x-v.x)*g,l=(e.max.x-v.x)*g):(r=(e.max.x-v.x)*g,l=(e.min.x-v.x)*g),y>=0?(u=(e.min.y-v.y)*y,d=(e.max.y-v.y)*y):(u=(e.max.y-v.y)*y,d=(e.min.y-v.y)*y),r>d||u>l||((u>r||isNaN(r))&&(r=u),(d<l||isNaN(l))&&(l=d),_>=0?(h=(e.min.z-v.z)*_,p=(e.max.z-v.z)*_):(h=(e.max.z-v.z)*_,p=(e.min.z-v.z)*_),r>p||h>l)||((h>r||r!==r)&&(r=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(r>=0?r:l,n)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,n,r,l,u){Uu.subVectors(n,e),ll.subVectors(r,e),Fu.crossVectors(Uu,ll);let d=this.direction.dot(Fu),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;gr.subVectors(this.origin,e);const p=h*this.direction.dot(ll.crossVectors(gr,ll));if(p<0)return null;const g=h*this.direction.dot(Uu.cross(gr));if(g<0||p+g>d)return null;const y=-h*gr.dot(Fu);return y<0?null:this.at(y/d,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Bt{constructor(e,n,r,l,u,d,h,p,g,y,_,v,M,b,w,S){Bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,r,l,u,d,h,p,g,y,_,v,M,b,w,S)}set(e,n,r,l,u,d,h,p,g,y,_,v,M,b,w,S){const m=this.elements;return m[0]=e,m[4]=n,m[8]=r,m[12]=l,m[1]=u,m[5]=d,m[9]=h,m[13]=p,m[2]=g,m[6]=y,m[10]=_,m[14]=v,m[3]=M,m[7]=b,m[11]=w,m[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bt().fromArray(this.elements)}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(e){const n=this.elements,r=e.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,r){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,n,r){return this.set(e.x,n.x,r.x,0,e.y,n.y,r.y,0,e.z,n.z,r.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,r=e.elements,l=1/Cs.setFromMatrixColumn(e,0).length(),u=1/Cs.setFromMatrixColumn(e,1).length(),d=1/Cs.setFromMatrixColumn(e,2).length();return n[0]=r[0]*l,n[1]=r[1]*l,n[2]=r[2]*l,n[3]=0,n[4]=r[4]*u,n[5]=r[5]*u,n[6]=r[6]*u,n[7]=0,n[8]=r[8]*d,n[9]=r[9]*d,n[10]=r[10]*d,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,r=e.x,l=e.y,u=e.z,d=Math.cos(r),h=Math.sin(r),p=Math.cos(l),g=Math.sin(l),y=Math.cos(u),_=Math.sin(u);if(e.order==="XYZ"){const v=d*y,M=d*_,b=h*y,w=h*_;n[0]=p*y,n[4]=-p*_,n[8]=g,n[1]=M+b*g,n[5]=v-w*g,n[9]=-h*p,n[2]=w-v*g,n[6]=b+M*g,n[10]=d*p}else if(e.order==="YXZ"){const v=p*y,M=p*_,b=g*y,w=g*_;n[0]=v+w*h,n[4]=b*h-M,n[8]=d*g,n[1]=d*_,n[5]=d*y,n[9]=-h,n[2]=M*h-b,n[6]=w+v*h,n[10]=d*p}else if(e.order==="ZXY"){const v=p*y,M=p*_,b=g*y,w=g*_;n[0]=v-w*h,n[4]=-d*_,n[8]=b+M*h,n[1]=M+b*h,n[5]=d*y,n[9]=w-v*h,n[2]=-d*g,n[6]=h,n[10]=d*p}else if(e.order==="ZYX"){const v=d*y,M=d*_,b=h*y,w=h*_;n[0]=p*y,n[4]=b*g-M,n[8]=v*g+w,n[1]=p*_,n[5]=w*g+v,n[9]=M*g-b,n[2]=-g,n[6]=h*p,n[10]=d*p}else if(e.order==="YZX"){const v=d*p,M=d*g,b=h*p,w=h*g;n[0]=p*y,n[4]=w-v*_,n[8]=b*_+M,n[1]=_,n[5]=d*y,n[9]=-h*y,n[2]=-g*y,n[6]=M*_+b,n[10]=v-w*_}else if(e.order==="XZY"){const v=d*p,M=d*g,b=h*p,w=h*g;n[0]=p*y,n[4]=-_,n[8]=g*y,n[1]=v*_+w,n[5]=d*y,n[9]=M*_-b,n[2]=b*_-M,n[6]=h*y,n[10]=w*_+v}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose($v,e,Kv)}lookAt(e,n,r){const l=this.elements;return zn.subVectors(e,n),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),vr.crossVectors(r,zn),vr.lengthSq()===0&&(Math.abs(r.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),vr.crossVectors(r,zn)),vr.normalize(),cl.crossVectors(zn,vr),l[0]=vr.x,l[4]=cl.x,l[8]=zn.x,l[1]=vr.y,l[5]=cl.y,l[9]=zn.y,l[2]=vr.z,l[6]=cl.z,l[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,l=n.elements,u=this.elements,d=r[0],h=r[4],p=r[8],g=r[12],y=r[1],_=r[5],v=r[9],M=r[13],b=r[2],w=r[6],S=r[10],m=r[14],I=r[3],D=r[7],C=r[11],Z=r[15],B=l[0],O=l[4],z=l[8],R=l[12],N=l[1],L=l[5],ae=l[9],ee=l[13],de=l[2],he=l[6],H=l[10],fe=l[14],U=l[3],ue=l[7],le=l[11],k=l[15];return u[0]=d*B+h*N+p*de+g*U,u[4]=d*O+h*L+p*he+g*ue,u[8]=d*z+h*ae+p*H+g*le,u[12]=d*R+h*ee+p*fe+g*k,u[1]=y*B+_*N+v*de+M*U,u[5]=y*O+_*L+v*he+M*ue,u[9]=y*z+_*ae+v*H+M*le,u[13]=y*R+_*ee+v*fe+M*k,u[2]=b*B+w*N+S*de+m*U,u[6]=b*O+w*L+S*he+m*ue,u[10]=b*z+w*ae+S*H+m*le,u[14]=b*R+w*ee+S*fe+m*k,u[3]=I*B+D*N+C*de+Z*U,u[7]=I*O+D*L+C*he+Z*ue,u[11]=I*z+D*ae+C*H+Z*le,u[15]=I*R+D*ee+C*fe+Z*k,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[4],l=e[8],u=e[12],d=e[1],h=e[5],p=e[9],g=e[13],y=e[2],_=e[6],v=e[10],M=e[14],b=e[3],w=e[7],S=e[11],m=e[15];return b*(+u*p*_-l*g*_-u*h*v+r*g*v+l*h*M-r*p*M)+w*(+n*p*M-n*g*v+u*d*v-l*d*M+l*g*y-u*p*y)+S*(+n*g*_-n*h*M-u*d*_+r*d*M+u*h*y-r*g*y)+m*(-l*h*y-n*p*_+n*h*v+l*d*_-r*d*v+r*p*y)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=n,l[14]=r),this}invert(){const e=this.elements,n=e[0],r=e[1],l=e[2],u=e[3],d=e[4],h=e[5],p=e[6],g=e[7],y=e[8],_=e[9],v=e[10],M=e[11],b=e[12],w=e[13],S=e[14],m=e[15],I=_*S*g-w*v*g+w*p*M-h*S*M-_*p*m+h*v*m,D=b*v*g-y*S*g-b*p*M+d*S*M+y*p*m-d*v*m,C=y*w*g-b*_*g+b*h*M-d*w*M-y*h*m+d*_*m,Z=b*_*p-y*w*p-b*h*v+d*w*v+y*h*S-d*_*S,B=n*I+r*D+l*C+u*Z;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/B;return e[0]=I*O,e[1]=(w*v*u-_*S*u-w*l*M+r*S*M+_*l*m-r*v*m)*O,e[2]=(h*S*u-w*p*u+w*l*g-r*S*g-h*l*m+r*p*m)*O,e[3]=(_*p*u-h*v*u-_*l*g+r*v*g+h*l*M-r*p*M)*O,e[4]=D*O,e[5]=(y*S*u-b*v*u+b*l*M-n*S*M-y*l*m+n*v*m)*O,e[6]=(b*p*u-d*S*u-b*l*g+n*S*g+d*l*m-n*p*m)*O,e[7]=(d*v*u-y*p*u+y*l*g-n*v*g-d*l*M+n*p*M)*O,e[8]=C*O,e[9]=(b*_*u-y*w*u-b*r*M+n*w*M+y*r*m-n*_*m)*O,e[10]=(d*w*u-b*h*u+b*r*g-n*w*g-d*r*m+n*h*m)*O,e[11]=(y*h*u-d*_*u-y*r*g+n*_*g+d*r*M-n*h*M)*O,e[12]=Z*O,e[13]=(y*w*l-b*_*l+b*r*v-n*w*v-y*r*S+n*_*S)*O,e[14]=(b*h*l-d*w*l-b*r*p+n*w*p+d*r*S-n*h*S)*O,e[15]=(d*_*l-y*h*l+y*r*p-n*_*p-d*r*v+n*h*v)*O,this}scale(e){const n=this.elements,r=e.x,l=e.y,u=e.z;return n[0]*=r,n[4]*=l,n[8]*=u,n[1]*=r,n[5]*=l,n[9]*=u,n[2]*=r,n[6]*=l,n[10]*=u,n[3]*=r,n[7]*=l,n[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,r,l))}makeTranslation(e,n,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const r=Math.cos(n),l=Math.sin(n),u=1-r,d=e.x,h=e.y,p=e.z,g=u*d,y=u*h;return this.set(g*d+r,g*h-l*p,g*p+l*h,0,g*h+l*p,y*h+r,y*p-l*d,0,g*p-l*h,y*p+l*d,u*p*p+r,0,0,0,0,1),this}makeScale(e,n,r){return this.set(e,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,n,r,l,u,d){return this.set(1,r,u,0,e,1,d,0,n,l,1,0,0,0,0,1),this}compose(e,n,r){const l=this.elements,u=n._x,d=n._y,h=n._z,p=n._w,g=u+u,y=d+d,_=h+h,v=u*g,M=u*y,b=u*_,w=d*y,S=d*_,m=h*_,I=p*g,D=p*y,C=p*_,Z=r.x,B=r.y,O=r.z;return l[0]=(1-(w+m))*Z,l[1]=(M+C)*Z,l[2]=(b-D)*Z,l[3]=0,l[4]=(M-C)*B,l[5]=(1-(v+m))*B,l[6]=(S+I)*B,l[7]=0,l[8]=(b+D)*O,l[9]=(S-I)*O,l[10]=(1-(v+w))*O,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,n,r){const l=this.elements;let u=Cs.set(l[0],l[1],l[2]).length();const d=Cs.set(l[4],l[5],l[6]).length(),h=Cs.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),e.x=l[12],e.y=l[13],e.z=l[14],fi.copy(this);const g=1/u,y=1/d,_=1/h;return fi.elements[0]*=g,fi.elements[1]*=g,fi.elements[2]*=g,fi.elements[4]*=y,fi.elements[5]*=y,fi.elements[6]*=y,fi.elements[8]*=_,fi.elements[9]*=_,fi.elements[10]*=_,n.setFromRotationMatrix(fi),r.x=u,r.y=d,r.z=h,this}makePerspective(e,n,r,l,u,d,h=Xi){const p=this.elements,g=2*u/(n-e),y=2*u/(r-l),_=(n+e)/(n-e),v=(r+l)/(r-l);let M,b;if(h===Xi)M=-(d+u)/(d-u),b=-2*d*u/(d-u);else if(h===Il)M=-d/(d-u),b=-d*u/(d-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=g,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=y,p[9]=v,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,n,r,l,u,d,h=Xi){const p=this.elements,g=1/(n-e),y=1/(r-l),_=1/(d-u),v=(n+e)*g,M=(r+l)*y;let b,w;if(h===Xi)b=(d+u)*_,w=-2*_;else if(h===Il)b=u*_,w=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-v,p[1]=0,p[5]=2*y,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=w,p[14]=-b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const n=this.elements,r=e.elements;for(let l=0;l<16;l++)if(n[l]!==r[l])return!1;return!0}fromArray(e,n=0){for(let r=0;r<16;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e[n+9]=r[9],e[n+10]=r[10],e[n+11]=r[11],e[n+12]=r[12],e[n+13]=r[13],e[n+14]=r[14],e[n+15]=r[15],e}}const Cs=new te,fi=new Bt,$v=new te(0,0,0),Kv=new te(1,1,1),vr=new te,cl=new te,zn=new te,tm=new Bt,nm=new qa;class Ni{constructor(e=0,n=0,r=0,l=Ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,r,l=this._order){return this._x=e,this._y=n,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,r=!0){const l=e.elements,u=l[0],d=l[4],h=l[8],p=l[1],g=l[5],y=l[9],_=l[2],v=l[6],M=l[10];switch(n){case"XYZ":this._y=Math.asin(Ln(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-y,M),this._z=Math.atan2(-d,u)):(this._x=Math.atan2(v,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Ln(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-_,u),this._z=0);break;case"ZXY":this._x=Math.asin(Ln(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,M),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Ln(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,M),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(Ln(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-y,g),this._y=Math.atan2(-_,u)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-Ln(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(v,g),this._y=Math.atan2(h,u)):(this._x=Math.atan2(-y,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,r){return tm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tm,n,r)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return nm.setFromEuler(this),this.setFromQuaternion(nm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ni.DEFAULT_ORDER="XYZ";class rf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zv=0;const im=new te,Rs=new qa,Bi=new Bt,ul=new te,ka=new te,Qv=new te,Jv=new qa,rm=new te(1,0,0),sm=new te(0,1,0),am=new te(0,0,1),om={type:"added"},e_={type:"removed"},Ps={type:"childadded",child:null},ku={type:"childremoved",child:null};class un extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zv++}),this.uuid=Xa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();const e=new te,n=new Ni,r=new qa,l=new te(1,1,1);function u(){r.setFromEuler(n,!1)}function d(){n.setFromQuaternion(r,void 0,!1)}n._onChange(u),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Bt},normalMatrix:{value:new ht}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Rs.setFromAxisAngle(e,n),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,n){return Rs.setFromAxisAngle(e,n),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(rm,e)}rotateY(e){return this.rotateOnAxis(sm,e)}rotateZ(e){return this.rotateOnAxis(am,e)}translateOnAxis(e,n){return im.copy(e).applyQuaternion(this.quaternion),this.position.add(im.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(rm,e)}translateY(e){return this.translateOnAxis(sm,e)}translateZ(e){return this.translateOnAxis(am,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,n,r){e.isVector3?ul.copy(e):ul.set(e,n,r);const l=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(ka,ul,this.up):Bi.lookAt(ul,ka,this.up),this.quaternion.setFromRotationMatrix(Bi),l&&(Bi.extractRotation(l.matrixWorld),Rs.setFromRotationMatrix(Bi),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(om),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(e_),ku.child=e,this.dispatchEvent(ku),ku.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(om),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let r=0,l=this.children.length;r<l;r++){const d=this.children[r].getObjectByProperty(e,n);if(d!==void 0)return d}}getObjectsByProperty(e,n,r=[]){this[e]===n&&r.push(this);const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].getObjectsByProperty(e,n,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,e,Qv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,Jv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let r=0,l=n.length;r<l;r++)n[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let r=0,l=n.length;r<l;r++)n[r].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let r=0,l=n.length;r<l;r++)n[r].updateMatrixWorld(e)}updateWorldMatrix(e,n){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",r={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function u(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let g=0,y=p.length;g<y;g++){const _=p[g];u(e.shapes,_)}else u(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,g=this.material.length;p<g;p++)h.push(u(e.materials,this.material[p]));l.material=h}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(u(e.animations,p))}}if(n){const h=d(e.geometries),p=d(e.materials),g=d(e.textures),y=d(e.images),_=d(e.shapes),v=d(e.skeletons),M=d(e.animations),b=d(e.nodes);h.length>0&&(r.geometries=h),p.length>0&&(r.materials=p),g.length>0&&(r.textures=g),y.length>0&&(r.images=y),_.length>0&&(r.shapes=_),v.length>0&&(r.skeletons=v),M.length>0&&(r.animations=M),b.length>0&&(r.nodes=b)}return r.object=l,r;function d(h){const p=[];for(const g in h){const y=h[g];delete y.metadata,p.push(y)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}un.DEFAULT_UP=new te(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hi=new te,zi=new te,Ou=new te,Vi=new te,Ds=new te,Ls=new te,lm=new te,ju=new te,Bu=new te,zu=new te,Vu=new Wt,Hu=new Wt,Gu=new Wt;class pi{constructor(e=new te,n=new te,r=new te){this.a=e,this.b=n,this.c=r}static getNormal(e,n,r,l){l.subVectors(r,n),hi.subVectors(e,n),l.cross(hi);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,n,r,l,u){hi.subVectors(l,n),zi.subVectors(r,n),Ou.subVectors(e,n);const d=hi.dot(hi),h=hi.dot(zi),p=hi.dot(Ou),g=zi.dot(zi),y=zi.dot(Ou),_=d*g-h*h;if(_===0)return u.set(0,0,0),null;const v=1/_,M=(g*p-h*y)*v,b=(d*y-h*p)*v;return u.set(1-M-b,b,M)}static containsPoint(e,n,r,l){return this.getBarycoord(e,n,r,l,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,n,r,l,u,d,h,p){return this.getBarycoord(e,n,r,l,Vi)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,Vi.x),p.addScaledVector(d,Vi.y),p.addScaledVector(h,Vi.z),p)}static getInterpolatedAttribute(e,n,r,l,u,d){return Vu.setScalar(0),Hu.setScalar(0),Gu.setScalar(0),Vu.fromBufferAttribute(e,n),Hu.fromBufferAttribute(e,r),Gu.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Vu,u.x),d.addScaledVector(Hu,u.y),d.addScaledVector(Gu,u.z),d}static isFrontFacing(e,n,r,l){return hi.subVectors(r,n),zi.subVectors(e,n),hi.cross(zi).dot(l)<0}set(e,n,r){return this.a.copy(e),this.b.copy(n),this.c.copy(r),this}setFromPointsAndIndices(e,n,r,l){return this.a.copy(e[n]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,n,r,l){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),hi.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return pi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,r,l,u){return pi.getInterpolation(e,this.a,this.b,this.c,n,r,l,u)}containsPoint(e){return pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const r=this.a,l=this.b,u=this.c;let d,h;Ds.subVectors(l,r),Ls.subVectors(u,r),ju.subVectors(e,r);const p=Ds.dot(ju),g=Ls.dot(ju);if(p<=0&&g<=0)return n.copy(r);Bu.subVectors(e,l);const y=Ds.dot(Bu),_=Ls.dot(Bu);if(y>=0&&_<=y)return n.copy(l);const v=p*_-y*g;if(v<=0&&p>=0&&y<=0)return d=p/(p-y),n.copy(r).addScaledVector(Ds,d);zu.subVectors(e,u);const M=Ds.dot(zu),b=Ls.dot(zu);if(b>=0&&M<=b)return n.copy(u);const w=M*g-p*b;if(w<=0&&g>=0&&b<=0)return h=g/(g-b),n.copy(r).addScaledVector(Ls,h);const S=y*b-M*_;if(S<=0&&_-y>=0&&M-b>=0)return lm.subVectors(u,l),h=(_-y)/(_-y+(M-b)),n.copy(l).addScaledVector(lm,h);const m=1/(S+w+v);return d=w*m,h=v*m,n.copy(r).addScaledVector(Ds,d).addScaledVector(Ls,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const bx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},dl={h:0,s:0,l:0};function Wu(s,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(e-s)*6*n:n<1/2?e:n<2/3?s+(e-s)*6*(2/3-n):s}class gt{constructor(e,n,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,r)}set(e,n,r){if(n===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,n,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.toWorkingColorSpace(this,n),this}setRGB(e,n,r,l=wt.workingColorSpace){return this.r=e,this.g=n,this.b=r,wt.toWorkingColorSpace(this,l),this}setHSL(e,n,r,l=wt.workingColorSpace){if(e=Ov(e,1),n=Ln(n,0,1),r=Ln(r,0,1),n===0)this.r=this.g=this.b=r;else{const u=r<=.5?r*(1+n):r+n-r*n,d=2*r-u;this.r=Wu(d,u,e+1/3),this.g=Wu(d,u,e),this.b=Wu(d,u,e-1/3)}return wt.toWorkingColorSpace(this,l),this}setStyle(e,n=ei){function r(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,n);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,n);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],d=u.length;if(d===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,n);if(d===6)return this.setHex(parseInt(u,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=ei){const r=bx[e.toLowerCase()];return r!==void 0?this.setHex(r,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return wt.fromWorkingColorSpace(_n.copy(this),e),Math.round(Ln(_n.r*255,0,255))*65536+Math.round(Ln(_n.g*255,0,255))*256+Math.round(Ln(_n.b*255,0,255))}getHexString(e=ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=wt.workingColorSpace){wt.fromWorkingColorSpace(_n.copy(this),n);const r=_n.r,l=_n.g,u=_n.b,d=Math.max(r,l,u),h=Math.min(r,l,u);let p,g;const y=(h+d)/2;if(h===d)p=0,g=0;else{const _=d-h;switch(g=y<=.5?_/(d+h):_/(2-d-h),d){case r:p=(l-u)/_+(l<u?6:0);break;case l:p=(u-r)/_+2;break;case u:p=(r-l)/_+4;break}p/=6}return e.h=p,e.s=g,e.l=y,e}getRGB(e,n=wt.workingColorSpace){return wt.fromWorkingColorSpace(_n.copy(this),n),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=ei){wt.fromWorkingColorSpace(_n.copy(this),e);const n=_n.r,r=_n.g,l=_n.b;return e!==ei?`color(${e} ${n.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,n,r){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+n,_r.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,r){return this.r=e.r+(n.r-e.r)*r,this.g=e.g+(n.g-e.g)*r,this.b=e.b+(n.b-e.b)*r,this}lerpHSL(e,n){this.getHSL(_r),e.getHSL(dl);const r=Nu(_r.h,dl.h,n),l=Nu(_r.s,dl.s,n),u=Nu(_r.l,dl.l,n);return this.setHSL(r,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,r=this.g,l=this.b,u=e.elements;return this.r=u[0]*n+u[3]*r+u[6]*l,this.g=u[1]*n+u[4]*r+u[7]*l,this.b=u[2]*n+u[5]*r+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new gt;gt.NAMES=bx;let t_=0;class ea extends Js{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=Xa(),this.name="",this.blending=Bs,this.side=br,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sd,this.blendDst=ad,this.blendEquation=$r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const r=e[n];if(r===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const l=this[n];if(l===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[n]=r}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(r.blending=this.blending),this.side!==br&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==sd&&(r.blendSrc=this.blendSrc),this.blendDst!==ad&&(r.blendDst=this.blendDst),this.blendEquation!==$r&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wp&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(u){const d=[];for(const h in u){const p=u[h];delete p.metadata,d.push(p)}return d}if(n){const u=l(e.textures),d=l(e.images);u.length>0&&(r.textures=u),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let r=null;if(n!==null){const l=n.length;r=new Array(l);for(let u=0;u!==l;++u)r[u]=n[u].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Tx extends ea{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=lx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Yt=new te,fl=new Ct;class Ai{constructor(e,n,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=r,this.usage=Xp,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,r){e*=this.itemSize,r*=n.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=n.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,r=this.count;n<r;n++)fl.fromBufferAttribute(this,n),fl.applyMatrix3(e),this.setXY(n,fl.x,fl.y);else if(this.itemSize===3)for(let n=0,r=this.count;n<r;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix3(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let n=0,r=this.count;n<r;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix4(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let n=0,r=this.count;n<r;n++)Yt.fromBufferAttribute(this,n),Yt.applyNormalMatrix(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let n=0,r=this.count;n<r;n++)Yt.fromBufferAttribute(this,n),Yt.transformDirection(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let r=this.array[e*this.itemSize+n];return this.normalized&&(r=Ia(r,this.array)),r}setComponent(e,n,r){return this.normalized&&(r=Dn(r,this.array)),this.array[e*this.itemSize+n]=r,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Ia(n,this.array)),n}setX(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Ia(n,this.array)),n}setY(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Ia(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Ia(n,this.array)),n}setW(e,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,r){return e*=this.itemSize,this.normalized&&(n=Dn(n,this.array),r=Dn(r,this.array)),this.array[e+0]=n,this.array[e+1]=r,this}setXYZ(e,n,r,l){return e*=this.itemSize,this.normalized&&(n=Dn(n,this.array),r=Dn(r,this.array),l=Dn(l,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,n,r,l,u){return e*=this.itemSize,this.normalized&&(n=Dn(n,this.array),r=Dn(r,this.array),l=Dn(l,this.array),u=Dn(u,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xp&&(e.usage=this.usage),e}}class Ax extends Ai{constructor(e,n,r){super(new Uint16Array(e),n,r)}}class Nx extends Ai{constructor(e,n,r){super(new Uint32Array(e),n,r)}}class dn extends Ai{constructor(e,n,r){super(new Float32Array(e),n,r)}}let n_=0;const Jn=new Bt,Xu=new un,Is=new te,Vn=new Ya,Oa=new Ya,on=new te;class vi extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=Xa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mx(e)?Nx:Ax)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,r=0){this.groups.push({start:e,count:n,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const u=new ht().getNormalMatrix(e);r.applyNormalMatrix(u),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,n,r){return Jn.makeTranslation(e,n,r),this.applyMatrix4(Jn),this}scale(e,n,r){return Jn.makeScale(e,n,r),this.applyMatrix4(Jn),this}lookAt(e){return Xu.lookAt(e),Xu.updateMatrix(),this.applyMatrix4(Xu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const r=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new dn(r,3))}else{for(let r=0,l=n.count;r<l;r++){const u=e[r];n.setXYZ(r,u.x,u.y,u.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ya);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new te(-1/0,-1/0,-1/0),new te(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let r=0,l=n.length;r<l;r++){const u=n[r];Vn.setFromBufferAttribute(u),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bl);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new te,1/0);return}if(e){const r=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),n)for(let u=0,d=n.length;u<d;u++){const h=n[u];Oa.setFromBufferAttribute(h),this.morphTargetsRelative?(on.addVectors(Vn.min,Oa.min),Vn.expandByPoint(on),on.addVectors(Vn.max,Oa.max),Vn.expandByPoint(on)):(Vn.expandByPoint(Oa.min),Vn.expandByPoint(Oa.max))}Vn.getCenter(r);let l=0;for(let u=0,d=e.count;u<d;u++)on.fromBufferAttribute(e,u),l=Math.max(l,r.distanceToSquared(on));if(n)for(let u=0,d=n.length;u<d;u++){const h=n[u],p=this.morphTargetsRelative;for(let g=0,y=h.count;g<y;g++)on.fromBufferAttribute(h,g),p&&(Is.fromBufferAttribute(e,g),on.add(Is)),l=Math.max(l,r.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=n.position,l=n.normal,u=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ai(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),h=[],p=[];for(let z=0;z<r.count;z++)h[z]=new te,p[z]=new te;const g=new te,y=new te,_=new te,v=new Ct,M=new Ct,b=new Ct,w=new te,S=new te;function m(z,R,N){g.fromBufferAttribute(r,z),y.fromBufferAttribute(r,R),_.fromBufferAttribute(r,N),v.fromBufferAttribute(u,z),M.fromBufferAttribute(u,R),b.fromBufferAttribute(u,N),y.sub(g),_.sub(g),M.sub(v),b.sub(v);const L=1/(M.x*b.y-b.x*M.y);isFinite(L)&&(w.copy(y).multiplyScalar(b.y).addScaledVector(_,-M.y).multiplyScalar(L),S.copy(_).multiplyScalar(M.x).addScaledVector(y,-b.x).multiplyScalar(L),h[z].add(w),h[R].add(w),h[N].add(w),p[z].add(S),p[R].add(S),p[N].add(S))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let z=0,R=I.length;z<R;++z){const N=I[z],L=N.start,ae=N.count;for(let ee=L,de=L+ae;ee<de;ee+=3)m(e.getX(ee+0),e.getX(ee+1),e.getX(ee+2))}const D=new te,C=new te,Z=new te,B=new te;function O(z){Z.fromBufferAttribute(l,z),B.copy(Z);const R=h[z];D.copy(R),D.sub(Z.multiplyScalar(Z.dot(R))).normalize(),C.crossVectors(B,R);const L=C.dot(p[z])<0?-1:1;d.setXYZW(z,D.x,D.y,D.z,L)}for(let z=0,R=I.length;z<R;++z){const N=I[z],L=N.start,ae=N.count;for(let ee=L,de=L+ae;ee<de;ee+=3)O(e.getX(ee+0)),O(e.getX(ee+1)),O(e.getX(ee+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ai(new Float32Array(n.count*3),3),this.setAttribute("normal",r);else for(let v=0,M=r.count;v<M;v++)r.setXYZ(v,0,0,0);const l=new te,u=new te,d=new te,h=new te,p=new te,g=new te,y=new te,_=new te;if(e)for(let v=0,M=e.count;v<M;v+=3){const b=e.getX(v+0),w=e.getX(v+1),S=e.getX(v+2);l.fromBufferAttribute(n,b),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,S),y.subVectors(d,u),_.subVectors(l,u),y.cross(_),h.fromBufferAttribute(r,b),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,S),h.add(y),p.add(y),g.add(y),r.setXYZ(b,h.x,h.y,h.z),r.setXYZ(w,p.x,p.y,p.z),r.setXYZ(S,g.x,g.y,g.z)}else for(let v=0,M=n.count;v<M;v+=3)l.fromBufferAttribute(n,v+0),u.fromBufferAttribute(n,v+1),d.fromBufferAttribute(n,v+2),y.subVectors(d,u),_.subVectors(l,u),y.cross(_),r.setXYZ(v+0,y.x,y.y,y.z),r.setXYZ(v+1,y.x,y.y,y.z),r.setXYZ(v+2,y.x,y.y,y.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,r=e.count;n<r;n++)on.fromBufferAttribute(e,n),on.normalize(),e.setXYZ(n,on.x,on.y,on.z)}toNonIndexed(){function e(h,p){const g=h.array,y=h.itemSize,_=h.normalized,v=new g.constructor(p.length*y);let M=0,b=0;for(let w=0,S=p.length;w<S;w++){h.isInterleavedBufferAttribute?M=p[w]*h.data.stride+h.offset:M=p[w]*y;for(let m=0;m<y;m++)v[b++]=g[M++]}return new Ai(v,y,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new vi,r=this.index.array,l=this.attributes;for(const h in l){const p=l[h],g=e(p,r);n.setAttribute(h,g)}const u=this.morphAttributes;for(const h in u){const p=[],g=u[h];for(let y=0,_=g.length;y<_;y++){const v=g[y],M=e(v,r);p.push(M)}n.morphAttributes[h]=p}n.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const g=d[h];n.addGroup(g.start,g.count,g.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const r=this.attributes;for(const p in r){const g=r[p];e.data.attributes[p]=g.toJSON(e.data)}const l={};let u=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],y=[];for(let _=0,v=g.length;_<v;_++){const M=g[_];y.push(M.toJSON(e.data))}y.length>0&&(l[p]=y,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(n));const l=e.attributes;for(const g in l){const y=l[g];this.setAttribute(g,y.clone(n))}const u=e.morphAttributes;for(const g in u){const y=[],_=u[g];for(let v=0,M=_.length;v<M;v++)y.push(_[v].clone(n));this.morphAttributes[g]=y}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let g=0,y=d.length;g<y;g++){const _=d[g];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cm=new Bt,Hr=new nf,hl=new Bl,um=new te,pl=new te,ml=new te,xl=new te,qu=new te,gl=new te,dm=new te,vl=new te;class xi extends un{constructor(e=new vi,n=new Tx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const l=n[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}getVertexPosition(e,n){const r=this.geometry,l=r.attributes.position,u=r.morphAttributes.position,d=r.morphTargetsRelative;n.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(u&&h){gl.set(0,0,0);for(let p=0,g=u.length;p<g;p++){const y=h[p],_=u[p];y!==0&&(qu.fromBufferAttribute(_,e),d?gl.addScaledVector(qu,y):gl.addScaledVector(qu.sub(n),y))}n.add(gl)}return n}raycast(e,n){const r=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),hl.copy(r.boundingSphere),hl.applyMatrix4(u),Hr.copy(e.ray).recast(e.near),!(hl.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(hl,um)===null||Hr.origin.distanceToSquared(um)>(e.far-e.near)**2))&&(cm.copy(u).invert(),Hr.copy(e.ray).applyMatrix4(cm),!(r.boundingBox!==null&&Hr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,n,Hr)))}_computeIntersections(e,n,r){let l;const u=this.geometry,d=this.material,h=u.index,p=u.attributes.position,g=u.attributes.uv,y=u.attributes.uv1,_=u.attributes.normal,v=u.groups,M=u.drawRange;if(h!==null)if(Array.isArray(d))for(let b=0,w=v.length;b<w;b++){const S=v[b],m=d[S.materialIndex],I=Math.max(S.start,M.start),D=Math.min(h.count,Math.min(S.start+S.count,M.start+M.count));for(let C=I,Z=D;C<Z;C+=3){const B=h.getX(C),O=h.getX(C+1),z=h.getX(C+2);l=_l(this,m,e,r,g,y,_,B,O,z),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=S.materialIndex,n.push(l))}}else{const b=Math.max(0,M.start),w=Math.min(h.count,M.start+M.count);for(let S=b,m=w;S<m;S+=3){const I=h.getX(S),D=h.getX(S+1),C=h.getX(S+2);l=_l(this,d,e,r,g,y,_,I,D,C),l&&(l.faceIndex=Math.floor(S/3),n.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let b=0,w=v.length;b<w;b++){const S=v[b],m=d[S.materialIndex],I=Math.max(S.start,M.start),D=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let C=I,Z=D;C<Z;C+=3){const B=C,O=C+1,z=C+2;l=_l(this,m,e,r,g,y,_,B,O,z),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=S.materialIndex,n.push(l))}}else{const b=Math.max(0,M.start),w=Math.min(p.count,M.start+M.count);for(let S=b,m=w;S<m;S+=3){const I=S,D=S+1,C=S+2;l=_l(this,d,e,r,g,y,_,I,D,C),l&&(l.faceIndex=Math.floor(S/3),n.push(l))}}}}function i_(s,e,n,r,l,u,d,h){let p;if(e.side===In?p=r.intersectTriangle(d,u,l,!0,h):p=r.intersectTriangle(l,u,d,e.side===br,h),p===null)return null;vl.copy(h),vl.applyMatrix4(s.matrixWorld);const g=n.ray.origin.distanceTo(vl);return g<n.near||g>n.far?null:{distance:g,point:vl.clone(),object:s}}function _l(s,e,n,r,l,u,d,h,p,g){s.getVertexPosition(h,pl),s.getVertexPosition(p,ml),s.getVertexPosition(g,xl);const y=i_(s,e,n,r,pl,ml,xl,dm);if(y){const _=new te;pi.getBarycoord(dm,pl,ml,xl,_),l&&(y.uv=pi.getInterpolatedAttribute(l,h,p,g,_,new Ct)),u&&(y.uv1=pi.getInterpolatedAttribute(u,h,p,g,_,new Ct)),d&&(y.normal=pi.getInterpolatedAttribute(d,h,p,g,_,new te),y.normal.dot(r.direction)>0&&y.normal.multiplyScalar(-1));const v={a:h,b:p,c:g,normal:new te,materialIndex:0};pi.getNormal(pl,ml,xl,v.normal),y.face=v,y.barycoord=_}return y}class $a extends vi{constructor(e=1,n=1,r=1,l=1,u=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:r,widthSegments:l,heightSegments:u,depthSegments:d};const h=this;l=Math.floor(l),u=Math.floor(u),d=Math.floor(d);const p=[],g=[],y=[],_=[];let v=0,M=0;b("z","y","x",-1,-1,r,n,e,d,u,0),b("z","y","x",1,-1,r,n,-e,d,u,1),b("x","z","y",1,1,e,r,n,l,d,2),b("x","z","y",1,-1,e,r,-n,l,d,3),b("x","y","z",1,-1,e,n,r,l,u,4),b("x","y","z",-1,-1,e,n,-r,l,u,5),this.setIndex(p),this.setAttribute("position",new dn(g,3)),this.setAttribute("normal",new dn(y,3)),this.setAttribute("uv",new dn(_,2));function b(w,S,m,I,D,C,Z,B,O,z,R){const N=C/O,L=Z/z,ae=C/2,ee=Z/2,de=B/2,he=O+1,H=z+1;let fe=0,U=0;const ue=new te;for(let le=0;le<H;le++){const k=le*L-ee;for(let re=0;re<he;re++){const Ce=re*N-ae;ue[w]=Ce*I,ue[S]=k*D,ue[m]=de,g.push(ue.x,ue.y,ue.z),ue[w]=0,ue[S]=0,ue[m]=B>0?1:-1,y.push(ue.x,ue.y,ue.z),_.push(re/O),_.push(1-le/z),fe+=1}}for(let le=0;le<z;le++)for(let k=0;k<O;k++){const re=v+k+he*le,Ce=v+k+he*(le+1),K=v+(k+1)+he*(le+1),me=v+(k+1)+he*le;p.push(re,Ce,me),p.push(Ce,K,me),U+=6}h.addGroup(M,U,R),M+=U,v+=fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $a(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zs(s){const e={};for(const n in s){e[n]={};for(const r in s[n]){const l=s[n][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][r]=null):e[n][r]=l.clone():Array.isArray(l)?e[n][r]=l.slice():e[n][r]=l}}return e}function En(s){const e={};for(let n=0;n<s.length;n++){const r=Zs(s[n]);for(const l in r)e[l]=r[l]}return e}function r_(s){const e=[];for(let n=0;n<s.length;n++)e.push(s[n].clone());return e}function Cx(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}const s_={clone:Zs,merge:En};var a_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tr extends ea{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a_,this.fragmentShader=o_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=r_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?n.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?n.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?n.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?n.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?n.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?n.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?n.uniforms[l]={type:"m4",value:d.toArray()}:n.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(n.extensions=r),n}}class Rx extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Xi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const yr=new te,fm=new Ct,hm=new Ct;class ti extends Rx{constructor(e=50,n=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Gd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Au*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gd*2*Math.atan(Math.tan(Au*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,r){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,n){return this.getViewBounds(e,fm,hm),n.subVectors(hm,fm)}setViewOffset(e,n,r,l,u,d){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Au*.5*this.fov)/this.zoom,r=2*n,l=this.aspect*r,u=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,g=d.fullHeight;u+=d.offsetX*l/p,n-=d.offsetY*r/g,l*=d.width/p,r*=d.height/g}const h=this.filmOffset;h!==0&&(u+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,n,n-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Us=-90,Fs=1;class l_ extends un{constructor(e,n,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ti(Us,Fs,e,n);l.layers=this.layers,this.add(l);const u=new ti(Us,Fs,e,n);u.layers=this.layers,this.add(u);const d=new ti(Us,Fs,e,n);d.layers=this.layers,this.add(d);const h=new ti(Us,Fs,e,n);h.layers=this.layers,this.add(h);const p=new ti(Us,Fs,e,n);p.layers=this.layers,this.add(p);const g=new ti(Us,Fs,e,n);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[r,l,u,d,h,p]=n;for(const g of n)this.remove(g);if(e===Xi)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Il)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of n)this.add(g),g.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,d,h,p,g,y]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(n,u),e.setRenderTarget(r,1,l),e.render(n,d),e.setRenderTarget(r,2,l),e.render(n,h),e.setRenderTarget(r,3,l),e.render(n,p),e.setRenderTarget(r,4,l),e.render(n,g),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,l),e.render(n,y),e.setRenderTarget(_,v,M),e.xr.enabled=b,r.texture.needsPMREMUpdate=!0}}class Px extends Un{constructor(e,n,r,l,u,d,h,p,g,y){e=e!==void 0?e:[],n=n!==void 0?n:qs,super(e,n,r,l,u,d,h,p,g,y),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class c_ extends es{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new Px(l,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Ti}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new $a(5,5,5),u=new Tr({name:"CubemapFromEquirect",uniforms:Zs(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:In,blending:Er});u.uniforms.tEquirect.value=n;const d=new xi(l,u),h=n.minFilter;return n.minFilter===Qr&&(n.minFilter=Ti),new l_(1,10,this).update(e,d),n.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,n,r,l){const u=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(n,r,l);e.setRenderTarget(u)}}const Yu=new te,u_=new te,d_=new ht;class qr{constructor(e=new te(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,r,l){return this.normal.set(e,n,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,r){const l=Yu.subVectors(r,n).cross(u_.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const r=e.delta(Yu),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:n.copy(e.start).addScaledVector(r,u)}intersectsLine(e){const n=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return n<0&&r>0||r<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const r=n||d_.getNormalMatrix(e),l=this.coplanarPoint(Yu).applyMatrix4(e),u=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gr=new Bl,yl=new te;class sf{constructor(e=new qr,n=new qr,r=new qr,l=new qr,u=new qr,d=new qr){this.planes=[e,n,r,l,u,d]}set(e,n,r,l,u,d){const h=this.planes;return h[0].copy(e),h[1].copy(n),h[2].copy(r),h[3].copy(l),h[4].copy(u),h[5].copy(d),this}copy(e){const n=this.planes;for(let r=0;r<6;r++)n[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,n=Xi){const r=this.planes,l=e.elements,u=l[0],d=l[1],h=l[2],p=l[3],g=l[4],y=l[5],_=l[6],v=l[7],M=l[8],b=l[9],w=l[10],S=l[11],m=l[12],I=l[13],D=l[14],C=l[15];if(r[0].setComponents(p-u,v-g,S-M,C-m).normalize(),r[1].setComponents(p+u,v+g,S+M,C+m).normalize(),r[2].setComponents(p+d,v+y,S+b,C+I).normalize(),r[3].setComponents(p-d,v-y,S-b,C-I).normalize(),r[4].setComponents(p-h,v-_,S-w,C-D).normalize(),n===Xi)r[5].setComponents(p+h,v+_,S+w,C+D).normalize();else if(n===Il)r[5].setComponents(h,_,w,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){return Gr.center.set(0,0,0),Gr.radius=.7071067811865476,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){const n=this.planes,r=e.center,l=-e.radius;for(let u=0;u<6;u++)if(n[u].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const n=this.planes;for(let r=0;r<6;r++){const l=n[r];if(yl.x=l.normal.x>0?e.max.x:e.min.x,yl.y=l.normal.y>0?e.max.y:e.min.y,yl.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(yl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let r=0;r<6;r++)if(n[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Dx(){let s=null,e=!1,n=null,r=null;function l(u,d){n(u,d),r=s.requestAnimationFrame(l)}return{start:function(){e!==!0&&n!==null&&(r=s.requestAnimationFrame(l),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(u){n=u},setContext:function(u){s=u}}}function f_(s){const e=new WeakMap;function n(h,p){const g=h.array,y=h.usage,_=g.byteLength,v=s.createBuffer();s.bindBuffer(p,v),s.bufferData(p,g,y),h.onUploadCallback();let M;if(g instanceof Float32Array)M=s.FLOAT;else if(g instanceof Uint16Array)h.isFloat16BufferAttribute?M=s.HALF_FLOAT:M=s.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=s.SHORT;else if(g instanceof Uint32Array)M=s.UNSIGNED_INT;else if(g instanceof Int32Array)M=s.INT;else if(g instanceof Int8Array)M=s.BYTE;else if(g instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:v,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:_}}function r(h,p,g){const y=p.array,_=p.updateRanges;if(s.bindBuffer(g,h),_.length===0)s.bufferSubData(g,0,y);else{_.sort((M,b)=>M.start-b.start);let v=0;for(let M=1;M<_.length;M++){const b=_[v],w=_[M];w.start<=b.start+b.count+1?b.count=Math.max(b.count,w.start+w.count-b.start):(++v,_[v]=w)}_.length=v+1;for(let M=0,b=_.length;M<b;M++){const w=_[M];s.bufferSubData(g,w.start*y.BYTES_PER_ELEMENT,y,w.start,w.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(s.deleteBuffer(p.buffer),e.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const y=e.get(h);(!y||y.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=e.get(h);if(g===void 0)e.set(h,n(h,p));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,h,p),g.version=h.version}}return{get:l,remove:u,update:d}}class zl extends vi{constructor(e=1,n=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:r,heightSegments:l};const u=e/2,d=n/2,h=Math.floor(r),p=Math.floor(l),g=h+1,y=p+1,_=e/h,v=n/p,M=[],b=[],w=[],S=[];for(let m=0;m<y;m++){const I=m*v-d;for(let D=0;D<g;D++){const C=D*_-u;b.push(C,-I,0),w.push(0,0,1),S.push(D/h),S.push(1-m/p)}}for(let m=0;m<p;m++)for(let I=0;I<h;I++){const D=I+g*m,C=I+g*(m+1),Z=I+1+g*(m+1),B=I+1+g*m;M.push(D,C,B),M.push(C,Z,B)}this.setIndex(M),this.setAttribute("position",new dn(b,3)),this.setAttribute("normal",new dn(w,3)),this.setAttribute("uv",new dn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zl(e.width,e.height,e.widthSegments,e.heightSegments)}}var h_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p_=`#ifdef USE_ALPHAHASH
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
#endif`,m_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,__=`#ifdef USE_AOMAP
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
#endif`,y_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S_=`#ifdef USE_BATCHING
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
#endif`,M_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T_=`#ifdef USE_IRIDESCENCE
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
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,L_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,I_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,F_=`#define PI 3.141592653589793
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
} // validated`,k_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,j_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H_="gl_FragColor = linearToOutputTexel( gl_FragColor );",G_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W_=`#ifdef USE_ENVMAP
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
#endif`,X_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,q_=`#ifdef USE_ENVMAP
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
#endif`,Y_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$_=`#ifdef USE_ENVMAP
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
#endif`,K_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ey=`#ifdef USE_GRADIENTMAP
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
}`,ty=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ny=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ry=`uniform bool receiveShadow;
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
#endif`,sy=`#ifdef USE_ENVMAP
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
#endif`,ay=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ly=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uy=`PhysicalMaterial material;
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
#endif`,dy=`struct PhysicalMaterial {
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
#endif`,hy=`#if defined( RE_IndirectDiffuse )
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
#endif`,py=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,my=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_y=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,My=`#if defined( USE_POINTS_UV )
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
#endif`,wy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,by=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ty=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ny=`#ifdef USE_MORPHTARGETS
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
#endif`,Cy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ry=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Py=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iy=`#ifndef FLAT_SHADED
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
#endif`,Fy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ky=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,jy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,By=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ky=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zy=`float getShadowMask() {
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
}`,Qy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jy=`#ifdef USE_SKINNING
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
#endif`,eS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tS=`#ifdef USE_SKINNING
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
#endif`,nS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,aS=`#ifdef USE_TRANSMISSION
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
#endif`,oS=`#ifdef USE_TRANSMISSION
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
#endif`,lS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,hS=`uniform sampler2D t2D;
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
}`,pS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vS=`#include <common>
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
}`,_S=`#if DEPTH_PACKING == 3200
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
}`,yS=`#define DISTANCE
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
}`,SS=`#define DISTANCE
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
}`,MS=`varying vec3 vWorldDirection;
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
}`,wS=`uniform float scale;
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
}`,bS=`uniform vec3 diffuse;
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
}`,TS=`#include <common>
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
}`,NS=`#define LAMBERT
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
}`,CS=`#define LAMBERT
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
}`,RS=`#define MATCAP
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
}`,PS=`#define MATCAP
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
}`,DS=`#define NORMAL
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
}`,LS=`#define NORMAL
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
}`,IS=`#define PHONG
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
}`,FS=`#define STANDARD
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
}`,kS=`#define STANDARD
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
}`,jS=`#define TOON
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
}`,BS=`uniform float size;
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
}`,zS=`uniform vec3 diffuse;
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
}`,VS=`#include <common>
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
}`,HS=`uniform vec3 color;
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
}`,GS=`uniform float rotation;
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
}`,WS=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:h_,alphahash_pars_fragment:p_,alphamap_fragment:m_,alphamap_pars_fragment:x_,alphatest_fragment:g_,alphatest_pars_fragment:v_,aomap_fragment:__,aomap_pars_fragment:y_,batching_pars_vertex:S_,batching_vertex:M_,begin_vertex:E_,beginnormal_vertex:w_,bsdfs:b_,iridescence_fragment:T_,bumpmap_pars_fragment:A_,clipping_planes_fragment:N_,clipping_planes_pars_fragment:C_,clipping_planes_pars_vertex:R_,clipping_planes_vertex:P_,color_fragment:D_,color_pars_fragment:L_,color_pars_vertex:I_,color_vertex:U_,common:F_,cube_uv_reflection_fragment:k_,defaultnormal_vertex:O_,displacementmap_pars_vertex:j_,displacementmap_vertex:B_,emissivemap_fragment:z_,emissivemap_pars_fragment:V_,colorspace_fragment:H_,colorspace_pars_fragment:G_,envmap_fragment:W_,envmap_common_pars_fragment:X_,envmap_pars_fragment:q_,envmap_pars_vertex:Y_,envmap_physical_pars_fragment:sy,envmap_vertex:$_,fog_vertex:K_,fog_pars_vertex:Z_,fog_fragment:Q_,fog_pars_fragment:J_,gradientmap_pars_fragment:ey,lightmap_pars_fragment:ty,lights_lambert_fragment:ny,lights_lambert_pars_fragment:iy,lights_pars_begin:ry,lights_toon_fragment:ay,lights_toon_pars_fragment:oy,lights_phong_fragment:ly,lights_phong_pars_fragment:cy,lights_physical_fragment:uy,lights_physical_pars_fragment:dy,lights_fragment_begin:fy,lights_fragment_maps:hy,lights_fragment_end:py,logdepthbuf_fragment:my,logdepthbuf_pars_fragment:xy,logdepthbuf_pars_vertex:gy,logdepthbuf_vertex:vy,map_fragment:_y,map_pars_fragment:yy,map_particle_fragment:Sy,map_particle_pars_fragment:My,metalnessmap_fragment:Ey,metalnessmap_pars_fragment:wy,morphinstance_vertex:by,morphcolor_vertex:Ty,morphnormal_vertex:Ay,morphtarget_pars_vertex:Ny,morphtarget_vertex:Cy,normal_fragment_begin:Ry,normal_fragment_maps:Py,normal_pars_fragment:Dy,normal_pars_vertex:Ly,normal_vertex:Iy,normalmap_pars_fragment:Uy,clearcoat_normal_fragment_begin:Fy,clearcoat_normal_fragment_maps:ky,clearcoat_pars_fragment:Oy,iridescence_pars_fragment:jy,opaque_fragment:By,packing:zy,premultiplied_alpha_fragment:Vy,project_vertex:Hy,dithering_fragment:Gy,dithering_pars_fragment:Wy,roughnessmap_fragment:Xy,roughnessmap_pars_fragment:qy,shadowmap_pars_fragment:Yy,shadowmap_pars_vertex:$y,shadowmap_vertex:Ky,shadowmask_pars_fragment:Zy,skinbase_vertex:Qy,skinning_pars_vertex:Jy,skinning_vertex:eS,skinnormal_vertex:tS,specularmap_fragment:nS,specularmap_pars_fragment:iS,tonemapping_fragment:rS,tonemapping_pars_fragment:sS,transmission_fragment:aS,transmission_pars_fragment:oS,uv_pars_fragment:lS,uv_pars_vertex:cS,uv_vertex:uS,worldpos_vertex:dS,background_vert:fS,background_frag:hS,backgroundCube_vert:pS,backgroundCube_frag:mS,cube_vert:xS,cube_frag:gS,depth_vert:vS,depth_frag:_S,distanceRGBA_vert:yS,distanceRGBA_frag:SS,equirect_vert:MS,equirect_frag:ES,linedashed_vert:wS,linedashed_frag:bS,meshbasic_vert:TS,meshbasic_frag:AS,meshlambert_vert:NS,meshlambert_frag:CS,meshmatcap_vert:RS,meshmatcap_frag:PS,meshnormal_vert:DS,meshnormal_frag:LS,meshphong_vert:IS,meshphong_frag:US,meshphysical_vert:FS,meshphysical_frag:kS,meshtoon_vert:OS,meshtoon_frag:jS,points_vert:BS,points_frag:zS,shadow_vert:VS,shadow_frag:HS,sprite_vert:GS,sprite_frag:WS},Le={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},bi={basic:{uniforms:En([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:En([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new gt(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:En([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:En([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:En([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new gt(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:En([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:En([Le.points,Le.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:En([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:En([Le.common,Le.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:En([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:En([Le.sprite,Le.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:En([Le.common,Le.displacementmap,{referencePosition:{value:new te},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:En([Le.lights,Le.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};bi.physical={uniforms:En([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};const Sl={r:0,b:0,g:0},Wr=new Ni,XS=new Bt;function qS(s,e,n,r,l,u,d){const h=new gt(0);let p=u===!0?0:1,g,y,_=null,v=0,M=null;function b(I){let D=I.isScene===!0?I.background:null;return D&&D.isTexture&&(D=(I.backgroundBlurriness>0?n:e).get(D)),D}function w(I){let D=!1;const C=b(I);C===null?m(h,p):C&&C.isColor&&(m(C,1),D=!0);const Z=s.xr.getEnvironmentBlendMode();Z==="additive"?r.buffers.color.setClear(0,0,0,1,d):Z==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,d),(s.autoClear||D)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(I,D){const C=b(D);C&&(C.isCubeTexture||C.mapping===Ol)?(y===void 0&&(y=new xi(new $a(1,1,1),new Tr({name:"BackgroundCubeMaterial",uniforms:Zs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),y.geometry.deleteAttribute("normal"),y.geometry.deleteAttribute("uv"),y.onBeforeRender=function(Z,B,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(y.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(y)),Wr.copy(D.backgroundRotation),Wr.x*=-1,Wr.y*=-1,Wr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Wr.y*=-1,Wr.z*=-1),y.material.uniforms.envMap.value=C,y.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,y.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,y.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,y.material.uniforms.backgroundRotation.value.setFromMatrix4(XS.makeRotationFromEuler(Wr)),y.material.toneMapped=wt.getTransfer(C.colorSpace)!==Lt,(_!==C||v!==C.version||M!==s.toneMapping)&&(y.material.needsUpdate=!0,_=C,v=C.version,M=s.toneMapping),y.layers.enableAll(),I.unshift(y,y.geometry,y.material,0,0,null)):C&&C.isTexture&&(g===void 0&&(g=new xi(new zl(2,2),new Tr({name:"BackgroundMaterial",uniforms:Zs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:br,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=C,g.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,g.material.toneMapped=wt.getTransfer(C.colorSpace)!==Lt,C.matrixAutoUpdate===!0&&C.updateMatrix(),g.material.uniforms.uvTransform.value.copy(C.matrix),(_!==C||v!==C.version||M!==s.toneMapping)&&(g.material.needsUpdate=!0,_=C,v=C.version,M=s.toneMapping),g.layers.enableAll(),I.unshift(g,g.geometry,g.material,0,0,null))}function m(I,D){I.getRGB(Sl,Cx(s)),r.buffers.color.setClear(Sl.r,Sl.g,Sl.b,D,d)}return{getClearColor:function(){return h},setClearColor:function(I,D=1){h.set(I),p=D,m(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(I){p=I,m(h,p)},render:w,addToRenderList:S}}function YS(s,e){const n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},l=v(null);let u=l,d=!1;function h(N,L,ae,ee,de){let he=!1;const H=_(ee,ae,L);u!==H&&(u=H,g(u.object)),he=M(N,ee,ae,de),he&&b(N,ee,ae,de),de!==null&&e.update(de,s.ELEMENT_ARRAY_BUFFER),(he||d)&&(d=!1,C(N,L,ae,ee),de!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(de).buffer))}function p(){return s.createVertexArray()}function g(N){return s.bindVertexArray(N)}function y(N){return s.deleteVertexArray(N)}function _(N,L,ae){const ee=ae.wireframe===!0;let de=r[N.id];de===void 0&&(de={},r[N.id]=de);let he=de[L.id];he===void 0&&(he={},de[L.id]=he);let H=he[ee];return H===void 0&&(H=v(p()),he[ee]=H),H}function v(N){const L=[],ae=[],ee=[];for(let de=0;de<n;de++)L[de]=0,ae[de]=0,ee[de]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:ae,attributeDivisors:ee,object:N,attributes:{},index:null}}function M(N,L,ae,ee){const de=u.attributes,he=L.attributes;let H=0;const fe=ae.getAttributes();for(const U in fe)if(fe[U].location>=0){const le=de[U];let k=he[U];if(k===void 0&&(U==="instanceMatrix"&&N.instanceMatrix&&(k=N.instanceMatrix),U==="instanceColor"&&N.instanceColor&&(k=N.instanceColor)),le===void 0||le.attribute!==k||k&&le.data!==k.data)return!0;H++}return u.attributesNum!==H||u.index!==ee}function b(N,L,ae,ee){const de={},he=L.attributes;let H=0;const fe=ae.getAttributes();for(const U in fe)if(fe[U].location>=0){let le=he[U];le===void 0&&(U==="instanceMatrix"&&N.instanceMatrix&&(le=N.instanceMatrix),U==="instanceColor"&&N.instanceColor&&(le=N.instanceColor));const k={};k.attribute=le,le&&le.data&&(k.data=le.data),de[U]=k,H++}u.attributes=de,u.attributesNum=H,u.index=ee}function w(){const N=u.newAttributes;for(let L=0,ae=N.length;L<ae;L++)N[L]=0}function S(N){m(N,0)}function m(N,L){const ae=u.newAttributes,ee=u.enabledAttributes,de=u.attributeDivisors;ae[N]=1,ee[N]===0&&(s.enableVertexAttribArray(N),ee[N]=1),de[N]!==L&&(s.vertexAttribDivisor(N,L),de[N]=L)}function I(){const N=u.newAttributes,L=u.enabledAttributes;for(let ae=0,ee=L.length;ae<ee;ae++)L[ae]!==N[ae]&&(s.disableVertexAttribArray(ae),L[ae]=0)}function D(N,L,ae,ee,de,he,H){H===!0?s.vertexAttribIPointer(N,L,ae,de,he):s.vertexAttribPointer(N,L,ae,ee,de,he)}function C(N,L,ae,ee){w();const de=ee.attributes,he=ae.getAttributes(),H=L.defaultAttributeValues;for(const fe in he){const U=he[fe];if(U.location>=0){let ue=de[fe];if(ue===void 0&&(fe==="instanceMatrix"&&N.instanceMatrix&&(ue=N.instanceMatrix),fe==="instanceColor"&&N.instanceColor&&(ue=N.instanceColor)),ue!==void 0){const le=ue.normalized,k=ue.itemSize,re=e.get(ue);if(re===void 0)continue;const Ce=re.buffer,K=re.type,me=re.bytesPerElement,we=K===s.INT||K===s.UNSIGNED_INT||ue.gpuType===Kd;if(ue.isInterleavedBufferAttribute){const _e=ue.data,Pe=_e.stride,Ue=ue.offset;if(_e.isInstancedInterleavedBuffer){for(let Ke=0;Ke<U.locationSize;Ke++)m(U.location+Ke,_e.meshPerAttribute);N.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ke=0;Ke<U.locationSize;Ke++)S(U.location+Ke);s.bindBuffer(s.ARRAY_BUFFER,Ce);for(let Ke=0;Ke<U.locationSize;Ke++)D(U.location+Ke,k/U.locationSize,K,le,Pe*me,(Ue+k/U.locationSize*Ke)*me,we)}else{if(ue.isInstancedBufferAttribute){for(let _e=0;_e<U.locationSize;_e++)m(U.location+_e,ue.meshPerAttribute);N.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let _e=0;_e<U.locationSize;_e++)S(U.location+_e);s.bindBuffer(s.ARRAY_BUFFER,Ce);for(let _e=0;_e<U.locationSize;_e++)D(U.location+_e,k/U.locationSize,K,le,k*me,k/U.locationSize*_e*me,we)}}else if(H!==void 0){const le=H[fe];if(le!==void 0)switch(le.length){case 2:s.vertexAttrib2fv(U.location,le);break;case 3:s.vertexAttrib3fv(U.location,le);break;case 4:s.vertexAttrib4fv(U.location,le);break;default:s.vertexAttrib1fv(U.location,le)}}}}I()}function Z(){z();for(const N in r){const L=r[N];for(const ae in L){const ee=L[ae];for(const de in ee)y(ee[de].object),delete ee[de];delete L[ae]}delete r[N]}}function B(N){if(r[N.id]===void 0)return;const L=r[N.id];for(const ae in L){const ee=L[ae];for(const de in ee)y(ee[de].object),delete ee[de];delete L[ae]}delete r[N.id]}function O(N){for(const L in r){const ae=r[L];if(ae[N.id]===void 0)continue;const ee=ae[N.id];for(const de in ee)y(ee[de].object),delete ee[de];delete ae[N.id]}}function z(){R(),d=!0,u!==l&&(u=l,g(u.object))}function R(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:z,resetDefaultState:R,dispose:Z,releaseStatesOfGeometry:B,releaseStatesOfProgram:O,initAttributes:w,enableAttribute:S,disableUnusedAttributes:I}}function $S(s,e,n){let r;function l(g){r=g}function u(g,y){s.drawArrays(r,g,y),n.update(y,r,1)}function d(g,y,_){_!==0&&(s.drawArraysInstanced(r,g,y,_),n.update(y,r,_))}function h(g,y,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,y,0,_);let M=0;for(let b=0;b<_;b++)M+=y[b];n.update(M,r,1)}function p(g,y,_,v){if(_===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<g.length;b++)d(g[b],y[b],v[b]);else{M.multiDrawArraysInstancedWEBGL(r,g,0,y,0,v,0,_);let b=0;for(let w=0;w<_;w++)b+=y[w]*v[w];n.update(b,r,1)}}this.setMode=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function KS(s,e,n,r){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");l=s.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(O){return!(O!==mi&&r.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(O){const z=O===Wa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==Yi&&r.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Wi&&!z)}function p(O){if(O==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=n.precision!==void 0?n.precision:"highp";const y=p(g);y!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",y,"instead."),g=y);const _=n.logarithmicDepthBuffer===!0,v=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),I=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),D=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),Z=b>0,B=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:g,logarithmicDepthBuffer:_,reverseDepthBuffer:v,maxTextures:M,maxVertexTextures:b,maxTextureSize:w,maxCubemapSize:S,maxAttributes:m,maxVertexUniforms:I,maxVaryings:D,maxFragmentUniforms:C,vertexTextures:Z,maxSamples:B}}function ZS(s){const e=this;let n=null,r=0,l=!1,u=!1;const d=new qr,h=new ht,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const M=_.length!==0||v||r!==0||l;return l=v,r=_.length,M},this.beginShadows=function(){u=!0,y(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(_,v){n=y(_,v,0)},this.setState=function(_,v,M){const b=_.clippingPlanes,w=_.clipIntersection,S=_.clipShadows,m=s.get(_);if(!l||b===null||b.length===0||u&&!S)u?y(null):g();else{const I=u?0:r,D=I*4;let C=m.clippingState||null;p.value=C,C=y(b,v,D,M);for(let Z=0;Z!==D;++Z)C[Z]=n[Z];m.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=I}};function g(){p.value!==n&&(p.value=n,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function y(_,v,M,b){const w=_!==null?_.length:0;let S=null;if(w!==0){if(S=p.value,b!==!0||S===null){const m=M+w*4,I=v.matrixWorldInverse;h.getNormalMatrix(I),(S===null||S.length<m)&&(S=new Float32Array(m));for(let D=0,C=M;D!==w;++D,C+=4)d.copy(_[D]).applyMatrix4(I,h),d.normal.toArray(S,C),S[C+3]=d.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,S}}function QS(s){let e=new WeakMap;function n(d,h){return h===pd?d.mapping=qs:h===md&&(d.mapping=Ys),d}function r(d){if(d&&d.isTexture){const h=d.mapping;if(h===pd||h===md)if(e.has(d)){const p=e.get(d).texture;return n(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const g=new c_(p.height);return g.fromEquirectangularTexture(s,d),e.set(d,g),d.addEventListener("dispose",l),n(g.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(){e=new WeakMap}return{get:r,dispose:u}}class Lx extends Rx{constructor(e=-1,n=1,r=1,l=-1,u=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=r,this.bottom=l,this.near=u,this.far=d,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,r,l,u,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=r-e,d=r+e,h=l+n,p=l-n;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,y=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=g*this.view.offsetX,d=u+g*this.view.width,h-=y*this.view.offsetY,p=h-y*this.view.height}this.projectionMatrix.makeOrthographic(u,d,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const js=4,pm=[.125,.215,.35,.446,.526,.582],Kr=20,$u=new Lx,mm=new gt;let Ku=null,Zu=0,Qu=0,Ju=!1;const Yr=(1+Math.sqrt(5))/2,ks=1/Yr,xm=[new te(-Yr,ks,0),new te(Yr,ks,0),new te(-ks,0,Yr),new te(ks,0,Yr),new te(0,Yr,-ks),new te(0,Yr,ks),new te(-1,1,-1),new te(1,1,-1),new te(-1,1,1),new te(1,1,1)];class gm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,r=.1,l=100){Ku=this._renderer.getRenderTarget(),Zu=this._renderer.getActiveCubeFace(),Qu=this._renderer.getActiveMipmapLevel(),Ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,r,l,u),n>0&&this._blur(u,0,0,n),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_m(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ku,Zu,Qu),this._renderer.xr.enabled=Ju,e.scissorTest=!1,Ml(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===qs||e.mapping===Ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ku=this._renderer.getRenderTarget(),Zu=this._renderer.getActiveCubeFace(),Qu=this._renderer.getActiveMipmapLevel(),Ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=n||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:Ti,minFilter:Ti,generateMipmaps:!1,type:Wa,format:mi,colorSpace:Qs,depthBuffer:!1},l=vm(e,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vm(e,n,r);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=JS(u)),this._blurMaterial=e1(u,e,n)}return l}_compileMaterial(e){const n=new xi(this._lodPlanes[0],e);this._renderer.compile(n,$u)}_sceneToCubeUV(e,n,r,l){const h=new ti(90,1,n,r),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],y=this._renderer,_=y.autoClear,v=y.toneMapping;y.getClearColor(mm),y.toneMapping=wr,y.autoClear=!1;const M=new Tx({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),b=new xi(new $a,M);let w=!1;const S=e.background;S?S.isColor&&(M.color.copy(S),e.background=null,w=!0):(M.color.copy(mm),w=!0);for(let m=0;m<6;m++){const I=m%3;I===0?(h.up.set(0,p[m],0),h.lookAt(g[m],0,0)):I===1?(h.up.set(0,0,p[m]),h.lookAt(0,g[m],0)):(h.up.set(0,p[m],0),h.lookAt(0,0,g[m]));const D=this._cubeSize;Ml(l,I*D,m>2?D:0,D,D),y.setRenderTarget(l),w&&y.render(b,h),y.render(e,h)}b.geometry.dispose(),b.material.dispose(),y.toneMapping=v,y.autoClear=_,e.background=S}_textureToCubeUV(e,n){const r=this._renderer,l=e.mapping===qs||e.mapping===Ys;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=ym()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_m());const u=l?this._cubemapMaterial:this._equirectMaterial,d=new xi(this._lodPlanes[0],u),h=u.uniforms;h.envMap.value=e;const p=this._cubeSize;Ml(n,0,0,3*p,2*p),r.setRenderTarget(n),r.render(d,$u)}_applyPMREM(e){const n=this._renderer,r=n.autoClear;n.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const d=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),h=xm[(l-u-1)%xm.length];this._blur(e,u-1,u,d,h)}n.autoClear=r}_blur(e,n,r,l,u){const d=this._pingPongRenderTarget;this._halfBlur(e,d,n,r,l,"latitudinal",u),this._halfBlur(d,e,r,r,l,"longitudinal",u)}_halfBlur(e,n,r,l,u,d,h){const p=this._renderer,g=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const y=3,_=new xi(this._lodPlanes[l],g),v=g.uniforms,M=this._sizeLods[r]-1,b=isFinite(u)?Math.PI/(2*M):2*Math.PI/(2*Kr-1),w=u/b,S=isFinite(u)?1+Math.floor(y*w):Kr;S>Kr&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Kr}`);const m=[];let I=0;for(let O=0;O<Kr;++O){const z=O/w,R=Math.exp(-z*z/2);m.push(R),O===0?I+=R:O<S&&(I+=2*R)}for(let O=0;O<m.length;O++)m[O]=m[O]/I;v.envMap.value=e.texture,v.samples.value=S,v.weights.value=m,v.latitudinal.value=d==="latitudinal",h&&(v.poleAxis.value=h);const{_lodMax:D}=this;v.dTheta.value=b,v.mipInt.value=D-r;const C=this._sizeLods[l],Z=3*C*(l>D-js?l-D+js:0),B=4*(this._cubeSize-C);Ml(n,Z,B,3*C,2*C),p.setRenderTarget(n),p.render(_,$u)}}function JS(s){const e=[],n=[],r=[];let l=s;const u=s-js+1+pm.length;for(let d=0;d<u;d++){const h=Math.pow(2,l);n.push(h);let p=1/h;d>s-js?p=pm[d-s+js-1]:d===0&&(p=0),r.push(p);const g=1/(h-2),y=-g,_=1+g,v=[y,y,_,y,_,_,y,y,_,_,y,_],M=6,b=6,w=3,S=2,m=1,I=new Float32Array(w*b*M),D=new Float32Array(S*b*M),C=new Float32Array(m*b*M);for(let B=0;B<M;B++){const O=B%3*2/3-1,z=B>2?0:-1,R=[O,z,0,O+2/3,z,0,O+2/3,z+1,0,O,z,0,O+2/3,z+1,0,O,z+1,0];I.set(R,w*b*B),D.set(v,S*b*B);const N=[B,B,B,B,B,B];C.set(N,m*b*B)}const Z=new vi;Z.setAttribute("position",new Ai(I,w)),Z.setAttribute("uv",new Ai(D,S)),Z.setAttribute("faceIndex",new Ai(C,m)),e.push(Z),l>js&&l--}return{lodPlanes:e,sizeLods:n,sigmas:r}}function vm(s,e,n){const r=new es(s,e,n);return r.texture.mapping=Ol,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Ml(s,e,n,r,l){s.viewport.set(e,n,r,l),s.scissor.set(e,n,r,l)}function e1(s,e,n){const r=new Float32Array(Kr),l=new te(0,1,0);return new Tr({name:"SphericalGaussianBlur",defines:{n:Kr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:af(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function _m(){return new Tr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:af(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function ym(){return new Tr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:af(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Er,depthTest:!1,depthWrite:!1})}function af(){return`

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
	`}function t1(s){let e=new WeakMap,n=null;function r(h){if(h&&h.isTexture){const p=h.mapping,g=p===pd||p===md,y=p===qs||p===Ys;if(g||y){let _=e.get(h);const v=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==v)return n===null&&(n=new gm(s)),_=g?n.fromEquirectangular(h,_):n.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),_.texture;if(_!==void 0)return _.texture;{const M=h.image;return g&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new gm(s)),_=g?n.fromEquirectangular(h):n.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),h.addEventListener("dispose",u),_.texture):null}}}return h}function l(h){let p=0;const g=6;for(let y=0;y<g;y++)h[y]!==void 0&&p++;return p===g}function u(h){const p=h.target;p.removeEventListener("dispose",u);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function n1(s){const e={};function n(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=s.getExtension(r)}return e[r]=l,l}return{has:function(r){return n(r)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(r){const l=n(r);return l===null&&za("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function i1(s,e,n,r){const l={},u=new WeakMap;function d(_){const v=_.target;v.index!==null&&e.remove(v.index);for(const b in v.attributes)e.remove(v.attributes[b]);for(const b in v.morphAttributes){const w=v.morphAttributes[b];for(let S=0,m=w.length;S<m;S++)e.remove(w[S])}v.removeEventListener("dispose",d),delete l[v.id];const M=u.get(v);M&&(e.remove(M),u.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function h(_,v){return l[v.id]===!0||(v.addEventListener("dispose",d),l[v.id]=!0,n.memory.geometries++),v}function p(_){const v=_.attributes;for(const b in v)e.update(v[b],s.ARRAY_BUFFER);const M=_.morphAttributes;for(const b in M){const w=M[b];for(let S=0,m=w.length;S<m;S++)e.update(w[S],s.ARRAY_BUFFER)}}function g(_){const v=[],M=_.index,b=_.attributes.position;let w=0;if(M!==null){const I=M.array;w=M.version;for(let D=0,C=I.length;D<C;D+=3){const Z=I[D+0],B=I[D+1],O=I[D+2];v.push(Z,B,B,O,O,Z)}}else if(b!==void 0){const I=b.array;w=b.version;for(let D=0,C=I.length/3-1;D<C;D+=3){const Z=D+0,B=D+1,O=D+2;v.push(Z,B,B,O,O,Z)}}else return;const S=new(Mx(v)?Nx:Ax)(v,1);S.version=w;const m=u.get(_);m&&e.remove(m),u.set(_,S)}function y(_){const v=u.get(_);if(v){const M=_.index;M!==null&&v.version<M.version&&g(_)}else g(_);return u.get(_)}return{get:h,update:p,getWireframeAttribute:y}}function r1(s,e,n){let r;function l(v){r=v}let u,d;function h(v){u=v.type,d=v.bytesPerElement}function p(v,M){s.drawElements(r,M,u,v*d),n.update(M,r,1)}function g(v,M,b){b!==0&&(s.drawElementsInstanced(r,M,u,v*d,b),n.update(M,r,b))}function y(v,M,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,u,v,0,b);let S=0;for(let m=0;m<b;m++)S+=M[m];n.update(S,r,1)}function _(v,M,b,w){if(b===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let m=0;m<v.length;m++)g(v[m]/d,M[m],w[m]);else{S.multiDrawElementsInstancedWEBGL(r,M,0,u,v,0,w,0,b);let m=0;for(let I=0;I<b;I++)m+=M[I]*w[I];n.update(m,r,1)}}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=g,this.renderMultiDraw=y,this.renderMultiDrawInstances=_}function s1(s){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(u,d,h){switch(n.calls++,d){case s.TRIANGLES:n.triangles+=h*(u/3);break;case s.LINES:n.lines+=h*(u/2);break;case s.LINE_STRIP:n.lines+=h*(u-1);break;case s.LINE_LOOP:n.lines+=h*u;break;case s.POINTS:n.points+=h*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:l,update:r}}function a1(s,e,n){const r=new WeakMap,l=new Wt;function u(d,h,p){const g=d.morphTargetInfluences,y=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=y!==void 0?y.length:0;let v=r.get(h);if(v===void 0||v.count!==_){let N=function(){z.dispose(),r.delete(h),h.removeEventListener("dispose",N)};var M=N;v!==void 0&&v.texture.dispose();const b=h.morphAttributes.position!==void 0,w=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,m=h.morphAttributes.position||[],I=h.morphAttributes.normal||[],D=h.morphAttributes.color||[];let C=0;b===!0&&(C=1),w===!0&&(C=2),S===!0&&(C=3);let Z=h.attributes.position.count*C,B=1;Z>e.maxTextureSize&&(B=Math.ceil(Z/e.maxTextureSize),Z=e.maxTextureSize);const O=new Float32Array(Z*B*4*_),z=new wx(O,Z,B,_);z.type=Wi,z.needsUpdate=!0;const R=C*4;for(let L=0;L<_;L++){const ae=m[L],ee=I[L],de=D[L],he=Z*B*4*L;for(let H=0;H<ae.count;H++){const fe=H*R;b===!0&&(l.fromBufferAttribute(ae,H),O[he+fe+0]=l.x,O[he+fe+1]=l.y,O[he+fe+2]=l.z,O[he+fe+3]=0),w===!0&&(l.fromBufferAttribute(ee,H),O[he+fe+4]=l.x,O[he+fe+5]=l.y,O[he+fe+6]=l.z,O[he+fe+7]=0),S===!0&&(l.fromBufferAttribute(de,H),O[he+fe+8]=l.x,O[he+fe+9]=l.y,O[he+fe+10]=l.z,O[he+fe+11]=de.itemSize===4?l.w:1)}}v={count:_,texture:z,size:new Ct(Z,B)},r.set(h,v),h.addEventListener("dispose",N)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",d.morphTexture,n);else{let b=0;for(let S=0;S<g.length;S++)b+=g[S];const w=h.morphTargetsRelative?1:1-b;p.getUniforms().setValue(s,"morphTargetBaseInfluence",w),p.getUniforms().setValue(s,"morphTargetInfluences",g)}p.getUniforms().setValue(s,"morphTargetsTexture",v.texture,n),p.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:u}}function o1(s,e,n,r){let l=new WeakMap;function u(p){const g=r.render.frame,y=p.geometry,_=e.get(p,y);if(l.get(_)!==g&&(e.update(_),l.set(_,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==g&&(n.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,s.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const v=p.skeleton;l.get(v)!==g&&(v.update(),l.set(v,g))}return _}function d(){l=new WeakMap}function h(p){const g=p.target;g.removeEventListener("dispose",h),n.remove(g.instanceMatrix),g.instanceColor!==null&&n.remove(g.instanceColor)}return{update:u,dispose:d}}class Ix extends Un{constructor(e,n,r,l,u,d,h,p,g,y=zs){if(y!==zs&&y!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&y===zs&&(r=Jr),r===void 0&&y===Ks&&(r=$s),super(null,l,u,d,h,p,y,r,g),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=h!==void 0?h:gi,this.minFilter=p!==void 0?p:gi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const Ux=new Un,Sm=new Ix(1,1),Fx=new wx,kx=new qv,Ox=new Px,Mm=[],Em=[],wm=new Float32Array(16),bm=new Float32Array(9),Tm=new Float32Array(4);function ta(s,e,n){const r=s[0];if(r<=0||r>0)return s;const l=e*n;let u=Mm[l];if(u===void 0&&(u=new Float32Array(l),Mm[l]=u),e!==0){r.toArray(u,0);for(let d=1,h=0;d!==e;++d)h+=n,s[d].toArray(u,h)}return u}function Jt(s,e){if(s.length!==e.length)return!1;for(let n=0,r=s.length;n<r;n++)if(s[n]!==e[n])return!1;return!0}function en(s,e){for(let n=0,r=e.length;n<r;n++)s[n]=e[n]}function Vl(s,e){let n=Em[e];n===void 0&&(n=new Int32Array(e),Em[e]=n);for(let r=0;r!==e;++r)n[r]=s.allocateTextureUnit();return n}function l1(s,e){const n=this.cache;n[0]!==e&&(s.uniform1f(this.addr,e),n[0]=e)}function c1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;s.uniform2fv(this.addr,e),en(n,e)}}function u1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Jt(n,e))return;s.uniform3fv(this.addr,e),en(n,e)}}function d1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;s.uniform4fv(this.addr,e),en(n,e)}}function f1(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(Jt(n,e))return;s.uniformMatrix2fv(this.addr,!1,e),en(n,e)}else{if(Jt(n,r))return;Tm.set(r),s.uniformMatrix2fv(this.addr,!1,Tm),en(n,r)}}function h1(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(Jt(n,e))return;s.uniformMatrix3fv(this.addr,!1,e),en(n,e)}else{if(Jt(n,r))return;bm.set(r),s.uniformMatrix3fv(this.addr,!1,bm),en(n,r)}}function p1(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(Jt(n,e))return;s.uniformMatrix4fv(this.addr,!1,e),en(n,e)}else{if(Jt(n,r))return;wm.set(r),s.uniformMatrix4fv(this.addr,!1,wm),en(n,r)}}function m1(s,e){const n=this.cache;n[0]!==e&&(s.uniform1i(this.addr,e),n[0]=e)}function x1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;s.uniform2iv(this.addr,e),en(n,e)}}function g1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Jt(n,e))return;s.uniform3iv(this.addr,e),en(n,e)}}function v1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;s.uniform4iv(this.addr,e),en(n,e)}}function _1(s,e){const n=this.cache;n[0]!==e&&(s.uniform1ui(this.addr,e),n[0]=e)}function y1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;s.uniform2uiv(this.addr,e),en(n,e)}}function S1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Jt(n,e))return;s.uniform3uiv(this.addr,e),en(n,e)}}function M1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;s.uniform4uiv(this.addr,e),en(n,e)}}function E1(s,e,n){const r=this.cache,l=n.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let u;this.type===s.SAMPLER_2D_SHADOW?(Sm.compareFunction=Sx,u=Sm):u=Ux,n.setTexture2D(e||u,l)}function w1(s,e,n){const r=this.cache,l=n.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),n.setTexture3D(e||kx,l)}function b1(s,e,n){const r=this.cache,l=n.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),n.setTextureCube(e||Ox,l)}function T1(s,e,n){const r=this.cache,l=n.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),n.setTexture2DArray(e||Fx,l)}function A1(s){switch(s){case 5126:return l1;case 35664:return c1;case 35665:return u1;case 35666:return d1;case 35674:return f1;case 35675:return h1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return x1;case 35668:case 35672:return g1;case 35669:case 35673:return v1;case 5125:return _1;case 36294:return y1;case 36295:return S1;case 36296:return M1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return T1}}function N1(s,e){s.uniform1fv(this.addr,e)}function C1(s,e){const n=ta(e,this.size,2);s.uniform2fv(this.addr,n)}function R1(s,e){const n=ta(e,this.size,3);s.uniform3fv(this.addr,n)}function P1(s,e){const n=ta(e,this.size,4);s.uniform4fv(this.addr,n)}function D1(s,e){const n=ta(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function L1(s,e){const n=ta(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function I1(s,e){const n=ta(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function U1(s,e){s.uniform1iv(this.addr,e)}function F1(s,e){s.uniform2iv(this.addr,e)}function k1(s,e){s.uniform3iv(this.addr,e)}function O1(s,e){s.uniform4iv(this.addr,e)}function j1(s,e){s.uniform1uiv(this.addr,e)}function B1(s,e){s.uniform2uiv(this.addr,e)}function z1(s,e){s.uniform3uiv(this.addr,e)}function V1(s,e){s.uniform4uiv(this.addr,e)}function H1(s,e,n){const r=this.cache,l=e.length,u=Vl(n,l);Jt(r,u)||(s.uniform1iv(this.addr,u),en(r,u));for(let d=0;d!==l;++d)n.setTexture2D(e[d]||Ux,u[d])}function G1(s,e,n){const r=this.cache,l=e.length,u=Vl(n,l);Jt(r,u)||(s.uniform1iv(this.addr,u),en(r,u));for(let d=0;d!==l;++d)n.setTexture3D(e[d]||kx,u[d])}function W1(s,e,n){const r=this.cache,l=e.length,u=Vl(n,l);Jt(r,u)||(s.uniform1iv(this.addr,u),en(r,u));for(let d=0;d!==l;++d)n.setTextureCube(e[d]||Ox,u[d])}function X1(s,e,n){const r=this.cache,l=e.length,u=Vl(n,l);Jt(r,u)||(s.uniform1iv(this.addr,u),en(r,u));for(let d=0;d!==l;++d)n.setTexture2DArray(e[d]||Fx,u[d])}function q1(s){switch(s){case 5126:return N1;case 35664:return C1;case 35665:return R1;case 35666:return P1;case 35674:return D1;case 35675:return L1;case 35676:return I1;case 5124:case 35670:return U1;case 35667:case 35671:return F1;case 35668:case 35672:return k1;case 35669:case 35673:return O1;case 5125:return j1;case 36294:return B1;case 36295:return z1;case 36296:return V1;case 35678:case 36198:case 36298:case 36306:case 35682:return H1;case 35679:case 36299:case 36307:return G1;case 35680:case 36300:case 36308:case 36293:return W1;case 36289:case 36303:case 36311:case 36292:return X1}}class Y1{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.setValue=A1(n.type)}}class $1{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=q1(n.type)}}class K1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,r){const l=this.seq;for(let u=0,d=l.length;u!==d;++u){const h=l[u];h.setValue(e,n[h.id],r)}}}const ed=/(\w+)(\])?(\[|\.)?/g;function Am(s,e){s.seq.push(e),s.map[e.id]=e}function Z1(s,e,n){const r=s.name,l=r.length;for(ed.lastIndex=0;;){const u=ed.exec(r),d=ed.lastIndex;let h=u[1];const p=u[2]==="]",g=u[3];if(p&&(h=h|0),g===void 0||g==="["&&d+2===l){Am(n,g===void 0?new Y1(h,s,e):new $1(h,s,e));break}else{let _=n.map[h];_===void 0&&(_=new K1(h),Am(n,_)),n=_}}}class Dl{constructor(e,n){this.seq=[],this.map={};const r=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const u=e.getActiveUniform(n,l),d=e.getUniformLocation(n,u.name);Z1(u,d,this)}}setValue(e,n,r,l){const u=this.map[n];u!==void 0&&u.setValue(e,r,l)}setOptional(e,n,r){const l=n[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,n,r,l){for(let u=0,d=n.length;u!==d;++u){const h=n[u],p=r[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,l)}}static seqWithValue(e,n){const r=[];for(let l=0,u=e.length;l!==u;++l){const d=e[l];d.id in n&&r.push(d)}return r}}function Nm(s,e,n){const r=s.createShader(e);return s.shaderSource(r,n),s.compileShader(r),r}const Q1=37297;let J1=0;function eM(s,e){const n=s.split(`
`),r=[],l=Math.max(e-6,0),u=Math.min(e+6,n.length);for(let d=l;d<u;d++){const h=d+1;r.push(`${h===e?">":" "} ${h}: ${n[d]}`)}return r.join(`
`)}const Cm=new ht;function tM(s){wt._getMatrix(Cm,wt.workingColorSpace,s);const e=`mat3( ${Cm.elements.map(n=>n.toFixed(4))} )`;switch(wt.getTransfer(s)){case jl:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Rm(s,e,n){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=s.getShaderInfoLog(e).trim();if(r&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const d=parseInt(u[1]);return n.toUpperCase()+`

`+l+`

`+eM(s.getShaderSource(e),d)}else return l}function nM(s,e){const n=tM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function iM(s,e){let n;switch(e){case yv:n="Linear";break;case Sv:n="Reinhard";break;case Mv:n="Cineon";break;case Ev:n="ACESFilmic";break;case bv:n="AgX";break;case Tv:n="Neutral";break;case wv:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const El=new te;function rM(){wt.getLuminanceCoefficients(El);const s=El.x.toFixed(4),e=El.y.toFixed(4),n=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function aM(s){const e=[];for(const n in s){const r=s[n];r!==!1&&e.push("#define "+n+" "+r)}return e.join(`
`)}function oM(s,e){const n={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const u=s.getActiveAttrib(e,l),d=u.name;let h=1;u.type===s.FLOAT_MAT2&&(h=2),u.type===s.FLOAT_MAT3&&(h=3),u.type===s.FLOAT_MAT4&&(h=4),n[d]={type:u.type,location:s.getAttribLocation(e,d),locationSize:h}}return n}function Va(s){return s!==""}function Pm(s,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const lM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wd(s){return s.replace(lM,uM)}const cM=new Map;function uM(s,e){let n=pt[e];if(n===void 0){const r=cM.get(e);if(r!==void 0)n=pt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Wd(n)}const dM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lm(s){return s.replace(dM,fM)}function fM(s,e,n,r){let l="";for(let u=parseInt(e);u<parseInt(n);u++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function Im(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function hM(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ox?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===J0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Hi&&(e="SHADOWMAP_TYPE_VSM"),e}function pM(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case qs:case Ys:e="ENVMAP_TYPE_CUBE";break;case Ol:e="ENVMAP_TYPE_CUBE_UV";break}return e}function mM(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ys:e="ENVMAP_MODE_REFRACTION";break}return e}function xM(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case lx:e="ENVMAP_BLENDING_MULTIPLY";break;case vv:e="ENVMAP_BLENDING_MIX";break;case _v:e="ENVMAP_BLENDING_ADD";break}return e}function gM(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:r,maxMip:n}}function vM(s,e,n,r){const l=s.getContext(),u=n.defines;let d=n.vertexShader,h=n.fragmentShader;const p=hM(n),g=pM(n),y=mM(n),_=xM(n),v=gM(n),M=sM(n),b=aM(u),w=l.createProgram();let S,m,I=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(Va).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(Va).join(`
`),m.length>0&&(m+=`
`)):(S=[Im(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+y:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),m=[Im(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.envMap?"#define "+y:"",n.envMap?"#define "+_:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==wr?"#define TONE_MAPPING":"",n.toneMapping!==wr?pt.tonemapping_pars_fragment:"",n.toneMapping!==wr?iM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,nM("linearToOutputTexel",n.outputColorSpace),rM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Va).join(`
`)),d=Wd(d),d=Pm(d,n),d=Dm(d,n),h=Wd(h),h=Pm(h,n),h=Dm(h,n),d=Lm(d),h=Lm(h),n.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",n.glslVersion===qp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===qp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const D=I+S+d,C=I+m+h,Z=Nm(l,l.VERTEX_SHADER,D),B=Nm(l,l.FRAGMENT_SHADER,C);l.attachShader(w,Z),l.attachShader(w,B),n.index0AttributeName!==void 0?l.bindAttribLocation(w,0,n.index0AttributeName):n.morphTargets===!0&&l.bindAttribLocation(w,0,"position"),l.linkProgram(w);function O(L){if(s.debug.checkShaderErrors){const ae=l.getProgramInfoLog(w).trim(),ee=l.getShaderInfoLog(Z).trim(),de=l.getShaderInfoLog(B).trim();let he=!0,H=!0;if(l.getProgramParameter(w,l.LINK_STATUS)===!1)if(he=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(l,w,Z,B);else{const fe=Rm(l,Z,"vertex"),U=Rm(l,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(w,l.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+ae+`
`+fe+`
`+U)}else ae!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ae):(ee===""||de==="")&&(H=!1);H&&(L.diagnostics={runnable:he,programLog:ae,vertexShader:{log:ee,prefix:S},fragmentShader:{log:de,prefix:m}})}l.deleteShader(Z),l.deleteShader(B),z=new Dl(l,w),R=oM(l,w)}let z;this.getUniforms=function(){return z===void 0&&O(this),z};let R;this.getAttributes=function(){return R===void 0&&O(this),R};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=l.getProgramParameter(w,Q1)),N},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(w),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=J1++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=Z,this.fragmentShader=B,this}let _M=0;class yM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(n),u=this._getShaderStage(r),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(u)===!1&&(d.add(u),u.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const r of n)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let r=n.get(e);return r===void 0&&(r=new Set,n.set(e,r)),r}_getShaderStage(e){const n=this.shaderCache;let r=n.get(e);return r===void 0&&(r=new SM(e),n.set(e,r)),r}}class SM{constructor(e){this.id=_M++,this.code=e,this.usedTimes=0}}function MM(s,e,n,r,l,u,d){const h=new rf,p=new yM,g=new Set,y=[],_=l.logarithmicDepthBuffer,v=l.vertexTextures;let M=l.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(R){return g.add(R),R===0?"uv":`uv${R}`}function S(R,N,L,ae,ee){const de=ae.fog,he=ee.geometry,H=R.isMeshStandardMaterial?ae.environment:null,fe=(R.isMeshStandardMaterial?n:e).get(R.envMap||H),U=fe&&fe.mapping===Ol?fe.image.height:null,ue=b[R.type];R.precision!==null&&(M=l.getMaxPrecision(R.precision),M!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",M,"instead."));const le=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,k=le!==void 0?le.length:0;let re=0;he.morphAttributes.position!==void 0&&(re=1),he.morphAttributes.normal!==void 0&&(re=2),he.morphAttributes.color!==void 0&&(re=3);let Ce,K,me,we;if(ue){const it=bi[ue];Ce=it.vertexShader,K=it.fragmentShader}else Ce=R.vertexShader,K=R.fragmentShader,p.update(R),me=p.getVertexShaderID(R),we=p.getFragmentShaderID(R);const _e=s.getRenderTarget(),Pe=s.state.buffers.depth.getReversed(),Ue=ee.isInstancedMesh===!0,Ke=ee.isBatchedMesh===!0,Rt=!!R.map,mt=!!R.matcap,Pt=!!fe,W=!!R.aoMap,$t=!!R.lightMap,ft=!!R.bumpMap,ct=!!R.normalMap,Ze=!!R.displacementMap,At=!!R.emissiveMap,Ye=!!R.metalnessMap,P=!!R.roughnessMap,T=R.anisotropy>0,J=R.clearcoat>0,xe=R.dispersion>0,ve=R.iridescence>0,pe=R.sheen>0,ze=R.transmission>0,Re=T&&!!R.anisotropyMap,Ie=J&&!!R.clearcoatMap,at=J&&!!R.clearcoatNormalMap,Ee=J&&!!R.clearcoatRoughnessMap,ke=ve&&!!R.iridescenceMap,Qe=ve&&!!R.iridescenceThicknessMap,tt=pe&&!!R.sheenColorMap,Oe=pe&&!!R.sheenRoughnessMap,ut=!!R.specularMap,nt=!!R.specularColorMap,St=!!R.specularIntensityMap,G=ze&&!!R.transmissionMap,ce=ze&&!!R.thicknessMap,Y=!!R.gradientMap,ne=!!R.alphaMap,ge=R.alphaTest>0,Te=!!R.alphaHash,Ge=!!R.extensions;let lt=wr;R.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(lt=s.toneMapping);const Mt={shaderID:ue,shaderType:R.type,shaderName:R.name,vertexShader:Ce,fragmentShader:K,defines:R.defines,customVertexShaderID:me,customFragmentShaderID:we,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:M,batching:Ke,batchingColor:Ke&&ee._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&ee.instanceColor!==null,instancingMorph:Ue&&ee.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:_e===null?s.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Qs,alphaToCoverage:!!R.alphaToCoverage,map:Rt,matcap:mt,envMap:Pt,envMapMode:Pt&&fe.mapping,envMapCubeUVHeight:U,aoMap:W,lightMap:$t,bumpMap:ft,normalMap:ct,displacementMap:v&&Ze,emissiveMap:At,normalMapObjectSpace:ct&&R.normalMapType===Rv,normalMapTangentSpace:ct&&R.normalMapType===yx,metalnessMap:Ye,roughnessMap:P,anisotropy:T,anisotropyMap:Re,clearcoat:J,clearcoatMap:Ie,clearcoatNormalMap:at,clearcoatRoughnessMap:Ee,dispersion:xe,iridescence:ve,iridescenceMap:ke,iridescenceThicknessMap:Qe,sheen:pe,sheenColorMap:tt,sheenRoughnessMap:Oe,specularMap:ut,specularColorMap:nt,specularIntensityMap:St,transmission:ze,transmissionMap:G,thicknessMap:ce,gradientMap:Y,opaque:R.transparent===!1&&R.blending===Bs&&R.alphaToCoverage===!1,alphaMap:ne,alphaTest:ge,alphaHash:Te,combine:R.combine,mapUv:Rt&&w(R.map.channel),aoMapUv:W&&w(R.aoMap.channel),lightMapUv:$t&&w(R.lightMap.channel),bumpMapUv:ft&&w(R.bumpMap.channel),normalMapUv:ct&&w(R.normalMap.channel),displacementMapUv:Ze&&w(R.displacementMap.channel),emissiveMapUv:At&&w(R.emissiveMap.channel),metalnessMapUv:Ye&&w(R.metalnessMap.channel),roughnessMapUv:P&&w(R.roughnessMap.channel),anisotropyMapUv:Re&&w(R.anisotropyMap.channel),clearcoatMapUv:Ie&&w(R.clearcoatMap.channel),clearcoatNormalMapUv:at&&w(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&w(R.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&w(R.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&w(R.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&w(R.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&w(R.sheenRoughnessMap.channel),specularMapUv:ut&&w(R.specularMap.channel),specularColorMapUv:nt&&w(R.specularColorMap.channel),specularIntensityMapUv:St&&w(R.specularIntensityMap.channel),transmissionMapUv:G&&w(R.transmissionMap.channel),thicknessMapUv:ce&&w(R.thicknessMap.channel),alphaMapUv:ne&&w(R.alphaMap.channel),vertexTangents:!!he.attributes.tangent&&(ct||T),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,pointsUvs:ee.isPoints===!0&&!!he.attributes.uv&&(Rt||ne),fog:!!de,useFog:R.fog===!0,fogExp2:!!de&&de.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:Pe,skinning:ee.isSkinnedMesh===!0,morphTargets:he.morphAttributes.position!==void 0,morphNormals:he.morphAttributes.normal!==void 0,morphColors:he.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:re,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:R.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:lt,decodeVideoTexture:Rt&&R.map.isVideoTexture===!0&&wt.getTransfer(R.map.colorSpace)===Lt,decodeVideoTextureEmissive:At&&R.emissiveMap.isVideoTexture===!0&&wt.getTransfer(R.emissiveMap.colorSpace)===Lt,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Gi,flipSided:R.side===In,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:Ge&&R.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&R.extensions.multiDraw===!0||Ke)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Mt.vertexUv1s=g.has(1),Mt.vertexUv2s=g.has(2),Mt.vertexUv3s=g.has(3),g.clear(),Mt}function m(R){const N=[];if(R.shaderID?N.push(R.shaderID):(N.push(R.customVertexShaderID),N.push(R.customFragmentShaderID)),R.defines!==void 0)for(const L in R.defines)N.push(L),N.push(R.defines[L]);return R.isRawShaderMaterial===!1&&(I(N,R),D(N,R),N.push(s.outputColorSpace)),N.push(R.customProgramCacheKey),N.join()}function I(R,N){R.push(N.precision),R.push(N.outputColorSpace),R.push(N.envMapMode),R.push(N.envMapCubeUVHeight),R.push(N.mapUv),R.push(N.alphaMapUv),R.push(N.lightMapUv),R.push(N.aoMapUv),R.push(N.bumpMapUv),R.push(N.normalMapUv),R.push(N.displacementMapUv),R.push(N.emissiveMapUv),R.push(N.metalnessMapUv),R.push(N.roughnessMapUv),R.push(N.anisotropyMapUv),R.push(N.clearcoatMapUv),R.push(N.clearcoatNormalMapUv),R.push(N.clearcoatRoughnessMapUv),R.push(N.iridescenceMapUv),R.push(N.iridescenceThicknessMapUv),R.push(N.sheenColorMapUv),R.push(N.sheenRoughnessMapUv),R.push(N.specularMapUv),R.push(N.specularColorMapUv),R.push(N.specularIntensityMapUv),R.push(N.transmissionMapUv),R.push(N.thicknessMapUv),R.push(N.combine),R.push(N.fogExp2),R.push(N.sizeAttenuation),R.push(N.morphTargetsCount),R.push(N.morphAttributeCount),R.push(N.numDirLights),R.push(N.numPointLights),R.push(N.numSpotLights),R.push(N.numSpotLightMaps),R.push(N.numHemiLights),R.push(N.numRectAreaLights),R.push(N.numDirLightShadows),R.push(N.numPointLightShadows),R.push(N.numSpotLightShadows),R.push(N.numSpotLightShadowsWithMaps),R.push(N.numLightProbes),R.push(N.shadowMapType),R.push(N.toneMapping),R.push(N.numClippingPlanes),R.push(N.numClipIntersection),R.push(N.depthPacking)}function D(R,N){h.disableAll(),N.supportsVertexTextures&&h.enable(0),N.instancing&&h.enable(1),N.instancingColor&&h.enable(2),N.instancingMorph&&h.enable(3),N.matcap&&h.enable(4),N.envMap&&h.enable(5),N.normalMapObjectSpace&&h.enable(6),N.normalMapTangentSpace&&h.enable(7),N.clearcoat&&h.enable(8),N.iridescence&&h.enable(9),N.alphaTest&&h.enable(10),N.vertexColors&&h.enable(11),N.vertexAlphas&&h.enable(12),N.vertexUv1s&&h.enable(13),N.vertexUv2s&&h.enable(14),N.vertexUv3s&&h.enable(15),N.vertexTangents&&h.enable(16),N.anisotropy&&h.enable(17),N.alphaHash&&h.enable(18),N.batching&&h.enable(19),N.dispersion&&h.enable(20),N.batchingColor&&h.enable(21),R.push(h.mask),h.disableAll(),N.fog&&h.enable(0),N.useFog&&h.enable(1),N.flatShading&&h.enable(2),N.logarithmicDepthBuffer&&h.enable(3),N.reverseDepthBuffer&&h.enable(4),N.skinning&&h.enable(5),N.morphTargets&&h.enable(6),N.morphNormals&&h.enable(7),N.morphColors&&h.enable(8),N.premultipliedAlpha&&h.enable(9),N.shadowMapEnabled&&h.enable(10),N.doubleSided&&h.enable(11),N.flipSided&&h.enable(12),N.useDepthPacking&&h.enable(13),N.dithering&&h.enable(14),N.transmission&&h.enable(15),N.sheen&&h.enable(16),N.opaque&&h.enable(17),N.pointsUvs&&h.enable(18),N.decodeVideoTexture&&h.enable(19),N.decodeVideoTextureEmissive&&h.enable(20),N.alphaToCoverage&&h.enable(21),R.push(h.mask)}function C(R){const N=b[R.type];let L;if(N){const ae=bi[N];L=s_.clone(ae.uniforms)}else L=R.uniforms;return L}function Z(R,N){let L;for(let ae=0,ee=y.length;ae<ee;ae++){const de=y[ae];if(de.cacheKey===N){L=de,++L.usedTimes;break}}return L===void 0&&(L=new vM(s,N,R,u),y.push(L)),L}function B(R){if(--R.usedTimes===0){const N=y.indexOf(R);y[N]=y[y.length-1],y.pop(),R.destroy()}}function O(R){p.remove(R)}function z(){p.dispose()}return{getParameters:S,getProgramCacheKey:m,getUniforms:C,acquireProgram:Z,releaseProgram:B,releaseShaderCache:O,programs:y,dispose:z}}function EM(){let s=new WeakMap;function e(d){return s.has(d)}function n(d){let h=s.get(d);return h===void 0&&(h={},s.set(d,h)),h}function r(d){s.delete(d)}function l(d,h,p){s.get(d)[h]=p}function u(){s=new WeakMap}return{has:e,get:n,remove:r,update:l,dispose:u}}function wM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Um(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Fm(){const s=[];let e=0;const n=[],r=[],l=[];function u(){e=0,n.length=0,r.length=0,l.length=0}function d(_,v,M,b,w,S){let m=s[e];return m===void 0?(m={id:_.id,object:_,geometry:v,material:M,groupOrder:b,renderOrder:_.renderOrder,z:w,group:S},s[e]=m):(m.id=_.id,m.object=_,m.geometry=v,m.material=M,m.groupOrder=b,m.renderOrder=_.renderOrder,m.z=w,m.group=S),e++,m}function h(_,v,M,b,w,S){const m=d(_,v,M,b,w,S);M.transmission>0?r.push(m):M.transparent===!0?l.push(m):n.push(m)}function p(_,v,M,b,w,S){const m=d(_,v,M,b,w,S);M.transmission>0?r.unshift(m):M.transparent===!0?l.unshift(m):n.unshift(m)}function g(_,v){n.length>1&&n.sort(_||wM),r.length>1&&r.sort(v||Um),l.length>1&&l.sort(v||Um)}function y(){for(let _=e,v=s.length;_<v;_++){const M=s[_];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:n,transmissive:r,transparent:l,init:u,push:h,unshift:p,finish:y,sort:g}}function bM(){let s=new WeakMap;function e(r,l){const u=s.get(r);let d;return u===void 0?(d=new Fm,s.set(r,[d])):l>=u.length?(d=new Fm,u.push(d)):d=u[l],d}function n(){s=new WeakMap}return{get:e,dispose:n}}function TM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new te,color:new gt};break;case"SpotLight":n={position:new te,direction:new te,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new te,color:new gt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new te,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":n={color:new gt,position:new te,halfWidth:new te,halfHeight:new te};break}return s[e.id]=n,n}}}function AM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=n,n}}}let NM=0;function CM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function RM(s){const e=new TM,n=AM(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new te);const l=new te,u=new Bt,d=new Bt;function h(g){let y=0,_=0,v=0;for(let R=0;R<9;R++)r.probe[R].set(0,0,0);let M=0,b=0,w=0,S=0,m=0,I=0,D=0,C=0,Z=0,B=0,O=0;g.sort(CM);for(let R=0,N=g.length;R<N;R++){const L=g[R],ae=L.color,ee=L.intensity,de=L.distance,he=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)y+=ae.r*ee,_+=ae.g*ee,v+=ae.b*ee;else if(L.isLightProbe){for(let H=0;H<9;H++)r.probe[H].addScaledVector(L.sh.coefficients[H],ee);O++}else if(L.isDirectionalLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const fe=L.shadow,U=n.get(L);U.shadowIntensity=fe.intensity,U.shadowBias=fe.bias,U.shadowNormalBias=fe.normalBias,U.shadowRadius=fe.radius,U.shadowMapSize=fe.mapSize,r.directionalShadow[M]=U,r.directionalShadowMap[M]=he,r.directionalShadowMatrix[M]=L.shadow.matrix,I++}r.directional[M]=H,M++}else if(L.isSpotLight){const H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(ae).multiplyScalar(ee),H.distance=de,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,r.spot[w]=H;const fe=L.shadow;if(L.map&&(r.spotLightMap[Z]=L.map,Z++,fe.updateMatrices(L),L.castShadow&&B++),r.spotLightMatrix[w]=fe.matrix,L.castShadow){const U=n.get(L);U.shadowIntensity=fe.intensity,U.shadowBias=fe.bias,U.shadowNormalBias=fe.normalBias,U.shadowRadius=fe.radius,U.shadowMapSize=fe.mapSize,r.spotShadow[w]=U,r.spotShadowMap[w]=he,C++}w++}else if(L.isRectAreaLight){const H=e.get(L);H.color.copy(ae).multiplyScalar(ee),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),r.rectArea[S]=H,S++}else if(L.isPointLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){const fe=L.shadow,U=n.get(L);U.shadowIntensity=fe.intensity,U.shadowBias=fe.bias,U.shadowNormalBias=fe.normalBias,U.shadowRadius=fe.radius,U.shadowMapSize=fe.mapSize,U.shadowCameraNear=fe.camera.near,U.shadowCameraFar=fe.camera.far,r.pointShadow[b]=U,r.pointShadowMap[b]=he,r.pointShadowMatrix[b]=L.shadow.matrix,D++}r.point[b]=H,b++}else if(L.isHemisphereLight){const H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(ee),H.groundColor.copy(L.groundColor).multiplyScalar(ee),r.hemi[m]=H,m++}}S>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Le.LTC_FLOAT_1,r.rectAreaLTC2=Le.LTC_FLOAT_2):(r.rectAreaLTC1=Le.LTC_HALF_1,r.rectAreaLTC2=Le.LTC_HALF_2)),r.ambient[0]=y,r.ambient[1]=_,r.ambient[2]=v;const z=r.hash;(z.directionalLength!==M||z.pointLength!==b||z.spotLength!==w||z.rectAreaLength!==S||z.hemiLength!==m||z.numDirectionalShadows!==I||z.numPointShadows!==D||z.numSpotShadows!==C||z.numSpotMaps!==Z||z.numLightProbes!==O)&&(r.directional.length=M,r.spot.length=w,r.rectArea.length=S,r.point.length=b,r.hemi.length=m,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.pointShadow.length=D,r.pointShadowMap.length=D,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=I,r.pointShadowMatrix.length=D,r.spotLightMatrix.length=C+Z-B,r.spotLightMap.length=Z,r.numSpotLightShadowsWithMaps=B,r.numLightProbes=O,z.directionalLength=M,z.pointLength=b,z.spotLength=w,z.rectAreaLength=S,z.hemiLength=m,z.numDirectionalShadows=I,z.numPointShadows=D,z.numSpotShadows=C,z.numSpotMaps=Z,z.numLightProbes=O,r.version=NM++)}function p(g,y){let _=0,v=0,M=0,b=0,w=0;const S=y.matrixWorldInverse;for(let m=0,I=g.length;m<I;m++){const D=g[m];if(D.isDirectionalLight){const C=r.directional[_];C.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(S),_++}else if(D.isSpotLight){const C=r.spot[M];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(S),C.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(S),M++}else if(D.isRectAreaLight){const C=r.rectArea[b];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(S),d.identity(),u.copy(D.matrixWorld),u.premultiply(S),d.extractRotation(u),C.halfWidth.set(D.width*.5,0,0),C.halfHeight.set(0,D.height*.5,0),C.halfWidth.applyMatrix4(d),C.halfHeight.applyMatrix4(d),b++}else if(D.isPointLight){const C=r.point[v];C.position.setFromMatrixPosition(D.matrixWorld),C.position.applyMatrix4(S),v++}else if(D.isHemisphereLight){const C=r.hemi[w];C.direction.setFromMatrixPosition(D.matrixWorld),C.direction.transformDirection(S),w++}}}return{setup:h,setupView:p,state:r}}function km(s){const e=new RM(s),n=[],r=[];function l(y){g.camera=y,n.length=0,r.length=0}function u(y){n.push(y)}function d(y){r.push(y)}function h(){e.setup(n)}function p(y){e.setupView(n,y)}const g={lightsArray:n,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:h,setupLightsView:p,pushLight:u,pushShadow:d}}function PM(s){let e=new WeakMap;function n(l,u=0){const d=e.get(l);let h;return d===void 0?(h=new km(s),e.set(l,[h])):u>=d.length?(h=new km(s),d.push(h)):h=d[u],h}function r(){e=new WeakMap}return{get:n,dispose:r}}class DM extends ea{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class LM extends ea{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const IM=`void main() {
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
}`;function FM(s,e,n){let r=new sf;const l=new Ct,u=new Ct,d=new Wt,h=new DM({depthPacking:Cv}),p=new LM,g={},y=n.maxTextureSize,_={[br]:In,[In]:br,[Gi]:Gi},v=new Tr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:IM,fragmentShader:UM}),M=v.clone();M.defines.HORIZONTAL_PASS=1;const b=new vi;b.setAttribute("position",new Ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new xi(b,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ox;let m=this.type;this.render=function(B,O,z){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||B.length===0)return;const R=s.getRenderTarget(),N=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),ae=s.state;ae.setBlending(Er),ae.buffers.color.setClear(1,1,1,1),ae.buffers.depth.setTest(!0),ae.setScissorTest(!1);const ee=m!==Hi&&this.type===Hi,de=m===Hi&&this.type!==Hi;for(let he=0,H=B.length;he<H;he++){const fe=B[he],U=fe.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;l.copy(U.mapSize);const ue=U.getFrameExtents();if(l.multiply(ue),u.copy(U.mapSize),(l.x>y||l.y>y)&&(l.x>y&&(u.x=Math.floor(y/ue.x),l.x=u.x*ue.x,U.mapSize.x=u.x),l.y>y&&(u.y=Math.floor(y/ue.y),l.y=u.y*ue.y,U.mapSize.y=u.y)),U.map===null||ee===!0||de===!0){const k=this.type!==Hi?{minFilter:gi,magFilter:gi}:{};U.map!==null&&U.map.dispose(),U.map=new es(l.x,l.y,k),U.map.texture.name=fe.name+".shadowMap",U.camera.updateProjectionMatrix()}s.setRenderTarget(U.map),s.clear();const le=U.getViewportCount();for(let k=0;k<le;k++){const re=U.getViewport(k);d.set(u.x*re.x,u.y*re.y,u.x*re.z,u.y*re.w),ae.viewport(d),U.updateMatrices(fe,k),r=U.getFrustum(),C(O,z,U.camera,fe,this.type)}U.isPointLightShadow!==!0&&this.type===Hi&&I(U,z),U.needsUpdate=!1}m=this.type,S.needsUpdate=!1,s.setRenderTarget(R,N,L)};function I(B,O){const z=e.update(w);v.defines.VSM_SAMPLES!==B.blurSamples&&(v.defines.VSM_SAMPLES=B.blurSamples,M.defines.VSM_SAMPLES=B.blurSamples,v.needsUpdate=!0,M.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new es(l.x,l.y)),v.uniforms.shadow_pass.value=B.map.texture,v.uniforms.resolution.value=B.mapSize,v.uniforms.radius.value=B.radius,s.setRenderTarget(B.mapPass),s.clear(),s.renderBufferDirect(O,null,z,v,w,null),M.uniforms.shadow_pass.value=B.mapPass.texture,M.uniforms.resolution.value=B.mapSize,M.uniforms.radius.value=B.radius,s.setRenderTarget(B.map),s.clear(),s.renderBufferDirect(O,null,z,M,w,null)}function D(B,O,z,R){let N=null;const L=z.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(L!==void 0)N=L;else if(N=z.isPointLight===!0?p:h,s.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const ae=N.uuid,ee=O.uuid;let de=g[ae];de===void 0&&(de={},g[ae]=de);let he=de[ee];he===void 0&&(he=N.clone(),de[ee]=he,O.addEventListener("dispose",Z)),N=he}if(N.visible=O.visible,N.wireframe=O.wireframe,R===Hi?N.side=O.shadowSide!==null?O.shadowSide:O.side:N.side=O.shadowSide!==null?O.shadowSide:_[O.side],N.alphaMap=O.alphaMap,N.alphaTest=O.alphaTest,N.map=O.map,N.clipShadows=O.clipShadows,N.clippingPlanes=O.clippingPlanes,N.clipIntersection=O.clipIntersection,N.displacementMap=O.displacementMap,N.displacementScale=O.displacementScale,N.displacementBias=O.displacementBias,N.wireframeLinewidth=O.wireframeLinewidth,N.linewidth=O.linewidth,z.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const ae=s.properties.get(N);ae.light=z}return N}function C(B,O,z,R,N){if(B.visible===!1)return;if(B.layers.test(O.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&N===Hi)&&(!B.frustumCulled||r.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,B.matrixWorld);const ee=e.update(B),de=B.material;if(Array.isArray(de)){const he=ee.groups;for(let H=0,fe=he.length;H<fe;H++){const U=he[H],ue=de[U.materialIndex];if(ue&&ue.visible){const le=D(B,ue,R,N);B.onBeforeShadow(s,B,O,z,ee,le,U),s.renderBufferDirect(z,null,ee,le,B,U),B.onAfterShadow(s,B,O,z,ee,le,U)}}}else if(de.visible){const he=D(B,de,R,N);B.onBeforeShadow(s,B,O,z,ee,he,null),s.renderBufferDirect(z,null,ee,he,B,null),B.onAfterShadow(s,B,O,z,ee,he,null)}}const ae=B.children;for(let ee=0,de=ae.length;ee<de;ee++)C(ae[ee],O,z,R,N)}function Z(B){B.target.removeEventListener("dispose",Z);for(const z in g){const R=g[z],N=B.target.uuid;N in R&&(R[N].dispose(),delete R[N])}}}const kM={[od]:ld,[cd]:fd,[ud]:hd,[Xs]:dd,[ld]:od,[fd]:cd,[hd]:ud,[dd]:Xs};function OM(s,e){function n(){let G=!1;const ce=new Wt;let Y=null;const ne=new Wt(0,0,0,0);return{setMask:function(ge){Y!==ge&&!G&&(s.colorMask(ge,ge,ge,ge),Y=ge)},setLocked:function(ge){G=ge},setClear:function(ge,Te,Ge,lt,Mt){Mt===!0&&(ge*=lt,Te*=lt,Ge*=lt),ce.set(ge,Te,Ge,lt),ne.equals(ce)===!1&&(s.clearColor(ge,Te,Ge,lt),ne.copy(ce))},reset:function(){G=!1,Y=null,ne.set(-1,0,0,0)}}}function r(){let G=!1,ce=!1,Y=null,ne=null,ge=null;return{setReversed:function(Te){if(ce!==Te){const Ge=e.get("EXT_clip_control");ce?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);const lt=ge;ge=null,this.setClear(lt)}ce=Te},getReversed:function(){return ce},setTest:function(Te){Te?_e(s.DEPTH_TEST):Pe(s.DEPTH_TEST)},setMask:function(Te){Y!==Te&&!G&&(s.depthMask(Te),Y=Te)},setFunc:function(Te){if(ce&&(Te=kM[Te]),ne!==Te){switch(Te){case od:s.depthFunc(s.NEVER);break;case ld:s.depthFunc(s.ALWAYS);break;case cd:s.depthFunc(s.LESS);break;case Xs:s.depthFunc(s.LEQUAL);break;case ud:s.depthFunc(s.EQUAL);break;case dd:s.depthFunc(s.GEQUAL);break;case fd:s.depthFunc(s.GREATER);break;case hd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ne=Te}},setLocked:function(Te){G=Te},setClear:function(Te){ge!==Te&&(ce&&(Te=1-Te),s.clearDepth(Te),ge=Te)},reset:function(){G=!1,Y=null,ne=null,ge=null,ce=!1}}}function l(){let G=!1,ce=null,Y=null,ne=null,ge=null,Te=null,Ge=null,lt=null,Mt=null;return{setTest:function(it){G||(it?_e(s.STENCIL_TEST):Pe(s.STENCIL_TEST))},setMask:function(it){ce!==it&&!G&&(s.stencilMask(it),ce=it)},setFunc:function(it,Ot,Ht){(Y!==it||ne!==Ot||ge!==Ht)&&(s.stencilFunc(it,Ot,Ht),Y=it,ne=Ot,ge=Ht)},setOp:function(it,Ot,Ht){(Te!==it||Ge!==Ot||lt!==Ht)&&(s.stencilOp(it,Ot,Ht),Te=it,Ge=Ot,lt=Ht)},setLocked:function(it){G=it},setClear:function(it){Mt!==it&&(s.clearStencil(it),Mt=it)},reset:function(){G=!1,ce=null,Y=null,ne=null,ge=null,Te=null,Ge=null,lt=null,Mt=null}}}const u=new n,d=new r,h=new l,p=new WeakMap,g=new WeakMap;let y={},_={},v=new WeakMap,M=[],b=null,w=!1,S=null,m=null,I=null,D=null,C=null,Z=null,B=null,O=new gt(0,0,0),z=0,R=!1,N=null,L=null,ae=null,ee=null,de=null;const he=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,fe=0;const U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(U)[1]),H=fe>=1):U.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),H=fe>=2);let ue=null,le={};const k=s.getParameter(s.SCISSOR_BOX),re=s.getParameter(s.VIEWPORT),Ce=new Wt().fromArray(k),K=new Wt().fromArray(re);function me(G,ce,Y,ne){const ge=new Uint8Array(4),Te=s.createTexture();s.bindTexture(G,Te),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ge=0;Ge<Y;Ge++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(ce,0,s.RGBA,1,1,ne,0,s.RGBA,s.UNSIGNED_BYTE,ge):s.texImage2D(ce+Ge,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ge);return Te}const we={};we[s.TEXTURE_2D]=me(s.TEXTURE_2D,s.TEXTURE_2D,1),we[s.TEXTURE_CUBE_MAP]=me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[s.TEXTURE_2D_ARRAY]=me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),we[s.TEXTURE_3D]=me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),h.setClear(0),_e(s.DEPTH_TEST),d.setFunc(Xs),ft(!1),ct(zp),_e(s.CULL_FACE),W(Er);function _e(G){y[G]!==!0&&(s.enable(G),y[G]=!0)}function Pe(G){y[G]!==!1&&(s.disable(G),y[G]=!1)}function Ue(G,ce){return _[G]!==ce?(s.bindFramebuffer(G,ce),_[G]=ce,G===s.DRAW_FRAMEBUFFER&&(_[s.FRAMEBUFFER]=ce),G===s.FRAMEBUFFER&&(_[s.DRAW_FRAMEBUFFER]=ce),!0):!1}function Ke(G,ce){let Y=M,ne=!1;if(G){Y=v.get(ce),Y===void 0&&(Y=[],v.set(ce,Y));const ge=G.textures;if(Y.length!==ge.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let Te=0,Ge=ge.length;Te<Ge;Te++)Y[Te]=s.COLOR_ATTACHMENT0+Te;Y.length=ge.length,ne=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,ne=!0);ne&&s.drawBuffers(Y)}function Rt(G){return b!==G?(s.useProgram(G),b=G,!0):!1}const mt={[$r]:s.FUNC_ADD,[tv]:s.FUNC_SUBTRACT,[nv]:s.FUNC_REVERSE_SUBTRACT};mt[iv]=s.MIN,mt[rv]=s.MAX;const Pt={[sv]:s.ZERO,[av]:s.ONE,[ov]:s.SRC_COLOR,[sd]:s.SRC_ALPHA,[hv]:s.SRC_ALPHA_SATURATE,[dv]:s.DST_COLOR,[cv]:s.DST_ALPHA,[lv]:s.ONE_MINUS_SRC_COLOR,[ad]:s.ONE_MINUS_SRC_ALPHA,[fv]:s.ONE_MINUS_DST_COLOR,[uv]:s.ONE_MINUS_DST_ALPHA,[pv]:s.CONSTANT_COLOR,[mv]:s.ONE_MINUS_CONSTANT_COLOR,[xv]:s.CONSTANT_ALPHA,[gv]:s.ONE_MINUS_CONSTANT_ALPHA};function W(G,ce,Y,ne,ge,Te,Ge,lt,Mt,it){if(G===Er){w===!0&&(Pe(s.BLEND),w=!1);return}if(w===!1&&(_e(s.BLEND),w=!0),G!==ev){if(G!==S||it!==R){if((m!==$r||C!==$r)&&(s.blendEquation(s.FUNC_ADD),m=$r,C=$r),it)switch(G){case Bs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vp:s.blendFunc(s.ONE,s.ONE);break;case Hp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Gp:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Bs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vp:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Hp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Gp:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}I=null,D=null,Z=null,B=null,O.set(0,0,0),z=0,S=G,R=it}return}ge=ge||ce,Te=Te||Y,Ge=Ge||ne,(ce!==m||ge!==C)&&(s.blendEquationSeparate(mt[ce],mt[ge]),m=ce,C=ge),(Y!==I||ne!==D||Te!==Z||Ge!==B)&&(s.blendFuncSeparate(Pt[Y],Pt[ne],Pt[Te],Pt[Ge]),I=Y,D=ne,Z=Te,B=Ge),(lt.equals(O)===!1||Mt!==z)&&(s.blendColor(lt.r,lt.g,lt.b,Mt),O.copy(lt),z=Mt),S=G,R=!1}function $t(G,ce){G.side===Gi?Pe(s.CULL_FACE):_e(s.CULL_FACE);let Y=G.side===In;ce&&(Y=!Y),ft(Y),G.blending===Bs&&G.transparent===!1?W(Er):W(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),d.setFunc(G.depthFunc),d.setTest(G.depthTest),d.setMask(G.depthWrite),u.setMask(G.colorWrite);const ne=G.stencilWrite;h.setTest(ne),ne&&(h.setMask(G.stencilWriteMask),h.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),h.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),At(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):Pe(s.SAMPLE_ALPHA_TO_COVERAGE)}function ft(G){N!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),N=G)}function ct(G){G!==Z0?(_e(s.CULL_FACE),G!==L&&(G===zp?s.cullFace(s.BACK):G===Q0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pe(s.CULL_FACE),L=G}function Ze(G){G!==ae&&(H&&s.lineWidth(G),ae=G)}function At(G,ce,Y){G?(_e(s.POLYGON_OFFSET_FILL),(ee!==ce||de!==Y)&&(s.polygonOffset(ce,Y),ee=ce,de=Y)):Pe(s.POLYGON_OFFSET_FILL)}function Ye(G){G?_e(s.SCISSOR_TEST):Pe(s.SCISSOR_TEST)}function P(G){G===void 0&&(G=s.TEXTURE0+he-1),ue!==G&&(s.activeTexture(G),ue=G)}function T(G,ce,Y){Y===void 0&&(ue===null?Y=s.TEXTURE0+he-1:Y=ue);let ne=le[Y];ne===void 0&&(ne={type:void 0,texture:void 0},le[Y]=ne),(ne.type!==G||ne.texture!==ce)&&(ue!==Y&&(s.activeTexture(Y),ue=Y),s.bindTexture(G,ce||we[G]),ne.type=G,ne.texture=ce)}function J(){const G=le[ue];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function xe(){try{s.compressedTexImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{s.compressedTexImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pe(){try{s.texSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ze(){try{s.texSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Re(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ie(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function at(){try{s.texStorage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ee(){try{s.texStorage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ke(){try{s.texImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Qe(){try{s.texImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function tt(G){Ce.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),Ce.copy(G))}function Oe(G){K.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),K.copy(G))}function ut(G,ce){let Y=g.get(ce);Y===void 0&&(Y=new WeakMap,g.set(ce,Y));let ne=Y.get(G);ne===void 0&&(ne=s.getUniformBlockIndex(ce,G.name),Y.set(G,ne))}function nt(G,ce){const ne=g.get(ce).get(G);p.get(ce)!==ne&&(s.uniformBlockBinding(ce,ne,G.__bindingPointIndex),p.set(ce,ne))}function St(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),d.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),y={},ue=null,le={},_={},v=new WeakMap,M=[],b=null,w=!1,S=null,m=null,I=null,D=null,C=null,Z=null,B=null,O=new gt(0,0,0),z=0,R=!1,N=null,L=null,ae=null,ee=null,de=null,Ce.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),u.reset(),d.reset(),h.reset()}return{buffers:{color:u,depth:d,stencil:h},enable:_e,disable:Pe,bindFramebuffer:Ue,drawBuffers:Ke,useProgram:Rt,setBlending:W,setMaterial:$t,setFlipSided:ft,setCullFace:ct,setLineWidth:Ze,setPolygonOffset:At,setScissorTest:Ye,activeTexture:P,bindTexture:T,unbindTexture:J,compressedTexImage2D:xe,compressedTexImage3D:ve,texImage2D:ke,texImage3D:Qe,updateUBOMapping:ut,uniformBlockBinding:nt,texStorage2D:at,texStorage3D:Ee,texSubImage2D:pe,texSubImage3D:ze,compressedTexSubImage2D:Re,compressedTexSubImage3D:Ie,scissor:tt,viewport:Oe,reset:St}}function Om(s,e,n,r){const l=jM(r);switch(n){case hx:return s*e;case mx:return s*e;case xx:return s*e*2;case gx:return s*e/l.components*l.byteLength;case Jd:return s*e/l.components*l.byteLength;case vx:return s*e*2/l.components*l.byteLength;case ef:return s*e*2/l.components*l.byteLength;case px:return s*e*3/l.components*l.byteLength;case mi:return s*e*4/l.components*l.byteLength;case tf:return s*e*4/l.components*l.byteLength;case Al:case Nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Cl:case Rl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _d:case Sd:return Math.max(s,16)*Math.max(e,8)/4;case vd:case yd:return Math.max(s,8)*Math.max(e,8)/2;case Md:case Ed:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case wd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Td:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ad:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Nd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Cd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Rd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Pd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Dd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ld:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Id:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ud:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Fd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case kd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Od:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Pl:case jd:case Bd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case _x:case zd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Vd:case Hd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function jM(s){switch(s){case Yi:case ux:return{byteLength:1,components:1};case Ha:case dx:case Wa:return{byteLength:2,components:1};case Zd:case Qd:return{byteLength:2,components:4};case Jr:case Kd:case Wi:return{byteLength:4,components:1};case fx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function BM(s,e,n,r,l,u,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Ct,y=new WeakMap;let _;const v=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(P,T){return M?new OffscreenCanvas(P,T):Ul("canvas")}function w(P,T,J){let xe=1;const ve=Ye(P);if((ve.width>J||ve.height>J)&&(xe=J/Math.max(ve.width,ve.height)),xe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const pe=Math.floor(xe*ve.width),ze=Math.floor(xe*ve.height);_===void 0&&(_=b(pe,ze));const Re=T?b(pe,ze):_;return Re.width=pe,Re.height=ze,Re.getContext("2d").drawImage(P,0,0,pe,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+pe+"x"+ze+")."),Re}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),P;return P}function S(P){return P.generateMipmaps}function m(P){s.generateMipmap(P)}function I(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function D(P,T,J,xe,ve=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let pe=T;if(T===s.RED&&(J===s.FLOAT&&(pe=s.R32F),J===s.HALF_FLOAT&&(pe=s.R16F),J===s.UNSIGNED_BYTE&&(pe=s.R8)),T===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(pe=s.R8UI),J===s.UNSIGNED_SHORT&&(pe=s.R16UI),J===s.UNSIGNED_INT&&(pe=s.R32UI),J===s.BYTE&&(pe=s.R8I),J===s.SHORT&&(pe=s.R16I),J===s.INT&&(pe=s.R32I)),T===s.RG&&(J===s.FLOAT&&(pe=s.RG32F),J===s.HALF_FLOAT&&(pe=s.RG16F),J===s.UNSIGNED_BYTE&&(pe=s.RG8)),T===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(pe=s.RG8UI),J===s.UNSIGNED_SHORT&&(pe=s.RG16UI),J===s.UNSIGNED_INT&&(pe=s.RG32UI),J===s.BYTE&&(pe=s.RG8I),J===s.SHORT&&(pe=s.RG16I),J===s.INT&&(pe=s.RG32I)),T===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(pe=s.RGB8UI),J===s.UNSIGNED_SHORT&&(pe=s.RGB16UI),J===s.UNSIGNED_INT&&(pe=s.RGB32UI),J===s.BYTE&&(pe=s.RGB8I),J===s.SHORT&&(pe=s.RGB16I),J===s.INT&&(pe=s.RGB32I)),T===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(pe=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(pe=s.RGBA16UI),J===s.UNSIGNED_INT&&(pe=s.RGBA32UI),J===s.BYTE&&(pe=s.RGBA8I),J===s.SHORT&&(pe=s.RGBA16I),J===s.INT&&(pe=s.RGBA32I)),T===s.RGB&&J===s.UNSIGNED_INT_5_9_9_9_REV&&(pe=s.RGB9_E5),T===s.RGBA){const ze=ve?jl:wt.getTransfer(xe);J===s.FLOAT&&(pe=s.RGBA32F),J===s.HALF_FLOAT&&(pe=s.RGBA16F),J===s.UNSIGNED_BYTE&&(pe=ze===Lt?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT_4_4_4_4&&(pe=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(pe=s.RGB5_A1)}return(pe===s.R16F||pe===s.R32F||pe===s.RG16F||pe===s.RG32F||pe===s.RGBA16F||pe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function C(P,T){let J;return P?T===null||T===Jr||T===$s?J=s.DEPTH24_STENCIL8:T===Wi?J=s.DEPTH32F_STENCIL8:T===Ha&&(J=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Jr||T===$s?J=s.DEPTH_COMPONENT24:T===Wi?J=s.DEPTH_COMPONENT32F:T===Ha&&(J=s.DEPTH_COMPONENT16),J}function Z(P,T){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==gi&&P.minFilter!==Ti?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function B(P){const T=P.target;T.removeEventListener("dispose",B),z(T),T.isVideoTexture&&y.delete(T)}function O(P){const T=P.target;T.removeEventListener("dispose",O),N(T)}function z(P){const T=r.get(P);if(T.__webglInit===void 0)return;const J=P.source,xe=v.get(J);if(xe){const ve=xe[T.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&R(P),Object.keys(xe).length===0&&v.delete(J)}r.remove(P)}function R(P){const T=r.get(P);s.deleteTexture(T.__webglTexture);const J=P.source,xe=v.get(J);delete xe[T.__cacheKey],d.memory.textures--}function N(P){const T=r.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),r.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(T.__webglFramebuffer[xe]))for(let ve=0;ve<T.__webglFramebuffer[xe].length;ve++)s.deleteFramebuffer(T.__webglFramebuffer[xe][ve]);else s.deleteFramebuffer(T.__webglFramebuffer[xe]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[xe])}else{if(Array.isArray(T.__webglFramebuffer))for(let xe=0;xe<T.__webglFramebuffer.length;xe++)s.deleteFramebuffer(T.__webglFramebuffer[xe]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let xe=0;xe<T.__webglColorRenderbuffer.length;xe++)T.__webglColorRenderbuffer[xe]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[xe]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const J=P.textures;for(let xe=0,ve=J.length;xe<ve;xe++){const pe=r.get(J[xe]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),d.memory.textures--),r.remove(J[xe])}r.remove(P)}let L=0;function ae(){L=0}function ee(){const P=L;return P>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+l.maxTextures),L+=1,P}function de(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function he(P,T){const J=r.get(P);if(P.isVideoTexture&&Ze(P),P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){const xe=P.image;if(xe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(J,P,T);return}}n.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+T)}function H(P,T){const J=r.get(P);if(P.version>0&&J.__version!==P.version){K(J,P,T);return}n.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+T)}function fe(P,T){const J=r.get(P);if(P.version>0&&J.__version!==P.version){K(J,P,T);return}n.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+T)}function U(P,T){const J=r.get(P);if(P.version>0&&J.__version!==P.version){me(J,P,T);return}n.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+T)}const ue={[xd]:s.REPEAT,[Zr]:s.CLAMP_TO_EDGE,[gd]:s.MIRRORED_REPEAT},le={[gi]:s.NEAREST,[Av]:s.NEAREST_MIPMAP_NEAREST,[il]:s.NEAREST_MIPMAP_LINEAR,[Ti]:s.LINEAR,[Tu]:s.LINEAR_MIPMAP_NEAREST,[Qr]:s.LINEAR_MIPMAP_LINEAR},k={[Pv]:s.NEVER,[kv]:s.ALWAYS,[Dv]:s.LESS,[Sx]:s.LEQUAL,[Lv]:s.EQUAL,[Fv]:s.GEQUAL,[Iv]:s.GREATER,[Uv]:s.NOTEQUAL};function re(P,T){if(T.type===Wi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ti||T.magFilter===Tu||T.magFilter===il||T.magFilter===Qr||T.minFilter===Ti||T.minFilter===Tu||T.minFilter===il||T.minFilter===Qr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,ue[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,ue[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,ue[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,le[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,le[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,k[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===gi||T.minFilter!==il&&T.minFilter!==Qr||T.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function Ce(P,T){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",B));const xe=T.source;let ve=v.get(xe);ve===void 0&&(ve={},v.set(xe,ve));const pe=de(T);if(pe!==P.__cacheKey){ve[pe]===void 0&&(ve[pe]={texture:s.createTexture(),usedTimes:0},d.memory.textures++,J=!0),ve[pe].usedTimes++;const ze=ve[P.__cacheKey];ze!==void 0&&(ve[P.__cacheKey].usedTimes--,ze.usedTimes===0&&R(T)),P.__cacheKey=pe,P.__webglTexture=ve[pe].texture}return J}function K(P,T,J){let xe=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(xe=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(xe=s.TEXTURE_3D);const ve=Ce(P,T),pe=T.source;n.bindTexture(xe,P.__webglTexture,s.TEXTURE0+J);const ze=r.get(pe);if(pe.version!==ze.__version||ve===!0){n.activeTexture(s.TEXTURE0+J);const Re=wt.getPrimaries(wt.workingColorSpace),Ie=T.colorSpace===Mr?null:wt.getPrimaries(T.colorSpace),at=T.colorSpace===Mr||Re===Ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Ee=w(T.image,!1,l.maxTextureSize);Ee=At(T,Ee);const ke=u.convert(T.format,T.colorSpace),Qe=u.convert(T.type);let tt=D(T.internalFormat,ke,Qe,T.colorSpace,T.isVideoTexture);re(xe,T);let Oe;const ut=T.mipmaps,nt=T.isVideoTexture!==!0,St=ze.__version===void 0||ve===!0,G=pe.dataReady,ce=Z(T,Ee);if(T.isDepthTexture)tt=C(T.format===Ks,T.type),St&&(nt?n.texStorage2D(s.TEXTURE_2D,1,tt,Ee.width,Ee.height):n.texImage2D(s.TEXTURE_2D,0,tt,Ee.width,Ee.height,0,ke,Qe,null));else if(T.isDataTexture)if(ut.length>0){nt&&St&&n.texStorage2D(s.TEXTURE_2D,ce,tt,ut[0].width,ut[0].height);for(let Y=0,ne=ut.length;Y<ne;Y++)Oe=ut[Y],nt?G&&n.texSubImage2D(s.TEXTURE_2D,Y,0,0,Oe.width,Oe.height,ke,Qe,Oe.data):n.texImage2D(s.TEXTURE_2D,Y,tt,Oe.width,Oe.height,0,ke,Qe,Oe.data);T.generateMipmaps=!1}else nt?(St&&n.texStorage2D(s.TEXTURE_2D,ce,tt,Ee.width,Ee.height),G&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Ee.width,Ee.height,ke,Qe,Ee.data)):n.texImage2D(s.TEXTURE_2D,0,tt,Ee.width,Ee.height,0,ke,Qe,Ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){nt&&St&&n.texStorage3D(s.TEXTURE_2D_ARRAY,ce,tt,ut[0].width,ut[0].height,Ee.depth);for(let Y=0,ne=ut.length;Y<ne;Y++)if(Oe=ut[Y],T.format!==mi)if(ke!==null)if(nt){if(G)if(T.layerUpdates.size>0){const ge=Om(Oe.width,Oe.height,T.format,T.type);for(const Te of T.layerUpdates){const Ge=Oe.data.subarray(Te*ge/Oe.data.BYTES_PER_ELEMENT,(Te+1)*ge/Oe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,Te,Oe.width,Oe.height,1,ke,Ge)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,Oe.width,Oe.height,Ee.depth,ke,Oe.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,tt,Oe.width,Oe.height,Ee.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?G&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,Oe.width,Oe.height,Ee.depth,ke,Qe,Oe.data):n.texImage3D(s.TEXTURE_2D_ARRAY,Y,tt,Oe.width,Oe.height,Ee.depth,0,ke,Qe,Oe.data)}else{nt&&St&&n.texStorage2D(s.TEXTURE_2D,ce,tt,ut[0].width,ut[0].height);for(let Y=0,ne=ut.length;Y<ne;Y++)Oe=ut[Y],T.format!==mi?ke!==null?nt?G&&n.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,Oe.width,Oe.height,ke,Oe.data):n.compressedTexImage2D(s.TEXTURE_2D,Y,tt,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?G&&n.texSubImage2D(s.TEXTURE_2D,Y,0,0,Oe.width,Oe.height,ke,Qe,Oe.data):n.texImage2D(s.TEXTURE_2D,Y,tt,Oe.width,Oe.height,0,ke,Qe,Oe.data)}else if(T.isDataArrayTexture)if(nt){if(St&&n.texStorage3D(s.TEXTURE_2D_ARRAY,ce,tt,Ee.width,Ee.height,Ee.depth),G)if(T.layerUpdates.size>0){const Y=Om(Ee.width,Ee.height,T.format,T.type);for(const ne of T.layerUpdates){const ge=Ee.data.subarray(ne*Y/Ee.data.BYTES_PER_ELEMENT,(ne+1)*Y/Ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ne,Ee.width,Ee.height,1,ke,Qe,ge)}T.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,ke,Qe,Ee.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,tt,Ee.width,Ee.height,Ee.depth,0,ke,Qe,Ee.data);else if(T.isData3DTexture)nt?(St&&n.texStorage3D(s.TEXTURE_3D,ce,tt,Ee.width,Ee.height,Ee.depth),G&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,ke,Qe,Ee.data)):n.texImage3D(s.TEXTURE_3D,0,tt,Ee.width,Ee.height,Ee.depth,0,ke,Qe,Ee.data);else if(T.isFramebufferTexture){if(St)if(nt)n.texStorage2D(s.TEXTURE_2D,ce,tt,Ee.width,Ee.height);else{let Y=Ee.width,ne=Ee.height;for(let ge=0;ge<ce;ge++)n.texImage2D(s.TEXTURE_2D,ge,tt,Y,ne,0,ke,Qe,null),Y>>=1,ne>>=1}}else if(ut.length>0){if(nt&&St){const Y=Ye(ut[0]);n.texStorage2D(s.TEXTURE_2D,ce,tt,Y.width,Y.height)}for(let Y=0,ne=ut.length;Y<ne;Y++)Oe=ut[Y],nt?G&&n.texSubImage2D(s.TEXTURE_2D,Y,0,0,ke,Qe,Oe):n.texImage2D(s.TEXTURE_2D,Y,tt,ke,Qe,Oe);T.generateMipmaps=!1}else if(nt){if(St){const Y=Ye(Ee);n.texStorage2D(s.TEXTURE_2D,ce,tt,Y.width,Y.height)}G&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,ke,Qe,Ee)}else n.texImage2D(s.TEXTURE_2D,0,tt,ke,Qe,Ee);S(T)&&m(xe),ze.__version=pe.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function me(P,T,J){if(T.image.length!==6)return;const xe=Ce(P,T),ve=T.source;n.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+J);const pe=r.get(ve);if(ve.version!==pe.__version||xe===!0){n.activeTexture(s.TEXTURE0+J);const ze=wt.getPrimaries(wt.workingColorSpace),Re=T.colorSpace===Mr?null:wt.getPrimaries(T.colorSpace),Ie=T.colorSpace===Mr||ze===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const at=T.isCompressedTexture||T.image[0].isCompressedTexture,Ee=T.image[0]&&T.image[0].isDataTexture,ke=[];for(let ne=0;ne<6;ne++)!at&&!Ee?ke[ne]=w(T.image[ne],!0,l.maxCubemapSize):ke[ne]=Ee?T.image[ne].image:T.image[ne],ke[ne]=At(T,ke[ne]);const Qe=ke[0],tt=u.convert(T.format,T.colorSpace),Oe=u.convert(T.type),ut=D(T.internalFormat,tt,Oe,T.colorSpace),nt=T.isVideoTexture!==!0,St=pe.__version===void 0||xe===!0,G=ve.dataReady;let ce=Z(T,Qe);re(s.TEXTURE_CUBE_MAP,T);let Y;if(at){nt&&St&&n.texStorage2D(s.TEXTURE_CUBE_MAP,ce,ut,Qe.width,Qe.height);for(let ne=0;ne<6;ne++){Y=ke[ne].mipmaps;for(let ge=0;ge<Y.length;ge++){const Te=Y[ge];T.format!==mi?tt!==null?nt?G&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ge,0,0,Te.width,Te.height,tt,Te.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ge,ut,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?G&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ge,0,0,Te.width,Te.height,tt,Oe,Te.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ge,ut,Te.width,Te.height,0,tt,Oe,Te.data)}}}else{if(Y=T.mipmaps,nt&&St){Y.length>0&&ce++;const ne=Ye(ke[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,ce,ut,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(Ee){nt?G&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ke[ne].width,ke[ne].height,tt,Oe,ke[ne].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ut,ke[ne].width,ke[ne].height,0,tt,Oe,ke[ne].data);for(let ge=0;ge<Y.length;ge++){const Ge=Y[ge].image[ne].image;nt?G&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ge+1,0,0,Ge.width,Ge.height,tt,Oe,Ge.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ge+1,ut,Ge.width,Ge.height,0,tt,Oe,Ge.data)}}else{nt?G&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,tt,Oe,ke[ne]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ut,tt,Oe,ke[ne]);for(let ge=0;ge<Y.length;ge++){const Te=Y[ge];nt?G&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ge+1,0,0,tt,Oe,Te.image[ne]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ge+1,ut,tt,Oe,Te.image[ne])}}}S(T)&&m(s.TEXTURE_CUBE_MAP),pe.__version=ve.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function we(P,T,J,xe,ve,pe){const ze=u.convert(J.format,J.colorSpace),Re=u.convert(J.type),Ie=D(J.internalFormat,ze,Re,J.colorSpace),at=r.get(T),Ee=r.get(J);if(Ee.__renderTarget=T,!at.__hasExternalTextures){const ke=Math.max(1,T.width>>pe),Qe=Math.max(1,T.height>>pe);ve===s.TEXTURE_3D||ve===s.TEXTURE_2D_ARRAY?n.texImage3D(ve,pe,Ie,ke,Qe,T.depth,0,ze,Re,null):n.texImage2D(ve,pe,Ie,ke,Qe,0,ze,Re,null)}n.bindFramebuffer(s.FRAMEBUFFER,P),ct(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,ve,Ee.__webglTexture,0,ft(T)):(ve===s.TEXTURE_2D||ve>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,xe,ve,Ee.__webglTexture,pe),n.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(P,T,J){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){const xe=T.depthTexture,ve=xe&&xe.isDepthTexture?xe.type:null,pe=C(T.stencilBuffer,ve),ze=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=ft(T);ct(T)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Re,pe,T.width,T.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Re,pe,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,pe,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ze,s.RENDERBUFFER,P)}else{const xe=T.textures;for(let ve=0;ve<xe.length;ve++){const pe=xe[ve],ze=u.convert(pe.format,pe.colorSpace),Re=u.convert(pe.type),Ie=D(pe.internalFormat,ze,Re,pe.colorSpace),at=ft(T);J&&ct(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,at,Ie,T.width,T.height):ct(T)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,Ie,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ie,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pe(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xe=r.get(T.depthTexture);xe.__renderTarget=T,(!xe.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),he(T.depthTexture,0);const ve=xe.__webglTexture,pe=ft(T);if(T.depthTexture.format===zs)ct(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ve,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ve,0);else if(T.depthTexture.format===Ks)ct(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ve,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function Ue(P){const T=r.get(P),J=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const xe=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),xe){const ve=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,xe.removeEventListener("dispose",ve)};xe.addEventListener("dispose",ve),T.__depthDisposeCallback=ve}T.__boundDepthTexture=xe}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");Pe(T.__webglFramebuffer,P)}else if(J){T.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(n.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[xe]),T.__webglDepthbuffer[xe]===void 0)T.__webglDepthbuffer[xe]=s.createRenderbuffer(),_e(T.__webglDepthbuffer[xe],P,!1);else{const ve=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer[xe];s.bindRenderbuffer(s.RENDERBUFFER,pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,pe)}}else if(n.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),_e(T.__webglDepthbuffer,P,!1);else{const xe=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ve),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,ve)}n.bindFramebuffer(s.FRAMEBUFFER,null)}function Ke(P,T,J){const xe=r.get(P);T!==void 0&&we(xe.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&Ue(P)}function Rt(P){const T=P.texture,J=r.get(P),xe=r.get(T);P.addEventListener("dispose",O);const ve=P.textures,pe=P.isWebGLCubeRenderTarget===!0,ze=ve.length>1;if(ze||(xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture()),xe.__version=T.version,d.memory.textures++),pe){J.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer[Re]=[];for(let Ie=0;Ie<T.mipmaps.length;Ie++)J.__webglFramebuffer[Re][Ie]=s.createFramebuffer()}else J.__webglFramebuffer[Re]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer=[];for(let Re=0;Re<T.mipmaps.length;Re++)J.__webglFramebuffer[Re]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(ze)for(let Re=0,Ie=ve.length;Re<Ie;Re++){const at=r.get(ve[Re]);at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture(),d.memory.textures++)}if(P.samples>0&&ct(P)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Re=0;Re<ve.length;Re++){const Ie=ve[Re];J.__webglColorRenderbuffer[Re]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[Re]);const at=u.convert(Ie.format,Ie.colorSpace),Ee=u.convert(Ie.type),ke=D(Ie.internalFormat,at,Ee,Ie.colorSpace,P.isXRRenderTarget===!0),Qe=ft(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Qe,ke,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,J.__webglColorRenderbuffer[Re])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),_e(J.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pe){n.bindTexture(s.TEXTURE_CUBE_MAP,xe.__webglTexture),re(s.TEXTURE_CUBE_MAP,T);for(let Re=0;Re<6;Re++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ie=0;Ie<T.mipmaps.length;Ie++)we(J.__webglFramebuffer[Re][Ie],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ie);else we(J.__webglFramebuffer[Re],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);S(T)&&m(s.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ze){for(let Re=0,Ie=ve.length;Re<Ie;Re++){const at=ve[Re],Ee=r.get(at);n.bindTexture(s.TEXTURE_2D,Ee.__webglTexture),re(s.TEXTURE_2D,at),we(J.__webglFramebuffer,P,at,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,0),S(at)&&m(s.TEXTURE_2D)}n.unbindTexture()}else{let Re=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Re=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(Re,xe.__webglTexture),re(Re,T),T.mipmaps&&T.mipmaps.length>0)for(let Ie=0;Ie<T.mipmaps.length;Ie++)we(J.__webglFramebuffer[Ie],P,T,s.COLOR_ATTACHMENT0,Re,Ie);else we(J.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,Re,0);S(T)&&m(Re),n.unbindTexture()}P.depthBuffer&&Ue(P)}function mt(P){const T=P.textures;for(let J=0,xe=T.length;J<xe;J++){const ve=T[J];if(S(ve)){const pe=I(P),ze=r.get(ve).__webglTexture;n.bindTexture(pe,ze),m(pe),n.unbindTexture()}}}const Pt=[],W=[];function $t(P){if(P.samples>0){if(ct(P)===!1){const T=P.textures,J=P.width,xe=P.height;let ve=s.COLOR_BUFFER_BIT;const pe=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ze=r.get(P),Re=T.length>1;if(Re)for(let Ie=0;Ie<T.length;Ie++)n.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Ie=0;Ie<T.length;Ie++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ve|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ve|=s.STENCIL_BUFFER_BIT)),Re){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ze.__webglColorRenderbuffer[Ie]);const at=r.get(T[Ie]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,at,0)}s.blitFramebuffer(0,0,J,xe,0,0,J,xe,ve,s.NEAREST),p===!0&&(Pt.length=0,W.length=0,Pt.push(s.COLOR_ATTACHMENT0+Ie),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Pt.push(pe),W.push(pe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,W)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Pt))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Re)for(let Ie=0;Ie<T.length;Ie++){n.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,ze.__webglColorRenderbuffer[Ie]);const at=r.get(T[Ie]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,at,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&p){const T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ft(P){return Math.min(l.maxSamples,P.samples)}function ct(P){const T=r.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ze(P){const T=d.render.frame;y.get(P)!==T&&(y.set(P,T),P.update())}function At(P,T){const J=P.colorSpace,xe=P.format,ve=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==Qs&&J!==Mr&&(wt.getTransfer(J)===Lt?(xe!==mi||ve!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),T}function Ye(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(g.width=P.naturalWidth||P.width,g.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(g.width=P.displayWidth,g.height=P.displayHeight):(g.width=P.width,g.height=P.height),g}this.allocateTextureUnit=ee,this.resetTextureUnits=ae,this.setTexture2D=he,this.setTexture2DArray=H,this.setTexture3D=fe,this.setTextureCube=U,this.rebindTextures=Ke,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=we,this.useMultisampledRTT=ct}function zM(s,e){function n(r,l=Mr){let u;const d=wt.getTransfer(l);if(r===Yi)return s.UNSIGNED_BYTE;if(r===Zd)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Qd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===fx)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===ux)return s.BYTE;if(r===dx)return s.SHORT;if(r===Ha)return s.UNSIGNED_SHORT;if(r===Kd)return s.INT;if(r===Jr)return s.UNSIGNED_INT;if(r===Wi)return s.FLOAT;if(r===Wa)return s.HALF_FLOAT;if(r===hx)return s.ALPHA;if(r===px)return s.RGB;if(r===mi)return s.RGBA;if(r===mx)return s.LUMINANCE;if(r===xx)return s.LUMINANCE_ALPHA;if(r===zs)return s.DEPTH_COMPONENT;if(r===Ks)return s.DEPTH_STENCIL;if(r===gx)return s.RED;if(r===Jd)return s.RED_INTEGER;if(r===vx)return s.RG;if(r===ef)return s.RG_INTEGER;if(r===tf)return s.RGBA_INTEGER;if(r===Al||r===Nl||r===Cl||r===Rl)if(d===Lt)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(r===Al)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Nl)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Cl)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Rl)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(r===Al)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Nl)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Cl)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Rl)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===vd||r===_d||r===yd||r===Sd)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(r===vd)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===_d)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===yd)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Sd)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Md||r===Ed||r===wd)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(r===Md||r===Ed)return d===Lt?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(r===wd)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===bd||r===Td||r===Ad||r===Nd||r===Cd||r===Rd||r===Pd||r===Dd||r===Ld||r===Id||r===Ud||r===Fd||r===kd||r===Od)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(r===bd)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Td)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ad)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Nd)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Cd)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Rd)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Pd)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Dd)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ld)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Id)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ud)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Fd)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===kd)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Od)return d===Lt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Pl||r===jd||r===Bd)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(r===Pl)return d===Lt?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===jd)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Bd)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===_x||r===zd||r===Vd||r===Hd)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(r===Pl)return u.COMPRESSED_RED_RGTC1_EXT;if(r===zd)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Vd)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Hd)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===$s?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:n}}class VM extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class wl extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const HM={type:"move"};class td{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new te,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new te),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new te,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new te),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const r of e.hand.values())this._getHandJoint(n,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,r){let l=null,u=null,d=null;const h=this._targetRay,p=this._grip,g=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(g&&e.hand){d=!0;for(const w of e.hand.values()){const S=n.getJointPose(w,r),m=this._getHandJoint(g,w);S!==null&&(m.matrix.fromArray(S.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=S.radius),m.visible=S!==null}const y=g.joints["index-finger-tip"],_=g.joints["thumb-tip"],v=y.position.distanceTo(_.position),M=.02,b=.005;g.inputState.pinching&&v>M+b?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&v<=M-b&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(u=n.getPose(e.gripSpace,r),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(l=n.getPose(e.targetRaySpace,r),l===null&&u!==null&&(l=u),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(HM)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=u!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const r=new wl;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[n.jointName]=r,e.add(r)}return e.joints[n.jointName]}}const GM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WM=`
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

}`;class XM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,r){if(this.texture===null){const l=new Un,u=e.properties.get(l);u.__webglTexture=n.texture,(n.depthNear!=r.depthNear||n.depthFar!=r.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,r=new Tr({vertexShader:GM,fragmentShader:WM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new xi(new zl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qM extends Js{constructor(e,n){super();const r=this;let l=null,u=1,d=null,h="local-floor",p=1,g=null,y=null,_=null,v=null,M=null,b=null;const w=new XM,S=n.getContextAttributes();let m=null,I=null;const D=[],C=[],Z=new Ct;let B=null;const O=new ti;O.viewport=new Wt;const z=new ti;z.viewport=new Wt;const R=[O,z],N=new VM;let L=null,ae=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let me=D[K];return me===void 0&&(me=new td,D[K]=me),me.getTargetRaySpace()},this.getControllerGrip=function(K){let me=D[K];return me===void 0&&(me=new td,D[K]=me),me.getGripSpace()},this.getHand=function(K){let me=D[K];return me===void 0&&(me=new td,D[K]=me),me.getHandSpace()};function ee(K){const me=C.indexOf(K.inputSource);if(me===-1)return;const we=D[me];we!==void 0&&(we.update(K.inputSource,K.frame,g||d),we.dispatchEvent({type:K.type,data:K.inputSource}))}function de(){l.removeEventListener("select",ee),l.removeEventListener("selectstart",ee),l.removeEventListener("selectend",ee),l.removeEventListener("squeeze",ee),l.removeEventListener("squeezestart",ee),l.removeEventListener("squeezeend",ee),l.removeEventListener("end",de),l.removeEventListener("inputsourceschange",he);for(let K=0;K<D.length;K++){const me=C[K];me!==null&&(C[K]=null,D[K].disconnect(me))}L=null,ae=null,w.reset(),e.setRenderTarget(m),M=null,v=null,_=null,l=null,I=null,Ce.stop(),r.isPresenting=!1,e.setPixelRatio(B),e.setSize(Z.width,Z.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){u=K,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){h=K,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function(K){g=K},this.getBaseLayer=function(){return v!==null?v:M},this.getBinding=function(){return _},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(K){if(l=K,l!==null){if(m=e.getRenderTarget(),l.addEventListener("select",ee),l.addEventListener("selectstart",ee),l.addEventListener("selectend",ee),l.addEventListener("squeeze",ee),l.addEventListener("squeezestart",ee),l.addEventListener("squeezeend",ee),l.addEventListener("end",de),l.addEventListener("inputsourceschange",he),S.xrCompatible!==!0&&await n.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(Z),l.renderState.layers===void 0){const me={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:u};M=new XRWebGLLayer(l,n,me),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),I=new es(M.framebufferWidth,M.framebufferHeight,{format:mi,type:Yi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let me=null,we=null,_e=null;S.depth&&(_e=S.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,me=S.stencil?Ks:zs,we=S.stencil?$s:Jr);const Pe={colorFormat:n.RGBA8,depthFormat:_e,scaleFactor:u};_=new XRWebGLBinding(l,n),v=_.createProjectionLayer(Pe),l.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),I=new es(v.textureWidth,v.textureHeight,{format:mi,type:Yi,depthTexture:new Ix(v.textureWidth,v.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(p),g=null,d=await l.requestReferenceSpace(h),Ce.setContext(l),Ce.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function he(K){for(let me=0;me<K.removed.length;me++){const we=K.removed[me],_e=C.indexOf(we);_e>=0&&(C[_e]=null,D[_e].disconnect(we))}for(let me=0;me<K.added.length;me++){const we=K.added[me];let _e=C.indexOf(we);if(_e===-1){for(let Ue=0;Ue<D.length;Ue++)if(Ue>=C.length){C.push(we),_e=Ue;break}else if(C[Ue]===null){C[Ue]=we,_e=Ue;break}if(_e===-1)break}const Pe=D[_e];Pe&&Pe.connect(we)}}const H=new te,fe=new te;function U(K,me,we){H.setFromMatrixPosition(me.matrixWorld),fe.setFromMatrixPosition(we.matrixWorld);const _e=H.distanceTo(fe),Pe=me.projectionMatrix.elements,Ue=we.projectionMatrix.elements,Ke=Pe[14]/(Pe[10]-1),Rt=Pe[14]/(Pe[10]+1),mt=(Pe[9]+1)/Pe[5],Pt=(Pe[9]-1)/Pe[5],W=(Pe[8]-1)/Pe[0],$t=(Ue[8]+1)/Ue[0],ft=Ke*W,ct=Ke*$t,Ze=_e/(-W+$t),At=Ze*-W;if(me.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(At),K.translateZ(Ze),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Pe[10]===-1)K.projectionMatrix.copy(me.projectionMatrix),K.projectionMatrixInverse.copy(me.projectionMatrixInverse);else{const Ye=Ke+Ze,P=Rt+Ze,T=ft-At,J=ct+(_e-At),xe=mt*Rt/P*Ye,ve=Pt*Rt/P*Ye;K.projectionMatrix.makePerspective(T,J,xe,ve,Ye,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ue(K,me){me===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(me.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(l===null)return;let me=K.near,we=K.far;w.texture!==null&&(w.depthNear>0&&(me=w.depthNear),w.depthFar>0&&(we=w.depthFar)),N.near=z.near=O.near=me,N.far=z.far=O.far=we,(L!==N.near||ae!==N.far)&&(l.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,ae=N.far),O.layers.mask=K.layers.mask|2,z.layers.mask=K.layers.mask|4,N.layers.mask=O.layers.mask|z.layers.mask;const _e=K.parent,Pe=N.cameras;ue(N,_e);for(let Ue=0;Ue<Pe.length;Ue++)ue(Pe[Ue],_e);Pe.length===2?U(N,O,z):N.projectionMatrix.copy(O.projectionMatrix),le(K,N,_e)};function le(K,me,we){we===null?K.matrix.copy(me.matrixWorld):(K.matrix.copy(we.matrixWorld),K.matrix.invert(),K.matrix.multiply(me.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(me.projectionMatrix),K.projectionMatrixInverse.copy(me.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Gd*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(v===null&&M===null))return p},this.setFoveation=function(K){p=K,v!==null&&(v.fixedFoveation=K),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=K)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(N)};let k=null;function re(K,me){if(y=me.getViewerPose(g||d),b=me,y!==null){const we=y.views;M!==null&&(e.setRenderTargetFramebuffer(I,M.framebuffer),e.setRenderTarget(I));let _e=!1;we.length!==N.cameras.length&&(N.cameras.length=0,_e=!0);for(let Ue=0;Ue<we.length;Ue++){const Ke=we[Ue];let Rt=null;if(M!==null)Rt=M.getViewport(Ke);else{const Pt=_.getViewSubImage(v,Ke);Rt=Pt.viewport,Ue===0&&(e.setRenderTargetTextures(I,Pt.colorTexture,v.ignoreDepthValues?void 0:Pt.depthStencilTexture),e.setRenderTarget(I))}let mt=R[Ue];mt===void 0&&(mt=new ti,mt.layers.enable(Ue),mt.viewport=new Wt,R[Ue]=mt),mt.matrix.fromArray(Ke.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(Ke.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),Ue===0&&(N.matrix.copy(mt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),_e===!0&&N.cameras.push(mt)}const Pe=l.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")){const Ue=_.getDepthInformation(we[0]);Ue&&Ue.isValid&&Ue.texture&&w.init(e,Ue,l.renderState)}}for(let we=0;we<D.length;we++){const _e=C[we],Pe=D[we];_e!==null&&Pe!==void 0&&Pe.update(_e,me,g||d)}k&&k(K,me),me.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:me}),b=null}const Ce=new Dx;Ce.setAnimationLoop(re),this.setAnimationLoop=function(K){k=K},this.dispose=function(){}}}const Xr=new Ni,YM=new Bt;function $M(s,e){function n(S,m){S.matrixAutoUpdate===!0&&S.updateMatrix(),m.value.copy(S.matrix)}function r(S,m){m.color.getRGB(S.fogColor.value,Cx(s)),m.isFog?(S.fogNear.value=m.near,S.fogFar.value=m.far):m.isFogExp2&&(S.fogDensity.value=m.density)}function l(S,m,I,D,C){m.isMeshBasicMaterial||m.isMeshLambertMaterial?u(S,m):m.isMeshToonMaterial?(u(S,m),_(S,m)):m.isMeshPhongMaterial?(u(S,m),y(S,m)):m.isMeshStandardMaterial?(u(S,m),v(S,m),m.isMeshPhysicalMaterial&&M(S,m,C)):m.isMeshMatcapMaterial?(u(S,m),b(S,m)):m.isMeshDepthMaterial?u(S,m):m.isMeshDistanceMaterial?(u(S,m),w(S,m)):m.isMeshNormalMaterial?u(S,m):m.isLineBasicMaterial?(d(S,m),m.isLineDashedMaterial&&h(S,m)):m.isPointsMaterial?p(S,m,I,D):m.isSpriteMaterial?g(S,m):m.isShadowMaterial?(S.color.value.copy(m.color),S.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function u(S,m){S.opacity.value=m.opacity,m.color&&S.diffuse.value.copy(m.color),m.emissive&&S.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(S.map.value=m.map,n(m.map,S.mapTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,n(m.alphaMap,S.alphaMapTransform)),m.bumpMap&&(S.bumpMap.value=m.bumpMap,n(m.bumpMap,S.bumpMapTransform),S.bumpScale.value=m.bumpScale,m.side===In&&(S.bumpScale.value*=-1)),m.normalMap&&(S.normalMap.value=m.normalMap,n(m.normalMap,S.normalMapTransform),S.normalScale.value.copy(m.normalScale),m.side===In&&S.normalScale.value.negate()),m.displacementMap&&(S.displacementMap.value=m.displacementMap,n(m.displacementMap,S.displacementMapTransform),S.displacementScale.value=m.displacementScale,S.displacementBias.value=m.displacementBias),m.emissiveMap&&(S.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,S.emissiveMapTransform)),m.specularMap&&(S.specularMap.value=m.specularMap,n(m.specularMap,S.specularMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest);const I=e.get(m),D=I.envMap,C=I.envMapRotation;D&&(S.envMap.value=D,Xr.copy(C),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),S.envMapRotation.value.setFromMatrix4(YM.makeRotationFromEuler(Xr)),S.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=m.reflectivity,S.ior.value=m.ior,S.refractionRatio.value=m.refractionRatio),m.lightMap&&(S.lightMap.value=m.lightMap,S.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,S.lightMapTransform)),m.aoMap&&(S.aoMap.value=m.aoMap,S.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,S.aoMapTransform))}function d(S,m){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,m.map&&(S.map.value=m.map,n(m.map,S.mapTransform))}function h(S,m){S.dashSize.value=m.dashSize,S.totalSize.value=m.dashSize+m.gapSize,S.scale.value=m.scale}function p(S,m,I,D){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,S.size.value=m.size*I,S.scale.value=D*.5,m.map&&(S.map.value=m.map,n(m.map,S.uvTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,n(m.alphaMap,S.alphaMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest)}function g(S,m){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,S.rotation.value=m.rotation,m.map&&(S.map.value=m.map,n(m.map,S.mapTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,n(m.alphaMap,S.alphaMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest)}function y(S,m){S.specular.value.copy(m.specular),S.shininess.value=Math.max(m.shininess,1e-4)}function _(S,m){m.gradientMap&&(S.gradientMap.value=m.gradientMap)}function v(S,m){S.metalness.value=m.metalness,m.metalnessMap&&(S.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,S.metalnessMapTransform)),S.roughness.value=m.roughness,m.roughnessMap&&(S.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,S.roughnessMapTransform)),m.envMap&&(S.envMapIntensity.value=m.envMapIntensity)}function M(S,m,I){S.ior.value=m.ior,m.sheen>0&&(S.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),S.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(S.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,S.sheenColorMapTransform)),m.sheenRoughnessMap&&(S.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,S.sheenRoughnessMapTransform))),m.clearcoat>0&&(S.clearcoat.value=m.clearcoat,S.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(S.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,S.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(S.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===In&&S.clearcoatNormalScale.value.negate())),m.dispersion>0&&(S.dispersion.value=m.dispersion),m.iridescence>0&&(S.iridescence.value=m.iridescence,S.iridescenceIOR.value=m.iridescenceIOR,S.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(S.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,S.iridescenceMapTransform)),m.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),m.transmission>0&&(S.transmission.value=m.transmission,S.transmissionSamplerMap.value=I.texture,S.transmissionSamplerSize.value.set(I.width,I.height),m.transmissionMap&&(S.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,S.transmissionMapTransform)),S.thickness.value=m.thickness,m.thicknessMap&&(S.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=m.attenuationDistance,S.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(S.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(S.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=m.specularIntensity,S.specularColor.value.copy(m.specularColor),m.specularColorMap&&(S.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,S.specularColorMapTransform)),m.specularIntensityMap&&(S.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,m){m.matcap&&(S.matcap.value=m.matcap)}function w(S,m){const I=e.get(m).light;S.referencePosition.value.setFromMatrixPosition(I.matrixWorld),S.nearDistance.value=I.shadow.camera.near,S.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function KM(s,e,n,r){let l={},u={},d=[];const h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function p(I,D){const C=D.program;r.uniformBlockBinding(I,C)}function g(I,D){let C=l[I.id];C===void 0&&(b(I),C=y(I),l[I.id]=C,I.addEventListener("dispose",S));const Z=D.program;r.updateUBOMapping(I,Z);const B=e.render.frame;u[I.id]!==B&&(v(I),u[I.id]=B)}function y(I){const D=_();I.__bindingPointIndex=D;const C=s.createBuffer(),Z=I.__size,B=I.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,Z,B),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,D,C),C}function _(){for(let I=0;I<h;I++)if(d.indexOf(I)===-1)return d.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(I){const D=l[I.id],C=I.uniforms,Z=I.__cache;s.bindBuffer(s.UNIFORM_BUFFER,D);for(let B=0,O=C.length;B<O;B++){const z=Array.isArray(C[B])?C[B]:[C[B]];for(let R=0,N=z.length;R<N;R++){const L=z[R];if(M(L,B,R,Z)===!0){const ae=L.__offset,ee=Array.isArray(L.value)?L.value:[L.value];let de=0;for(let he=0;he<ee.length;he++){const H=ee[he],fe=w(H);typeof H=="number"||typeof H=="boolean"?(L.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,ae+de,L.__data)):H.isMatrix3?(L.__data[0]=H.elements[0],L.__data[1]=H.elements[1],L.__data[2]=H.elements[2],L.__data[3]=0,L.__data[4]=H.elements[3],L.__data[5]=H.elements[4],L.__data[6]=H.elements[5],L.__data[7]=0,L.__data[8]=H.elements[6],L.__data[9]=H.elements[7],L.__data[10]=H.elements[8],L.__data[11]=0):(H.toArray(L.__data,de),de+=fe.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,ae,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function M(I,D,C,Z){const B=I.value,O=D+"_"+C;if(Z[O]===void 0)return typeof B=="number"||typeof B=="boolean"?Z[O]=B:Z[O]=B.clone(),!0;{const z=Z[O];if(typeof B=="number"||typeof B=="boolean"){if(z!==B)return Z[O]=B,!0}else if(z.equals(B)===!1)return z.copy(B),!0}return!1}function b(I){const D=I.uniforms;let C=0;const Z=16;for(let O=0,z=D.length;O<z;O++){const R=Array.isArray(D[O])?D[O]:[D[O]];for(let N=0,L=R.length;N<L;N++){const ae=R[N],ee=Array.isArray(ae.value)?ae.value:[ae.value];for(let de=0,he=ee.length;de<he;de++){const H=ee[de],fe=w(H),U=C%Z,ue=U%fe.boundary,le=U+ue;C+=ue,le!==0&&Z-le<fe.storage&&(C+=Z-le),ae.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),ae.__offset=C,C+=fe.storage}}}const B=C%Z;return B>0&&(C+=Z-B),I.__size=C,I.__cache={},this}function w(I){const D={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(D.boundary=4,D.storage=4):I.isVector2?(D.boundary=8,D.storage=8):I.isVector3||I.isColor?(D.boundary=16,D.storage=12):I.isVector4?(D.boundary=16,D.storage=16):I.isMatrix3?(D.boundary=48,D.storage=48):I.isMatrix4?(D.boundary=64,D.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),D}function S(I){const D=I.target;D.removeEventListener("dispose",S);const C=d.indexOf(D.__bindingPointIndex);d.splice(C,1),s.deleteBuffer(l[D.id]),delete l[D.id],delete u[D.id]}function m(){for(const I in l)s.deleteBuffer(l[I]);d=[],l={},u={}}return{bind:p,update:g,dispose:m}}class ZM{constructor(e={}){const{canvas:n=jv(),context:r=null,depth:l=!0,stencil:u=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:y="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=d;const b=new Uint32Array(4),w=new Int32Array(4);let S=null,m=null;const I=[],D=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ei,this.toneMapping=wr,this.toneMappingExposure=1;const C=this;let Z=!1,B=0,O=0,z=null,R=-1,N=null;const L=new Wt,ae=new Wt;let ee=null;const de=new gt(0);let he=0,H=n.width,fe=n.height,U=1,ue=null,le=null;const k=new Wt(0,0,H,fe),re=new Wt(0,0,H,fe);let Ce=!1;const K=new sf;let me=!1,we=!1;const _e=new Bt,Pe=new Bt,Ue=new te,Ke=new Wt,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function Pt(){return z===null?U:1}let W=r;function $t(A,X){return n.getContext(A,X)}try{const A={alpha:!0,depth:l,stencil:u,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:y,failIfMajorPerformanceCaveat:_};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${$d}`),n.addEventListener("webglcontextlost",ne,!1),n.addEventListener("webglcontextrestored",ge,!1),n.addEventListener("webglcontextcreationerror",Te,!1),W===null){const X="webgl2";if(W=$t(X,A),W===null)throw $t(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ft,ct,Ze,At,Ye,P,T,J,xe,ve,pe,ze,Re,Ie,at,Ee,ke,Qe,tt,Oe,ut,nt,St,G;function ce(){ft=new n1(W),ft.init(),nt=new zM(W,ft),ct=new KS(W,ft,e,nt),Ze=new OM(W,ft),ct.reverseDepthBuffer&&v&&Ze.buffers.depth.setReversed(!0),At=new s1(W),Ye=new EM,P=new BM(W,ft,Ze,Ye,ct,nt,At),T=new QS(C),J=new t1(C),xe=new f_(W),St=new YS(W,xe),ve=new i1(W,xe,At,St),pe=new o1(W,ve,xe,At),tt=new a1(W,ct,P),Ee=new ZS(Ye),ze=new MM(C,T,J,ft,ct,St,Ee),Re=new $M(C,Ye),Ie=new bM,at=new PM(ft),Qe=new qS(C,T,J,Ze,pe,M,p),ke=new FM(C,pe,ct),G=new KM(W,At,ct,Ze),Oe=new $S(W,ft,At),ut=new r1(W,ft,At),At.programs=ze.programs,C.capabilities=ct,C.extensions=ft,C.properties=Ye,C.renderLists=Ie,C.shadowMap=ke,C.state=Ze,C.info=At}ce();const Y=new qM(C,W);this.xr=Y,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const A=ft.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ft.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(A){A!==void 0&&(U=A,this.setSize(H,fe,!1))},this.getSize=function(A){return A.set(H,fe)},this.setSize=function(A,X,se=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=A,fe=X,n.width=Math.floor(A*U),n.height=Math.floor(X*U),se===!0&&(n.style.width=A+"px",n.style.height=X+"px"),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(H*U,fe*U).floor()},this.setDrawingBufferSize=function(A,X,se){H=A,fe=X,U=se,n.width=Math.floor(A*se),n.height=Math.floor(X*se),this.setViewport(0,0,A,X)},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(k)},this.setViewport=function(A,X,se,oe){A.isVector4?k.set(A.x,A.y,A.z,A.w):k.set(A,X,se,oe),Ze.viewport(L.copy(k).multiplyScalar(U).round())},this.getScissor=function(A){return A.copy(re)},this.setScissor=function(A,X,se,oe){A.isVector4?re.set(A.x,A.y,A.z,A.w):re.set(A,X,se,oe),Ze.scissor(ae.copy(re).multiplyScalar(U).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(A){Ze.setScissorTest(Ce=A)},this.setOpaqueSort=function(A){ue=A},this.setTransparentSort=function(A){le=A},this.getClearColor=function(A){return A.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor.apply(Qe,arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha.apply(Qe,arguments)},this.clear=function(A=!0,X=!0,se=!0){let oe=0;if(A){let q=!1;if(z!==null){const Ne=z.texture.format;q=Ne===tf||Ne===ef||Ne===Jd}if(q){const Ne=z.texture.type,be=Ne===Yi||Ne===Jr||Ne===Ha||Ne===$s||Ne===Zd||Ne===Qd,We=Qe.getClearColor(),Ve=Qe.getClearAlpha(),rt=We.r,ot=We.g,Xe=We.b;be?(b[0]=rt,b[1]=ot,b[2]=Xe,b[3]=Ve,W.clearBufferuiv(W.COLOR,0,b)):(w[0]=rt,w[1]=ot,w[2]=Xe,w[3]=Ve,W.clearBufferiv(W.COLOR,0,w))}else oe|=W.COLOR_BUFFER_BIT}X&&(oe|=W.DEPTH_BUFFER_BIT),se&&(oe|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ne,!1),n.removeEventListener("webglcontextrestored",ge,!1),n.removeEventListener("webglcontextcreationerror",Te,!1),Ie.dispose(),at.dispose(),Ye.dispose(),T.dispose(),J.dispose(),pe.dispose(),St.dispose(),G.dispose(),ze.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Fn),Y.removeEventListener("sessionend",ni),Hn.stop()};function ne(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Z=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),Z=!1;const A=At.autoReset,X=ke.enabled,se=ke.autoUpdate,oe=ke.needsUpdate,q=ke.type;ce(),At.autoReset=A,ke.enabled=X,ke.autoUpdate=se,ke.needsUpdate=oe,ke.type=q}function Te(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ge(A){const X=A.target;X.removeEventListener("dispose",Ge),lt(X)}function lt(A){Mt(A),Ye.remove(A)}function Mt(A){const X=Ye.get(A).programs;X!==void 0&&(X.forEach(function(se){ze.releaseProgram(se)}),A.isShaderMaterial&&ze.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,se,oe,q,Ne){X===null&&(X=Rt);const be=q.isMesh&&q.matrixWorld.determinant()<0,We=Qa(A,X,se,oe,q);Ze.setMaterial(oe,be);let Ve=se.index,rt=1;if(oe.wireframe===!0){if(Ve=ve.getWireframeAttribute(se),Ve===void 0)return;rt=2}const ot=se.drawRange,Xe=se.attributes.position;let _t=ot.start*rt,Nt=(ot.start+ot.count)*rt;Ne!==null&&(_t=Math.max(_t,Ne.start*rt),Nt=Math.min(Nt,(Ne.start+Ne.count)*rt)),Ve!==null?(_t=Math.max(_t,0),Nt=Math.min(Nt,Ve.count)):Xe!=null&&(_t=Math.max(_t,0),Nt=Math.min(Nt,Xe.count));const vt=Nt-_t;if(vt<0||vt===1/0)return;St.setup(q,oe,We,se,Ve);let fn,dt=Oe;if(Ve!==null&&(fn=xe.get(Ve),dt=ut,dt.setIndex(fn)),q.isMesh)oe.wireframe===!0?(Ze.setLineWidth(oe.wireframeLinewidth*Pt()),dt.setMode(W.LINES)):dt.setMode(W.TRIANGLES);else if(q.isLine){let $e=oe.linewidth;$e===void 0&&($e=1),Ze.setLineWidth($e*Pt()),q.isLineSegments?dt.setMode(W.LINES):q.isLineLoop?dt.setMode(W.LINE_LOOP):dt.setMode(W.LINE_STRIP)}else q.isPoints?dt.setMode(W.POINTS):q.isSprite&&dt.setMode(W.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)dt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))dt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const $e=q._multiDrawStarts,ii=q._multiDrawCounts,bt=q._multiDrawCount,hn=Ve?xe.get(Ve).bytesPerElement:1,ri=Ye.get(oe).currentProgram.getUniforms();for(let Kt=0;Kt<bt;Kt++)ri.setValue(W,"_gl_DrawID",Kt),dt.render($e[Kt]/hn,ii[Kt])}else if(q.isInstancedMesh)dt.renderInstances(_t,vt,q.count);else if(se.isInstancedBufferGeometry){const $e=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,ii=Math.min(se.instanceCount,$e);dt.renderInstances(_t,vt,ii)}else dt.render(_t,vt)};function it(A,X,se){A.transparent===!0&&A.side===Gi&&A.forceSinglePass===!1?(A.side=In,A.needsUpdate=!0,ts(A,X,se),A.side=br,A.needsUpdate=!0,ts(A,X,se),A.side=Gi):ts(A,X,se)}this.compile=function(A,X,se=null){se===null&&(se=A),m=at.get(se),m.init(X),D.push(m),se.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),A!==se&&A.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();const oe=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Ne=q.material;if(Ne)if(Array.isArray(Ne))for(let be=0;be<Ne.length;be++){const We=Ne[be];it(We,se,q),oe.add(We)}else it(Ne,se,q),oe.add(Ne)}),D.pop(),m=null,oe},this.compileAsync=function(A,X,se=null){const oe=this.compile(A,X,se);return new Promise(q=>{function Ne(){if(oe.forEach(function(be){Ye.get(be).currentProgram.isReady()&&oe.delete(be)}),oe.size===0){q(A);return}setTimeout(Ne,10)}ft.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Ot=null;function Ht(A){Ot&&Ot(A)}function Fn(){Hn.stop()}function ni(){Hn.start()}const Hn=new Dx;Hn.setAnimationLoop(Ht),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(A){Ot=A,Y.setAnimationLoop(A),A===null?Hn.stop():Hn.start()},Y.addEventListener("sessionstart",Fn),Y.addEventListener("sessionend",ni),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(X),X=Y.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,X,z),m=at.get(A,D.length),m.init(X),D.push(m),Pe.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),K.setFromProjectionMatrix(Pe),we=this.localClippingEnabled,me=Ee.init(this.clippingPlanes,we),S=Ie.get(A,I.length),S.init(),I.push(S),Y.enabled===!0&&Y.isPresenting===!0){const Ne=C.xr.getDepthSensingMesh();Ne!==null&&Gn(Ne,X,-1/0,C.sortObjects)}Gn(A,X,0,C.sortObjects),S.finish(),C.sortObjects===!0&&S.sort(ue,le),mt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,mt&&Qe.addToRenderList(S,A),this.info.render.frame++,me===!0&&Ee.beginShadows();const se=m.state.shadowsArray;ke.render(se,A,X),me===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const oe=S.opaque,q=S.transmissive;if(m.setupLights(),X.isArrayCamera){const Ne=X.cameras;if(q.length>0)for(let be=0,We=Ne.length;be<We;be++){const Ve=Ne[be];Nr(oe,q,A,Ve)}mt&&Qe.render(A);for(let be=0,We=Ne.length;be<We;be++){const Ve=Ne[be];Ar(S,A,Ve,Ve.viewport)}}else q.length>0&&Nr(oe,q,A,X),mt&&Qe.render(A),Ar(S,A,X);z!==null&&(P.updateMultisampleRenderTarget(z),P.updateRenderTargetMipmap(z)),A.isScene===!0&&A.onAfterRender(C,A,X),St.resetDefaultState(),R=-1,N=null,D.pop(),D.length>0?(m=D[D.length-1],me===!0&&Ee.setGlobalState(C.clippingPlanes,m.state.camera)):m=null,I.pop(),I.length>0?S=I[I.length-1]:S=null};function Gn(A,X,se,oe){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)se=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||K.intersectsSprite(A)){oe&&Ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Pe);const be=pe.update(A),We=A.material;We.visible&&S.push(A,be,We,se,Ke.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||K.intersectsObject(A))){const be=pe.update(A),We=A.material;if(oe&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ke.copy(A.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Ke.copy(be.boundingSphere.center)),Ke.applyMatrix4(A.matrixWorld).applyMatrix4(Pe)),Array.isArray(We)){const Ve=be.groups;for(let rt=0,ot=Ve.length;rt<ot;rt++){const Xe=Ve[rt],_t=We[Xe.materialIndex];_t&&_t.visible&&S.push(A,be,_t,se,Ke.z,Xe)}}else We.visible&&S.push(A,be,We,se,Ke.z,null)}}const Ne=A.children;for(let be=0,We=Ne.length;be<We;be++)Gn(Ne[be],X,se,oe)}function Ar(A,X,se,oe){const q=A.opaque,Ne=A.transmissive,be=A.transparent;m.setupLightsView(se),me===!0&&Ee.setGlobalState(C.clippingPlanes,se),oe&&Ze.viewport(L.copy(oe)),q.length>0&&$i(q,X,se),Ne.length>0&&$i(Ne,X,se),be.length>0&&$i(be,X,se),Ze.buffers.depth.setTest(!0),Ze.buffers.depth.setMask(!0),Ze.buffers.color.setMask(!0),Ze.setPolygonOffset(!1)}function Nr(A,X,se,oe){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[oe.id]===void 0&&(m.state.transmissionRenderTarget[oe.id]=new es(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Wa:Yi,minFilter:Qr,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace}));const Ne=m.state.transmissionRenderTarget[oe.id],be=oe.viewport||L;Ne.setSize(be.z,be.w);const We=C.getRenderTarget();C.setRenderTarget(Ne),C.getClearColor(de),he=C.getClearAlpha(),he<1&&C.setClearColor(16777215,.5),C.clear(),mt&&Qe.render(se);const Ve=C.toneMapping;C.toneMapping=wr;const rt=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),m.setupLightsView(oe),me===!0&&Ee.setGlobalState(C.clippingPlanes,oe),$i(A,se,oe),P.updateMultisampleRenderTarget(Ne),P.updateRenderTargetMipmap(Ne),ft.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let Xe=0,_t=X.length;Xe<_t;Xe++){const Nt=X[Xe],vt=Nt.object,fn=Nt.geometry,dt=Nt.material,$e=Nt.group;if(dt.side===Gi&&vt.layers.test(oe.layers)){const ii=dt.side;dt.side=In,dt.needsUpdate=!0,Ka(vt,se,oe,fn,dt,$e),dt.side=ii,dt.needsUpdate=!0,ot=!0}}ot===!0&&(P.updateMultisampleRenderTarget(Ne),P.updateRenderTargetMipmap(Ne))}C.setRenderTarget(We),C.setClearColor(de,he),rt!==void 0&&(oe.viewport=rt),C.toneMapping=Ve}function $i(A,X,se){const oe=X.isScene===!0?X.overrideMaterial:null;for(let q=0,Ne=A.length;q<Ne;q++){const be=A[q],We=be.object,Ve=be.geometry,rt=oe===null?be.material:oe,ot=be.group;We.layers.test(se.layers)&&Ka(We,X,se,Ve,rt,ot)}}function Ka(A,X,se,oe,q,Ne){A.onBeforeRender(C,X,se,oe,q,Ne),A.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(C,X,se,oe,A,Ne),q.transparent===!0&&q.side===Gi&&q.forceSinglePass===!1?(q.side=In,q.needsUpdate=!0,C.renderBufferDirect(se,X,oe,q,A,Ne),q.side=br,q.needsUpdate=!0,C.renderBufferDirect(se,X,oe,q,A,Ne),q.side=Gi):C.renderBufferDirect(se,X,oe,q,A,Ne),A.onAfterRender(C,X,se,oe,q,Ne)}function ts(A,X,se){X.isScene!==!0&&(X=Rt);const oe=Ye.get(A),q=m.state.lights,Ne=m.state.shadowsArray,be=q.state.version,We=ze.getParameters(A,q.state,Ne,X,se),Ve=ze.getProgramCacheKey(We);let rt=oe.programs;oe.environment=A.isMeshStandardMaterial?X.environment:null,oe.fog=X.fog,oe.envMap=(A.isMeshStandardMaterial?J:T).get(A.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,rt===void 0&&(A.addEventListener("dispose",Ge),rt=new Map,oe.programs=rt);let ot=rt.get(Ve);if(ot!==void 0){if(oe.currentProgram===ot&&oe.lightsStateVersion===be)return _i(A,We),ot}else We.uniforms=ze.getUniforms(A),A.onBeforeCompile(We,C),ot=ze.acquireProgram(We,Ve),rt.set(Ve,ot),oe.uniforms=We.uniforms;const Xe=oe.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xe.clippingPlanes=Ee.uniform),_i(A,We),oe.needsLights=Hl(A),oe.lightsStateVersion=be,oe.needsLights&&(Xe.ambientLightColor.value=q.state.ambient,Xe.lightProbe.value=q.state.probe,Xe.directionalLights.value=q.state.directional,Xe.directionalLightShadows.value=q.state.directionalShadow,Xe.spotLights.value=q.state.spot,Xe.spotLightShadows.value=q.state.spotShadow,Xe.rectAreaLights.value=q.state.rectArea,Xe.ltc_1.value=q.state.rectAreaLTC1,Xe.ltc_2.value=q.state.rectAreaLTC2,Xe.pointLights.value=q.state.point,Xe.pointLightShadows.value=q.state.pointShadow,Xe.hemisphereLights.value=q.state.hemi,Xe.directionalShadowMap.value=q.state.directionalShadowMap,Xe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Xe.spotShadowMap.value=q.state.spotShadowMap,Xe.spotLightMatrix.value=q.state.spotLightMatrix,Xe.spotLightMap.value=q.state.spotLightMap,Xe.pointShadowMap.value=q.state.pointShadowMap,Xe.pointShadowMatrix.value=q.state.pointShadowMatrix),oe.currentProgram=ot,oe.uniformsList=null,ot}function Za(A){if(A.uniformsList===null){const X=A.currentProgram.getUniforms();A.uniformsList=Dl.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function _i(A,X){const se=Ye.get(A);se.outputColorSpace=X.outputColorSpace,se.batching=X.batching,se.batchingColor=X.batchingColor,se.instancing=X.instancing,se.instancingColor=X.instancingColor,se.instancingMorph=X.instancingMorph,se.skinning=X.skinning,se.morphTargets=X.morphTargets,se.morphNormals=X.morphNormals,se.morphColors=X.morphColors,se.morphTargetsCount=X.morphTargetsCount,se.numClippingPlanes=X.numClippingPlanes,se.numIntersection=X.numClipIntersection,se.vertexAlphas=X.vertexAlphas,se.vertexTangents=X.vertexTangents,se.toneMapping=X.toneMapping}function Qa(A,X,se,oe,q){X.isScene!==!0&&(X=Rt),P.resetTextureUnits();const Ne=X.fog,be=oe.isMeshStandardMaterial?X.environment:null,We=z===null?C.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Qs,Ve=(oe.isMeshStandardMaterial?J:T).get(oe.envMap||be),rt=oe.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ot=!!se.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Xe=!!se.morphAttributes.position,_t=!!se.morphAttributes.normal,Nt=!!se.morphAttributes.color;let vt=wr;oe.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(vt=C.toneMapping);const fn=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,dt=fn!==void 0?fn.length:0,$e=Ye.get(oe),ii=m.state.lights;if(me===!0&&(we===!0||A!==N)){const yn=A===N&&oe.id===R;Ee.setState(oe,A,yn)}let bt=!1;oe.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==ii.state.version||$e.outputColorSpace!==We||q.isBatchedMesh&&$e.batching===!1||!q.isBatchedMesh&&$e.batching===!0||q.isBatchedMesh&&$e.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&$e.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&$e.instancing===!1||!q.isInstancedMesh&&$e.instancing===!0||q.isSkinnedMesh&&$e.skinning===!1||!q.isSkinnedMesh&&$e.skinning===!0||q.isInstancedMesh&&$e.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&$e.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&$e.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&$e.instancingMorph===!1&&q.morphTexture!==null||$e.envMap!==Ve||oe.fog===!0&&$e.fog!==Ne||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==Ee.numPlanes||$e.numIntersection!==Ee.numIntersection)||$e.vertexAlphas!==rt||$e.vertexTangents!==ot||$e.morphTargets!==Xe||$e.morphNormals!==_t||$e.morphColors!==Nt||$e.toneMapping!==vt||$e.morphTargetsCount!==dt)&&(bt=!0):(bt=!0,$e.__version=oe.version);let hn=$e.currentProgram;bt===!0&&(hn=ts(oe,X,q));let ri=!1,Kt=!1,yi=!1;const It=hn.getUniforms(),Wn=$e.uniforms;if(Ze.useProgram(hn.program)&&(ri=!0,Kt=!0,yi=!0),oe.id!==R&&(R=oe.id,Kt=!0),ri||N!==A){Ze.buffers.depth.getReversed()?(_e.copy(A.projectionMatrix),zv(_e),Vv(_e),It.setValue(W,"projectionMatrix",_e)):It.setValue(W,"projectionMatrix",A.projectionMatrix),It.setValue(W,"viewMatrix",A.matrixWorldInverse);const Xn=It.map.cameraPosition;Xn!==void 0&&Xn.setValue(W,Ue.setFromMatrixPosition(A.matrixWorld)),ct.logarithmicDepthBuffer&&It.setValue(W,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&It.setValue(W,"isOrthographic",A.isOrthographicCamera===!0),N!==A&&(N=A,Kt=!0,yi=!0)}if(q.isSkinnedMesh){It.setOptional(W,q,"bindMatrix"),It.setOptional(W,q,"bindMatrixInverse");const yn=q.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),It.setValue(W,"boneTexture",yn.boneTexture,P))}q.isBatchedMesh&&(It.setOptional(W,q,"batchingTexture"),It.setValue(W,"batchingTexture",q._matricesTexture,P),It.setOptional(W,q,"batchingIdTexture"),It.setValue(W,"batchingIdTexture",q._indirectTexture,P),It.setOptional(W,q,"batchingColorTexture"),q._colorsTexture!==null&&It.setValue(W,"batchingColorTexture",q._colorsTexture,P));const Ci=se.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&tt.update(q,se,hn),(Kt||$e.receiveShadow!==q.receiveShadow)&&($e.receiveShadow=q.receiveShadow,It.setValue(W,"receiveShadow",q.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(Wn.envMap.value=Ve,Wn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&X.environment!==null&&(Wn.envMapIntensity.value=X.environmentIntensity),Kt&&(It.setValue(W,"toneMappingExposure",C.toneMappingExposure),$e.needsLights&&Ja(Wn,yi),Ne&&oe.fog===!0&&Re.refreshFogUniforms(Wn,Ne),Re.refreshMaterialUniforms(Wn,oe,U,fe,m.state.transmissionRenderTarget[A.id]),Dl.upload(W,Za($e),Wn,P)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Dl.upload(W,Za($e),Wn,P),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&It.setValue(W,"center",q.center),It.setValue(W,"modelViewMatrix",q.modelViewMatrix),It.setValue(W,"normalMatrix",q.normalMatrix),It.setValue(W,"modelMatrix",q.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){const yn=oe.uniformsGroups;for(let Xn=0,bn=yn.length;Xn<bn;Xn++){const eo=yn[Xn];G.update(eo,hn),G.bind(eo,hn)}}return hn}function Ja(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function Hl(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,X,se){Ye.get(A.texture).__webglTexture=X,Ye.get(A.depthTexture).__webglTexture=se;const oe=Ye.get(A);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=se===void 0,oe.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,X){const se=Ye.get(A);se.__webglFramebuffer=X,se.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,se=0){z=A,B=X,O=se;let oe=!0,q=null,Ne=!1,be=!1;if(A){const Ve=Ye.get(A);if(Ve.__useDefaultFramebuffer!==void 0)Ze.bindFramebuffer(W.FRAMEBUFFER,null),oe=!1;else if(Ve.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(Ve.__hasExternalTextures)P.rebindTextures(A,Ye.get(A.texture).__webglTexture,Ye.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Xe=A.depthTexture;if(Ve.__boundDepthTexture!==Xe){if(Xe!==null&&Ye.has(Xe)&&(A.width!==Xe.image.width||A.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}const rt=A.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(be=!0);const ot=Ye.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ot[X])?q=ot[X][se]:q=ot[X],Ne=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?q=Ye.get(A).__webglMultisampledFramebuffer:Array.isArray(ot)?q=ot[se]:q=ot,L.copy(A.viewport),ae.copy(A.scissor),ee=A.scissorTest}else L.copy(k).multiplyScalar(U).floor(),ae.copy(re).multiplyScalar(U).floor(),ee=Ce;if(Ze.bindFramebuffer(W.FRAMEBUFFER,q)&&oe&&Ze.drawBuffers(A,q),Ze.viewport(L),Ze.scissor(ae),Ze.setScissorTest(ee),Ne){const Ve=Ye.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ve.__webglTexture,se)}else if(be){const Ve=Ye.get(A.texture),rt=X||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ve.__webglTexture,se||0,rt)}R=-1},this.readRenderTargetPixels=function(A,X,se,oe,q,Ne,be){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(We=We[be]),We){Ze.bindFramebuffer(W.FRAMEBUFFER,We);try{const Ve=A.texture,rt=Ve.format,ot=Ve.type;if(!ct.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-oe&&se>=0&&se<=A.height-q&&W.readPixels(X,se,oe,q,nt.convert(rt),nt.convert(ot),Ne)}finally{const Ve=z!==null?Ye.get(z).__webglFramebuffer:null;Ze.bindFramebuffer(W.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(A,X,se,oe,q,Ne,be){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(We=We[be]),We){const Ve=A.texture,rt=Ve.format,ot=Ve.type;if(!ct.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=A.width-oe&&se>=0&&se<=A.height-q){Ze.bindFramebuffer(W.FRAMEBUFFER,We);const Xe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Xe),W.bufferData(W.PIXEL_PACK_BUFFER,Ne.byteLength,W.STREAM_READ),W.readPixels(X,se,oe,q,nt.convert(rt),nt.convert(ot),0);const _t=z!==null?Ye.get(z).__webglFramebuffer:null;Ze.bindFramebuffer(W.FRAMEBUFFER,_t);const Nt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Bv(W,Nt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Xe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ne),W.deleteBuffer(Xe),W.deleteSync(Nt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,X=null,se=0){A.isTexture!==!0&&(za("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,A=arguments[1]);const oe=Math.pow(2,-se),q=Math.floor(A.image.width*oe),Ne=Math.floor(A.image.height*oe),be=X!==null?X.x:0,We=X!==null?X.y:0;P.setTexture2D(A,0),W.copyTexSubImage2D(W.TEXTURE_2D,se,0,0,be,We,q,Ne),Ze.unbindTexture()},this.copyTextureToTexture=function(A,X,se=null,oe=null,q=0){A.isTexture!==!0&&(za("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,A=arguments[1],X=arguments[2],q=arguments[3]||0,se=null);let Ne,be,We,Ve,rt,ot,Xe,_t,Nt;const vt=A.isCompressedTexture?A.mipmaps[q]:A.image;se!==null?(Ne=se.max.x-se.min.x,be=se.max.y-se.min.y,We=se.isBox3?se.max.z-se.min.z:1,Ve=se.min.x,rt=se.min.y,ot=se.isBox3?se.min.z:0):(Ne=vt.width,be=vt.height,We=vt.depth||1,Ve=0,rt=0,ot=0),oe!==null?(Xe=oe.x,_t=oe.y,Nt=oe.z):(Xe=0,_t=0,Nt=0);const fn=nt.convert(X.format),dt=nt.convert(X.type);let $e;X.isData3DTexture?(P.setTexture3D(X,0),$e=W.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(P.setTexture2DArray(X,0),$e=W.TEXTURE_2D_ARRAY):(P.setTexture2D(X,0),$e=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment);const ii=W.getParameter(W.UNPACK_ROW_LENGTH),bt=W.getParameter(W.UNPACK_IMAGE_HEIGHT),hn=W.getParameter(W.UNPACK_SKIP_PIXELS),ri=W.getParameter(W.UNPACK_SKIP_ROWS),Kt=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,vt.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,vt.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Ve),W.pixelStorei(W.UNPACK_SKIP_ROWS,rt),W.pixelStorei(W.UNPACK_SKIP_IMAGES,ot);const yi=A.isDataArrayTexture||A.isData3DTexture,It=X.isDataArrayTexture||X.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const Wn=Ye.get(A),Ci=Ye.get(X),yn=Ye.get(Wn.__renderTarget),Xn=Ye.get(Ci.__renderTarget);Ze.bindFramebuffer(W.READ_FRAMEBUFFER,yn.__webglFramebuffer),Ze.bindFramebuffer(W.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let bn=0;bn<We;bn++)yi&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ye.get(A).__webglTexture,q,ot+bn),A.isDepthTexture?(It&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ye.get(X).__webglTexture,q,Nt+bn),W.blitFramebuffer(Ve,rt,Ne,be,Xe,_t,Ne,be,W.DEPTH_BUFFER_BIT,W.NEAREST)):It?W.copyTexSubImage3D($e,q,Xe,_t,Nt+bn,Ve,rt,Ne,be):W.copyTexSubImage2D($e,q,Xe,_t,Nt+bn,Ve,rt,Ne,be);Ze.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else It?A.isDataTexture||A.isData3DTexture?W.texSubImage3D($e,q,Xe,_t,Nt,Ne,be,We,fn,dt,vt.data):X.isCompressedArrayTexture?W.compressedTexSubImage3D($e,q,Xe,_t,Nt,Ne,be,We,fn,vt.data):W.texSubImage3D($e,q,Xe,_t,Nt,Ne,be,We,fn,dt,vt):A.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,q,Xe,_t,Ne,be,fn,dt,vt.data):A.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,q,Xe,_t,vt.width,vt.height,fn,vt.data):W.texSubImage2D(W.TEXTURE_2D,q,Xe,_t,Ne,be,fn,dt,vt);W.pixelStorei(W.UNPACK_ROW_LENGTH,ii),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,bt),W.pixelStorei(W.UNPACK_SKIP_PIXELS,hn),W.pixelStorei(W.UNPACK_SKIP_ROWS,ri),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Kt),q===0&&X.generateMipmaps&&W.generateMipmap($e),Ze.unbindTexture()},this.copyTextureToTexture3D=function(A,X,se=null,oe=null,q=0){return A.isTexture!==!0&&(za("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,oe=arguments[1]||null,A=arguments[2],X=arguments[3],q=arguments[4]||0),za('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,X,se,oe,q)},this.initRenderTarget=function(A){Ye.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),Ze.unbindTexture()},this.resetState=function(){B=0,O=0,z=null,Ze.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=wt._getDrawingBufferColorSpace(e),n.unpackColorSpace=wt._getUnpackColorSpace()}}class of{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new gt(e),this.density=n}clone(){return new of(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class QM extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class jx extends ea{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Fl=new te,kl=new te,jm=new Bt,ja=new nf,bl=new Bl,nd=new te,Bm=new te;class JM extends un{constructor(e=new vi,n=new jx){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,r=[0];for(let l=1,u=n.count;l<u;l++)Fl.fromBufferAttribute(n,l-1),kl.fromBufferAttribute(n,l),r[l]=r[l-1],r[l]+=Fl.distanceTo(kl);e.setAttribute("lineDistance",new dn(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const r=this.geometry,l=this.matrixWorld,u=e.params.Line.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),bl.copy(r.boundingSphere),bl.applyMatrix4(l),bl.radius+=u,e.ray.intersectsSphere(bl)===!1)return;jm.copy(l).invert(),ja.copy(e.ray).applyMatrix4(jm);const h=u/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,g=this.isLineSegments?2:1,y=r.index,v=r.attributes.position;if(y!==null){const M=Math.max(0,d.start),b=Math.min(y.count,d.start+d.count);for(let w=M,S=b-1;w<S;w+=g){const m=y.getX(w),I=y.getX(w+1),D=Tl(this,e,ja,p,m,I);D&&n.push(D)}if(this.isLineLoop){const w=y.getX(b-1),S=y.getX(M),m=Tl(this,e,ja,p,w,S);m&&n.push(m)}}else{const M=Math.max(0,d.start),b=Math.min(v.count,d.start+d.count);for(let w=M,S=b-1;w<S;w+=g){const m=Tl(this,e,ja,p,w,w+1);m&&n.push(m)}if(this.isLineLoop){const w=Tl(this,e,ja,p,b-1,M);w&&n.push(w)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const l=n[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}}function Tl(s,e,n,r,l,u){const d=s.geometry.attributes.position;if(Fl.fromBufferAttribute(d,l),kl.fromBufferAttribute(d,u),n.distanceSqToSegment(Fl,kl,nd,Bm)>r)return;nd.applyMatrix4(s.matrixWorld);const p=e.ray.origin.distanceTo(nd);if(!(p<e.near||p>e.far))return{distance:p,point:Bm.clone().applyMatrix4(s.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:s}}const zm=new te,Vm=new te;class eE extends JM{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,r=[];for(let l=0,u=n.count;l<u;l+=2)zm.fromBufferAttribute(n,l),Vm.fromBufferAttribute(n,l+1),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+zm.distanceTo(Vm);e.setAttribute("lineDistance",new dn(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class lf extends vi{constructor(e=1,n=32,r=16,l=0,u=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:r,phiStart:l,phiLength:u,thetaStart:d,thetaLength:h},n=Math.max(3,Math.floor(n)),r=Math.max(2,Math.floor(r));const p=Math.min(d+h,Math.PI);let g=0;const y=[],_=new te,v=new te,M=[],b=[],w=[],S=[];for(let m=0;m<=r;m++){const I=[],D=m/r;let C=0;m===0&&d===0?C=.5/n:m===r&&p===Math.PI&&(C=-.5/n);for(let Z=0;Z<=n;Z++){const B=Z/n;_.x=-e*Math.cos(l+B*u)*Math.sin(d+D*h),_.y=e*Math.cos(d+D*h),_.z=e*Math.sin(l+B*u)*Math.sin(d+D*h),b.push(_.x,_.y,_.z),v.copy(_).normalize(),w.push(v.x,v.y,v.z),S.push(B+C,1-D),I.push(g++)}y.push(I)}for(let m=0;m<r;m++)for(let I=0;I<n;I++){const D=y[m][I+1],C=y[m][I],Z=y[m+1][I],B=y[m+1][I+1];(m!==0||d>0)&&M.push(D,C,B),(m!==r-1||p<Math.PI)&&M.push(C,Z,B)}this.setIndex(M),this.setAttribute("position",new dn(b,3)),this.setAttribute("normal",new dn(w,3)),this.setAttribute("uv",new dn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lf(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class cf extends vi{constructor(e=1,n=.4,r=12,l=48,u=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:r,tubularSegments:l,arc:u},r=Math.floor(r),l=Math.floor(l);const d=[],h=[],p=[],g=[],y=new te,_=new te,v=new te;for(let M=0;M<=r;M++)for(let b=0;b<=l;b++){const w=b/l*u,S=M/r*Math.PI*2;_.x=(e+n*Math.cos(S))*Math.cos(w),_.y=(e+n*Math.cos(S))*Math.sin(w),_.z=n*Math.sin(S),h.push(_.x,_.y,_.z),y.x=e*Math.cos(w),y.y=e*Math.sin(w),v.subVectors(_,y).normalize(),p.push(v.x,v.y,v.z),g.push(b/l),g.push(M/r)}for(let M=1;M<=r;M++)for(let b=1;b<=l;b++){const w=(l+1)*M+b-1,S=(l+1)*(M-1)+b-1,m=(l+1)*(M-1)+b,I=(l+1)*M+b;d.push(w,S,I),d.push(S,m,I)}this.setIndex(d),this.setAttribute("position",new dn(h,3)),this.setAttribute("normal",new dn(p,3)),this.setAttribute("uv",new dn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cf(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Sr extends ea{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yx,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bx extends un{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}const id=new Bt,Hm=new te,Gm=new te;class tE{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sf,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,r=this.matrix;Hm.setFromMatrixPosition(e.matrixWorld),n.position.copy(Hm),Gm.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Gm),n.updateMatrixWorld(),id.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(id),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(id)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class nE extends tE{constructor(){super(new Lx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rd extends Bx{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new nE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class iE extends Bx{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}const Wm=new Bt;class rE{constructor(e,n,r=0,l=1/0){this.ray=new nf(e,n),this.near=r,this.far=l,this.camera=null,this.layers=new rf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Wm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wm),this}intersectObject(e,n=!0,r=[]){return Xd(e,this,r,n),r.sort(Xm),r}intersectObjects(e,n=!0,r=[]){for(let l=0,u=e.length;l<u;l++)Xd(e[l],this,r,n);return r.sort(Xm),r}}function Xm(s,e){return s.distance-e.distance}function Xd(s,e,n,r){let l=!0;if(s.layers.test(e.layers)&&s.raycast(e,n)===!1&&(l=!1),l===!0&&r===!0){const u=s.children;for(let d=0,h=u.length;d<h;d++)Xd(u[d],e,n,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$d}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$d);function qm(s,e=0){let n=e;for(let r=0;r<s.length;r++)n=(n<<5)-n+s.charCodeAt(r),n|=0;return(n&2147483647)%1e4/1e4}const sE=({initialPackage:s,onClearInitialPackage:e})=>{const n=De.useRef(null),[r,l]=De.useState(null),[u,d]=De.useState(!0),[h,p]=De.useState("runtime_induced"),[g,y]=De.useState(400),[_,v]=De.useState(""),[M,b]=De.useState([]),[w,S]=De.useState(s||null),[m,I]=De.useState(null),[D,C]=De.useState(!1),[Z,B]=De.useState(null),[O,z]=De.useState("all");De.useEffect(()=>{d(!0),wn.get3DGraphData(h,g,w||void 0).then(L=>{l(L),d(!1)}).catch(L=>{console.error("Graph fetch failed:",L),d(!1)})},[h,g,w]),De.useEffect(()=>{w?wn.getPackageDetail(w).then(L=>I(L)).catch(()=>I(null)):I(null)},[w]);const R=L=>{const ae=L.target.value;v(ae),ae.trim().length>1?wn.searchPackages(ae).then(ee=>b(ee.results)).catch(()=>b([])):b([])},N=L=>{S(L),v(""),b([]),z("all"),e&&e()};return De.useEffect(()=>{if(D||!r||!n.current)return;const L=n.current,ae=L.clientWidth,ee=L.clientHeight,de=new QM;de.background=new gt(460812),de.fog=new of(460812,.0014);const he=new ti(55,ae/ee,.1,2500);he.position.set(0,0,420);const H=new iE(2106419,1.5);de.add(H);const fe=new rd(16777215,2.2);fe.position.set(200,350,400),de.add(fe);const U=new rd(13958962,1.4);U.position.set(-350,-250,-250),de.add(U);const ue=new rd(9133302,1.2);ue.position.set(100,-300,200),de.add(ue);const le=new ZM({antialias:!0,powerPreference:"high-performance"});le.setSize(ae,ee),le.setPixelRatio(Math.min(window.devicePixelRatio,2)),L.innerHTML="",L.appendChild(le.domElement);const k=r.nodes,re=r.links,Ce=new Map,K=new Set,me=new Set;w&&re.forEach(ce=>{ce.source===w&&K.add(ce.target),ce.target===w&&me.add(ce.source)});const we=k.length;k.forEach((ce,Y)=>{const ge=60+Y/Math.max(1,we-1)*260,Te=qm(ce.id,1),Ge=qm(ce.id,2),lt=Math.acos(2*Te-1),Mt=2*Math.PI*Ge;let it=Math.max(2.2,Math.min(8.5,1.8+Math.log(ce.in_degree+1)*2.2));ce.is_positive&&(it=8),ce.id===w&&(it=11),Ce.set(ce.id,{x:ge*Math.sin(lt)*Math.cos(Mt),y:ge*Math.sin(lt)*Math.sin(Mt),z:ge*Math.cos(lt),node:ce,scale:it})});const _e=Array.from(Ce.values());for(let ce=0;ce<25;ce++){for(let Y=0;Y<_e.length;Y++){const ne=Math.min(_e.length,Y+20);for(let ge=Y+1;ge<ne;ge++){const Te=_e[Y],Ge=_e[ge],lt=Ge.x-Te.x,Mt=Ge.y-Te.y,it=Ge.z-Te.z,Ot=lt*lt+Mt*Mt+it*it+80,Ht=180/Ot,Fn=Math.sqrt(Ot),ni=lt/Fn*Ht,Hn=Mt/Fn*Ht,Gn=it/Fn*Ht;Te.x-=ni,Te.y-=Hn,Te.z-=Gn,Ge.x+=ni,Ge.y+=Hn,Ge.z+=Gn}}re.forEach(Y=>{const ne=Ce.get(Y.source),ge=Ce.get(Y.target);if(ne&&ge){const Te=ge.x-ne.x,Ge=ge.y-ne.y,lt=ge.z-ne.z,Mt=Math.sqrt(Te*Te+Ge*Ge+lt*lt)+.1,it=(Mt-45)*.04,Ot=Te/Mt*it,Ht=Ge/Mt*it,Fn=lt/Mt*it;ne.x+=Ot,ne.y+=Ht,ne.z+=Fn,ge.x-=Ot,ge.y-=Ht,ge.z-=Fn}})}const Pe=new lf(1,16,16),Ue=[],Ke=new Sr({color:16718453,roughness:.22,metalness:.12,emissive:5570594}),Rt=new Sr({color:13958962,roughness:.25,metalness:.18}),mt=new Sr({color:3718648,roughness:.3,metalness:.1}),Pt=new Sr({color:12616956,roughness:.3,metalness:.1}),W=new Sr({color:4674921,roughness:.45,metalness:.2}),$t=new Sr({color:1316642,roughness:.85,transparent:!0,opacity:.25});Ce.forEach((ce,Y)=>{let ne=W;const ge=Y===w,Te=K.has(Y),Ge=me.has(Y);w?ge?ne=new Sr({color:13958962,roughness:.15,metalness:.25,emissive:3359744}):O==="dependencies"?ne=Te?mt:$t:O==="dependents"?ne=Ge?Pt:$t:Te?ne=mt:Ge?ne=Pt:ce.node.is_positive?ne=Ke:ne=$t:ce.node.is_positive?ne=Ke:ce.node.in_degree>=18?ne=Rt:ne=W;const lt=new xi(Pe,ne);if(lt.position.set(ce.x,ce.y,ce.z),lt.scale.set(ce.scale,ce.scale,ce.scale),lt.userData={id:Y,name:ce.node.name,node:ce.node},de.add(lt),Ue.push(lt),ge){const Mt=new cf(ce.scale*1.5,.35,12,36),it=new Sr({color:13958962,emissive:3359744,roughness:.15,metalness:.3}),Ot=new xi(Mt,it);Ot.position.set(ce.x,ce.y,ce.z),Ot.rotation.x=Math.PI/3,de.add(Ot)}});const ft=[],ct=[],Ze=new gt(1580848),At=new gt(13958962),Ye=new gt(16718453),P=new gt(658709);re.forEach(ce=>{const Y=Ce.get(ce.source),ne=Ce.get(ce.target);if(Y&&ne){ft.push(Y.x,Y.y,Y.z),ft.push(ne.x,ne.y,ne.z);let ge=Ze;w&&(ce.source===w?ge=At:ce.target===w?ge=Ye:ge=P),ct.push(ge.r,ge.g,ge.b),ct.push(ge.r,ge.g,ge.b)}});const T=new vi;T.setAttribute("position",new dn(ft,3)),T.setAttribute("color",new dn(ct,3));const J=new jx({vertexColors:!0,transparent:!0,opacity:w?.7:.25}),xe=new eE(T,J);de.add(xe);let ve=!1,pe={x:0,y:0},ze=0,Re=0;const Ie=new rE,at=new Ct,Ee=ce=>{ve=!0,pe={x:ce.clientX,y:ce.clientY}},ke=ce=>{const Y=L.getBoundingClientRect();if(Y.width>0&&Y.height>0&&(at.x=(ce.clientX-Y.left)/Y.width*2-1,at.y=-((ce.clientY-Y.top)/Y.height)*2+1),ve){const ge=ce.clientX-pe.x,Te=ce.clientY-pe.y;Re+=ge*.004,ze+=Te*.004,pe={x:ce.clientX,y:ce.clientY}}Ie.setFromCamera(at,he);const ne=Ie.intersectObjects(Ue);if(ne.length>0){const ge=ne[0].object.userData.node;B({name:ge.name,in_deg:ge.in_degree,pr:ge.pagerank,is_pos:ge.is_positive}),L.style.cursor="pointer"}else B(null),L.style.cursor="grab"},Qe=()=>{ve=!1},tt=ce=>{const Y=L.getBoundingClientRect();Y.width>0&&Y.height>0&&(at.x=(ce.clientX-Y.left)/Y.width*2-1,at.y=-((ce.clientY-Y.top)/Y.height)*2+1),Ie.setFromCamera(at,he);const ne=Ie.intersectObjects(Ue);if(ne.length>0){const ge=ne[0].object.userData.name;S(ge)}},Oe=ce=>{ce.preventDefault(),he.position.z=Math.max(70,Math.min(1200,he.position.z+ce.deltaY*.45))};L.addEventListener("mousedown",Ee),window.addEventListener("mousemove",ke),window.addEventListener("mouseup",Qe),L.addEventListener("click",tt),L.addEventListener("wheel",Oe,{passive:!1});const ut=()=>{if(!L||!le||!he)return;const ce=L.clientWidth,Y=L.clientHeight;ce<=0||Y<=0||(he.aspect=ce/Y,he.updateProjectionMatrix(),le.setSize(ce,Y,!1))},nt=new ResizeObserver(()=>{ut()});nt.observe(L),window.addEventListener("resize",ut);let St;const G=()=>{St=requestAnimationFrame(G),ve||(Re+=8e-4),de.rotation.y=Re,de.rotation.x=ze,le.render(de,he)};return G(),()=>{cancelAnimationFrame(St),nt.disconnect(),window.removeEventListener("resize",ut),L.removeEventListener("mousedown",Ee),window.removeEventListener("mousemove",ke),window.removeEventListener("mouseup",Qe),L.removeEventListener("click",tt),L.removeEventListener("wheel",Oe),le.dispose(),L.contains(le.domElement)&&L.removeChild(le.domElement)}},[r,D,w,O]),o.jsxs("div",{className:"space-y-4 animate-fadeIn pb-8",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3",children:[o.jsxs("div",{children:[o.jsxs("h2",{className:"text-xl font-bold tracking-tight text-white font-mono flex items-center gap-2",children:[o.jsx(nx,{className:"w-5 h-5 text-[#D4FF32]"}),"SCULPTURAL TOPOLOGY UNIVERSE // 3D"]}),o.jsxs("p",{className:"text-xs text-slate-400",children:["Deterministic force-directed topological simulation • ",(r==null?void 0:r.rendered_nodes_count)||0," nodes rendered"]})]}),o.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[o.jsxs("div",{className:"bg-[#0B0D14] border border-white/10 rounded-lg p-0.5 flex text-xs",children:[o.jsx("button",{onClick:()=>p("runtime_induced"),className:`px-2.5 py-1 rounded font-mono transition-colors ${h==="runtime_induced"?"bg-[#D4FF32]/20 text-[#D4FF32] font-semibold":"text-slate-400 hover:text-white"}`,children:"Runtime (2,223 Edges)"}),o.jsx("button",{onClick:()=>p("all"),className:`px-2.5 py-1 rounded font-mono transition-colors ${h==="all"?"bg-[#D4FF32]/20 text-[#D4FF32] font-semibold":"text-slate-400 hover:text-white"}`,children:"All Declarations (14,328 Edges)"})]}),o.jsxs("select",{value:g,onChange:L=>y(Number(L.target.value)),className:"bg-[#0B0D14] border border-white/10 rounded-lg px-2.5 py-1 text-xs text-slate-300 font-mono focus:outline-none focus:border-[#D4FF32]",children:[o.jsx("option",{value:200,children:"200 Hubs"}),o.jsx("option",{value:400,children:"400 Nodes (Optimal)"}),o.jsx("option",{value:800,children:"800 Nodes"}),o.jsx("option",{value:1e3,children:"1,000 Canonical"})]}),o.jsxs("button",{onClick:()=>C(!D),className:"btn-secondary text-xs px-2.5 py-1 flex items-center gap-1.5",children:[o.jsx(W0,{className:"w-3.5 h-3.5 text-slate-400"}),D?"3D Universe":"2D Table Mode"]})]})]}),o.jsxs("div",{className:"flex flex-col lg:flex-row gap-5 items-stretch w-full",children:[o.jsxs("div",{className:"flex-1 min-w-0 relative glass-panel overflow-hidden flex flex-col h-[650px] lg:h-[calc(100vh-230px)] min-h-[580px] max-h-[880px]",children:[o.jsxs("div",{className:"absolute top-3 left-3 right-3 z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pointer-events-none",children:[o.jsxs("div",{className:"relative pointer-events-auto w-full sm:w-72",children:[o.jsxs("div",{className:"flex items-center bg-[#07080C]/90 backdrop-blur-md border border-white/10 rounded-xl px-3 py-1.5 shadow-xl",children:[o.jsx(rx,{className:"w-3.5 h-3.5 text-slate-400 mr-2 shrink-0"}),o.jsx("input",{type:"text",placeholder:"Search package (e.g. hoek, chalk)...",value:_,onChange:R,className:"bg-transparent border-none text-xs text-white placeholder-slate-500 focus:outline-none w-full font-mono"}),_&&o.jsx("button",{onClick:()=>v(""),className:"text-slate-500 hover:text-slate-300",children:o.jsx(ax,{className:"w-3 h-3"})})]}),M.length>0&&o.jsx("div",{className:"absolute top-full left-0 right-0 mt-1.5 bg-[#0B0D14] border border-white/10 rounded-xl max-h-52 overflow-y-auto shadow-2xl z-30",children:M.map(L=>o.jsxs("div",{onClick:()=>N(L),className:"px-3 py-2 text-xs font-mono text-slate-300 hover:bg-[#D4FF32]/20 hover:text-[#D4FF32] cursor-pointer border-b border-white/5 flex items-center justify-between",children:[o.jsx("span",{children:L}),o.jsx(Ba,{className:"w-3 h-3 opacity-50"})]},L))})]}),o.jsxs("div",{className:"pointer-events-auto bg-[#07080C]/90 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl text-[10px] font-mono text-slate-300 flex items-center gap-3 shadow-xl",children:[o.jsxs("span",{className:"flex items-center gap-1.5",children:[o.jsx("span",{className:"w-2 h-2 rounded-full bg-[#FF1A75]"})," Verified Vuln (6)"]}),o.jsxs("span",{className:"flex items-center gap-1.5",children:[o.jsx("span",{className:"w-2 h-2 rounded-full bg-[#D4FF32]"})," Structural Hub (≥18)"]}),o.jsxs("span",{className:"flex items-center gap-1.5",children:[o.jsx("span",{className:"w-2 h-2 rounded-full bg-[#475569]"})," Standard Package"]})]})]}),w&&!D&&o.jsxs("div",{className:"absolute top-14 left-3 z-10 flex items-center gap-1.5 bg-[#07080C]/90 backdrop-blur-md border border-white/10 p-1 rounded-lg text-[10px] font-mono shadow-xl",children:[o.jsx("span",{className:"text-slate-400 px-1.5",children:"Highlight:"}),o.jsx("button",{onClick:()=>z("all"),className:`px-2 py-0.5 rounded transition-colors ${O==="all"?"bg-[#D4FF32]/20 text-[#D4FF32] font-bold":"text-slate-400 hover:text-white"}`,children:"All Neighbors"}),o.jsx("button",{onClick:()=>z("dependencies"),className:`px-2 py-0.5 rounded transition-colors ${O==="dependencies"?"bg-sky-500/20 text-sky-300 font-bold":"text-slate-400 hover:text-white"}`,children:"Dependencies (Out)"}),o.jsx("button",{onClick:()=>z("dependents"),className:`px-2 py-0.5 rounded transition-colors ${O==="dependents"?"bg-[#FF1A75]/20 text-[#FF4D94] font-bold":"text-slate-400 hover:text-white"}`,children:"Dependents (In)"})]}),Z&&o.jsxs("div",{className:"absolute bottom-12 left-4 z-20 pointer-events-none bg-[#090E1A]/95 backdrop-blur-md border border-cyan-500/40 p-2.5 rounded-xl text-xs font-mono shadow-2xl space-y-1 animate-fadeIn",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"font-bold text-white text-sm",children:Z.name}),Z.is_pos&&o.jsx("span",{className:"badge badge-threat text-[9px]",children:"VULNERABLE"})]}),o.jsxs("div",{className:"text-[11px] text-slate-400 flex items-center gap-3",children:[o.jsxs("span",{children:["In-Degree: ",o.jsx("strong",{className:"text-slate-200",children:Z.in_deg})]}),o.jsxs("span",{children:["PageRank: ",o.jsx("strong",{className:"text-cyan-400",children:Z.pr.toFixed(5)})]})]})]}),D?o.jsxs("div",{className:"flex-1 overflow-auto p-4",children:[o.jsx("div",{className:"text-xs font-mono text-slate-400 mb-2",children:"2D Tabular Subgraph View • Showing top nodes and metrics"}),o.jsxs("table",{className:"cyber-table",children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Package Name"}),o.jsx("th",{children:"Status"}),o.jsx("th",{children:"In-Degree"}),o.jsx("th",{children:"Out-Degree"}),o.jsx("th",{children:"PageRank"}),o.jsx("th",{children:"Transitive Reach"}),o.jsx("th",{children:"Action"})]})}),o.jsx("tbody",{children:r==null?void 0:r.nodes.slice(0,50).map(L=>o.jsxs("tr",{className:L.id===w?"bg-cyan-500/10":"",children:[o.jsx("td",{className:"font-mono font-medium text-white",children:L.name}),o.jsx("td",{children:o.jsx("span",{className:`badge ${L.is_positive?"badge-threat":"badge-neutral"}`,children:L.status})}),o.jsx("td",{className:"font-mono text-slate-300",children:L.in_degree}),o.jsx("td",{className:"font-mono text-slate-300",children:L.out_degree}),o.jsx("td",{className:"font-mono text-slate-400",children:L.pagerank.toFixed(5)}),o.jsx("td",{className:"font-mono text-slate-300",children:L.downstream_reach}),o.jsx("td",{children:o.jsx("button",{onClick:()=>N(L.id),className:"text-[11px] font-mono text-cyan-400 hover:underline",children:"Inspect →"})})]},L.id))})]})]}):o.jsx("div",{ref:n,className:"flex-1 w-full h-full cursor-grab active:cursor-grabbing"}),o.jsxs("div",{className:"bg-[#080D18] border-t border-white/5 px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-400 font-mono",children:[o.jsxs("span",{children:["Orientation: ",o.jsx("strong",{className:"text-cyan-400",children:"A -> B"})," denotes: Package A declares dependency on Package B."]}),o.jsxs("div",{className:"flex items-center gap-3",children:[o.jsx("span",{className:"text-[10px] text-slate-500",children:"Drag to rotate • Wheel to zoom • Click node to inspect"}),w&&o.jsxs("button",{onClick:()=>{S(null),z("all")},className:"text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 font-semibold",children:[o.jsx(ix,{className:"w-3 h-3"})," Clear Selection"]})]})]})]}),o.jsxs("div",{className:"w-full lg:w-80 xl:w-96 2xl:w-[420px] shrink-0 glass-panel p-4 flex flex-col h-[650px] lg:h-[calc(100vh-230px)] min-h-[580px] max-h-[880px] overflow-y-auto space-y-4",children:[o.jsxs("div",{className:"border-b border-white/10 pb-2.5 flex items-center justify-between",children:[o.jsxs("h3",{className:"text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-1.5",children:[o.jsx(z0,{className:"w-3.5 h-3.5 text-cyan-400"}),"Node Intelligence"]}),w&&o.jsx("span",{className:"text-[10px] font-mono text-cyan-400 font-semibold uppercase",children:"Active Node"})]}),m?o.jsxs("div",{className:"space-y-4 text-xs",children:[o.jsxs("div",{className:"p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2",children:[o.jsxs("div",{className:"flex items-start justify-between gap-2",children:[o.jsx("span",{className:"font-bold text-white text-base font-mono break-all",children:m.package_name}),o.jsx("span",{className:`badge shrink-0 ${m.status==="MATCHED_VULNERABILITY"?"badge-threat":"badge-neutral"}`,children:m.status})]}),o.jsxs("div",{className:"text-[11px] font-mono text-slate-400 flex items-center gap-2",children:[o.jsxs("span",{children:["v",m.version]}),m.is_scoped&&o.jsx("span",{className:"text-violet-400",children:"[Scoped]"})]})]}),m.advisories.length>0&&o.jsxs("div",{className:"p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-2",children:[o.jsxs("div",{className:"flex items-center gap-1.5 text-rose-300 font-mono font-bold text-[11px]",children:[o.jsx(Gs,{className:"w-3.5 h-3.5 text-rose-400"}),"MATCHED OSV ADVISORY"]}),m.advisories.map(L=>o.jsxs("div",{className:"text-[11px] space-y-1",children:[o.jsx("div",{className:"font-mono font-bold text-rose-200",children:L.advisory_id}),o.jsx("div",{className:"text-slate-200 leading-tight",children:L.summary}),o.jsxs("div",{className:"text-[10px] text-slate-400 font-mono",children:["Aliases: ",L.aliases||"None"]})]},L.advisory_id))]}),o.jsxs("div",{className:"space-y-2",children:[o.jsx("div",{className:"text-[11px] font-mono font-semibold text-cyan-400 uppercase tracking-wide",children:"Topological Centrality"}),o.jsxs("div",{className:"grid grid-cols-2 gap-2 text-[11px] font-mono",children:[o.jsxs("div",{className:"p-2.5 rounded-lg bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[10px]",children:"In-Degree (N_in)"}),o.jsx("div",{className:"text-white text-sm font-bold mt-0.5",children:m.metrics.in_degree_runtime}),o.jsx("div",{className:"text-[9px] text-slate-500",children:"Direct dependents"})]}),o.jsxs("div",{className:"p-2.5 rounded-lg bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[10px]",children:"Out-Degree (N_out)"}),o.jsx("div",{className:"text-white text-sm font-bold mt-0.5",children:m.metrics.out_degree_runtime}),o.jsx("div",{className:"text-[9px] text-slate-500",children:"Declared deps"})]}),o.jsxs("div",{className:"p-2.5 rounded-lg bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[10px]",children:"PageRank"}),o.jsx("div",{className:"text-cyan-400 text-sm font-bold mt-0.5",children:m.metrics.pagerank_runtime.toFixed(5)})]}),o.jsxs("div",{className:"p-2.5 rounded-lg bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[10px]",children:"Downstream Reach"}),o.jsx("div",{className:"text-violet-400 text-sm font-bold mt-0.5",children:m.metrics.downstream_reach_count})]})]})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsx("div",{className:"text-[11px] font-mono font-semibold text-violet-400 uppercase tracking-wide",children:"Model Prioritization Scores"}),o.jsxs("div",{className:"space-y-1 font-mono text-[11px] bg-white/[0.01] p-2.5 rounded-lg border border-white/5",children:[o.jsxs("div",{className:"flex justify-between py-1 border-b border-white/5",children:[o.jsx("span",{className:"text-slate-400",children:"M1 (Vuln Severity):"}),o.jsxs("span",{className:"text-white font-bold",children:[m.scores.m1_score.toFixed(3)," (Rank #",m.scores.m1_rank,")"]})]}),o.jsxs("div",{className:"flex justify-between py-1 border-b border-white/5",children:[o.jsx("span",{className:"text-slate-400",children:"M5 (Graph Composite):"}),o.jsxs("span",{className:"text-white font-bold",children:[m.scores.m5_score.toFixed(3)," (Rank #",m.scores.m5_rank,")"]})]}),o.jsxs("div",{className:"flex justify-between py-1 border-b border-white/5",children:[o.jsx("span",{className:"text-slate-400",children:"M6 (Gated Multiplier):"}),o.jsxs("span",{className:"text-white font-bold",children:[m.scores.m6_score.toFixed(3)," (Rank #",m.scores.m6_rank,")"]})]}),o.jsxs("div",{className:"flex justify-between py-1",children:[o.jsx("span",{className:"text-slate-400",children:"M7 (Additive Hybrid):"}),o.jsxs("span",{className:"text-cyan-400 font-bold",children:[m.scores.m7_score.toFixed(3)," (Rank #",m.scores.m7_rank,")"]})]})]})]}),o.jsxs("div",{className:"space-y-1.5 pt-2 border-t border-white/5",children:[o.jsxs("div",{className:"text-[11px] font-mono text-cyan-400 font-semibold flex items-center justify-between",children:[o.jsxs("span",{children:["Declared Dependencies (",m.dependencies_count,"):"]}),o.jsx("span",{className:"text-[10px] text-slate-500",children:"Out-Edges"})]}),o.jsxs("div",{className:"max-h-24 overflow-y-auto space-y-1",children:[m.dependencies.slice(0,15).map(L=>o.jsx("div",{onClick:()=>N(L),className:"px-2 py-1 rounded bg-white/[0.02] hover:bg-cyan-500/10 text-slate-300 hover:text-cyan-300 font-mono text-[10px] cursor-pointer flex items-center justify-between",children:o.jsxs("span",{children:["→ ",L]})},L)),m.dependencies.length===0&&o.jsx("div",{className:"text-[10px] text-slate-500 italic",children:"No dependencies declared in runtime view."})]})]}),o.jsxs("div",{className:"space-y-1.5 pt-2 border-t border-white/5",children:[o.jsxs("div",{className:"text-[11px] font-mono text-violet-400 font-semibold flex items-center justify-between",children:[o.jsxs("span",{children:["Direct Dependents (",m.dependents_count,"):"]}),o.jsx("span",{className:"text-[10px] text-slate-500",children:"In-Edges"})]}),o.jsxs("div",{className:"max-h-24 overflow-y-auto space-y-1",children:[m.dependents.slice(0,15).map(L=>o.jsx("div",{onClick:()=>N(L),className:"px-2 py-1 rounded bg-white/[0.02] hover:bg-violet-500/10 text-slate-300 hover:text-violet-300 font-mono text-[10px] cursor-pointer flex items-center justify-between",children:o.jsxs("span",{children:["← ",L]})},L)),m.dependents.length===0&&o.jsx("div",{className:"text-[10px] text-slate-500 italic",children:"No direct dependents in runtime view."})]})]})]}):o.jsxs("div",{className:"flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-500",children:[o.jsx(Ll,{className:"w-10 h-10 text-slate-600 mb-3"}),o.jsx("p",{className:"text-xs font-mono",children:"No package selected."}),o.jsx("p",{className:"text-[11px] text-slate-600 mt-1",children:"Click any sphere in the 3D scene or search a package to view complete supply chain intelligence."})]})]})]})]})},aE=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=De.useState([]),[l,u]=De.useState([]),[d,h]=De.useState(!0),[p,g]=De.useState("ALL"),[y,_]=De.useState(""),[v,M]=De.useState(1),[b,w]=De.useState(1),[S,m]=De.useState(0),[I,D]=De.useState(.5),[C,Z]=De.useState(null),[B,O]=De.useState("request"),[z,R]=De.useState("2.88.2"),[N,L]=De.useState(!1),[ae,ee]=De.useState(null),[de,he]=De.useState(null);De.useEffect(()=>{wn.getPositiveCases().then(U=>{r(U.positive_packages),U.positive_packages.length>0&&Z(U.positive_packages[0])})},[]),De.useEffect(()=>{h(!0);const U=p==="ALL"?void 0:p;wn.getVulnerabilities(v,25,U,y||void 0).then(ue=>{u(ue.items),w(ue.total_pages),m(ue.total),h(!1)}).catch(()=>h(!1))},[v,p,y]);const H=()=>{if(l.length===0)return;const U=["Package Name","Version","Status","Matched Advisories","In-Degree","Out-Degree","PageRank","Downstream Reach"],ue=l.map(K=>[K.package_name,K.version,K.status,K.matched_advisories_count,K.in_degree_runtime,K.out_degree_runtime,K.pagerank_runtime.toFixed(5),K.downstream_reach]),le=[U.join(","),...ue.map(K=>K.join(","))].join(`
`),k=new Blob([le],{type:"text/csv;charset=utf-8;"}),re=URL.createObjectURL(k),Ce=document.createElement("a");Ce.href=re,Ce.setAttribute("download",`sentinelgraph_vulnerabilities_page_${v}.csv`),document.body.appendChild(Ce),Ce.click(),document.body.removeChild(Ce)},fe=async()=>{if(!(!B.trim()||!z.trim())){L(!0),he(null);try{const U=await wn.liveLookup({package_name:B.trim(),version:z.trim(),ecosystem:"npm"});ee(U)}catch(U){he(U.message||"Failed to query Google OSV API.")}finally{L(!1)}}};return o.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4",children:[o.jsxs("div",{children:[o.jsxs("h2",{className:"text-xl font-bold tracking-tight text-white flex items-center gap-2",children:[o.jsx(Gs,{className:"w-5 h-5 text-rose-400"}),"Vulnerability Intelligence & Advisory Auditing"]}),o.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Exact-version Google OSV advisory matching, multi-model exposure rankings (M1–M8), and live external queries"})]}),o.jsx("div",{className:"flex items-center gap-2",children:o.jsxs("button",{onClick:H,className:"btn-secondary text-xs flex items-center gap-1.5",children:[o.jsx(j0,{className:"w-3.5 h-3.5"}),"Export Page CSV"]})})]}),o.jsx(Ga,{message:"Absence of Evidence != Evidence of Absence: In the 1,000 canonical package baseline (dist-tags.latest), exactly 6 package versions matched active OSV advisories. The remaining 994 packages (NO_KNOWN_MATCH) must NOT be interpreted as proven vulnerability-free.",variant:"warning"}),o.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-indigo-500",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx(nx,{className:"w-4 h-4 text-indigo-400"}),o.jsx("h3",{className:"text-sm font-semibold text-white",children:"External Live OSV Advisory Query"})]}),o.jsx("span",{className:"text-xs font-mono text-slate-400",children:"Target: https://api.osv.dev/v1/query (Bounded 6.0s)"})]}),o.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[o.jsxs("div",{children:[o.jsx("label",{className:"block text-xs font-medium text-slate-300 mb-1",children:"Package Name"}),o.jsx("input",{type:"text",value:B,onChange:U=>O(U.target.value),placeholder:"e.g. request, urllib, lodash",className:"w-full bg-[#0B0F17] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-indigo-500"})]}),o.jsxs("div",{children:[o.jsx("label",{className:"block text-xs font-medium text-slate-300 mb-1",children:"Exact Version"}),o.jsx("input",{type:"text",value:z,onChange:U=>R(U.target.value),placeholder:"e.g. 2.88.2, 2.38.0",className:"w-full bg-[#0B0F17] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-indigo-500"})]}),o.jsx("div",{className:"flex items-end",children:o.jsx("button",{onClick:fe,disabled:N,className:"w-full btn-primary text-xs py-2",children:N?o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"}),"Querying OSV..."]}):o.jsxs(o.Fragment,{children:[o.jsx(Yd,{className:"w-3.5 h-3.5 fill-current"}),"Query Live OSV"]})})})]}),de&&o.jsxs("div",{className:"p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2",children:[o.jsx(Ws,{className:"w-4 h-4 shrink-0"}),o.jsx("span",{children:de})]}),ae&&o.jsxs("div",{className:"p-4 rounded-lg bg-[#0B0F17] border border-white/10 space-y-3 animate-fadeIn",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2.5",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:`badge ${ae.status==="MATCHED_VULNERABILITY"?"badge-threat":ae.status==="NO_KNOWN_MATCH"?"badge-safe":"badge-warning"}`,children:ae.status}),o.jsxs("span",{className:"text-xs font-mono font-bold text-white",children:[ae.package_name,"@",ae.version]})]}),o.jsxs("div",{className:"text-xs font-mono text-slate-400 flex items-center gap-1",children:[o.jsx(U0,{className:"w-3.5 h-3.5 text-slate-500"}),"Query Time: ",ae.query_timestamp?new Date(ae.query_timestamp).toLocaleTimeString():"Now"]})]}),ae.advisories.length>0?o.jsx("div",{className:"space-y-2",children:ae.advisories.map(U=>o.jsxs("div",{className:"p-3 rounded bg-rose-500/[0.05] border border-rose-500/20 text-xs space-y-1",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("span",{className:"font-mono font-bold text-rose-400",children:U.advisory_id}),o.jsx("span",{className:"badge badge-threat text-[9px]",children:U.severity})]}),o.jsx("p",{className:"text-slate-200 leading-relaxed",children:U.summary}),U.cve_aliases.length>0&&o.jsxs("div",{className:"text-[11px] font-mono text-slate-400 pt-1",children:["CVE Aliases: ",o.jsx("span",{className:"text-slate-300",children:U.cve_aliases.join(", ")})]})]},U.advisory_id))}):o.jsx("p",{className:"text-xs text-slate-400",children:ae.message||"Zero matching vulnerability advisories returned by Google OSV for this exact package version."}),o.jsx("p",{className:"text-[11px] text-slate-500 italic pt-1",children:ae.integrity_note})]})]}),o.jsxs("div",{className:"glass-panel p-5 border-l-4 border-l-rose-500 space-y-4",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3",children:[o.jsxs("div",{children:[o.jsxs("h3",{className:"text-sm font-bold text-white flex items-center gap-2",children:[o.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"}),"Verified Positive Matches Spotlight (6 Packages)"]}),o.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Exact semantic version matches confirmed against active Google OSV feeds in the canonical 1,000 baseline"})]}),o.jsx("span",{className:"badge badge-threat",children:"6 of 1,000 Assessed"})]}),o.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-6 gap-2",children:n.map(U=>{const ue=(C==null?void 0:C.package_name)===U.package_name;return o.jsxs("button",{onClick:()=>Z(U),className:`p-2.5 rounded-lg text-left transition-all border ${ue?"bg-rose-500/20 border-rose-500 text-white shadow-sm ring-1 ring-rose-500/40":"bg-[#0B0F17] border-white/10 hover:border-white/20 text-slate-400 hover:text-slate-200"}`,children:[o.jsx("div",{className:"font-mono font-bold text-xs truncate",children:U.package_name}),o.jsxs("div",{className:"text-[11px] font-mono text-slate-400 mt-1",children:["v",U.canonical_version]}),o.jsx("div",{className:"text-[10px] text-rose-400 mt-1 uppercase font-semibold",children:U.severity})]},U.package_name)})}),C&&o.jsxs("div",{className:"p-4 rounded-xl bg-[#0B0F17] border border-white/10 space-y-3",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2.5",children:[o.jsxs("div",{children:[o.jsx("span",{className:"font-mono text-base font-bold text-white",children:C.package_name}),o.jsxs("span",{className:"text-xs font-mono text-slate-400 ml-2",children:["v",C.canonical_version]})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"badge badge-threat",children:C.advisory_id}),o.jsx("button",{onClick:()=>{s(C.package_name),e("graph3d")},className:"btn-primary text-xs py-1",children:"Locate in 3D Universe →"})]})]}),o.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:C.advisory_summary||"Active vulnerability advisory recorded in OSV feeds."}),o.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono pt-1",children:[o.jsxs("div",{className:"p-2.5 rounded bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-500 text-[11px]",children:"CVE Alias"}),o.jsx("div",{className:"text-rose-400 font-bold mt-0.5",children:C.aliases||"CVE Pending"})]}),o.jsxs("div",{className:"p-2.5 rounded bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-500 text-[11px]",children:"CVSS Severity"}),o.jsx("div",{className:"text-white font-bold mt-0.5",children:C.severity})]}),o.jsxs("div",{className:"p-2.5 rounded bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-500 text-[11px]",children:"M1 Rank (Pure CVE)"}),o.jsxs("div",{className:"text-white font-bold mt-0.5",children:["#",C.m1_rank.toFixed(0)]})]}),o.jsxs("div",{className:"p-2.5 rounded bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-500 text-[11px]",children:"M7 Rank (Hybrid)"}),o.jsxs("div",{className:"text-indigo-400 font-bold mt-0.5",children:["#",C.m7_rank.toFixed(0)]})]})]}),C.trajectory_narrative&&o.jsxs("p",{className:"text-xs text-slate-400 italic bg-[#0F172A] p-2.5 rounded border border-white/5",children:[o.jsx("strong",{children:"Ranking Trajectory:"})," ",C.trajectory_narrative]})]})]}),o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3",children:[o.jsxs("div",{children:[o.jsxs("h3",{className:"text-sm font-semibold text-white flex items-center gap-2",children:[o.jsx(H0,{className:"w-4 h-4 text-indigo-400"}),"Dynamic Risk Prioritization Weight (Model M7)"]}),o.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Balance CVE severity (M1) against topological graph exposure (M5) via parameter α ∈ [0.0, 1.0]"})]}),o.jsxs("div",{className:"font-mono text-xs px-3 py-1 rounded bg-indigo-500/10 border border-indigo-500/30 text-indigo-300",children:["Current α = ",I.toFixed(2)]})]}),o.jsxs("div",{className:"space-y-2",children:[o.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:I,onChange:U=>D(parseFloat(U.target.value)),className:"w-full accent-indigo-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"}),o.jsxs("div",{className:"flex justify-between text-[11px] text-slate-500 font-mono",children:[o.jsx("span",{children:"α = 0.0 (Pure Graph Exposure: M5)"}),o.jsx("span",{children:"α = 0.5 (Balanced Hybrid)"}),o.jsx("span",{children:"α = 1.0 (Pure Vulnerability Severity: M1)"})]})]})]}),o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3",children:[o.jsx("div",{className:"flex items-center gap-1.5 overflow-x-auto pb-1 text-xs",children:["ALL","MATCHED_VULNERABILITY","NO_KNOWN_MATCH","QUERY_FAILED"].map(U=>o.jsx("button",{onClick:()=>{g(U),M(1)},className:`px-3 py-1.5 rounded-md font-medium transition-all ${p===U?"bg-indigo-600 text-white":"bg-[#0B0F17] text-slate-400 hover:text-white border border-white/10"}`,children:U},U))}),o.jsxs("div",{className:"relative min-w-[220px]",children:[o.jsx(rx,{className:"w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5"}),o.jsx("input",{type:"text",placeholder:"Search package name...",value:y,onChange:U=>{_(U.target.value),M(1)},className:"w-full bg-[#0B0F17] border border-white/10 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 font-mono"})]})]}),o.jsx("div",{className:"overflow-x-auto",children:o.jsxs("table",{className:"cyber-table",children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Package Name"}),o.jsx("th",{children:"Version"}),o.jsx("th",{children:"Status"}),o.jsx("th",{children:"Advisories"}),o.jsx("th",{children:"In-Degree"}),o.jsx("th",{children:"PageRank"}),o.jsx("th",{children:"Reach"}),o.jsx("th",{children:"Action"})]})}),o.jsxs("tbody",{children:[l.map(U=>o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-medium text-white",children:U.package_name}),o.jsxs("td",{className:"font-mono text-slate-400 text-xs",children:["v",U.version]}),o.jsx("td",{children:o.jsx("span",{className:`badge ${U.status==="MATCHED_VULNERABILITY"?"badge-threat":U.status==="QUERY_FAILED"?"badge-warning":"badge-neutral"}`,children:U.status})}),o.jsx("td",{children:U.matched_advisories_count>0?o.jsxs("span",{className:"text-xs font-mono text-rose-400 font-bold",children:[U.matched_advisories_count," advisory"]}):o.jsx("span",{className:"text-xs font-mono text-slate-500",children:"—"})}),o.jsx("td",{className:"font-mono text-slate-300",children:U.in_degree_runtime}),o.jsx("td",{className:"font-mono text-slate-400",children:U.pagerank_runtime.toFixed(5)}),o.jsx("td",{className:"font-mono text-slate-300",children:U.downstream_reach}),o.jsx("td",{children:o.jsx("button",{onClick:()=>{s(U.package_name),e("graph3d")},className:"text-xs font-mono text-indigo-400 hover:underline font-semibold",children:"Inspect →"})})]},U.package_name)),l.length===0&&!d&&o.jsx("tr",{children:o.jsx("td",{colSpan:8,className:"text-center py-8 text-slate-500 font-mono text-xs",children:"No packages found matching query filters."})})]})]})}),o.jsxs("div",{className:"flex items-center justify-between text-xs font-mono text-slate-400 pt-3 border-t border-white/5",children:[o.jsxs("div",{children:["Showing ",(v-1)*25+1," to ",Math.min(v*25,S)," of ",S," records"]}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("button",{disabled:v<=1,onClick:()=>M(v-1),className:"p-1.5 rounded-lg border border-white/10 hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed",children:o.jsx(L0,{className:"w-4 h-4"})}),o.jsxs("span",{className:"px-2 font-bold text-white",children:["Page ",v," of ",b]}),o.jsx("button",{disabled:v>=b,onClick:()=>M(v+1),className:"p-1.5 rounded-lg border border-white/10 hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed",children:o.jsx(Os,{className:"w-4 h-4"})})]})]})]})]})},oE=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=De.useState("interactive"),[l,u]=De.useState("runtime_induced"),[d,h]=De.useState("REMOVE_NODE"),[p,g]=De.useState("request"),[y,_]=De.useState("ammo"),[v,M]=De.useState("hoek"),[b,w]=De.useState(!1),[S,m]=De.useState(null),[I,D]=De.useState(null),[C,Z]=De.useState([]),[B,O]=De.useState("SCEN_NODE_HOEK"),[z,R]=De.useState(null),[N,L]=De.useState(!1),ae=["request","urllib","debug","hoek","hapi","lodash","chalk"],ee=[{src:"ammo",tgt:"hoek"},{src:"hapi",tgt:"ammo"},{src:"coveralls",tgt:"request"}];De.useEffect(()=>{wn.getSimulations().then(H=>{Z(H.scenarios)}).catch(H=>console.error("Baseline scenarios load error:",H))},[]),De.useEffect(()=>{n==="baseline"&&B&&(L(!0),wn.getSimulationDetail(B).then(H=>{R(H),L(!1)}).catch(H=>{console.error("Baseline detail error:",H),L(!1)}))},[B,n]);const de=async()=>{w(!0),D(null);try{const H={graph_view:l,action_type:d};if(d==="REMOVE_NODE"){if(!p.trim())throw new Error("Please specify a target package to remove.");H.target_node=p.trim()}else{if(!y.trim()||!v.trim())throw new Error("Please specify both source and target packages for the edge.");H.source_package=y.trim(),H.target_package=v.trim()}const fe=await wn.runInteractiveSimulation(H);m(fe)}catch(H){D(H.message||"Simulation execution failed.")}finally{w(!1)}},he=()=>{m(null),D(null)};return o.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4",children:[o.jsxs("div",{children:[o.jsxs("h2",{className:"text-xl font-bold tracking-tight text-white flex items-center gap-2",children:[o.jsx(q0,{className:"w-5 h-5 text-indigo-400"}),"What-If Graph Simulation Engine"]}),o.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Evaluate topological resilience, cascading reach reduction, and dependency blast radius on dynamic in-memory graph models"})]}),o.jsxs("div",{className:"flex items-center p-1 rounded-lg bg-[#0F172A] border border-white/10 text-xs",children:[o.jsx("button",{onClick:()=>r("interactive"),className:`px-3 py-1.5 rounded-md font-medium transition-all ${n==="interactive"?"bg-indigo-600 text-white shadow-sm":"text-slate-400 hover:text-white"}`,children:"Live Simulation Runner"}),o.jsx("button",{onClick:()=>r("baseline"),className:`px-3 py-1.5 rounded-md font-medium transition-all ${n==="baseline"?"bg-indigo-600 text-white shadow-sm":"text-slate-400 hover:text-white"}`,children:"Precomputed Benchmark Scenarios (15)"})]})]}),o.jsx(Ga,{message:"Hypothetical Graph State Modeling: Simulated package node and edge removals represent in-memory structural state transitions over the canonical dependency topology. They do not alter production packages or generate verified pull requests.",variant:"warning"}),n==="interactive"&&o.jsxs("div",{className:"space-y-6",children:[o.jsxs("div",{className:"glass-panel p-5 space-y-5 border-l-4 border-l-indigo-500",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx(G0,{className:"w-4 h-4 text-indigo-400"}),o.jsx("h3",{className:"text-sm font-semibold text-white",children:"Configure Simulation Parameters"})]}),o.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Engine: NetworkX In-Memory Clone"})]}),o.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[o.jsxs("div",{children:[o.jsx("label",{className:"block text-xs font-medium text-slate-300 mb-1.5",children:"Graph Scope"}),o.jsxs("select",{value:l,onChange:H=>u(H.target.value),className:"w-full bg-[#0B0F17] border border-white/10 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500",children:[o.jsx("option",{value:"runtime_induced",children:"Runtime Induced Graph (1,000 pkgs, 2,223 edges)"}),o.jsx("option",{value:"all",children:"All Declarations Graph (4,488 nodes incl. external, 14,328 edges)"})]}),o.jsx("p",{className:"text-[11px] text-slate-500 mt-1",children:"Select graph boundary to model."})]}),o.jsxs("div",{children:[o.jsx("label",{className:"block text-xs font-medium text-slate-300 mb-1.5",children:"Intervention Type"}),o.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[o.jsx("button",{type:"button",onClick:()=>h("REMOVE_NODE"),className:`px-3 py-2 rounded-lg text-xs font-medium border text-center transition-all ${d==="REMOVE_NODE"?"bg-indigo-600/20 border-indigo-500 text-indigo-300":"bg-[#0B0F17] border-white/10 text-slate-400 hover:text-white"}`,children:"Remove Package Node"}),o.jsx("button",{type:"button",onClick:()=>h("REMOVE_EDGE"),className:`px-3 py-2 rounded-lg text-xs font-medium border text-center transition-all ${d==="REMOVE_EDGE"?"bg-indigo-600/20 border-indigo-500 text-indigo-300":"bg-[#0B0F17] border-white/10 text-slate-400 hover:text-white"}`,children:"Sever Dependency Edge"})]}),o.jsx("p",{className:"text-[11px] text-slate-500 mt-1",children:"Simulate component removal vs dependency refactor."})]}),o.jsx("div",{children:d==="REMOVE_NODE"?o.jsxs(o.Fragment,{children:[o.jsx("label",{className:"block text-xs font-medium text-slate-300 mb-1.5",children:"Target Package"}),o.jsx("input",{type:"text",value:p,onChange:H=>g(H.target.value),placeholder:"e.g. request, urllib, debug",className:"w-full bg-[#0B0F17] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"}),o.jsxs("div",{className:"flex items-center gap-1.5 mt-1.5 overflow-x-auto pb-0.5",children:[o.jsx("span",{className:"text-[10px] text-slate-500",children:"Presets:"}),ae.map(H=>o.jsx("button",{type:"button",onClick:()=>g(H),className:"px-1.5 py-0.5 rounded bg-white/[0.04] text-[10px] font-mono text-slate-300 hover:text-white hover:bg-white/[0.08]",children:H},H))]})]}):o.jsxs(o.Fragment,{children:[o.jsx("label",{className:"block text-xs font-medium text-slate-300 mb-1.5",children:"Directed Edge (Caller ──► Dependency)"}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("input",{type:"text",value:y,onChange:H=>_(H.target.value),placeholder:"Caller",className:"w-1/2 bg-[#0B0F17] border border-white/10 rounded-lg px-2.5 py-2 text-xs font-mono text-white focus:outline-none focus:border-indigo-500"}),o.jsx("span",{className:"text-slate-500 text-xs",children:"──►"}),o.jsx("input",{type:"text",value:v,onChange:H=>M(H.target.value),placeholder:"Target",className:"w-1/2 bg-[#0B0F17] border border-white/10 rounded-lg px-2.5 py-2 text-xs font-mono text-white focus:outline-none focus:border-indigo-500"})]}),o.jsxs("div",{className:"flex items-center gap-1.5 mt-1.5 overflow-x-auto pb-0.5",children:[o.jsx("span",{className:"text-[10px] text-slate-500",children:"Presets:"}),ee.map((H,fe)=>o.jsxs("button",{type:"button",onClick:()=>{_(H.src),M(H.tgt)},className:"px-1.5 py-0.5 rounded bg-white/[0.04] text-[10px] font-mono text-slate-300 hover:text-white",children:[H.src,"→",H.tgt]},fe))]})]})})]}),o.jsxs("div",{className:"flex items-center justify-between pt-2 border-t border-white/5",children:[o.jsx("span",{className:"text-xs text-slate-400",children:"Click to compute exact NetworkX topological deltas and affected downstream packages."}),o.jsxs("div",{className:"flex items-center gap-2",children:[S&&o.jsxs("button",{onClick:he,className:"btn-secondary text-xs",children:[o.jsx(ix,{className:"w-3.5 h-3.5"}),"Reset"]}),o.jsx("button",{onClick:de,disabled:b,className:"btn-primary text-xs",children:b?o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"}),"Computing Graph Deltas..."]}):o.jsxs(o.Fragment,{children:[o.jsx(Yd,{className:"w-3.5 h-3.5 fill-current"}),"Run Simulation"]})})]})]}),I&&o.jsxs("div",{className:"p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2",children:[o.jsx(Ws,{className:"w-4 h-4 shrink-0"}),o.jsx("span",{children:I})]})]}),S&&o.jsxs("div",{className:"space-y-5 animate-fadeIn",children:[o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[o.jsx("span",{className:"badge badge-primary",children:S.action_type}),o.jsx("span",{className:"badge badge-neutral",children:S.graph_view})]}),o.jsxs("h3",{className:"text-base font-bold text-white font-mono flex items-center gap-2",children:["Simulated Target: ",o.jsx("span",{className:"text-indigo-400",children:S.target})]})]}),o.jsxs("div",{className:"text-right",children:[o.jsxs("span",{className:"text-xs font-mono text-emerald-400 flex items-center gap-1",children:[o.jsx(ex,{className:"w-4 h-4"})," Simulation Converged"]}),o.jsx("span",{className:"text-[11px] text-slate-400 font-mono",children:"In-Memory Execution"})]})]}),o.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3",children:[o.jsxs("div",{className:"p-3.5 rounded-lg bg-[#0B0F17] border border-white/5",children:[o.jsx("div",{className:"text-[11px] text-slate-400",children:"Total Nodes"}),o.jsx("div",{className:"text-xl font-bold text-white font-mono mt-1",children:S.metrics.post_nodes}),o.jsxs("div",{className:`text-xs font-mono mt-1 ${S.metrics.delta_nodes<0?"text-rose-400":"text-slate-400"}`,children:[S.metrics.delta_nodes," node delta"]})]}),o.jsxs("div",{className:"p-3.5 rounded-lg bg-[#0B0F17] border border-white/5",children:[o.jsx("div",{className:"text-[11px] text-slate-400",children:"Total Edges"}),o.jsx("div",{className:"text-xl font-bold text-white font-mono mt-1",children:S.metrics.post_edges}),o.jsxs("div",{className:`text-xs font-mono mt-1 ${S.metrics.delta_edges<0?"text-rose-400":"text-slate-400"}`,children:[S.metrics.delta_edges," edge delta"]})]}),o.jsxs("div",{className:"p-3.5 rounded-lg bg-[#0B0F17] border border-white/5",children:[o.jsx("div",{className:"text-[11px] text-slate-400",children:"Giant Component (WCC)"}),o.jsx("div",{className:"text-xl font-bold text-white font-mono mt-1",children:S.metrics.post_largest_wcc_size}),o.jsxs("div",{className:`text-xs font-mono mt-1 ${S.metrics.delta_largest_wcc_size<0?"text-amber-400":"text-slate-400"}`,children:[S.metrics.delta_largest_wcc_size," pkgs shift"]})]}),o.jsxs("div",{className:"p-3.5 rounded-lg bg-[#0B0F17] border border-white/5",children:[o.jsx("div",{className:"text-[11px] text-slate-400",children:"Affected Packages"}),o.jsx("div",{className:"text-xl font-bold text-indigo-400 font-mono mt-1",children:S.metrics.affected_nodes_count}),o.jsx("div",{className:"text-xs text-slate-400 mt-1",children:"Direct & transitive callers"})]})]})]}),o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[o.jsxs("h4",{className:"text-sm font-semibold text-white flex items-center gap-2",children:[o.jsx(Hs,{className:"w-4 h-4 text-indigo-400"}),"Top Affected Downstream Packages (",S.affected_nodes.length,")"]}),o.jsx("span",{className:"text-xs text-slate-400",children:"Packages whose dependency chains were directly or transitively severed"})]}),o.jsx("div",{className:"overflow-x-auto",children:o.jsxs("table",{className:"cyber-table",children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Package Name"}),o.jsx("th",{children:"Relationship"}),o.jsx("th",{children:"Pre In-Deg"}),o.jsx("th",{children:"Post In-Deg"}),o.jsx("th",{children:"Pre Out-Deg"}),o.jsx("th",{children:"Post Out-Deg"}),o.jsx("th",{children:"Inspect"})]})}),o.jsxs("tbody",{children:[S.affected_nodes.map(H=>o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-medium text-white",children:H.package_name}),o.jsx("td",{children:o.jsx("span",{className:`badge ${H.relationship.includes("DIRECT")?"badge-threat":"badge-neutral"}`,children:H.relationship})}),o.jsx("td",{className:"font-mono text-slate-300",children:H.pre_in_degree}),o.jsx("td",{className:"font-mono text-slate-300",children:H.post_in_degree}),o.jsx("td",{className:"font-mono text-slate-300",children:H.pre_out_degree}),o.jsx("td",{className:"font-mono text-indigo-400 font-semibold",children:H.post_out_degree}),o.jsx("td",{children:o.jsx("button",{onClick:()=>{s(H.package_name),e("graph3d")},className:"text-xs text-indigo-400 hover:underline flex items-center gap-1 font-mono",children:"View in 3D →"})})]},H.package_name)),S.affected_nodes.length===0&&o.jsx("tr",{children:o.jsx("td",{colSpan:7,className:"text-center py-6 text-slate-500 font-mono text-xs",children:"No downstream dependents were severed by this simulation."})})]})]})})]})]})]}),n==="baseline"&&o.jsxs("div",{className:"space-y-6",children:[o.jsxs("div",{className:"glass-panel p-4 space-y-3",children:[o.jsx("div",{className:"text-xs font-semibold text-slate-300 uppercase tracking-wide",children:"Select Precomputed Research Scenario"}),o.jsx("div",{className:"flex items-center gap-2 overflow-x-auto pb-1.5",children:C.map(H=>{const fe=H.scenario_id===B;return o.jsxs("button",{onClick:()=>O(H.scenario_id),className:`p-3 rounded-lg text-xs font-mono text-left whitespace-nowrap transition-all border shrink-0 ${fe?"bg-indigo-600/20 border-indigo-500 text-white shadow-sm ring-1 ring-indigo-500/40":"bg-[#0B0F17] border-white/10 hover:border-white/20 text-slate-400 hover:text-slate-200"}`,children:[o.jsxs("div",{className:"flex items-center justify-between gap-3",children:[o.jsx("span",{className:"font-semibold text-white",children:H.scenario_id}),o.jsx("span",{className:"badge badge-neutral text-[9px]",children:H.scenario_type})]}),o.jsxs("div",{className:"text-[11px] text-slate-400 mt-1",children:["Target: ",H.target_node||`${H.source_package}→${H.target_package}`," • ΔEdges: ",H.delta_edges]})]},H.scenario_id)})})]}),z&&o.jsxs("div",{className:"space-y-5 animate-fadeIn",children:[o.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-indigo-500",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[o.jsx("span",{className:"badge badge-primary",children:z.scenario_type}),o.jsx("span",{className:"badge badge-safe",children:z.execution_status})]}),o.jsx("h3",{className:"text-base font-bold text-white font-mono",children:z.scenario_id}),o.jsx("p",{className:"text-xs text-slate-300 mt-1",children:z.description})]}),o.jsxs("div",{className:"text-right",children:[o.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Affected Packages:"}),o.jsx("div",{className:"text-xl font-bold text-indigo-400 font-mono",children:z.metrics.affected_nodes_count})]})]}),o.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono",children:[o.jsxs("div",{className:"p-3 rounded-lg bg-[#0B0F17] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[11px]",children:"Nodes (Pre / Post)"}),o.jsxs("div",{className:"text-base font-bold text-white mt-1",children:[z.metrics.baseline_nodes," → ",z.metrics.post_nodes]}),o.jsxs("div",{className:"text-rose-400 text-[11px] mt-1",children:["Δ ",z.metrics.delta_nodes]})]}),o.jsxs("div",{className:"p-3 rounded-lg bg-[#0B0F17] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[11px]",children:"Edges (Pre / Post)"}),o.jsxs("div",{className:"text-base font-bold text-white mt-1",children:[z.metrics.baseline_edges," → ",z.metrics.post_edges]}),o.jsxs("div",{className:"text-rose-400 text-[11px] mt-1",children:["Δ ",z.metrics.delta_edges]})]}),o.jsxs("div",{className:"p-3 rounded-lg bg-[#0B0F17] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[11px]",children:"Giant Component Size"}),o.jsxs("div",{className:"text-base font-bold text-white mt-1",children:[z.metrics.baseline_largest_wcc_size," → ",z.metrics.post_largest_wcc_size]}),o.jsxs("div",{className:"text-amber-400 text-[11px] mt-1",children:["Δ ",z.metrics.delta_wcc_size]})]}),o.jsxs("div",{className:"p-3 rounded-lg bg-[#0B0F17] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[11px]",children:"Isolate Nodes Created"}),o.jsxs("div",{className:"text-base font-bold text-white mt-1",children:["+",z.metrics.delta_isolates," isolates"]}),o.jsx("div",{className:"text-slate-400 text-[11px] mt-1",children:"Orphaned packages"})]})]})]}),o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[o.jsxs("h4",{className:"text-sm font-semibold text-white flex items-center gap-2",children:[o.jsx(Hs,{className:"w-4 h-4 text-indigo-400"}),"Affected Nodes in Scenario (",z.affected_nodes.length,")"]}),o.jsx("span",{className:"text-xs text-slate-400",children:"Precomputed reachability shifts"})]}),o.jsx("div",{className:"overflow-x-auto",children:o.jsxs("table",{className:"cyber-table",children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Package Name"}),o.jsx("th",{children:"Change Type"}),o.jsx("th",{children:"Pre In-Deg"}),o.jsx("th",{children:"Post In-Deg"}),o.jsx("th",{children:"Δ In-Deg"}),o.jsx("th",{children:"Pre Reach"}),o.jsx("th",{children:"Post Reach"}),o.jsx("th",{children:"Inspect"})]})}),o.jsx("tbody",{children:z.affected_nodes.map(H=>o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-medium text-white",children:H.package_name}),o.jsx("td",{children:o.jsx("span",{className:"badge badge-neutral text-[10px]",children:H.change_type})}),o.jsx("td",{className:"font-mono text-slate-300",children:H.pre_in_degree}),o.jsx("td",{className:"font-mono text-slate-300",children:H.post_in_degree}),o.jsx("td",{className:"font-mono text-rose-400 font-semibold",children:H.delta_in_degree}),o.jsx("td",{className:"font-mono text-slate-300",children:H.pre_downstream_reach}),o.jsx("td",{className:"font-mono text-indigo-400 font-semibold",children:H.post_downstream_reach}),o.jsx("td",{children:o.jsx("button",{onClick:()=>{s(H.package_name),e("graph3d")},className:"text-xs text-indigo-400 hover:underline font-mono",children:"Inspect →"})})]},H.package_name))})]})})]})]})]})]})},Ym=`{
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
}`,lE=`{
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
}`,cE=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=De.useState(Ym),[l,u]=De.useState(!1),[d,h]=De.useState(null),[p,g]=De.useState(null),y=async()=>{u(!0),g(null);try{const v=await wn.analyzeProject({manifest_content:n,project_label:"Imported Manifest"});h(v)}catch(v){g(v.message||"Failed to analyze project manifest.")}finally{u(!1)}},_=v=>{var w;const M=(w=v.target.files)==null?void 0:w[0];if(!M)return;const b=new FileReader;b.onload=S=>{var I;const m=(I=S.target)==null?void 0:I.result;r(m),g(null)},b.readAsText(M)};return o.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4",children:[o.jsxs("div",{children:[o.jsxs("h2",{className:"text-xl font-bold tracking-tight text-white flex items-center gap-2",children:[o.jsx(tx,{className:"w-5 h-5 text-indigo-400"}),"Project Dependency Manifest Analyzer"]}),o.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["Import an external ",o.jsx("code",{className:"text-slate-300 font-mono",children:"package.json"})," to evaluate vulnerability overlap and topological exposure against the SentinelGraph knowledge graph"]})]}),o.jsx("div",{className:"flex items-center gap-2",children:o.jsxs("label",{className:"btn-secondary text-xs cursor-pointer",children:[o.jsx($0,{className:"w-3.5 h-3.5"}),"Upload File",o.jsx("input",{type:"file",accept:".json",onChange:_,className:"hidden"})]})})]}),o.jsx(Ga,{message:"Strict In-Memory Isolation: Uploaded manifests and parsed dependency trees are evaluated strictly in transient memory. No external packages are installed, no scripts are executed, and no data is merged into the frozen canonical research baseline.",variant:"info"}),o.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-indigo-500",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx(F0,{className:"w-4 h-4 text-indigo-400"}),o.jsxs("h3",{className:"text-sm font-semibold text-white",children:["Project Manifest (",o.jsx("span",{className:"font-mono text-xs",children:"package.json"}),")"]})]}),o.jsxs("div",{className:"flex items-center gap-2 text-xs",children:[o.jsx("span",{className:"text-slate-400",children:"Load Template:"}),o.jsx("button",{type:"button",onClick:()=>r(Ym),className:"px-2 py-1 rounded bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 font-medium",children:"Enterprise App (Vulnerabilities)"}),o.jsx("button",{type:"button",onClick:()=>r(lE),className:"px-2 py-1 rounded bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 font-medium",children:"Clean Service"})]})]}),o.jsx("textarea",{value:n,onChange:v=>r(v.target.value),rows:9,className:"w-full bg-[#0B0F17] border border-white/10 rounded-lg p-3 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500 leading-relaxed resize-y",placeholder:"Paste package.json contents here..."}),o.jsxs("div",{className:"flex items-center justify-between pt-1",children:[o.jsxs("span",{className:"text-xs text-slate-500",children:["Supports standard npm ",o.jsx("span",{className:"font-mono",children:"dependencies"})," and ",o.jsx("span",{className:"font-mono",children:"devDependencies"}),"."]}),o.jsx("button",{onClick:y,disabled:l,className:"btn-primary text-xs",children:l?o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"}),"Cross-Referencing Knowledge Base..."]}):o.jsxs(o.Fragment,{children:[o.jsx(Yd,{className:"w-3.5 h-3.5 fill-current"}),"Analyze Project Manifest"]})})]}),p&&o.jsxs("div",{className:"p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2",children:[o.jsx(Ws,{className:"w-4 h-4 shrink-0"}),o.jsx("span",{children:p})]})]}),d&&o.jsxs("div",{className:"space-y-6 animate-fadeIn",children:[o.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4",children:[o.jsxs("div",{className:"p-4 rounded-xl bg-[#0F172A] border border-white/10",children:[o.jsx("div",{className:"text-xs text-slate-400",children:"Total Dependencies"}),o.jsx("div",{className:"text-2xl font-bold text-white font-mono mt-1",children:d.summary.total_dependencies}),o.jsxs("div",{className:"text-[11px] text-slate-400 mt-1",children:[d.summary.runtime_dependencies," runtime • ",d.summary.dev_dependencies," dev"]})]}),o.jsxs("div",{className:"p-4 rounded-xl bg-[#0F172A] border border-white/10",children:[o.jsx("div",{className:"text-xs text-slate-400",children:"Canonical Overlap"}),o.jsxs("div",{className:"text-2xl font-bold text-indigo-400 font-mono mt-1",children:[d.summary.canonical_overlap_pct,"%"]}),o.jsxs("div",{className:"text-[11px] text-slate-400 mt-1",children:[d.summary.canonical_overlap_count," of ",d.summary.total_dependencies," in 1,000 baseline"]})]}),o.jsxs("div",{className:`p-4 rounded-xl border ${d.summary.vulnerable_dependencies_count>0?"bg-rose-500/10 border-rose-500/30":"bg-[#0F172A] border-white/10"}`,children:[o.jsx("div",{className:"text-xs text-slate-400",children:"Confirmed Vulnerabilities"}),o.jsx("div",{className:`text-2xl font-bold font-mono mt-1 ${d.summary.vulnerable_dependencies_count>0?"text-rose-400":"text-emerald-400"}`,children:d.summary.vulnerable_dependencies_count}),o.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:d.summary.vulnerable_dependencies_count>0?"Matches verified advisory":"Zero known matches"})]}),o.jsxs("div",{className:"p-4 rounded-xl bg-[#0F172A] border border-white/10",children:[o.jsx("div",{className:"text-xs text-slate-400",children:"Composite Risk Score"}),o.jsxs("div",{className:"text-2xl font-bold text-amber-400 font-mono mt-1",children:[d.summary.composite_exposure_score," / 100"]}),o.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:"Topological + advisory exposure"})]})]}),d.vulnerable_packages.length>0&&o.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-rose-500",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[o.jsxs("h4",{className:"text-sm font-semibold text-white flex items-center gap-2",children:[o.jsx(Gs,{className:"w-4 h-4 text-rose-400"}),"Confirmed Vulnerable Packages in Project (",d.vulnerable_packages.length,")"]}),o.jsx("span",{className:"badge badge-threat",children:"Action Required"})]}),o.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:d.vulnerable_packages.map(v=>o.jsxs("div",{className:"p-4 rounded-lg bg-rose-500/[0.06] border border-rose-500/20 space-y-2.5",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("span",{className:"font-mono font-bold text-white text-sm",children:v.package_name}),o.jsx("span",{className:"badge badge-threat",children:v.severity})]}),o.jsxs("div",{className:"text-xs text-slate-300 font-mono",children:["Declared Range: ",o.jsx("span",{className:"text-white font-semibold",children:v.declared_version_range}),v.canonical_assessed_version&&o.jsxs("span",{children:[" • Assessed: ",o.jsx("span",{className:"text-rose-300",children:v.canonical_assessed_version})]})]}),o.jsx("p",{className:"text-xs text-slate-300 leading-relaxed",children:v.advisory_summary||"Active security advisory detected in canonical database."}),o.jsxs("div",{className:"flex items-center justify-between pt-2 border-t border-rose-500/20 text-xs font-mono",children:[o.jsxs("span",{className:"text-slate-400",children:["Blast Radius: ",v.downstream_reach," pkgs"]}),o.jsx("button",{onClick:()=>{s(v.package_name),e("graph3d")},className:"text-rose-400 hover:text-rose-300 hover:underline flex items-center gap-1 font-semibold",children:"Inspect in 3D Universe →"})]})]},v.package_name))})]}),o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[o.jsxs("h4",{className:"text-sm font-semibold text-white flex items-center gap-2",children:[o.jsx(Hs,{className:"w-4 h-4 text-indigo-400"}),"Parsed Project Dependencies Breakdown (",d.dependencies.length,")"]}),o.jsx("span",{className:"text-xs text-slate-400",children:"Cross-referenced against SentinelGraph"})]}),o.jsx("div",{className:"overflow-x-auto",children:o.jsxs("table",{className:"cyber-table",children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Package Name"}),o.jsx("th",{children:"Declared Range"}),o.jsx("th",{children:"Type"}),o.jsx("th",{children:"SentinelGraph Baseline"}),o.jsx("th",{children:"In-Degree"}),o.jsx("th",{children:"Downstream Reach"}),o.jsx("th",{children:"Risk (M7)"}),o.jsx("th",{children:"Action"})]})}),o.jsx("tbody",{children:d.dependencies.map(v=>o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-medium text-white",children:v.package_name}),o.jsx("td",{className:"font-mono text-slate-300 text-xs",children:v.declared_version_range}),o.jsx("td",{children:o.jsx("span",{className:"badge badge-neutral text-[10px]",children:v.dep_type})}),o.jsx("td",{children:o.jsx("span",{className:`badge ${v.is_vulnerable?"badge-threat":v.in_canonical_baseline?"badge-safe":"badge-neutral"}`,children:v.is_vulnerable?"MATCHED_VULNERABILITY":v.in_canonical_baseline?"CANONICAL (NO KNOWN MATCH)":"EXTERNAL (UNASSESSED)"})}),o.jsx("td",{className:"font-mono text-slate-300",children:v.in_degree_runtime}),o.jsx("td",{className:"font-mono text-slate-300",children:v.downstream_reach}),o.jsx("td",{className:"font-mono font-semibold text-indigo-400",children:v.in_canonical_baseline?v.m7_score.toFixed(3):"—"}),o.jsx("td",{children:v.in_canonical_baseline?o.jsx("button",{onClick:()=>{s(v.package_name),e("graph3d")},className:"text-xs text-indigo-400 hover:underline font-mono",children:"View Node →"}):o.jsx("span",{className:"text-xs text-slate-600 font-mono",children:"External"})})]},v.package_name))})]})})]})]})]})},uE=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=De.useState([]),[l,u]=De.useState([]),[d,h]=De.useState("SOL-01"),[p,g]=De.useState("ALL"),[y,_]=De.useState(!0);De.useEffect(()=>{Promise.all([wn.getOptimizations(),wn.getBudgetSensitivity()]).then(([m,I])=>{r(m.solutions),u(I.sensitivity_records),m.solutions.length>0&&h(m.solutions[0].solution_id),_(!1)}).catch(m=>console.error("Optimization load error:",m))},[]);const v=n.find(m=>m.solution_id===d),M=n.filter(m=>p==="ALL"?!0:m.cost_model===p),b=m=>{g(m);const I=n.filter(D=>m==="ALL"||D.cost_model===m);I.length>0&&!I.some(D=>D.solution_id===d)&&h(I[0].solution_id)},w=m=>{switch(m){case"EXACT_OPTIMAL":return"Exact ILP";case"GREEDY_EFFICIENCY":return"Greedy Heuristic";case"RANK_M7":return"Rank Baseline (M7)";case"RANK_M1":return"Rank Baseline (M1)";default:return m}},S=m=>{const D=m.solution_id.split("_").find(C=>C.startsWith("B"))||`B${m.budget}`;return`${w(m.method)} • ${D}`};return o.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[o.jsxs("div",{className:"flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/5 pb-3",children:[o.jsxs("div",{children:[o.jsxs("h2",{className:"text-xl font-bold tracking-tight text-white font-mono flex items-center gap-2",children:[o.jsx(Qm,{className:"w-5 h-5 text-violet-400"}),"REMEDIATION OPTIMIZATION & PARETO TRADEOFFS"]}),o.jsx("p",{className:"text-xs text-slate-400",children:"Combinatorial ILP & greedy heuristic solvers optimizing structural mitigation under budget constraints"})]}),o.jsx("div",{className:"flex items-center gap-2",children:o.jsx("span",{className:"text-xs font-mono text-violet-400 px-3 py-1 rounded bg-violet-500/10 border border-violet-500/30",children:"16 Precomputed Solutions Available"})})]}),o.jsx(Ga,{message:"Hypothetical Optimization Heuristics: Modeled effort units (1.0 uniform cost, degree-weighted complexity) represent mathematical heuristics over static dependency graphs. They do NOT represent verified pull requests, developer refactoring hours, or semantic compatibility checks.",variant:"warning"}),o.jsxs("div",{className:"glass-panel p-4 space-y-3",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[o.jsx("div",{className:"text-xs font-mono font-semibold text-slate-300 uppercase tracking-wide",children:"Select Optimization Solution Run"}),o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"text-xs text-slate-400 font-mono",children:"Cost Model:"}),o.jsxs("select",{value:p,onChange:m=>b(m.target.value),className:"bg-[#070B14] border border-white/10 rounded-lg px-2.5 py-1 text-xs text-slate-300 font-mono focus:outline-none focus:border-cyan-500",children:[o.jsx("option",{value:"ALL",children:"All Cost Models (16)"}),o.jsx("option",{value:"UNIFORM",children:"Uniform Cost Model (11)"}),o.jsx("option",{value:"BY_TYPE",children:"By Type Cost Model (3)"}),o.jsx("option",{value:"BY_DEGREE",children:"By Degree Cost Model (2)"})]})]})]}),o.jsx("div",{className:"flex items-center gap-2.5 overflow-x-auto pb-1.5 pt-0.5",children:M.map(m=>{const I=m.solution_id===d;return o.jsxs("button",{onClick:()=>h(m.solution_id),className:`p-3 rounded-lg text-xs font-mono text-left whitespace-nowrap transition-all border shrink-0 ${I?"bg-violet-500/20 border-violet-500 text-white shadow-lg shadow-violet-500/15 ring-1 ring-violet-500/50":"bg-[#090E1A] border-white/10 hover:border-white/20 text-slate-400 hover:text-slate-200"}`,children:[o.jsxs("div",{className:"flex items-center justify-between gap-3",children:[o.jsx("span",{className:"font-bold text-white text-xs",children:S(m)}),o.jsx("span",{className:"badge badge-violet text-[9px]",children:m.solver_status})]}),o.jsxs("div",{className:"text-[11px] text-slate-400 mt-1.5 flex items-center gap-2",children:[o.jsxs("span",{children:["Budget: ",o.jsx("strong",{className:"text-slate-200",children:m.budget})]}),o.jsx("span",{children:"•"}),o.jsxs("span",{children:["Cost: ",o.jsx("strong",{className:"text-slate-200",children:m.total_cost.toFixed(1)})]}),o.jsx("span",{children:"•"}),o.jsxs("span",{children:["Mitigated: ",o.jsxs("strong",{className:"text-emerald-400",children:["+",m.reach_mitigated_total]})]})]})]},m.solution_id)})})]}),v&&o.jsxs("div",{className:"space-y-6",children:[o.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-violet-500",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[o.jsx("span",{className:"badge badge-violet",children:w(v.method)}),o.jsxs("span",{className:"badge badge-cyan",children:[v.cost_model," COST MODEL"]})]}),o.jsx("h3",{className:"text-base font-bold text-white font-mono",children:v.solution_id}),o.jsxs("p",{className:"text-xs text-slate-300 mt-1",children:["Objective: ",v.objective_type]})]}),o.jsxs("div",{className:"text-right",children:[o.jsx("div",{className:"text-[11px] font-mono text-slate-400",children:"Solver Status:"}),o.jsxs("div",{className:"text-sm font-mono font-bold text-emerald-400 flex items-center justify-end gap-1",children:[o.jsx(ex,{className:"w-3.5 h-3.5"})," ",v.solver_status," (",v.computation_time_ms.toFixed(1)," ms)"]})]})]}),o.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono",children:[o.jsxs("div",{className:"p-3 rounded-lg bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[11px]",children:"Budget Consumption"}),o.jsxs("div",{className:"text-base font-bold text-white mt-1",children:[v.total_cost.toFixed(1)," / ",v.budget.toFixed(1)]}),o.jsxs("div",{className:"text-[11px] text-cyan-400 mt-1",children:[(v.budget_utilized<=1?v.budget_utilized*100:v.budget_utilized).toFixed(1),"% utilized"]})]}),o.jsxs("div",{className:"p-3 rounded-lg bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[11px]",children:"Actions Selected"}),o.jsxs("div",{className:"text-base font-bold text-white mt-1",children:[v.actions_selected_count," actions"]}),o.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:"From candidate pool"})]}),o.jsxs("div",{className:"p-3 rounded-lg bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[11px]",children:"Total Reach Mitigated"}),o.jsx("div",{className:"text-base font-bold text-emerald-400 mt-1",children:v.reach_mitigated_total}),o.jsxs("div",{className:"text-[11px] text-slate-400 mt-1",children:[v.packages_reach_reduced," packages benefited"]})]}),o.jsxs("div",{className:"p-3 rounded-lg bg-white/[0.02] border border-white/5",children:[o.jsx("div",{className:"text-slate-400 text-[11px]",children:"Advisories Addressed"}),o.jsxs("div",{className:"text-base font-bold text-rose-400 mt-1",children:[v.positive_advisories_addressed," of 6"]}),o.jsx("div",{className:"text-[11px] text-slate-400 mt-1",children:"Known positive matches"})]})]})]}),o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-white/5 pb-3",children:[o.jsxs("h4",{className:"text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2",children:[o.jsx(X0,{className:"w-4 h-4 text-violet-400"}),"Funded Remediation Actions (",v.actions.length,")"]}),o.jsx("span",{className:"text-[11px] font-mono text-slate-400",children:"Order of execution priority"})]}),o.jsx("div",{className:"overflow-x-auto",children:o.jsxs("table",{className:"cyber-table",children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Action ID"}),o.jsx("th",{children:"Action Type"}),o.jsx("th",{children:"Target Package / Edge"}),o.jsx("th",{children:"Cost Allocated"}),o.jsx("th",{children:"Vulnerability Status"}),o.jsx("th",{children:"Standalone Reach Mitigated"}),o.jsx("th",{children:"Inspect"})]})}),o.jsxs("tbody",{children:[v.actions.map(m=>o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-bold text-violet-300",children:m.action_id}),o.jsx("td",{children:o.jsx("span",{className:"badge badge-neutral text-[10px]",children:m.action_type})}),o.jsx("td",{className:"font-mono text-white font-medium",children:m.target_entity}),o.jsxs("td",{className:"font-mono text-slate-300",children:[m.cost_allocated.toFixed(1)," units"]}),o.jsx("td",{children:o.jsx("span",{className:`badge ${m.vulnerability_status==="MATCHED_VULNERABILITY"?"badge-threat":"badge-neutral"}`,children:m.vulnerability_status})}),o.jsx("td",{className:"font-mono text-emerald-400 font-bold",children:m.standalone_reach_mitigated}),o.jsx("td",{children:o.jsx("button",{onClick:()=>{s(m.target_entity.split(" ")[0]),e("graph3d")},className:"text-xs font-mono text-cyan-400 hover:underline",children:"View Node →"})})]},m.action_id)),v.actions.length===0&&o.jsx("tr",{children:o.jsx("td",{colSpan:7,className:"text-center py-6 text-slate-500 font-mono text-xs",children:"Zero actions funded under this budget tier."})})]})]})})]}),o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-white/5 pb-3",children:[o.jsxs("h4",{className:"text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2",children:[o.jsx(Y0,{className:"w-4 h-4 text-cyan-400"}),"Budget Sensitivity & Diminishing Marginal Returns"]}),o.jsx("span",{className:"text-[11px] font-mono text-slate-400",children:"Empirical Pareto Frontier Table (Uniform Cost Model)"})]}),o.jsx("div",{className:"overflow-x-auto",children:o.jsxs("table",{className:"cyber-table",children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Budget Tier"}),o.jsx("th",{children:"Cost Model"}),o.jsx("th",{children:"Solver Method"}),o.jsx("th",{children:"Total Cost"}),o.jsx("th",{children:"Actions Funded"}),o.jsx("th",{children:"Reach Mitigated"}),o.jsx("th",{children:"Advisories Addressed"}),o.jsx("th",{children:"Marginal Gain"}),o.jsx("th",{children:"Inspect Run"})]})}),o.jsx("tbody",{children:l.slice(0,10).map((m,I)=>o.jsxs("tr",{children:[o.jsxs("td",{className:"font-mono font-bold text-white",children:["Tier ",m.budget_tier.toFixed(1)]}),o.jsx("td",{className:"font-mono text-xs text-slate-400",children:m.cost_model}),o.jsx("td",{children:o.jsx("span",{className:"badge badge-neutral text-[9px]",children:w(m.solver_method)})}),o.jsx("td",{className:"font-mono text-slate-300",children:m.total_cost.toFixed(1)}),o.jsx("td",{className:"font-mono text-slate-300",children:m.selected_actions_count}),o.jsx("td",{className:"font-mono text-emerald-400 font-bold",children:m.reach_mitigated}),o.jsx("td",{className:"font-mono text-rose-400",children:m.advisories_addressed}),o.jsxs("td",{className:"font-mono text-cyan-400 font-semibold",children:["+",m.marginal_gain.toFixed(2)]}),o.jsx("td",{children:o.jsx("button",{onClick:()=>{const D=n.find(C=>Math.abs(C.budget-m.budget_tier)<.001&&C.cost_model===m.cost_model);D&&(h(D.solution_id),window.scrollTo({top:180,behavior:"smooth"}))},className:"text-xs font-mono text-violet-400 hover:text-violet-300 hover:underline",children:"Load Solution →"})})]},I))})]})})]})]})]})},dE=({onNavigateTab:s})=>{const[e,n]=De.useState(null);return De.useEffect(()=>{wn.getAbout().then(r=>n(r))},[]),o.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[o.jsxs("div",{className:"border-b border-white/5 pb-3",children:[o.jsxs("h2",{className:"text-xl font-bold tracking-tight text-white font-mono flex items-center gap-2",children:[o.jsx(Jm,{className:"w-5 h-5 text-cyan-400"}),"RESEARCH METHODOLOGY & ARCHITECTURAL SPECIFICATION"]}),o.jsx("p",{className:"text-xs text-slate-400",children:"Formal academic foundations, graph orientation conventions, scoring algorithms, and scientific limitations"})]}),o.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex items-center gap-2 border-b border-white/5 pb-2.5",children:[o.jsx(Ll,{className:"w-4 h-4 text-cyan-400"}),o.jsx("h3",{className:"text-xs font-mono font-bold text-white uppercase tracking-wider",children:"Graph Direction & Topological Conventions"})]}),o.jsxs("div",{className:"space-y-3 text-xs leading-relaxed text-slate-300",children:[o.jsxs("div",{className:"p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/30 font-mono",children:[o.jsx("strong",{className:"text-cyan-300",children:"Edge Direction (A -> B):"}),o.jsx("div",{className:"my-2 p-2 rounded bg-[#060911] border border-white/5 text-[11px] text-center text-cyan-400",children:"Package A [Consumer / Caller] ────► Package B [Dependency / Library]"}),o.jsxs("p",{className:"text-slate-300",children:["A directed edge from Package A to Package B denotes that ",o.jsx("em",{children:"Package A declares a dependency on Package B"}),"."]})]}),o.jsxs("ul",{className:"space-y-2 list-disc list-inside text-slate-400 font-mono text-[11px]",children:[o.jsxs("li",{children:[o.jsx("strong",{className:"text-slate-200",children:"In-Degree (N_in):"})," Count of packages declaring a direct dependency on this package. Directly measures immediate blast radius."]}),o.jsxs("li",{children:[o.jsx("strong",{className:"text-slate-200",children:"Out-Degree (N_out):"})," Count of packages this package depends upon. Measures inherited transitive attack surface."]}),o.jsxs("li",{children:[o.jsx("strong",{className:"text-slate-200",children:"PageRank:"})," Power-iteration centrality measuring how recursive structural authority concentrates in this package."]}),o.jsxs("li",{children:[o.jsx("strong",{className:"text-slate-200",children:"Downstream Reach:"})," Total unique packages reachable in the reverse dependency graph (full cascading blast radius)."]})]}),s&&o.jsx("button",{onClick:()=>s("graph3d"),className:"text-xs font-mono text-cyan-400 hover:underline flex items-center gap-1 pt-1",children:"Inspect Topological Graph in 3D Universe →"})]})]}),o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex items-center gap-2 border-b border-white/5 pb-2.5",children:[o.jsx(sx,{className:"w-4 h-4 text-rose-400"}),o.jsx("h3",{className:"text-xs font-mono font-bold text-white uppercase tracking-wider",children:"Vulnerability Assessment Semantics"})]}),o.jsxs("div",{className:"space-y-2.5 text-xs",children:[o.jsxs("div",{className:"p-3 rounded-lg bg-rose-500/10 border border-rose-500/25",children:[o.jsxs("div",{className:"flex items-center justify-between",children:[o.jsx("span",{className:"font-mono font-bold text-rose-400",children:"MATCHED_VULNERABILITY (n=6)"}),o.jsx("span",{className:"badge badge-threat text-[9px]",children:"Verified Threat"})]}),o.jsxs("p",{className:"text-[11px] text-slate-300 mt-1",children:["Exact semantic version matched an active, non-withdrawn Google OSV advisory. Verified packages: ",o.jsx("code",{className:"text-rose-300",children:"hoek"}),", ",o.jsx("code",{className:"text-rose-300",children:"ammo"}),", ",o.jsx("code",{className:"text-rose-300",children:"hapi"}),", ",o.jsx("code",{className:"text-rose-300",children:"node-forge"}),", ",o.jsx("code",{className:"text-rose-300",children:"urllib"}),", ",o.jsx("code",{className:"text-rose-300",children:"request"}),"."]}),s&&o.jsx("button",{onClick:()=>s("vulnerabilities"),className:"mt-2 text-xs font-mono text-rose-300 hover:underline flex items-center gap-1 font-semibold",children:"View 6 Positives in Vulnerability Intel →"})]}),o.jsxs("div",{className:"p-3 rounded-lg bg-slate-800/40 border border-white/5",children:[o.jsx("span",{className:"font-mono font-bold text-slate-300",children:"NO_KNOWN_MATCH (n=994)"}),o.jsxs("p",{className:"text-[11px] text-slate-400 mt-1",children:["No matching advisory found in OSV feeds for this version. ",o.jsx("em",{children:"Crucially, absence of advisory evidence is NOT proof of security."})]})]}),o.jsxs("div",{className:"p-3 rounded-lg bg-amber-500/10 border border-amber-500/25",children:[o.jsx("span",{className:"font-mono font-bold text-amber-400",children:"QUERY_FAILED (n=2)"}),o.jsxs("p",{className:"text-[11px] text-slate-300 mt-1",children:["Metadata collection from npm registry failed (",o.jsx("code",{className:"text-amber-300",children:"@types/inquirer"}),", ",o.jsx("code",{className:"text-amber-300",children:"inquirer"}),"). Strictly segregated from negative outcomes."]})]})]})]})]}),o.jsxs("div",{className:"glass-panel p-5 space-y-4",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2.5",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx(Hs,{className:"w-4 h-4 text-violet-400"}),o.jsx("h3",{className:"text-xs font-mono font-bold text-white uppercase tracking-wider",children:"Risk Prioritization Models (M1 through M8)"})]}),s&&o.jsx("button",{onClick:()=>s("vulnerabilities"),className:"text-xs font-mono text-violet-400 hover:underline flex items-center gap-1",children:"Interactive α-Slider & Model Comparison →"})]}),o.jsx("div",{className:"overflow-x-auto",children:o.jsxs("table",{className:"cyber-table",children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Model ID"}),o.jsx("th",{children:"Model Designation"}),o.jsx("th",{children:"Mathematical Formulation"}),o.jsx("th",{children:"Academic Purpose"})]})}),o.jsxs("tbody",{children:[o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-bold text-white",children:"M1"}),o.jsx("td",{className:"font-mono text-xs text-slate-300",children:"Maximum OSV Severity"}),o.jsx("td",{className:"font-mono text-xs text-cyan-400",children:"max(MappedSeverity(a)) ∈ [0.0, 1.0]"}),o.jsx("td",{className:"text-xs text-slate-400",children:"Traditional CVE/OSV advisory triage ranking"})]}),o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-bold text-white",children:"M2"}),o.jsx("td",{className:"font-mono text-xs text-slate-300",children:"Runtime PageRank Percentile"}),o.jsx("td",{className:"font-mono text-xs text-cyan-400",children:"PctRank(PageRank_runtime)"}),o.jsx("td",{className:"text-xs text-slate-400",children:"Pure graph centrality triage"})]}),o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-bold text-white",children:"M3"}),o.jsx("td",{className:"font-mono text-xs text-slate-300",children:"Runtime In-Degree Percentile"}),o.jsx("td",{className:"font-mono text-xs text-cyan-400",children:"PctRank(InDegree_runtime)"}),o.jsx("td",{className:"text-xs text-slate-400",children:"Direct popularity triage"})]}),o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-bold text-white",children:"M4"}),o.jsx("td",{className:"font-mono text-xs text-slate-300",children:"Runtime Downstream Reach"}),o.jsx("td",{className:"font-mono text-xs text-cyan-400",children:"PctRank(DownstreamReach_runtime)"}),o.jsx("td",{className:"text-xs text-slate-400",children:"Full transitive blast radius"})]}),o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-bold text-white",children:"M5"}),o.jsx("td",{className:"font-mono text-xs text-slate-300",children:"Composite Exposure Baseline"}),o.jsx("td",{className:"font-mono text-xs text-cyan-400",children:"(M2 + M3 + M4) / 3"}),o.jsx("td",{className:"text-xs text-slate-400",children:"Equal-weighted average of PR, In-Degree, and Reach percentiles"})]}),o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-bold text-white",children:"M6"}),o.jsx("td",{className:"font-mono text-xs text-slate-300",children:"Gated Remediation Multiplier"}),o.jsx("td",{className:"font-mono text-xs text-rose-400",children:"S_vuln · (1 + S_graph)"}),o.jsx("td",{className:"text-xs text-slate-400",children:"Zeroes unlabelled nodes; graph structure breaks ties among confirmed flaws"})]}),o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-bold text-white",children:"M7"}),o.jsx("td",{className:"font-mono text-xs text-slate-300",children:"Additive Hybrid Model"}),o.jsx("td",{className:"font-mono text-xs text-cyan-400",children:"α·S_vuln + (1 - α)·S_graph"}),o.jsx("td",{className:"text-xs text-slate-400",children:"Additive hybrid (default α = 0.5) for proactive attack-surface monitoring"})]}),o.jsxs("tr",{children:[o.jsx("td",{className:"font-mono font-bold text-white",children:"M8"}),o.jsx("td",{className:"font-mono text-xs text-slate-300",children:"All-Declarations Sensitivity"}),o.jsx("td",{className:"font-mono text-xs text-violet-400",children:"S_vuln · (1 + S_graph_all)"}),o.jsx("td",{className:"text-xs text-slate-400",children:"Sensitivity variant testing dev/peer/optional dependency distortion"})]})]})]})})]}),o.jsxs("div",{className:"glass-panel p-5 space-y-3 border-l-4 border-l-amber-500",children:[o.jsxs("div",{className:"flex items-center gap-2 border-b border-white/5 pb-2.5",children:[o.jsx(I0,{className:"w-4 h-4 text-amber-400"}),o.jsx("h3",{className:"text-xs font-mono font-bold text-white uppercase tracking-wider",children:"Scientific Limitations & Boundary Disclosures"})]}),o.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300 leading-relaxed",children:[o.jsxs("div",{className:"space-y-1",children:[o.jsx("strong",{className:"text-amber-300 font-mono",children:"1. Open-World Graph Truncation:"}),o.jsx("p",{className:"text-slate-400",children:"Dependencies pointing outside the canonical 1,000 package population are modeled as boundary leaves in induced views."})]}),o.jsxs("div",{className:"space-y-1",children:[o.jsx("strong",{className:"text-amber-300 font-mono",children:"2. Static Package-Level Topologies:"}),o.jsx("p",{className:"text-slate-400",children:"SentinelGraph evaluates package manifest declarations, not dynamic execution call-trees or dead-code elimination."})]}),o.jsxs("div",{className:"space-y-1",children:[o.jsx("strong",{className:"text-amber-300 font-mono",children:"3. No Zero-Day Synthesis:"}),o.jsx("p",{className:"text-slate-400",children:"The platform matches published advisories (CVE/GHSA) and measures structural exposure; it does not claim zero-day forecasting."})]}),o.jsxs("div",{className:"space-y-1",children:[o.jsx("strong",{className:"text-amber-300 font-mono",children:"4. Hypothetical Remediation Heuristics:"}),o.jsx("p",{className:"text-slate-400",children:"Simulations and optimization actions represent mathematical graph state transitions, not verified production code refactorings."})]})]})]})]})},fE=()=>{const[s,e]=De.useState(null),[n,r]=De.useState(!0),[l,u]=De.useState(null),[d,h]=De.useState("ALL");De.useEffect(()=>{let g=!0;return r(!0),wn.getMLMetrics().then(y=>{g&&(e(y),r(!1))}).catch(y=>{g&&(u(y.message||"Failed to load ML experiment metrics."),r(!1))}),()=>{g=!1}},[]);const p=s?s.metrics.filter(g=>d==="ALL"?!0:d==="VIEW_A"?g.evaluation_view.includes("Default 0.50"):d==="VIEW_B"?g.evaluation_view.includes("Validation-Tuned"):!0):[];return o.jsxs("div",{className:"space-y-6 max-w-7xl mx-auto pb-12",children:[o.jsxs("div",{className:"glass-panel p-6 space-y-4",children:[o.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4",children:[o.jsxs("div",{className:"space-y-1",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"text-[10px] font-mono font-bold text-[#D4FF32] bg-[#D4FF32]/10 px-2 py-0.5 rounded border border-[#D4FF32]/20 uppercase",children:"Offline Supervised Learning Benchmark"}),o.jsx("span",{className:"text-[10px] font-mono text-slate-400",children:"9 Models • Dual-View Evaluation"})]}),o.jsx("h1",{className:"text-xl md:text-2xl font-extrabold text-white tracking-tight",children:"Machine Learning Systemic-Exposure Experiments"}),o.jsx("p",{className:"text-xs text-slate-400",children:"Comparative benchmark of 7 Apache Spark MLlib and 2 native tree-boosting estimators."})]}),o.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono text-slate-400",children:[o.jsx(O0,{className:"w-4 h-4 text-[#D4FF32]"}),o.jsx("span",{children:"Artifact: all_model_metrics.csv"})]})]}),o.jsxs("div",{className:"p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3.5",children:[o.jsx(Ws,{className:"w-5 h-5 text-amber-400 shrink-0 mt-0.5"}),o.jsxs("div",{className:"space-y-1 text-xs",children:[o.jsx("div",{className:"font-bold text-amber-300 font-mono tracking-wide uppercase",children:"Scientific Framing & Boundary Notice"}),o.jsx("p",{className:"text-amber-200/90 font-medium leading-relaxed",children:'"Offline experiment. Predicts a graph-derived label from manifest metadata. Weak but real signal; not used by the risk scores."'}),o.jsxs("p",{className:"text-slate-300 text-[11px] leading-relaxed pt-1",children:[o.jsx("strong",{children:"Clarification:"})," This experiment predicts topological exposure (whether a package has 8 or more runtime dependents),",o.jsx("strong",{children:" not OSV/CVE vulnerability status"}),". Manifest predictors contain weak signals regarding popularity and scale; they do not predict software flaw occurrence or exploitability. These ML predictions are kept strictly offline and are not connected to the heuristic risk prioritizer (M1–M8) or the remediation knapsack optimizer."]})]})]}),s&&o.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2",children:[o.jsxs("div",{className:"p-3 rounded-lg bg-black/40 border border-white/5 space-y-1",children:[o.jsx("span",{className:"text-[10px] font-mono text-slate-400 uppercase",children:"Target Variable"}),o.jsx("div",{className:"text-xs font-mono font-bold text-white truncate",title:s.metadata.target,children:"dependents ≥ 8"})]}),o.jsxs("div",{className:"p-3 rounded-lg bg-black/40 border border-white/5 space-y-1",children:[o.jsx("span",{className:"text-[10px] font-mono text-slate-400 uppercase",children:"Class Prior"}),o.jsxs("div",{className:"text-xs font-mono font-bold text-white",children:[s.metadata.positive_negative_distribution," (19.6%)"]})]}),o.jsxs("div",{className:"p-3 rounded-lg bg-black/40 border border-white/5 space-y-1",children:[o.jsx("span",{className:"text-[10px] font-mono text-slate-400 uppercase",children:"Stratified Split"}),o.jsx("div",{className:"text-xs font-mono font-bold text-white",children:s.metadata.split})]}),o.jsxs("div",{className:"p-3 rounded-lg bg-black/40 border border-white/5 space-y-1",children:[o.jsx("span",{className:"text-[10px] font-mono text-slate-400 uppercase",children:"Status"}),o.jsx("div",{className:"text-xs font-mono font-bold text-emerald-400",children:"Offline Verified"})]})]})]}),n&&o.jsxs("div",{className:"glass-panel p-12 text-center space-y-3",children:[o.jsx("div",{className:"w-8 h-8 border-2 border-[#D4FF32]/20 border-t-[#D4FF32] rounded-full animate-spin mx-auto"}),o.jsx("p",{className:"text-xs font-mono text-slate-400",children:"Loading saved ML metrics from repository artifact..."})]}),l&&!n&&o.jsxs("div",{className:"glass-panel p-8 text-center space-y-3 border-l-4 border-l-rose-500",children:[o.jsx(Ws,{className:"w-8 h-8 text-rose-400 mx-auto"}),o.jsx("h3",{className:"text-sm font-bold text-white",children:"ML Metrics Artifact Unavailable"}),o.jsx("p",{className:"text-xs text-slate-400 max-w-md mx-auto",children:l}),o.jsx("p",{className:"text-[11px] font-mono text-slate-500",children:"Expected location: artifacts/ml_experiments/all_model_metrics.csv"})]}),!n&&!l&&s&&o.jsxs("div",{className:"glass-panel p-6 space-y-4",children:[o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4",children:[o.jsxs("div",{children:[o.jsx("h2",{className:"text-sm font-bold text-white uppercase tracking-wider font-mono",children:"// Nine-Model Dual-View Benchmark Table"}),o.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:"Exact recorded metrics from authoritative CSV. No calculated or synthetic fields."})]}),o.jsxs("div",{className:"flex items-center gap-1.5 bg-[#0B0D14] border border-white/10 rounded-lg p-0.5 text-xs font-mono",children:[o.jsxs("button",{onClick:()=>h("ALL"),className:`px-3 py-1 rounded transition-colors ${d==="ALL"?"bg-[#D4FF32]/20 text-[#D4FF32] font-semibold":"text-slate-400 hover:text-white"}`,children:["All Views (",s.metrics.length,")"]}),o.jsx("button",{onClick:()=>h("VIEW_B"),className:`px-3 py-1 rounded transition-colors ${d==="VIEW_B"?"bg-[#D4FF32]/20 text-[#D4FF32] font-semibold":"text-slate-400 hover:text-white"}`,children:"Validation-Tuned (τ*)"}),o.jsx("button",{onClick:()=>h("VIEW_A"),className:`px-3 py-1 rounded transition-colors ${d==="VIEW_A"?"bg-[#D4FF32]/20 text-[#D4FF32] font-semibold":"text-slate-400 hover:text-white"}`,children:"Default 0.50"})]})]}),o.jsx("div",{className:"overflow-x-auto",children:o.jsxs("table",{className:"cyber-table",children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"Model"}),o.jsx("th",{children:"Library"}),o.jsx("th",{children:"Threshold View"}),o.jsx("th",{children:"Decision τ"}),o.jsx("th",{children:"Precision"}),o.jsx("th",{children:"Recall"}),o.jsx("th",{children:"F1-Score"}),o.jsx("th",{children:"PR-AUC"}),o.jsx("th",{children:"ROC-AUC"}),o.jsx("th",{children:"TP"}),o.jsx("th",{children:"FP"}),o.jsx("th",{children:"TN"}),o.jsx("th",{children:"FN"}),o.jsx("th",{children:"Fit Time"})]})}),o.jsx("tbody",{children:p.map((g,y)=>{const _=g.evaluation_view.includes("Validation-Tuned");return o.jsxs("tr",{className:_?"bg-white/[0.015]":"",children:[o.jsx("td",{children:o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsxs("span",{className:"font-mono text-slate-500 text-[10px]",children:["M",g.model_id]}),o.jsx("span",{className:"font-medium text-white text-xs",children:g.model_name})]})}),o.jsx("td",{children:o.jsx("span",{className:"font-mono text-[11px] text-cyan-400 bg-cyan-400/10 px-1.5 py-0.5 rounded border border-cyan-400/20",children:g.implementation_library})}),o.jsx("td",{children:o.jsx("span",{className:`font-mono text-[11px] px-2 py-0.5 rounded ${_?"bg-[#D4FF32]/10 text-[#D4FF32] border border-[#D4FF32]/20 font-semibold":"bg-slate-800 text-slate-300"}`,children:g.evaluation_view})}),o.jsx("td",{className:"font-mono text-xs font-bold text-white",children:g.decision_threshold.toFixed(2)}),o.jsx("td",{className:"font-mono text-xs text-slate-300",children:g.precision.toFixed(4)}),o.jsx("td",{className:"font-mono text-xs text-slate-300",children:g.recall.toFixed(4)}),o.jsx("td",{className:"font-mono text-xs font-bold text-[#D4FF32]",children:g.f1_score.toFixed(4)}),o.jsx("td",{className:"font-mono text-xs text-cyan-300",children:g.pr_auc.toFixed(4)}),o.jsx("td",{className:"font-mono text-xs text-violet-300",children:g.roc_auc.toFixed(4)}),o.jsx("td",{className:"font-mono text-xs text-emerald-400 font-semibold",children:g.tp}),o.jsx("td",{className:"font-mono text-xs text-rose-400 font-semibold",children:g.fp}),o.jsx("td",{className:"font-mono text-xs text-slate-400",children:g.tn}),o.jsx("td",{className:"font-mono text-xs text-amber-400 font-semibold",children:g.fn}),o.jsxs("td",{className:"font-mono text-xs text-slate-400",children:[g.training_time_seconds.toFixed(2),"s"]})]},`${g.model_id}-${g.evaluation_view}`)})})]})}),o.jsxs("div",{className:"pt-2 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-500 font-mono gap-2 border-t border-white/5",children:[o.jsxs("span",{children:["Displaying ",p.length," evaluation records across ",s.model_count," models"]}),o.jsxs("div",{className:"flex items-center gap-3",children:[o.jsxs("span",{className:"flex items-center gap-1",children:[o.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400"})," TP: True Positive"]}),o.jsxs("span",{className:"flex items-center gap-1",children:[o.jsx("span",{className:"w-2 h-2 rounded-full bg-rose-400"})," FP: False Positive"]}),o.jsxs("span",{className:"flex items-center gap-1",children:[o.jsx("span",{className:"w-2 h-2 rounded-full bg-amber-400"})," FN: False Negative"]})]})]})]})]})},hE=()=>{const s=()=>{const _=window.location.hash.replace("#","").trim();return["overview","graph3d","vulnerabilities","simulation","project","optimization","about","ml"].includes(_)?_:"overview"},[e,n]=De.useState(s),[r,l]=De.useState(null),[u,d]=De.useState(!1);Km.useEffect(()=>{const _=()=>{const v=window.location.hash.replace("#","").trim();["overview","graph3d","vulnerabilities","simulation","project","optimization","about","ml"].includes(v)&&n(v)};return window.addEventListener("hashchange",_),()=>window.removeEventListener("hashchange",_)},[]);const h=[{id:"overview",num:"01",label:"Overview",subtitle:"Global Risk Architecture",icon:D0},{id:"graph3d",num:"02",label:"3D Universe",subtitle:"Sculptural Topology Explorer",icon:Ll},{id:"vulnerabilities",num:"03",label:"Vulnerability Intel",subtitle:"OSV Matching & M1–M8",icon:Gs},{id:"simulation",num:"04",label:"What-If Simulator",subtitle:"Dynamic Cascade Modeling",icon:k0},{id:"project",num:"05",label:"Project Scanner",subtitle:"package.json Deep Triage",icon:tx},{id:"optimization",num:"06",label:"Remediation",subtitle:"Pareto Frontier Solver",icon:Qm},{id:"about",num:"07",label:"Methodology",subtitle:"Topological Conventions & Integrity",icon:Jm},{id:"ml",num:"08",label:"ML Experiment",subtitle:"Offline Model Benchmark",icon:Hs}],p=_=>{l(_)},g=_=>{n(_),window.location.hash=_,d(!1),window.scrollTo({top:0,behavior:"smooth"})},y=h.find(_=>_.id===e)||h[0];return o.jsxs("div",{className:"min-h-screen flex bg-[#07080C] text-[#F5F4EE] font-sans selection:bg-[#D4FF32] selection:text-[#07080C]",children:[o.jsxs("aside",{className:"hidden lg:flex flex-col w-64 fixed left-0 top-0 bottom-0 bg-[#0B0D14] border-r border-white/10 z-40",children:[o.jsxs("div",{className:"p-5 border-b border-white/10 flex items-center gap-3",children:[o.jsx("div",{className:"w-9 h-9 rounded-lg bg-[#D4FF32]/10 border border-[#D4FF32]/30 flex items-center justify-center",children:o.jsx(Ll,{className:"w-5 h-5 text-[#D4FF32] transform -rotate-45"})}),o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center gap-1.5",children:[o.jsx("span",{className:"text-sm font-extrabold text-white tracking-wider font-mono",children:"SENTINEL"}),o.jsx("span",{className:"text-sm font-extrabold text-[#D4FF32] tracking-wider font-mono",children:"GRAPH"})]}),o.jsx("p",{className:"text-[10px] text-slate-400 font-mono tracking-widest uppercase",children:"Supply Chain Intel"})]})]}),o.jsxs("nav",{className:"flex-1 p-3 space-y-1.5 overflow-y-auto",children:[o.jsx("div",{className:"text-[10px] font-bold text-slate-500 px-3 py-1 uppercase tracking-widest font-mono",children:"// Command Modules"}),h.map(_=>{_.icon;const v=e===_.id;return o.jsxs("button",{onClick:()=>g(_.id),className:`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-all ${v?"bg-[#141722] border-l-2 border-[#D4FF32] text-white font-bold shadow-sm":"text-slate-400 hover:text-white hover:bg-white/[0.04] border-l-2 border-transparent"}`,children:[o.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[o.jsx("span",{className:`text-[10px] font-mono font-bold ${v?"text-[#D4FF32]":"text-slate-600"}`,children:_.num}),o.jsxs("div",{className:"truncate",children:[o.jsxs("div",{className:"text-xs tracking-tight flex items-center gap-1.5",children:[_.label,_.id==="vulnerabilities"&&o.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[#FF1A75]"})]}),o.jsx("div",{className:"text-[10px] text-slate-500 truncate",children:_.subtitle})]})]}),v&&o.jsx(Os,{className:"w-3.5 h-3.5 text-[#D4FF32] shrink-0"})]},_.id)})]}),o.jsxs("div",{className:"p-4 border-t border-white/10 bg-[#07080C]",children:[o.jsxs("div",{className:"flex items-center justify-between mb-2",children:[o.jsxs("span",{className:"text-[10px] font-mono font-bold text-[#D4FF32] uppercase tracking-wider flex items-center gap-1.5",children:[o.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[#D4FF32] animate-pulse"}),"Verified Baseline"]}),o.jsx("span",{className:"text-[9px] font-mono text-slate-500",children:"SHA-256"})]}),o.jsxs("div",{className:"text-[10px] font-mono text-slate-400 space-y-0.5 bg-[#0E1017] p-2.5 rounded-md border border-white/5",children:[o.jsxs("div",{children:["Commit: ",o.jsx("span",{className:"text-slate-200 font-semibold",children:"2c045c9"})]}),o.jsxs("div",{children:["Sample: ",o.jsx("span",{className:"text-slate-200",children:"1,000 pkgs"})]}),o.jsxs("div",{children:["Artifacts: ",o.jsx("span",{className:"text-[#D4FF32] font-semibold",children:"36 verified"})]})]})]})]}),o.jsxs("div",{className:"flex-1 flex flex-col min-w-0 lg:ml-64",children:[o.jsxs("header",{className:"sticky top-0 z-30 bg-[#07080C]/90 backdrop-blur-md border-b border-white/10 px-4 sm:px-6 lg:px-8 py-3.5",children:[o.jsxs("div",{className:"w-full flex items-center justify-between gap-4",children:[o.jsxs("div",{className:"flex items-center gap-3",children:[o.jsx("button",{onClick:()=>d(!u),className:"lg:hidden p-2 rounded-lg bg-white/[0.05] border border-white/10 text-slate-300",children:u?o.jsx(ax,{className:"w-4 h-4"}):o.jsx(V0,{className:"w-4 h-4"})}),o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center gap-2 text-xs font-mono text-slate-400",children:[o.jsx("span",{className:"text-slate-500",children:"SENTINELGRAPH"}),o.jsx("span",{className:"text-slate-600",children:"//"}),o.jsxs("span",{className:"text-[#D4FF32] font-bold",children:[y.num," ",y.label.toUpperCase()]})]}),o.jsx("h2",{className:"text-sm font-bold text-white tracking-tight",children:y.subtitle})]})]}),o.jsxs("div",{className:"flex items-center gap-2.5",children:[o.jsxs("span",{className:"hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-[#0E1017] text-slate-300 border border-white/10",children:[o.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[#D4FF32]"}),"Graph Engine: Active"]}),o.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-[#0E1017] text-[#D4FF32] border border-[#D4FF32]/30",children:[o.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-[#D4FF32] animate-ping"}),"Live OSV: Available"]})]})]}),u&&o.jsx("div",{className:"lg:hidden mt-3 pt-3 border-t border-white/10 space-y-1",children:h.map(_=>{const v=_.icon,M=e===_.id;return o.jsxs("button",{onClick:()=>g(_.id),className:`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium ${M?"bg-[#D4FF32]/10 text-[#D4FF32] border border-[#D4FF32]/40":"text-slate-400"}`,children:[o.jsx(v,{className:"w-4 h-4"}),o.jsxs("span",{children:[_.num," // ",_.label]})]},_.id)})})]}),o.jsxs("main",{className:"flex-1 w-full min-w-0 px-4 sm:px-6 lg:px-8 2xl:px-10 py-6 space-y-6",children:[e==="overview"&&o.jsx(K0,{onSelectPackage:p,onNavigateTab:g}),e==="graph3d"&&o.jsx(sE,{initialPackage:r,onClearInitialPackage:()=>l(null)}),e==="vulnerabilities"&&o.jsx(aE,{onSelectPackage:p,onNavigateTab:g}),e==="simulation"&&o.jsx(oE,{onSelectPackage:p,onNavigateTab:g}),e==="project"&&o.jsx(cE,{onSelectPackage:p,onNavigateTab:g}),e==="optimization"&&o.jsx(uE,{onSelectPackage:p,onNavigateTab:g}),e==="about"&&o.jsx(dE,{onNavigateTab:g}),e==="ml"&&o.jsx(fE,{})]}),o.jsx("footer",{className:"mt-auto bg-[#07080C] border-t border-white/10 px-4 sm:px-6 lg:px-8 py-4 text-xs font-mono text-slate-500",children:o.jsxs("div",{className:"w-full flex flex-col sm:flex-row items-center justify-between gap-3",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"text-white font-bold tracking-wider",children:"SENTINELGRAPH"}),o.jsx("span",{children:"//"}),o.jsx("span",{className:"text-slate-400",children:"RESEARCH MILESTONE 2c045c9"})]}),o.jsxs("div",{className:"flex items-center gap-3 text-slate-500 text-[11px]",children:[o.jsx("span",{children:"N=1,000 Canonical npm Packages"}),o.jsx("span",{children:"•"}),o.jsx("span",{className:"text-[#FF1A75] font-semibold",children:"6 Verified Positives"}),o.jsx("span",{children:"•"}),o.jsx("span",{children:"NetworkX Memory Engine"})]})]})})]})]})};N0.createRoot(document.getElementById("root")).render(o.jsx(Km.StrictMode,{children:o.jsx(hE,{})}));

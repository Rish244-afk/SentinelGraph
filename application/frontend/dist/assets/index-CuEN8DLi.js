(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const d of l)if(d.type==="childList")for(const u of d.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function n(l){const d={};return l.integrity&&(d.integrity=l.integrity),l.referrerPolicy&&(d.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?d.credentials="include":l.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function r(l){if(l.ep)return;l.ep=!0;const d=n(l);fetch(l.href,d)}})();function tx(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Sd={exports:{}},La={},Ed={exports:{}},xt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Up;function N0(){if(Up)return xt;Up=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),d=Symbol.for("react.provider"),u=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),_=Symbol.iterator;function v(k){return k===null||typeof k!="object"?null:(k=_&&k[_]||k["@@iterator"],typeof k=="function"?k:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,b={};function y(k,te,Le){this.props=k,this.context=te,this.refs=b,this.updater=Le||E}y.prototype.isReactComponent={},y.prototype.setState=function(k,te){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,te,"setState")},y.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function p(){}p.prototype=y.prototype;function F(k,te,Le){this.props=k,this.context=te,this.refs=b,this.updater=Le||E}var D=F.prototype=new p;D.constructor=F,w(D,y.prototype),D.isPureReactComponent=!0;var N=Array.isArray,Q=Object.prototype.hasOwnProperty,O={current:null},j={key:!0,ref:!0,__self:!0,__source:!0};function G(k,te,Le){var Z,he={},Me=null,_e=null;if(te!=null)for(Z in te.ref!==void 0&&(_e=te.ref),te.key!==void 0&&(Me=""+te.key),te)Q.call(te,Z)&&!j.hasOwnProperty(Z)&&(he[Z]=te[Z]);var Re=arguments.length-2;if(Re===1)he.children=Le;else if(1<Re){for(var Fe=Array(Re),Ze=0;Ze<Re;Ze++)Fe[Ze]=arguments[Ze+2];he.children=Fe}if(k&&k.defaultProps)for(Z in Re=k.defaultProps,Re)he[Z]===void 0&&(he[Z]=Re[Z]);return{$$typeof:s,type:k,key:Me,ref:_e,props:he,_owner:O.current}}function P(k,te){return{$$typeof:s,type:k.type,key:te,ref:k.ref,props:k.props,_owner:k._owner}}function C(k){return typeof k=="object"&&k!==null&&k.$$typeof===s}function V(k){var te={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(Le){return te[Le]})}var se=/\/+/g;function B(k,te){return typeof k=="object"&&k!==null&&k.key!=null?V(""+k.key):te.toString(36)}function fe(k,te,Le,Z,he){var Me=typeof k;(Me==="undefined"||Me==="boolean")&&(k=null);var _e=!1;if(k===null)_e=!0;else switch(Me){case"string":case"number":_e=!0;break;case"object":switch(k.$$typeof){case s:case e:_e=!0}}if(_e)return _e=k,he=he(_e),k=Z===""?"."+B(_e,0):Z,N(he)?(Le="",k!=null&&(Le=k.replace(se,"$&/")+"/"),fe(he,te,Le,"",function(Ze){return Ze})):he!=null&&(C(he)&&(he=P(he,Le+(!he.key||_e&&_e.key===he.key?"":(""+he.key).replace(se,"$&/")+"/")+k)),te.push(he)),1;if(_e=0,Z=Z===""?".":Z+":",N(k))for(var Re=0;Re<k.length;Re++){Me=k[Re];var Fe=Z+B(Me,Re);_e+=fe(Me,te,Le,Fe,he)}else if(Fe=v(k),typeof Fe=="function")for(k=Fe.call(k),Re=0;!(Me=k.next()).done;)Me=Me.value,Fe=Z+B(Me,Re++),_e+=fe(Me,te,Le,Fe,he);else if(Me==="object")throw te=String(k),Error("Objects are not valid as a React child (found: "+(te==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":te)+"). If you meant to render a collection of children, use an array instead.");return _e}function pe(k,te,Le){if(k==null)return k;var Z=[],he=0;return fe(k,Z,"","",function(Me){return te.call(Le,Me,he++)}),Z}function H(k){if(k._status===-1){var te=k._result;te=te(),te.then(function(Le){(k._status===0||k._status===-1)&&(k._status=1,k._result=Le)},function(Le){(k._status===0||k._status===-1)&&(k._status=2,k._result=Le)}),k._status===-1&&(k._status=0,k._result=te)}if(k._status===1)return k._result.default;throw k._result}var le={current:null},I={transition:null},ue={ReactCurrentDispatcher:le,ReactCurrentBatchConfig:I,ReactCurrentOwner:O};function ie(){throw Error("act(...) is not supported in production builds of React.")}return xt.Children={map:pe,forEach:function(k,te,Le){pe(k,function(){te.apply(this,arguments)},Le)},count:function(k){var te=0;return pe(k,function(){te++}),te},toArray:function(k){return pe(k,function(te){return te})||[]},only:function(k){if(!C(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},xt.Component=y,xt.Fragment=n,xt.Profiler=l,xt.PureComponent=F,xt.StrictMode=r,xt.Suspense=m,xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ue,xt.act=ie,xt.cloneElement=function(k,te,Le){if(k==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+k+".");var Z=w({},k.props),he=k.key,Me=k.ref,_e=k._owner;if(te!=null){if(te.ref!==void 0&&(Me=te.ref,_e=O.current),te.key!==void 0&&(he=""+te.key),k.type&&k.type.defaultProps)var Re=k.type.defaultProps;for(Fe in te)Q.call(te,Fe)&&!j.hasOwnProperty(Fe)&&(Z[Fe]=te[Fe]===void 0&&Re!==void 0?Re[Fe]:te[Fe])}var Fe=arguments.length-2;if(Fe===1)Z.children=Le;else if(1<Fe){Re=Array(Fe);for(var Ze=0;Ze<Fe;Ze++)Re[Ze]=arguments[Ze+2];Z.children=Re}return{$$typeof:s,type:k.type,key:he,ref:Me,props:Z,_owner:_e}},xt.createContext=function(k){return k={$$typeof:u,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},k.Provider={$$typeof:d,_context:k},k.Consumer=k},xt.createElement=G,xt.createFactory=function(k){var te=G.bind(null,k);return te.type=k,te},xt.createRef=function(){return{current:null}},xt.forwardRef=function(k){return{$$typeof:h,render:k}},xt.isValidElement=C,xt.lazy=function(k){return{$$typeof:S,_payload:{_status:-1,_result:k},_init:H}},xt.memo=function(k,te){return{$$typeof:g,type:k,compare:te===void 0?null:te}},xt.startTransition=function(k){var te=I.transition;I.transition={};try{k()}finally{I.transition=te}},xt.unstable_act=ie,xt.useCallback=function(k,te){return le.current.useCallback(k,te)},xt.useContext=function(k){return le.current.useContext(k)},xt.useDebugValue=function(){},xt.useDeferredValue=function(k){return le.current.useDeferredValue(k)},xt.useEffect=function(k,te){return le.current.useEffect(k,te)},xt.useId=function(){return le.current.useId()},xt.useImperativeHandle=function(k,te,Le){return le.current.useImperativeHandle(k,te,Le)},xt.useInsertionEffect=function(k,te){return le.current.useInsertionEffect(k,te)},xt.useLayoutEffect=function(k,te){return le.current.useLayoutEffect(k,te)},xt.useMemo=function(k,te){return le.current.useMemo(k,te)},xt.useReducer=function(k,te,Le){return le.current.useReducer(k,te,Le)},xt.useRef=function(k){return le.current.useRef(k)},xt.useState=function(k){return le.current.useState(k)},xt.useSyncExternalStore=function(k,te,Le){return le.current.useSyncExternalStore(k,te,Le)},xt.useTransition=function(){return le.current.useTransition()},xt.version="18.3.1",xt}var kp;function $u(){return kp||(kp=1,Ed.exports=N0()),Ed.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jp;function C0(){if(jp)return La;jp=1;var s=$u(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,l=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function u(h,m,g){var S,_={},v=null,E=null;g!==void 0&&(v=""+g),m.key!==void 0&&(v=""+m.key),m.ref!==void 0&&(E=m.ref);for(S in m)r.call(m,S)&&!d.hasOwnProperty(S)&&(_[S]=m[S]);if(h&&h.defaultProps)for(S in m=h.defaultProps,m)_[S]===void 0&&(_[S]=m[S]);return{$$typeof:e,type:h,key:v,ref:E,props:_,_owner:l.current}}return La.Fragment=n,La.jsx=u,La.jsxs=u,La}var Op;function R0(){return Op||(Op=1,Sd.exports=C0()),Sd.exports}var a=R0(),Ee=$u();const nx=tx(Ee);var nl={},Md={exports:{}},Fn={},bd={exports:{}},wd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bp;function P0(){return Bp||(Bp=1,(function(s){function e(I,ue){var ie=I.length;I.push(ue);e:for(;0<ie;){var k=ie-1>>>1,te=I[k];if(0<l(te,ue))I[k]=ue,I[ie]=te,ie=k;else break e}}function n(I){return I.length===0?null:I[0]}function r(I){if(I.length===0)return null;var ue=I[0],ie=I.pop();if(ie!==ue){I[0]=ie;e:for(var k=0,te=I.length,Le=te>>>1;k<Le;){var Z=2*(k+1)-1,he=I[Z],Me=Z+1,_e=I[Me];if(0>l(he,ie))Me<te&&0>l(_e,he)?(I[k]=_e,I[Me]=ie,k=Me):(I[k]=he,I[Z]=ie,k=Z);else if(Me<te&&0>l(_e,ie))I[k]=_e,I[Me]=ie,k=Me;else break e}}return ue}function l(I,ue){var ie=I.sortIndex-ue.sortIndex;return ie!==0?ie:I.id-ue.id}if(typeof performance=="object"&&typeof performance.now=="function"){var d=performance;s.unstable_now=function(){return d.now()}}else{var u=Date,h=u.now();s.unstable_now=function(){return u.now()-h}}var m=[],g=[],S=1,_=null,v=3,E=!1,w=!1,b=!1,y=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,F=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function D(I){for(var ue=n(g);ue!==null;){if(ue.callback===null)r(g);else if(ue.startTime<=I)r(g),ue.sortIndex=ue.expirationTime,e(m,ue);else break;ue=n(g)}}function N(I){if(b=!1,D(I),!w)if(n(m)!==null)w=!0,H(Q);else{var ue=n(g);ue!==null&&le(N,ue.startTime-I)}}function Q(I,ue){w=!1,b&&(b=!1,p(G),G=-1),E=!0;var ie=v;try{for(D(ue),_=n(m);_!==null&&(!(_.expirationTime>ue)||I&&!V());){var k=_.callback;if(typeof k=="function"){_.callback=null,v=_.priorityLevel;var te=k(_.expirationTime<=ue);ue=s.unstable_now(),typeof te=="function"?_.callback=te:_===n(m)&&r(m),D(ue)}else r(m);_=n(m)}if(_!==null)var Le=!0;else{var Z=n(g);Z!==null&&le(N,Z.startTime-ue),Le=!1}return Le}finally{_=null,v=ie,E=!1}}var O=!1,j=null,G=-1,P=5,C=-1;function V(){return!(s.unstable_now()-C<P)}function se(){if(j!==null){var I=s.unstable_now();C=I;var ue=!0;try{ue=j(!0,I)}finally{ue?B():(O=!1,j=null)}}else O=!1}var B;if(typeof F=="function")B=function(){F(se)};else if(typeof MessageChannel<"u"){var fe=new MessageChannel,pe=fe.port2;fe.port1.onmessage=se,B=function(){pe.postMessage(null)}}else B=function(){y(se,0)};function H(I){j=I,O||(O=!0,B())}function le(I,ue){G=y(function(){I(s.unstable_now())},ue)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(I){I.callback=null},s.unstable_continueExecution=function(){w||E||(w=!0,H(Q))},s.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<I?Math.floor(1e3/I):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_getFirstCallbackNode=function(){return n(m)},s.unstable_next=function(I){switch(v){case 1:case 2:case 3:var ue=3;break;default:ue=v}var ie=v;v=ue;try{return I()}finally{v=ie}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(I,ue){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var ie=v;v=I;try{return ue()}finally{v=ie}},s.unstable_scheduleCallback=function(I,ue,ie){var k=s.unstable_now();switch(typeof ie=="object"&&ie!==null?(ie=ie.delay,ie=typeof ie=="number"&&0<ie?k+ie:k):ie=k,I){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=ie+te,I={id:S++,callback:ue,priorityLevel:I,startTime:ie,expirationTime:te,sortIndex:-1},ie>k?(I.sortIndex=ie,e(g,I),n(m)===null&&I===n(g)&&(b?(p(G),G=-1):b=!0,le(N,ie-k))):(I.sortIndex=te,e(m,I),w||E||(w=!0,H(Q))),I},s.unstable_shouldYield=V,s.unstable_wrapCallback=function(I){var ue=v;return function(){var ie=v;v=ue;try{return I.apply(this,arguments)}finally{v=ie}}}})(wd)),wd}var zp;function L0(){return zp||(zp=1,bd.exports=P0()),bd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vp;function D0(){if(Vp)return Fn;Vp=1;var s=$u(),e=L0();function n(t){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,l={};function d(t,i){u(t,i),u(t+"Capture",i)}function u(t,i){for(l[t]=i,t=0;t<i.length;t++)r.add(i[t])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),m=Object.prototype.hasOwnProperty,g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,S={},_={};function v(t){return m.call(_,t)?!0:m.call(S,t)?!1:g.test(t)?_[t]=!0:(S[t]=!0,!1)}function E(t,i,o,c){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function w(t,i,o,c){if(i===null||typeof i>"u"||E(t,i,o,c))return!0;if(c)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function b(t,i,o,c,f,x,M){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=f,this.mustUseProperty=o,this.propertyName=t,this.type=i,this.sanitizeURL=x,this.removeEmptyString=M}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){y[t]=new b(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var i=t[0];y[i]=new b(i,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){y[t]=new b(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){y[t]=new b(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){y[t]=new b(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){y[t]=new b(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){y[t]=new b(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){y[t]=new b(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){y[t]=new b(t,5,!1,t.toLowerCase(),null,!1,!1)});var p=/[\-:]([a-z])/g;function F(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var i=t.replace(p,F);y[i]=new b(i,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var i=t.replace(p,F);y[i]=new b(i,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var i=t.replace(p,F);y[i]=new b(i,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){y[t]=new b(t,1,!1,t.toLowerCase(),null,!1,!1)}),y.xlinkHref=new b("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){y[t]=new b(t,1,!1,t.toLowerCase(),null,!0,!0)});function D(t,i,o,c){var f=y.hasOwnProperty(i)?y[i]:null;(f!==null?f.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(w(i,o,f,c)&&(o=null),c||f===null?v(i)&&(o===null?t.removeAttribute(i):t.setAttribute(i,""+o)):f.mustUseProperty?t[f.propertyName]=o===null?f.type===3?!1:"":o:(i=f.attributeName,c=f.attributeNamespace,o===null?t.removeAttribute(i):(f=f.type,o=f===3||f===4&&o===!0?"":""+o,c?t.setAttributeNS(c,i,o):t.setAttribute(i,o))))}var N=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Q=Symbol.for("react.element"),O=Symbol.for("react.portal"),j=Symbol.for("react.fragment"),G=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),V=Symbol.for("react.context"),se=Symbol.for("react.forward_ref"),B=Symbol.for("react.suspense"),fe=Symbol.for("react.suspense_list"),pe=Symbol.for("react.memo"),H=Symbol.for("react.lazy"),le=Symbol.for("react.offscreen"),I=Symbol.iterator;function ue(t){return t===null||typeof t!="object"?null:(t=I&&t[I]||t["@@iterator"],typeof t=="function"?t:null)}var ie=Object.assign,k;function te(t){if(k===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);k=i&&i[1]||""}return`
`+k+t}var Le=!1;function Z(t,i){if(!t||Le)return"";Le=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(re){var c=re}Reflect.construct(t,[],i)}else{try{i.call()}catch(re){c=re}t.call(i.prototype)}else{try{throw Error()}catch(re){c=re}t()}}catch(re){if(re&&c&&typeof re.stack=="string"){for(var f=re.stack.split(`
`),x=c.stack.split(`
`),M=f.length-1,U=x.length-1;1<=M&&0<=U&&f[M]!==x[U];)U--;for(;1<=M&&0<=U;M--,U--)if(f[M]!==x[U]){if(M!==1||U!==1)do if(M--,U--,0>U||f[M]!==x[U]){var z=`
`+f[M].replace(" at new "," at ");return t.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",t.displayName)),z}while(1<=M&&0<=U);break}}}finally{Le=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?te(t):""}function he(t){switch(t.tag){case 5:return te(t.type);case 16:return te("Lazy");case 13:return te("Suspense");case 19:return te("SuspenseList");case 0:case 2:case 15:return t=Z(t.type,!1),t;case 11:return t=Z(t.type.render,!1),t;case 1:return t=Z(t.type,!0),t;default:return""}}function Me(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case j:return"Fragment";case O:return"Portal";case P:return"Profiler";case G:return"StrictMode";case B:return"Suspense";case fe:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case V:return(t.displayName||"Context")+".Consumer";case C:return(t._context.displayName||"Context")+".Provider";case se:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case pe:return i=t.displayName||null,i!==null?i:Me(t.type)||"Memo";case H:i=t._payload,t=t._init;try{return Me(t(i))}catch{}}return null}function _e(t){var i=t.type;switch(t.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=i.render,t=t.displayName||t.name||"",i.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Me(i);case 8:return i===G?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Re(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Fe(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ze(t){var i=Fe(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,i),c=""+t[i];if(!t.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var f=o.get,x=o.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return f.call(this)},set:function(M){c=""+M,x.call(this,M)}}),Object.defineProperty(t,i,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(M){c=""+M},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function Mt(t){t._valueTracker||(t._valueTracker=Ze(t))}function dt(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var o=i.getValue(),c="";return t&&(c=Fe(t)?t.checked?"true":"false":t.value),t=c,t!==o?(i.setValue(t),!0):!1}function Pt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function q(t,i){var o=i.checked;return ie({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function Yt(t,i){var o=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;o=Re(i.value!=null?i.value:o),t._wrapperState={initialChecked:c,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function ut(t,i){i=i.checked,i!=null&&D(t,"checked",i,!1)}function ot(t,i){ut(t,i);var o=Re(i.value),c=i.type;if(o!=null)c==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(c==="submit"||c==="reset"){t.removeAttribute("value");return}i.hasOwnProperty("value")?_t(t,i.type,o):i.hasOwnProperty("defaultValue")&&_t(t,i.type,Re(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(t.defaultChecked=!!i.defaultChecked)}function Ye(t,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+t._wrapperState.initialValue,o||i===t.value||(t.value=i),t.defaultValue=i}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function _t(t,i,o){(i!=="number"||Pt(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var We=Array.isArray;function L(t,i,o,c){if(t=t.options,i){i={};for(var f=0;f<o.length;f++)i["$"+o[f]]=!0;for(o=0;o<t.length;o++)f=i.hasOwnProperty("$"+t[o].value),t[o].selected!==f&&(t[o].selected=f),f&&c&&(t[o].defaultSelected=!0)}else{for(o=""+Re(o),i=null,f=0;f<t.length;f++){if(t[f].value===o){t[f].selected=!0,c&&(t[f].defaultSelected=!0);return}i!==null||t[f].disabled||(i=t[f])}i!==null&&(i.selected=!0)}}function T(t,i){if(i.dangerouslySetInnerHTML!=null)throw Error(n(91));return ie({},i,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function R(t,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(n(92));if(We(o)){if(1<o.length)throw Error(n(93));o=o[0]}i=o}i==null&&(i=""),o=i}t._wrapperState={initialValue:Re(o)}}function ce(t,i){var o=Re(i.value),c=Re(i.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),i.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),c!=null&&(t.defaultValue=""+c)}function xe(t){var i=t.textContent;i===t._wrapperState.initialValue&&i!==""&&i!==null&&(t.value=i)}function me(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ze(t,i){return t==null||t==="http://www.w3.org/1999/xhtml"?me(i):t==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Pe,ke=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,c,f){MSApp.execUnsafeLocalFunction(function(){return t(i,o,c,f)})}:t})(function(t,i){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=i;else{for(Pe=Pe||document.createElement("div"),Pe.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Pe.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;i.firstChild;)t.appendChild(i.firstChild)}});function lt(t,i){if(i){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=i;return}}t.textContent=i}var be={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ue=["Webkit","ms","Moz","O"];Object.keys(be).forEach(function(t){Ue.forEach(function(i){i=i+t.charAt(0).toUpperCase()+t.substring(1),be[i]=be[t]})});function Qe(t,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||be.hasOwnProperty(t)&&be[t]?(""+i).trim():i+"px"}function tt(t,i){t=t.style;for(var o in i)if(i.hasOwnProperty(o)){var c=o.indexOf("--")===0,f=Qe(o,i[o],c);o==="float"&&(o="cssFloat"),c?t.setProperty(o,f):t[o]=f}}var Oe=ie({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ht(t,i){if(i){if(Oe[t]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(n(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(n(61))}if(i.style!=null&&typeof i.style!="object")throw Error(n(62))}}function it(t,i){if(t.indexOf("-")===-1)return typeof i.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var bt=null;function X(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var De=null,de=null,$=null;function ge(t){if(t=ga(t)){if(typeof De!="function")throw Error(n(280));var i=t.stateNode;i&&(i=go(i),De(t.stateNode,t.type,i))}}function ve(t){de?$?$.push(t):$=[t]:de=t}function Ce(){if(de){var t=de,i=$;if($=de=null,ge(t),i)for(t=0;t<i.length;t++)ge(i[t])}}function ct(t,i){return t(i)}function St(){}var nt=!1;function Dt(t,i,o){if(nt)return t(i,o);nt=!0;try{return ct(t,i,o)}finally{nt=!1,(de!==null||$!==null)&&(St(),Ce())}}function At(t,i){var o=t.stateNode;if(o===null)return null;var c=go(o);if(c===null)return null;o=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(t=t.type,c=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!c;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(n(231,i,typeof o));return o}var Jt=!1;if(h)try{var Mn={};Object.defineProperty(Mn,"passive",{get:function(){Jt=!0}}),window.addEventListener("test",Mn,Mn),window.removeEventListener("test",Mn,Mn)}catch{Jt=!1}function pn(t,i,o,c,f,x,M,U,z){var re=Array.prototype.slice.call(arguments,3);try{i.apply(o,re)}catch(Se){this.onError(Se)}}var Wn=!1,_i=null,yi=!1,Qi=null,Ka={onError:function(t){Wn=!0,_i=t}};function ns(t,i,o,c,f,x,M,U,z){Wn=!1,_i=null,pn.apply(Ka,arguments)}function Za(t,i,o,c,f,x,M,U,z){if(ns.apply(this,arguments),Wn){if(Wn){var re=_i;Wn=!1,_i=null}else throw Error(n(198));yi||(yi=!0,Qi=re)}}function Si(t){var i=t,o=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(o=i.return),t=i.return;while(t)}return i.tag===3?o:null}function Qa(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function Ja(t){if(Si(t)!==t)throw Error(n(188))}function Hl(t){var i=t.alternate;if(!i){if(i=Si(t),i===null)throw Error(n(188));return i!==t?null:t}for(var o=t,c=i;;){var f=o.return;if(f===null)break;var x=f.alternate;if(x===null){if(c=f.return,c!==null){o=c;continue}break}if(f.child===x.child){for(x=f.child;x;){if(x===o)return Ja(f),t;if(x===c)return Ja(f),i;x=x.sibling}throw Error(n(188))}if(o.return!==c.return)o=f,c=x;else{for(var M=!1,U=f.child;U;){if(U===o){M=!0,o=f,c=x;break}if(U===c){M=!0,c=f,o=x;break}U=U.sibling}if(!M){for(U=x.child;U;){if(U===o){M=!0,o=x,c=f;break}if(U===c){M=!0,c=x,o=f;break}U=U.sibling}if(!M)throw Error(n(189))}}if(o.alternate!==c)throw Error(n(190))}if(o.tag!==3)throw Error(n(188));return o.stateNode.current===o?t:i}function A(t){return t=Hl(t),t!==null?Y(t):null}function Y(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var i=Y(t);if(i!==null)return i;t=t.sibling}return null}var ae=e.unstable_scheduleCallback,oe=e.unstable_cancelCallback,K=e.unstable_shouldYield,Ne=e.unstable_requestPaint,Te=e.unstable_now,Xe=e.unstable_getCurrentPriorityLevel,He=e.unstable_ImmediatePriority,rt=e.unstable_UserBlockingPriority,at=e.unstable_NormalPriority,qe=e.unstable_LowPriority,Et=e.unstable_IdlePriority,Lt=null,yt=null;function mn(t){if(yt&&typeof yt.onCommitFiberRoot=="function")try{yt.onCommitFiberRoot(Lt,t,void 0,(t.current.flags&128)===128)}catch{}}var ft=Math.clz32?Math.clz32:Nt,Ke=Math.log,si=Math.LN2;function Nt(t){return t>>>=0,t===0?32:31-(Ke(t)/si|0)|0}var xn=64,ai=4194304;function en(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Ei(t,i){var o=t.pendingLanes;if(o===0)return 0;var c=0,f=t.suspendedLanes,x=t.pingedLanes,M=o&268435455;if(M!==0){var U=M&~f;U!==0?c=en(U):(x&=M,x!==0&&(c=en(x)))}else M=o&~f,M!==0?c=en(M):x!==0&&(c=en(x));if(c===0)return 0;if(i!==0&&i!==c&&(i&f)===0&&(f=c&-c,x=i&-i,f>=x||f===16&&(x&4194240)!==0))return i;if((c&4)!==0&&(c|=o&16),i=t.entangledLanes,i!==0)for(t=t.entanglements,i&=c;0<i;)o=31-ft(i),f=1<<o,c|=t[o],i&=~f;return c}function jt(t,i){switch(t){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Xn(t,i){for(var o=t.suspendedLanes,c=t.pingedLanes,f=t.expirationTimes,x=t.pendingLanes;0<x;){var M=31-ft(x),U=1<<M,z=f[M];z===-1?((U&o)===0||(U&c)!==0)&&(f[M]=jt(U,i)):z<=i&&(t.expiredLanes|=U),x&=~U}}function Li(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function bn(){var t=xn;return xn<<=1,(xn&4194240)===0&&(xn=64),t}function qn(t){for(var i=[],o=0;31>o;o++)i.push(t);return i}function Nn(t,i,o){t.pendingLanes|=i,i!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,i=31-ft(i),t[i]=o}function eo(t,i){var o=t.pendingLanes&~i;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=i,t.mutableReadLanes&=i,t.entangledLanes&=i,i=t.entanglements;var c=t.eventTimes;for(t=t.expirationTimes;0<o;){var f=31-ft(o),x=1<<f;i[f]=0,c[f]=-1,t[f]=-1,o&=~x}}function Gl(t,i){var o=t.entangledLanes|=i;for(t=t.entanglements;o;){var c=31-ft(o),f=1<<c;f&i|t[c]&i&&(t[c]|=i),o&=~f}}var Ut=0;function pf(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var mf,Wl,xf,gf,vf,Xl=!1,to=[],Ji=null,er=null,tr=null,ta=new Map,na=new Map,nr=[],Kx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function _f(t,i){switch(t){case"focusin":case"focusout":Ji=null;break;case"dragenter":case"dragleave":er=null;break;case"mouseover":case"mouseout":tr=null;break;case"pointerover":case"pointerout":ta.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":na.delete(i.pointerId)}}function ia(t,i,o,c,f,x){return t===null||t.nativeEvent!==x?(t={blockedOn:i,domEventName:o,eventSystemFlags:c,nativeEvent:x,targetContainers:[f]},i!==null&&(i=ga(i),i!==null&&Wl(i)),t):(t.eventSystemFlags|=c,i=t.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),t)}function Zx(t,i,o,c,f){switch(i){case"focusin":return Ji=ia(Ji,t,i,o,c,f),!0;case"dragenter":return er=ia(er,t,i,o,c,f),!0;case"mouseover":return tr=ia(tr,t,i,o,c,f),!0;case"pointerover":var x=f.pointerId;return ta.set(x,ia(ta.get(x)||null,t,i,o,c,f)),!0;case"gotpointercapture":return x=f.pointerId,na.set(x,ia(na.get(x)||null,t,i,o,c,f)),!0}return!1}function yf(t){var i=Rr(t.target);if(i!==null){var o=Si(i);if(o!==null){if(i=o.tag,i===13){if(i=Qa(o),i!==null){t.blockedOn=i,vf(t.priority,function(){xf(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function no(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var o=$l(t.domEventName,t.eventSystemFlags,i[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var c=new o.constructor(o.type,o);bt=c,o.target.dispatchEvent(c),bt=null}else return i=ga(o),i!==null&&Wl(i),t.blockedOn=o,!1;i.shift()}return!0}function Sf(t,i,o){no(t)&&o.delete(i)}function Qx(){Xl=!1,Ji!==null&&no(Ji)&&(Ji=null),er!==null&&no(er)&&(er=null),tr!==null&&no(tr)&&(tr=null),ta.forEach(Sf),na.forEach(Sf)}function ra(t,i){t.blockedOn===i&&(t.blockedOn=null,Xl||(Xl=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Qx)))}function sa(t){function i(f){return ra(f,t)}if(0<to.length){ra(to[0],t);for(var o=1;o<to.length;o++){var c=to[o];c.blockedOn===t&&(c.blockedOn=null)}}for(Ji!==null&&ra(Ji,t),er!==null&&ra(er,t),tr!==null&&ra(tr,t),ta.forEach(i),na.forEach(i),o=0;o<nr.length;o++)c=nr[o],c.blockedOn===t&&(c.blockedOn=null);for(;0<nr.length&&(o=nr[0],o.blockedOn===null);)yf(o),o.blockedOn===null&&nr.shift()}var is=N.ReactCurrentBatchConfig,io=!0;function Jx(t,i,o,c){var f=Ut,x=is.transition;is.transition=null;try{Ut=1,ql(t,i,o,c)}finally{Ut=f,is.transition=x}}function eg(t,i,o,c){var f=Ut,x=is.transition;is.transition=null;try{Ut=4,ql(t,i,o,c)}finally{Ut=f,is.transition=x}}function ql(t,i,o,c){if(io){var f=$l(t,i,o,c);if(f===null)uc(t,i,c,ro,o),_f(t,c);else if(Zx(f,t,i,o,c))c.stopPropagation();else if(_f(t,c),i&4&&-1<Kx.indexOf(t)){for(;f!==null;){var x=ga(f);if(x!==null&&mf(x),x=$l(t,i,o,c),x===null&&uc(t,i,c,ro,o),x===f)break;f=x}f!==null&&c.stopPropagation()}else uc(t,i,c,null,o)}}var ro=null;function $l(t,i,o,c){if(ro=null,t=X(c),t=Rr(t),t!==null)if(i=Si(t),i===null)t=null;else if(o=i.tag,o===13){if(t=Qa(i),t!==null)return t;t=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null);return ro=t,null}function Ef(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Xe()){case He:return 1;case rt:return 4;case at:case qe:return 16;case Et:return 536870912;default:return 16}default:return 16}}var ir=null,Yl=null,so=null;function Mf(){if(so)return so;var t,i=Yl,o=i.length,c,f="value"in ir?ir.value:ir.textContent,x=f.length;for(t=0;t<o&&i[t]===f[t];t++);var M=o-t;for(c=1;c<=M&&i[o-c]===f[x-c];c++);return so=f.slice(t,1<c?1-c:void 0)}function ao(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function oo(){return!0}function bf(){return!1}function On(t){function i(o,c,f,x,M){this._reactName=o,this._targetInst=f,this.type=c,this.nativeEvent=x,this.target=M,this.currentTarget=null;for(var U in t)t.hasOwnProperty(U)&&(o=t[U],this[U]=o?o(x):x[U]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?oo:bf,this.isPropagationStopped=bf,this}return ie(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=oo)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=oo)},persist:function(){},isPersistent:oo}),i}var rs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Kl=On(rs),aa=ie({},rs,{view:0,detail:0}),tg=On(aa),Zl,Ql,oa,lo=ie({},aa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ec,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==oa&&(oa&&t.type==="mousemove"?(Zl=t.screenX-oa.screenX,Ql=t.screenY-oa.screenY):Ql=Zl=0,oa=t),Zl)},movementY:function(t){return"movementY"in t?t.movementY:Ql}}),wf=On(lo),ng=ie({},lo,{dataTransfer:0}),ig=On(ng),rg=ie({},aa,{relatedTarget:0}),Jl=On(rg),sg=ie({},rs,{animationName:0,elapsedTime:0,pseudoElement:0}),ag=On(sg),og=ie({},rs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),lg=On(og),cg=ie({},rs,{data:0}),Tf=On(cg),dg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ug={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function hg(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=fg[t])?!!i[t]:!1}function ec(){return hg}var pg=ie({},aa,{key:function(t){if(t.key){var i=dg[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=ao(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ug[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ec,charCode:function(t){return t.type==="keypress"?ao(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ao(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),mg=On(pg),xg=ie({},lo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Af=On(xg),gg=ie({},aa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ec}),vg=On(gg),_g=ie({},rs,{propertyName:0,elapsedTime:0,pseudoElement:0}),yg=On(_g),Sg=ie({},lo,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Eg=On(Sg),Mg=[9,13,27,32],tc=h&&"CompositionEvent"in window,la=null;h&&"documentMode"in document&&(la=document.documentMode);var bg=h&&"TextEvent"in window&&!la,Nf=h&&(!tc||la&&8<la&&11>=la),Cf=" ",Rf=!1;function Pf(t,i){switch(t){case"keyup":return Mg.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Lf(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ss=!1;function wg(t,i){switch(t){case"compositionend":return Lf(i);case"keypress":return i.which!==32?null:(Rf=!0,Cf);case"textInput":return t=i.data,t===Cf&&Rf?null:t;default:return null}}function Tg(t,i){if(ss)return t==="compositionend"||!tc&&Pf(t,i)?(t=Mf(),so=Yl=ir=null,ss=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Nf&&i.locale!=="ko"?null:i.data;default:return null}}var Ag={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Df(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!Ag[t.type]:i==="textarea"}function Ff(t,i,o,c){ve(c),i=po(i,"onChange"),0<i.length&&(o=new Kl("onChange","change",null,o,c),t.push({event:o,listeners:i}))}var ca=null,da=null;function Ng(t){Qf(t,0)}function co(t){var i=ds(t);if(dt(i))return t}function Cg(t,i){if(t==="change")return i}var If=!1;if(h){var nc;if(h){var ic="oninput"in document;if(!ic){var Uf=document.createElement("div");Uf.setAttribute("oninput","return;"),ic=typeof Uf.oninput=="function"}nc=ic}else nc=!1;If=nc&&(!document.documentMode||9<document.documentMode)}function kf(){ca&&(ca.detachEvent("onpropertychange",jf),da=ca=null)}function jf(t){if(t.propertyName==="value"&&co(da)){var i=[];Ff(i,da,t,X(t)),Dt(Ng,i)}}function Rg(t,i,o){t==="focusin"?(kf(),ca=i,da=o,ca.attachEvent("onpropertychange",jf)):t==="focusout"&&kf()}function Pg(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return co(da)}function Lg(t,i){if(t==="click")return co(i)}function Dg(t,i){if(t==="input"||t==="change")return co(i)}function Fg(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var oi=typeof Object.is=="function"?Object.is:Fg;function ua(t,i){if(oi(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var o=Object.keys(t),c=Object.keys(i);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var f=o[c];if(!m.call(i,f)||!oi(t[f],i[f]))return!1}return!0}function Of(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Bf(t,i){var o=Of(t);t=0;for(var c;o;){if(o.nodeType===3){if(c=t+o.textContent.length,t<=i&&c>=i)return{node:o,offset:i-t};t=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Of(o)}}function zf(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?zf(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function Vf(){for(var t=window,i=Pt();i instanceof t.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)t=i.contentWindow;else break;i=Pt(t.document)}return i}function rc(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}function Ig(t){var i=Vf(),o=t.focusedElem,c=t.selectionRange;if(i!==o&&o&&o.ownerDocument&&zf(o.ownerDocument.documentElement,o)){if(c!==null&&rc(o)){if(i=c.start,t=c.end,t===void 0&&(t=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(t,o.value.length);else if(t=(i=o.ownerDocument||document)&&i.defaultView||window,t.getSelection){t=t.getSelection();var f=o.textContent.length,x=Math.min(c.start,f);c=c.end===void 0?x:Math.min(c.end,f),!t.extend&&x>c&&(f=c,c=x,x=f),f=Bf(o,x);var M=Bf(o,c);f&&M&&(t.rangeCount!==1||t.anchorNode!==f.node||t.anchorOffset!==f.offset||t.focusNode!==M.node||t.focusOffset!==M.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),t.removeAllRanges(),x>c?(t.addRange(i),t.extend(M.node,M.offset)):(i.setEnd(M.node,M.offset),t.addRange(i)))}}for(i=[],t=o;t=t.parentNode;)t.nodeType===1&&i.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)t=i[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Ug=h&&"documentMode"in document&&11>=document.documentMode,as=null,sc=null,fa=null,ac=!1;function Hf(t,i,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;ac||as==null||as!==Pt(c)||(c=as,"selectionStart"in c&&rc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),fa&&ua(fa,c)||(fa=c,c=po(sc,"onSelect"),0<c.length&&(i=new Kl("onSelect","select",null,i,o),t.push({event:i,listeners:c}),i.target=as)))}function uo(t,i){var o={};return o[t.toLowerCase()]=i.toLowerCase(),o["Webkit"+t]="webkit"+i,o["Moz"+t]="moz"+i,o}var os={animationend:uo("Animation","AnimationEnd"),animationiteration:uo("Animation","AnimationIteration"),animationstart:uo("Animation","AnimationStart"),transitionend:uo("Transition","TransitionEnd")},oc={},Gf={};h&&(Gf=document.createElement("div").style,"AnimationEvent"in window||(delete os.animationend.animation,delete os.animationiteration.animation,delete os.animationstart.animation),"TransitionEvent"in window||delete os.transitionend.transition);function fo(t){if(oc[t])return oc[t];if(!os[t])return t;var i=os[t],o;for(o in i)if(i.hasOwnProperty(o)&&o in Gf)return oc[t]=i[o];return t}var Wf=fo("animationend"),Xf=fo("animationiteration"),qf=fo("animationstart"),$f=fo("transitionend"),Yf=new Map,Kf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function rr(t,i){Yf.set(t,i),d(i,[t])}for(var lc=0;lc<Kf.length;lc++){var cc=Kf[lc],kg=cc.toLowerCase(),jg=cc[0].toUpperCase()+cc.slice(1);rr(kg,"on"+jg)}rr(Wf,"onAnimationEnd"),rr(Xf,"onAnimationIteration"),rr(qf,"onAnimationStart"),rr("dblclick","onDoubleClick"),rr("focusin","onFocus"),rr("focusout","onBlur"),rr($f,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),d("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),d("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),d("onBeforeInput",["compositionend","keypress","textInput","paste"]),d("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),d("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),d("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ha="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Og=new Set("cancel close invalid load scroll toggle".split(" ").concat(ha));function Zf(t,i,o){var c=t.type||"unknown-event";t.currentTarget=o,Za(c,i,void 0,t),t.currentTarget=null}function Qf(t,i){i=(i&4)!==0;for(var o=0;o<t.length;o++){var c=t[o],f=c.event;c=c.listeners;e:{var x=void 0;if(i)for(var M=c.length-1;0<=M;M--){var U=c[M],z=U.instance,re=U.currentTarget;if(U=U.listener,z!==x&&f.isPropagationStopped())break e;Zf(f,U,re),x=z}else for(M=0;M<c.length;M++){if(U=c[M],z=U.instance,re=U.currentTarget,U=U.listener,z!==x&&f.isPropagationStopped())break e;Zf(f,U,re),x=z}}}if(yi)throw t=Qi,yi=!1,Qi=null,t}function Bt(t,i){var o=i[gc];o===void 0&&(o=i[gc]=new Set);var c=t+"__bubble";o.has(c)||(Jf(i,t,2,!1),o.add(c))}function dc(t,i,o){var c=0;i&&(c|=4),Jf(o,t,c,i)}var ho="_reactListening"+Math.random().toString(36).slice(2);function pa(t){if(!t[ho]){t[ho]=!0,r.forEach(function(o){o!=="selectionchange"&&(Og.has(o)||dc(o,!1,t),dc(o,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[ho]||(i[ho]=!0,dc("selectionchange",!1,i))}}function Jf(t,i,o,c){switch(Ef(i)){case 1:var f=Jx;break;case 4:f=eg;break;default:f=ql}o=f.bind(null,i,o,t),f=void 0,!Jt||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),c?f!==void 0?t.addEventListener(i,o,{capture:!0,passive:f}):t.addEventListener(i,o,!0):f!==void 0?t.addEventListener(i,o,{passive:f}):t.addEventListener(i,o,!1)}function uc(t,i,o,c,f){var x=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var M=c.tag;if(M===3||M===4){var U=c.stateNode.containerInfo;if(U===f||U.nodeType===8&&U.parentNode===f)break;if(M===4)for(M=c.return;M!==null;){var z=M.tag;if((z===3||z===4)&&(z=M.stateNode.containerInfo,z===f||z.nodeType===8&&z.parentNode===f))return;M=M.return}for(;U!==null;){if(M=Rr(U),M===null)return;if(z=M.tag,z===5||z===6){c=x=M;continue e}U=U.parentNode}}c=c.return}Dt(function(){var re=x,Se=X(o),we=[];e:{var ye=Yf.get(t);if(ye!==void 0){var je=Kl,Ve=t;switch(t){case"keypress":if(ao(o)===0)break e;case"keydown":case"keyup":je=mg;break;case"focusin":Ve="focus",je=Jl;break;case"focusout":Ve="blur",je=Jl;break;case"beforeblur":case"afterblur":je=Jl;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":je=wf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":je=ig;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":je=vg;break;case Wf:case Xf:case qf:je=ag;break;case $f:je=yg;break;case"scroll":je=tg;break;case"wheel":je=Eg;break;case"copy":case"cut":case"paste":je=lg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":je=Af}var Ge=(i&4)!==0,$t=!Ge&&t==="scroll",J=Ge?ye!==null?ye+"Capture":null:ye;Ge=[];for(var W=re,ee;W!==null;){ee=W;var Ae=ee.stateNode;if(ee.tag===5&&Ae!==null&&(ee=Ae,J!==null&&(Ae=At(W,J),Ae!=null&&Ge.push(ma(W,Ae,ee)))),$t)break;W=W.return}0<Ge.length&&(ye=new je(ye,Ve,null,o,Se),we.push({event:ye,listeners:Ge}))}}if((i&7)===0){e:{if(ye=t==="mouseover"||t==="pointerover",je=t==="mouseout"||t==="pointerout",ye&&o!==bt&&(Ve=o.relatedTarget||o.fromElement)&&(Rr(Ve)||Ve[Di]))break e;if((je||ye)&&(ye=Se.window===Se?Se:(ye=Se.ownerDocument)?ye.defaultView||ye.parentWindow:window,je?(Ve=o.relatedTarget||o.toElement,je=re,Ve=Ve?Rr(Ve):null,Ve!==null&&($t=Si(Ve),Ve!==$t||Ve.tag!==5&&Ve.tag!==6)&&(Ve=null)):(je=null,Ve=re),je!==Ve)){if(Ge=wf,Ae="onMouseLeave",J="onMouseEnter",W="mouse",(t==="pointerout"||t==="pointerover")&&(Ge=Af,Ae="onPointerLeave",J="onPointerEnter",W="pointer"),$t=je==null?ye:ds(je),ee=Ve==null?ye:ds(Ve),ye=new Ge(Ae,W+"leave",je,o,Se),ye.target=$t,ye.relatedTarget=ee,Ae=null,Rr(Se)===re&&(Ge=new Ge(J,W+"enter",Ve,o,Se),Ge.target=ee,Ge.relatedTarget=$t,Ae=Ge),$t=Ae,je&&Ve)t:{for(Ge=je,J=Ve,W=0,ee=Ge;ee;ee=ls(ee))W++;for(ee=0,Ae=J;Ae;Ae=ls(Ae))ee++;for(;0<W-ee;)Ge=ls(Ge),W--;for(;0<ee-W;)J=ls(J),ee--;for(;W--;){if(Ge===J||J!==null&&Ge===J.alternate)break t;Ge=ls(Ge),J=ls(J)}Ge=null}else Ge=null;je!==null&&eh(we,ye,je,Ge,!1),Ve!==null&&$t!==null&&eh(we,$t,Ve,Ge,!0)}}e:{if(ye=re?ds(re):window,je=ye.nodeName&&ye.nodeName.toLowerCase(),je==="select"||je==="input"&&ye.type==="file")var $e=Cg;else if(Df(ye))if(If)$e=Dg;else{$e=Pg;var Je=Rg}else(je=ye.nodeName)&&je.toLowerCase()==="input"&&(ye.type==="checkbox"||ye.type==="radio")&&($e=Lg);if($e&&($e=$e(t,re))){Ff(we,$e,o,Se);break e}Je&&Je(t,ye,re),t==="focusout"&&(Je=ye._wrapperState)&&Je.controlled&&ye.type==="number"&&_t(ye,"number",ye.value)}switch(Je=re?ds(re):window,t){case"focusin":(Df(Je)||Je.contentEditable==="true")&&(as=Je,sc=re,fa=null);break;case"focusout":fa=sc=as=null;break;case"mousedown":ac=!0;break;case"contextmenu":case"mouseup":case"dragend":ac=!1,Hf(we,o,Se);break;case"selectionchange":if(Ug)break;case"keydown":case"keyup":Hf(we,o,Se)}var et;if(tc)e:{switch(t){case"compositionstart":var st="onCompositionStart";break e;case"compositionend":st="onCompositionEnd";break e;case"compositionupdate":st="onCompositionUpdate";break e}st=void 0}else ss?Pf(t,o)&&(st="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(st="onCompositionStart");st&&(Nf&&o.locale!=="ko"&&(ss||st!=="onCompositionStart"?st==="onCompositionEnd"&&ss&&(et=Mf()):(ir=Se,Yl="value"in ir?ir.value:ir.textContent,ss=!0)),Je=po(re,st),0<Je.length&&(st=new Tf(st,t,null,o,Se),we.push({event:st,listeners:Je}),et?st.data=et:(et=Lf(o),et!==null&&(st.data=et)))),(et=bg?wg(t,o):Tg(t,o))&&(re=po(re,"onBeforeInput"),0<re.length&&(Se=new Tf("onBeforeInput","beforeinput",null,o,Se),we.push({event:Se,listeners:re}),Se.data=et))}Qf(we,i)})}function ma(t,i,o){return{instance:t,listener:i,currentTarget:o}}function po(t,i){for(var o=i+"Capture",c=[];t!==null;){var f=t,x=f.stateNode;f.tag===5&&x!==null&&(f=x,x=At(t,o),x!=null&&c.unshift(ma(t,x,f)),x=At(t,i),x!=null&&c.push(ma(t,x,f))),t=t.return}return c}function ls(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function eh(t,i,o,c,f){for(var x=i._reactName,M=[];o!==null&&o!==c;){var U=o,z=U.alternate,re=U.stateNode;if(z!==null&&z===c)break;U.tag===5&&re!==null&&(U=re,f?(z=At(o,x),z!=null&&M.unshift(ma(o,z,U))):f||(z=At(o,x),z!=null&&M.push(ma(o,z,U)))),o=o.return}M.length!==0&&t.push({event:i,listeners:M})}var Bg=/\r\n?/g,zg=/\u0000|\uFFFD/g;function th(t){return(typeof t=="string"?t:""+t).replace(Bg,`
`).replace(zg,"")}function mo(t,i,o){if(i=th(i),th(t)!==i&&o)throw Error(n(425))}function xo(){}var fc=null,hc=null;function pc(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var mc=typeof setTimeout=="function"?setTimeout:void 0,Vg=typeof clearTimeout=="function"?clearTimeout:void 0,nh=typeof Promise=="function"?Promise:void 0,Hg=typeof queueMicrotask=="function"?queueMicrotask:typeof nh<"u"?function(t){return nh.resolve(null).then(t).catch(Gg)}:mc;function Gg(t){setTimeout(function(){throw t})}function xc(t,i){var o=i,c=0;do{var f=o.nextSibling;if(t.removeChild(o),f&&f.nodeType===8)if(o=f.data,o==="/$"){if(c===0){t.removeChild(f),sa(i);return}c--}else o!=="$"&&o!=="$?"&&o!=="$!"||c++;o=f}while(o);sa(i)}function sr(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return t}function ih(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return t;i--}else o==="/$"&&i++}t=t.previousSibling}return null}var cs=Math.random().toString(36).slice(2),Mi="__reactFiber$"+cs,xa="__reactProps$"+cs,Di="__reactContainer$"+cs,gc="__reactEvents$"+cs,Wg="__reactListeners$"+cs,Xg="__reactHandles$"+cs;function Rr(t){var i=t[Mi];if(i)return i;for(var o=t.parentNode;o;){if(i=o[Di]||o[Mi]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(t=ih(t);t!==null;){if(o=t[Mi])return o;t=ih(t)}return i}t=o,o=t.parentNode}return null}function ga(t){return t=t[Mi]||t[Di],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ds(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function go(t){return t[xa]||null}var vc=[],us=-1;function ar(t){return{current:t}}function zt(t){0>us||(t.current=vc[us],vc[us]=null,us--)}function Ot(t,i){us++,vc[us]=t.current,t.current=i}var or={},gn=ar(or),Cn=ar(!1),Pr=or;function fs(t,i){var o=t.type.contextTypes;if(!o)return or;var c=t.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var f={},x;for(x in o)f[x]=i[x];return c&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=f),f}function Rn(t){return t=t.childContextTypes,t!=null}function vo(){zt(Cn),zt(gn)}function rh(t,i,o){if(gn.current!==or)throw Error(n(168));Ot(gn,i),Ot(Cn,o)}function sh(t,i,o){var c=t.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return o;c=c.getChildContext();for(var f in c)if(!(f in i))throw Error(n(108,_e(t)||"Unknown",f));return ie({},o,c)}function _o(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||or,Pr=gn.current,Ot(gn,t),Ot(Cn,Cn.current),!0}function ah(t,i,o){var c=t.stateNode;if(!c)throw Error(n(169));o?(t=sh(t,i,Pr),c.__reactInternalMemoizedMergedChildContext=t,zt(Cn),zt(gn),Ot(gn,t)):zt(Cn),Ot(Cn,o)}var Fi=null,yo=!1,_c=!1;function oh(t){Fi===null?Fi=[t]:Fi.push(t)}function qg(t){yo=!0,oh(t)}function lr(){if(!_c&&Fi!==null){_c=!0;var t=0,i=Ut;try{var o=Fi;for(Ut=1;t<o.length;t++){var c=o[t];do c=c(!0);while(c!==null)}Fi=null,yo=!1}catch(f){throw Fi!==null&&(Fi=Fi.slice(t+1)),ae(He,lr),f}finally{Ut=i,_c=!1}}return null}var hs=[],ps=0,So=null,Eo=0,$n=[],Yn=0,Lr=null,Ii=1,Ui="";function Dr(t,i){hs[ps++]=Eo,hs[ps++]=So,So=t,Eo=i}function lh(t,i,o){$n[Yn++]=Ii,$n[Yn++]=Ui,$n[Yn++]=Lr,Lr=t;var c=Ii;t=Ui;var f=32-ft(c)-1;c&=~(1<<f),o+=1;var x=32-ft(i)+f;if(30<x){var M=f-f%5;x=(c&(1<<M)-1).toString(32),c>>=M,f-=M,Ii=1<<32-ft(i)+f|o<<f|c,Ui=x+t}else Ii=1<<x|o<<f|c,Ui=t}function yc(t){t.return!==null&&(Dr(t,1),lh(t,1,0))}function Sc(t){for(;t===So;)So=hs[--ps],hs[ps]=null,Eo=hs[--ps],hs[ps]=null;for(;t===Lr;)Lr=$n[--Yn],$n[Yn]=null,Ui=$n[--Yn],$n[Yn]=null,Ii=$n[--Yn],$n[Yn]=null}var Bn=null,zn=null,Vt=!1,li=null;function ch(t,i){var o=Jn(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=t,i=t.deletions,i===null?(t.deletions=[o],t.flags|=16):i.push(o)}function dh(t,i){switch(t.tag){case 5:var o=t.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(t.stateNode=i,Bn=t,zn=sr(i.firstChild),!0):!1;case 6:return i=t.pendingProps===""||i.nodeType!==3?null:i,i!==null?(t.stateNode=i,Bn=t,zn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=Lr!==null?{id:Ii,overflow:Ui}:null,t.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=Jn(18,null,null,0),o.stateNode=i,o.return=t,t.child=o,Bn=t,zn=null,!0):!1;default:return!1}}function Ec(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Mc(t){if(Vt){var i=zn;if(i){var o=i;if(!dh(t,i)){if(Ec(t))throw Error(n(418));i=sr(o.nextSibling);var c=Bn;i&&dh(t,i)?ch(c,o):(t.flags=t.flags&-4097|2,Vt=!1,Bn=t)}}else{if(Ec(t))throw Error(n(418));t.flags=t.flags&-4097|2,Vt=!1,Bn=t}}}function uh(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Bn=t}function Mo(t){if(t!==Bn)return!1;if(!Vt)return uh(t),Vt=!0,!1;var i;if((i=t.tag!==3)&&!(i=t.tag!==5)&&(i=t.type,i=i!=="head"&&i!=="body"&&!pc(t.type,t.memoizedProps)),i&&(i=zn)){if(Ec(t))throw fh(),Error(n(418));for(;i;)ch(t,i),i=sr(i.nextSibling)}if(uh(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,i=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(i===0){zn=sr(t.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}t=t.nextSibling}zn=null}}else zn=Bn?sr(t.stateNode.nextSibling):null;return!0}function fh(){for(var t=zn;t;)t=sr(t.nextSibling)}function ms(){zn=Bn=null,Vt=!1}function bc(t){li===null?li=[t]:li.push(t)}var $g=N.ReactCurrentBatchConfig;function va(t,i,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(n(309));var c=o.stateNode}if(!c)throw Error(n(147,t));var f=c,x=""+t;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===x?i.ref:(i=function(M){var U=f.refs;M===null?delete U[x]:U[x]=M},i._stringRef=x,i)}if(typeof t!="string")throw Error(n(284));if(!o._owner)throw Error(n(290,t))}return t}function bo(t,i){throw t=Object.prototype.toString.call(i),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t))}function hh(t){var i=t._init;return i(t._payload)}function ph(t){function i(J,W){if(t){var ee=J.deletions;ee===null?(J.deletions=[W],J.flags|=16):ee.push(W)}}function o(J,W){if(!t)return null;for(;W!==null;)i(J,W),W=W.sibling;return null}function c(J,W){for(J=new Map;W!==null;)W.key!==null?J.set(W.key,W):J.set(W.index,W),W=W.sibling;return J}function f(J,W){return J=xr(J,W),J.index=0,J.sibling=null,J}function x(J,W,ee){return J.index=ee,t?(ee=J.alternate,ee!==null?(ee=ee.index,ee<W?(J.flags|=2,W):ee):(J.flags|=2,W)):(J.flags|=1048576,W)}function M(J){return t&&J.alternate===null&&(J.flags|=2),J}function U(J,W,ee,Ae){return W===null||W.tag!==6?(W=md(ee,J.mode,Ae),W.return=J,W):(W=f(W,ee),W.return=J,W)}function z(J,W,ee,Ae){var $e=ee.type;return $e===j?Se(J,W,ee.props.children,Ae,ee.key):W!==null&&(W.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===H&&hh($e)===W.type)?(Ae=f(W,ee.props),Ae.ref=va(J,W,ee),Ae.return=J,Ae):(Ae=$o(ee.type,ee.key,ee.props,null,J.mode,Ae),Ae.ref=va(J,W,ee),Ae.return=J,Ae)}function re(J,W,ee,Ae){return W===null||W.tag!==4||W.stateNode.containerInfo!==ee.containerInfo||W.stateNode.implementation!==ee.implementation?(W=xd(ee,J.mode,Ae),W.return=J,W):(W=f(W,ee.children||[]),W.return=J,W)}function Se(J,W,ee,Ae,$e){return W===null||W.tag!==7?(W=zr(ee,J.mode,Ae,$e),W.return=J,W):(W=f(W,ee),W.return=J,W)}function we(J,W,ee){if(typeof W=="string"&&W!==""||typeof W=="number")return W=md(""+W,J.mode,ee),W.return=J,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case Q:return ee=$o(W.type,W.key,W.props,null,J.mode,ee),ee.ref=va(J,null,W),ee.return=J,ee;case O:return W=xd(W,J.mode,ee),W.return=J,W;case H:var Ae=W._init;return we(J,Ae(W._payload),ee)}if(We(W)||ue(W))return W=zr(W,J.mode,ee,null),W.return=J,W;bo(J,W)}return null}function ye(J,W,ee,Ae){var $e=W!==null?W.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number")return $e!==null?null:U(J,W,""+ee,Ae);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case Q:return ee.key===$e?z(J,W,ee,Ae):null;case O:return ee.key===$e?re(J,W,ee,Ae):null;case H:return $e=ee._init,ye(J,W,$e(ee._payload),Ae)}if(We(ee)||ue(ee))return $e!==null?null:Se(J,W,ee,Ae,null);bo(J,ee)}return null}function je(J,W,ee,Ae,$e){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return J=J.get(ee)||null,U(W,J,""+Ae,$e);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case Q:return J=J.get(Ae.key===null?ee:Ae.key)||null,z(W,J,Ae,$e);case O:return J=J.get(Ae.key===null?ee:Ae.key)||null,re(W,J,Ae,$e);case H:var Je=Ae._init;return je(J,W,ee,Je(Ae._payload),$e)}if(We(Ae)||ue(Ae))return J=J.get(ee)||null,Se(W,J,Ae,$e,null);bo(W,Ae)}return null}function Ve(J,W,ee,Ae){for(var $e=null,Je=null,et=W,st=W=0,cn=null;et!==null&&st<ee.length;st++){et.index>st?(cn=et,et=null):cn=et.sibling;var Ct=ye(J,et,ee[st],Ae);if(Ct===null){et===null&&(et=cn);break}t&&et&&Ct.alternate===null&&i(J,et),W=x(Ct,W,st),Je===null?$e=Ct:Je.sibling=Ct,Je=Ct,et=cn}if(st===ee.length)return o(J,et),Vt&&Dr(J,st),$e;if(et===null){for(;st<ee.length;st++)et=we(J,ee[st],Ae),et!==null&&(W=x(et,W,st),Je===null?$e=et:Je.sibling=et,Je=et);return Vt&&Dr(J,st),$e}for(et=c(J,et);st<ee.length;st++)cn=je(et,J,st,ee[st],Ae),cn!==null&&(t&&cn.alternate!==null&&et.delete(cn.key===null?st:cn.key),W=x(cn,W,st),Je===null?$e=cn:Je.sibling=cn,Je=cn);return t&&et.forEach(function(gr){return i(J,gr)}),Vt&&Dr(J,st),$e}function Ge(J,W,ee,Ae){var $e=ue(ee);if(typeof $e!="function")throw Error(n(150));if(ee=$e.call(ee),ee==null)throw Error(n(151));for(var Je=$e=null,et=W,st=W=0,cn=null,Ct=ee.next();et!==null&&!Ct.done;st++,Ct=ee.next()){et.index>st?(cn=et,et=null):cn=et.sibling;var gr=ye(J,et,Ct.value,Ae);if(gr===null){et===null&&(et=cn);break}t&&et&&gr.alternate===null&&i(J,et),W=x(gr,W,st),Je===null?$e=gr:Je.sibling=gr,Je=gr,et=cn}if(Ct.done)return o(J,et),Vt&&Dr(J,st),$e;if(et===null){for(;!Ct.done;st++,Ct=ee.next())Ct=we(J,Ct.value,Ae),Ct!==null&&(W=x(Ct,W,st),Je===null?$e=Ct:Je.sibling=Ct,Je=Ct);return Vt&&Dr(J,st),$e}for(et=c(J,et);!Ct.done;st++,Ct=ee.next())Ct=je(et,J,st,Ct.value,Ae),Ct!==null&&(t&&Ct.alternate!==null&&et.delete(Ct.key===null?st:Ct.key),W=x(Ct,W,st),Je===null?$e=Ct:Je.sibling=Ct,Je=Ct);return t&&et.forEach(function(A0){return i(J,A0)}),Vt&&Dr(J,st),$e}function $t(J,W,ee,Ae){if(typeof ee=="object"&&ee!==null&&ee.type===j&&ee.key===null&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case Q:e:{for(var $e=ee.key,Je=W;Je!==null;){if(Je.key===$e){if($e=ee.type,$e===j){if(Je.tag===7){o(J,Je.sibling),W=f(Je,ee.props.children),W.return=J,J=W;break e}}else if(Je.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===H&&hh($e)===Je.type){o(J,Je.sibling),W=f(Je,ee.props),W.ref=va(J,Je,ee),W.return=J,J=W;break e}o(J,Je);break}else i(J,Je);Je=Je.sibling}ee.type===j?(W=zr(ee.props.children,J.mode,Ae,ee.key),W.return=J,J=W):(Ae=$o(ee.type,ee.key,ee.props,null,J.mode,Ae),Ae.ref=va(J,W,ee),Ae.return=J,J=Ae)}return M(J);case O:e:{for(Je=ee.key;W!==null;){if(W.key===Je)if(W.tag===4&&W.stateNode.containerInfo===ee.containerInfo&&W.stateNode.implementation===ee.implementation){o(J,W.sibling),W=f(W,ee.children||[]),W.return=J,J=W;break e}else{o(J,W);break}else i(J,W);W=W.sibling}W=xd(ee,J.mode,Ae),W.return=J,J=W}return M(J);case H:return Je=ee._init,$t(J,W,Je(ee._payload),Ae)}if(We(ee))return Ve(J,W,ee,Ae);if(ue(ee))return Ge(J,W,ee,Ae);bo(J,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"?(ee=""+ee,W!==null&&W.tag===6?(o(J,W.sibling),W=f(W,ee),W.return=J,J=W):(o(J,W),W=md(ee,J.mode,Ae),W.return=J,J=W),M(J)):o(J,W)}return $t}var xs=ph(!0),mh=ph(!1),wo=ar(null),To=null,gs=null,wc=null;function Tc(){wc=gs=To=null}function Ac(t){var i=wo.current;zt(wo),t._currentValue=i}function Nc(t,i,o){for(;t!==null;){var c=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),t===o)break;t=t.return}}function vs(t,i){To=t,wc=gs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&i)!==0&&(Pn=!0),t.firstContext=null)}function Kn(t){var i=t._currentValue;if(wc!==t)if(t={context:t,memoizedValue:i,next:null},gs===null){if(To===null)throw Error(n(308));gs=t,To.dependencies={lanes:0,firstContext:t}}else gs=gs.next=t;return i}var Fr=null;function Cc(t){Fr===null?Fr=[t]:Fr.push(t)}function xh(t,i,o,c){var f=i.interleaved;return f===null?(o.next=o,Cc(i)):(o.next=f.next,f.next=o),i.interleaved=o,ki(t,c)}function ki(t,i){t.lanes|=i;var o=t.alternate;for(o!==null&&(o.lanes|=i),o=t,t=t.return;t!==null;)t.childLanes|=i,o=t.alternate,o!==null&&(o.childLanes|=i),o=t,t=t.return;return o.tag===3?o.stateNode:null}var cr=!1;function Rc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function gh(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function ji(t,i){return{eventTime:t,lane:i,tag:0,payload:null,callback:null,next:null}}function dr(t,i,o){var c=t.updateQueue;if(c===null)return null;if(c=c.shared,(wt&2)!==0){var f=c.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),c.pending=i,ki(t,o)}return f=c.interleaved,f===null?(i.next=i,Cc(c)):(i.next=f.next,f.next=i),c.interleaved=i,ki(t,o)}function Ao(t,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var c=i.lanes;c&=t.pendingLanes,o|=c,i.lanes=o,Gl(t,o)}}function vh(t,i){var o=t.updateQueue,c=t.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var f=null,x=null;if(o=o.firstBaseUpdate,o!==null){do{var M={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};x===null?f=x=M:x=x.next=M,o=o.next}while(o!==null);x===null?f=x=i:x=x.next=i}else f=x=i;o={baseState:c.baseState,firstBaseUpdate:f,lastBaseUpdate:x,shared:c.shared,effects:c.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=i:t.next=i,o.lastBaseUpdate=i}function No(t,i,o,c){var f=t.updateQueue;cr=!1;var x=f.firstBaseUpdate,M=f.lastBaseUpdate,U=f.shared.pending;if(U!==null){f.shared.pending=null;var z=U,re=z.next;z.next=null,M===null?x=re:M.next=re,M=z;var Se=t.alternate;Se!==null&&(Se=Se.updateQueue,U=Se.lastBaseUpdate,U!==M&&(U===null?Se.firstBaseUpdate=re:U.next=re,Se.lastBaseUpdate=z))}if(x!==null){var we=f.baseState;M=0,Se=re=z=null,U=x;do{var ye=U.lane,je=U.eventTime;if((c&ye)===ye){Se!==null&&(Se=Se.next={eventTime:je,lane:0,tag:U.tag,payload:U.payload,callback:U.callback,next:null});e:{var Ve=t,Ge=U;switch(ye=i,je=o,Ge.tag){case 1:if(Ve=Ge.payload,typeof Ve=="function"){we=Ve.call(je,we,ye);break e}we=Ve;break e;case 3:Ve.flags=Ve.flags&-65537|128;case 0:if(Ve=Ge.payload,ye=typeof Ve=="function"?Ve.call(je,we,ye):Ve,ye==null)break e;we=ie({},we,ye);break e;case 2:cr=!0}}U.callback!==null&&U.lane!==0&&(t.flags|=64,ye=f.effects,ye===null?f.effects=[U]:ye.push(U))}else je={eventTime:je,lane:ye,tag:U.tag,payload:U.payload,callback:U.callback,next:null},Se===null?(re=Se=je,z=we):Se=Se.next=je,M|=ye;if(U=U.next,U===null){if(U=f.shared.pending,U===null)break;ye=U,U=ye.next,ye.next=null,f.lastBaseUpdate=ye,f.shared.pending=null}}while(!0);if(Se===null&&(z=we),f.baseState=z,f.firstBaseUpdate=re,f.lastBaseUpdate=Se,i=f.shared.interleaved,i!==null){f=i;do M|=f.lane,f=f.next;while(f!==i)}else x===null&&(f.shared.lanes=0);kr|=M,t.lanes=M,t.memoizedState=we}}function _h(t,i,o){if(t=i.effects,i.effects=null,t!==null)for(i=0;i<t.length;i++){var c=t[i],f=c.callback;if(f!==null){if(c.callback=null,c=o,typeof f!="function")throw Error(n(191,f));f.call(c)}}}var _a={},bi=ar(_a),ya=ar(_a),Sa=ar(_a);function Ir(t){if(t===_a)throw Error(n(174));return t}function Pc(t,i){switch(Ot(Sa,i),Ot(ya,t),Ot(bi,_a),t=i.nodeType,t){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:ze(null,"");break;default:t=t===8?i.parentNode:i,i=t.namespaceURI||null,t=t.tagName,i=ze(i,t)}zt(bi),Ot(bi,i)}function _s(){zt(bi),zt(ya),zt(Sa)}function yh(t){Ir(Sa.current);var i=Ir(bi.current),o=ze(i,t.type);i!==o&&(Ot(ya,t),Ot(bi,o))}function Lc(t){ya.current===t&&(zt(bi),zt(ya))}var Gt=ar(0);function Co(t){for(var i=t;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Dc=[];function Fc(){for(var t=0;t<Dc.length;t++)Dc[t]._workInProgressVersionPrimary=null;Dc.length=0}var Ro=N.ReactCurrentDispatcher,Ic=N.ReactCurrentBatchConfig,Ur=0,Wt=null,tn=null,on=null,Po=!1,Ea=!1,Ma=0,Yg=0;function vn(){throw Error(n(321))}function Uc(t,i){if(i===null)return!1;for(var o=0;o<i.length&&o<t.length;o++)if(!oi(t[o],i[o]))return!1;return!0}function kc(t,i,o,c,f,x){if(Ur=x,Wt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Ro.current=t===null||t.memoizedState===null?Jg:e0,t=o(c,f),Ea){x=0;do{if(Ea=!1,Ma=0,25<=x)throw Error(n(301));x+=1,on=tn=null,i.updateQueue=null,Ro.current=t0,t=o(c,f)}while(Ea)}if(Ro.current=Fo,i=tn!==null&&tn.next!==null,Ur=0,on=tn=Wt=null,Po=!1,i)throw Error(n(300));return t}function jc(){var t=Ma!==0;return Ma=0,t}function wi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return on===null?Wt.memoizedState=on=t:on=on.next=t,on}function Zn(){if(tn===null){var t=Wt.alternate;t=t!==null?t.memoizedState:null}else t=tn.next;var i=on===null?Wt.memoizedState:on.next;if(i!==null)on=i,tn=t;else{if(t===null)throw Error(n(310));tn=t,t={memoizedState:tn.memoizedState,baseState:tn.baseState,baseQueue:tn.baseQueue,queue:tn.queue,next:null},on===null?Wt.memoizedState=on=t:on=on.next=t}return on}function ba(t,i){return typeof i=="function"?i(t):i}function Oc(t){var i=Zn(),o=i.queue;if(o===null)throw Error(n(311));o.lastRenderedReducer=t;var c=tn,f=c.baseQueue,x=o.pending;if(x!==null){if(f!==null){var M=f.next;f.next=x.next,x.next=M}c.baseQueue=f=x,o.pending=null}if(f!==null){x=f.next,c=c.baseState;var U=M=null,z=null,re=x;do{var Se=re.lane;if((Ur&Se)===Se)z!==null&&(z=z.next={lane:0,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null}),c=re.hasEagerState?re.eagerState:t(c,re.action);else{var we={lane:Se,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null};z===null?(U=z=we,M=c):z=z.next=we,Wt.lanes|=Se,kr|=Se}re=re.next}while(re!==null&&re!==x);z===null?M=c:z.next=U,oi(c,i.memoizedState)||(Pn=!0),i.memoizedState=c,i.baseState=M,i.baseQueue=z,o.lastRenderedState=c}if(t=o.interleaved,t!==null){f=t;do x=f.lane,Wt.lanes|=x,kr|=x,f=f.next;while(f!==t)}else f===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function Bc(t){var i=Zn(),o=i.queue;if(o===null)throw Error(n(311));o.lastRenderedReducer=t;var c=o.dispatch,f=o.pending,x=i.memoizedState;if(f!==null){o.pending=null;var M=f=f.next;do x=t(x,M.action),M=M.next;while(M!==f);oi(x,i.memoizedState)||(Pn=!0),i.memoizedState=x,i.baseQueue===null&&(i.baseState=x),o.lastRenderedState=x}return[x,c]}function Sh(){}function Eh(t,i){var o=Wt,c=Zn(),f=i(),x=!oi(c.memoizedState,f);if(x&&(c.memoizedState=f,Pn=!0),c=c.queue,zc(wh.bind(null,o,c,t),[t]),c.getSnapshot!==i||x||on!==null&&on.memoizedState.tag&1){if(o.flags|=2048,wa(9,bh.bind(null,o,c,f,i),void 0,null),ln===null)throw Error(n(349));(Ur&30)!==0||Mh(o,i,f)}return f}function Mh(t,i,o){t.flags|=16384,t={getSnapshot:i,value:o},i=Wt.updateQueue,i===null?(i={lastEffect:null,stores:null},Wt.updateQueue=i,i.stores=[t]):(o=i.stores,o===null?i.stores=[t]:o.push(t))}function bh(t,i,o,c){i.value=o,i.getSnapshot=c,Th(i)&&Ah(t)}function wh(t,i,o){return o(function(){Th(i)&&Ah(t)})}function Th(t){var i=t.getSnapshot;t=t.value;try{var o=i();return!oi(t,o)}catch{return!0}}function Ah(t){var i=ki(t,1);i!==null&&fi(i,t,1,-1)}function Nh(t){var i=wi();return typeof t=="function"&&(t=t()),i.memoizedState=i.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:t},i.queue=t,t=t.dispatch=Qg.bind(null,Wt,t),[i.memoizedState,t]}function wa(t,i,o,c){return t={tag:t,create:i,destroy:o,deps:c,next:null},i=Wt.updateQueue,i===null?(i={lastEffect:null,stores:null},Wt.updateQueue=i,i.lastEffect=t.next=t):(o=i.lastEffect,o===null?i.lastEffect=t.next=t:(c=o.next,o.next=t,t.next=c,i.lastEffect=t)),t}function Ch(){return Zn().memoizedState}function Lo(t,i,o,c){var f=wi();Wt.flags|=t,f.memoizedState=wa(1|i,o,void 0,c===void 0?null:c)}function Do(t,i,o,c){var f=Zn();c=c===void 0?null:c;var x=void 0;if(tn!==null){var M=tn.memoizedState;if(x=M.destroy,c!==null&&Uc(c,M.deps)){f.memoizedState=wa(i,o,x,c);return}}Wt.flags|=t,f.memoizedState=wa(1|i,o,x,c)}function Rh(t,i){return Lo(8390656,8,t,i)}function zc(t,i){return Do(2048,8,t,i)}function Ph(t,i){return Do(4,2,t,i)}function Lh(t,i){return Do(4,4,t,i)}function Dh(t,i){if(typeof i=="function")return t=t(),i(t),function(){i(null)};if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Fh(t,i,o){return o=o!=null?o.concat([t]):null,Do(4,4,Dh.bind(null,i,t),o)}function Vc(){}function Ih(t,i){var o=Zn();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Uc(i,c[1])?c[0]:(o.memoizedState=[t,i],t)}function Uh(t,i){var o=Zn();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Uc(i,c[1])?c[0]:(t=t(),o.memoizedState=[t,i],t)}function kh(t,i,o){return(Ur&21)===0?(t.baseState&&(t.baseState=!1,Pn=!0),t.memoizedState=o):(oi(o,i)||(o=bn(),Wt.lanes|=o,kr|=o,t.baseState=!0),i)}function Kg(t,i){var o=Ut;Ut=o!==0&&4>o?o:4,t(!0);var c=Ic.transition;Ic.transition={};try{t(!1),i()}finally{Ut=o,Ic.transition=c}}function jh(){return Zn().memoizedState}function Zg(t,i,o){var c=pr(t);if(o={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null},Oh(t))Bh(i,o);else if(o=xh(t,i,o,c),o!==null){var f=Tn();fi(o,t,c,f),zh(o,i,c)}}function Qg(t,i,o){var c=pr(t),f={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null};if(Oh(t))Bh(i,f);else{var x=t.alternate;if(t.lanes===0&&(x===null||x.lanes===0)&&(x=i.lastRenderedReducer,x!==null))try{var M=i.lastRenderedState,U=x(M,o);if(f.hasEagerState=!0,f.eagerState=U,oi(U,M)){var z=i.interleaved;z===null?(f.next=f,Cc(i)):(f.next=z.next,z.next=f),i.interleaved=f;return}}catch{}finally{}o=xh(t,i,f,c),o!==null&&(f=Tn(),fi(o,t,c,f),zh(o,i,c))}}function Oh(t){var i=t.alternate;return t===Wt||i!==null&&i===Wt}function Bh(t,i){Ea=Po=!0;var o=t.pending;o===null?i.next=i:(i.next=o.next,o.next=i),t.pending=i}function zh(t,i,o){if((o&4194240)!==0){var c=i.lanes;c&=t.pendingLanes,o|=c,i.lanes=o,Gl(t,o)}}var Fo={readContext:Kn,useCallback:vn,useContext:vn,useEffect:vn,useImperativeHandle:vn,useInsertionEffect:vn,useLayoutEffect:vn,useMemo:vn,useReducer:vn,useRef:vn,useState:vn,useDebugValue:vn,useDeferredValue:vn,useTransition:vn,useMutableSource:vn,useSyncExternalStore:vn,useId:vn,unstable_isNewReconciler:!1},Jg={readContext:Kn,useCallback:function(t,i){return wi().memoizedState=[t,i===void 0?null:i],t},useContext:Kn,useEffect:Rh,useImperativeHandle:function(t,i,o){return o=o!=null?o.concat([t]):null,Lo(4194308,4,Dh.bind(null,i,t),o)},useLayoutEffect:function(t,i){return Lo(4194308,4,t,i)},useInsertionEffect:function(t,i){return Lo(4,2,t,i)},useMemo:function(t,i){var o=wi();return i=i===void 0?null:i,t=t(),o.memoizedState=[t,i],t},useReducer:function(t,i,o){var c=wi();return i=o!==void 0?o(i):i,c.memoizedState=c.baseState=i,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},c.queue=t,t=t.dispatch=Zg.bind(null,Wt,t),[c.memoizedState,t]},useRef:function(t){var i=wi();return t={current:t},i.memoizedState=t},useState:Nh,useDebugValue:Vc,useDeferredValue:function(t){return wi().memoizedState=t},useTransition:function(){var t=Nh(!1),i=t[0];return t=Kg.bind(null,t[1]),wi().memoizedState=t,[i,t]},useMutableSource:function(){},useSyncExternalStore:function(t,i,o){var c=Wt,f=wi();if(Vt){if(o===void 0)throw Error(n(407));o=o()}else{if(o=i(),ln===null)throw Error(n(349));(Ur&30)!==0||Mh(c,i,o)}f.memoizedState=o;var x={value:o,getSnapshot:i};return f.queue=x,Rh(wh.bind(null,c,x,t),[t]),c.flags|=2048,wa(9,bh.bind(null,c,x,o,i),void 0,null),o},useId:function(){var t=wi(),i=ln.identifierPrefix;if(Vt){var o=Ui,c=Ii;o=(c&~(1<<32-ft(c)-1)).toString(32)+o,i=":"+i+"R"+o,o=Ma++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=Yg++,i=":"+i+"r"+o.toString(32)+":";return t.memoizedState=i},unstable_isNewReconciler:!1},e0={readContext:Kn,useCallback:Ih,useContext:Kn,useEffect:zc,useImperativeHandle:Fh,useInsertionEffect:Ph,useLayoutEffect:Lh,useMemo:Uh,useReducer:Oc,useRef:Ch,useState:function(){return Oc(ba)},useDebugValue:Vc,useDeferredValue:function(t){var i=Zn();return kh(i,tn.memoizedState,t)},useTransition:function(){var t=Oc(ba)[0],i=Zn().memoizedState;return[t,i]},useMutableSource:Sh,useSyncExternalStore:Eh,useId:jh,unstable_isNewReconciler:!1},t0={readContext:Kn,useCallback:Ih,useContext:Kn,useEffect:zc,useImperativeHandle:Fh,useInsertionEffect:Ph,useLayoutEffect:Lh,useMemo:Uh,useReducer:Bc,useRef:Ch,useState:function(){return Bc(ba)},useDebugValue:Vc,useDeferredValue:function(t){var i=Zn();return tn===null?i.memoizedState=t:kh(i,tn.memoizedState,t)},useTransition:function(){var t=Bc(ba)[0],i=Zn().memoizedState;return[t,i]},useMutableSource:Sh,useSyncExternalStore:Eh,useId:jh,unstable_isNewReconciler:!1};function ci(t,i){if(t&&t.defaultProps){i=ie({},i),t=t.defaultProps;for(var o in t)i[o]===void 0&&(i[o]=t[o]);return i}return i}function Hc(t,i,o,c){i=t.memoizedState,o=o(c,i),o=o==null?i:ie({},i,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var Io={isMounted:function(t){return(t=t._reactInternals)?Si(t)===t:!1},enqueueSetState:function(t,i,o){t=t._reactInternals;var c=Tn(),f=pr(t),x=ji(c,f);x.payload=i,o!=null&&(x.callback=o),i=dr(t,x,f),i!==null&&(fi(i,t,f,c),Ao(i,t,f))},enqueueReplaceState:function(t,i,o){t=t._reactInternals;var c=Tn(),f=pr(t),x=ji(c,f);x.tag=1,x.payload=i,o!=null&&(x.callback=o),i=dr(t,x,f),i!==null&&(fi(i,t,f,c),Ao(i,t,f))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var o=Tn(),c=pr(t),f=ji(o,c);f.tag=2,i!=null&&(f.callback=i),i=dr(t,f,c),i!==null&&(fi(i,t,c,o),Ao(i,t,c))}};function Vh(t,i,o,c,f,x,M){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(c,x,M):i.prototype&&i.prototype.isPureReactComponent?!ua(o,c)||!ua(f,x):!0}function Hh(t,i,o){var c=!1,f=or,x=i.contextType;return typeof x=="object"&&x!==null?x=Kn(x):(f=Rn(i)?Pr:gn.current,c=i.contextTypes,x=(c=c!=null)?fs(t,f):or),i=new i(o,x),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Io,t.stateNode=i,i._reactInternals=t,c&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=f,t.__reactInternalMemoizedMaskedChildContext=x),i}function Gh(t,i,o,c){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,c),i.state!==t&&Io.enqueueReplaceState(i,i.state,null)}function Gc(t,i,o,c){var f=t.stateNode;f.props=o,f.state=t.memoizedState,f.refs={},Rc(t);var x=i.contextType;typeof x=="object"&&x!==null?f.context=Kn(x):(x=Rn(i)?Pr:gn.current,f.context=fs(t,x)),f.state=t.memoizedState,x=i.getDerivedStateFromProps,typeof x=="function"&&(Hc(t,i,x,o),f.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&Io.enqueueReplaceState(f,f.state,null),No(t,o,f,c),f.state=t.memoizedState),typeof f.componentDidMount=="function"&&(t.flags|=4194308)}function ys(t,i){try{var o="",c=i;do o+=he(c),c=c.return;while(c);var f=o}catch(x){f=`
Error generating stack: `+x.message+`
`+x.stack}return{value:t,source:i,stack:f,digest:null}}function Wc(t,i,o){return{value:t,source:null,stack:o??null,digest:i??null}}function Xc(t,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var n0=typeof WeakMap=="function"?WeakMap:Map;function Wh(t,i,o){o=ji(-1,o),o.tag=3,o.payload={element:null};var c=i.value;return o.callback=function(){Vo||(Vo=!0,od=c),Xc(t,i)},o}function Xh(t,i,o){o=ji(-1,o),o.tag=3;var c=t.type.getDerivedStateFromError;if(typeof c=="function"){var f=i.value;o.payload=function(){return c(f)},o.callback=function(){Xc(t,i)}}var x=t.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(o.callback=function(){Xc(t,i),typeof c!="function"&&(fr===null?fr=new Set([this]):fr.add(this));var M=i.stack;this.componentDidCatch(i.value,{componentStack:M!==null?M:""})}),o}function qh(t,i,o){var c=t.pingCache;if(c===null){c=t.pingCache=new n0;var f=new Set;c.set(i,f)}else f=c.get(i),f===void 0&&(f=new Set,c.set(i,f));f.has(o)||(f.add(o),t=x0.bind(null,t,i,o),i.then(t,t))}function $h(t){do{var i;if((i=t.tag===13)&&(i=t.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return t;t=t.return}while(t!==null);return null}function Yh(t,i,o,c,f){return(t.mode&1)===0?(t===i?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=ji(-1,1),i.tag=2,dr(o,i,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=f,t)}var i0=N.ReactCurrentOwner,Pn=!1;function wn(t,i,o,c){i.child=t===null?mh(i,null,o,c):xs(i,t.child,o,c)}function Kh(t,i,o,c,f){o=o.render;var x=i.ref;return vs(i,f),c=kc(t,i,o,c,x,f),o=jc(),t!==null&&!Pn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~f,Oi(t,i,f)):(Vt&&o&&yc(i),i.flags|=1,wn(t,i,c,f),i.child)}function Zh(t,i,o,c,f){if(t===null){var x=o.type;return typeof x=="function"&&!pd(x)&&x.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=x,Qh(t,i,x,c,f)):(t=$o(o.type,null,c,i,i.mode,f),t.ref=i.ref,t.return=i,i.child=t)}if(x=t.child,(t.lanes&f)===0){var M=x.memoizedProps;if(o=o.compare,o=o!==null?o:ua,o(M,c)&&t.ref===i.ref)return Oi(t,i,f)}return i.flags|=1,t=xr(x,c),t.ref=i.ref,t.return=i,i.child=t}function Qh(t,i,o,c,f){if(t!==null){var x=t.memoizedProps;if(ua(x,c)&&t.ref===i.ref)if(Pn=!1,i.pendingProps=c=x,(t.lanes&f)!==0)(t.flags&131072)!==0&&(Pn=!0);else return i.lanes=t.lanes,Oi(t,i,f)}return qc(t,i,o,c,f)}function Jh(t,i,o){var c=i.pendingProps,f=c.children,x=t!==null?t.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ot(Es,Vn),Vn|=o;else{if((o&1073741824)===0)return t=x!==null?x.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:t,cachePool:null,transitions:null},i.updateQueue=null,Ot(Es,Vn),Vn|=t,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=x!==null?x.baseLanes:o,Ot(Es,Vn),Vn|=c}else x!==null?(c=x.baseLanes|o,i.memoizedState=null):c=o,Ot(Es,Vn),Vn|=c;return wn(t,i,f,o),i.child}function ep(t,i){var o=i.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function qc(t,i,o,c,f){var x=Rn(o)?Pr:gn.current;return x=fs(i,x),vs(i,f),o=kc(t,i,o,c,x,f),c=jc(),t!==null&&!Pn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~f,Oi(t,i,f)):(Vt&&c&&yc(i),i.flags|=1,wn(t,i,o,f),i.child)}function tp(t,i,o,c,f){if(Rn(o)){var x=!0;_o(i)}else x=!1;if(vs(i,f),i.stateNode===null)ko(t,i),Hh(i,o,c),Gc(i,o,c,f),c=!0;else if(t===null){var M=i.stateNode,U=i.memoizedProps;M.props=U;var z=M.context,re=o.contextType;typeof re=="object"&&re!==null?re=Kn(re):(re=Rn(o)?Pr:gn.current,re=fs(i,re));var Se=o.getDerivedStateFromProps,we=typeof Se=="function"||typeof M.getSnapshotBeforeUpdate=="function";we||typeof M.UNSAFE_componentWillReceiveProps!="function"&&typeof M.componentWillReceiveProps!="function"||(U!==c||z!==re)&&Gh(i,M,c,re),cr=!1;var ye=i.memoizedState;M.state=ye,No(i,c,M,f),z=i.memoizedState,U!==c||ye!==z||Cn.current||cr?(typeof Se=="function"&&(Hc(i,o,Se,c),z=i.memoizedState),(U=cr||Vh(i,o,U,c,ye,z,re))?(we||typeof M.UNSAFE_componentWillMount!="function"&&typeof M.componentWillMount!="function"||(typeof M.componentWillMount=="function"&&M.componentWillMount(),typeof M.UNSAFE_componentWillMount=="function"&&M.UNSAFE_componentWillMount()),typeof M.componentDidMount=="function"&&(i.flags|=4194308)):(typeof M.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=z),M.props=c,M.state=z,M.context=re,c=U):(typeof M.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{M=i.stateNode,gh(t,i),U=i.memoizedProps,re=i.type===i.elementType?U:ci(i.type,U),M.props=re,we=i.pendingProps,ye=M.context,z=o.contextType,typeof z=="object"&&z!==null?z=Kn(z):(z=Rn(o)?Pr:gn.current,z=fs(i,z));var je=o.getDerivedStateFromProps;(Se=typeof je=="function"||typeof M.getSnapshotBeforeUpdate=="function")||typeof M.UNSAFE_componentWillReceiveProps!="function"&&typeof M.componentWillReceiveProps!="function"||(U!==we||ye!==z)&&Gh(i,M,c,z),cr=!1,ye=i.memoizedState,M.state=ye,No(i,c,M,f);var Ve=i.memoizedState;U!==we||ye!==Ve||Cn.current||cr?(typeof je=="function"&&(Hc(i,o,je,c),Ve=i.memoizedState),(re=cr||Vh(i,o,re,c,ye,Ve,z)||!1)?(Se||typeof M.UNSAFE_componentWillUpdate!="function"&&typeof M.componentWillUpdate!="function"||(typeof M.componentWillUpdate=="function"&&M.componentWillUpdate(c,Ve,z),typeof M.UNSAFE_componentWillUpdate=="function"&&M.UNSAFE_componentWillUpdate(c,Ve,z)),typeof M.componentDidUpdate=="function"&&(i.flags|=4),typeof M.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof M.componentDidUpdate!="function"||U===t.memoizedProps&&ye===t.memoizedState||(i.flags|=4),typeof M.getSnapshotBeforeUpdate!="function"||U===t.memoizedProps&&ye===t.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Ve),M.props=c,M.state=Ve,M.context=z,c=re):(typeof M.componentDidUpdate!="function"||U===t.memoizedProps&&ye===t.memoizedState||(i.flags|=4),typeof M.getSnapshotBeforeUpdate!="function"||U===t.memoizedProps&&ye===t.memoizedState||(i.flags|=1024),c=!1)}return $c(t,i,o,c,x,f)}function $c(t,i,o,c,f,x){ep(t,i);var M=(i.flags&128)!==0;if(!c&&!M)return f&&ah(i,o,!1),Oi(t,i,x);c=i.stateNode,i0.current=i;var U=M&&typeof o.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,t!==null&&M?(i.child=xs(i,t.child,null,x),i.child=xs(i,null,U,x)):wn(t,i,U,x),i.memoizedState=c.state,f&&ah(i,o,!0),i.child}function np(t){var i=t.stateNode;i.pendingContext?rh(t,i.pendingContext,i.pendingContext!==i.context):i.context&&rh(t,i.context,!1),Pc(t,i.containerInfo)}function ip(t,i,o,c,f){return ms(),bc(f),i.flags|=256,wn(t,i,o,c),i.child}var Yc={dehydrated:null,treeContext:null,retryLane:0};function Kc(t){return{baseLanes:t,cachePool:null,transitions:null}}function rp(t,i,o){var c=i.pendingProps,f=Gt.current,x=!1,M=(i.flags&128)!==0,U;if((U=M)||(U=t!==null&&t.memoizedState===null?!1:(f&2)!==0),U?(x=!0,i.flags&=-129):(t===null||t.memoizedState!==null)&&(f|=1),Ot(Gt,f&1),t===null)return Mc(i),t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((i.mode&1)===0?i.lanes=1:t.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(M=c.children,t=c.fallback,x?(c=i.mode,x=i.child,M={mode:"hidden",children:M},(c&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=M):x=Yo(M,c,0,null),t=zr(t,c,o,null),x.return=i,t.return=i,x.sibling=t,i.child=x,i.child.memoizedState=Kc(o),i.memoizedState=Yc,t):Zc(i,M));if(f=t.memoizedState,f!==null&&(U=f.dehydrated,U!==null))return r0(t,i,M,c,U,f,o);if(x){x=c.fallback,M=i.mode,f=t.child,U=f.sibling;var z={mode:"hidden",children:c.children};return(M&1)===0&&i.child!==f?(c=i.child,c.childLanes=0,c.pendingProps=z,i.deletions=null):(c=xr(f,z),c.subtreeFlags=f.subtreeFlags&14680064),U!==null?x=xr(U,x):(x=zr(x,M,o,null),x.flags|=2),x.return=i,c.return=i,c.sibling=x,i.child=c,c=x,x=i.child,M=t.child.memoizedState,M=M===null?Kc(o):{baseLanes:M.baseLanes|o,cachePool:null,transitions:M.transitions},x.memoizedState=M,x.childLanes=t.childLanes&~o,i.memoizedState=Yc,c}return x=t.child,t=x.sibling,c=xr(x,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=o),c.return=i,c.sibling=null,t!==null&&(o=i.deletions,o===null?(i.deletions=[t],i.flags|=16):o.push(t)),i.child=c,i.memoizedState=null,c}function Zc(t,i){return i=Yo({mode:"visible",children:i},t.mode,0,null),i.return=t,t.child=i}function Uo(t,i,o,c){return c!==null&&bc(c),xs(i,t.child,null,o),t=Zc(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function r0(t,i,o,c,f,x,M){if(o)return i.flags&256?(i.flags&=-257,c=Wc(Error(n(422))),Uo(t,i,M,c)):i.memoizedState!==null?(i.child=t.child,i.flags|=128,null):(x=c.fallback,f=i.mode,c=Yo({mode:"visible",children:c.children},f,0,null),x=zr(x,f,M,null),x.flags|=2,c.return=i,x.return=i,c.sibling=x,i.child=c,(i.mode&1)!==0&&xs(i,t.child,null,M),i.child.memoizedState=Kc(M),i.memoizedState=Yc,x);if((i.mode&1)===0)return Uo(t,i,M,null);if(f.data==="$!"){if(c=f.nextSibling&&f.nextSibling.dataset,c)var U=c.dgst;return c=U,x=Error(n(419)),c=Wc(x,c,void 0),Uo(t,i,M,c)}if(U=(M&t.childLanes)!==0,Pn||U){if(c=ln,c!==null){switch(M&-M){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(c.suspendedLanes|M))!==0?0:f,f!==0&&f!==x.retryLane&&(x.retryLane=f,ki(t,f),fi(c,t,f,-1))}return hd(),c=Wc(Error(n(421))),Uo(t,i,M,c)}return f.data==="$?"?(i.flags|=128,i.child=t.child,i=g0.bind(null,t),f._reactRetry=i,null):(t=x.treeContext,zn=sr(f.nextSibling),Bn=i,Vt=!0,li=null,t!==null&&($n[Yn++]=Ii,$n[Yn++]=Ui,$n[Yn++]=Lr,Ii=t.id,Ui=t.overflow,Lr=i),i=Zc(i,c.children),i.flags|=4096,i)}function sp(t,i,o){t.lanes|=i;var c=t.alternate;c!==null&&(c.lanes|=i),Nc(t.return,i,o)}function Qc(t,i,o,c,f){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:f}:(x.isBackwards=i,x.rendering=null,x.renderingStartTime=0,x.last=c,x.tail=o,x.tailMode=f)}function ap(t,i,o){var c=i.pendingProps,f=c.revealOrder,x=c.tail;if(wn(t,i,c.children,o),c=Gt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&sp(t,o,i);else if(t.tag===19)sp(t,o,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}c&=1}if(Ot(Gt,c),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(o=i.child,f=null;o!==null;)t=o.alternate,t!==null&&Co(t)===null&&(f=o),o=o.sibling;o=f,o===null?(f=i.child,i.child=null):(f=o.sibling,o.sibling=null),Qc(i,!1,f,o,x);break;case"backwards":for(o=null,f=i.child,i.child=null;f!==null;){if(t=f.alternate,t!==null&&Co(t)===null){i.child=f;break}t=f.sibling,f.sibling=o,o=f,f=t}Qc(i,!0,o,null,x);break;case"together":Qc(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function ko(t,i){(i.mode&1)===0&&t!==null&&(t.alternate=null,i.alternate=null,i.flags|=2)}function Oi(t,i,o){if(t!==null&&(i.dependencies=t.dependencies),kr|=i.lanes,(o&i.childLanes)===0)return null;if(t!==null&&i.child!==t.child)throw Error(n(153));if(i.child!==null){for(t=i.child,o=xr(t,t.pendingProps),i.child=o,o.return=i;t.sibling!==null;)t=t.sibling,o=o.sibling=xr(t,t.pendingProps),o.return=i;o.sibling=null}return i.child}function s0(t,i,o){switch(i.tag){case 3:np(i),ms();break;case 5:yh(i);break;case 1:Rn(i.type)&&_o(i);break;case 4:Pc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,f=i.memoizedProps.value;Ot(wo,c._currentValue),c._currentValue=f;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Ot(Gt,Gt.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?rp(t,i,o):(Ot(Gt,Gt.current&1),t=Oi(t,i,o),t!==null?t.sibling:null);Ot(Gt,Gt.current&1);break;case 19:if(c=(o&i.childLanes)!==0,(t.flags&128)!==0){if(c)return ap(t,i,o);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),Ot(Gt,Gt.current),c)break;return null;case 22:case 23:return i.lanes=0,Jh(t,i,o)}return Oi(t,i,o)}var op,Jc,lp,cp;op=function(t,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Jc=function(){},lp=function(t,i,o,c){var f=t.memoizedProps;if(f!==c){t=i.stateNode,Ir(bi.current);var x=null;switch(o){case"input":f=q(t,f),c=q(t,c),x=[];break;case"select":f=ie({},f,{value:void 0}),c=ie({},c,{value:void 0}),x=[];break;case"textarea":f=T(t,f),c=T(t,c),x=[];break;default:typeof f.onClick!="function"&&typeof c.onClick=="function"&&(t.onclick=xo)}ht(o,c);var M;o=null;for(re in f)if(!c.hasOwnProperty(re)&&f.hasOwnProperty(re)&&f[re]!=null)if(re==="style"){var U=f[re];for(M in U)U.hasOwnProperty(M)&&(o||(o={}),o[M]="")}else re!=="dangerouslySetInnerHTML"&&re!=="children"&&re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&re!=="autoFocus"&&(l.hasOwnProperty(re)?x||(x=[]):(x=x||[]).push(re,null));for(re in c){var z=c[re];if(U=f!=null?f[re]:void 0,c.hasOwnProperty(re)&&z!==U&&(z!=null||U!=null))if(re==="style")if(U){for(M in U)!U.hasOwnProperty(M)||z&&z.hasOwnProperty(M)||(o||(o={}),o[M]="");for(M in z)z.hasOwnProperty(M)&&U[M]!==z[M]&&(o||(o={}),o[M]=z[M])}else o||(x||(x=[]),x.push(re,o)),o=z;else re==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,U=U?U.__html:void 0,z!=null&&U!==z&&(x=x||[]).push(re,z)):re==="children"?typeof z!="string"&&typeof z!="number"||(x=x||[]).push(re,""+z):re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&(l.hasOwnProperty(re)?(z!=null&&re==="onScroll"&&Bt("scroll",t),x||U===z||(x=[])):(x=x||[]).push(re,z))}o&&(x=x||[]).push("style",o);var re=x;(i.updateQueue=re)&&(i.flags|=4)}},cp=function(t,i,o,c){o!==c&&(i.flags|=4)};function Ta(t,i){if(!Vt)switch(t.tailMode){case"hidden":i=t.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:c.sibling=null}}function _n(t){var i=t.alternate!==null&&t.alternate.child===t.child,o=0,c=0;if(i)for(var f=t.child;f!==null;)o|=f.lanes|f.childLanes,c|=f.subtreeFlags&14680064,c|=f.flags&14680064,f.return=t,f=f.sibling;else for(f=t.child;f!==null;)o|=f.lanes|f.childLanes,c|=f.subtreeFlags,c|=f.flags,f.return=t,f=f.sibling;return t.subtreeFlags|=c,t.childLanes=o,i}function a0(t,i,o){var c=i.pendingProps;switch(Sc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _n(i),null;case 1:return Rn(i.type)&&vo(),_n(i),null;case 3:return c=i.stateNode,_s(),zt(Cn),zt(gn),Fc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(t===null||t.child===null)&&(Mo(i)?i.flags|=4:t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,li!==null&&(dd(li),li=null))),Jc(t,i),_n(i),null;case 5:Lc(i);var f=Ir(Sa.current);if(o=i.type,t!==null&&i.stateNode!=null)lp(t,i,o,c,f),t.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(n(166));return _n(i),null}if(t=Ir(bi.current),Mo(i)){c=i.stateNode,o=i.type;var x=i.memoizedProps;switch(c[Mi]=i,c[xa]=x,t=(i.mode&1)!==0,o){case"dialog":Bt("cancel",c),Bt("close",c);break;case"iframe":case"object":case"embed":Bt("load",c);break;case"video":case"audio":for(f=0;f<ha.length;f++)Bt(ha[f],c);break;case"source":Bt("error",c);break;case"img":case"image":case"link":Bt("error",c),Bt("load",c);break;case"details":Bt("toggle",c);break;case"input":Yt(c,x),Bt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!x.multiple},Bt("invalid",c);break;case"textarea":R(c,x),Bt("invalid",c)}ht(o,x),f=null;for(var M in x)if(x.hasOwnProperty(M)){var U=x[M];M==="children"?typeof U=="string"?c.textContent!==U&&(x.suppressHydrationWarning!==!0&&mo(c.textContent,U,t),f=["children",U]):typeof U=="number"&&c.textContent!==""+U&&(x.suppressHydrationWarning!==!0&&mo(c.textContent,U,t),f=["children",""+U]):l.hasOwnProperty(M)&&U!=null&&M==="onScroll"&&Bt("scroll",c)}switch(o){case"input":Mt(c),Ye(c,x,!0);break;case"textarea":Mt(c),xe(c);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(c.onclick=xo)}c=f,i.updateQueue=c,c!==null&&(i.flags|=4)}else{M=f.nodeType===9?f:f.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=me(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=M.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof c.is=="string"?t=M.createElement(o,{is:c.is}):(t=M.createElement(o),o==="select"&&(M=t,c.multiple?M.multiple=!0:c.size&&(M.size=c.size))):t=M.createElementNS(t,o),t[Mi]=i,t[xa]=c,op(t,i,!1,!1),i.stateNode=t;e:{switch(M=it(o,c),o){case"dialog":Bt("cancel",t),Bt("close",t),f=c;break;case"iframe":case"object":case"embed":Bt("load",t),f=c;break;case"video":case"audio":for(f=0;f<ha.length;f++)Bt(ha[f],t);f=c;break;case"source":Bt("error",t),f=c;break;case"img":case"image":case"link":Bt("error",t),Bt("load",t),f=c;break;case"details":Bt("toggle",t),f=c;break;case"input":Yt(t,c),f=q(t,c),Bt("invalid",t);break;case"option":f=c;break;case"select":t._wrapperState={wasMultiple:!!c.multiple},f=ie({},c,{value:void 0}),Bt("invalid",t);break;case"textarea":R(t,c),f=T(t,c),Bt("invalid",t);break;default:f=c}ht(o,f),U=f;for(x in U)if(U.hasOwnProperty(x)){var z=U[x];x==="style"?tt(t,z):x==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,z!=null&&ke(t,z)):x==="children"?typeof z=="string"?(o!=="textarea"||z!=="")&&lt(t,z):typeof z=="number"&&lt(t,""+z):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(l.hasOwnProperty(x)?z!=null&&x==="onScroll"&&Bt("scroll",t):z!=null&&D(t,x,z,M))}switch(o){case"input":Mt(t),Ye(t,c,!1);break;case"textarea":Mt(t),xe(t);break;case"option":c.value!=null&&t.setAttribute("value",""+Re(c.value));break;case"select":t.multiple=!!c.multiple,x=c.value,x!=null?L(t,!!c.multiple,x,!1):c.defaultValue!=null&&L(t,!!c.multiple,c.defaultValue,!0);break;default:typeof f.onClick=="function"&&(t.onclick=xo)}switch(o){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return _n(i),null;case 6:if(t&&i.stateNode!=null)cp(t,i,t.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(n(166));if(o=Ir(Sa.current),Ir(bi.current),Mo(i)){if(c=i.stateNode,o=i.memoizedProps,c[Mi]=i,(x=c.nodeValue!==o)&&(t=Bn,t!==null))switch(t.tag){case 3:mo(c.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&mo(c.nodeValue,o,(t.mode&1)!==0)}x&&(i.flags|=4)}else c=(o.nodeType===9?o:o.ownerDocument).createTextNode(c),c[Mi]=i,i.stateNode=c}return _n(i),null;case 13:if(zt(Gt),c=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Vt&&zn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)fh(),ms(),i.flags|=98560,x=!1;else if(x=Mo(i),c!==null&&c.dehydrated!==null){if(t===null){if(!x)throw Error(n(318));if(x=i.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(n(317));x[Mi]=i}else ms(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;_n(i),x=!1}else li!==null&&(dd(li),li=null),x=!0;if(!x)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(c=c!==null,c!==(t!==null&&t.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(t===null||(Gt.current&1)!==0?nn===0&&(nn=3):hd())),i.updateQueue!==null&&(i.flags|=4),_n(i),null);case 4:return _s(),Jc(t,i),t===null&&pa(i.stateNode.containerInfo),_n(i),null;case 10:return Ac(i.type._context),_n(i),null;case 17:return Rn(i.type)&&vo(),_n(i),null;case 19:if(zt(Gt),x=i.memoizedState,x===null)return _n(i),null;if(c=(i.flags&128)!==0,M=x.rendering,M===null)if(c)Ta(x,!1);else{if(nn!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(M=Co(t),M!==null){for(i.flags|=128,Ta(x,!1),c=M.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=o,o=i.child;o!==null;)x=o,t=c,x.flags&=14680066,M=x.alternate,M===null?(x.childLanes=0,x.lanes=t,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=M.childLanes,x.lanes=M.lanes,x.child=M.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=M.memoizedProps,x.memoizedState=M.memoizedState,x.updateQueue=M.updateQueue,x.type=M.type,t=M.dependencies,x.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return Ot(Gt,Gt.current&1|2),i.child}t=t.sibling}x.tail!==null&&Te()>Ms&&(i.flags|=128,c=!0,Ta(x,!1),i.lanes=4194304)}else{if(!c)if(t=Co(M),t!==null){if(i.flags|=128,c=!0,o=t.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),Ta(x,!0),x.tail===null&&x.tailMode==="hidden"&&!M.alternate&&!Vt)return _n(i),null}else 2*Te()-x.renderingStartTime>Ms&&o!==1073741824&&(i.flags|=128,c=!0,Ta(x,!1),i.lanes=4194304);x.isBackwards?(M.sibling=i.child,i.child=M):(o=x.last,o!==null?o.sibling=M:i.child=M,x.last=M)}return x.tail!==null?(i=x.tail,x.rendering=i,x.tail=i.sibling,x.renderingStartTime=Te(),i.sibling=null,o=Gt.current,Ot(Gt,c?o&1|2:o&1),i):(_n(i),null);case 22:case 23:return fd(),c=i.memoizedState!==null,t!==null&&t.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Vn&1073741824)!==0&&(_n(i),i.subtreeFlags&6&&(i.flags|=8192)):_n(i),null;case 24:return null;case 25:return null}throw Error(n(156,i.tag))}function o0(t,i){switch(Sc(i),i.tag){case 1:return Rn(i.type)&&vo(),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return _s(),zt(Cn),zt(gn),Fc(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 5:return Lc(i),null;case 13:if(zt(Gt),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(n(340));ms()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return zt(Gt),null;case 4:return _s(),null;case 10:return Ac(i.type._context),null;case 22:case 23:return fd(),null;case 24:return null;default:return null}}var jo=!1,yn=!1,l0=typeof WeakSet=="function"?WeakSet:Set,Be=null;function Ss(t,i){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(c){Xt(t,i,c)}else o.current=null}function ed(t,i,o){try{o()}catch(c){Xt(t,i,c)}}var dp=!1;function c0(t,i){if(fc=io,t=Vf(),rc(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var f=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{o.nodeType,x.nodeType}catch{o=null;break e}var M=0,U=-1,z=-1,re=0,Se=0,we=t,ye=null;t:for(;;){for(var je;we!==o||f!==0&&we.nodeType!==3||(U=M+f),we!==x||c!==0&&we.nodeType!==3||(z=M+c),we.nodeType===3&&(M+=we.nodeValue.length),(je=we.firstChild)!==null;)ye=we,we=je;for(;;){if(we===t)break t;if(ye===o&&++re===f&&(U=M),ye===x&&++Se===c&&(z=M),(je=we.nextSibling)!==null)break;we=ye,ye=we.parentNode}we=je}o=U===-1||z===-1?null:{start:U,end:z}}else o=null}o=o||{start:0,end:0}}else o=null;for(hc={focusedElem:t,selectionRange:o},io=!1,Be=i;Be!==null;)if(i=Be,t=i.child,(i.subtreeFlags&1028)!==0&&t!==null)t.return=i,Be=t;else for(;Be!==null;){i=Be;try{var Ve=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ve!==null){var Ge=Ve.memoizedProps,$t=Ve.memoizedState,J=i.stateNode,W=J.getSnapshotBeforeUpdate(i.elementType===i.type?Ge:ci(i.type,Ge),$t);J.__reactInternalSnapshotBeforeUpdate=W}break;case 3:var ee=i.stateNode.containerInfo;ee.nodeType===1?ee.textContent="":ee.nodeType===9&&ee.documentElement&&ee.removeChild(ee.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(Ae){Xt(i,i.return,Ae)}if(t=i.sibling,t!==null){t.return=i.return,Be=t;break}Be=i.return}return Ve=dp,dp=!1,Ve}function Aa(t,i,o){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var f=c=c.next;do{if((f.tag&t)===t){var x=f.destroy;f.destroy=void 0,x!==void 0&&ed(i,o,x)}f=f.next}while(f!==c)}}function Oo(t,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&t)===t){var c=o.create;o.destroy=c()}o=o.next}while(o!==i)}}function td(t){var i=t.ref;if(i!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof i=="function"?i(t):i.current=t}}function up(t){var i=t.alternate;i!==null&&(t.alternate=null,up(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&(delete i[Mi],delete i[xa],delete i[gc],delete i[Wg],delete i[Xg])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function fp(t){return t.tag===5||t.tag===3||t.tag===4}function hp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||fp(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function nd(t,i,o){var c=t.tag;if(c===5||c===6)t=t.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(t,i):o.insertBefore(t,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(t,o)):(i=o,i.appendChild(t)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=xo));else if(c!==4&&(t=t.child,t!==null))for(nd(t,i,o),t=t.sibling;t!==null;)nd(t,i,o),t=t.sibling}function id(t,i,o){var c=t.tag;if(c===5||c===6)t=t.stateNode,i?o.insertBefore(t,i):o.appendChild(t);else if(c!==4&&(t=t.child,t!==null))for(id(t,i,o),t=t.sibling;t!==null;)id(t,i,o),t=t.sibling}var un=null,di=!1;function ur(t,i,o){for(o=o.child;o!==null;)pp(t,i,o),o=o.sibling}function pp(t,i,o){if(yt&&typeof yt.onCommitFiberUnmount=="function")try{yt.onCommitFiberUnmount(Lt,o)}catch{}switch(o.tag){case 5:yn||Ss(o,i);case 6:var c=un,f=di;un=null,ur(t,i,o),un=c,di=f,un!==null&&(di?(t=un,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):un.removeChild(o.stateNode));break;case 18:un!==null&&(di?(t=un,o=o.stateNode,t.nodeType===8?xc(t.parentNode,o):t.nodeType===1&&xc(t,o),sa(t)):xc(un,o.stateNode));break;case 4:c=un,f=di,un=o.stateNode.containerInfo,di=!0,ur(t,i,o),un=c,di=f;break;case 0:case 11:case 14:case 15:if(!yn&&(c=o.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){f=c=c.next;do{var x=f,M=x.destroy;x=x.tag,M!==void 0&&((x&2)!==0||(x&4)!==0)&&ed(o,i,M),f=f.next}while(f!==c)}ur(t,i,o);break;case 1:if(!yn&&(Ss(o,i),c=o.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=o.memoizedProps,c.state=o.memoizedState,c.componentWillUnmount()}catch(U){Xt(o,i,U)}ur(t,i,o);break;case 21:ur(t,i,o);break;case 22:o.mode&1?(yn=(c=yn)||o.memoizedState!==null,ur(t,i,o),yn=c):ur(t,i,o);break;default:ur(t,i,o)}}function mp(t){var i=t.updateQueue;if(i!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new l0),i.forEach(function(c){var f=v0.bind(null,t,c);o.has(c)||(o.add(c),c.then(f,f))})}}function ui(t,i){var o=i.deletions;if(o!==null)for(var c=0;c<o.length;c++){var f=o[c];try{var x=t,M=i,U=M;e:for(;U!==null;){switch(U.tag){case 5:un=U.stateNode,di=!1;break e;case 3:un=U.stateNode.containerInfo,di=!0;break e;case 4:un=U.stateNode.containerInfo,di=!0;break e}U=U.return}if(un===null)throw Error(n(160));pp(x,M,f),un=null,di=!1;var z=f.alternate;z!==null&&(z.return=null),f.return=null}catch(re){Xt(f,i,re)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)xp(i,t),i=i.sibling}function xp(t,i){var o=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ui(i,t),Ti(t),c&4){try{Aa(3,t,t.return),Oo(3,t)}catch(Ge){Xt(t,t.return,Ge)}try{Aa(5,t,t.return)}catch(Ge){Xt(t,t.return,Ge)}}break;case 1:ui(i,t),Ti(t),c&512&&o!==null&&Ss(o,o.return);break;case 5:if(ui(i,t),Ti(t),c&512&&o!==null&&Ss(o,o.return),t.flags&32){var f=t.stateNode;try{lt(f,"")}catch(Ge){Xt(t,t.return,Ge)}}if(c&4&&(f=t.stateNode,f!=null)){var x=t.memoizedProps,M=o!==null?o.memoizedProps:x,U=t.type,z=t.updateQueue;if(t.updateQueue=null,z!==null)try{U==="input"&&x.type==="radio"&&x.name!=null&&ut(f,x),it(U,M);var re=it(U,x);for(M=0;M<z.length;M+=2){var Se=z[M],we=z[M+1];Se==="style"?tt(f,we):Se==="dangerouslySetInnerHTML"?ke(f,we):Se==="children"?lt(f,we):D(f,Se,we,re)}switch(U){case"input":ot(f,x);break;case"textarea":ce(f,x);break;case"select":var ye=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!x.multiple;var je=x.value;je!=null?L(f,!!x.multiple,je,!1):ye!==!!x.multiple&&(x.defaultValue!=null?L(f,!!x.multiple,x.defaultValue,!0):L(f,!!x.multiple,x.multiple?[]:"",!1))}f[xa]=x}catch(Ge){Xt(t,t.return,Ge)}}break;case 6:if(ui(i,t),Ti(t),c&4){if(t.stateNode===null)throw Error(n(162));f=t.stateNode,x=t.memoizedProps;try{f.nodeValue=x}catch(Ge){Xt(t,t.return,Ge)}}break;case 3:if(ui(i,t),Ti(t),c&4&&o!==null&&o.memoizedState.isDehydrated)try{sa(i.containerInfo)}catch(Ge){Xt(t,t.return,Ge)}break;case 4:ui(i,t),Ti(t);break;case 13:ui(i,t),Ti(t),f=t.child,f.flags&8192&&(x=f.memoizedState!==null,f.stateNode.isHidden=x,!x||f.alternate!==null&&f.alternate.memoizedState!==null||(ad=Te())),c&4&&mp(t);break;case 22:if(Se=o!==null&&o.memoizedState!==null,t.mode&1?(yn=(re=yn)||Se,ui(i,t),yn=re):ui(i,t),Ti(t),c&8192){if(re=t.memoizedState!==null,(t.stateNode.isHidden=re)&&!Se&&(t.mode&1)!==0)for(Be=t,Se=t.child;Se!==null;){for(we=Be=Se;Be!==null;){switch(ye=Be,je=ye.child,ye.tag){case 0:case 11:case 14:case 15:Aa(4,ye,ye.return);break;case 1:Ss(ye,ye.return);var Ve=ye.stateNode;if(typeof Ve.componentWillUnmount=="function"){c=ye,o=ye.return;try{i=c,Ve.props=i.memoizedProps,Ve.state=i.memoizedState,Ve.componentWillUnmount()}catch(Ge){Xt(c,o,Ge)}}break;case 5:Ss(ye,ye.return);break;case 22:if(ye.memoizedState!==null){_p(we);continue}}je!==null?(je.return=ye,Be=je):_p(we)}Se=Se.sibling}e:for(Se=null,we=t;;){if(we.tag===5){if(Se===null){Se=we;try{f=we.stateNode,re?(x=f.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(U=we.stateNode,z=we.memoizedProps.style,M=z!=null&&z.hasOwnProperty("display")?z.display:null,U.style.display=Qe("display",M))}catch(Ge){Xt(t,t.return,Ge)}}}else if(we.tag===6){if(Se===null)try{we.stateNode.nodeValue=re?"":we.memoizedProps}catch(Ge){Xt(t,t.return,Ge)}}else if((we.tag!==22&&we.tag!==23||we.memoizedState===null||we===t)&&we.child!==null){we.child.return=we,we=we.child;continue}if(we===t)break e;for(;we.sibling===null;){if(we.return===null||we.return===t)break e;Se===we&&(Se=null),we=we.return}Se===we&&(Se=null),we.sibling.return=we.return,we=we.sibling}}break;case 19:ui(i,t),Ti(t),c&4&&mp(t);break;case 21:break;default:ui(i,t),Ti(t)}}function Ti(t){var i=t.flags;if(i&2){try{e:{for(var o=t.return;o!==null;){if(fp(o)){var c=o;break e}o=o.return}throw Error(n(160))}switch(c.tag){case 5:var f=c.stateNode;c.flags&32&&(lt(f,""),c.flags&=-33);var x=hp(t);id(t,x,f);break;case 3:case 4:var M=c.stateNode.containerInfo,U=hp(t);nd(t,U,M);break;default:throw Error(n(161))}}catch(z){Xt(t,t.return,z)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function d0(t,i,o){Be=t,gp(t)}function gp(t,i,o){for(var c=(t.mode&1)!==0;Be!==null;){var f=Be,x=f.child;if(f.tag===22&&c){var M=f.memoizedState!==null||jo;if(!M){var U=f.alternate,z=U!==null&&U.memoizedState!==null||yn;U=jo;var re=yn;if(jo=M,(yn=z)&&!re)for(Be=f;Be!==null;)M=Be,z=M.child,M.tag===22&&M.memoizedState!==null?yp(f):z!==null?(z.return=M,Be=z):yp(f);for(;x!==null;)Be=x,gp(x),x=x.sibling;Be=f,jo=U,yn=re}vp(t)}else(f.subtreeFlags&8772)!==0&&x!==null?(x.return=f,Be=x):vp(t)}}function vp(t){for(;Be!==null;){var i=Be;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:yn||Oo(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!yn)if(o===null)c.componentDidMount();else{var f=i.elementType===i.type?o.memoizedProps:ci(i.type,o.memoizedProps);c.componentDidUpdate(f,o.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var x=i.updateQueue;x!==null&&_h(i,x,c);break;case 3:var M=i.updateQueue;if(M!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}_h(i,M,o)}break;case 5:var U=i.stateNode;if(o===null&&i.flags&4){o=U;var z=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":z.autoFocus&&o.focus();break;case"img":z.src&&(o.src=z.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var re=i.alternate;if(re!==null){var Se=re.memoizedState;if(Se!==null){var we=Se.dehydrated;we!==null&&sa(we)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}yn||i.flags&512&&td(i)}catch(ye){Xt(i,i.return,ye)}}if(i===t){Be=null;break}if(o=i.sibling,o!==null){o.return=i.return,Be=o;break}Be=i.return}}function _p(t){for(;Be!==null;){var i=Be;if(i===t){Be=null;break}var o=i.sibling;if(o!==null){o.return=i.return,Be=o;break}Be=i.return}}function yp(t){for(;Be!==null;){var i=Be;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{Oo(4,i)}catch(z){Xt(i,o,z)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var f=i.return;try{c.componentDidMount()}catch(z){Xt(i,f,z)}}var x=i.return;try{td(i)}catch(z){Xt(i,x,z)}break;case 5:var M=i.return;try{td(i)}catch(z){Xt(i,M,z)}}}catch(z){Xt(i,i.return,z)}if(i===t){Be=null;break}var U=i.sibling;if(U!==null){U.return=i.return,Be=U;break}Be=i.return}}var u0=Math.ceil,Bo=N.ReactCurrentDispatcher,rd=N.ReactCurrentOwner,Qn=N.ReactCurrentBatchConfig,wt=0,ln=null,Kt=null,fn=0,Vn=0,Es=ar(0),nn=0,Na=null,kr=0,zo=0,sd=0,Ca=null,Ln=null,ad=0,Ms=1/0,Bi=null,Vo=!1,od=null,fr=null,Ho=!1,hr=null,Go=0,Ra=0,ld=null,Wo=-1,Xo=0;function Tn(){return(wt&6)!==0?Te():Wo!==-1?Wo:Wo=Te()}function pr(t){return(t.mode&1)===0?1:(wt&2)!==0&&fn!==0?fn&-fn:$g.transition!==null?(Xo===0&&(Xo=bn()),Xo):(t=Ut,t!==0||(t=window.event,t=t===void 0?16:Ef(t.type)),t)}function fi(t,i,o,c){if(50<Ra)throw Ra=0,ld=null,Error(n(185));Nn(t,o,c),((wt&2)===0||t!==ln)&&(t===ln&&((wt&2)===0&&(zo|=o),nn===4&&mr(t,fn)),Dn(t,c),o===1&&wt===0&&(i.mode&1)===0&&(Ms=Te()+500,yo&&lr()))}function Dn(t,i){var o=t.callbackNode;Xn(t,i);var c=Ei(t,t===ln?fn:0);if(c===0)o!==null&&oe(o),t.callbackNode=null,t.callbackPriority=0;else if(i=c&-c,t.callbackPriority!==i){if(o!=null&&oe(o),i===1)t.tag===0?qg(Ep.bind(null,t)):oh(Ep.bind(null,t)),Hg(function(){(wt&6)===0&&lr()}),o=null;else{switch(pf(c)){case 1:o=He;break;case 4:o=rt;break;case 16:o=at;break;case 536870912:o=Et;break;default:o=at}o=Rp(o,Sp.bind(null,t))}t.callbackPriority=i,t.callbackNode=o}}function Sp(t,i){if(Wo=-1,Xo=0,(wt&6)!==0)throw Error(n(327));var o=t.callbackNode;if(bs()&&t.callbackNode!==o)return null;var c=Ei(t,t===ln?fn:0);if(c===0)return null;if((c&30)!==0||(c&t.expiredLanes)!==0||i)i=qo(t,c);else{i=c;var f=wt;wt|=2;var x=bp();(ln!==t||fn!==i)&&(Bi=null,Ms=Te()+500,Or(t,i));do try{p0();break}catch(U){Mp(t,U)}while(!0);Tc(),Bo.current=x,wt=f,Kt!==null?i=0:(ln=null,fn=0,i=nn)}if(i!==0){if(i===2&&(f=Li(t),f!==0&&(c=f,i=cd(t,f))),i===1)throw o=Na,Or(t,0),mr(t,c),Dn(t,Te()),o;if(i===6)mr(t,c);else{if(f=t.current.alternate,(c&30)===0&&!f0(f)&&(i=qo(t,c),i===2&&(x=Li(t),x!==0&&(c=x,i=cd(t,x))),i===1))throw o=Na,Or(t,0),mr(t,c),Dn(t,Te()),o;switch(t.finishedWork=f,t.finishedLanes=c,i){case 0:case 1:throw Error(n(345));case 2:Br(t,Ln,Bi);break;case 3:if(mr(t,c),(c&130023424)===c&&(i=ad+500-Te(),10<i)){if(Ei(t,0)!==0)break;if(f=t.suspendedLanes,(f&c)!==c){Tn(),t.pingedLanes|=t.suspendedLanes&f;break}t.timeoutHandle=mc(Br.bind(null,t,Ln,Bi),i);break}Br(t,Ln,Bi);break;case 4:if(mr(t,c),(c&4194240)===c)break;for(i=t.eventTimes,f=-1;0<c;){var M=31-ft(c);x=1<<M,M=i[M],M>f&&(f=M),c&=~x}if(c=f,c=Te()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*u0(c/1960))-c,10<c){t.timeoutHandle=mc(Br.bind(null,t,Ln,Bi),c);break}Br(t,Ln,Bi);break;case 5:Br(t,Ln,Bi);break;default:throw Error(n(329))}}}return Dn(t,Te()),t.callbackNode===o?Sp.bind(null,t):null}function cd(t,i){var o=Ca;return t.current.memoizedState.isDehydrated&&(Or(t,i).flags|=256),t=qo(t,i),t!==2&&(i=Ln,Ln=o,i!==null&&dd(i)),t}function dd(t){Ln===null?Ln=t:Ln.push.apply(Ln,t)}function f0(t){for(var i=t;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var c=0;c<o.length;c++){var f=o[c],x=f.getSnapshot;f=f.value;try{if(!oi(x(),f))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function mr(t,i){for(i&=~sd,i&=~zo,t.suspendedLanes|=i,t.pingedLanes&=~i,t=t.expirationTimes;0<i;){var o=31-ft(i),c=1<<o;t[o]=-1,i&=~c}}function Ep(t){if((wt&6)!==0)throw Error(n(327));bs();var i=Ei(t,0);if((i&1)===0)return Dn(t,Te()),null;var o=qo(t,i);if(t.tag!==0&&o===2){var c=Li(t);c!==0&&(i=c,o=cd(t,c))}if(o===1)throw o=Na,Or(t,0),mr(t,i),Dn(t,Te()),o;if(o===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=i,Br(t,Ln,Bi),Dn(t,Te()),null}function ud(t,i){var o=wt;wt|=1;try{return t(i)}finally{wt=o,wt===0&&(Ms=Te()+500,yo&&lr())}}function jr(t){hr!==null&&hr.tag===0&&(wt&6)===0&&bs();var i=wt;wt|=1;var o=Qn.transition,c=Ut;try{if(Qn.transition=null,Ut=1,t)return t()}finally{Ut=c,Qn.transition=o,wt=i,(wt&6)===0&&lr()}}function fd(){Vn=Es.current,zt(Es)}function Or(t,i){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,Vg(o)),Kt!==null)for(o=Kt.return;o!==null;){var c=o;switch(Sc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&vo();break;case 3:_s(),zt(Cn),zt(gn),Fc();break;case 5:Lc(c);break;case 4:_s();break;case 13:zt(Gt);break;case 19:zt(Gt);break;case 10:Ac(c.type._context);break;case 22:case 23:fd()}o=o.return}if(ln=t,Kt=t=xr(t.current,null),fn=Vn=i,nn=0,Na=null,sd=zo=kr=0,Ln=Ca=null,Fr!==null){for(i=0;i<Fr.length;i++)if(o=Fr[i],c=o.interleaved,c!==null){o.interleaved=null;var f=c.next,x=o.pending;if(x!==null){var M=x.next;x.next=f,c.next=M}o.pending=c}Fr=null}return t}function Mp(t,i){do{var o=Kt;try{if(Tc(),Ro.current=Fo,Po){for(var c=Wt.memoizedState;c!==null;){var f=c.queue;f!==null&&(f.pending=null),c=c.next}Po=!1}if(Ur=0,on=tn=Wt=null,Ea=!1,Ma=0,rd.current=null,o===null||o.return===null){nn=1,Na=i,Kt=null;break}e:{var x=t,M=o.return,U=o,z=i;if(i=fn,U.flags|=32768,z!==null&&typeof z=="object"&&typeof z.then=="function"){var re=z,Se=U,we=Se.tag;if((Se.mode&1)===0&&(we===0||we===11||we===15)){var ye=Se.alternate;ye?(Se.updateQueue=ye.updateQueue,Se.memoizedState=ye.memoizedState,Se.lanes=ye.lanes):(Se.updateQueue=null,Se.memoizedState=null)}var je=$h(M);if(je!==null){je.flags&=-257,Yh(je,M,U,x,i),je.mode&1&&qh(x,re,i),i=je,z=re;var Ve=i.updateQueue;if(Ve===null){var Ge=new Set;Ge.add(z),i.updateQueue=Ge}else Ve.add(z);break e}else{if((i&1)===0){qh(x,re,i),hd();break e}z=Error(n(426))}}else if(Vt&&U.mode&1){var $t=$h(M);if($t!==null){($t.flags&65536)===0&&($t.flags|=256),Yh($t,M,U,x,i),bc(ys(z,U));break e}}x=z=ys(z,U),nn!==4&&(nn=2),Ca===null?Ca=[x]:Ca.push(x),x=M;do{switch(x.tag){case 3:x.flags|=65536,i&=-i,x.lanes|=i;var J=Wh(x,z,i);vh(x,J);break e;case 1:U=z;var W=x.type,ee=x.stateNode;if((x.flags&128)===0&&(typeof W.getDerivedStateFromError=="function"||ee!==null&&typeof ee.componentDidCatch=="function"&&(fr===null||!fr.has(ee)))){x.flags|=65536,i&=-i,x.lanes|=i;var Ae=Xh(x,U,i);vh(x,Ae);break e}}x=x.return}while(x!==null)}Tp(o)}catch($e){i=$e,Kt===o&&o!==null&&(Kt=o=o.return);continue}break}while(!0)}function bp(){var t=Bo.current;return Bo.current=Fo,t===null?Fo:t}function hd(){(nn===0||nn===3||nn===2)&&(nn=4),ln===null||(kr&268435455)===0&&(zo&268435455)===0||mr(ln,fn)}function qo(t,i){var o=wt;wt|=2;var c=bp();(ln!==t||fn!==i)&&(Bi=null,Or(t,i));do try{h0();break}catch(f){Mp(t,f)}while(!0);if(Tc(),wt=o,Bo.current=c,Kt!==null)throw Error(n(261));return ln=null,fn=0,nn}function h0(){for(;Kt!==null;)wp(Kt)}function p0(){for(;Kt!==null&&!K();)wp(Kt)}function wp(t){var i=Cp(t.alternate,t,Vn);t.memoizedProps=t.pendingProps,i===null?Tp(t):Kt=i,rd.current=null}function Tp(t){var i=t;do{var o=i.alternate;if(t=i.return,(i.flags&32768)===0){if(o=a0(o,i,Vn),o!==null){Kt=o;return}}else{if(o=o0(o,i),o!==null){o.flags&=32767,Kt=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{nn=6,Kt=null;return}}if(i=i.sibling,i!==null){Kt=i;return}Kt=i=t}while(i!==null);nn===0&&(nn=5)}function Br(t,i,o){var c=Ut,f=Qn.transition;try{Qn.transition=null,Ut=1,m0(t,i,o,c)}finally{Qn.transition=f,Ut=c}return null}function m0(t,i,o,c){do bs();while(hr!==null);if((wt&6)!==0)throw Error(n(327));o=t.finishedWork;var f=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var x=o.lanes|o.childLanes;if(eo(t,x),t===ln&&(Kt=ln=null,fn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Ho||(Ho=!0,Rp(at,function(){return bs(),null})),x=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||x){x=Qn.transition,Qn.transition=null;var M=Ut;Ut=1;var U=wt;wt|=4,rd.current=null,c0(t,o),xp(o,t),Ig(hc),io=!!fc,hc=fc=null,t.current=o,d0(o),Ne(),wt=U,Ut=M,Qn.transition=x}else t.current=o;if(Ho&&(Ho=!1,hr=t,Go=f),x=t.pendingLanes,x===0&&(fr=null),mn(o.stateNode),Dn(t,Te()),i!==null)for(c=t.onRecoverableError,o=0;o<i.length;o++)f=i[o],c(f.value,{componentStack:f.stack,digest:f.digest});if(Vo)throw Vo=!1,t=od,od=null,t;return(Go&1)!==0&&t.tag!==0&&bs(),x=t.pendingLanes,(x&1)!==0?t===ld?Ra++:(Ra=0,ld=t):Ra=0,lr(),null}function bs(){if(hr!==null){var t=pf(Go),i=Qn.transition,o=Ut;try{if(Qn.transition=null,Ut=16>t?16:t,hr===null)var c=!1;else{if(t=hr,hr=null,Go=0,(wt&6)!==0)throw Error(n(331));var f=wt;for(wt|=4,Be=t.current;Be!==null;){var x=Be,M=x.child;if((Be.flags&16)!==0){var U=x.deletions;if(U!==null){for(var z=0;z<U.length;z++){var re=U[z];for(Be=re;Be!==null;){var Se=Be;switch(Se.tag){case 0:case 11:case 15:Aa(8,Se,x)}var we=Se.child;if(we!==null)we.return=Se,Be=we;else for(;Be!==null;){Se=Be;var ye=Se.sibling,je=Se.return;if(up(Se),Se===re){Be=null;break}if(ye!==null){ye.return=je,Be=ye;break}Be=je}}}var Ve=x.alternate;if(Ve!==null){var Ge=Ve.child;if(Ge!==null){Ve.child=null;do{var $t=Ge.sibling;Ge.sibling=null,Ge=$t}while(Ge!==null)}}Be=x}}if((x.subtreeFlags&2064)!==0&&M!==null)M.return=x,Be=M;else e:for(;Be!==null;){if(x=Be,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:Aa(9,x,x.return)}var J=x.sibling;if(J!==null){J.return=x.return,Be=J;break e}Be=x.return}}var W=t.current;for(Be=W;Be!==null;){M=Be;var ee=M.child;if((M.subtreeFlags&2064)!==0&&ee!==null)ee.return=M,Be=ee;else e:for(M=W;Be!==null;){if(U=Be,(U.flags&2048)!==0)try{switch(U.tag){case 0:case 11:case 15:Oo(9,U)}}catch($e){Xt(U,U.return,$e)}if(U===M){Be=null;break e}var Ae=U.sibling;if(Ae!==null){Ae.return=U.return,Be=Ae;break e}Be=U.return}}if(wt=f,lr(),yt&&typeof yt.onPostCommitFiberRoot=="function")try{yt.onPostCommitFiberRoot(Lt,t)}catch{}c=!0}return c}finally{Ut=o,Qn.transition=i}}return!1}function Ap(t,i,o){i=ys(o,i),i=Wh(t,i,1),t=dr(t,i,1),i=Tn(),t!==null&&(Nn(t,1,i),Dn(t,i))}function Xt(t,i,o){if(t.tag===3)Ap(t,t,o);else for(;i!==null;){if(i.tag===3){Ap(i,t,o);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(fr===null||!fr.has(c))){t=ys(o,t),t=Xh(i,t,1),i=dr(i,t,1),t=Tn(),i!==null&&(Nn(i,1,t),Dn(i,t));break}}i=i.return}}function x0(t,i,o){var c=t.pingCache;c!==null&&c.delete(i),i=Tn(),t.pingedLanes|=t.suspendedLanes&o,ln===t&&(fn&o)===o&&(nn===4||nn===3&&(fn&130023424)===fn&&500>Te()-ad?Or(t,0):sd|=o),Dn(t,i)}function Np(t,i){i===0&&((t.mode&1)===0?i=1:(i=ai,ai<<=1,(ai&130023424)===0&&(ai=4194304)));var o=Tn();t=ki(t,i),t!==null&&(Nn(t,i,o),Dn(t,o))}function g0(t){var i=t.memoizedState,o=0;i!==null&&(o=i.retryLane),Np(t,o)}function v0(t,i){var o=0;switch(t.tag){case 13:var c=t.stateNode,f=t.memoizedState;f!==null&&(o=f.retryLane);break;case 19:c=t.stateNode;break;default:throw Error(n(314))}c!==null&&c.delete(i),Np(t,o)}var Cp;Cp=function(t,i,o){if(t!==null)if(t.memoizedProps!==i.pendingProps||Cn.current)Pn=!0;else{if((t.lanes&o)===0&&(i.flags&128)===0)return Pn=!1,s0(t,i,o);Pn=(t.flags&131072)!==0}else Pn=!1,Vt&&(i.flags&1048576)!==0&&lh(i,Eo,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;ko(t,i),t=i.pendingProps;var f=fs(i,gn.current);vs(i,o),f=kc(null,i,c,t,f,o);var x=jc();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Rn(c)?(x=!0,_o(i)):x=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Rc(i),f.updater=Io,i.stateNode=f,f._reactInternals=i,Gc(i,c,t,o),i=$c(null,i,c,!0,x,o)):(i.tag=0,Vt&&x&&yc(i),wn(null,i,f,o),i=i.child),i;case 16:c=i.elementType;e:{switch(ko(t,i),t=i.pendingProps,f=c._init,c=f(c._payload),i.type=c,f=i.tag=y0(c),t=ci(c,t),f){case 0:i=qc(null,i,c,t,o);break e;case 1:i=tp(null,i,c,t,o);break e;case 11:i=Kh(null,i,c,t,o);break e;case 14:i=Zh(null,i,c,ci(c.type,t),o);break e}throw Error(n(306,c,""))}return i;case 0:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:ci(c,f),qc(t,i,c,f,o);case 1:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:ci(c,f),tp(t,i,c,f,o);case 3:e:{if(np(i),t===null)throw Error(n(387));c=i.pendingProps,x=i.memoizedState,f=x.element,gh(t,i),No(i,c,null,o);var M=i.memoizedState;if(c=M.element,x.isDehydrated)if(x={element:c,isDehydrated:!1,cache:M.cache,pendingSuspenseBoundaries:M.pendingSuspenseBoundaries,transitions:M.transitions},i.updateQueue.baseState=x,i.memoizedState=x,i.flags&256){f=ys(Error(n(423)),i),i=ip(t,i,c,o,f);break e}else if(c!==f){f=ys(Error(n(424)),i),i=ip(t,i,c,o,f);break e}else for(zn=sr(i.stateNode.containerInfo.firstChild),Bn=i,Vt=!0,li=null,o=mh(i,null,c,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(ms(),c===f){i=Oi(t,i,o);break e}wn(t,i,c,o)}i=i.child}return i;case 5:return yh(i),t===null&&Mc(i),c=i.type,f=i.pendingProps,x=t!==null?t.memoizedProps:null,M=f.children,pc(c,f)?M=null:x!==null&&pc(c,x)&&(i.flags|=32),ep(t,i),wn(t,i,M,o),i.child;case 6:return t===null&&Mc(i),null;case 13:return rp(t,i,o);case 4:return Pc(i,i.stateNode.containerInfo),c=i.pendingProps,t===null?i.child=xs(i,null,c,o):wn(t,i,c,o),i.child;case 11:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:ci(c,f),Kh(t,i,c,f,o);case 7:return wn(t,i,i.pendingProps,o),i.child;case 8:return wn(t,i,i.pendingProps.children,o),i.child;case 12:return wn(t,i,i.pendingProps.children,o),i.child;case 10:e:{if(c=i.type._context,f=i.pendingProps,x=i.memoizedProps,M=f.value,Ot(wo,c._currentValue),c._currentValue=M,x!==null)if(oi(x.value,M)){if(x.children===f.children&&!Cn.current){i=Oi(t,i,o);break e}}else for(x=i.child,x!==null&&(x.return=i);x!==null;){var U=x.dependencies;if(U!==null){M=x.child;for(var z=U.firstContext;z!==null;){if(z.context===c){if(x.tag===1){z=ji(-1,o&-o),z.tag=2;var re=x.updateQueue;if(re!==null){re=re.shared;var Se=re.pending;Se===null?z.next=z:(z.next=Se.next,Se.next=z),re.pending=z}}x.lanes|=o,z=x.alternate,z!==null&&(z.lanes|=o),Nc(x.return,o,i),U.lanes|=o;break}z=z.next}}else if(x.tag===10)M=x.type===i.type?null:x.child;else if(x.tag===18){if(M=x.return,M===null)throw Error(n(341));M.lanes|=o,U=M.alternate,U!==null&&(U.lanes|=o),Nc(M,o,i),M=x.sibling}else M=x.child;if(M!==null)M.return=x;else for(M=x;M!==null;){if(M===i){M=null;break}if(x=M.sibling,x!==null){x.return=M.return,M=x;break}M=M.return}x=M}wn(t,i,f.children,o),i=i.child}return i;case 9:return f=i.type,c=i.pendingProps.children,vs(i,o),f=Kn(f),c=c(f),i.flags|=1,wn(t,i,c,o),i.child;case 14:return c=i.type,f=ci(c,i.pendingProps),f=ci(c.type,f),Zh(t,i,c,f,o);case 15:return Qh(t,i,i.type,i.pendingProps,o);case 17:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:ci(c,f),ko(t,i),i.tag=1,Rn(c)?(t=!0,_o(i)):t=!1,vs(i,o),Hh(i,c,f),Gc(i,c,f,o),$c(null,i,c,!0,t,o);case 19:return ap(t,i,o);case 22:return Jh(t,i,o)}throw Error(n(156,i.tag))};function Rp(t,i){return ae(t,i)}function _0(t,i,o,c){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(t,i,o,c){return new _0(t,i,o,c)}function pd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function y0(t){if(typeof t=="function")return pd(t)?1:0;if(t!=null){if(t=t.$$typeof,t===se)return 11;if(t===pe)return 14}return 2}function xr(t,i){var o=t.alternate;return o===null?(o=Jn(t.tag,i,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=i,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,i=t.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function $o(t,i,o,c,f,x){var M=2;if(c=t,typeof t=="function")pd(t)&&(M=1);else if(typeof t=="string")M=5;else e:switch(t){case j:return zr(o.children,f,x,i);case G:M=8,f|=8;break;case P:return t=Jn(12,o,i,f|2),t.elementType=P,t.lanes=x,t;case B:return t=Jn(13,o,i,f),t.elementType=B,t.lanes=x,t;case fe:return t=Jn(19,o,i,f),t.elementType=fe,t.lanes=x,t;case le:return Yo(o,f,x,i);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case C:M=10;break e;case V:M=9;break e;case se:M=11;break e;case pe:M=14;break e;case H:M=16,c=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return i=Jn(M,o,i,f),i.elementType=t,i.type=c,i.lanes=x,i}function zr(t,i,o,c){return t=Jn(7,t,c,i),t.lanes=o,t}function Yo(t,i,o,c){return t=Jn(22,t,c,i),t.elementType=le,t.lanes=o,t.stateNode={isHidden:!1},t}function md(t,i,o){return t=Jn(6,t,null,i),t.lanes=o,t}function xd(t,i,o){return i=Jn(4,t.children!==null?t.children:[],t.key,i),i.lanes=o,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}function S0(t,i,o,c,f){this.tag=i,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=qn(0),this.expirationTimes=qn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qn(0),this.identifierPrefix=c,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function gd(t,i,o,c,f,x,M,U,z){return t=new S0(t,i,o,U,z),i===1?(i=1,x===!0&&(i|=8)):i=0,x=Jn(3,null,null,i),t.current=x,x.stateNode=t,x.memoizedState={element:c,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Rc(x),t}function E0(t,i,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:O,key:c==null?null:""+c,children:t,containerInfo:i,implementation:o}}function Pp(t){if(!t)return or;t=t._reactInternals;e:{if(Si(t)!==t||t.tag!==1)throw Error(n(170));var i=t;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Rn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(n(171))}if(t.tag===1){var o=t.type;if(Rn(o))return sh(t,o,i)}return i}function Lp(t,i,o,c,f,x,M,U,z){return t=gd(o,c,!0,t,f,x,M,U,z),t.context=Pp(null),o=t.current,c=Tn(),f=pr(o),x=ji(c,f),x.callback=i??null,dr(o,x,f),t.current.lanes=f,Nn(t,f,c),Dn(t,c),t}function Ko(t,i,o,c){var f=i.current,x=Tn(),M=pr(f);return o=Pp(o),i.context===null?i.context=o:i.pendingContext=o,i=ji(x,M),i.payload={element:t},c=c===void 0?null:c,c!==null&&(i.callback=c),t=dr(f,i,M),t!==null&&(fi(t,f,M,x),Ao(t,f,M)),M}function Zo(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Dp(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<i?o:i}}function vd(t,i){Dp(t,i),(t=t.alternate)&&Dp(t,i)}function M0(){return null}var Fp=typeof reportError=="function"?reportError:function(t){console.error(t)};function _d(t){this._internalRoot=t}Qo.prototype.render=_d.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(n(409));Ko(t,i,null,null)},Qo.prototype.unmount=_d.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;jr(function(){Ko(null,t,null,null)}),i[Di]=null}};function Qo(t){this._internalRoot=t}Qo.prototype.unstable_scheduleHydration=function(t){if(t){var i=gf();t={blockedOn:null,target:t,priority:i};for(var o=0;o<nr.length&&i!==0&&i<nr[o].priority;o++);nr.splice(o,0,t),o===0&&yf(t)}};function yd(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Jo(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Ip(){}function b0(t,i,o,c,f){if(f){if(typeof c=="function"){var x=c;c=function(){var re=Zo(M);x.call(re)}}var M=Lp(i,c,t,0,null,!1,!1,"",Ip);return t._reactRootContainer=M,t[Di]=M.current,pa(t.nodeType===8?t.parentNode:t),jr(),M}for(;f=t.lastChild;)t.removeChild(f);if(typeof c=="function"){var U=c;c=function(){var re=Zo(z);U.call(re)}}var z=gd(t,0,!1,null,null,!1,!1,"",Ip);return t._reactRootContainer=z,t[Di]=z.current,pa(t.nodeType===8?t.parentNode:t),jr(function(){Ko(i,z,o,c)}),z}function el(t,i,o,c,f){var x=o._reactRootContainer;if(x){var M=x;if(typeof f=="function"){var U=f;f=function(){var z=Zo(M);U.call(z)}}Ko(i,M,t,f)}else M=b0(o,i,t,f,c);return Zo(M)}mf=function(t){switch(t.tag){case 3:var i=t.stateNode;if(i.current.memoizedState.isDehydrated){var o=en(i.pendingLanes);o!==0&&(Gl(i,o|1),Dn(i,Te()),(wt&6)===0&&(Ms=Te()+500,lr()))}break;case 13:jr(function(){var c=ki(t,1);if(c!==null){var f=Tn();fi(c,t,1,f)}}),vd(t,1)}},Wl=function(t){if(t.tag===13){var i=ki(t,134217728);if(i!==null){var o=Tn();fi(i,t,134217728,o)}vd(t,134217728)}},xf=function(t){if(t.tag===13){var i=pr(t),o=ki(t,i);if(o!==null){var c=Tn();fi(o,t,i,c)}vd(t,i)}},gf=function(){return Ut},vf=function(t,i){var o=Ut;try{return Ut=t,i()}finally{Ut=o}},De=function(t,i,o){switch(i){case"input":if(ot(t,o),i=o.name,o.type==="radio"&&i!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var c=o[i];if(c!==t&&c.form===t.form){var f=go(c);if(!f)throw Error(n(90));dt(c),ot(c,f)}}}break;case"textarea":ce(t,o);break;case"select":i=o.value,i!=null&&L(t,!!o.multiple,i,!1)}},ct=ud,St=jr;var w0={usingClientEntryPoint:!1,Events:[ga,ds,go,ve,Ce,ud]},Pa={findFiberByHostInstance:Rr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},T0={bundleType:Pa.bundleType,version:Pa.version,rendererPackageName:Pa.rendererPackageName,rendererConfig:Pa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:N.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=A(t),t===null?null:t.stateNode},findFiberByHostInstance:Pa.findFiberByHostInstance||M0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tl.isDisabled&&tl.supportsFiber)try{Lt=tl.inject(T0),yt=tl}catch{}}return Fn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=w0,Fn.createPortal=function(t,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!yd(i))throw Error(n(200));return E0(t,i,null,o)},Fn.createRoot=function(t,i){if(!yd(t))throw Error(n(299));var o=!1,c="",f=Fp;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=gd(t,1,!1,null,null,o,!1,c,f),t[Di]=i.current,pa(t.nodeType===8?t.parentNode:t),new _d(i)},Fn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=A(i),t=t===null?null:t.stateNode,t},Fn.flushSync=function(t){return jr(t)},Fn.hydrate=function(t,i,o){if(!Jo(i))throw Error(n(200));return el(null,t,i,!0,o)},Fn.hydrateRoot=function(t,i,o){if(!yd(t))throw Error(n(405));var c=o!=null&&o.hydratedSources||null,f=!1,x="",M=Fp;if(o!=null&&(o.unstable_strictMode===!0&&(f=!0),o.identifierPrefix!==void 0&&(x=o.identifierPrefix),o.onRecoverableError!==void 0&&(M=o.onRecoverableError)),i=Lp(i,null,t,1,o??null,f,!1,x,M),t[Di]=i.current,pa(t),c)for(t=0;t<c.length;t++)o=c[t],f=o._getVersion,f=f(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,f]:i.mutableSourceEagerHydrationData.push(o,f);return new Qo(i)},Fn.render=function(t,i,o){if(!Jo(i))throw Error(n(200));return el(null,t,i,!1,o)},Fn.unmountComponentAtNode=function(t){if(!Jo(t))throw Error(n(40));return t._reactRootContainer?(jr(function(){el(null,null,t,!1,function(){t._reactRootContainer=null,t[Di]=null})}),!0):!1},Fn.unstable_batchedUpdates=ud,Fn.unstable_renderSubtreeIntoContainer=function(t,i,o,c){if(!Jo(o))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return el(t,i,o,!1,c)},Fn.version="18.3.1-next-f1338f8080-20240426",Fn}var Hp;function F0(){if(Hp)return Md.exports;Hp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Md.exports=D0(),Md.exports}var Gp;function I0(){if(Gp)return nl;Gp=1;var s=F0();return nl.createRoot=s.createRoot,nl.hydrateRoot=s.hydrateRoot,nl}var U0=I0();const k0=tx(U0);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j0=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),ix=(...s)=>s.filter((e,n,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var O0={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B0=Ee.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:l="",children:d,iconNode:u,...h},m)=>Ee.createElement("svg",{ref:m,...O0,width:e,height:e,stroke:s,strokeWidth:r?Number(n)*24/Number(e):n,className:ix("lucide",l),...h},[...u.map(([g,S])=>Ee.createElement(g,S)),...Array.isArray(d)?d:[d]]));/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vt=(s,e)=>{const n=Ee.forwardRef(({className:r,...l},d)=>Ee.createElement(B0,{ref:d,iconNode:e,className:ix(`lucide-${j0(s)}`,r),...l}));return n.displayName=`${s}`,n};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z0=vt("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oa=vt("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rx=vt("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sx=vt("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wp=vt("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V0=vt("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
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
 */const H0=vt("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G0=vt("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W0=vt("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X0=vt("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ax=vt("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q0=vt("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ox=vt("FileCode",[["path",{d:"M10 12.5 8 15l2 2.5",key:"1tg20x"}],["path",{d:"m14 12.5 2 2.5-2 2.5",key:"yinavb"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z",key:"1mlx9k"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xp=vt("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $0=vt("GitBranch",[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dl=vt("GitFork",[["circle",{cx:"12",cy:"18",r:"3",key:"1mpf1b"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["path",{d:"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9",key:"1uq4wg"}],["path",{d:"M12 12v3",key:"158kv8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lx=vt("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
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
 */const Y0=vt("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K0=vt("Network",[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ku=vt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cx=vt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dx=vt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yi=vt("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ux=vt("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fx=vt("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hx=vt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z0=vt("Table",[["path",{d:"M12 3v18",key:"108xh3"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const px=vt("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q0=vt("TrendingDown",[["polyline",{points:"22 17 13.5 8.5 8.5 13.5 2 7",key:"1r2t7k"}],["polyline",{points:"16 17 22 17 22 11",key:"11uiuu"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mx=vt("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ha=vt("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J0=vt("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xx=vt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Ft="/api";async function It(s,e){const n=await fetch(s,e);if(!n.ok){const r=await n.json().catch(()=>({}));throw new Error(r.detail||`API Error ${n.status}: ${n.statusText}`)}return n.json()}const rn={getOverview:()=>It(`${Ft}/overview`),get3DGraphData:(s="runtime_induced",e=400,n)=>{let r=`${Ft}/graph/data?view=${s}&limit=${e}`;return n&&(r+=`&focus=${encodeURIComponent(n)}`),It(r)},getPackageDetail:s=>It(`${Ft}/graph/package/${encodeURIComponent(s)}`),searchPackages:s=>It(`${Ft}/graph/search?q=${encodeURIComponent(s)}`),getVulnerabilities:(s=1,e=50,n,r)=>{let l=`${Ft}/vulnerabilities?page=${s}&page_size=${e}`;return n&&(l+=`&status=${encodeURIComponent(n)}`),r&&(l+=`&search=${encodeURIComponent(r)}`),It(l)},getPositiveCases:()=>It(`${Ft}/vulnerabilities/positives`),getPrioritizationScores:(s="M7",e=.5,n=1,r=50,l)=>{let d=`${Ft}/prioritization/scores?model=${s}&alpha=${e}&page=${n}&page_size=${r}`;return l&&(d+=`&search=${encodeURIComponent(l)}`),It(d)},getCorrelations:()=>It(`${Ft}/prioritization/correlations`),getAlphaSweep:()=>It(`${Ft}/prioritization/alpha-sweep`),getSimulations:()=>It(`${Ft}/simulation/scenarios`),getSimulationDetail:s=>It(`${Ft}/simulation/scenarios/${encodeURIComponent(s)}`),getOptimizations:()=>It(`${Ft}/optimization/solutions`),getBudgetSensitivity:()=>It(`${Ft}/optimization/budget-sensitivity`),getAbout:()=>It(`${Ft}/about`),runInteractiveSimulation:s=>It(`${Ft}/simulation/run`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}),liveLookup:s=>It(`${Ft}/vulnerabilities/live-lookup`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}),analyzeProject:s=>It(`${Ft}/project/analyze`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}),getMLMetrics:()=>It(`${Ft}/ml/metrics`),getSixModels:()=>It(`${Ft}/ml/six-models`),getBestModel:()=>It(`${Ft}/ml/best-model`),predictExposure:(s,e=!0)=>It(`${Ft}/ml/predict?compare_ground_truth=${e}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}),comparePredictionVsActual:s=>It(`${Ft}/ml/predict-vs-actual/${encodeURIComponent(s)}`),getExposureExperiments:()=>It(`${Ft}/ml/exposure/experiments`),getExposureBestModel:()=>It(`${Ft}/ml/exposure/best-model`),predictExposureV2:(s,e,n=!0)=>{const r=new URLSearchParams({compare_ground_truth:String(n)});return e&&r.append("experiment_id",e),It(`${Ft}/ml/exposure/predict?${r.toString()}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)})},compareExposurePredictionVsActual:(s,e)=>{const n=e?`?experiment_id=${encodeURIComponent(e)}`:"";return It(`${Ft}/ml/exposure/predict-vs-actual/${encodeURIComponent(s)}${n}`)},getRiskExperiments:()=>It(`${Ft}/ml/risk/experiments`),getRiskBestModel:()=>It(`${Ft}/ml/risk/best-model`),predictRisk:(s,e,n=!0)=>{const r=new URLSearchParams({compare_ground_truth:String(n)});return e&&r.append("experiment_id",e),It(`${Ft}/ml/risk/predict?${r.toString()}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)})},compareRiskPredictionVsActual:(s,e)=>{const n=e?`?experiment_id=${encodeURIComponent(e)}`:"";return It(`${Ft}/ml/risk/predict-vs-actual/${encodeURIComponent(s)}${n}`)}},Ga=({message:s="Absence of Evidence != Evidence of Absence: Exactly 6 package versions in the canonical 1,000-package sample matched published OSV advisories. The remaining 994 packages (NO_KNOWN_MATCH) are not verified safe. Two packages failed registry collection (QUERY_FAILED).",variant:e="warning"})=>{const n=e==="warning";return a.jsxs("div",{className:`p-4 rounded-xl border flex items-start gap-3 my-4 text-xs leading-relaxed shadow-sm ${n?"bg-amber-50/80 border-amber-200 text-amber-950":"bg-indigo-50/80 border-indigo-200 text-indigo-950"}`,children:[n?a.jsx(Ha,{className:"w-4 h-4 text-amber-600 shrink-0 mt-0.5"}):a.jsx(ux,{className:"w-4 h-4 text-indigo-600 shrink-0 mt-0.5"}),a.jsxs("div",{children:[a.jsx("span",{className:"font-bold tracking-wide mr-1.5 uppercase text-[11px] font-mono",children:n?"Scientific Integrity Mandate:":"Research Specification:"}),a.jsx("span",{className:n?"text-amber-900 font-medium":"text-indigo-900 font-medium",children:s})]})]})},ev=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=Ee.useState(null),[l,d]=Ee.useState(!0),[u,h]=Ee.useState(null);return Ee.useEffect(()=>{rn.getOverview().then(m=>{r(m),d(!1)}).catch(m=>{h(m.message),d(!1)})},[]),l?a.jsxs("div",{className:"flex flex-col items-center justify-center min-h-[50vh] gap-3",children:[a.jsx("div",{className:"w-9 h-9 border-3 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"}),a.jsx("p",{className:"text-xs font-mono text-[#667085] tracking-wider uppercase font-medium",children:"Loading Supply Chain Telemetry..."})]}):u||!n?a.jsxs("div",{className:"p-8 text-center glass-panel glass-panel-threat max-w-xl mx-auto my-12 bg-white",children:[a.jsx(Yi,{className:"w-10 h-10 text-red-600 mx-auto mb-3"}),a.jsx("h3",{className:"text-base font-bold text-[#172033] mb-2",children:"Supply Chain Telemetry Unavailable"}),a.jsx("p",{className:"text-xs text-[#667085] mb-4",children:u||"Failed to load command center KPIs."}),a.jsx("button",{onClick:()=>window.location.reload(),className:"btn-primary text-xs",children:"Retry Ingestion"})]}):a.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[a.jsxs("div",{className:"p-6 sm:p-8 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm relative overflow-hidden",children:[a.jsx("div",{className:"absolute top-0 right-0 w-80 h-80 bg-indigo-50/60 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"}),a.jsx("div",{className:"absolute bottom-0 right-1/4 w-60 h-60 bg-blue-50/50 rounded-full blur-2xl pointer-events-none"}),a.jsxs("div",{className:"flex flex-col lg:flex-row lg:items-end justify-between gap-6 relative z-10",children:[a.jsxs("div",{className:"max-w-4xl space-y-3",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsxs("span",{className:"editorial-hero-tag",children:[a.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse"}),"Empirical Supply Chain Intelligence"]}),a.jsx("span",{className:"text-[11px] font-mono text-[#94A3B8] font-medium",children:"// Population: dist-tags.latest"})]}),a.jsxs("h2",{className:"text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#172033] tracking-tight leading-tight uppercase font-sans",children:["Topological ",a.jsx("span",{className:"text-indigo-600",children:"Attack Surface"})," Architecture"]}),a.jsx("p",{className:"text-sm text-[#475569] leading-relaxed max-w-3xl font-normal pt-0.5",children:"SentinelGraph evaluates how vulnerability blast radius concentrates in recursive structural hubs. Conventional CVE triage without topological modeling fundamentally misallocates security engineering effort."})]}),a.jsxs("div",{className:"bg-[#F8FAFC] border border-[#E2E8F0] p-4 rounded-xl font-mono text-xs text-[#475569] space-y-2 w-full lg:w-auto lg:min-w-[280px] shadow-2xs",children:[a.jsx("div",{className:"text-[10px] text-[#94A3B8] uppercase font-bold tracking-wider",children:"// Research Specification"}),a.jsxs("div",{className:"flex items-center justify-between gap-4",children:[a.jsx("span",{className:"text-[#64748B]",children:"Canonical Sample:"}),a.jsx("span",{className:"text-[#172033] font-bold",children:"1,000 Pkgs"})]}),a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1",children:[a.jsx("span",{className:"text-[#64748B]",children:"Graph Convention:"}),a.jsx("span",{className:"text-indigo-600 font-bold text-[11px]",children:"A ──► B (A depends on B)"})]}),a.jsxs("div",{className:"flex items-center justify-between gap-4",children:[a.jsx("span",{className:"text-[#64748B]",children:"OSV Matches:"}),a.jsx("span",{className:"text-red-600 font-bold",children:"6 Verified (0.6%)"})]})]})]})]}),a.jsx(Ga,{message:n.scientific_integrity_notice,variant:"warning"}),a.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-12 gap-5",children:[a.jsxs("div",{className:"md:col-span-4 glass-panel p-6 flex flex-col justify-between border-t-4 border-t-indigo-600 bg-white",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center justify-between text-[#64748B] mb-2",children:[a.jsx("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-[#475569]",children:"01 // Population"}),a.jsx("div",{className:"w-7 h-7 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600",children:a.jsx(Gs,{className:"w-4 h-4"})})]}),a.jsx("div",{className:"text-4xl sm:text-5xl font-black text-[#172033] font-mono tracking-tight",children:n.canonical_packages_count.toLocaleString()}),a.jsx("div",{className:"text-xs text-[#64748B] mt-2 font-medium",children:"Canonical npm Packages Assessed"})]}),a.jsxs("div",{className:"mt-5 pt-3 border-t border-[#F1F5F9] flex items-center justify-between text-xs font-mono text-[#64748B]",children:[a.jsx("span",{children:"dist-tags.latest"}),a.jsx("span",{className:"text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200",children:"100% Ingestion"})]})]}),a.jsxs("div",{className:"md:col-span-5 glass-panel p-6 flex flex-col justify-between border-t-4 border-t-slate-700 bg-white",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center justify-between text-[#64748B] mb-2",children:[a.jsx("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-[#475569]",children:"02 // Graph Topology"}),a.jsx("div",{className:"w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700",children:a.jsx($0,{className:"w-4 h-4"})})]}),a.jsx("div",{className:"text-4xl sm:text-5xl font-black text-indigo-600 font-mono tracking-tight",children:n.runtime_induced_edges.toLocaleString()}),a.jsx("div",{className:"text-xs text-[#64748B] mt-2 font-medium",children:"Runtime Induced Edges (14,733 raw declarations)"})]}),a.jsxs("div",{className:"mt-5 pt-3 border-t border-[#F1F5F9] flex items-center justify-between text-xs font-mono text-[#475569]",children:[a.jsx("span",{children:"Giant Component:"}),a.jsxs("span",{className:"text-[#172033] font-bold bg-[#F1F5F9] px-2 py-0.5 rounded",children:[(n.giant_component_fraction*100).toFixed(1),"% (",n.giant_component_size," pkgs)"]})]})]}),a.jsxs("div",{className:"md:col-span-3 glass-panel p-6 flex flex-col justify-between border-t-4 border-t-red-600 bg-white",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center justify-between text-[#64748B] mb-2",children:[a.jsx("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-red-700",children:"03 // Threat Reality"}),a.jsx("div",{className:"w-7 h-7 rounded-lg bg-red-50 flex items-center justify-center text-red-600",children:a.jsx(Yi,{className:"w-4 h-4"})})]}),a.jsxs("div",{className:"text-4xl sm:text-5xl font-black text-red-600 font-mono tracking-tight flex items-baseline gap-2",children:[n.status_counts.MATCHED_VULNERABILITY,a.jsx("span",{className:"text-xs font-normal text-[#94A3B8] font-mono",children:"/ 1,000"})]}),a.jsx("div",{className:"text-xs text-[#475569] mt-2 font-medium",children:"Verified OSV Advisory Matches (0.6%)"})]}),a.jsx("div",{className:"mt-5 pt-3 border-t border-red-100 text-[11px] text-red-700 font-mono font-medium",children:"Absence of evidence != Safe"})]})]}),a.jsxs("div",{className:"space-y-3",children:[a.jsxs("div",{className:"flex items-center justify-between text-xs font-mono font-bold text-[#64748B] uppercase tracking-wider",children:[a.jsx("span",{children:"// Interactive Analysis Workspaces"}),a.jsx("span",{children:"Click to Launch"})]}),a.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",children:[a.jsxs("button",{onClick:()=>e("simulation"),className:"p-5 rounded-xl bg-white border border-[#E2E8F0] hover:border-indigo-500 hover:shadow-card-hover transition-all group text-left flex flex-col justify-between shadow-xs",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center justify-between mb-3",children:[a.jsx("span",{className:"text-[10px] font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200/60",children:"01 // DYNAMIC"}),a.jsx(Os,{className:"w-4 h-4 text-[#CBD5E1] group-hover:text-indigo-600 transition-colors"})]}),a.jsx("h4",{className:"text-sm font-bold text-[#172033] group-hover:text-indigo-600 transition-colors",children:"What-If Simulator"}),a.jsx("p",{className:"text-xs text-[#667085] mt-1.5 leading-relaxed",children:"Sever nodes and edges in-memory; compute real-time NetworkX topological deltas and severed dependents."})]}),a.jsxs("div",{className:"text-xs font-mono font-bold text-indigo-600 mt-4 flex items-center gap-1.5",children:["Launch Simulator ",a.jsx(Oa,{className:"w-3.5 h-3.5"})]})]}),a.jsxs("button",{onClick:()=>e("graph3d"),className:"p-5 rounded-xl bg-white border border-[#E2E8F0] hover:border-indigo-500 hover:shadow-card-hover transition-all group text-left flex flex-col justify-between shadow-xs",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center justify-between mb-3",children:[a.jsx("span",{className:"text-[10px] font-mono font-bold text-violet-600 bg-violet-50 px-2 py-0.5 rounded border border-violet-200/60",children:"02 // WEBGL"}),a.jsx(Os,{className:"w-4 h-4 text-[#CBD5E1] group-hover:text-violet-600 transition-colors"})]}),a.jsx("h4",{className:"text-sm font-bold text-[#172033] group-hover:text-violet-700 transition-colors",children:"Dependency Graph"}),a.jsx("p",{className:"text-xs text-[#667085] mt-1.5 leading-relaxed",children:"Sculptural 3D exploration with deterministic positioning, neighborhood highlight filters, and node telemetry."})]}),a.jsxs("div",{className:"text-xs font-mono font-bold text-violet-600 mt-4 flex items-center gap-1.5",children:["Explore 3D Graph ",a.jsx(Oa,{className:"w-3.5 h-3.5"})]})]}),a.jsxs("button",{onClick:()=>e("project"),className:"p-5 rounded-xl bg-white border border-[#E2E8F0] hover:border-indigo-500 hover:shadow-card-hover transition-all group text-left flex flex-col justify-between shadow-xs",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center justify-between mb-3",children:[a.jsx("span",{className:"text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60",children:"03 // INGESTION"}),a.jsx(Os,{className:"w-4 h-4 text-[#CBD5E1] group-hover:text-emerald-700 transition-colors"})]}),a.jsx("h4",{className:"text-sm font-bold text-[#172033] group-hover:text-emerald-700 transition-colors",children:"Project Manifest Scanner"}),a.jsxs("p",{className:"text-xs text-[#667085] mt-1.5 leading-relaxed",children:["Upload or paste ",a.jsx("code",{className:"text-[#172033] bg-[#F1F5F9] px-1 py-0.5 rounded font-mono",children:"package.json"})," to evaluate exposure against the SentinelGraph knowledge base."]})]}),a.jsxs("div",{className:"text-xs font-mono font-bold text-emerald-700 mt-4 flex items-center gap-1.5",children:["Analyze Manifest ",a.jsx(Oa,{className:"w-3.5 h-3.5"})]})]}),a.jsxs("button",{onClick:()=>e("vulnerabilities"),className:"p-5 rounded-xl bg-white border border-[#E2E8F0] hover:border-red-400 hover:shadow-card-hover transition-all group text-left flex flex-col justify-between shadow-xs",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center justify-between mb-3",children:[a.jsx("span",{className:"text-[10px] font-mono font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-200/60",children:"04 // INTELLIGENCE"}),a.jsx(Os,{className:"w-4 h-4 text-[#CBD5E1] group-hover:text-red-600 transition-colors"})]}),a.jsx("h4",{className:"text-sm font-bold text-[#172033] group-hover:text-red-600 transition-colors",children:"Vulnerability Analysis"}),a.jsx("p",{className:"text-xs text-[#667085] mt-1.5 leading-relaxed",children:"Dynamic α-parameter weighting (M1–M8), verified positive spotlight, and live Google OSV queries."})]}),a.jsxs("div",{className:"text-xs font-mono font-bold text-red-600 mt-4 flex items-center gap-1.5",children:["Inspect Advisories ",a.jsx(Oa,{className:"w-3.5 h-3.5"})]})]})]})]}),a.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6",children:[a.jsxs("div",{className:"lg:col-span-5 xl:col-span-4 glass-panel p-6 space-y-4 bg-white",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{children:[a.jsx("h3",{className:"text-xs font-bold text-[#172033] uppercase tracking-wider font-mono",children:"// Vulnerability Assessment Breakdown"}),a.jsx("p",{className:"text-xs text-[#667085] mt-0.5",children:"Assessed against official Google OSV advisory feeds"})]}),a.jsx("span",{className:"text-xs font-mono text-[#94A3B8]",children:"N=1,002"})]}),a.jsxs("div",{className:"space-y-3 pt-1",children:[a.jsxs("div",{className:"p-4 rounded-xl bg-red-50 border border-red-200 space-y-2",children:[a.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[a.jsx("span",{className:"font-bold text-red-800",children:"MATCHED_VULNERABILITY"}),a.jsxs("span",{className:"font-extrabold text-red-600 text-sm",children:[n.status_counts.MATCHED_VULNERABILITY," packages"]})]}),a.jsx("div",{className:"w-full bg-red-200/60 rounded-full h-2 overflow-hidden",children:a.jsx("div",{className:"bg-red-600 h-2 rounded-full",style:{width:"2%"}})}),a.jsxs("div",{className:"text-[11px] font-mono text-red-900 pt-1",children:["Verified: ",a.jsx("span",{className:"font-bold text-red-700",children:"hoek, ammo, hapi, node-forge, urllib, request"})]})]}),a.jsxs("div",{className:"p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2",children:[a.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[a.jsx("span",{className:"font-bold text-[#172033]",children:"NO_KNOWN_MATCH"}),a.jsxs("span",{className:"font-extrabold text-indigo-700 text-sm",children:[n.status_counts.NO_KNOWN_MATCH," packages"]})]}),a.jsx("div",{className:"w-full bg-[#E2E8F0] rounded-full h-2 overflow-hidden",children:a.jsx("div",{className:"bg-emerald-500 h-2 rounded-full",style:{width:"99.2%"}})}),a.jsxs("p",{className:"text-xs text-[#667085] pt-1 leading-relaxed",children:["No matching advisory found in current OSV feeds. ",a.jsx("em",{className:"text-[#475569] font-medium",children:"Absence of advisory evidence does NOT constitute proof of security."})]})]}),a.jsxs("div",{className:"p-3.5 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5",children:[a.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[a.jsx("span",{className:"font-bold text-amber-900",children:"QUERY_FAILED"}),a.jsxs("span",{className:"font-bold text-amber-700",children:[n.status_counts.QUERY_FAILED," packages"]})]}),a.jsx("p",{className:"text-[11px] text-amber-800 font-mono",children:"@types/inquirer, inquirer (npm registry collection failure)"})]})]})]}),a.jsxs("div",{className:"lg:col-span-7 xl:col-span-8 glass-panel p-6 space-y-4 bg-white",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{children:[a.jsx("h3",{className:"text-xs font-bold text-[#172033] uppercase tracking-wider font-mono",children:"// Structural Backbone Centrality Leaders"}),a.jsx("p",{className:"text-xs text-[#667085] mt-0.5",children:"Topological authority vs immediate blast radius"})]}),a.jsx("span",{className:"text-xs font-mono text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200 font-medium",children:"Runtime Induced"})]}),a.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-5 pt-1",children:[a.jsxs("div",{className:"space-y-2",children:[a.jsx("div",{className:"text-xs font-bold text-[#475569] font-mono uppercase tracking-wide",children:"Top 5 // PageRank Authority"}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Package"}),a.jsx("th",{children:"PageRank"}),a.jsx("th",{children:"In-Deg"}),a.jsx("th",{children:"Action"})]})}),a.jsx("tbody",{children:n.top_packages_pagerank.map((m,g)=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsxs("div",{className:"flex items-center gap-1.5 font-mono font-medium text-[#172033]",children:[a.jsxs("span",{className:"text-[#94A3B8] text-[10px]",children:[g+1,"."]}),m.package_name]})}),a.jsx("td",{className:"font-mono text-indigo-600 text-xs font-bold",children:m.pagerank.toFixed(5)}),a.jsx("td",{className:"font-mono text-[#64748B] text-xs",children:m.in_degree}),a.jsx("td",{children:a.jsx("button",{onClick:()=>{s(m.package_name),e("graph3d")},className:"text-xs text-indigo-600 hover:text-indigo-800 font-medium hover:underline font-mono",children:"Inspect →"})})]},m.package_name))})]})})]}),a.jsxs("div",{className:"space-y-2",children:[a.jsx("div",{className:"text-xs font-bold text-[#475569] font-mono uppercase tracking-wide",children:"Top 5 // In-Degree (Blast Radius)"}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Package"}),a.jsx("th",{children:"Dependents"}),a.jsx("th",{children:"Action"})]})}),a.jsx("tbody",{children:n.top_packages_indegree.map((m,g)=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsxs("div",{className:"flex items-center gap-1.5 font-mono font-medium text-[#172033]",children:[a.jsxs("span",{className:"text-[#94A3B8] text-[10px]",children:[g+1,"."]}),m.package_name]})}),a.jsxs("td",{className:"font-mono font-bold text-[#172033] text-xs",children:[m.in_degree," pkgs"]}),a.jsx("td",{children:a.jsx("button",{onClick:()=>{s(m.package_name),e("graph3d")},className:"text-xs text-indigo-600 hover:text-indigo-800 font-medium hover:underline font-mono",children:"Inspect →"})})]},m.package_name))})]})})]})]})]})]})]})};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Zu="170",tv=0,qp=1,nv=2,gx=1,iv=2,Xi=3,Nr=0,kn=1,Ni=2,Tr=0,zs=1,$p=2,Yp=3,Kp=4,rv=5,Kr=100,sv=101,av=102,ov=103,lv=104,cv=200,dv=201,uv=202,fv=203,au=204,ou=205,hv=206,pv=207,mv=208,xv=209,gv=210,vv=211,_v=212,yv=213,Sv=214,lu=0,cu=1,du=2,Ws=3,uu=4,fu=5,hu=6,pu=7,vx=0,Ev=1,Mv=2,Ar=0,bv=1,wv=2,Tv=3,Av=4,Nv=5,Cv=6,Rv=7,_x=300,Xs=301,qs=302,mu=303,xu=304,jl=306,gu=1e3,Qr=1001,vu=1002,vi=1003,Pv=1004,il=1005,Ci=1006,Td=1007,Jr=1008,Zi=1009,yx=1010,Sx=1011,Va=1012,Qu=1013,es=1014,qi=1015,Wa=1016,Ju=1017,ef=1018,$s=1020,Ex=35902,Mx=1021,bx=1022,gi=1023,wx=1024,Tx=1025,Vs=1026,Ys=1027,Ax=1028,tf=1029,Nx=1030,nf=1031,rf=1033,Al=33776,Nl=33777,Cl=33778,Rl=33779,_u=35840,yu=35841,Su=35842,Eu=35843,Mu=36196,bu=37492,wu=37496,Tu=37808,Au=37809,Nu=37810,Cu=37811,Ru=37812,Pu=37813,Lu=37814,Du=37815,Fu=37816,Iu=37817,Uu=37818,ku=37819,ju=37820,Ou=37821,Pl=36492,Bu=36494,zu=36495,Cx=36283,Vu=36284,Hu=36285,Gu=36286,Lv=3200,Dv=3201,Rx=0,Fv=1,wr="",ti="srgb",Zs="srgb-linear",Ol="linear",kt="srgb",ws=7680,Zp=519,Iv=512,Uv=513,kv=514,Px=515,jv=516,Ov=517,Bv=518,zv=519,Qp=35044,Jp="300 es",$i=2e3,Fl=2001;class Qs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(n)===-1&&r[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const d=l.indexOf(n);d!==-1&&l.splice(d,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let d=0,u=l.length;d<u;d++)l[d].call(this,e);e.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ad=Math.PI/180,Wu=180/Math.PI;function Xa(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Sn[s&255]+Sn[s>>8&255]+Sn[s>>16&255]+Sn[s>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[n&63|128]+Sn[n>>8&255]+"-"+Sn[n>>16&255]+Sn[n>>24&255]+Sn[r&255]+Sn[r>>8&255]+Sn[r>>16&255]+Sn[r>>24&255]).toLowerCase()}function Un(s,e,n){return Math.max(e,Math.min(n,s))}function Vv(s,e){return(s%e+e)%e}function Nd(s,e,n){return(1-n)*s+n*e}function Da(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function In(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Rt{constructor(e=0,n=0){Rt.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,r=this.y,l=e.elements;return this.x=l[0]*n+l[3]*r+l[6],this.y=l[1]*n+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(Un(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y;return n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const r=Math.cos(n),l=Math.sin(n),d=this.x-e.x,u=this.y-e.y;return this.x=d*r-u*l+e.x,this.y=d*l+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pt{constructor(e,n,r,l,d,u,h,m,g){pt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,r,l,d,u,h,m,g)}set(e,n,r,l,d,u,h,m,g){const S=this.elements;return S[0]=e,S[1]=l,S[2]=h,S[3]=n,S[4]=d,S[5]=m,S[6]=r,S[7]=u,S[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(e,n,r){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,l=n.elements,d=this.elements,u=r[0],h=r[3],m=r[6],g=r[1],S=r[4],_=r[7],v=r[2],E=r[5],w=r[8],b=l[0],y=l[3],p=l[6],F=l[1],D=l[4],N=l[7],Q=l[2],O=l[5],j=l[8];return d[0]=u*b+h*F+m*Q,d[3]=u*y+h*D+m*O,d[6]=u*p+h*N+m*j,d[1]=g*b+S*F+_*Q,d[4]=g*y+S*D+_*O,d[7]=g*p+S*N+_*j,d[2]=v*b+E*F+w*Q,d[5]=v*y+E*D+w*O,d[8]=v*p+E*N+w*j,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[1],l=e[2],d=e[3],u=e[4],h=e[5],m=e[6],g=e[7],S=e[8];return n*u*S-n*h*g-r*d*S+r*h*m+l*d*g-l*u*m}invert(){const e=this.elements,n=e[0],r=e[1],l=e[2],d=e[3],u=e[4],h=e[5],m=e[6],g=e[7],S=e[8],_=S*u-h*g,v=h*m-S*d,E=g*d-u*m,w=n*_+r*v+l*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/w;return e[0]=_*b,e[1]=(l*g-S*r)*b,e[2]=(h*r-l*u)*b,e[3]=v*b,e[4]=(S*n-l*m)*b,e[5]=(l*d-h*n)*b,e[6]=E*b,e[7]=(r*m-g*n)*b,e[8]=(u*n-r*d)*b,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,r,l,d,u,h){const m=Math.cos(d),g=Math.sin(d);return this.set(r*m,r*g,-r*(m*u+g*h)+u+e,-l*g,l*m,-l*(-g*u+m*h)+h+n,0,0,1),this}scale(e,n){return this.premultiply(Cd.makeScale(e,n)),this}rotate(e){return this.premultiply(Cd.makeRotation(-e)),this}translate(e,n){return this.premultiply(Cd.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,r=e.elements;for(let l=0;l<9;l++)if(n[l]!==r[l])return!1;return!0}fromArray(e,n=0){for(let r=0;r<9;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Cd=new pt;function Lx(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Il(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Hv(){const s=Il("canvas");return s.style.display="block",s}const em={};function Ba(s){s in em||(em[s]=!0,console.warn(s))}function Gv(s,e,n){return new Promise(function(r,l){function d(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:l();break;case s.TIMEOUT_EXPIRED:setTimeout(d,n);break;default:r()}}setTimeout(d,n)})}function Wv(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Xv(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Tt={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(s,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===kt&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===kt&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wr?Ol:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,n){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Hs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const tm=[.64,.33,.3,.6,.15,.06],nm=[.2126,.7152,.0722],im=[.3127,.329],rm=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sm=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Tt.define({[Zs]:{primaries:tm,whitePoint:im,transfer:Ol,toXYZ:rm,fromXYZ:sm,luminanceCoefficients:nm,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:tm,whitePoint:im,transfer:kt,toXYZ:rm,fromXYZ:sm,luminanceCoefficients:nm,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}});let Ts;class qv{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ts===void 0&&(Ts=Il("canvas")),Ts.width=e.width,Ts.height=e.height;const r=Ts.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ts}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Il("canvas");n.width=e.width,n.height=e.height;const r=n.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),d=l.data;for(let u=0;u<d.length;u++)d[u]=Ki(d[u]/255)*255;return r.putImageData(l,0,0),n}else if(e.data){const n=e.data.slice(0);for(let r=0;r<n.length;r++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[r]=Math.floor(Ki(n[r]/255)*255):n[r]=Ki(n[r]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $v=0;class Dx{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=Xa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let d;if(Array.isArray(l)){d=[];for(let u=0,h=l.length;u<h;u++)l[u].isDataTexture?d.push(Rd(l[u].image)):d.push(Rd(l[u]))}else d=Rd(l);r.url=d}return n||(e.images[this.uuid]=r),r}}function Rd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?qv.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yv=0;class jn extends Qs{constructor(e=jn.DEFAULT_IMAGE,n=jn.DEFAULT_MAPPING,r=Qr,l=Qr,d=Ci,u=Jr,h=gi,m=Zi,g=jn.DEFAULT_ANISOTROPY,S=wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yv++}),this.uuid=Xa(),this.name="",this.source=new Dx(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=d,this.minFilter=u,this.anisotropy=g,this.format=h,this.internalFormat=null,this.type=m,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=S,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_x)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gu:e.x=e.x-Math.floor(e.x);break;case Qr:e.x=e.x<0?0:1;break;case vu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gu:e.y=e.y-Math.floor(e.y);break;case Qr:e.y=e.y<0?0:1;break;case vu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=_x;jn.DEFAULT_ANISOTROPY=1;class qt{constructor(e=0,n=0,r=0,l=1){qt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,r,l){return this.x=e,this.y=n,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,r=this.y,l=this.z,d=this.w,u=e.elements;return this.x=u[0]*n+u[4]*r+u[8]*l+u[12]*d,this.y=u[1]*n+u[5]*r+u[9]*l+u[13]*d,this.z=u[2]*n+u[6]*r+u[10]*l+u[14]*d,this.w=u[3]*n+u[7]*r+u[11]*l+u[15]*d,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,r,l,d;const m=e.elements,g=m[0],S=m[4],_=m[8],v=m[1],E=m[5],w=m[9],b=m[2],y=m[6],p=m[10];if(Math.abs(S-v)<.01&&Math.abs(_-b)<.01&&Math.abs(w-y)<.01){if(Math.abs(S+v)<.1&&Math.abs(_+b)<.1&&Math.abs(w+y)<.1&&Math.abs(g+E+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const D=(g+1)/2,N=(E+1)/2,Q=(p+1)/2,O=(S+v)/4,j=(_+b)/4,G=(w+y)/4;return D>N&&D>Q?D<.01?(r=0,l=.707106781,d=.707106781):(r=Math.sqrt(D),l=O/r,d=j/r):N>Q?N<.01?(r=.707106781,l=0,d=.707106781):(l=Math.sqrt(N),r=O/l,d=G/l):Q<.01?(r=.707106781,l=.707106781,d=0):(d=Math.sqrt(Q),r=j/d,l=G/d),this.set(r,l,d,n),this}let F=Math.sqrt((y-w)*(y-w)+(_-b)*(_-b)+(v-S)*(v-S));return Math.abs(F)<.001&&(F=1),this.x=(y-w)/F,this.y=(_-b)/F,this.z=(v-S)/F,this.w=Math.acos((g+E+p-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this.w=e.w+(n.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kv extends Qs{constructor(e=1,n=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new qt(0,0,e,n),this.scissorTest=!1,this.viewport=new qt(0,0,e,n);const l={width:e,height:n,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const d=new jn(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);d.flipY=!1,d.generateMipmaps=r.generateMipmaps,d.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let h=0;h<u;h++)this.textures[h]=d.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,r=1){if(this.width!==e||this.height!==n||this.depth!==r){this.width=e,this.height=n,this.depth=r;for(let l=0,d=this.textures.length;l<d;l++)this.textures[l].image.width=e,this.textures[l].image.height=n,this.textures[l].image.depth=r;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,l=e.textures.length;r<l;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new Dx(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ts extends Kv{constructor(e=1,n=1,r={}){super(e,n,r),this.isWebGLRenderTarget=!0}}class Fx extends jn{constructor(e=null,n=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:r,depth:l},this.magFilter=vi,this.minFilter=vi,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zv extends jn{constructor(e=null,n=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:r,depth:l},this.magFilter=vi,this.minFilter=vi,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qa{constructor(e=0,n=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=r,this._w=l}static slerpFlat(e,n,r,l,d,u,h){let m=r[l+0],g=r[l+1],S=r[l+2],_=r[l+3];const v=d[u+0],E=d[u+1],w=d[u+2],b=d[u+3];if(h===0){e[n+0]=m,e[n+1]=g,e[n+2]=S,e[n+3]=_;return}if(h===1){e[n+0]=v,e[n+1]=E,e[n+2]=w,e[n+3]=b;return}if(_!==b||m!==v||g!==E||S!==w){let y=1-h;const p=m*v+g*E+S*w+_*b,F=p>=0?1:-1,D=1-p*p;if(D>Number.EPSILON){const Q=Math.sqrt(D),O=Math.atan2(Q,p*F);y=Math.sin(y*O)/Q,h=Math.sin(h*O)/Q}const N=h*F;if(m=m*y+v*N,g=g*y+E*N,S=S*y+w*N,_=_*y+b*N,y===1-h){const Q=1/Math.sqrt(m*m+g*g+S*S+_*_);m*=Q,g*=Q,S*=Q,_*=Q}}e[n]=m,e[n+1]=g,e[n+2]=S,e[n+3]=_}static multiplyQuaternionsFlat(e,n,r,l,d,u){const h=r[l],m=r[l+1],g=r[l+2],S=r[l+3],_=d[u],v=d[u+1],E=d[u+2],w=d[u+3];return e[n]=h*w+S*_+m*E-g*v,e[n+1]=m*w+S*v+g*_-h*E,e[n+2]=g*w+S*E+h*v-m*_,e[n+3]=S*w-h*_-m*v-g*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,r,l){return this._x=e,this._y=n,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const r=e._x,l=e._y,d=e._z,u=e._order,h=Math.cos,m=Math.sin,g=h(r/2),S=h(l/2),_=h(d/2),v=m(r/2),E=m(l/2),w=m(d/2);switch(u){case"XYZ":this._x=v*S*_+g*E*w,this._y=g*E*_-v*S*w,this._z=g*S*w+v*E*_,this._w=g*S*_-v*E*w;break;case"YXZ":this._x=v*S*_+g*E*w,this._y=g*E*_-v*S*w,this._z=g*S*w-v*E*_,this._w=g*S*_+v*E*w;break;case"ZXY":this._x=v*S*_-g*E*w,this._y=g*E*_+v*S*w,this._z=g*S*w+v*E*_,this._w=g*S*_-v*E*w;break;case"ZYX":this._x=v*S*_-g*E*w,this._y=g*E*_+v*S*w,this._z=g*S*w-v*E*_,this._w=g*S*_+v*E*w;break;case"YZX":this._x=v*S*_+g*E*w,this._y=g*E*_+v*S*w,this._z=g*S*w-v*E*_,this._w=g*S*_-v*E*w;break;case"XZY":this._x=v*S*_-g*E*w,this._y=g*E*_-v*S*w,this._z=g*S*w+v*E*_,this._w=g*S*_+v*E*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const r=n/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,r=n[0],l=n[4],d=n[8],u=n[1],h=n[5],m=n[9],g=n[2],S=n[6],_=n[10],v=r+h+_;if(v>0){const E=.5/Math.sqrt(v+1);this._w=.25/E,this._x=(S-m)*E,this._y=(d-g)*E,this._z=(u-l)*E}else if(r>h&&r>_){const E=2*Math.sqrt(1+r-h-_);this._w=(S-m)/E,this._x=.25*E,this._y=(l+u)/E,this._z=(d+g)/E}else if(h>_){const E=2*Math.sqrt(1+h-r-_);this._w=(d-g)/E,this._x=(l+u)/E,this._y=.25*E,this._z=(m+S)/E}else{const E=2*Math.sqrt(1+_-r-h);this._w=(u-l)/E,this._x=(d+g)/E,this._y=(m+S)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let r=e.dot(n)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Un(this.dot(e),-1,1)))}rotateTowards(e,n){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,n/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const r=e._x,l=e._y,d=e._z,u=e._w,h=n._x,m=n._y,g=n._z,S=n._w;return this._x=r*S+u*h+l*g-d*m,this._y=l*S+u*m+d*h-r*g,this._z=d*S+u*g+r*m-l*h,this._w=u*S-r*h-l*m-d*g,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const r=this._x,l=this._y,d=this._z,u=this._w;let h=u*e._w+r*e._x+l*e._y+d*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=u,this._x=r,this._y=l,this._z=d,this;const m=1-h*h;if(m<=Number.EPSILON){const E=1-n;return this._w=E*u+n*this._w,this._x=E*r+n*this._x,this._y=E*l+n*this._y,this._z=E*d+n*this._z,this.normalize(),this}const g=Math.sqrt(m),S=Math.atan2(g,h),_=Math.sin((1-n)*S)/g,v=Math.sin(n*S)/g;return this._w=u*_+this._w*v,this._x=r*_+this._x*v,this._y=l*_+this._y*v,this._z=d*_+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,n,r){return this.copy(e).slerp(n,r)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),d=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),d*Math.sin(n),d*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ne{constructor(e=0,n=0,r=0){ne.prototype.isVector3=!0,this.x=e,this.y=n,this.z=r}set(e,n,r){return r===void 0&&(r=this.z),this.x=e,this.y=n,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(am.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(am.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,r=this.y,l=this.z,d=e.elements;return this.x=d[0]*n+d[3]*r+d[6]*l,this.y=d[1]*n+d[4]*r+d[7]*l,this.z=d[2]*n+d[5]*r+d[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,r=this.y,l=this.z,d=e.elements,u=1/(d[3]*n+d[7]*r+d[11]*l+d[15]);return this.x=(d[0]*n+d[4]*r+d[8]*l+d[12])*u,this.y=(d[1]*n+d[5]*r+d[9]*l+d[13])*u,this.z=(d[2]*n+d[6]*r+d[10]*l+d[14])*u,this}applyQuaternion(e){const n=this.x,r=this.y,l=this.z,d=e.x,u=e.y,h=e.z,m=e.w,g=2*(u*l-h*r),S=2*(h*n-d*l),_=2*(d*r-u*n);return this.x=n+m*g+u*_-h*S,this.y=r+m*S+h*g-d*_,this.z=l+m*_+d*S-u*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,r=this.y,l=this.z,d=e.elements;return this.x=d[0]*n+d[4]*r+d[8]*l,this.y=d[1]*n+d[5]*r+d[9]*l,this.z=d[2]*n+d[6]*r+d[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const r=e.x,l=e.y,d=e.z,u=n.x,h=n.y,m=n.z;return this.x=l*m-d*h,this.y=d*u-r*m,this.z=r*h-l*u,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const r=e.dot(this)/n;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Pd.copy(this).projectOnVector(e),this.sub(Pd)}reflect(e){return this.sub(Pd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(Un(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return n*n+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,r){const l=Math.sin(n)*e;return this.x=l*Math.sin(r),this.y=Math.cos(n)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,r){return this.x=e*Math.sin(n),this.y=r,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=r,this.z=l,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(e),this.y=n,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pd=new ne,am=new qa;class $a{constructor(e=new ne(1/0,1/0,1/0),n=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n+=3)this.expandByPoint(hi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,r=e.count;n<r;n++)this.expandByPoint(hi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const r=hi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const d=r.getAttribute("position");if(n===!0&&d!==void 0&&e.isInstancedMesh!==!0)for(let u=0,h=d.count;u<h;u++)e.isMesh===!0?e.getVertexPosition(u,hi):hi.fromBufferAttribute(d,u),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),rl.copy(r.boundingBox)),rl.applyMatrix4(e.matrixWorld),this.union(rl)}const l=e.children;for(let d=0,u=l.length;d<u;d++)this.expandByObject(l[d],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,r;return e.normal.x>0?(n=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),n<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fa),sl.subVectors(this.max,Fa),As.subVectors(e.a,Fa),Ns.subVectors(e.b,Fa),Cs.subVectors(e.c,Fa),vr.subVectors(Ns,As),_r.subVectors(Cs,Ns),Vr.subVectors(As,Cs);let n=[0,-vr.z,vr.y,0,-_r.z,_r.y,0,-Vr.z,Vr.y,vr.z,0,-vr.x,_r.z,0,-_r.x,Vr.z,0,-Vr.x,-vr.y,vr.x,0,-_r.y,_r.x,0,-Vr.y,Vr.x,0];return!Ld(n,As,Ns,Cs,sl)||(n=[1,0,0,0,1,0,0,0,1],!Ld(n,As,Ns,Cs,sl))?!1:(al.crossVectors(vr,_r),n=[al.x,al.y,al.z],Ld(n,As,Ns,Cs,sl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const zi=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],hi=new ne,rl=new $a,As=new ne,Ns=new ne,Cs=new ne,vr=new ne,_r=new ne,Vr=new ne,Fa=new ne,sl=new ne,al=new ne,Hr=new ne;function Ld(s,e,n,r,l){for(let d=0,u=s.length-3;d<=u;d+=3){Hr.fromArray(s,d);const h=l.x*Math.abs(Hr.x)+l.y*Math.abs(Hr.y)+l.z*Math.abs(Hr.z),m=e.dot(Hr),g=n.dot(Hr),S=r.dot(Hr);if(Math.max(-Math.max(m,g,S),Math.min(m,g,S))>h)return!1}return!0}const Qv=new $a,Ia=new ne,Dd=new ne;class Bl{constructor(e=new ne,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const r=this.center;n!==void 0?r.copy(n):Qv.setFromPoints(e).getCenter(r);let l=0;for(let d=0,u=e.length;d<u;d++)l=Math.max(l,r.distanceToSquared(e[d]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const r=this.center.distanceToSquared(e);return n.copy(e),r>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ia.subVectors(e,this.center);const n=Ia.lengthSq();if(n>this.radius*this.radius){const r=Math.sqrt(n),l=(r-this.radius)*.5;this.center.addScaledVector(Ia,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ia.copy(e.center).add(Dd)),this.expandByPoint(Ia.copy(e.center).sub(Dd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Vi=new ne,Fd=new ne,ol=new ne,yr=new ne,Id=new ne,ll=new ne,Ud=new ne;class sf{constructor(e=new ne,n=new ne(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const r=n.dot(this.direction);return r<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Vi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,n),Vi.distanceToSquared(e))}distanceSqToSegment(e,n,r,l){Fd.copy(e).add(n).multiplyScalar(.5),ol.copy(n).sub(e).normalize(),yr.copy(this.origin).sub(Fd);const d=e.distanceTo(n)*.5,u=-this.direction.dot(ol),h=yr.dot(this.direction),m=-yr.dot(ol),g=yr.lengthSq(),S=Math.abs(1-u*u);let _,v,E,w;if(S>0)if(_=u*m-h,v=u*h-m,w=d*S,_>=0)if(v>=-w)if(v<=w){const b=1/S;_*=b,v*=b,E=_*(_+u*v+2*h)+v*(u*_+v+2*m)+g}else v=d,_=Math.max(0,-(u*v+h)),E=-_*_+v*(v+2*m)+g;else v=-d,_=Math.max(0,-(u*v+h)),E=-_*_+v*(v+2*m)+g;else v<=-w?(_=Math.max(0,-(-u*d+h)),v=_>0?-d:Math.min(Math.max(-d,-m),d),E=-_*_+v*(v+2*m)+g):v<=w?(_=0,v=Math.min(Math.max(-d,-m),d),E=v*(v+2*m)+g):(_=Math.max(0,-(u*d+h)),v=_>0?d:Math.min(Math.max(-d,-m),d),E=-_*_+v*(v+2*m)+g);else v=u>0?-d:d,_=Math.max(0,-(u*v+h)),E=-_*_+v*(v+2*m)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(Fd).addScaledVector(ol,v),E}intersectSphere(e,n){Vi.subVectors(e.center,this.origin);const r=Vi.dot(this.direction),l=Vi.dot(Vi)-r*r,d=e.radius*e.radius;if(l>d)return null;const u=Math.sqrt(d-l),h=r-u,m=r+u;return m<0?null:h<0?this.at(m,n):this.at(h,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/n;return r>=0?r:null}intersectPlane(e,n){const r=this.distanceToPlane(e);return r===null?null:this.at(r,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let r,l,d,u,h,m;const g=1/this.direction.x,S=1/this.direction.y,_=1/this.direction.z,v=this.origin;return g>=0?(r=(e.min.x-v.x)*g,l=(e.max.x-v.x)*g):(r=(e.max.x-v.x)*g,l=(e.min.x-v.x)*g),S>=0?(d=(e.min.y-v.y)*S,u=(e.max.y-v.y)*S):(d=(e.max.y-v.y)*S,u=(e.min.y-v.y)*S),r>u||d>l||((d>r||isNaN(r))&&(r=d),(u<l||isNaN(l))&&(l=u),_>=0?(h=(e.min.z-v.z)*_,m=(e.max.z-v.z)*_):(h=(e.max.z-v.z)*_,m=(e.min.z-v.z)*_),r>m||h>l)||((h>r||r!==r)&&(r=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,n)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,n,r,l,d){Id.subVectors(n,e),ll.subVectors(r,e),Ud.crossVectors(Id,ll);let u=this.direction.dot(Ud),h;if(u>0){if(l)return null;h=1}else if(u<0)h=-1,u=-u;else return null;yr.subVectors(this.origin,e);const m=h*this.direction.dot(ll.crossVectors(yr,ll));if(m<0)return null;const g=h*this.direction.dot(Id.cross(yr));if(g<0||m+g>u)return null;const S=-h*yr.dot(Ud);return S<0?null:this.at(S/u,d)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ht{constructor(e,n,r,l,d,u,h,m,g,S,_,v,E,w,b,y){Ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,r,l,d,u,h,m,g,S,_,v,E,w,b,y)}set(e,n,r,l,d,u,h,m,g,S,_,v,E,w,b,y){const p=this.elements;return p[0]=e,p[4]=n,p[8]=r,p[12]=l,p[1]=d,p[5]=u,p[9]=h,p[13]=m,p[2]=g,p[6]=S,p[10]=_,p[14]=v,p[3]=E,p[7]=w,p[11]=b,p[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ht().fromArray(this.elements)}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(e){const n=this.elements,r=e.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,r){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,n,r){return this.set(e.x,n.x,r.x,0,e.y,n.y,r.y,0,e.z,n.z,r.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,r=e.elements,l=1/Rs.setFromMatrixColumn(e,0).length(),d=1/Rs.setFromMatrixColumn(e,1).length(),u=1/Rs.setFromMatrixColumn(e,2).length();return n[0]=r[0]*l,n[1]=r[1]*l,n[2]=r[2]*l,n[3]=0,n[4]=r[4]*d,n[5]=r[5]*d,n[6]=r[6]*d,n[7]=0,n[8]=r[8]*u,n[9]=r[9]*u,n[10]=r[10]*u,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,r=e.x,l=e.y,d=e.z,u=Math.cos(r),h=Math.sin(r),m=Math.cos(l),g=Math.sin(l),S=Math.cos(d),_=Math.sin(d);if(e.order==="XYZ"){const v=u*S,E=u*_,w=h*S,b=h*_;n[0]=m*S,n[4]=-m*_,n[8]=g,n[1]=E+w*g,n[5]=v-b*g,n[9]=-h*m,n[2]=b-v*g,n[6]=w+E*g,n[10]=u*m}else if(e.order==="YXZ"){const v=m*S,E=m*_,w=g*S,b=g*_;n[0]=v+b*h,n[4]=w*h-E,n[8]=u*g,n[1]=u*_,n[5]=u*S,n[9]=-h,n[2]=E*h-w,n[6]=b+v*h,n[10]=u*m}else if(e.order==="ZXY"){const v=m*S,E=m*_,w=g*S,b=g*_;n[0]=v-b*h,n[4]=-u*_,n[8]=w+E*h,n[1]=E+w*h,n[5]=u*S,n[9]=b-v*h,n[2]=-u*g,n[6]=h,n[10]=u*m}else if(e.order==="ZYX"){const v=u*S,E=u*_,w=h*S,b=h*_;n[0]=m*S,n[4]=w*g-E,n[8]=v*g+b,n[1]=m*_,n[5]=b*g+v,n[9]=E*g-w,n[2]=-g,n[6]=h*m,n[10]=u*m}else if(e.order==="YZX"){const v=u*m,E=u*g,w=h*m,b=h*g;n[0]=m*S,n[4]=b-v*_,n[8]=w*_+E,n[1]=_,n[5]=u*S,n[9]=-h*S,n[2]=-g*S,n[6]=E*_+w,n[10]=v-b*_}else if(e.order==="XZY"){const v=u*m,E=u*g,w=h*m,b=h*g;n[0]=m*S,n[4]=-_,n[8]=g*S,n[1]=v*_+b,n[5]=u*S,n[9]=E*_-w,n[2]=w*_-E,n[6]=h*S,n[10]=b*_+v}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jv,e,e_)}lookAt(e,n,r){const l=this.elements;return Hn.subVectors(e,n),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Sr.crossVectors(r,Hn),Sr.lengthSq()===0&&(Math.abs(r.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Sr.crossVectors(r,Hn)),Sr.normalize(),cl.crossVectors(Hn,Sr),l[0]=Sr.x,l[4]=cl.x,l[8]=Hn.x,l[1]=Sr.y,l[5]=cl.y,l[9]=Hn.y,l[2]=Sr.z,l[6]=cl.z,l[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,l=n.elements,d=this.elements,u=r[0],h=r[4],m=r[8],g=r[12],S=r[1],_=r[5],v=r[9],E=r[13],w=r[2],b=r[6],y=r[10],p=r[14],F=r[3],D=r[7],N=r[11],Q=r[15],O=l[0],j=l[4],G=l[8],P=l[12],C=l[1],V=l[5],se=l[9],B=l[13],fe=l[2],pe=l[6],H=l[10],le=l[14],I=l[3],ue=l[7],ie=l[11],k=l[15];return d[0]=u*O+h*C+m*fe+g*I,d[4]=u*j+h*V+m*pe+g*ue,d[8]=u*G+h*se+m*H+g*ie,d[12]=u*P+h*B+m*le+g*k,d[1]=S*O+_*C+v*fe+E*I,d[5]=S*j+_*V+v*pe+E*ue,d[9]=S*G+_*se+v*H+E*ie,d[13]=S*P+_*B+v*le+E*k,d[2]=w*O+b*C+y*fe+p*I,d[6]=w*j+b*V+y*pe+p*ue,d[10]=w*G+b*se+y*H+p*ie,d[14]=w*P+b*B+y*le+p*k,d[3]=F*O+D*C+N*fe+Q*I,d[7]=F*j+D*V+N*pe+Q*ue,d[11]=F*G+D*se+N*H+Q*ie,d[15]=F*P+D*B+N*le+Q*k,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[4],l=e[8],d=e[12],u=e[1],h=e[5],m=e[9],g=e[13],S=e[2],_=e[6],v=e[10],E=e[14],w=e[3],b=e[7],y=e[11],p=e[15];return w*(+d*m*_-l*g*_-d*h*v+r*g*v+l*h*E-r*m*E)+b*(+n*m*E-n*g*v+d*u*v-l*u*E+l*g*S-d*m*S)+y*(+n*g*_-n*h*E-d*u*_+r*u*E+d*h*S-r*g*S)+p*(-l*h*S-n*m*_+n*h*v+l*u*_-r*u*v+r*m*S)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=n,l[14]=r),this}invert(){const e=this.elements,n=e[0],r=e[1],l=e[2],d=e[3],u=e[4],h=e[5],m=e[6],g=e[7],S=e[8],_=e[9],v=e[10],E=e[11],w=e[12],b=e[13],y=e[14],p=e[15],F=_*y*g-b*v*g+b*m*E-h*y*E-_*m*p+h*v*p,D=w*v*g-S*y*g-w*m*E+u*y*E+S*m*p-u*v*p,N=S*b*g-w*_*g+w*h*E-u*b*E-S*h*p+u*_*p,Q=w*_*m-S*b*m-w*h*v+u*b*v+S*h*y-u*_*y,O=n*F+r*D+l*N+d*Q;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const j=1/O;return e[0]=F*j,e[1]=(b*v*d-_*y*d-b*l*E+r*y*E+_*l*p-r*v*p)*j,e[2]=(h*y*d-b*m*d+b*l*g-r*y*g-h*l*p+r*m*p)*j,e[3]=(_*m*d-h*v*d-_*l*g+r*v*g+h*l*E-r*m*E)*j,e[4]=D*j,e[5]=(S*y*d-w*v*d+w*l*E-n*y*E-S*l*p+n*v*p)*j,e[6]=(w*m*d-u*y*d-w*l*g+n*y*g+u*l*p-n*m*p)*j,e[7]=(u*v*d-S*m*d+S*l*g-n*v*g-u*l*E+n*m*E)*j,e[8]=N*j,e[9]=(w*_*d-S*b*d-w*r*E+n*b*E+S*r*p-n*_*p)*j,e[10]=(u*b*d-w*h*d+w*r*g-n*b*g-u*r*p+n*h*p)*j,e[11]=(S*h*d-u*_*d-S*r*g+n*_*g+u*r*E-n*h*E)*j,e[12]=Q*j,e[13]=(S*b*l-w*_*l+w*r*v-n*b*v-S*r*y+n*_*y)*j,e[14]=(w*h*l-u*b*l-w*r*m+n*b*m+u*r*y-n*h*y)*j,e[15]=(u*_*l-S*h*l+S*r*m-n*_*m-u*r*v+n*h*v)*j,this}scale(e){const n=this.elements,r=e.x,l=e.y,d=e.z;return n[0]*=r,n[4]*=l,n[8]*=d,n[1]*=r,n[5]*=l,n[9]*=d,n[2]*=r,n[6]*=l,n[10]*=d,n[3]*=r,n[7]*=l,n[11]*=d,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,r,l))}makeTranslation(e,n,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const r=Math.cos(n),l=Math.sin(n),d=1-r,u=e.x,h=e.y,m=e.z,g=d*u,S=d*h;return this.set(g*u+r,g*h-l*m,g*m+l*h,0,g*h+l*m,S*h+r,S*m-l*u,0,g*m-l*h,S*m+l*u,d*m*m+r,0,0,0,0,1),this}makeScale(e,n,r){return this.set(e,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,n,r,l,d,u){return this.set(1,r,d,0,e,1,u,0,n,l,1,0,0,0,0,1),this}compose(e,n,r){const l=this.elements,d=n._x,u=n._y,h=n._z,m=n._w,g=d+d,S=u+u,_=h+h,v=d*g,E=d*S,w=d*_,b=u*S,y=u*_,p=h*_,F=m*g,D=m*S,N=m*_,Q=r.x,O=r.y,j=r.z;return l[0]=(1-(b+p))*Q,l[1]=(E+N)*Q,l[2]=(w-D)*Q,l[3]=0,l[4]=(E-N)*O,l[5]=(1-(v+p))*O,l[6]=(y+F)*O,l[7]=0,l[8]=(w+D)*j,l[9]=(y-F)*j,l[10]=(1-(v+b))*j,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,n,r){const l=this.elements;let d=Rs.set(l[0],l[1],l[2]).length();const u=Rs.set(l[4],l[5],l[6]).length(),h=Rs.set(l[8],l[9],l[10]).length();this.determinant()<0&&(d=-d),e.x=l[12],e.y=l[13],e.z=l[14],pi.copy(this);const g=1/d,S=1/u,_=1/h;return pi.elements[0]*=g,pi.elements[1]*=g,pi.elements[2]*=g,pi.elements[4]*=S,pi.elements[5]*=S,pi.elements[6]*=S,pi.elements[8]*=_,pi.elements[9]*=_,pi.elements[10]*=_,n.setFromRotationMatrix(pi),r.x=d,r.y=u,r.z=h,this}makePerspective(e,n,r,l,d,u,h=$i){const m=this.elements,g=2*d/(n-e),S=2*d/(r-l),_=(n+e)/(n-e),v=(r+l)/(r-l);let E,w;if(h===$i)E=-(u+d)/(u-d),w=-2*u*d/(u-d);else if(h===Fl)E=-u/(u-d),w=-u*d/(u-d);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=g,m[4]=0,m[8]=_,m[12]=0,m[1]=0,m[5]=S,m[9]=v,m[13]=0,m[2]=0,m[6]=0,m[10]=E,m[14]=w,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,n,r,l,d,u,h=$i){const m=this.elements,g=1/(n-e),S=1/(r-l),_=1/(u-d),v=(n+e)*g,E=(r+l)*S;let w,b;if(h===$i)w=(u+d)*_,b=-2*_;else if(h===Fl)w=d*_,b=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=2*g,m[4]=0,m[8]=0,m[12]=-v,m[1]=0,m[5]=2*S,m[9]=0,m[13]=-E,m[2]=0,m[6]=0,m[10]=b,m[14]=-w,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const n=this.elements,r=e.elements;for(let l=0;l<16;l++)if(n[l]!==r[l])return!1;return!0}fromArray(e,n=0){for(let r=0;r<16;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e[n+9]=r[9],e[n+10]=r[10],e[n+11]=r[11],e[n+12]=r[12],e[n+13]=r[13],e[n+14]=r[14],e[n+15]=r[15],e}}const Rs=new ne,pi=new Ht,Jv=new ne(0,0,0),e_=new ne(1,1,1),Sr=new ne,cl=new ne,Hn=new ne,om=new Ht,lm=new qa;class Pi{constructor(e=0,n=0,r=0,l=Pi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,r,l=this._order){return this._x=e,this._y=n,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,r=!0){const l=e.elements,d=l[0],u=l[4],h=l[8],m=l[1],g=l[5],S=l[9],_=l[2],v=l[6],E=l[10];switch(n){case"XYZ":this._y=Math.asin(Un(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-S,E),this._z=Math.atan2(-u,d)):(this._x=Math.atan2(v,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Un(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(m,g)):(this._y=Math.atan2(-_,d),this._z=0);break;case"ZXY":this._x=Math.asin(Un(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,E),this._z=Math.atan2(-u,g)):(this._y=0,this._z=Math.atan2(m,d));break;case"ZYX":this._y=Math.asin(-Un(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,E),this._z=Math.atan2(m,d)):(this._x=0,this._z=Math.atan2(-u,g));break;case"YZX":this._z=Math.asin(Un(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-S,g),this._y=Math.atan2(-_,d)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-Un(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,g),this._y=Math.atan2(h,d)):(this._x=Math.atan2(-S,E),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,r){return om.makeRotationFromQuaternion(e),this.setFromRotationMatrix(om,n,r)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return lm.setFromEuler(this),this.setFromQuaternion(lm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pi.DEFAULT_ORDER="XYZ";class af{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let t_=0;const cm=new ne,Ps=new qa,Hi=new Ht,dl=new ne,Ua=new ne,n_=new ne,i_=new qa,dm=new ne(1,0,0),um=new ne(0,1,0),fm=new ne(0,0,1),hm={type:"added"},r_={type:"removed"},Ls={type:"childadded",child:null},kd={type:"childremoved",child:null};class hn extends Qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=Xa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hn.DEFAULT_UP.clone();const e=new ne,n=new Pi,r=new qa,l=new ne(1,1,1);function d(){r.setFromEuler(n,!1)}function u(){n.setFromQuaternion(r,void 0,!1)}n._onChange(d),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Ht},normalMatrix:{value:new pt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new af,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ps.setFromAxisAngle(e,n),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,n){return Ps.setFromAxisAngle(e,n),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(dm,e)}rotateY(e){return this.rotateOnAxis(um,e)}rotateZ(e){return this.rotateOnAxis(fm,e)}translateOnAxis(e,n){return cm.copy(e).applyQuaternion(this.quaternion),this.position.add(cm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(dm,e)}translateY(e){return this.translateOnAxis(um,e)}translateZ(e){return this.translateOnAxis(fm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,n,r){e.isVector3?dl.copy(e):dl.set(e,n,r);const l=this.parent;this.updateWorldMatrix(!0,!1),Ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Ua,dl,this.up):Hi.lookAt(dl,Ua,this.up),this.quaternion.setFromRotationMatrix(Hi),l&&(Hi.extractRotation(l.matrixWorld),Ps.setFromRotationMatrix(Hi),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hm),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(r_),kd.child=e,this.dispatchEvent(kd),kd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hm),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let r=0,l=this.children.length;r<l;r++){const u=this.children[r].getObjectByProperty(e,n);if(u!==void 0)return u}}getObjectsByProperty(e,n,r=[]){this[e]===n&&r.push(this);const l=this.children;for(let d=0,u=l.length;d<u;d++)l[d].getObjectsByProperty(e,n,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,e,n_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,i_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let r=0,l=n.length;r<l;r++)n[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let r=0,l=n.length;r<l;r++)n[r].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let r=0,l=n.length;r<l;r++)n[r].updateMatrixWorld(e)}updateWorldMatrix(e,n){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const l=this.children;for(let d=0,u=l.length;d<u;d++)l[d].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",r={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function d(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=d(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let g=0,S=m.length;g<S;g++){const _=m[g];d(e.shapes,_)}else d(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(d(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,g=this.material.length;m<g;m++)h.push(d(e.materials,this.material[m]));l.material=h}else l.material=d(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(d(e.animations,m))}}if(n){const h=u(e.geometries),m=u(e.materials),g=u(e.textures),S=u(e.images),_=u(e.shapes),v=u(e.skeletons),E=u(e.animations),w=u(e.nodes);h.length>0&&(r.geometries=h),m.length>0&&(r.materials=m),g.length>0&&(r.textures=g),S.length>0&&(r.images=S),_.length>0&&(r.shapes=_),v.length>0&&(r.skeletons=v),E.length>0&&(r.animations=E),w.length>0&&(r.nodes=w)}return r.object=l,r;function u(h){const m=[];for(const g in h){const S=h[g];delete S.metadata,m.push(S)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}hn.DEFAULT_UP=new ne(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mi=new ne,Gi=new ne,jd=new ne,Wi=new ne,Ds=new ne,Fs=new ne,pm=new ne,Od=new ne,Bd=new ne,zd=new ne,Vd=new qt,Hd=new qt,Gd=new qt;class xi{constructor(e=new ne,n=new ne,r=new ne){this.a=e,this.b=n,this.c=r}static getNormal(e,n,r,l){l.subVectors(r,n),mi.subVectors(e,n),l.cross(mi);const d=l.lengthSq();return d>0?l.multiplyScalar(1/Math.sqrt(d)):l.set(0,0,0)}static getBarycoord(e,n,r,l,d){mi.subVectors(l,n),Gi.subVectors(r,n),jd.subVectors(e,n);const u=mi.dot(mi),h=mi.dot(Gi),m=mi.dot(jd),g=Gi.dot(Gi),S=Gi.dot(jd),_=u*g-h*h;if(_===0)return d.set(0,0,0),null;const v=1/_,E=(g*m-h*S)*v,w=(u*S-h*m)*v;return d.set(1-E-w,w,E)}static containsPoint(e,n,r,l){return this.getBarycoord(e,n,r,l,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,n,r,l,d,u,h,m){return this.getBarycoord(e,n,r,l,Wi)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(d,Wi.x),m.addScaledVector(u,Wi.y),m.addScaledVector(h,Wi.z),m)}static getInterpolatedAttribute(e,n,r,l,d,u){return Vd.setScalar(0),Hd.setScalar(0),Gd.setScalar(0),Vd.fromBufferAttribute(e,n),Hd.fromBufferAttribute(e,r),Gd.fromBufferAttribute(e,l),u.setScalar(0),u.addScaledVector(Vd,d.x),u.addScaledVector(Hd,d.y),u.addScaledVector(Gd,d.z),u}static isFrontFacing(e,n,r,l){return mi.subVectors(r,n),Gi.subVectors(e,n),mi.cross(Gi).dot(l)<0}set(e,n,r){return this.a.copy(e),this.b.copy(n),this.c.copy(r),this}setFromPointsAndIndices(e,n,r,l){return this.a.copy(e[n]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,n,r,l){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),mi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return xi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,r,l,d){return xi.getInterpolation(e,this.a,this.b,this.c,n,r,l,d)}containsPoint(e){return xi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const r=this.a,l=this.b,d=this.c;let u,h;Ds.subVectors(l,r),Fs.subVectors(d,r),Od.subVectors(e,r);const m=Ds.dot(Od),g=Fs.dot(Od);if(m<=0&&g<=0)return n.copy(r);Bd.subVectors(e,l);const S=Ds.dot(Bd),_=Fs.dot(Bd);if(S>=0&&_<=S)return n.copy(l);const v=m*_-S*g;if(v<=0&&m>=0&&S<=0)return u=m/(m-S),n.copy(r).addScaledVector(Ds,u);zd.subVectors(e,d);const E=Ds.dot(zd),w=Fs.dot(zd);if(w>=0&&E<=w)return n.copy(d);const b=E*g-m*w;if(b<=0&&g>=0&&w<=0)return h=g/(g-w),n.copy(r).addScaledVector(Fs,h);const y=S*w-E*_;if(y<=0&&_-S>=0&&E-w>=0)return pm.subVectors(d,l),h=(_-S)/(_-S+(E-w)),n.copy(l).addScaledVector(pm,h);const p=1/(y+b+v);return u=b*p,h=v*p,n.copy(r).addScaledVector(Ds,u).addScaledVector(Fs,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ix={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Er={h:0,s:0,l:0},ul={h:0,s:0,l:0};function Wd(s,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(e-s)*6*n:n<1/2?e:n<2/3?s+(e-s)*6*(2/3-n):s}class gt{constructor(e,n,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,r)}set(e,n,r){if(n===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,n,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.toWorkingColorSpace(this,n),this}setRGB(e,n,r,l=Tt.workingColorSpace){return this.r=e,this.g=n,this.b=r,Tt.toWorkingColorSpace(this,l),this}setHSL(e,n,r,l=Tt.workingColorSpace){if(e=Vv(e,1),n=Un(n,0,1),r=Un(r,0,1),n===0)this.r=this.g=this.b=r;else{const d=r<=.5?r*(1+n):r+n-r*n,u=2*r-d;this.r=Wd(u,d,e+1/3),this.g=Wd(u,d,e),this.b=Wd(u,d,e-1/3)}return Tt.toWorkingColorSpace(this,l),this}setStyle(e,n=ti){function r(d){d!==void 0&&parseFloat(d)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let d;const u=l[1],h=l[2];switch(u){case"rgb":case"rgba":if(d=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(d[4]),this.setRGB(Math.min(255,parseInt(d[1],10))/255,Math.min(255,parseInt(d[2],10))/255,Math.min(255,parseInt(d[3],10))/255,n);if(d=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(d[4]),this.setRGB(Math.min(100,parseInt(d[1],10))/100,Math.min(100,parseInt(d[2],10))/100,Math.min(100,parseInt(d[3],10))/100,n);break;case"hsl":case"hsla":if(d=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(d[4]),this.setHSL(parseFloat(d[1])/360,parseFloat(d[2])/100,parseFloat(d[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const d=l[1],u=d.length;if(u===3)return this.setRGB(parseInt(d.charAt(0),16)/15,parseInt(d.charAt(1),16)/15,parseInt(d.charAt(2),16)/15,n);if(u===6)return this.setHex(parseInt(d,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=ti){const r=Ix[e.toLowerCase()];return r!==void 0?this.setHex(r,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ti){return Tt.fromWorkingColorSpace(En.copy(this),e),Math.round(Un(En.r*255,0,255))*65536+Math.round(Un(En.g*255,0,255))*256+Math.round(Un(En.b*255,0,255))}getHexString(e=ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Tt.workingColorSpace){Tt.fromWorkingColorSpace(En.copy(this),n);const r=En.r,l=En.g,d=En.b,u=Math.max(r,l,d),h=Math.min(r,l,d);let m,g;const S=(h+u)/2;if(h===u)m=0,g=0;else{const _=u-h;switch(g=S<=.5?_/(u+h):_/(2-u-h),u){case r:m=(l-d)/_+(l<d?6:0);break;case l:m=(d-r)/_+2;break;case d:m=(r-l)/_+4;break}m/=6}return e.h=m,e.s=g,e.l=S,e}getRGB(e,n=Tt.workingColorSpace){return Tt.fromWorkingColorSpace(En.copy(this),n),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=ti){Tt.fromWorkingColorSpace(En.copy(this),e);const n=En.r,r=En.g,l=En.b;return e!==ti?`color(${e} ${n.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,n,r){return this.getHSL(Er),this.setHSL(Er.h+e,Er.s+n,Er.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,r){return this.r=e.r+(n.r-e.r)*r,this.g=e.g+(n.g-e.g)*r,this.b=e.b+(n.b-e.b)*r,this}lerpHSL(e,n){this.getHSL(Er),e.getHSL(ul);const r=Nd(Er.h,ul.h,n),l=Nd(Er.s,ul.s,n),d=Nd(Er.l,ul.l,n);return this.setHSL(r,l,d),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,r=this.g,l=this.b,d=e.elements;return this.r=d[0]*n+d[3]*r+d[6]*l,this.g=d[1]*n+d[4]*r+d[7]*l,this.b=d[2]*n+d[5]*r+d[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new gt;gt.NAMES=Ix;let s_=0;class Js extends Qs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s_++}),this.uuid=Xa(),this.name="",this.blending=zs,this.side=Nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=au,this.blendDst=ou,this.blendEquation=Kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const r=e[n];if(r===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const l=this[n];if(l===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[n]=r}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(r.blending=this.blending),this.side!==Nr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==au&&(r.blendSrc=this.blendSrc),this.blendDst!==ou&&(r.blendDst=this.blendDst),this.blendEquation!==Kr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zp&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(d){const u=[];for(const h in d){const m=d[h];delete m.metadata,u.push(m)}return u}if(n){const d=l(e.textures),u=l(e.images);d.length>0&&(r.textures=d),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let r=null;if(n!==null){const l=n.length;r=new Array(l);for(let d=0;d!==l;++d)r[d]=n[d].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class of extends Js{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=vx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zt=new ne,fl=new Rt;class Ri{constructor(e,n,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=r,this.usage=Qp,this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,r){e*=this.itemSize,r*=n.itemSize;for(let l=0,d=this.itemSize;l<d;l++)this.array[e+l]=n.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,r=this.count;n<r;n++)fl.fromBufferAttribute(this,n),fl.applyMatrix3(e),this.setXY(n,fl.x,fl.y);else if(this.itemSize===3)for(let n=0,r=this.count;n<r;n++)Zt.fromBufferAttribute(this,n),Zt.applyMatrix3(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let n=0,r=this.count;n<r;n++)Zt.fromBufferAttribute(this,n),Zt.applyMatrix4(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let n=0,r=this.count;n<r;n++)Zt.fromBufferAttribute(this,n),Zt.applyNormalMatrix(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let n=0,r=this.count;n<r;n++)Zt.fromBufferAttribute(this,n),Zt.transformDirection(e),this.setXYZ(n,Zt.x,Zt.y,Zt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let r=this.array[e*this.itemSize+n];return this.normalized&&(r=Da(r,this.array)),r}setComponent(e,n,r){return this.normalized&&(r=In(r,this.array)),this.array[e*this.itemSize+n]=r,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Da(n,this.array)),n}setX(e,n){return this.normalized&&(n=In(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Da(n,this.array)),n}setY(e,n){return this.normalized&&(n=In(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Da(n,this.array)),n}setZ(e,n){return this.normalized&&(n=In(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Da(n,this.array)),n}setW(e,n){return this.normalized&&(n=In(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,r){return e*=this.itemSize,this.normalized&&(n=In(n,this.array),r=In(r,this.array)),this.array[e+0]=n,this.array[e+1]=r,this}setXYZ(e,n,r,l){return e*=this.itemSize,this.normalized&&(n=In(n,this.array),r=In(r,this.array),l=In(l,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,n,r,l,d){return e*=this.itemSize,this.normalized&&(n=In(n,this.array),r=In(r,this.array),l=In(l,this.array),d=In(d,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=d,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qp&&(e.usage=this.usage),e}}class Ux extends Ri{constructor(e,n,r){super(new Uint16Array(e),n,r)}}class kx extends Ri{constructor(e,n,r){super(new Uint32Array(e),n,r)}}class Qt extends Ri{constructor(e,n,r){super(new Float32Array(e),n,r)}}let a_=0;const ei=new Ht,Xd=new hn,Is=new ne,Gn=new $a,ka=new $a,dn=new ne;class ri extends Qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=Xa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lx(e)?kx:Ux)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,r=0){this.groups.push({start:e,count:n,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const d=new pt().getNormalMatrix(e);r.applyNormalMatrix(d),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,n,r){return ei.makeTranslation(e,n,r),this.applyMatrix4(ei),this}scale(e,n,r){return ei.makeScale(e,n,r),this.applyMatrix4(ei),this}lookAt(e){return Xd.lookAt(e),Xd.updateMatrix(),this.applyMatrix4(Xd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const r=[];for(let l=0,d=e.length;l<d;l++){const u=e[l];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Qt(r,3))}else{for(let r=0,l=n.count;r<l;r++){const d=e[r];n.setXYZ(r,d.x,d.y,d.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $a);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let r=0,l=n.length;r<l;r++){const d=n[r];Gn.setFromBufferAttribute(d),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bl);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){const r=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),n)for(let d=0,u=n.length;d<u;d++){const h=n[d];ka.setFromBufferAttribute(h),this.morphTargetsRelative?(dn.addVectors(Gn.min,ka.min),Gn.expandByPoint(dn),dn.addVectors(Gn.max,ka.max),Gn.expandByPoint(dn)):(Gn.expandByPoint(ka.min),Gn.expandByPoint(ka.max))}Gn.getCenter(r);let l=0;for(let d=0,u=e.count;d<u;d++)dn.fromBufferAttribute(e,d),l=Math.max(l,r.distanceToSquared(dn));if(n)for(let d=0,u=n.length;d<u;d++){const h=n[d],m=this.morphTargetsRelative;for(let g=0,S=h.count;g<S;g++)dn.fromBufferAttribute(h,g),m&&(Is.fromBufferAttribute(e,g),dn.add(Is)),l=Math.max(l,r.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=n.position,l=n.normal,d=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ri(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),h=[],m=[];for(let G=0;G<r.count;G++)h[G]=new ne,m[G]=new ne;const g=new ne,S=new ne,_=new ne,v=new Rt,E=new Rt,w=new Rt,b=new ne,y=new ne;function p(G,P,C){g.fromBufferAttribute(r,G),S.fromBufferAttribute(r,P),_.fromBufferAttribute(r,C),v.fromBufferAttribute(d,G),E.fromBufferAttribute(d,P),w.fromBufferAttribute(d,C),S.sub(g),_.sub(g),E.sub(v),w.sub(v);const V=1/(E.x*w.y-w.x*E.y);isFinite(V)&&(b.copy(S).multiplyScalar(w.y).addScaledVector(_,-E.y).multiplyScalar(V),y.copy(_).multiplyScalar(E.x).addScaledVector(S,-w.x).multiplyScalar(V),h[G].add(b),h[P].add(b),h[C].add(b),m[G].add(y),m[P].add(y),m[C].add(y))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let G=0,P=F.length;G<P;++G){const C=F[G],V=C.start,se=C.count;for(let B=V,fe=V+se;B<fe;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const D=new ne,N=new ne,Q=new ne,O=new ne;function j(G){Q.fromBufferAttribute(l,G),O.copy(Q);const P=h[G];D.copy(P),D.sub(Q.multiplyScalar(Q.dot(P))).normalize(),N.crossVectors(O,P);const V=N.dot(m[G])<0?-1:1;u.setXYZW(G,D.x,D.y,D.z,V)}for(let G=0,P=F.length;G<P;++G){const C=F[G],V=C.start,se=C.count;for(let B=V,fe=V+se;B<fe;B+=3)j(e.getX(B+0)),j(e.getX(B+1)),j(e.getX(B+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ri(new Float32Array(n.count*3),3),this.setAttribute("normal",r);else for(let v=0,E=r.count;v<E;v++)r.setXYZ(v,0,0,0);const l=new ne,d=new ne,u=new ne,h=new ne,m=new ne,g=new ne,S=new ne,_=new ne;if(e)for(let v=0,E=e.count;v<E;v+=3){const w=e.getX(v+0),b=e.getX(v+1),y=e.getX(v+2);l.fromBufferAttribute(n,w),d.fromBufferAttribute(n,b),u.fromBufferAttribute(n,y),S.subVectors(u,d),_.subVectors(l,d),S.cross(_),h.fromBufferAttribute(r,w),m.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.add(S),m.add(S),g.add(S),r.setXYZ(w,h.x,h.y,h.z),r.setXYZ(b,m.x,m.y,m.z),r.setXYZ(y,g.x,g.y,g.z)}else for(let v=0,E=n.count;v<E;v+=3)l.fromBufferAttribute(n,v+0),d.fromBufferAttribute(n,v+1),u.fromBufferAttribute(n,v+2),S.subVectors(u,d),_.subVectors(l,d),S.cross(_),r.setXYZ(v+0,S.x,S.y,S.z),r.setXYZ(v+1,S.x,S.y,S.z),r.setXYZ(v+2,S.x,S.y,S.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,r=e.count;n<r;n++)dn.fromBufferAttribute(e,n),dn.normalize(),e.setXYZ(n,dn.x,dn.y,dn.z)}toNonIndexed(){function e(h,m){const g=h.array,S=h.itemSize,_=h.normalized,v=new g.constructor(m.length*S);let E=0,w=0;for(let b=0,y=m.length;b<y;b++){h.isInterleavedBufferAttribute?E=m[b]*h.data.stride+h.offset:E=m[b]*S;for(let p=0;p<S;p++)v[w++]=g[E++]}return new Ri(v,S,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new ri,r=this.index.array,l=this.attributes;for(const h in l){const m=l[h],g=e(m,r);n.setAttribute(h,g)}const d=this.morphAttributes;for(const h in d){const m=[],g=d[h];for(let S=0,_=g.length;S<_;S++){const v=g[S],E=e(v,r);m.push(E)}n.morphAttributes[h]=m}n.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let h=0,m=u.length;h<m;h++){const g=u[h];n.addGroup(g.start,g.count,g.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const g in m)m[g]!==void 0&&(e[g]=m[g]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const r=this.attributes;for(const m in r){const g=r[m];e.data.attributes[m]=g.toJSON(e.data)}const l={};let d=!1;for(const m in this.morphAttributes){const g=this.morphAttributes[m],S=[];for(let _=0,v=g.length;_<v;_++){const E=g[_];S.push(E.toJSON(e.data))}S.length>0&&(l[m]=S,d=!0)}d&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(n));const l=e.attributes;for(const g in l){const S=l[g];this.setAttribute(g,S.clone(n))}const d=e.morphAttributes;for(const g in d){const S=[],_=d[g];for(let v=0,E=_.length;v<E;v++)S.push(_[v].clone(n));this.morphAttributes[g]=S}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let g=0,S=u.length;g<S;g++){const _=u[g];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const mm=new Ht,Gr=new sf,hl=new Bl,xm=new ne,pl=new ne,ml=new ne,xl=new ne,qd=new ne,gl=new ne,gm=new ne,vl=new ne;class ii extends hn{constructor(e=new ri,n=new of){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const l=n[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let d=0,u=l.length;d<u;d++){const h=l[d].name||String(d);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=d}}}}getVertexPosition(e,n){const r=this.geometry,l=r.attributes.position,d=r.morphAttributes.position,u=r.morphTargetsRelative;n.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(d&&h){gl.set(0,0,0);for(let m=0,g=d.length;m<g;m++){const S=h[m],_=d[m];S!==0&&(qd.fromBufferAttribute(_,e),u?gl.addScaledVector(qd,S):gl.addScaledVector(qd.sub(n),S))}n.add(gl)}return n}raycast(e,n){const r=this.geometry,l=this.material,d=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),hl.copy(r.boundingSphere),hl.applyMatrix4(d),Gr.copy(e.ray).recast(e.near),!(hl.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(hl,xm)===null||Gr.origin.distanceToSquared(xm)>(e.far-e.near)**2))&&(mm.copy(d).invert(),Gr.copy(e.ray).applyMatrix4(mm),!(r.boundingBox!==null&&Gr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,n,Gr)))}_computeIntersections(e,n,r){let l;const d=this.geometry,u=this.material,h=d.index,m=d.attributes.position,g=d.attributes.uv,S=d.attributes.uv1,_=d.attributes.normal,v=d.groups,E=d.drawRange;if(h!==null)if(Array.isArray(u))for(let w=0,b=v.length;w<b;w++){const y=v[w],p=u[y.materialIndex],F=Math.max(y.start,E.start),D=Math.min(h.count,Math.min(y.start+y.count,E.start+E.count));for(let N=F,Q=D;N<Q;N+=3){const O=h.getX(N),j=h.getX(N+1),G=h.getX(N+2);l=_l(this,p,e,r,g,S,_,O,j,G),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=y.materialIndex,n.push(l))}}else{const w=Math.max(0,E.start),b=Math.min(h.count,E.start+E.count);for(let y=w,p=b;y<p;y+=3){const F=h.getX(y),D=h.getX(y+1),N=h.getX(y+2);l=_l(this,u,e,r,g,S,_,F,D,N),l&&(l.faceIndex=Math.floor(y/3),n.push(l))}}else if(m!==void 0)if(Array.isArray(u))for(let w=0,b=v.length;w<b;w++){const y=v[w],p=u[y.materialIndex],F=Math.max(y.start,E.start),D=Math.min(m.count,Math.min(y.start+y.count,E.start+E.count));for(let N=F,Q=D;N<Q;N+=3){const O=N,j=N+1,G=N+2;l=_l(this,p,e,r,g,S,_,O,j,G),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=y.materialIndex,n.push(l))}}else{const w=Math.max(0,E.start),b=Math.min(m.count,E.start+E.count);for(let y=w,p=b;y<p;y+=3){const F=y,D=y+1,N=y+2;l=_l(this,u,e,r,g,S,_,F,D,N),l&&(l.faceIndex=Math.floor(y/3),n.push(l))}}}}function o_(s,e,n,r,l,d,u,h){let m;if(e.side===kn?m=r.intersectTriangle(u,d,l,!0,h):m=r.intersectTriangle(l,d,u,e.side===Nr,h),m===null)return null;vl.copy(h),vl.applyMatrix4(s.matrixWorld);const g=n.ray.origin.distanceTo(vl);return g<n.near||g>n.far?null:{distance:g,point:vl.clone(),object:s}}function _l(s,e,n,r,l,d,u,h,m,g){s.getVertexPosition(h,pl),s.getVertexPosition(m,ml),s.getVertexPosition(g,xl);const S=o_(s,e,n,r,pl,ml,xl,gm);if(S){const _=new ne;xi.getBarycoord(gm,pl,ml,xl,_),l&&(S.uv=xi.getInterpolatedAttribute(l,h,m,g,_,new Rt)),d&&(S.uv1=xi.getInterpolatedAttribute(d,h,m,g,_,new Rt)),u&&(S.normal=xi.getInterpolatedAttribute(u,h,m,g,_,new ne),S.normal.dot(r.direction)>0&&S.normal.multiplyScalar(-1));const v={a:h,b:m,c:g,normal:new ne,materialIndex:0};xi.getNormal(pl,ml,xl,v.normal),S.face=v,S.barycoord=_}return S}class Ya extends ri{constructor(e=1,n=1,r=1,l=1,d=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:r,widthSegments:l,heightSegments:d,depthSegments:u};const h=this;l=Math.floor(l),d=Math.floor(d),u=Math.floor(u);const m=[],g=[],S=[],_=[];let v=0,E=0;w("z","y","x",-1,-1,r,n,e,u,d,0),w("z","y","x",1,-1,r,n,-e,u,d,1),w("x","z","y",1,1,e,r,n,l,u,2),w("x","z","y",1,-1,e,r,-n,l,u,3),w("x","y","z",1,-1,e,n,r,l,d,4),w("x","y","z",-1,-1,e,n,-r,l,d,5),this.setIndex(m),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(S,3)),this.setAttribute("uv",new Qt(_,2));function w(b,y,p,F,D,N,Q,O,j,G,P){const C=N/j,V=Q/G,se=N/2,B=Q/2,fe=O/2,pe=j+1,H=G+1;let le=0,I=0;const ue=new ne;for(let ie=0;ie<H;ie++){const k=ie*V-B;for(let te=0;te<pe;te++){const Le=te*C-se;ue[b]=Le*F,ue[y]=k*D,ue[p]=fe,g.push(ue.x,ue.y,ue.z),ue[b]=0,ue[y]=0,ue[p]=O>0?1:-1,S.push(ue.x,ue.y,ue.z),_.push(te/j),_.push(1-ie/G),le+=1}}for(let ie=0;ie<G;ie++)for(let k=0;k<j;k++){const te=v+k+pe*ie,Le=v+k+pe*(ie+1),Z=v+(k+1)+pe*(ie+1),he=v+(k+1)+pe*ie;m.push(te,Le,he),m.push(Le,Z,he),I+=6}h.addGroup(E,I,P),E+=I,v+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ya(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ks(s){const e={};for(const n in s){e[n]={};for(const r in s[n]){const l=s[n][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][r]=null):e[n][r]=l.clone():Array.isArray(l)?e[n][r]=l.slice():e[n][r]=l}}return e}function An(s){const e={};for(let n=0;n<s.length;n++){const r=Ks(s[n]);for(const l in r)e[l]=r[l]}return e}function l_(s){const e=[];for(let n=0;n<s.length;n++)e.push(s[n].clone());return e}function jx(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}const c_={clone:Ks,merge:An};var d_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Cr extends Js{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d_,this.fragmentShader=u_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=l_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const l in this.uniforms){const u=this.uniforms[l].value;u&&u.isTexture?n.uniforms[l]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?n.uniforms[l]={type:"c",value:u.getHex()}:u&&u.isVector2?n.uniforms[l]={type:"v2",value:u.toArray()}:u&&u.isVector3?n.uniforms[l]={type:"v3",value:u.toArray()}:u&&u.isVector4?n.uniforms[l]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?n.uniforms[l]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?n.uniforms[l]={type:"m4",value:u.toArray()}:n.uniforms[l]={value:u}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(n.extensions=r),n}}class Ox extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=$i}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Mr=new ne,vm=new Rt,_m=new Rt;class ni extends Ox{constructor(e=50,n=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Wu*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ad*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wu*2*Math.atan(Math.tan(Ad*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,r){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,n){return this.getViewBounds(e,vm,_m),n.subVectors(_m,vm)}setViewOffset(e,n,r,l,d,u){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=l,this.view.width=d,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Ad*.5*this.fov)/this.zoom,r=2*n,l=this.aspect*r,d=-.5*l;const u=this.view;if(this.view!==null&&this.view.enabled){const m=u.fullWidth,g=u.fullHeight;d+=u.offsetX*l/m,n-=u.offsetY*r/g,l*=u.width/m,r*=u.height/g}const h=this.filmOffset;h!==0&&(d+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(d,d+l,n,n-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Us=-90,ks=1;class f_ extends hn{constructor(e,n,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ni(Us,ks,e,n);l.layers=this.layers,this.add(l);const d=new ni(Us,ks,e,n);d.layers=this.layers,this.add(d);const u=new ni(Us,ks,e,n);u.layers=this.layers,this.add(u);const h=new ni(Us,ks,e,n);h.layers=this.layers,this.add(h);const m=new ni(Us,ks,e,n);m.layers=this.layers,this.add(m);const g=new ni(Us,ks,e,n);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[r,l,d,u,h,m]=n;for(const g of n)this.remove(g);if(e===$i)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),d.up.set(0,0,-1),d.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Fl)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),d.up.set(0,0,1),d.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of n)this.add(g),g.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[d,u,h,m,g,S]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const b=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(n,d),e.setRenderTarget(r,1,l),e.render(n,u),e.setRenderTarget(r,2,l),e.render(n,h),e.setRenderTarget(r,3,l),e.render(n,m),e.setRenderTarget(r,4,l),e.render(n,g),r.texture.generateMipmaps=b,e.setRenderTarget(r,5,l),e.render(n,S),e.setRenderTarget(_,v,E),e.xr.enabled=w,r.texture.needsPMREMUpdate=!0}}class Bx extends jn{constructor(e,n,r,l,d,u,h,m,g,S){e=e!==void 0?e:[],n=n!==void 0?n:Xs,super(e,n,r,l,d,u,h,m,g,S),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class h_ extends ts{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new Bx(l,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Ci}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Ya(5,5,5),d=new Cr({name:"CubemapFromEquirect",uniforms:Ks(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:kn,blending:Tr});d.uniforms.tEquirect.value=n;const u=new ii(l,d),h=n.minFilter;return n.minFilter===Jr&&(n.minFilter=Ci),new f_(1,10,this).update(e,u),n.minFilter=h,u.geometry.dispose(),u.material.dispose(),this}clear(e,n,r,l){const d=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(n,r,l);e.setRenderTarget(d)}}const $d=new ne,p_=new ne,m_=new pt;class $r{constructor(e=new ne(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,r,l){return this.normal.set(e,n,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,r){const l=$d.subVectors(r,n).cross(p_.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const r=e.delta($d),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const d=-(e.start.dot(this.normal)+this.constant)/l;return d<0||d>1?null:n.copy(e.start).addScaledVector(r,d)}intersectsLine(e){const n=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return n<0&&r>0||r<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const r=n||m_.getNormalMatrix(e),l=this.coplanarPoint($d).applyMatrix4(e),d=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(d),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wr=new Bl,yl=new ne;class lf{constructor(e=new $r,n=new $r,r=new $r,l=new $r,d=new $r,u=new $r){this.planes=[e,n,r,l,d,u]}set(e,n,r,l,d,u){const h=this.planes;return h[0].copy(e),h[1].copy(n),h[2].copy(r),h[3].copy(l),h[4].copy(d),h[5].copy(u),this}copy(e){const n=this.planes;for(let r=0;r<6;r++)n[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,n=$i){const r=this.planes,l=e.elements,d=l[0],u=l[1],h=l[2],m=l[3],g=l[4],S=l[5],_=l[6],v=l[7],E=l[8],w=l[9],b=l[10],y=l[11],p=l[12],F=l[13],D=l[14],N=l[15];if(r[0].setComponents(m-d,v-g,y-E,N-p).normalize(),r[1].setComponents(m+d,v+g,y+E,N+p).normalize(),r[2].setComponents(m+u,v+S,y+w,N+F).normalize(),r[3].setComponents(m-u,v-S,y-w,N-F).normalize(),r[4].setComponents(m-h,v-_,y-b,N-D).normalize(),n===$i)r[5].setComponents(m+h,v+_,y+b,N+D).normalize();else if(n===Fl)r[5].setComponents(h,_,b,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(e){return Wr.center.set(0,0,0),Wr.radius=.7071067811865476,Wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(e){const n=this.planes,r=e.center,l=-e.radius;for(let d=0;d<6;d++)if(n[d].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const n=this.planes;for(let r=0;r<6;r++){const l=n[r];if(yl.x=l.normal.x>0?e.max.x:e.min.x,yl.y=l.normal.y>0?e.max.y:e.min.y,yl.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(yl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let r=0;r<6;r++)if(n[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function zx(){let s=null,e=!1,n=null,r=null;function l(d,u){n(d,u),r=s.requestAnimationFrame(l)}return{start:function(){e!==!0&&n!==null&&(r=s.requestAnimationFrame(l),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(d){n=d},setContext:function(d){s=d}}}function x_(s){const e=new WeakMap;function n(h,m){const g=h.array,S=h.usage,_=g.byteLength,v=s.createBuffer();s.bindBuffer(m,v),s.bufferData(m,g,S),h.onUploadCallback();let E;if(g instanceof Float32Array)E=s.FLOAT;else if(g instanceof Uint16Array)h.isFloat16BufferAttribute?E=s.HALF_FLOAT:E=s.UNSIGNED_SHORT;else if(g instanceof Int16Array)E=s.SHORT;else if(g instanceof Uint32Array)E=s.UNSIGNED_INT;else if(g instanceof Int32Array)E=s.INT;else if(g instanceof Int8Array)E=s.BYTE;else if(g instanceof Uint8Array)E=s.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)E=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:v,type:E,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:_}}function r(h,m,g){const S=m.array,_=m.updateRanges;if(s.bindBuffer(g,h),_.length===0)s.bufferSubData(g,0,S);else{_.sort((E,w)=>E.start-w.start);let v=0;for(let E=1;E<_.length;E++){const w=_[v],b=_[E];b.start<=w.start+w.count+1?w.count=Math.max(w.count,b.start+b.count-w.start):(++v,_[v]=b)}_.length=v+1;for(let E=0,w=_.length;E<w;E++){const b=_[E];s.bufferSubData(g,b.start*S.BYTES_PER_ELEMENT,S,b.start,b.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function d(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=e.get(h);m&&(s.deleteBuffer(m.buffer),e.delete(h))}function u(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const S=e.get(h);(!S||S.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=e.get(h);if(g===void 0)e.set(h,n(h,m));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,h,m),g.version=h.version}}return{get:l,remove:d,update:u}}class zl extends ri{constructor(e=1,n=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:r,heightSegments:l};const d=e/2,u=n/2,h=Math.floor(r),m=Math.floor(l),g=h+1,S=m+1,_=e/h,v=n/m,E=[],w=[],b=[],y=[];for(let p=0;p<S;p++){const F=p*v-u;for(let D=0;D<g;D++){const N=D*_-d;w.push(N,-F,0),b.push(0,0,1),y.push(D/h),y.push(1-p/m)}}for(let p=0;p<m;p++)for(let F=0;F<h;F++){const D=F+g*p,N=F+g*(p+1),Q=F+1+g*(p+1),O=F+1+g*p;E.push(D,N,O),E.push(N,Q,O)}this.setIndex(E),this.setAttribute("position",new Qt(w,3)),this.setAttribute("normal",new Qt(b,3)),this.setAttribute("uv",new Qt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zl(e.width,e.height,e.widthSegments,e.heightSegments)}}var g_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v_=`#ifdef USE_ALPHAHASH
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
#endif`,__=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E_=`#ifdef USE_ALPHATEST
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
#endif`,b_=`#ifdef USE_AOMAP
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
#endif`,T_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R_=`#ifdef USE_IRIDESCENCE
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
#endif`,P_=`#ifdef USE_BUMPMAP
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
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,k_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,j_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,O_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,B_=`#define PI 3.141592653589793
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
} // validated`,z_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,V_=`vec3 transformedNormal = objectNormal;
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
#endif`,H_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q_="gl_FragColor = linearToOutputTexel( gl_FragColor );",$_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y_=`#ifdef USE_ENVMAP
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
#endif`,K_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Z_=`#ifdef USE_ENVMAP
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
#endif`,Q_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J_=`#ifdef USE_ENVMAP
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
#endif`,ey=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ty=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ny=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ry=`#ifdef USE_GRADIENTMAP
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
}`,sy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ay=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ly=`uniform bool receiveShadow;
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
#endif`,cy=`#ifdef USE_ENVMAP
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
#endif`,dy=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fy=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,py=`PhysicalMaterial material;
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
#endif`,my=`struct PhysicalMaterial {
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
}`,xy=`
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
#endif`,gy=`#if defined( RE_IndirectDiffuse )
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
#endif`,vy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_y=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ey=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,My=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,by=`#ifdef USE_MAP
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
#endif`,Ty=`#if defined( USE_POINTS_UV )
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
#endif`,Ay=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ny=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ry=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Py=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ly=`#ifdef USE_MORPHTARGETS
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
#endif`,Fy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Oy=`#ifdef USE_NORMALMAP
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
#endif`,By=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$y=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ky=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t1=`float getShadowMask() {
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
}`,n1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i1=`#ifdef USE_SKINNING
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
#endif`,r1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s1=`#ifdef USE_SKINNING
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
#endif`,a1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d1=`#ifdef USE_TRANSMISSION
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
#endif`,u1=`#ifdef USE_TRANSMISSION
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const x1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g1=`uniform sampler2D t2D;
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
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`#include <common>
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
}`,M1=`#if DEPTH_PACKING == 3200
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
}`,b1=`#define DISTANCE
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
}`,w1=`#define DISTANCE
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
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`uniform float scale;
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
}`,C1=`uniform vec3 diffuse;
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
}`,R1=`#include <common>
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
}`,P1=`uniform vec3 diffuse;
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
}`,L1=`#define LAMBERT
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
}`,D1=`#define LAMBERT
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
}`,F1=`#define MATCAP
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
}`,I1=`#define MATCAP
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
}`,U1=`#define NORMAL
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
}`,k1=`#define NORMAL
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
}`,j1=`#define PHONG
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
}`,O1=`#define PHONG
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
}`,B1=`#define STANDARD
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
}`,z1=`#define STANDARD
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
}`,V1=`#define TOON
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
}`,H1=`#define TOON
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
}`,G1=`uniform float size;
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
}`,W1=`uniform vec3 diffuse;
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
}`,X1=`#include <common>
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
}`,q1=`uniform vec3 color;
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
}`,$1=`uniform float rotation;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:g_,alphahash_pars_fragment:v_,alphamap_fragment:__,alphamap_pars_fragment:y_,alphatest_fragment:S_,alphatest_pars_fragment:E_,aomap_fragment:M_,aomap_pars_fragment:b_,batching_pars_vertex:w_,batching_vertex:T_,begin_vertex:A_,beginnormal_vertex:N_,bsdfs:C_,iridescence_fragment:R_,bumpmap_pars_fragment:P_,clipping_planes_fragment:L_,clipping_planes_pars_fragment:D_,clipping_planes_pars_vertex:F_,clipping_planes_vertex:I_,color_fragment:U_,color_pars_fragment:k_,color_pars_vertex:j_,color_vertex:O_,common:B_,cube_uv_reflection_fragment:z_,defaultnormal_vertex:V_,displacementmap_pars_vertex:H_,displacementmap_vertex:G_,emissivemap_fragment:W_,emissivemap_pars_fragment:X_,colorspace_fragment:q_,colorspace_pars_fragment:$_,envmap_fragment:Y_,envmap_common_pars_fragment:K_,envmap_pars_fragment:Z_,envmap_pars_vertex:Q_,envmap_physical_pars_fragment:cy,envmap_vertex:J_,fog_vertex:ey,fog_pars_vertex:ty,fog_fragment:ny,fog_pars_fragment:iy,gradientmap_pars_fragment:ry,lightmap_pars_fragment:sy,lights_lambert_fragment:ay,lights_lambert_pars_fragment:oy,lights_pars_begin:ly,lights_toon_fragment:dy,lights_toon_pars_fragment:uy,lights_phong_fragment:fy,lights_phong_pars_fragment:hy,lights_physical_fragment:py,lights_physical_pars_fragment:my,lights_fragment_begin:xy,lights_fragment_maps:gy,lights_fragment_end:vy,logdepthbuf_fragment:_y,logdepthbuf_pars_fragment:yy,logdepthbuf_pars_vertex:Sy,logdepthbuf_vertex:Ey,map_fragment:My,map_pars_fragment:by,map_particle_fragment:wy,map_particle_pars_fragment:Ty,metalnessmap_fragment:Ay,metalnessmap_pars_fragment:Ny,morphinstance_vertex:Cy,morphcolor_vertex:Ry,morphnormal_vertex:Py,morphtarget_pars_vertex:Ly,morphtarget_vertex:Dy,normal_fragment_begin:Fy,normal_fragment_maps:Iy,normal_pars_fragment:Uy,normal_pars_vertex:ky,normal_vertex:jy,normalmap_pars_fragment:Oy,clearcoat_normal_fragment_begin:By,clearcoat_normal_fragment_maps:zy,clearcoat_pars_fragment:Vy,iridescence_pars_fragment:Hy,opaque_fragment:Gy,packing:Wy,premultiplied_alpha_fragment:Xy,project_vertex:qy,dithering_fragment:$y,dithering_pars_fragment:Yy,roughnessmap_fragment:Ky,roughnessmap_pars_fragment:Zy,shadowmap_pars_fragment:Qy,shadowmap_pars_vertex:Jy,shadowmap_vertex:e1,shadowmask_pars_fragment:t1,skinbase_vertex:n1,skinning_pars_vertex:i1,skinning_vertex:r1,skinnormal_vertex:s1,specularmap_fragment:a1,specularmap_pars_fragment:o1,tonemapping_fragment:l1,tonemapping_pars_fragment:c1,transmission_fragment:d1,transmission_pars_fragment:u1,uv_pars_fragment:f1,uv_pars_vertex:h1,uv_vertex:p1,worldpos_vertex:m1,background_vert:x1,background_frag:g1,backgroundCube_vert:v1,backgroundCube_frag:_1,cube_vert:y1,cube_frag:S1,depth_vert:E1,depth_frag:M1,distanceRGBA_vert:b1,distanceRGBA_frag:w1,equirect_vert:T1,equirect_frag:A1,linedashed_vert:N1,linedashed_frag:C1,meshbasic_vert:R1,meshbasic_frag:P1,meshlambert_vert:L1,meshlambert_frag:D1,meshmatcap_vert:F1,meshmatcap_frag:I1,meshnormal_vert:U1,meshnormal_frag:k1,meshphong_vert:j1,meshphong_frag:O1,meshphysical_vert:B1,meshphysical_frag:z1,meshtoon_vert:V1,meshtoon_frag:H1,points_vert:G1,points_frag:W1,shadow_vert:X1,shadow_frag:q1,sprite_vert:$1,sprite_frag:Y1},Ie={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Ai={basic:{uniforms:An([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:An([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new gt(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:An([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:An([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:An([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new gt(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:An([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:An([Ie.points,Ie.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:An([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:An([Ie.common,Ie.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:An([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:An([Ie.sprite,Ie.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:An([Ie.common,Ie.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:An([Ie.lights,Ie.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Ai.physical={uniforms:An([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};const Sl={r:0,b:0,g:0},Xr=new Pi,K1=new Ht;function Z1(s,e,n,r,l,d,u){const h=new gt(0);let m=d===!0?0:1,g,S,_=null,v=0,E=null;function w(F){let D=F.isScene===!0?F.background:null;return D&&D.isTexture&&(D=(F.backgroundBlurriness>0?n:e).get(D)),D}function b(F){let D=!1;const N=w(F);N===null?p(h,m):N&&N.isColor&&(p(N,1),D=!0);const Q=s.xr.getEnvironmentBlendMode();Q==="additive"?r.buffers.color.setClear(0,0,0,1,u):Q==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||D)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(F,D){const N=w(D);N&&(N.isCubeTexture||N.mapping===jl)?(S===void 0&&(S=new ii(new Ya(1,1,1),new Cr({name:"BackgroundCubeMaterial",uniforms:Ks(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),S.geometry.deleteAttribute("normal"),S.geometry.deleteAttribute("uv"),S.onBeforeRender=function(Q,O,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(S.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(S)),Xr.copy(D.backgroundRotation),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),S.material.uniforms.envMap.value=N,S.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,S.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,S.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,S.material.uniforms.backgroundRotation.value.setFromMatrix4(K1.makeRotationFromEuler(Xr)),S.material.toneMapped=Tt.getTransfer(N.colorSpace)!==kt,(_!==N||v!==N.version||E!==s.toneMapping)&&(S.material.needsUpdate=!0,_=N,v=N.version,E=s.toneMapping),S.layers.enableAll(),F.unshift(S,S.geometry,S.material,0,0,null)):N&&N.isTexture&&(g===void 0&&(g=new ii(new zl(2,2),new Cr({name:"BackgroundMaterial",uniforms:Ks(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:Nr,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=N,g.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,g.material.toneMapped=Tt.getTransfer(N.colorSpace)!==kt,N.matrixAutoUpdate===!0&&N.updateMatrix(),g.material.uniforms.uvTransform.value.copy(N.matrix),(_!==N||v!==N.version||E!==s.toneMapping)&&(g.material.needsUpdate=!0,_=N,v=N.version,E=s.toneMapping),g.layers.enableAll(),F.unshift(g,g.geometry,g.material,0,0,null))}function p(F,D){F.getRGB(Sl,jx(s)),r.buffers.color.setClear(Sl.r,Sl.g,Sl.b,D,u)}return{getClearColor:function(){return h},setClearColor:function(F,D=1){h.set(F),m=D,p(h,m)},getClearAlpha:function(){return m},setClearAlpha:function(F){m=F,p(h,m)},render:b,addToRenderList:y}}function Q1(s,e){const n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},l=v(null);let d=l,u=!1;function h(C,V,se,B,fe){let pe=!1;const H=_(B,se,V);d!==H&&(d=H,g(d.object)),pe=E(C,B,se,fe),pe&&w(C,B,se,fe),fe!==null&&e.update(fe,s.ELEMENT_ARRAY_BUFFER),(pe||u)&&(u=!1,N(C,V,se,B),fe!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(fe).buffer))}function m(){return s.createVertexArray()}function g(C){return s.bindVertexArray(C)}function S(C){return s.deleteVertexArray(C)}function _(C,V,se){const B=se.wireframe===!0;let fe=r[C.id];fe===void 0&&(fe={},r[C.id]=fe);let pe=fe[V.id];pe===void 0&&(pe={},fe[V.id]=pe);let H=pe[B];return H===void 0&&(H=v(m()),pe[B]=H),H}function v(C){const V=[],se=[],B=[];for(let fe=0;fe<n;fe++)V[fe]=0,se[fe]=0,B[fe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:se,attributeDivisors:B,object:C,attributes:{},index:null}}function E(C,V,se,B){const fe=d.attributes,pe=V.attributes;let H=0;const le=se.getAttributes();for(const I in le)if(le[I].location>=0){const ie=fe[I];let k=pe[I];if(k===void 0&&(I==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),I==="instanceColor"&&C.instanceColor&&(k=C.instanceColor)),ie===void 0||ie.attribute!==k||k&&ie.data!==k.data)return!0;H++}return d.attributesNum!==H||d.index!==B}function w(C,V,se,B){const fe={},pe=V.attributes;let H=0;const le=se.getAttributes();for(const I in le)if(le[I].location>=0){let ie=pe[I];ie===void 0&&(I==="instanceMatrix"&&C.instanceMatrix&&(ie=C.instanceMatrix),I==="instanceColor"&&C.instanceColor&&(ie=C.instanceColor));const k={};k.attribute=ie,ie&&ie.data&&(k.data=ie.data),fe[I]=k,H++}d.attributes=fe,d.attributesNum=H,d.index=B}function b(){const C=d.newAttributes;for(let V=0,se=C.length;V<se;V++)C[V]=0}function y(C){p(C,0)}function p(C,V){const se=d.newAttributes,B=d.enabledAttributes,fe=d.attributeDivisors;se[C]=1,B[C]===0&&(s.enableVertexAttribArray(C),B[C]=1),fe[C]!==V&&(s.vertexAttribDivisor(C,V),fe[C]=V)}function F(){const C=d.newAttributes,V=d.enabledAttributes;for(let se=0,B=V.length;se<B;se++)V[se]!==C[se]&&(s.disableVertexAttribArray(se),V[se]=0)}function D(C,V,se,B,fe,pe,H){H===!0?s.vertexAttribIPointer(C,V,se,fe,pe):s.vertexAttribPointer(C,V,se,B,fe,pe)}function N(C,V,se,B){b();const fe=B.attributes,pe=se.getAttributes(),H=V.defaultAttributeValues;for(const le in pe){const I=pe[le];if(I.location>=0){let ue=fe[le];if(ue===void 0&&(le==="instanceMatrix"&&C.instanceMatrix&&(ue=C.instanceMatrix),le==="instanceColor"&&C.instanceColor&&(ue=C.instanceColor)),ue!==void 0){const ie=ue.normalized,k=ue.itemSize,te=e.get(ue);if(te===void 0)continue;const Le=te.buffer,Z=te.type,he=te.bytesPerElement,Me=Z===s.INT||Z===s.UNSIGNED_INT||ue.gpuType===Qu;if(ue.isInterleavedBufferAttribute){const _e=ue.data,Re=_e.stride,Fe=ue.offset;if(_e.isInstancedInterleavedBuffer){for(let Ze=0;Ze<I.locationSize;Ze++)p(I.location+Ze,_e.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ze=0;Ze<I.locationSize;Ze++)y(I.location+Ze);s.bindBuffer(s.ARRAY_BUFFER,Le);for(let Ze=0;Ze<I.locationSize;Ze++)D(I.location+Ze,k/I.locationSize,Z,ie,Re*he,(Fe+k/I.locationSize*Ze)*he,Me)}else{if(ue.isInstancedBufferAttribute){for(let _e=0;_e<I.locationSize;_e++)p(I.location+_e,ue.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let _e=0;_e<I.locationSize;_e++)y(I.location+_e);s.bindBuffer(s.ARRAY_BUFFER,Le);for(let _e=0;_e<I.locationSize;_e++)D(I.location+_e,k/I.locationSize,Z,ie,k*he,k/I.locationSize*_e*he,Me)}}else if(H!==void 0){const ie=H[le];if(ie!==void 0)switch(ie.length){case 2:s.vertexAttrib2fv(I.location,ie);break;case 3:s.vertexAttrib3fv(I.location,ie);break;case 4:s.vertexAttrib4fv(I.location,ie);break;default:s.vertexAttrib1fv(I.location,ie)}}}}F()}function Q(){G();for(const C in r){const V=r[C];for(const se in V){const B=V[se];for(const fe in B)S(B[fe].object),delete B[fe];delete V[se]}delete r[C]}}function O(C){if(r[C.id]===void 0)return;const V=r[C.id];for(const se in V){const B=V[se];for(const fe in B)S(B[fe].object),delete B[fe];delete V[se]}delete r[C.id]}function j(C){for(const V in r){const se=r[V];if(se[C.id]===void 0)continue;const B=se[C.id];for(const fe in B)S(B[fe].object),delete B[fe];delete se[C.id]}}function G(){P(),u=!0,d!==l&&(d=l,g(d.object))}function P(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:G,resetDefaultState:P,dispose:Q,releaseStatesOfGeometry:O,releaseStatesOfProgram:j,initAttributes:b,enableAttribute:y,disableUnusedAttributes:F}}function J1(s,e,n){let r;function l(g){r=g}function d(g,S){s.drawArrays(r,g,S),n.update(S,r,1)}function u(g,S,_){_!==0&&(s.drawArraysInstanced(r,g,S,_),n.update(S,r,_))}function h(g,S,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,S,0,_);let E=0;for(let w=0;w<_;w++)E+=S[w];n.update(E,r,1)}function m(g,S,_,v){if(_===0)return;const E=e.get("WEBGL_multi_draw");if(E===null)for(let w=0;w<g.length;w++)u(g[w],S[w],v[w]);else{E.multiDrawArraysInstancedWEBGL(r,g,0,S,0,v,0,_);let w=0;for(let b=0;b<_;b++)w+=S[b]*v[b];n.update(w,r,1)}}this.setMode=l,this.render=d,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function eS(s,e,n,r){let l;function d(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const j=e.get("EXT_texture_filter_anisotropic");l=s.getParameter(j.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function u(j){return!(j!==gi&&r.convert(j)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(j){const G=j===Wa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(j!==Zi&&r.convert(j)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&j!==qi&&!G)}function m(j){if(j==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";j="mediump"}return j==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=n.precision!==void 0?n.precision:"highp";const S=m(g);S!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",S,"instead."),g=S);const _=n.logarithmicDepthBuffer===!0,v=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),E=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),F=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),D=s.getParameter(s.MAX_VARYING_VECTORS),N=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),Q=w>0,O=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:d,getMaxPrecision:m,textureFormatReadable:u,textureTypeReadable:h,precision:g,logarithmicDepthBuffer:_,reverseDepthBuffer:v,maxTextures:E,maxVertexTextures:w,maxTextureSize:b,maxCubemapSize:y,maxAttributes:p,maxVertexUniforms:F,maxVaryings:D,maxFragmentUniforms:N,vertexTextures:Q,maxSamples:O}}function tS(s){const e=this;let n=null,r=0,l=!1,d=!1;const u=new $r,h=new pt,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const E=_.length!==0||v||r!==0||l;return l=v,r=_.length,E},this.beginShadows=function(){d=!0,S(null)},this.endShadows=function(){d=!1},this.setGlobalState=function(_,v){n=S(_,v,0)},this.setState=function(_,v,E){const w=_.clippingPlanes,b=_.clipIntersection,y=_.clipShadows,p=s.get(_);if(!l||w===null||w.length===0||d&&!y)d?S(null):g();else{const F=d?0:r,D=F*4;let N=p.clippingState||null;m.value=N,N=S(w,v,D,E);for(let Q=0;Q!==D;++Q)N[Q]=n[Q];p.clippingState=N,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=F}};function g(){m.value!==n&&(m.value=n,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function S(_,v,E,w){const b=_!==null?_.length:0;let y=null;if(b!==0){if(y=m.value,w!==!0||y===null){const p=E+b*4,F=v.matrixWorldInverse;h.getNormalMatrix(F),(y===null||y.length<p)&&(y=new Float32Array(p));for(let D=0,N=E;D!==b;++D,N+=4)u.copy(_[D]).applyMatrix4(F,h),u.normal.toArray(y,N),y[N+3]=u.constant}m.value=y,m.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,y}}function nS(s){let e=new WeakMap;function n(u,h){return h===mu?u.mapping=Xs:h===xu&&(u.mapping=qs),u}function r(u){if(u&&u.isTexture){const h=u.mapping;if(h===mu||h===xu)if(e.has(u)){const m=e.get(u).texture;return n(m,u.mapping)}else{const m=u.image;if(m&&m.height>0){const g=new h_(m.height);return g.fromEquirectangularTexture(s,u),e.set(u,g),u.addEventListener("dispose",l),n(g.texture,u.mapping)}else return null}}return u}function l(u){const h=u.target;h.removeEventListener("dispose",l);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function d(){e=new WeakMap}return{get:r,dispose:d}}class Vx extends Ox{constructor(e=-1,n=1,r=1,l=-1,d=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=r,this.bottom=l,this.near=d,this.far=u,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,r,l,d,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=l,this.view.width=d,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let d=r-e,u=r+e,h=l+n,m=l-n;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,S=(this.top-this.bottom)/this.view.fullHeight/this.zoom;d+=g*this.view.offsetX,u=d+g*this.view.width,h-=S*this.view.offsetY,m=h-S*this.view.height}this.projectionMatrix.makeOrthographic(d,u,h,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Bs=4,ym=[.125,.215,.35,.446,.526,.582],Zr=20,Yd=new Vx,Sm=new gt;let Kd=null,Zd=0,Qd=0,Jd=!1;const Yr=(1+Math.sqrt(5))/2,js=1/Yr,Em=[new ne(-Yr,js,0),new ne(Yr,js,0),new ne(-js,0,Yr),new ne(js,0,Yr),new ne(0,Yr,-js),new ne(0,Yr,js),new ne(-1,1,-1),new ne(1,1,-1),new ne(-1,1,1),new ne(1,1,1)];class Mm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,r=.1,l=100){Kd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),Qd=this._renderer.getActiveMipmapLevel(),Jd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(e,r,l,d),n>0&&this._blur(d,0,0,n),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kd,Zd,Qd),this._renderer.xr.enabled=Jd,e.scissorTest=!1,El(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Xs||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),Qd=this._renderer.getActiveMipmapLevel(),Jd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=n||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:Ci,minFilter:Ci,generateMipmaps:!1,type:Wa,format:gi,colorSpace:Zs,depthBuffer:!1},l=bm(e,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bm(e,n,r);const{_lodMax:d}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iS(d)),this._blurMaterial=rS(d,e,n)}return l}_compileMaterial(e){const n=new ii(this._lodPlanes[0],e);this._renderer.compile(n,Yd)}_sceneToCubeUV(e,n,r,l){const h=new ni(90,1,n,r),m=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],S=this._renderer,_=S.autoClear,v=S.toneMapping;S.getClearColor(Sm),S.toneMapping=Ar,S.autoClear=!1;const E=new of({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),w=new ii(new Ya,E);let b=!1;const y=e.background;y?y.isColor&&(E.color.copy(y),e.background=null,b=!0):(E.color.copy(Sm),b=!0);for(let p=0;p<6;p++){const F=p%3;F===0?(h.up.set(0,m[p],0),h.lookAt(g[p],0,0)):F===1?(h.up.set(0,0,m[p]),h.lookAt(0,g[p],0)):(h.up.set(0,m[p],0),h.lookAt(0,0,g[p]));const D=this._cubeSize;El(l,F*D,p>2?D:0,D,D),S.setRenderTarget(l),b&&S.render(w,h),S.render(e,h)}w.geometry.dispose(),w.material.dispose(),S.toneMapping=v,S.autoClear=_,e.background=y}_textureToCubeUV(e,n){const r=this._renderer,l=e.mapping===Xs||e.mapping===qs;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wm());const d=l?this._cubemapMaterial:this._equirectMaterial,u=new ii(this._lodPlanes[0],d),h=d.uniforms;h.envMap.value=e;const m=this._cubeSize;El(n,0,0,3*m,2*m),r.setRenderTarget(n),r.render(u,Yd)}_applyPMREM(e){const n=this._renderer,r=n.autoClear;n.autoClear=!1;const l=this._lodPlanes.length;for(let d=1;d<l;d++){const u=Math.sqrt(this._sigmas[d]*this._sigmas[d]-this._sigmas[d-1]*this._sigmas[d-1]),h=Em[(l-d-1)%Em.length];this._blur(e,d-1,d,u,h)}n.autoClear=r}_blur(e,n,r,l,d){const u=this._pingPongRenderTarget;this._halfBlur(e,u,n,r,l,"latitudinal",d),this._halfBlur(u,e,r,r,l,"longitudinal",d)}_halfBlur(e,n,r,l,d,u,h){const m=this._renderer,g=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const S=3,_=new ii(this._lodPlanes[l],g),v=g.uniforms,E=this._sizeLods[r]-1,w=isFinite(d)?Math.PI/(2*E):2*Math.PI/(2*Zr-1),b=d/w,y=isFinite(d)?1+Math.floor(S*b):Zr;y>Zr&&console.warn(`sigmaRadians, ${d}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Zr}`);const p=[];let F=0;for(let j=0;j<Zr;++j){const G=j/b,P=Math.exp(-G*G/2);p.push(P),j===0?F+=P:j<y&&(F+=2*P)}for(let j=0;j<p.length;j++)p[j]=p[j]/F;v.envMap.value=e.texture,v.samples.value=y,v.weights.value=p,v.latitudinal.value=u==="latitudinal",h&&(v.poleAxis.value=h);const{_lodMax:D}=this;v.dTheta.value=w,v.mipInt.value=D-r;const N=this._sizeLods[l],Q=3*N*(l>D-Bs?l-D+Bs:0),O=4*(this._cubeSize-N);El(n,Q,O,3*N,2*N),m.setRenderTarget(n),m.render(_,Yd)}}function iS(s){const e=[],n=[],r=[];let l=s;const d=s-Bs+1+ym.length;for(let u=0;u<d;u++){const h=Math.pow(2,l);n.push(h);let m=1/h;u>s-Bs?m=ym[u-s+Bs-1]:u===0&&(m=0),r.push(m);const g=1/(h-2),S=-g,_=1+g,v=[S,S,_,S,_,_,S,S,_,_,S,_],E=6,w=6,b=3,y=2,p=1,F=new Float32Array(b*w*E),D=new Float32Array(y*w*E),N=new Float32Array(p*w*E);for(let O=0;O<E;O++){const j=O%3*2/3-1,G=O>2?0:-1,P=[j,G,0,j+2/3,G,0,j+2/3,G+1,0,j,G,0,j+2/3,G+1,0,j,G+1,0];F.set(P,b*w*O),D.set(v,y*w*O);const C=[O,O,O,O,O,O];N.set(C,p*w*O)}const Q=new ri;Q.setAttribute("position",new Ri(F,b)),Q.setAttribute("uv",new Ri(D,y)),Q.setAttribute("faceIndex",new Ri(N,p)),e.push(Q),l>Bs&&l--}return{lodPlanes:e,sizeLods:n,sigmas:r}}function bm(s,e,n){const r=new ts(s,e,n);return r.texture.mapping=jl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function El(s,e,n,r,l){s.viewport.set(e,n,r,l),s.scissor.set(e,n,r,l)}function rS(s,e,n){const r=new Float32Array(Zr),l=new ne(0,1,0);return new Cr({name:"SphericalGaussianBlur",defines:{n:Zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:cf(),fragmentShader:`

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
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function wm(){return new Cr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cf(),fragmentShader:`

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
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function Tm(){return new Cr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function cf(){return`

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
	`}function sS(s){let e=new WeakMap,n=null;function r(h){if(h&&h.isTexture){const m=h.mapping,g=m===mu||m===xu,S=m===Xs||m===qs;if(g||S){let _=e.get(h);const v=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==v)return n===null&&(n=new Mm(s)),_=g?n.fromEquirectangular(h,_):n.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),_.texture;if(_!==void 0)return _.texture;{const E=h.image;return g&&E&&E.height>0||S&&E&&l(E)?(n===null&&(n=new Mm(s)),_=g?n.fromEquirectangular(h):n.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),h.addEventListener("dispose",d),_.texture):null}}}return h}function l(h){let m=0;const g=6;for(let S=0;S<g;S++)h[S]!==void 0&&m++;return m===g}function d(h){const m=h.target;m.removeEventListener("dispose",d);const g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function u(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:u}}function aS(s){const e={};function n(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=s.getExtension(r)}return e[r]=l,l}return{has:function(r){return n(r)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(r){const l=n(r);return l===null&&Ba("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function oS(s,e,n,r){const l={},d=new WeakMap;function u(_){const v=_.target;v.index!==null&&e.remove(v.index);for(const w in v.attributes)e.remove(v.attributes[w]);for(const w in v.morphAttributes){const b=v.morphAttributes[w];for(let y=0,p=b.length;y<p;y++)e.remove(b[y])}v.removeEventListener("dispose",u),delete l[v.id];const E=d.get(v);E&&(e.remove(E),d.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function h(_,v){return l[v.id]===!0||(v.addEventListener("dispose",u),l[v.id]=!0,n.memory.geometries++),v}function m(_){const v=_.attributes;for(const w in v)e.update(v[w],s.ARRAY_BUFFER);const E=_.morphAttributes;for(const w in E){const b=E[w];for(let y=0,p=b.length;y<p;y++)e.update(b[y],s.ARRAY_BUFFER)}}function g(_){const v=[],E=_.index,w=_.attributes.position;let b=0;if(E!==null){const F=E.array;b=E.version;for(let D=0,N=F.length;D<N;D+=3){const Q=F[D+0],O=F[D+1],j=F[D+2];v.push(Q,O,O,j,j,Q)}}else if(w!==void 0){const F=w.array;b=w.version;for(let D=0,N=F.length/3-1;D<N;D+=3){const Q=D+0,O=D+1,j=D+2;v.push(Q,O,O,j,j,Q)}}else return;const y=new(Lx(v)?kx:Ux)(v,1);y.version=b;const p=d.get(_);p&&e.remove(p),d.set(_,y)}function S(_){const v=d.get(_);if(v){const E=_.index;E!==null&&v.version<E.version&&g(_)}else g(_);return d.get(_)}return{get:h,update:m,getWireframeAttribute:S}}function lS(s,e,n){let r;function l(v){r=v}let d,u;function h(v){d=v.type,u=v.bytesPerElement}function m(v,E){s.drawElements(r,E,d,v*u),n.update(E,r,1)}function g(v,E,w){w!==0&&(s.drawElementsInstanced(r,E,d,v*u,w),n.update(E,r,w))}function S(v,E,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,E,0,d,v,0,w);let y=0;for(let p=0;p<w;p++)y+=E[p];n.update(y,r,1)}function _(v,E,w,b){if(w===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let p=0;p<v.length;p++)g(v[p]/u,E[p],b[p]);else{y.multiDrawElementsInstancedWEBGL(r,E,0,d,v,0,b,0,w);let p=0;for(let F=0;F<w;F++)p+=E[F]*b[F];n.update(p,r,1)}}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=g,this.renderMultiDraw=S,this.renderMultiDrawInstances=_}function cS(s){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(d,u,h){switch(n.calls++,u){case s.TRIANGLES:n.triangles+=h*(d/3);break;case s.LINES:n.lines+=h*(d/2);break;case s.LINE_STRIP:n.lines+=h*(d-1);break;case s.LINE_LOOP:n.lines+=h*d;break;case s.POINTS:n.points+=h*d;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function l(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:l,update:r}}function dS(s,e,n){const r=new WeakMap,l=new qt;function d(u,h,m){const g=u.morphTargetInfluences,S=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=S!==void 0?S.length:0;let v=r.get(h);if(v===void 0||v.count!==_){let C=function(){G.dispose(),r.delete(h),h.removeEventListener("dispose",C)};var E=C;v!==void 0&&v.texture.dispose();const w=h.morphAttributes.position!==void 0,b=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,p=h.morphAttributes.position||[],F=h.morphAttributes.normal||[],D=h.morphAttributes.color||[];let N=0;w===!0&&(N=1),b===!0&&(N=2),y===!0&&(N=3);let Q=h.attributes.position.count*N,O=1;Q>e.maxTextureSize&&(O=Math.ceil(Q/e.maxTextureSize),Q=e.maxTextureSize);const j=new Float32Array(Q*O*4*_),G=new Fx(j,Q,O,_);G.type=qi,G.needsUpdate=!0;const P=N*4;for(let V=0;V<_;V++){const se=p[V],B=F[V],fe=D[V],pe=Q*O*4*V;for(let H=0;H<se.count;H++){const le=H*P;w===!0&&(l.fromBufferAttribute(se,H),j[pe+le+0]=l.x,j[pe+le+1]=l.y,j[pe+le+2]=l.z,j[pe+le+3]=0),b===!0&&(l.fromBufferAttribute(B,H),j[pe+le+4]=l.x,j[pe+le+5]=l.y,j[pe+le+6]=l.z,j[pe+le+7]=0),y===!0&&(l.fromBufferAttribute(fe,H),j[pe+le+8]=l.x,j[pe+le+9]=l.y,j[pe+le+10]=l.z,j[pe+le+11]=fe.itemSize===4?l.w:1)}}v={count:_,texture:G,size:new Rt(Q,O)},r.set(h,v),h.addEventListener("dispose",C)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)m.getUniforms().setValue(s,"morphTexture",u.morphTexture,n);else{let w=0;for(let y=0;y<g.length;y++)w+=g[y];const b=h.morphTargetsRelative?1:1-w;m.getUniforms().setValue(s,"morphTargetBaseInfluence",b),m.getUniforms().setValue(s,"morphTargetInfluences",g)}m.getUniforms().setValue(s,"morphTargetsTexture",v.texture,n),m.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:d}}function uS(s,e,n,r){let l=new WeakMap;function d(m){const g=r.render.frame,S=m.geometry,_=e.get(m,S);if(l.get(_)!==g&&(e.update(_),l.set(_,g)),m.isInstancedMesh&&(m.hasEventListener("dispose",h)===!1&&m.addEventListener("dispose",h),l.get(m)!==g&&(n.update(m.instanceMatrix,s.ARRAY_BUFFER),m.instanceColor!==null&&n.update(m.instanceColor,s.ARRAY_BUFFER),l.set(m,g))),m.isSkinnedMesh){const v=m.skeleton;l.get(v)!==g&&(v.update(),l.set(v,g))}return _}function u(){l=new WeakMap}function h(m){const g=m.target;g.removeEventListener("dispose",h),n.remove(g.instanceMatrix),g.instanceColor!==null&&n.remove(g.instanceColor)}return{update:d,dispose:u}}class Hx extends jn{constructor(e,n,r,l,d,u,h,m,g,S=Vs){if(S!==Vs&&S!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&S===Vs&&(r=es),r===void 0&&S===Ys&&(r=$s),super(null,l,d,u,h,m,S,r,g),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=h!==void 0?h:vi,this.minFilter=m!==void 0?m:vi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const Gx=new jn,Am=new Hx(1,1),Wx=new Fx,Xx=new Zv,qx=new Bx,Nm=[],Cm=[],Rm=new Float32Array(16),Pm=new Float32Array(9),Lm=new Float32Array(4);function ea(s,e,n){const r=s[0];if(r<=0||r>0)return s;const l=e*n;let d=Nm[l];if(d===void 0&&(d=new Float32Array(l),Nm[l]=d),e!==0){r.toArray(d,0);for(let u=1,h=0;u!==e;++u)h+=n,s[u].toArray(d,h)}return d}function sn(s,e){if(s.length!==e.length)return!1;for(let n=0,r=s.length;n<r;n++)if(s[n]!==e[n])return!1;return!0}function an(s,e){for(let n=0,r=e.length;n<r;n++)s[n]=e[n]}function Vl(s,e){let n=Cm[e];n===void 0&&(n=new Int32Array(e),Cm[e]=n);for(let r=0;r!==e;++r)n[r]=s.allocateTextureUnit();return n}function fS(s,e){const n=this.cache;n[0]!==e&&(s.uniform1f(this.addr,e),n[0]=e)}function hS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(sn(n,e))return;s.uniform2fv(this.addr,e),an(n,e)}}function pS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(sn(n,e))return;s.uniform3fv(this.addr,e),an(n,e)}}function mS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(sn(n,e))return;s.uniform4fv(this.addr,e),an(n,e)}}function xS(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(sn(n,e))return;s.uniformMatrix2fv(this.addr,!1,e),an(n,e)}else{if(sn(n,r))return;Lm.set(r),s.uniformMatrix2fv(this.addr,!1,Lm),an(n,r)}}function gS(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(sn(n,e))return;s.uniformMatrix3fv(this.addr,!1,e),an(n,e)}else{if(sn(n,r))return;Pm.set(r),s.uniformMatrix3fv(this.addr,!1,Pm),an(n,r)}}function vS(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(sn(n,e))return;s.uniformMatrix4fv(this.addr,!1,e),an(n,e)}else{if(sn(n,r))return;Rm.set(r),s.uniformMatrix4fv(this.addr,!1,Rm),an(n,r)}}function _S(s,e){const n=this.cache;n[0]!==e&&(s.uniform1i(this.addr,e),n[0]=e)}function yS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(sn(n,e))return;s.uniform2iv(this.addr,e),an(n,e)}}function SS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(sn(n,e))return;s.uniform3iv(this.addr,e),an(n,e)}}function ES(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(sn(n,e))return;s.uniform4iv(this.addr,e),an(n,e)}}function MS(s,e){const n=this.cache;n[0]!==e&&(s.uniform1ui(this.addr,e),n[0]=e)}function bS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(sn(n,e))return;s.uniform2uiv(this.addr,e),an(n,e)}}function wS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(sn(n,e))return;s.uniform3uiv(this.addr,e),an(n,e)}}function TS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(sn(n,e))return;s.uniform4uiv(this.addr,e),an(n,e)}}function AS(s,e,n){const r=this.cache,l=n.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let d;this.type===s.SAMPLER_2D_SHADOW?(Am.compareFunction=Px,d=Am):d=Gx,n.setTexture2D(e||d,l)}function NS(s,e,n){const r=this.cache,l=n.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),n.setTexture3D(e||Xx,l)}function CS(s,e,n){const r=this.cache,l=n.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),n.setTextureCube(e||qx,l)}function RS(s,e,n){const r=this.cache,l=n.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),n.setTexture2DArray(e||Wx,l)}function PS(s){switch(s){case 5126:return fS;case 35664:return hS;case 35665:return pS;case 35666:return mS;case 35674:return xS;case 35675:return gS;case 35676:return vS;case 5124:case 35670:return _S;case 35667:case 35671:return yS;case 35668:case 35672:return SS;case 35669:case 35673:return ES;case 5125:return MS;case 36294:return bS;case 36295:return wS;case 36296:return TS;case 35678:case 36198:case 36298:case 36306:case 35682:return AS;case 35679:case 36299:case 36307:return NS;case 35680:case 36300:case 36308:case 36293:return CS;case 36289:case 36303:case 36311:case 36292:return RS}}function LS(s,e){s.uniform1fv(this.addr,e)}function DS(s,e){const n=ea(e,this.size,2);s.uniform2fv(this.addr,n)}function FS(s,e){const n=ea(e,this.size,3);s.uniform3fv(this.addr,n)}function IS(s,e){const n=ea(e,this.size,4);s.uniform4fv(this.addr,n)}function US(s,e){const n=ea(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function kS(s,e){const n=ea(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function jS(s,e){const n=ea(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function OS(s,e){s.uniform1iv(this.addr,e)}function BS(s,e){s.uniform2iv(this.addr,e)}function zS(s,e){s.uniform3iv(this.addr,e)}function VS(s,e){s.uniform4iv(this.addr,e)}function HS(s,e){s.uniform1uiv(this.addr,e)}function GS(s,e){s.uniform2uiv(this.addr,e)}function WS(s,e){s.uniform3uiv(this.addr,e)}function XS(s,e){s.uniform4uiv(this.addr,e)}function qS(s,e,n){const r=this.cache,l=e.length,d=Vl(n,l);sn(r,d)||(s.uniform1iv(this.addr,d),an(r,d));for(let u=0;u!==l;++u)n.setTexture2D(e[u]||Gx,d[u])}function $S(s,e,n){const r=this.cache,l=e.length,d=Vl(n,l);sn(r,d)||(s.uniform1iv(this.addr,d),an(r,d));for(let u=0;u!==l;++u)n.setTexture3D(e[u]||Xx,d[u])}function YS(s,e,n){const r=this.cache,l=e.length,d=Vl(n,l);sn(r,d)||(s.uniform1iv(this.addr,d),an(r,d));for(let u=0;u!==l;++u)n.setTextureCube(e[u]||qx,d[u])}function KS(s,e,n){const r=this.cache,l=e.length,d=Vl(n,l);sn(r,d)||(s.uniform1iv(this.addr,d),an(r,d));for(let u=0;u!==l;++u)n.setTexture2DArray(e[u]||Wx,d[u])}function ZS(s){switch(s){case 5126:return LS;case 35664:return DS;case 35665:return FS;case 35666:return IS;case 35674:return US;case 35675:return kS;case 35676:return jS;case 5124:case 35670:return OS;case 35667:case 35671:return BS;case 35668:case 35672:return zS;case 35669:case 35673:return VS;case 5125:return HS;case 36294:return GS;case 36295:return WS;case 36296:return XS;case 35678:case 36198:case 36298:case 36306:case 35682:return qS;case 35679:case 36299:case 36307:return $S;case 35680:case 36300:case 36308:case 36293:return YS;case 36289:case 36303:case 36311:case 36292:return KS}}class QS{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.setValue=PS(n.type)}}class JS{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=ZS(n.type)}}class eE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,r){const l=this.seq;for(let d=0,u=l.length;d!==u;++d){const h=l[d];h.setValue(e,n[h.id],r)}}}const eu=/(\w+)(\])?(\[|\.)?/g;function Dm(s,e){s.seq.push(e),s.map[e.id]=e}function tE(s,e,n){const r=s.name,l=r.length;for(eu.lastIndex=0;;){const d=eu.exec(r),u=eu.lastIndex;let h=d[1];const m=d[2]==="]",g=d[3];if(m&&(h=h|0),g===void 0||g==="["&&u+2===l){Dm(n,g===void 0?new QS(h,s,e):new JS(h,s,e));break}else{let _=n.map[h];_===void 0&&(_=new eE(h),Dm(n,_)),n=_}}}class Ll{constructor(e,n){this.seq=[],this.map={};const r=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const d=e.getActiveUniform(n,l),u=e.getUniformLocation(n,d.name);tE(d,u,this)}}setValue(e,n,r,l){const d=this.map[n];d!==void 0&&d.setValue(e,r,l)}setOptional(e,n,r){const l=n[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,n,r,l){for(let d=0,u=n.length;d!==u;++d){const h=n[d],m=r[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,l)}}static seqWithValue(e,n){const r=[];for(let l=0,d=e.length;l!==d;++l){const u=e[l];u.id in n&&r.push(u)}return r}}function Fm(s,e,n){const r=s.createShader(e);return s.shaderSource(r,n),s.compileShader(r),r}const nE=37297;let iE=0;function rE(s,e){const n=s.split(`
`),r=[],l=Math.max(e-6,0),d=Math.min(e+6,n.length);for(let u=l;u<d;u++){const h=u+1;r.push(`${h===e?">":" "} ${h}: ${n[u]}`)}return r.join(`
`)}const Im=new pt;function sE(s){Tt._getMatrix(Im,Tt.workingColorSpace,s);const e=`mat3( ${Im.elements.map(n=>n.toFixed(4))} )`;switch(Tt.getTransfer(s)){case Ol:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Um(s,e,n){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=s.getShaderInfoLog(e).trim();if(r&&l==="")return"";const d=/ERROR: 0:(\d+)/.exec(l);if(d){const u=parseInt(d[1]);return n.toUpperCase()+`

`+l+`

`+rE(s.getShaderSource(e),u)}else return l}function aE(s,e){const n=sE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function oE(s,e){let n;switch(e){case bv:n="Linear";break;case wv:n="Reinhard";break;case Tv:n="Cineon";break;case Av:n="ACESFilmic";break;case Cv:n="AgX";break;case Rv:n="Neutral";break;case Nv:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Ml=new ne;function lE(){Tt.getLuminanceCoefficients(Ml);const s=Ml.x.toFixed(4),e=Ml.y.toFixed(4),n=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function dE(s){const e=[];for(const n in s){const r=s[n];r!==!1&&e.push("#define "+n+" "+r)}return e.join(`
`)}function uE(s,e){const n={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const d=s.getActiveAttrib(e,l),u=d.name;let h=1;d.type===s.FLOAT_MAT2&&(h=2),d.type===s.FLOAT_MAT3&&(h=3),d.type===s.FLOAT_MAT4&&(h=4),n[u]={type:d.type,location:s.getAttribLocation(e,u),locationSize:h}}return n}function za(s){return s!==""}function km(s,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const fE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xu(s){return s.replace(fE,pE)}const hE=new Map;function pE(s,e){let n=mt[e];if(n===void 0){const r=hE.get(e);if(r!==void 0)n=mt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Xu(n)}const mE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Om(s){return s.replace(mE,xE)}function xE(s,e,n,r){let l="";for(let d=parseInt(e);d<parseInt(n);d++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+d+" ]").replace(/UNROLLED_LOOP_INDEX/g,d);return l}function Bm(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function gE(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===gx?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===iv?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Xi&&(e="SHADOWMAP_TYPE_VSM"),e}function vE(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Xs:case qs:e="ENVMAP_TYPE_CUBE";break;case jl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _E(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case qs:e="ENVMAP_MODE_REFRACTION";break}return e}function yE(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case vx:e="ENVMAP_BLENDING_MULTIPLY";break;case Ev:e="ENVMAP_BLENDING_MIX";break;case Mv:e="ENVMAP_BLENDING_ADD";break}return e}function SE(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:r,maxMip:n}}function EE(s,e,n,r){const l=s.getContext(),d=n.defines;let u=n.vertexShader,h=n.fragmentShader;const m=gE(n),g=vE(n),S=_E(n),_=yE(n),v=SE(n),E=cE(n),w=dE(d),b=l.createProgram();let y,p,F=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w].filter(za).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w].filter(za).join(`
`),p.length>0&&(p+=`
`)):(y=[Bm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+S:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+m:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),p=[Bm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.envMap?"#define "+S:"",n.envMap?"#define "+_:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+m:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ar?"#define TONE_MAPPING":"",n.toneMapping!==Ar?mt.tonemapping_pars_fragment:"",n.toneMapping!==Ar?oE("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,aE("linearToOutputTexel",n.outputColorSpace),lE(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(za).join(`
`)),u=Xu(u),u=km(u,n),u=jm(u,n),h=Xu(h),h=km(h,n),h=jm(h,n),u=Om(u),h=Om(h),n.isRawShaderMaterial!==!0&&(F=`#version 300 es
`,y=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",n.glslVersion===Jp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Jp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const D=F+y+u,N=F+p+h,Q=Fm(l,l.VERTEX_SHADER,D),O=Fm(l,l.FRAGMENT_SHADER,N);l.attachShader(b,Q),l.attachShader(b,O),n.index0AttributeName!==void 0?l.bindAttribLocation(b,0,n.index0AttributeName):n.morphTargets===!0&&l.bindAttribLocation(b,0,"position"),l.linkProgram(b);function j(V){if(s.debug.checkShaderErrors){const se=l.getProgramInfoLog(b).trim(),B=l.getShaderInfoLog(Q).trim(),fe=l.getShaderInfoLog(O).trim();let pe=!0,H=!0;if(l.getProgramParameter(b,l.LINK_STATUS)===!1)if(pe=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(l,b,Q,O);else{const le=Um(l,Q,"vertex"),I=Um(l,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(b,l.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+se+`
`+le+`
`+I)}else se!==""?console.warn("THREE.WebGLProgram: Program Info Log:",se):(B===""||fe==="")&&(H=!1);H&&(V.diagnostics={runnable:pe,programLog:se,vertexShader:{log:B,prefix:y},fragmentShader:{log:fe,prefix:p}})}l.deleteShader(Q),l.deleteShader(O),G=new Ll(l,b),P=uE(l,b)}let G;this.getUniforms=function(){return G===void 0&&j(this),G};let P;this.getAttributes=function(){return P===void 0&&j(this),P};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(b,nE)),C},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(b),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=iE++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=Q,this.fragmentShader=O,this}let ME=0;class bE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(n),d=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(l)===!1&&(u.add(l),l.usedTimes++),u.has(d)===!1&&(u.add(d),d.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const r of n)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let r=n.get(e);return r===void 0&&(r=new Set,n.set(e,r)),r}_getShaderStage(e){const n=this.shaderCache;let r=n.get(e);return r===void 0&&(r=new wE(e),n.set(e,r)),r}}class wE{constructor(e){this.id=ME++,this.code=e,this.usedTimes=0}}function TE(s,e,n,r,l,d,u){const h=new af,m=new bE,g=new Set,S=[],_=l.logarithmicDepthBuffer,v=l.vertexTextures;let E=l.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(P){return g.add(P),P===0?"uv":`uv${P}`}function y(P,C,V,se,B){const fe=se.fog,pe=B.geometry,H=P.isMeshStandardMaterial?se.environment:null,le=(P.isMeshStandardMaterial?n:e).get(P.envMap||H),I=le&&le.mapping===jl?le.image.height:null,ue=w[P.type];P.precision!==null&&(E=l.getMaxPrecision(P.precision),E!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",E,"instead."));const ie=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,k=ie!==void 0?ie.length:0;let te=0;pe.morphAttributes.position!==void 0&&(te=1),pe.morphAttributes.normal!==void 0&&(te=2),pe.morphAttributes.color!==void 0&&(te=3);let Le,Z,he,Me;if(ue){const nt=Ai[ue];Le=nt.vertexShader,Z=nt.fragmentShader}else Le=P.vertexShader,Z=P.fragmentShader,m.update(P),he=m.getVertexShaderID(P),Me=m.getFragmentShaderID(P);const _e=s.getRenderTarget(),Re=s.state.buffers.depth.getReversed(),Fe=B.isInstancedMesh===!0,Ze=B.isBatchedMesh===!0,Mt=!!P.map,dt=!!P.matcap,Pt=!!le,q=!!P.aoMap,Yt=!!P.lightMap,ut=!!P.bumpMap,ot=!!P.normalMap,Ye=!!P.displacementMap,_t=!!P.emissiveMap,We=!!P.metalnessMap,L=!!P.roughnessMap,T=P.anisotropy>0,R=P.clearcoat>0,ce=P.dispersion>0,xe=P.iridescence>0,me=P.sheen>0,ze=P.transmission>0,Pe=T&&!!P.anisotropyMap,ke=R&&!!P.clearcoatMap,lt=R&&!!P.clearcoatNormalMap,be=R&&!!P.clearcoatRoughnessMap,Ue=xe&&!!P.iridescenceMap,Qe=xe&&!!P.iridescenceThicknessMap,tt=me&&!!P.sheenColorMap,Oe=me&&!!P.sheenRoughnessMap,ht=!!P.specularMap,it=!!P.specularColorMap,bt=!!P.specularIntensityMap,X=ze&&!!P.transmissionMap,De=ze&&!!P.thicknessMap,de=!!P.gradientMap,$=!!P.alphaMap,ge=P.alphaTest>0,ve=!!P.alphaHash,Ce=!!P.extensions;let ct=Ar;P.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(ct=s.toneMapping);const St={shaderID:ue,shaderType:P.type,shaderName:P.name,vertexShader:Le,fragmentShader:Z,defines:P.defines,customVertexShaderID:he,customFragmentShaderID:Me,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:E,batching:Ze,batchingColor:Ze&&B._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&B.instanceColor!==null,instancingMorph:Fe&&B.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:_e===null?s.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Zs,alphaToCoverage:!!P.alphaToCoverage,map:Mt,matcap:dt,envMap:Pt,envMapMode:Pt&&le.mapping,envMapCubeUVHeight:I,aoMap:q,lightMap:Yt,bumpMap:ut,normalMap:ot,displacementMap:v&&Ye,emissiveMap:_t,normalMapObjectSpace:ot&&P.normalMapType===Fv,normalMapTangentSpace:ot&&P.normalMapType===Rx,metalnessMap:We,roughnessMap:L,anisotropy:T,anisotropyMap:Pe,clearcoat:R,clearcoatMap:ke,clearcoatNormalMap:lt,clearcoatRoughnessMap:be,dispersion:ce,iridescence:xe,iridescenceMap:Ue,iridescenceThicknessMap:Qe,sheen:me,sheenColorMap:tt,sheenRoughnessMap:Oe,specularMap:ht,specularColorMap:it,specularIntensityMap:bt,transmission:ze,transmissionMap:X,thicknessMap:De,gradientMap:de,opaque:P.transparent===!1&&P.blending===zs&&P.alphaToCoverage===!1,alphaMap:$,alphaTest:ge,alphaHash:ve,combine:P.combine,mapUv:Mt&&b(P.map.channel),aoMapUv:q&&b(P.aoMap.channel),lightMapUv:Yt&&b(P.lightMap.channel),bumpMapUv:ut&&b(P.bumpMap.channel),normalMapUv:ot&&b(P.normalMap.channel),displacementMapUv:Ye&&b(P.displacementMap.channel),emissiveMapUv:_t&&b(P.emissiveMap.channel),metalnessMapUv:We&&b(P.metalnessMap.channel),roughnessMapUv:L&&b(P.roughnessMap.channel),anisotropyMapUv:Pe&&b(P.anisotropyMap.channel),clearcoatMapUv:ke&&b(P.clearcoatMap.channel),clearcoatNormalMapUv:lt&&b(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&b(P.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&b(P.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&b(P.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&b(P.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&b(P.sheenRoughnessMap.channel),specularMapUv:ht&&b(P.specularMap.channel),specularColorMapUv:it&&b(P.specularColorMap.channel),specularIntensityMapUv:bt&&b(P.specularIntensityMap.channel),transmissionMapUv:X&&b(P.transmissionMap.channel),thicknessMapUv:De&&b(P.thicknessMap.channel),alphaMapUv:$&&b(P.alphaMap.channel),vertexTangents:!!pe.attributes.tangent&&(ot||T),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!pe.attributes.uv&&(Mt||$),fog:!!fe,useFog:P.fog===!0,fogExp2:!!fe&&fe.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:Re,skinning:B.isSkinnedMesh===!0,morphTargets:pe.morphAttributes.position!==void 0,morphNormals:pe.morphAttributes.normal!==void 0,morphColors:pe.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:te,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:P.dithering,shadowMapEnabled:s.shadowMap.enabled&&V.length>0,shadowMapType:s.shadowMap.type,toneMapping:ct,decodeVideoTexture:Mt&&P.map.isVideoTexture===!0&&Tt.getTransfer(P.map.colorSpace)===kt,decodeVideoTextureEmissive:_t&&P.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(P.emissiveMap.colorSpace)===kt,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===Ni,flipSided:P.side===kn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:Ce&&P.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&P.extensions.multiDraw===!0||Ze)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return St.vertexUv1s=g.has(1),St.vertexUv2s=g.has(2),St.vertexUv3s=g.has(3),g.clear(),St}function p(P){const C=[];if(P.shaderID?C.push(P.shaderID):(C.push(P.customVertexShaderID),C.push(P.customFragmentShaderID)),P.defines!==void 0)for(const V in P.defines)C.push(V),C.push(P.defines[V]);return P.isRawShaderMaterial===!1&&(F(C,P),D(C,P),C.push(s.outputColorSpace)),C.push(P.customProgramCacheKey),C.join()}function F(P,C){P.push(C.precision),P.push(C.outputColorSpace),P.push(C.envMapMode),P.push(C.envMapCubeUVHeight),P.push(C.mapUv),P.push(C.alphaMapUv),P.push(C.lightMapUv),P.push(C.aoMapUv),P.push(C.bumpMapUv),P.push(C.normalMapUv),P.push(C.displacementMapUv),P.push(C.emissiveMapUv),P.push(C.metalnessMapUv),P.push(C.roughnessMapUv),P.push(C.anisotropyMapUv),P.push(C.clearcoatMapUv),P.push(C.clearcoatNormalMapUv),P.push(C.clearcoatRoughnessMapUv),P.push(C.iridescenceMapUv),P.push(C.iridescenceThicknessMapUv),P.push(C.sheenColorMapUv),P.push(C.sheenRoughnessMapUv),P.push(C.specularMapUv),P.push(C.specularColorMapUv),P.push(C.specularIntensityMapUv),P.push(C.transmissionMapUv),P.push(C.thicknessMapUv),P.push(C.combine),P.push(C.fogExp2),P.push(C.sizeAttenuation),P.push(C.morphTargetsCount),P.push(C.morphAttributeCount),P.push(C.numDirLights),P.push(C.numPointLights),P.push(C.numSpotLights),P.push(C.numSpotLightMaps),P.push(C.numHemiLights),P.push(C.numRectAreaLights),P.push(C.numDirLightShadows),P.push(C.numPointLightShadows),P.push(C.numSpotLightShadows),P.push(C.numSpotLightShadowsWithMaps),P.push(C.numLightProbes),P.push(C.shadowMapType),P.push(C.toneMapping),P.push(C.numClippingPlanes),P.push(C.numClipIntersection),P.push(C.depthPacking)}function D(P,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),P.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reverseDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),P.push(h.mask)}function N(P){const C=w[P.type];let V;if(C){const se=Ai[C];V=c_.clone(se.uniforms)}else V=P.uniforms;return V}function Q(P,C){let V;for(let se=0,B=S.length;se<B;se++){const fe=S[se];if(fe.cacheKey===C){V=fe,++V.usedTimes;break}}return V===void 0&&(V=new EE(s,C,P,d),S.push(V)),V}function O(P){if(--P.usedTimes===0){const C=S.indexOf(P);S[C]=S[S.length-1],S.pop(),P.destroy()}}function j(P){m.remove(P)}function G(){m.dispose()}return{getParameters:y,getProgramCacheKey:p,getUniforms:N,acquireProgram:Q,releaseProgram:O,releaseShaderCache:j,programs:S,dispose:G}}function AE(){let s=new WeakMap;function e(u){return s.has(u)}function n(u){let h=s.get(u);return h===void 0&&(h={},s.set(u,h)),h}function r(u){s.delete(u)}function l(u,h,m){s.get(u)[h]=m}function d(){s=new WeakMap}return{has:e,get:n,remove:r,update:l,dispose:d}}function NE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function zm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Vm(){const s=[];let e=0;const n=[],r=[],l=[];function d(){e=0,n.length=0,r.length=0,l.length=0}function u(_,v,E,w,b,y){let p=s[e];return p===void 0?(p={id:_.id,object:_,geometry:v,material:E,groupOrder:w,renderOrder:_.renderOrder,z:b,group:y},s[e]=p):(p.id=_.id,p.object=_,p.geometry=v,p.material=E,p.groupOrder=w,p.renderOrder=_.renderOrder,p.z=b,p.group=y),e++,p}function h(_,v,E,w,b,y){const p=u(_,v,E,w,b,y);E.transmission>0?r.push(p):E.transparent===!0?l.push(p):n.push(p)}function m(_,v,E,w,b,y){const p=u(_,v,E,w,b,y);E.transmission>0?r.unshift(p):E.transparent===!0?l.unshift(p):n.unshift(p)}function g(_,v){n.length>1&&n.sort(_||NE),r.length>1&&r.sort(v||zm),l.length>1&&l.sort(v||zm)}function S(){for(let _=e,v=s.length;_<v;_++){const E=s[_];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:n,transmissive:r,transparent:l,init:d,push:h,unshift:m,finish:S,sort:g}}function CE(){let s=new WeakMap;function e(r,l){const d=s.get(r);let u;return d===void 0?(u=new Vm,s.set(r,[u])):l>=d.length?(u=new Vm,d.push(u)):u=d[l],u}function n(){s=new WeakMap}return{get:e,dispose:n}}function RE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new ne,color:new gt};break;case"SpotLight":n={position:new ne,direction:new ne,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new ne,color:new gt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new ne,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":n={color:new gt,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return s[e.id]=n,n}}}function PE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=n,n}}}let LE=0;function DE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function FE(s){const e=new RE,n=PE(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new ne);const l=new ne,d=new Ht,u=new Ht;function h(g){let S=0,_=0,v=0;for(let P=0;P<9;P++)r.probe[P].set(0,0,0);let E=0,w=0,b=0,y=0,p=0,F=0,D=0,N=0,Q=0,O=0,j=0;g.sort(DE);for(let P=0,C=g.length;P<C;P++){const V=g[P],se=V.color,B=V.intensity,fe=V.distance,pe=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)S+=se.r*B,_+=se.g*B,v+=se.b*B;else if(V.isLightProbe){for(let H=0;H<9;H++)r.probe[H].addScaledVector(V.sh.coefficients[H],B);j++}else if(V.isDirectionalLight){const H=e.get(V);if(H.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const le=V.shadow,I=n.get(V);I.shadowIntensity=le.intensity,I.shadowBias=le.bias,I.shadowNormalBias=le.normalBias,I.shadowRadius=le.radius,I.shadowMapSize=le.mapSize,r.directionalShadow[E]=I,r.directionalShadowMap[E]=pe,r.directionalShadowMatrix[E]=V.shadow.matrix,F++}r.directional[E]=H,E++}else if(V.isSpotLight){const H=e.get(V);H.position.setFromMatrixPosition(V.matrixWorld),H.color.copy(se).multiplyScalar(B),H.distance=fe,H.coneCos=Math.cos(V.angle),H.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),H.decay=V.decay,r.spot[b]=H;const le=V.shadow;if(V.map&&(r.spotLightMap[Q]=V.map,Q++,le.updateMatrices(V),V.castShadow&&O++),r.spotLightMatrix[b]=le.matrix,V.castShadow){const I=n.get(V);I.shadowIntensity=le.intensity,I.shadowBias=le.bias,I.shadowNormalBias=le.normalBias,I.shadowRadius=le.radius,I.shadowMapSize=le.mapSize,r.spotShadow[b]=I,r.spotShadowMap[b]=pe,N++}b++}else if(V.isRectAreaLight){const H=e.get(V);H.color.copy(se).multiplyScalar(B),H.halfWidth.set(V.width*.5,0,0),H.halfHeight.set(0,V.height*.5,0),r.rectArea[y]=H,y++}else if(V.isPointLight){const H=e.get(V);if(H.color.copy(V.color).multiplyScalar(V.intensity),H.distance=V.distance,H.decay=V.decay,V.castShadow){const le=V.shadow,I=n.get(V);I.shadowIntensity=le.intensity,I.shadowBias=le.bias,I.shadowNormalBias=le.normalBias,I.shadowRadius=le.radius,I.shadowMapSize=le.mapSize,I.shadowCameraNear=le.camera.near,I.shadowCameraFar=le.camera.far,r.pointShadow[w]=I,r.pointShadowMap[w]=pe,r.pointShadowMatrix[w]=V.shadow.matrix,D++}r.point[w]=H,w++}else if(V.isHemisphereLight){const H=e.get(V);H.skyColor.copy(V.color).multiplyScalar(B),H.groundColor.copy(V.groundColor).multiplyScalar(B),r.hemi[p]=H,p++}}y>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ie.LTC_FLOAT_1,r.rectAreaLTC2=Ie.LTC_FLOAT_2):(r.rectAreaLTC1=Ie.LTC_HALF_1,r.rectAreaLTC2=Ie.LTC_HALF_2)),r.ambient[0]=S,r.ambient[1]=_,r.ambient[2]=v;const G=r.hash;(G.directionalLength!==E||G.pointLength!==w||G.spotLength!==b||G.rectAreaLength!==y||G.hemiLength!==p||G.numDirectionalShadows!==F||G.numPointShadows!==D||G.numSpotShadows!==N||G.numSpotMaps!==Q||G.numLightProbes!==j)&&(r.directional.length=E,r.spot.length=b,r.rectArea.length=y,r.point.length=w,r.hemi.length=p,r.directionalShadow.length=F,r.directionalShadowMap.length=F,r.pointShadow.length=D,r.pointShadowMap.length=D,r.spotShadow.length=N,r.spotShadowMap.length=N,r.directionalShadowMatrix.length=F,r.pointShadowMatrix.length=D,r.spotLightMatrix.length=N+Q-O,r.spotLightMap.length=Q,r.numSpotLightShadowsWithMaps=O,r.numLightProbes=j,G.directionalLength=E,G.pointLength=w,G.spotLength=b,G.rectAreaLength=y,G.hemiLength=p,G.numDirectionalShadows=F,G.numPointShadows=D,G.numSpotShadows=N,G.numSpotMaps=Q,G.numLightProbes=j,r.version=LE++)}function m(g,S){let _=0,v=0,E=0,w=0,b=0;const y=S.matrixWorldInverse;for(let p=0,F=g.length;p<F;p++){const D=g[p];if(D.isDirectionalLight){const N=r.directional[_];N.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(y),_++}else if(D.isSpotLight){const N=r.spot[E];N.position.setFromMatrixPosition(D.matrixWorld),N.position.applyMatrix4(y),N.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(y),E++}else if(D.isRectAreaLight){const N=r.rectArea[w];N.position.setFromMatrixPosition(D.matrixWorld),N.position.applyMatrix4(y),u.identity(),d.copy(D.matrixWorld),d.premultiply(y),u.extractRotation(d),N.halfWidth.set(D.width*.5,0,0),N.halfHeight.set(0,D.height*.5,0),N.halfWidth.applyMatrix4(u),N.halfHeight.applyMatrix4(u),w++}else if(D.isPointLight){const N=r.point[v];N.position.setFromMatrixPosition(D.matrixWorld),N.position.applyMatrix4(y),v++}else if(D.isHemisphereLight){const N=r.hemi[b];N.direction.setFromMatrixPosition(D.matrixWorld),N.direction.transformDirection(y),b++}}}return{setup:h,setupView:m,state:r}}function Hm(s){const e=new FE(s),n=[],r=[];function l(S){g.camera=S,n.length=0,r.length=0}function d(S){n.push(S)}function u(S){r.push(S)}function h(){e.setup(n)}function m(S){e.setupView(n,S)}const g={lightsArray:n,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:h,setupLightsView:m,pushLight:d,pushShadow:u}}function IE(s){let e=new WeakMap;function n(l,d=0){const u=e.get(l);let h;return u===void 0?(h=new Hm(s),e.set(l,[h])):d>=u.length?(h=new Hm(s),u.push(h)):h=u[d],h}function r(){e=new WeakMap}return{get:n,dispose:r}}class UE extends Js{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Lv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kE extends Js{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const jE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OE=`uniform sampler2D shadow_pass;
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
}`;function BE(s,e,n){let r=new lf;const l=new Rt,d=new Rt,u=new qt,h=new UE({depthPacking:Dv}),m=new kE,g={},S=n.maxTextureSize,_={[Nr]:kn,[kn]:Nr,[Ni]:Ni},v=new Cr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:jE,fragmentShader:OE}),E=v.clone();E.defines.HORIZONTAL_PASS=1;const w=new ri;w.setAttribute("position",new Ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new ii(w,v),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gx;let p=this.type;this.render=function(O,j,G){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||O.length===0)return;const P=s.getRenderTarget(),C=s.getActiveCubeFace(),V=s.getActiveMipmapLevel(),se=s.state;se.setBlending(Tr),se.buffers.color.setClear(1,1,1,1),se.buffers.depth.setTest(!0),se.setScissorTest(!1);const B=p!==Xi&&this.type===Xi,fe=p===Xi&&this.type!==Xi;for(let pe=0,H=O.length;pe<H;pe++){const le=O[pe],I=le.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;l.copy(I.mapSize);const ue=I.getFrameExtents();if(l.multiply(ue),d.copy(I.mapSize),(l.x>S||l.y>S)&&(l.x>S&&(d.x=Math.floor(S/ue.x),l.x=d.x*ue.x,I.mapSize.x=d.x),l.y>S&&(d.y=Math.floor(S/ue.y),l.y=d.y*ue.y,I.mapSize.y=d.y)),I.map===null||B===!0||fe===!0){const k=this.type!==Xi?{minFilter:vi,magFilter:vi}:{};I.map!==null&&I.map.dispose(),I.map=new ts(l.x,l.y,k),I.map.texture.name=le.name+".shadowMap",I.camera.updateProjectionMatrix()}s.setRenderTarget(I.map),s.clear();const ie=I.getViewportCount();for(let k=0;k<ie;k++){const te=I.getViewport(k);u.set(d.x*te.x,d.y*te.y,d.x*te.z,d.y*te.w),se.viewport(u),I.updateMatrices(le,k),r=I.getFrustum(),N(j,G,I.camera,le,this.type)}I.isPointLightShadow!==!0&&this.type===Xi&&F(I,G),I.needsUpdate=!1}p=this.type,y.needsUpdate=!1,s.setRenderTarget(P,C,V)};function F(O,j){const G=e.update(b);v.defines.VSM_SAMPLES!==O.blurSamples&&(v.defines.VSM_SAMPLES=O.blurSamples,E.defines.VSM_SAMPLES=O.blurSamples,v.needsUpdate=!0,E.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new ts(l.x,l.y)),v.uniforms.shadow_pass.value=O.map.texture,v.uniforms.resolution.value=O.mapSize,v.uniforms.radius.value=O.radius,s.setRenderTarget(O.mapPass),s.clear(),s.renderBufferDirect(j,null,G,v,b,null),E.uniforms.shadow_pass.value=O.mapPass.texture,E.uniforms.resolution.value=O.mapSize,E.uniforms.radius.value=O.radius,s.setRenderTarget(O.map),s.clear(),s.renderBufferDirect(j,null,G,E,b,null)}function D(O,j,G,P){let C=null;const V=G.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(V!==void 0)C=V;else if(C=G.isPointLight===!0?m:h,s.localClippingEnabled&&j.clipShadows===!0&&Array.isArray(j.clippingPlanes)&&j.clippingPlanes.length!==0||j.displacementMap&&j.displacementScale!==0||j.alphaMap&&j.alphaTest>0||j.map&&j.alphaTest>0){const se=C.uuid,B=j.uuid;let fe=g[se];fe===void 0&&(fe={},g[se]=fe);let pe=fe[B];pe===void 0&&(pe=C.clone(),fe[B]=pe,j.addEventListener("dispose",Q)),C=pe}if(C.visible=j.visible,C.wireframe=j.wireframe,P===Xi?C.side=j.shadowSide!==null?j.shadowSide:j.side:C.side=j.shadowSide!==null?j.shadowSide:_[j.side],C.alphaMap=j.alphaMap,C.alphaTest=j.alphaTest,C.map=j.map,C.clipShadows=j.clipShadows,C.clippingPlanes=j.clippingPlanes,C.clipIntersection=j.clipIntersection,C.displacementMap=j.displacementMap,C.displacementScale=j.displacementScale,C.displacementBias=j.displacementBias,C.wireframeLinewidth=j.wireframeLinewidth,C.linewidth=j.linewidth,G.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const se=s.properties.get(C);se.light=G}return C}function N(O,j,G,P,C){if(O.visible===!1)return;if(O.layers.test(j.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&C===Xi)&&(!O.frustumCulled||r.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,O.matrixWorld);const B=e.update(O),fe=O.material;if(Array.isArray(fe)){const pe=B.groups;for(let H=0,le=pe.length;H<le;H++){const I=pe[H],ue=fe[I.materialIndex];if(ue&&ue.visible){const ie=D(O,ue,P,C);O.onBeforeShadow(s,O,j,G,B,ie,I),s.renderBufferDirect(G,null,B,ie,O,I),O.onAfterShadow(s,O,j,G,B,ie,I)}}}else if(fe.visible){const pe=D(O,fe,P,C);O.onBeforeShadow(s,O,j,G,B,pe,null),s.renderBufferDirect(G,null,B,pe,O,null),O.onAfterShadow(s,O,j,G,B,pe,null)}}const se=O.children;for(let B=0,fe=se.length;B<fe;B++)N(se[B],j,G,P,C)}function Q(O){O.target.removeEventListener("dispose",Q);for(const G in g){const P=g[G],C=O.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}const zE={[lu]:cu,[du]:hu,[uu]:pu,[Ws]:fu,[cu]:lu,[hu]:du,[pu]:uu,[fu]:Ws};function VE(s,e){function n(){let X=!1;const De=new qt;let de=null;const $=new qt(0,0,0,0);return{setMask:function(ge){de!==ge&&!X&&(s.colorMask(ge,ge,ge,ge),de=ge)},setLocked:function(ge){X=ge},setClear:function(ge,ve,Ce,ct,St){St===!0&&(ge*=ct,ve*=ct,Ce*=ct),De.set(ge,ve,Ce,ct),$.equals(De)===!1&&(s.clearColor(ge,ve,Ce,ct),$.copy(De))},reset:function(){X=!1,de=null,$.set(-1,0,0,0)}}}function r(){let X=!1,De=!1,de=null,$=null,ge=null;return{setReversed:function(ve){if(De!==ve){const Ce=e.get("EXT_clip_control");De?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT);const ct=ge;ge=null,this.setClear(ct)}De=ve},getReversed:function(){return De},setTest:function(ve){ve?_e(s.DEPTH_TEST):Re(s.DEPTH_TEST)},setMask:function(ve){de!==ve&&!X&&(s.depthMask(ve),de=ve)},setFunc:function(ve){if(De&&(ve=zE[ve]),$!==ve){switch(ve){case lu:s.depthFunc(s.NEVER);break;case cu:s.depthFunc(s.ALWAYS);break;case du:s.depthFunc(s.LESS);break;case Ws:s.depthFunc(s.LEQUAL);break;case uu:s.depthFunc(s.EQUAL);break;case fu:s.depthFunc(s.GEQUAL);break;case hu:s.depthFunc(s.GREATER);break;case pu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}$=ve}},setLocked:function(ve){X=ve},setClear:function(ve){ge!==ve&&(De&&(ve=1-ve),s.clearDepth(ve),ge=ve)},reset:function(){X=!1,de=null,$=null,ge=null,De=!1}}}function l(){let X=!1,De=null,de=null,$=null,ge=null,ve=null,Ce=null,ct=null,St=null;return{setTest:function(nt){X||(nt?_e(s.STENCIL_TEST):Re(s.STENCIL_TEST))},setMask:function(nt){De!==nt&&!X&&(s.stencilMask(nt),De=nt)},setFunc:function(nt,Dt,At){(de!==nt||$!==Dt||ge!==At)&&(s.stencilFunc(nt,Dt,At),de=nt,$=Dt,ge=At)},setOp:function(nt,Dt,At){(ve!==nt||Ce!==Dt||ct!==At)&&(s.stencilOp(nt,Dt,At),ve=nt,Ce=Dt,ct=At)},setLocked:function(nt){X=nt},setClear:function(nt){St!==nt&&(s.clearStencil(nt),St=nt)},reset:function(){X=!1,De=null,de=null,$=null,ge=null,ve=null,Ce=null,ct=null,St=null}}}const d=new n,u=new r,h=new l,m=new WeakMap,g=new WeakMap;let S={},_={},v=new WeakMap,E=[],w=null,b=!1,y=null,p=null,F=null,D=null,N=null,Q=null,O=null,j=new gt(0,0,0),G=0,P=!1,C=null,V=null,se=null,B=null,fe=null;const pe=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,le=0;const I=s.getParameter(s.VERSION);I.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(I)[1]),H=le>=1):I.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),H=le>=2);let ue=null,ie={};const k=s.getParameter(s.SCISSOR_BOX),te=s.getParameter(s.VIEWPORT),Le=new qt().fromArray(k),Z=new qt().fromArray(te);function he(X,De,de,$){const ge=new Uint8Array(4),ve=s.createTexture();s.bindTexture(X,ve),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ce=0;Ce<de;Ce++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(De,0,s.RGBA,1,1,$,0,s.RGBA,s.UNSIGNED_BYTE,ge):s.texImage2D(De+Ce,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ge);return ve}const Me={};Me[s.TEXTURE_2D]=he(s.TEXTURE_2D,s.TEXTURE_2D,1),Me[s.TEXTURE_CUBE_MAP]=he(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[s.TEXTURE_2D_ARRAY]=he(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Me[s.TEXTURE_3D]=he(s.TEXTURE_3D,s.TEXTURE_3D,1,1),d.setClear(0,0,0,1),u.setClear(1),h.setClear(0),_e(s.DEPTH_TEST),u.setFunc(Ws),ut(!1),ot(qp),_e(s.CULL_FACE),q(Tr);function _e(X){S[X]!==!0&&(s.enable(X),S[X]=!0)}function Re(X){S[X]!==!1&&(s.disable(X),S[X]=!1)}function Fe(X,De){return _[X]!==De?(s.bindFramebuffer(X,De),_[X]=De,X===s.DRAW_FRAMEBUFFER&&(_[s.FRAMEBUFFER]=De),X===s.FRAMEBUFFER&&(_[s.DRAW_FRAMEBUFFER]=De),!0):!1}function Ze(X,De){let de=E,$=!1;if(X){de=v.get(De),de===void 0&&(de=[],v.set(De,de));const ge=X.textures;if(de.length!==ge.length||de[0]!==s.COLOR_ATTACHMENT0){for(let ve=0,Ce=ge.length;ve<Ce;ve++)de[ve]=s.COLOR_ATTACHMENT0+ve;de.length=ge.length,$=!0}}else de[0]!==s.BACK&&(de[0]=s.BACK,$=!0);$&&s.drawBuffers(de)}function Mt(X){return w!==X?(s.useProgram(X),w=X,!0):!1}const dt={[Kr]:s.FUNC_ADD,[sv]:s.FUNC_SUBTRACT,[av]:s.FUNC_REVERSE_SUBTRACT};dt[ov]=s.MIN,dt[lv]=s.MAX;const Pt={[cv]:s.ZERO,[dv]:s.ONE,[uv]:s.SRC_COLOR,[au]:s.SRC_ALPHA,[gv]:s.SRC_ALPHA_SATURATE,[mv]:s.DST_COLOR,[hv]:s.DST_ALPHA,[fv]:s.ONE_MINUS_SRC_COLOR,[ou]:s.ONE_MINUS_SRC_ALPHA,[xv]:s.ONE_MINUS_DST_COLOR,[pv]:s.ONE_MINUS_DST_ALPHA,[vv]:s.CONSTANT_COLOR,[_v]:s.ONE_MINUS_CONSTANT_COLOR,[yv]:s.CONSTANT_ALPHA,[Sv]:s.ONE_MINUS_CONSTANT_ALPHA};function q(X,De,de,$,ge,ve,Ce,ct,St,nt){if(X===Tr){b===!0&&(Re(s.BLEND),b=!1);return}if(b===!1&&(_e(s.BLEND),b=!0),X!==rv){if(X!==y||nt!==P){if((p!==Kr||N!==Kr)&&(s.blendEquation(s.FUNC_ADD),p=Kr,N=Kr),nt)switch(X){case zs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $p:s.blendFunc(s.ONE,s.ONE);break;case Yp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kp:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case zs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $p:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Yp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kp:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}F=null,D=null,Q=null,O=null,j.set(0,0,0),G=0,y=X,P=nt}return}ge=ge||De,ve=ve||de,Ce=Ce||$,(De!==p||ge!==N)&&(s.blendEquationSeparate(dt[De],dt[ge]),p=De,N=ge),(de!==F||$!==D||ve!==Q||Ce!==O)&&(s.blendFuncSeparate(Pt[de],Pt[$],Pt[ve],Pt[Ce]),F=de,D=$,Q=ve,O=Ce),(ct.equals(j)===!1||St!==G)&&(s.blendColor(ct.r,ct.g,ct.b,St),j.copy(ct),G=St),y=X,P=!1}function Yt(X,De){X.side===Ni?Re(s.CULL_FACE):_e(s.CULL_FACE);let de=X.side===kn;De&&(de=!de),ut(de),X.blending===zs&&X.transparent===!1?q(Tr):q(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),u.setFunc(X.depthFunc),u.setTest(X.depthTest),u.setMask(X.depthWrite),d.setMask(X.colorWrite);const $=X.stencilWrite;h.setTest($),$&&(h.setMask(X.stencilWriteMask),h.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),h.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),_t(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):Re(s.SAMPLE_ALPHA_TO_COVERAGE)}function ut(X){C!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),C=X)}function ot(X){X!==tv?(_e(s.CULL_FACE),X!==V&&(X===qp?s.cullFace(s.BACK):X===nv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Re(s.CULL_FACE),V=X}function Ye(X){X!==se&&(H&&s.lineWidth(X),se=X)}function _t(X,De,de){X?(_e(s.POLYGON_OFFSET_FILL),(B!==De||fe!==de)&&(s.polygonOffset(De,de),B=De,fe=de)):Re(s.POLYGON_OFFSET_FILL)}function We(X){X?_e(s.SCISSOR_TEST):Re(s.SCISSOR_TEST)}function L(X){X===void 0&&(X=s.TEXTURE0+pe-1),ue!==X&&(s.activeTexture(X),ue=X)}function T(X,De,de){de===void 0&&(ue===null?de=s.TEXTURE0+pe-1:de=ue);let $=ie[de];$===void 0&&($={type:void 0,texture:void 0},ie[de]=$),($.type!==X||$.texture!==De)&&(ue!==de&&(s.activeTexture(de),ue=de),s.bindTexture(X,De||Me[X]),$.type=X,$.texture=De)}function R(){const X=ie[ue];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ce(){try{s.compressedTexImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function me(){try{s.texSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ze(){try{s.texSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ke(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function lt(){try{s.texStorage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function be(){try{s.texStorage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ue(){try{s.texImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Qe(){try{s.texImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function tt(X){Le.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),Le.copy(X))}function Oe(X){Z.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),Z.copy(X))}function ht(X,De){let de=g.get(De);de===void 0&&(de=new WeakMap,g.set(De,de));let $=de.get(X);$===void 0&&($=s.getUniformBlockIndex(De,X.name),de.set(X,$))}function it(X,De){const $=g.get(De).get(X);m.get(De)!==$&&(s.uniformBlockBinding(De,$,X.__bindingPointIndex),m.set(De,$))}function bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),S={},ue=null,ie={},_={},v=new WeakMap,E=[],w=null,b=!1,y=null,p=null,F=null,D=null,N=null,Q=null,O=null,j=new gt(0,0,0),G=0,P=!1,C=null,V=null,se=null,B=null,fe=null,Le.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),d.reset(),u.reset(),h.reset()}return{buffers:{color:d,depth:u,stencil:h},enable:_e,disable:Re,bindFramebuffer:Fe,drawBuffers:Ze,useProgram:Mt,setBlending:q,setMaterial:Yt,setFlipSided:ut,setCullFace:ot,setLineWidth:Ye,setPolygonOffset:_t,setScissorTest:We,activeTexture:L,bindTexture:T,unbindTexture:R,compressedTexImage2D:ce,compressedTexImage3D:xe,texImage2D:Ue,texImage3D:Qe,updateUBOMapping:ht,uniformBlockBinding:it,texStorage2D:lt,texStorage3D:be,texSubImage2D:me,texSubImage3D:ze,compressedTexSubImage2D:Pe,compressedTexSubImage3D:ke,scissor:tt,viewport:Oe,reset:bt}}function Gm(s,e,n,r){const l=HE(r);switch(n){case Mx:return s*e;case wx:return s*e;case Tx:return s*e*2;case Ax:return s*e/l.components*l.byteLength;case tf:return s*e/l.components*l.byteLength;case Nx:return s*e*2/l.components*l.byteLength;case nf:return s*e*2/l.components*l.byteLength;case bx:return s*e*3/l.components*l.byteLength;case gi:return s*e*4/l.components*l.byteLength;case rf:return s*e*4/l.components*l.byteLength;case Al:case Nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Cl:case Rl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yu:case Eu:return Math.max(s,16)*Math.max(e,8)/4;case _u:case Su:return Math.max(s,8)*Math.max(e,8)/2;case Mu:case bu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case wu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Tu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Au:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Nu:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ru:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Pu:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Lu:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Du:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Fu:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Iu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ku:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ju:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ou:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Pl:case Bu:case zu:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Cx:case Vu:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Hu:case Gu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function HE(s){switch(s){case Zi:case yx:return{byteLength:1,components:1};case Va:case Sx:case Wa:return{byteLength:2,components:1};case Ju:case ef:return{byteLength:2,components:4};case es:case Qu:case qi:return{byteLength:4,components:1};case Ex:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function GE(s,e,n,r,l,d,u){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Rt,S=new WeakMap;let _;const v=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(L,T){return E?new OffscreenCanvas(L,T):Il("canvas")}function b(L,T,R){let ce=1;const xe=We(L);if((xe.width>R||xe.height>R)&&(ce=R/Math.max(xe.width,xe.height)),ce<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const me=Math.floor(ce*xe.width),ze=Math.floor(ce*xe.height);_===void 0&&(_=w(me,ze));const Pe=T?w(me,ze):_;return Pe.width=me,Pe.height=ze,Pe.getContext("2d").drawImage(L,0,0,me,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+me+"x"+ze+")."),Pe}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),L;return L}function y(L){return L.generateMipmaps}function p(L){s.generateMipmap(L)}function F(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function D(L,T,R,ce,xe=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let me=T;if(T===s.RED&&(R===s.FLOAT&&(me=s.R32F),R===s.HALF_FLOAT&&(me=s.R16F),R===s.UNSIGNED_BYTE&&(me=s.R8)),T===s.RED_INTEGER&&(R===s.UNSIGNED_BYTE&&(me=s.R8UI),R===s.UNSIGNED_SHORT&&(me=s.R16UI),R===s.UNSIGNED_INT&&(me=s.R32UI),R===s.BYTE&&(me=s.R8I),R===s.SHORT&&(me=s.R16I),R===s.INT&&(me=s.R32I)),T===s.RG&&(R===s.FLOAT&&(me=s.RG32F),R===s.HALF_FLOAT&&(me=s.RG16F),R===s.UNSIGNED_BYTE&&(me=s.RG8)),T===s.RG_INTEGER&&(R===s.UNSIGNED_BYTE&&(me=s.RG8UI),R===s.UNSIGNED_SHORT&&(me=s.RG16UI),R===s.UNSIGNED_INT&&(me=s.RG32UI),R===s.BYTE&&(me=s.RG8I),R===s.SHORT&&(me=s.RG16I),R===s.INT&&(me=s.RG32I)),T===s.RGB_INTEGER&&(R===s.UNSIGNED_BYTE&&(me=s.RGB8UI),R===s.UNSIGNED_SHORT&&(me=s.RGB16UI),R===s.UNSIGNED_INT&&(me=s.RGB32UI),R===s.BYTE&&(me=s.RGB8I),R===s.SHORT&&(me=s.RGB16I),R===s.INT&&(me=s.RGB32I)),T===s.RGBA_INTEGER&&(R===s.UNSIGNED_BYTE&&(me=s.RGBA8UI),R===s.UNSIGNED_SHORT&&(me=s.RGBA16UI),R===s.UNSIGNED_INT&&(me=s.RGBA32UI),R===s.BYTE&&(me=s.RGBA8I),R===s.SHORT&&(me=s.RGBA16I),R===s.INT&&(me=s.RGBA32I)),T===s.RGB&&R===s.UNSIGNED_INT_5_9_9_9_REV&&(me=s.RGB9_E5),T===s.RGBA){const ze=xe?Ol:Tt.getTransfer(ce);R===s.FLOAT&&(me=s.RGBA32F),R===s.HALF_FLOAT&&(me=s.RGBA16F),R===s.UNSIGNED_BYTE&&(me=ze===kt?s.SRGB8_ALPHA8:s.RGBA8),R===s.UNSIGNED_SHORT_4_4_4_4&&(me=s.RGBA4),R===s.UNSIGNED_SHORT_5_5_5_1&&(me=s.RGB5_A1)}return(me===s.R16F||me===s.R32F||me===s.RG16F||me===s.RG32F||me===s.RGBA16F||me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function N(L,T){let R;return L?T===null||T===es||T===$s?R=s.DEPTH24_STENCIL8:T===qi?R=s.DEPTH32F_STENCIL8:T===Va&&(R=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===es||T===$s?R=s.DEPTH_COMPONENT24:T===qi?R=s.DEPTH_COMPONENT32F:T===Va&&(R=s.DEPTH_COMPONENT16),R}function Q(L,T){return y(L)===!0||L.isFramebufferTexture&&L.minFilter!==vi&&L.minFilter!==Ci?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function O(L){const T=L.target;T.removeEventListener("dispose",O),G(T),T.isVideoTexture&&S.delete(T)}function j(L){const T=L.target;T.removeEventListener("dispose",j),C(T)}function G(L){const T=r.get(L);if(T.__webglInit===void 0)return;const R=L.source,ce=v.get(R);if(ce){const xe=ce[T.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&P(L),Object.keys(ce).length===0&&v.delete(R)}r.remove(L)}function P(L){const T=r.get(L);s.deleteTexture(T.__webglTexture);const R=L.source,ce=v.get(R);delete ce[T.__cacheKey],u.memory.textures--}function C(L){const T=r.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),r.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(T.__webglFramebuffer[ce]))for(let xe=0;xe<T.__webglFramebuffer[ce].length;xe++)s.deleteFramebuffer(T.__webglFramebuffer[ce][xe]);else s.deleteFramebuffer(T.__webglFramebuffer[ce]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ce])}else{if(Array.isArray(T.__webglFramebuffer))for(let ce=0;ce<T.__webglFramebuffer.length;ce++)s.deleteFramebuffer(T.__webglFramebuffer[ce]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ce=0;ce<T.__webglColorRenderbuffer.length;ce++)T.__webglColorRenderbuffer[ce]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ce]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const R=L.textures;for(let ce=0,xe=R.length;ce<xe;ce++){const me=r.get(R[ce]);me.__webglTexture&&(s.deleteTexture(me.__webglTexture),u.memory.textures--),r.remove(R[ce])}r.remove(L)}let V=0;function se(){V=0}function B(){const L=V;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),V+=1,L}function fe(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function pe(L,T){const R=r.get(L);if(L.isVideoTexture&&Ye(L),L.isRenderTargetTexture===!1&&L.version>0&&R.__version!==L.version){const ce=L.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(R,L,T);return}}n.bindTexture(s.TEXTURE_2D,R.__webglTexture,s.TEXTURE0+T)}function H(L,T){const R=r.get(L);if(L.version>0&&R.__version!==L.version){Z(R,L,T);return}n.bindTexture(s.TEXTURE_2D_ARRAY,R.__webglTexture,s.TEXTURE0+T)}function le(L,T){const R=r.get(L);if(L.version>0&&R.__version!==L.version){Z(R,L,T);return}n.bindTexture(s.TEXTURE_3D,R.__webglTexture,s.TEXTURE0+T)}function I(L,T){const R=r.get(L);if(L.version>0&&R.__version!==L.version){he(R,L,T);return}n.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+T)}const ue={[gu]:s.REPEAT,[Qr]:s.CLAMP_TO_EDGE,[vu]:s.MIRRORED_REPEAT},ie={[vi]:s.NEAREST,[Pv]:s.NEAREST_MIPMAP_NEAREST,[il]:s.NEAREST_MIPMAP_LINEAR,[Ci]:s.LINEAR,[Td]:s.LINEAR_MIPMAP_NEAREST,[Jr]:s.LINEAR_MIPMAP_LINEAR},k={[Iv]:s.NEVER,[zv]:s.ALWAYS,[Uv]:s.LESS,[Px]:s.LEQUAL,[kv]:s.EQUAL,[Bv]:s.GEQUAL,[jv]:s.GREATER,[Ov]:s.NOTEQUAL};function te(L,T){if(T.type===qi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ci||T.magFilter===Td||T.magFilter===il||T.magFilter===Jr||T.minFilter===Ci||T.minFilter===Td||T.minFilter===il||T.minFilter===Jr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,ue[T.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,ue[T.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,ue[T.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,ie[T.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,ie[T.minFilter]),T.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,k[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vi||T.minFilter!==il&&T.minFilter!==Jr||T.type===qi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const R=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function Le(L,T){let R=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",O));const ce=T.source;let xe=v.get(ce);xe===void 0&&(xe={},v.set(ce,xe));const me=fe(T);if(me!==L.__cacheKey){xe[me]===void 0&&(xe[me]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,R=!0),xe[me].usedTimes++;const ze=xe[L.__cacheKey];ze!==void 0&&(xe[L.__cacheKey].usedTimes--,ze.usedTimes===0&&P(T)),L.__cacheKey=me,L.__webglTexture=xe[me].texture}return R}function Z(L,T,R){let ce=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=s.TEXTURE_3D);const xe=Le(L,T),me=T.source;n.bindTexture(ce,L.__webglTexture,s.TEXTURE0+R);const ze=r.get(me);if(me.version!==ze.__version||xe===!0){n.activeTexture(s.TEXTURE0+R);const Pe=Tt.getPrimaries(Tt.workingColorSpace),ke=T.colorSpace===wr?null:Tt.getPrimaries(T.colorSpace),lt=T.colorSpace===wr||Pe===ke?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let be=b(T.image,!1,l.maxTextureSize);be=_t(T,be);const Ue=d.convert(T.format,T.colorSpace),Qe=d.convert(T.type);let tt=D(T.internalFormat,Ue,Qe,T.colorSpace,T.isVideoTexture);te(ce,T);let Oe;const ht=T.mipmaps,it=T.isVideoTexture!==!0,bt=ze.__version===void 0||xe===!0,X=me.dataReady,De=Q(T,be);if(T.isDepthTexture)tt=N(T.format===Ys,T.type),bt&&(it?n.texStorage2D(s.TEXTURE_2D,1,tt,be.width,be.height):n.texImage2D(s.TEXTURE_2D,0,tt,be.width,be.height,0,Ue,Qe,null));else if(T.isDataTexture)if(ht.length>0){it&&bt&&n.texStorage2D(s.TEXTURE_2D,De,tt,ht[0].width,ht[0].height);for(let de=0,$=ht.length;de<$;de++)Oe=ht[de],it?X&&n.texSubImage2D(s.TEXTURE_2D,de,0,0,Oe.width,Oe.height,Ue,Qe,Oe.data):n.texImage2D(s.TEXTURE_2D,de,tt,Oe.width,Oe.height,0,Ue,Qe,Oe.data);T.generateMipmaps=!1}else it?(bt&&n.texStorage2D(s.TEXTURE_2D,De,tt,be.width,be.height),X&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,be.width,be.height,Ue,Qe,be.data)):n.texImage2D(s.TEXTURE_2D,0,tt,be.width,be.height,0,Ue,Qe,be.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){it&&bt&&n.texStorage3D(s.TEXTURE_2D_ARRAY,De,tt,ht[0].width,ht[0].height,be.depth);for(let de=0,$=ht.length;de<$;de++)if(Oe=ht[de],T.format!==gi)if(Ue!==null)if(it){if(X)if(T.layerUpdates.size>0){const ge=Gm(Oe.width,Oe.height,T.format,T.type);for(const ve of T.layerUpdates){const Ce=Oe.data.subarray(ve*ge/Oe.data.BYTES_PER_ELEMENT,(ve+1)*ge/Oe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,ve,Oe.width,Oe.height,1,Ue,Ce)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,Oe.width,Oe.height,be.depth,Ue,Oe.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,de,tt,Oe.width,Oe.height,be.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?X&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,Oe.width,Oe.height,be.depth,Ue,Qe,Oe.data):n.texImage3D(s.TEXTURE_2D_ARRAY,de,tt,Oe.width,Oe.height,be.depth,0,Ue,Qe,Oe.data)}else{it&&bt&&n.texStorage2D(s.TEXTURE_2D,De,tt,ht[0].width,ht[0].height);for(let de=0,$=ht.length;de<$;de++)Oe=ht[de],T.format!==gi?Ue!==null?it?X&&n.compressedTexSubImage2D(s.TEXTURE_2D,de,0,0,Oe.width,Oe.height,Ue,Oe.data):n.compressedTexImage2D(s.TEXTURE_2D,de,tt,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?X&&n.texSubImage2D(s.TEXTURE_2D,de,0,0,Oe.width,Oe.height,Ue,Qe,Oe.data):n.texImage2D(s.TEXTURE_2D,de,tt,Oe.width,Oe.height,0,Ue,Qe,Oe.data)}else if(T.isDataArrayTexture)if(it){if(bt&&n.texStorage3D(s.TEXTURE_2D_ARRAY,De,tt,be.width,be.height,be.depth),X)if(T.layerUpdates.size>0){const de=Gm(be.width,be.height,T.format,T.type);for(const $ of T.layerUpdates){const ge=be.data.subarray($*de/be.data.BYTES_PER_ELEMENT,($+1)*de/be.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$,be.width,be.height,1,Ue,Qe,ge)}T.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ue,Qe,be.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,tt,be.width,be.height,be.depth,0,Ue,Qe,be.data);else if(T.isData3DTexture)it?(bt&&n.texStorage3D(s.TEXTURE_3D,De,tt,be.width,be.height,be.depth),X&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ue,Qe,be.data)):n.texImage3D(s.TEXTURE_3D,0,tt,be.width,be.height,be.depth,0,Ue,Qe,be.data);else if(T.isFramebufferTexture){if(bt)if(it)n.texStorage2D(s.TEXTURE_2D,De,tt,be.width,be.height);else{let de=be.width,$=be.height;for(let ge=0;ge<De;ge++)n.texImage2D(s.TEXTURE_2D,ge,tt,de,$,0,Ue,Qe,null),de>>=1,$>>=1}}else if(ht.length>0){if(it&&bt){const de=We(ht[0]);n.texStorage2D(s.TEXTURE_2D,De,tt,de.width,de.height)}for(let de=0,$=ht.length;de<$;de++)Oe=ht[de],it?X&&n.texSubImage2D(s.TEXTURE_2D,de,0,0,Ue,Qe,Oe):n.texImage2D(s.TEXTURE_2D,de,tt,Ue,Qe,Oe);T.generateMipmaps=!1}else if(it){if(bt){const de=We(be);n.texStorage2D(s.TEXTURE_2D,De,tt,de.width,de.height)}X&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Ue,Qe,be)}else n.texImage2D(s.TEXTURE_2D,0,tt,Ue,Qe,be);y(T)&&p(ce),ze.__version=me.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function he(L,T,R){if(T.image.length!==6)return;const ce=Le(L,T),xe=T.source;n.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+R);const me=r.get(xe);if(xe.version!==me.__version||ce===!0){n.activeTexture(s.TEXTURE0+R);const ze=Tt.getPrimaries(Tt.workingColorSpace),Pe=T.colorSpace===wr?null:Tt.getPrimaries(T.colorSpace),ke=T.colorSpace===wr||ze===Pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);const lt=T.isCompressedTexture||T.image[0].isCompressedTexture,be=T.image[0]&&T.image[0].isDataTexture,Ue=[];for(let $=0;$<6;$++)!lt&&!be?Ue[$]=b(T.image[$],!0,l.maxCubemapSize):Ue[$]=be?T.image[$].image:T.image[$],Ue[$]=_t(T,Ue[$]);const Qe=Ue[0],tt=d.convert(T.format,T.colorSpace),Oe=d.convert(T.type),ht=D(T.internalFormat,tt,Oe,T.colorSpace),it=T.isVideoTexture!==!0,bt=me.__version===void 0||ce===!0,X=xe.dataReady;let De=Q(T,Qe);te(s.TEXTURE_CUBE_MAP,T);let de;if(lt){it&&bt&&n.texStorage2D(s.TEXTURE_CUBE_MAP,De,ht,Qe.width,Qe.height);for(let $=0;$<6;$++){de=Ue[$].mipmaps;for(let ge=0;ge<de.length;ge++){const ve=de[ge];T.format!==gi?tt!==null?it?X&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge,0,0,ve.width,ve.height,tt,ve.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge,ht,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?X&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge,0,0,ve.width,ve.height,tt,Oe,ve.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge,ht,ve.width,ve.height,0,tt,Oe,ve.data)}}}else{if(de=T.mipmaps,it&&bt){de.length>0&&De++;const $=We(Ue[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,De,ht,$.width,$.height)}for(let $=0;$<6;$++)if(be){it?X&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ue[$].width,Ue[$].height,tt,Oe,Ue[$].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ht,Ue[$].width,Ue[$].height,0,tt,Oe,Ue[$].data);for(let ge=0;ge<de.length;ge++){const Ce=de[ge].image[$].image;it?X&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge+1,0,0,Ce.width,Ce.height,tt,Oe,Ce.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge+1,ht,Ce.width,Ce.height,0,tt,Oe,Ce.data)}}else{it?X&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,tt,Oe,Ue[$]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ht,tt,Oe,Ue[$]);for(let ge=0;ge<de.length;ge++){const ve=de[ge];it?X&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge+1,0,0,tt,Oe,ve.image[$]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge+1,ht,tt,Oe,ve.image[$])}}}y(T)&&p(s.TEXTURE_CUBE_MAP),me.__version=xe.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Me(L,T,R,ce,xe,me){const ze=d.convert(R.format,R.colorSpace),Pe=d.convert(R.type),ke=D(R.internalFormat,ze,Pe,R.colorSpace),lt=r.get(T),be=r.get(R);if(be.__renderTarget=T,!lt.__hasExternalTextures){const Ue=Math.max(1,T.width>>me),Qe=Math.max(1,T.height>>me);xe===s.TEXTURE_3D||xe===s.TEXTURE_2D_ARRAY?n.texImage3D(xe,me,ke,Ue,Qe,T.depth,0,ze,Pe,null):n.texImage2D(xe,me,ke,Ue,Qe,0,ze,Pe,null)}n.bindFramebuffer(s.FRAMEBUFFER,L),ot(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ce,xe,be.__webglTexture,0,ut(T)):(xe===s.TEXTURE_2D||xe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ce,xe,be.__webglTexture,me),n.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(L,T,R){if(s.bindRenderbuffer(s.RENDERBUFFER,L),T.depthBuffer){const ce=T.depthTexture,xe=ce&&ce.isDepthTexture?ce.type:null,me=N(T.stencilBuffer,xe),ze=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=ut(T);ot(T)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe,me,T.width,T.height):R?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,me,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,me,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ze,s.RENDERBUFFER,L)}else{const ce=T.textures;for(let xe=0;xe<ce.length;xe++){const me=ce[xe],ze=d.convert(me.format,me.colorSpace),Pe=d.convert(me.type),ke=D(me.internalFormat,ze,Pe,me.colorSpace),lt=ut(T);R&&ot(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,ke,T.width,T.height):ot(T)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,ke,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ke,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Re(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(s.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ce=r.get(T.depthTexture);ce.__renderTarget=T,(!ce.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),pe(T.depthTexture,0);const xe=ce.__webglTexture,me=ut(T);if(T.depthTexture.format===Vs)ot(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0);else if(T.depthTexture.format===Ys)ot(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function Fe(L){const T=r.get(L),R=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const ce=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ce){const xe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ce.removeEventListener("dispose",xe)};ce.addEventListener("dispose",xe),T.__depthDisposeCallback=xe}T.__boundDepthTexture=ce}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");Re(T.__webglFramebuffer,L)}else if(R){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(n.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]===void 0)T.__webglDepthbuffer[ce]=s.createRenderbuffer(),_e(T.__webglDepthbuffer[ce],L,!1);else{const xe=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer[ce];s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,me)}}else if(n.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),_e(T.__webglDepthbuffer,L,!1);else{const ce=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,xe)}n.bindFramebuffer(s.FRAMEBUFFER,null)}function Ze(L,T,R){const ce=r.get(L);T!==void 0&&Me(ce.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),R!==void 0&&Fe(L)}function Mt(L){const T=L.texture,R=r.get(L),ce=r.get(T);L.addEventListener("dispose",j);const xe=L.textures,me=L.isWebGLCubeRenderTarget===!0,ze=xe.length>1;if(ze||(ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture()),ce.__version=T.version,u.memory.textures++),me){R.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(T.mipmaps&&T.mipmaps.length>0){R.__webglFramebuffer[Pe]=[];for(let ke=0;ke<T.mipmaps.length;ke++)R.__webglFramebuffer[Pe][ke]=s.createFramebuffer()}else R.__webglFramebuffer[Pe]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){R.__webglFramebuffer=[];for(let Pe=0;Pe<T.mipmaps.length;Pe++)R.__webglFramebuffer[Pe]=s.createFramebuffer()}else R.__webglFramebuffer=s.createFramebuffer();if(ze)for(let Pe=0,ke=xe.length;Pe<ke;Pe++){const lt=r.get(xe[Pe]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),u.memory.textures++)}if(L.samples>0&&ot(L)===!1){R.__webglMultisampledFramebuffer=s.createFramebuffer(),R.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let Pe=0;Pe<xe.length;Pe++){const ke=xe[Pe];R.__webglColorRenderbuffer[Pe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,R.__webglColorRenderbuffer[Pe]);const lt=d.convert(ke.format,ke.colorSpace),be=d.convert(ke.type),Ue=D(ke.internalFormat,lt,be,ke.colorSpace,L.isXRRenderTarget===!0),Qe=ut(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Qe,Ue,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,R.__webglColorRenderbuffer[Pe])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(R.__webglDepthRenderbuffer=s.createRenderbuffer(),_e(R.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(me){n.bindTexture(s.TEXTURE_CUBE_MAP,ce.__webglTexture),te(s.TEXTURE_CUBE_MAP,T);for(let Pe=0;Pe<6;Pe++)if(T.mipmaps&&T.mipmaps.length>0)for(let ke=0;ke<T.mipmaps.length;ke++)Me(R.__webglFramebuffer[Pe][ke],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ke);else Me(R.__webglFramebuffer[Pe],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);y(T)&&p(s.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ze){for(let Pe=0,ke=xe.length;Pe<ke;Pe++){const lt=xe[Pe],be=r.get(lt);n.bindTexture(s.TEXTURE_2D,be.__webglTexture),te(s.TEXTURE_2D,lt),Me(R.__webglFramebuffer,L,lt,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,0),y(lt)&&p(s.TEXTURE_2D)}n.unbindTexture()}else{let Pe=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Pe=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(Pe,ce.__webglTexture),te(Pe,T),T.mipmaps&&T.mipmaps.length>0)for(let ke=0;ke<T.mipmaps.length;ke++)Me(R.__webglFramebuffer[ke],L,T,s.COLOR_ATTACHMENT0,Pe,ke);else Me(R.__webglFramebuffer,L,T,s.COLOR_ATTACHMENT0,Pe,0);y(T)&&p(Pe),n.unbindTexture()}L.depthBuffer&&Fe(L)}function dt(L){const T=L.textures;for(let R=0,ce=T.length;R<ce;R++){const xe=T[R];if(y(xe)){const me=F(L),ze=r.get(xe).__webglTexture;n.bindTexture(me,ze),p(me),n.unbindTexture()}}}const Pt=[],q=[];function Yt(L){if(L.samples>0){if(ot(L)===!1){const T=L.textures,R=L.width,ce=L.height;let xe=s.COLOR_BUFFER_BIT;const me=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ze=r.get(L),Pe=T.length>1;if(Pe)for(let ke=0;ke<T.length;ke++)n.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let ke=0;ke<T.length;ke++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(xe|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(xe|=s.STENCIL_BUFFER_BIT)),Pe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ze.__webglColorRenderbuffer[ke]);const lt=r.get(T[ke]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,lt,0)}s.blitFramebuffer(0,0,R,ce,0,0,R,ce,xe,s.NEAREST),m===!0&&(Pt.length=0,q.length=0,Pt.push(s.COLOR_ATTACHMENT0+ke),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Pt.push(me),q.push(me),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,q)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Pt))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Pe)for(let ke=0;ke<T.length;ke++){n.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.RENDERBUFFER,ze.__webglColorRenderbuffer[ke]);const lt=r.get(T[ke]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.TEXTURE_2D,lt,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&m){const T=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ut(L){return Math.min(l.maxSamples,L.samples)}function ot(L){const T=r.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ye(L){const T=u.render.frame;S.get(L)!==T&&(S.set(L,T),L.update())}function _t(L,T){const R=L.colorSpace,ce=L.format,xe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||R!==Zs&&R!==wr&&(Tt.getTransfer(R)===kt?(ce!==gi||xe!==Zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",R)),T}function We(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(g.width=L.naturalWidth||L.width,g.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(g.width=L.displayWidth,g.height=L.displayHeight):(g.width=L.width,g.height=L.height),g}this.allocateTextureUnit=B,this.resetTextureUnits=se,this.setTexture2D=pe,this.setTexture2DArray=H,this.setTexture3D=le,this.setTextureCube=I,this.rebindTextures=Ze,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ot}function WE(s,e){function n(r,l=wr){let d;const u=Tt.getTransfer(l);if(r===Zi)return s.UNSIGNED_BYTE;if(r===Ju)return s.UNSIGNED_SHORT_4_4_4_4;if(r===ef)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Ex)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===yx)return s.BYTE;if(r===Sx)return s.SHORT;if(r===Va)return s.UNSIGNED_SHORT;if(r===Qu)return s.INT;if(r===es)return s.UNSIGNED_INT;if(r===qi)return s.FLOAT;if(r===Wa)return s.HALF_FLOAT;if(r===Mx)return s.ALPHA;if(r===bx)return s.RGB;if(r===gi)return s.RGBA;if(r===wx)return s.LUMINANCE;if(r===Tx)return s.LUMINANCE_ALPHA;if(r===Vs)return s.DEPTH_COMPONENT;if(r===Ys)return s.DEPTH_STENCIL;if(r===Ax)return s.RED;if(r===tf)return s.RED_INTEGER;if(r===Nx)return s.RG;if(r===nf)return s.RG_INTEGER;if(r===rf)return s.RGBA_INTEGER;if(r===Al||r===Nl||r===Cl||r===Rl)if(u===kt)if(d=e.get("WEBGL_compressed_texture_s3tc_srgb"),d!==null){if(r===Al)return d.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Nl)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Cl)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Rl)return d.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(d=e.get("WEBGL_compressed_texture_s3tc"),d!==null){if(r===Al)return d.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Nl)return d.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Cl)return d.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Rl)return d.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===_u||r===yu||r===Su||r===Eu)if(d=e.get("WEBGL_compressed_texture_pvrtc"),d!==null){if(r===_u)return d.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===yu)return d.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Su)return d.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Eu)return d.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Mu||r===bu||r===wu)if(d=e.get("WEBGL_compressed_texture_etc"),d!==null){if(r===Mu||r===bu)return u===kt?d.COMPRESSED_SRGB8_ETC2:d.COMPRESSED_RGB8_ETC2;if(r===wu)return u===kt?d.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:d.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Tu||r===Au||r===Nu||r===Cu||r===Ru||r===Pu||r===Lu||r===Du||r===Fu||r===Iu||r===Uu||r===ku||r===ju||r===Ou)if(d=e.get("WEBGL_compressed_texture_astc"),d!==null){if(r===Tu)return u===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:d.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Au)return u===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:d.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Nu)return u===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:d.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Cu)return u===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:d.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ru)return u===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:d.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Pu)return u===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:d.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Lu)return u===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:d.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Du)return u===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:d.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Fu)return u===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:d.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Iu)return u===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:d.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Uu)return u===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:d.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ku)return u===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:d.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ju)return u===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:d.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ou)return u===kt?d.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:d.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Pl||r===Bu||r===zu)if(d=e.get("EXT_texture_compression_bptc"),d!==null){if(r===Pl)return u===kt?d.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:d.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Bu)return d.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===zu)return d.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Cx||r===Vu||r===Hu||r===Gu)if(d=e.get("EXT_texture_compression_rgtc"),d!==null){if(r===Pl)return d.COMPRESSED_RED_RGTC1_EXT;if(r===Vu)return d.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Hu)return d.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Gu)return d.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===$s?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:n}}class XE extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class bl extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qE={type:"move"};class tu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const r of e.hand.values())this._getHandJoint(n,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,r){let l=null,d=null,u=null;const h=this._targetRay,m=this._grip,g=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(g&&e.hand){u=!0;for(const b of e.hand.values()){const y=n.getJointPose(b,r),p=this._getHandJoint(g,b);y!==null&&(p.matrix.fromArray(y.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=y.radius),p.visible=y!==null}const S=g.joints["index-finger-tip"],_=g.joints["thumb-tip"],v=S.position.distanceTo(_.position),E=.02,w=.005;g.inputState.pinching&&v>E+w?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&v<=E-w&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(d=n.getPose(e.gripSpace,r),d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,d.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(d.linearVelocity)):m.hasLinearVelocity=!1,d.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(d.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(l=n.getPose(e.targetRaySpace,r),l===null&&d!==null&&(l=d),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(qE)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=d!==null),g!==null&&(g.visible=u!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const r=new bl;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[n.jointName]=r,e.add(r)}return e.joints[n.jointName]}}const $E=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YE=`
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

}`;class KE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,r){if(this.texture===null){const l=new jn,d=e.properties.get(l);d.__webglTexture=n.texture,(n.depthNear!=r.depthNear||n.depthFar!=r.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,r=new Cr({vertexShader:$E,fragmentShader:YE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ii(new zl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ZE extends Qs{constructor(e,n){super();const r=this;let l=null,d=1,u=null,h="local-floor",m=1,g=null,S=null,_=null,v=null,E=null,w=null;const b=new KE,y=n.getContextAttributes();let p=null,F=null;const D=[],N=[],Q=new Rt;let O=null;const j=new ni;j.viewport=new qt;const G=new ni;G.viewport=new qt;const P=[j,G],C=new XE;let V=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let he=D[Z];return he===void 0&&(he=new tu,D[Z]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Z){let he=D[Z];return he===void 0&&(he=new tu,D[Z]=he),he.getGripSpace()},this.getHand=function(Z){let he=D[Z];return he===void 0&&(he=new tu,D[Z]=he),he.getHandSpace()};function B(Z){const he=N.indexOf(Z.inputSource);if(he===-1)return;const Me=D[he];Me!==void 0&&(Me.update(Z.inputSource,Z.frame,g||u),Me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function fe(){l.removeEventListener("select",B),l.removeEventListener("selectstart",B),l.removeEventListener("selectend",B),l.removeEventListener("squeeze",B),l.removeEventListener("squeezestart",B),l.removeEventListener("squeezeend",B),l.removeEventListener("end",fe),l.removeEventListener("inputsourceschange",pe);for(let Z=0;Z<D.length;Z++){const he=N[Z];he!==null&&(N[Z]=null,D[Z].disconnect(he))}V=null,se=null,b.reset(),e.setRenderTarget(p),E=null,v=null,_=null,l=null,F=null,Le.stop(),r.isPresenting=!1,e.setPixelRatio(O),e.setSize(Q.width,Q.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){d=Z,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){h=Z,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||u},this.setReferenceSpace=function(Z){g=Z},this.getBaseLayer=function(){return v!==null?v:E},this.getBinding=function(){return _},this.getFrame=function(){return w},this.getSession=function(){return l},this.setSession=async function(Z){if(l=Z,l!==null){if(p=e.getRenderTarget(),l.addEventListener("select",B),l.addEventListener("selectstart",B),l.addEventListener("selectend",B),l.addEventListener("squeeze",B),l.addEventListener("squeezestart",B),l.addEventListener("squeezeend",B),l.addEventListener("end",fe),l.addEventListener("inputsourceschange",pe),y.xrCompatible!==!0&&await n.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(Q),l.renderState.layers===void 0){const he={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:d};E=new XRWebGLLayer(l,n,he),l.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),F=new ts(E.framebufferWidth,E.framebufferHeight,{format:gi,type:Zi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let he=null,Me=null,_e=null;y.depth&&(_e=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,he=y.stencil?Ys:Vs,Me=y.stencil?$s:es);const Re={colorFormat:n.RGBA8,depthFormat:_e,scaleFactor:d};_=new XRWebGLBinding(l,n),v=_.createProjectionLayer(Re),l.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),F=new ts(v.textureWidth,v.textureHeight,{format:gi,type:Zi,depthTexture:new Hx(v.textureWidth,v.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}F.isXRRenderTarget=!0,this.setFoveation(m),g=null,u=await l.requestReferenceSpace(h),Le.setContext(l),Le.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function pe(Z){for(let he=0;he<Z.removed.length;he++){const Me=Z.removed[he],_e=N.indexOf(Me);_e>=0&&(N[_e]=null,D[_e].disconnect(Me))}for(let he=0;he<Z.added.length;he++){const Me=Z.added[he];let _e=N.indexOf(Me);if(_e===-1){for(let Fe=0;Fe<D.length;Fe++)if(Fe>=N.length){N.push(Me),_e=Fe;break}else if(N[Fe]===null){N[Fe]=Me,_e=Fe;break}if(_e===-1)break}const Re=D[_e];Re&&Re.connect(Me)}}const H=new ne,le=new ne;function I(Z,he,Me){H.setFromMatrixPosition(he.matrixWorld),le.setFromMatrixPosition(Me.matrixWorld);const _e=H.distanceTo(le),Re=he.projectionMatrix.elements,Fe=Me.projectionMatrix.elements,Ze=Re[14]/(Re[10]-1),Mt=Re[14]/(Re[10]+1),dt=(Re[9]+1)/Re[5],Pt=(Re[9]-1)/Re[5],q=(Re[8]-1)/Re[0],Yt=(Fe[8]+1)/Fe[0],ut=Ze*q,ot=Ze*Yt,Ye=_e/(-q+Yt),_t=Ye*-q;if(he.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(_t),Z.translateZ(Ye),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Re[10]===-1)Z.projectionMatrix.copy(he.projectionMatrix),Z.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const We=Ze+Ye,L=Mt+Ye,T=ut-_t,R=ot+(_e-_t),ce=dt*Mt/L*We,xe=Pt*Mt/L*We;Z.projectionMatrix.makePerspective(T,R,ce,xe,We,L),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ue(Z,he){he===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(he.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(l===null)return;let he=Z.near,Me=Z.far;b.texture!==null&&(b.depthNear>0&&(he=b.depthNear),b.depthFar>0&&(Me=b.depthFar)),C.near=G.near=j.near=he,C.far=G.far=j.far=Me,(V!==C.near||se!==C.far)&&(l.updateRenderState({depthNear:C.near,depthFar:C.far}),V=C.near,se=C.far),j.layers.mask=Z.layers.mask|2,G.layers.mask=Z.layers.mask|4,C.layers.mask=j.layers.mask|G.layers.mask;const _e=Z.parent,Re=C.cameras;ue(C,_e);for(let Fe=0;Fe<Re.length;Fe++)ue(Re[Fe],_e);Re.length===2?I(C,j,G):C.projectionMatrix.copy(j.projectionMatrix),ie(Z,C,_e)};function ie(Z,he,Me){Me===null?Z.matrix.copy(he.matrixWorld):(Z.matrix.copy(Me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(he.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(he.projectionMatrix),Z.projectionMatrixInverse.copy(he.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Wu*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(v===null&&E===null))return m},this.setFoveation=function(Z){m=Z,v!==null&&(v.fixedFoveation=Z),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=Z)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(C)};let k=null;function te(Z,he){if(S=he.getViewerPose(g||u),w=he,S!==null){const Me=S.views;E!==null&&(e.setRenderTargetFramebuffer(F,E.framebuffer),e.setRenderTarget(F));let _e=!1;Me.length!==C.cameras.length&&(C.cameras.length=0,_e=!0);for(let Fe=0;Fe<Me.length;Fe++){const Ze=Me[Fe];let Mt=null;if(E!==null)Mt=E.getViewport(Ze);else{const Pt=_.getViewSubImage(v,Ze);Mt=Pt.viewport,Fe===0&&(e.setRenderTargetTextures(F,Pt.colorTexture,v.ignoreDepthValues?void 0:Pt.depthStencilTexture),e.setRenderTarget(F))}let dt=P[Fe];dt===void 0&&(dt=new ni,dt.layers.enable(Fe),dt.viewport=new qt,P[Fe]=dt),dt.matrix.fromArray(Ze.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(Ze.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Fe===0&&(C.matrix.copy(dt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),_e===!0&&C.cameras.push(dt)}const Re=l.enabledFeatures;if(Re&&Re.includes("depth-sensing")){const Fe=_.getDepthInformation(Me[0]);Fe&&Fe.isValid&&Fe.texture&&b.init(e,Fe,l.renderState)}}for(let Me=0;Me<D.length;Me++){const _e=N[Me],Re=D[Me];_e!==null&&Re!==void 0&&Re.update(_e,he,g||u)}k&&k(Z,he),he.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:he}),w=null}const Le=new zx;Le.setAnimationLoop(te),this.setAnimationLoop=function(Z){k=Z},this.dispose=function(){}}}const qr=new Pi,QE=new Ht;function JE(s,e){function n(y,p){y.matrixAutoUpdate===!0&&y.updateMatrix(),p.value.copy(y.matrix)}function r(y,p){p.color.getRGB(y.fogColor.value,jx(s)),p.isFog?(y.fogNear.value=p.near,y.fogFar.value=p.far):p.isFogExp2&&(y.fogDensity.value=p.density)}function l(y,p,F,D,N){p.isMeshBasicMaterial||p.isMeshLambertMaterial?d(y,p):p.isMeshToonMaterial?(d(y,p),_(y,p)):p.isMeshPhongMaterial?(d(y,p),S(y,p)):p.isMeshStandardMaterial?(d(y,p),v(y,p),p.isMeshPhysicalMaterial&&E(y,p,N)):p.isMeshMatcapMaterial?(d(y,p),w(y,p)):p.isMeshDepthMaterial?d(y,p):p.isMeshDistanceMaterial?(d(y,p),b(y,p)):p.isMeshNormalMaterial?d(y,p):p.isLineBasicMaterial?(u(y,p),p.isLineDashedMaterial&&h(y,p)):p.isPointsMaterial?m(y,p,F,D):p.isSpriteMaterial?g(y,p):p.isShadowMaterial?(y.color.value.copy(p.color),y.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function d(y,p){y.opacity.value=p.opacity,p.color&&y.diffuse.value.copy(p.color),p.emissive&&y.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(y.map.value=p.map,n(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,n(p.alphaMap,y.alphaMapTransform)),p.bumpMap&&(y.bumpMap.value=p.bumpMap,n(p.bumpMap,y.bumpMapTransform),y.bumpScale.value=p.bumpScale,p.side===kn&&(y.bumpScale.value*=-1)),p.normalMap&&(y.normalMap.value=p.normalMap,n(p.normalMap,y.normalMapTransform),y.normalScale.value.copy(p.normalScale),p.side===kn&&y.normalScale.value.negate()),p.displacementMap&&(y.displacementMap.value=p.displacementMap,n(p.displacementMap,y.displacementMapTransform),y.displacementScale.value=p.displacementScale,y.displacementBias.value=p.displacementBias),p.emissiveMap&&(y.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,y.emissiveMapTransform)),p.specularMap&&(y.specularMap.value=p.specularMap,n(p.specularMap,y.specularMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest);const F=e.get(p),D=F.envMap,N=F.envMapRotation;D&&(y.envMap.value=D,qr.copy(N),qr.x*=-1,qr.y*=-1,qr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),y.envMapRotation.value.setFromMatrix4(QE.makeRotationFromEuler(qr)),y.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=p.reflectivity,y.ior.value=p.ior,y.refractionRatio.value=p.refractionRatio),p.lightMap&&(y.lightMap.value=p.lightMap,y.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,y.lightMapTransform)),p.aoMap&&(y.aoMap.value=p.aoMap,y.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,y.aoMapTransform))}function u(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,p.map&&(y.map.value=p.map,n(p.map,y.mapTransform))}function h(y,p){y.dashSize.value=p.dashSize,y.totalSize.value=p.dashSize+p.gapSize,y.scale.value=p.scale}function m(y,p,F,D){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.size.value=p.size*F,y.scale.value=D*.5,p.map&&(y.map.value=p.map,n(p.map,y.uvTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,n(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function g(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.rotation.value=p.rotation,p.map&&(y.map.value=p.map,n(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,n(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function S(y,p){y.specular.value.copy(p.specular),y.shininess.value=Math.max(p.shininess,1e-4)}function _(y,p){p.gradientMap&&(y.gradientMap.value=p.gradientMap)}function v(y,p){y.metalness.value=p.metalness,p.metalnessMap&&(y.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,y.metalnessMapTransform)),y.roughness.value=p.roughness,p.roughnessMap&&(y.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,y.roughnessMapTransform)),p.envMap&&(y.envMapIntensity.value=p.envMapIntensity)}function E(y,p,F){y.ior.value=p.ior,p.sheen>0&&(y.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),y.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(y.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,y.sheenColorMapTransform)),p.sheenRoughnessMap&&(y.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,y.sheenRoughnessMapTransform))),p.clearcoat>0&&(y.clearcoat.value=p.clearcoat,y.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(y.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,y.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(y.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kn&&y.clearcoatNormalScale.value.negate())),p.dispersion>0&&(y.dispersion.value=p.dispersion),p.iridescence>0&&(y.iridescence.value=p.iridescence,y.iridescenceIOR.value=p.iridescenceIOR,y.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(y.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,y.iridescenceMapTransform)),p.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),p.transmission>0&&(y.transmission.value=p.transmission,y.transmissionSamplerMap.value=F.texture,y.transmissionSamplerSize.value.set(F.width,F.height),p.transmissionMap&&(y.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,y.transmissionMapTransform)),y.thickness.value=p.thickness,p.thicknessMap&&(y.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=p.attenuationDistance,y.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(y.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(y.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=p.specularIntensity,y.specularColor.value.copy(p.specularColor),p.specularColorMap&&(y.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,y.specularColorMapTransform)),p.specularIntensityMap&&(y.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,y.specularIntensityMapTransform))}function w(y,p){p.matcap&&(y.matcap.value=p.matcap)}function b(y,p){const F=e.get(p).light;y.referencePosition.value.setFromMatrixPosition(F.matrixWorld),y.nearDistance.value=F.shadow.camera.near,y.farDistance.value=F.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function eM(s,e,n,r){let l={},d={},u=[];const h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function m(F,D){const N=D.program;r.uniformBlockBinding(F,N)}function g(F,D){let N=l[F.id];N===void 0&&(w(F),N=S(F),l[F.id]=N,F.addEventListener("dispose",y));const Q=D.program;r.updateUBOMapping(F,Q);const O=e.render.frame;d[F.id]!==O&&(v(F),d[F.id]=O)}function S(F){const D=_();F.__bindingPointIndex=D;const N=s.createBuffer(),Q=F.__size,O=F.usage;return s.bindBuffer(s.UNIFORM_BUFFER,N),s.bufferData(s.UNIFORM_BUFFER,Q,O),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,D,N),N}function _(){for(let F=0;F<h;F++)if(u.indexOf(F)===-1)return u.push(F),F;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(F){const D=l[F.id],N=F.uniforms,Q=F.__cache;s.bindBuffer(s.UNIFORM_BUFFER,D);for(let O=0,j=N.length;O<j;O++){const G=Array.isArray(N[O])?N[O]:[N[O]];for(let P=0,C=G.length;P<C;P++){const V=G[P];if(E(V,O,P,Q)===!0){const se=V.__offset,B=Array.isArray(V.value)?V.value:[V.value];let fe=0;for(let pe=0;pe<B.length;pe++){const H=B[pe],le=b(H);typeof H=="number"||typeof H=="boolean"?(V.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,se+fe,V.__data)):H.isMatrix3?(V.__data[0]=H.elements[0],V.__data[1]=H.elements[1],V.__data[2]=H.elements[2],V.__data[3]=0,V.__data[4]=H.elements[3],V.__data[5]=H.elements[4],V.__data[6]=H.elements[5],V.__data[7]=0,V.__data[8]=H.elements[6],V.__data[9]=H.elements[7],V.__data[10]=H.elements[8],V.__data[11]=0):(H.toArray(V.__data,fe),fe+=le.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,se,V.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function E(F,D,N,Q){const O=F.value,j=D+"_"+N;if(Q[j]===void 0)return typeof O=="number"||typeof O=="boolean"?Q[j]=O:Q[j]=O.clone(),!0;{const G=Q[j];if(typeof O=="number"||typeof O=="boolean"){if(G!==O)return Q[j]=O,!0}else if(G.equals(O)===!1)return G.copy(O),!0}return!1}function w(F){const D=F.uniforms;let N=0;const Q=16;for(let j=0,G=D.length;j<G;j++){const P=Array.isArray(D[j])?D[j]:[D[j]];for(let C=0,V=P.length;C<V;C++){const se=P[C],B=Array.isArray(se.value)?se.value:[se.value];for(let fe=0,pe=B.length;fe<pe;fe++){const H=B[fe],le=b(H),I=N%Q,ue=I%le.boundary,ie=I+ue;N+=ue,ie!==0&&Q-ie<le.storage&&(N+=Q-ie),se.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),se.__offset=N,N+=le.storage}}}const O=N%Q;return O>0&&(N+=Q-O),F.__size=N,F.__cache={},this}function b(F){const D={boundary:0,storage:0};return typeof F=="number"||typeof F=="boolean"?(D.boundary=4,D.storage=4):F.isVector2?(D.boundary=8,D.storage=8):F.isVector3||F.isColor?(D.boundary=16,D.storage=12):F.isVector4?(D.boundary=16,D.storage=16):F.isMatrix3?(D.boundary=48,D.storage=48):F.isMatrix4?(D.boundary=64,D.storage=64):F.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",F),D}function y(F){const D=F.target;D.removeEventListener("dispose",y);const N=u.indexOf(D.__bindingPointIndex);u.splice(N,1),s.deleteBuffer(l[D.id]),delete l[D.id],delete d[D.id]}function p(){for(const F in l)s.deleteBuffer(l[F]);u=[],l={},d={}}return{bind:m,update:g,dispose:p}}class tM{constructor(e={}){const{canvas:n=Hv(),context:r=null,depth:l=!0,stencil:d=!1,alpha:u=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:g=!1,powerPreference:S="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=u;const w=new Uint32Array(4),b=new Int32Array(4);let y=null,p=null;const F=[],D=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ti,this.toneMapping=Ar,this.toneMappingExposure=1;const N=this;let Q=!1,O=0,j=0,G=null,P=-1,C=null;const V=new qt,se=new qt;let B=null;const fe=new gt(0);let pe=0,H=n.width,le=n.height,I=1,ue=null,ie=null;const k=new qt(0,0,H,le),te=new qt(0,0,H,le);let Le=!1;const Z=new lf;let he=!1,Me=!1;const _e=new Ht,Re=new Ht,Fe=new ne,Ze=new qt,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function Pt(){return G===null?I:1}let q=r;function Yt(A,Y){return n.getContext(A,Y)}try{const A={alpha:!0,depth:l,stencil:d,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:g,powerPreference:S,failIfMajorPerformanceCaveat:_};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Zu}`),n.addEventListener("webglcontextlost",$,!1),n.addEventListener("webglcontextrestored",ge,!1),n.addEventListener("webglcontextcreationerror",ve,!1),q===null){const Y="webgl2";if(q=Yt(Y,A),q===null)throw Yt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ut,ot,Ye,_t,We,L,T,R,ce,xe,me,ze,Pe,ke,lt,be,Ue,Qe,tt,Oe,ht,it,bt,X;function De(){ut=new aS(q),ut.init(),it=new WE(q,ut),ot=new eS(q,ut,e,it),Ye=new VE(q,ut),ot.reverseDepthBuffer&&v&&Ye.buffers.depth.setReversed(!0),_t=new cS(q),We=new AE,L=new GE(q,ut,Ye,We,ot,it,_t),T=new nS(N),R=new sS(N),ce=new x_(q),bt=new Q1(q,ce),xe=new oS(q,ce,_t,bt),me=new uS(q,xe,ce,_t),tt=new dS(q,ot,L),be=new tS(We),ze=new TE(N,T,R,ut,ot,bt,be),Pe=new JE(N,We),ke=new CE,lt=new IE(ut),Qe=new Z1(N,T,R,Ye,me,E,m),Ue=new BE(N,me,ot),X=new eM(q,_t,ot,Ye),Oe=new J1(q,ut,_t),ht=new lS(q,ut,_t),_t.programs=ze.programs,N.capabilities=ot,N.extensions=ut,N.properties=We,N.renderLists=ke,N.shadowMap=Ue,N.state=Ye,N.info=_t}De();const de=new ZE(N,q);this.xr=de,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const A=ut.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ut.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(A){A!==void 0&&(I=A,this.setSize(H,le,!1))},this.getSize=function(A){return A.set(H,le)},this.setSize=function(A,Y,ae=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=A,le=Y,n.width=Math.floor(A*I),n.height=Math.floor(Y*I),ae===!0&&(n.style.width=A+"px",n.style.height=Y+"px"),this.setViewport(0,0,A,Y)},this.getDrawingBufferSize=function(A){return A.set(H*I,le*I).floor()},this.setDrawingBufferSize=function(A,Y,ae){H=A,le=Y,I=ae,n.width=Math.floor(A*ae),n.height=Math.floor(Y*ae),this.setViewport(0,0,A,Y)},this.getCurrentViewport=function(A){return A.copy(V)},this.getViewport=function(A){return A.copy(k)},this.setViewport=function(A,Y,ae,oe){A.isVector4?k.set(A.x,A.y,A.z,A.w):k.set(A,Y,ae,oe),Ye.viewport(V.copy(k).multiplyScalar(I).round())},this.getScissor=function(A){return A.copy(te)},this.setScissor=function(A,Y,ae,oe){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,Y,ae,oe),Ye.scissor(se.copy(te).multiplyScalar(I).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(A){Ye.setScissorTest(Le=A)},this.setOpaqueSort=function(A){ue=A},this.setTransparentSort=function(A){ie=A},this.getClearColor=function(A){return A.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor.apply(Qe,arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha.apply(Qe,arguments)},this.clear=function(A=!0,Y=!0,ae=!0){let oe=0;if(A){let K=!1;if(G!==null){const Ne=G.texture.format;K=Ne===rf||Ne===nf||Ne===tf}if(K){const Ne=G.texture.type,Te=Ne===Zi||Ne===es||Ne===Va||Ne===$s||Ne===Ju||Ne===ef,Xe=Qe.getClearColor(),He=Qe.getClearAlpha(),rt=Xe.r,at=Xe.g,qe=Xe.b;Te?(w[0]=rt,w[1]=at,w[2]=qe,w[3]=He,q.clearBufferuiv(q.COLOR,0,w)):(b[0]=rt,b[1]=at,b[2]=qe,b[3]=He,q.clearBufferiv(q.COLOR,0,b))}else oe|=q.COLOR_BUFFER_BIT}Y&&(oe|=q.DEPTH_BUFFER_BIT),ae&&(oe|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",$,!1),n.removeEventListener("webglcontextrestored",ge,!1),n.removeEventListener("webglcontextcreationerror",ve,!1),ke.dispose(),lt.dispose(),We.dispose(),T.dispose(),R.dispose(),me.dispose(),bt.dispose(),X.dispose(),ze.dispose(),de.dispose(),de.removeEventListener("sessionstart",Jt),de.removeEventListener("sessionend",Mn),pn.stop()};function $(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Q=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),Q=!1;const A=_t.autoReset,Y=Ue.enabled,ae=Ue.autoUpdate,oe=Ue.needsUpdate,K=Ue.type;De(),_t.autoReset=A,Ue.enabled=Y,Ue.autoUpdate=ae,Ue.needsUpdate=oe,Ue.type=K}function ve(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ce(A){const Y=A.target;Y.removeEventListener("dispose",Ce),ct(Y)}function ct(A){St(A),We.remove(A)}function St(A){const Y=We.get(A).programs;Y!==void 0&&(Y.forEach(function(ae){ze.releaseProgram(ae)}),A.isShaderMaterial&&ze.releaseShaderCache(A))}this.renderBufferDirect=function(A,Y,ae,oe,K,Ne){Y===null&&(Y=Mt);const Te=K.isMesh&&K.matrixWorld.determinant()<0,Xe=Qa(A,Y,ae,oe,K);Ye.setMaterial(oe,Te);let He=ae.index,rt=1;if(oe.wireframe===!0){if(He=xe.getWireframeAttribute(ae),He===void 0)return;rt=2}const at=ae.drawRange,qe=ae.attributes.position;let Et=at.start*rt,Lt=(at.start+at.count)*rt;Ne!==null&&(Et=Math.max(Et,Ne.start*rt),Lt=Math.min(Lt,(Ne.start+Ne.count)*rt)),He!==null?(Et=Math.max(Et,0),Lt=Math.min(Lt,He.count)):qe!=null&&(Et=Math.max(Et,0),Lt=Math.min(Lt,qe.count));const yt=Lt-Et;if(yt<0||yt===1/0)return;bt.setup(K,oe,Xe,ae,He);let mn,ft=Oe;if(He!==null&&(mn=ce.get(He),ft=ht,ft.setIndex(mn)),K.isMesh)oe.wireframe===!0?(Ye.setLineWidth(oe.wireframeLinewidth*Pt()),ft.setMode(q.LINES)):ft.setMode(q.TRIANGLES);else if(K.isLine){let Ke=oe.linewidth;Ke===void 0&&(Ke=1),Ye.setLineWidth(Ke*Pt()),K.isLineSegments?ft.setMode(q.LINES):K.isLineLoop?ft.setMode(q.LINE_LOOP):ft.setMode(q.LINE_STRIP)}else K.isPoints?ft.setMode(q.POINTS):K.isSprite&&ft.setMode(q.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)ft.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))ft.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Ke=K._multiDrawStarts,si=K._multiDrawCounts,Nt=K._multiDrawCount,xn=He?ce.get(He).bytesPerElement:1,ai=We.get(oe).currentProgram.getUniforms();for(let en=0;en<Nt;en++)ai.setValue(q,"_gl_DrawID",en),ft.render(Ke[en]/xn,si[en])}else if(K.isInstancedMesh)ft.renderInstances(Et,yt,K.count);else if(ae.isInstancedBufferGeometry){const Ke=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,si=Math.min(ae.instanceCount,Ke);ft.renderInstances(Et,yt,si)}else ft.render(Et,yt)};function nt(A,Y,ae){A.transparent===!0&&A.side===Ni&&A.forceSinglePass===!1?(A.side=kn,A.needsUpdate=!0,ns(A,Y,ae),A.side=Nr,A.needsUpdate=!0,ns(A,Y,ae),A.side=Ni):ns(A,Y,ae)}this.compile=function(A,Y,ae=null){ae===null&&(ae=A),p=lt.get(ae),p.init(Y),D.push(p),ae.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),A!==ae&&A.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();const oe=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Ne=K.material;if(Ne)if(Array.isArray(Ne))for(let Te=0;Te<Ne.length;Te++){const Xe=Ne[Te];nt(Xe,ae,K),oe.add(Xe)}else nt(Ne,ae,K),oe.add(Ne)}),D.pop(),p=null,oe},this.compileAsync=function(A,Y,ae=null){const oe=this.compile(A,Y,ae);return new Promise(K=>{function Ne(){if(oe.forEach(function(Te){We.get(Te).currentProgram.isReady()&&oe.delete(Te)}),oe.size===0){K(A);return}setTimeout(Ne,10)}ut.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Dt=null;function At(A){Dt&&Dt(A)}function Jt(){pn.stop()}function Mn(){pn.start()}const pn=new zx;pn.setAnimationLoop(At),typeof self<"u"&&pn.setContext(self),this.setAnimationLoop=function(A){Dt=A,de.setAnimationLoop(A),A===null?pn.stop():pn.start()},de.addEventListener("sessionstart",Jt),de.addEventListener("sessionend",Mn),this.render=function(A,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(Y),Y=de.getCamera()),A.isScene===!0&&A.onBeforeRender(N,A,Y,G),p=lt.get(A,D.length),p.init(Y),D.push(p),Re.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Z.setFromProjectionMatrix(Re),Me=this.localClippingEnabled,he=be.init(this.clippingPlanes,Me),y=ke.get(A,F.length),y.init(),F.push(y),de.enabled===!0&&de.isPresenting===!0){const Ne=N.xr.getDepthSensingMesh();Ne!==null&&Wn(Ne,Y,-1/0,N.sortObjects)}Wn(A,Y,0,N.sortObjects),y.finish(),N.sortObjects===!0&&y.sort(ue,ie),dt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,dt&&Qe.addToRenderList(y,A),this.info.render.frame++,he===!0&&be.beginShadows();const ae=p.state.shadowsArray;Ue.render(ae,A,Y),he===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();const oe=y.opaque,K=y.transmissive;if(p.setupLights(),Y.isArrayCamera){const Ne=Y.cameras;if(K.length>0)for(let Te=0,Xe=Ne.length;Te<Xe;Te++){const He=Ne[Te];yi(oe,K,A,He)}dt&&Qe.render(A);for(let Te=0,Xe=Ne.length;Te<Xe;Te++){const He=Ne[Te];_i(y,A,He,He.viewport)}}else K.length>0&&yi(oe,K,A,Y),dt&&Qe.render(A),_i(y,A,Y);G!==null&&(L.updateMultisampleRenderTarget(G),L.updateRenderTargetMipmap(G)),A.isScene===!0&&A.onAfterRender(N,A,Y),bt.resetDefaultState(),P=-1,C=null,D.pop(),D.length>0?(p=D[D.length-1],he===!0&&be.setGlobalState(N.clippingPlanes,p.state.camera)):p=null,F.pop(),F.length>0?y=F[F.length-1]:y=null};function Wn(A,Y,ae,oe){if(A.visible===!1)return;if(A.layers.test(Y.layers)){if(A.isGroup)ae=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Y);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Z.intersectsSprite(A)){oe&&Ze.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Re);const Te=me.update(A),Xe=A.material;Xe.visible&&y.push(A,Te,Xe,ae,Ze.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Z.intersectsObject(A))){const Te=me.update(A),Xe=A.material;if(oe&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ze.copy(A.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Ze.copy(Te.boundingSphere.center)),Ze.applyMatrix4(A.matrixWorld).applyMatrix4(Re)),Array.isArray(Xe)){const He=Te.groups;for(let rt=0,at=He.length;rt<at;rt++){const qe=He[rt],Et=Xe[qe.materialIndex];Et&&Et.visible&&y.push(A,Te,Et,ae,Ze.z,qe)}}else Xe.visible&&y.push(A,Te,Xe,ae,Ze.z,null)}}const Ne=A.children;for(let Te=0,Xe=Ne.length;Te<Xe;Te++)Wn(Ne[Te],Y,ae,oe)}function _i(A,Y,ae,oe){const K=A.opaque,Ne=A.transmissive,Te=A.transparent;p.setupLightsView(ae),he===!0&&be.setGlobalState(N.clippingPlanes,ae),oe&&Ye.viewport(V.copy(oe)),K.length>0&&Qi(K,Y,ae),Ne.length>0&&Qi(Ne,Y,ae),Te.length>0&&Qi(Te,Y,ae),Ye.buffers.depth.setTest(!0),Ye.buffers.depth.setMask(!0),Ye.buffers.color.setMask(!0),Ye.setPolygonOffset(!1)}function yi(A,Y,ae,oe){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[oe.id]===void 0&&(p.state.transmissionRenderTarget[oe.id]=new ts(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?Wa:Zi,minFilter:Jr,samples:4,stencilBuffer:d,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Tt.workingColorSpace}));const Ne=p.state.transmissionRenderTarget[oe.id],Te=oe.viewport||V;Ne.setSize(Te.z,Te.w);const Xe=N.getRenderTarget();N.setRenderTarget(Ne),N.getClearColor(fe),pe=N.getClearAlpha(),pe<1&&N.setClearColor(16777215,.5),N.clear(),dt&&Qe.render(ae);const He=N.toneMapping;N.toneMapping=Ar;const rt=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),p.setupLightsView(oe),he===!0&&be.setGlobalState(N.clippingPlanes,oe),Qi(A,ae,oe),L.updateMultisampleRenderTarget(Ne),L.updateRenderTargetMipmap(Ne),ut.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let qe=0,Et=Y.length;qe<Et;qe++){const Lt=Y[qe],yt=Lt.object,mn=Lt.geometry,ft=Lt.material,Ke=Lt.group;if(ft.side===Ni&&yt.layers.test(oe.layers)){const si=ft.side;ft.side=kn,ft.needsUpdate=!0,Ka(yt,ae,oe,mn,ft,Ke),ft.side=si,ft.needsUpdate=!0,at=!0}}at===!0&&(L.updateMultisampleRenderTarget(Ne),L.updateRenderTargetMipmap(Ne))}N.setRenderTarget(Xe),N.setClearColor(fe,pe),rt!==void 0&&(oe.viewport=rt),N.toneMapping=He}function Qi(A,Y,ae){const oe=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,Ne=A.length;K<Ne;K++){const Te=A[K],Xe=Te.object,He=Te.geometry,rt=oe===null?Te.material:oe,at=Te.group;Xe.layers.test(ae.layers)&&Ka(Xe,Y,ae,He,rt,at)}}function Ka(A,Y,ae,oe,K,Ne){A.onBeforeRender(N,Y,ae,oe,K,Ne),A.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(N,Y,ae,oe,A,Ne),K.transparent===!0&&K.side===Ni&&K.forceSinglePass===!1?(K.side=kn,K.needsUpdate=!0,N.renderBufferDirect(ae,Y,oe,K,A,Ne),K.side=Nr,K.needsUpdate=!0,N.renderBufferDirect(ae,Y,oe,K,A,Ne),K.side=Ni):N.renderBufferDirect(ae,Y,oe,K,A,Ne),A.onAfterRender(N,Y,ae,oe,K,Ne)}function ns(A,Y,ae){Y.isScene!==!0&&(Y=Mt);const oe=We.get(A),K=p.state.lights,Ne=p.state.shadowsArray,Te=K.state.version,Xe=ze.getParameters(A,K.state,Ne,Y,ae),He=ze.getProgramCacheKey(Xe);let rt=oe.programs;oe.environment=A.isMeshStandardMaterial?Y.environment:null,oe.fog=Y.fog,oe.envMap=(A.isMeshStandardMaterial?R:T).get(A.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&A.envMap===null?Y.environmentRotation:A.envMapRotation,rt===void 0&&(A.addEventListener("dispose",Ce),rt=new Map,oe.programs=rt);let at=rt.get(He);if(at!==void 0){if(oe.currentProgram===at&&oe.lightsStateVersion===Te)return Si(A,Xe),at}else Xe.uniforms=ze.getUniforms(A),A.onBeforeCompile(Xe,N),at=ze.acquireProgram(Xe,He),rt.set(He,at),oe.uniforms=Xe.uniforms;const qe=oe.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(qe.clippingPlanes=be.uniform),Si(A,Xe),oe.needsLights=Hl(A),oe.lightsStateVersion=Te,oe.needsLights&&(qe.ambientLightColor.value=K.state.ambient,qe.lightProbe.value=K.state.probe,qe.directionalLights.value=K.state.directional,qe.directionalLightShadows.value=K.state.directionalShadow,qe.spotLights.value=K.state.spot,qe.spotLightShadows.value=K.state.spotShadow,qe.rectAreaLights.value=K.state.rectArea,qe.ltc_1.value=K.state.rectAreaLTC1,qe.ltc_2.value=K.state.rectAreaLTC2,qe.pointLights.value=K.state.point,qe.pointLightShadows.value=K.state.pointShadow,qe.hemisphereLights.value=K.state.hemi,qe.directionalShadowMap.value=K.state.directionalShadowMap,qe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,qe.spotShadowMap.value=K.state.spotShadowMap,qe.spotLightMatrix.value=K.state.spotLightMatrix,qe.spotLightMap.value=K.state.spotLightMap,qe.pointShadowMap.value=K.state.pointShadowMap,qe.pointShadowMatrix.value=K.state.pointShadowMatrix),oe.currentProgram=at,oe.uniformsList=null,at}function Za(A){if(A.uniformsList===null){const Y=A.currentProgram.getUniforms();A.uniformsList=Ll.seqWithValue(Y.seq,A.uniforms)}return A.uniformsList}function Si(A,Y){const ae=We.get(A);ae.outputColorSpace=Y.outputColorSpace,ae.batching=Y.batching,ae.batchingColor=Y.batchingColor,ae.instancing=Y.instancing,ae.instancingColor=Y.instancingColor,ae.instancingMorph=Y.instancingMorph,ae.skinning=Y.skinning,ae.morphTargets=Y.morphTargets,ae.morphNormals=Y.morphNormals,ae.morphColors=Y.morphColors,ae.morphTargetsCount=Y.morphTargetsCount,ae.numClippingPlanes=Y.numClippingPlanes,ae.numIntersection=Y.numClipIntersection,ae.vertexAlphas=Y.vertexAlphas,ae.vertexTangents=Y.vertexTangents,ae.toneMapping=Y.toneMapping}function Qa(A,Y,ae,oe,K){Y.isScene!==!0&&(Y=Mt),L.resetTextureUnits();const Ne=Y.fog,Te=oe.isMeshStandardMaterial?Y.environment:null,Xe=G===null?N.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Zs,He=(oe.isMeshStandardMaterial?R:T).get(oe.envMap||Te),rt=oe.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,at=!!ae.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),qe=!!ae.morphAttributes.position,Et=!!ae.morphAttributes.normal,Lt=!!ae.morphAttributes.color;let yt=Ar;oe.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(yt=N.toneMapping);const mn=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,ft=mn!==void 0?mn.length:0,Ke=We.get(oe),si=p.state.lights;if(he===!0&&(Me===!0||A!==C)){const bn=A===C&&oe.id===P;be.setState(oe,A,bn)}let Nt=!1;oe.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==si.state.version||Ke.outputColorSpace!==Xe||K.isBatchedMesh&&Ke.batching===!1||!K.isBatchedMesh&&Ke.batching===!0||K.isBatchedMesh&&Ke.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Ke.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Ke.instancing===!1||!K.isInstancedMesh&&Ke.instancing===!0||K.isSkinnedMesh&&Ke.skinning===!1||!K.isSkinnedMesh&&Ke.skinning===!0||K.isInstancedMesh&&Ke.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ke.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ke.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ke.instancingMorph===!1&&K.morphTexture!==null||Ke.envMap!==He||oe.fog===!0&&Ke.fog!==Ne||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==be.numPlanes||Ke.numIntersection!==be.numIntersection)||Ke.vertexAlphas!==rt||Ke.vertexTangents!==at||Ke.morphTargets!==qe||Ke.morphNormals!==Et||Ke.morphColors!==Lt||Ke.toneMapping!==yt||Ke.morphTargetsCount!==ft)&&(Nt=!0):(Nt=!0,Ke.__version=oe.version);let xn=Ke.currentProgram;Nt===!0&&(xn=ns(oe,Y,K));let ai=!1,en=!1,Ei=!1;const jt=xn.getUniforms(),Xn=Ke.uniforms;if(Ye.useProgram(xn.program)&&(ai=!0,en=!0,Ei=!0),oe.id!==P&&(P=oe.id,en=!0),ai||C!==A){Ye.buffers.depth.getReversed()?(_e.copy(A.projectionMatrix),Wv(_e),Xv(_e),jt.setValue(q,"projectionMatrix",_e)):jt.setValue(q,"projectionMatrix",A.projectionMatrix),jt.setValue(q,"viewMatrix",A.matrixWorldInverse);const qn=jt.map.cameraPosition;qn!==void 0&&qn.setValue(q,Fe.setFromMatrixPosition(A.matrixWorld)),ot.logarithmicDepthBuffer&&jt.setValue(q,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&jt.setValue(q,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,en=!0,Ei=!0)}if(K.isSkinnedMesh){jt.setOptional(q,K,"bindMatrix"),jt.setOptional(q,K,"bindMatrixInverse");const bn=K.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),jt.setValue(q,"boneTexture",bn.boneTexture,L))}K.isBatchedMesh&&(jt.setOptional(q,K,"batchingTexture"),jt.setValue(q,"batchingTexture",K._matricesTexture,L),jt.setOptional(q,K,"batchingIdTexture"),jt.setValue(q,"batchingIdTexture",K._indirectTexture,L),jt.setOptional(q,K,"batchingColorTexture"),K._colorsTexture!==null&&jt.setValue(q,"batchingColorTexture",K._colorsTexture,L));const Li=ae.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&tt.update(K,ae,xn),(en||Ke.receiveShadow!==K.receiveShadow)&&(Ke.receiveShadow=K.receiveShadow,jt.setValue(q,"receiveShadow",K.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(Xn.envMap.value=He,Xn.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&Y.environment!==null&&(Xn.envMapIntensity.value=Y.environmentIntensity),en&&(jt.setValue(q,"toneMappingExposure",N.toneMappingExposure),Ke.needsLights&&Ja(Xn,Ei),Ne&&oe.fog===!0&&Pe.refreshFogUniforms(Xn,Ne),Pe.refreshMaterialUniforms(Xn,oe,I,le,p.state.transmissionRenderTarget[A.id]),Ll.upload(q,Za(Ke),Xn,L)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Ll.upload(q,Za(Ke),Xn,L),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&jt.setValue(q,"center",K.center),jt.setValue(q,"modelViewMatrix",K.modelViewMatrix),jt.setValue(q,"normalMatrix",K.normalMatrix),jt.setValue(q,"modelMatrix",K.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){const bn=oe.uniformsGroups;for(let qn=0,Nn=bn.length;qn<Nn;qn++){const eo=bn[qn];X.update(eo,xn),X.bind(eo,xn)}}return xn}function Ja(A,Y){A.ambientLightColor.needsUpdate=Y,A.lightProbe.needsUpdate=Y,A.directionalLights.needsUpdate=Y,A.directionalLightShadows.needsUpdate=Y,A.pointLights.needsUpdate=Y,A.pointLightShadows.needsUpdate=Y,A.spotLights.needsUpdate=Y,A.spotLightShadows.needsUpdate=Y,A.rectAreaLights.needsUpdate=Y,A.hemisphereLights.needsUpdate=Y}function Hl(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(A,Y,ae){We.get(A.texture).__webglTexture=Y,We.get(A.depthTexture).__webglTexture=ae;const oe=We.get(A);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=ae===void 0,oe.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,Y){const ae=We.get(A);ae.__webglFramebuffer=Y,ae.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(A,Y=0,ae=0){G=A,O=Y,j=ae;let oe=!0,K=null,Ne=!1,Te=!1;if(A){const He=We.get(A);if(He.__useDefaultFramebuffer!==void 0)Ye.bindFramebuffer(q.FRAMEBUFFER,null),oe=!1;else if(He.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(He.__hasExternalTextures)L.rebindTextures(A,We.get(A.texture).__webglTexture,We.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const qe=A.depthTexture;if(He.__boundDepthTexture!==qe){if(qe!==null&&We.has(qe)&&(A.width!==qe.image.width||A.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const rt=A.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(Te=!0);const at=We.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(at[Y])?K=at[Y][ae]:K=at[Y],Ne=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?K=We.get(A).__webglMultisampledFramebuffer:Array.isArray(at)?K=at[ae]:K=at,V.copy(A.viewport),se.copy(A.scissor),B=A.scissorTest}else V.copy(k).multiplyScalar(I).floor(),se.copy(te).multiplyScalar(I).floor(),B=Le;if(Ye.bindFramebuffer(q.FRAMEBUFFER,K)&&oe&&Ye.drawBuffers(A,K),Ye.viewport(V),Ye.scissor(se),Ye.setScissorTest(B),Ne){const He=We.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Y,He.__webglTexture,ae)}else if(Te){const He=We.get(A.texture),rt=Y||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,He.__webglTexture,ae||0,rt)}P=-1},this.readRenderTargetPixels=function(A,Y,ae,oe,K,Ne,Te){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=We.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(Xe=Xe[Te]),Xe){Ye.bindFramebuffer(q.FRAMEBUFFER,Xe);try{const He=A.texture,rt=He.format,at=He.type;if(!ot.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=A.width-oe&&ae>=0&&ae<=A.height-K&&q.readPixels(Y,ae,oe,K,it.convert(rt),it.convert(at),Ne)}finally{const He=G!==null?We.get(G).__webglFramebuffer:null;Ye.bindFramebuffer(q.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,Y,ae,oe,K,Ne,Te){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=We.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(Xe=Xe[Te]),Xe){const He=A.texture,rt=He.format,at=He.type;if(!ot.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=A.width-oe&&ae>=0&&ae<=A.height-K){Ye.bindFramebuffer(q.FRAMEBUFFER,Xe);const qe=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,qe),q.bufferData(q.PIXEL_PACK_BUFFER,Ne.byteLength,q.STREAM_READ),q.readPixels(Y,ae,oe,K,it.convert(rt),it.convert(at),0);const Et=G!==null?We.get(G).__webglFramebuffer:null;Ye.bindFramebuffer(q.FRAMEBUFFER,Et);const Lt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Gv(q,Lt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,qe),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ne),q.deleteBuffer(qe),q.deleteSync(Lt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,Y=null,ae=0){A.isTexture!==!0&&(Ba("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,A=arguments[1]);const oe=Math.pow(2,-ae),K=Math.floor(A.image.width*oe),Ne=Math.floor(A.image.height*oe),Te=Y!==null?Y.x:0,Xe=Y!==null?Y.y:0;L.setTexture2D(A,0),q.copyTexSubImage2D(q.TEXTURE_2D,ae,0,0,Te,Xe,K,Ne),Ye.unbindTexture()},this.copyTextureToTexture=function(A,Y,ae=null,oe=null,K=0){A.isTexture!==!0&&(Ba("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,A=arguments[1],Y=arguments[2],K=arguments[3]||0,ae=null);let Ne,Te,Xe,He,rt,at,qe,Et,Lt;const yt=A.isCompressedTexture?A.mipmaps[K]:A.image;ae!==null?(Ne=ae.max.x-ae.min.x,Te=ae.max.y-ae.min.y,Xe=ae.isBox3?ae.max.z-ae.min.z:1,He=ae.min.x,rt=ae.min.y,at=ae.isBox3?ae.min.z:0):(Ne=yt.width,Te=yt.height,Xe=yt.depth||1,He=0,rt=0,at=0),oe!==null?(qe=oe.x,Et=oe.y,Lt=oe.z):(qe=0,Et=0,Lt=0);const mn=it.convert(Y.format),ft=it.convert(Y.type);let Ke;Y.isData3DTexture?(L.setTexture3D(Y,0),Ke=q.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(L.setTexture2DArray(Y,0),Ke=q.TEXTURE_2D_ARRAY):(L.setTexture2D(Y,0),Ke=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Y.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,Y.unpackAlignment);const si=q.getParameter(q.UNPACK_ROW_LENGTH),Nt=q.getParameter(q.UNPACK_IMAGE_HEIGHT),xn=q.getParameter(q.UNPACK_SKIP_PIXELS),ai=q.getParameter(q.UNPACK_SKIP_ROWS),en=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,yt.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,yt.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,He),q.pixelStorei(q.UNPACK_SKIP_ROWS,rt),q.pixelStorei(q.UNPACK_SKIP_IMAGES,at);const Ei=A.isDataArrayTexture||A.isData3DTexture,jt=Y.isDataArrayTexture||Y.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const Xn=We.get(A),Li=We.get(Y),bn=We.get(Xn.__renderTarget),qn=We.get(Li.__renderTarget);Ye.bindFramebuffer(q.READ_FRAMEBUFFER,bn.__webglFramebuffer),Ye.bindFramebuffer(q.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let Nn=0;Nn<Xe;Nn++)Ei&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,We.get(A).__webglTexture,K,at+Nn),A.isDepthTexture?(jt&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,We.get(Y).__webglTexture,K,Lt+Nn),q.blitFramebuffer(He,rt,Ne,Te,qe,Et,Ne,Te,q.DEPTH_BUFFER_BIT,q.NEAREST)):jt?q.copyTexSubImage3D(Ke,K,qe,Et,Lt+Nn,He,rt,Ne,Te):q.copyTexSubImage2D(Ke,K,qe,Et,Lt+Nn,He,rt,Ne,Te);Ye.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ye.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else jt?A.isDataTexture||A.isData3DTexture?q.texSubImage3D(Ke,K,qe,Et,Lt,Ne,Te,Xe,mn,ft,yt.data):Y.isCompressedArrayTexture?q.compressedTexSubImage3D(Ke,K,qe,Et,Lt,Ne,Te,Xe,mn,yt.data):q.texSubImage3D(Ke,K,qe,Et,Lt,Ne,Te,Xe,mn,ft,yt):A.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,K,qe,Et,Ne,Te,mn,ft,yt.data):A.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,K,qe,Et,yt.width,yt.height,mn,yt.data):q.texSubImage2D(q.TEXTURE_2D,K,qe,Et,Ne,Te,mn,ft,yt);q.pixelStorei(q.UNPACK_ROW_LENGTH,si),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Nt),q.pixelStorei(q.UNPACK_SKIP_PIXELS,xn),q.pixelStorei(q.UNPACK_SKIP_ROWS,ai),q.pixelStorei(q.UNPACK_SKIP_IMAGES,en),K===0&&Y.generateMipmaps&&q.generateMipmap(Ke),Ye.unbindTexture()},this.copyTextureToTexture3D=function(A,Y,ae=null,oe=null,K=0){return A.isTexture!==!0&&(Ba("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,oe=arguments[1]||null,A=arguments[2],Y=arguments[3],K=arguments[4]||0),Ba('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,Y,ae,oe,K)},this.initRenderTarget=function(A){We.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),Ye.unbindTexture()},this.resetState=function(){O=0,j=0,G=null,Ye.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=Tt._getDrawingBufferColorSpace(e),n.unpackColorSpace=Tt._getUnpackColorSpace()}}class df{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new gt(e),this.density=n}clone(){return new df(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class nM extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class $x extends Js{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ul=new ne,kl=new ne,Wm=new Ht,ja=new sf,wl=new Bl,nu=new ne,Xm=new ne;class iM extends hn{constructor(e=new ri,n=new $x){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,r=[0];for(let l=1,d=n.count;l<d;l++)Ul.fromBufferAttribute(n,l-1),kl.fromBufferAttribute(n,l),r[l]=r[l-1],r[l]+=Ul.distanceTo(kl);e.setAttribute("lineDistance",new Qt(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const r=this.geometry,l=this.matrixWorld,d=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),wl.copy(r.boundingSphere),wl.applyMatrix4(l),wl.radius+=d,e.ray.intersectsSphere(wl)===!1)return;Wm.copy(l).invert(),ja.copy(e.ray).applyMatrix4(Wm);const h=d/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,g=this.isLineSegments?2:1,S=r.index,v=r.attributes.position;if(S!==null){const E=Math.max(0,u.start),w=Math.min(S.count,u.start+u.count);for(let b=E,y=w-1;b<y;b+=g){const p=S.getX(b),F=S.getX(b+1),D=Tl(this,e,ja,m,p,F);D&&n.push(D)}if(this.isLineLoop){const b=S.getX(w-1),y=S.getX(E),p=Tl(this,e,ja,m,b,y);p&&n.push(p)}}else{const E=Math.max(0,u.start),w=Math.min(v.count,u.start+u.count);for(let b=E,y=w-1;b<y;b+=g){const p=Tl(this,e,ja,m,b,b+1);p&&n.push(p)}if(this.isLineLoop){const b=Tl(this,e,ja,m,w-1,E);b&&n.push(b)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const l=n[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let d=0,u=l.length;d<u;d++){const h=l[d].name||String(d);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=d}}}}}function Tl(s,e,n,r,l,d){const u=s.geometry.attributes.position;if(Ul.fromBufferAttribute(u,l),kl.fromBufferAttribute(u,d),n.distanceSqToSegment(Ul,kl,nu,Xm)>r)return;nu.applyMatrix4(s.matrixWorld);const m=e.ray.origin.distanceTo(nu);if(!(m<e.near||m>e.far))return{distance:m,point:Xm.clone().applyMatrix4(s.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:s}}const qm=new ne,$m=new ne;class rM extends iM{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,r=[];for(let l=0,d=n.count;l<d;l+=2)qm.fromBufferAttribute(n,l),$m.fromBufferAttribute(n,l+1),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+qm.distanceTo($m);e.setAttribute("lineDistance",new Qt(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class uf extends ri{constructor(e=.5,n=1,r=32,l=1,d=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:r,phiSegments:l,thetaStart:d,thetaLength:u},r=Math.max(3,r),l=Math.max(1,l);const h=[],m=[],g=[],S=[];let _=e;const v=(n-e)/l,E=new ne,w=new Rt;for(let b=0;b<=l;b++){for(let y=0;y<=r;y++){const p=d+y/r*u;E.x=_*Math.cos(p),E.y=_*Math.sin(p),m.push(E.x,E.y,E.z),g.push(0,0,1),w.x=(E.x/n+1)/2,w.y=(E.y/n+1)/2,S.push(w.x,w.y)}_+=v}for(let b=0;b<l;b++){const y=b*(r+1);for(let p=0;p<r;p++){const F=p+y,D=F,N=F+r+1,Q=F+r+2,O=F+1;h.push(D,N,O),h.push(N,Q,O)}}this.setIndex(h),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(g,3)),this.setAttribute("uv",new Qt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uf(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ff extends ri{constructor(e=1,n=32,r=16,l=0,d=Math.PI*2,u=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:r,phiStart:l,phiLength:d,thetaStart:u,thetaLength:h},n=Math.max(3,Math.floor(n)),r=Math.max(2,Math.floor(r));const m=Math.min(u+h,Math.PI);let g=0;const S=[],_=new ne,v=new ne,E=[],w=[],b=[],y=[];for(let p=0;p<=r;p++){const F=[],D=p/r;let N=0;p===0&&u===0?N=.5/n:p===r&&m===Math.PI&&(N=-.5/n);for(let Q=0;Q<=n;Q++){const O=Q/n;_.x=-e*Math.cos(l+O*d)*Math.sin(u+D*h),_.y=e*Math.cos(u+D*h),_.z=e*Math.sin(l+O*d)*Math.sin(u+D*h),w.push(_.x,_.y,_.z),v.copy(_).normalize(),b.push(v.x,v.y,v.z),y.push(O+N,1-D),F.push(g++)}S.push(F)}for(let p=0;p<r;p++)for(let F=0;F<n;F++){const D=S[p][F+1],N=S[p][F],Q=S[p+1][F],O=S[p+1][F+1];(p!==0||u>0)&&E.push(D,N,O),(p!==r-1||m<Math.PI)&&E.push(N,Q,O)}this.setIndex(E),this.setAttribute("position",new Qt(w,3)),this.setAttribute("normal",new Qt(b,3)),this.setAttribute("uv",new Qt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ff(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class hf extends ri{constructor(e=1,n=.4,r=12,l=48,d=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:r,tubularSegments:l,arc:d},r=Math.floor(r),l=Math.floor(l);const u=[],h=[],m=[],g=[],S=new ne,_=new ne,v=new ne;for(let E=0;E<=r;E++)for(let w=0;w<=l;w++){const b=w/l*d,y=E/r*Math.PI*2;_.x=(e+n*Math.cos(y))*Math.cos(b),_.y=(e+n*Math.cos(y))*Math.sin(b),_.z=n*Math.sin(y),h.push(_.x,_.y,_.z),S.x=e*Math.cos(b),S.y=e*Math.sin(b),v.subVectors(_,S).normalize(),m.push(v.x,v.y,v.z),g.push(w/l),g.push(E/r)}for(let E=1;E<=r;E++)for(let w=1;w<=l;w++){const b=(l+1)*E+w-1,y=(l+1)*(E-1)+w-1,p=(l+1)*(E-1)+w,F=(l+1)*E+w;u.push(b,y,F),u.push(y,p,F)}this.setIndex(u),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(m,3)),this.setAttribute("uv",new Qt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hf(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class br extends Js{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rx,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Yx extends hn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}const iu=new Ht,Ym=new ne,Km=new ne;class sM{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lf,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,r=this.matrix;Ym.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ym),Km.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Km),n.updateMatrixWorld(),iu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(iu),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(iu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class aM extends sM{constructor(){super(new Vx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ru extends Yx{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new aM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class oM extends Yx{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}const Zm=new Ht;class lM{constructor(e,n,r=0,l=1/0){this.ray=new sf(e,n),this.near=r,this.far=l,this.camera=null,this.layers=new af,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Zm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zm),this}intersectObject(e,n=!0,r=[]){return qu(e,this,r,n),r.sort(Qm),r}intersectObjects(e,n=!0,r=[]){for(let l=0,d=e.length;l<d;l++)qu(e[l],this,r,n);return r.sort(Qm),r}}function Qm(s,e){return s.distance-e.distance}function qu(s,e,n,r){let l=!0;if(s.layers.test(e.layers)&&s.raycast(e,n)===!1&&(l=!1),l===!0&&r===!0){const d=s.children;for(let u=0,h=d.length;u<h;u++)qu(d[u],e,n,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zu);function Jm(s,e=0){let n=e;for(let r=0;r<s.length;r++)n=(n<<5)-n+s.charCodeAt(r),n|=0;return(n&2147483647)%1e4/1e4}const cM=({initialPackage:s,onClearInitialPackage:e})=>{const n=Ee.useRef(null),[r,l]=Ee.useState(null),[d,u]=Ee.useState(!0),[h,m]=Ee.useState("runtime_induced"),[g,S]=Ee.useState(400),[_,v]=Ee.useState(""),[E,w]=Ee.useState([]),[b,y]=Ee.useState(s||null),[p,F]=Ee.useState(null),[D,N]=Ee.useState(!1),[Q,O]=Ee.useState(null),[j,G]=Ee.useState("all"),P=Ee.useMemo(()=>r!=null&&r.nodes?r.nodes.filter(B=>B.is_positive).length:0,[r]),C=Ee.useMemo(()=>r!=null&&r.nodes?r.nodes.filter(B=>B.in_degree>=18).length:0,[r]);Ee.useEffect(()=>{u(!0),rn.get3DGraphData(h,g,b||void 0).then(B=>{l(B),u(!1)}).catch(B=>{console.error("Graph fetch failed:",B),u(!1)})},[h,g,b]),Ee.useEffect(()=>{b?rn.getPackageDetail(b).then(B=>F(B)).catch(()=>F(null)):F(null)},[b]);const V=B=>{const fe=B.target.value;v(fe),fe.trim().length>1?rn.searchPackages(fe).then(pe=>w(pe.results)).catch(()=>w([])):w([])},se=B=>{y(B),v(""),w([]),G("all"),e&&e()};return Ee.useEffect(()=>{if(D||!r||!n.current)return;const B=n.current,fe=B.clientWidth,pe=B.clientHeight,H=new nM;H.background=new gt(16317180),H.fog=new df(16317180,.0012);const le=new ni(55,fe/pe,.1,2500);le.position.set(0,0,420);const I=new oM(14870768,2);H.add(I);const ue=new ru(16777215,2.2);ue.position.set(200,350,400),H.add(ue);const ie=new ru(6514417,1.2);ie.position.set(-350,-250,-250),H.add(ie);const k=new ru(3718648,.9);k.position.set(100,-300,200),H.add(k);const te=new tM({antialias:!0,powerPreference:"high-performance"});te.setSize(fe,pe),te.setPixelRatio(Math.min(window.devicePixelRatio,2)),B.innerHTML="",B.appendChild(te.domElement);const Le=r.nodes,Z=r.links,he=new Map,Me=new Set,_e=new Set;b&&Z.forEach($=>{$.source===b&&Me.add($.target),$.target===b&&_e.add($.source)});const Re=Le.length;Le.forEach(($,ge)=>{const Ce=60+ge/Math.max(1,Re-1)*260,ct=Jm($.id,1),St=Jm($.id,2),nt=Math.acos(2*ct-1),Dt=2*Math.PI*St;let At=Math.max(2.2,Math.min(8.5,1.8+Math.log($.in_degree+1)*2.2));$.is_positive&&(At=Math.max(8,At)),$.id===b&&(At=11),he.set($.id,{x:Ce*Math.sin(nt)*Math.cos(Dt),y:Ce*Math.sin(nt)*Math.sin(Dt),z:Ce*Math.cos(nt),node:$,scale:At})});const Fe=Array.from(he.values());for(let $=0;$<25;$++){for(let ge=0;ge<Fe.length;ge++){const ve=Math.min(Fe.length,ge+20);for(let Ce=ge+1;Ce<ve;Ce++){const ct=Fe[ge],St=Fe[Ce],nt=St.x-ct.x,Dt=St.y-ct.y,At=St.z-ct.z,Jt=nt*nt+Dt*Dt+At*At+80,Mn=180/Jt,pn=Math.sqrt(Jt),Wn=nt/pn*Mn,_i=Dt/pn*Mn,yi=At/pn*Mn;ct.x-=Wn,ct.y-=_i,ct.z-=yi,St.x+=Wn,St.y+=_i,St.z+=yi}}Z.forEach(ge=>{const ve=he.get(ge.source),Ce=he.get(ge.target);if(ve&&Ce){const ct=Ce.x-ve.x,St=Ce.y-ve.y,nt=Ce.z-ve.z,Dt=Math.sqrt(ct*ct+St*St+nt*nt)+.1,At=(Dt-45)*.04,Jt=ct/Dt*At,Mn=St/Dt*At,pn=nt/Dt*At;ve.x+=Jt,ve.y+=Mn,ve.z+=pn,Ce.x-=Jt,Ce.y-=Mn,Ce.z-=pn}})}const Ze=new ff(1,16,16),Mt=[],dt=new br({color:14427686,roughness:.22,metalness:.2,emissive:4524554}),Pt=new br({color:5195493,roughness:.25,metalness:.25,emissive:1973067}),q=new br({color:165063,roughness:.3,metalness:.1}),Yt=new br({color:9647082,roughness:.3,metalness:.1}),ut=new br({color:6583435,roughness:.45,metalness:.15}),ot=new br({color:13358561,roughness:.85,transparent:!0,opacity:.35});he.forEach(($,ge)=>{let ve=ut;const Ce=ge===b,ct=Me.has(ge),St=_e.has(ge);b?Ce?ve=new br({color:$.node.is_positive?14427686:4405450,roughness:.15,metalness:.3,emissive:$.node.is_positive?10033947:3223169}):$.node.is_positive?ve=dt:j==="dependencies"?ve=ct?q:ot:j==="dependents"?ve=St?Yt:ot:ct?ve=q:St?ve=Yt:ve=ot:$.node.is_positive?ve=dt:$.node.in_degree>=18?ve=Pt:ve=ut;const nt=new ii(Ze,ve);if(nt.position.set($.x,$.y,$.z),nt.scale.set($.scale,$.scale,$.scale),nt.userData={id:ge,name:$.node.name,node:$.node},H.add(nt),Mt.push(nt),Ce){const Dt=new hf($.scale*1.5,.35,12,36),At=new br({color:$.node.is_positive?15680580:5195493,emissive:$.node.is_positive?10033947:3223169,roughness:.15,metalness:.3}),Jt=new ii(Dt,At);Jt.position.set($.x,$.y,$.z),Jt.rotation.x=Math.PI/3,H.add(Jt)}if($.node.is_positive&&$.node.in_degree>=18){const Dt=new uf($.scale*1.25,$.scale*1.45,32),At=new of({color:5195493,side:Ni,transparent:!0,opacity:.85}),Jt=new ii(Dt,At);Jt.position.set($.x,$.y,$.z),H.add(Jt)}});const Ye=[],_t=[],We=new gt(13358561),L=new gt(5195493),T=new gt(14427686),R=new gt(14870768);Z.forEach($=>{const ge=he.get($.source),ve=he.get($.target);if(ge&&ve){Ye.push(ge.x,ge.y,ge.z),Ye.push(ve.x,ve.y,ve.z);let Ce=We;b&&($.source===b?Ce=L:$.target===b?Ce=T:Ce=R),_t.push(Ce.r,Ce.g,Ce.b),_t.push(Ce.r,Ce.g,Ce.b)}});const ce=new ri;ce.setAttribute("position",new Qt(Ye,3)),ce.setAttribute("color",new Qt(_t,3));const xe=new $x({vertexColors:!0,transparent:!0,opacity:b?.85:.4}),me=new rM(ce,xe);H.add(me);let ze=!1,Pe={x:0,y:0},ke=0,lt=0;const be=new lM,Ue=new Rt,Qe=$=>{ze=!0,Pe={x:$.clientX,y:$.clientY}},tt=$=>{const ge=B.getBoundingClientRect();if(ge.width>0&&ge.height>0&&(Ue.x=($.clientX-ge.left)/ge.width*2-1,Ue.y=-(($.clientY-ge.top)/ge.height)*2+1),ze){const Ce=$.clientX-Pe.x,ct=$.clientY-Pe.y;lt+=Ce*.004,ke+=ct*.004,Pe={x:$.clientX,y:$.clientY}}be.setFromCamera(Ue,le);const ve=be.intersectObjects(Mt);if(ve.length>0){const Ce=ve[0].object.userData.node;O({name:Ce.name,in_deg:Ce.in_degree,pr:Ce.pagerank,is_pos:Ce.is_positive}),B.style.cursor="pointer"}else O(null),B.style.cursor="grab"},Oe=()=>{ze=!1},ht=$=>{const ge=B.getBoundingClientRect();ge.width>0&&ge.height>0&&(Ue.x=($.clientX-ge.left)/ge.width*2-1,Ue.y=-(($.clientY-ge.top)/ge.height)*2+1),be.setFromCamera(Ue,le);const ve=be.intersectObjects(Mt);if(ve.length>0){const Ce=ve[0].object.userData.name;y(Ce)}},it=$=>{$.preventDefault(),le.position.z=Math.max(70,Math.min(1200,le.position.z+$.deltaY*.45))};B.addEventListener("mousedown",Qe),window.addEventListener("mousemove",tt),window.addEventListener("mouseup",Oe),B.addEventListener("click",ht),B.addEventListener("wheel",it,{passive:!1});const bt=()=>{if(!B||!te||!le)return;const $=B.clientWidth,ge=B.clientHeight;$<=0||ge<=0||(le.aspect=$/ge,le.updateProjectionMatrix(),te.setSize($,ge,!1))},X=new ResizeObserver(()=>{bt()});X.observe(B),window.addEventListener("resize",bt);let De;const de=()=>{De=requestAnimationFrame(de),ze||(lt+=8e-4),H.rotation.y=lt,H.rotation.x=ke,te.render(H,le)};return de(),()=>{cancelAnimationFrame(De),X.disconnect(),window.removeEventListener("resize",bt),B.removeEventListener("mousedown",Qe),window.removeEventListener("mousemove",tt),window.removeEventListener("mouseup",Oe),B.removeEventListener("click",ht),B.removeEventListener("wheel",it),te.dispose(),B.contains(te.domElement)&&B.removeChild(te.domElement)}},[r,D,b,j]),a.jsxs("div",{className:"space-y-4 animate-fadeIn pb-8",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"text-xl font-bold tracking-tight text-[#172033] flex items-center gap-2",children:[a.jsx(lx,{className:"w-5 h-5 text-indigo-600"}),"Dependency Network Topology // 3D Universe"]}),a.jsxs("p",{className:"text-xs text-[#667085]",children:["Deterministic force-directed topological simulation • ",(r==null?void 0:r.rendered_nodes_count)||0," nodes rendered"]})]}),a.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[a.jsxs("div",{className:"bg-[#F1F5F9] border border-[#E2E8F0] rounded-lg p-0.5 flex text-xs",children:[a.jsx("button",{onClick:()=>m("runtime_induced"),className:`px-3 py-1 rounded text-xs font-medium transition-colors ${h==="runtime_induced"?"bg-white text-indigo-700 font-semibold shadow-xs":"text-[#64748B] hover:text-[#172033]"}`,children:"Runtime (2,223 Edges)"}),a.jsx("button",{onClick:()=>m("all"),className:`px-3 py-1 rounded text-xs font-medium transition-colors ${h==="all"?"bg-white text-indigo-700 font-semibold shadow-xs":"text-[#64748B] hover:text-[#172033]"}`,children:"All Declarations (14,328 Edges)"})]}),a.jsxs("select",{value:g,onChange:B=>S(Number(B.target.value)),className:"bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1 text-xs text-[#172033] font-medium shadow-2xs focus:outline-none focus:border-indigo-500",children:[a.jsx("option",{value:200,children:"200 Hubs"}),a.jsx("option",{value:400,children:"400 Nodes (Optimal)"}),a.jsx("option",{value:800,children:"800 Nodes"}),a.jsx("option",{value:1e3,children:"1,000 Canonical"})]}),a.jsxs("button",{onClick:()=>N(!D),className:"btn-secondary text-xs px-2.5 py-1 flex items-center gap-1.5",children:[a.jsx(Z0,{className:"w-3.5 h-3.5 text-[#64748B]"}),D?"3D Universe":"2D Table Mode"]})]})]}),a.jsxs("div",{className:"flex flex-col lg:flex-row gap-5 items-stretch w-full",children:[a.jsxs("div",{className:"flex-1 min-w-0 relative glass-panel bg-white overflow-hidden flex flex-col h-[650px] lg:h-[calc(100vh-230px)] min-h-[580px] max-h-[880px] border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"absolute top-3 left-3 right-3 z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pointer-events-none",children:[a.jsxs("div",{className:"relative pointer-events-auto w-full sm:w-72",children:[a.jsxs("div",{className:"flex items-center bg-white/95 backdrop-blur-md border border-[#E2E8F0] rounded-xl px-3 py-1.5 shadow-md",children:[a.jsx(dx,{className:"w-3.5 h-3.5 text-[#94A3B8] mr-2 shrink-0"}),a.jsx("input",{type:"text",placeholder:"Search package (e.g. hoek, chalk)...",value:_,onChange:V,className:"bg-transparent border-none text-xs text-[#172033] placeholder-[#94A3B8] focus:outline-none w-full font-mono"}),_&&a.jsx("button",{onClick:()=>v(""),className:"text-[#94A3B8] hover:text-[#172033]",children:a.jsx(xx,{className:"w-3 h-3"})})]}),E.length>0&&a.jsx("div",{className:"absolute top-full left-0 right-0 mt-1.5 bg-white border border-[#E2E8F0] rounded-xl max-h-52 overflow-y-auto shadow-xl z-30",children:E.map(B=>a.jsxs("div",{onClick:()=>se(B),className:"px-3 py-2 text-xs font-mono text-[#172033] hover:bg-indigo-50 hover:text-indigo-700 cursor-pointer border-b border-[#F1F5F9] flex items-center justify-between",children:[a.jsx("span",{children:B}),a.jsx(Oa,{className:"w-3 h-3 text-[#CBD5E1]"})]},B))})]}),a.jsxs("div",{className:"pointer-events-auto bg-white/95 backdrop-blur-md border border-[#E2E8F0] px-3 py-1.5 rounded-xl text-[10px] font-mono text-[#475569] flex items-center gap-3 shadow-md",children:[a.jsxs("span",{className:"flex items-center gap-1.5",title:"Packages with verified semantic version OSV vulnerability matches in the current graph view",children:[a.jsx("span",{className:"w-2 h-2 rounded-full bg-red-600 ring-2 ring-red-100"})," Verified Vuln (",P,")"]}),a.jsxs("span",{className:"flex items-center gap-1.5",title:"Packages with runtime in-degree >= 18 (architectural hubs)",children:[a.jsx("span",{className:"w-2 h-2 rounded-full bg-indigo-600 ring-2 ring-indigo-100"})," Structural Hub (≥18) (",C,")"]}),a.jsxs("span",{className:"flex items-center gap-1.5",title:"Standard packages in dependency network",children:[a.jsx("span",{className:"w-2 h-2 rounded-full bg-slate-500 ring-2 ring-slate-100"})," Standard Package"]})]})]}),b&&!D&&a.jsxs("div",{className:"absolute top-14 left-3 z-10 flex items-center gap-1.5 bg-white/95 backdrop-blur-md border border-[#E2E8F0] p-1 rounded-lg text-[10px] font-mono shadow-md",children:[a.jsx("span",{className:"text-[#64748B] px-1.5 font-medium",children:"Highlight:"}),a.jsx("button",{onClick:()=>G("all"),className:`px-2 py-0.5 rounded transition-colors ${j==="all"?"bg-indigo-100 text-indigo-700 font-bold":"text-[#64748B] hover:text-[#172033]"}`,children:"All Neighbors"}),a.jsx("button",{onClick:()=>G("dependencies"),className:`px-2 py-0.5 rounded transition-colors ${j==="dependencies"?"bg-sky-100 text-sky-800 font-bold":"text-[#64748B] hover:text-[#172033]"}`,children:"Dependencies (Out)"}),a.jsx("button",{onClick:()=>G("dependents"),className:`px-2 py-0.5 rounded transition-colors ${j==="dependents"?"bg-red-100 text-red-800 font-bold":"text-[#64748B] hover:text-[#172033]"}`,children:"Dependents (In)"})]}),Q&&a.jsxs("div",{className:"absolute bottom-12 left-4 z-20 pointer-events-none bg-white/95 backdrop-blur-md border border-indigo-200 p-2.5 rounded-xl text-xs font-mono shadow-xl space-y-1 animate-fadeIn",children:[a.jsxs("div",{className:"flex items-center gap-1.5 flex-wrap",children:[a.jsx("span",{className:"font-bold text-[#172033] text-sm",children:Q.name}),Q.is_pos&&a.jsx("span",{className:"badge badge-threat text-[9px]",children:"VULNERABLE"}),Q.in_deg>=18&&a.jsx("span",{className:"badge bg-indigo-50 text-indigo-700 border border-indigo-200 text-[9px]",children:"STRUCTURAL HUB"})]}),a.jsxs("div",{className:"text-[11px] text-[#64748B] flex items-center gap-3",children:[a.jsxs("span",{children:["In-Degree: ",a.jsx("strong",{className:"text-[#172033]",children:Q.in_deg})]}),a.jsxs("span",{children:["PageRank: ",a.jsx("strong",{className:"text-indigo-600",children:Q.pr.toFixed(5)})]})]})]}),D?a.jsxs("div",{className:"flex-1 overflow-auto p-4 bg-white",children:[a.jsx("div",{className:"text-xs font-mono text-[#64748B] mb-2 font-medium",children:"2D Tabular Subgraph View • Showing top nodes and metrics"}),a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Package Name"}),a.jsx("th",{children:"Status"}),a.jsx("th",{children:"In-Degree"}),a.jsx("th",{children:"Out-Degree"}),a.jsx("th",{children:"PageRank"}),a.jsx("th",{children:"Transitive Reach"}),a.jsx("th",{children:"Action"})]})}),a.jsx("tbody",{children:r==null?void 0:r.nodes.slice(0,50).map(B=>a.jsxs("tr",{className:B.id===b?"bg-indigo-50/70":"",children:[a.jsx("td",{className:"font-mono font-medium text-[#172033]",children:B.name}),a.jsx("td",{children:a.jsxs("div",{className:"flex flex-wrap gap-1 items-center",children:[a.jsx("span",{className:`badge ${B.is_positive?"badge-threat":"badge-neutral"}`,children:B.status}),B.in_degree>=18&&a.jsx("span",{className:"badge bg-indigo-50 text-indigo-700 border border-indigo-200 text-[9px]",children:"HUB"})]})}),a.jsx("td",{className:"font-mono text-[#172033]",children:B.in_degree}),a.jsx("td",{className:"font-mono text-[#172033]",children:B.out_degree}),a.jsx("td",{className:"font-mono text-indigo-600 font-medium",children:B.pagerank.toFixed(5)}),a.jsx("td",{className:"font-mono text-[#172033]",children:B.downstream_reach}),a.jsx("td",{children:a.jsx("button",{onClick:()=>se(B.id),className:"text-[11px] font-mono text-indigo-600 hover:underline font-semibold",children:"Inspect →"})})]},B.id))})]})]}):a.jsx("div",{ref:n,className:"flex-1 w-full h-full cursor-grab active:cursor-grabbing bg-[#F8FAFC]"}),a.jsxs("div",{className:"bg-[#F8FAFC] border-t border-[#E2E8F0] px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#64748B] font-mono",children:[a.jsxs("span",{children:["Orientation: ",a.jsx("strong",{className:"text-indigo-600",children:"A -> B"})," denotes: Package A declares dependency on Package B."]}),a.jsxs("div",{className:"flex items-center gap-3",children:[a.jsx("span",{className:"text-[10px] text-[#94A3B8]",children:"Drag to rotate • Wheel to zoom • Click node to inspect"}),b&&a.jsxs("button",{onClick:()=>{y(null),G("all")},className:"text-xs text-red-600 hover:text-red-700 flex items-center gap-1 font-semibold",children:[a.jsx(cx,{className:"w-3 h-3"})," Clear Selection"]})]})]})]}),a.jsxs("div",{className:"w-full lg:w-80 xl:w-96 2xl:w-[420px] shrink-0 glass-panel bg-white p-4 flex flex-col h-[650px] lg:h-[calc(100vh-230px)] min-h-[580px] max-h-[880px] overflow-y-auto space-y-4 border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"border-b border-[#E2E8F0] pb-2.5 flex items-center justify-between",children:[a.jsxs("h3",{className:"text-xs font-mono font-bold uppercase tracking-wider text-[#172033] flex items-center gap-1.5",children:[a.jsx(su,{className:"w-3.5 h-3.5 text-indigo-600"}),"Node Intelligence"]}),b&&a.jsx("span",{className:"text-[10px] font-mono text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200 font-semibold uppercase",children:"Active Node"})]}),p?a.jsxs("div",{className:"space-y-4 text-xs",children:[a.jsxs("div",{className:"p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2 shadow-2xs",children:[a.jsxs("div",{className:"flex items-start justify-between gap-2",children:[a.jsx("span",{className:"font-bold text-[#172033] text-base font-mono break-all",children:p.package_name}),a.jsxs("div",{className:"flex flex-wrap gap-1 items-center justify-end",children:[p.status==="MATCHED_VULNERABILITY"&&a.jsx("span",{className:"badge badge-threat shrink-0",children:"VULNERABLE"}),p.dependents_count>=18&&a.jsx("span",{className:"badge bg-indigo-50 text-indigo-700 border border-indigo-200 shrink-0",children:"STRUCTURAL HUB"}),p.status!=="MATCHED_VULNERABILITY"&&p.dependents_count<18&&a.jsx("span",{className:"badge badge-neutral shrink-0",children:p.status})]})]}),a.jsxs("div",{className:"text-[11px] font-mono text-[#64748B] flex items-center gap-2",children:[a.jsxs("span",{children:["v",p.version]}),p.is_scoped&&a.jsx("span",{className:"text-indigo-600 font-semibold",children:"[Scoped]"})]})]}),p.advisories.length>0&&a.jsxs("div",{className:"p-3.5 rounded-xl bg-red-50 border border-red-200 space-y-2 text-red-950",children:[a.jsxs("div",{className:"flex items-center gap-1.5 text-red-800 font-mono font-bold text-[11px]",children:[a.jsx(Yi,{className:"w-3.5 h-3.5 text-red-600"}),"MATCHED OSV ADVISORY"]}),p.advisories.map(B=>a.jsxs("div",{className:"text-[11px] space-y-1",children:[a.jsx("div",{className:"font-mono font-bold text-red-700",children:B.advisory_id}),a.jsx("div",{className:"text-[#172033] leading-tight font-medium",children:B.summary}),a.jsxs("div",{className:"text-[10px] text-[#64748B] font-mono",children:["Aliases: ",B.aliases||"None"]})]},B.advisory_id))]}),a.jsxs("div",{className:"space-y-2",children:[a.jsx("div",{className:"text-[11px] font-mono font-bold text-indigo-700 uppercase tracking-wide",children:"Topological Centrality"}),a.jsxs("div",{className:"grid grid-cols-2 gap-2 text-[11px] font-mono",children:[a.jsxs("div",{className:"p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[10px]",children:"In-Degree (N_in)"}),a.jsx("div",{className:"text-[#172033] text-sm font-bold mt-0.5",children:p.metrics.in_degree_runtime}),a.jsx("div",{className:"text-[9px] text-[#94A3B8]",children:"Direct dependents"})]}),a.jsxs("div",{className:"p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[10px]",children:"Out-Degree (N_out)"}),a.jsx("div",{className:"text-[#172033] text-sm font-bold mt-0.5",children:p.metrics.out_degree_runtime}),a.jsx("div",{className:"text-[9px] text-[#94A3B8]",children:"Declared deps"})]}),a.jsxs("div",{className:"p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[10px]",children:"PageRank"}),a.jsx("div",{className:"text-indigo-600 text-sm font-bold mt-0.5",children:p.metrics.pagerank_runtime.toFixed(5)})]}),a.jsxs("div",{className:"p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[10px]",children:"Downstream Reach"}),a.jsx("div",{className:"text-indigo-600 text-sm font-bold mt-0.5",children:p.metrics.downstream_reach_count})]})]})]}),a.jsxs("div",{className:"space-y-2",children:[a.jsx("div",{className:"text-[11px] font-mono font-bold text-indigo-700 uppercase tracking-wide",children:"Model Prioritization Scores"}),a.jsxs("div",{className:"space-y-1 font-mono text-[11px] bg-[#F8FAFC] p-2.5 rounded-lg border border-[#E2E8F0]",children:[a.jsxs("div",{className:"flex justify-between py-1 border-b border-[#E2E8F0]",children:[a.jsx("span",{className:"text-[#64748B]",children:"M1 (Vuln Severity):"}),a.jsxs("span",{className:"text-[#172033] font-bold",children:[p.scores.m1_score.toFixed(3)," (Rank #",p.scores.m1_rank,")"]})]}),a.jsxs("div",{className:"flex justify-between py-1 border-b border-[#E2E8F0]",children:[a.jsx("span",{className:"text-[#64748B]",children:"M5 (Graph Composite):"}),a.jsxs("span",{className:"text-[#172033] font-bold",children:[p.scores.m5_score.toFixed(3)," (Rank #",p.scores.m5_rank,")"]})]}),a.jsxs("div",{className:"flex justify-between py-1 border-b border-[#E2E8F0]",children:[a.jsx("span",{className:"text-[#64748B]",children:"M6 (Gated Multiplier):"}),a.jsxs("span",{className:"text-[#172033] font-bold",children:[p.scores.m6_score.toFixed(3)," (Rank #",p.scores.m6_rank,")"]})]}),a.jsxs("div",{className:"flex justify-between py-1",children:[a.jsx("span",{className:"text-[#64748B]",children:"M7 (Additive Hybrid):"}),a.jsxs("span",{className:"text-indigo-600 font-bold",children:[p.scores.m7_score.toFixed(3)," (Rank #",p.scores.m7_rank,")"]})]})]})]}),a.jsxs("div",{className:"space-y-1.5 pt-2 border-t border-[#E2E8F0]",children:[a.jsxs("div",{className:"text-[11px] font-mono text-indigo-700 font-semibold flex items-center justify-between",children:[a.jsxs("span",{children:["Declared Dependencies (",p.dependencies_count,"):"]}),a.jsx("span",{className:"text-[10px] text-[#94A3B8]",children:"Out-Edges"})]}),a.jsxs("div",{className:"max-h-24 overflow-y-auto space-y-1",children:[p.dependencies.slice(0,15).map(B=>a.jsx("div",{onClick:()=>se(B),className:"px-2 py-1 rounded bg-[#F8FAFC] hover:bg-indigo-50 text-[#475569] hover:text-indigo-700 font-mono text-[10px] cursor-pointer flex items-center justify-between border border-[#F1F5F9]",children:a.jsxs("span",{children:["→ ",B]})},B)),p.dependencies.length===0&&a.jsx("div",{className:"text-[10px] text-[#94A3B8] italic",children:"No dependencies declared in runtime view."})]})]}),a.jsxs("div",{className:"space-y-1.5 pt-2 border-t border-[#E2E8F0]",children:[a.jsxs("div",{className:"text-[11px] font-mono text-indigo-700 font-semibold flex items-center justify-between",children:[a.jsxs("span",{children:["Direct Dependents (",p.dependents_count,"):"]}),a.jsx("span",{className:"text-[10px] text-[#94A3B8]",children:"In-Edges"})]}),a.jsxs("div",{className:"max-h-24 overflow-y-auto space-y-1",children:[p.dependents.slice(0,15).map(B=>a.jsx("div",{onClick:()=>se(B),className:"px-2 py-1 rounded bg-[#F8FAFC] hover:bg-indigo-50 text-[#475569] hover:text-indigo-700 font-mono text-[10px] cursor-pointer flex items-center justify-between border border-[#F1F5F9]",children:a.jsxs("span",{children:["← ",B]})},B)),p.dependents.length===0&&a.jsx("div",{className:"text-[10px] text-[#94A3B8] italic",children:"No direct dependents in runtime view."})]})]})]}):a.jsxs("div",{className:"flex-1 flex flex-col items-center justify-center text-center p-6 text-[#94A3B8]",children:[a.jsx(Dl,{className:"w-10 h-10 text-[#CBD5E1] mb-3"}),a.jsx("p",{className:"text-xs font-mono font-medium text-[#64748B]",children:"No package selected."}),a.jsx("p",{className:"text-[11px] text-[#94A3B8] mt-1",children:"Click any sphere in the 3D scene or search a package to view complete supply chain intelligence."})]})]})]})]})},dM=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=Ee.useState([]),[l,d]=Ee.useState([]),[u,h]=Ee.useState(!0),[m,g]=Ee.useState("ALL"),[S,_]=Ee.useState(""),[v,E]=Ee.useState(1),[w,b]=Ee.useState(1),[y,p]=Ee.useState(0),[F,D]=Ee.useState(.5),[N,Q]=Ee.useState(null),[O,j]=Ee.useState("request"),[G,P]=Ee.useState("2.88.2"),[C,V]=Ee.useState(!1),[se,B]=Ee.useState(null),[fe,pe]=Ee.useState(null);Ee.useEffect(()=>{rn.getPositiveCases().then(I=>{r(I.positive_packages),I.positive_packages.length>0&&Q(I.positive_packages[0])})},[]),Ee.useEffect(()=>{h(!0);const I=m==="ALL"?void 0:m;rn.getVulnerabilities(v,25,I,S||void 0).then(ue=>{d(ue.items),b(ue.total_pages),p(ue.total),h(!1)}).catch(()=>h(!1))},[v,m,S]);const H=()=>{if(l.length===0)return;const I=["Package Name","Version","Status","Matched Advisories","In-Degree","Out-Degree","PageRank","Downstream Reach"],ue=l.map(Z=>[Z.package_name,Z.version,Z.status,Z.matched_advisories_count,Z.in_degree_runtime,Z.out_degree_runtime,Z.pagerank_runtime.toFixed(5),Z.downstream_reach]),ie=[I.join(","),...ue.map(Z=>Z.join(","))].join(`
`),k=new Blob([ie],{type:"text/csv;charset=utf-8;"}),te=URL.createObjectURL(k),Le=document.createElement("a");Le.href=te,Le.setAttribute("download",`sentinelgraph_vulnerabilities_page_${v}.csv`),document.body.appendChild(Le),Le.click(),document.body.removeChild(Le)},le=async()=>{if(!(!O.trim()||!G.trim())){V(!0),pe(null);try{const I=await rn.liveLookup({package_name:O.trim(),version:G.trim(),ecosystem:"npm"});B(I)}catch(I){pe(I.message||"Failed to query Google OSV API.")}finally{V(!1)}}};return a.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"text-xl font-bold tracking-tight text-[#172033] flex items-center gap-2",children:[a.jsx(Yi,{className:"w-5 h-5 text-red-600"}),"Vulnerability Analysis & Advisory Intelligence"]}),a.jsx("p",{className:"text-xs text-[#667085] mt-1",children:"Exact-version Google OSV advisory matching, multi-model exposure rankings (M1–M8), and live external queries"})]}),a.jsx("div",{className:"flex items-center gap-2",children:a.jsxs("button",{onClick:H,className:"btn-secondary text-xs flex items-center gap-1.5 shadow-2xs",children:[a.jsx(q0,{className:"w-3.5 h-3.5 text-[#64748B]"}),"Export Page CSV"]})})]}),a.jsx(Ga,{message:"Absence of Evidence != Evidence of Absence: In the 1,000 canonical package baseline (dist-tags.latest), exactly 6 package versions matched active OSV advisories. The remaining 994 packages (NO_KNOWN_MATCH) must NOT be interpreted as proven vulnerability-free.",variant:"warning"}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-indigo-600 bg-white shadow-sm border border-[#E2E8F0]",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx(lx,{className:"w-4 h-4 text-indigo-600"}),a.jsx("h3",{className:"text-sm font-bold text-[#172033]",children:"Live Google OSV Advisory Query"})]}),a.jsx("span",{className:"text-xs font-mono text-[#64748B] bg-[#F1F5F9] px-2 py-0.5 rounded border border-[#E2E8F0]",children:"Target: https://api.osv.dev/v1/query (Bounded 6.0s)"})]}),a.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[a.jsxs("div",{children:[a.jsx("label",{className:"block text-xs font-medium text-[#475569] mb-1",children:"Package Name"}),a.jsx("input",{type:"text",value:O,onChange:I=>j(I.target.value),placeholder:"e.g. request, urllib, lodash",className:"w-full bg-white border border-[#E2E8F0] rounded-lg px-3 py-2 text-xs font-mono text-[#172033] shadow-2xs focus:outline-none focus:border-indigo-600"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-xs font-medium text-[#475569] mb-1",children:"Exact Semantic Version"}),a.jsx("input",{type:"text",value:G,onChange:I=>P(I.target.value),placeholder:"e.g. 2.88.2, 2.38.0",className:"w-full bg-white border border-[#E2E8F0] rounded-lg px-3 py-2 text-xs font-mono text-[#172033] shadow-2xs focus:outline-none focus:border-indigo-600"})]}),a.jsx("div",{className:"flex items-end",children:a.jsx("button",{onClick:le,disabled:C,className:"w-full btn-primary text-xs py-2 shadow-xs",children:C?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-1.5"}),"Querying OSV..."]}):a.jsxs(a.Fragment,{children:[a.jsx(Ku,{className:"w-3.5 h-3.5 fill-current mr-1"}),"Query Live OSV"]})})})]}),fe&&a.jsxs("div",{className:"p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2",children:[a.jsx(Ha,{className:"w-4 h-4 shrink-0"}),a.jsx("span",{children:fe})]}),se&&a.jsxs("div",{className:"p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3 animate-fadeIn",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2.5",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("span",{className:`badge ${se.status==="MATCHED_VULNERABILITY"?"badge-threat":se.status==="NO_KNOWN_MATCH"?"badge-safe":"badge-warning"}`,children:se.status}),a.jsxs("span",{className:"text-xs font-mono font-bold text-[#172033]",children:[se.package_name,"@",se.version]})]}),a.jsxs("div",{className:"text-xs font-mono text-[#64748B] flex items-center gap-1",children:[a.jsx(G0,{className:"w-3.5 h-3.5 text-[#94A3B8]"}),"Query Time: ",se.query_timestamp?new Date(se.query_timestamp).toLocaleTimeString():"Now"]})]}),se.advisories.length>0?a.jsx("div",{className:"space-y-2",children:se.advisories.map(I=>a.jsxs("div",{className:"p-3 rounded-lg bg-white border border-red-200 text-xs space-y-1 shadow-2xs",children:[a.jsxs("div",{className:"flex items-center justify-between",children:[a.jsx("span",{className:"font-mono font-bold text-red-700",children:I.advisory_id}),a.jsx("span",{className:"badge badge-threat text-[9px]",children:I.severity})]}),a.jsx("p",{className:"text-[#172033] leading-relaxed font-medium",children:I.summary}),I.cve_aliases.length>0&&a.jsxs("div",{className:"text-[11px] font-mono text-[#64748B] pt-1",children:["CVE Aliases: ",a.jsx("span",{className:"text-[#172033] font-semibold",children:I.cve_aliases.join(", ")})]})]},I.advisory_id))}):a.jsx("p",{className:"text-xs text-[#667085]",children:se.message||"Zero matching vulnerability advisories returned by Google OSV for this exact package version."}),a.jsx("p",{className:"text-[11px] text-[#94A3B8] italic pt-1",children:se.integrity_note})]})]}),a.jsxs("div",{className:"glass-panel p-5 border-l-4 border-l-red-600 bg-white space-y-4 shadow-sm border border-[#E2E8F0]",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{children:[a.jsxs("h3",{className:"text-sm font-bold text-[#172033] flex items-center gap-2",children:[a.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-red-600 ring-2 ring-red-100"}),"Verified Positive Matches Spotlight (6 Packages)"]}),a.jsx("p",{className:"text-xs text-[#667085] mt-0.5",children:"Exact semantic version matches confirmed against active Google OSV feeds in the canonical 1,000 baseline"})]}),a.jsx("span",{className:"badge badge-threat",children:"6 of 1,000 Assessed"})]}),a.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-6 gap-2",children:n.map(I=>{const ue=(N==null?void 0:N.package_name)===I.package_name;return a.jsxs("button",{onClick:()=>Q(I),className:`p-2.5 rounded-xl text-left transition-all border ${ue?"bg-red-50 text-red-950 border-red-300 shadow-xs ring-2 ring-red-200":"bg-[#F8FAFC] border-[#E2E8F0] hover:bg-white text-[#475569]"}`,children:[a.jsx("div",{className:"font-mono font-bold text-xs truncate text-[#172033]",children:I.package_name}),a.jsxs("div",{className:"text-[11px] font-mono text-[#64748B] mt-1",children:["v",I.canonical_version]}),a.jsx("div",{className:"text-[10px] text-red-600 mt-1 uppercase font-semibold",children:I.severity})]},I.package_name)})}),N&&a.jsxs("div",{className:"p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3 shadow-2xs",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2.5",children:[a.jsxs("div",{children:[a.jsx("span",{className:"font-mono text-base font-bold text-[#172033]",children:N.package_name}),a.jsxs("span",{className:"text-xs font-mono text-[#64748B] ml-2",children:["v",N.canonical_version]})]}),a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("span",{className:"badge badge-threat",children:N.advisory_id}),a.jsx("button",{onClick:()=>{s(N.package_name),e("graph3d")},className:"btn-primary text-xs py-1",children:"Locate in 3D Universe →"})]})]}),a.jsx("p",{className:"text-xs text-[#475569] leading-relaxed font-medium",children:N.advisory_summary||"Active vulnerability advisory recorded in OSV feeds."}),a.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono pt-1",children:[a.jsxs("div",{className:"p-2.5 rounded-lg bg-white border border-[#E2E8F0] shadow-2xs",children:[a.jsx("div",{className:"text-[#64748B] text-[11px]",children:"CVE Alias"}),a.jsx("div",{className:"text-red-600 font-bold mt-0.5",children:N.aliases||"CVE Pending"})]}),a.jsxs("div",{className:"p-2.5 rounded-lg bg-white border border-[#E2E8F0] shadow-2xs",children:[a.jsx("div",{className:"text-[#64748B] text-[11px]",children:"CVSS Severity"}),a.jsx("div",{className:"text-[#172033] font-bold mt-0.5",children:N.severity})]}),a.jsxs("div",{className:"p-2.5 rounded-lg bg-white border border-[#E2E8F0] shadow-2xs",children:[a.jsx("div",{className:"text-[#64748B] text-[11px]",children:"M1 Rank (Pure CVE)"}),a.jsxs("div",{className:"text-[#172033] font-bold mt-0.5",children:["#",N.m1_rank.toFixed(0)]})]}),a.jsxs("div",{className:"p-2.5 rounded-lg bg-white border border-[#E2E8F0] shadow-2xs",children:[a.jsx("div",{className:"text-[#64748B] text-[11px]",children:"M7 Rank (Hybrid)"}),a.jsxs("div",{className:"text-indigo-600 font-bold mt-0.5",children:["#",N.m7_rank.toFixed(0)]})]})]}),N.trajectory_narrative&&a.jsxs("p",{className:"text-xs text-[#475569] bg-indigo-50/70 p-2.5 rounded-lg border border-indigo-200/60 leading-relaxed",children:[a.jsx("strong",{className:"text-indigo-900",children:"Ranking Trajectory:"})," ",N.trajectory_narrative]})]})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{children:[a.jsxs("h3",{className:"text-sm font-bold text-[#172033] flex items-center gap-2",children:[a.jsx(fx,{className:"w-4 h-4 text-indigo-600"}),"Dynamic Risk Prioritization Weight (Model M7)"]}),a.jsx("p",{className:"text-xs text-[#667085] mt-0.5",children:"Balance CVE severity (M1) against topological graph exposure (M5) via parameter α ∈ [0.0, 1.0]"})]}),a.jsxs("div",{className:"font-mono text-xs px-3 py-1 rounded-md bg-indigo-50 border border-indigo-200 text-indigo-700 font-bold",children:["Current α = ",F.toFixed(2)]})]}),a.jsxs("div",{className:"space-y-2",children:[a.jsx("input",{type:"range",min:"0",max:"1",step:"0.05",value:F,onChange:I=>D(parseFloat(I.target.value)),className:"w-full accent-indigo-600 cursor-pointer h-2 bg-[#E2E8F0] rounded-lg"}),a.jsxs("div",{className:"flex justify-between text-[11px] text-[#64748B] font-mono",children:[a.jsx("span",{children:"α = 0.0 (Pure Graph Exposure: M5)"}),a.jsx("span",{children:"α = 0.5 (Balanced Hybrid)"}),a.jsx("span",{children:"α = 1.0 (Pure Vulnerability Severity: M1)"})]})]})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3",children:[a.jsx("div",{className:"flex items-center gap-1.5 overflow-x-auto pb-1 text-xs",children:["ALL","MATCHED_VULNERABILITY","NO_KNOWN_MATCH","QUERY_FAILED"].map(I=>a.jsx("button",{onClick:()=>{g(I),E(1)},className:`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${m===I?"bg-indigo-600 text-white shadow-xs":"bg-[#F8FAFC] text-[#475569] hover:text-[#172033] border border-[#E2E8F0]"}`,children:I},I))}),a.jsxs("div",{className:"relative min-w-[220px]",children:[a.jsx(dx,{className:"w-3.5 h-3.5 text-[#94A3B8] absolute left-3 top-2.5"}),a.jsx("input",{type:"text",placeholder:"Search package name...",value:S,onChange:I=>{_(I.target.value),E(1)},className:"w-full bg-white border border-[#E2E8F0] rounded-lg pl-8 pr-3 py-1.5 text-xs text-[#172033] placeholder-[#94A3B8] shadow-2xs focus:outline-none focus:border-indigo-600 font-mono"})]})]}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Package Name"}),a.jsx("th",{children:"Version"}),a.jsx("th",{children:"Status"}),a.jsx("th",{children:"Advisories"}),a.jsx("th",{children:"In-Degree"}),a.jsx("th",{children:"PageRank"}),a.jsx("th",{children:"Reach"}),a.jsx("th",{children:"Action"})]})}),a.jsxs("tbody",{children:[l.map(I=>a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-medium text-[#172033]",children:I.package_name}),a.jsxs("td",{className:"font-mono text-[#64748B] text-xs",children:["v",I.version]}),a.jsx("td",{children:a.jsx("span",{className:`badge ${I.status==="MATCHED_VULNERABILITY"?"badge-threat":I.status==="QUERY_FAILED"?"badge-warning":"badge-neutral"}`,children:I.status})}),a.jsx("td",{children:I.matched_advisories_count>0?a.jsxs("span",{className:"text-xs font-mono text-red-600 font-bold",children:[I.matched_advisories_count," advisory"]}):a.jsx("span",{className:"text-xs font-mono text-[#94A3B8]",children:"—"})}),a.jsx("td",{className:"font-mono text-[#172033]",children:I.in_degree_runtime}),a.jsx("td",{className:"font-mono text-indigo-600 font-medium",children:I.pagerank_runtime.toFixed(5)}),a.jsx("td",{className:"font-mono text-[#172033]",children:I.downstream_reach}),a.jsx("td",{children:a.jsx("button",{onClick:()=>{s(I.package_name),e("graph3d")},className:"text-xs font-mono text-indigo-600 hover:text-indigo-800 hover:underline font-semibold",children:"Inspect →"})})]},I.package_name)),l.length===0&&!u&&a.jsx("tr",{children:a.jsx("td",{colSpan:8,className:"text-center py-8 text-[#94A3B8] font-mono text-xs",children:"No packages found matching query filters."})})]})]})}),a.jsxs("div",{className:"flex items-center justify-between text-xs font-mono text-[#64748B] pt-3 border-t border-[#E2E8F0]",children:[a.jsxs("div",{children:["Showing ",(v-1)*25+1," to ",Math.min(v*25,y)," of ",y," records"]}),a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("button",{disabled:v<=1,onClick:()=>E(v-1),className:"p-1.5 rounded-lg border border-[#E2E8F0] hover:bg-[#F8FAFC] disabled:opacity-30 disabled:cursor-not-allowed text-[#172033]",children:a.jsx(V0,{className:"w-4 h-4"})}),a.jsxs("span",{className:"px-2 font-bold text-[#172033]",children:["Page ",v," of ",w]}),a.jsx("button",{disabled:v>=w,onClick:()=>E(v+1),className:"p-1.5 rounded-lg border border-[#E2E8F0] hover:bg-[#F8FAFC] disabled:opacity-30 disabled:cursor-not-allowed text-[#172033]",children:a.jsx(Os,{className:"w-4 h-4"})})]})]})]})]})},uM=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=Ee.useState("interactive"),[l,d]=Ee.useState("runtime_induced"),[u,h]=Ee.useState("REMOVE_NODE"),[m,g]=Ee.useState("request"),[S,_]=Ee.useState("ammo"),[v,E]=Ee.useState("hoek"),[w,b]=Ee.useState(!1),[y,p]=Ee.useState(null),[F,D]=Ee.useState(null),[N,Q]=Ee.useState([]),[O,j]=Ee.useState("SCEN_NODE_HOEK"),[G,P]=Ee.useState(null),[C,V]=Ee.useState(!1),se=["request","urllib","debug","hoek","hapi","lodash","chalk"],B=[{src:"ammo",tgt:"hoek"},{src:"hapi",tgt:"ammo"},{src:"coveralls",tgt:"request"}];Ee.useEffect(()=>{rn.getSimulations().then(H=>{Q(H.scenarios)}).catch(H=>console.error("Baseline scenarios load error:",H))},[]),Ee.useEffect(()=>{n==="baseline"&&O&&(V(!0),rn.getSimulationDetail(O).then(H=>{P(H),V(!1)}).catch(H=>{console.error("Baseline detail error:",H),V(!1)}))},[O,n]);const fe=async()=>{b(!0),D(null);try{const H={graph_view:l,action_type:u};if(u==="REMOVE_NODE"){if(!m.trim())throw new Error("Please specify a target package to remove.");H.target_node=m.trim()}else{if(!S.trim()||!v.trim())throw new Error("Please specify both source and target packages for the edge.");H.source_package=S.trim(),H.target_package=v.trim()}const le=await rn.runInteractiveSimulation(H);p(le)}catch(H){D(H.message||"Simulation execution failed.")}finally{b(!1)}},pe=()=>{p(null),D(null)};return a.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"text-xl font-bold tracking-tight text-[#172033] flex items-center gap-2",children:[a.jsx(Q0,{className:"w-5 h-5 text-indigo-600"}),"What-If Graph Simulation & Cascade Modeling"]}),a.jsx("p",{className:"text-xs text-[#667085] mt-1",children:"Evaluate topological resilience, cascading reach reduction, and dependency blast radius on dynamic in-memory graph models"})]}),a.jsxs("div",{className:"flex items-center p-1 rounded-xl bg-white border border-[#E2E8F0] text-xs shadow-2xs",children:[a.jsx("button",{onClick:()=>r("interactive"),className:`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${n==="interactive"?"bg-indigo-600 text-white shadow-xs":"text-[#64748B] hover:text-[#172033]"}`,children:"Live Simulation Runner"}),a.jsx("button",{onClick:()=>r("baseline"),className:`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${n==="baseline"?"bg-indigo-600 text-white shadow-xs":"text-[#64748B] hover:text-[#172033]"}`,children:"Precomputed Scenarios (15)"})]})]}),a.jsx(Ga,{message:"Hypothetical Graph State Modeling: Simulated package node and edge removals represent in-memory structural state transitions over the canonical dependency topology. They do not alter production packages or generate verified pull requests.",variant:"warning"}),n==="interactive"&&a.jsxs("div",{className:"space-y-6",children:[a.jsxs("div",{className:"glass-panel p-5 space-y-5 border-l-4 border-l-indigo-600 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx(hx,{className:"w-4 h-4 text-indigo-600"}),a.jsx("h3",{className:"text-sm font-bold text-[#172033]",children:"Configure Simulation Parameters"})]}),a.jsx("span",{className:"text-xs text-[#64748B] font-mono bg-[#F8FAFC] px-2 py-0.5 rounded border border-[#E2E8F0]",children:"Engine: NetworkX In-Memory Clone"})]}),a.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[a.jsxs("div",{children:[a.jsx("label",{className:"block text-xs font-semibold text-[#475569] mb-1.5",children:"Graph Scope"}),a.jsxs("select",{value:l,onChange:H=>d(H.target.value),className:"w-full bg-white border border-[#E2E8F0] rounded-lg px-3 py-2 text-xs text-[#172033] shadow-2xs focus:outline-none focus:border-indigo-600 font-medium",children:[a.jsx("option",{value:"runtime_induced",children:"Runtime Induced Graph (1,000 pkgs, 2,223 edges)"}),a.jsx("option",{value:"all",children:"All Declarations Graph (4,488 nodes, 14,328 edges)"})]}),a.jsx("p",{className:"text-[11px] text-[#94A3B8] mt-1",children:"Select graph boundary to model."})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-xs font-semibold text-[#475569] mb-1.5",children:"Intervention Type"}),a.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[a.jsx("button",{type:"button",onClick:()=>h("REMOVE_NODE"),className:`px-3 py-2 rounded-lg text-xs font-semibold border text-center transition-all ${u==="REMOVE_NODE"?"bg-indigo-50 border-indigo-300 text-indigo-700 shadow-2xs ring-1 ring-indigo-200":"bg-white border-[#E2E8F0] text-[#64748B] hover:text-[#172033] hover:bg-[#F8FAFC]"}`,children:"Remove Package Node"}),a.jsx("button",{type:"button",onClick:()=>h("REMOVE_EDGE"),className:`px-3 py-2 rounded-lg text-xs font-semibold border text-center transition-all ${u==="REMOVE_EDGE"?"bg-indigo-50 border-indigo-300 text-indigo-700 shadow-2xs ring-1 ring-indigo-200":"bg-white border-[#E2E8F0] text-[#64748B] hover:text-[#172033] hover:bg-[#F8FAFC]"}`,children:"Sever Dependency Edge"})]}),a.jsx("p",{className:"text-[11px] text-[#94A3B8] mt-1",children:"Simulate component removal vs dependency refactor."})]}),a.jsx("div",{children:u==="REMOVE_NODE"?a.jsxs(a.Fragment,{children:[a.jsx("label",{className:"block text-xs font-semibold text-[#475569] mb-1.5",children:"Target Package"}),a.jsx("input",{type:"text",value:m,onChange:H=>g(H.target.value),placeholder:"e.g. request, urllib, debug",className:"w-full bg-white border border-[#E2E8F0] rounded-lg px-3 py-2 text-xs font-mono text-[#172033] placeholder-[#94A3B8] shadow-2xs focus:outline-none focus:border-indigo-600"}),a.jsxs("div",{className:"flex items-center gap-1.5 mt-1.5 overflow-x-auto pb-0.5",children:[a.jsx("span",{className:"text-[10px] text-[#94A3B8] font-medium",children:"Presets:"}),se.map(H=>a.jsx("button",{type:"button",onClick:()=>g(H),className:"px-1.5 py-0.5 rounded bg-[#F1F5F9] text-[10px] font-mono text-[#475569] hover:text-indigo-700 hover:bg-indigo-50 border border-[#E2E8F0]",children:H},H))]})]}):a.jsxs(a.Fragment,{children:[a.jsx("label",{className:"block text-xs font-semibold text-[#475569] mb-1.5",children:"Directed Edge (Caller ──► Dependency)"}),a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("input",{type:"text",value:S,onChange:H=>_(H.target.value),placeholder:"Caller",className:"w-1/2 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-2 text-xs font-mono text-[#172033] shadow-2xs focus:outline-none focus:border-indigo-600"}),a.jsx("span",{className:"text-[#94A3B8] text-xs",children:"──►"}),a.jsx("input",{type:"text",value:v,onChange:H=>E(H.target.value),placeholder:"Target",className:"w-1/2 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-2 text-xs font-mono text-[#172033] shadow-2xs focus:outline-none focus:border-indigo-600"})]}),a.jsxs("div",{className:"flex items-center gap-1.5 mt-1.5 overflow-x-auto pb-0.5",children:[a.jsx("span",{className:"text-[10px] text-[#94A3B8] font-medium",children:"Presets:"}),B.map((H,le)=>a.jsxs("button",{type:"button",onClick:()=>{_(H.src),E(H.tgt)},className:"px-1.5 py-0.5 rounded bg-[#F1F5F9] text-[10px] font-mono text-[#475569] hover:text-indigo-700 hover:bg-indigo-50 border border-[#E2E8F0]",children:[H.src,"→",H.tgt]},le))]})]})})]}),a.jsxs("div",{className:"flex items-center justify-between pt-3 border-t border-[#E2E8F0]",children:[a.jsx("span",{className:"text-xs text-[#667085]",children:"Click to compute exact NetworkX topological deltas and affected downstream packages."}),a.jsxs("div",{className:"flex items-center gap-2",children:[y&&a.jsxs("button",{onClick:pe,className:"btn-secondary text-xs",children:[a.jsx(cx,{className:"w-3.5 h-3.5"}),"Reset"]}),a.jsx("button",{onClick:fe,disabled:w,className:"btn-primary text-xs shadow-xs",children:w?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-1"}),"Computing Graph Deltas..."]}):a.jsxs(a.Fragment,{children:[a.jsx(Ku,{className:"w-3.5 h-3.5 fill-current mr-1"}),"Run Simulation"]})})]})]}),F&&a.jsxs("div",{className:"p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2",children:[a.jsx(Ha,{className:"w-4 h-4 shrink-0"}),a.jsx("span",{children:F})]})]}),y&&a.jsxs("div",{className:"space-y-5 animate-fadeIn",children:[a.jsxs("div",{className:"glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[a.jsx("span",{className:"badge badge-primary",children:y.action_type}),a.jsx("span",{className:"badge badge-neutral",children:y.graph_view})]}),a.jsxs("h3",{className:"text-base font-bold text-[#172033] font-mono flex items-center gap-2",children:["Simulated Target: ",a.jsx("span",{className:"text-indigo-600",children:y.target})]})]}),a.jsxs("div",{className:"text-right",children:[a.jsxs("span",{className:"text-xs font-mono text-emerald-700 font-bold flex items-center justify-end gap-1",children:[a.jsx(Yu,{className:"w-4 h-4 text-emerald-600"})," Simulation Converged"]}),a.jsx("span",{className:"text-[11px] text-[#94A3B8] font-mono",children:"In-Memory Execution"})]})]}),a.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3",children:[a.jsxs("div",{className:"p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[11px] text-[#64748B] font-medium",children:"Total Nodes"}),a.jsx("div",{className:"text-2xl font-bold text-[#172033] font-mono mt-1",children:y.metrics.post_nodes}),a.jsxs("div",{className:`text-xs font-mono mt-1 font-semibold ${y.metrics.delta_nodes<0?"text-red-600":"text-[#64748B]"}`,children:[y.metrics.delta_nodes," node delta"]})]}),a.jsxs("div",{className:"p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[11px] text-[#64748B] font-medium",children:"Total Edges"}),a.jsx("div",{className:"text-2xl font-bold text-[#172033] font-mono mt-1",children:y.metrics.post_edges}),a.jsxs("div",{className:`text-xs font-mono mt-1 font-semibold ${y.metrics.delta_edges<0?"text-red-600":"text-[#64748B]"}`,children:[y.metrics.delta_edges," edge delta"]})]}),a.jsxs("div",{className:"p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[11px] text-[#64748B] font-medium",children:"Giant Component (WCC)"}),a.jsx("div",{className:"text-2xl font-bold text-[#172033] font-mono mt-1",children:y.metrics.post_largest_wcc_size}),a.jsxs("div",{className:`text-xs font-mono mt-1 font-semibold ${y.metrics.delta_largest_wcc_size<0?"text-amber-600":"text-[#64748B]"}`,children:[y.metrics.delta_largest_wcc_size," pkgs shift"]})]}),a.jsxs("div",{className:"p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[11px] text-[#64748B] font-medium",children:"Affected Packages"}),a.jsx("div",{className:"text-2xl font-bold text-indigo-600 font-mono mt-1",children:y.metrics.affected_nodes_count}),a.jsx("div",{className:"text-xs text-[#64748B] mt-1 font-medium",children:"Direct & transitive callers"})]})]})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-[#E2E8F0] pb-3",children:[a.jsxs("h4",{className:"text-sm font-bold text-[#172033] flex items-center gap-2",children:[a.jsx(Gs,{className:"w-4 h-4 text-indigo-600"}),"Top Affected Downstream Packages (",y.affected_nodes.length,")"]}),a.jsx("span",{className:"text-xs text-[#64748B]",children:"Packages whose dependency chains were directly or transitively severed"})]}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Package Name"}),a.jsx("th",{children:"Relationship"}),a.jsx("th",{children:"Pre In-Deg"}),a.jsx("th",{children:"Post In-Deg"}),a.jsx("th",{children:"Pre Out-Deg"}),a.jsx("th",{children:"Post Out-Deg"}),a.jsx("th",{children:"Inspect"})]})}),a.jsxs("tbody",{children:[y.affected_nodes.map(H=>a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-medium text-[#172033]",children:H.package_name}),a.jsx("td",{children:a.jsx("span",{className:`badge ${H.relationship.includes("DIRECT")?"badge-threat":"badge-neutral"}`,children:H.relationship})}),a.jsx("td",{className:"font-mono text-[#172033]",children:H.pre_in_degree}),a.jsx("td",{className:"font-mono text-[#172033]",children:H.post_in_degree}),a.jsx("td",{className:"font-mono text-[#172033]",children:H.pre_out_degree}),a.jsx("td",{className:"font-mono text-indigo-600 font-bold",children:H.post_out_degree}),a.jsx("td",{children:a.jsx("button",{onClick:()=>{s(H.package_name),e("graph3d")},className:"text-xs text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 font-mono font-semibold",children:"View in 3D →"})})]},H.package_name)),y.affected_nodes.length===0&&a.jsx("tr",{children:a.jsx("td",{colSpan:7,className:"text-center py-6 text-[#94A3B8] font-mono text-xs",children:"No downstream dependents were severed by this simulation."})})]})]})})]})]})]}),n==="baseline"&&a.jsxs("div",{className:"space-y-6",children:[a.jsxs("div",{className:"glass-panel p-4 space-y-3 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsx("div",{className:"text-xs font-bold text-[#475569] uppercase tracking-wide",children:"Select Precomputed Research Scenario"}),a.jsx("div",{className:"flex items-center gap-2 overflow-x-auto pb-1.5",children:N.map(H=>{const le=H.scenario_id===O;return a.jsxs("button",{onClick:()=>j(H.scenario_id),className:`p-3 rounded-xl text-xs font-mono text-left whitespace-nowrap transition-all border shrink-0 ${le?"bg-indigo-50 border-indigo-300 text-indigo-900 shadow-xs ring-1 ring-indigo-200":"bg-[#F8FAFC] border-[#E2E8F0] hover:bg-white text-[#475569]"}`,children:[a.jsxs("div",{className:"flex items-center justify-between gap-3",children:[a.jsx("span",{className:"font-bold text-[#172033]",children:H.scenario_id}),a.jsx("span",{className:"badge badge-neutral text-[9px]",children:H.scenario_type})]}),a.jsxs("div",{className:"text-[11px] text-[#64748B] mt-1",children:["Target: ",H.target_node||`${H.source_package}→${H.target_package}`," • ΔEdges: ",H.delta_edges]})]},H.scenario_id)})})]}),G&&a.jsxs("div",{className:"space-y-5 animate-fadeIn",children:[a.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-indigo-600 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[a.jsx("span",{className:"badge badge-primary",children:G.scenario_type}),a.jsx("span",{className:"badge badge-safe",children:G.execution_status})]}),a.jsx("h3",{className:"text-base font-bold text-[#172033] font-mono",children:G.scenario_id}),a.jsx("p",{className:"text-xs text-[#475569] mt-1 font-medium",children:G.description})]}),a.jsxs("div",{className:"text-right",children:[a.jsx("span",{className:"text-xs text-[#64748B] font-mono",children:"Affected Packages:"}),a.jsx("div",{className:"text-2xl font-bold text-indigo-600 font-mono",children:G.metrics.affected_nodes_count})]})]}),a.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono",children:[a.jsxs("div",{className:"p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[11px] font-medium",children:"Nodes (Pre / Post)"}),a.jsxs("div",{className:"text-base font-bold text-[#172033] mt-1",children:[G.metrics.baseline_nodes," → ",G.metrics.post_nodes]}),a.jsxs("div",{className:"text-red-600 text-[11px] mt-1 font-semibold",children:["Δ ",G.metrics.delta_nodes]})]}),a.jsxs("div",{className:"p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[11px] font-medium",children:"Edges (Pre / Post)"}),a.jsxs("div",{className:"text-base font-bold text-[#172033] mt-1",children:[G.metrics.baseline_edges," → ",G.metrics.post_edges]}),a.jsxs("div",{className:"text-red-600 text-[11px] mt-1 font-semibold",children:["Δ ",G.metrics.delta_edges]})]}),a.jsxs("div",{className:"p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[11px] font-medium",children:"Giant Component Size"}),a.jsxs("div",{className:"text-base font-bold text-[#172033] mt-1",children:[G.metrics.baseline_largest_wcc_size," → ",G.metrics.post_largest_wcc_size]}),a.jsxs("div",{className:"text-amber-600 text-[11px] mt-1 font-semibold",children:["Δ ",G.metrics.delta_wcc_size]})]}),a.jsxs("div",{className:"p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[11px] font-medium",children:"Isolate Nodes Created"}),a.jsxs("div",{className:"text-base font-bold text-[#172033] mt-1",children:["+",G.metrics.delta_isolates," isolates"]}),a.jsx("div",{className:"text-[#94A3B8] text-[11px] mt-1",children:"Orphaned packages"})]})]})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-[#E2E8F0] pb-3",children:[a.jsxs("h4",{className:"text-sm font-bold text-[#172033] flex items-center gap-2",children:[a.jsx(Gs,{className:"w-4 h-4 text-indigo-600"}),"Affected Nodes in Scenario (",G.affected_nodes.length,")"]}),a.jsx("span",{className:"text-xs text-[#64748B]",children:"Precomputed reachability shifts"})]}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Package Name"}),a.jsx("th",{children:"Change Type"}),a.jsx("th",{children:"Pre In-Deg"}),a.jsx("th",{children:"Post In-Deg"}),a.jsx("th",{children:"Δ In-Deg"}),a.jsx("th",{children:"Pre Reach"}),a.jsx("th",{children:"Post Reach"}),a.jsx("th",{children:"Inspect"})]})}),a.jsx("tbody",{children:G.affected_nodes.map(H=>a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-medium text-[#172033]",children:H.package_name}),a.jsx("td",{children:a.jsx("span",{className:"badge badge-neutral text-[10px]",children:H.change_type})}),a.jsx("td",{className:"font-mono text-[#172033]",children:H.pre_in_degree}),a.jsx("td",{className:"font-mono text-[#172033]",children:H.post_in_degree}),a.jsx("td",{className:"font-mono text-red-600 font-bold",children:H.delta_in_degree}),a.jsx("td",{className:"font-mono text-[#172033]",children:H.pre_downstream_reach}),a.jsx("td",{className:"font-mono text-indigo-600 font-bold",children:H.post_downstream_reach}),a.jsx("td",{children:a.jsx("button",{onClick:()=>{s(H.package_name),e("graph3d")},className:"text-xs text-indigo-600 hover:text-indigo-800 hover:underline font-mono font-semibold",children:"Inspect →"})})]},H.package_name))})]})})]})]})]})]})},ex=`{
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
}`,fM=`{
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
}`,hM=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=Ee.useState(ex),[l,d]=Ee.useState(!1),[u,h]=Ee.useState(null),[m,g]=Ee.useState(null),S=async()=>{d(!0),g(null);try{const v=await rn.analyzeProject({manifest_content:n,project_label:"Imported Manifest"});h(v)}catch(v){g(v.message||"Failed to analyze project manifest.")}finally{d(!1)}},_=v=>{var b;const E=(b=v.target.files)==null?void 0:b[0];if(!E)return;const w=new FileReader;w.onload=y=>{var F;const p=(F=y.target)==null?void 0:F.result;r(p),g(null)},w.readAsText(E)};return a.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"text-xl font-bold tracking-tight text-[#172033] flex items-center gap-2",children:[a.jsx(ox,{className:"w-5 h-5 text-indigo-600"}),"Project Dependency Manifest Scanner"]}),a.jsxs("p",{className:"text-xs text-[#667085] mt-1",children:["Import an external ",a.jsx("code",{className:"text-[#172033] bg-[#F1F5F9] px-1 py-0.5 rounded font-mono",children:"package.json"})," to evaluate vulnerability overlap and topological exposure against the SentinelGraph knowledge graph"]})]}),a.jsx("div",{className:"flex items-center gap-2",children:a.jsxs("label",{className:"btn-secondary text-xs cursor-pointer shadow-2xs",children:[a.jsx(J0,{className:"w-3.5 h-3.5 text-[#64748B]"}),"Upload File",a.jsx("input",{type:"file",accept:".json",onChange:_,className:"hidden"})]})})]}),a.jsx(Ga,{message:"Strict In-Memory Isolation: Uploaded manifests and parsed dependency trees are evaluated strictly in transient memory. No external packages are installed, no scripts are executed, and no data is merged into the frozen canonical research baseline.",variant:"info"}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-indigo-600 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx(W0,{className:"w-4 h-4 text-indigo-600"}),a.jsxs("h3",{className:"text-sm font-bold text-[#172033]",children:["Project Manifest (",a.jsx("span",{className:"font-mono text-xs",children:"package.json"}),")"]})]}),a.jsxs("div",{className:"flex items-center gap-2 text-xs",children:[a.jsx("span",{className:"text-[#64748B]",children:"Load Template:"}),a.jsx("button",{type:"button",onClick:()=>r(ex),className:"px-2.5 py-1 rounded-lg bg-[#F8FAFC] hover:bg-white text-[#475569] hover:text-indigo-700 font-medium border border-[#E2E8F0] shadow-2xs transition-all",children:"Enterprise App (With Vulnerabilities)"}),a.jsx("button",{type:"button",onClick:()=>r(fM),className:"px-2.5 py-1 rounded-lg bg-[#F8FAFC] hover:bg-white text-[#475569] hover:text-indigo-700 font-medium border border-[#E2E8F0] shadow-2xs transition-all",children:"Clean Microservice"})]})]}),a.jsx("textarea",{value:n,onChange:v=>r(v.target.value),rows:9,className:"w-full bg-white border border-[#E2E8F0] rounded-xl p-3.5 text-xs font-mono text-[#172033] shadow-2xs focus:outline-none focus:border-indigo-600 leading-relaxed resize-y",placeholder:"Paste package.json contents here..."}),a.jsxs("div",{className:"flex items-center justify-between pt-1",children:[a.jsxs("span",{className:"text-xs text-[#64748B]",children:["Supports standard npm ",a.jsx("span",{className:"font-mono text-[#172033]",children:"dependencies"})," and ",a.jsx("span",{className:"font-mono text-[#172033]",children:"devDependencies"}),"."]}),a.jsx("button",{onClick:S,disabled:l,className:"btn-primary text-xs shadow-xs",children:l?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-1"}),"Cross-Referencing Knowledge Base..."]}):a.jsxs(a.Fragment,{children:[a.jsx(Ku,{className:"w-3.5 h-3.5 fill-current mr-1"}),"Analyze Project Manifest"]})})]}),m&&a.jsxs("div",{className:"p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2",children:[a.jsx(Ha,{className:"w-4 h-4 shrink-0"}),a.jsx("span",{children:m})]})]}),u&&a.jsxs("div",{className:"space-y-6 animate-fadeIn",children:[a.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4",children:[a.jsxs("div",{className:"p-4 rounded-xl bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsx("div",{className:"text-xs text-[#64748B] font-medium",children:"Total Dependencies"}),a.jsx("div",{className:"text-2xl font-bold text-[#172033] font-mono mt-1",children:u.summary.total_dependencies}),a.jsxs("div",{className:"text-[11px] text-[#94A3B8] mt-1 font-mono",children:[u.summary.runtime_dependencies," runtime • ",u.summary.dev_dependencies," dev"]})]}),a.jsxs("div",{className:"p-4 rounded-xl bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsx("div",{className:"text-xs text-[#64748B] font-medium",children:"Canonical Overlap"}),a.jsxs("div",{className:"text-2xl font-bold text-indigo-600 font-mono mt-1",children:[u.summary.canonical_overlap_pct,"%"]}),a.jsxs("div",{className:"text-[11px] text-[#64748B] mt-1 font-mono",children:[u.summary.canonical_overlap_count," of ",u.summary.total_dependencies," in 1,000 baseline"]})]}),a.jsxs("div",{className:`p-4 rounded-xl border shadow-sm ${u.summary.vulnerable_dependencies_count>0?"bg-red-50/50 border-red-200":"bg-white border-[#E2E8F0]"}`,children:[a.jsx("div",{className:"text-xs text-[#64748B] font-medium",children:"Confirmed Vulnerabilities"}),a.jsx("div",{className:`text-2xl font-bold font-mono mt-1 ${u.summary.vulnerable_dependencies_count>0?"text-red-600":"text-emerald-700"}`,children:u.summary.vulnerable_dependencies_count}),a.jsx("div",{className:"text-[11px] text-[#64748B] mt-1 font-mono",children:u.summary.vulnerable_dependencies_count>0?"Matches verified advisory":"Zero known matches"})]}),a.jsxs("div",{className:"p-4 rounded-xl bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsx("div",{className:"text-xs text-[#64748B] font-medium",children:"Composite Risk Score"}),a.jsxs("div",{className:"text-2xl font-bold text-indigo-700 font-mono mt-1",children:[u.summary.composite_exposure_score," / 100"]}),a.jsx("div",{className:"text-[11px] text-[#94A3B8] mt-1 font-mono",children:"Topological + advisory exposure"})]})]}),u.vulnerable_packages.length>0&&a.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-red-600 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-[#E2E8F0] pb-3",children:[a.jsxs("h4",{className:"text-sm font-bold text-[#172033] flex items-center gap-2",children:[a.jsx(Yi,{className:"w-4 h-4 text-red-600"}),"Confirmed Vulnerable Packages in Project (",u.vulnerable_packages.length,")"]}),a.jsx("span",{className:"badge badge-threat",children:"Action Required"})]}),a.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:u.vulnerable_packages.map(v=>a.jsxs("div",{className:"p-4 rounded-xl bg-red-50/60 border border-red-200 space-y-2.5 shadow-2xs",children:[a.jsxs("div",{className:"flex items-center justify-between",children:[a.jsx("span",{className:"font-mono font-bold text-[#172033] text-sm",children:v.package_name}),a.jsx("span",{className:"badge badge-threat",children:v.severity})]}),a.jsxs("div",{className:"text-xs text-[#475569] font-mono",children:["Declared Range: ",a.jsx("span",{className:"text-[#172033] font-semibold",children:v.declared_version_range}),v.canonical_assessed_version&&a.jsxs("span",{children:[" • Assessed: ",a.jsx("span",{className:"text-red-700 font-bold",children:v.canonical_assessed_version})]})]}),a.jsx("p",{className:"text-xs text-[#475569] leading-relaxed font-medium",children:v.advisory_summary||"Active security advisory detected in canonical database."}),a.jsxs("div",{className:"flex items-center justify-between pt-2 border-t border-red-200 text-xs font-mono",children:[a.jsxs("span",{className:"text-[#64748B]",children:["Blast Radius: ",v.downstream_reach," pkgs"]}),a.jsx("button",{onClick:()=>{s(v.package_name),e("graph3d")},className:"text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 font-semibold",children:"Inspect in 3D Universe →"})]})]},v.package_name))})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-[#E2E8F0] pb-3",children:[a.jsxs("h4",{className:"text-sm font-bold text-[#172033] flex items-center gap-2",children:[a.jsx(Gs,{className:"w-4 h-4 text-indigo-600"}),"Parsed Project Dependencies Breakdown (",u.dependencies.length,")"]}),a.jsx("span",{className:"text-xs text-[#64748B]",children:"Cross-referenced against SentinelGraph"})]}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Package Name"}),a.jsx("th",{children:"Declared Range"}),a.jsx("th",{children:"Type"}),a.jsx("th",{children:"SentinelGraph Baseline"}),a.jsx("th",{children:"In-Degree"}),a.jsx("th",{children:"Downstream Reach"}),a.jsx("th",{children:"Risk (M7)"}),a.jsx("th",{children:"Action"})]})}),a.jsx("tbody",{children:u.dependencies.map(v=>a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-medium text-[#172033]",children:v.package_name}),a.jsx("td",{className:"font-mono text-[#64748B] text-xs",children:v.declared_version_range}),a.jsx("td",{children:a.jsx("span",{className:"badge badge-neutral text-[10px]",children:v.dep_type})}),a.jsx("td",{children:a.jsx("span",{className:`badge ${v.is_vulnerable?"badge-threat":v.in_canonical_baseline?"badge-safe":"badge-neutral"}`,children:v.is_vulnerable?"MATCHED_VULNERABILITY":v.in_canonical_baseline?"CANONICAL (NO KNOWN MATCH)":"EXTERNAL (UNASSESSED)"})}),a.jsx("td",{className:"font-mono text-[#172033]",children:v.in_degree_runtime}),a.jsx("td",{className:"font-mono text-[#172033]",children:v.downstream_reach}),a.jsx("td",{className:"font-mono font-semibold text-indigo-700",children:v.in_canonical_baseline?v.m7_score.toFixed(3):"—"}),a.jsx("td",{children:v.in_canonical_baseline?a.jsx("button",{onClick:()=>{s(v.package_name),e("graph3d")},className:"text-xs text-indigo-600 hover:text-indigo-800 hover:underline font-mono font-semibold",children:"View Node →"}):a.jsx("span",{className:"text-xs text-[#94A3B8] font-mono",children:"External"})})]},v.package_name))})]})})]})]})]})},pM=({onSelectPackage:s,onNavigateTab:e})=>{const[n,r]=Ee.useState([]),[l,d]=Ee.useState([]),[u,h]=Ee.useState("SOL-01"),[m,g]=Ee.useState("ALL"),[S,_]=Ee.useState(!0);Ee.useEffect(()=>{Promise.all([rn.getOptimizations(),rn.getBudgetSensitivity()]).then(([p,F])=>{r(p.solutions),d(F.sensitivity_records),p.solutions.length>0&&h(p.solutions[0].solution_id),_(!1)}).catch(p=>console.error("Optimization load error:",p))},[]);const v=n.find(p=>p.solution_id===u),E=n.filter(p=>m==="ALL"?!0:p.cost_model===m),w=p=>{g(p);const F=n.filter(D=>p==="ALL"||D.cost_model===p);F.length>0&&!F.some(D=>D.solution_id===u)&&h(F[0].solution_id)},b=p=>{switch(p){case"EXACT_OPTIMAL":return"Exact ILP";case"GREEDY_EFFICIENCY":return"Greedy Heuristic";case"RANK_M7":return"Rank Baseline (M7)";case"RANK_M1":return"Rank Baseline (M1)";default:return p}},y=p=>{const D=p.solution_id.split("_").find(N=>N.startsWith("B"))||`B${p.budget}`;return`${b(p.method)} • ${D}`};return a.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[a.jsxs("div",{className:"flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"text-xl font-bold tracking-tight text-[#172033] flex items-center gap-2",children:[a.jsx(rx,{className:"w-5 h-5 text-indigo-600"}),"Remediation Optimization & Pareto Tradeoffs"]}),a.jsx("p",{className:"text-xs text-[#667085] mt-1",children:"Combinatorial ILP & greedy heuristic solvers optimizing structural mitigation under budget constraints"})]}),a.jsx("div",{className:"flex items-center gap-2",children:a.jsx("span",{className:"text-xs font-mono text-indigo-700 font-semibold px-3 py-1 rounded-md bg-indigo-50 border border-indigo-200",children:"16 Precomputed Solutions Available"})})]}),a.jsx(Ga,{message:"Hypothetical Optimization Heuristics: Modeled effort units (1.0 uniform cost, degree-weighted complexity) represent mathematical heuristics over static dependency graphs. They do NOT represent verified pull requests, developer refactoring hours, or semantic compatibility checks.",variant:"warning"}),a.jsxs("div",{className:"glass-panel p-4 space-y-3 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[a.jsx("div",{className:"text-xs font-semibold text-[#475569] uppercase tracking-wide",children:"Select Optimization Solution Run"}),a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("span",{className:"text-xs text-[#64748B]",children:"Cost Model:"}),a.jsxs("select",{value:m,onChange:p=>w(p.target.value),className:"bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1 text-xs text-[#172033] font-medium shadow-2xs focus:outline-none focus:border-indigo-600",children:[a.jsx("option",{value:"ALL",children:"All Cost Models (16)"}),a.jsx("option",{value:"UNIFORM",children:"Uniform Cost Model (11)"}),a.jsx("option",{value:"BY_TYPE",children:"By Type Cost Model (3)"}),a.jsx("option",{value:"BY_DEGREE",children:"By Degree Cost Model (2)"})]})]})]}),a.jsx("div",{className:"flex items-center gap-2.5 overflow-x-auto pb-1.5 pt-0.5",children:E.map(p=>{const F=p.solution_id===u;return a.jsxs("button",{onClick:()=>h(p.solution_id),className:`p-3 rounded-xl text-xs font-mono text-left whitespace-nowrap transition-all border shrink-0 ${F?"bg-indigo-50 border-indigo-300 text-indigo-950 shadow-xs ring-1 ring-indigo-200":"bg-[#F8FAFC] border-[#E2E8F0] hover:bg-white text-[#475569]"}`,children:[a.jsxs("div",{className:"flex items-center justify-between gap-3",children:[a.jsx("span",{className:"font-bold text-[#172033] text-xs",children:y(p)}),a.jsx("span",{className:"badge badge-primary text-[9px]",children:p.solver_status})]}),a.jsxs("div",{className:"text-[11px] text-[#64748B] mt-1.5 flex items-center gap-2",children:[a.jsxs("span",{children:["Budget: ",a.jsx("strong",{className:"text-[#172033]",children:p.budget})]}),a.jsx("span",{children:"•"}),a.jsxs("span",{children:["Cost: ",a.jsx("strong",{className:"text-[#172033]",children:p.total_cost.toFixed(1)})]}),a.jsx("span",{children:"•"}),a.jsxs("span",{children:["Mitigated: ",a.jsxs("strong",{className:"text-emerald-700",children:["+",p.reach_mitigated_total]})]})]})]},p.solution_id)})})]}),v&&a.jsxs("div",{className:"space-y-6",children:[a.jsxs("div",{className:"glass-panel p-5 space-y-4 border-l-4 border-l-indigo-600 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[a.jsx("span",{className:"badge badge-primary",children:b(v.method)}),a.jsxs("span",{className:"badge badge-neutral",children:[v.cost_model," COST MODEL"]})]}),a.jsx("h3",{className:"text-base font-bold text-[#172033] font-mono",children:v.solution_id}),a.jsxs("p",{className:"text-xs text-[#475569] mt-1 font-medium",children:["Objective: ",v.objective_type]})]}),a.jsxs("div",{className:"text-right",children:[a.jsx("div",{className:"text-[11px] font-mono text-[#64748B]",children:"Solver Status:"}),a.jsxs("div",{className:"text-sm font-mono font-bold text-emerald-700 flex items-center justify-end gap-1",children:[a.jsx(Yu,{className:"w-3.5 h-3.5 text-emerald-600"})," ",v.solver_status," (",v.computation_time_ms.toFixed(1)," ms)"]})]})]}),a.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono",children:[a.jsxs("div",{className:"p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[11px] font-medium",children:"Budget Consumption"}),a.jsxs("div",{className:"text-lg font-bold text-[#172033] mt-1",children:[v.total_cost.toFixed(1)," / ",v.budget.toFixed(1)]}),a.jsxs("div",{className:"text-[11px] text-indigo-700 font-semibold mt-1",children:[(v.budget_utilized<=1?v.budget_utilized*100:v.budget_utilized).toFixed(1),"% utilized"]})]}),a.jsxs("div",{className:"p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[11px] font-medium",children:"Actions Selected"}),a.jsxs("div",{className:"text-lg font-bold text-[#172033] mt-1",children:[v.actions_selected_count," actions"]}),a.jsx("div",{className:"text-[11px] text-[#94A3B8] mt-1",children:"From candidate pool"})]}),a.jsxs("div",{className:"p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[11px] font-medium",children:"Total Reach Mitigated"}),a.jsx("div",{className:"text-lg font-bold text-emerald-700 mt-1",children:v.reach_mitigated_total}),a.jsxs("div",{className:"text-[11px] text-[#64748B] mt-1",children:[v.packages_reach_reduced," packages benefited"]})]}),a.jsxs("div",{className:"p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("div",{className:"text-[#64748B] text-[11px] font-medium",children:"Advisories Addressed"}),a.jsxs("div",{className:"text-lg font-bold text-red-600 mt-1",children:[v.positive_advisories_addressed," of 6"]}),a.jsx("div",{className:"text-[11px] text-[#94A3B8] mt-1",children:"Known positive matches"})]})]})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-[#E2E8F0] pb-3",children:[a.jsxs("h4",{className:"text-xs font-mono font-bold uppercase tracking-wider text-[#172033] flex items-center gap-2",children:[a.jsx(px,{className:"w-4 h-4 text-indigo-600"}),"Funded Remediation Actions (",v.actions.length,")"]}),a.jsx("span",{className:"text-[11px] font-mono text-[#64748B]",children:"Order of execution priority"})]}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Action ID"}),a.jsx("th",{children:"Action Type"}),a.jsx("th",{children:"Target Package / Edge"}),a.jsx("th",{children:"Cost Allocated"}),a.jsx("th",{children:"Vulnerability Status"}),a.jsx("th",{children:"Reach Mitigated"}),a.jsx("th",{children:"Inspect"})]})}),a.jsxs("tbody",{children:[v.actions.map(p=>a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-indigo-700",children:p.action_id}),a.jsx("td",{children:a.jsx("span",{className:"badge badge-neutral text-[10px]",children:p.action_type})}),a.jsx("td",{className:"font-mono text-[#172033] font-medium",children:p.target_entity}),a.jsxs("td",{className:"font-mono text-[#64748B]",children:[p.cost_allocated.toFixed(1)," units"]}),a.jsx("td",{children:a.jsx("span",{className:`badge ${p.vulnerability_status==="MATCHED_VULNERABILITY"?"badge-threat":"badge-neutral"}`,children:p.vulnerability_status})}),a.jsx("td",{className:"font-mono text-emerald-700 font-bold",children:p.standalone_reach_mitigated}),a.jsx("td",{children:a.jsx("button",{onClick:()=>{s(p.target_entity.split(" ")[0]),e("graph3d")},className:"text-xs font-mono text-indigo-600 hover:text-indigo-800 hover:underline font-semibold",children:"View Node →"})})]},p.action_id)),v.actions.length===0&&a.jsx("tr",{children:a.jsx("td",{colSpan:7,className:"text-center py-6 text-[#94A3B8] font-mono text-xs",children:"Zero actions funded under this budget tier."})})]})]})})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex items-center justify-between border-b border-[#E2E8F0] pb-3",children:[a.jsxs("h4",{className:"text-xs font-mono font-bold uppercase tracking-wider text-[#172033] flex items-center gap-2",children:[a.jsx(mx,{className:"w-4 h-4 text-indigo-600"}),"Budget Sensitivity & Diminishing Marginal Returns"]}),a.jsx("span",{className:"text-[11px] font-mono text-[#64748B]",children:"Empirical Pareto Frontier Table (Uniform Cost Model)"})]}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Budget Tier"}),a.jsx("th",{children:"Cost Model"}),a.jsx("th",{children:"Solver Method"}),a.jsx("th",{children:"Total Cost"}),a.jsx("th",{children:"Actions Funded"}),a.jsx("th",{children:"Reach Mitigated"}),a.jsx("th",{children:"Advisories Addressed"}),a.jsx("th",{children:"Marginal Gain"}),a.jsx("th",{children:"Action"})]})}),a.jsx("tbody",{children:l.slice(0,10).map((p,F)=>a.jsxs("tr",{children:[a.jsxs("td",{className:"font-mono font-bold text-[#172033]",children:["Tier ",p.budget_tier.toFixed(1)]}),a.jsx("td",{className:"font-mono text-xs text-[#64748B]",children:p.cost_model}),a.jsx("td",{children:a.jsx("span",{className:"badge badge-neutral text-[9px]",children:b(p.solver_method)})}),a.jsx("td",{className:"font-mono text-[#172033]",children:p.total_cost.toFixed(1)}),a.jsx("td",{className:"font-mono text-[#172033]",children:p.selected_actions_count}),a.jsx("td",{className:"font-mono text-emerald-700 font-bold",children:p.reach_mitigated}),a.jsx("td",{className:"font-mono text-red-600 font-medium",children:p.advisories_addressed}),a.jsxs("td",{className:"font-mono text-indigo-700 font-semibold",children:["+",p.marginal_gain.toFixed(2)]}),a.jsx("td",{children:a.jsx("button",{onClick:()=>{const D=n.find(N=>Math.abs(N.budget-p.budget_tier)<.001&&N.cost_model===p.cost_model);D&&(h(D.solution_id),window.scrollTo({top:180,behavior:"smooth"}))},className:"text-xs font-mono text-indigo-600 hover:text-indigo-800 hover:underline font-semibold",children:"Load Solution →"})})]},F))})]})})]})]})]})},mM=({onNavigateTab:s})=>{const[e,n]=Ee.useState(null);return Ee.useEffect(()=>{rn.getAbout().then(r=>n(r))},[]),a.jsxs("div",{className:"space-y-6 animate-fadeIn pb-12",children:[a.jsxs("div",{className:"border-b border-[#E2E8F0] pb-4",children:[a.jsxs("h2",{className:"text-xl font-bold tracking-tight text-[#172033] flex items-center gap-2",children:[a.jsx(sx,{className:"w-5 h-5 text-indigo-600"}),"Research Methodology & Architectural Specification"]}),a.jsx("p",{className:"text-xs text-[#667085] mt-1",children:"Formal academic foundations, graph orientation conventions, scoring algorithms, and scientific limitations"})]}),a.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[a.jsxs("div",{className:"glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex items-center gap-2 border-b border-[#E2E8F0] pb-2.5",children:[a.jsx(Dl,{className:"w-4 h-4 text-indigo-600"}),a.jsx("h3",{className:"text-xs font-mono font-bold text-[#172033] uppercase tracking-wider",children:"Graph Direction & Topological Conventions"})]}),a.jsxs("div",{className:"space-y-3 text-xs leading-relaxed text-[#475569]",children:[a.jsxs("div",{className:"p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200/80 font-mono",children:[a.jsx("strong",{className:"text-indigo-950 font-bold",children:"Edge Direction (A ──► B):"}),a.jsx("div",{className:"my-2 p-2 rounded-lg bg-white border border-indigo-200/60 text-[11px] text-center text-indigo-700 font-semibold shadow-2xs",children:"Package A [Consumer / Caller] ────► Package B [Dependency / Library]"}),a.jsxs("p",{className:"text-indigo-900 font-normal",children:["A directed edge from Package A to Package B denotes that ",a.jsx("em",{children:"Package A declares a dependency on Package B"}),"."]})]}),a.jsxs("ul",{className:"space-y-2 list-disc list-inside text-[#64748B] font-mono text-[11px]",children:[a.jsxs("li",{children:[a.jsx("strong",{className:"text-[#172033]",children:"In-Degree (N_in):"})," Count of packages declaring a direct dependency on this package. Directly measures immediate blast radius."]}),a.jsxs("li",{children:[a.jsx("strong",{className:"text-[#172033]",children:"Out-Degree (N_out):"})," Count of packages this package depends upon. Measures inherited transitive attack surface."]}),a.jsxs("li",{children:[a.jsx("strong",{className:"text-[#172033]",children:"PageRank:"})," Power-iteration centrality measuring how recursive structural authority concentrates in this package."]}),a.jsxs("li",{children:[a.jsx("strong",{className:"text-[#172033]",children:"Downstream Reach:"})," Total unique packages reachable in the reverse dependency graph (full cascading blast radius)."]})]}),s&&a.jsx("button",{onClick:()=>s("graph3d"),className:"text-xs font-mono text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 pt-1 font-semibold",children:"Inspect Topological Graph in 3D Universe →"})]})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex items-center gap-2 border-b border-[#E2E8F0] pb-2.5",children:[a.jsx(ux,{className:"w-4 h-4 text-red-600"}),a.jsx("h3",{className:"text-xs font-mono font-bold text-[#172033] uppercase tracking-wider",children:"Vulnerability Assessment Semantics"})]}),a.jsxs("div",{className:"space-y-2.5 text-xs",children:[a.jsxs("div",{className:"p-3 rounded-xl bg-red-50/70 border border-red-200",children:[a.jsxs("div",{className:"flex items-center justify-between",children:[a.jsx("span",{className:"font-mono font-bold text-red-800",children:"MATCHED_VULNERABILITY (n=6)"}),a.jsx("span",{className:"badge badge-threat text-[9px]",children:"Verified Threat"})]}),a.jsxs("p",{className:"text-[11px] text-red-950 mt-1 leading-relaxed",children:["Exact semantic version matched an active, non-withdrawn Google OSV advisory. Verified packages: ",a.jsx("code",{className:"text-red-700 font-bold bg-white px-1 py-0.5 rounded border border-red-200",children:"hoek"}),", ",a.jsx("code",{className:"text-red-700 font-bold bg-white px-1 py-0.5 rounded border border-red-200",children:"ammo"}),", ",a.jsx("code",{className:"text-red-700 font-bold bg-white px-1 py-0.5 rounded border border-red-200",children:"hapi"}),", ",a.jsx("code",{className:"text-red-700 font-bold bg-white px-1 py-0.5 rounded border border-red-200",children:"node-forge"}),", ",a.jsx("code",{className:"text-red-700 font-bold bg-white px-1 py-0.5 rounded border border-red-200",children:"urllib"}),", ",a.jsx("code",{className:"text-red-700 font-bold bg-white px-1 py-0.5 rounded border border-red-200",children:"request"}),"."]}),s&&a.jsx("button",{onClick:()=>s("vulnerabilities"),className:"mt-2 text-xs font-mono text-red-700 hover:underline flex items-center gap-1 font-semibold",children:"View 6 Positives in Vulnerability Analysis →"})]}),a.jsxs("div",{className:"p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]",children:[a.jsx("span",{className:"font-mono font-bold text-[#172033]",children:"NO_KNOWN_MATCH (n=994)"}),a.jsxs("p",{className:"text-[11px] text-[#667085] mt-1 leading-relaxed",children:["No matching advisory found in OSV feeds for this version. ",a.jsx("em",{className:"text-[#172033] font-medium",children:"Crucially, absence of advisory evidence is NOT proof of security."})]})]}),a.jsxs("div",{className:"p-3 rounded-xl bg-amber-50/70 border border-amber-200",children:[a.jsx("span",{className:"font-mono font-bold text-amber-900",children:"QUERY_FAILED (n=2)"}),a.jsxs("p",{className:"text-[11px] text-amber-900 mt-1 leading-relaxed",children:["Metadata collection from npm registry failed (",a.jsx("code",{className:"text-amber-800 font-semibold bg-white px-1 py-0.5 rounded border border-amber-200",children:"@types/inquirer"}),", ",a.jsx("code",{className:"text-amber-800 font-semibold bg-white px-1 py-0.5 rounded border border-amber-200",children:"inquirer"}),"). Strictly segregated from negative outcomes."]})]})]})]})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-4 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2.5",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx(Gs,{className:"w-4 h-4 text-indigo-600"}),a.jsx("h3",{className:"text-xs font-mono font-bold text-[#172033] uppercase tracking-wider",children:"Risk Prioritization Models (M1 through M8)"})]}),s&&a.jsx("button",{onClick:()=>s("vulnerabilities"),className:"text-xs font-mono text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 font-semibold",children:"Interactive α-Slider & Model Comparison →"})]}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Model ID"}),a.jsx("th",{children:"Model Designation"}),a.jsx("th",{children:"Mathematical Formulation"}),a.jsx("th",{children:"Academic Purpose"})]})}),a.jsxs("tbody",{children:[a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-[#172033]",children:"M1"}),a.jsx("td",{className:"font-mono text-xs text-[#475569] font-medium",children:"Maximum OSV Severity"}),a.jsx("td",{className:"font-mono text-xs text-indigo-700 font-semibold",children:"max(MappedSeverity(a)) ∈ [0.0, 1.0]"}),a.jsx("td",{className:"text-xs text-[#667085]",children:"Traditional CVE/OSV advisory triage ranking"})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-[#172033]",children:"M2"}),a.jsx("td",{className:"font-mono text-xs text-[#475569] font-medium",children:"Runtime PageRank Percentile"}),a.jsx("td",{className:"font-mono text-xs text-indigo-700 font-semibold",children:"PctRank(PageRank_runtime)"}),a.jsx("td",{className:"text-xs text-[#667085]",children:"Pure graph centrality triage"})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-[#172033]",children:"M3"}),a.jsx("td",{className:"font-mono text-xs text-[#475569] font-medium",children:"Runtime In-Degree Percentile"}),a.jsx("td",{className:"font-mono text-xs text-indigo-700 font-semibold",children:"PctRank(InDegree_runtime)"}),a.jsx("td",{className:"text-xs text-[#667085]",children:"Direct popularity triage"})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-[#172033]",children:"M4"}),a.jsx("td",{className:"font-mono text-xs text-[#475569] font-medium",children:"Runtime Downstream Reach"}),a.jsx("td",{className:"font-mono text-xs text-indigo-700 font-semibold",children:"PctRank(DownstreamReach_runtime)"}),a.jsx("td",{className:"text-xs text-[#667085]",children:"Full transitive blast radius"})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-[#172033]",children:"M5"}),a.jsx("td",{className:"font-mono text-xs text-[#475569] font-medium",children:"Composite Exposure Baseline"}),a.jsx("td",{className:"font-mono text-xs text-indigo-700 font-semibold",children:"(M2 + M3 + M4) / 3"}),a.jsx("td",{className:"text-xs text-[#667085]",children:"Equal-weighted average of PR, In-Degree, and Reach percentiles"})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-[#172033]",children:"M6"}),a.jsx("td",{className:"font-mono text-xs text-[#475569] font-medium",children:"Gated Remediation Multiplier"}),a.jsx("td",{className:"font-mono text-xs text-red-600 font-semibold",children:"S_vuln · (1 + S_graph)"}),a.jsx("td",{className:"text-xs text-[#667085]",children:"Zeroes unlabelled nodes; graph structure breaks ties among confirmed flaws"})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-[#172033]",children:"M7"}),a.jsx("td",{className:"font-mono text-xs text-[#475569] font-medium",children:"Additive Hybrid Model"}),a.jsx("td",{className:"font-mono text-xs text-indigo-700 font-semibold",children:"α·S_vuln + (1 - α)·S_graph"}),a.jsx("td",{className:"text-xs text-[#667085]",children:"Additive hybrid (default α = 0.5) for proactive attack-surface monitoring"})]}),a.jsxs("tr",{children:[a.jsx("td",{className:"font-mono font-bold text-[#172033]",children:"M8"}),a.jsx("td",{className:"font-mono text-xs text-[#475569] font-medium",children:"All-Declarations Sensitivity"}),a.jsx("td",{className:"font-mono text-xs text-indigo-700 font-semibold",children:"S_vuln · (1 + S_graph_all)"}),a.jsx("td",{className:"text-xs text-[#667085]",children:"Sensitivity variant testing dev/peer/optional dependency distortion"})]})]})]})})]}),a.jsxs("div",{className:"glass-panel p-5 space-y-3 border-l-4 border-l-amber-600 bg-white border border-[#E2E8F0] shadow-sm",children:[a.jsxs("div",{className:"flex items-center gap-2 border-b border-[#E2E8F0] pb-2.5",children:[a.jsx(H0,{className:"w-4 h-4 text-amber-600"}),a.jsx("h3",{className:"text-xs font-mono font-bold text-[#172033] uppercase tracking-wider",children:"Scientific Limitations & Boundary Disclosures"})]}),a.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[#475569] leading-relaxed",children:[a.jsxs("div",{className:"space-y-1",children:[a.jsx("strong",{className:"text-amber-900 font-mono",children:"1. Open-World Graph Truncation:"}),a.jsx("p",{className:"text-[#667085]",children:"Dependencies pointing outside the canonical 1,000 package population are modeled as boundary leaves in induced views."})]}),a.jsxs("div",{className:"space-y-1",children:[a.jsx("strong",{className:"text-amber-900 font-mono",children:"2. Static Package-Level Topologies:"}),a.jsx("p",{className:"text-[#667085]",children:"SentinelGraph evaluates package manifest declarations, not dynamic execution call-trees or dead-code elimination."})]}),a.jsxs("div",{className:"space-y-1",children:[a.jsx("strong",{className:"text-amber-900 font-mono",children:"3. No Zero-Day Synthesis:"}),a.jsx("p",{className:"text-[#667085]",children:"The platform matches published advisories (CVE/GHSA) and measures structural exposure; it does not claim zero-day forecasting."})]}),a.jsxs("div",{className:"space-y-1",children:[a.jsx("strong",{className:"text-amber-900 font-mono",children:"4. Hypothetical Remediation Heuristics:"}),a.jsx("p",{className:"text-[#667085]",children:"Simulations and optimization actions represent mathematical graph state transitions, not verified production code refactorings."})]})]})]})]})},xM=()=>{var _t,We,L,T;const[s,e]=Ee.useState("exposure"),[n,r]=Ee.useState(null),[l,d]=Ee.useState("E3"),[u,h]=Ee.useState("VIEW_B"),[m,g]=Ee.useState("chalk"),[S,_]=Ee.useState("5.3.0"),[v,E]=Ee.useState(0),[w,b]=Ee.useState(10),[y,p]=Ee.useState(null),[F,D]=Ee.useState(!1),[N,Q]=Ee.useState(null),[O,j]=Ee.useState(null),[G,P]=Ee.useState("R4"),[C,V]=Ee.useState("Top 20% (Primary)"),[se,B]=Ee.useState("chalk"),[fe,pe]=Ee.useState("5.3.0"),[H,le]=Ee.useState(0),[I,ue]=Ee.useState(0),[ie,k]=Ee.useState(null),[te,Le]=Ee.useState(!1),[Z,he]=Ee.useState(null),[Me,_e]=Ee.useState(null),[Re,Fe]=Ee.useState(!0),[Ze,Mt]=Ee.useState(null);Ee.useEffect(()=>{let R=!0;return Fe(!0),Promise.allSettled([rn.getExposureExperiments(),rn.getRiskExperiments(),rn.getMLMetrics()]).then(([ce,xe,me])=>{R&&(ce.status==="fulfilled"&&(r(ce.value),ce.value.selected_experiment&&d(ce.value.selected_experiment)),xe.status==="fulfilled"&&j(xe.value),me.status==="fulfilled"&&_e(me.value),Fe(!1))}).catch(ce=>{R&&(Mt(ce.message||"Failed to load ML artifacts."),Fe(!1))}),()=>{R=!1}},[]);const dt=async R=>{const ce=R||m;D(!0),Q(null);try{const xe=await rn.predictExposureV2({package_name:ce,latest_version:S,direct_dependencies_count:Number(v),dev_dependencies_count:Number(w)},l,!0);p(xe)}catch(xe){Q(xe.message||"Prediction failed.")}finally{D(!1)}},Pt=async R=>{const ce=R||se;Le(!0),he(null);try{const xe=await rn.predictRisk({package_name:ce,latest_version:fe,direct_dependencies_count:Number(H),matched_advisories_count:Number(I)},G,!0);k(xe)}catch(xe){he(xe.message||"Risk prediction failed.")}finally{Le(!1)}},q=(R,ce,xe)=>{g(R),_(ce),E(xe),dt(R)},Yt=(R,ce,xe,me)=>{B(R),pe(ce),le(xe),ue(me),Pt(R)};if(Re)return a.jsxs("div",{className:"flex flex-col items-center justify-center p-16 space-y-3",children:[a.jsx("div",{className:"animate-spin rounded-full h-9 w-9 border-3 border-indigo-200 border-t-indigo-600"}),a.jsx("p",{className:"text-[#64748B] text-xs font-mono font-medium",children:"Loading Dual ML Research Benchmarks..."})]});if(Ze)return a.jsxs("div",{className:"p-6 bg-red-50 border border-red-200 rounded-xl m-6 text-red-900 flex items-center space-x-3",children:[a.jsx(Ha,{className:"w-6 h-6 flex-shrink-0 text-red-600"}),a.jsxs("div",{children:[a.jsx("h4",{className:"font-bold text-sm",children:"Failed to Load ML Benchmarks"}),a.jsx("p",{className:"text-xs text-red-700 mt-0.5",children:Ze})]})]});const ut=((n==null?void 0:n.metrics)||[]).filter(R=>R.experiment_id!==l?!1:u==="VIEW_B"?R.view.includes("View B"):u==="VIEW_A"?R.view.includes("View A"):!0),ot=((O==null?void 0:O.regression_metrics)||[]).filter(R=>R.experiment_id===G),Ye=((O==null?void 0:O.classification_metrics)||[]).filter(R=>R.experiment_id===G&&R.cutoff_tier.includes(C.split(" ")[0]));return a.jsxs("div",{className:"space-y-6 pb-12 animate-fadeIn",children:[a.jsxs("div",{className:"bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm",children:[a.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center space-x-2 text-indigo-600 font-semibold tracking-wider text-xs uppercase mb-1 font-mono",children:[a.jsx(hx,{className:"w-4 h-4"}),a.jsx("span",{children:"SentinelGraph Dual ML Research Suite"})]}),a.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-[#172033] tracking-tight",children:"Graph-Aware Exposure & Risk Prioritization"}),a.jsx("p",{className:"text-[#667085] text-sm mt-1 max-w-3xl leading-relaxed",children:"Rigorous comparative investigation of package metadata, graph topology, and vulnerability features for structural systemic exposure prediction and M7 multi-metric risk ranking surrogate learning."})]}),a.jsxs("div",{className:"flex items-center space-x-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-2.5 shrink-0 shadow-2xs",children:[a.jsx(ax,{className:"w-5 h-5 text-indigo-600"}),a.jsxs("div",{className:"text-xs",children:[a.jsx("div",{className:"text-[#64748B] font-medium",children:"Canonical Cohort"}),a.jsx("div",{className:"text-[#172033] font-bold font-mono",children:"1,000 Pkgs (700/150/150)"})]})]})]}),a.jsxs("div",{className:"flex flex-wrap gap-2 mt-6 border-t border-[#E2E8F0] pt-4",children:[a.jsxs("button",{onClick:()=>e("exposure"),className:`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${s==="exposure"?"bg-indigo-600 text-white shadow-xs":"bg-[#F8FAFC] text-[#475569] hover:text-[#172033] hover:bg-[#F1F5F9] border border-[#E2E8F0]"}`,children:[a.jsx(K0,{className:"w-4 h-4"}),a.jsx("span",{children:"Task 1: Systemic Exposure (E1–E5)"})]}),a.jsxs("button",{onClick:()=>e("risk"),className:`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${s==="risk"?"bg-indigo-600 text-white shadow-xs":"bg-[#F8FAFC] text-[#475569] hover:text-[#172033] hover:bg-[#F1F5F9] border border-[#E2E8F0]"}`,children:[a.jsx(Yi,{className:"w-4 h-4"}),a.jsx("span",{children:"Task 2: Risk Prioritization (R1–R4)"})]}),a.jsxs("button",{onClick:()=>e("historical"),className:`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${s==="historical"?"bg-indigo-600 text-white shadow-xs":"bg-[#F8FAFC] text-[#475569] hover:text-[#172033] hover:bg-[#F1F5F9] border border-[#E2E8F0]"}`,children:[a.jsx(Wp,{className:"w-4 h-4"}),a.jsx("span",{children:"Historical 9-Model Baseline"})]})]})]}),s==="exposure"&&a.jsxs("div",{className:"space-y-6",children:[a.jsx("div",{className:"grid grid-cols-1 md:grid-cols-5 gap-3",children:[{id:"E1",name:"Manifest Baseline",feats:"11 feats",f1:"0.4660",prauc:"0.2880",roc:"0.6418",highlight:!1},{id:"E2",name:"Enhanced Metadata",feats:"21 feats",f1:"0.5517",prauc:"0.5237",roc:"0.8062",highlight:!1},{id:"E3",name:"Graph-Aware (Best)",feats:"11 feats",f1:"0.8475",prauc:"0.8984",roc:"0.9700",highlight:!0},{id:"E4",name:"Metadata + Graph",feats:"32 feats",f1:"0.8136",prauc:"0.8923",roc:"0.9681",highlight:!1},{id:"E5",name:"Full Features + Vuln",feats:"40 feats",f1:"0.8136",prauc:"0.8923",roc:"0.9681",highlight:!1}].map(R=>a.jsxs("div",{onClick:()=>d(R.id),className:`cursor-pointer p-4 rounded-xl border transition-all ${l===R.id?"bg-indigo-50/70 border-indigo-300 shadow-xs ring-1 ring-indigo-200":"bg-white border-[#E2E8F0] hover:border-slate-300 hover:bg-[#F8FAFC]"}`,children:[a.jsxs("div",{className:"flex items-center justify-between text-xs mb-1",children:[a.jsx("span",{className:"font-bold text-indigo-700 font-mono",children:R.id}),a.jsx("span",{className:"text-[#94A3B8] text-[11px] font-mono",children:R.feats})]}),a.jsx("div",{className:"text-xs font-bold text-[#172033] truncate",children:R.name}),a.jsxs("div",{className:"mt-2 flex items-baseline justify-between font-mono",children:[a.jsx("span",{className:"text-xs text-[#64748B]",children:"Best F1:"}),a.jsx("span",{className:`text-sm font-bold ${R.highlight?"text-emerald-700":"text-[#172033]"}`,children:R.f1})]}),a.jsxs("div",{className:"flex items-baseline justify-between text-xs text-[#64748B] mt-0.5 font-mono",children:[a.jsx("span",{children:"PR-AUC:"}),a.jsx("span",{className:"font-semibold text-indigo-700",children:R.prauc})]})]},R.id))}),a.jsxs("div",{className:"p-4 bg-amber-50/80 border border-amber-200 rounded-xl flex items-start space-x-3 text-amber-950 text-xs shadow-2xs",children:[a.jsx(su,{className:"w-5 h-5 flex-shrink-0 text-amber-600 mt-0.5"}),a.jsxs("div",{className:"space-y-1",children:[a.jsxs("div",{children:[a.jsx("span",{className:"font-bold text-amber-900 uppercase tracking-wide mr-2 font-mono text-[11px]",children:"Scientific Framing:"}),"Task 1 predicts ",a.jsx("strong",{children:"graph-derived systemic exposure"})," (downstream dependents blast radius ≥ 8) derived from the induced runtime dependency network. It does ",a.jsx("em",{children:"not"})," predict software vulnerability presence or malware."]}),a.jsxs("div",{className:"text-amber-900/90 leading-relaxed",children:[a.jsx("strong",{children:"Transductive & Temporal Disclosures:"})," Graph metrics (E3–E5) are evaluated in a transductive setting on the observed 1,000-node graph (inductive cold-start generalization to unobserved external nodes is not claimed). Enhanced metadata features reflect cumulative cross-sectional snapshot state. Adding available OSV vulnerability features (E5 vs E4) did not produce a measurable improvement in exposure prediction."]})]})]}),a.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[a.jsxs("div",{className:"lg:col-span-2 bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-sm",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{children:[a.jsxs("h3",{className:"text-base font-bold text-[#172033] flex items-center space-x-2",children:[a.jsx(fx,{className:"w-4 h-4 text-indigo-600"}),a.jsxs("span",{children:["Six-Model Benchmark — ",l]})]}),a.jsx("p",{className:"text-xs text-[#667085] mt-0.5",children:n==null?void 0:n.experiment_descriptions[l]})]}),a.jsxs("div",{className:"flex items-center space-x-1 bg-[#F1F5F9] p-1 rounded-lg text-xs border border-[#E2E8F0]",children:[a.jsx("button",{onClick:()=>h("VIEW_B"),className:`px-2.5 py-1 rounded font-medium transition-all ${u==="VIEW_B"?"bg-white text-indigo-700 shadow-2xs font-semibold":"text-[#64748B] hover:text-[#172033]"}`,children:"View B (τ*)"}),a.jsx("button",{onClick:()=>h("VIEW_A"),className:`px-2.5 py-1 rounded font-medium transition-all ${u==="VIEW_A"?"bg-white text-indigo-700 shadow-2xs font-semibold":"text-[#64748B] hover:text-[#172033]"}`,children:"View A (0.50)"}),a.jsx("button",{onClick:()=>h("ALL"),className:`px-2.5 py-1 rounded font-medium transition-all ${u==="ALL"?"bg-white text-indigo-700 shadow-2xs font-semibold":"text-[#64748B] hover:text-[#172033]"}`,children:"All Views"})]})]}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Model"}),a.jsx("th",{children:"View (τ)"}),a.jsx("th",{children:"Accuracy"}),a.jsx("th",{children:"Precision"}),a.jsx("th",{children:"Recall"}),a.jsx("th",{children:"F1 Score"}),a.jsx("th",{children:"PR-AUC"}),a.jsx("th",{children:"ROC-AUC"}),a.jsx("th",{children:"CM (TP/FP/TN/FN)"}),a.jsx("th",{children:"Time"})]})}),a.jsx("tbody",{children:ut.map((R,ce)=>{const xe=R.f1_score>=.84||l==="E1"&&R.f1_score>=.46;return a.jsxs("tr",{className:`hover:bg-[#F8FAFC] transition-colors ${xe&&R.view.includes("View B")?"bg-emerald-50/50":""}`,children:[a.jsx("td",{className:"font-medium text-[#172033]",children:a.jsxs("div",{className:"flex items-center space-x-1.5",children:[xe&&R.view.includes("View B")&&a.jsx(Yu,{className:"w-3.5 h-3.5 text-emerald-600 shrink-0"}),a.jsx("span",{children:R.model_name})]})}),a.jsxs("td",{className:"text-[#64748B] whitespace-nowrap font-mono text-[11px]",children:["τ=",R.decision_threshold.toFixed(2)]}),a.jsxs("td",{className:"text-[#172033] font-mono",children:[(R.accuracy*100).toFixed(1),"%"]}),a.jsx("td",{className:"text-[#172033] font-mono",children:R.precision.toFixed(4)}),a.jsx("td",{className:"text-[#172033] font-mono",children:R.recall.toFixed(4)}),a.jsx("td",{className:"font-bold text-emerald-700 font-mono",children:R.f1_score.toFixed(4)}),a.jsx("td",{className:"text-indigo-700 font-medium font-mono",children:R.pr_auc.toFixed(4)}),a.jsx("td",{className:"text-[#172033] font-mono",children:R.roc_auc.toFixed(4)}),a.jsxs("td",{className:"text-[#64748B] font-mono text-[11px]",children:[R.true_positives,"/",R.false_positives,"/",R.true_negatives,"/",R.false_negatives]}),a.jsxs("td",{className:"text-[#94A3B8] font-mono text-[11px]",children:[R.training_time_seconds.toFixed(2),"s"]})]},ce)})})]})})]}),a.jsx("div",{className:"bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-sm flex flex-col justify-between",children:a.jsxs("div",{children:[a.jsxs("h3",{className:"text-base font-bold text-[#172033] flex items-center space-x-2",children:[a.jsx(Xp,{className:"w-4 h-4 text-indigo-600"}),a.jsx("span",{children:"Live Exposure Predictor"})]}),a.jsx("p",{className:"text-xs text-[#667085] mt-0.5",children:"Interactive prediction across E1–E5 with ground-truth comparison."}),a.jsxs("div",{className:"mt-3",children:[a.jsx("div",{className:"text-[11px] text-[#64748B] font-semibold mb-1",children:"Quick Benchmarks:"}),a.jsx("div",{className:"flex flex-wrap gap-1.5",children:[{name:"chalk",ver:"5.3.0",deps:0},{name:"express",ver:"4.19.2",deps:31},{name:"semver",ver:"7.6.0",deps:0},{name:"lodash",ver:"4.17.21",deps:0},{name:"yargs",ver:"17.7.2",deps:8}].map(R=>a.jsx("button",{onClick:()=>q(R.name,R.ver,R.deps),className:"px-2 py-1 bg-[#F1F5F9] hover:bg-indigo-50 text-[#475569] hover:text-indigo-700 rounded text-xs transition border border-[#E2E8F0] font-mono",children:R.name},R.name))})]}),a.jsxs("div",{className:"space-y-3 mt-4",children:[a.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-[#475569]",children:"Package Name"}),a.jsx("input",{type:"text",value:m,onChange:R=>g(R.target.value),className:"w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] font-mono shadow-2xs focus:outline-none focus:border-indigo-600"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-[#475569]",children:"SemVer Release"}),a.jsx("input",{type:"text",value:S,onChange:R=>_(R.target.value),className:"w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] font-mono shadow-2xs focus:outline-none focus:border-indigo-600"})]})]}),a.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-[#475569]",children:"Direct Deps"}),a.jsx("input",{type:"number",min:"0",value:v,onChange:R=>E(Number(R.target.value)),className:"w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] font-mono shadow-2xs focus:outline-none focus:border-indigo-600"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-[#475569]",children:"Active Feature Set"}),a.jsxs("select",{value:l,onChange:R=>d(R.target.value),className:"w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] shadow-2xs focus:outline-none focus:border-indigo-600 font-medium",children:[a.jsx("option",{value:"E1",children:"E1: Manifest Baseline (11 feats)"}),a.jsx("option",{value:"E2",children:"E2: Enhanced Metadata (21 feats)"}),a.jsx("option",{value:"E3",children:"E3: Graph-Aware (11 feats - Best)"}),a.jsx("option",{value:"E4",children:"E4: Metadata + Graph (32 feats)"}),a.jsx("option",{value:"E5",children:"E5: Full Features (40 feats)"})]})]})]}),a.jsx("button",{onClick:()=>dt(),disabled:F,className:"w-full py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold rounded-lg text-xs shadow-xs transition flex items-center justify-center space-x-2",children:F?a.jsx("span",{children:"Running Inference..."}):a.jsxs(a.Fragment,{children:[a.jsx(px,{className:"w-4 h-4"}),a.jsx("span",{children:"Predict Systemic Exposure"})]})}),N&&a.jsx("div",{className:"text-red-600 text-xs mt-1 font-medium",children:N})]}),y&&a.jsxs("div",{className:"mt-4 p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl space-y-2.5 shadow-2xs",children:[a.jsxs("div",{className:"flex items-center justify-between",children:[a.jsx("span",{className:"text-xs text-[#64748B]",children:"Predicted Classification:"}),a.jsx("span",{className:`px-2 py-0.5 rounded text-xs font-bold ${y.predicted_label===1?"bg-red-50 text-red-700 border border-red-200":"bg-emerald-50 text-emerald-700 border border-emerald-200"}`,children:y.exposure_classification})]}),a.jsxs("div",{className:"flex items-center justify-between text-xs",children:[a.jsx("span",{className:"text-[#64748B]",children:"Calibrated Probability:"}),a.jsxs("span",{className:"font-mono font-bold text-[#172033]",children:[(y.calibrated_probability*100).toFixed(1),"% (Threshold: ≥"," ",(y.decision_threshold*100).toFixed(1),"%)"]})]}),((_t=y.ground_truth)==null?void 0:_t.ground_truth_available)&&a.jsxs("div",{className:"pt-2 border-t border-[#E2E8F0] text-[11px] space-y-1",children:[a.jsx("div",{className:"text-[#64748B] font-semibold",children:"Observed Ground Truth:"}),a.jsxs("div",{className:"flex justify-between text-[#172033] font-mono",children:[a.jsx("span",{children:"Downstream Reach:"}),a.jsxs("span",{className:"font-bold",children:[y.ground_truth.measured_downstream_reach," packages"]})]}),a.jsxs("div",{className:"flex justify-between text-[#172033] font-mono",children:[a.jsx("span",{children:"Validation Assessment:"}),a.jsx("span",{className:"font-bold text-emerald-700",children:y.ground_truth.assessment})]})]})]})]})})]})]}),s==="risk"&&a.jsxs("div",{className:"space-y-6",children:[a.jsxs("div",{className:"p-4 bg-indigo-50/80 border border-indigo-200 rounded-xl flex items-start space-x-3 text-indigo-950 text-xs shadow-2xs",children:[a.jsx(su,{className:"w-5 h-5 flex-shrink-0 text-indigo-600 mt-0.5"}),a.jsxs("div",{className:"space-y-1",children:[a.jsxs("div",{children:[a.jsx("span",{className:"font-bold text-indigo-900 uppercase tracking-wide mr-2 font-mono text-[11px]",children:"M7 Surrogate Framing:"}),"Task 2 investigates learning SentinelGraph's multi-metric risk ranking formula:",a.jsx("code",{className:"mx-1 px-1.5 py-0.5 bg-white border border-indigo-200 rounded text-indigo-900 font-mono",children:"M7 = 0.5 × S_vuln + 0.5 × S_graph"}),"This operates as an explicit machine learning surrogate to evaluate whether ML models can approximate analytical multi-metric cybersecurity triage when graph or vulnerability features are withheld or provided."]}),a.jsxs("div",{className:"text-indigo-900/90 leading-relaxed",children:[a.jsx("strong",{children:"Cutoff & Real-World Disclosures:"})," Evaluated across retrospective cohort-relative cutoffs (Top 20% = 40.17) and prospective-safe training-derived cutoffs (Top 20% = 40.34, F1=0.9388). High surrogate accuracy demonstrates formula learnability without direct target leakage, NOT real-world incident probabilities."]})]})]}),a.jsx("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4",children:[{id:"R1",name:"Metadata Only",feats:"21 feats",r2:"0.1582",f1:"0.4086",sp:"0.4245"},{id:"R2",name:"Metadata + Graph",feats:"32 feats",r2:"0.9925",f1:"0.9412",sp:"0.9641"},{id:"R3",name:"Metadata + Vulnerability",feats:"29 feats",r2:"0.1650",f1:"0.4000",sp:"0.4324"},{id:"R4",name:"All Signals Combined",feats:"40 feats",r2:"0.9948",f1:"0.9615",sp:"0.9960"}].map(R=>a.jsxs("div",{onClick:()=>P(R.id),className:`cursor-pointer p-4 rounded-xl border transition-all ${G===R.id?"bg-indigo-50/70 border-indigo-300 shadow-xs ring-1 ring-indigo-200":"bg-white border-[#E2E8F0] hover:border-slate-300 hover:bg-[#F8FAFC]"}`,children:[a.jsxs("div",{className:"flex items-center justify-between text-xs mb-1",children:[a.jsx("span",{className:"font-bold text-indigo-700 font-mono",children:R.id}),a.jsx("span",{className:"text-[#94A3B8] text-[11px] font-mono",children:R.feats})]}),a.jsx("div",{className:"text-sm font-bold text-[#172033]",children:R.name}),a.jsxs("div",{className:"mt-2.5 space-y-1 text-xs font-mono",children:[a.jsxs("div",{className:"flex justify-between",children:[a.jsx("span",{className:"text-[#64748B]",children:"Regression R²:"}),a.jsx("span",{className:`font-bold ${parseFloat(R.r2)>.9?"text-emerald-700":"text-amber-700"}`,children:R.r2})]}),a.jsxs("div",{className:"flex justify-between",children:[a.jsx("span",{className:"text-[#64748B]",children:"Spearman ρ:"}),a.jsx("span",{className:"font-semibold text-indigo-700",children:R.sp})]}),a.jsxs("div",{className:"flex justify-between",children:[a.jsx("span",{className:"text-[#64748B]",children:"Top 20% F1:"}),a.jsx("span",{className:`font-bold ${parseFloat(R.f1)>.9?"text-emerald-700":"text-[#172033]"}`,children:R.f1})]})]})]},R.id))}),a.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[a.jsxs("div",{className:"lg:col-span-2 space-y-6",children:[a.jsxs("div",{className:"bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-sm",children:[a.jsxs("div",{className:"border-b border-[#E2E8F0] pb-3 mb-3",children:[a.jsxs("h3",{className:"text-base font-bold text-[#172033] flex items-center space-x-2",children:[a.jsx(mx,{className:"w-4 h-4 text-indigo-600"}),a.jsxs("span",{children:["Continuous M7 Regression — ",G]})]}),a.jsx("p",{className:"text-xs text-[#667085] mt-0.5",children:"Predicting continuous risk score M7 ∈ [0, 100]. Notice how R² leaps from 0.16 to >0.99 when dependency graph metrics are provided."})]}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Model"}),a.jsx("th",{children:"MAE"}),a.jsx("th",{children:"RMSE"}),a.jsx("th",{children:"R² Score"}),a.jsx("th",{children:"Spearman ρ"}),a.jsx("th",{children:"Time"})]})}),a.jsx("tbody",{children:ot.map((R,ce)=>a.jsxs("tr",{className:"hover:bg-[#F8FAFC] transition-colors",children:[a.jsx("td",{className:"font-medium text-[#172033]",children:R.model_name}),a.jsx("td",{className:"text-[#172033] font-mono",children:R.mae.toFixed(4)}),a.jsx("td",{className:"text-[#172033] font-mono",children:R.rmse.toFixed(4)}),a.jsx("td",{className:`font-bold font-mono ${R.r2_score>.9?"text-emerald-700":"text-amber-700"}`,children:R.r2_score.toFixed(4)}),a.jsx("td",{className:"font-bold text-indigo-700 font-mono",children:R.spearman_rho.toFixed(4)}),a.jsxs("td",{className:"text-[#94A3B8] font-mono text-[11px]",children:[R.training_time_seconds.toFixed(2),"s"]})]},ce))})]})})]}),a.jsxs("div",{className:"bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-sm",children:[a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3 border-b border-[#E2E8F0] pb-3",children:[a.jsxs("div",{children:[a.jsxs("h3",{className:"text-base font-bold text-[#172033] flex items-center space-x-2",children:[a.jsx(Yi,{className:"w-4 h-4 text-indigo-600"}),a.jsxs("span",{children:["High-Priority Classification & Sensitivity — ",G]})]}),a.jsx("p",{className:"text-xs text-[#667085] mt-0.5",children:"Classifying packages into cohort-relative top priority tiers."})]}),a.jsx("div",{className:"flex items-center space-x-1 bg-[#F1F5F9] p-1 rounded-lg text-xs border border-[#E2E8F0]",children:["Top 20% (Primary)","Top 10%","Top 25%"].map(R=>a.jsx("button",{onClick:()=>V(R),className:`px-2.5 py-1 rounded font-medium transition-all ${C.startsWith(R.split(" ")[0])?"bg-white text-indigo-700 shadow-2xs font-semibold":"text-[#64748B] hover:text-[#172033]"}`,children:R},R))})]}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Model"}),a.jsx("th",{children:"Threshold (τ*)"}),a.jsx("th",{children:"Accuracy"}),a.jsx("th",{children:"Precision"}),a.jsx("th",{children:"Recall"}),a.jsx("th",{children:"F1 Score"}),a.jsx("th",{children:"PR-AUC"}),a.jsx("th",{children:"ROC-AUC"})]})}),a.jsx("tbody",{children:Ye.map((R,ce)=>a.jsxs("tr",{className:"hover:bg-[#F8FAFC] transition-colors",children:[a.jsx("td",{className:"font-medium text-[#172033]",children:R.model_name}),a.jsxs("td",{className:"text-[#64748B] font-mono text-[11px]",children:["τ=",R.decision_threshold.toFixed(2)]}),a.jsxs("td",{className:"text-[#172033] font-mono",children:[(R.accuracy*100).toFixed(1),"%"]}),a.jsx("td",{className:"text-[#172033] font-mono",children:R.precision.toFixed(4)}),a.jsx("td",{className:"text-[#172033] font-mono",children:R.recall.toFixed(4)}),a.jsx("td",{className:`font-bold font-mono ${R.f1_score>.9?"text-emerald-700":"text-amber-700"}`,children:R.f1_score.toFixed(4)}),a.jsx("td",{className:"text-indigo-700 font-medium font-mono",children:R.pr_auc.toFixed(4)}),a.jsx("td",{className:"text-[#172033] font-mono",children:R.roc_auc.toFixed(4)})]},ce))})]})})]})]}),a.jsx("div",{className:"bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-sm flex flex-col justify-between",children:a.jsxs("div",{children:[a.jsxs("h3",{className:"text-base font-bold text-[#172033] flex items-center space-x-2",children:[a.jsx(Xp,{className:"w-4 h-4 text-indigo-600"}),a.jsx("span",{children:"Live Risk Prioritizer"})]}),a.jsx("p",{className:"text-xs text-[#667085] mt-0.5",children:"Evaluate package continuous M7 risk score and high-priority classification."}),a.jsxs("div",{className:"mt-3",children:[a.jsx("div",{className:"text-[11px] text-[#64748B] font-semibold mb-1",children:"Canonical Benchmarks:"}),a.jsx("div",{className:"flex flex-wrap gap-1.5",children:[{name:"hoek",ver:"6.1.3",deps:0,advs:1},{name:"request",ver:"2.88.2",deps:18,advs:1},{name:"express",ver:"4.19.2",deps:31,advs:0},{name:"chalk",ver:"5.3.0",deps:0,advs:0}].map(R=>a.jsxs("button",{onClick:()=>Yt(R.name,R.ver,R.deps,R.advs),className:"px-2 py-1 bg-[#F1F5F9] hover:bg-indigo-50 text-[#475569] hover:text-indigo-700 rounded text-xs transition border border-[#E2E8F0] font-mono",children:[R.name," (",R.advs>0?"CVE":"No CVE",")"]},R.name))})]}),a.jsxs("div",{className:"space-y-3 mt-4",children:[a.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-[#475569]",children:"Package Name"}),a.jsx("input",{type:"text",value:se,onChange:R=>B(R.target.value),className:"w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] font-mono shadow-2xs focus:outline-none focus:border-indigo-600"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-[#475569]",children:"Version"}),a.jsx("input",{type:"text",value:fe,onChange:R=>pe(R.target.value),className:"w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] font-mono shadow-2xs focus:outline-none focus:border-indigo-600"})]})]}),a.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-[#475569]",children:"Direct Deps"}),a.jsx("input",{type:"number",min:"0",value:H,onChange:R=>le(Number(R.target.value)),className:"w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] font-mono shadow-2xs focus:outline-none focus:border-indigo-600"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-[#475569]",children:"OSV Advisories"}),a.jsx("input",{type:"number",min:"0",value:I,onChange:R=>ue(Number(R.target.value)),className:"w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] font-mono shadow-2xs focus:outline-none focus:border-indigo-600"})]})]}),a.jsxs("div",{children:[a.jsx("label",{className:"text-[11px] font-semibold text-[#475569]",children:"Feature Group"}),a.jsxs("select",{value:G,onChange:R=>P(R.target.value),className:"w-full mt-1 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 text-xs text-[#172033] shadow-2xs focus:outline-none focus:border-indigo-600 font-medium",children:[a.jsx("option",{value:"R1",children:"R1: Metadata Only (21 feats)"}),a.jsx("option",{value:"R2",children:"R2: Metadata + Graph (32 feats)"}),a.jsx("option",{value:"R3",children:"R3: Metadata + Vulnerability (29 feats)"}),a.jsx("option",{value:"R4",children:"R4: All Signals Combined (40 feats - Best)"})]})]}),a.jsx("button",{onClick:()=>Pt(),disabled:te,className:"w-full py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold rounded-lg text-xs shadow-xs transition flex items-center justify-center space-x-2",children:te?a.jsx("span",{children:"Computing Risk..."}):a.jsxs(a.Fragment,{children:[a.jsx(Yi,{className:"w-4 h-4"}),a.jsx("span",{children:"Predict Overall Risk Prioritization"})]})}),Z&&a.jsx("div",{className:"text-red-600 text-xs mt-1 font-medium",children:Z})]}),ie&&a.jsxs("div",{className:"mt-4 p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl space-y-2.5 shadow-2xs",children:[a.jsxs("div",{className:"flex items-center justify-between",children:[a.jsx("span",{className:"text-xs text-[#64748B]",children:"Predicted M7 Risk Score:"}),a.jsxs("span",{className:"text-base font-extrabold text-indigo-700 font-mono",children:[ie.predicted_risk_score.toFixed(2)," / 100"]})]}),a.jsxs("div",{className:"flex items-center justify-between",children:[a.jsx("span",{className:"text-xs text-[#64748B]",children:"Risk Tier & Priority:"}),a.jsxs("div",{className:"flex space-x-1.5",children:[a.jsx("span",{className:`px-2 py-0.5 rounded text-[11px] font-bold ${ie.risk_tier.includes("CRITICAL")?"bg-red-50 text-red-700 border border-red-200":ie.risk_tier.includes("HIGH")?"bg-amber-50 text-amber-700 border border-amber-200":"bg-emerald-50 text-emerald-700 border border-emerald-200"}`,children:ie.risk_tier}),ie.is_high_priority&&a.jsx("span",{className:"px-2 py-0.5 rounded text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200",children:"Top 20%"})]})]}),((We=ie.ground_truth)==null?void 0:We.ground_truth_available)&&a.jsxs("div",{className:"pt-2 border-t border-[#E2E8F0] text-[11px] space-y-1",children:[a.jsx("div",{className:"text-[#64748B] font-semibold",children:"Canonical M7 Ground Truth:"}),a.jsxs("div",{className:"flex justify-between text-[#172033] font-mono",children:[a.jsx("span",{children:"Analytical M7 Score:"}),a.jsx("span",{className:"font-bold",children:(L=ie.ground_truth.canonical_m7_score)==null?void 0:L.toFixed(2)})]}),a.jsxs("div",{className:"flex justify-between text-[#172033] font-mono",children:[a.jsx("span",{children:"Canonical Rank:"}),a.jsxs("span",{className:"font-bold",children:["Rank #",ie.ground_truth.canonical_m7_rank]})]}),a.jsxs("div",{className:"flex justify-between text-[#172033] font-mono",children:[a.jsx("span",{children:"Surrogate Absolute Error:"}),a.jsxs("span",{className:"font-bold text-emerald-700",children:["Δ = ",(T=ie.ground_truth.score_absolute_error)==null?void 0:T.toFixed(2)]})]})]})]})]})})]})]}),s==="historical"&&a.jsxs("div",{className:"bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm space-y-4",children:[a.jsxs("div",{className:"flex items-center space-x-3 text-[#172033] border-b border-[#E2E8F0] pb-3",children:[a.jsx(Wp,{className:"w-5 h-5 text-indigo-600"}),a.jsxs("div",{children:[a.jsx("h3",{className:"text-lg font-bold text-[#172033]",children:"Historical 9-Model Benchmark Provenance"}),a.jsx("p",{className:"text-xs text-[#667085]",children:"Authoritative evaluation records across 7 Apache Spark MLlib implementations and 2 native models (all_model_metrics.csv)."})]})]}),a.jsx("div",{className:"overflow-x-auto border border-[#E2E8F0] rounded-lg",children:a.jsxs("table",{className:"cyber-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"ID"}),a.jsx("th",{children:"Model"}),a.jsx("th",{children:"Library"}),a.jsx("th",{children:"View (τ)"}),a.jsx("th",{children:"Accuracy"}),a.jsx("th",{children:"Precision"}),a.jsx("th",{children:"Recall"}),a.jsx("th",{children:"F1 Score"}),a.jsx("th",{children:"ROC-AUC"}),a.jsx("th",{children:"PR-AUC"})]})}),a.jsx("tbody",{className:"divide-y divide-[#F1F5F9]",children:((Me==null?void 0:Me.metrics)||[]).map((R,ce)=>a.jsxs("tr",{className:"hover:bg-[#F8FAFC] transition-colors",children:[a.jsxs("td",{className:"text-[#94A3B8] font-mono text-[11px]",children:["#",R.model_id]}),a.jsx("td",{className:"font-medium text-[#172033]",children:R.model_name}),a.jsx("td",{className:"text-[#64748B] text-xs",children:R.implementation_library}),a.jsxs("td",{className:"text-[#64748B] font-mono text-[11px]",children:["τ=",R.decision_threshold.toFixed(2)]}),a.jsxs("td",{className:"text-[#172033] font-mono",children:[(R.accuracy*100).toFixed(1),"%"]}),a.jsx("td",{className:"text-[#172033] font-mono",children:R.precision.toFixed(4)}),a.jsx("td",{className:"text-[#172033] font-mono",children:R.recall.toFixed(4)}),a.jsx("td",{className:"font-bold text-emerald-700 font-mono",children:R.f1_score.toFixed(4)}),a.jsx("td",{className:"text-[#172033] font-mono",children:R.roc_auc.toFixed(4)}),a.jsx("td",{className:"text-indigo-700 font-medium font-mono",children:R.pr_auc.toFixed(4)})]},ce))})]})})]})]})},gM=()=>{const s=()=>{const _=window.location.hash.replace("#","").trim();return["overview","graph3d","vulnerabilities","simulation","project","optimization","about","ml"].includes(_)?_:"overview"},[e,n]=Ee.useState(s),[r,l]=Ee.useState(null),[d,u]=Ee.useState(!1);nx.useEffect(()=>{const _=()=>{const v=window.location.hash.replace("#","").trim();["overview","graph3d","vulnerabilities","simulation","project","optimization","about","ml"].includes(v)&&n(v)};return window.addEventListener("hashchange",_),()=>window.removeEventListener("hashchange",_)},[]);const h=[{id:"overview",num:"01",label:"Overview",subtitle:"Global Risk Architecture",icon:z0},{id:"graph3d",num:"02",label:"Dependency Graph",subtitle:"3D Topology Universe",icon:Dl},{id:"vulnerabilities",num:"03",label:"Vulnerability Analysis",subtitle:"OSV Matching & M1–M8",icon:Yi},{id:"simulation",num:"04",label:"What-If Simulator",subtitle:"Dynamic Cascade Modeling",icon:X0},{id:"project",num:"05",label:"Project Scanner",subtitle:"package.json Deep Triage",icon:ox},{id:"optimization",num:"06",label:"Remediation",subtitle:"Pareto Frontier Solver",icon:rx},{id:"ml",num:"07",label:"ML Experiment",subtitle:"Dual Research Suite",icon:Gs},{id:"about",num:"08",label:"Methodology",subtitle:"Topological Conventions & Integrity",icon:sx}],m=_=>{l(_)},g=_=>{n(_),window.location.hash=_,u(!1),window.scrollTo({top:0,behavior:"smooth"})},S=h.find(_=>_.id===e)||h[0];return a.jsxs("div",{className:"min-h-screen flex bg-[#F7F8FC] text-[#172033] font-sans selection:bg-indigo-600 selection:text-white",children:[a.jsxs("aside",{className:"hidden lg:flex flex-col w-64 fixed left-0 top-0 bottom-0 bg-white border-r border-[#E2E8F0] shadow-sm z-40",children:[a.jsxs("div",{className:"p-5 border-b border-[#E2E8F0] flex items-center gap-3",children:[a.jsx("div",{className:"w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200/80 flex items-center justify-center shadow-xs",children:a.jsx(Dl,{className:"w-5 h-5 text-indigo-600 transform -rotate-45"})}),a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center gap-1.5",children:[a.jsx("span",{className:"text-sm font-extrabold text-[#172033] tracking-tight font-sans",children:"Sentinel"}),a.jsx("span",{className:"text-sm font-extrabold text-indigo-600 tracking-tight font-sans",children:"Graph"})]}),a.jsx("p",{className:"text-[10px] text-[#667085] font-mono tracking-wider uppercase font-medium",children:"Supply Chain Intelligence"})]})]}),a.jsxs("nav",{className:"flex-1 p-3 space-y-1 overflow-y-auto",children:[a.jsx("div",{className:"text-[10px] font-bold text-[#94A3B8] px-3 py-1.5 uppercase tracking-wider font-mono",children:"Navigation Modules"}),h.map(_=>{const v=_.icon,E=e===_.id;return a.jsxs("button",{onClick:()=>g(_.id),className:`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-all ${E?"bg-indigo-50/80 text-indigo-700 font-semibold shadow-xs border border-indigo-200/60":"text-[#475569] hover:text-[#172033] hover:bg-[#F8FAFC]"}`,children:[a.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[a.jsx("div",{className:`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${E?"bg-indigo-600 text-white shadow-xs":"bg-[#F1F5F9] text-[#64748B]"}`,children:a.jsx(v,{className:"w-3.5 h-3.5"})}),a.jsxs("div",{className:"truncate",children:[a.jsxs("div",{className:"text-xs tracking-tight flex items-center gap-1.5",children:[a.jsx("span",{children:_.label}),_.id==="vulnerabilities"&&a.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-red-500 ring-2 ring-red-100"})]}),a.jsx("div",{className:"text-[10px] text-[#94A3B8] truncate",children:_.subtitle})]})]}),E&&a.jsx(Os,{className:"w-3.5 h-3.5 text-indigo-600 shrink-0"})]},_.id)})]}),a.jsxs("div",{className:"p-3.5 border-t border-[#E2E8F0] bg-[#F8FAFC]",children:[a.jsxs("div",{className:"flex items-center justify-between mb-1.5",children:[a.jsxs("span",{className:"text-[10px] font-mono font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1.5",children:[a.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-emerald-500 ring-2 ring-emerald-100"}),"Verified Baseline"]}),a.jsx("span",{className:"text-[9px] font-mono text-[#94A3B8] font-semibold",children:"SHA-256"})]}),a.jsxs("div",{className:"text-[10px] font-mono text-[#475569] space-y-0.5 bg-white p-2.5 rounded-lg border border-[#E2E8F0] shadow-2xs",children:[a.jsxs("div",{className:"flex justify-between",children:[a.jsx("span",{children:"Commit:"})," ",a.jsx("span",{className:"text-[#172033] font-semibold",children:"2c045c9"})]}),a.jsxs("div",{className:"flex justify-between",children:[a.jsx("span",{children:"Cohort:"})," ",a.jsx("span",{className:"text-[#172033]",children:"1,000 pkgs"})]}),a.jsxs("div",{className:"flex justify-between",children:[a.jsx("span",{children:"Artifacts:"})," ",a.jsx("span",{className:"text-indigo-600 font-semibold",children:"36 verified"})]})]})]})]}),a.jsxs("div",{className:"flex-1 flex flex-col min-w-0 lg:ml-64",children:[a.jsxs("header",{className:"sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] px-4 sm:px-6 lg:px-8 py-3.5 shadow-2xs",children:[a.jsxs("div",{className:"w-full flex items-center justify-between gap-4",children:[a.jsxs("div",{className:"flex items-center gap-3",children:[a.jsx("button",{onClick:()=>u(!d),className:"lg:hidden p-2 rounded-lg bg-white border border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC] shadow-2xs","aria-label":"Toggle navigation menu",children:d?a.jsx(xx,{className:"w-4 h-4"}):a.jsx(Y0,{className:"w-4 h-4"})}),a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center gap-1.5 text-xs text-[#667085]",children:[a.jsx("span",{className:"font-semibold text-[#172033]",children:"SentinelGraph"}),a.jsx("span",{className:"text-[#CBD5E1]",children:"/"}),a.jsxs("span",{className:"text-indigo-600 font-medium font-mono text-[11px]",children:[S.num," ",S.label]})]}),a.jsx("h1",{className:"text-sm font-bold text-[#172033] tracking-tight",children:S.subtitle})]})]}),a.jsxs("div",{className:"flex items-center gap-2.5",children:[a.jsxs("span",{className:"hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0]",children:[a.jsx(ax,{className:"w-3.5 h-3.5 text-indigo-500"}),a.jsx("span",{children:"N=1,000 pkgs"})]}),a.jsxs("span",{className:"hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-emerald-50 text-emerald-700 border border-emerald-200",children:[a.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-emerald-500"}),"Graph: Active"]}),a.jsxs("span",{className:"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-indigo-50 text-indigo-700 border border-indigo-200",children:[a.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-indigo-600"}),"Live OSV"]})]})]}),d&&a.jsx("div",{className:"lg:hidden mt-3 pt-3 border-t border-[#E2E8F0] space-y-1",children:h.map(_=>{const v=_.icon,E=e===_.id;return a.jsxs("button",{onClick:()=>g(_.id),className:`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium ${E?"bg-indigo-50 text-indigo-700 border border-indigo-200":"text-[#475569] hover:bg-[#F8FAFC]"}`,children:[a.jsx(v,{className:"w-4 h-4 text-indigo-600"}),a.jsxs("span",{children:[_.num," // ",_.label]})]},_.id)})})]}),a.jsxs("main",{className:"flex-1 w-full min-w-0 px-4 sm:px-6 lg:px-8 2xl:px-10 py-6 space-y-6",children:[e==="overview"&&a.jsx(ev,{onSelectPackage:m,onNavigateTab:g}),e==="graph3d"&&a.jsx(cM,{initialPackage:r,onClearInitialPackage:()=>l(null)}),e==="vulnerabilities"&&a.jsx(dM,{onSelectPackage:m,onNavigateTab:g}),e==="simulation"&&a.jsx(uM,{onSelectPackage:m,onNavigateTab:g}),e==="project"&&a.jsx(hM,{onSelectPackage:m,onNavigateTab:g}),e==="optimization"&&a.jsx(pM,{onSelectPackage:m,onNavigateTab:g}),e==="about"&&a.jsx(mM,{onNavigateTab:g}),e==="ml"&&a.jsx(xM,{})]}),a.jsx("footer",{className:"mt-auto bg-white border-t border-[#E2E8F0] px-4 sm:px-6 lg:px-8 py-4 text-xs text-[#667085]",children:a.jsxs("div",{className:"w-full flex flex-col sm:flex-row items-center justify-between gap-3",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("span",{className:"text-[#172033] font-bold tracking-tight",children:"SentinelGraph"}),a.jsx("span",{className:"text-[#CBD5E1]",children:"•"}),a.jsx("span",{className:"text-[#64748B] font-mono text-[11px]",children:"Research Milestone 2c045c9"})]}),a.jsxs("div",{className:"flex items-center gap-3 text-[#64748B] text-[11px] font-mono",children:[a.jsx("span",{children:"N=1,000 Canonical npm Packages"}),a.jsx("span",{className:"text-[#CBD5E1]",children:"•"}),a.jsx("span",{className:"text-red-600 font-semibold",children:"6 Verified Positives"}),a.jsx("span",{className:"text-[#CBD5E1]",children:"•"}),a.jsx("span",{children:"NetworkX Memory Engine"})]})]})})]})]})};k0.createRoot(document.getElementById("root")).render(a.jsx(nx.StrictMode,{children:a.jsx(gM,{})}));

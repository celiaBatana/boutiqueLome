import{r as k,j as a}from"./client-BW4HFQ8H.js";import{_ as pt}from"./main-C3V0jTfx.js";import{useDialog as Et}from"./Dialog-CV7_lj6T.js";var Vl={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uu=function(n){const e=[];let t=0;for(let r=0;r<n.length;r++){let s=n.charCodeAt(r);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},df=function(n){const e=[];let t=0,r=0;for(;t<n.length;){const s=n[t++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=n[t++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=n[t++],l=n[t++],c=n[t++],h=((s&7)<<18|(i&63)<<12|(l&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(h>>10)),e[r++]=String.fromCharCode(56320+(h&1023))}else{const i=n[t++],l=n[t++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|l&63)}}return e.join("")},hu={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<n.length;s+=3){const i=n[s],l=s+1<n.length,c=l?n[s+1]:0,h=s+2<n.length,d=h?n[s+2]:0,p=i>>2,E=(i&3)<<4|c>>4;let T=(c&15)<<2|d>>6,w=d&63;h||(w=64,l||(T=64)),r.push(t[p],t[E],t[T],t[w])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(uu(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):df(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<n.length;){const i=t[n.charAt(s++)],c=s<n.length?t[n.charAt(s)]:0;++s;const d=s<n.length?t[n.charAt(s)]:64;++s;const E=s<n.length?t[n.charAt(s)]:64;if(++s,i==null||c==null||d==null||E==null)throw new ff;const T=i<<2|c>>4;if(r.push(T),d!==64){const w=c<<4&240|d>>2;if(r.push(w),E!==64){const C=d<<6&192|E;r.push(C)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class ff extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const pf=function(n){const e=uu(n);return hu.encodeByteArray(e,!0)},zs=function(n){return pf(n).replace(/\./g,"")},du=function(n){try{return hu.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mf(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gf=()=>mf().__FIREBASE_DEFAULTS__,yf=()=>{if(typeof process>"u"||typeof Vl>"u")return;const n=Vl.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},_f=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&du(n[1]);return e&&JSON.parse(e)},oi=()=>{try{return gf()||yf()||_f()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},fu=n=>{var e,t;return(t=(e=oi())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},vf=n=>{const e=fu(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},pu=()=>{var n;return(n=oi())===null||n===void 0?void 0:n.config},mu=n=>{var e;return(e=oi())===null||e===void 0?void 0:e[`_${n}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ef{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bf(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},r=e||"demo-project",s=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const l=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},n);return[zs(JSON.stringify(t)),zs(JSON.stringify(l)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function xf(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(tt())}function wf(){var n;const e=(n=oi())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Tf(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function If(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Af(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Sf(){const n=tt();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Cf(){return!wf()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Rf(){try{return typeof indexedDB=="object"}catch{return!1}}function Pf(){return new Promise((n,e)=>{try{let t=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{var i;e(((i=s.error)===null||i===void 0?void 0:i.message)||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jf="FirebaseError";class Ut extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=jf,Object.setPrototypeOf(this,Ut.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Qr.prototype.create)}}class Qr{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],l=i?kf(i,r):"Error",c=`${this.serviceName}: ${l} (${s}).`;return new Ut(s,c,r)}}function kf(n,e){return n.replace(Nf,(t,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const Nf=/\{\$([^}]+)}/g;function Df(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Ws(n,e){if(n===e)return!0;const t=Object.keys(n),r=Object.keys(e);for(const s of t){if(!r.includes(s))return!1;const i=n[s],l=e[s];if(Ol(i)&&Ol(l)){if(!Ws(i,l))return!1}else if(i!==l)return!1}for(const s of r)if(!t.includes(s))return!1;return!0}function Ol(n){return n!==null&&typeof n=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jr(n){const e=[];for(const[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Sr(n){const e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Cr(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function Vf(n,e){const t=new Of(n,e);return t.subscribe.bind(t)}class Of{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let s;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");Mf(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:r},s.next===void 0&&(s.next=Gi),s.error===void 0&&(s.error=Gi),s.complete===void 0&&(s.complete=Gi);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Mf(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Gi(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ne(n){return n&&n._delegate?n._delegate:n}class En{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yn="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ff{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const r=new Ef;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:t});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Uf(e))try{this.getOrInitializeService({instanceIdentifier:yn})}catch{}for(const[t,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(t);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=yn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=yn){return this.instances.has(e)}getOptions(e=yn){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:t});for(const[i,l]of this.instancesDeferred.entries()){const c=this.normalizeInstanceIdentifier(i);r===c&&l.resolve(s)}return s}onInit(e,t){var r;const s=this.normalizeInstanceIdentifier(t),i=(r=this.onInitCallbacks.get(s))!==null&&r!==void 0?r:new Set;i.add(e),this.onInitCallbacks.set(s,i);const l=this.instances.get(s);return l&&e(l,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){const r=this.onInitCallbacks.get(t);if(r)for(const s of r)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Lf(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=yn){return this.component?this.component.multipleInstances?e:yn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Lf(n){return n===yn?void 0:n}function Uf(n){return n.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bf{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new Ff(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ue;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(ue||(ue={}));const qf={debug:ue.DEBUG,verbose:ue.VERBOSE,info:ue.INFO,warn:ue.WARN,error:ue.ERROR,silent:ue.SILENT},zf=ue.INFO,Wf={[ue.DEBUG]:"log",[ue.VERBOSE]:"log",[ue.INFO]:"info",[ue.WARN]:"warn",[ue.ERROR]:"error"},$f=(n,e,...t)=>{if(e<n.logLevel)return;const r=new Date().toISOString(),s=Wf[e];if(s)console[s](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Mo{constructor(e){this.name=e,this._logLevel=zf,this._logHandler=$f,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ue))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?qf[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ue.DEBUG,...e),this._logHandler(this,ue.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ue.VERBOSE,...e),this._logHandler(this,ue.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ue.INFO,...e),this._logHandler(this,ue.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ue.WARN,...e),this._logHandler(this,ue.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ue.ERROR,...e),this._logHandler(this,ue.ERROR,...e)}}const Hf=(n,e)=>e.some(t=>n instanceof t);let Ml,Fl;function Gf(){return Ml||(Ml=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Kf(){return Fl||(Fl=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const gu=new WeakMap,lo=new WeakMap,yu=new WeakMap,Ki=new WeakMap,Fo=new WeakMap;function Qf(n){const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("success",i),n.removeEventListener("error",l)},i=()=>{t(rn(n.result)),s()},l=()=>{r(n.error),s()};n.addEventListener("success",i),n.addEventListener("error",l)});return e.then(t=>{t instanceof IDBCursor&&gu.set(t,n)}).catch(()=>{}),Fo.set(e,n),e}function Jf(n){if(lo.has(n))return;const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",l),n.removeEventListener("abort",l)},i=()=>{t(),s()},l=()=>{r(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",i),n.addEventListener("error",l),n.addEventListener("abort",l)});lo.set(n,e)}let co={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return lo.get(n);if(e==="objectStoreNames")return n.objectStoreNames||yu.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return rn(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Yf(n){co=n(co)}function Xf(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const r=n.call(Qi(this),e,...t);return yu.set(r,e.sort?e.sort():[e]),rn(r)}:Kf().includes(n)?function(...e){return n.apply(Qi(this),e),rn(gu.get(this))}:function(...e){return rn(n.apply(Qi(this),e))}}function Zf(n){return typeof n=="function"?Xf(n):(n instanceof IDBTransaction&&Jf(n),Hf(n,Gf())?new Proxy(n,co):n)}function rn(n){if(n instanceof IDBRequest)return Qf(n);if(Ki.has(n))return Ki.get(n);const e=Zf(n);return e!==n&&(Ki.set(n,e),Fo.set(e,n)),e}const Qi=n=>Fo.get(n);function ep(n,e,{blocked:t,upgrade:r,blocking:s,terminated:i}={}){const l=indexedDB.open(n,e),c=rn(l);return r&&l.addEventListener("upgradeneeded",h=>{r(rn(l.result),h.oldVersion,h.newVersion,rn(l.transaction),h)}),t&&l.addEventListener("blocked",h=>t(h.oldVersion,h.newVersion,h)),c.then(h=>{i&&h.addEventListener("close",()=>i()),s&&h.addEventListener("versionchange",d=>s(d.oldVersion,d.newVersion,d))}).catch(()=>{}),c}const tp=["get","getKey","getAll","getAllKeys","count"],np=["put","add","delete","clear"],Ji=new Map;function Ll(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Ji.get(e))return Ji.get(e);const t=e.replace(/FromIndex$/,""),r=e!==t,s=np.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(s||tp.includes(t)))return;const i=async function(l,...c){const h=this.transaction(l,s?"readwrite":"readonly");let d=h.store;return r&&(d=d.index(c.shift())),(await Promise.all([d[t](...c),s&&h.done]))[0]};return Ji.set(e,i),i}Yf(n=>({...n,get:(e,t,r)=>Ll(e,t)||n.get(e,t,r),has:(e,t)=>!!Ll(e,t)||n.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rp{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(sp(t)){const r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}}function sp(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const uo="@firebase/app",Ul="0.10.13";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vt=new Mo("@firebase/app"),ip="@firebase/app-compat",op="@firebase/analytics-compat",ap="@firebase/analytics",lp="@firebase/app-check-compat",cp="@firebase/app-check",up="@firebase/auth",hp="@firebase/auth-compat",dp="@firebase/database",fp="@firebase/data-connect",pp="@firebase/database-compat",mp="@firebase/functions",gp="@firebase/functions-compat",yp="@firebase/installations",_p="@firebase/installations-compat",vp="@firebase/messaging",Ep="@firebase/messaging-compat",bp="@firebase/performance",xp="@firebase/performance-compat",wp="@firebase/remote-config",Tp="@firebase/remote-config-compat",Ip="@firebase/storage",Ap="@firebase/storage-compat",Sp="@firebase/firestore",Cp="@firebase/vertexai-preview",Rp="@firebase/firestore-compat",Pp="firebase",jp="10.14.1";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ho="[DEFAULT]",kp={[uo]:"fire-core",[ip]:"fire-core-compat",[ap]:"fire-analytics",[op]:"fire-analytics-compat",[cp]:"fire-app-check",[lp]:"fire-app-check-compat",[up]:"fire-auth",[hp]:"fire-auth-compat",[dp]:"fire-rtdb",[fp]:"fire-data-connect",[pp]:"fire-rtdb-compat",[mp]:"fire-fn",[gp]:"fire-fn-compat",[yp]:"fire-iid",[_p]:"fire-iid-compat",[vp]:"fire-fcm",[Ep]:"fire-fcm-compat",[bp]:"fire-perf",[xp]:"fire-perf-compat",[wp]:"fire-rc",[Tp]:"fire-rc-compat",[Ip]:"fire-gcs",[Ap]:"fire-gcs-compat",[Sp]:"fire-fst",[Rp]:"fire-fst-compat",[Cp]:"fire-vertex","fire-js":"fire-js",[Pp]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $s=new Map,Np=new Map,fo=new Map;function Bl(n,e){try{n.container.addComponent(e)}catch(t){Vt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Gn(n){const e=n.name;if(fo.has(e))return Vt.debug(`There were multiple attempts to register component ${e}.`),!1;fo.set(e,n);for(const t of $s.values())Bl(t,n);for(const t of Np.values())Bl(t,n);return!0}function Lo(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function bt(n){return n.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dp={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},sn=new Qr("app","Firebase",Dp);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vp{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new En("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw sn.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const er=jp;function _u(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const r=Object.assign({name:ho,automaticDataCollectionEnabled:!1},e),s=r.name;if(typeof s!="string"||!s)throw sn.create("bad-app-name",{appName:String(s)});if(t||(t=pu()),!t)throw sn.create("no-options");const i=$s.get(s);if(i){if(Ws(t,i.options)&&Ws(r,i.config))return i;throw sn.create("duplicate-app",{appName:s})}const l=new Bf(s);for(const h of fo.values())l.addComponent(h);const c=new Vp(t,r,l);return $s.set(s,c),c}function vu(n=ho){const e=$s.get(n);if(!e&&n===ho&&pu())return _u();if(!e)throw sn.create("no-app",{appName:n});return e}function on(n,e,t){var r;let s=(r=kp[n])!==null&&r!==void 0?r:n;t&&(s+=`-${t}`);const i=s.match(/\s|\//),l=e.match(/\s|\//);if(i||l){const c=[`Unable to register library "${s}" with version "${e}":`];i&&c.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&l&&c.push("and"),l&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Vt.warn(c.join(" "));return}Gn(new En(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Op="firebase-heartbeat-database",Mp=1,Fr="firebase-heartbeat-store";let Yi=null;function Eu(){return Yi||(Yi=ep(Op,Mp,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Fr)}catch(t){console.warn(t)}}}}).catch(n=>{throw sn.create("idb-open",{originalErrorMessage:n.message})})),Yi}async function Fp(n){try{const t=(await Eu()).transaction(Fr),r=await t.objectStore(Fr).get(bu(n));return await t.done,r}catch(e){if(e instanceof Ut)Vt.warn(e.message);else{const t=sn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Vt.warn(t.message)}}}async function ql(n,e){try{const r=(await Eu()).transaction(Fr,"readwrite");await r.objectStore(Fr).put(e,bu(n)),await r.done}catch(t){if(t instanceof Ut)Vt.warn(t.message);else{const r=sn.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});Vt.warn(r.message)}}}function bu(n){return`${n.name}!${n.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Lp=1024,Up=30*24*60*60*1e3;class Bp{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new zp(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=zl();return((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(l=>l.date===i)?void 0:(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(l=>{const c=new Date(l.date).valueOf();return Date.now()-c<=Up}),this._storage.overwrite(this._heartbeatsCache))}catch(r){Vt.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=zl(),{heartbeatsToSend:r,unsentEntries:s}=qp(this._heartbeatsCache.heartbeats),i=zs(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return Vt.warn(t),""}}}function zl(){return new Date().toISOString().substring(0,10)}function qp(n,e=Lp){const t=[];let r=n.slice();for(const s of n){const i=t.find(l=>l.agent===s.agent);if(i){if(i.dates.push(s.date),Wl(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),Wl(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}class zp{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Rf()?Pf().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await Fp(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return ql(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return ql(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function Wl(n){return zs(JSON.stringify({version:2,heartbeats:n})).length}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wp(n){Gn(new En("platform-logger",e=>new rp(e),"PRIVATE")),Gn(new En("heartbeat",e=>new Bp(e),"PRIVATE")),on(uo,Ul,n),on(uo,Ul,"esm2017"),on("fire-js","")}Wp("");function Uo(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,r=Object.getOwnPropertySymbols(n);s<r.length;s++)e.indexOf(r[s])<0&&Object.prototype.propertyIsEnumerable.call(n,r[s])&&(t[r[s]]=n[r[s]]);return t}function xu(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const $p=xu,wu=new Qr("auth","Firebase",xu());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hs=new Mo("@firebase/auth");function Hp(n,...e){Hs.logLevel<=ue.WARN&&Hs.warn(`Auth (${er}): ${n}`,...e)}function Ns(n,...e){Hs.logLevel<=ue.ERROR&&Hs.error(`Auth (${er}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yt(n,...e){throw Bo(n,...e)}function xt(n,...e){return Bo(n,...e)}function Tu(n,e,t){const r=Object.assign(Object.assign({},$p()),{[e]:t});return new Qr("auth","Firebase",r).create(e,{appName:n.name})}function kt(n){return Tu(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Bo(n,...e){if(typeof n!="string"){const t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return wu.create(n,...e)}function Z(n,e,...t){if(!n)throw Bo(e,...t)}function Rt(n){const e="INTERNAL ASSERTION FAILED: "+n;throw Ns(e),new Error(e)}function Ot(n,e){n||Rt(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function po(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function Gp(){return $l()==="http:"||$l()==="https:"}function $l(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kp(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Gp()||If()||"connection"in navigator)?navigator.onLine:!0}function Qp(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yr{constructor(e,t){this.shortDelay=e,this.longDelay=t,Ot(t>e,"Short delay should be less than long delay!"),this.isMobile=xf()||Af()}get(){return Kp()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qo(n,e){Ot(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Iu{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Rt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Rt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Rt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jp={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yp=new Yr(3e4,6e4);function Bt(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function qt(n,e,t,r,s={}){return Au(n,s,async()=>{let i={},l={};r&&(e==="GET"?l=r:i={body:JSON.stringify(r)});const c=Jr(Object.assign({key:n.config.apiKey},l)).slice(1),h=await n._getAdditionalHeaders();h["Content-Type"]="application/json",n.languageCode&&(h["X-Firebase-Locale"]=n.languageCode);const d=Object.assign({method:e,headers:h},i);return Tf()||(d.referrerPolicy="no-referrer"),Iu.fetch()(Su(n,n.config.apiHost,t,c),d)})}async function Au(n,e,t){n._canInitEmulator=!1;const r=Object.assign(Object.assign({},Jp),e);try{const s=new Zp(n),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();const l=await i.json();if("needConfirmation"in l)throw Cs(n,"account-exists-with-different-credential",l);if(i.ok&&!("errorMessage"in l))return l;{const c=i.ok?l.errorMessage:l.error.message,[h,d]=c.split(" : ");if(h==="FEDERATED_USER_ID_ALREADY_LINKED")throw Cs(n,"credential-already-in-use",l);if(h==="EMAIL_EXISTS")throw Cs(n,"email-already-in-use",l);if(h==="USER_DISABLED")throw Cs(n,"user-disabled",l);const p=r[h]||h.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw Tu(n,p,d);yt(n,p)}}catch(s){if(s instanceof Ut)throw s;yt(n,"network-request-failed",{message:String(s)})}}async function Xr(n,e,t,r,s={}){const i=await qt(n,e,t,r,s);return"mfaPendingCredential"in i&&yt(n,"multi-factor-auth-required",{_serverResponse:i}),i}function Su(n,e,t,r){const s=`${e}${t}?${r}`;return n.config.emulator?qo(n.config,s):`${n.config.apiScheme}://${s}`}function Xp(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class Zp{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(xt(this.auth,"network-request-failed")),Yp.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}}function Cs(n,e,t){const r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);const s=xt(n,e,r);return s.customData._tokenResponse=t,s}function Hl(n){return n!==void 0&&n.enterprise!==void 0}class em{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Xp(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}}async function tm(n,e){return qt(n,"GET","/v2/recaptchaConfig",Bt(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function nm(n,e){return qt(n,"POST","/v1/accounts:delete",e)}async function Cu(n,e){return qt(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kr(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function rm(n,e=!1){const t=Ne(n),r=await t.getIdToken(e),s=zo(r);Z(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,l=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:kr(Xi(s.auth_time)),issuedAtTime:kr(Xi(s.iat)),expirationTime:kr(Xi(s.exp)),signInProvider:l||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function Xi(n){return Number(n)*1e3}function zo(n){const[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return Ns("JWT malformed, contained fewer than 3 sections"),null;try{const s=du(t);return s?JSON.parse(s):(Ns("Failed to decode base64 JWT payload"),null)}catch(s){return Ns("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function Gl(n){const e=zo(n);return Z(e,"internal-error"),Z(typeof e.exp<"u","internal-error"),Z(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Lr(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof Ut&&sm(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function sm({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class im{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const s=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mo{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=kr(this.lastLoginAt),this.creationTime=kr(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Gs(n){var e;const t=n.auth,r=await n.getIdToken(),s=await Lr(n,Cu(t,{idToken:r}));Z(s==null?void 0:s.users.length,t,"internal-error");const i=s.users[0];n._notifyReloadListener(i);const l=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?Ru(i.providerUserInfo):[],c=am(n.providerData,l),h=n.isAnonymous,d=!(n.email&&i.passwordHash)&&!(c!=null&&c.length),p=h?d:!1,E={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:c,metadata:new mo(i.createdAt,i.lastLoginAt),isAnonymous:p};Object.assign(n,E)}async function om(n){const e=Ne(n);await Gs(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function am(n,e){return[...n.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function Ru(n){return n.map(e=>{var{providerId:t}=e,r=Uo(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function lm(n,e){const t=await Au(n,{},async()=>{const r=Jr({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=n.config,l=Su(n,s,"/v1/token",`key=${i}`),c=await n._getAdditionalHeaders();return c["Content-Type"]="application/x-www-form-urlencoded",Iu.fetch()(l,{method:"POST",headers:c,body:r})});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function cm(n,e){return qt(n,"POST","/v2/accounts:revokeToken",Bt(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qn{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){Z(e.idToken,"internal-error"),Z(typeof e.idToken<"u","internal-error"),Z(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Gl(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){Z(e.length!==0,"internal-error");const t=Gl(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(Z(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:r,refreshToken:s,expiresIn:i}=await lm(e,t);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){const{refreshToken:r,accessToken:s,expirationTime:i}=t,l=new qn;return r&&(Z(typeof r=="string","internal-error",{appName:e}),l.refreshToken=r),s&&(Z(typeof s=="string","internal-error",{appName:e}),l.accessToken=s),i&&(Z(typeof i=="number","internal-error",{appName:e}),l.expirationTime=i),l}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new qn,this.toJSON())}_performRefresh(){return Rt("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yt(n,e){Z(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class Pt{constructor(e){var{uid:t,auth:r,stsTokenManager:s}=e,i=Uo(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new im(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new mo(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const t=await Lr(this,this.stsTokenManager.getToken(this.auth,e));return Z(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return rm(this,e)}reload(){return om(this)}_assign(e){this!==e&&(Z(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new Pt(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){Z(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await Gs(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(bt(this.auth.app))return Promise.reject(kt(this.auth));const e=await this.getIdToken();return await Lr(this,nm(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,s,i,l,c,h,d,p;const E=(r=t.displayName)!==null&&r!==void 0?r:void 0,T=(s=t.email)!==null&&s!==void 0?s:void 0,w=(i=t.phoneNumber)!==null&&i!==void 0?i:void 0,C=(l=t.photoURL)!==null&&l!==void 0?l:void 0,R=(c=t.tenantId)!==null&&c!==void 0?c:void 0,S=(h=t._redirectEventId)!==null&&h!==void 0?h:void 0,N=(d=t.createdAt)!==null&&d!==void 0?d:void 0,q=(p=t.lastLoginAt)!==null&&p!==void 0?p:void 0,{uid:D,emailVerified:$,isAnonymous:j,providerData:W,stsTokenManager:x}=t;Z(D&&x,e,"internal-error");const _=qn.fromJSON(this.name,x);Z(typeof D=="string",e,"internal-error"),Yt(E,e.name),Yt(T,e.name),Z(typeof $=="boolean",e,"internal-error"),Z(typeof j=="boolean",e,"internal-error"),Yt(w,e.name),Yt(C,e.name),Yt(R,e.name),Yt(S,e.name),Yt(N,e.name),Yt(q,e.name);const g=new Pt({uid:D,auth:e,email:T,emailVerified:$,displayName:E,isAnonymous:j,photoURL:C,phoneNumber:w,tenantId:R,stsTokenManager:_,createdAt:N,lastLoginAt:q});return W&&Array.isArray(W)&&(g.providerData=W.map(y=>Object.assign({},y))),S&&(g._redirectEventId=S),g}static async _fromIdTokenResponse(e,t,r=!1){const s=new qn;s.updateFromServerResponse(t);const i=new Pt({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await Gs(i),i}static async _fromGetAccountInfoResponse(e,t,r){const s=t.users[0];Z(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?Ru(s.providerUserInfo):[],l=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),c=new qn;c.updateFromIdToken(r);const h=new Pt({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:l}),d={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new mo(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(h,d),h}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Kl=new Map;function jt(n){Ot(n instanceof Function,"Expected a class definition");let e=Kl.get(n);return e?(Ot(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Kl.set(n,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pu{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}Pu.type="NONE";const Ql=Pu;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ds(n,e,t){return`firebase:${n}:${e}:${t}`}class zn{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=Ds(this.userKey,s.apiKey,i),this.fullPersistenceKey=Ds("persistence",s.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);return e?Pt._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new zn(jt(Ql),e,r);const s=(await Promise.all(t.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=s[0]||jt(Ql);const l=Ds(r,e.config.apiKey,e.name);let c=null;for(const d of t)try{const p=await d._get(l);if(p){const E=Pt._fromJSON(e,p);d!==i&&(c=E),i=d;break}}catch{}const h=s.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!h.length?new zn(i,e,r):(i=h[0],c&&await i._set(l,c.toJSON()),await Promise.all(t.map(async d=>{if(d!==i)try{await d._remove(l)}catch{}})),new zn(i,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jl(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Du(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(ju(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Ou(e))return"Blackberry";if(Mu(e))return"Webos";if(ku(e))return"Safari";if((e.includes("chrome/")||Nu(e))&&!e.includes("edge/"))return"Chrome";if(Vu(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function ju(n=tt()){return/firefox\//i.test(n)}function ku(n=tt()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Nu(n=tt()){return/crios\//i.test(n)}function Du(n=tt()){return/iemobile/i.test(n)}function Vu(n=tt()){return/android/i.test(n)}function Ou(n=tt()){return/blackberry/i.test(n)}function Mu(n=tt()){return/webos/i.test(n)}function Wo(n=tt()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function um(n=tt()){var e;return Wo(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function hm(){return Sf()&&document.documentMode===10}function Fu(n=tt()){return Wo(n)||Vu(n)||Mu(n)||Ou(n)||/windows phone/i.test(n)||Du(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lu(n,e=[]){let t;switch(n){case"Browser":t=Jl(tt());break;case"Worker":t=`${Jl(tt())}-${n}`;break;default:t=n}const r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${er}/${r}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dm{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const r=i=>new Promise((l,c)=>{try{const h=e(i);l(h)}catch(h){c(h)}});r.onAbort=t,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(const s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function fm(n,e={}){return qt(n,"GET","/v2/passwordPolicy",Bt(n,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pm=6;class mm{constructor(e){var t,r,s,i;const l=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=l.minPasswordLength)!==null&&t!==void 0?t:pm,l.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=l.maxPasswordLength),l.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=l.containsLowercaseCharacter),l.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=l.containsUppercaseCharacter),l.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=l.containsNumericCharacter),l.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=l.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(s=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&s!==void 0?s:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,s,i,l,c;const h={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,h),this.validatePasswordCharacterOptions(e,h),h.isValid&&(h.isValid=(t=h.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),h.isValid&&(h.isValid=(r=h.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),h.isValid&&(h.isValid=(s=h.containsLowercaseLetter)!==null&&s!==void 0?s:!0),h.isValid&&(h.isValid=(i=h.containsUppercaseLetter)!==null&&i!==void 0?i:!0),h.isValid&&(h.isValid=(l=h.containsNumericCharacter)!==null&&l!==void 0?l:!0),h.isValid&&(h.isValid=(c=h.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),h}validatePasswordLengthOptions(e,t){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gm{constructor(e,t,r,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Yl(this),this.idTokenSubscription=new Yl(this),this.beforeStateQueue=new dm(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=wu,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=jt(t)),this._initializationPromise=this.queue(async()=>{var r,s;if(!this._deleted&&(this.persistenceManager=await zn.create(this,e),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await Cu(this,{idToken:e}),r=await Pt._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(bt(this.app)){const l=this.app.settings.authIdToken;return l?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(l).then(c,c))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let s=r,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const l=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=s==null?void 0:s._redirectEventId,h=await this.tryRedirectSignIn(e);(!l||l===c)&&(h!=null&&h.user)&&(s=h.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(l){s=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(l))}return s?this.reloadAndSetCurrentUserOrClear(s):this.directlySetCurrentUser(null)}return Z(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s):this.reloadAndSetCurrentUserOrClear(s)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Gs(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Qp()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(bt(this.app))return Promise.reject(kt(this));const t=e?Ne(e):null;return t&&Z(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&Z(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return bt(this.app)?Promise.reject(kt(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return bt(this.app)?Promise.reject(kt(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(jt(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await fm(this),t=new mm(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new Qr("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await cm(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&jt(e)||this._popupRedirectResolver;Z(t,this,"argument-error"),this.redirectPersistenceManager=await zn.create(this,[jt(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,s){if(this._deleted)return()=>{};const i=typeof t=="function"?t:t.next.bind(t);let l=!1;const c=this._isInitialized?Promise.resolve():this._initializationPromise;if(Z(c,this,"internal-error"),c.then(()=>{l||i(this.currentUser)}),typeof t=="function"){const h=e.addObserver(t,r,s);return()=>{l=!0,h()}}else{const h=e.addObserver(t);return()=>{l=!0,h()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return Z(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Lu(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);const s=await this._getAppCheckToken();return s&&(t["X-Firebase-AppCheck"]=s),t}async _getAppCheckToken(){var e;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&Hp(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function un(n){return Ne(n)}class Yl{constructor(e){this.auth=e,this.observer=null,this.addObserver=Vf(t=>this.observer=t)}get next(){return Z(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ai={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function ym(n){ai=n}function Uu(n){return ai.loadJS(n)}function _m(){return ai.recaptchaEnterpriseScript}function vm(){return ai.gapiScript}function Em(n){return`__${n}${Math.floor(Math.random()*1e6)}`}const bm="recaptcha-enterprise",xm="NO_RECAPTCHA";class wm{constructor(e){this.type=bm,this.auth=un(e)}async verify(e="verify",t=!1){async function r(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(l,c)=>{tm(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(h=>{if(h.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{const d=new em(h);return i.tenantId==null?i._agentRecaptchaConfig=d:i._tenantRecaptchaConfigs[i.tenantId]=d,l(d.siteKey)}}).catch(h=>{c(h)})})}function s(i,l,c){const h=window.grecaptcha;Hl(h)?h.enterprise.ready(()=>{h.enterprise.execute(i,{action:e}).then(d=>{l(d)}).catch(()=>{l(xm)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return new Promise((i,l)=>{r(this.auth).then(c=>{if(!t&&Hl(window.grecaptcha))s(c,i,l);else{if(typeof window>"u"){l(new Error("RecaptchaVerifier is only supported in browser"));return}let h=_m();h.length!==0&&(h+=c),Uu(h).then(()=>{s(c,i,l)}).catch(d=>{l(d)})}}).catch(c=>{l(c)})})}}async function Xl(n,e,t,r=!1){const s=new wm(n);let i;try{i=await s.verify(t)}catch{i=await s.verify(t,!0)}const l=Object.assign({},e);return r?Object.assign(l,{captchaResp:i}):Object.assign(l,{captchaResponse:i}),Object.assign(l,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(l,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),l}async function Ks(n,e,t,r){var s;if(!((s=n._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const i=await Xl(n,e,t,t==="getOobCode");return r(n,i)}else return r(n,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const l=await Xl(n,e,t,t==="getOobCode");return r(n,l)}else return Promise.reject(i)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Tm(n,e){const t=Lo(n,"auth");if(t.isInitialized()){const s=t.getImmediate(),i=t.getOptions();if(Ws(i,e??{}))return s;yt(s,"already-initialized")}return t.initialize({options:e})}function Im(n,e){const t=(e==null?void 0:e.persistence)||[],r=(Array.isArray(t)?t:[t]).map(jt);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function Am(n,e,t){const r=un(n);Z(r._canInitEmulator,r,"emulator-config-failed"),Z(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=Bu(e),{host:l,port:c}=Sm(e),h=c===null?"":`:${c}`;r.config.emulator={url:`${i}//${l}${h}/`},r.settings.appVerificationDisabledForTesting=!0,r.emulatorConfig=Object.freeze({host:l,port:c,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})}),Cm()}function Bu(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function Sm(n){const e=Bu(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const r=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:Zl(r.substr(i.length+1))}}else{const[i,l]=r.split(":");return{host:i,port:Zl(l)}}}function Zl(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function Cm(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $o{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Rt("not implemented")}_getIdTokenResponse(e){return Rt("not implemented")}_linkToIdToken(e,t){return Rt("not implemented")}_getReauthenticationResolver(e){return Rt("not implemented")}}async function Rm(n,e){return qt(n,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Pm(n,e){return Xr(n,"POST","/v1/accounts:signInWithPassword",Bt(n,e))}async function jm(n,e){return qt(n,"POST","/v1/accounts:sendOobCode",Bt(n,e))}async function km(n,e){return jm(n,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Nm(n,e){return Xr(n,"POST","/v1/accounts:signInWithEmailLink",Bt(n,e))}async function Dm(n,e){return Xr(n,"POST","/v1/accounts:signInWithEmailLink",Bt(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ur extends $o{constructor(e,t,r,s=null){super("password",r),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new Ur(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new Ur(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ks(e,t,"signInWithPassword",Pm);case"emailLink":return Nm(e,{email:this._email,oobCode:this._password});default:yt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ks(e,r,"signUpPassword",Rm);case"emailLink":return Dm(e,{idToken:t,email:this._email,oobCode:this._password});default:yt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Wn(n,e){return Xr(n,"POST","/v1/accounts:signInWithIdp",Bt(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vm="http://localhost";class bn extends $o{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new bn(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):yt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s}=t,i=Uo(t,["providerId","signInMethod"]);if(!r||!s)return null;const l=new bn(r,s);return l.idToken=i.idToken||void 0,l.accessToken=i.accessToken||void 0,l.secret=i.secret,l.nonce=i.nonce,l.pendingToken=i.pendingToken||null,l}_getIdTokenResponse(e){const t=this.buildRequest();return Wn(e,t)}_linkToIdToken(e,t){const r=this.buildRequest();return r.idToken=t,Wn(e,r)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Wn(e,t)}buildRequest(){const e={requestUri:Vm,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Jr(t)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Om(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function Mm(n){const e=Sr(Cr(n)).link,t=e?Sr(Cr(e)).deep_link_id:null,r=Sr(Cr(n)).deep_link_id;return(r?Sr(Cr(r)).link:null)||r||t||e||n}class Ho{constructor(e){var t,r,s,i,l,c;const h=Sr(Cr(e)),d=(t=h.apiKey)!==null&&t!==void 0?t:null,p=(r=h.oobCode)!==null&&r!==void 0?r:null,E=Om((s=h.mode)!==null&&s!==void 0?s:null);Z(d&&p&&E,"argument-error"),this.apiKey=d,this.operation=E,this.code=p,this.continueUrl=(i=h.continueUrl)!==null&&i!==void 0?i:null,this.languageCode=(l=h.languageCode)!==null&&l!==void 0?l:null,this.tenantId=(c=h.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){const t=Mm(e);try{return new Ho(t)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tr{constructor(){this.providerId=tr.PROVIDER_ID}static credential(e,t){return Ur._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const r=Ho.parseLink(t);return Z(r,"argument-error"),Ur._fromEmailAndCode(e,r.code,r.tenantId)}}tr.PROVIDER_ID="password";tr.EMAIL_PASSWORD_SIGN_IN_METHOD="password";tr.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qu{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zr extends qu{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xt extends Zr{constructor(){super("facebook.com")}static credential(e){return bn._fromParams({providerId:Xt.PROVIDER_ID,signInMethod:Xt.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Xt.credentialFromTaggedObject(e)}static credentialFromError(e){return Xt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Xt.credential(e.oauthAccessToken)}catch{return null}}}Xt.FACEBOOK_SIGN_IN_METHOD="facebook.com";Xt.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zt extends Zr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return bn._fromParams({providerId:Zt.PROVIDER_ID,signInMethod:Zt.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Zt.credentialFromTaggedObject(e)}static credentialFromError(e){return Zt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return Zt.credential(t,r)}catch{return null}}}Zt.GOOGLE_SIGN_IN_METHOD="google.com";Zt.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class en extends Zr{constructor(){super("github.com")}static credential(e){return bn._fromParams({providerId:en.PROVIDER_ID,signInMethod:en.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return en.credentialFromTaggedObject(e)}static credentialFromError(e){return en.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return en.credential(e.oauthAccessToken)}catch{return null}}}en.GITHUB_SIGN_IN_METHOD="github.com";en.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tn extends Zr{constructor(){super("twitter.com")}static credential(e,t){return bn._fromParams({providerId:tn.PROVIDER_ID,signInMethod:tn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return tn.credentialFromTaggedObject(e)}static credentialFromError(e){return tn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return tn.credential(t,r)}catch{return null}}}tn.TWITTER_SIGN_IN_METHOD="twitter.com";tn.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Fm(n,e){return Xr(n,"POST","/v1/accounts:signUp",Bt(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xn{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,s=!1){const i=await Pt._fromIdTokenResponse(e,r,s),l=ec(r);return new xn({user:i,providerId:l,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);const s=ec(r);return new xn({user:e,providerId:s,_tokenResponse:r,operationType:t})}}function ec(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qs extends Ut{constructor(e,t,r,s){var i;super(t.code,t.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,Qs.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,s){return new Qs(e,t,r,s)}}function zu(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Qs._fromErrorAndOperation(n,i,e,r):i})}async function Lm(n,e,t=!1){const r=await Lr(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return xn._forOperation(n,"link",r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Um(n,e,t=!1){const{auth:r}=n;if(bt(r.app))return Promise.reject(kt(r));const s="reauthenticate";try{const i=await Lr(n,zu(r,s,e,n),t);Z(i.idToken,r,"internal-error");const l=zo(i.idToken);Z(l,r,"internal-error");const{sub:c}=l;return Z(n.uid===c,r,"user-mismatch"),xn._forOperation(n,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&yt(r,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Wu(n,e,t=!1){if(bt(n.app))return Promise.reject(kt(n));const r="signIn",s=await zu(n,r,e),i=await xn._fromIdTokenResponse(n,r,s);return t||await n._updateCurrentUser(i.user),i}async function Bm(n,e){return Wu(un(n),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $u(n){const e=un(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function qm(n,e,t){const r=un(n);await Ks(r,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",km)}async function zm(n,e,t){if(bt(n.app))return Promise.reject(kt(n));const r=un(n),l=await Ks(r,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",Fm).catch(h=>{throw h.code==="auth/password-does-not-meet-requirements"&&$u(n),h}),c=await xn._fromIdTokenResponse(r,"signIn",l);return await r._updateCurrentUser(c.user),c}function Wm(n,e,t){return bt(n.app)?Promise.reject(kt(n)):Bm(Ne(n),tr.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&$u(n),r})}function $m(n,e,t,r){return Ne(n).onIdTokenChanged(e,t,r)}function Hm(n,e,t){return Ne(n).beforeAuthStateChanged(e,t)}function Gm(n,e,t,r){return Ne(n).onAuthStateChanged(e,t,r)}function Km(n){return Ne(n).signOut()}const Js="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hu{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Js,"1"),this.storage.removeItem(Js),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qm=1e3,Jm=10;class Gu extends Hu{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Fu(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const r=this.storage.getItem(t),s=this.localCache[t];r!==s&&e(t,s,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((l,c,h)=>{this.notifyListeners(l,h)});return}const r=e.key;t?this.detachListener():this.stopPolling();const s=()=>{const l=this.storage.getItem(r);!t&&this.localCache[r]===l||this.notifyListeners(r,l)},i=this.storage.getItem(r);hm()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,Jm):s()}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},Qm)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}Gu.type="LOCAL";const Ym=Gu;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ku extends Hu{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}Ku.type="SESSION";const Qu=Ku;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xm(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class li{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;const r=new li(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:r,eventType:s,data:i}=t.data,l=this.handlersMap[s];if(!(l!=null&&l.size))return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const c=Array.from(l).map(async d=>d(t.origin,i)),h=await Xm(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:h})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}li.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Go(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zm{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,l;return new Promise((c,h)=>{const d=Go("",20);s.port1.start();const p=setTimeout(()=>{h(new Error("unsupported_event"))},r);l={messageChannel:s,onMessage(E){const T=E;if(T.data.eventId===d)switch(T.data.status){case"ack":clearTimeout(p),i=setTimeout(()=>{h(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(T.data.response);break;default:clearTimeout(p),clearTimeout(i),h(new Error("invalid_response"));break}}},this.handlers.add(l),s.port1.addEventListener("message",l.onMessage),this.target.postMessage({eventType:e,eventId:d,data:t},[s.port2])}).finally(()=>{l&&this.removeMessageHandler(l)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wt(){return window}function eg(n){wt().location.href=n}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ju(){return typeof wt().WorkerGlobalScope<"u"&&typeof wt().importScripts=="function"}async function tg(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function ng(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function rg(){return Ju()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yu="firebaseLocalStorageDb",sg=1,Ys="firebaseLocalStorage",Xu="fbase_key";class es{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function ci(n,e){return n.transaction([Ys],e?"readwrite":"readonly").objectStore(Ys)}function ig(){const n=indexedDB.deleteDatabase(Yu);return new es(n).toPromise()}function go(){const n=indexedDB.open(Yu,sg);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const r=n.result;try{r.createObjectStore(Ys,{keyPath:Xu})}catch(s){t(s)}}),n.addEventListener("success",async()=>{const r=n.result;r.objectStoreNames.contains(Ys)?e(r):(r.close(),await ig(),e(await go()))})})}async function tc(n,e,t){const r=ci(n,!0).put({[Xu]:e,value:t});return new es(r).toPromise()}async function og(n,e){const t=ci(n,!1).get(e),r=await new es(t).toPromise();return r===void 0?null:r.value}function nc(n,e){const t=ci(n,!0).delete(e);return new es(t).toPromise()}const ag=800,lg=3;class Zu{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await go(),this.db)}async _withRetries(e){let t=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(t++>lg)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Ju()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=li._getInstance(rg()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await tg(),!this.activeServiceWorker)return;this.sender=new Zm(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||ng()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await go();return await tc(e,Js,"1"),await nc(e,Js),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>tc(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(r=>og(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>nc(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=ci(s,!1).getAll();return new es(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),t.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),t.push(s));return t}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),ag)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Zu.type="LOCAL";const cg=Zu;new Yr(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ug(n,e){return e?jt(e):(Z(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ko extends $o{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Wn(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Wn(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Wn(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function hg(n){return Wu(n.auth,new Ko(n),n.bypassAuthState)}function dg(n){const{auth:e,user:t}=n;return Z(t,e,"internal-error"),Um(t,new Ko(n),n.bypassAuthState)}async function fg(n){const{auth:e,user:t}=n;return Z(t,e,"internal-error"),Lm(t,new Ko(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eh{constructor(e,t,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:r,postBody:s,tenantId:i,error:l,type:c}=e;if(l){this.reject(l);return}const h={auth:this.auth,requestUri:t,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(h))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return hg;case"linkViaPopup":case"linkViaRedirect":return fg;case"reauthViaPopup":case"reauthViaRedirect":return dg;default:yt(this.auth,"internal-error")}}resolve(e){Ot(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Ot(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pg=new Yr(2e3,1e4);class Un extends eh{constructor(e,t,r,s,i){super(e,t,s,i),this.provider=r,this.authWindow=null,this.pollId=null,Un.currentPopupAction&&Un.currentPopupAction.cancel(),Un.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return Z(e,this.auth,"internal-error"),e}async onExecution(){Ot(this.filter.length===1,"Popup operations only handle one event");const e=Go();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(xt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(xt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Un.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(xt(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,pg.get())};e()}}Un.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mg="pendingRedirect",Vs=new Map;class gg extends eh{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=Vs.get(this.auth._key());if(!e){try{const r=await yg(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}Vs.set(this.auth._key(),e)}return this.bypassAuthState||Vs.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function yg(n,e){const t=Eg(e),r=vg(n);if(!await r._isAvailable())return!1;const s=await r._get(t)==="true";return await r._remove(t),s}function _g(n,e){Vs.set(n._key(),e)}function vg(n){return jt(n._redirectPersistence)}function Eg(n){return Ds(mg,n.config.apiKey,n.name)}async function bg(n,e,t=!1){if(bt(n.app))return Promise.reject(kt(n));const r=un(n),s=ug(r,e),l=await new gg(r,s,t).execute();return l&&!t&&(delete l.user._redirectEventId,await r._persistUserIfCurrent(l.user),await r._setRedirectUser(null,e)),l}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xg=10*60*1e3;class wg{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Tg(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!th(e)){const s=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";t.onError(xt(this.auth,s))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=xg&&this.cachedEventUids.clear(),this.cachedEventUids.has(rc(e))}saveEventToCache(e){this.cachedEventUids.add(rc(e)),this.lastProcessedEventTime=Date.now()}}function rc(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function th({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function Tg(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return th(n);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ig(n,e={}){return qt(n,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ag=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Sg=/^https?/;async function Cg(n){if(n.config.emulator)return;const{authorizedDomains:e}=await Ig(n);for(const t of e)try{if(Rg(t))return}catch{}yt(n,"unauthorized-domain")}function Rg(n){const e=po(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){const l=new URL(n);return l.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&l.hostname===r}if(!Sg.test(t))return!1;if(Ag.test(n))return r===n;const s=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pg=new Yr(3e4,6e4);function sc(){const n=wt().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function jg(n){return new Promise((e,t)=>{var r,s,i;function l(){sc(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{sc(),t(xt(n,"network-request-failed"))},timeout:Pg.get()})}if(!((s=(r=wt().gapi)===null||r===void 0?void 0:r.iframes)===null||s===void 0)&&s.Iframe)e(gapi.iframes.getContext());else if(!((i=wt().gapi)===null||i===void 0)&&i.load)l();else{const c=Em("iframefcb");return wt()[c]=()=>{gapi.load?l():t(xt(n,"network-request-failed"))},Uu(`${vm()}?onload=${c}`).catch(h=>t(h))}}).catch(e=>{throw Os=null,e})}let Os=null;function kg(n){return Os=Os||jg(n),Os}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ng=new Yr(5e3,15e3),Dg="__/auth/iframe",Vg="emulator/auth/iframe",Og={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Mg=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function Fg(n){const e=n.config;Z(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?qo(e,Vg):`https://${n.config.authDomain}/${Dg}`,r={apiKey:e.apiKey,appName:n.name,v:er},s=Mg.get(n.config.apiHost);s&&(r.eid=s);const i=n._getFrameworks();return i.length&&(r.fw=i.join(",")),`${t}?${Jr(r).slice(1)}`}async function Lg(n){const e=await kg(n),t=wt().gapi;return Z(t,n,"internal-error"),e.open({where:document.body,url:Fg(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Og,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const l=xt(n,"network-request-failed"),c=wt().setTimeout(()=>{i(l)},Ng.get());function h(){wt().clearTimeout(c),s(r)}r.ping(h).then(h,()=>{i(l)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ug={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Bg=500,qg=600,zg="_blank",Wg="http://localhost";class ic{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function $g(n,e,t,r=Bg,s=qg){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),l=Math.max((window.screen.availWidth-r)/2,0).toString();let c="";const h=Object.assign(Object.assign({},Ug),{width:r.toString(),height:s.toString(),top:i,left:l}),d=tt().toLowerCase();t&&(c=Nu(d)?zg:t),ju(d)&&(e=e||Wg,h.scrollbars="yes");const p=Object.entries(h).reduce((T,[w,C])=>`${T}${w}=${C},`,"");if(um(d)&&c!=="_self")return Hg(e||"",c),new ic(null);const E=window.open(e||"",c,p);Z(E,n,"popup-blocked");try{E.focus()}catch{}return new ic(E)}function Hg(n,e){const t=document.createElement("a");t.href=n,t.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gg="__/auth/handler",Kg="emulator/auth/handler",Qg=encodeURIComponent("fac");async function oc(n,e,t,r,s,i){Z(n.config.authDomain,n,"auth-domain-config-required"),Z(n.config.apiKey,n,"invalid-api-key");const l={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:er,eventId:s};if(e instanceof qu){e.setDefaultLanguage(n.languageCode),l.providerId=e.providerId||"",Df(e.getCustomParameters())||(l.customParameters=JSON.stringify(e.getCustomParameters()));for(const[p,E]of Object.entries({}))l[p]=E}if(e instanceof Zr){const p=e.getScopes().filter(E=>E!=="");p.length>0&&(l.scopes=p.join(","))}n.tenantId&&(l.tid=n.tenantId);const c=l;for(const p of Object.keys(c))c[p]===void 0&&delete c[p];const h=await n._getAppCheckToken(),d=h?`#${Qg}=${encodeURIComponent(h)}`:"";return`${Jg(n)}?${Jr(c).slice(1)}${d}`}function Jg({config:n}){return n.emulator?qo(n,Kg):`https://${n.authDomain}/${Gg}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zi="webStorageSupport";class Yg{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Qu,this._completeRedirectFn=bg,this._overrideRedirectResult=_g}async _openPopup(e,t,r,s){var i;Ot((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");const l=await oc(e,t,r,po(),s);return $g(e,l,Go())}async _openRedirect(e,t,r,s){await this._originValidation(e);const i=await oc(e,t,r,po(),s);return eg(i),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(Ot(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){const t=await Lg(e),r=new wg(e);return t.register("authEvent",s=>(Z(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Zi,{type:Zi},s=>{var i;const l=(i=s==null?void 0:s[0])===null||i===void 0?void 0:i[Zi];l!==void 0&&t(!!l),yt(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=Cg(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Fu()||ku()||Wo()}}const Xg=Yg;var ac="@firebase/auth",lc="1.7.9";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zg{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){Z(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ey(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function ty(n){Gn(new En("auth",(e,{options:t})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:l,authDomain:c}=r.options;Z(l&&!l.includes(":"),"invalid-api-key",{appName:r.name});const h={apiKey:l,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Lu(n)},d=new gm(r,s,i,h);return Im(d,t),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),Gn(new En("auth-internal",e=>{const t=un(e.getProvider("auth").getImmediate());return(r=>new Zg(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),on(ac,lc,ey(n)),on(ac,lc,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ny=5*60,ry=mu("authIdTokenMaxAge")||ny;let cc=null;const sy=n=>async e=>{const t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>ry)return;const s=t==null?void 0:t.token;cc!==s&&(cc=s,await fetch(n,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function iy(n=vu()){const e=Lo(n,"auth");if(e.isInitialized())return e.getImmediate();const t=Tm(n,{popupRedirectResolver:Xg,persistence:[cg,Ym,Qu]}),r=mu("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const l=sy(i.toString());Hm(t,l,()=>l(t.currentUser)),$m(t,c=>l(c))}}const s=fu("auth");return s&&Am(t,`http://${s}`),t}function oy(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}ym({loadJS(n){return new Promise((e,t)=>{const r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=s=>{const i=xt("internal-error");i.customData=s,t(i)},r.type="text/javascript",r.charset="UTF-8",oy().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});ty("Browser");var ay="firebase",ly="10.14.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */on(ay,ly,"app");var uc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var vn,nh;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(x,_){function g(){}g.prototype=_.prototype,x.D=_.prototype,x.prototype=new g,x.prototype.constructor=x,x.C=function(y,v,I){for(var b=Array(arguments.length-2),se=2;se<arguments.length;se++)b[se-2]=arguments[se];return _.prototype[v].apply(y,b)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(x,_,g){g||(g=0);var y=Array(16);if(typeof _=="string")for(var v=0;16>v;++v)y[v]=_.charCodeAt(g++)|_.charCodeAt(g++)<<8|_.charCodeAt(g++)<<16|_.charCodeAt(g++)<<24;else for(v=0;16>v;++v)y[v]=_[g++]|_[g++]<<8|_[g++]<<16|_[g++]<<24;_=x.g[0],g=x.g[1],v=x.g[2];var I=x.g[3],b=_+(I^g&(v^I))+y[0]+3614090360&4294967295;_=g+(b<<7&4294967295|b>>>25),b=I+(v^_&(g^v))+y[1]+3905402710&4294967295,I=_+(b<<12&4294967295|b>>>20),b=v+(g^I&(_^g))+y[2]+606105819&4294967295,v=I+(b<<17&4294967295|b>>>15),b=g+(_^v&(I^_))+y[3]+3250441966&4294967295,g=v+(b<<22&4294967295|b>>>10),b=_+(I^g&(v^I))+y[4]+4118548399&4294967295,_=g+(b<<7&4294967295|b>>>25),b=I+(v^_&(g^v))+y[5]+1200080426&4294967295,I=_+(b<<12&4294967295|b>>>20),b=v+(g^I&(_^g))+y[6]+2821735955&4294967295,v=I+(b<<17&4294967295|b>>>15),b=g+(_^v&(I^_))+y[7]+4249261313&4294967295,g=v+(b<<22&4294967295|b>>>10),b=_+(I^g&(v^I))+y[8]+1770035416&4294967295,_=g+(b<<7&4294967295|b>>>25),b=I+(v^_&(g^v))+y[9]+2336552879&4294967295,I=_+(b<<12&4294967295|b>>>20),b=v+(g^I&(_^g))+y[10]+4294925233&4294967295,v=I+(b<<17&4294967295|b>>>15),b=g+(_^v&(I^_))+y[11]+2304563134&4294967295,g=v+(b<<22&4294967295|b>>>10),b=_+(I^g&(v^I))+y[12]+1804603682&4294967295,_=g+(b<<7&4294967295|b>>>25),b=I+(v^_&(g^v))+y[13]+4254626195&4294967295,I=_+(b<<12&4294967295|b>>>20),b=v+(g^I&(_^g))+y[14]+2792965006&4294967295,v=I+(b<<17&4294967295|b>>>15),b=g+(_^v&(I^_))+y[15]+1236535329&4294967295,g=v+(b<<22&4294967295|b>>>10),b=_+(v^I&(g^v))+y[1]+4129170786&4294967295,_=g+(b<<5&4294967295|b>>>27),b=I+(g^v&(_^g))+y[6]+3225465664&4294967295,I=_+(b<<9&4294967295|b>>>23),b=v+(_^g&(I^_))+y[11]+643717713&4294967295,v=I+(b<<14&4294967295|b>>>18),b=g+(I^_&(v^I))+y[0]+3921069994&4294967295,g=v+(b<<20&4294967295|b>>>12),b=_+(v^I&(g^v))+y[5]+3593408605&4294967295,_=g+(b<<5&4294967295|b>>>27),b=I+(g^v&(_^g))+y[10]+38016083&4294967295,I=_+(b<<9&4294967295|b>>>23),b=v+(_^g&(I^_))+y[15]+3634488961&4294967295,v=I+(b<<14&4294967295|b>>>18),b=g+(I^_&(v^I))+y[4]+3889429448&4294967295,g=v+(b<<20&4294967295|b>>>12),b=_+(v^I&(g^v))+y[9]+568446438&4294967295,_=g+(b<<5&4294967295|b>>>27),b=I+(g^v&(_^g))+y[14]+3275163606&4294967295,I=_+(b<<9&4294967295|b>>>23),b=v+(_^g&(I^_))+y[3]+4107603335&4294967295,v=I+(b<<14&4294967295|b>>>18),b=g+(I^_&(v^I))+y[8]+1163531501&4294967295,g=v+(b<<20&4294967295|b>>>12),b=_+(v^I&(g^v))+y[13]+2850285829&4294967295,_=g+(b<<5&4294967295|b>>>27),b=I+(g^v&(_^g))+y[2]+4243563512&4294967295,I=_+(b<<9&4294967295|b>>>23),b=v+(_^g&(I^_))+y[7]+1735328473&4294967295,v=I+(b<<14&4294967295|b>>>18),b=g+(I^_&(v^I))+y[12]+2368359562&4294967295,g=v+(b<<20&4294967295|b>>>12),b=_+(g^v^I)+y[5]+4294588738&4294967295,_=g+(b<<4&4294967295|b>>>28),b=I+(_^g^v)+y[8]+2272392833&4294967295,I=_+(b<<11&4294967295|b>>>21),b=v+(I^_^g)+y[11]+1839030562&4294967295,v=I+(b<<16&4294967295|b>>>16),b=g+(v^I^_)+y[14]+4259657740&4294967295,g=v+(b<<23&4294967295|b>>>9),b=_+(g^v^I)+y[1]+2763975236&4294967295,_=g+(b<<4&4294967295|b>>>28),b=I+(_^g^v)+y[4]+1272893353&4294967295,I=_+(b<<11&4294967295|b>>>21),b=v+(I^_^g)+y[7]+4139469664&4294967295,v=I+(b<<16&4294967295|b>>>16),b=g+(v^I^_)+y[10]+3200236656&4294967295,g=v+(b<<23&4294967295|b>>>9),b=_+(g^v^I)+y[13]+681279174&4294967295,_=g+(b<<4&4294967295|b>>>28),b=I+(_^g^v)+y[0]+3936430074&4294967295,I=_+(b<<11&4294967295|b>>>21),b=v+(I^_^g)+y[3]+3572445317&4294967295,v=I+(b<<16&4294967295|b>>>16),b=g+(v^I^_)+y[6]+76029189&4294967295,g=v+(b<<23&4294967295|b>>>9),b=_+(g^v^I)+y[9]+3654602809&4294967295,_=g+(b<<4&4294967295|b>>>28),b=I+(_^g^v)+y[12]+3873151461&4294967295,I=_+(b<<11&4294967295|b>>>21),b=v+(I^_^g)+y[15]+530742520&4294967295,v=I+(b<<16&4294967295|b>>>16),b=g+(v^I^_)+y[2]+3299628645&4294967295,g=v+(b<<23&4294967295|b>>>9),b=_+(v^(g|~I))+y[0]+4096336452&4294967295,_=g+(b<<6&4294967295|b>>>26),b=I+(g^(_|~v))+y[7]+1126891415&4294967295,I=_+(b<<10&4294967295|b>>>22),b=v+(_^(I|~g))+y[14]+2878612391&4294967295,v=I+(b<<15&4294967295|b>>>17),b=g+(I^(v|~_))+y[5]+4237533241&4294967295,g=v+(b<<21&4294967295|b>>>11),b=_+(v^(g|~I))+y[12]+1700485571&4294967295,_=g+(b<<6&4294967295|b>>>26),b=I+(g^(_|~v))+y[3]+2399980690&4294967295,I=_+(b<<10&4294967295|b>>>22),b=v+(_^(I|~g))+y[10]+4293915773&4294967295,v=I+(b<<15&4294967295|b>>>17),b=g+(I^(v|~_))+y[1]+2240044497&4294967295,g=v+(b<<21&4294967295|b>>>11),b=_+(v^(g|~I))+y[8]+1873313359&4294967295,_=g+(b<<6&4294967295|b>>>26),b=I+(g^(_|~v))+y[15]+4264355552&4294967295,I=_+(b<<10&4294967295|b>>>22),b=v+(_^(I|~g))+y[6]+2734768916&4294967295,v=I+(b<<15&4294967295|b>>>17),b=g+(I^(v|~_))+y[13]+1309151649&4294967295,g=v+(b<<21&4294967295|b>>>11),b=_+(v^(g|~I))+y[4]+4149444226&4294967295,_=g+(b<<6&4294967295|b>>>26),b=I+(g^(_|~v))+y[11]+3174756917&4294967295,I=_+(b<<10&4294967295|b>>>22),b=v+(_^(I|~g))+y[2]+718787259&4294967295,v=I+(b<<15&4294967295|b>>>17),b=g+(I^(v|~_))+y[9]+3951481745&4294967295,x.g[0]=x.g[0]+_&4294967295,x.g[1]=x.g[1]+(v+(b<<21&4294967295|b>>>11))&4294967295,x.g[2]=x.g[2]+v&4294967295,x.g[3]=x.g[3]+I&4294967295}r.prototype.u=function(x,_){_===void 0&&(_=x.length);for(var g=_-this.blockSize,y=this.B,v=this.h,I=0;I<_;){if(v==0)for(;I<=g;)s(this,x,I),I+=this.blockSize;if(typeof x=="string"){for(;I<_;)if(y[v++]=x.charCodeAt(I++),v==this.blockSize){s(this,y),v=0;break}}else for(;I<_;)if(y[v++]=x[I++],v==this.blockSize){s(this,y),v=0;break}}this.h=v,this.o+=_},r.prototype.v=function(){var x=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);x[0]=128;for(var _=1;_<x.length-8;++_)x[_]=0;var g=8*this.o;for(_=x.length-8;_<x.length;++_)x[_]=g&255,g/=256;for(this.u(x),x=Array(16),_=g=0;4>_;++_)for(var y=0;32>y;y+=8)x[g++]=this.g[_]>>>y&255;return x};function i(x,_){var g=c;return Object.prototype.hasOwnProperty.call(g,x)?g[x]:g[x]=_(x)}function l(x,_){this.h=_;for(var g=[],y=!0,v=x.length-1;0<=v;v--){var I=x[v]|0;y&&I==_||(g[v]=I,y=!1)}this.g=g}var c={};function h(x){return-128<=x&&128>x?i(x,function(_){return new l([_|0],0>_?-1:0)}):new l([x|0],0>x?-1:0)}function d(x){if(isNaN(x)||!isFinite(x))return E;if(0>x)return S(d(-x));for(var _=[],g=1,y=0;x>=g;y++)_[y]=x/g|0,g*=4294967296;return new l(_,0)}function p(x,_){if(x.length==0)throw Error("number format error: empty string");if(_=_||10,2>_||36<_)throw Error("radix out of range: "+_);if(x.charAt(0)=="-")return S(p(x.substring(1),_));if(0<=x.indexOf("-"))throw Error('number format error: interior "-" character');for(var g=d(Math.pow(_,8)),y=E,v=0;v<x.length;v+=8){var I=Math.min(8,x.length-v),b=parseInt(x.substring(v,v+I),_);8>I?(I=d(Math.pow(_,I)),y=y.j(I).add(d(b))):(y=y.j(g),y=y.add(d(b)))}return y}var E=h(0),T=h(1),w=h(16777216);n=l.prototype,n.m=function(){if(R(this))return-S(this).m();for(var x=0,_=1,g=0;g<this.g.length;g++){var y=this.i(g);x+=(0<=y?y:4294967296+y)*_,_*=4294967296}return x},n.toString=function(x){if(x=x||10,2>x||36<x)throw Error("radix out of range: "+x);if(C(this))return"0";if(R(this))return"-"+S(this).toString(x);for(var _=d(Math.pow(x,6)),g=this,y="";;){var v=$(g,_).g;g=N(g,v.j(_));var I=((0<g.g.length?g.g[0]:g.h)>>>0).toString(x);if(g=v,C(g))return I+y;for(;6>I.length;)I="0"+I;y=I+y}},n.i=function(x){return 0>x?0:x<this.g.length?this.g[x]:this.h};function C(x){if(x.h!=0)return!1;for(var _=0;_<x.g.length;_++)if(x.g[_]!=0)return!1;return!0}function R(x){return x.h==-1}n.l=function(x){return x=N(this,x),R(x)?-1:C(x)?0:1};function S(x){for(var _=x.g.length,g=[],y=0;y<_;y++)g[y]=~x.g[y];return new l(g,~x.h).add(T)}n.abs=function(){return R(this)?S(this):this},n.add=function(x){for(var _=Math.max(this.g.length,x.g.length),g=[],y=0,v=0;v<=_;v++){var I=y+(this.i(v)&65535)+(x.i(v)&65535),b=(I>>>16)+(this.i(v)>>>16)+(x.i(v)>>>16);y=b>>>16,I&=65535,b&=65535,g[v]=b<<16|I}return new l(g,g[g.length-1]&-2147483648?-1:0)};function N(x,_){return x.add(S(_))}n.j=function(x){if(C(this)||C(x))return E;if(R(this))return R(x)?S(this).j(S(x)):S(S(this).j(x));if(R(x))return S(this.j(S(x)));if(0>this.l(w)&&0>x.l(w))return d(this.m()*x.m());for(var _=this.g.length+x.g.length,g=[],y=0;y<2*_;y++)g[y]=0;for(y=0;y<this.g.length;y++)for(var v=0;v<x.g.length;v++){var I=this.i(y)>>>16,b=this.i(y)&65535,se=x.i(v)>>>16,L=x.i(v)&65535;g[2*y+2*v]+=b*L,q(g,2*y+2*v),g[2*y+2*v+1]+=I*L,q(g,2*y+2*v+1),g[2*y+2*v+1]+=b*se,q(g,2*y+2*v+1),g[2*y+2*v+2]+=I*se,q(g,2*y+2*v+2)}for(y=0;y<_;y++)g[y]=g[2*y+1]<<16|g[2*y];for(y=_;y<2*_;y++)g[y]=0;return new l(g,0)};function q(x,_){for(;(x[_]&65535)!=x[_];)x[_+1]+=x[_]>>>16,x[_]&=65535,_++}function D(x,_){this.g=x,this.h=_}function $(x,_){if(C(_))throw Error("division by zero");if(C(x))return new D(E,E);if(R(x))return _=$(S(x),_),new D(S(_.g),S(_.h));if(R(_))return _=$(x,S(_)),new D(S(_.g),_.h);if(30<x.g.length){if(R(x)||R(_))throw Error("slowDivide_ only works with positive integers.");for(var g=T,y=_;0>=y.l(x);)g=j(g),y=j(y);var v=W(g,1),I=W(y,1);for(y=W(y,2),g=W(g,2);!C(y);){var b=I.add(y);0>=b.l(x)&&(v=v.add(g),I=b),y=W(y,1),g=W(g,1)}return _=N(x,v.j(_)),new D(v,_)}for(v=E;0<=x.l(_);){for(g=Math.max(1,Math.floor(x.m()/_.m())),y=Math.ceil(Math.log(g)/Math.LN2),y=48>=y?1:Math.pow(2,y-48),I=d(g),b=I.j(_);R(b)||0<b.l(x);)g-=y,I=d(g),b=I.j(_);C(I)&&(I=T),v=v.add(I),x=N(x,b)}return new D(v,x)}n.A=function(x){return $(this,x).h},n.and=function(x){for(var _=Math.max(this.g.length,x.g.length),g=[],y=0;y<_;y++)g[y]=this.i(y)&x.i(y);return new l(g,this.h&x.h)},n.or=function(x){for(var _=Math.max(this.g.length,x.g.length),g=[],y=0;y<_;y++)g[y]=this.i(y)|x.i(y);return new l(g,this.h|x.h)},n.xor=function(x){for(var _=Math.max(this.g.length,x.g.length),g=[],y=0;y<_;y++)g[y]=this.i(y)^x.i(y);return new l(g,this.h^x.h)};function j(x){for(var _=x.g.length+1,g=[],y=0;y<_;y++)g[y]=x.i(y)<<1|x.i(y-1)>>>31;return new l(g,x.h)}function W(x,_){var g=_>>5;_%=32;for(var y=x.g.length-g,v=[],I=0;I<y;I++)v[I]=0<_?x.i(I+g)>>>_|x.i(I+g+1)<<32-_:x.i(I+g);return new l(v,x.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,nh=r,l.prototype.add=l.prototype.add,l.prototype.multiply=l.prototype.j,l.prototype.modulo=l.prototype.A,l.prototype.compare=l.prototype.l,l.prototype.toNumber=l.prototype.m,l.prototype.toString=l.prototype.toString,l.prototype.getBits=l.prototype.i,l.fromNumber=d,l.fromString=p,vn=l}).apply(typeof uc<"u"?uc:typeof self<"u"?self:typeof window<"u"?window:{});var Rs=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var rh,Rr,sh,Ms,yo,ih,oh,ah;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,u,f){return o==Array.prototype||o==Object.prototype||(o[u]=f.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof Rs=="object"&&Rs];for(var u=0;u<o.length;++u){var f=o[u];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var r=t(this);function s(o,u){if(u)e:{var f=r;o=o.split(".");for(var m=0;m<o.length-1;m++){var A=o[m];if(!(A in f))break e;f=f[A]}o=o[o.length-1],m=f[o],u=u(m),u!=m&&u!=null&&e(f,o,{configurable:!0,writable:!0,value:u})}}function i(o,u){o instanceof String&&(o+="");var f=0,m=!1,A={next:function(){if(!m&&f<o.length){var P=f++;return{value:u(P,o[P]),done:!1}}return m=!0,{done:!0,value:void 0}}};return A[Symbol.iterator]=function(){return A},A}s("Array.prototype.values",function(o){return o||function(){return i(this,function(u,f){return f})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var l=l||{},c=this||self;function h(o){var u=typeof o;return u=u!="object"?u:o?Array.isArray(o)?"array":u:"null",u=="array"||u=="object"&&typeof o.length=="number"}function d(o){var u=typeof o;return u=="object"&&o!=null||u=="function"}function p(o,u,f){return o.call.apply(o.bind,arguments)}function E(o,u,f){if(!o)throw Error();if(2<arguments.length){var m=Array.prototype.slice.call(arguments,2);return function(){var A=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(A,m),o.apply(u,A)}}return function(){return o.apply(u,arguments)}}function T(o,u,f){return T=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?p:E,T.apply(null,arguments)}function w(o,u){var f=Array.prototype.slice.call(arguments,1);return function(){var m=f.slice();return m.push.apply(m,arguments),o.apply(this,m)}}function C(o,u){function f(){}f.prototype=u.prototype,o.aa=u.prototype,o.prototype=new f,o.prototype.constructor=o,o.Qb=function(m,A,P){for(var z=Array(arguments.length-2),ve=2;ve<arguments.length;ve++)z[ve-2]=arguments[ve];return u.prototype[A].apply(m,z)}}function R(o){const u=o.length;if(0<u){const f=Array(u);for(let m=0;m<u;m++)f[m]=o[m];return f}return[]}function S(o,u){for(let f=1;f<arguments.length;f++){const m=arguments[f];if(h(m)){const A=o.length||0,P=m.length||0;o.length=A+P;for(let z=0;z<P;z++)o[A+z]=m[z]}else o.push(m)}}class N{constructor(u,f){this.i=u,this.j=f,this.h=0,this.g=null}get(){let u;return 0<this.h?(this.h--,u=this.g,this.g=u.next,u.next=null):u=this.i(),u}}function q(o){return/^[\s\xa0]*$/.test(o)}function D(){var o=c.navigator;return o&&(o=o.userAgent)?o:""}function $(o){return $[" "](o),o}$[" "]=function(){};var j=D().indexOf("Gecko")!=-1&&!(D().toLowerCase().indexOf("webkit")!=-1&&D().indexOf("Edge")==-1)&&!(D().indexOf("Trident")!=-1||D().indexOf("MSIE")!=-1)&&D().indexOf("Edge")==-1;function W(o,u,f){for(const m in o)u.call(f,o[m],m,o)}function x(o,u){for(const f in o)u.call(void 0,o[f],f,o)}function _(o){const u={};for(const f in o)u[f]=o[f];return u}const g="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function y(o,u){let f,m;for(let A=1;A<arguments.length;A++){m=arguments[A];for(f in m)o[f]=m[f];for(let P=0;P<g.length;P++)f=g[P],Object.prototype.hasOwnProperty.call(m,f)&&(o[f]=m[f])}}function v(o){var u=1;o=o.split(":");const f=[];for(;0<u&&o.length;)f.push(o.shift()),u--;return o.length&&f.push(o.join(":")),f}function I(o){c.setTimeout(()=>{throw o},0)}function b(){var o=ge;let u=null;return o.g&&(u=o.g,o.g=o.g.next,o.g||(o.h=null),u.next=null),u}class se{constructor(){this.h=this.g=null}add(u,f){const m=L.get();m.set(u,f),this.h?this.h.next=m:this.g=m,this.h=m}}var L=new N(()=>new Y,o=>o.reset());class Y{constructor(){this.next=this.g=this.h=null}set(u,f){this.h=u,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let ye,ie=!1,ge=new se,Se=()=>{const o=c.Promise.resolve(void 0);ye=()=>{o.then(Me)}};var Me=()=>{for(var o;o=b();){try{o.h.call(o.g)}catch(f){I(f)}var u=L;u.j(o),100>u.h&&(u.h++,o.next=u.g,u.g=o)}ie=!1};function be(){this.s=this.s,this.C=this.C}be.prototype.s=!1,be.prototype.ma=function(){this.s||(this.s=!0,this.N())},be.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function he(o,u){this.type=o,this.g=this.target=u,this.defaultPrevented=!1}he.prototype.h=function(){this.defaultPrevented=!0};var Ge=function(){if(!c.addEventListener||!Object.defineProperty)return!1;var o=!1,u=Object.defineProperty({},"passive",{get:function(){o=!0}});try{const f=()=>{};c.addEventListener("test",f,u),c.removeEventListener("test",f,u)}catch{}return o}();function nt(o,u){if(he.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var f=this.type=o.type,m=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=u,u=o.relatedTarget){if(j){e:{try{$(u.nodeName);var A=!0;break e}catch{}A=!1}A||(u=null)}}else f=="mouseover"?u=o.fromElement:f=="mouseout"&&(u=o.toElement);this.relatedTarget=u,m?(this.clientX=m.clientX!==void 0?m.clientX:m.pageX,this.clientY=m.clientY!==void 0?m.clientY:m.pageY,this.screenX=m.screenX||0,this.screenY=m.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:B[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&nt.aa.h.call(this)}}C(nt,he);var B={2:"touch",3:"pen",4:"mouse"};nt.prototype.h=function(){nt.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var Q="closure_listenable_"+(1e6*Math.random()|0),Ee=0;function Pe(o,u,f,m,A){this.listener=o,this.proxy=null,this.src=u,this.type=f,this.capture=!!m,this.ha=A,this.key=++Ee,this.da=this.fa=!1}function Le(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function F(o){this.src=o,this.g={},this.h=0}F.prototype.add=function(o,u,f,m,A){var P=o.toString();o=this.g[P],o||(o=this.g[P]=[],this.h++);var z=H(o,u,m,A);return-1<z?(u=o[z],f||(u.fa=!1)):(u=new Pe(u,this.src,P,!!m,A),u.fa=f,o.push(u)),u};function te(o,u){var f=u.type;if(f in o.g){var m=o.g[f],A=Array.prototype.indexOf.call(m,u,void 0),P;(P=0<=A)&&Array.prototype.splice.call(m,A,1),P&&(Le(u),o.g[f].length==0&&(delete o.g[f],o.h--))}}function H(o,u,f,m){for(var A=0;A<o.length;++A){var P=o[A];if(!P.da&&P.listener==u&&P.capture==!!f&&P.ha==m)return A}return-1}var X="closure_lm_"+(1e6*Math.random()|0),O={};function oe(o,u,f,m,A){if(Array.isArray(u)){for(var P=0;P<u.length;P++)oe(o,u[P],f,m,A);return null}return f=La(f),o&&o[Q]?o.K(u,f,d(m)?!!m.capture:!1,A):rt(o,u,f,!1,m,A)}function rt(o,u,f,m,A,P){if(!u)throw Error("Invalid event type");var z=d(A)?!!A.capture:!!A,ve=Ri(o);if(ve||(o[X]=ve=new F(o)),f=ve.add(u,f,m,z,P),f.proxy)return f;if(m=mt(),f.proxy=m,m.src=o,m.listener=f,o.addEventListener)Ge||(A=z),A===void 0&&(A=!1),o.addEventListener(u.toString(),m,A);else if(o.attachEvent)o.attachEvent(Fa(u.toString()),m);else if(o.addListener&&o.removeListener)o.addListener(m);else throw Error("addEventListener and attachEvent are unavailable.");return f}function mt(){function o(f){return u.call(o.src,o.listener,f)}const u=Fd;return o}function Ma(o,u,f,m,A){if(Array.isArray(u))for(var P=0;P<u.length;P++)Ma(o,u[P],f,m,A);else m=d(m)?!!m.capture:!!m,f=La(f),o&&o[Q]?(o=o.i,u=String(u).toString(),u in o.g&&(P=o.g[u],f=H(P,f,m,A),-1<f&&(Le(P[f]),Array.prototype.splice.call(P,f,1),P.length==0&&(delete o.g[u],o.h--)))):o&&(o=Ri(o))&&(u=o.g[u.toString()],o=-1,u&&(o=H(u,f,m,A)),(f=-1<o?u[o]:null)&&Ci(f))}function Ci(o){if(typeof o!="number"&&o&&!o.da){var u=o.src;if(u&&u[Q])te(u.i,o);else{var f=o.type,m=o.proxy;u.removeEventListener?u.removeEventListener(f,m,o.capture):u.detachEvent?u.detachEvent(Fa(f),m):u.addListener&&u.removeListener&&u.removeListener(m),(f=Ri(u))?(te(f,o),f.h==0&&(f.src=null,u[X]=null)):Le(o)}}}function Fa(o){return o in O?O[o]:O[o]="on"+o}function Fd(o,u){if(o.da)o=!0;else{u=new nt(u,this);var f=o.listener,m=o.ha||o.src;o.fa&&Ci(o),o=f.call(m,u)}return o}function Ri(o){return o=o[X],o instanceof F?o:null}var Pi="__closure_events_fn_"+(1e9*Math.random()>>>0);function La(o){return typeof o=="function"?o:(o[Pi]||(o[Pi]=function(u){return o.handleEvent(u)}),o[Pi])}function Ke(){be.call(this),this.i=new F(this),this.M=this,this.F=null}C(Ke,be),Ke.prototype[Q]=!0,Ke.prototype.removeEventListener=function(o,u,f,m){Ma(this,o,u,f,m)};function st(o,u){var f,m=o.F;if(m)for(f=[];m;m=m.F)f.push(m);if(o=o.M,m=u.type||u,typeof u=="string")u=new he(u,o);else if(u instanceof he)u.target=u.target||o;else{var A=u;u=new he(m,o),y(u,A)}if(A=!0,f)for(var P=f.length-1;0<=P;P--){var z=u.g=f[P];A=ds(z,m,!0,u)&&A}if(z=u.g=o,A=ds(z,m,!0,u)&&A,A=ds(z,m,!1,u)&&A,f)for(P=0;P<f.length;P++)z=u.g=f[P],A=ds(z,m,!1,u)&&A}Ke.prototype.N=function(){if(Ke.aa.N.call(this),this.i){var o=this.i,u;for(u in o.g){for(var f=o.g[u],m=0;m<f.length;m++)Le(f[m]);delete o.g[u],o.h--}}this.F=null},Ke.prototype.K=function(o,u,f,m){return this.i.add(String(o),u,!1,f,m)},Ke.prototype.L=function(o,u,f,m){return this.i.add(String(o),u,!0,f,m)};function ds(o,u,f,m){if(u=o.i.g[String(u)],!u)return!0;u=u.concat();for(var A=!0,P=0;P<u.length;++P){var z=u[P];if(z&&!z.da&&z.capture==f){var ve=z.listener,ze=z.ha||z.src;z.fa&&te(o.i,z),A=ve.call(ze,m)!==!1&&A}}return A&&!m.defaultPrevented}function Ua(o,u,f){if(typeof o=="function")f&&(o=T(o,f));else if(o&&typeof o.handleEvent=="function")o=T(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(u)?-1:c.setTimeout(o,u||0)}function Ba(o){o.g=Ua(()=>{o.g=null,o.i&&(o.i=!1,Ba(o))},o.l);const u=o.h;o.h=null,o.m.apply(null,u)}class Ld extends be{constructor(u,f){super(),this.m=u,this.l=f,this.h=null,this.i=!1,this.g=null}j(u){this.h=arguments,this.g?this.i=!0:Ba(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function hr(o){be.call(this),this.h=o,this.g={}}C(hr,be);var qa=[];function za(o){W(o.g,function(u,f){this.g.hasOwnProperty(f)&&Ci(u)},o),o.g={}}hr.prototype.N=function(){hr.aa.N.call(this),za(this)},hr.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var ji=c.JSON.stringify,Ud=c.JSON.parse,Bd=class{stringify(o){return c.JSON.stringify(o,void 0)}parse(o){return c.JSON.parse(o,void 0)}};function ki(){}ki.prototype.h=null;function Wa(o){return o.h||(o.h=o.i())}function $a(){}var dr={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Ni(){he.call(this,"d")}C(Ni,he);function Di(){he.call(this,"c")}C(Di,he);var fn={},Ha=null;function fs(){return Ha=Ha||new Ke}fn.La="serverreachability";function Ga(o){he.call(this,fn.La,o)}C(Ga,he);function fr(o){const u=fs();st(u,new Ga(u))}fn.STAT_EVENT="statevent";function Ka(o,u){he.call(this,fn.STAT_EVENT,o),this.stat=u}C(Ka,he);function it(o){const u=fs();st(u,new Ka(u,o))}fn.Ma="timingevent";function Qa(o,u){he.call(this,fn.Ma,o),this.size=u}C(Qa,he);function pr(o,u){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){o()},u)}function mr(){this.g=!0}mr.prototype.xa=function(){this.g=!1};function qd(o,u,f,m,A,P){o.info(function(){if(o.g)if(P)for(var z="",ve=P.split("&"),ze=0;ze<ve.length;ze++){var fe=ve[ze].split("=");if(1<fe.length){var Qe=fe[0];fe=fe[1];var Je=Qe.split("_");z=2<=Je.length&&Je[1]=="type"?z+(Qe+"="+fe+"&"):z+(Qe+"=redacted&")}}else z=null;else z=P;return"XMLHTTP REQ ("+m+") [attempt "+A+"]: "+u+`
`+f+`
`+z})}function zd(o,u,f,m,A,P,z){o.info(function(){return"XMLHTTP RESP ("+m+") [ attempt "+A+"]: "+u+`
`+f+`
`+P+" "+z})}function Nn(o,u,f,m){o.info(function(){return"XMLHTTP TEXT ("+u+"): "+$d(o,f)+(m?" "+m:"")})}function Wd(o,u){o.info(function(){return"TIMEOUT: "+u})}mr.prototype.info=function(){};function $d(o,u){if(!o.g)return u;if(!u)return null;try{var f=JSON.parse(u);if(f){for(o=0;o<f.length;o++)if(Array.isArray(f[o])){var m=f[o];if(!(2>m.length)){var A=m[1];if(Array.isArray(A)&&!(1>A.length)){var P=A[0];if(P!="noop"&&P!="stop"&&P!="close")for(var z=1;z<A.length;z++)A[z]=""}}}}return ji(f)}catch{return u}}var ps={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Ja={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Vi;function ms(){}C(ms,ki),ms.prototype.g=function(){return new XMLHttpRequest},ms.prototype.i=function(){return{}},Vi=new ms;function Kt(o,u,f,m){this.j=o,this.i=u,this.l=f,this.R=m||1,this.U=new hr(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Ya}function Ya(){this.i=null,this.g="",this.h=!1}var Xa={},Oi={};function Mi(o,u,f){o.L=1,o.v=vs(St(u)),o.m=f,o.P=!0,Za(o,null)}function Za(o,u){o.F=Date.now(),gs(o),o.A=St(o.v);var f=o.A,m=o.R;Array.isArray(m)||(m=[String(m)]),fl(f.i,"t",m),o.C=0,f=o.j.J,o.h=new Ya,o.g=jl(o.j,f?u:null,!o.m),0<o.O&&(o.M=new Ld(T(o.Y,o,o.g),o.O)),u=o.U,f=o.g,m=o.ca;var A="readystatechange";Array.isArray(A)||(A&&(qa[0]=A.toString()),A=qa);for(var P=0;P<A.length;P++){var z=oe(f,A[P],m||u.handleEvent,!1,u.h||u);if(!z)break;u.g[z.key]=z}u=o.H?_(o.H):{},o.m?(o.u||(o.u="POST"),u["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,u)):(o.u="GET",o.g.ea(o.A,o.u,null,u)),fr(),qd(o.i,o.u,o.A,o.l,o.R,o.m)}Kt.prototype.ca=function(o){o=o.target;const u=this.M;u&&Ct(o)==3?u.j():this.Y(o)},Kt.prototype.Y=function(o){try{if(o==this.g)e:{const Je=Ct(this.g);var u=this.g.Ba();const On=this.g.Z();if(!(3>Je)&&(Je!=3||this.g&&(this.h.h||this.g.oa()||El(this.g)))){this.J||Je!=4||u==7||(u==8||0>=On?fr(3):fr(2)),Fi(this);var f=this.g.Z();this.X=f;t:if(el(this)){var m=El(this.g);o="";var A=m.length,P=Ct(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){pn(this),gr(this);var z="";break t}this.h.i=new c.TextDecoder}for(u=0;u<A;u++)this.h.h=!0,o+=this.h.i.decode(m[u],{stream:!(P&&u==A-1)});m.length=0,this.h.g+=o,this.C=0,z=this.h.g}else z=this.g.oa();if(this.o=f==200,zd(this.i,this.u,this.A,this.l,this.R,Je,f),this.o){if(this.T&&!this.K){t:{if(this.g){var ve,ze=this.g;if((ve=ze.g?ze.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!q(ve)){var fe=ve;break t}}fe=null}if(f=fe)Nn(this.i,this.l,f,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Li(this,f);else{this.o=!1,this.s=3,it(12),pn(this),gr(this);break e}}if(this.P){f=!0;let gt;for(;!this.J&&this.C<z.length;)if(gt=Hd(this,z),gt==Oi){Je==4&&(this.s=4,it(14),f=!1),Nn(this.i,this.l,null,"[Incomplete Response]");break}else if(gt==Xa){this.s=4,it(15),Nn(this.i,this.l,z,"[Invalid Chunk]"),f=!1;break}else Nn(this.i,this.l,gt,null),Li(this,gt);if(el(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Je!=4||z.length!=0||this.h.h||(this.s=1,it(16),f=!1),this.o=this.o&&f,!f)Nn(this.i,this.l,z,"[Invalid Chunked Response]"),pn(this),gr(this);else if(0<z.length&&!this.W){this.W=!0;var Qe=this.j;Qe.g==this&&Qe.ba&&!Qe.M&&(Qe.j.info("Great, no buffering proxy detected. Bytes received: "+z.length),$i(Qe),Qe.M=!0,it(11))}}else Nn(this.i,this.l,z,null),Li(this,z);Je==4&&pn(this),this.o&&!this.J&&(Je==4?Sl(this.j,this):(this.o=!1,gs(this)))}else uf(this.g),f==400&&0<z.indexOf("Unknown SID")?(this.s=3,it(12)):(this.s=0,it(13)),pn(this),gr(this)}}}catch{}finally{}};function el(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function Hd(o,u){var f=o.C,m=u.indexOf(`
`,f);return m==-1?Oi:(f=Number(u.substring(f,m)),isNaN(f)?Xa:(m+=1,m+f>u.length?Oi:(u=u.slice(m,m+f),o.C=m+f,u)))}Kt.prototype.cancel=function(){this.J=!0,pn(this)};function gs(o){o.S=Date.now()+o.I,tl(o,o.I)}function tl(o,u){if(o.B!=null)throw Error("WatchDog timer not null");o.B=pr(T(o.ba,o),u)}function Fi(o){o.B&&(c.clearTimeout(o.B),o.B=null)}Kt.prototype.ba=function(){this.B=null;const o=Date.now();0<=o-this.S?(Wd(this.i,this.A),this.L!=2&&(fr(),it(17)),pn(this),this.s=2,gr(this)):tl(this,this.S-o)};function gr(o){o.j.G==0||o.J||Sl(o.j,o)}function pn(o){Fi(o);var u=o.M;u&&typeof u.ma=="function"&&u.ma(),o.M=null,za(o.U),o.g&&(u=o.g,o.g=null,u.abort(),u.ma())}function Li(o,u){try{var f=o.j;if(f.G!=0&&(f.g==o||Ui(f.h,o))){if(!o.K&&Ui(f.h,o)&&f.G==3){try{var m=f.Da.g.parse(u)}catch{m=null}if(Array.isArray(m)&&m.length==3){var A=m;if(A[0]==0){e:if(!f.u){if(f.g)if(f.g.F+3e3<o.F)Is(f),ws(f);else break e;Wi(f),it(18)}}else f.za=A[1],0<f.za-f.T&&37500>A[2]&&f.F&&f.v==0&&!f.C&&(f.C=pr(T(f.Za,f),6e3));if(1>=sl(f.h)&&f.ca){try{f.ca()}catch{}f.ca=void 0}}else gn(f,11)}else if((o.K||f.g==o)&&Is(f),!q(u))for(A=f.Da.g.parse(u),u=0;u<A.length;u++){let fe=A[u];if(f.T=fe[0],fe=fe[1],f.G==2)if(fe[0]=="c"){f.K=fe[1],f.ia=fe[2];const Qe=fe[3];Qe!=null&&(f.la=Qe,f.j.info("VER="+f.la));const Je=fe[4];Je!=null&&(f.Aa=Je,f.j.info("SVER="+f.Aa));const On=fe[5];On!=null&&typeof On=="number"&&0<On&&(m=1.5*On,f.L=m,f.j.info("backChannelRequestTimeoutMs_="+m)),m=f;const gt=o.g;if(gt){const Ss=gt.g?gt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Ss){var P=m.h;P.g||Ss.indexOf("spdy")==-1&&Ss.indexOf("quic")==-1&&Ss.indexOf("h2")==-1||(P.j=P.l,P.g=new Set,P.h&&(Bi(P,P.h),P.h=null))}if(m.D){const Hi=gt.g?gt.g.getResponseHeader("X-HTTP-Session-Id"):null;Hi&&(m.ya=Hi,xe(m.I,m.D,Hi))}}f.G=3,f.l&&f.l.ua(),f.ba&&(f.R=Date.now()-o.F,f.j.info("Handshake RTT: "+f.R+"ms")),m=f;var z=o;if(m.qa=Pl(m,m.J?m.ia:null,m.W),z.K){il(m.h,z);var ve=z,ze=m.L;ze&&(ve.I=ze),ve.B&&(Fi(ve),gs(ve)),m.g=z}else Il(m);0<f.i.length&&Ts(f)}else fe[0]!="stop"&&fe[0]!="close"||gn(f,7);else f.G==3&&(fe[0]=="stop"||fe[0]=="close"?fe[0]=="stop"?gn(f,7):zi(f):fe[0]!="noop"&&f.l&&f.l.ta(fe),f.v=0)}}fr(4)}catch{}}var Gd=class{constructor(o,u){this.g=o,this.map=u}};function nl(o){this.l=o||10,c.PerformanceNavigationTiming?(o=c.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function rl(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function sl(o){return o.h?1:o.g?o.g.size:0}function Ui(o,u){return o.h?o.h==u:o.g?o.g.has(u):!1}function Bi(o,u){o.g?o.g.add(u):o.h=u}function il(o,u){o.h&&o.h==u?o.h=null:o.g&&o.g.has(u)&&o.g.delete(u)}nl.prototype.cancel=function(){if(this.i=ol(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const o of this.g.values())o.cancel();this.g.clear()}};function ol(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let u=o.i;for(const f of o.g.values())u=u.concat(f.D);return u}return R(o.i)}function Kd(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(h(o)){for(var u=[],f=o.length,m=0;m<f;m++)u.push(o[m]);return u}u=[],f=0;for(m in o)u[f++]=o[m];return u}function Qd(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(h(o)||typeof o=="string"){var u=[];o=o.length;for(var f=0;f<o;f++)u.push(f);return u}u=[],f=0;for(const m in o)u[f++]=m;return u}}}function al(o,u){if(o.forEach&&typeof o.forEach=="function")o.forEach(u,void 0);else if(h(o)||typeof o=="string")Array.prototype.forEach.call(o,u,void 0);else for(var f=Qd(o),m=Kd(o),A=m.length,P=0;P<A;P++)u.call(void 0,m[P],f&&f[P],o)}var ll=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Jd(o,u){if(o){o=o.split("&");for(var f=0;f<o.length;f++){var m=o[f].indexOf("="),A=null;if(0<=m){var P=o[f].substring(0,m);A=o[f].substring(m+1)}else P=o[f];u(P,A?decodeURIComponent(A.replace(/\+/g," ")):"")}}}function mn(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof mn){this.h=o.h,ys(this,o.j),this.o=o.o,this.g=o.g,_s(this,o.s),this.l=o.l;var u=o.i,f=new vr;f.i=u.i,u.g&&(f.g=new Map(u.g),f.h=u.h),cl(this,f),this.m=o.m}else o&&(u=String(o).match(ll))?(this.h=!1,ys(this,u[1]||"",!0),this.o=yr(u[2]||""),this.g=yr(u[3]||"",!0),_s(this,u[4]),this.l=yr(u[5]||"",!0),cl(this,u[6]||"",!0),this.m=yr(u[7]||"")):(this.h=!1,this.i=new vr(null,this.h))}mn.prototype.toString=function(){var o=[],u=this.j;u&&o.push(_r(u,ul,!0),":");var f=this.g;return(f||u=="file")&&(o.push("//"),(u=this.o)&&o.push(_r(u,ul,!0),"@"),o.push(encodeURIComponent(String(f)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.s,f!=null&&o.push(":",String(f))),(f=this.l)&&(this.g&&f.charAt(0)!="/"&&o.push("/"),o.push(_r(f,f.charAt(0)=="/"?Zd:Xd,!0))),(f=this.i.toString())&&o.push("?",f),(f=this.m)&&o.push("#",_r(f,tf)),o.join("")};function St(o){return new mn(o)}function ys(o,u,f){o.j=f?yr(u,!0):u,o.j&&(o.j=o.j.replace(/:$/,""))}function _s(o,u){if(u){if(u=Number(u),isNaN(u)||0>u)throw Error("Bad port number "+u);o.s=u}else o.s=null}function cl(o,u,f){u instanceof vr?(o.i=u,nf(o.i,o.h)):(f||(u=_r(u,ef)),o.i=new vr(u,o.h))}function xe(o,u,f){o.i.set(u,f)}function vs(o){return xe(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function yr(o,u){return o?u?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function _r(o,u,f){return typeof o=="string"?(o=encodeURI(o).replace(u,Yd),f&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function Yd(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var ul=/[#\/\?@]/g,Xd=/[#\?:]/g,Zd=/[#\?]/g,ef=/[#\?@]/g,tf=/#/g;function vr(o,u){this.h=this.g=null,this.i=o||null,this.j=!!u}function Qt(o){o.g||(o.g=new Map,o.h=0,o.i&&Jd(o.i,function(u,f){o.add(decodeURIComponent(u.replace(/\+/g," ")),f)}))}n=vr.prototype,n.add=function(o,u){Qt(this),this.i=null,o=Dn(this,o);var f=this.g.get(o);return f||this.g.set(o,f=[]),f.push(u),this.h+=1,this};function hl(o,u){Qt(o),u=Dn(o,u),o.g.has(u)&&(o.i=null,o.h-=o.g.get(u).length,o.g.delete(u))}function dl(o,u){return Qt(o),u=Dn(o,u),o.g.has(u)}n.forEach=function(o,u){Qt(this),this.g.forEach(function(f,m){f.forEach(function(A){o.call(u,A,m,this)},this)},this)},n.na=function(){Qt(this);const o=Array.from(this.g.values()),u=Array.from(this.g.keys()),f=[];for(let m=0;m<u.length;m++){const A=o[m];for(let P=0;P<A.length;P++)f.push(u[m])}return f},n.V=function(o){Qt(this);let u=[];if(typeof o=="string")dl(this,o)&&(u=u.concat(this.g.get(Dn(this,o))));else{o=Array.from(this.g.values());for(let f=0;f<o.length;f++)u=u.concat(o[f])}return u},n.set=function(o,u){return Qt(this),this.i=null,o=Dn(this,o),dl(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[u]),this.h+=1,this},n.get=function(o,u){return o?(o=this.V(o),0<o.length?String(o[0]):u):u};function fl(o,u,f){hl(o,u),0<f.length&&(o.i=null,o.g.set(Dn(o,u),R(f)),o.h+=f.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const o=[],u=Array.from(this.g.keys());for(var f=0;f<u.length;f++){var m=u[f];const P=encodeURIComponent(String(m)),z=this.V(m);for(m=0;m<z.length;m++){var A=P;z[m]!==""&&(A+="="+encodeURIComponent(String(z[m]))),o.push(A)}}return this.i=o.join("&")};function Dn(o,u){return u=String(u),o.j&&(u=u.toLowerCase()),u}function nf(o,u){u&&!o.j&&(Qt(o),o.i=null,o.g.forEach(function(f,m){var A=m.toLowerCase();m!=A&&(hl(this,m),fl(this,A,f))},o)),o.j=u}function rf(o,u){const f=new mr;if(c.Image){const m=new Image;m.onload=w(Jt,f,"TestLoadImage: loaded",!0,u,m),m.onerror=w(Jt,f,"TestLoadImage: error",!1,u,m),m.onabort=w(Jt,f,"TestLoadImage: abort",!1,u,m),m.ontimeout=w(Jt,f,"TestLoadImage: timeout",!1,u,m),c.setTimeout(function(){m.ontimeout&&m.ontimeout()},1e4),m.src=o}else u(!1)}function sf(o,u){const f=new mr,m=new AbortController,A=setTimeout(()=>{m.abort(),Jt(f,"TestPingServer: timeout",!1,u)},1e4);fetch(o,{signal:m.signal}).then(P=>{clearTimeout(A),P.ok?Jt(f,"TestPingServer: ok",!0,u):Jt(f,"TestPingServer: server error",!1,u)}).catch(()=>{clearTimeout(A),Jt(f,"TestPingServer: error",!1,u)})}function Jt(o,u,f,m,A){try{A&&(A.onload=null,A.onerror=null,A.onabort=null,A.ontimeout=null),m(f)}catch{}}function of(){this.g=new Bd}function af(o,u,f){const m=f||"";try{al(o,function(A,P){let z=A;d(A)&&(z=ji(A)),u.push(m+P+"="+encodeURIComponent(z))})}catch(A){throw u.push(m+"type="+encodeURIComponent("_badmap")),A}}function Es(o){this.l=o.Ub||null,this.j=o.eb||!1}C(Es,ki),Es.prototype.g=function(){return new bs(this.l,this.j)},Es.prototype.i=function(o){return function(){return o}}({});function bs(o,u){Ke.call(this),this.D=o,this.o=u,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}C(bs,Ke),n=bs.prototype,n.open=function(o,u){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=u,this.readyState=1,br(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const u={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(u.body=o),(this.D||c).fetch(new Request(this.A,u)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Er(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,br(this)),this.g&&(this.readyState=3,br(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;pl(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function pl(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var u=o.value?o.value:new Uint8Array(0);(u=this.v.decode(u,{stream:!o.done}))&&(this.response=this.responseText+=u)}o.done?Er(this):br(this),this.readyState==3&&pl(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,Er(this))},n.Qa=function(o){this.g&&(this.response=o,Er(this))},n.ga=function(){this.g&&Er(this)};function Er(o){o.readyState=4,o.l=null,o.j=null,o.v=null,br(o)}n.setRequestHeader=function(o,u){this.u.append(o,u)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const o=[],u=this.h.entries();for(var f=u.next();!f.done;)f=f.value,o.push(f[0]+": "+f[1]),f=u.next();return o.join(`\r
`)};function br(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(bs.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function ml(o){let u="";return W(o,function(f,m){u+=m,u+=":",u+=f,u+=`\r
`}),u}function qi(o,u,f){e:{for(m in f){var m=!1;break e}m=!0}m||(f=ml(f),typeof o=="string"?f!=null&&encodeURIComponent(String(f)):xe(o,u,f))}function Ce(o){Ke.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}C(Ce,Ke);var lf=/^https?$/i,cf=["POST","PUT"];n=Ce.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,u,f,m){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);u=u?u.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Vi.g(),this.v=this.o?Wa(this.o):Wa(Vi),this.g.onreadystatechange=T(this.Ea,this);try{this.B=!0,this.g.open(u,String(o),!0),this.B=!1}catch(P){gl(this,P);return}if(o=f||"",f=new Map(this.headers),m)if(Object.getPrototypeOf(m)===Object.prototype)for(var A in m)f.set(A,m[A]);else if(typeof m.keys=="function"&&typeof m.get=="function")for(const P of m.keys())f.set(P,m.get(P));else throw Error("Unknown input type for opt_headers: "+String(m));m=Array.from(f.keys()).find(P=>P.toLowerCase()=="content-type"),A=c.FormData&&o instanceof c.FormData,!(0<=Array.prototype.indexOf.call(cf,u,void 0))||m||A||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[P,z]of f)this.g.setRequestHeader(P,z);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{vl(this),this.u=!0,this.g.send(o),this.u=!1}catch(P){gl(this,P)}};function gl(o,u){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=u,o.m=5,yl(o),xs(o)}function yl(o){o.A||(o.A=!0,st(o,"complete"),st(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,st(this,"complete"),st(this,"abort"),xs(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),xs(this,!0)),Ce.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?_l(this):this.bb())},n.bb=function(){_l(this)};function _l(o){if(o.h&&typeof l<"u"&&(!o.v[1]||Ct(o)!=4||o.Z()!=2)){if(o.u&&Ct(o)==4)Ua(o.Ea,0,o);else if(st(o,"readystatechange"),Ct(o)==4){o.h=!1;try{const z=o.Z();e:switch(z){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var u=!0;break e;default:u=!1}var f;if(!(f=u)){var m;if(m=z===0){var A=String(o.D).match(ll)[1]||null;!A&&c.self&&c.self.location&&(A=c.self.location.protocol.slice(0,-1)),m=!lf.test(A?A.toLowerCase():"")}f=m}if(f)st(o,"complete"),st(o,"success");else{o.m=6;try{var P=2<Ct(o)?o.g.statusText:""}catch{P=""}o.l=P+" ["+o.Z()+"]",yl(o)}}finally{xs(o)}}}}function xs(o,u){if(o.g){vl(o);const f=o.g,m=o.v[0]?()=>{}:null;o.g=null,o.v=null,u||st(o,"ready");try{f.onreadystatechange=m}catch{}}}function vl(o){o.I&&(c.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function Ct(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<Ct(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var u=this.g.responseText;return o&&u.indexOf(o)==0&&(u=u.substring(o.length)),Ud(u)}};function El(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function uf(o){const u={};o=(o.g&&2<=Ct(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let m=0;m<o.length;m++){if(q(o[m]))continue;var f=v(o[m]);const A=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();const P=u[A]||[];u[A]=P,P.push(f)}x(u,function(m){return m.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function xr(o,u,f){return f&&f.internalChannelParams&&f.internalChannelParams[o]||u}function bl(o){this.Aa=0,this.i=[],this.j=new mr,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=xr("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=xr("baseRetryDelayMs",5e3,o),this.cb=xr("retryDelaySeedMs",1e4,o),this.Wa=xr("forwardChannelMaxRetries",2,o),this.wa=xr("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new nl(o&&o.concurrentRequestLimit),this.Da=new of,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=bl.prototype,n.la=8,n.G=1,n.connect=function(o,u,f,m){it(0),this.W=o,this.H=u||{},f&&m!==void 0&&(this.H.OSID=f,this.H.OAID=m),this.F=this.X,this.I=Pl(this,null,this.W),Ts(this)};function zi(o){if(xl(o),o.G==3){var u=o.U++,f=St(o.I);if(xe(f,"SID",o.K),xe(f,"RID",u),xe(f,"TYPE","terminate"),wr(o,f),u=new Kt(o,o.j,u),u.L=2,u.v=vs(St(f)),f=!1,c.navigator&&c.navigator.sendBeacon)try{f=c.navigator.sendBeacon(u.v.toString(),"")}catch{}!f&&c.Image&&(new Image().src=u.v,f=!0),f||(u.g=jl(u.j,null),u.g.ea(u.v)),u.F=Date.now(),gs(u)}Rl(o)}function ws(o){o.g&&($i(o),o.g.cancel(),o.g=null)}function xl(o){ws(o),o.u&&(c.clearTimeout(o.u),o.u=null),Is(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&c.clearTimeout(o.s),o.s=null)}function Ts(o){if(!rl(o.h)&&!o.s){o.s=!0;var u=o.Ga;ye||Se(),ie||(ye(),ie=!0),ge.add(u,o),o.B=0}}function hf(o,u){return sl(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=u.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=pr(T(o.Ga,o,u),Cl(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;const A=new Kt(this,this.j,o);let P=this.o;if(this.S&&(P?(P=_(P),y(P,this.S)):P=this.S),this.m!==null||this.O||(A.H=P,P=null),this.P)e:{for(var u=0,f=0;f<this.i.length;f++){t:{var m=this.i[f];if("__data__"in m.map&&(m=m.map.__data__,typeof m=="string")){m=m.length;break t}m=void 0}if(m===void 0)break;if(u+=m,4096<u){u=f;break e}if(u===4096||f===this.i.length-1){u=f+1;break e}}u=1e3}else u=1e3;u=Tl(this,A,u),f=St(this.I),xe(f,"RID",o),xe(f,"CVER",22),this.D&&xe(f,"X-HTTP-Session-Id",this.D),wr(this,f),P&&(this.O?u="headers="+encodeURIComponent(String(ml(P)))+"&"+u:this.m&&qi(f,this.m,P)),Bi(this.h,A),this.Ua&&xe(f,"TYPE","init"),this.P?(xe(f,"$req",u),xe(f,"SID","null"),A.T=!0,Mi(A,f,null)):Mi(A,f,u),this.G=2}}else this.G==3&&(o?wl(this,o):this.i.length==0||rl(this.h)||wl(this))};function wl(o,u){var f;u?f=u.l:f=o.U++;const m=St(o.I);xe(m,"SID",o.K),xe(m,"RID",f),xe(m,"AID",o.T),wr(o,m),o.m&&o.o&&qi(m,o.m,o.o),f=new Kt(o,o.j,f,o.B+1),o.m===null&&(f.H=o.o),u&&(o.i=u.D.concat(o.i)),u=Tl(o,f,1e3),f.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),Bi(o.h,f),Mi(f,m,u)}function wr(o,u){o.H&&W(o.H,function(f,m){xe(u,m,f)}),o.l&&al({},function(f,m){xe(u,m,f)})}function Tl(o,u,f){f=Math.min(o.i.length,f);var m=o.l?T(o.l.Na,o.l,o):null;e:{var A=o.i;let P=-1;for(;;){const z=["count="+f];P==-1?0<f?(P=A[0].g,z.push("ofs="+P)):P=0:z.push("ofs="+P);let ve=!0;for(let ze=0;ze<f;ze++){let fe=A[ze].g;const Qe=A[ze].map;if(fe-=P,0>fe)P=Math.max(0,A[ze].g-100),ve=!1;else try{af(Qe,z,"req"+fe+"_")}catch{m&&m(Qe)}}if(ve){m=z.join("&");break e}}}return o=o.i.splice(0,f),u.D=o,m}function Il(o){if(!o.g&&!o.u){o.Y=1;var u=o.Fa;ye||Se(),ie||(ye(),ie=!0),ge.add(u,o),o.v=0}}function Wi(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=pr(T(o.Fa,o),Cl(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,Al(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=pr(T(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,it(10),ws(this),Al(this))};function $i(o){o.A!=null&&(c.clearTimeout(o.A),o.A=null)}function Al(o){o.g=new Kt(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var u=St(o.qa);xe(u,"RID","rpc"),xe(u,"SID",o.K),xe(u,"AID",o.T),xe(u,"CI",o.F?"0":"1"),!o.F&&o.ja&&xe(u,"TO",o.ja),xe(u,"TYPE","xmlhttp"),wr(o,u),o.m&&o.o&&qi(u,o.m,o.o),o.L&&(o.g.I=o.L);var f=o.g;o=o.ia,f.L=1,f.v=vs(St(u)),f.m=null,f.P=!0,Za(f,o)}n.Za=function(){this.C!=null&&(this.C=null,ws(this),Wi(this),it(19))};function Is(o){o.C!=null&&(c.clearTimeout(o.C),o.C=null)}function Sl(o,u){var f=null;if(o.g==u){Is(o),$i(o),o.g=null;var m=2}else if(Ui(o.h,u))f=u.D,il(o.h,u),m=1;else return;if(o.G!=0){if(u.o)if(m==1){f=u.m?u.m.length:0,u=Date.now()-u.F;var A=o.B;m=fs(),st(m,new Qa(m,f)),Ts(o)}else Il(o);else if(A=u.s,A==3||A==0&&0<u.X||!(m==1&&hf(o,u)||m==2&&Wi(o)))switch(f&&0<f.length&&(u=o.h,u.i=u.i.concat(f)),A){case 1:gn(o,5);break;case 4:gn(o,10);break;case 3:gn(o,6);break;default:gn(o,2)}}}function Cl(o,u){let f=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(f*=2),f*u}function gn(o,u){if(o.j.info("Error code "+u),u==2){var f=T(o.fb,o),m=o.Xa;const A=!m;m=new mn(m||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||ys(m,"https"),vs(m),A?rf(m.toString(),f):sf(m.toString(),f)}else it(2);o.G=0,o.l&&o.l.sa(u),Rl(o),xl(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),it(2)):(this.j.info("Failed to ping google.com"),it(1))};function Rl(o){if(o.G=0,o.ka=[],o.l){const u=ol(o.h);(u.length!=0||o.i.length!=0)&&(S(o.ka,u),S(o.ka,o.i),o.h.i.length=0,R(o.i),o.i.length=0),o.l.ra()}}function Pl(o,u,f){var m=f instanceof mn?St(f):new mn(f);if(m.g!="")u&&(m.g=u+"."+m.g),_s(m,m.s);else{var A=c.location;m=A.protocol,u=u?u+"."+A.hostname:A.hostname,A=+A.port;var P=new mn(null);m&&ys(P,m),u&&(P.g=u),A&&_s(P,A),f&&(P.l=f),m=P}return f=o.D,u=o.ya,f&&u&&xe(m,f,u),xe(m,"VER",o.la),wr(o,m),m}function jl(o,u,f){if(u&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return u=o.Ca&&!o.pa?new Ce(new Es({eb:f})):new Ce(o.pa),u.Ha(o.J),u}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function kl(){}n=kl.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function As(){}As.prototype.g=function(o,u){return new dt(o,u)};function dt(o,u){Ke.call(this),this.g=new bl(u),this.l=o,this.h=u&&u.messageUrlParams||null,o=u&&u.messageHeaders||null,u&&u.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=u&&u.initMessageHeaders||null,u&&u.messageContentType&&(o?o["X-WebChannel-Content-Type"]=u.messageContentType:o={"X-WebChannel-Content-Type":u.messageContentType}),u&&u.va&&(o?o["X-WebChannel-Client-Profile"]=u.va:o={"X-WebChannel-Client-Profile":u.va}),this.g.S=o,(o=u&&u.Sb)&&!q(o)&&(this.g.m=o),this.v=u&&u.supportsCrossDomainXhr||!1,this.u=u&&u.sendRawJson||!1,(u=u&&u.httpSessionIdParam)&&!q(u)&&(this.g.D=u,o=this.h,o!==null&&u in o&&(o=this.h,u in o&&delete o[u])),this.j=new Vn(this)}C(dt,Ke),dt.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},dt.prototype.close=function(){zi(this.g)},dt.prototype.o=function(o){var u=this.g;if(typeof o=="string"){var f={};f.__data__=o,o=f}else this.u&&(f={},f.__data__=ji(o),o=f);u.i.push(new Gd(u.Ya++,o)),u.G==3&&Ts(u)},dt.prototype.N=function(){this.g.l=null,delete this.j,zi(this.g),delete this.g,dt.aa.N.call(this)};function Nl(o){Ni.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var u=o.__sm__;if(u){e:{for(const f in u){o=f;break e}o=void 0}(this.i=o)&&(o=this.i,u=u!==null&&o in u?u[o]:void 0),this.data=u}else this.data=o}C(Nl,Ni);function Dl(){Di.call(this),this.status=1}C(Dl,Di);function Vn(o){this.g=o}C(Vn,kl),Vn.prototype.ua=function(){st(this.g,"a")},Vn.prototype.ta=function(o){st(this.g,new Nl(o))},Vn.prototype.sa=function(o){st(this.g,new Dl)},Vn.prototype.ra=function(){st(this.g,"b")},As.prototype.createWebChannel=As.prototype.g,dt.prototype.send=dt.prototype.o,dt.prototype.open=dt.prototype.m,dt.prototype.close=dt.prototype.close,ah=function(){return new As},oh=function(){return fs()},ih=fn,yo={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},ps.NO_ERROR=0,ps.TIMEOUT=8,ps.HTTP_ERROR=6,Ms=ps,Ja.COMPLETE="complete",sh=Ja,$a.EventType=dr,dr.OPEN="a",dr.CLOSE="b",dr.ERROR="c",dr.MESSAGE="d",Ke.prototype.listen=Ke.prototype.K,Rr=$a,Ce.prototype.listenOnce=Ce.prototype.L,Ce.prototype.getLastError=Ce.prototype.Ka,Ce.prototype.getLastErrorCode=Ce.prototype.Ba,Ce.prototype.getStatus=Ce.prototype.Z,Ce.prototype.getResponseJson=Ce.prototype.Oa,Ce.prototype.getResponseText=Ce.prototype.oa,Ce.prototype.send=Ce.prototype.ea,Ce.prototype.setWithCredentials=Ce.prototype.Ha,rh=Ce}).apply(typeof Rs<"u"?Rs:typeof self<"u"?self:typeof window<"u"?window:{});const hc="@firebase/firestore";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xe{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}Xe.UNAUTHENTICATED=new Xe(null),Xe.GOOGLE_CREDENTIALS=new Xe("google-credentials-uid"),Xe.FIRST_PARTY=new Xe("first-party-uid"),Xe.MOCK_USER=new Xe("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let nr="10.14.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wn=new Mo("@firebase/firestore");function Tr(){return wn.logLevel}function K(n,...e){if(wn.logLevel<=ue.DEBUG){const t=e.map(Qo);wn.debug(`Firestore (${nr}): ${n}`,...t)}}function Mt(n,...e){if(wn.logLevel<=ue.ERROR){const t=e.map(Qo);wn.error(`Firestore (${nr}): ${n}`,...t)}}function Tn(n,...e){if(wn.logLevel<=ue.WARN){const t=e.map(Qo);wn.warn(`Firestore (${nr}): ${n}`,...t)}}function Qo(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return function(t){return JSON.stringify(t)}(n)}catch{return n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ee(n="Unexpected state"){const e=`FIRESTORE (${nr}) INTERNAL ASSERTION FAILED: `+n;throw Mt(e),new Error(e)}function _e(n,e){n||ee()}function re(n,e){return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const V={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class G extends Ut{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nt{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lh{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class ch{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(Xe.UNAUTHENTICATED))}shutdown(){}}class cy{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}}class uy{constructor(e){this.t=e,this.currentUser=Xe.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){_e(this.o===void 0);let r=this.i;const s=h=>this.i!==r?(r=this.i,t(h)):Promise.resolve();let i=new Nt;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new Nt,e.enqueueRetryable(()=>s(this.currentUser))};const l=()=>{const h=i;e.enqueueRetryable(async()=>{await h.promise,await s(this.currentUser)})},c=h=>{K("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=h,this.o&&(this.auth.addAuthTokenListener(this.o),l())};this.t.onInit(h=>c(h)),setTimeout(()=>{if(!this.auth){const h=this.t.getImmediate({optional:!0});h?c(h):(K("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Nt)}},0),l()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(r=>this.i!==e?(K("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(_e(typeof r.accessToken=="string"),new lh(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return _e(e===null||typeof e=="string"),new Xe(e)}}class hy{constructor(e,t,r){this.l=e,this.h=t,this.P=r,this.type="FirstParty",this.user=Xe.FIRST_PARTY,this.I=new Map}T(){return this.P?this.P():null}get headers(){this.I.set("X-Goog-AuthUser",this.l);const e=this.T();return e&&this.I.set("Authorization",e),this.h&&this.I.set("X-Goog-Iam-Authorization-Token",this.h),this.I}}class dy{constructor(e,t,r){this.l=e,this.h=t,this.P=r}getToken(){return Promise.resolve(new hy(this.l,this.h,this.P))}start(e,t){e.enqueueRetryable(()=>t(Xe.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class fy{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class py{constructor(e){this.A=e,this.forceRefresh=!1,this.appCheck=null,this.R=null}start(e,t){_e(this.o===void 0);const r=i=>{i.error!=null&&K("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const l=i.token!==this.R;return this.R=i.token,K("FirebaseAppCheckTokenProvider",`Received ${l?"new":"existing"} token.`),l?t(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable(()=>r(i))};const s=i=>{K("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.A.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){const i=this.A.getImmediate({optional:!0});i?s(i):K("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(_e(typeof t.token=="string"),this.R=t.token,new fy(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function my(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jo{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=Math.floor(256/e.length)*e.length;let r="";for(;r.length<20;){const s=my(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<t&&(r+=e.charAt(s[i]%e.length))}return r}}function pe(n,e){return n<e?-1:n>e?1:0}function Kn(n,e,t){return n.length===e.length&&n.every((r,s)=>t(r,e[s]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ke{constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new G(V.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new G(V.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<-62135596800)throw new G(V.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new G(V.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}static now(){return ke.fromMillis(Date.now())}static fromDate(e){return ke.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),r=Math.floor(1e6*(e-1e3*t));return new ke(t,r)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(e){return this.seconds===e.seconds?pe(this.nanoseconds,e.nanoseconds):pe(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){const e=this.seconds- -62135596800;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ne{constructor(e){this.timestamp=e}static fromTimestamp(e){return new ne(e)}static min(){return new ne(new ke(0,0))}static max(){return new ne(new ke(253402300799,999999999))}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Br{constructor(e,t,r){t===void 0?t=0:t>e.length&&ee(),r===void 0?r=e.length-t:r>e.length-t&&ee(),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return Br.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof Br?e.forEach(r=>{t.push(r)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const r=Math.min(e.length,t.length);for(let s=0;s<r;s++){const i=e.get(s),l=t.get(s);if(i<l)return-1;if(i>l)return 1}return e.length<t.length?-1:e.length>t.length?1:0}}class we extends Br{construct(e,t,r){return new we(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const r of e){if(r.indexOf("//")>=0)throw new G(V.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter(s=>s.length>0))}return new we(t)}static emptyPath(){return new we([])}}const gy=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Be extends Br{construct(e,t,r){return new Be(e,t,r)}static isValidIdentifier(e){return gy.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Be.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new Be(["__name__"])}static fromServerFormat(e){const t=[];let r="",s=0;const i=()=>{if(r.length===0)throw new G(V.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""};let l=!1;for(;s<e.length;){const c=e[s];if(c==="\\"){if(s+1===e.length)throw new G(V.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const h=e[s+1];if(h!=="\\"&&h!=="."&&h!=="`")throw new G(V.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=h,s+=2}else c==="`"?(l=!l,s++):c!=="."||l?(r+=c,s++):(i(),s++)}if(i(),l)throw new G(V.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Be(t)}static emptyPath(){return new Be([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class J{constructor(e){this.path=e}static fromPath(e){return new J(we.fromString(e))}static fromName(e){return new J(we.fromString(e).popFirst(5))}static empty(){return new J(we.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&we.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return we.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new J(new we(e.slice()))}}function yy(n,e){const t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,s=ne.fromTimestamp(r===1e9?new ke(t+1,0):new ke(t,r));return new an(s,J.empty(),e)}function _y(n){return new an(n.readTime,n.key,-1)}class an{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new an(ne.min(),J.empty(),-1)}static max(){return new an(ne.max(),J.empty(),-1)}}function vy(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=J.comparator(n.documentKey,e.documentKey),t!==0?t:pe(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ey="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class by{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ts(n){if(n.code!==V.FAILED_PRECONDITION||n.message!==Ey)throw n;K("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class M{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&ee(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new M((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(r,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{const t=e();return t instanceof M?t:M.resolve(t)}catch(t){return M.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):M.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):M.reject(t)}static resolve(e){return new M((t,r)=>{t(e)})}static reject(e){return new M((t,r)=>{r(e)})}static waitFor(e){return new M((t,r)=>{let s=0,i=0,l=!1;e.forEach(c=>{++s,c.next(()=>{++i,l&&i===s&&t()},h=>r(h))}),l=!0,i===s&&t()})}static or(e){let t=M.resolve(!1);for(const r of e)t=t.next(s=>s?M.resolve(s):r());return t}static forEach(e,t){const r=[];return e.forEach((s,i)=>{r.push(t.call(this,s,i))}),this.waitFor(r)}static mapArray(e,t){return new M((r,s)=>{const i=e.length,l=new Array(i);let c=0;for(let h=0;h<i;h++){const d=h;t(e[d]).next(p=>{l[d]=p,++c,c===i&&r(l)},p=>s(p))}})}static doWhile(e,t){return new M((r,s)=>{const i=()=>{e()===!0?t().next(()=>{i()},s):r()};i()})}}function xy(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function ns(n){return n.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yo{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ie(r),this.se=r=>t.writeSequenceNumber(r))}ie(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.se&&this.se(e),e}}Yo.oe=-1;function ui(n){return n==null}function Xs(n){return n===0&&1/n==-1/0}function wy(n){return typeof n=="number"&&Number.isInteger(n)&&!Xs(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dc(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Pn(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function uh(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ae{constructor(e,t){this.comparator=e,this.root=t||We.EMPTY}insert(e,t){return new Ae(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,We.BLACK,null,null))}remove(e){return new Ae(this.comparator,this.root.remove(e,this.comparator).copy(null,null,We.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return t+r.left.size;s<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,r)=>(e(t,r),!1))}toString(){const e=[];return this.inorderTraversal((t,r)=>(e.push(`${t}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Ps(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Ps(this.root,e,this.comparator,!1)}getReverseIterator(){return new Ps(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Ps(this.root,e,this.comparator,!0)}}class Ps{constructor(e,t,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?r(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class We{constructor(e,t,r,s,i){this.key=e,this.value=t,this.color=r??We.RED,this.left=s??We.EMPTY,this.right=i??We.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,s,i){return new We(e??this.key,t??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,r),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return We.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return We.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,We.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,We.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw ee();const e=this.left.check();if(e!==this.right.check())throw ee();return e+(this.isRed()?0:1)}}We.EMPTY=null,We.RED=!0,We.BLACK=!1;We.EMPTY=new class{constructor(){this.size=0}get key(){throw ee()}get value(){throw ee()}get color(){throw ee()}get left(){throw ee()}get right(){throw ee()}copy(e,t,r,s,i){return this}insert(e,t,r){return new We(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $e{constructor(e){this.comparator=e,this.data=new Ae(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,r)=>(e(t),!1))}forEachInRange(e,t){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new fc(this.data.getIterator())}getIteratorFrom(e){return new fc(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(r=>{t=t.add(r)}),t}isEqual(e){if(!(e instanceof $e)||this.size!==e.size)return!1;const t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(t=>{e.push(t)}),e}toString(){const e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){const t=new $e(this.comparator);return t.data=e,t}}class fc{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ft{constructor(e){this.fields=e,e.sort(Be.comparator)}static empty(){return new ft([])}unionWith(e){let t=new $e(Be.comparator);for(const r of this.fields)t=t.add(r);for(const r of e)t=t.add(r);return new ft(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Kn(this.fields,e.fields,(t,r)=>t.isEqual(r))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hh extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qe{constructor(e){this.binaryString=e}static fromBase64String(e){const t=function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new hh("Invalid base64 string: "+i):i}}(e);return new qe(t)}static fromUint8Array(e){const t=function(s){let i="";for(let l=0;l<s.length;++l)i+=String.fromCharCode(s[l]);return i}(e);return new qe(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(t){return btoa(t)}(this.binaryString)}toUint8Array(){return function(t){const r=new Uint8Array(t.length);for(let s=0;s<t.length;s++)r[s]=t.charCodeAt(s);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return pe(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}qe.EMPTY_BYTE_STRING=new qe("");const Ty=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function ln(n){if(_e(!!n),typeof n=="string"){let e=0;const t=Ty.exec(n);if(_e(!!t),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:je(n.seconds),nanos:je(n.nanos)}}function je(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function In(n){return typeof n=="string"?qe.fromBase64String(n):qe.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xo(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="server_timestamp"}function Zo(n){const e=n.mapValue.fields.__previous_value__;return Xo(e)?Zo(e):e}function qr(n){const e=ln(n.mapValue.fields.__local_write_time__.timestampValue);return new ke(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Iy{constructor(e,t,r,s,i,l,c,h,d){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=l,this.autoDetectLongPolling=c,this.longPollingOptions=h,this.useFetchStreams=d}}class Qn{constructor(e,t){this.projectId=e,this.database=t||"(default)"}static empty(){return new Qn("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(e){return e instanceof Qn&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const js={mapValue:{}};function An(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Xo(n)?4:Sy(n)?9007199254740991:Ay(n)?10:11:ee()}function At(n,e){if(n===e)return!0;const t=An(n);if(t!==An(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return qr(n).isEqual(qr(e));case 3:return function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const l=ln(s.timestampValue),c=ln(i.timestampValue);return l.seconds===c.seconds&&l.nanos===c.nanos}(n,e);case 5:return n.stringValue===e.stringValue;case 6:return function(s,i){return In(s.bytesValue).isEqual(In(i.bytesValue))}(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return function(s,i){return je(s.geoPointValue.latitude)===je(i.geoPointValue.latitude)&&je(s.geoPointValue.longitude)===je(i.geoPointValue.longitude)}(n,e);case 2:return function(s,i){if("integerValue"in s&&"integerValue"in i)return je(s.integerValue)===je(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const l=je(s.doubleValue),c=je(i.doubleValue);return l===c?Xs(l)===Xs(c):isNaN(l)&&isNaN(c)}return!1}(n,e);case 9:return Kn(n.arrayValue.values||[],e.arrayValue.values||[],At);case 10:case 11:return function(s,i){const l=s.mapValue.fields||{},c=i.mapValue.fields||{};if(dc(l)!==dc(c))return!1;for(const h in l)if(l.hasOwnProperty(h)&&(c[h]===void 0||!At(l[h],c[h])))return!1;return!0}(n,e);default:return ee()}}function zr(n,e){return(n.values||[]).find(t=>At(t,e))!==void 0}function Jn(n,e){if(n===e)return 0;const t=An(n),r=An(e);if(t!==r)return pe(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return pe(n.booleanValue,e.booleanValue);case 2:return function(i,l){const c=je(i.integerValue||i.doubleValue),h=je(l.integerValue||l.doubleValue);return c<h?-1:c>h?1:c===h?0:isNaN(c)?isNaN(h)?0:-1:1}(n,e);case 3:return pc(n.timestampValue,e.timestampValue);case 4:return pc(qr(n),qr(e));case 5:return pe(n.stringValue,e.stringValue);case 6:return function(i,l){const c=In(i),h=In(l);return c.compareTo(h)}(n.bytesValue,e.bytesValue);case 7:return function(i,l){const c=i.split("/"),h=l.split("/");for(let d=0;d<c.length&&d<h.length;d++){const p=pe(c[d],h[d]);if(p!==0)return p}return pe(c.length,h.length)}(n.referenceValue,e.referenceValue);case 8:return function(i,l){const c=pe(je(i.latitude),je(l.latitude));return c!==0?c:pe(je(i.longitude),je(l.longitude))}(n.geoPointValue,e.geoPointValue);case 9:return mc(n.arrayValue,e.arrayValue);case 10:return function(i,l){var c,h,d,p;const E=i.fields||{},T=l.fields||{},w=(c=E.value)===null||c===void 0?void 0:c.arrayValue,C=(h=T.value)===null||h===void 0?void 0:h.arrayValue,R=pe(((d=w==null?void 0:w.values)===null||d===void 0?void 0:d.length)||0,((p=C==null?void 0:C.values)===null||p===void 0?void 0:p.length)||0);return R!==0?R:mc(w,C)}(n.mapValue,e.mapValue);case 11:return function(i,l){if(i===js.mapValue&&l===js.mapValue)return 0;if(i===js.mapValue)return 1;if(l===js.mapValue)return-1;const c=i.fields||{},h=Object.keys(c),d=l.fields||{},p=Object.keys(d);h.sort(),p.sort();for(let E=0;E<h.length&&E<p.length;++E){const T=pe(h[E],p[E]);if(T!==0)return T;const w=Jn(c[h[E]],d[p[E]]);if(w!==0)return w}return pe(h.length,p.length)}(n.mapValue,e.mapValue);default:throw ee()}}function pc(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return pe(n,e);const t=ln(n),r=ln(e),s=pe(t.seconds,r.seconds);return s!==0?s:pe(t.nanos,r.nanos)}function mc(n,e){const t=n.values||[],r=e.values||[];for(let s=0;s<t.length&&s<r.length;++s){const i=Jn(t[s],r[s]);if(i)return i}return pe(t.length,r.length)}function Yn(n){return _o(n)}function _o(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?function(t){const r=ln(t);return`time(${r.seconds},${r.nanos})`}(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?function(t){return In(t).toBase64()}(n.bytesValue):"referenceValue"in n?function(t){return J.fromName(t).toString()}(n.referenceValue):"geoPointValue"in n?function(t){return`geo(${t.latitude},${t.longitude})`}(n.geoPointValue):"arrayValue"in n?function(t){let r="[",s=!0;for(const i of t.values||[])s?s=!1:r+=",",r+=_o(i);return r+"]"}(n.arrayValue):"mapValue"in n?function(t){const r=Object.keys(t.fields||{}).sort();let s="{",i=!0;for(const l of r)i?i=!1:s+=",",s+=`${l}:${_o(t.fields[l])}`;return s+"}"}(n.mapValue):ee()}function gc(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function vo(n){return!!n&&"integerValue"in n}function ea(n){return!!n&&"arrayValue"in n}function yc(n){return!!n&&"nullValue"in n}function _c(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Fs(n){return!!n&&"mapValue"in n}function Ay(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="__vector__"}function Nr(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return Pn(n.mapValue.fields,(t,r)=>e.mapValue.fields[t]=Nr(r)),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Nr(n.arrayValue.values[t]);return e}return Object.assign({},n)}function Sy(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ht{constructor(e){this.value=e}static empty(){return new ht({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Fs(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Nr(t)}setAll(e){let t=Be.emptyPath(),r={},s=[];e.forEach((l,c)=>{if(!t.isImmediateParentOf(c)){const h=this.getFieldsMap(t);this.applyChanges(h,r,s),r={},s=[],t=c.popLast()}l?r[c.lastSegment()]=Nr(l):s.push(c.lastSegment())});const i=this.getFieldsMap(t);this.applyChanges(i,r,s)}delete(e){const t=this.field(e.popLast());Fs(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return At(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=t.mapValue.fields[e.get(r)];Fs(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,r){Pn(t,(s,i)=>e[s]=i);for(const s of r)delete e[s]}clone(){return new ht(Nr(this.value))}}function dh(n){const e=[];return Pn(n.fields,(t,r)=>{const s=new Be([t]);if(Fs(r)){const i=dh(r.mapValue).fields;if(i.length===0)e.push(s);else for(const l of i)e.push(s.child(l))}else e.push(s)}),new ft(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ze{constructor(e,t,r,s,i,l,c){this.key=e,this.documentType=t,this.version=r,this.readTime=s,this.createTime=i,this.data=l,this.documentState=c}static newInvalidDocument(e){return new Ze(e,0,ne.min(),ne.min(),ne.min(),ht.empty(),0)}static newFoundDocument(e,t,r,s){return new Ze(e,1,t,ne.min(),r,s,0)}static newNoDocument(e,t){return new Ze(e,2,t,ne.min(),ne.min(),ht.empty(),0)}static newUnknownDocument(e,t){return new Ze(e,3,t,ne.min(),ne.min(),ht.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ne.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=ht.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=ht.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ne.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof Ze&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new Ze(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zs{constructor(e,t){this.position=e,this.inclusive=t}}function vc(n,e,t){let r=0;for(let s=0;s<n.position.length;s++){const i=e[s],l=n.position[s];if(i.field.isKeyField()?r=J.comparator(J.fromName(l.referenceValue),t.key):r=Jn(l,t.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function Ec(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!At(n.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wr{constructor(e,t="asc"){this.field=e,this.dir=t}}function Cy(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fh{}class Oe extends fh{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new Py(e,t,r):t==="array-contains"?new Ny(e,r):t==="in"?new Dy(e,r):t==="not-in"?new Vy(e,r):t==="array-contains-any"?new Oy(e,r):new Oe(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new jy(e,r):new ky(e,r)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&this.matchesComparison(Jn(t,this.value)):t!==null&&An(this.value)===An(t)&&this.matchesComparison(Jn(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ee()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class _t extends fh{constructor(e,t){super(),this.filters=e,this.op=t,this.ae=null}static create(e,t){return new _t(e,t)}matches(e){return ph(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.ae!==null||(this.ae=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.ae}getFilters(){return Object.assign([],this.filters)}}function ph(n){return n.op==="and"}function mh(n){return Ry(n)&&ph(n)}function Ry(n){for(const e of n.filters)if(e instanceof _t)return!1;return!0}function Eo(n){if(n instanceof Oe)return n.field.canonicalString()+n.op.toString()+Yn(n.value);if(mh(n))return n.filters.map(e=>Eo(e)).join(",");{const e=n.filters.map(t=>Eo(t)).join(",");return`${n.op}(${e})`}}function gh(n,e){return n instanceof Oe?function(r,s){return s instanceof Oe&&r.op===s.op&&r.field.isEqual(s.field)&&At(r.value,s.value)}(n,e):n instanceof _t?function(r,s){return s instanceof _t&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((i,l,c)=>i&&gh(l,s.filters[c]),!0):!1}(n,e):void ee()}function yh(n){return n instanceof Oe?function(t){return`${t.field.canonicalString()} ${t.op} ${Yn(t.value)}`}(n):n instanceof _t?function(t){return t.op.toString()+" {"+t.getFilters().map(yh).join(" ,")+"}"}(n):"Filter"}class Py extends Oe{constructor(e,t,r){super(e,t,r),this.key=J.fromName(r.referenceValue)}matches(e){const t=J.comparator(e.key,this.key);return this.matchesComparison(t)}}class jy extends Oe{constructor(e,t){super(e,"in",t),this.keys=_h("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}}class ky extends Oe{constructor(e,t){super(e,"not-in",t),this.keys=_h("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}}function _h(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map(r=>J.fromName(r.referenceValue))}class Ny extends Oe{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return ea(t)&&zr(t.arrayValue,this.value)}}class Dy extends Oe{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&zr(this.value.arrayValue,t)}}class Vy extends Oe{constructor(e,t){super(e,"not-in",t)}matches(e){if(zr(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&!zr(this.value.arrayValue,t)}}class Oy extends Oe{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!ea(t)||!t.arrayValue.values)&&t.arrayValue.values.some(r=>zr(this.value.arrayValue,r))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class My{constructor(e,t=null,r=[],s=[],i=null,l=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=l,this.endAt=c,this.ue=null}}function bc(n,e=null,t=[],r=[],s=null,i=null,l=null){return new My(n,e,t,r,s,i,l)}function ta(n){const e=re(n);if(e.ue===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(r=>Eo(r)).join(","),t+="|ob:",t+=e.orderBy.map(r=>function(i){return i.field.canonicalString()+i.dir}(r)).join(","),ui(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(r=>Yn(r)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(r=>Yn(r)).join(",")),e.ue=t}return e.ue}function na(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!Cy(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!gh(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Ec(n.startAt,e.startAt)&&Ec(n.endAt,e.endAt)}function bo(n){return J.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rr{constructor(e,t=null,r=[],s=[],i=null,l="F",c=null,h=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=l,this.startAt=c,this.endAt=h,this.ce=null,this.le=null,this.he=null,this.startAt,this.endAt}}function Fy(n,e,t,r,s,i,l,c){return new rr(n,e,t,r,s,i,l,c)}function hi(n){return new rr(n)}function xc(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function vh(n){return n.collectionGroup!==null}function Dr(n){const e=re(n);if(e.ce===null){e.ce=[];const t=new Set;for(const i of e.explicitOrderBy)e.ce.push(i),t.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(l){let c=new $e(Be.comparator);return l.filters.forEach(h=>{h.getFlattenedFilters().forEach(d=>{d.isInequality()&&(c=c.add(d.field))})}),c})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.ce.push(new Wr(i,r))}),t.has(Be.keyField().canonicalString())||e.ce.push(new Wr(Be.keyField(),r))}return e.ce}function Tt(n){const e=re(n);return e.le||(e.le=Ly(e,Dr(n))),e.le}function Ly(n,e){if(n.limitType==="F")return bc(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(s=>{const i=s.dir==="desc"?"asc":"desc";return new Wr(s.field,i)});const t=n.endAt?new Zs(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Zs(n.startAt.position,n.startAt.inclusive):null;return bc(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function xo(n,e){const t=n.filters.concat([e]);return new rr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function wo(n,e,t){return new rr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function di(n,e){return na(Tt(n),Tt(e))&&n.limitType===e.limitType}function Eh(n){return`${ta(Tt(n))}|lt:${n.limitType}`}function Mn(n){return`Query(target=${function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map(s=>yh(s)).join(", ")}]`),ui(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map(s=>function(l){return`${l.field.canonicalString()} (${l.dir})`}(s)).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map(s=>Yn(s)).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map(s=>Yn(s)).join(",")),`Target(${r})`}(Tt(n))}; limitType=${n.limitType})`}function fi(n,e){return e.isFoundDocument()&&function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):J.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)}(n,e)&&function(r,s){for(const i of Dr(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0}(n,e)&&function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0}(n,e)&&function(r,s){return!(r.startAt&&!function(l,c,h){const d=vc(l,c,h);return l.inclusive?d<=0:d<0}(r.startAt,Dr(r),s)||r.endAt&&!function(l,c,h){const d=vc(l,c,h);return l.inclusive?d>=0:d>0}(r.endAt,Dr(r),s))}(n,e)}function Uy(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function bh(n){return(e,t)=>{let r=!1;for(const s of Dr(n)){const i=By(s,e,t);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function By(n,e,t){const r=n.field.isKeyField()?J.comparator(e.key,t.key):function(i,l,c){const h=l.data.field(i),d=c.data.field(i);return h!==null&&d!==null?Jn(h,d):ee()}(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return ee()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sr{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[t]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){Pn(this.inner,(t,r)=>{for(const[s,i]of r)e(s,i)})}isEmpty(){return uh(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qy=new Ae(J.comparator);function Ft(){return qy}const xh=new Ae(J.comparator);function Pr(...n){let e=xh;for(const t of n)e=e.insert(t.key,t);return e}function wh(n){let e=xh;return n.forEach((t,r)=>e=e.insert(t,r.overlayedDocument)),e}function _n(){return Vr()}function Th(){return Vr()}function Vr(){return new sr(n=>n.toString(),(n,e)=>n.isEqual(e))}const zy=new Ae(J.comparator),Wy=new $e(J.comparator);function ce(...n){let e=Wy;for(const t of n)e=e.add(t);return e}const $y=new $e(pe);function Hy(){return $y}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ra(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Xs(e)?"-0":e}}function Ih(n){return{integerValue:""+n}}function Ah(n,e){return wy(e)?Ih(e):ra(n,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pi{constructor(){this._=void 0}}function Gy(n,e,t){return n instanceof $r?function(s,i){const l={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Xo(i)&&(i=Zo(i)),i&&(l.fields.__previous_value__=i),{mapValue:l}}(t,e):n instanceof Hr?Ch(n,e):n instanceof Gr?Rh(n,e):function(s,i){const l=Sh(s,i),c=wc(l)+wc(s.Pe);return vo(l)&&vo(s.Pe)?Ih(c):ra(s.serializer,c)}(n,e)}function Ky(n,e,t){return n instanceof Hr?Ch(n,e):n instanceof Gr?Rh(n,e):t}function Sh(n,e){return n instanceof Kr?function(r){return vo(r)||function(i){return!!i&&"doubleValue"in i}(r)}(e)?e:{integerValue:0}:null}class $r extends pi{}class Hr extends pi{constructor(e){super(),this.elements=e}}function Ch(n,e){const t=Ph(e);for(const r of n.elements)t.some(s=>At(s,r))||t.push(r);return{arrayValue:{values:t}}}class Gr extends pi{constructor(e){super(),this.elements=e}}function Rh(n,e){let t=Ph(e);for(const r of n.elements)t=t.filter(s=>!At(s,r));return{arrayValue:{values:t}}}class Kr extends pi{constructor(e,t){super(),this.serializer=e,this.Pe=t}}function wc(n){return je(n.integerValue||n.doubleValue)}function Ph(n){return ea(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jh{constructor(e,t){this.field=e,this.transform=t}}function Qy(n,e){return n.field.isEqual(e.field)&&function(r,s){return r instanceof Hr&&s instanceof Hr||r instanceof Gr&&s instanceof Gr?Kn(r.elements,s.elements,At):r instanceof Kr&&s instanceof Kr?At(r.Pe,s.Pe):r instanceof $r&&s instanceof $r}(n.transform,e.transform)}class Jy{constructor(e,t){this.version=e,this.transformResults=t}}class at{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new at}static exists(e){return new at(void 0,e)}static updateTime(e){return new at(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Ls(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class mi{}function kh(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new gi(n.key,at.none()):new rs(n.key,n.data,at.none());{const t=n.data,r=ht.empty();let s=new $e(Be.comparator);for(let i of e.fields)if(!s.has(i)){let l=t.field(i);l===null&&i.length>1&&(i=i.popLast(),l=t.field(i)),l===null?r.delete(i):r.set(i,l),s=s.add(i)}return new hn(n.key,r,new ft(s.toArray()),at.none())}}function Yy(n,e,t){n instanceof rs?function(s,i,l){const c=s.value.clone(),h=Ic(s.fieldTransforms,i,l.transformResults);c.setAll(h),i.convertToFoundDocument(l.version,c).setHasCommittedMutations()}(n,e,t):n instanceof hn?function(s,i,l){if(!Ls(s.precondition,i))return void i.convertToUnknownDocument(l.version);const c=Ic(s.fieldTransforms,i,l.transformResults),h=i.data;h.setAll(Nh(s)),h.setAll(c),i.convertToFoundDocument(l.version,h).setHasCommittedMutations()}(n,e,t):function(s,i,l){i.convertToNoDocument(l.version).setHasCommittedMutations()}(0,e,t)}function Or(n,e,t,r){return n instanceof rs?function(i,l,c,h){if(!Ls(i.precondition,l))return c;const d=i.value.clone(),p=Ac(i.fieldTransforms,h,l);return d.setAll(p),l.convertToFoundDocument(l.version,d).setHasLocalMutations(),null}(n,e,t,r):n instanceof hn?function(i,l,c,h){if(!Ls(i.precondition,l))return c;const d=Ac(i.fieldTransforms,h,l),p=l.data;return p.setAll(Nh(i)),p.setAll(d),l.convertToFoundDocument(l.version,p).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(E=>E.field))}(n,e,t,r):function(i,l,c){return Ls(i.precondition,l)?(l.convertToNoDocument(l.version).setHasLocalMutations(),null):c}(n,e,t)}function Xy(n,e){let t=null;for(const r of n.fieldTransforms){const s=e.data.field(r.field),i=Sh(r.transform,s||null);i!=null&&(t===null&&(t=ht.empty()),t.set(r.field,i))}return t||null}function Tc(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&Kn(r,s,(i,l)=>Qy(i,l))}(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class rs extends mi{constructor(e,t,r,s=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class hn extends mi{constructor(e,t,r,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function Nh(n){const e=new Map;return n.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){const r=n.data.field(t);e.set(t,r)}}),e}function Ic(n,e,t){const r=new Map;_e(n.length===t.length);for(let s=0;s<t.length;s++){const i=n[s],l=i.transform,c=e.data.field(i.field);r.set(i.field,Ky(l,c,t[s]))}return r}function Ac(n,e,t){const r=new Map;for(const s of n){const i=s.transform,l=t.data.field(s.field);r.set(s.field,Gy(i,l,e))}return r}class gi extends mi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class Zy extends mi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class e_{constructor(e,t,r,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,t){const r=t.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&Yy(i,e,r[s])}}applyToLocalView(e,t){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(t=Or(r,e,t,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(t=Or(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const r=Th();return this.mutations.forEach(s=>{const i=e.get(s.key),l=i.overlayedDocument;let c=this.applyToLocalView(l,i.mutatedFields);c=t.has(s.key)?null:c;const h=kh(l,c);h!==null&&r.set(s.key,h),l.isValidDocument()||l.convertToNoDocument(ne.min())}),r}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),ce())}isEqual(e){return this.batchId===e.batchId&&Kn(this.mutations,e.mutations,(t,r)=>Tc(t,r))&&Kn(this.baseMutations,e.baseMutations,(t,r)=>Tc(t,r))}}class sa{constructor(e,t,r,s){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=s}static from(e,t,r){_e(e.mutations.length===r.length);let s=function(){return zy}();const i=e.mutations;for(let l=0;l<i.length;l++)s=s.insert(i[l].key,r[l].version);return new sa(e,t,r,s)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class t_{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class n_{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var De,de;function r_(n){switch(n){default:return ee();case V.CANCELLED:case V.UNKNOWN:case V.DEADLINE_EXCEEDED:case V.RESOURCE_EXHAUSTED:case V.INTERNAL:case V.UNAVAILABLE:case V.UNAUTHENTICATED:return!1;case V.INVALID_ARGUMENT:case V.NOT_FOUND:case V.ALREADY_EXISTS:case V.PERMISSION_DENIED:case V.FAILED_PRECONDITION:case V.ABORTED:case V.OUT_OF_RANGE:case V.UNIMPLEMENTED:case V.DATA_LOSS:return!0}}function Dh(n){if(n===void 0)return Mt("GRPC error has no .code"),V.UNKNOWN;switch(n){case De.OK:return V.OK;case De.CANCELLED:return V.CANCELLED;case De.UNKNOWN:return V.UNKNOWN;case De.DEADLINE_EXCEEDED:return V.DEADLINE_EXCEEDED;case De.RESOURCE_EXHAUSTED:return V.RESOURCE_EXHAUSTED;case De.INTERNAL:return V.INTERNAL;case De.UNAVAILABLE:return V.UNAVAILABLE;case De.UNAUTHENTICATED:return V.UNAUTHENTICATED;case De.INVALID_ARGUMENT:return V.INVALID_ARGUMENT;case De.NOT_FOUND:return V.NOT_FOUND;case De.ALREADY_EXISTS:return V.ALREADY_EXISTS;case De.PERMISSION_DENIED:return V.PERMISSION_DENIED;case De.FAILED_PRECONDITION:return V.FAILED_PRECONDITION;case De.ABORTED:return V.ABORTED;case De.OUT_OF_RANGE:return V.OUT_OF_RANGE;case De.UNIMPLEMENTED:return V.UNIMPLEMENTED;case De.DATA_LOSS:return V.DATA_LOSS;default:return ee()}}(de=De||(De={}))[de.OK=0]="OK",de[de.CANCELLED=1]="CANCELLED",de[de.UNKNOWN=2]="UNKNOWN",de[de.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",de[de.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",de[de.NOT_FOUND=5]="NOT_FOUND",de[de.ALREADY_EXISTS=6]="ALREADY_EXISTS",de[de.PERMISSION_DENIED=7]="PERMISSION_DENIED",de[de.UNAUTHENTICATED=16]="UNAUTHENTICATED",de[de.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",de[de.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",de[de.ABORTED=10]="ABORTED",de[de.OUT_OF_RANGE=11]="OUT_OF_RANGE",de[de.UNIMPLEMENTED=12]="UNIMPLEMENTED",de[de.INTERNAL=13]="INTERNAL",de[de.UNAVAILABLE=14]="UNAVAILABLE",de[de.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function s_(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const i_=new vn([4294967295,4294967295],0);function Sc(n){const e=s_().encode(n),t=new nh;return t.update(e),new Uint8Array(t.digest())}function Cc(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new vn([t,r],0),new vn([s,i],0)]}class ia{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new jr(`Invalid padding: ${t}`);if(r<0)throw new jr(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new jr(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new jr(`Invalid padding when bitmap length is 0: ${t}`);this.Ie=8*e.length-t,this.Te=vn.fromNumber(this.Ie)}Ee(e,t,r){let s=e.add(t.multiply(vn.fromNumber(r)));return s.compare(i_)===1&&(s=new vn([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Te).toNumber()}de(e){return(this.bitmap[Math.floor(e/8)]&1<<e%8)!=0}mightContain(e){if(this.Ie===0)return!1;const t=Sc(e),[r,s]=Cc(t);for(let i=0;i<this.hashCount;i++){const l=this.Ee(r,s,i);if(!this.de(l))return!1}return!0}static create(e,t,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),l=new ia(i,s,t);return r.forEach(c=>l.insert(c)),l}insert(e){if(this.Ie===0)return;const t=Sc(e),[r,s]=Cc(t);for(let i=0;i<this.hashCount;i++){const l=this.Ee(r,s,i);this.Ae(l)}}Ae(e){const t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}}class jr extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yi{constructor(e,t,r,s,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,r){const s=new Map;return s.set(e,ss.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new yi(ne.min(),s,new Ae(pe),Ft(),ce())}}class ss{constructor(e,t,r,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new ss(r,t,ce(),ce(),ce())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Us{constructor(e,t,r,s){this.Re=e,this.removedTargetIds=t,this.key=r,this.Ve=s}}class Vh{constructor(e,t){this.targetId=e,this.me=t}}class Oh{constructor(e,t,r=qe.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=s}}class Rc{constructor(){this.fe=0,this.ge=jc(),this.pe=qe.EMPTY_BYTE_STRING,this.ye=!1,this.we=!0}get current(){return this.ye}get resumeToken(){return this.pe}get Se(){return this.fe!==0}get be(){return this.we}De(e){e.approximateByteSize()>0&&(this.we=!0,this.pe=e)}ve(){let e=ce(),t=ce(),r=ce();return this.ge.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:r=r.add(s);break;default:ee()}}),new ss(this.pe,this.ye,e,t,r)}Ce(){this.we=!1,this.ge=jc()}Fe(e,t){this.we=!0,this.ge=this.ge.insert(e,t)}Me(e){this.we=!0,this.ge=this.ge.remove(e)}xe(){this.fe+=1}Oe(){this.fe-=1,_e(this.fe>=0)}Ne(){this.we=!0,this.ye=!0}}class o_{constructor(e){this.Le=e,this.Be=new Map,this.ke=Ft(),this.qe=Pc(),this.Qe=new Ae(pe)}Ke(e){for(const t of e.Re)e.Ve&&e.Ve.isFoundDocument()?this.$e(t,e.Ve):this.Ue(t,e.key,e.Ve);for(const t of e.removedTargetIds)this.Ue(t,e.key,e.Ve)}We(e){this.forEachTarget(e,t=>{const r=this.Ge(t);switch(e.state){case 0:this.ze(t)&&r.De(e.resumeToken);break;case 1:r.Oe(),r.Se||r.Ce(),r.De(e.resumeToken);break;case 2:r.Oe(),r.Se||this.removeTarget(t);break;case 3:this.ze(t)&&(r.Ne(),r.De(e.resumeToken));break;case 4:this.ze(t)&&(this.je(t),r.De(e.resumeToken));break;default:ee()}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Be.forEach((r,s)=>{this.ze(s)&&t(s)})}He(e){const t=e.targetId,r=e.me.count,s=this.Je(t);if(s){const i=s.target;if(bo(i))if(r===0){const l=new J(i.path);this.Ue(t,l,Ze.newNoDocument(l,ne.min()))}else _e(r===1);else{const l=this.Ye(t);if(l!==r){const c=this.Ze(e),h=c?this.Xe(c,e,l):1;if(h!==0){this.je(t);const d=h===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Qe=this.Qe.insert(t,d)}}}}}Ze(e){const t=e.me.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=t;let l,c;try{l=In(r).toUint8Array()}catch(h){if(h instanceof hh)return Tn("Decoding the base64 bloom filter in existence filter failed ("+h.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw h}try{c=new ia(l,s,i)}catch(h){return Tn(h instanceof jr?"BloomFilter error: ":"Applying bloom filter failed: ",h),null}return c.Ie===0?null:c}Xe(e,t,r){return t.me.count===r-this.nt(e,t.targetId)?0:2}nt(e,t){const r=this.Le.getRemoteKeysForTarget(t);let s=0;return r.forEach(i=>{const l=this.Le.tt(),c=`projects/${l.projectId}/databases/${l.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.Ue(t,i,null),s++)}),s}rt(e){const t=new Map;this.Be.forEach((i,l)=>{const c=this.Je(l);if(c){if(i.current&&bo(c.target)){const h=new J(c.target.path);this.ke.get(h)!==null||this.it(l,h)||this.Ue(l,h,Ze.newNoDocument(h,e))}i.be&&(t.set(l,i.ve()),i.Ce())}});let r=ce();this.qe.forEach((i,l)=>{let c=!0;l.forEachWhile(h=>{const d=this.Je(h);return!d||d.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(r=r.add(i))}),this.ke.forEach((i,l)=>l.setReadTime(e));const s=new yi(e,t,this.Qe,this.ke,r);return this.ke=Ft(),this.qe=Pc(),this.Qe=new Ae(pe),s}$e(e,t){if(!this.ze(e))return;const r=this.it(e,t.key)?2:0;this.Ge(e).Fe(t.key,r),this.ke=this.ke.insert(t.key,t),this.qe=this.qe.insert(t.key,this.st(t.key).add(e))}Ue(e,t,r){if(!this.ze(e))return;const s=this.Ge(e);this.it(e,t)?s.Fe(t,1):s.Me(t),this.qe=this.qe.insert(t,this.st(t).delete(e)),r&&(this.ke=this.ke.insert(t,r))}removeTarget(e){this.Be.delete(e)}Ye(e){const t=this.Ge(e).ve();return this.Le.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}xe(e){this.Ge(e).xe()}Ge(e){let t=this.Be.get(e);return t||(t=new Rc,this.Be.set(e,t)),t}st(e){let t=this.qe.get(e);return t||(t=new $e(pe),this.qe=this.qe.insert(e,t)),t}ze(e){const t=this.Je(e)!==null;return t||K("WatchChangeAggregator","Detected inactive target",e),t}Je(e){const t=this.Be.get(e);return t&&t.Se?null:this.Le.ot(e)}je(e){this.Be.set(e,new Rc),this.Le.getRemoteKeysForTarget(e).forEach(t=>{this.Ue(e,t,null)})}it(e,t){return this.Le.getRemoteKeysForTarget(e).has(t)}}function Pc(){return new Ae(J.comparator)}function jc(){return new Ae(J.comparator)}const a_={asc:"ASCENDING",desc:"DESCENDING"},l_={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},c_={and:"AND",or:"OR"};class u_{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function To(n,e){return n.useProto3Json||ui(e)?e:{value:e}}function ei(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Mh(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function h_(n,e){return ei(n,e.toTimestamp())}function It(n){return _e(!!n),ne.fromTimestamp(function(t){const r=ln(t);return new ke(r.seconds,r.nanos)}(n))}function oa(n,e){return Io(n,e).canonicalString()}function Io(n,e){const t=function(s){return new we(["projects",s.projectId,"databases",s.database])}(n).child("documents");return e===void 0?t:t.child(e)}function Fh(n){const e=we.fromString(n);return _e(zh(e)),e}function Ao(n,e){return oa(n.databaseId,e.path)}function eo(n,e){const t=Fh(e);if(t.get(1)!==n.databaseId.projectId)throw new G(V.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new G(V.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new J(Uh(t))}function Lh(n,e){return oa(n.databaseId,e)}function d_(n){const e=Fh(n);return e.length===4?we.emptyPath():Uh(e)}function So(n){return new we(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Uh(n){return _e(n.length>4&&n.get(4)==="documents"),n.popFirst(5)}function kc(n,e,t){return{name:Ao(n,e),fields:t.value.mapValue.fields}}function f_(n,e){let t;if("targetChange"in e){e.targetChange;const r=function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:ee()}(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=function(d,p){return d.useProto3Json?(_e(p===void 0||typeof p=="string"),qe.fromBase64String(p||"")):(_e(p===void 0||p instanceof Buffer||p instanceof Uint8Array),qe.fromUint8Array(p||new Uint8Array))}(n,e.targetChange.resumeToken),l=e.targetChange.cause,c=l&&function(d){const p=d.code===void 0?V.UNKNOWN:Dh(d.code);return new G(p,d.message||"")}(l);t=new Oh(r,s,i,c||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=eo(n,r.document.name),i=It(r.document.updateTime),l=r.document.createTime?It(r.document.createTime):ne.min(),c=new ht({mapValue:{fields:r.document.fields}}),h=Ze.newFoundDocument(s,i,l,c),d=r.targetIds||[],p=r.removedTargetIds||[];t=new Us(d,p,h.key,h)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=eo(n,r.document),i=r.readTime?It(r.readTime):ne.min(),l=Ze.newNoDocument(s,i),c=r.removedTargetIds||[];t=new Us([],c,l.key,l)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=eo(n,r.document),i=r.removedTargetIds||[];t=new Us([],i,s,null)}else{if(!("filter"in e))return ee();{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,l=new n_(s,i),c=r.targetId;t=new Vh(c,l)}}return t}function p_(n,e){let t;if(e instanceof rs)t={update:kc(n,e.key,e.value)};else if(e instanceof gi)t={delete:Ao(n,e.key)};else if(e instanceof hn)t={update:kc(n,e.key,e.data),updateMask:w_(e.fieldMask)};else{if(!(e instanceof Zy))return ee();t={verify:Ao(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(r=>function(i,l){const c=l.transform;if(c instanceof $r)return{fieldPath:l.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof Hr)return{fieldPath:l.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof Gr)return{fieldPath:l.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof Kr)return{fieldPath:l.field.canonicalString(),increment:c.Pe};throw ee()}(0,r))),e.precondition.isNone||(t.currentDocument=function(s,i){return i.updateTime!==void 0?{updateTime:h_(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:ee()}(n,e.precondition)),t}function m_(n,e){return n&&n.length>0?(_e(e!==void 0),n.map(t=>function(s,i){let l=s.updateTime?It(s.updateTime):It(i);return l.isEqual(ne.min())&&(l=It(i)),new Jy(l,s.transformResults||[])}(t,e))):[]}function g_(n,e){return{documents:[Lh(n,e.path)]}}function y_(n,e){const t={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=Lh(n,s);const i=function(d){if(d.length!==0)return qh(_t.create(d,"and"))}(e.filters);i&&(t.structuredQuery.where=i);const l=function(d){if(d.length!==0)return d.map(p=>function(T){return{field:Fn(T.field),direction:E_(T.dir)}}(p))}(e.orderBy);l&&(t.structuredQuery.orderBy=l);const c=To(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=function(d){return{before:d.inclusive,values:d.position}}(e.startAt)),e.endAt&&(t.structuredQuery.endAt=function(d){return{before:!d.inclusive,values:d.position}}(e.endAt)),{_t:t,parent:s}}function __(n){let e=d_(n.parent);const t=n.structuredQuery,r=t.from?t.from.length:0;let s=null;if(r>0){_e(r===1);const p=t.from[0];p.allDescendants?s=p.collectionId:e=e.child(p.collectionId)}let i=[];t.where&&(i=function(E){const T=Bh(E);return T instanceof _t&&mh(T)?T.getFilters():[T]}(t.where));let l=[];t.orderBy&&(l=function(E){return E.map(T=>function(C){return new Wr(Ln(C.field),function(S){switch(S){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(C.direction))}(T))}(t.orderBy));let c=null;t.limit&&(c=function(E){let T;return T=typeof E=="object"?E.value:E,ui(T)?null:T}(t.limit));let h=null;t.startAt&&(h=function(E){const T=!!E.before,w=E.values||[];return new Zs(w,T)}(t.startAt));let d=null;return t.endAt&&(d=function(E){const T=!E.before,w=E.values||[];return new Zs(w,T)}(t.endAt)),Fy(e,s,l,i,c,"F",h,d)}function v_(n,e){const t=function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ee()}}(e.purpose);return t==null?null:{"goog-listen-tags":t}}function Bh(n){return n.unaryFilter!==void 0?function(t){switch(t.unaryFilter.op){case"IS_NAN":const r=Ln(t.unaryFilter.field);return Oe.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=Ln(t.unaryFilter.field);return Oe.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=Ln(t.unaryFilter.field);return Oe.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const l=Ln(t.unaryFilter.field);return Oe.create(l,"!=",{nullValue:"NULL_VALUE"});default:return ee()}}(n):n.fieldFilter!==void 0?function(t){return Oe.create(Ln(t.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return ee()}}(t.fieldFilter.op),t.fieldFilter.value)}(n):n.compositeFilter!==void 0?function(t){return _t.create(t.compositeFilter.filters.map(r=>Bh(r)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return ee()}}(t.compositeFilter.op))}(n):ee()}function E_(n){return a_[n]}function b_(n){return l_[n]}function x_(n){return c_[n]}function Fn(n){return{fieldPath:n.canonicalString()}}function Ln(n){return Be.fromServerFormat(n.fieldPath)}function qh(n){return n instanceof Oe?function(t){if(t.op==="=="){if(_c(t.value))return{unaryFilter:{field:Fn(t.field),op:"IS_NAN"}};if(yc(t.value))return{unaryFilter:{field:Fn(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(_c(t.value))return{unaryFilter:{field:Fn(t.field),op:"IS_NOT_NAN"}};if(yc(t.value))return{unaryFilter:{field:Fn(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Fn(t.field),op:b_(t.op),value:t.value}}}(n):n instanceof _t?function(t){const r=t.getFilters().map(s=>qh(s));return r.length===1?r[0]:{compositeFilter:{op:x_(t.op),filters:r}}}(n):ee()}function w_(n){const e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function zh(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nn{constructor(e,t,r,s,i=ne.min(),l=ne.min(),c=qe.EMPTY_BYTE_STRING,h=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=l,this.resumeToken=c,this.expectedCount=h}withSequenceNumber(e){return new nn(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new nn(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new nn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new nn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class T_{constructor(e){this.ct=e}}function I_(n){const e=__({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?wo(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class A_{constructor(){this.un=new S_}addToCollectionParentIndex(e,t){return this.un.add(t),M.resolve()}getCollectionParents(e,t){return M.resolve(this.un.getEntries(t))}addFieldIndex(e,t){return M.resolve()}deleteFieldIndex(e,t){return M.resolve()}deleteAllFieldIndexes(e){return M.resolve()}createTargetIndexes(e,t){return M.resolve()}getDocumentsMatchingTarget(e,t){return M.resolve(null)}getIndexType(e,t){return M.resolve(0)}getFieldIndexes(e,t){return M.resolve([])}getNextCollectionGroupToUpdate(e){return M.resolve(null)}getMinOffset(e,t){return M.resolve(an.min())}getMinOffsetFromCollectionGroup(e,t){return M.resolve(an.min())}updateCollectionGroup(e,t,r){return M.resolve()}updateIndexEntries(e,t){return M.resolve()}}class S_{constructor(){this.index={}}add(e){const t=e.lastSegment(),r=e.popLast(),s=this.index[t]||new $e(we.comparator),i=!s.has(r);return this.index[t]=s.add(r),i}has(e){const t=e.lastSegment(),r=e.popLast(),s=this.index[t];return s&&s.has(r)}getEntries(e){return(this.index[e]||new $e(we.comparator)).toArray()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xn{constructor(e){this.Ln=e}next(){return this.Ln+=2,this.Ln}static Bn(){return new Xn(0)}static kn(){return new Xn(-1)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class C_{constructor(){this.changes=new sr(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Ze.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const r=this.changes.get(t);return r!==void 0?M.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class R_{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class P_{constructor(e,t,r,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(r=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(r!==null&&Or(r.mutation,s,ft.empty(),ke.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.getLocalViewOfDocuments(e,r,ce()).next(()=>r))}getLocalViewOfDocuments(e,t,r=ce()){const s=_n();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,r).next(i=>{let l=Pr();return i.forEach((c,h)=>{l=l.insert(c,h.overlayedDocument)}),l}))}getOverlayedDocuments(e,t){const r=_n();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,ce()))}populateOverlays(e,t,r){const s=[];return r.forEach(i=>{t.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((l,c)=>{t.set(l,c)})})}computeViews(e,t,r,s){let i=Ft();const l=Vr(),c=function(){return Vr()}();return t.forEach((h,d)=>{const p=r.get(d.key);s.has(d.key)&&(p===void 0||p.mutation instanceof hn)?i=i.insert(d.key,d):p!==void 0?(l.set(d.key,p.mutation.getFieldMask()),Or(p.mutation,d,p.mutation.getFieldMask(),ke.now())):l.set(d.key,ft.empty())}),this.recalculateAndSaveOverlays(e,i).next(h=>(h.forEach((d,p)=>l.set(d,p)),t.forEach((d,p)=>{var E;return c.set(d,new R_(p,(E=l.get(d))!==null&&E!==void 0?E:null))}),c))}recalculateAndSaveOverlays(e,t){const r=Vr();let s=new Ae((l,c)=>l-c),i=ce();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(l=>{for(const c of l)c.keys().forEach(h=>{const d=t.get(h);if(d===null)return;let p=r.get(h)||ft.empty();p=c.applyToLocalView(d,p),r.set(h,p);const E=(s.get(c.batchId)||ce()).add(h);s=s.insert(c.batchId,E)})}).next(()=>{const l=[],c=s.getReverseIterator();for(;c.hasNext();){const h=c.getNext(),d=h.key,p=h.value,E=Th();p.forEach(T=>{if(!i.has(T)){const w=kh(t.get(T),r.get(T));w!==null&&E.set(T,w),i=i.add(T)}}),l.push(this.documentOverlayCache.saveOverlays(e,d,E))}return M.waitFor(l)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,t,r,s){return function(l){return J.isDocumentKey(l.path)&&l.collectionGroup===null&&l.filters.length===0}(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):vh(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,s):this.getDocumentsMatchingCollectionQuery(e,t,r,s)}getNextDocuments(e,t,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,s).next(i=>{const l=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,s-i.size):M.resolve(_n());let c=-1,h=i;return l.next(d=>M.forEach(d,(p,E)=>(c<E.largestBatchId&&(c=E.largestBatchId),i.get(p)?M.resolve():this.remoteDocumentCache.getEntry(e,p).next(T=>{h=h.insert(p,T)}))).next(()=>this.populateOverlays(e,d,i)).next(()=>this.computeViews(e,h,d,ce())).next(p=>({batchId:c,changes:wh(p)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new J(t)).next(r=>{let s=Pr();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,r,s){const i=t.collectionGroup;let l=Pr();return this.indexManager.getCollectionParents(e,i).next(c=>M.forEach(c,h=>{const d=function(E,T){return new rr(T,null,E.explicitOrderBy.slice(),E.filters.slice(),E.limit,E.limitType,E.startAt,E.endAt)}(t,h.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,r,s).next(p=>{p.forEach((E,T)=>{l=l.insert(E,T)})})}).next(()=>l))}getDocumentsMatchingCollectionQuery(e,t,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next(l=>(i=l,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,i,s))).next(l=>{i.forEach((h,d)=>{const p=d.getKey();l.get(p)===null&&(l=l.insert(p,Ze.newInvalidDocument(p)))});let c=Pr();return l.forEach((h,d)=>{const p=i.get(h);p!==void 0&&Or(p.mutation,d,ft.empty(),ke.now()),fi(t,d)&&(c=c.insert(h,d))}),c})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class j_{constructor(e){this.serializer=e,this.hr=new Map,this.Pr=new Map}getBundleMetadata(e,t){return M.resolve(this.hr.get(t))}saveBundleMetadata(e,t){return this.hr.set(t.id,function(s){return{id:s.id,version:s.version,createTime:It(s.createTime)}}(t)),M.resolve()}getNamedQuery(e,t){return M.resolve(this.Pr.get(t))}saveNamedQuery(e,t){return this.Pr.set(t.name,function(s){return{name:s.name,query:I_(s.bundledQuery),readTime:It(s.readTime)}}(t)),M.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class k_{constructor(){this.overlays=new Ae(J.comparator),this.Ir=new Map}getOverlay(e,t){return M.resolve(this.overlays.get(t))}getOverlays(e,t){const r=_n();return M.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,t,r){return r.forEach((s,i)=>{this.ht(e,t,i)}),M.resolve()}removeOverlaysForBatchId(e,t,r){const s=this.Ir.get(r);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.Ir.delete(r)),M.resolve()}getOverlaysForCollection(e,t,r){const s=_n(),i=t.length+1,l=new J(t.child("")),c=this.overlays.getIteratorFrom(l);for(;c.hasNext();){const h=c.getNext().value,d=h.getKey();if(!t.isPrefixOf(d.path))break;d.path.length===i&&h.largestBatchId>r&&s.set(h.getKey(),h)}return M.resolve(s)}getOverlaysForCollectionGroup(e,t,r,s){let i=new Ae((d,p)=>d-p);const l=this.overlays.getIterator();for(;l.hasNext();){const d=l.getNext().value;if(d.getKey().getCollectionGroup()===t&&d.largestBatchId>r){let p=i.get(d.largestBatchId);p===null&&(p=_n(),i=i.insert(d.largestBatchId,p)),p.set(d.getKey(),d)}}const c=_n(),h=i.getIterator();for(;h.hasNext()&&(h.getNext().value.forEach((d,p)=>c.set(d,p)),!(c.size()>=s)););return M.resolve(c)}ht(e,t,r){const s=this.overlays.get(r.key);if(s!==null){const l=this.Ir.get(s.largestBatchId).delete(r.key);this.Ir.set(s.largestBatchId,l)}this.overlays=this.overlays.insert(r.key,new t_(t,r));let i=this.Ir.get(t);i===void 0&&(i=ce(),this.Ir.set(t,i)),this.Ir.set(t,i.add(r.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class N_{constructor(){this.sessionToken=qe.EMPTY_BYTE_STRING}getSessionToken(e){return M.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,M.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aa{constructor(){this.Tr=new $e(Ue.Er),this.dr=new $e(Ue.Ar)}isEmpty(){return this.Tr.isEmpty()}addReference(e,t){const r=new Ue(e,t);this.Tr=this.Tr.add(r),this.dr=this.dr.add(r)}Rr(e,t){e.forEach(r=>this.addReference(r,t))}removeReference(e,t){this.Vr(new Ue(e,t))}mr(e,t){e.forEach(r=>this.removeReference(r,t))}gr(e){const t=new J(new we([])),r=new Ue(t,e),s=new Ue(t,e+1),i=[];return this.dr.forEachInRange([r,s],l=>{this.Vr(l),i.push(l.key)}),i}pr(){this.Tr.forEach(e=>this.Vr(e))}Vr(e){this.Tr=this.Tr.delete(e),this.dr=this.dr.delete(e)}yr(e){const t=new J(new we([])),r=new Ue(t,e),s=new Ue(t,e+1);let i=ce();return this.dr.forEachInRange([r,s],l=>{i=i.add(l.key)}),i}containsKey(e){const t=new Ue(e,0),r=this.Tr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}}class Ue{constructor(e,t){this.key=e,this.wr=t}static Er(e,t){return J.comparator(e.key,t.key)||pe(e.wr,t.wr)}static Ar(e,t){return pe(e.wr,t.wr)||J.comparator(e.key,t.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class D_{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.Sr=1,this.br=new $e(Ue.Er)}checkEmpty(e){return M.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,s){const i=this.Sr;this.Sr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const l=new e_(i,t,r,s);this.mutationQueue.push(l);for(const c of s)this.br=this.br.add(new Ue(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return M.resolve(l)}lookupMutationBatch(e,t){return M.resolve(this.Dr(t))}getNextMutationBatchAfterBatchId(e,t){const r=t+1,s=this.vr(r),i=s<0?0:s;return M.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return M.resolve(this.mutationQueue.length===0?-1:this.Sr-1)}getAllMutationBatches(e){return M.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const r=new Ue(t,0),s=new Ue(t,Number.POSITIVE_INFINITY),i=[];return this.br.forEachInRange([r,s],l=>{const c=this.Dr(l.wr);i.push(c)}),M.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new $e(pe);return t.forEach(s=>{const i=new Ue(s,0),l=new Ue(s,Number.POSITIVE_INFINITY);this.br.forEachInRange([i,l],c=>{r=r.add(c.wr)})}),M.resolve(this.Cr(r))}getAllMutationBatchesAffectingQuery(e,t){const r=t.path,s=r.length+1;let i=r;J.isDocumentKey(i)||(i=i.child(""));const l=new Ue(new J(i),0);let c=new $e(pe);return this.br.forEachWhile(h=>{const d=h.key.path;return!!r.isPrefixOf(d)&&(d.length===s&&(c=c.add(h.wr)),!0)},l),M.resolve(this.Cr(c))}Cr(e){const t=[];return e.forEach(r=>{const s=this.Dr(r);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){_e(this.Fr(t.batchId,"removed")===0),this.mutationQueue.shift();let r=this.br;return M.forEach(t.mutations,s=>{const i=new Ue(s.key,t.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.br=r})}On(e){}containsKey(e,t){const r=new Ue(t,0),s=this.br.firstAfterOrEqual(r);return M.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,M.resolve()}Fr(e,t){return this.vr(e)}vr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Dr(e){const t=this.vr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class V_{constructor(e){this.Mr=e,this.docs=function(){return new Ae(J.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const r=t.key,s=this.docs.get(r),i=s?s.size:0,l=this.Mr(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:l}),this.size+=l-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const r=this.docs.get(t);return M.resolve(r?r.document.mutableCopy():Ze.newInvalidDocument(t))}getEntries(e,t){let r=Ft();return t.forEach(s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():Ze.newInvalidDocument(s))}),M.resolve(r)}getDocumentsMatchingQuery(e,t,r,s){let i=Ft();const l=t.path,c=new J(l.child("")),h=this.docs.getIteratorFrom(c);for(;h.hasNext();){const{key:d,value:{document:p}}=h.getNext();if(!l.isPrefixOf(d.path))break;d.path.length>l.length+1||vy(_y(p),r)<=0||(s.has(p.key)||fi(t,p))&&(i=i.insert(p.key,p.mutableCopy()))}return M.resolve(i)}getAllFromCollectionGroup(e,t,r,s){ee()}Or(e,t){return M.forEach(this.docs,r=>t(r))}newChangeBuffer(e){return new O_(this)}getSize(e){return M.resolve(this.size)}}class O_ extends C_{constructor(e){super(),this.cr=e}applyChanges(e){const t=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?t.push(this.cr.addEntry(e,s)):this.cr.removeEntry(r)}),M.waitFor(t)}getFromCache(e,t){return this.cr.getEntry(e,t)}getAllFromCache(e,t){return this.cr.getEntries(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class M_{constructor(e){this.persistence=e,this.Nr=new sr(t=>ta(t),na),this.lastRemoteSnapshotVersion=ne.min(),this.highestTargetId=0,this.Lr=0,this.Br=new aa,this.targetCount=0,this.kr=Xn.Bn()}forEachTarget(e,t){return this.Nr.forEach((r,s)=>t(s)),M.resolve()}getLastRemoteSnapshotVersion(e){return M.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return M.resolve(this.Lr)}allocateTargetId(e){return this.highestTargetId=this.kr.next(),M.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.Lr&&(this.Lr=t),M.resolve()}Kn(e){this.Nr.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this.kr=new Xn(t),this.highestTargetId=t),e.sequenceNumber>this.Lr&&(this.Lr=e.sequenceNumber)}addTargetData(e,t){return this.Kn(t),this.targetCount+=1,M.resolve()}updateTargetData(e,t){return this.Kn(t),M.resolve()}removeTargetData(e,t){return this.Nr.delete(t.target),this.Br.gr(t.targetId),this.targetCount-=1,M.resolve()}removeTargets(e,t,r){let s=0;const i=[];return this.Nr.forEach((l,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.Nr.delete(l),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)}),M.waitFor(i).next(()=>s)}getTargetCount(e){return M.resolve(this.targetCount)}getTargetData(e,t){const r=this.Nr.get(t)||null;return M.resolve(r)}addMatchingKeys(e,t,r){return this.Br.Rr(t,r),M.resolve()}removeMatchingKeys(e,t,r){this.Br.mr(t,r);const s=this.persistence.referenceDelegate,i=[];return s&&t.forEach(l=>{i.push(s.markPotentiallyOrphaned(e,l))}),M.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.Br.gr(t),M.resolve()}getMatchingKeysForTargetId(e,t){const r=this.Br.yr(t);return M.resolve(r)}containsKey(e,t){return M.resolve(this.Br.containsKey(t))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class F_{constructor(e,t){this.qr={},this.overlays={},this.Qr=new Yo(0),this.Kr=!1,this.Kr=!0,this.$r=new N_,this.referenceDelegate=e(this),this.Ur=new M_(this),this.indexManager=new A_,this.remoteDocumentCache=function(s){return new V_(s)}(r=>this.referenceDelegate.Wr(r)),this.serializer=new T_(t),this.Gr=new j_(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Kr=!1,Promise.resolve()}get started(){return this.Kr}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new k_,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.qr[e.toKey()];return r||(r=new D_(t,this.referenceDelegate),this.qr[e.toKey()]=r),r}getGlobalsCache(){return this.$r}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Gr}runTransaction(e,t,r){K("MemoryPersistence","Starting transaction:",e);const s=new L_(this.Qr.next());return this.referenceDelegate.zr(),r(s).next(i=>this.referenceDelegate.jr(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}Hr(e,t){return M.or(Object.values(this.qr).map(r=>()=>r.containsKey(e,t)))}}class L_ extends by{constructor(e){super(),this.currentSequenceNumber=e}}class la{constructor(e){this.persistence=e,this.Jr=new aa,this.Yr=null}static Zr(e){return new la(e)}get Xr(){if(this.Yr)return this.Yr;throw ee()}addReference(e,t,r){return this.Jr.addReference(r,t),this.Xr.delete(r.toString()),M.resolve()}removeReference(e,t,r){return this.Jr.removeReference(r,t),this.Xr.add(r.toString()),M.resolve()}markPotentiallyOrphaned(e,t){return this.Xr.add(t.toString()),M.resolve()}removeTarget(e,t){this.Jr.gr(t.targetId).forEach(s=>this.Xr.add(s.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(i=>this.Xr.add(i.toString()))}).next(()=>r.removeTargetData(e,t))}zr(){this.Yr=new Set}jr(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return M.forEach(this.Xr,r=>{const s=J.fromPath(r);return this.ei(e,s).next(i=>{i||t.removeEntry(s,ne.min())})}).next(()=>(this.Yr=null,t.apply(e)))}updateLimboDocument(e,t){return this.ei(e,t).next(r=>{r?this.Xr.delete(t.toString()):this.Xr.add(t.toString())})}Wr(e){return 0}ei(e,t){return M.or([()=>M.resolve(this.Jr.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Hr(e,t)])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ca{constructor(e,t,r,s){this.targetId=e,this.fromCache=t,this.$i=r,this.Ui=s}static Wi(e,t){let r=ce(),s=ce();for(const i of t.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new ca(e,t.fromCache,r,s)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class U_{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class B_{constructor(){this.Gi=!1,this.zi=!1,this.ji=100,this.Hi=function(){return Cf()?8:xy(tt())>0?6:4}()}initialize(e,t){this.Ji=e,this.indexManager=t,this.Gi=!0}getDocumentsMatchingQuery(e,t,r,s){const i={result:null};return this.Yi(e,t).next(l=>{i.result=l}).next(()=>{if(!i.result)return this.Zi(e,t,s,r).next(l=>{i.result=l})}).next(()=>{if(i.result)return;const l=new U_;return this.Xi(e,t,l).next(c=>{if(i.result=c,this.zi)return this.es(e,t,l,c.size)})}).next(()=>i.result)}es(e,t,r,s){return r.documentReadCount<this.ji?(Tr()<=ue.DEBUG&&K("QueryEngine","SDK will not create cache indexes for query:",Mn(t),"since it only creates cache indexes for collection contains","more than or equal to",this.ji,"documents"),M.resolve()):(Tr()<=ue.DEBUG&&K("QueryEngine","Query:",Mn(t),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.Hi*s?(Tr()<=ue.DEBUG&&K("QueryEngine","The SDK decides to create cache indexes for query:",Mn(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Tt(t))):M.resolve())}Yi(e,t){if(xc(t))return M.resolve(null);let r=Tt(t);return this.indexManager.getIndexType(e,r).next(s=>s===0?null:(t.limit!==null&&s===1&&(t=wo(t,null,"F"),r=Tt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next(i=>{const l=ce(...i);return this.Ji.getDocuments(e,l).next(c=>this.indexManager.getMinOffset(e,r).next(h=>{const d=this.ts(t,c);return this.ns(t,d,l,h.readTime)?this.Yi(e,wo(t,null,"F")):this.rs(e,d,t,h)}))})))}Zi(e,t,r,s){return xc(t)||s.isEqual(ne.min())?M.resolve(null):this.Ji.getDocuments(e,r).next(i=>{const l=this.ts(t,i);return this.ns(t,l,r,s)?M.resolve(null):(Tr()<=ue.DEBUG&&K("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),Mn(t)),this.rs(e,l,t,yy(s,-1)).next(c=>c))})}ts(e,t){let r=new $e(bh(e));return t.forEach((s,i)=>{fi(e,i)&&(r=r.add(i))}),r}ns(e,t,r,s){if(e.limit===null)return!1;if(r.size!==t.size)return!0;const i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Xi(e,t,r){return Tr()<=ue.DEBUG&&K("QueryEngine","Using full collection scan to execute query:",Mn(t)),this.Ji.getDocumentsMatchingQuery(e,t,an.min(),r)}rs(e,t,r,s){return this.Ji.getDocumentsMatchingQuery(e,r,s).next(i=>(t.forEach(l=>{i=i.insert(l.key,l)}),i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class q_{constructor(e,t,r,s){this.persistence=e,this.ss=t,this.serializer=s,this.os=new Ae(pe),this._s=new sr(i=>ta(i),na),this.us=new Map,this.cs=e.getRemoteDocumentCache(),this.Ur=e.getTargetCache(),this.Gr=e.getBundleCache(),this.ls(r)}ls(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new P_(this.cs,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.cs.setIndexManager(this.indexManager),this.ss.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.os))}}function z_(n,e,t,r){return new q_(n,e,t,r)}async function Wh(n,e){const t=re(n);return await t.persistence.runTransaction("Handle user change","readonly",r=>{let s;return t.mutationQueue.getAllMutationBatches(r).next(i=>(s=i,t.ls(e),t.mutationQueue.getAllMutationBatches(r))).next(i=>{const l=[],c=[];let h=ce();for(const d of s){l.push(d.batchId);for(const p of d.mutations)h=h.add(p.key)}for(const d of i){c.push(d.batchId);for(const p of d.mutations)h=h.add(p.key)}return t.localDocuments.getDocuments(r,h).next(d=>({hs:d,removedBatchIds:l,addedBatchIds:c}))})})}function W_(n,e){const t=re(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const s=e.batch.keys(),i=t.cs.newChangeBuffer({trackRemovals:!0});return function(c,h,d,p){const E=d.batch,T=E.keys();let w=M.resolve();return T.forEach(C=>{w=w.next(()=>p.getEntry(h,C)).next(R=>{const S=d.docVersions.get(C);_e(S!==null),R.version.compareTo(S)<0&&(E.applyToRemoteDocument(R,d),R.isValidDocument()&&(R.setReadTime(d.commitVersion),p.addEntry(R)))})}),w.next(()=>c.mutationQueue.removeMutationBatch(h,E))}(t,r,e,i).next(()=>i.apply(r)).next(()=>t.mutationQueue.performConsistencyCheck(r)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(c){let h=ce();for(let d=0;d<c.mutationResults.length;++d)c.mutationResults[d].transformResults.length>0&&(h=h.add(c.batch.mutations[d].key));return h}(e))).next(()=>t.localDocuments.getDocuments(r,s))})}function $h(n){const e=re(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Ur.getLastRemoteSnapshotVersion(t))}function $_(n,e){const t=re(n),r=e.snapshotVersion;let s=t.os;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{const l=t.cs.newChangeBuffer({trackRemovals:!0});s=t.os;const c=[];e.targetChanges.forEach((p,E)=>{const T=s.get(E);if(!T)return;c.push(t.Ur.removeMatchingKeys(i,p.removedDocuments,E).next(()=>t.Ur.addMatchingKeys(i,p.addedDocuments,E)));let w=T.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(E)!==null?w=w.withResumeToken(qe.EMPTY_BYTE_STRING,ne.min()).withLastLimboFreeSnapshotVersion(ne.min()):p.resumeToken.approximateByteSize()>0&&(w=w.withResumeToken(p.resumeToken,r)),s=s.insert(E,w),function(R,S,N){return R.resumeToken.approximateByteSize()===0||S.snapshotVersion.toMicroseconds()-R.snapshotVersion.toMicroseconds()>=3e8?!0:N.addedDocuments.size+N.modifiedDocuments.size+N.removedDocuments.size>0}(T,w,p)&&c.push(t.Ur.updateTargetData(i,w))});let h=Ft(),d=ce();if(e.documentUpdates.forEach(p=>{e.resolvedLimboDocuments.has(p)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,p))}),c.push(H_(i,l,e.documentUpdates).next(p=>{h=p.Ps,d=p.Is})),!r.isEqual(ne.min())){const p=t.Ur.getLastRemoteSnapshotVersion(i).next(E=>t.Ur.setTargetsMetadata(i,i.currentSequenceNumber,r));c.push(p)}return M.waitFor(c).next(()=>l.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,h,d)).next(()=>h)}).then(i=>(t.os=s,i))}function H_(n,e,t){let r=ce(),s=ce();return t.forEach(i=>r=r.add(i)),e.getEntries(n,r).next(i=>{let l=Ft();return t.forEach((c,h)=>{const d=i.get(c);h.isFoundDocument()!==d.isFoundDocument()&&(s=s.add(c)),h.isNoDocument()&&h.version.isEqual(ne.min())?(e.removeEntry(c,h.readTime),l=l.insert(c,h)):!d.isValidDocument()||h.version.compareTo(d.version)>0||h.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(h),l=l.insert(c,h)):K("LocalStore","Ignoring outdated watch update for ",c,". Current version:",d.version," Watch version:",h.version)}),{Ps:l,Is:s}})}function G_(n,e){const t=re(n);return t.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=-1),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function K_(n,e){const t=re(n);return t.persistence.runTransaction("Allocate target","readwrite",r=>{let s;return t.Ur.getTargetData(r,e).next(i=>i?(s=i,M.resolve(s)):t.Ur.allocateTargetId(r).next(l=>(s=new nn(e,l,"TargetPurposeListen",r.currentSequenceNumber),t.Ur.addTargetData(r,s).next(()=>s))))}).then(r=>{const s=t.os.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.os=t.os.insert(r.targetId,r),t._s.set(e,r.targetId)),r})}async function Co(n,e,t){const r=re(n),s=r.os.get(e),i=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",i,l=>r.persistence.referenceDelegate.removeTarget(l,s))}catch(l){if(!ns(l))throw l;K("LocalStore",`Failed to update sequence numbers for target ${e}: ${l}`)}r.os=r.os.remove(e),r._s.delete(s.target)}function Nc(n,e,t){const r=re(n);let s=ne.min(),i=ce();return r.persistence.runTransaction("Execute query","readwrite",l=>function(h,d,p){const E=re(h),T=E._s.get(p);return T!==void 0?M.resolve(E.os.get(T)):E.Ur.getTargetData(d,p)}(r,l,Tt(e)).next(c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,r.Ur.getMatchingKeysForTargetId(l,c.targetId).next(h=>{i=h})}).next(()=>r.ss.getDocumentsMatchingQuery(l,e,t?s:ne.min(),t?i:ce())).next(c=>(Q_(r,Uy(e),c),{documents:c,Ts:i})))}function Q_(n,e,t){let r=n.us.get(e)||ne.min();t.forEach((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)}),n.us.set(e,r)}class Dc{constructor(){this.activeTargetIds=Hy()}fs(e){this.activeTargetIds=this.activeTargetIds.add(e)}gs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Vs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class J_{constructor(){this.so=new Dc,this.oo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.so.fs(e),this.oo[e]||"not-current"}updateQueryState(e,t,r){this.oo[e]=t}removeLocalQueryTarget(e){this.so.gs(e)}isLocalQueryTarget(e){return this.so.activeTargetIds.has(e)}clearQueryState(e){delete this.oo[e]}getAllActiveQueryTargets(){return this.so.activeTargetIds}isActiveQueryTarget(e){return this.so.activeTargetIds.has(e)}start(){return this.so=new Dc,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Y_{_o(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vc{constructor(){this.ao=()=>this.uo(),this.co=()=>this.lo(),this.ho=[],this.Po()}_o(e){this.ho.push(e)}shutdown(){window.removeEventListener("online",this.ao),window.removeEventListener("offline",this.co)}Po(){window.addEventListener("online",this.ao),window.addEventListener("offline",this.co)}uo(){K("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(const e of this.ho)e(0)}lo(){K("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(const e of this.ho)e(1)}static D(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ks=null;function to(){return ks===null?ks=function(){return 268435456+Math.round(2147483648*Math.random())}():ks++,"0x"+ks.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const X_={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Z_{constructor(e){this.Io=e.Io,this.To=e.To}Eo(e){this.Ao=e}Ro(e){this.Vo=e}mo(e){this.fo=e}onMessage(e){this.po=e}close(){this.To()}send(e){this.Io(e)}yo(){this.Ao()}wo(){this.Vo()}So(e){this.fo(e)}bo(e){this.po(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ye="WebChannelConnection";class ev extends class{constructor(t){this.databaseInfo=t,this.databaseId=t.databaseId;const r=t.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Do=r+"://"+t.host,this.vo=`projects/${s}/databases/${i}`,this.Co=this.databaseId.database==="(default)"?`project_id=${s}`:`project_id=${s}&database_id=${i}`}get Fo(){return!1}Mo(t,r,s,i,l){const c=to(),h=this.xo(t,r.toUriEncodedString());K("RestConnection",`Sending RPC '${t}' ${c}:`,h,s);const d={"google-cloud-resource-prefix":this.vo,"x-goog-request-params":this.Co};return this.Oo(d,i,l),this.No(t,h,d,s).then(p=>(K("RestConnection",`Received RPC '${t}' ${c}: `,p),p),p=>{throw Tn("RestConnection",`RPC '${t}' ${c} failed with error: `,p,"url: ",h,"request:",s),p})}Lo(t,r,s,i,l,c){return this.Mo(t,r,s,i,l)}Oo(t,r,s){t["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+nr}(),t["Content-Type"]="text/plain",this.databaseInfo.appId&&(t["X-Firebase-GMPID"]=this.databaseInfo.appId),r&&r.headers.forEach((i,l)=>t[l]=i),s&&s.headers.forEach((i,l)=>t[l]=i)}xo(t,r){const s=X_[t];return`${this.Do}/v1/${r}:${s}`}terminate(){}}{constructor(e){super(e),this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}No(e,t,r,s){const i=to();return new Promise((l,c)=>{const h=new rh;h.setWithCredentials(!0),h.listenOnce(sh.COMPLETE,()=>{try{switch(h.getLastErrorCode()){case Ms.NO_ERROR:const p=h.getResponseJson();K(Ye,`XHR for RPC '${e}' ${i} received:`,JSON.stringify(p)),l(p);break;case Ms.TIMEOUT:K(Ye,`RPC '${e}' ${i} timed out`),c(new G(V.DEADLINE_EXCEEDED,"Request time out"));break;case Ms.HTTP_ERROR:const E=h.getStatus();if(K(Ye,`RPC '${e}' ${i} failed with status:`,E,"response text:",h.getResponseText()),E>0){let T=h.getResponseJson();Array.isArray(T)&&(T=T[0]);const w=T==null?void 0:T.error;if(w&&w.status&&w.message){const C=function(S){const N=S.toLowerCase().replace(/_/g,"-");return Object.values(V).indexOf(N)>=0?N:V.UNKNOWN}(w.status);c(new G(C,w.message))}else c(new G(V.UNKNOWN,"Server responded with status "+h.getStatus()))}else c(new G(V.UNAVAILABLE,"Connection failed."));break;default:ee()}}finally{K(Ye,`RPC '${e}' ${i} completed.`)}});const d=JSON.stringify(s);K(Ye,`RPC '${e}' ${i} sending request:`,s),h.send(t,"POST",d,r,15)})}Bo(e,t,r){const s=to(),i=[this.Do,"/","google.firestore.v1.Firestore","/",e,"/channel"],l=ah(),c=oh(),h={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(h.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(h.useFetchStreams=!0),this.Oo(h.initMessageHeaders,t,r),h.encodeInitMessageHeaders=!0;const p=i.join("");K(Ye,`Creating RPC '${e}' stream ${s}: ${p}`,h);const E=l.createWebChannel(p,h);let T=!1,w=!1;const C=new Z_({Io:S=>{w?K(Ye,`Not sending because RPC '${e}' stream ${s} is closed:`,S):(T||(K(Ye,`Opening RPC '${e}' stream ${s} transport.`),E.open(),T=!0),K(Ye,`RPC '${e}' stream ${s} sending:`,S),E.send(S))},To:()=>E.close()}),R=(S,N,q)=>{S.listen(N,D=>{try{q(D)}catch($){setTimeout(()=>{throw $},0)}})};return R(E,Rr.EventType.OPEN,()=>{w||(K(Ye,`RPC '${e}' stream ${s} transport opened.`),C.yo())}),R(E,Rr.EventType.CLOSE,()=>{w||(w=!0,K(Ye,`RPC '${e}' stream ${s} transport closed`),C.So())}),R(E,Rr.EventType.ERROR,S=>{w||(w=!0,Tn(Ye,`RPC '${e}' stream ${s} transport errored:`,S),C.So(new G(V.UNAVAILABLE,"The operation could not be completed")))}),R(E,Rr.EventType.MESSAGE,S=>{var N;if(!w){const q=S.data[0];_e(!!q);const D=q,$=D.error||((N=D[0])===null||N===void 0?void 0:N.error);if($){K(Ye,`RPC '${e}' stream ${s} received error:`,$);const j=$.status;let W=function(g){const y=De[g];if(y!==void 0)return Dh(y)}(j),x=$.message;W===void 0&&(W=V.INTERNAL,x="Unknown error status: "+j+" with message "+$.message),w=!0,C.So(new G(W,x)),E.close()}else K(Ye,`RPC '${e}' stream ${s} received:`,q),C.bo(q)}}),R(c,ih.STAT_EVENT,S=>{S.stat===yo.PROXY?K(Ye,`RPC '${e}' stream ${s} detected buffering proxy`):S.stat===yo.NOPROXY&&K(Ye,`RPC '${e}' stream ${s} detected no buffering proxy`)}),setTimeout(()=>{C.wo()},0),C}}function no(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _i(n){return new u_(n,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hh{constructor(e,t,r=1e3,s=1.5,i=6e4){this.ui=e,this.timerId=t,this.ko=r,this.qo=s,this.Qo=i,this.Ko=0,this.$o=null,this.Uo=Date.now(),this.reset()}reset(){this.Ko=0}Wo(){this.Ko=this.Qo}Go(e){this.cancel();const t=Math.floor(this.Ko+this.zo()),r=Math.max(0,Date.now()-this.Uo),s=Math.max(0,t-r);s>0&&K("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.Ko} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.$o=this.ui.enqueueAfterDelay(this.timerId,s,()=>(this.Uo=Date.now(),e())),this.Ko*=this.qo,this.Ko<this.ko&&(this.Ko=this.ko),this.Ko>this.Qo&&(this.Ko=this.Qo)}jo(){this.$o!==null&&(this.$o.skipDelay(),this.$o=null)}cancel(){this.$o!==null&&(this.$o.cancel(),this.$o=null)}zo(){return(Math.random()-.5)*this.Ko}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gh{constructor(e,t,r,s,i,l,c,h){this.ui=e,this.Ho=r,this.Jo=s,this.connection=i,this.authCredentialsProvider=l,this.appCheckCredentialsProvider=c,this.listener=h,this.state=0,this.Yo=0,this.Zo=null,this.Xo=null,this.stream=null,this.e_=0,this.t_=new Hh(e,t)}n_(){return this.state===1||this.state===5||this.r_()}r_(){return this.state===2||this.state===3}start(){this.e_=0,this.state!==4?this.auth():this.i_()}async stop(){this.n_()&&await this.close(0)}s_(){this.state=0,this.t_.reset()}o_(){this.r_()&&this.Zo===null&&(this.Zo=this.ui.enqueueAfterDelay(this.Ho,6e4,()=>this.__()))}a_(e){this.u_(),this.stream.send(e)}async __(){if(this.r_())return this.close(0)}u_(){this.Zo&&(this.Zo.cancel(),this.Zo=null)}c_(){this.Xo&&(this.Xo.cancel(),this.Xo=null)}async close(e,t){this.u_(),this.c_(),this.t_.cancel(),this.Yo++,e!==4?this.t_.reset():t&&t.code===V.RESOURCE_EXHAUSTED?(Mt(t.toString()),Mt("Using maximum backoff delay to prevent overloading the backend."),this.t_.Wo()):t&&t.code===V.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.l_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.mo(t)}l_(){}auth(){this.state=1;const e=this.h_(this.Yo),t=this.Yo;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.Yo===t&&this.P_(r,s)},r=>{e(()=>{const s=new G(V.UNKNOWN,"Fetching auth token failed: "+r.message);return this.I_(s)})})}P_(e,t){const r=this.h_(this.Yo);this.stream=this.T_(e,t),this.stream.Eo(()=>{r(()=>this.listener.Eo())}),this.stream.Ro(()=>{r(()=>(this.state=2,this.Xo=this.ui.enqueueAfterDelay(this.Jo,1e4,()=>(this.r_()&&(this.state=3),Promise.resolve())),this.listener.Ro()))}),this.stream.mo(s=>{r(()=>this.I_(s))}),this.stream.onMessage(s=>{r(()=>++this.e_==1?this.E_(s):this.onNext(s))})}i_(){this.state=5,this.t_.Go(async()=>{this.state=0,this.start()})}I_(e){return K("PersistentStream",`close with error: ${e}`),this.stream=null,this.close(4,e)}h_(e){return t=>{this.ui.enqueueAndForget(()=>this.Yo===e?t():(K("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class tv extends Gh{constructor(e,t,r,s,i,l){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,s,l),this.serializer=i}T_(e,t){return this.connection.Bo("Listen",e,t)}E_(e){return this.onNext(e)}onNext(e){this.t_.reset();const t=f_(this.serializer,e),r=function(i){if(!("targetChange"in i))return ne.min();const l=i.targetChange;return l.targetIds&&l.targetIds.length?ne.min():l.readTime?It(l.readTime):ne.min()}(e);return this.listener.d_(t,r)}A_(e){const t={};t.database=So(this.serializer),t.addTarget=function(i,l){let c;const h=l.target;if(c=bo(h)?{documents:g_(i,h)}:{query:y_(i,h)._t},c.targetId=l.targetId,l.resumeToken.approximateByteSize()>0){c.resumeToken=Mh(i,l.resumeToken);const d=To(i,l.expectedCount);d!==null&&(c.expectedCount=d)}else if(l.snapshotVersion.compareTo(ne.min())>0){c.readTime=ei(i,l.snapshotVersion.toTimestamp());const d=To(i,l.expectedCount);d!==null&&(c.expectedCount=d)}return c}(this.serializer,e);const r=v_(this.serializer,e);r&&(t.labels=r),this.a_(t)}R_(e){const t={};t.database=So(this.serializer),t.removeTarget=e,this.a_(t)}}class nv extends Gh{constructor(e,t,r,s,i,l){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,s,l),this.serializer=i}get V_(){return this.e_>0}start(){this.lastStreamToken=void 0,super.start()}l_(){this.V_&&this.m_([])}T_(e,t){return this.connection.Bo("Write",e,t)}E_(e){return _e(!!e.streamToken),this.lastStreamToken=e.streamToken,_e(!e.writeResults||e.writeResults.length===0),this.listener.f_()}onNext(e){_e(!!e.streamToken),this.lastStreamToken=e.streamToken,this.t_.reset();const t=m_(e.writeResults,e.commitTime),r=It(e.commitTime);return this.listener.g_(r,t)}p_(){const e={};e.database=So(this.serializer),this.a_(e)}m_(e){const t={streamToken:this.lastStreamToken,writes:e.map(r=>p_(this.serializer,r))};this.a_(t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rv extends class{}{constructor(e,t,r,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=s,this.y_=!1}w_(){if(this.y_)throw new G(V.FAILED_PRECONDITION,"The client has already been terminated.")}Mo(e,t,r,s){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,l])=>this.connection.Mo(e,Io(t,r),s,i,l)).catch(i=>{throw i.name==="FirebaseError"?(i.code===V.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new G(V.UNKNOWN,i.toString())})}Lo(e,t,r,s,i){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([l,c])=>this.connection.Lo(e,Io(t,r),s,l,c,i)).catch(l=>{throw l.name==="FirebaseError"?(l.code===V.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),l):new G(V.UNKNOWN,l.toString())})}terminate(){this.y_=!0,this.connection.terminate()}}class sv{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.S_=0,this.b_=null,this.D_=!0}v_(){this.S_===0&&(this.C_("Unknown"),this.b_=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.b_=null,this.F_("Backend didn't respond within 10 seconds."),this.C_("Offline"),Promise.resolve())))}M_(e){this.state==="Online"?this.C_("Unknown"):(this.S_++,this.S_>=1&&(this.x_(),this.F_(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.C_("Offline")))}set(e){this.x_(),this.S_=0,e==="Online"&&(this.D_=!1),this.C_(e)}C_(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}F_(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.D_?(Mt(t),this.D_=!1):K("OnlineStateTracker",t)}x_(){this.b_!==null&&(this.b_.cancel(),this.b_=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iv{constructor(e,t,r,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.O_=[],this.N_=new Map,this.L_=new Set,this.B_=[],this.k_=i,this.k_._o(l=>{r.enqueueAndForget(async()=>{jn(this)&&(K("RemoteStore","Restarting streams for network reachability change."),await async function(h){const d=re(h);d.L_.add(4),await is(d),d.q_.set("Unknown"),d.L_.delete(4),await vi(d)}(this))})}),this.q_=new sv(r,s)}}async function vi(n){if(jn(n))for(const e of n.B_)await e(!0)}async function is(n){for(const e of n.B_)await e(!1)}function Kh(n,e){const t=re(n);t.N_.has(e.targetId)||(t.N_.set(e.targetId,e),fa(t)?da(t):ir(t).r_()&&ha(t,e))}function ua(n,e){const t=re(n),r=ir(t);t.N_.delete(e),r.r_()&&Qh(t,e),t.N_.size===0&&(r.r_()?r.o_():jn(t)&&t.q_.set("Unknown"))}function ha(n,e){if(n.Q_.xe(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ne.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}ir(n).A_(e)}function Qh(n,e){n.Q_.xe(e),ir(n).R_(e)}function da(n){n.Q_=new o_({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),ot:e=>n.N_.get(e)||null,tt:()=>n.datastore.serializer.databaseId}),ir(n).start(),n.q_.v_()}function fa(n){return jn(n)&&!ir(n).n_()&&n.N_.size>0}function jn(n){return re(n).L_.size===0}function Jh(n){n.Q_=void 0}async function ov(n){n.q_.set("Online")}async function av(n){n.N_.forEach((e,t)=>{ha(n,e)})}async function lv(n,e){Jh(n),fa(n)?(n.q_.M_(e),da(n)):n.q_.set("Unknown")}async function cv(n,e,t){if(n.q_.set("Online"),e instanceof Oh&&e.state===2&&e.cause)try{await async function(s,i){const l=i.cause;for(const c of i.targetIds)s.N_.has(c)&&(await s.remoteSyncer.rejectListen(c,l),s.N_.delete(c),s.Q_.removeTarget(c))}(n,e)}catch(r){K("RemoteStore","Failed to remove targets %s: %s ",e.targetIds.join(","),r),await ti(n,r)}else if(e instanceof Us?n.Q_.Ke(e):e instanceof Vh?n.Q_.He(e):n.Q_.We(e),!t.isEqual(ne.min()))try{const r=await $h(n.localStore);t.compareTo(r)>=0&&await function(i,l){const c=i.Q_.rt(l);return c.targetChanges.forEach((h,d)=>{if(h.resumeToken.approximateByteSize()>0){const p=i.N_.get(d);p&&i.N_.set(d,p.withResumeToken(h.resumeToken,l))}}),c.targetMismatches.forEach((h,d)=>{const p=i.N_.get(h);if(!p)return;i.N_.set(h,p.withResumeToken(qe.EMPTY_BYTE_STRING,p.snapshotVersion)),Qh(i,h);const E=new nn(p.target,h,d,p.sequenceNumber);ha(i,E)}),i.remoteSyncer.applyRemoteEvent(c)}(n,t)}catch(r){K("RemoteStore","Failed to raise snapshot:",r),await ti(n,r)}}async function ti(n,e,t){if(!ns(e))throw e;n.L_.add(1),await is(n),n.q_.set("Offline"),t||(t=()=>$h(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{K("RemoteStore","Retrying IndexedDB access"),await t(),n.L_.delete(1),await vi(n)})}function Yh(n,e){return e().catch(t=>ti(n,t,e))}async function Ei(n){const e=re(n),t=cn(e);let r=e.O_.length>0?e.O_[e.O_.length-1].batchId:-1;for(;uv(e);)try{const s=await G_(e.localStore,r);if(s===null){e.O_.length===0&&t.o_();break}r=s.batchId,hv(e,s)}catch(s){await ti(e,s)}Xh(e)&&Zh(e)}function uv(n){return jn(n)&&n.O_.length<10}function hv(n,e){n.O_.push(e);const t=cn(n);t.r_()&&t.V_&&t.m_(e.mutations)}function Xh(n){return jn(n)&&!cn(n).n_()&&n.O_.length>0}function Zh(n){cn(n).start()}async function dv(n){cn(n).p_()}async function fv(n){const e=cn(n);for(const t of n.O_)e.m_(t.mutations)}async function pv(n,e,t){const r=n.O_.shift(),s=sa.from(r,e,t);await Yh(n,()=>n.remoteSyncer.applySuccessfulWrite(s)),await Ei(n)}async function mv(n,e){e&&cn(n).V_&&await async function(r,s){if(function(l){return r_(l)&&l!==V.ABORTED}(s.code)){const i=r.O_.shift();cn(r).s_(),await Yh(r,()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s)),await Ei(r)}}(n,e),Xh(n)&&Zh(n)}async function Oc(n,e){const t=re(n);t.asyncQueue.verifyOperationInProgress(),K("RemoteStore","RemoteStore received new credentials");const r=jn(t);t.L_.add(3),await is(t),r&&t.q_.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.L_.delete(3),await vi(t)}async function gv(n,e){const t=re(n);e?(t.L_.delete(2),await vi(t)):e||(t.L_.add(2),await is(t),t.q_.set("Unknown"))}function ir(n){return n.K_||(n.K_=function(t,r,s){const i=re(t);return i.w_(),new tv(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(n.datastore,n.asyncQueue,{Eo:ov.bind(null,n),Ro:av.bind(null,n),mo:lv.bind(null,n),d_:cv.bind(null,n)}),n.B_.push(async e=>{e?(n.K_.s_(),fa(n)?da(n):n.q_.set("Unknown")):(await n.K_.stop(),Jh(n))})),n.K_}function cn(n){return n.U_||(n.U_=function(t,r,s){const i=re(t);return i.w_(),new nv(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(n.datastore,n.asyncQueue,{Eo:()=>Promise.resolve(),Ro:dv.bind(null,n),mo:mv.bind(null,n),f_:fv.bind(null,n),g_:pv.bind(null,n)}),n.B_.push(async e=>{e?(n.U_.s_(),await Ei(n)):(await n.U_.stop(),n.O_.length>0&&(K("RemoteStore",`Stopping write stream with ${n.O_.length} pending writes`),n.O_=[]))})),n.U_}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pa{constructor(e,t,r,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new Nt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(l=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,s,i){const l=Date.now()+r,c=new pa(e,t,l,s,i);return c.start(r),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new G(V.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function ma(n,e){if(Mt("AsyncQueue",`${e}: ${n}`),ns(n))return new G(V.UNAVAILABLE,`${e}: ${n}`);throw n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $n{constructor(e){this.comparator=e?(t,r)=>e(t,r)||J.comparator(t.key,r.key):(t,r)=>J.comparator(t.key,r.key),this.keyedMap=Pr(),this.sortedSet=new Ae(this.comparator)}static emptySet(e){return new $n(e.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,r)=>(e(t),!1))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof $n)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const r=new $n;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mc{constructor(){this.W_=new Ae(J.comparator)}track(e){const t=e.doc.key,r=this.W_.get(t);r?e.type!==0&&r.type===3?this.W_=this.W_.insert(t,e):e.type===3&&r.type!==1?this.W_=this.W_.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.W_=this.W_.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.W_=this.W_.remove(t):e.type===1&&r.type===2?this.W_=this.W_.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):ee():this.W_=this.W_.insert(t,e)}G_(){const e=[];return this.W_.inorderTraversal((t,r)=>{e.push(r)}),e}}class Zn{constructor(e,t,r,s,i,l,c,h,d){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=l,this.syncStateChanged=c,this.excludesMetadataChanges=h,this.hasCachedResults=d}static fromInitialDocuments(e,t,r,s,i){const l=[];return t.forEach(c=>{l.push({type:0,doc:c})}),new Zn(e,t,$n.emptySet(t),l,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&di(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==r[s].type||!t[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yv{constructor(){this.z_=void 0,this.j_=[]}H_(){return this.j_.some(e=>e.J_())}}class _v{constructor(){this.queries=Fc(),this.onlineState="Unknown",this.Y_=new Set}terminate(){(function(t,r){const s=re(t),i=s.queries;s.queries=Fc(),i.forEach((l,c)=>{for(const h of c.j_)h.onError(r)})})(this,new G(V.ABORTED,"Firestore shutting down"))}}function Fc(){return new sr(n=>Eh(n),di)}async function ga(n,e){const t=re(n);let r=3;const s=e.query;let i=t.queries.get(s);i?!i.H_()&&e.J_()&&(r=2):(i=new yv,r=e.J_()?0:1);try{switch(r){case 0:i.z_=await t.onListen(s,!0);break;case 1:i.z_=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(l){const c=ma(l,`Initialization of query '${Mn(e.query)}' failed`);return void e.onError(c)}t.queries.set(s,i),i.j_.push(e),e.Z_(t.onlineState),i.z_&&e.X_(i.z_)&&_a(t)}async function ya(n,e){const t=re(n),r=e.query;let s=3;const i=t.queries.get(r);if(i){const l=i.j_.indexOf(e);l>=0&&(i.j_.splice(l,1),i.j_.length===0?s=e.J_()?0:1:!i.H_()&&e.J_()&&(s=2))}switch(s){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function vv(n,e){const t=re(n);let r=!1;for(const s of e){const i=s.query,l=t.queries.get(i);if(l){for(const c of l.j_)c.X_(s)&&(r=!0);l.z_=s}}r&&_a(t)}function Ev(n,e,t){const r=re(n),s=r.queries.get(e);if(s)for(const i of s.j_)i.onError(t);r.queries.delete(e)}function _a(n){n.Y_.forEach(e=>{e.next()})}var Ro,Lc;(Lc=Ro||(Ro={})).ea="default",Lc.Cache="cache";class va{constructor(e,t,r){this.query=e,this.ta=t,this.na=!1,this.ra=null,this.onlineState="Unknown",this.options=r||{}}X_(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new Zn(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.na?this.ia(e)&&(this.ta.next(e),t=!0):this.sa(e,this.onlineState)&&(this.oa(e),t=!0),this.ra=e,t}onError(e){this.ta.error(e)}Z_(e){this.onlineState=e;let t=!1;return this.ra&&!this.na&&this.sa(this.ra,e)&&(this.oa(this.ra),t=!0),t}sa(e,t){if(!e.fromCache||!this.J_())return!0;const r=t!=="Offline";return(!this.options._a||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}ia(e){if(e.docChanges.length>0)return!0;const t=this.ra&&this.ra.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}oa(e){e=Zn.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.na=!0,this.ta.next(e)}J_(){return this.options.source!==Ro.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ed{constructor(e){this.key=e}}class td{constructor(e){this.key=e}}class bv{constructor(e,t){this.query=e,this.Ta=t,this.Ea=null,this.hasCachedResults=!1,this.current=!1,this.da=ce(),this.mutatedKeys=ce(),this.Aa=bh(e),this.Ra=new $n(this.Aa)}get Va(){return this.Ta}ma(e,t){const r=t?t.fa:new Mc,s=t?t.Ra:this.Ra;let i=t?t.mutatedKeys:this.mutatedKeys,l=s,c=!1;const h=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,d=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal((p,E)=>{const T=s.get(p),w=fi(this.query,E)?E:null,C=!!T&&this.mutatedKeys.has(T.key),R=!!w&&(w.hasLocalMutations||this.mutatedKeys.has(w.key)&&w.hasCommittedMutations);let S=!1;T&&w?T.data.isEqual(w.data)?C!==R&&(r.track({type:3,doc:w}),S=!0):this.ga(T,w)||(r.track({type:2,doc:w}),S=!0,(h&&this.Aa(w,h)>0||d&&this.Aa(w,d)<0)&&(c=!0)):!T&&w?(r.track({type:0,doc:w}),S=!0):T&&!w&&(r.track({type:1,doc:T}),S=!0,(h||d)&&(c=!0)),S&&(w?(l=l.add(w),i=R?i.add(p):i.delete(p)):(l=l.delete(p),i=i.delete(p)))}),this.query.limit!==null)for(;l.size>this.query.limit;){const p=this.query.limitType==="F"?l.last():l.first();l=l.delete(p.key),i=i.delete(p.key),r.track({type:1,doc:p})}return{Ra:l,fa:r,ns:c,mutatedKeys:i}}ga(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,s){const i=this.Ra;this.Ra=e.Ra,this.mutatedKeys=e.mutatedKeys;const l=e.fa.G_();l.sort((p,E)=>function(w,C){const R=S=>{switch(S){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ee()}};return R(w)-R(C)}(p.type,E.type)||this.Aa(p.doc,E.doc)),this.pa(r),s=s!=null&&s;const c=t&&!s?this.ya():[],h=this.da.size===0&&this.current&&!s?1:0,d=h!==this.Ea;return this.Ea=h,l.length!==0||d?{snapshot:new Zn(this.query,e.Ra,i,l,e.mutatedKeys,h===0,d,!1,!!r&&r.resumeToken.approximateByteSize()>0),wa:c}:{wa:c}}Z_(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Ra:this.Ra,fa:new Mc,mutatedKeys:this.mutatedKeys,ns:!1},!1)):{wa:[]}}Sa(e){return!this.Ta.has(e)&&!!this.Ra.has(e)&&!this.Ra.get(e).hasLocalMutations}pa(e){e&&(e.addedDocuments.forEach(t=>this.Ta=this.Ta.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Ta=this.Ta.delete(t)),this.current=e.current)}ya(){if(!this.current)return[];const e=this.da;this.da=ce(),this.Ra.forEach(r=>{this.Sa(r.key)&&(this.da=this.da.add(r.key))});const t=[];return e.forEach(r=>{this.da.has(r)||t.push(new td(r))}),this.da.forEach(r=>{e.has(r)||t.push(new ed(r))}),t}ba(e){this.Ta=e.Ts,this.da=ce();const t=this.ma(e.documents);return this.applyChanges(t,!0)}Da(){return Zn.fromInitialDocuments(this.query,this.Ra,this.mutatedKeys,this.Ea===0,this.hasCachedResults)}}class xv{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}}class wv{constructor(e){this.key=e,this.va=!1}}class Tv{constructor(e,t,r,s,i,l){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=l,this.Ca={},this.Fa=new sr(c=>Eh(c),di),this.Ma=new Map,this.xa=new Set,this.Oa=new Ae(J.comparator),this.Na=new Map,this.La=new aa,this.Ba={},this.ka=new Map,this.qa=Xn.kn(),this.onlineState="Unknown",this.Qa=void 0}get isPrimaryClient(){return this.Qa===!0}}async function Iv(n,e,t=!0){const r=ad(n);let s;const i=r.Fa.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Da()):s=await nd(r,e,t,!0),s}async function Av(n,e){const t=ad(n);await nd(t,e,!0,!1)}async function nd(n,e,t,r){const s=await K_(n.localStore,Tt(e)),i=s.targetId,l=n.sharedClientState.addLocalQueryTarget(i,t);let c;return r&&(c=await Sv(n,e,i,l==="current",s.resumeToken)),n.isPrimaryClient&&t&&Kh(n.remoteStore,s),c}async function Sv(n,e,t,r,s){n.Ka=(E,T,w)=>async function(R,S,N,q){let D=S.view.ma(N);D.ns&&(D=await Nc(R.localStore,S.query,!1).then(({documents:x})=>S.view.ma(x,D)));const $=q&&q.targetChanges.get(S.targetId),j=q&&q.targetMismatches.get(S.targetId)!=null,W=S.view.applyChanges(D,R.isPrimaryClient,$,j);return Bc(R,S.targetId,W.wa),W.snapshot}(n,E,T,w);const i=await Nc(n.localStore,e,!0),l=new bv(e,i.Ts),c=l.ma(i.documents),h=ss.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",s),d=l.applyChanges(c,n.isPrimaryClient,h);Bc(n,t,d.wa);const p=new xv(e,t,l);return n.Fa.set(e,p),n.Ma.has(t)?n.Ma.get(t).push(e):n.Ma.set(t,[e]),d.snapshot}async function Cv(n,e,t){const r=re(n),s=r.Fa.get(e),i=r.Ma.get(s.targetId);if(i.length>1)return r.Ma.set(s.targetId,i.filter(l=>!di(l,e))),void r.Fa.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await Co(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),t&&ua(r.remoteStore,s.targetId),Po(r,s.targetId)}).catch(ts)):(Po(r,s.targetId),await Co(r.localStore,s.targetId,!0))}async function Rv(n,e){const t=re(n),r=t.Fa.get(e),s=t.Ma.get(r.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),ua(t.remoteStore,r.targetId))}async function Pv(n,e,t){const r=Mv(n);try{const s=await function(l,c){const h=re(l),d=ke.now(),p=c.reduce((w,C)=>w.add(C.key),ce());let E,T;return h.persistence.runTransaction("Locally write mutations","readwrite",w=>{let C=Ft(),R=ce();return h.cs.getEntries(w,p).next(S=>{C=S,C.forEach((N,q)=>{q.isValidDocument()||(R=R.add(N))})}).next(()=>h.localDocuments.getOverlayedDocuments(w,C)).next(S=>{E=S;const N=[];for(const q of c){const D=Xy(q,E.get(q.key).overlayedDocument);D!=null&&N.push(new hn(q.key,D,dh(D.value.mapValue),at.exists(!0)))}return h.mutationQueue.addMutationBatch(w,d,N,c)}).next(S=>{T=S;const N=S.applyToLocalDocumentSet(E,R);return h.documentOverlayCache.saveOverlays(w,S.batchId,N)})}).then(()=>({batchId:T.batchId,changes:wh(E)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),function(l,c,h){let d=l.Ba[l.currentUser.toKey()];d||(d=new Ae(pe)),d=d.insert(c,h),l.Ba[l.currentUser.toKey()]=d}(r,s.batchId,t),await os(r,s.changes),await Ei(r.remoteStore)}catch(s){const i=ma(s,"Failed to persist write");t.reject(i)}}async function rd(n,e){const t=re(n);try{const r=await $_(t.localStore,e);e.targetChanges.forEach((s,i)=>{const l=t.Na.get(i);l&&(_e(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1),s.addedDocuments.size>0?l.va=!0:s.modifiedDocuments.size>0?_e(l.va):s.removedDocuments.size>0&&(_e(l.va),l.va=!1))}),await os(t,r,e)}catch(r){await ts(r)}}function Uc(n,e,t){const r=re(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){const s=[];r.Fa.forEach((i,l)=>{const c=l.view.Z_(e);c.snapshot&&s.push(c.snapshot)}),function(l,c){const h=re(l);h.onlineState=c;let d=!1;h.queries.forEach((p,E)=>{for(const T of E.j_)T.Z_(c)&&(d=!0)}),d&&_a(h)}(r.eventManager,e),s.length&&r.Ca.d_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function jv(n,e,t){const r=re(n);r.sharedClientState.updateQueryState(e,"rejected",t);const s=r.Na.get(e),i=s&&s.key;if(i){let l=new Ae(J.comparator);l=l.insert(i,Ze.newNoDocument(i,ne.min()));const c=ce().add(i),h=new yi(ne.min(),new Map,new Ae(pe),l,c);await rd(r,h),r.Oa=r.Oa.remove(i),r.Na.delete(e),Ea(r)}else await Co(r.localStore,e,!1).then(()=>Po(r,e,t)).catch(ts)}async function kv(n,e){const t=re(n),r=e.batch.batchId;try{const s=await W_(t.localStore,e);id(t,r,null),sd(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await os(t,s)}catch(s){await ts(s)}}async function Nv(n,e,t){const r=re(n);try{const s=await function(l,c){const h=re(l);return h.persistence.runTransaction("Reject batch","readwrite-primary",d=>{let p;return h.mutationQueue.lookupMutationBatch(d,c).next(E=>(_e(E!==null),p=E.keys(),h.mutationQueue.removeMutationBatch(d,E))).next(()=>h.mutationQueue.performConsistencyCheck(d)).next(()=>h.documentOverlayCache.removeOverlaysForBatchId(d,p,c)).next(()=>h.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,p)).next(()=>h.localDocuments.getDocuments(d,p))})}(r.localStore,e);id(r,e,t),sd(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await os(r,s)}catch(s){await ts(s)}}function sd(n,e){(n.ka.get(e)||[]).forEach(t=>{t.resolve()}),n.ka.delete(e)}function id(n,e,t){const r=re(n);let s=r.Ba[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),r.Ba[r.currentUser.toKey()]=s}}function Po(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const r of n.Ma.get(e))n.Fa.delete(r),t&&n.Ca.$a(r,t);n.Ma.delete(e),n.isPrimaryClient&&n.La.gr(e).forEach(r=>{n.La.containsKey(r)||od(n,r)})}function od(n,e){n.xa.delete(e.path.canonicalString());const t=n.Oa.get(e);t!==null&&(ua(n.remoteStore,t),n.Oa=n.Oa.remove(e),n.Na.delete(t),Ea(n))}function Bc(n,e,t){for(const r of t)r instanceof ed?(n.La.addReference(r.key,e),Dv(n,r)):r instanceof td?(K("SyncEngine","Document no longer in limbo: "+r.key),n.La.removeReference(r.key,e),n.La.containsKey(r.key)||od(n,r.key)):ee()}function Dv(n,e){const t=e.key,r=t.path.canonicalString();n.Oa.get(t)||n.xa.has(r)||(K("SyncEngine","New document in limbo: "+t),n.xa.add(r),Ea(n))}function Ea(n){for(;n.xa.size>0&&n.Oa.size<n.maxConcurrentLimboResolutions;){const e=n.xa.values().next().value;n.xa.delete(e);const t=new J(we.fromString(e)),r=n.qa.next();n.Na.set(r,new wv(t)),n.Oa=n.Oa.insert(t,r),Kh(n.remoteStore,new nn(Tt(hi(t.path)),r,"TargetPurposeLimboResolution",Yo.oe))}}async function os(n,e,t){const r=re(n),s=[],i=[],l=[];r.Fa.isEmpty()||(r.Fa.forEach((c,h)=>{l.push(r.Ka(h,e,t).then(d=>{var p;if((d||t)&&r.isPrimaryClient){const E=d?!d.fromCache:(p=t==null?void 0:t.targetChanges.get(h.targetId))===null||p===void 0?void 0:p.current;r.sharedClientState.updateQueryState(h.targetId,E?"current":"not-current")}if(d){s.push(d);const E=ca.Wi(h.targetId,d);i.push(E)}}))}),await Promise.all(l),r.Ca.d_(s),await async function(h,d){const p=re(h);try{await p.persistence.runTransaction("notifyLocalViewChanges","readwrite",E=>M.forEach(d,T=>M.forEach(T.$i,w=>p.persistence.referenceDelegate.addReference(E,T.targetId,w)).next(()=>M.forEach(T.Ui,w=>p.persistence.referenceDelegate.removeReference(E,T.targetId,w)))))}catch(E){if(!ns(E))throw E;K("LocalStore","Failed to update sequence numbers: "+E)}for(const E of d){const T=E.targetId;if(!E.fromCache){const w=p.os.get(T),C=w.snapshotVersion,R=w.withLastLimboFreeSnapshotVersion(C);p.os=p.os.insert(T,R)}}}(r.localStore,i))}async function Vv(n,e){const t=re(n);if(!t.currentUser.isEqual(e)){K("SyncEngine","User change. New user:",e.toKey());const r=await Wh(t.localStore,e);t.currentUser=e,function(i,l){i.ka.forEach(c=>{c.forEach(h=>{h.reject(new G(V.CANCELLED,l))})}),i.ka.clear()}(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await os(t,r.hs)}}function Ov(n,e){const t=re(n),r=t.Na.get(e);if(r&&r.va)return ce().add(r.key);{let s=ce();const i=t.Ma.get(e);if(!i)return s;for(const l of i){const c=t.Fa.get(l);s=s.unionWith(c.view.Va)}return s}}function ad(n){const e=re(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=rd.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=Ov.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=jv.bind(null,e),e.Ca.d_=vv.bind(null,e.eventManager),e.Ca.$a=Ev.bind(null,e.eventManager),e}function Mv(n){const e=re(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=kv.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=Nv.bind(null,e),e}class ni{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=_i(e.databaseInfo.databaseId),this.sharedClientState=this.Wa(e),this.persistence=this.Ga(e),await this.persistence.start(),this.localStore=this.za(e),this.gcScheduler=this.ja(e,this.localStore),this.indexBackfillerScheduler=this.Ha(e,this.localStore)}ja(e,t){return null}Ha(e,t){return null}za(e){return z_(this.persistence,new B_,e.initialUser,this.serializer)}Ga(e){return new F_(la.Zr,this.serializer)}Wa(e){return new J_}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}ni.provider={build:()=>new ni};class jo{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>Uc(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=Vv.bind(null,this.syncEngine),await gv(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new _v}()}createDatastore(e){const t=_i(e.databaseInfo.databaseId),r=function(i){return new ev(i)}(e.databaseInfo);return function(i,l,c,h){return new rv(i,l,c,h)}(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return function(r,s,i,l,c){return new iv(r,s,i,l,c)}(this.localStore,this.datastore,e.asyncQueue,t=>Uc(this.syncEngine,t,0),function(){return Vc.D()?new Vc:new Y_}())}createSyncEngine(e,t){return function(s,i,l,c,h,d,p){const E=new Tv(s,i,l,c,h,d);return p&&(E.Qa=!0),E}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await async function(s){const i=re(s);K("RemoteStore","RemoteStore shutting down."),i.L_.add(5),await is(i),i.k_.shutdown(),i.q_.set("Unknown")}(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}jo.provider={build:()=>new jo};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ba{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ya(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ya(this.observer.error,e):Mt("Uncaught Error in snapshot listener:",e.toString()))}Za(){this.muted=!0}Ya(e,t){setTimeout(()=>{this.muted||e(t)},0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fv{constructor(e,t,r,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=s,this.user=Xe.UNAUTHENTICATED,this.clientId=Jo.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,async l=>{K("FirestoreClient","Received user=",l.uid),await this.authCredentialListener(l),this.user=l}),this.appCheckCredentials.start(r,l=>(K("FirestoreClient","Received new app check token=",l),this.appCheckCredentialListener(l,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Nt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const r=ma(t,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function ro(n,e){n.asyncQueue.verifyOperationInProgress(),K("FirestoreClient","Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener(async s=>{r.isEqual(s)||(await Wh(e.localStore,s),r=s)}),e.persistence.setDatabaseDeletedListener(()=>n.terminate()),n._offlineComponents=e}async function qc(n,e){n.asyncQueue.verifyOperationInProgress();const t=await Lv(n);K("FirestoreClient","Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener(r=>Oc(e.remoteStore,r)),n.setAppCheckTokenChangeListener((r,s)=>Oc(e.remoteStore,s)),n._onlineComponents=e}async function Lv(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){K("FirestoreClient","Using user provided OfflineComponentProvider");try{await ro(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!function(s){return s.name==="FirebaseError"?s.code===V.FAILED_PRECONDITION||s.code===V.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11}(t))throw t;Tn("Error using user provided cache. Falling back to memory cache: "+t),await ro(n,new ni)}}else K("FirestoreClient","Using default OfflineComponentProvider"),await ro(n,new ni);return n._offlineComponents}async function ld(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(K("FirestoreClient","Using user provided OnlineComponentProvider"),await qc(n,n._uninitializedComponentsProvider._online)):(K("FirestoreClient","Using default OnlineComponentProvider"),await qc(n,new jo))),n._onlineComponents}function Uv(n){return ld(n).then(e=>e.syncEngine)}async function ri(n){const e=await ld(n),t=e.eventManager;return t.onListen=Iv.bind(null,e.syncEngine),t.onUnlisten=Cv.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=Av.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=Rv.bind(null,e.syncEngine),t}function Bv(n,e,t={}){const r=new Nt;return n.asyncQueue.enqueueAndForget(async()=>function(i,l,c,h,d){const p=new ba({next:T=>{p.Za(),l.enqueueAndForget(()=>ya(i,E));const w=T.docs.has(c);!w&&T.fromCache?d.reject(new G(V.UNAVAILABLE,"Failed to get document because the client is offline.")):w&&T.fromCache&&h&&h.source==="server"?d.reject(new G(V.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):d.resolve(T)},error:T=>d.reject(T)}),E=new va(hi(c.path),p,{includeMetadataChanges:!0,_a:!0});return ga(i,E)}(await ri(n),n.asyncQueue,e,t,r)),r.promise}function qv(n,e,t={}){const r=new Nt;return n.asyncQueue.enqueueAndForget(async()=>function(i,l,c,h,d){const p=new ba({next:T=>{p.Za(),l.enqueueAndForget(()=>ya(i,E)),T.fromCache&&h.source==="server"?d.reject(new G(V.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):d.resolve(T)},error:T=>d.reject(T)}),E=new va(c,p,{includeMetadataChanges:!0,_a:!0});return ga(i,E)}(await ri(n),n.asyncQueue,e,t,r)),r.promise}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cd(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zc=new Map;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ud(n,e,t){if(!t)throw new G(V.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function hd(n,e,t,r){if(e===!0&&r===!0)throw new G(V.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Wc(n){if(!J.isDocumentKey(n))throw new G(V.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function $c(n){if(J.isDocumentKey(n))throw new G(V.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function bi(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":ee()}function et(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new G(V.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=bi(n);throw new G(V.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hc{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new G(V.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=e.host,this.ssl=(t=e.ssl)===null||t===void 0||t;if(this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new G(V.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}hd("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=cd((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new G(V.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new G(V.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new G(V.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,s){return r.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class xi{constructor(e,t,r,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Hc({}),this._settingsFrozen=!1,this._terminateTask="notTerminated"}get app(){if(!this._app)throw new G(V.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new G(V.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Hc(e),e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new ch;switch(r.type){case"firstParty":return new dy(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new G(V.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(t){const r=zc.get(t);r&&(K("ComponentProvider","Removing Datastore"),zc.delete(t),r.terminate())}(this),Promise.resolve()}}function dd(n,e,t,r={}){var s;const i=(n=et(n,xi))._getSettings(),l=`${e}:${t}`;if(i.host!=="firestore.googleapis.com"&&i.host!==l&&Tn("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used."),n._setSettings(Object.assign(Object.assign({},i),{host:l,ssl:!1})),r.mockUserToken){let c,h;if(typeof r.mockUserToken=="string")c=r.mockUserToken,h=Xe.MOCK_USER;else{c=bf(r.mockUserToken,(s=n._app)===null||s===void 0?void 0:s.options.projectId);const d=r.mockUserToken.sub||r.mockUserToken.user_id;if(!d)throw new G(V.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");h=new Xe(d)}n._authCredentials=new cy(new lh(c,h))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zt{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new zt(this.firestore,e,this._query)}}class He{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Dt(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new He(this.firestore,e,this._key)}}class Dt extends zt{constructor(e,t,r){super(e,t,hi(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new He(this.firestore,null,new J(e))}withConverter(e){return new Dt(this.firestore,e,this._path)}}function ut(n,e,...t){if(n=Ne(n),ud("collection","path",e),n instanceof xi){const r=we.fromString(e,...t);return $c(r),new Dt(n,null,r)}{if(!(n instanceof He||n instanceof Dt))throw new G(V.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(we.fromString(e,...t));return $c(r),new Dt(n.firestore,null,r)}}function Ie(n,e,...t){if(n=Ne(n),arguments.length===1&&(e=Jo.newId()),ud("doc","path",e),n instanceof xi){const r=we.fromString(e,...t);return Wc(r),new He(n,null,new J(r))}{if(!(n instanceof He||n instanceof Dt))throw new G(V.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(we.fromString(e,...t));return Wc(r),new He(n.firestore,n instanceof Dt?n.converter:null,new J(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gc{constructor(e=Promise.resolve()){this.Pu=[],this.Iu=!1,this.Tu=[],this.Eu=null,this.du=!1,this.Au=!1,this.Ru=[],this.t_=new Hh(this,"async_queue_retry"),this.Vu=()=>{const r=no();r&&K("AsyncQueue","Visibility state changed to "+r.visibilityState),this.t_.jo()},this.mu=e;const t=no();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.Vu)}get isShuttingDown(){return this.Iu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.fu(),this.gu(e)}enterRestrictedMode(e){if(!this.Iu){this.Iu=!0,this.Au=e||!1;const t=no();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.Vu)}}enqueue(e){if(this.fu(),this.Iu)return new Promise(()=>{});const t=new Nt;return this.gu(()=>this.Iu&&this.Au?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Pu.push(e),this.pu()))}async pu(){if(this.Pu.length!==0){try{await this.Pu[0](),this.Pu.shift(),this.t_.reset()}catch(e){if(!ns(e))throw e;K("AsyncQueue","Operation failed with retryable error: "+e)}this.Pu.length>0&&this.t_.Go(()=>this.pu())}}gu(e){const t=this.mu.then(()=>(this.du=!0,e().catch(r=>{this.Eu=r,this.du=!1;const s=function(l){let c=l.message||"";return l.stack&&(c=l.stack.includes(l.message)?l.stack:l.message+`
`+l.stack),c}(r);throw Mt("INTERNAL UNHANDLED ERROR: ",s),r}).then(r=>(this.du=!1,r))));return this.mu=t,t}enqueueAfterDelay(e,t,r){this.fu(),this.Ru.indexOf(e)>-1&&(t=0);const s=pa.createAndSchedule(this,e,t,r,i=>this.yu(i));return this.Tu.push(s),s}fu(){this.Eu&&ee()}verifyOperationInProgress(){}async wu(){let e;do e=this.mu,await e;while(e!==this.mu)}Su(e){for(const t of this.Tu)if(t.timerId===e)return!0;return!1}bu(e){return this.wu().then(()=>{this.Tu.sort((t,r)=>t.targetTimeMs-r.targetTimeMs);for(const t of this.Tu)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.wu()})}Du(e){this.Ru.push(e)}yu(e){const t=this.Tu.indexOf(e);this.Tu.splice(t,1)}}function Kc(n){return function(t,r){if(typeof t!="object"||t===null)return!1;const s=t;for(const i of r)if(i in s&&typeof s[i]=="function")return!0;return!1}(n,["next","error","complete"])}class vt extends xi{constructor(e,t,r,s){super(e,t,r,s),this.type="firestore",this._queue=new Gc,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new Gc(e),this._firestoreClient=void 0,await e}}}function fd(n,e){const t=typeof n=="object"?n:vu(),r=typeof n=="string"?n:"(default)",s=Lo(t,"firestore").getImmediate({identifier:r});if(!s._initialized){const i=vf("firestore");i&&dd(s,...i)}return s}function or(n){if(n._terminated)throw new G(V.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||zv(n),n._firestoreClient}function zv(n){var e,t,r;const s=n._freezeSettings(),i=function(c,h,d,p){return new Iy(c,h,d,p.host,p.ssl,p.experimentalForceLongPolling,p.experimentalAutoDetectLongPolling,cd(p.experimentalLongPollingOptions),p.useFetchStreams)}(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,s);n._componentsProvider||!((t=s.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=s.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:s.localCache._offlineComponentProvider,_online:s.localCache._onlineComponentProvider}),n._firestoreClient=new Fv(n._authCredentials,n._appCheckCredentials,n._queue,i,n._componentsProvider&&function(c){const h=c==null?void 0:c._online.build();return{_offline:c==null?void 0:c._offline.build(h),_online:h}}(n._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sn{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Sn(qe.fromBase64String(e))}catch(t){throw new G(V.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new Sn(qe.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ar{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new G(V.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Be(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lr{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wi{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new G(V.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new G(V.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(e){return pe(this._lat,e._lat)||pe(this._long,e._long)}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ti{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0}(this._values,e._values)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wv=/^__.*__$/;class $v{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new hn(e,this.data,this.fieldMask,t,this.fieldTransforms):new rs(e,this.data,t,this.fieldTransforms)}}class pd{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new hn(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function md(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ee()}}class xa{constructor(e,t,r,s,i,l){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.vu(),this.fieldTransforms=i||[],this.fieldMask=l||[]}get path(){return this.settings.path}get Cu(){return this.settings.Cu}Fu(e){return new xa(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Mu(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Fu({path:r,xu:!1});return s.Ou(e),s}Nu(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Fu({path:r,xu:!1});return s.vu(),s}Lu(e){return this.Fu({path:void 0,xu:!0})}Bu(e){return si(e,this.settings.methodName,this.settings.ku||!1,this.path,this.settings.qu)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}vu(){if(this.path)for(let e=0;e<this.path.length;e++)this.Ou(this.path.get(e))}Ou(e){if(e.length===0)throw this.Bu("Document fields must not be empty");if(md(this.Cu)&&Wv.test(e))throw this.Bu('Document fields cannot begin and end with "__"')}}class Hv{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||_i(e)}Qu(e,t,r,s=!1){return new xa({Cu:e,methodName:t,qu:r,path:Be.emptyPath(),xu:!1,ku:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function as(n){const e=n._freezeSettings(),t=_i(n._databaseId);return new Hv(n._databaseId,!!e.ignoreUndefinedProperties,t)}function wa(n,e,t,r,s,i={}){const l=n.Qu(i.merge||i.mergeFields?2:0,e,t,s);Aa("Data must be an object, but it was:",l,r);const c=_d(r,l);let h,d;if(i.merge)h=new ft(l.fieldMask),d=l.fieldTransforms;else if(i.mergeFields){const p=[];for(const E of i.mergeFields){const T=ko(e,E,t);if(!l.contains(T))throw new G(V.INVALID_ARGUMENT,`Field '${T}' is specified in your field mask but missing from your input data.`);Ed(p,T)||p.push(T)}h=new ft(p),d=l.fieldTransforms.filter(E=>h.covers(E.field))}else h=null,d=l.fieldTransforms;return new $v(new ht(c),h,d)}class ls extends lr{_toFieldTransform(e){if(e.Cu!==2)throw e.Cu===1?e.Bu(`${this._methodName}() can only appear at the top level of your update data`):e.Bu(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof ls}}class Ta extends lr{_toFieldTransform(e){return new jh(e.path,new $r)}isEqual(e){return e instanceof Ta}}class Ia extends lr{constructor(e,t){super(e),this.$u=t}_toFieldTransform(e){const t=new Kr(e.serializer,Ah(e.serializer,this.$u));return new jh(e.path,t)}isEqual(e){return e instanceof Ia&&this.$u===e.$u}}function gd(n,e,t,r){const s=n.Qu(1,e,t);Aa("Data must be an object, but it was:",s,r);const i=[],l=ht.empty();Pn(r,(h,d)=>{const p=Sa(e,h,t);d=Ne(d);const E=s.Nu(p);if(d instanceof ls)i.push(p);else{const T=cs(d,E);T!=null&&(i.push(p),l.set(p,T))}});const c=new ft(i);return new pd(l,c,s.fieldTransforms)}function yd(n,e,t,r,s,i){const l=n.Qu(1,e,t),c=[ko(e,r,t)],h=[s];if(i.length%2!=0)throw new G(V.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let T=0;T<i.length;T+=2)c.push(ko(e,i[T])),h.push(i[T+1]);const d=[],p=ht.empty();for(let T=c.length-1;T>=0;--T)if(!Ed(d,c[T])){const w=c[T];let C=h[T];C=Ne(C);const R=l.Nu(w);if(C instanceof ls)d.push(w);else{const S=cs(C,R);S!=null&&(d.push(w),p.set(w,S))}}const E=new ft(d);return new pd(p,E,l.fieldTransforms)}function Gv(n,e,t,r=!1){return cs(t,n.Qu(r?4:3,e))}function cs(n,e){if(vd(n=Ne(n)))return Aa("Unsupported field value:",e,n),_d(n,e);if(n instanceof lr)return function(r,s){if(!md(s.Cu))throw s.Bu(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Bu(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)}(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.xu&&e.Cu!==4)throw e.Bu("Nested arrays are not supported");return function(r,s){const i=[];let l=0;for(const c of r){let h=cs(c,s.Lu(l));h==null&&(h={nullValue:"NULL_VALUE"}),i.push(h),l++}return{arrayValue:{values:i}}}(n,e)}return function(r,s){if((r=Ne(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return Ah(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=ke.fromDate(r);return{timestampValue:ei(s.serializer,i)}}if(r instanceof ke){const i=new ke(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:ei(s.serializer,i)}}if(r instanceof wi)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Sn)return{bytesValue:Mh(s.serializer,r._byteString)};if(r instanceof He){const i=s.databaseId,l=r.firestore._databaseId;if(!l.isEqual(i))throw s.Bu(`Document reference is for database ${l.projectId}/${l.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:oa(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof Ti)return function(l,c){return{mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{values:l.toArray().map(h=>{if(typeof h!="number")throw c.Bu("VectorValues must only contain numeric values.");return ra(c.serializer,h)})}}}}}}(r,s);throw s.Bu(`Unsupported field value: ${bi(r)}`)}(n,e)}function _d(n,e){const t={};return uh(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Pn(n,(r,s)=>{const i=cs(s,e.Mu(r));i!=null&&(t[r]=i)}),{mapValue:{fields:t}}}function vd(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof ke||n instanceof wi||n instanceof Sn||n instanceof He||n instanceof lr||n instanceof Ti)}function Aa(n,e,t){if(!vd(t)||!function(s){return typeof s=="object"&&s!==null&&(Object.getPrototypeOf(s)===Object.prototype||Object.getPrototypeOf(s)===null)}(t)){const r=bi(t);throw r==="an object"?e.Bu(n+" a custom object"):e.Bu(n+" "+r)}}function ko(n,e,t){if((e=Ne(e))instanceof ar)return e._internalPath;if(typeof e=="string")return Sa(n,e);throw si("Field path arguments must be of type string or ",n,!1,void 0,t)}const Kv=new RegExp("[~\\*/\\[\\]]");function Sa(n,e,t){if(e.search(Kv)>=0)throw si(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new ar(...e.split("."))._internalPath}catch{throw si(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function si(n,e,t,r,s){const i=r&&!r.isEmpty(),l=s!==void 0;let c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let h="";return(i||l)&&(h+=" (found",i&&(h+=` in field ${r}`),l&&(h+=` in document ${s}`),h+=")"),new G(V.INVALID_ARGUMENT,c+n+h)}function Ed(n,e){return n.some(t=>t.isEqual(e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bd{constructor(e,t,r,s,i){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new He(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new Qv(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(Ii("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class Qv extends bd{data(){return super.data()}}function Ii(n,e){return typeof e=="string"?Sa(n,e):e instanceof ar?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xd(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new G(V.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class Ca{}class Ra extends Ca{}function No(n,e,...t){let r=[];e instanceof Ca&&r.push(e),r=r.concat(t),function(i){const l=i.filter(h=>h instanceof Ai).length,c=i.filter(h=>h instanceof us).length;if(l>1||l>0&&c>0)throw new G(V.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(r);for(const s of r)n=s._apply(n);return n}class us extends Ra{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new us(e,t,r)}_apply(e){const t=this._parse(e);return Td(e._query,t),new zt(e.firestore,e.converter,xo(e._query,t))}_parse(e){const t=as(e.firestore);return function(i,l,c,h,d,p,E){let T;if(d.isKeyField()){if(p==="array-contains"||p==="array-contains-any")throw new G(V.INVALID_ARGUMENT,`Invalid Query. You can't perform '${p}' queries on documentId().`);if(p==="in"||p==="not-in"){Jc(E,p);const w=[];for(const C of E)w.push(Qc(h,i,C));T={arrayValue:{values:w}}}else T=Qc(h,i,E)}else p!=="in"&&p!=="not-in"&&p!=="array-contains-any"||Jc(E,p),T=Gv(c,l,E,p==="in"||p==="not-in");return Oe.create(d,p,T)}(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function wd(n,e,t){const r=e,s=Ii("where",n);return us._create(s,r,t)}class Ai extends Ca{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new Ai(e,t)}_parse(e){const t=this._queryConstraints.map(r=>r._parse(e)).filter(r=>r.getFilters().length>0);return t.length===1?t[0]:_t.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:(function(s,i){let l=s;const c=i.getFlattenedFilters();for(const h of c)Td(l,h),l=xo(l,h)}(e._query,t),new zt(e.firestore,e.converter,xo(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class Si extends Ra{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new Si(e,t)}_apply(e){const t=function(s,i,l){if(s.startAt!==null)throw new G(V.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(s.endAt!==null)throw new G(V.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new Wr(i,l)}(e._query,this._field,this._direction);return new zt(e.firestore,e.converter,function(s,i){const l=s.explicitOrderBy.concat([i]);return new rr(s.path,s.collectionGroup,l,s.filters.slice(),s.limit,s.limitType,s.startAt,s.endAt)}(e._query,t))}}function Do(n,e="asc"){const t=e,r=Ii("orderBy",n);return Si._create(r,t)}function Qc(n,e,t){if(typeof(t=Ne(t))=="string"){if(t==="")throw new G(V.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!vh(e)&&t.indexOf("/")!==-1)throw new G(V.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const r=e.path.child(we.fromString(t));if(!J.isDocumentKey(r))throw new G(V.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return gc(n,new J(r))}if(t instanceof He)return gc(n,t._key);throw new G(V.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${bi(t)}.`)}function Jc(n,e){if(!Array.isArray(n)||n.length===0)throw new G(V.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Td(n,e){const t=function(s,i){for(const l of s)for(const c of l.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null}(n.filters,function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(e.op));if(t!==null)throw t===e.op?new G(V.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new G(V.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class Id{convertValue(e,t="none"){switch(An(e)){case 0:return null;case 1:return e.booleanValue;case 2:return je(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(In(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw ee()}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const r={};return Pn(e,(s,i)=>{r[s]=this.convertValue(i,t)}),r}convertVectorValue(e){var t,r,s;const i=(s=(r=(t=e.fields)===null||t===void 0?void 0:t.value.arrayValue)===null||r===void 0?void 0:r.values)===null||s===void 0?void 0:s.map(l=>je(l.doubleValue));return new Ti(i)}convertGeoPoint(e){return new wi(je(e.latitude),je(e.longitude))}convertArray(e,t){return(e.values||[]).map(r=>this.convertValue(r,t))}convertServerTimestamp(e,t){switch(t){case"previous":const r=Zo(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(qr(e));default:return null}}convertTimestamp(e){const t=ln(e);return new ke(t.seconds,t.nanos)}convertDocumentKey(e,t){const r=we.fromString(e);_e(zh(r));const s=new Qn(r.get(1),r.get(3)),i=new J(r.popFirst(5));return s.isEqual(t)||Mt(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Pa(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bn{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class ja extends bd{constructor(e,t,r,s,i,l){super(e,t,r,s,l),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new Mr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const r=this._document.data.field(Ii("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}}class Mr extends ja{data(e={}){return super.data(e)}}class ka{constructor(e,t,r,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new Bn(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(r=>{e.call(t,new Mr(this._firestore,this._userDataWriter,r.key,r,new Bn(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new G(V.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(s,i){if(s._snapshot.oldDocs.isEmpty()){let l=0;return s._snapshot.docChanges.map(c=>{const h=new Mr(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Bn(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);return c.doc,{type:"added",doc:h,oldIndex:-1,newIndex:l++}})}{let l=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(c=>i||c.type!==3).map(c=>{const h=new Mr(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Bn(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);let d=-1,p=-1;return c.type!==0&&(d=l.indexOf(c.doc.key),l=l.delete(c.doc.key)),c.type!==1&&(l=l.add(c.doc),p=l.indexOf(c.doc.key)),{type:Jv(c.type),doc:h,oldIndex:d,newIndex:p}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}}function Jv(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ee()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yv(n){n=et(n,He);const e=et(n.firestore,vt);return Bv(or(e),n._key).then(t=>Sd(e,n,t))}class Na extends Id{constructor(e){super(),this.firestore=e}convertBytes(e){return new Sn(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new He(this.firestore,null,t)}}function Ad(n){n=et(n,zt);const e=et(n.firestore,vt),t=or(e),r=new Na(e);return xd(n._query),qv(t,n._query).then(s=>new ka(e,r,n,s))}function Bs(n,e,t){n=et(n,He);const r=et(n.firestore,vt),s=Pa(n.converter,e,t);return cr(r,[wa(as(r),"setDoc",n._key,s,n.converter!==null,t).toMutation(n._key,at.none())])}function Cn(n,e,t,...r){n=et(n,He);const s=et(n.firestore,vt),i=as(s);let l;return l=typeof(e=Ne(e))=="string"||e instanceof ar?yd(i,"updateDoc",n._key,e,t,r):gd(i,"updateDoc",n._key,e),cr(s,[l.toMutation(n._key,at.exists(!0))])}function Wt(n){return cr(et(n.firestore,vt),[new gi(n._key,at.none())])}function $t(n,e){const t=et(n.firestore,vt),r=Ie(n),s=Pa(n.converter,e);return cr(t,[wa(as(n.firestore),"addDoc",r._key,s,n.converter!==null,{}).toMutation(r._key,at.exists(!1))]).then(()=>r)}function hs(n,...e){var t,r,s;n=Ne(n);let i={includeMetadataChanges:!1,source:"default"},l=0;typeof e[l]!="object"||Kc(e[l])||(i=e[l],l++);const c={includeMetadataChanges:i.includeMetadataChanges,source:i.source};if(Kc(e[l])){const E=e[l];e[l]=(t=E.next)===null||t===void 0?void 0:t.bind(E),e[l+1]=(r=E.error)===null||r===void 0?void 0:r.bind(E),e[l+2]=(s=E.complete)===null||s===void 0?void 0:s.bind(E)}let h,d,p;if(n instanceof He)d=et(n.firestore,vt),p=hi(n._key.path),h={next:E=>{e[l]&&e[l](Sd(d,n,E))},error:e[l+1],complete:e[l+2]};else{const E=et(n,zt);d=et(E.firestore,vt),p=E._query;const T=new Na(d);h={next:w=>{e[l]&&e[l](new ka(d,T,E,w))},error:e[l+1],complete:e[l+2]},xd(n._query)}return function(T,w,C,R){const S=new ba(R),N=new va(w,S,C);return T.asyncQueue.enqueueAndForget(async()=>ga(await ri(T),N)),()=>{S.Za(),T.asyncQueue.enqueueAndForget(async()=>ya(await ri(T),N))}}(or(d),p,c,h)}function cr(n,e){return function(r,s){const i=new Nt;return r.asyncQueue.enqueueAndForget(async()=>Pv(await Uv(r),s,i)),i.promise}(or(n),e)}function Sd(n,e,t){const r=t.docs.get(e._key),s=new Na(n);return new ja(n,s,e._key,r,new Bn(t.hasPendingWrites,t.fromCache),e.converter)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cd{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=as(e)}set(e,t,r){this._verifyNotCommitted();const s=so(e,this._firestore),i=Pa(s.converter,t,r),l=wa(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,r);return this._mutations.push(l.toMutation(s._key,at.none())),this}update(e,t,r,...s){this._verifyNotCommitted();const i=so(e,this._firestore);let l;return l=typeof(t=Ne(t))=="string"||t instanceof ar?yd(this._dataReader,"WriteBatch.update",i._key,t,r,s):gd(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(l.toMutation(i._key,at.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=so(e,this._firestore);return this._mutations=this._mutations.concat(new gi(t._key,at.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new G(V.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function so(n,e){if((n=Ne(n)).firestore!==e)throw new G(V.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vo(){return new ls("deleteField")}function Ht(){return new Ta("serverTimestamp")}function Oo(n){return new Ia("increment",n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rd(n){return or(n=et(n,vt)),new Cd(n,e=>cr(n,e))}(function(e,t=!0){(function(s){nr=s})(er),Gn(new En("firestore",(r,{instanceIdentifier:s,options:i})=>{const l=r.getProvider("app").getImmediate(),c=new vt(new uy(r.getProvider("auth-internal")),new py(r.getProvider("app-check-internal")),function(d,p){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new G(V.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Qn(d.options.projectId,p)}(l,s),l);return i=Object.assign({useFetchStreams:t},i),c._setSettings(i),c},"PUBLIC").setMultipleInstances(!0)),on(hc,"4.7.3",e),on(hc,"4.7.3","esm2017")})();const Rn=Object.freeze(Object.defineProperty({__proto__:null,AbstractUserDataWriter:Id,Bytes:Sn,CollectionReference:Dt,DocumentReference:He,DocumentSnapshot:ja,FieldPath:ar,FieldValue:lr,Firestore:vt,FirestoreError:G,GeoPoint:wi,Query:zt,QueryCompositeFilterConstraint:Ai,QueryConstraint:Ra,QueryDocumentSnapshot:Mr,QueryFieldFilterConstraint:us,QueryOrderByConstraint:Si,QuerySnapshot:ka,SnapshotMetadata:Bn,Timestamp:ke,VectorValue:Ti,WriteBatch:Cd,_AutoId:Jo,_ByteString:qe,_DatabaseId:Qn,_DocumentKey:J,_EmptyAuthCredentialsProvider:ch,_FieldPath:Be,_cast:et,_logWarn:Tn,_validateIsNotUsedTogether:hd,addDoc:$t,collection:ut,connectFirestoreEmulator:dd,deleteDoc:Wt,deleteField:Vo,doc:Ie,ensureFirestoreConfigured:or,executeWrite:cr,getDoc:Yv,getDocs:Ad,getFirestore:fd,increment:Oo,onSnapshot:hs,orderBy:Do,query:No,serverTimestamp:Ht,setDoc:Bs,updateDoc:Cn,where:wd,writeBatch:Rd},Symbol.toStringTag,{value:"Module"})),Xv={apiKey:"AIzaSyDBVuYPQCbXNo6Z12Ml2zcWwFiG2sz34YI",authDomain:"hotelbar-df17e.firebaseapp.com",projectId:"hotelbar-df17e",storageBucket:"hotelbar-df17e.firebasestorage.app",messagingSenderId:"929058001004",appId:"1:929058001004:web:746801cdfbfa709ecf8849",measurementId:"G-4XRW4E7LEB"},Pd=_u(Xv),ae=fd(Pd),Hn=iy(Pd),le={PRODUITS:"boutique_produits",VENTES:"boutique_ventes",DEPENSES:"boutique_depenses",CAISSE:"boutique_caisse",INVESTISSEMENTS:"boutique_investissements",MARGES:"boutique_marges",NOTES:"boutique_notes",REAPPROS:"boutique_reappros"},ii=Object.freeze(Object.defineProperty({__proto__:null,COLLECTIONS:le,auth:Hn,db:ae},Symbol.toStringTag,{value:"Module"})),Zv={"auth/invalid-credential":"E-mail ou mot de passe incorrect.","auth/wrong-password":"E-mail ou mot de passe incorrect.","auth/user-not-found":"Aucun compte avec cet e-mail. Utilise « Créer mon compte ».","auth/invalid-email":"Cette adresse e-mail n'est pas valide.","auth/email-already-in-use":"Un compte existe déjà avec cet e-mail : connecte-toi.","auth/weak-password":"Mot de passe trop court (6 caractères minimum).","auth/too-many-requests":"Trop de tentatives. Réessaie dans quelques minutes.","auth/network-request-failed":"Pas de connexion internet.","auth/operation-not-allowed":"La connexion par e-mail n'est pas activée dans Firebase (Authentication → Sign-in method → E-mail/Mot de passe)."};function eE(){const[n,e]=k.useState("login"),[t,r]=k.useState(""),[s,i]=k.useState(""),[l,c]=k.useState(""),[h,d]=k.useState(!1),[p,E]=k.useState(null),T=R=>E({ok:!1,texte:Zv[R.code]||"Erreur : "+(R.code||R.message)}),w=async R=>{if(R.preventDefault(),E(null),n==="signup"&&s!==l)return E({ok:!1,texte:"Les deux mots de passe sont différents."});d(!0);try{n==="login"?await Wm(Hn,t.trim(),s):await zm(Hn,t.trim(),s)}catch(S){T(S)}d(!1)},C=async()=>{if(E(null),!t.trim())return E({ok:!1,texte:"Entre d'abord ton e-mail ci-dessus."});try{await qm(Hn,t.trim()),E({ok:!0,texte:"E-mail envoyé : clique sur le lien reçu pour choisir un nouveau mot de passe."})}catch(R){T(R)}};return a.jsx("div",{className:"login-wrap",children:a.jsxs("form",{className:"login-card",onSubmit:w,children:[a.jsx("div",{className:"brand-orb",style:{margin:"0 auto 14px",width:62,height:62,fontSize:30,borderRadius:22},children:"🛍"}),a.jsx("div",{className:"login-title",children:"Ma Boutique"}),a.jsx("div",{className:"login-sub",children:"Lomé · Togo 🇹🇬"}),a.jsxs("div",{className:"field",style:{marginBottom:12},children:[a.jsx("label",{children:"E-mail"}),a.jsx("input",{type:"email",value:t,onChange:R=>r(R.target.value),autoComplete:"username",placeholder:"ton@email.com",required:!0})]}),a.jsxs("div",{className:"field",style:{marginBottom:12},children:[a.jsx("label",{children:"Mot de passe"}),a.jsx("input",{type:"password",value:s,onChange:R=>i(R.target.value),autoComplete:n==="login"?"current-password":"new-password",required:!0,minLength:6})]}),n==="signup"&&a.jsxs("div",{className:"field",style:{marginBottom:12},children:[a.jsx("label",{children:"Confirmer le mot de passe"}),a.jsx("input",{type:"password",value:l,onChange:R=>c(R.target.value),autoComplete:"new-password",required:!0,minLength:6})]}),p&&a.jsx("div",{style:{margin:"4px 0 12px",padding:"10px 14px",borderRadius:12,fontSize:12,fontWeight:600,background:p.ok?"var(--em-g)":"var(--coral-g)",color:p.ok?"var(--em-d)":"var(--coral)"},children:p.texte}),a.jsx("button",{className:"btn btn-em",type:"submit",disabled:h,style:{width:"100%",marginBottom:12},children:h?"…":n==="login"?"Se connecter":"Créer mon compte"}),a.jsx("div",{className:"login-links",children:n==="login"?a.jsxs(a.Fragment,{children:[a.jsx("button",{type:"button",onClick:C,children:"Mot de passe oublié ?"}),a.jsx("button",{type:"button",onClick:()=>{e("signup"),E(null)},children:"Créer mon compte"})]}):a.jsx("button",{type:"button",onClick:()=>{e("login"),E(null)},children:"← J'ai déjà un compte"})})]})})}const U=n=>Number(n||0).toLocaleString("fr-FR"),lt=()=>new Date().toISOString().slice(0,10),Yc=()=>new Date().toTimeString().slice(0,5),Lt=n=>(n==null?void 0:n.slice(0,7))||"",Re=()=>lt().slice(0,7),jd=14,kd=(n=jd)=>{const[e,t]=Re().split("-").map(Number),r=new Date(e,t-n,1);return`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-01`},tE=["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"],Fe=n=>{if(!n)return"";const[e,t]=n.split("-");return tE[+t-1]+" "+e},Xc=["#0ea56b","#f0a500","#6366f1","#ff5a5f","#0ea5e9","#ec4899"],Nd=["🥇","🥈","🥉"],Da=["Boissons","Biscuits","Eau","Chaussures/Talons","Sacs","Vêtements","Parfums","Masques","Déodorants","Mouchoirs","Crédit téléphonique","Autre"],nE=["Loyer","Transport","Électricité/Eau","Réapprovisionnement","Personnel","Autre"];function dn(n,e="createdAt",t=null){const[r,s]=k.useState([]),[i,l]=k.useState(!0);return k.useEffect(()=>{const c=t?No(ut(ae,n),wd("date",">=",t),Do("date","desc")):No(ut(ae,n),Do(e,"desc")),h=hs(c,d=>{let p=d.docs.map(E=>({id:E.id,...E.data()}));n==="boutique_produits"&&(p=p.sort((E,T)=>{const w=(E.cat||"").localeCompare(T.cat||"","fr");return w!==0?w:(E.nom||"").localeCompare(T.nom||"","fr")})),s(p),l(!1)},d=>{console.error("Firebase error:",d),(d==null?void 0:d.code)==="permission-denied"&&window.dispatchEvent(new CustomEvent("firebase-denied")),l(!1)});return()=>h()},[n,t]),{data:r,loading:i}}function rE(){const[n,e]=k.useState({});return k.useEffect(()=>{const s=hs(ut(ae,le.NOTES),i=>{const l={};i.docs.forEach(c=>{l[c.id]=c.data().texte||""}),e(l)});return()=>s()},[]),{notes:n,setNote:async(s,i)=>{const{setDoc:l}=await pt(async()=>{const{setDoc:c}=await Promise.resolve().then(()=>Rn);return{setDoc:c}},void 0);await l(Ie(ae,le.NOTES,s),{texte:i})},deleteNote:async s=>{const{deleteDoc:i}=await pt(async()=>{const{deleteDoc:l}=await Promise.resolve().then(()=>Rn);return{deleteDoc:l}},void 0);await i(Ie(ae,le.NOTES,s))}}}function sE(){const{data:n,loading:e}=dn(le.REAPPROS,"createdAt");return{reappros:n,loading:e,addReappro:async s=>{await $t(ut(ae,le.REAPPROS),{...s,createdAt:Ht()})},deleteReappro:async s=>{await Wt(Ie(ae,le.REAPPROS,s))}}}function Va(){const[n,e]=k.useState({}),[t,r]=k.useState(!0),s={Boissons:40,Eau:70,Biscuits:20,"Chaussures/Talons":20,Sacs:20,Vêtements:20,Parfums:20,Masques:20,Déodorants:20,Mouchoirs:20,"Crédit téléphonique":0,Autre:20};return k.useEffect(()=>{const l=hs(ut(ae,le.MARGES),c=>{const h={...s};c.docs.forEach(d=>{h[d.id]=d.data().pct??h[d.id]??20}),e(h),r(!1)});return()=>l()},[]),{marges:n,loading:t,setMarge:async(l,c)=>{const{setDoc:h}=await pt(async()=>{const{setDoc:d}=await Promise.resolve().then(()=>Rn);return{setDoc:d}},void 0);await h(Ie(ae,le.MARGES,l),{pct:Number(c)||0})},DEFAULT_MARGES:s}}function iE(){const{data:n,loading:e}=dn(le.INVESTISSEMENTS,"createdAt");return{investissements:n,loading:e,addInvestissement:async i=>{await $t(ut(ae,le.INVESTISSEMENTS),{...i,montant:Number(i.montant)||0,rembourse:0,createdAt:Ht()})},updateRembourse:async(i,l)=>{await Cn(Ie(ae,le.INVESTISSEMENTS,i),{rembourse:Number(l)||0})},deleteInvestissement:async i=>{await Wt(Ie(ae,le.INVESTISSEMENTS,i))}}}function kn(){const{data:n,loading:e}=dn(le.PRODUITS,"nom");return{produits:n,loading:e,addProduit:async l=>{await $t(ut(ae,le.PRODUITS),{...l,stock:Number(l.stock)||0,seuil:Number(l.seuil)||5,prix:Number(l.prix)||0,createdAt:Ht()})},updateStock:async(l,c)=>{await Cn(Ie(ae,le.PRODUITS,l),{stock:c})},updateProduit:async(l,c)=>{await Cn(Ie(ae,le.PRODUITS,l),c)},deleteProduit:async l=>{await Wt(Ie(ae,le.PRODUITS,l))}}}function ur(n=kd()){const{data:e,loading:t}=dn(le.VENTES,"createdAt",n);return{ventes:k.useMemo(()=>n?[...e].sort((l,c)=>(c.date||"").localeCompare(l.date||"")||(c.heure||"").localeCompare(l.heure||"")):e,[e,n]),loading:t,addVente:async l=>{await $t(ut(ae,le.VENTES),{...l,createdAt:Ht()})},deleteVente:async l=>{await Wt(Ie(ae,le.VENTES,l))}}}function Dd(n=[],e=[]){const[t,r]=k.useState({}),[s,i]=k.useState({}),[l,c]=k.useState(!0);k.useEffect(()=>{const R=hs(ut(ae,le.CAISSE),S=>{const N={},q={};S.docs.forEach(D=>{const $=D.data();"report"in $&&(N[D.id]=Number($.report)||0),$.objectif&&(q[D.id]=Number($.objectif)||0)}),r(N),i(q),c(!1)});return()=>R()},[]);const h=async(R,S)=>{await Bs(Ie(ae,le.CAISSE,R),{report:Number(S)||0},{merge:!0})},d=async R=>{await Bs(Ie(ae,le.CAISSE,R),{report:Vo()},{merge:!0})},p=async(R,S)=>{const N=Number(S)||0;await Bs(Ie(ae,le.CAISSE,R),{objectif:N>0?N:Vo()},{merge:!0})},E=R=>{const S=Object.keys(s).filter(N=>N<=R).sort();return S.length?s[S[S.length-1]]:0},T=R=>!(R in s),{getReport:w,isAuto:C}=k.useMemo(()=>{const R={},S=(j,W,x)=>{const _=(j||"").slice(0,7);_&&(R[_]||(R[_]={rev:0,dep:0}),R[_][W]+=x||0)};n.forEach(j=>S(j.date,"rev",j.total)),e.forEach(j=>S(j.date,"dep",j.montant));const N=[...Object.keys(R),...Object.keys(t)].sort()[0],q=j=>{const[W,x]=j.split("-").map(Number),_=new Date(W,x-2,1);return`${_.getFullYear()}-${String(_.getMonth()+1).padStart(2,"0")}`},D={},$=j=>{if(j in t)return t[j];if(!N||j<=N)return 0;if(D[j]!==void 0)return D[j];const W=q(j),x=R[W]||{rev:0,dep:0};return D[j]=$(W)+x.rev-x.dep};return{getReport:$,isAuto:j=>!(j in t)}},[t,n,e]);return{reports:t,loading:l,setReport:h,resetReport:d,getReport:w,isAuto:C,setObjectif:p,getObjectif:E,isObjectifAuto:T}}function Oa(n=kd()){const{data:e,loading:t}=dn(le.DEPENSES,"createdAt",n);return{depenses:e,loading:t,addDepense:async i=>{await $t(ut(ae,le.DEPENSES),{...i,montant:Number(i.montant)||0,createdAt:Ht()})},deleteDepense:async i=>{await Wt(Ie(ae,le.DEPENSES,i))}}}const oE=[{id:"dashboard",icon:"📊",label:"Tableau de bord",group:"Principal"},{id:"ventes",icon:"💰",label:"Ventes",group:null},{id:"stocks",icon:"📦",label:"Stocks",group:"Gestion"},{id:"depenses",icon:"💸",label:"Dépenses",group:null},{id:"historique",icon:"📅",label:"Historique",group:null},{id:"investissements",icon:"💡",label:"Investissements",group:null},{id:"marges",icon:"💹",label:"Marges",group:null},{id:"classement",icon:"🏆",label:"Classement",group:null},{id:"sauvegarde",icon:"💾",label:"Sauvegarde",group:null},{id:"aeroport",icon:"✈️",label:"Boutique aéroport",group:"Autre boutique"}];function aE({page:n,setPage:e,open:t,onClose:r,user:s}){const{produits:i}=kn(),l=i.filter(c=>c.stock<=c.seuil).length;return a.jsxs(a.Fragment,{children:[a.jsx("div",{className:`bg-ov ${t?"open":""}`,onClick:r}),a.jsxs("aside",{className:`sidebar ${t?"open":""}`,children:[a.jsxs("div",{className:"brand",children:[a.jsx("div",{className:"brand-orb",children:"🛍"}),a.jsxs("div",{children:[a.jsx("div",{className:"brand-name",children:"Ma Boutique"}),a.jsx("div",{className:"brand-city",children:"Lomé · Togo 🇹🇬"})]})]}),oE.map(({id:c,icon:h,label:d,group:p})=>a.jsxs("div",{children:[p&&a.jsx("div",{className:"nav-group",children:p}),a.jsxs("button",{className:`nav-btn ${n===c?"active":""}`,onClick:()=>{e(c),r()},children:[a.jsx("span",{className:"ni",children:h}),d]})]},c)),a.jsxs("div",{className:"sidebar-foot",children:[a.jsx("div",{className:"sb-date",children:new Date().toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"})}),a.jsx("div",{style:{display:"flex",alignItems:"center",gap:6,marginTop:6},children:a.jsx("span",{className:"live-dot",children:"Temps réel"})}),l>0&&a.jsxs("div",{className:"sb-badge",children:["⚠ ",l," alerte",l>1?"s":""]}),s&&a.jsxs("div",{style:{marginTop:12},children:[a.jsxs("div",{style:{fontSize:11,color:"var(--text3)",wordBreak:"break-all",marginBottom:6},children:["👤 ",s.email]}),a.jsx("button",{className:"btn btn-outline btn-xs",onClick:()=>Km(Hn),children:"Se déconnecter"})]})]})]})]})}function Te({icon:n,label:e,value:t,sub:r,colorClass:s="c0"}){return a.jsxs("div",{className:`stat-card ${s}`,children:[n&&a.jsx("div",{className:"stat-icon",children:n}),a.jsx("div",{className:"stat-label",children:e}),a.jsx("div",{className:"stat-value",children:t}),r&&a.jsx("div",{className:"stat-sub",children:r})]})}function Ve({title:n,action:e,children:t,noPad:r=!1}){return a.jsxs("div",{className:"scard",style:r?{padding:0,overflow:"hidden"}:{},children:[n&&a.jsxs("div",{className:"scard-head",style:r?{padding:"16px 20px 0"}:{},children:[a.jsx("div",{className:"scard-title",children:n}),e]}),t]})}function Gt(){return a.jsx("div",{className:"spinner-wrap",children:a.jsx("div",{className:"spinner"})})}function ct({icon:n="📭",text:e="Aucune donnée"}){return a.jsxs("div",{className:"empty",children:[a.jsx("div",{className:"ei",children:n}),a.jsx("p",{children:e})]})}function Vd({value:n,max:e,color:t}){const r=Math.min(100,Math.round(n/Math.max(e,1)*100));return a.jsx("div",{className:"prog-track",children:a.jsx("div",{className:"prog-fill",style:{width:r+"%",background:t}})})}function Zc({data:n}){const e=n.length?Math.max(...n.map(t=>t.value)):1;return n.length?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"chart-area",children:n.map(({label:t,value:r},s)=>a.jsx("div",{className:"chart-col",children:a.jsx("div",{className:"chart-bar","data-v":r,style:{background:Xc[s%Xc.length],height:Math.round(r/e*90)+10+"px"}})},s))}),a.jsx("div",{style:{display:"flex",gap:6,marginTop:10},children:n.map(({label:t},r)=>a.jsx("div",{className:"chart-lbl",style:{flex:1},title:t,children:t.split(" ")[0]},r))})]}):a.jsx("div",{style:{color:"var(--text3)",fontSize:13,padding:"20px 0"},children:"Aucune vente ce mois"})}function me({label:n,children:e}){return a.jsxs("div",{className:"field",children:[a.jsx("label",{children:n}),e]})}const Ir=15;function eu({days:n,top4:e,maxDay:t}){const r=s=>{if(s===0)return{bg:"var(--bg)",text:"var(--text3)",border:"var(--border2)"};if(s<1e3)return{bg:"rgba(232,69,69,.1)",text:"var(--coral)",border:"rgba(232,69,69,.2)"};if(s<2e3)return{bg:"rgba(240,165,0,.13)",text:"#8a5c00",border:"rgba(240,165,0,.25)"};const i=Math.min(.9,.18+(s-2e3)/Math.max(t-2e3,1)*.72);return{bg:`rgba(14,165,107,${i.toFixed(2)})`,text:i>.45?"#fff":"var(--em-d)",border:`rgba(14,165,107,${Math.min(1,i+.15).toFixed(2)})`}};return a.jsxs(a.Fragment,{children:[a.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:6},children:n.map(({day:s,total:i,rest:l,pending:c})=>{const h=e.includes(s);if(l||c)return a.jsxs("div",{title:l?"Mercredi — jour de repos":"Aujourd'hui — en cours",style:{width:52,borderRadius:10,padding:"8px 4px",textAlign:"center",background:l?"#e9ece9":"var(--bg)",border:l?"1.5px dashed #c9cfc9":"1.5px dashed var(--border)"},children:[a.jsx("div",{style:{fontSize:10,color:"#9aa39b",fontWeight:600,marginBottom:4},children:s}),a.jsx("div",{style:{fontSize:9,fontWeight:700,color:"#9aa39b"},children:l?"Repos":"en cours"})]},s);const{bg:d,text:p,border:E}=i===0?{bg:"rgba(232,69,69,.14)",text:"var(--coral)",border:"rgba(232,69,69,.32)"}:r(i);return a.jsxs("div",{title:i>0?U(i)+" FCFA":"Aucune vente (jour travaillé)",style:{width:52,borderRadius:10,background:d,border:h?"2px solid var(--em)":`1.5px solid ${E}`,padding:"8px 4px",textAlign:"center",transition:"all .2s",boxShadow:h?"0 4px 12px rgba(14,165,107,.25)":"none",cursor:"default"},children:[a.jsx("div",{style:{fontSize:10,color:i===0?"var(--text3)":p,fontWeight:600,marginBottom:4,opacity:.8},children:s}),a.jsx("div",{style:{fontSize:10,fontWeight:800,color:p,fontFamily:"Nunito,sans-serif",lineHeight:1.2},children:i>0?U(i):"0"}),h&&i>0&&a.jsx("div",{style:{fontSize:9,marginTop:3},children:"🏆"})]},s)})}),(()=>{const s=n.filter(d=>!d.rest&&!d.pending),i=s.filter(d=>d.total<1e3).length,l=s.filter(d=>d.total>=1e3&&d.total<2e3).length,c=n.filter(d=>d.rest).length,h=s.filter(d=>d.total>=2e3).length;return a.jsxs("div",{style:{marginTop:14,display:"flex",flexDirection:"column",gap:8},children:[a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[a.jsxs("span",{style:{display:"flex",alignItems:"center",gap:6,background:"rgba(232,69,69,.08)",border:"1px solid rgba(232,69,69,.2)",borderRadius:8,padding:"4px 10px"},children:[a.jsx("span",{style:{width:10,height:10,borderRadius:2,background:"rgba(232,69,69,.4)",display:"inline-block"}}),a.jsxs("span",{style:{fontSize:11,color:"var(--coral)",fontWeight:700},children:[i," jour",i>1?"s":""]}),a.jsx("span",{style:{fontSize:10,color:"var(--text3)"},children:"< 1 000 FCFA (dont 0)"})]}),a.jsxs("span",{style:{display:"flex",alignItems:"center",gap:6,background:"rgba(240,165,0,.08)",border:"1px solid rgba(240,165,0,.2)",borderRadius:8,padding:"4px 10px"},children:[a.jsx("span",{style:{width:10,height:10,borderRadius:2,background:"rgba(240,165,0,.5)",display:"inline-block"}}),a.jsxs("span",{style:{fontSize:11,color:"#8a5c00",fontWeight:700},children:[l," jour",l>1?"s":""]}),a.jsx("span",{style:{fontSize:10,color:"var(--text3)"},children:"1 000 – 2 000 FCFA"})]}),a.jsxs("span",{style:{display:"flex",alignItems:"center",gap:6,background:"rgba(14,165,107,.08)",border:"1px solid rgba(14,165,107,.2)",borderRadius:8,padding:"4px 10px"},children:[a.jsx("span",{style:{width:10,height:10,borderRadius:2,background:"rgba(14,165,107,.6)",display:"inline-block"}}),a.jsxs("span",{style:{fontSize:11,color:"var(--em-d)",fontWeight:700},children:[h," jour",h>1?"s":""]}),a.jsx("span",{style:{fontSize:10,color:"var(--text3)"},children:"> 2 000 FCFA"})]})]}),a.jsxs("div",{style:{fontSize:10,color:"var(--text3)"},children:["🏆 Top 4 jours · ",s.length," jour",s.length>1?"s":""," d'ouverture · ",c," mercredi",c>1?"s":""," de repos (grisé",c>1?"s":"",")"]})]})})()]})}function tu({m:n,getReport:e,setReport:t,resetReport:r,isAuto:s,caisse:i}){const[l,c]=k.useState(!1),[h,d]=k.useState(""),p=e(n);return a.jsxs("div",{style:{background:"linear-gradient(135deg,#fff1b8 0%,#ffe08a 50%,#fff9e0 100%)",border:"1.5px solid rgba(240,165,0,.3)",borderRadius:24,padding:"18px 22px",marginBottom:20,display:"flex",alignItems:"center",gap:12,flexWrap:"wrap",boxShadow:"0 14px 34px rgba(240,165,0,.22), inset 0 1px 0 rgba(255,255,255,.7)"},children:[a.jsx("div",{style:{fontSize:24},children:"💼"}),a.jsxs("div",{style:{flex:1},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#8a5c00",textTransform:"uppercase",letterSpacing:".05em",marginBottom:6},children:"Report du mois précédent"}),l?a.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[a.jsx("input",{type:"number",value:h,onChange:E=>d(E.target.value),placeholder:"Montant en FCFA",autoFocus:!0,style:{width:150,padding:"6px 10px",borderRadius:8,border:"1.5px solid #f0a500",fontFamily:"Lexend,sans-serif",fontSize:13}}),a.jsx("button",{className:"btn btn-gold btn-sm",onClick:async()=>{await t(n,h),c(!1)},children:"✔ Enregistrer"}),a.jsx("button",{className:"btn btn-outline btn-sm",onClick:()=>c(!1),children:"Annuler"})]}):a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[a.jsxs("span",{style:{fontFamily:"Nunito,sans-serif",fontWeight:900,fontSize:20,color:p>0?"#8a5c00":"var(--text3)"},children:[U(p)," FCFA"]}),a.jsx("span",{style:{fontSize:10,fontWeight:700,color:"#8a5c00",background:"rgba(255,255,255,.6)",border:"1px solid rgba(240,165,0,.3)",borderRadius:99,padding:"2px 9px"},children:s(n)?"⚙️ auto · caisse du mois précédent":"✍️ saisi à la main"}),a.jsx("button",{onClick:()=>{d(p),c(!0)},style:{background:"rgba(240,165,0,.15)",color:"#8a5c00",border:"1px solid rgba(240,165,0,.3)",borderRadius:7,padding:"4px 12px",fontSize:11,fontWeight:600,cursor:"pointer"},children:"✏️ Modifier"}),!s(n)&&a.jsx("button",{onClick:()=>r(n),title:"Revenir à la caisse du mois précédent",style:{background:"rgba(255,255,255,.6)",color:"#8a5c00",border:"1px solid rgba(240,165,0,.3)",borderRadius:7,padding:"4px 12px",fontSize:11,fontWeight:600,cursor:"pointer"},children:"↺ Auto"})]})]}),a.jsxs("div",{style:{textAlign:"right"},children:[a.jsx("div",{style:{fontSize:10,color:"#8a5c00",fontWeight:600,textTransform:"uppercase",marginBottom:2},children:"Caisse totale"}),a.jsxs("div",{style:{fontFamily:"Nunito,sans-serif",fontWeight:900,fontSize:20,color:i>=0?"var(--em-d)":"var(--coral)"},children:[U(i)," FCFA"]}),a.jsx("div",{style:{fontSize:10,color:"var(--text3)"},children:"report + revenus - dépenses"})]})]})}function nu({m:n,total:e,getObjectif:t,setObjectif:r,isObjectifAuto:s}){const[i,l]=k.useState(!1),[c,h]=k.useState(""),d=t(n),p=d>0?Math.round(e/d*100):0,E=d>0&&e>=d;let T=0;if(n===Re()){const[S,N]=n.split("-").map(Number),q=new Date(S,N,0).getDate();for(let D=new Date().getDate();D<=q;D++)new Date(S,N-1,D).getDay()!==3&&T++}const w=Math.max(0,d-e),C=T>0?Math.ceil(w/T):0,R=E?"linear-gradient(90deg,#f0a500,#ffd44a)":"linear-gradient(90deg,var(--em),var(--em2))";return a.jsxs("div",{style:{background:"rgba(255,255,255,.82)",border:"1.5px solid var(--border)",borderRadius:24,padding:"18px 22px",marginBottom:20,boxShadow:"var(--shadow-sm)"},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap",marginBottom:12},children:[a.jsx("span",{style:{fontSize:22},children:E?"🏆":"🎯"}),a.jsxs("div",{style:{fontFamily:"Nunito,sans-serif",fontWeight:800,fontSize:14,color:"var(--em-dd)",flex:1},children:["Objectif de ventes — ",Fe(n)]}),i?a.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[a.jsx("input",{type:"number",value:c,autoFocus:!0,placeholder:"Objectif en FCFA",onChange:S=>h(S.target.value),style:{width:160,padding:"7px 12px"}}),a.jsx("button",{className:"btn btn-em btn-sm",onClick:async()=>{await r(n,c),l(!1)},children:"✔ Enregistrer"}),d>0&&!s(n)&&a.jsx("button",{className:"btn btn-del btn-sm",onClick:async()=>{await r(n,0),l(!1)},children:"Retirer"}),a.jsx("button",{className:"btn btn-outline btn-sm",onClick:()=>l(!1),children:"Annuler"})]}):a.jsxs("button",{className:"btn btn-outline btn-sm",onClick:()=>{h(d||""),l(!0)},children:["✏️ ",d>0?"Modifier":"Définir un objectif"]})]}),d>0?a.jsxs(a.Fragment,{children:[a.jsxs("div",{style:{display:"flex",alignItems:"baseline",gap:8,flexWrap:"wrap",marginBottom:6},children:[a.jsx("span",{style:{fontFamily:"Nunito,sans-serif",fontWeight:900,fontSize:24,color:E?"#8a5c00":"var(--em-d)"},children:U(e)}),a.jsxs("span",{style:{fontSize:13,color:"var(--text2)"},children:["/ ",U(d)," FCFA"]}),a.jsxs("span",{className:`badge ${E?"b-gold":"b-green"}`,children:[p,"%"]}),s(n)&&a.jsx("span",{style:{fontSize:10,color:"var(--text3)"},children:"⚙️ repris du mois précédent"})]}),a.jsx("div",{className:"prog-track",style:{height:12},children:a.jsx("div",{className:"prog-fill",style:{width:Math.min(100,p)+"%",background:R}})}),a.jsx("div",{style:{fontSize:12,color:"var(--text2)",marginTop:8},children:E?`🎉 Objectif atteint${e>d?` — ${U(e-d)} FCFA au-dessus`:""} !`:n===Re()?`Il reste ${U(w)} FCFA à vendre, soit environ ${U(C)} FCFA par jour sur ${T} jour${T>1?"s":""} d'ouverture (hors mercredi).`:`Objectif non atteint : il manquait ${U(w)} FCFA.`})]}):a.jsx("div",{style:{fontSize:12,color:"var(--text3)"},children:"Fixe un montant de ventes à atteindre ce mois-ci : la barre de progression se met à jour à chaque vente."})]})}function lE({setPage:n}){let e=null;try{e=localStorage.getItem("boutique_last_backup")}catch{}const t=e?Math.floor((Date.now()-new Date(e).getTime())/864e5):null;return t!==null&&t<30?null:a.jsxs("div",{className:"alert-strip",style:{background:"linear-gradient(135deg,rgba(14,165,107,.1),rgba(255,212,74,.12))",borderColor:"rgba(14,165,107,.3)"},children:[a.jsx("span",{style:{fontSize:20},children:"💾"}),a.jsx("div",{style:{flex:1,fontSize:13,color:"var(--em-dd)",fontWeight:600},children:t===null?"Tu n'as pas encore fait de sauvegarde sur cet appareil.":`Dernière sauvegarde il y a ${t} jours.`}),a.jsx("button",{className:"btn btn-outline btn-sm",onClick:()=>n("sauvegarde"),children:"Sauvegarder →"})]})}function ru({current:n,previous:e,labelCurrent:t,labelPrevious:r}){if(!e)return null;const s=[{label:"Revenus",cur:n.tvM,prev:e.tvM,color:"var(--em)"},{label:"Dépenses",cur:n.tdM,prev:e.tdM,color:"var(--coral)",inverse:!0},{label:"Bénéfice estimé",cur:n.benEstime,prev:e.benEstime,color:"var(--violet)"}];return a.jsxs("div",{style:{background:"linear-gradient(135deg,rgba(99,102,241,.06),rgba(99,102,241,.02))",border:"1.5px solid rgba(99,102,241,.2)",borderRadius:24,padding:"18px 22px",marginBottom:20,boxShadow:"0 14px 34px rgba(99,102,241,.16)"},children:[a.jsxs("div",{style:{fontSize:11,fontWeight:700,color:"var(--violet)",textTransform:"uppercase",letterSpacing:".06em",marginBottom:12},children:["📊 Comparaison ",t," vs ",r]}),a.jsx("div",{style:{display:"flex",gap:12,flexWrap:"wrap"},children:s.map(({label:i,cur:l,prev:c,color:h,inverse:d})=>{const p=l-c,E=c>0?Math.round(p/c*100):l>0?100:0,T=d?p<0:p>0,w=p===0;return a.jsxs("div",{style:{flex:1,minWidth:120,background:"#fff",borderRadius:16,padding:"12px 16px",border:"1.5px solid rgba(99,102,241,.15)"},children:[a.jsx("div",{style:{fontSize:10,color:"var(--text3)",fontWeight:600,textTransform:"uppercase",marginBottom:6},children:i}),a.jsxs("div",{style:{fontFamily:"Nunito,sans-serif",fontWeight:900,fontSize:16,color:h,marginBottom:4},children:[U(l)," FCFA"]}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4},children:[a.jsx("span",{style:{fontSize:13},children:w?"➡️":T?"📈":"📉"}),a.jsxs("span",{style:{fontSize:11,fontWeight:700,color:w?"var(--text3)":T?"var(--em)":"var(--coral)"},children:[w?"=":p>0?"+":"",E,"%"]}),a.jsxs("span",{style:{fontSize:10,color:"var(--text3)"},children:["vs ",U(c)," FCFA"]})]})]},i)})})]})}function cE({ventes:n,setPage:e}){const[t,r]=k.useState(1),s=k.useMemo(()=>n.slice().sort((h,d)=>(d.date||"").localeCompare(h.date||"")),[n]),i=Math.max(1,Math.ceil(s.length/Ir)),l=s.slice((t-1)*Ir,t*Ir),c=h=>({padding:"4px 10px",borderRadius:7,cursor:"pointer",fontFamily:"Lexend,sans-serif",fontSize:12,fontWeight:600,background:h?"var(--em)":"var(--bg)",color:h?"#fff":"var(--text2)",border:h?"none":"1.5px solid var(--border)",transition:"all .15s"});return a.jsxs(Ve,{title:"🧾 Toutes les ventes du mois",action:a.jsx("button",{className:"btn btn-outline btn-sm",onClick:()=>e("ventes"),children:"Gérer →"}),children:[a.jsx("div",{className:"tw",children:a.jsxs("table",{children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Date"}),a.jsx("th",{children:"Produit"}),a.jsx("th",{children:"Total"})]})}),a.jsx("tbody",{children:l.length===0?a.jsx("tr",{children:a.jsx("td",{colSpan:3,children:a.jsx(ct,{icon:"🛒",text:"Aucune vente ce mois"})})}):l.map(h=>a.jsxs("tr",{children:[a.jsxs("td",{style:{color:"var(--text3)",fontSize:11,whiteSpace:"nowrap"},children:[h.date.slice(8,10),"/",h.date.slice(5,7)]}),a.jsxs("td",{children:[a.jsx("strong",{children:h.prodNom}),h.typeCredit&&a.jsx("span",{className:"badge b-sky",style:{marginLeft:6,fontSize:9},children:"📱"})]}),a.jsx("td",{children:a.jsxs("span",{style:{color:"var(--em)",fontWeight:700},children:[U(h.total)," FCFA"]})})]},h.id))})]})}),i>1&&a.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:12,flexWrap:"wrap",gap:8},children:[a.jsxs("span",{style:{fontSize:11,color:"var(--text3)"},children:[(t-1)*Ir+1,"–",Math.min(t*Ir,s.length)," sur ",s.length," ventes"]}),a.jsxs("div",{style:{display:"flex",gap:4,flexWrap:"wrap"},children:[a.jsx("button",{style:c(!1),onClick:()=>r(h=>Math.max(1,h-1)),disabled:t===1,children:"← Préc."}),Array.from({length:i},(h,d)=>d+1).map(h=>a.jsx("button",{style:c(h===t),onClick:()=>r(h),children:h},h)),a.jsx("button",{style:c(!1),onClick:()=>r(h=>Math.min(i,h+1)),disabled:t===i,children:"Suiv. →"})]})]})]})}function uE(n,e,t,r,s,i){const l=e.filter(T=>(T.date||"").startsWith(n)),c=t.filter(T=>(T.date||"").startsWith(n)),h=l.reduce((T,w)=>T+(w.total||0),0),d=c.reduce((T,w)=>T+(w.montant||0),0),p=i(n),E=Math.round(l.reduce((T,w)=>{var R;const C=w.typeCredit?"Crédit téléphonique":((R=r.find(S=>S.id===w.prodId))==null?void 0:R.cat)||w.prodCat||"Autre";return T+(w.total||0)*(((s==null?void 0:s[C])??20)/100)},0));return{tvM:h,tdM:d,benEstime:E,report:p}}function hE(n){const[e,t]=n.split("-").map(Number),r=new Date(e,t-2,1);return`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}`}function Od({setPage:n}){const{produits:e,loading:t}=kn(),{ventes:r,loading:s}=ur(),{depenses:i,loading:l}=Oa(),{getReport:c,setReport:h,resetReport:d,isAuto:p,setObjectif:E,getObjectif:T,isObjectifAuto:w}=Dd(r,i),{marges:C}=Va(),R=lt(),[S,N]=k.useState("today"),[q,D]=k.useState(Re()),$=k.useMemo(()=>[...new Set([...r.map(y=>Lt(y.date)),Re()])].filter(Boolean).sort().reverse(),[r]),j=k.useMemo(()=>{const g=S==="today"?Re():q,y=r.filter(H=>H.date===R),v=r.filter(H=>(H.date||"").startsWith(g)),I=i.filter(H=>(H.date||"").startsWith(g)),b=y.reduce((H,X)=>H+(X.total||0),0),se=v.reduce((H,X)=>H+(X.total||0),0),L=I.reduce((H,X)=>H+(X.montant||0),0),Y=e.filter(H=>H.stock<=H.seuil),ye=c(g),ie=se-L+ye,ge={};v.filter(H=>!H.typeCredit).forEach(H=>{ge[H.prodNom]=(ge[H.prodNom]||0)+(H.qty||0)});const Se=Object.entries(ge).sort((H,X)=>X[1]-H[1]).slice(0,6).map(([H,X])=>({label:H,value:X})),Me={};v.forEach(H=>{const X=(H.date||"").slice(8,10);X&&(Me[X]=(Me[X]||0)+(H.total||0))});const[be,he]=g.split("-").map(Number),Ge=new Date(be,he,0).getDate(),nt=Array.from({length:Ge},(H,X)=>{const O=String(X+1).padStart(2,"0"),oe=`${g}-${O}`,rt=Me[O]||0,mt=new Date(be,he-1,X+1).getDay()===3;return{day:O,total:rt,rest:mt&&rt===0,pending:oe===lt()&&rt===0}}).filter(H=>g+"-"+H.day<=lt()),B=Math.max(...nt.map(H=>H.total),1),Q=[...nt].filter(H=>H.total>0).sort((H,X)=>X.total-H.total).slice(0,4).map(H=>H.day),Ee={};v.forEach(H=>{var O;const X=H.typeCredit?"Crédit téléphonique":((O=e.find(oe=>oe.id===H.prodId))==null?void 0:O.cat)||H.prodCat||"Autre";Ee[X]||(Ee[X]={total:0,count:0}),Ee[X].total+=H.total||0,Ee[X].count+=1});const Pe=Object.entries(Ee).map(([H,X])=>({cat:H,...X})).sort((H,X)=>X.total-H.total),Le=Math.round(v.reduce((H,X)=>{var rt;const O=X.typeCredit?"Crédit téléphonique":((rt=e.find(mt=>mt.id===X.prodId))==null?void 0:rt.cat)||X.prodCat||"Autre",oe=((C==null?void 0:C[O])??20)/100;return H+(X.total||0)*oe},0)),F=hE(g),te=uE(F,r,i,e,C,c);return{ts:y,ms:v,tvT:b,tvM:se,tdM:L,ben:se-L,caisse:ie,report:ye,low:Y,top:Se,days:nt,top4:Q,maxDay:B,m:g,catStats:Pe,benEstime:Le,prevStats:te,mPrev:F}},[r,i,e,R,S,q,c,C]);if(t||s||l)return a.jsx(Gt,{});const W=g=>({padding:"9px 20px",borderRadius:99,cursor:"pointer",fontFamily:"Lexend,sans-serif",fontSize:13,fontWeight:600,transition:"all .18s",background:g?"linear-gradient(135deg,var(--em),var(--em2))":"rgba(255,255,255,.75)",color:g?"#fff":"var(--text2)",boxShadow:g?"0 8px 20px rgba(14,165,107,.32)":"none",border:g?"none":"1.5px solid var(--border)"}),x=()=>a.jsx(Ve,{title:"⚠️ Stocks faibles",children:j.low.length===0?a.jsx(ct,{icon:"✅",text:"Tous les stocks sont OK !"}):j.low.slice(0,6).map(g=>{const y=g.stock===0?"var(--coral)":"var(--gold)";return a.jsxs("div",{style:{marginBottom:12},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:4},children:[a.jsx("span",{style:{fontSize:13,fontWeight:600},children:g.nom}),a.jsx("span",{className:g.stock===0?"badge b-red":"badge b-gold",children:g.cat==="Crédit téléphonique"?U(g.stock)+" FCFA":g.stock+" restant"+(g.stock>1?"s":"")})]}),a.jsx(Vd,{value:g.stock,max:Math.max(g.seuil*3,1),color:y})]},g.id)})}),_=()=>a.jsx(Ve,{title:"🗂 Revenus par catégorie",children:j.catStats.length===0?a.jsx(ct,{icon:"📊",text:"Aucune vente ce mois"}):(()=>{const g=Math.max(...j.catStats.map(y=>y.total),1);return j.catStats.map(({cat:y,total:v,count:I},b)=>{const se=Math.round(v/g*100),L=["var(--em)","var(--gold)","var(--sky)","var(--violet)","var(--coral)","#10b981","#f59e0b","#3b82f6"],Y=L[b%L.length];return a.jsxs("div",{style:{marginBottom:14},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:5,alignItems:"center"},children:[a.jsx("span",{style:{fontSize:13,fontWeight:600},children:y}),a.jsxs("div",{style:{textAlign:"right"},children:[a.jsxs("span",{style:{fontFamily:"Nunito,sans-serif",fontWeight:800,fontSize:14,color:Y},children:[U(v)," FCFA"]}),a.jsxs("span",{style:{fontSize:10,color:"var(--text3)",marginLeft:6},children:[I," vente",I>1?"s":""]})]})]}),a.jsx("div",{className:"prog-track",children:a.jsx("div",{className:"prog-fill",style:{width:se+"%",background:Y}})})]},y)})})()});return a.jsxs("div",{children:[a.jsxs("div",{className:"topbar",children:[a.jsx("div",{className:"page-title",children:S==="today"?"Bonjour 👋":`📅 ${Fe(q)}`}),a.jsx("div",{className:"date-pill",children:new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",year:"numeric"})})]}),a.jsxs("div",{style:{display:"flex",gap:8,marginBottom:20,flexWrap:"wrap",alignItems:"center"},children:[a.jsx("button",{style:W(S==="today"),onClick:()=>N("today"),children:"🌅 Aujourd'hui"}),a.jsx("button",{style:W(S==="mois"),onClick:()=>N("mois"),children:"📅 Par mois"}),S==="mois"&&a.jsx("select",{value:q,onChange:g=>D(g.target.value),style:{padding:"8px 30px 8px 12px",borderRadius:10,border:"1.5px solid var(--border)",background:"var(--bg)",fontFamily:"Lexend,sans-serif",fontSize:13,color:"var(--text)"},children:$.map(g=>a.jsx("option",{value:g,children:Fe(g)},g))})]}),a.jsx(lE,{setPage:n}),j.low.length>0&&a.jsxs("div",{className:"alert-strip",children:[a.jsx("span",{style:{fontSize:20},children:"⚠️"}),a.jsxs("div",{style:{flex:1},children:[a.jsxs("strong",{style:{color:"var(--coral)",fontSize:13},children:[j.low.length," produit",j.low.length>1?"s":""," presque épuisé",j.low.length>1?"s":""," !"]}),a.jsx("div",{className:"alert-pills",children:j.low.map(g=>a.jsxs("span",{className:"alert-pill",children:[g.nom," — ",g.cat==="Crédit téléphonique"?U(g.stock)+" FCFA":g.stock+" restant"+(g.stock>1?"s":"")]},g.id))})]}),a.jsx("button",{className:"btn btn-outline btn-sm",onClick:()=>n("stocks"),children:"Voir stocks →"})]}),S==="today"&&a.jsxs(a.Fragment,{children:[a.jsx(nu,{m:Re(),total:j.tvM,getObjectif:T,setObjectif:E,isObjectifAuto:w}),a.jsx(tu,{m:Re(),getReport:c,setReport:h,resetReport:d,isAuto:p,caisse:j.caisse}),a.jsx(ru,{current:{tvM:j.tvM,tdM:j.tdM,benEstime:j.benEstime},previous:j.prevStats,labelCurrent:Fe(j.m),labelPrevious:Fe(j.mPrev)}),a.jsxs("div",{className:"stat-grid",children:[a.jsx(Te,{colorClass:"c0",icon:"💰",label:"Ventes aujourd'hui",value:U(j.tvT),sub:`FCFA · ${j.ts.length} vente${j.ts.length>1?"s":""}`}),a.jsx(Te,{colorClass:"c1",icon:"📈",label:"Revenus du mois",value:U(j.tvM),sub:"FCFA"}),a.jsx(Te,{colorClass:"c2",icon:"📉",label:"Dépenses du mois",value:U(j.tdM),sub:"FCFA"}),a.jsx(Te,{colorClass:"c3",icon:"💼",label:"Caisse",value:U(j.caisse),sub:j.report>0?`dont report ${U(j.report)} FCFA`:"FCFA ce mois"}),a.jsx(Te,{colorClass:"c4",icon:"💹",label:"Bénéfice estimé",value:U(j.benEstime),sub:`FCFA · ${j.tvM>0?Math.round(j.benEstime/j.tvM*100):0}% de marge`})]}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16},className:"two-col",children:[a.jsx(Ve,{title:"🧾 Ventes d'aujourd'hui",action:a.jsx("button",{className:"btn btn-outline btn-sm",onClick:()=>n("ventes"),children:"Tout voir →"}),children:a.jsx("div",{className:"tw",children:a.jsxs("table",{children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Produit"}),a.jsx("th",{children:"Qté"}),a.jsx("th",{children:"Montant"})]})}),a.jsx("tbody",{children:j.ts.length===0?a.jsx("tr",{children:a.jsx("td",{colSpan:3,children:a.jsx(ct,{icon:"🛒",text:"Aucune vente aujourd'hui"})})}):j.ts.map(g=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsx("strong",{children:g.prodNom})}),a.jsx("td",{children:g.typeCredit?`${U(g.qty)} FCFA`:g.qty}),a.jsx("td",{children:a.jsxs("span",{style:{color:"var(--em)",fontWeight:700},children:[U(g.total)," FCFA"]})})]},g.id))})]})})}),a.jsx(Ve,{title:"🏆 Top produits du mois",children:a.jsx(Zc,{data:j.top})}),a.jsx(x,{}),a.jsx(Ve,{title:`📆 Ventes par jour — ${Fe(j.m)}`,children:a.jsx(eu,{days:j.days,top4:j.top4,maxDay:j.maxDay})})]})]}),S==="mois"&&a.jsxs(a.Fragment,{children:[a.jsx(nu,{m:q,total:j.tvM,getObjectif:T,setObjectif:E,isObjectifAuto:w}),a.jsx(tu,{m:q,getReport:c,setReport:h,resetReport:d,isAuto:p,caisse:j.caisse}),a.jsx(ru,{current:{tvM:j.tvM,tdM:j.tdM,benEstime:j.benEstime},previous:j.prevStats,labelCurrent:Fe(j.m),labelPrevious:Fe(j.mPrev)}),a.jsxs("div",{className:"stat-grid",children:[a.jsx(Te,{colorClass:"c0",icon:"💰",label:"Revenus",value:U(j.tvM),sub:`FCFA · ${j.ms.length} vente${j.ms.length>1?"s":""}`}),a.jsx(Te,{colorClass:"c2",icon:"📉",label:"Dépenses",value:U(j.tdM),sub:"FCFA"}),a.jsx(Te,{colorClass:"c3",icon:"💼",label:"Caisse",value:U(j.caisse),sub:j.report>0?`dont report ${U(j.report)} FCFA`:"FCFA"}),a.jsx(Te,{colorClass:"c4",icon:"💹",label:"Bénéfice estimé",value:U(j.benEstime),sub:`FCFA · ${j.tvM>0?Math.round(j.benEstime/j.tvM*100):0}% de marge`}),a.jsx(Te,{colorClass:"c1",icon:"🛒",label:"Nb ventes",value:j.ms.length,sub:"transactions"})]}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16},className:"two-col",children:[a.jsx(Ve,{title:"🏆 Top produits du mois",children:a.jsx(Zc,{data:j.top})}),a.jsx(Ve,{title:`📆 Ventes par jour — ${Fe(j.m)}`,children:a.jsx(eu,{days:j.days,top4:j.top4,maxDay:j.maxDay})}),a.jsx(x,{}),a.jsx(_,{}),a.jsx("div",{style:{gridColumn:"1 / -1"},children:a.jsx(cE,{ventes:j.ms,setPage:n})})]})]})]})}const io=n=>(n==null?void 0:n.cat)==="Crédit téléphonique";function dE({date:n,notes:e,setNote:t,deleteNote:r}){const{confirm:s}=Et(),[i,l]=k.useState(!1),[c,h]=k.useState(""),d=e[n]||"",p=async()=>{c.trim()?await t(n,c.trim()):d&&await r(n),l(!1)};return i?a.jsxs("div",{style:{margin:"6px 0 8px",display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[a.jsx("input",{autoFocus:!0,value:c,onChange:E=>h(E.target.value),onKeyDown:E=>{E.key==="Enter"&&p(),E.key==="Escape"&&l(!1)},placeholder:"Ex: Promo -20%, Marché spécial, Fête du quartier…",style:{flex:1,minWidth:180,padding:"5px 10px",borderRadius:8,border:"1.5px solid var(--em)",background:"#fff",fontFamily:"Lexend,sans-serif",fontSize:12,outline:"none"}}),a.jsx("button",{className:"btn btn-em btn-sm",onClick:p,children:"✔ Sauvegarder"}),a.jsx("button",{className:"btn btn-outline btn-sm",onClick:()=>l(!1),children:"Annuler"})]}):a.jsx("div",{style:{margin:"6px 0 8px",display:"flex",alignItems:"center",gap:8},children:d?a.jsxs(a.Fragment,{children:[a.jsxs("span",{style:{fontSize:12,color:"#7c3aed",fontWeight:600,background:"rgba(124,58,237,.08)",border:"1px solid rgba(124,58,237,.2)",borderRadius:8,padding:"3px 10px",flex:1},children:["📝 ",d]}),a.jsx("button",{onClick:()=>{h(d),l(!0)},style:{background:"none",border:"none",cursor:"pointer",fontSize:13,color:"var(--text3)",padding:"2px 4px"},title:"Modifier la note",children:"✏️"}),a.jsx("button",{onClick:async()=>{await s("Supprimer cette note ?",{title:"Supprimer la note"})&&await r(n)},style:{background:"none",border:"none",cursor:"pointer",fontSize:13,color:"var(--coral)",padding:"2px 4px"},title:"Supprimer la note",children:"✕"})]}):a.jsx("button",{onClick:()=>{h(""),l(!0)},style:{background:"none",border:"1px dashed var(--border)",borderRadius:8,padding:"3px 10px",fontSize:11,color:"var(--text3)",cursor:"pointer",fontFamily:"Lexend,sans-serif",transition:"all .15s"},children:"📝 Ajouter une note (promo, événement…)"})})}function fE(){const{confirm:n,alert:e}=Et(),{produits:t}=kn(),{ventes:r,loading:s,addVente:i,deleteVente:l}=ur(),{notes:c,setNote:h,deleteNote:d}=rE(),[p,E]=k.useState(""),[T,w]=k.useState(1),[C,R]=k.useState(""),[S,N]=k.useState(""),[q,D]=k.useState(()=>sessionStorage.getItem("lastVenteDate")||lt()),[$,j]=k.useState(""),[W,x]=k.useState(!1),[_,g]=k.useState("mois"),[y,v]=k.useState(lt()),[I,b]=k.useState(Re()),se=lt(),L=q||se,Y=t.find(B=>B.id===p),ye=io(Y),ie=k.useMemo(()=>[...new Set([...r.map(Q=>Lt(Q.date)),Re()])].filter(Boolean).sort().reverse(),[r]),ge=k.useMemo(()=>[...new Set(r.filter(Q=>(Q.date||"").startsWith(I)).map(Q=>Q.date))].filter(Boolean).sort().reverse(),[r,I]),Se=k.useMemo(()=>_==="jour"?r.filter(B=>B.date===y):r.filter(B=>(B.date||"").startsWith(I)),[r,_,y,I]),Me=k.useMemo(()=>{const B={};return Se.forEach(Q=>{B[Q.date]||(B[Q.date]=[]),B[Q.date].push(Q)}),Object.entries(B).sort((Q,Ee)=>Ee[0].localeCompare(Q[0]))},[Se]),be=Se.reduce((B,Q)=>B+(Q.total||0),0),he=B=>{if(!B)return"";if(B===se)return"Aujourd'hui";const Q=new Date;return Q.setDate(Q.getDate()-1),B===Q.toISOString().slice(0,10)?"Hier":B.slice(8,10)+"/"+B.slice(5,7)+"/"+B.slice(0,4)},Ge=async()=>{const B=t.find(te=>te.id===p);if(!B){await e("Sélectionnez un produit.",{icon:"🛍️"});return}const{db:Q,COLLECTIONS:Ee}=await pt(async()=>{const{db:te,COLLECTIONS:H}=await Promise.resolve().then(()=>ii);return{db:te,COLLECTIONS:H}},void 0),{doc:Pe,updateDoc:Le,increment:F}=await pt(async()=>{const{doc:te,updateDoc:H,increment:X}=await Promise.resolve().then(()=>Rn);return{doc:te,updateDoc:H,increment:X}},void 0);x(!0);try{if(io(B)){const te=Number(S);if(!te||te<=0){await e("Entrez un montant valide.");return}if(te>B.stock){await e(`Solde insuffisant ! Solde : ${U(B.stock)} FCFA`,{title:"Solde insuffisant",icon:"📱"});return}await Le(Pe(Q,Ee.PRODUITS,p),{stock:F(-te)}),await i({date:L,heure:Yc(),prodId:p,prodNom:B.nom,prodCat:B.cat,qty:te,prix:1,total:te,typeCredit:!0}),N("")}else{if(T>B.stock){await e("Stock insuffisant ! Restant : "+B.stock,{title:"Stock insuffisant",icon:"📦"});return}await Le(Pe(Q,Ee.PRODUITS,p),{stock:F(-Number(T))}),await i({date:L,heure:Yc(),prodId:p,prodNom:B.nom,prodCat:B.cat,qty:Number(T),prix:Number(C),total:Number(T)*Number(C),typeCredit:!1}),w(1),R("")}E(""),j("")}catch(te){await e("Erreur : "+te.message,{title:"Erreur",icon:"⚠️"})}finally{x(!1)}},nt=async B=>{if(!await n("Supprimer cette vente ? Le stock sera remis.",{title:"Supprimer la vente"}))return;const{db:Q,COLLECTIONS:Ee}=await pt(async()=>{const{db:O,COLLECTIONS:oe}=await Promise.resolve().then(()=>ii);return{db:O,COLLECTIONS:oe}},void 0),{doc:Pe,updateDoc:Le,getDoc:F,increment:te}=await pt(async()=>{const{doc:O,updateDoc:oe,getDoc:rt,increment:mt}=await Promise.resolve().then(()=>Rn);return{doc:O,updateDoc:oe,getDoc:rt,increment:mt}},void 0),H=B.prodId?Pe(Q,Ee.PRODUITS,B.prodId):null,X=H?await F(H):null;X!=null&&X.exists()&&await Le(H,{stock:te(B.typeCredit?B.total:B.qty)}),await l(B.id)};return s?a.jsx(Gt,{}):a.jsxs("div",{children:[a.jsx("div",{className:"topbar",children:a.jsx("div",{className:"page-title",children:"Enregistrer une vente 💰"})}),a.jsxs(Ve,{title:"Nouvelle vente",children:[a.jsxs("div",{className:"form-grid",children:[a.jsx(me,{label:"Date de vente",children:a.jsx("input",{type:"text",value:q,onChange:B=>{let Q=B.target.value.replace(/[^0-9-]/g,"");/^\d{2}$/.test(Q)&&(Q=new Date().getFullYear()+"-"+new Date().toISOString().slice(5,7)+"-"+Q),/^\d{4}$/.test(Q)&&(Q=new Date().getFullYear()+"-"+Q.slice(0,2)+"-"+Q.slice(2,4)),/^\d{2}-\d{2}$/.test(Q)&&(Q=new Date().getFullYear()+"-"+Q.slice(3,5)+"-"+Q.slice(0,2)),D(Q),sessionStorage.setItem("lastVenteDate",Q)},placeholder:"01 → 2026-04-01 · 0401 → 2026-04-01",style:{fontFamily:"monospace"}})}),a.jsxs(me,{label:"Produit",children:[a.jsx("input",{list:"produits-datalist",value:$,autoComplete:"off",onChange:B=>{const Q=B.target.value;j(Q);const Ee=t.find(Pe=>Pe.nom.toLowerCase()===Q.toLowerCase());Ee?(E(Ee.id),io(Ee)||R(Ee.prix),N(""),w(1)):E("")},placeholder:"Tapez pour chercher un produit…"}),a.jsx("datalist",{id:"produits-datalist",children:t.map(B=>a.jsx("option",{value:B.nom},B.id))})]}),ye?a.jsx(me,{label:"Montant vendu (FCFA)",children:a.jsx("input",{type:"number",min:"1",value:S,onChange:B=>N(B.target.value),placeholder:"Ex: 250"})}):a.jsxs(a.Fragment,{children:[a.jsx(me,{label:"Quantité",children:a.jsx("input",{type:"number",min:"1",value:T,onChange:B=>w(+B.target.value)})}),a.jsx(me,{label:"Prix unitaire (FCFA)",children:a.jsx("input",{type:"number",value:C,onChange:B=>R(B.target.value),placeholder:"0"})})]})]}),ye&&S&&a.jsxs("div",{style:{marginBottom:12,padding:"10px 14px",background:"rgba(14,165,107,.08)",borderRadius:10,display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsx("span",{style:{fontSize:13,color:"var(--text2)"},children:"📱 Solde restant après vente :"}),a.jsxs("strong",{style:{color:(Y==null?void 0:Y.stock)-S<((Y==null?void 0:Y.seuil)||0)?"var(--coral)":"var(--em)",fontSize:15},children:[U(((Y==null?void 0:Y.stock)||0)-Number(S))," FCFA"]})]}),!ye&&p&&C&&T&&a.jsxs("div",{style:{marginBottom:12,color:"var(--em)",fontWeight:700,fontSize:14},children:["Total : ",U(T*C)," FCFA"]}),a.jsx("button",{className:"btn btn-em",onClick:Ge,disabled:W,children:W?"…":"✚ Enregistrer la vente"})]}),a.jsxs("div",{className:"scard",children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:14,flexWrap:"wrap"},children:[a.jsx("div",{className:"scard-title",style:{flex:1},children:"Ventes"}),a.jsx("span",{className:"live-dot",children:"Temps réel"})]}),a.jsxs("div",{style:{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap",alignItems:"center"},children:[a.jsx("button",{className:`btn btn-sm ${_==="mois"?"btn-em":"btn-outline"}`,onClick:()=>g("mois"),children:"📅 Par mois"}),a.jsx("button",{className:`btn btn-sm ${_==="jour"?"btn-em":"btn-outline"}`,onClick:()=>g("jour"),children:"📆 Par jour"}),_==="mois"&&a.jsx("select",{value:I,onChange:B=>b(B.target.value),style:{padding:"6px 30px 6px 12px",borderRadius:8,border:"1.5px solid var(--border)",background:"var(--bg)",fontFamily:"Lexend,sans-serif",fontSize:13,color:"var(--text)"},children:ie.map(B=>a.jsx("option",{value:B,children:Fe(B)},B))}),_==="jour"&&a.jsx("select",{value:y,onChange:B=>v(B.target.value),style:{padding:"6px 30px 6px 12px",borderRadius:8,border:"1.5px solid var(--border)",background:"var(--bg)",fontFamily:"Lexend,sans-serif",fontSize:13,color:"var(--text)"},children:ge.length===0?a.jsx("option",{value:y,children:he(y)}):ge.map(B=>a.jsx("option",{value:B,children:he(B)},B))}),Se.length>0&&a.jsxs("span",{style:{marginLeft:"auto",fontFamily:"Nunito,sans-serif",fontSize:15,fontWeight:800,color:"var(--em)"},children:["Total : ",U(be)," FCFA"]})]}),Me.length===0?a.jsx(ct,{icon:"🛒",text:"Aucune vente pour cette période"}):Me.map(([B,Q])=>{const Ee=Q.reduce((F,te)=>F+(te.total||0),0),Pe=B===se,Le=!!c[B];return a.jsxs("div",{style:{marginBottom:20},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"7px 12px",marginBottom:4,background:Pe?"linear-gradient(90deg,rgba(14,165,107,.15),transparent)":"linear-gradient(90deg,var(--bg),transparent)",borderRadius:8,borderLeft:Pe?"3px solid var(--em)":Le?"3px solid #7c3aed":"3px solid var(--border)"},children:[a.jsxs("span",{style:{fontFamily:"Nunito,sans-serif",fontWeight:800,fontSize:13,color:Pe?"var(--em-d)":"var(--text2)"},children:["📅 ",he(B)]}),a.jsxs("span",{style:{fontSize:12,fontWeight:700,color:Pe?"var(--em)":"var(--text2)"},children:[Q.length," vente",Q.length>1?"s":""," · ",U(Ee)," FCFA"]})]}),a.jsx(dE,{date:B,notes:c,setNote:h,deleteNote:d}),a.jsx("div",{className:"tw",children:a.jsxs("table",{children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Heure"}),a.jsx("th",{children:"Produit"}),a.jsx("th",{children:"Qté / Montant"}),a.jsx("th",{children:"P.U."}),a.jsx("th",{children:"Total"}),a.jsx("th",{})]})}),a.jsx("tbody",{children:Q.map(F=>a.jsxs("tr",{children:[a.jsx("td",{style:{color:"var(--text3)",fontSize:12},children:F.heure}),a.jsxs("td",{children:[a.jsx("strong",{children:F.prodNom}),F.typeCredit&&a.jsx("span",{className:"badge b-sky",style:{marginLeft:6},children:"📱 Crédit"})]}),a.jsx("td",{children:F.typeCredit?`${U(F.qty)} FCFA`:F.qty}),a.jsx("td",{children:F.typeCredit?"—":`${U(F.prix)} FCFA`}),a.jsx("td",{children:a.jsxs("span",{style:{color:"var(--em)",fontWeight:700},children:[U(F.total)," FCFA"]})}),a.jsx("td",{children:a.jsx("button",{className:"btn btn-del btn-xs",onClick:()=>nt(F),children:"✕"})})]},F.id))})]})})]},B)})]})]})}const Ar=15;function oo({value:n,color:e,isCurrency:t=!1,onSave:r}){const[s,i]=k.useState(!1),[l,c]=k.useState(n),h=()=>{i(!1);const d=Number(l);!isNaN(d)&&d!==n&&r(d)};return s?a.jsx("input",{type:"number",value:l,autoFocus:!0,onChange:d=>c(d.target.value),onBlur:h,onKeyDown:d=>{d.key==="Enter"&&h(),d.key==="Escape"&&i(!1)},style:{width:90,padding:"4px 8px",borderRadius:7,border:"1.5px solid var(--em)",background:"#fff",fontFamily:"Lexend,sans-serif",fontSize:13,color:"var(--text)",outline:"none"}}):a.jsx("span",{onClick:()=>{c(n),i(!0)},title:"Cliquer pour modifier",style:{cursor:"pointer",color:e||"var(--text)",fontWeight:700,fontSize:15,borderBottom:"1.5px dashed var(--border)",paddingBottom:1},children:t?U(n)+" FCFA":n})}function pE({onClose:n,onSave:e}){const{alert:t}=Et(),[r,s]=k.useState({nom:"",cat:"Boissons",stock:3,seuil:1,prix:0}),i=(l,c)=>s(h=>({...h,[l]:c}));return a.jsx("div",{className:"overlay open",children:a.jsxs("div",{className:"modal",children:[a.jsxs("div",{className:"modal-head",children:[a.jsx("div",{className:"modal-icon",style:{background:"linear-gradient(135deg,#d1fae5,#a7f3d0)"},children:"📦"}),a.jsx("div",{className:"modal-ttl",children:"Nouveau produit"}),a.jsx("button",{className:"modal-x",onClick:n,children:"✕"})]}),a.jsxs("div",{className:"form-grid",children:[a.jsx(me,{label:"Nom du produit",children:a.jsx("input",{value:r.nom,onChange:l=>i("nom",l.target.value),placeholder:"Ex: Coca-Cola 33cl"})}),a.jsx(me,{label:"Catégorie",children:a.jsx("select",{value:r.cat,onChange:l=>i("cat",l.target.value),children:Da.map(l=>a.jsx("option",{children:l},l))})}),a.jsx(me,{label:"Quantité initiale",children:a.jsx("input",{type:"number",min:"0",value:r.stock,onChange:l=>i("stock",+l.target.value)})}),a.jsx(me,{label:"Seuil d'alerte",children:a.jsx("input",{type:"number",min:"1",value:r.seuil,onChange:l=>i("seuil",+l.target.value)})}),a.jsx(me,{label:"Prix de vente (FCFA)",children:a.jsx("input",{type:"number",value:r.prix,onChange:l=>i("prix",+l.target.value),placeholder:"0"})})]}),a.jsxs("div",{className:"modal-foot",children:[a.jsx("button",{className:"btn btn-em",onClick:async()=>{if(!r.nom.trim()){await t("Entrez un nom.",{icon:"🏷️"});return}e(r)},children:"Enregistrer"}),a.jsx("button",{className:"btn btn-outline",onClick:n,children:"Annuler"})]})]})})}function mE({produits:n,onClose:e,onSave:t}){const{alert:r}=Et(),[s,i]=k.useState(""),[l,c]=k.useState(1),[h,d]=k.useState(lt());return a.jsx("div",{className:"overlay open",children:a.jsxs("div",{className:"modal",children:[a.jsxs("div",{className:"modal-head",children:[a.jsx("div",{className:"modal-icon",style:{background:"linear-gradient(135deg,#fef9c3,#fde68a)"},children:"🔄"}),a.jsx("div",{className:"modal-ttl",children:"Réapprovisionnement"}),a.jsx("button",{className:"modal-x",onClick:e,children:"✕"})]}),a.jsxs("div",{className:"form-grid",children:[a.jsx(me,{label:"Date",children:a.jsx("input",{type:"date",value:h,onChange:p=>d(p.target.value)})}),a.jsx(me,{label:"Produit",children:a.jsxs("select",{value:s,onChange:p=>i(p.target.value),children:[a.jsx("option",{value:"",children:"— Choisir —"}),n.map(p=>a.jsxs("option",{value:p.id,children:[p.nom," (stock : ",p.stock,")"]},p.id))]})}),a.jsx(me,{label:"Quantité ajoutée",children:a.jsx("input",{type:"number",min:"1",value:l,onChange:p=>c(+p.target.value)})})]}),a.jsxs("div",{className:"modal-foot",children:[a.jsx("button",{className:"btn btn-gold",onClick:async()=>{if(!s){await r("Sélectionnez un produit.",{icon:"📦"});return}t({pid:s,qty:Number(l),date:h})},children:"✔ Confirmer"}),a.jsx("button",{className:"btn btn-outline",onClick:e,children:"Annuler"})]})]})})}function gE({reappros:n,produits:e,deleteReappro:t}){const{confirm:r}=Et(),[s,i]=k.useState("tous"),[l,c]=k.useState(1),h=k.useMemo(()=>(s==="tous"?n:n.filter(C=>C.prodId===s)).slice().sort((C,R)=>(R.date||"").localeCompare(C.date||"")),[n,s]),d=Math.max(1,Math.ceil(h.length/Ar)),p=h.slice((l-1)*Ar,l*Ar),E=w=>{i(w),c(1)},T=w=>({padding:"4px 10px",borderRadius:7,cursor:"pointer",fontFamily:"Lexend,sans-serif",fontSize:12,fontWeight:600,background:w?"var(--em)":"var(--bg)",color:w?"#fff":"var(--text2)",border:w?"none":"1.5px solid var(--border)",transition:"all .15s"});return a.jsxs("div",{className:"scard",children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:16,flexWrap:"wrap"},children:[a.jsx("div",{className:"scard-title",style:{flex:1},children:"🔄 Historique des réapprovisionnements"}),a.jsxs("select",{value:s,onChange:w=>E(w.target.value),style:{padding:"6px 30px 6px 12px",borderRadius:8,border:"1.5px solid var(--border)",background:"var(--bg)",fontFamily:"Lexend,sans-serif",fontSize:13,color:"var(--text)"},children:[a.jsx("option",{value:"tous",children:"Tous les produits"}),e.map(w=>a.jsx("option",{value:w.id,children:w.nom},w.id))]})]}),a.jsx("div",{className:"tw",children:a.jsxs("table",{children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Date"}),a.jsx("th",{children:"Produit"}),a.jsx("th",{children:"Catégorie"}),a.jsx("th",{children:"Qté ajoutée"}),a.jsx("th",{})]})}),a.jsx("tbody",{children:p.length===0?a.jsx("tr",{children:a.jsx("td",{colSpan:5,children:a.jsx(ct,{icon:"🔄",text:"Aucun réapprovisionnement enregistré"})})}):p.map(w=>a.jsxs("tr",{children:[a.jsx("td",{style:{color:"var(--text3)",whiteSpace:"nowrap",fontSize:12},children:w.date?`${w.date.slice(8,10)}/${w.date.slice(5,7)}/${w.date.slice(0,4)}`:"—"}),a.jsx("td",{children:a.jsx("strong",{children:w.prodNom})}),a.jsx("td",{children:a.jsx("span",{className:"badge b-light",children:w.prodCat||"—"})}),a.jsx("td",{children:a.jsxs("span",{style:{color:"var(--em)",fontWeight:800,fontFamily:"Nunito,sans-serif",fontSize:15},children:["+",w.qty]})}),a.jsx("td",{children:a.jsx("button",{className:"btn btn-del btn-xs",onClick:async()=>{await r("Supprimer ce réappro ? Le stock ne sera pas modifié.",{title:"Supprimer le réappro"})&&t(w.id)},children:"✕"})})]},w.id))})]})}),d>1&&a.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:12,flexWrap:"wrap",gap:8},children:[a.jsxs("span",{style:{fontSize:11,color:"var(--text3)"},children:[(l-1)*Ar+1,"–",Math.min(l*Ar,h.length)," sur ",h.length," réappros"]}),a.jsxs("div",{style:{display:"flex",gap:4,flexWrap:"wrap"},children:[a.jsx("button",{style:T(!1),onClick:()=>c(w=>Math.max(1,w-1)),disabled:l===1,children:"← Préc."}),Array.from({length:d},(w,C)=>C+1).map(w=>a.jsx("button",{style:T(w===l),onClick:()=>c(w),children:w},w)),a.jsx("button",{style:T(!1),onClick:()=>c(w=>Math.min(d,w+1)),disabled:l===d,children:"Suiv. →"})]})]})]})}function yE(){const{confirm:n}=Et(),{produits:e,loading:t,addProduit:r,updateProduit:s,deleteProduit:i}=kn(),{reappros:l,addReappro:c,deleteReappro:h}=sE(),[d,p]=k.useState(!1),[E,T]=k.useState(!1),w=async S=>{await r(S),p(!1)},C=async({pid:S,qty:N,date:q})=>{const{db:D,COLLECTIONS:$}=await pt(async()=>{const{db:I,COLLECTIONS:b}=await Promise.resolve().then(()=>ii);return{db:I,COLLECTIONS:b}},void 0),{doc:j,updateDoc:W,getDoc:x,increment:_}=await pt(async()=>{const{doc:I,updateDoc:b,getDoc:se,increment:L}=await Promise.resolve().then(()=>Rn);return{doc:I,updateDoc:b,getDoc:se,increment:L}},void 0),g=j(D,$.PRODUITS,S),y=await x(g);if(!y.exists())return;const v={...y.data()};await W(g,{stock:_(Number(N)||0)}),await c({prodId:S,prodNom:v.nom,prodCat:v.cat,qty:N,date:q}),T(!1)},R=(S,N,q)=>s(S,{[N]:q});return t?a.jsx(Gt,{}):a.jsxs("div",{children:[a.jsxs("div",{className:"topbar",children:[a.jsx("div",{className:"page-title",children:"Stocks 📦"}),a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[a.jsx("button",{className:"btn btn-em",onClick:()=>p(!0),children:"✚ Nouveau produit"}),a.jsx("button",{className:"btn btn-gold",onClick:()=>T(!0),children:"🔄 Réapprovisionner"})]})]}),a.jsxs("div",{style:{fontSize:11,color:"var(--text3)",marginBottom:12,display:"flex",alignItems:"center",gap:6},children:["✏️ Cliquez sur le ",a.jsx("span",{style:{borderBottom:"1.5px dashed var(--text3)",margin:"0 3px"},children:"stock"}),", le ",a.jsx("span",{style:{borderBottom:"1.5px dashed var(--text3)",margin:"0 3px"},children:"seuil"})," ou le",a.jsx("span",{style:{borderBottom:"1.5px dashed var(--text3)",margin:"0 3px"},children:"prix"})," pour modifier directement"]}),a.jsx("div",{className:"scard",style:{padding:0,overflow:"hidden",marginBottom:20},children:a.jsx("div",{className:"tw",children:a.jsxs("table",{children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Produit"}),a.jsx("th",{children:"Catégorie"}),a.jsx("th",{children:"Stock / Solde"}),a.jsx("th",{children:"Seuil alerte"}),a.jsx("th",{children:"Prix vente"}),a.jsx("th",{children:"État"}),a.jsx("th",{})]})}),a.jsx("tbody",{children:e.length===0?a.jsx("tr",{children:a.jsx("td",{colSpan:7,children:a.jsx(ct,{icon:"📦",text:'Aucun produit. Cliquez sur "Nouveau produit"'})})}):(()=>{let S=null;return e.map(N=>{const q=N.cat==="Crédit téléphonique",D=N.stock===0?"var(--coral)":N.stock<=N.seuil?"var(--gold)":"var(--em)",$=N.stock===0?a.jsx("span",{className:"badge b-red",children:"Épuisé"}):N.stock<=N.seuil?a.jsx("span",{className:"badge b-gold",children:"⚠ Faible"}):a.jsx("span",{className:"badge b-green",children:"✓ OK"}),j=N.cat!==S?a.jsx("tr",{children:a.jsxs("td",{colSpan:7,style:{background:"linear-gradient(90deg, var(--em-g), transparent)",padding:"8px 14px",fontFamily:"Nunito,sans-serif",fontWeight:800,fontSize:11,color:"var(--em-d)",textTransform:"uppercase",letterSpacing:".07em",borderBottom:"1.5px solid var(--border)"},children:[N.cat==="Crédit téléphonique"?"📱 ":"",N.cat]})},"cat-"+N.cat):null;return S=N.cat,[j,a.jsxs("tr",{children:[a.jsxs("td",{children:[a.jsx("strong",{children:N.nom}),q&&a.jsx("span",{style:{marginLeft:6},children:"📱"})]}),a.jsx("td",{children:a.jsx("span",{className:"badge b-light",children:N.cat})}),a.jsx("td",{style:{minWidth:150},children:a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[a.jsx(oo,{value:N.stock,color:D,isCurrency:q,onSave:W=>R(N.id,"stock",W)}),a.jsx("div",{style:{flex:1},children:a.jsx(Vd,{value:N.stock,max:Math.max(N.seuil*3,1),color:D})})]})}),a.jsx("td",{children:a.jsx(oo,{value:N.seuil,color:"var(--text2)",isCurrency:q,onSave:W=>R(N.id,"seuil",W)})}),a.jsx("td",{children:q?a.jsx("span",{style:{color:"var(--text3)",fontSize:12},children:"—"}):a.jsx(oo,{value:N.prix,isCurrency:!0,onSave:W=>R(N.id,"prix",W)})}),a.jsx("td",{children:$}),a.jsx("td",{children:a.jsx("button",{className:"btn btn-del btn-xs",onClick:async()=>await n("Supprimer ce produit ?",{title:"Supprimer le produit"})&&i(N.id),children:"✕"})})]},N.id)]})})()})]})})}),a.jsx(gE,{reappros:l,produits:e,deleteReappro:h}),d&&a.jsx(pE,{onClose:()=>p(!1),onSave:w}),E&&a.jsx(mE,{produits:e,onClose:()=>T(!1),onSave:C})]})}function _E(){const{confirm:n,alert:e}=Et(),{depenses:t,loading:r,addDepense:s,deleteDepense:i}=Oa(),{ventes:l}=ur(),{getReport:c,setReport:h,resetReport:d,isAuto:p}=Dd(l,t),[E,T]=k.useState(""),[w,C]=k.useState(""),[R,S]=k.useState("Loyer"),[N,q]=k.useState(lt()),[D,$]=k.useState(!1),[j,W]=k.useState(!1),[x,_]=k.useState(""),[g,y]=k.useState("mois"),[v,I]=k.useState(Re()),b=Re(),se=k.useMemo(()=>{const F=[];for(let H=1;H<=3;H++){const X=new Date;X.setMonth(X.getMonth()+H),F.push(X.toISOString().slice(0,7))}return[...new Set([...t.map(H=>Lt(H.date||"")),b,...F])].filter(Boolean).sort().reverse()},[t]),L=k.useMemo(()=>g==="tout"?t:t.filter(F=>(F.date||"").startsWith(v)),[t,g,v]),Y=t.filter(F=>(F.date||"").startsWith(b)),ye=l.filter(F=>(F.date||"").startsWith(b)),ie=Y.reduce((F,te)=>F+(te.montant||0),0),ge=ye.reduce((F,te)=>F+(te.total||0),0),Se=c(b),Me=Se+ge-ie,be=lt(),he=t.filter(F=>(F.date||"")>be),Ge={};Y.forEach(F=>{Ge[F.cat]=(Ge[F.cat]||0)+(F.montant||0)});const nt=Object.entries(Ge).sort((F,te)=>te[1]-F[1]),B=L.reduce((F,te)=>F+(te.montant||0),0),Q=async()=>{if(!E.trim()||!w){await e("Remplissez la description et le montant.",{icon:"💸"});return}$(!0),await s({date:N,desc:E,cat:R,montant:Number(w)}),T(""),C(""),$(!1)},Ee=async()=>{await h(b,x),W(!1)},Pe=["c0","c1","c2","c3","c4"],Le=F=>F?F===be?"Aujourd'hui":F>be?`📅 ${F.slice(8,10)}/${F.slice(5,7)}/${F.slice(0,4)}`:`${F.slice(8,10)}/${F.slice(5,7)}`:"";return r?a.jsx(Gt,{}):a.jsxs("div",{children:[a.jsx("div",{className:"topbar",children:a.jsx("div",{className:"page-title",children:"Dépenses 💸"})}),he.length>0&&a.jsxs("div",{style:{background:"linear-gradient(135deg,rgba(14,165,233,.07),rgba(14,165,233,.03))",border:"1.5px solid rgba(14,165,233,.25)",borderRadius:12,padding:"12px 16px",marginBottom:16,display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"},children:[a.jsx("span",{style:{fontSize:18},children:"📅"}),a.jsxs("div",{style:{flex:1},children:[a.jsxs("strong",{style:{color:"var(--sky)",fontSize:13},children:[he.length," dépense",he.length>1?"s":""," planifiée",he.length>1?"s":""]}),a.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:6,marginTop:6},children:he.map(F=>a.jsxs("span",{style:{background:"rgba(14,165,233,.1)",color:"var(--sky)",border:"1px solid rgba(14,165,233,.2)",borderRadius:99,padding:"2px 10px",fontSize:11,fontWeight:600},children:[F.desc," — ",U(F.montant)," FCFA (",F.date.slice(8,10),"/",F.date.slice(5,7),")"]},F.id))})]})]}),a.jsxs("div",{style:{background:"linear-gradient(135deg,#fff1b8 0%,#ffe08a 50%,#fff9e0 100%)",border:"1.5px solid rgba(240,165,0,.3)",borderRadius:24,padding:"20px 24px",marginBottom:18,display:"flex",alignItems:"center",gap:14,flexWrap:"wrap",boxShadow:"0 14px 34px rgba(240,165,0,.22), inset 0 1px 0 rgba(255,255,255,.7)"},children:[a.jsx("div",{style:{fontSize:28},children:"💼"}),a.jsxs("div",{style:{flex:1},children:[a.jsx("div",{style:{fontFamily:"Nunito,sans-serif",fontWeight:800,fontSize:13,color:"#8a5c00",marginBottom:4},children:"Report du mois précédent"}),j?a.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[a.jsx("input",{type:"number",value:x,onChange:F=>_(F.target.value),placeholder:"Montant en FCFA",autoFocus:!0,style:{width:160,padding:"6px 10px",borderRadius:8,border:"1.5px solid #f0a500",fontFamily:"Lexend,sans-serif",fontSize:13}}),a.jsx("button",{className:"btn btn-gold btn-sm",onClick:Ee,children:"✔ Enregistrer"}),a.jsx("button",{className:"btn btn-outline btn-sm",onClick:()=>W(!1),children:"Annuler"})]}):a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[a.jsxs("span",{style:{fontFamily:"Nunito,sans-serif",fontWeight:900,fontSize:22,color:Se>0?"#8a5c00":"var(--text3)"},children:[U(Se)," FCFA"]}),a.jsx("span",{style:{fontSize:10,fontWeight:700,color:"#8a5c00",background:"rgba(255,255,255,.6)",border:"1px solid rgba(240,165,0,.3)",borderRadius:99,padding:"2px 9px"},children:p(b)?"⚙️ auto · caisse du mois précédent":"✍️ saisi à la main"}),a.jsx("button",{className:"btn btn-sm",onClick:()=>{_(Se),W(!0)},style:{background:"rgba(240,165,0,.15)",color:"#8a5c00",border:"1px solid rgba(240,165,0,.3)",fontSize:11},children:"✏️ Modifier"}),!p(b)&&a.jsx("button",{className:"btn btn-sm",onClick:()=>d(b),title:"Revenir à la caisse du mois précédent",style:{background:"rgba(255,255,255,.6)",color:"#8a5c00",border:"1px solid rgba(240,165,0,.3)",fontSize:11},children:"↺ Auto"})]})]}),a.jsxs("div",{style:{textAlign:"right",minWidth:160},children:[a.jsx("div",{style:{fontSize:10,color:"#8a5c00",fontWeight:600,textTransform:"uppercase",letterSpacing:".05em",marginBottom:6},children:"Caisse ce mois"}),a.jsxs("div",{style:{fontSize:11,color:"var(--text3)",marginBottom:2},children:["Report : ",a.jsxs("strong",{style:{color:"#8a5c00"},children:[U(Se)," FCFA"]})]}),a.jsxs("div",{style:{fontSize:11,color:"var(--text3)",marginBottom:2},children:["+ Revenus : ",a.jsxs("strong",{style:{color:"var(--em-d)"},children:[U(ge)," FCFA"]})]}),a.jsxs("div",{style:{fontSize:11,color:"var(--text3)",marginBottom:6},children:["− Dépenses : ",a.jsxs("strong",{style:{color:"var(--coral)"},children:[U(ie)," FCFA"]})]}),a.jsx("div",{style:{height:1,background:"rgba(240,165,0,.3)",marginBottom:6}}),a.jsxs("div",{style:{fontFamily:"Nunito,sans-serif",fontWeight:900,fontSize:22,color:Me>=0?"var(--em-d)":"var(--coral)"},children:[U(Me)," FCFA"]})]})]}),a.jsxs(Ve,{title:"Nouvelle dépense",children:[a.jsxs("div",{className:"form-grid",children:[a.jsx(me,{label:"Date",children:a.jsx("input",{type:"date",value:N,onChange:F=>q(F.target.value)})}),a.jsx(me,{label:"Description",children:a.jsx("input",{value:E,onChange:F=>T(F.target.value),placeholder:"Ex: Loyer, transport…"})}),a.jsx(me,{label:"Montant (FCFA)",children:a.jsx("input",{type:"number",value:w,onChange:F=>C(F.target.value),placeholder:"0"})}),a.jsx(me,{label:"Catégorie",children:a.jsx("select",{value:R,onChange:F=>S(F.target.value),children:nE.map(F=>a.jsx("option",{children:F},F))})})]}),N>be&&a.jsxs("div",{style:{marginBottom:12,padding:"8px 12px",background:"rgba(14,165,233,.08)",border:"1px solid rgba(14,165,233,.2)",borderRadius:8,fontSize:12,color:"var(--sky)",fontWeight:600},children:["📅 Cette dépense sera planifiée pour le ",N.slice(8,10),"/",N.slice(5,7),"/",N.slice(0,4)]}),a.jsx("button",{className:"btn btn-em",onClick:Q,disabled:D,children:D?"…":N>be?"📅 Planifier":"✚ Ajouter"})]}),a.jsxs("div",{className:"stat-grid",children:[a.jsx(Te,{colorClass:"c0",icon:"💸",label:"Total dépenses ce mois",value:U(ie),sub:`FCFA · ${Y.length} entrée(s)`}),a.jsx(Te,{colorClass:"c1",icon:"📈",label:"Revenus ce mois",value:U(ge),sub:"FCFA"}),a.jsx(Te,{colorClass:Me>=0?"c3":"c2",icon:"💼",label:"Caisse",value:U(Me),sub:"report + revenus - dépenses"}),nt.map(([F,te],H)=>a.jsx(Te,{colorClass:Pe[(H+3)%Pe.length],label:F,value:U(te),sub:"FCFA"},F))]}),a.jsxs("div",{className:"scard",children:[a.jsxs("div",{style:{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap",alignItems:"center"},children:[a.jsx("div",{className:"scard-title",style:{flex:1},children:"Historique"}),a.jsx("button",{className:`btn btn-sm ${g==="mois"?"btn-em":"btn-outline"}`,onClick:()=>y("mois"),children:"📅 Par mois"}),a.jsx("button",{className:`btn btn-sm ${g==="tout"?"btn-em":"btn-outline"}`,onClick:()=>y("tout"),children:"📋 Tout voir"}),g==="mois"&&a.jsx("select",{value:v,onChange:F=>I(F.target.value),style:{padding:"6px 30px 6px 12px",borderRadius:8,border:"1.5px solid var(--border)",background:"var(--bg)",fontFamily:"Lexend,sans-serif",fontSize:13,color:"var(--text)"},children:se.map(F=>a.jsx("option",{value:F,children:Fe(F)},F))}),L.length>0&&a.jsxs("span",{style:{marginLeft:"auto",fontFamily:"Nunito,sans-serif",fontSize:14,fontWeight:800,color:"var(--coral)"},children:[U(B)," FCFA"]})]}),a.jsx("div",{className:"tw",children:a.jsxs("table",{children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Date"}),a.jsx("th",{children:"Description"}),a.jsx("th",{children:"Catégorie"}),a.jsx("th",{children:"Montant"}),a.jsx("th",{})]})}),a.jsx("tbody",{children:L.length===0?a.jsx("tr",{children:a.jsx("td",{colSpan:5,children:a.jsx(ct,{icon:"💸",text:"Aucune dépense pour cette période"})})}):L.slice().sort((F,te)=>(F.date||"").localeCompare(te.date||"")).map(F=>{const te=(F.date||"")>be;return a.jsxs("tr",{style:{background:te?"rgba(14,165,233,.04)":"transparent"},children:[a.jsx("td",{style:{whiteSpace:"nowrap"},children:a.jsx("span",{style:{fontSize:12,fontWeight:700,color:te?"var(--sky)":"var(--text3)"},children:Le(F.date)})}),a.jsxs("td",{children:[a.jsx("strong",{children:F.desc}),te&&a.jsx("span",{style:{marginLeft:6,fontSize:10,color:"var(--sky)",fontWeight:600},children:"Planifiée"})]}),a.jsx("td",{children:a.jsx("span",{className:"badge b-gold",children:F.cat})}),a.jsx("td",{children:a.jsxs("span",{style:{color:te?"var(--sky)":"var(--coral)",fontWeight:700},children:[U(F.montant)," FCFA"]})}),a.jsx("td",{children:a.jsx("button",{className:"btn btn-del btn-xs",onClick:async()=>await n("Supprimer cette dépense ?",{title:"Supprimer la dépense"})&&i(F.id),children:"✕"})})]},F.id)})})]})})]})]})}function ao(n,e,t){const r=h=>`"${String(h??"").replace(/"/g,'""')}"`,s=[e.map(r).join(","),...t.map(h=>h.map(r).join(","))],i=new Blob(["\uFEFF"+s.join(`
`)],{type:"text/csv;charset=utf-8;"}),l=URL.createObjectURL(i),c=document.createElement("a");c.href=l,c.download=n,c.click(),URL.revokeObjectURL(l)}function vE(){const{confirm:n}=Et(),[e,t]=k.useState(!1),{ventes:r,loading:s,deleteVente:i}=ur(e?null:void 0),{depenses:l,loading:c}=Oa(e?null:void 0);kn();const[h,d]=k.useState(()=>Re()),[p,E]=k.useState(""),[T,w]=k.useState(!1),C=k.useMemo(()=>[...new Set([...r.map(v=>Lt(v.date)),...l.map(v=>Lt(v.date)),Re()])].filter(Boolean).sort().reverse(),[r,l]),{mv:R,md:S,tvM:N,tdM:q,ben:D,top:$,mvFiltered:j}=k.useMemo(()=>{const y=r.filter(ie=>(ie.date||"").startsWith(h)),v=l.filter(ie=>(ie.date||"").startsWith(h)),I=y.reduce((ie,ge)=>ie+(ge.total||0),0),b=v.reduce((ie,ge)=>ie+(ge.montant||0),0),se=p.trim().toLowerCase(),L=se?y.filter(ie=>{var ge;return(ge=ie.prodNom)==null?void 0:ge.toLowerCase().includes(se)}):y,Y={};y.filter(ie=>!ie.typeCredit).forEach(ie=>{Y[ie.prodNom]||(Y[ie.prodNom]={qty:0,rev:0}),Y[ie.prodNom].qty+=ie.qty||0,Y[ie.prodNom].rev+=ie.total||0});const ye=Object.entries(Y).sort((ie,ge)=>ge[1].qty-ie[1].qty);return{mv:y,md:v,tvM:I,tdM:b,ben:I-b,top:ye,mvFiltered:L}},[r,l,h,p]),W=async y=>{if(!await n(`Supprimer la vente "${y.prodNom}" du ${y.date} ? Le stock sera remis.`,{title:"Supprimer la vente"}))return;const{db:v,COLLECTIONS:I}=await pt(async()=>{const{db:ge,COLLECTIONS:Se}=await Promise.resolve().then(()=>ii);return{db:ge,COLLECTIONS:Se}},void 0),{doc:b,updateDoc:se,getDoc:L,increment:Y}=await pt(async()=>{const{doc:ge,updateDoc:Se,getDoc:Me,increment:be}=await Promise.resolve().then(()=>Rn);return{doc:ge,updateDoc:Se,getDoc:Me,increment:be}},void 0),ye=y.prodId?b(v,I.PRODUITS,y.prodId):null,ie=ye?await L(ye):null;ie!=null&&ie.exists()&&await se(ye,{stock:Y(y.typeCredit?y.total:y.qty)}),await i(y.id)},x=()=>{w(!0);const y=R.slice().sort((v,I)=>(I.date||"").localeCompare(v.date||""));ao(`ventes_${h}.csv`,["Date","Produit","Catégorie","Qté / Montant","Prix unitaire","Total (FCFA)","Type"],y.map(v=>[v.date,v.prodNom,v.prodCat||"",(v.typeCredit,v.qty),v.typeCredit?"—":v.prix,v.total,v.typeCredit?"Crédit":"Produit"])),w(!1)},_=()=>{const y=S.slice().sort((v,I)=>(I.date||"").localeCompare(v.date||""));ao(`depenses_${h}.csv`,["Date","Description","Catégorie","Montant (FCFA)"],y.map(v=>[v.date,v.desc,v.cat,v.montant]))},g=()=>{const y=[];R.slice().sort((v,I)=>(I.date||"").localeCompare(v.date||"")).forEach(v=>{y.push([v.date,"Vente",v.prodNom,v.typeCredit?"Crédit":v.prodCat||"",v.total,""])}),S.slice().sort((v,I)=>(I.date||"").localeCompare(v.date||"")).forEach(v=>{y.push([v.date,"Dépense",v.desc,v.cat,"",v.montant])}),y.sort((v,I)=>I[0].localeCompare(v[0])),ao(`rapport_complet_${h}.csv`,["Date","Type","Description","Catégorie","Revenus (FCFA)","Dépenses (FCFA)"],y)};return s||c?a.jsx(Gt,{}):a.jsxs("div",{children:[a.jsxs("div",{className:"topbar",children:[a.jsx("div",{className:"page-title",children:"Historique 📅"}),a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"},children:[a.jsx("div",{className:"field",style:{margin:0,minWidth:165},children:a.jsx("select",{value:h,onChange:y=>{d(y.target.value),E("")},children:C.map(y=>a.jsx("option",{value:y,children:Fe(y)},y))})}),!e&&a.jsx("button",{className:"btn btn-outline btn-sm",onClick:()=>t(!0),title:`Seuls les ${jd} derniers mois sont chargés`,children:"⏳ Voir plus ancien"})]})]}),a.jsxs("div",{className:"stat-grid",children:[a.jsx(Te,{colorClass:"c0",label:"Revenus",value:U(N),sub:`FCFA · ${R.length} vente(s)`}),a.jsx(Te,{colorClass:"c2",label:"Dépenses",value:U(q),sub:"FCFA"}),a.jsx(Te,{colorClass:D>=0?"c1":"c2",label:"Bénéfice",value:U(D),sub:"FCFA"})]}),a.jsxs("div",{style:{background:"linear-gradient(135deg,rgba(14,165,107,.06),rgba(14,165,107,.02))",border:"1.5px solid rgba(14,165,107,.2)",borderRadius:14,padding:"14px 18px",marginBottom:20,display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"},children:[a.jsx("span",{style:{fontSize:16},children:"📥"}),a.jsxs("span",{style:{fontSize:13,fontWeight:600,color:"var(--em-d)",flex:1},children:["Exporter ",Fe(h)]}),a.jsx("button",{className:"btn btn-em btn-sm",onClick:x,disabled:T,children:"📊 Ventes CSV"}),a.jsx("button",{className:"btn btn-outline btn-sm",onClick:_,children:"💸 Dépenses CSV"}),a.jsx("button",{className:"btn btn-gold btn-sm",onClick:g,children:"📋 Rapport complet"})]}),a.jsxs("div",{className:"scard",style:{padding:0,overflow:"hidden",marginBottom:18},children:[a.jsxs("div",{style:{padding:"16px 20px 12px",display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"},children:[a.jsx("div",{className:"scard-title",style:{flex:1},children:"Détail des ventes"}),a.jsx("span",{className:"live-dot",children:"Temps réel"})]}),a.jsxs("div",{style:{padding:"0 20px 14px"},children:[a.jsx("input",{value:p,onChange:y=>E(y.target.value),placeholder:"🔍 Rechercher un produit…",style:{width:"100%",padding:"8px 14px",borderRadius:10,border:"1.5px solid var(--border)",background:"var(--bg)",fontFamily:"Lexend,sans-serif",fontSize:13,outline:"none",color:"var(--text)",transition:"border .2s"},onFocus:y=>y.target.style.borderColor="var(--em)",onBlur:y=>y.target.style.borderColor="var(--border)"}),p&&a.jsxs("div",{style:{fontSize:11,color:"var(--text3)",marginTop:6},children:[j.length," résultat",j.length>1?"s":"",' pour "',p,'"',a.jsx("button",{onClick:()=>E(""),style:{marginLeft:8,background:"none",border:"none",color:"var(--coral)",cursor:"pointer",fontSize:11,fontWeight:600},children:"✕ Effacer"})]})]}),a.jsx("div",{className:"tw",children:a.jsxs("table",{children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Date"}),a.jsx("th",{children:"Produit"}),a.jsx("th",{children:"Qté / Montant"}),a.jsx("th",{children:"Total"}),a.jsx("th",{})]})}),a.jsx("tbody",{children:j.length===0?a.jsx("tr",{children:a.jsx("td",{colSpan:5,children:a.jsx(ct,{icon:"📅",text:p?"Aucun résultat pour cette recherche":"Aucune vente ce mois"})})}):j.slice().sort((y,v)=>(v.date||"").localeCompare(y.date||"")).map(y=>a.jsxs("tr",{children:[a.jsxs("td",{style:{color:"var(--text3)",whiteSpace:"nowrap"},children:[y.date.slice(8,10),"/",y.date.slice(5,7),"/",y.date.slice(0,4)]}),a.jsxs("td",{children:[a.jsx("strong",{children:y.prodNom}),y.typeCredit&&a.jsx("span",{className:"badge b-sky",style:{marginLeft:6},children:"📱 Crédit"})]}),a.jsx("td",{children:y.typeCredit?`${U(y.qty)} FCFA`:y.qty}),a.jsx("td",{children:a.jsxs("span",{style:{color:"var(--em)",fontWeight:700},children:[U(y.total)," FCFA"]})}),a.jsx("td",{children:a.jsx("button",{className:"btn btn-del btn-xs",onClick:()=>W(y),title:"Supprimer",children:"✕"})})]},y.id))})]})})]}),a.jsxs("div",{className:"scard",style:{padding:0,overflow:"hidden"},children:[a.jsx("div",{style:{padding:"16px 20px 0"},children:a.jsx("div",{className:"scard-title",children:"🏆 Top produits du mois"})}),a.jsx("div",{className:"tw",children:a.jsxs("table",{children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Rang"}),a.jsx("th",{children:"Produit"}),a.jsx("th",{children:"Qté vendue"}),a.jsx("th",{children:"Revenus"})]})}),a.jsx("tbody",{children:$.length===0?a.jsx("tr",{children:a.jsx("td",{colSpan:4,children:a.jsx(ct,{icon:"📊",text:"Aucune donnée"})})}):$.map(([y,v],I)=>a.jsxs("tr",{children:[a.jsx("td",{style:{fontSize:18},children:Nd[I]||"#"+(I+1)}),a.jsx("td",{children:a.jsx("strong",{children:y})}),a.jsx("td",{children:v.qty}),a.jsx("td",{children:a.jsxs("span",{style:{color:"var(--em)",fontWeight:700},children:[U(v.rev)," FCFA"]})})]},y))})]})})]})]})}const su=["Celia","Sophie"],EE=["Marchandises","Loyer","Salaire","Équipement","Transport","Autre"];function bE(){const{confirm:n,alert:e}=Et(),{investissements:t,loading:r,addInvestissement:s,updateRembourse:i,deleteInvestissement:l}=iE(),[c,h]=k.useState(""),[d,p]=k.useState(""),[E,T]=k.useState("Marchandises"),[w,C]=k.useState("Celia"),[R,S]=k.useState(lt()),[N,q]=k.useState(!1),D=[...new Set([...t.map(L=>Lt(L.date||"")),Re()])].filter(Boolean).sort().reverse(),[$,j]=k.useState(Re()),[W,x]=k.useState(!1),_=W?t:t.filter(L=>(L.date||"").startsWith($)),g=t.reduce((L,Y)=>L+(Y.montant||0),0),y=t.reduce((L,Y)=>L+(Y.rembourse||0),0),v=g-y,I=_.reduce((L,Y)=>L+(Y.montant||0),0),b=_.reduce((L,Y)=>L+(Y.rembourse||0),0),se=async()=>{if(!c.trim()||!d){await e("Remplissez la description et le montant.",{icon:"💡"});return}q(!0),await s({date:R,desc:c,cat:E,qui:w,montant:Number(d)}),h(""),p(""),q(!1)};return r?a.jsx(Gt,{}):a.jsxs("div",{children:[a.jsx("div",{className:"topbar",children:a.jsx("div",{className:"page-title",children:"Investissements 💡"})}),a.jsxs("div",{style:{background:"linear-gradient(135deg,#eceeff 0%,#ddd9ff 55%,#f3f1ff 100%)",border:"1.5px solid rgba(99,102,241,.2)",borderRadius:24,padding:"20px 24px",marginBottom:20,display:"flex",alignItems:"center",gap:16,flexWrap:"wrap",boxShadow:"0 14px 34px rgba(99,102,241,.22), inset 0 1px 0 rgba(255,255,255,.7)"},children:[a.jsx("div",{style:{fontSize:28},children:"💡"}),a.jsxs("div",{style:{flex:1},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"#4338ca",textTransform:"uppercase",letterSpacing:".06em",marginBottom:8},children:"Total investi de votre poche"}),a.jsxs("div",{style:{fontFamily:"Nunito,sans-serif",fontWeight:900,fontSize:26,color:"#4338ca"},children:[U(g)," FCFA"]})]}),a.jsxs("div",{style:{display:"flex",gap:20,flexWrap:"wrap"},children:[a.jsxs("div",{style:{textAlign:"center"},children:[a.jsx("div",{style:{fontSize:10,color:"#4338ca",fontWeight:600,textTransform:"uppercase",marginBottom:4},children:"Remboursé"}),a.jsxs("div",{style:{fontFamily:"Nunito,sans-serif",fontWeight:900,fontSize:18,color:"var(--em-d)"},children:[U(y)," FCFA"]})]}),a.jsx("div",{style:{width:1,background:"rgba(99,102,241,.2)"}}),a.jsxs("div",{style:{textAlign:"center"},children:[a.jsx("div",{style:{fontSize:10,color:"#4338ca",fontWeight:600,textTransform:"uppercase",marginBottom:4},children:"À récupérer"}),a.jsxs("div",{style:{fontFamily:"Nunito,sans-serif",fontWeight:900,fontSize:18,color:v>0?"var(--coral)":"var(--em-d)"},children:[U(v)," FCFA"]})]})]})]}),a.jsxs(Ve,{title:"Nouvel investissement",children:[a.jsxs("div",{className:"form-grid",children:[a.jsx(me,{label:"Date",children:a.jsx("input",{type:"date",value:R,onChange:L=>S(L.target.value)})}),a.jsx(me,{label:"Description",children:a.jsx("input",{value:c,onChange:L=>h(L.target.value),placeholder:"Ex: Achat marchandises avril"})}),a.jsx(me,{label:"Montant (FCFA)",children:a.jsx("input",{type:"number",value:d,onChange:L=>p(L.target.value),placeholder:"0"})}),a.jsx(me,{label:"Investi par",children:a.jsx("select",{value:w,onChange:L=>C(L.target.value),children:su.map(L=>a.jsx("option",{children:L},L))})}),a.jsx(me,{label:"Catégorie",children:a.jsx("select",{value:E,onChange:L=>T(L.target.value),children:EE.map(L=>a.jsx("option",{children:L},L))})})]}),a.jsx("button",{className:"btn btn-em",onClick:se,disabled:N,children:N?"…":"✚ Ajouter"})]}),a.jsxs("div",{className:"scard",children:[a.jsxs("div",{style:{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap",alignItems:"center"},children:[a.jsx("div",{className:"scard-title",style:{flex:1},children:"Historique"}),a.jsx("button",{className:`btn btn-sm ${W?"btn-outline":"btn-em"}`,onClick:()=>x(!1),children:"📅 Par mois"}),a.jsx("button",{className:`btn btn-sm ${W?"btn-em":"btn-outline"}`,onClick:()=>x(!0),children:"📋 Tout voir"}),!W&&a.jsx("select",{value:$,onChange:L=>j(L.target.value),style:{padding:"6px 30px 6px 12px",borderRadius:8,border:"1.5px solid var(--border)",background:"var(--bg)",fontFamily:"Lexend,sans-serif",fontSize:13,color:"var(--text)"},children:D.map(L=>a.jsx("option",{value:L,children:Fe(L)},L))}),_.length>0&&a.jsxs("span",{style:{marginLeft:"auto",fontFamily:"Nunito,sans-serif",fontSize:13,fontWeight:800,color:"#4338ca"},children:[U(I)," FCFA investi"]})]}),a.jsx("div",{className:"tw",children:a.jsxs("table",{children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Date"}),a.jsx("th",{children:"Description"}),a.jsx("th",{children:"Investi par"}),a.jsx("th",{children:"Catégorie"}),a.jsx("th",{children:"Montant"}),a.jsx("th",{children:"Remboursé"}),a.jsx("th",{children:"Reste"}),a.jsx("th",{})]})}),a.jsx("tbody",{children:_.length===0?a.jsx("tr",{children:a.jsx("td",{colSpan:8,children:a.jsx(ct,{icon:"💡",text:"Aucun investissement pour cette période"})})}):_.slice().sort((L,Y)=>(Y.date||"").localeCompare(L.date||"")).map(L=>{const Y=(L.montant||0)-(L.rembourse||0);return a.jsxs("tr",{children:[a.jsxs("td",{style:{color:"var(--text3)",whiteSpace:"nowrap",fontSize:12},children:[L.date.slice(8,10),"/",L.date.slice(5,7),"/",L.date.slice(0,4)]}),a.jsx("td",{children:a.jsx("strong",{children:L.desc})}),a.jsx("td",{children:a.jsxs("span",{className:`badge ${(L.qui||"Celia")==="Celia"?"b-green":"b-gold"}`,children:["👤 ",L.qui||"Celia"]})}),a.jsx("td",{children:a.jsx("span",{style:{background:"rgba(99,102,241,.1)",color:"#4338ca",border:"1px solid rgba(99,102,241,.2)",borderRadius:99,padding:"2px 8px",fontSize:11,fontWeight:700},children:L.cat})}),a.jsx("td",{children:a.jsxs("span",{style:{color:"#4338ca",fontWeight:700},children:[U(L.montant)," FCFA"]})}),a.jsx("td",{children:a.jsx(xE,{value:L.rembourse||0,max:L.montant||0,onSave:ye=>i(L.id,ye)})}),a.jsx("td",{children:a.jsx("span",{style:{fontWeight:700,color:Y<=0?"var(--em-d)":"var(--coral)"},children:Y<=0?"✅ Soldé":U(Y)+" FCFA"})}),a.jsx("td",{children:a.jsx("button",{className:"btn btn-del btn-xs",onClick:async()=>await n("Supprimer cet investissement ?",{title:"Supprimer"})&&l(L.id),children:"✕"})})]},L.id)})})]})}),_.length>0&&a.jsxs("div",{style:{marginTop:14,padding:"10px 14px",background:"var(--bg)",borderRadius:10,display:"flex",gap:20,flexWrap:"wrap"},children:[su.map(L=>{const Y=_.filter(ye=>(ye.qui||"Celia")===L).reduce((ye,ie)=>ye+(ie.montant||0),0);return Y>0&&a.jsxs("span",{style:{fontSize:12,color:"var(--text2)"},children:["👤 ",L," : ",a.jsxs("strong",{style:{color:"#4338ca"},children:[U(Y)," FCFA"]})]},L)}),a.jsxs("span",{style:{fontSize:12,color:"var(--text2)"},children:["Total investi : ",a.jsxs("strong",{style:{color:"#4338ca"},children:[U(I)," FCFA"]})]}),a.jsxs("span",{style:{fontSize:12,color:"var(--text2)"},children:["Remboursé : ",a.jsxs("strong",{style:{color:"var(--em-d)"},children:[U(b)," FCFA"]})]}),a.jsxs("span",{style:{fontSize:12,color:"var(--text2)"},children:["Reste : ",a.jsxs("strong",{style:{color:"var(--coral)"},children:[U(I-b)," FCFA"]})]})]})]})]})}function xE({value:n,max:e,onSave:t}){const[r,s]=k.useState(!1),[i,l]=k.useState(n),c=()=>{s(!1);const h=Math.min(Number(i)||0,e);h!==n&&t(h)};return r?a.jsx("input",{type:"number",value:i,autoFocus:!0,min:0,max:e,onChange:h=>l(h.target.value),onBlur:c,onKeyDown:h=>{h.key==="Enter"&&c(),h.key==="Escape"&&s(!1)},style:{width:90,padding:"4px 8px",borderRadius:7,border:"1.5px solid var(--em)",background:"#fff",fontFamily:"Lexend,sans-serif",fontSize:13,outline:"none"}}):a.jsx("span",{onClick:()=>{l(n),s(!0)},title:"Cliquer pour modifier",style:{cursor:"pointer",fontWeight:600,color:n>=e?"var(--em-d)":n>0?"var(--text2)":"var(--text3)",borderBottom:"1.5px dashed var(--border)",paddingBottom:1,fontSize:13},children:n>0?U(n)+" FCFA":"—"})}function wE(){const{marges:n,loading:e,setMarge:t}=Va(),{ventes:r}=ur(),{produits:s}=kn(),[i,l]=k.useState(Re()),c=[...new Set([...r.map(w=>Lt(w.date||"")),Re()])].filter(Boolean).sort().reverse(),h=r.filter(w=>(w.date||"").startsWith(i)),d={};h.forEach(w=>{var R;const C=w.typeCredit?"Crédit téléphonique":((R=s.find(S=>S.id===w.prodId))==null?void 0:R.cat)||w.prodCat||"Autre";d[C]||(d[C]=0),d[C]+=w.total||0});const p=Object.entries(d).map(([w,C])=>({cat:w,rev:C,pct:n[w]??20,ben:Math.round(C*(n[w]??20)/100)})).sort((w,C)=>C.ben-w.ben),E=p.reduce((w,C)=>w+C.ben,0),T=h.reduce((w,C)=>w+(C.total||0),0);return e?a.jsx(Gt,{}):a.jsxs("div",{children:[a.jsx("div",{className:"topbar",children:a.jsx("div",{className:"page-title",children:"Marges & Bénéfices 💹"})}),a.jsxs("div",{style:{background:"linear-gradient(135deg,#f0fdf4,#dcfce7)",border:"1.5px solid rgba(14,165,107,.25)",borderRadius:16,padding:"16px 20px",marginBottom:20,display:"flex",alignItems:"center",gap:16,flexWrap:"wrap",boxShadow:"0 4px 16px rgba(14,165,107,.1)"},children:[a.jsx("div",{style:{fontSize:28},children:"💹"}),a.jsxs("div",{style:{flex:1},children:[a.jsx("div",{style:{fontSize:11,fontWeight:700,color:"var(--em-d)",textTransform:"uppercase",letterSpacing:".06em",marginBottom:6},children:"Bénéfice estimé"}),a.jsxs("div",{style:{fontFamily:"Nunito,sans-serif",fontWeight:900,fontSize:28,color:"var(--em-d)"},children:[U(E)," FCFA"]}),a.jsxs("div",{style:{fontSize:11,color:"var(--text3)",marginTop:4},children:["sur ",U(T)," FCFA de revenus"]})]}),a.jsxs("div",{style:{textAlign:"right"},children:[a.jsx("div",{style:{fontSize:10,color:"var(--em-d)",fontWeight:600,textTransform:"uppercase",marginBottom:4},children:"Marge moyenne"}),a.jsxs("div",{style:{fontFamily:"Nunito,sans-serif",fontWeight:900,fontSize:22,color:"var(--em)"},children:[T>0?Math.round(E/T*100):0,"%"]})]}),a.jsxs("div",{style:{minWidth:165},children:[a.jsx("div",{style:{fontSize:10,color:"var(--em-d)",fontWeight:600,textTransform:"uppercase",marginBottom:4},children:"Mois"}),a.jsx("select",{value:i,onChange:w=>l(w.target.value),style:{padding:"6px 30px 6px 10px",borderRadius:8,border:"1.5px solid rgba(14,165,107,.3)",background:"#fff",fontFamily:"Lexend,sans-serif",fontSize:13,color:"var(--text)",width:"100%"},children:c.map(w=>a.jsx("option",{value:w,children:Fe(w)},w))})]})]}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16},className:"two-col",children:[a.jsx(Ve,{title:`💰 Bénéfice par catégorie — ${Fe(i)}`,children:p.length===0?a.jsx("div",{style:{color:"var(--text3)",fontSize:13,padding:"20px 0"},children:"Aucune vente ce mois"}):p.map(({cat:w,rev:C,pct:R,ben:S})=>{const N=Math.max(...p.map(D=>D.ben),1),q=Math.round(S/N*100);return a.jsxs("div",{style:{marginBottom:14},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4},children:[a.jsx("span",{style:{fontSize:13,fontWeight:600},children:w}),a.jsxs("div",{style:{textAlign:"right"},children:[a.jsxs("span",{style:{fontFamily:"Nunito,sans-serif",fontWeight:800,fontSize:14,color:"var(--em-d)"},children:[U(S)," FCFA"]}),a.jsxs("span",{style:{fontSize:10,color:"var(--text3)",marginLeft:6},children:["(",R,"% de ",U(C)," FCFA)"]})]})]}),a.jsx("div",{className:"prog-track",children:a.jsx("div",{className:"prog-fill",style:{width:q+"%",background:"var(--em)"}})})]},w)})}),a.jsxs(Ve,{title:"⚙️ Configuration des marges",children:[a.jsx("div",{style:{fontSize:11,color:"var(--text3)",marginBottom:14},children:"Cliquez sur un % pour le modifier. Les valeurs sont sauvegardées automatiquement."}),Da.map(w=>a.jsx(TE,{cat:w,pct:n[w]??20,onSave:C=>t(w,C)},w))]})]})]})}function TE({cat:n,pct:e,onSave:t}){const[r,s]=k.useState(!1),[i,l]=k.useState(e),c=()=>{s(!1);const d=Math.min(100,Math.max(0,Number(i)||0));d!==e&&t(d)},h=e===0?"var(--text3)":e<20?"var(--coral)":e<50?"var(--gold)":"var(--em)";return a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:12},children:[a.jsx("span",{style:{fontSize:13,fontWeight:600,flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:n}),a.jsx("div",{style:{flex:2},children:a.jsx("div",{className:"prog-track",children:a.jsx("div",{className:"prog-fill",style:{width:e+"%",background:h,transition:"width .4s"}})})}),r?a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[a.jsx("input",{type:"number",value:i,autoFocus:!0,min:0,max:100,onChange:d=>l(d.target.value),onBlur:c,onKeyDown:d=>{d.key==="Enter"&&c(),d.key==="Escape"&&s(!1)},style:{width:60,padding:"3px 8px",borderRadius:7,border:"1.5px solid var(--em)",background:"#fff",fontFamily:"Lexend,sans-serif",fontSize:13,outline:"none",textAlign:"center"}}),a.jsx("span",{style:{fontSize:12,color:"var(--text2)"},children:"%"})]}):a.jsxs("button",{onClick:()=>{l(e),s(!0)},style:{minWidth:52,padding:"4px 10px",borderRadius:7,background:h==="var(--text3)"?"var(--bg)":`${h.replace("var(","rgba(").replace(")","")}`,border:`1.5px solid ${h}`,color:h,fontFamily:"Nunito,sans-serif",fontWeight:800,fontSize:14,cursor:"pointer",transition:"all .15s"},children:[e,"%"]})]})}const IE=[3,6,12];function AE(n){const[e,t]=Re().split("-").map(Number),r=new Date(e,t-n,1);return`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}`}const iu=[{id:"qty",label:"📦 Quantité",key:"qty"},{id:"ca",label:"💰 Somme vendue",key:"ca"},{id:"ben",label:"📈 Bénéfice estimé",key:"ben"}];function SE(){const{ventes:n,loading:e}=ur(),{produits:t,loading:r}=kn(),{marges:s}=Va(),[i,l]=k.useState(6),[c,h]=k.useState("ben"),[d,p]=k.useState("Toutes"),E=AE(i),{rows:T,credit:w,totals:C}=k.useMemo(()=>{const D={};let $={ca:0,nb:0};n.filter(x=>(x.date||"").slice(0,7)>=E).forEach(x=>{const _=t.find(v=>v.id===x.prodId),g=x.typeCredit?"Crédit téléphonique":(_==null?void 0:_.cat)||x.prodCat||"Autre";if(x.typeCredit){$.ca+=x.total||0,$.nb+=1;return}const y=x.prodId||x.prodNom;D[y]||(D[y]={key:y,nom:(_==null?void 0:_.nom)||x.prodNom||"—",cat:g,qty:0,ca:0,ben:0}),D[y].qty+=x.qty||0,D[y].ca+=x.total||0,D[y].ben+=(x.total||0)*(((s==null?void 0:s[g])??20)/100)});const j=Object.values(D).map(x=>({...x,ben:Math.round(x.ben)})),W={qty:j.reduce((x,_)=>x+_.qty,0),ca:j.reduce((x,_)=>x+_.ca,0)+$.ca,ben:j.reduce((x,_)=>x+_.ben,0)};return{rows:j,credit:$,totals:W}},[n,t,s,E]),R=iu.find(D=>D.id===c).key,S=T.filter(D=>d==="Toutes"||D.cat===d).sort((D,$)=>$[R]-D[R]||$.ca-D.ca),N=Math.max(...S.map(D=>D[R]),1),q=["Toutes",...Da.filter(D=>D!=="Crédit téléphonique")];return e||r?a.jsx(Gt,{}):a.jsxs("div",{children:[a.jsxs("div",{className:"topbar",children:[a.jsx("div",{className:"page-title",children:"Classement 🏆"}),a.jsxs("div",{className:"date-pill",children:[Fe(E)," → ",Fe(Re())]})]}),a.jsxs("div",{className:"stat-grid",children:[a.jsx(Te,{colorClass:"c0",icon:"💰",label:"Somme vendue",value:U(C.ca),sub:`FCFA · ${i} derniers mois`}),a.jsx(Te,{colorClass:"c3",icon:"📈",label:"Bénéfice estimé",value:U(C.ben),sub:"FCFA (hors crédit)"}),a.jsx(Te,{colorClass:"c1",icon:"📦",label:"Articles vendus",value:U(C.qty),sub:`${T.length} produit${T.length>1?"s":""} différent${T.length>1?"s":""}`})]}),a.jsxs("div",{className:"scard",children:[a.jsxs("div",{className:"flex-row",children:[IE.map(D=>a.jsxs("button",{className:`btn btn-sm ${i===D?"btn-em":"btn-outline"}`,onClick:()=>l(D),children:[D," mois"]},D)),a.jsx("span",{className:"spacer"}),a.jsx("select",{value:d,onChange:D=>p(D.target.value),style:{width:"auto",minWidth:160},children:q.map(D=>a.jsx("option",{children:D},D))})]}),a.jsxs("div",{className:"flex-row",style:{marginBottom:0},children:[a.jsx("span",{style:{fontSize:12,color:"var(--text2)",fontWeight:600},children:"Classer par :"}),iu.map(D=>a.jsx("button",{className:`btn btn-sm ${c===D.id?"btn-gold":"btn-outline"}`,onClick:()=>h(D.id),children:D.label},D.id))]})]}),a.jsx("div",{className:"scard",style:{padding:0,overflow:"hidden"},children:a.jsx("div",{className:"tw",children:a.jsxs("table",{children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"#"}),a.jsx("th",{children:"Produit"}),a.jsx("th",{style:{textAlign:"right"},children:"Qté"}),a.jsx("th",{style:{textAlign:"right"},children:"Somme vendue"}),a.jsx("th",{style:{textAlign:"right"},children:"% du total"}),a.jsx("th",{style:{textAlign:"right"},children:"Bénéfice estimé"})]})}),a.jsx("tbody",{children:S.length===0?a.jsx("tr",{children:a.jsx("td",{colSpan:6,children:a.jsx(ct,{icon:"🏆",text:"Aucune vente sur cette période"})})}):S.map((D,$)=>a.jsxs("tr",{children:[a.jsx("td",{style:{fontSize:16,whiteSpace:"nowrap"},children:Nd[$]||a.jsx("span",{style:{fontSize:12,color:"var(--text3)",fontWeight:700},children:$+1})}),a.jsxs("td",{children:[a.jsx("strong",{children:D.nom}),a.jsx("div",{style:{marginTop:2},children:a.jsx("span",{className:"badge b-light",children:D.cat})}),a.jsx("div",{className:"prog-track",style:{maxWidth:220},children:a.jsx("div",{className:"prog-fill",style:{width:`${D[R]/N*100}%`,background:"linear-gradient(90deg,var(--em),var(--em2))"}})})]}),a.jsx("td",{style:{textAlign:"right",fontWeight:c==="qty"?800:500},children:U(D.qty)}),a.jsxs("td",{style:{textAlign:"right",fontWeight:c==="ca"?800:500},children:[U(D.ca)," F"]}),a.jsxs("td",{style:{textAlign:"right",color:"var(--text3)"},children:[C.ca?Math.round(D.ca/C.ca*100):0,"%"]}),a.jsxs("td",{style:{textAlign:"right",fontWeight:c==="ben"?800:700,color:"var(--em-d)"},children:[U(D.ben)," F"]})]},D.key))})]})})}),w.ca>0&&d==="Toutes"&&a.jsx(Ve,{title:"📱 Crédit téléphonique (à part)",children:a.jsxs("div",{style:{fontSize:13,color:"var(--text2)"},children:[a.jsxs("strong",{style:{color:"var(--em-d)",fontFamily:"Nunito,sans-serif",fontSize:18},children:[U(w.ca)," FCFA"]})," ","vendus en ",w.nb," recharge",w.nb>1?"s":""," sur la période — non classé en quantité, et bénéfice estimé selon la marge définie pour cette catégorie."]})})]})}const ot={PRODUITS:"aeroport_produits",VENTES:"aeroport_ventes",DEPENSES:"aeroport_depenses"};function CE(){const{data:n,loading:e}=dn(ot.PRODUITS,"createdAt");return{produits:[...n].sort((l,c)=>(l.nom||"").localeCompare(c.nom||"","fr")),loading:e,addProduit:l=>$t(ut(ae,ot.PRODUITS),{nom:l.nom.trim(),stock:Number(l.stock)||0,prix:Number(l.prix)||0,createdAt:Ht()}),updateProduit:(l,c)=>Cn(Ie(ae,ot.PRODUITS,l),c),deleteProduit:l=>Wt(Ie(ae,ot.PRODUITS,l))}}function RE(){const{data:n,loading:e}=dn(ot.VENTES,"createdAt");return{ventes:n,loading:e,addVente:async s=>{await $t(ut(ae,ot.VENTES),{...s,createdAt:Ht()}),s.prodId&&await Cn(Ie(ae,ot.PRODUITS,s.prodId),{stock:Oo(-s.qty)})},deleteVente:async(s,i)=>{if(await Wt(Ie(ae,ot.VENTES,s.id)),i&&s.prodId)try{await Cn(Ie(ae,ot.PRODUITS,s.prodId),{stock:Oo(s.qty)})}catch{}}}}function PE(){const{data:n,loading:e}=dn(ot.DEPENSES,"createdAt");return{depenses:n,loading:e,addDepense:s=>$t(ut(ae,ot.DEPENSES),{...s,montant:Number(s.montant)||0,createdAt:Ht()}),deleteDepense:s=>Wt(Ie(ae,ot.DEPENSES,s))}}const ou=n=>n?n.slice(8,10)+"/"+n.slice(5,7)+"/"+n.slice(0,4):"";function au({value:n,suffix:e="",onSave:t}){const[r,s]=k.useState(!1),[i,l]=k.useState(n),c=()=>{s(!1);const h=Number(i)||0;h!==n&&t(h)};return r?a.jsx("input",{type:"number",value:i,autoFocus:!0,style:{width:90,padding:"6px 10px"},onChange:h=>l(h.target.value),onBlur:c,onKeyDown:h=>{h.key==="Enter"&&c(),h.key==="Escape"&&s(!1)}}):a.jsxs("span",{onClick:()=>{l(n),s(!0)},title:"Cliquer pour modifier",style:{cursor:"pointer",fontWeight:700,borderBottom:"1.5px dashed var(--border)"},children:[U(n),e]})}function jE(){const{confirm:n,alert:e}=Et(),{produits:t,loading:r,addProduit:s,updateProduit:i,deleteProduit:l}=CE(),{ventes:c,loading:h,addVente:d,deleteVente:p}=RE(),{depenses:E,loading:T,addDepense:w,deleteDepense:C}=PE(),[R,S]=k.useState("ventes"),[N,q]=k.useState(Re()),[D,$]=k.useState(""),[j,W]=k.useState(""),[x,_]=k.useState(""),[g,y]=k.useState(lt()),[v,I]=k.useState(""),[b,se]=k.useState(1),[L,Y]=k.useState(""),[ye,ie]=k.useState(lt()),[ge,Se]=k.useState(""),[Me,be]=k.useState(""),[he,Ge]=k.useState(!1),nt=k.useMemo(()=>[...new Set([...c.map(oe=>Lt(oe.date)),...E.map(oe=>Lt(oe.date)),Re()])].filter(Boolean).sort().reverse(),[c,E]),B=c.filter(O=>(O.date||"").startsWith(N)).sort((O,oe)=>(oe.date||"").localeCompare(O.date||"")||(oe.heure||"").localeCompare(O.heure||"")),Q=E.filter(O=>(O.date||"").startsWith(N)).sort((O,oe)=>(oe.date||"").localeCompare(O.date||"")),Ee=B.reduce((O,oe)=>O+(oe.total||0),0),Pe=Q.reduce((O,oe)=>O+(oe.montant||0),0),Le=Ee-Pe,F=O=>{I(O);const oe=t.find(rt=>rt.id===O);Y(oe?oe.prix:"")},te=async()=>{if(!D.trim())return e("Entrez un nom de produit.",{icon:"🏷️"});Ge(!0);try{await s({nom:D,stock:j,prix:x}),$(""),W(""),_("")}catch(O){await e("Erreur : "+O.message,{title:"Erreur",icon:"⚠️"})}Ge(!1)},H=async()=>{const O=t.find(mt=>mt.id===v);if(!O)return e("Choisissez un produit.",{icon:"🛍️"});const oe=Number(b),rt=Number(L);if(!oe||oe<=0)return e("Quantité invalide.");if(oe>O.stock)return e(`Stock insuffisant ! Restant : ${O.stock}`,{title:"Stock insuffisant",icon:"📦"});Ge(!0);try{await d({date:g,heure:new Date().toTimeString().slice(0,5),prodId:O.id,prodNom:O.nom,qty:oe,prix:rt,total:oe*rt}),se(1),I(""),Y("")}catch(mt){await e("Erreur : "+mt.message,{title:"Erreur",icon:"⚠️"})}finally{Ge(!1)}},X=async()=>{if(!ge.trim()||!Me)return e("Remplissez la description et le montant.",{icon:"💸"});Ge(!0);try{await w({date:ye,desc:ge.trim(),montant:Me}),Se(""),be("")}catch(O){await e("Erreur : "+O.message,{title:"Erreur",icon:"⚠️"})}Ge(!1)};return r||h||T?a.jsx(Gt,{}):a.jsxs("div",{children:[a.jsxs("div",{className:"topbar",children:[a.jsx("div",{className:"page-title",children:"Boutique aéroport ✈️"}),a.jsx("select",{value:N,onChange:O=>q(O.target.value),style:{width:"auto"},children:nt.map(O=>a.jsx("option",{value:O,children:Fe(O)},O))})]}),a.jsx("div",{style:{fontSize:12,color:"var(--text2)",marginBottom:16},children:"Espace séparé de la boutique principale — rien ici n'est ajouté aux ventes, stocks ou à la caisse de Lomé."}),a.jsxs("div",{className:"stat-grid",children:[a.jsx(Te,{colorClass:"c0",icon:"💰",label:"Ventes",value:U(Ee),sub:`FCFA · ${B.length} vente${B.length>1?"s":""}`}),a.jsx(Te,{colorClass:"c2",icon:"💸",label:"Dépenses",value:U(Pe),sub:`FCFA · ${Q.length} dépense${Q.length>1?"s":""}`}),a.jsx(Te,{colorClass:Le>=0?"c3":"c2",icon:"📊",label:"Résultat",value:U(Le),sub:"ventes − dépenses"})]}),a.jsx("div",{className:"flex-row",children:[["ventes","💰 Ventes"],["produits","📦 Produits & stock"],["depenses","💸 Dépenses"]].map(([O,oe])=>a.jsx("button",{className:`btn btn-sm ${R===O?"btn-em":"btn-outline"}`,onClick:()=>S(O),children:oe},O))}),R==="ventes"&&a.jsxs(a.Fragment,{children:[a.jsxs(Ve,{title:"Nouvelle vente",children:[a.jsxs("div",{className:"form-grid",children:[a.jsx(me,{label:"Date",children:a.jsx("input",{type:"date",value:g,onChange:O=>y(O.target.value)})}),a.jsx(me,{label:"Produit",children:a.jsxs("select",{value:v,onChange:O=>F(O.target.value),children:[a.jsx("option",{value:"",children:"— Choisir —"}),t.map(O=>a.jsxs("option",{value:O.id,children:[O.nom," (stock : ",O.stock,")"]},O.id))]})}),a.jsx(me,{label:"Quantité",children:a.jsx("input",{type:"number",min:"1",value:b,onChange:O=>se(O.target.value)})}),a.jsx(me,{label:"Prix unitaire (FCFA)",children:a.jsx("input",{type:"number",value:L,onChange:O=>Y(O.target.value),placeholder:"0"})})]}),a.jsxs("div",{className:"flex-row",style:{marginBottom:0},children:[a.jsx("button",{className:"btn btn-em",onClick:H,disabled:he,children:he?"…":"✚ Enregistrer la vente"}),v&&L!==""&&a.jsxs("span",{style:{fontWeight:800,color:"var(--em-d)"},children:["Total : ",U((Number(b)||0)*(Number(L)||0))," FCFA"]})]})]}),a.jsx("div",{className:"scard",style:{padding:0,overflow:"hidden"},children:a.jsx("div",{className:"tw",children:a.jsxs("table",{children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Date"}),a.jsx("th",{children:"Produit"}),a.jsx("th",{children:"Qté"}),a.jsx("th",{children:"Prix"}),a.jsx("th",{children:"Total"}),a.jsx("th",{})]})}),a.jsx("tbody",{children:B.length===0?a.jsx("tr",{children:a.jsx("td",{colSpan:6,children:a.jsx(ct,{icon:"💰",text:"Aucune vente ce mois"})})}):B.map(O=>a.jsxs("tr",{children:[a.jsx("td",{style:{whiteSpace:"nowrap"},children:ou(O.date)}),a.jsx("td",{children:a.jsx("strong",{children:O.prodNom})}),a.jsx("td",{children:O.qty}),a.jsx("td",{children:U(O.prix)}),a.jsxs("td",{style:{fontWeight:800,color:"var(--em-d)"},children:[U(O.total)," F"]}),a.jsx("td",{children:a.jsx("button",{className:"btn btn-del btn-xs",onClick:async()=>{await n("Supprimer cette vente ? Le stock sera remis.",{title:"Supprimer la vente"})&&p(O,!0)},children:"✕"})})]},O.id))})]})})})]}),R==="produits"&&a.jsxs(a.Fragment,{children:[a.jsxs(Ve,{title:"Ajouter un produit",children:[a.jsxs("div",{className:"form-grid",children:[a.jsx(me,{label:"Nom",children:a.jsx("input",{value:D,onChange:O=>$(O.target.value),placeholder:"Ex: Sac cuir noir"})}),a.jsx(me,{label:"Stock",children:a.jsx("input",{type:"number",min:"0",value:j,onChange:O=>W(O.target.value),placeholder:"0"})}),a.jsx(me,{label:"Prix de vente (FCFA)",children:a.jsx("input",{type:"number",value:x,onChange:O=>_(O.target.value),placeholder:"0"})})]}),a.jsx("button",{className:"btn btn-em",onClick:te,disabled:he,children:"✚ Ajouter"})]}),a.jsx("div",{className:"scard",style:{padding:0,overflow:"hidden"},children:a.jsx("div",{className:"tw",children:a.jsxs("table",{children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Produit"}),a.jsx("th",{children:"Stock"}),a.jsx("th",{children:"Prix"}),a.jsx("th",{})]})}),a.jsx("tbody",{children:t.length===0?a.jsx("tr",{children:a.jsx("td",{colSpan:4,children:a.jsx(ct,{icon:"📦",text:"Aucun produit — ajoutes-en un ci-dessus"})})}):t.map(O=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsx("strong",{children:O.nom})}),a.jsx("td",{children:a.jsx(au,{value:O.stock||0,onSave:oe=>i(O.id,{stock:oe})})}),a.jsx("td",{children:a.jsx(au,{value:O.prix||0,suffix:" F",onSave:oe=>i(O.id,{prix:oe})})}),a.jsx("td",{children:a.jsx("button",{className:"btn btn-del btn-xs",onClick:async()=>{await n(`Supprimer « ${O.nom} » ?`,{title:"Supprimer le produit"})&&l(O.id)},children:"✕"})})]},O.id))})]})})}),a.jsx("div",{style:{fontSize:11,color:"var(--text3)",marginTop:8},children:"Clique sur un stock ou un prix pour le modifier."})]}),R==="depenses"&&a.jsxs(a.Fragment,{children:[a.jsxs(Ve,{title:"Nouvelle dépense",children:[a.jsxs("div",{className:"form-grid",children:[a.jsx(me,{label:"Date",children:a.jsx("input",{type:"date",value:ye,onChange:O=>ie(O.target.value)})}),a.jsx(me,{label:"Description",children:a.jsx("input",{value:ge,onChange:O=>Se(O.target.value),placeholder:"Ex: Transport, emplacement…"})}),a.jsx(me,{label:"Montant (FCFA)",children:a.jsx("input",{type:"number",value:Me,onChange:O=>be(O.target.value),placeholder:"0"})})]}),a.jsx("button",{className:"btn btn-em",onClick:X,disabled:he,children:"✚ Ajouter"})]}),a.jsx("div",{className:"scard",style:{padding:0,overflow:"hidden"},children:a.jsx("div",{className:"tw",children:a.jsxs("table",{children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Date"}),a.jsx("th",{children:"Description"}),a.jsx("th",{children:"Montant"}),a.jsx("th",{})]})}),a.jsx("tbody",{children:Q.length===0?a.jsx("tr",{children:a.jsx("td",{colSpan:4,children:a.jsx(ct,{icon:"💸",text:"Aucune dépense ce mois"})})}):Q.map(O=>a.jsxs("tr",{children:[a.jsx("td",{style:{whiteSpace:"nowrap"},children:ou(O.date)}),a.jsx("td",{children:a.jsx("strong",{children:O.desc})}),a.jsxs("td",{style:{fontWeight:800,color:"var(--coral)"},children:[U(O.montant)," F"]}),a.jsx("td",{children:a.jsx("button",{className:"btn btn-del btn-xs",onClick:async()=>{await n("Supprimer cette dépense ?",{title:"Supprimer la dépense"})&&C(O.id)},children:"✕"})})]},O.id))})]})})})]})]})}const qs=[{col:le.PRODUITS,sheet:"Produits"},{col:le.VENTES,sheet:"Ventes"},{col:le.DEPENSES,sheet:"Dépenses"},{col:le.CAISSE,sheet:"Caisse & objectifs"},{col:le.MARGES,sheet:"Marges"},{col:le.NOTES,sheet:"Notes"},{col:le.REAPPROS,sheet:"Réappros"},{col:le.INVESTISSEMENTS,sheet:"Investissements"},{col:ot.PRODUITS,sheet:"Aéroport produits"},{col:ot.VENTES,sheet:"Aéroport ventes"},{col:ot.DEPENSES,sheet:"Aéroport dépenses"}],Md="boutique_last_backup",kE=()=>{try{return localStorage.getItem(Md)}catch{return null}},NE=()=>{try{localStorage.setItem(Md,new Date().toISOString())}catch{}},DE=n=>n&&typeof n.toDate=="function"?n.toDate().toISOString():n;async function lu(){const n={},e=[];for(const{col:t,sheet:r}of qs)try{const s=await Ad(ut(ae,t));n[t]={sheet:r,rows:s.docs.map(i=>{const l={id:i.id};return Object.entries(i.data()).forEach(([c,h])=>{l[c]=DE(h)}),l})}}catch(s){e.push(`${r} (${s.code||s.message})`),n[t]={sheet:r,rows:[]}}return{data:n,erreurs:e}}function cu(n,e){const t=URL.createObjectURL(n),r=document.createElement("a");r.href=t,r.download=e,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(t),2e3)}function VE(n){const{id:e,...t}=n;if(typeof t.createdAt=="string"){const r=new Date(t.createdAt);isNaN(r)||(t.createdAt=ke.fromDate(r))}return{id:String(e),data:t}}function OE(){const{confirm:n}=Et(),[e,t]=k.useState(null),[r,s]=k.useState(!1),[i,l]=k.useState(null),[c,h]=k.useState(""),[d,p]=k.useState(null),[E,T]=k.useState(kE()),w=async N=>{h(N),p(null);try{const{data:q,erreurs:D}=await lu(),$=Object.values(q).reduce((W,x)=>W+x.rows.length,0),j=`boutique-sauvegarde-${lt()}`;if(N==="json"){const W={exportedAt:new Date().toISOString(),collections:{}};Object.entries(q).forEach(([x,_])=>{W.collections[x]=_.rows}),cu(new Blob([JSON.stringify(W,null,2)],{type:"application/json"}),j+".json")}else{const W=await pt(()=>import("./xlsx-Cznzrv2E.js"),[]),x=W.utils.book_new();if(Object.values(q).forEach(({sheet:_,rows:g})=>{if(g.length===0)return;const y=[...new Set(g.flatMap(se=>Object.keys(se)))],v=["date","heure",...y.filter(se=>!["date","heure","id"].includes(se)),"id"].filter(se=>y.includes(se)),I=[...g].sort((se,L)=>String(L.date||"").localeCompare(String(se.date||""))),b=W.utils.json_to_sheet(I,{header:v});W.utils.book_append_sheet(x,b,_.slice(0,31))}),x.SheetNames.length===0)throw new Error("Aucune donnée trouvée");W.writeFile(x,j+".xlsx")}NE(),T(new Date().toISOString()),p({ok:!0,texte:`${$} enregistrements exportés.`,erreurs:D})}catch(q){p({ok:!1,texte:"Erreur : "+q.message,erreurs:[]})}h("")},C=async N=>{var D;const q=(D=N.target.files)==null?void 0:D[0];if(N.target.value="",l(null),t(null),!!q)try{const $=JSON.parse(await q.text()),j=$.collections;if(!j||typeof j!="object")throw new Error("Ce fichier n'est pas une sauvegarde de la boutique (JSON).");const W=new Set(qs.map(g=>g.col)),x={};Object.entries(j).forEach(([g,y])=>{W.has(g)&&Array.isArray(y)&&(x[g]=y.filter(v=>v&&v.id))});const _=qs.filter(g=>{var y;return(y=x[g.col])==null?void 0:y.length}).map(g=>({sheet:g.sheet,n:x[g.col].length}));if(_.length===0)throw new Error("Aucune donnée de la boutique trouvée dans ce fichier.");t({fichier:q.name,date:$.exportedAt,collections:x,resume:_})}catch($){l({ok:!1,texte:"Fichier illisible : "+$.message})}},R=async()=>{const N=e.resume.reduce((D,$)=>D+$.n,0);if(await n(`Restaurer ${N} enregistrements ? Ceux qui existent déjà seront remplacés par la version du fichier. Rien ne sera supprimé. Une copie de l'état actuel est téléchargée juste avant.`,{title:"Restaurer la sauvegarde",icon:"♻️",okLabel:"Restaurer"})){s(!0),l(null);try{const D=await lu(),$={exportedAt:new Date().toISOString(),collections:{}};Object.entries(D.data).forEach(([x,_])=>{$.collections[x]=_.rows}),cu(new Blob([JSON.stringify($,null,2)],{type:"application/json"}),`boutique-avant-restauration-${lt()}.json`);let j=0;const W=[];for(const{col:x,sheet:_}of qs){const g=e.collections[x];if(g!=null&&g.length)try{for(let y=0;y<g.length;y+=400){const v=Rd(ae);g.slice(y,y+400).forEach(I=>{const{id:b,data:se}=VE(I);v.set(Ie(ae,x,b),se)}),await v.commit(),j+=Math.min(400,g.length-y)}}catch(y){W.push(`${_} (${y.code||y.message})`)}}l({ok:W.length===0,texte:`${j} enregistrements restaurés.`+(W.length?` Échec : ${W.join(", ")}.`:"")}),t(null)}catch(D){l({ok:!1,texte:"Erreur : "+D.message})}s(!1)}},S=E?new Date(E).toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"})+" à "+new Date(E).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):"jamais (sur cet appareil)";return a.jsxs("div",{children:[a.jsx("div",{className:"topbar",children:a.jsx("div",{className:"page-title",children:"Sauvegarde 💾"})}),a.jsxs(Ve,{title:"Exporter toutes mes données",children:[a.jsx("p",{style:{fontSize:13,color:"var(--text2)",lineHeight:1.6,marginBottom:16},children:"Télécharge une copie complète : produits, ventes, dépenses, caisse et objectifs, marges, notes, réappros, investissements, et la boutique aéroport. Garde le fichier sur ton téléphone, ton ordinateur ou dans un mail."}),a.jsxs("div",{className:"flex-row",children:[a.jsx("button",{className:"btn btn-em",onClick:()=>w("xlsx"),disabled:!!c,children:c==="xlsx"?"… export en cours":"📗 Télécharger en Excel"}),a.jsx("button",{className:"btn btn-gold",onClick:()=>w("json"),disabled:!!c,children:c==="json"?"… export en cours":"🗂 Télécharger en JSON"})]}),a.jsxs("div",{style:{fontSize:12,color:"var(--text3)"},children:["Dernière sauvegarde sur cet appareil : ",a.jsx("strong",{style:{color:"var(--em-d)"},children:S})]}),d&&a.jsxs("div",{style:{marginTop:14,padding:"12px 16px",borderRadius:14,fontSize:13,fontWeight:600,background:d.ok?"var(--em-g)":"var(--coral-g)",color:d.ok?"var(--em-d)":"var(--coral)"},children:[d.ok?"✅ ":"⚠️ ",d.texte,d.erreurs.length>0&&a.jsxs("div",{style:{marginTop:6,fontWeight:500,fontSize:12},children:["Non lus : ",d.erreurs.join(", ")," — vérifie les règles Firestore de ces collections."]})]})]}),a.jsxs(Ve,{title:"Restaurer une sauvegarde ♻️",children:[a.jsxs("p",{style:{fontSize:13,color:"var(--text2)",lineHeight:1.6,marginBottom:14},children:["En cas de problème (données effacées ou modifiées par erreur), choisis un fichier ",a.jsx("strong",{children:"JSON"})," exporté plus haut. Les données du fichier sont remises dans la base : ce qui existe déjà est remplacé par la version du fichier, le reste n'est pas touché. Rien n'est supprimé."]}),a.jsxs("label",{className:"btn btn-outline",style:{cursor:"pointer"},children:["📂 Choisir un fichier JSON",a.jsx("input",{type:"file",accept:"application/json,.json",onChange:C,style:{display:"none"}})]}),e&&a.jsxs("div",{style:{marginTop:16},children:[a.jsxs("div",{style:{fontSize:13,color:"var(--text2)",marginBottom:8},children:[a.jsx("strong",{children:e.fichier}),e.date&&a.jsxs(a.Fragment,{children:[" — sauvegarde du ",new Date(e.date).toLocaleDateString("fr-FR")]})]}),a.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:6,marginBottom:14},children:e.resume.map(N=>a.jsxs("span",{className:"badge b-green",children:[N.sheet," : ",N.n]},N.sheet))}),a.jsxs("div",{className:"flex-row",style:{marginBottom:0},children:[a.jsx("button",{className:"btn btn-gold",onClick:R,disabled:r,children:r?"… restauration":"♻️ Restaurer ces données"}),a.jsx("button",{className:"btn btn-outline",onClick:()=>t(null),disabled:r,children:"Annuler"})]})]}),i&&a.jsxs("div",{style:{marginTop:14,padding:"12px 16px",borderRadius:14,fontSize:13,fontWeight:600,background:i.ok?"var(--em-g)":"var(--coral-g)",color:i.ok?"var(--em-d)":"var(--coral)"},children:[i.ok?"✅ ":"⚠️ ",i.texte]})]}),a.jsx(Ve,{title:"Quel format choisir ?",children:a.jsxs("div",{style:{fontSize:13,color:"var(--text2)",lineHeight:1.7},children:[a.jsx("strong",{children:"Excel"})," : une feuille par type de données, pour regarder ou calculer tranquillement.",a.jsx("br",{}),a.jsx("strong",{children:"JSON"})," : la copie technique complète, avec tous les champs. C'est celle que tu peux restaurer ci-dessus si la base était un jour vidée. Un export de chaque, une fois par mois, est une bonne habitude."]})})]})}const ME={dashboard:Od,ventes:fE,stocks:yE,depenses:_E,historique:vE,investissements:bE,marges:wE,classement:SE,aeroport:jE,sauvegarde:OE};function FE({user:n}){const[e,t]=k.useState("dashboard"),[r,s]=k.useState(!1);k.useEffect(()=>{const h=()=>s(!0);return window.addEventListener("firebase-denied",h),()=>window.removeEventListener("firebase-denied",h)},[]);const[i,l]=k.useState(!1),c=ME[e]||Od;return a.jsxs("div",{className:"shell",children:[a.jsx("button",{className:"ham",onClick:()=>l(h=>!h),children:"☰"}),a.jsx(aE,{page:e,setPage:t,open:i,onClose:()=>l(!1),user:n}),a.jsxs("main",{className:"main",children:[r&&a.jsxs("div",{className:"alert-strip",children:[a.jsx("span",{style:{fontSize:20},children:"🔒"}),a.jsxs("div",{style:{flex:1,fontSize:13,color:"var(--coral)",fontWeight:600},children:["Accès refusé aux données pour ",n.email,". Ce compte n'est pas autorisé dans les règles Firestore."]})]}),a.jsx(c,{setPage:t})]})]})}function $E(){const[n,e]=k.useState(void 0);return k.useEffect(()=>Gm(Hn,t=>e(t)),[]),n===void 0?a.jsx("div",{className:"login-wrap",children:a.jsx("div",{className:"spinner"})}):n?a.jsx(FE,{user:n}):a.jsx(eE,{})}export{$E as default};

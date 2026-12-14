/*! Glowline 0.1.0-beta.5 | MIT | https://github.com/NathanBland/glowline-dashboard
 * Includes Lit, Copyright (c) 2017 Google LLC, BSD-3-Clause. See NOTICE.md. */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),n=new WeakMap;let a=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=n.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&n.set(i,t))}return t}toString(){return this.cssText}};const s=(t,...e)=>{const n=1===t.length?t[0]:e.reduce((e,i,n)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[n+1],t[0]);return new a(n,t,i)},r=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new a("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:o,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:p,getPrototypeOf:h}=Object,m=globalThis,u=m.trustedTypes,g=u?u.emptyScript:"",f=m.reactiveElementPolyfillSupport,b=(t,e)=>t,y={toAttribute(t,e){switch(e){case Boolean:t=t?g:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},v=(t,e)=>!o(t,e),x={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:v};Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let _=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=x){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),n=this.getPropertyDescriptor(t,i,e);void 0!==n&&l(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){const{get:n,set:a}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:n,set(e){const s=n?.call(this);a?.call(this,e),this.requestUpdate(t,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??x}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const t=h(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const t=this.properties,e=[...d(t),...p(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(r(t))}else void 0!==t&&e.push(r(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,n)=>{if(e)i.adoptedStyleSheets=n.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of n){const n=document.createElement("style"),a=t.litNonce;void 0!==a&&n.setAttribute("nonce",a),n.textContent=e.cssText,i.appendChild(n)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,i);if(void 0!==n&&!0===i.reflect){const a=(void 0!==i.converter?.toAttribute?i.converter:y).toAttribute(e,i.type);this._$Em=t,null==a?this.removeAttribute(n):this.setAttribute(n,a),this._$Em=null}}_$AK(t,e){const i=this.constructor,n=i._$Eh.get(t);if(void 0!==n&&this._$Em!==n){const t=i.getPropertyOptions(n),a="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:y;this._$Em=n;const s=a.fromAttribute(e,t.type);this[n]=s??this._$Ej?.get(n)??s,this._$Em=null}}requestUpdate(t,e,i,n=!1,a){if(void 0!==t){const s=this.constructor;if(!1===n&&(a=this[t]),i??=s.getPropertyOptions(t),!((i.hasChanged??v)(a,e)||i.useDefault&&i.reflect&&a===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:n,wrapped:a},s){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??e??this[t]),!0!==a||void 0!==s)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===n&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,n=this[e];!0!==t||this._$AL.has(e)||void 0===n||this.C(e,void 0,i,n)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};_.elementStyles=[],_.shadowRootOptions={mode:"open"},_[b("elementProperties")]=new Map,_[b("finalized")]=new Map,f?.({ReactiveElement:_}),(m.reactiveElementVersions??=[]).push("2.1.2");const w=globalThis,$=t=>t,k=w.trustedTypes,S=k?k.createPolicy("lit-html",{createHTML:t=>t}):void 0,A="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+E,z=`<${C}>`,M=document,O=()=>M.createComment(""),N=t=>null===t||"object"!=typeof t&&"function"!=typeof t,P=Array.isArray,T="[ \t\n\f\r]",j=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,L=/-->/g,R=/>/g,U=RegExp(`>|${T}(?:([^\\s"'>=/]+)(${T}*=${T}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),H=/'/g,D=/"/g,W=/^(?:script|style|textarea|title)$/i,G=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),I=G(1),B=G(2),F=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),V=new WeakMap,Y=M.createTreeWalker(M,129);function J(t,e){if(!P(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}const K=(t,e)=>{const i=t.length-1,n=[];let a,s=2===e?"<svg>":3===e?"<math>":"",r=j;for(let e=0;e<i;e++){const i=t[e];let o,l,c=-1,d=0;for(;d<i.length&&(r.lastIndex=d,l=r.exec(i),null!==l);)d=r.lastIndex,r===j?"!--"===l[1]?r=L:void 0!==l[1]?r=R:void 0!==l[2]?(W.test(l[2])&&(a=RegExp("</"+l[2],"g")),r=U):void 0!==l[3]&&(r=U):r===U?">"===l[0]?(r=a??j,c=-1):void 0===l[1]?c=-2:(c=r.lastIndex-l[2].length,o=l[1],r=void 0===l[3]?U:'"'===l[3]?D:H):r===D||r===H?r=U:r===L||r===R?r=j:(r=U,a=void 0);const p=r===U&&t[e+1].startsWith("/>")?" ":"";s+=r===j?i+z:c>=0?(n.push(o),i.slice(0,c)+A+i.slice(c)+E+p):i+E+(-2===c?e:p)}return[J(t,s+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),n]};class Z{constructor({strings:t,_$litType$:e},i){let n;this.parts=[];let a=0,s=0;const r=t.length-1,o=this.parts,[l,c]=K(t,e);if(this.el=Z.createElement(l,i),Y.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(n=Y.nextNode())&&o.length<r;){if(1===n.nodeType){if(n.hasAttributes())for(const t of n.getAttributeNames())if(t.endsWith(A)){const e=c[s++],i=n.getAttribute(t).split(E),r=/([.?@])?(.*)/.exec(e);o.push({type:1,index:a,name:r[2],strings:i,ctor:"."===r[1]?it:"?"===r[1]?nt:"@"===r[1]?at:et}),n.removeAttribute(t)}else t.startsWith(E)&&(o.push({type:6,index:a}),n.removeAttribute(t));if(W.test(n.tagName)){const t=n.textContent.split(E),e=t.length-1;if(e>0){n.textContent=k?k.emptyScript:"";for(let i=0;i<e;i++)n.append(t[i],O()),Y.nextNode(),o.push({type:2,index:++a});n.append(t[e],O())}}}else if(8===n.nodeType)if(n.data===C)o.push({type:2,index:a});else{let t=-1;for(;-1!==(t=n.data.indexOf(E,t+1));)o.push({type:7,index:a}),t+=E.length-1}a++}}static createElement(t,e){const i=M.createElement("template");return i.innerHTML=t,i}}function X(t,e,i=t,n){if(e===F)return e;let a=void 0!==n?i._$Co?.[n]:i._$Cl;const s=N(e)?void 0:e._$litDirective$;return a?.constructor!==s&&(a?._$AO?.(!1),void 0===s?a=void 0:(a=new s(t),a._$AT(t,i,n)),void 0!==n?(i._$Co??=[])[n]=a:i._$Cl=a),void 0!==a&&(e=X(t,a._$AS(t,e.values),a,n)),e}class Q{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,n=(t?.creationScope??M).importNode(e,!0);Y.currentNode=n;let a=Y.nextNode(),s=0,r=0,o=i[0];for(;void 0!==o;){if(s===o.index){let e;2===o.type?e=new tt(a,a.nextSibling,this,t):1===o.type?e=new o.ctor(a,o.name,o.strings,this,t):6===o.type&&(e=new st(a,this,t)),this._$AV.push(e),o=i[++r]}s!==o?.index&&(a=Y.nextNode(),s++)}return Y.currentNode=M,n}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class tt{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,n){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=X(this,t,e),N(t)?t===q||null==t||""===t?(this._$AH!==q&&this._$AR(),this._$AH=q):t!==this._$AH&&t!==F&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>P(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==q&&N(this._$AH)?this._$AA.nextSibling.data=t:this.T(M.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,n="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=Z.createElement(J(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(e);else{const t=new Q(n,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=V.get(t.strings);return void 0===e&&V.set(t.strings,e=new Z(t)),e}k(t){P(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,n=0;for(const a of t)n===e.length?e.push(i=new tt(this.O(O()),this.O(O()),this,this.options)):i=e[n],i._$AI(a),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=$(t).nextSibling;$(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class et{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,n,a){this.type=1,this._$AH=q,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=a,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=q}_$AI(t,e=this,i,n){const a=this.strings;let s=!1;if(void 0===a)t=X(this,t,e,0),s=!N(t)||t!==this._$AH&&t!==F,s&&(this._$AH=t);else{const n=t;let r,o;for(t=a[0],r=0;r<a.length-1;r++)o=X(this,n[i+r],e,r),o===F&&(o=this._$AH[r]),s||=!N(o)||o!==this._$AH[r],o===q?t=q:t!==q&&(t+=(o??"")+a[r+1]),this._$AH[r]=o}s&&!n&&this.j(t)}j(t){t===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class it extends et{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===q?void 0:t}}class nt extends et{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==q)}}class at extends et{constructor(t,e,i,n,a){super(t,e,i,n,a),this.type=5}_$AI(t,e=this){if((t=X(this,t,e,0)??q)===F)return;const i=this._$AH,n=t===q&&i!==q||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,a=t!==q&&(i===q||n);n&&this.element.removeEventListener(this.name,this,i),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class st{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){X(this,t)}}const rt=w.litHtmlPolyfillSupport;rt?.(Z,tt),(w.litHtmlVersions??=[]).push("3.3.3");const ot=globalThis;class lt extends _{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const n=i?.renderBefore??e;let a=n._$litPart$;if(void 0===a){const t=i?.renderBefore??null;n._$litPart$=a=new tt(e.insertBefore(O(),t),t,void 0,i??{})}return a._$AI(t),a})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return F}}lt._$litElement$=!0,lt.finalized=!0,ot.litElementHydrateSupport?.({LitElement:lt});const ct=ot.litElementPolyfillSupport;ct?.({LitElement:lt}),(ot.litElementVersions??=[]).push("4.2.2");const dt=s`
  :host {
    --gl-font: "Inter Variable", Inter, system-ui, -apple-system, "SF Pro Text", Roboto, sans-serif;
    --gl-radius: 10.4px;
    --gl-text: var(--primary-text-color);
    --gl-muted: var(--secondary-text-color);
    --gl-card: color-mix(in srgb, var(--primary-text-color) 5%, var(--card-background-color, var(--ha-card-background)));
    --gl-w3: color-mix(in srgb, var(--primary-text-color) 3%, transparent);
    --gl-w6: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    --gl-w10: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
    --gl-w16: color-mix(in srgb, var(--primary-text-color) 16%, transparent);
    --gl-w24: color-mix(in srgb, var(--primary-text-color) 24%, transparent);
    --gl-win: color-mix(in srgb, #7dffbc 62%, var(--primary-text-color));
    --gl-loss: color-mix(in srgb, #ff9b9b 62%, var(--primary-text-color));
    --gl-amber: color-mix(in srgb, #ffd28a 62%, var(--primary-text-color));
    --gl-cyan: color-mix(in srgb, #7ee7ff 62%, var(--primary-text-color));
    --gl-purple: color-mix(in srgb, #c9a2ff 62%, var(--primary-text-color));
    --gl-primary: var(--primary-color, #3396ff);
    display: block;
    font-family: var(--gl-font);
    color: var(--gl-text);
    -webkit-tap-highlight-color: transparent;
  }
  ha-card {
    background: var(--gl-card);
    border: none;
    border-radius: var(--gl-radius);
    box-shadow: none;
    overflow: hidden;
    position: relative;
    height: 100%;
    box-sizing: border-box;
    transition:
      background 0.6s ease,
      box-shadow 0.6s ease,
      transform 0.25s ease;
  }
  .clickable {
    cursor: pointer;
    user-select: none;
  }
  .muted {
    color: var(--gl-muted);
  }
  .ellipsis {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    min-width: 0;
  }
  @keyframes gl-breathe {
    0%,
    100% {
      opacity: 0.75;
    }
    50% {
      opacity: 1;
    }
  }
  @keyframes gl-neon {
    0%,
    100% {
      filter: brightness(0.92);
    }
    50% {
      filter: brightness(1.12);
    }
  }
  @keyframes gl-alert {
    0% {
      box-shadow: 0 0 0 0 rgba(255, 99, 99, 0.5);
    }
    70% {
      box-shadow: 0 0 0 10px rgba(255, 99, 99, 0);
    }
    100% {
      box-shadow: 0 0 0 0 rgba(255, 99, 99, 0);
    }
  }
  @keyframes gl-ping {
    0% {
      box-shadow: 0 0 0 0 rgba(92, 242, 165, 0.55);
    }
    70% {
      box-shadow: 0 0 0 10px rgba(92, 242, 165, 0);
    }
    100% {
      box-shadow: 0 0 0 0 rgba(92, 242, 165, 0);
    }
  }
  @keyframes gl-pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.35;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation: none !important;
    }
  }
`,pt=[255,193,7],ht=[255,255,255],mt=[250,204,21],ut={white:ht,yellow:mt,warm:pt,amber:pt};function gt(t,e){return function(t){if(Array.isArray(t))return 3===t.length&&t.every(t=>Number.isFinite(t))?t.map(Number):void 0;if("string"!=typeof t||!t.trim())return;const e=t.trim().toLowerCase();if(ut[e])return ut[e];const i=/^#?([0-9a-f]{6})$/.exec(e);if(i)return[0,2,4].map(t=>parseInt(i[1].slice(t,t+2),16));const n=e.split(",").map(t=>Number(t.trim()));return 3===n.length&&n.every(t=>Number.isFinite(t))?n:void 0}(e)??(t?ht:mt)}function ft(t,e=mt){const i=t?.attributes.rgb_color;return i&&3===i.length?Math.min(...i)>225?e:i:e}const bt=t=>String(Math.round(10*t)/10),yt=(t,e=1)=>`rgba(${t[0]},${t[1]},${t[2]},${(t=>String(Math.round(1e3*t)/1e3))(e)})`,vt=t=>Math.max(0,Math.min(1,(t??255)/255));function xt(t,e,i,n){var a,s=arguments.length,r=s<3?e:null===n?n=Object.getOwnPropertyDescriptor(e,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(t,e,i,n);else for(var o=t.length-1;o>=0;o--)(a=t[o])&&(r=(s<3?a(r):s>3?a(e,i,r):a(e,i))||r);return s>3&&r&&Object.defineProperty(e,i,r),r}"function"==typeof SuppressedError&&SuppressedError;const _t={attribute:!0,type:String,converter:y,reflect:!1,hasChanged:v},wt=(t=_t,e,i)=>{const{kind:n,metadata:a}=i;let s=globalThis.litPropertyMetadata.get(a);if(void 0===s&&globalThis.litPropertyMetadata.set(a,s=new Map),"setter"===n&&((t=Object.create(t)).wrapped=!0),s.set(i.name,t),"accessor"===n){const{name:n}=i;return{set(i){const a=e.get.call(this);e.set.call(this,i),this.requestUpdate(n,a,t,!0,i)},init(e){return void 0!==e&&this.C(n,void 0,t,e),e}}}if("setter"===n){const{name:n}=i;return function(i){const a=this[n];e.call(this,i),this.requestUpdate(n,a,t,!0,i)}}throw Error("Unsupported decorator location: "+n)};function $t(t){return(e,i)=>"object"==typeof i?wt(t,e,i):((t,e,i)=>{const n=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),n?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function kt(t){return $t({...t,state:!0,attribute:!1})}const St=["entities","devices","areas","floors","user","locale","language","localize","themes","selectedTheme","config"],At=new WeakMap,Et=t=>{let e=At.get(t);return void 0===e&&At.set(t,e=Object.keys(t).length),e};class Ct extends lt{get hass(){return this._hassView??this._hass}set hass(t){const e=this._hass;this._hass=t,this.requestUpdate("hass",e)}shouldUpdate(t){if(!this.constructor.trackEntities)return!0;if(!this._reads||1!==t.size||!t.has("hass"))return!0;const e=t.get("hass");return!e||!this._hass||function(t,e,i){const n=t,a=e;if(St.some(t=>n[t]!==a[t]))return!0;if(i.stateCount>=0&&Et(e.states)!==i.stateCount)return!0;for(const n of i.ids)if(t.states[n]!==e.states[n])return!0;return!1}(e,this._hass,this._reads)}update(t){if(!this._hass||!this.constructor.trackEntities)return void super.update(t);const e=function(t){const e=new Set;let i=!1;const n=new Proxy(t.states,{get:(t,i)=>("string"==typeof i&&e.add(i),Reflect.get(t,i)),has:(t,i)=>("string"==typeof i&&e.add(i),Reflect.has(t,i)),ownKeys:t=>(i=!0,Reflect.ownKeys(t))});return{hass:new Proxy(t,{get:(t,e)=>"states"===e?n:Reflect.get(t,e)}),done:()=>({ids:e,stateCount:i?Et(t.states):-1})}}(this._hass);this._hassView=e.hass;try{super.update(t)}finally{this._hassView=void 0}this._reads=e.done()}setConfig(t){if(!t)throw new Error("Invalid configuration");this.validate(t),this._config=t}validate(t){}getCardSize(){return 2}gesture(t,e){let i,n=!1;const a=()=>{void 0!==i&&window.clearTimeout(i),i=void 0};return{down:t=>{0===t.button&&(n=!1,e&&(i=window.setTimeout(()=>{n=!0,e()},500)))},up:()=>{a(),n||t(),n=!1},cancel:()=>{a(),n=!1},key:e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),t())}}}haptic(t="light"){this.dispatchEvent(new CustomEvent("haptic",{detail:t,bubbles:!0,composed:!0}))}}function zt(t,e,i={}){t.dispatchEvent(new CustomEvent(e,{detail:i,bubbles:!0,composed:!0}))}function Mt(t){history.pushState(null,"",t),zt(window,"location-changed",{replace:!1})}function Ot(t,e){zt(t,"hass-more-info",{entityId:e})}Ct.styles=[dt],Ct.properties={hass:{attribute:!1,noAccessor:!0}},Ct.trackEntities=!0,xt([kt()],Ct.prototype,"_config",void 0);const Nt=t=>t.split(".",1)[0],Pt=t=>t.split(".",2)[1]??"";function Tt(t,e){return t.states[e]?.attributes.friendly_name??Pt(e).replace(/_/g," ")}function jt(t,e){const i=t.entities?.[e];if(i)return i.area_id?i.area_id:i.device_id?t.devices?.[i.device_id]?.area_id??void 0:void 0}function Lt(t,e=[]){return Object.keys(t.states).filter(i=>{if(e.includes(i))return!1;const n=t.entities?.[i];return!n||!n.hidden&&!n.entity_category})}function Rt(t,e,i=[]){return Lt(t,i).filter(i=>jt(t,i)===e)}const Ut=t=>t?.attributes.device_class;function Ht(t){if(!t)return;const e=parseFloat(t.state);return Number.isFinite(e)?e:void 0}function Dt(t,e){const i=t.locale?.time_format,n="12"===i||"24"!==i&&void 0;return e.toLocaleTimeString(t.locale?.language||void 0,{hour:"numeric",minute:"2-digit",hour12:n})}async function Wt(){const t=window;return t.loadCardHelpers?t.loadCardHelpers():void 0}async function Gt(){if(customElements.get("ha-form"))return;const t=await Wt(),e=t?.createCardElement({type:"entities",entities:[]});await(e?.constructor?.getConfigElement?.())}function It(t,e,i){const n=window;n.customCards=n.customCards||[],n.customCards.some(e=>e.type===t)||n.customCards.push({type:t,name:e,description:i,preview:!0,documentationURL:"https://github.com/NathanBland/glowline-dashboard"})}class Bt extends lt{constructor(){super(...arguments),this.schema=[],this._config={},this._ready=!1}setConfig(t){this._config=t}connectedCallback(){super.connectedCallback(),Gt().then(()=>this._ready=!0)}render(){return this.hass&&this._ready?I`<ha-form
      .hass=${this.hass}
      .data=${function(t,e){const i={...t};for(const t of Ft(e))Array.isArray(i[t])&&(i[t]=i[t].map(qt).filter(t=>"string"==typeof t));return i}(this._config,this.schema)}
      .schema=${this.schema}
      .computeLabel=${t=>t.label??t.name}
      .computeHelper=${t=>t.helper}
      @value-changed=${this._changed}
    ></ha-form>`:q}_changed(t){t.stopPropagation();const e=function(t,e,i){const n={...t};for(const t of Ft(i)){const i=n[t],a=e[t];if(!Array.isArray(i)||!Array.isArray(a))continue;const s=new Map(a.filter(t=>"object"==typeof t).map(t=>[qt(t),t]));n[t]=i.map(t=>s.get(t)??t)}return n}(t.detail.value,this._config,this.schema);for(const t of Object.keys(e))""!==e[t]&&void 0!==e[t]||delete e[t];this._config=e,zt(this,"config-changed",{config:e})}}function Ft(t,e=new Set){for(const i of t)i.schema?Ft(i.schema,e):i.selector?.entity?.multiple&&e.add(i.name);return e}Bt.styles=s`
    :host {
      display: block;
    }
  `,xt([$t({attribute:!1})],Bt.prototype,"hass",void 0),xt([$t({attribute:!1})],Bt.prototype,"schema",void 0),xt([kt()],Bt.prototype,"_config",void 0),xt([kt()],Bt.prototype,"_ready",void 0);const qt=t=>"string"==typeof t?t:t?.entity;customElements.get("glowline-form-editor")||customElements.define("glowline-form-editor",Bt);const Vt={name:"active_color",label:"Color for lights on in white",helper:"Default: white on a dark theme, yellow on a light theme. In YAML also white, yellow, warm or #rrggbb.",selector:{color_rgb:{}}};function Yt(t){const e=document.createElement("glowline-form-editor");return e.schema=t,e}const Jt=["occupancy","motion","presence"],Kt=["door","garage_door","window","opening","moisture","smoke","gas","carbon_monoxide"];function Zt(t,e,i={}){const n=e?Rt(t,e,i.hidden_entities):[],a=t=>n.filter(e=>Nt(e)===t),s=a("climate")[0],r=he(t);return{lights:i.lights??be(t,ye(t,a("light")).filter(e=>!["unavailable","unknown"].includes(t.states[e]?.state)&&!r.has(e))),temperature:i.temperature_entity??fe(t,a("sensor"))[0]??s,humidity:i.humidity_entity??(o="humidity",a("sensor").find(e=>Ut(t.states[e])===o&&void 0!==Ht(t.states[e]))),occupancy:i.occupancy??a("binary_sensor").filter(e=>Jt.includes(Ut(t.states[e])??"")),media:i.media??a("media_player"),alerts:(i.alerts??[...a("binary_sensor").filter(e=>Kt.includes(Ut(t.states[e])??"")),...a("lock"),...a("cover").filter(e=>["garage","gate"].includes(Ut(t.states[e])??""))]).map(i=>function(t,e,i){const n="string"==typeof e?{entity:e}:e,a=Nt(n.entity),s=Ut(t.states[n.entity])??"",r=n.state??("lock"===a?["unlocked","open","jammed"]:"cover"===a?["open","opening"]:["on"]),o=n.text??("lock"===a?"Unlocked":Qt[s]??("cover"===a?`${ce(t,n.entity,i)} open`:"Open"));return{entity:n.entity,state:r,text:o}}(t,i,e))};var o}function Xt(t,e,i={}){const n=Zt(t,e,i),a=n.alerts.filter(e=>e.state.includes(t.states[e.entity]?.state)),s=n.lights.filter(e=>"on"===t.states[e]?.state),r=s.length?s.reduce((e,i)=>e+vt(t.states[i].attributes.brightness),0)/s.length:0;return{lights:n.lights,on:s,rgb:(()=>{const e=gt(t.themes?.darkMode,i.active_color);return function(t,e=mt){if(!t.length)return e;const i=t.reduce((t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],[0,0,0]);return i.map(e=>Math.round(e/t.length))}(s.map(i=>ft(t.states[i],e)),e)})(),f:r,temperature:n.temperature,humidity:n.humidity,occupancy:n.occupancy,occupied:n.occupancy.some(e=>"on"===t.states[e]?.state),media:n.media,playing:n.media.some(e=>"playing"===t.states[e]?.state),alerts:a.map(t=>t.entity),alertTexts:a.map(t=>t.text)}}const Qt={moisture:"Leak!",smoke:"Smoke!",gas:"Gas!",carbon_monoxide:"CO!"};function te(t){if(t){if("climate"===Nt(t.entity_id)){const e=parseFloat(t.attributes.current_temperature);return Number.isFinite(e)?e:void 0}return Ht(t)}}const ee=t=>{const e=t?Date.parse(t.state):NaN;return Number.isNaN(e)?0:e};function ie(t,e=[]){return Lt(t,e).filter(e=>"light"===Nt(e)&&"on"===t.states[e].state)}function ne(t,e,i=[]){return Lt(t,i).filter(t=>Nt(t)===e)}const ae=(t,e=[])=>ne(t,"cover",e).filter(e=>["garage","gate"].includes(Ut(t.states[e])??""));function se(t,e=[]){const i=ne(t,"lock",e),n=ae(t,e),a=e=>t.entities?.[e]?.device_id,s=new Set(n.map(a).filter(Boolean));return i.filter(t=>!s.has(a(t)))}function re(t,e){const i=e=>{const i=t.states[e];return i&&"unavailable"!==i.state?("off"!==i.state?2:0)+(void 0!==te(i)?1:0):-1};return[...e].sort((t,e)=>i(e)-i(t))[0]}const oe=/^[0-9a-f]{6,}[-_]|[0-9a-f]{8}-[0-9a-f]{4}|music[-_ ]assistant|\+/i;function le(t,e,i="all"){const n=e.filter(e=>{const i=t.states[e];if("media_player"!==Nt(e)||!i||["unavailable","unknown"].includes(i.state))return!1;const n=t.entities?.[e]?.platform??"";return!["browser_mod","browser"].includes(n)&&!oe.test(i.attributes.friendly_name??e.split(".")[1])}),a=e=>{const i=t.entities?.[e];return i?.device_id?t.devices?.[i.device_id]:void 0},s=e=>!!t.states[e].attributes.group_members?.length||/group/i.test(a(e)?.model??""),r=e=>{const i=t.states[e],n=i.attributes,r=`${n.friendly_name??""} ${a(e)?.model??""}`;let o=0;return["playing","paused"].includes(i.state)&&(o+=8),"tv"===n.device_class||/\btv\b|television/i.test(r)?o+=5:s(e)?o+=/^all\b/i.test(n.friendly_name??"")?5:4:(["speaker","receiver"].includes(n.device_class??"")||/speaker|sonos|soundbar|homepod|echo|audio/i.test(r))&&(o+=2),jt(t,e)&&(o+=1),a(e)&&!a(e)?.manufacturer&&(o-=3),"off"===i.state&&(o-=1),o},o=function(t,e){const i=new Set;for(const n of e)for(const e of t.states[n]?.attributes.group_members??[])e!==n&&i.add(e);return i}(t,n);let l=n.filter(t=>!o.has(t)).sort((t,e)=>r(e)-r(t));const c=new Set;if(l=l.filter(e=>{const i=(e=>(t.states[e].attributes.friendly_name??e).toLowerCase().replace(/\s+-\s+.*$|\s*\(.*\)$/,"").replace(/\s+(streamer|cast)$/,"").trim())(e);return!c.has(i)&&(c.add(i),!0)}),"room"===i){const e=e=>"tv"===t.states[e].attributes.device_class||!!t.states[e].attributes.app_name,i=l.find(e);if(i)return l.filter(e=>e===i||["playing","paused"].includes(t.states[e].state));const n=l.find(s);if(n)return l.filter(e=>e===n||["playing","paused"].includes(t.states[e].state))}if("home"===i){const e=l.filter(e=>jt(t,e));if(e.length){const i=new Set;l=e.filter(e=>{const n=jt(t,e);return!(i.has(n)&&!["playing","paused"].includes(t.states[e].state))&&(i.add(n),!0)})}}return l}function ce(t,e,i){const n=t.states[e],a=t.entities?.[e],s=a?.device_id?t.devices?.[a.device_id]:void 0,r=(s?.name_by_user??s?.name??"").trim();let o=(n?.attributes.friendly_name??e.split(".")[1].replace(/_/g," ")).replace(/\s+/g," ").trim();if(r&&o.toLowerCase().startsWith(r.toLowerCase())){const t=o.slice(r.length).trim();o=t&&!/^(light|lamp|bulb|switch|plug|outlet|fan|speaker|media player)$/i.test(t)?t:r}o=o.replace(/\s+-\s+[\w ]*\d[\w ]*$/,"").replace(/\s+-\s+(cast|airplay|dlna)$/i,"");const l=i?t.areas?.[i]?.name:void 0;if(l&&o.toLowerCase().startsWith(l.toLowerCase())){const t=o.slice(l.length).replace(/^\s*[-:–]?\s*/,"");t&&!/^(lights?|lamps?|bulbs?|\d+)$/i.test(t)&&(o=t)}return e.startsWith("light.")&&(o=o.replace(/^(\S.*?)\s+light\s+(left|right|\d+)$/i,"$1 $2")),e.startsWith("cover.")&&(o=o.replace(/^(.+\S)\s+door$/i,"$1")),!o.includes(" ")&&/[-_]/.test(o)&&(o=o.replace(/[-_]+/g," ")),o.charAt(0).toUpperCase()+o.slice(1)}const de=[[/living|lounge|family|den\b/i,"mdi:sofa-outline"],[/kitchen/i,"mdi:fridge-outline"],[/bed|nursery|guest/i,"mdi:bed-outline"],[/office|study|desk/i,"mdi:desk"],[/bath|toilet|powder|shower/i,"mdi:shower"],[/entry|hall|foyer|mudroom/i,"mdi:door"],[/porch|front/i,"mdi:home-outline"],[/garage/i,"mdi:garage-variant"],[/up|stairs/i,"mdi:stairs"],[/base|cellar/i,"mdi:home-floor-b"],[/outside|outdoor|yard|garden/i,"mdi:pine-tree"],[/patio|deck|terrace|balcony/i,"mdi:flower-outline"],[/pantry|storage|closet/i,"mdi:archive-outline"],[/laundry|utility/i,"mdi:washing-machine"],[/dining/i,"mdi:silverware-fork-knife"],[/lab|server|network/i,"mdi:server"],[/gym|fitness/i,"mdi:dumbbell"],[/attic/i,"mdi:home-roof"]];function pe(t,e,i="mdi:sofa-outline"){const n=e?t.areas?.[e]:void 0;return n?.icon?n.icon:de.find(([t])=>t.test(n?.name??e??""))?.[1]??i}function he(t){const e=new Set(Object.keys(t.states).filter(t=>t.endsWith("_print_progress")).map(e=>t.entities?.[e]?.device_id).filter(Boolean));return new Set(Object.values(t.entities??{}).filter(t=>t.device_id&&e.has(t.device_id)).map(t=>t.entity_id))}function me(t,e,i){const n=e=>t.entities?.[e]?.device_id,a=new Set(Object.keys(t.states).filter(i).map(n).filter(Boolean));return new Set(e.filter(t=>a.has(n(t))))}const ue=[[/\boff\b/i,"mdi:power"],[/night|sleep|bedtime/i,"mdi:weather-night"],[/very dim/i,"mdi:brightness-4"],[/dim|low/i,"mdi:brightness-6"],[/cozy|warm|relax|chill/i,"mdi:fireplace"],[/all on|bright|full|default/i,"mdi:brightness-7"],[/movie|tv|cinema|film/i,"mdi:movie-open-outline"],[/read|focus|work/i,"mdi:book-open-variant"],[/morning|wake|sunrise/i,"mdi:weather-sunset-up"],[/party|disco|color/i,"mdi:party-popper"],[/dinner|dining|meal/i,"mdi:silverware-fork-knife"],[/red/i,"mdi:lightbulb-night-outline"]];const ge=/cpu|processor|chamber|nozzle|\bbed\b|battery|core|gpu|water|heatsink|board|soc\b|chip/i;function fe(t,e){const i=t.config?.unit_system?.temperature??"°F",[n,a]="°C"===i?[-30,45]:[-20,115],s=he(t);return e.filter(e=>{const r=t.states[e];if("sensor"!==Nt(e)||"temperature"!==Ut(r)||s.has(e))return!1;const o=Ht(r);if(void 0===o||o<n||o>a)return!1;const l=r.attributes.unit_of_measurement;return(!l||l===i)&&!ge.test(`${r.attributes.friendly_name??""} ${e}`)})}function be(t,e){const i=new Set(e);return e.filter(e=>{const n=t.states[e]?.attributes.entity_id,a=Array.isArray(n)?n.filter(t=>t!==e):[];return!a.length||!a.some(t=>i.has(t))})}function ye(t,e){const i=e=>/\bsegment\s*\d+$/i.test(t.states[e]?.attributes.friendly_name??"")||/_segment_\d+$/.test(e),n=new Map;for(const a of e){const e=t.entities?.[a];if("wled"!==e?.platform||!e.device_id||i(a))continue;const s=n.get(e.device_id);(!s||a.length<s.length)&&n.set(e.device_id,a)}return e.filter(e=>{if(i(e))return!1;const a=t.entities?.[e];return"wled"!==a?.platform||!a.device_id||n.get(a.device_id)===e})}const ve=(t,e)=>t.localeCompare(e,void 0,{numeric:!0,sensitivity:"base"}),xe=[[/living|lounge|family|den\b/i,"255,181,71"],[/kitchen|dining/i,"255,122,89"],[/bed|nursery|guest/i,"167,139,250"],[/office|study|desk/i,"56,189,248"],[/entry|hall|foyer|mudroom/i,"244,114,182"],[/porch|front/i,"250,204,21"],[/up|stairs/i,"74,222,128"],[/garage|base|cellar|storage|pantry/i,"148,163,184"],[/outside|outdoor|yard|garden|patio|deck/i,"45,212,191"]],_e=["255,181,71","255,122,89","167,139,250","56,189,248","244,114,182","250,204,21","74,222,128","45,212,191"];function we(t,e){const i=jt(t,e);if(i)return i;const n=`${t.states[e]?.attributes.friendly_name??""}|${e.split(".")[1]}`.toLowerCase().replace(/[_-]/g," "),a=Object.values(t.areas??{}).filter(t=>n.startsWith(t.name.toLowerCase())||n.includes(`|${t.name.toLowerCase()}`));return a.sort((t,e)=>e.name.length-t.name.length)[0]?.area_id}function $e(t,e){if(!e)return _e[3];const i=`${t.areas?.[e]?.name??""} ${e}`,n=xe.find(([t])=>t.test(i));if(n)return n[1];let a=0;for(const t of e)a=31*a+t.charCodeAt(0)>>>0;return _e[a%_e.length]}class ke extends Ct{static getConfigElement(){return Yt([{name:"name",label:"Name in the greeting (default: your user name)",selector:{text:{}}},{name:"weather_entity",label:"Weather",selector:{entity:{domain:"weather"}}},{name:"temperature_entities",label:"Inside temperature (averaged)",selector:{entity:{multiple:!0,domain:["sensor","climate"]}}},{name:"locks",label:"Door locks",selector:{entity:{multiple:!0,domain:"lock"}}},{name:"garage_doors",label:"Garage doors",selector:{entity:{multiple:!0,domain:"cover"}}},{name:"media_players",label:"Media players",selector:{entity:{multiple:!0,domain:"media_player"}}},Vt])}static getStubConfig(){return{type:"custom:glowline-hero-card"}}connectedCallback(){super.connectedCallback();const t=()=>{this.requestUpdate(),this._timer=window.setTimeout(t,6e4-Date.now()%6e4+50)};this._timer=window.setTimeout(t,6e4-Date.now()%6e4+50)}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._timer)}getCardSize(){return 5}getGridOptions(){return{columns:"full",min_columns:6}}render(){if(!this.hass||!this._config)return q;const t=this.hass,e=this._config,i=e.hidden_entities??[],n=new Date,a=n.getHours(),s=Dt(t,n),[r,o]=s.split(/\s(?=[AaPp]\.?[Mm])/),l=n.toLocaleDateString(t.locale?.language,{weekday:"long",month:"long",day:"numeric"}),c=e.name??t.user?.name?.split(" ")[0],d=e.weather_entity??ne(t,"weather",i)[0],p=d?t.states[d]:void 0,h=t.states["sun.sun"],m="below_horizon"===h?.state,u=(p?.state??"").replace("partlycloudy","partly cloudy").replace("clear-night","clear").replace(/-/g," "),g=p?.attributes.temperature_unit??"°",f=Math.round(p?.attributes.temperature),b=Math.round(p?.attributes.wind_speed??0),y=h?"above_horizon"===h.state?{up:!1,at:h.attributes.next_setting}:{up:!0,at:h.attributes.next_rising}:void 0,v=ie(t,i).length,x=e.locks??se(t,i),_=x.filter(e=>t.states[e]&&"locked"!==t.states[e].state).length,w=(e.garage_doors??ae(t,i)).filter(e=>t.states[e]&&"closed"!==t.states[e].state).length,$=(e.temperature_entities??ne(t,"climate",i).filter(e=>void 0!==te(t.states[e]))).map(e=>te(t.states[e])).filter(t=>void 0!==t),k=$.length?Math.round($.reduce((t,e)=>t+e,0)/$.length):void 0,S=(e.media_players??le(t,ne(t,"media_player",i))).map(e=>t.states[e]).find(t=>"playing"===t?.state),A=[I`<span class="bit amb" style=${v?`--d:rgb(${gt(t.themes?.darkMode,e.active_color).join(",")})`:""}
        ><span>${v?I`<b>${v}</b> light${1===v?"":"s"} on`:"All lights off"}</span></span
      >`];if(x.length&&A.push(_?I`<span class="bit bad"><span><em>${1===_?"A door is":`${_} doors are`} unlocked</em></span></span>`:I`<span class="bit ok"><span>Doors locked</span></span>`),(e.garage_doors??ae(t,i)).length&&A.push(w?I`<span class="bit bad"><span><em>${w} garage door${1===w?"":"s"} open</em></span></span>`:I`<span class="bit ok"><span>Garage closed</span></span>`),void 0!==k&&A.push(I`<span class="bit cool"><span><b>${k}°</b> inside</span></span>`),S){const t=S.attributes.media_title??S.attributes.app_name;A.push(I`<span class="bit vio"><span>${t?I`Playing <b>${t}</b>`:"TV on"}</span></span>`)}return I`<ha-card>
      <div class="wrap">
        <div class="hero" style="--hue:${function(t){return t<6?"150,120,255":t<11?"255,170,90":t<17?"70,190,255":t<21?"255,110,160":"130,110,255"}(a)}">
          <div class="blob b1"></div>
          <div class="blob b2"></div>
          <div class="when">
            <div class="date">${l}</div>
            <div class="greet">${function(t){return t<5?"Good night":t<12?"Good morning":t<17?"Good afternoon":t<22?"Good evening":"Good night"}(a)}${c?`, ${c}`:""}</div>
            <div class="clock">${r}<span>${o??""}</span></div>
          </div>
          ${p?I`<div class="wx clickable" @click=${()=>Ot(this,p.entity_id)}>
                <div class="wnow">
                  <ha-icon class="wicon" .icon=${function(t,e){return`mdi:${{"clear-night":"weather-night",cloudy:"weather-cloudy",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:e?"weather-night-partly-cloudy":"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:e?"weather-night":"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant",exceptional:"alert-circle-outline"}[t]??"weather-cloudy"}`}(p.state,m)}></ha-icon>
                  <div class="wtemp">${Number.isNaN(f)?"–":f}<sup>${g}</sup></div>
                </div>
                <div class="wdesc">
                  <div class="wcond">${u||"Weather"}</div>
                  <div class="wmeta">
                    <span><ha-icon icon="mdi:water-percent"></ha-icon>${p.attributes.humidity??"–"}%</span>
                    <span><ha-icon icon="mdi:weather-windy"></ha-icon>${b} ${p.attributes.wind_speed_unit??""}</span>
                    ${y?.at?I`<span
                          ><ha-icon .icon=${y.up?"mdi:weather-sunset-up":"mdi:weather-sunset-down"}></ha-icon
                          >${Dt(t,new Date(y.at))}</span
                        >`:q}
                  </div>
                </div>
              </div>`:q}
          <div class="summary">${A}</div>
        </div>
      </div>
    </ha-card>`}}ke.styles=[dt,s`
      .wrap {
        container-type: inline-size;
        width: 100%;
      }
      .hero {
        position: relative;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(250px, 340px);
        grid-template-areas: "when wx" "sum sum";
        gap: 22px 28px;
        padding: 28px 30px 22px;
        box-sizing: border-box;
        isolation: isolate;
        overflow: hidden;
      }
      .blob {
        position: absolute;
        z-index: -1;
        border-radius: 50%;
        filter: blur(60px);
        pointer-events: none;
      }
      .b1 {
        width: 60%;
        height: 140%;
        left: -18%;
        top: -55%;
        background: rgba(var(--hue), 0.16);
        animation: d1 26s ease-in-out infinite alternate;
      }
      .b2 {
        width: 45%;
        height: 120%;
        right: -10%;
        bottom: -60%;
        background: rgba(160, 140, 120, 0.16);
        animation: d2 32s ease-in-out infinite alternate;
      }
      @keyframes d1 {
        to {
          transform: translate(18%, 12%) scale(1.1);
        }
      }
      @keyframes d2 {
        to {
          transform: translate(-16%, -10%) scale(1.15);
        }
      }
      .when {
        grid-area: when;
        align-self: center;
        min-width: 0;
      }
      .date {
        font-size: 12.5px;
        letter-spacing: 1.8px;
        text-transform: uppercase;
        color: color-mix(in srgb, var(--primary-text-color) 66%, transparent);
        font-weight: 650;
      }
      .greet {
        font-size: 24px;
        font-weight: 650;
        margin-top: 6px;
        letter-spacing: -0.2px;
      }
      .clock {
        font-size: 84px;
        line-height: 0.9;
        font-weight: 600;
        letter-spacing: -3px;
        margin-top: 12px;
        white-space: nowrap;
        color: color-mix(in srgb, var(--primary-text-color) 88%, transparent);
        font-variant-numeric: tabular-nums;
      }
      .clock span {
        font-size: 22px;
        letter-spacing: 0.5px;
        margin-left: 10px;
        font-weight: 500;
        color: var(--secondary-text-color);
      }
      .wx {
        grid-area: wx;
        align-self: center;
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding: 18px 20px;
        border-radius: var(--gl-radius);
        background: var(--gl-w10);
      }
      .wnow {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .wicon {
        --mdc-icon-size: 56px;
        flex: none;
        filter: drop-shadow(0 6px 16px rgba(var(--hue), 0.75));
        animation: float 6s ease-in-out infinite;
      }
      @keyframes float {
        0%,
        100% {
          transform: translateY(0);
        }
        50% {
          transform: translateY(-4px);
        }
      }
      .wtemp {
        font-size: 50px;
        font-weight: 500;
        line-height: 1;
        letter-spacing: -2px;
      }
      .wtemp sup {
        font-size: 18px;
        font-weight: 500;
        letter-spacing: 0;
        color: color-mix(in srgb, var(--primary-text-color) 60%, transparent);
        vertical-align: top;
        position: relative;
        top: 6px;
        margin-left: 3px;
      }
      .wcond {
        font-size: 16px;
        font-weight: 650;
        text-transform: capitalize;
      }
      .wmeta {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 14px;
        margin-top: 6px;
        font-size: 13px;
        color: color-mix(in srgb, var(--primary-text-color) 70%, transparent);
      }
      .wmeta span {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        white-space: nowrap;
      }
      .wmeta ha-icon {
        --mdc-icon-size: 16px;
        color: color-mix(in srgb, var(--primary-text-color) 55%, transparent);
      }
      .summary {
        grid-area: sum;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 18px;
        padding-top: 16px;
        border-top: 1px solid color-mix(in srgb, var(--primary-text-color) 8%, transparent);
        font-size: 14.5px;
        color: color-mix(in srgb, var(--primary-text-color) 82%, transparent);
      }
      .bit {
        white-space: nowrap;
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
      .bit::before {
        content: "";
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--d);
        box-shadow: 0 0 8px var(--d);
        flex: none;
      }
      .ok {
        --d: #5cf2a5;
      }
      .bad {
        --d: #ff6b6b;
      }
      .amb {
        --d: #ffc46b;
      }
      .cool {
        --d: #6bd3ff;
      }
      .vio {
        --d: #b49bff;
      }
      .bit b {
        color: var(--primary-text-color);
        font-weight: 650;
      }
      .bit em {
        font-style: normal;
        color: var(--gl-loss);
        font-weight: 650;
      }
      @container (max-width: 620px) {
        .hero {
          grid-template-columns: 1fr;
          grid-template-areas: "when" "wx" "sum";
          gap: 18px;
          padding: 22px 20px 18px;
        }
        .clock {
          font-size: 68px;
        }
        .greet {
          font-size: 21px;
        }
        .wx {
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          padding: 14px 16px;
          gap: 12px;
        }
        .wicon {
          --mdc-icon-size: 40px;
        }
        .wtemp {
          font-size: 40px;
        }
        .wnow {
          gap: 10px;
        }
        .wdesc {
          text-align: right;
        }
        .wmeta {
          justify-content: flex-end;
          gap: 4px 10px;
          font-size: 12.5px;
        }
        .summary {
          font-size: 13.5px;
          gap: 8px 14px;
        }
      }
      @container (max-width: 300px) {
        .wx {
          flex-direction: column;
          align-items: flex-start;
        }
        .wdesc {
          text-align: left;
        }
        .wmeta {
          justify-content: flex-start;
        }
      }
    `],customElements.define("glowline-hero-card",ke),It("glowline-hero-card","Glowline Hero","Greeting, big clock, weather and a home summary.");class Se extends Ct{constructor(){super(...arguments),this._open=()=>{const t=this._config,e=t.navigation_path??(t.area?t.area:void 0);e&&(this.haptic("light"),Mt(e.startsWith("/")?e:`${location.pathname.replace(/\/[^/]*$/,"")}/${e}`))},this._lightsOff=()=>{const t=Xt(this.hass,this._config.area,this._config);t.on.length&&(!1===this._config.confirm_hold||confirm(`Turn off the ${this._name} lights?`))&&(this.haptic("warning"),this.hass.callService("light","turn_off",{entity_id:t.on}))}}static getConfigElement(){return Yt([{name:"area",label:"Area",selector:{area:{}}},{type:"grid",name:"",schema:[{name:"name",label:"Name",selector:{text:{}}},{name:"icon",label:"Icon",selector:{icon:{}}}]},{name:"variant",label:"Style",selector:{select:{mode:"dropdown",options:[{value:"tile",label:"Tile"},{value:"banner",label:"Banner (room header)"}]}}},{name:"navigation_path",label:"Open on tap (default: the area's view)",selector:{text:{}}},{type:"expandable",name:"",title:"Entities (default: from the area)",schema:[{name:"lights",label:"Lights",selector:{entity:{multiple:!0,domain:"light"}}},{name:"temperature_entity",label:"Temperature",selector:{entity:{domain:["sensor","climate"]}}},{name:"humidity_entity",label:"Humidity",selector:{entity:{domain:"sensor"}}},{name:"occupancy",label:"Occupancy / motion",selector:{entity:{multiple:!0,domain:"binary_sensor"}}},{name:"media",label:"Media players",selector:{entity:{multiple:!0,domain:"media_player"}}},{name:"alerts",label:"Alerts (doors, leaks)",selector:{entity:{multiple:!0,domain:"binary_sensor"}}}]},Vt,{name:"confirm_hold",label:"Ask before hold turns the lights off",selector:{boolean:{}}}])}static getStubConfig(t){return{type:"custom:glowline-room-card",area:t?Object.keys(t.areas??{})[0]:void 0}}validate(t){if(!t.area&&!t.lights)throw new Error("Set an area (or a list of lights).")}getCardSize(){return"banner"===this._config?.variant?3:2}getGridOptions(){return"banner"===this._config?.variant?{columns:"full"}:{columns:6,rows:2,min_rows:2}}get _name(){const t=this._config;return t.name??(t.area&&this.hass?.areas?.[t.area]?.name)??"Room"}get _icon(){const t=this._config;return t.icon??(this.hass?pe(this.hass,t.area):"mdi:sofa-outline")}get _accent(){return this._config.accent??$e(this.hass,this._config.area)}render(){return this.hass&&this._config?"banner"===this._config.variant?this._banner():this._tile():q}_climate(t){const e=te(t.temperature?this.hass.states[t.temperature]:void 0),i=Ht(t.humidity?this.hass.states[t.humidity]:void 0);return{t:void 0===e?void 0:Math.round(e),h:void 0===i?void 0:Math.round(i)}}_tile(){const t=Xt(this.hass,this._config.area,this._config),e=t.on.length,{t:i,h:n}=this._climate(t),a=this.gesture(this._open,this._lightsOff),s=t.alertTexts;return I`<ha-card
      class="clickable"
      tabindex="0"
      role="button"
      aria-label=${`${this._name}: ${e?`${e} lights on`:"lights off"}`}
      @pointerdown=${a.down}
      @pointerup=${a.up}
      @pointerleave=${a.cancel}
      @pointercancel=${a.cancel}
      @keydown=${a.key}
      @contextmenu=${t=>t.preventDefault()}
    >
      <div class="room ${e?"lit":""}" style="--rgb:${t.rgb.join(",")};--f:${t.f.toFixed(3)};--acc:${this._accent}">
        <div class="glow"></div>
        <div class="top">
          <div class="ic"><ha-icon .icon=${this._icon}></ha-icon></div>
          <div class="badges">
            ${s.map(t=>I`<span class="al">${t}</span>`)}
            ${t.playing?I`<span class="pl"><ha-icon icon="mdi:play"></ha-icon></span>`:q}
            ${t.occupied?I`<span class="occ" title="Occupied"></span>`:q}
          </div>
        </div>
        <div class="name">${this._name}</div>
        <div class="stat">
          <span class="lt">${t.lights.length?e?I`<b>${e}</b> on`:"Lights off":""}</span>
        </div>
        <div class="cl">
          ${void 0!==i?I`<span><ha-icon icon="mdi:thermometer"></ha-icon>${i}°</span>`:q}
          ${void 0!==n?I`<span><ha-icon icon="mdi:water-percent"></ha-icon>${n}%</span>`:q}
        </div>
      </div>
    </ha-card>`}_banner(){const t=Xt(this.hass,this._config.area,this._config),{t:e,h:i}=this._climate(t);return I`<ha-card>
      <div class="bn ${t.on.length?"lit":""}" style="--rgb:${this._accent};--ic:${t.on.length?t.rgb.join(","):this._accent}">
        <div class="bg"></div>
        <div class="bic"><ha-icon .icon=${this._icon}></ha-icon></div>
        <div class="tx"><div class="kick">Room</div><div class="nm">${this._name}</div></div>
        <div class="facts">
          ${t.lights.length?I`<div class="f">
                <ha-icon icon="mdi:lightbulb-group"></ha-icon><b>${t.on.length}</b><span>of ${t.lights.length} lights on</span>
              </div>`:q}
          ${void 0!==e?I`<div class="f"><ha-icon icon="mdi:thermometer"></ha-icon><b>${e}°</b><span>temperature</span></div>`:q}
          ${void 0!==i?I`<div class="f"><ha-icon icon="mdi:water-percent"></ha-icon><b>${i}%</b><span>humidity</span></div>`:q}
          ${t.occupancy.length?I`<div class="f">
                <ha-icon .icon=${t.occupied?"mdi:motion-sensor":"mdi:motion-sensor-off"}></ha-icon
                ><b>${t.occupied?"Occupied":"Empty"}</b><span>presence</span>
              </div>`:q}
        </div>
      </div>
    </ha-card>`}}Se.styles=[dt,s`
      .room {
        position: relative;
        height: 100%;
        min-height: 126px;
        padding: 16px 16px 14px;
        box-sizing: border-box;
        isolation: isolate;
        display: grid;
        grid-template-rows: 40px 1fr 21px 18px 17px;
        grid-template-columns: minmax(0, 1fr);
      }
      .glow {
        position: absolute;
        inset: 0;
        z-index: -1;
        opacity: 0;
        border-radius: var(--gl-radius);
        transition: opacity 0.8s ease;
      }
      .room.lit .glow {
        opacity: 1;
        background: linear-gradient(
          145deg,
          rgba(var(--rgb), calc(0.05 + 0.2 * var(--f))) 0%,
          rgba(var(--rgb), calc(0.02 + 0.05 * var(--f))) 55%,
          transparent 100%
        );
        box-shadow:
          inset 0 0 0 1px rgba(var(--rgb), calc(0.35 + 0.55 * var(--f))),
          inset 0 0 calc(4px + 20px * var(--f)) -6px rgba(var(--rgb), calc(0.15 + 0.45 * var(--f)));
        animation: gl-neon 4s ease-in-out infinite;
      }
      .top {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
      }
      .ic {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        /* Unlit rooms get a neutral chip; the accent shows on hover. */
        background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
        color: var(--secondary-text-color);
        transition: all 0.5s ease;
      }
      ha-card:hover .room:not(.lit) .ic {
        background: rgba(var(--acc), 0.85);
        color: #10131f;
      }
      .room.lit .ic {
        background: rgb(var(--rgb));
        color: #fff;
        box-shadow: 0 4px 16px -4px rgba(var(--rgb), 0.9);
      }
      .ic ha-icon {
        --mdc-icon-size: 24px;
      }
      .badges {
        display: flex;
        gap: 6px;
        align-items: center;
      }
      .occ {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: #5cf2a5;
        animation: gl-ping 2s infinite;
      }
      .pl {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: var(--gl-w16);
        display: grid;
        place-items: center;
      }
      .pl ha-icon {
        --mdc-icon-size: 14px;
      }
      .al {
        font-size: 11px;
        font-weight: 700;
        color: color-mix(in srgb, #ff9b9b 62%, var(--gl-text));
        background: rgba(255, 107, 107, 0.16);
        padding: 3px 8px;
        border-radius: 999px;
        white-space: nowrap;
      }
      .name {
        grid-row: 3;
        align-self: end;
        font-size: 16px;
        font-weight: 600;
        letter-spacing: -0.1px;
        line-height: 21px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .stat {
        grid-row: 4;
        font-size: 13px;
        line-height: 18px;
        color: var(--secondary-text-color);
        white-space: nowrap;
        min-width: 0;
        display: flex;
      }
      .stat b {
        color: var(--primary-text-color);
      }
      .lt {
        overflow: hidden;
        text-overflow: ellipsis;
        min-width: 0;
      }
      .cl {
        grid-row: 5;
        display: flex;
        gap: 10px;
        font-size: 12px;
        line-height: 17px;
        color: color-mix(in srgb, var(--secondary-text-color) 85%, transparent);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        overflow: hidden;
      }
      .cl span {
        display: inline-flex;
        align-items: center;
        gap: 1px;
      }
      .cl ha-icon {
        --mdc-icon-size: 14px;
        opacity: 0.65;
      }

      .bn {
        position: relative;
        display: grid;
        grid-template-columns: auto 1fr;
        grid-template-areas: "ic tx" "facts facts";
        gap: 18px 16px;
        padding: 24px;
        box-sizing: border-box;
        isolation: isolate;
      }
      .bg {
        position: absolute;
        inset: 0;
        z-index: -1;
        background: linear-gradient(135deg, rgba(var(--rgb), 0.18), transparent 60%);
        transition: background 1s ease;
        animation: gl-breathe 7s ease-in-out infinite;
      }
      .bn.lit .bg {
        background: radial-gradient(90% 140% at 0% 0%, rgba(var(--rgb), 0.34), transparent 65%);
      }
      .bic {
        grid-area: ic;
        width: 62px;
        height: 62px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        /* Lit rooms take their lights' color; dark rooms the accent. */
        background: rgba(var(--ic, var(--rgb)), 0.92);
        color: #10131f;
        box-shadow: 0 8px 22px -10px rgba(var(--ic, var(--rgb)), 0.7);
      }
      .bn.lit .bic {
        box-shadow: 0 12px 34px -8px rgba(var(--ic, var(--rgb)), 0.95);
      }
      .bic ha-icon {
        --mdc-icon-size: 32px;
      }
      .tx {
        grid-area: tx;
        align-self: center;
        min-width: 0;
      }
      .kick {
        font-size: 12px;
        letter-spacing: 1.8px;
        text-transform: uppercase;
        color: color-mix(in srgb, var(--primary-text-color) 70%, transparent);
        font-weight: 600;
      }
      .nm {
        font-size: 34px;
        font-weight: 700;
        letter-spacing: -0.6px;
        line-height: 1.05;
        margin-top: 2px;
        overflow-wrap: anywhere;
      }
      .facts {
        grid-area: facts;
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }
      .f {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 9px 13px;
        border-radius: 10px;
        background: color-mix(in srgb, var(--primary-text-color) 11%, transparent);
      }
      .f ha-icon {
        --mdc-icon-size: 18px;
        color: color-mix(in srgb, var(--primary-text-color) 80%, transparent);
      }
      .f b {
        font-size: 15px;
      }
      .f span {
        font-size: 12px;
        color: color-mix(in srgb, var(--primary-text-color) 65%, transparent);
      }
    `],customElements.define("glowline-room-card",Se),It("glowline-room-card","Glowline Room","Room tile with brightness-scaled neon, badges and climate.");class Ae extends Ct{constructor(){super(...arguments),this._toggle=()=>{this.haptic("light"),this.hass.callService(Nt(this._config.entity),"toggle",{entity_id:this._config.entity})},this._slide=t=>{this._drag=Number(t.target.value)},this._commit=t=>{const e=Number(t.target.value);this._drag=void 0,this.hass.callService("light","turn_on",{entity_id:this._config.entity,brightness_pct:e})}}static getConfigElement(){return Yt([{name:"entity",label:"Light",required:!0,selector:{entity:{domain:["light","switch"]}}},{type:"grid",name:"",schema:[{name:"name",label:"Name",selector:{text:{}}},{name:"icon",label:"Icon",selector:{icon:{}}}]},Vt])}static getStubConfig(t){return{type:"custom:glowline-light-card",entity:(t?Object.keys(t.states).find(t=>t.startsWith("light.")):void 0)??"light.example"}}validate(t){if(!t.entity||!["light","switch"].includes(Nt(t.entity)))throw new Error("Set entity to a light or a light switch.")}getCardSize(){return 2}getGridOptions(){return{columns:6,rows:2,min_columns:4}}render(){if(!this.hass||!this._config)return q;const t=this.hass.states[this._config.entity],e=this._config.name??Tt(this.hass,this._config.entity);if(!t)return I`<ha-card><div class="row muted">${e}: not found</div></ha-card>`;const i="on"===t.state,n=vt(t.attributes.brightness),a=this._drag??(i?Math.max(1,Math.round(100*n)):0),s=(t.attributes.supported_color_modes??[]).some(t=>"onoff"!==t),r=ft(t,gt(this.hass.themes?.darkMode,this._config.active_color)),o=this.gesture(this._toggle,()=>Ot(this,this._config.entity));return I`<ha-card style=${i?function(t,e){return`background:linear-gradient(145deg, ${yt(t,.05+.2*e)} 0%, ${yt(t,.02+.06*e)} 55%, color-mix(in srgb, var(--primary-text-color) 9%, transparent) 100%);box-shadow:inset 0 0 0 1px ${yt(t,.35+.55*e)}, 0 0 ${bt(3+15*e)}px ${bt(2*e-3)}px ${yt(t,.15+.5*e)}, 0 0 ${bt(6+40*e)}px -10px ${yt(t,.1+.55*e)};--gl-rgb:${t.join(",")};`}(r,void 0!==this._drag?a/100:n):""} class=${i?"on":""}>
      <div
        class="row clickable"
        tabindex="0"
        role="switch"
        aria-checked=${i?"true":"false"}
        aria-label=${e}
        @pointerdown=${o.down}
        @pointerup=${o.up}
        @pointerleave=${o.cancel}
        @pointercancel=${o.cancel}
        @keydown=${o.key}
        @contextmenu=${t=>t.preventDefault()}
      >
        <div class="ic"><ha-icon .icon=${this._config.icon??t.attributes.icon??function(t,e){const i=Array.isArray(t.attributes.entity_id)&&t.attributes.entity_id.length>1;return"switch"===Nt(t.entity_id)?e?"mdi:light-switch":"mdi:light-switch-off":i?e?"mdi:lightbulb-group":"mdi:lightbulb-group-off":e?"mdi:lightbulb":"mdi:lightbulb-off-outline"}(t,i)}></ha-icon></div>
        <div class="tx">
          <div class="nm">${e}</div>
          <div class="st muted">${"unavailable"===t.state?"Unavailable":i?s?`${a}%`:"On":"Off"}</div>
        </div>
      </div>
      ${s?I`<input
            class="slider"
            type="range"
            min="1"
            max="100"
            .value=${String(a||1)}
            aria-label=${`${e} brightness`}
            @input=${this._slide}
            @change=${this._commit}
          />`:q}
    </ha-card>`}}Ae.styles=[dt,s`
      ha-card {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 10px;
        padding: 12px 14px 14px;
        --gl-rgb: 250, 204, 21;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }
      .ic {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        flex: none;
        background: var(--gl-w10);
        transition: all 0.5s ease;
      }
      .on .ic {
        background: rgb(var(--gl-rgb));
        color: #10131f;
      }
      .ic ha-icon {
        --mdc-icon-size: 22px;
      }
      .tx {
        min-width: 0;
      }
      .nm {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        overflow-wrap: anywhere;
        font-size: 14px;
        font-weight: 600;
        line-height: 1.2;
      }
      .st {
        font-size: 12.5px;
        font-variant-numeric: tabular-nums;
      }
      .slider {
        -webkit-appearance: none;
        appearance: none;
        width: 100%;
        height: 28px;
        margin: 0;
        border-radius: 8px;
        background: var(--gl-w10);
        overflow: hidden;
        cursor: pointer;
        --fill: var(--gl-w24);
      }
      .on .slider {
        --fill: rgba(var(--gl-rgb), 0.75);
      }
      .slider::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 4px;
        height: 28px;
        border-radius: 2px;
        background: var(--gl-handle, #fff);
        box-shadow: -100vw 0 0 100vw var(--fill);
      }
      .slider::-moz-range-thumb {
        width: 4px;
        height: 28px;
        border: none;
        border-radius: 2px;
        background: var(--gl-handle, #fff);
        box-shadow: -100vw 0 0 100vw var(--fill);
      }
      /* Off: an empty bar, with no handle sliver at the left. */
      :not(.on) > .slider::-webkit-slider-thumb {
        background: transparent;
        box-shadow: none;
      }
      :not(.on) > .slider::-moz-range-thumb {
        background: transparent;
        box-shadow: none;
      }
      .slider:focus-visible {
        outline: 2px solid var(--gl-primary);
        outline-offset: 2px;
      }
    `],xt([kt()],Ae.prototype,"_drag",void 0),customElements.define("glowline-light-card",Ae),It("glowline-light-card","Glowline Light","Light tile with a brightness slider and the alive neon.");class Ee extends Ct{constructor(){super(...arguments),this._run=()=>{this.haptic("success");const t=Nt(this._config.entity);this.hass.callService(t,"turn_on",{entity_id:this._config.entity})}}static getConfigElement(){return Yt([{name:"entity",label:"Scene or script",required:!0,selector:{entity:{domain:["scene","script"]}}},{type:"grid",name:"",schema:[{name:"name",label:"Label",selector:{text:{}}},{name:"icon",label:"Icon",selector:{icon:{}}}]},{name:"group",label:"Group (the newest scene here is highlighted; default: scenes in the same area)",selector:{entity:{multiple:!0,domain:"scene"}}},{name:"accent",label:"Highlight color (r,g,b)",selector:{text:{}}}])}static getStubConfig(t){return{type:"custom:glowline-scene-card",entity:(t?Object.keys(t.states).find(t=>t.startsWith("scene.")):void 0)??"scene.example"}}validate(t){if(!t.entity)throw new Error("Set entity to a scene.")}getCardSize(){return 1}getGridOptions(){return{columns:6,rows:1}}_group(){const t=this._config;if(t.group?.length)return t.group;const e=jt(this.hass,t.entity);return e?Rt(this.hass,e).filter(t=>"scene"===Nt(t)):[t.entity]}render(){if(!this.hass||!this._config)return q;const t=this._config,e="scene"===Nt(t.entity)&&function(t,e,i,n=[]){const a=ee(t.states[e]);return!!a&&!!i.every(i=>i===e||ee(t.states[i])<=a)&&n.every(e=>{const i=Date.parse(t.states[e]?.last_changed??"");return Number.isNaN(i)||i<=a+6e4})}(this.hass,t.entity,this._group(),t.lights),i=this.gesture(this._run);return I`<ha-card>
      <div
        class="sc clickable ${e?"on":""}"
        style="--acc:${t.accent??(we(this.hass,t.entity)?$e(this.hass,we(this.hass,t.entity)):"125,180,255")}"
        tabindex="0"
        role="button"
        aria-pressed=${e?"true":"false"}
        @pointerdown=${i.down}
        @pointerup=${i.up}
        @pointerleave=${i.cancel}
        @keydown=${i.key}
      >
        <ha-icon .icon=${t.icon??this.hass.states[t.entity]?.attributes.icon??"mdi:palette-outline"}></ha-icon>
        <span class="ellipsis">${t.name??Tt(this.hass,t.entity)}</span>
      </div>
    </ha-card>`}}Ee.styles=[dt,s`
      .sc {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        gap: 10px;
        padding: 12px 14px;
        min-height: 52px;
        box-sizing: border-box;
        border-radius: var(--gl-radius);
        transition: all 0.4s ease;
      }
      .sc ha-icon {
        --mdc-icon-size: 22px;
        flex: none;
      }
      .sc span {
        font-size: 14px;
        font-weight: 600;
        line-height: 1.15;
      }
      .sc.on {
        background: linear-gradient(145deg, rgba(var(--acc), 0.24), rgba(var(--acc), 0.06));
        box-shadow:
          inset 0 0 0 1px rgba(var(--acc), 0.85),
          inset 0 0 16px -6px rgba(var(--acc), 0.5);
      }
      .sc.on ha-icon {
        color: rgb(var(--acc));
      }
    `],customElements.define("glowline-scene-card",Ee),It("glowline-scene-card","Glowline Scene","Scene button that highlights the newest scene in its group.");const Ce=t=>new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime();function ze(t,e="136,136,136"){let i=(t??"").replace("#","").trim();if(3===i.length&&(i=[...i].map(t=>t+t).join("")),!/^[0-9a-f]{6}$/i.test(i))return e;const n=parseInt(i,16);return`${n>>16&255},${n>>8&255},${255&n}`}class Me extends Ct{static getConfigElement(){return Yt([{name:"entity",label:"TeamTracker sensor",required:!0,selector:{entity:{domain:"sensor",integration:"teamtracker"}}},{name:"name",label:"Team name (shown when there is no game)",selector:{text:{}}},{name:"colors",label:"Background colors, e.g. #1d428a, #c8102e (default: team colors)",selector:{text:{}}},{name:"last3",label:"Show the last 3 results",selector:{boolean:{}}},{name:"last3_entity",label:"Last 3 helper, filled by the blueprint (default: input_text.<sensor>_last_3)",selector:{entity:{domain:"input_text"}}},{name:"logo_url",label:"Last 3 logo URL with {league} and {abbr} (optional)",selector:{text:{}}},{name:"jellyfin_entity",label:"Jellyfin next-channel sensor (optional)",selector:{entity:{domain:"sensor"}}}])}static getStubConfig(t){return{type:"custom:glowline-game-card",entity:(t?Object.keys(t.states).find(e=>e.startsWith("sensor.")&&t.states[e].attributes.team_abbr):void 0)??"sensor.example_team"}}validate(t){if(!t.entity)throw new Error("Set entity to a TeamTracker sensor.")}getCardSize(){return 4}getGridOptions(){return{columns:6,min_columns:6,rows:4}}_colors(t){const e=this._config.colors,i=Array.isArray(e)?e:"string"==typeof e?e.split(","):t.team_colors??[];return[ze(i[0],"51,51,68"),ze(i[1],"153,153,170")]}_oppLogo(t){const e=this._config.logo_url;if(!e||!t)return q;const i=String(this.hass.states[this._config.entity]?.attributes.league??"").toLowerCase(),n=e.replace(/\{abbr\}/g,encodeURIComponent(t.toLowerCase())).replace(/\{league\}/g,encodeURIComponent(i));return I`<img src=${n} alt="" loading="lazy" @error=${t=>t.target.remove()} />`}_last3Entity(){return this._config.last3_entity??`input_text.${Pt(this._config.entity)}_last_3`}_last3(){return!1===this._config.last3?[]:(t=this.hass.states[this._last3Entity()]?.state,!t||["unknown","unavailable"].includes(t)?[]:t.split("|").map(t=>t.split(",").map(t=>t.trim())).filter(t=>t.length>=5&&/^[WLT]$/i.test(t[0])).map(t=>({win:"W"===t[0].toUpperCase(),ours:t[1],theirs:t[2],atHome:"vs"===t[3],opp:t[4],date:t[5]??""})).slice(-3));var t}render(){if(!this.hass||!this._config)return q;const t=this.hass,e=t.states[this._config.entity],i=e?.attributes??{},n=e?.state??"NOT_FOUND",[a,s]=this._colors(i),r="home"===i.team_homeaway,o=i.date?new Date(i.date):void 0,l=new Date,c=function(t,e,i){if("PRE"!==t||!e)return!1;const n=(e.getTime()-i.getTime())/36e5;return n<=1&&n>-1}(n,o,l),d=parseInt(i.team_score),p=parseInt(i.opponent_score),h=(t,e)=>t?I`<img src=${t} alt=${e??""} loading="lazy" />`:I`<div class="ph">${e??"?"}</div>`;let m,u,g=q;if("IN"===n){m=I`<span class="pill live">LIVE</span>`,u=I`<div class="score">
          <b class=${d>p?"lead":""}>${Number.isNaN(d)?0:d}</b><i>–</i
          ><b class=${p>d?"lead":""}>${Number.isNaN(p)?0:p}</b>
        </div>
        <div class="clk">${i.clock??""}</div>`;const t=parseFloat(i.team_win_probability);g=Number.isNaN(t)?I`<div class="sub">${(i.last_play??i.down_distance_text??"").slice(0,110)}</div>`:I`<div class="wp"><span style="width:${Math.round(100*t)}%"></span></div>
            <div class="sub">${Math.round(100*t)}% win probability${i.last_play?` · ${String(i.last_play).slice(0,80)}`:""}</div>`}else if("POST"===n){const t=!0===i.team_winner||!1!==i.team_winner&&d>p;m=I`<span class="pill res ${t?"w":"l"}">${t?"WIN":"LOSS"}</span>`,u=I`<div class="score fin">
          <b class=${t?"lead":""}>${Number.isNaN(d)?"–":d}</b><i>–</i
          ><b class=${t?"":"lead"}>${Number.isNaN(p)?"–":p}</b>
        </div>
        <div class="clk">Final</div>`,g=I`<div class="sub">${i.venue??""}</div>`}else"PRE"===n?(m=c?I`<span class="pill soon">STARTS SOON</span>`:I`<span class="pill kick">${i.kickoff_in??""}</span>`,u=I`<div class="vs">${r?"vs":"@"}</div>`,g=I`<div class="sub">${[i.venue,i.odds].filter(Boolean).join(" · ")}</div>`):(m=I`<span class="pill kick">${"BYE"===n?"Bye week":"No game scheduled"}</span>`,u=I`<div class="vs">–</div>`);const f=this._config.jellyfin_entity??`sensor.jellyfin_next_channel_${Pt(this._config.entity)}`,b=t.states[f],y=b&&!["unknown","unavailable","none",""].includes(b.state)&&"POST"!==n,v=String(i.tv_network??"").split("/").slice(0,2).join(" · "),x=y?I`<div
          class="tv jf"
          title=${`${b.attributes.channel_name_raw??b.state}${b.attributes.program_name?` · ${b.attributes.program_name}`:""}`}
        >
          <ha-icon icon="mdi:television-classic"></ha-icon><span class="cn">${b.state}</span>${b.attributes.channel_number?I`<u>${b.attributes.channel_number}</u>`:q}<em>Jellyfin</em>
        </div>`:v&&"POST"!==n?I`<div class="tv"><ha-icon icon="mdi:television-classic"></ha-icon><span>${v}</span></div>`:q,_=this._last3();return I`<ha-card class="clickable" @click=${()=>Ot(this,this._config.entity)}>
      <div class="g ${n.toLowerCase()}" style="--c1:${a};--c2:${s}">
        <div class="bg"></div>
        <div class="hd"><span class="lg">${i.league??""}</span>${m}</div>
        <div class="mu">
          <div class="tm">
            ${h(i.team_logo,i.team_abbr)}
            <div class="nm">${i.team_name??this._config.name??""}</div>
            <div class="rc">${i.team_record??""}</div>
          </div>
          <div class="md">${u}</div>
          <div class="tm">
            ${"NOT_FOUND"===n||"BYE"===n?q:h(i.opponent_logo,i.opponent_abbr)}
            <div class="nm">${i.opponent_name??""}</div>
            <div class="rc">${i.opponent_record??""}</div>
          </div>
        </div>
        ${"PRE"===n&&o?I`<div class="when">${function(t,e,i,n){const a=Math.round((Ce(t)-Ce(e))/864e5),s=i(t);return 0===a?`${t.getHours()>=17?"Tonight":"Today"} · ${s}`:1===a?`Tomorrow · ${s}`:a>1&&a<7?`${t.toLocaleDateString(n,{weekday:"long"})} · ${s}`:`${t.toLocaleDateString(n,{month:"short",day:"numeric"})} · ${s}`}(o,l,e=>Dt(t,e),t.locale?.language)}</div>`:q}
        <div class="ft">${x}${g}</div>
        ${!1===this._config.last3?q:I`<div class="form ${_.length?"in":""}">
              ${_.length?I`<div class="fl">Last ${_.length}</div>
                    <div class="fr">
                      ${_.map(t=>I`<div class="fg ${t.win?"w":"l"}" title=${t.date}>
                          <div class="fo">
                            <i>${t.atHome?"vs":"@"}</i>${this._oppLogo(t.opp)}<span>${t.opp}</span>
                          </div>
                          <div class="fs" aria-label=${t.win?"Win":"Loss"}>${t.ours}<i>–</i>${t.theirs}</div>
                        </div>`)}
                    </div>`:q}
            </div>`}
      </div>
    </ha-card>`}}Me.styles=[dt,s`
      .g {
        position: relative;
        padding: 16px 18px;
        box-sizing: border-box;
        isolation: isolate;
        height: 100%;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .bg {
        position: absolute;
        inset: 0;
        z-index: -1;
        background:
          radial-gradient(120% 140% at 0% 0%, rgba(var(--c1), 0.45), transparent 55%),
          radial-gradient(90% 120% at 100% 100%, rgba(var(--c2), 0.18), transparent 60%);
      }
      .g.in .bg {
        animation: gl-breathe 3.5s ease-in-out infinite;
      }
      .hd {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
      }
      .lg {
        font-size: 11.5px;
        font-weight: 700;
        letter-spacing: 1.6px;
        color: color-mix(in srgb, var(--primary-text-color) 70%, transparent);
      }
      .pill {
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 1px;
        padding: 4px 9px;
        border-radius: 999px;
        background: var(--gl-w10);
        white-space: nowrap;
      }
      .live {
        background: #ff3b5c;
        color: #fff;
        animation: lv 1.4s ease-in-out infinite;
      }
      @keyframes lv {
        0%,
        100% {
          box-shadow: 0 0 0 0 rgba(255, 59, 92, 0.6);
        }
        50% {
          box-shadow: 0 0 0 6px rgba(255, 59, 92, 0);
        }
      }
      .soon {
        background: rgba(255, 196, 107, 0.25);
        color: var(--gl-amber);
      }
      .res.w {
        background: rgba(92, 242, 165, 0.22);
        color: var(--gl-win);
      }
      .res.l {
        background: rgba(255, 107, 107, 0.2);
        color: var(--gl-loss);
      }
      .kick {
        letter-spacing: 0.2px;
        font-weight: 600;
        color: color-mix(in srgb, var(--primary-text-color) 85%, transparent);
      }
      .mu {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        gap: 8px;
      }
      .tm {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        min-width: 0;
      }
      .tm img {
        width: 56px;
        height: 56px;
        object-fit: contain;
        filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.45));
      }
      .ph {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: var(--gl-w10);
        font-weight: 700;
      }
      .nm {
        font-size: 14px;
        font-weight: 600;
        margin-top: 6px;
        line-height: 1.2;
        overflow-wrap: anywhere;
        max-width: 100%;
      }
      .rc {
        font-size: 12px;
        color: color-mix(in srgb, var(--primary-text-color) 60%, transparent);
        min-height: 15px;
      }
      .md {
        text-align: center;
        min-width: 70px;
      }
      .vs {
        font-size: 20px;
        font-weight: 300;
        color: color-mix(in srgb, var(--primary-text-color) 55%, transparent);
      }
      .score {
        display: flex;
        align-items: baseline;
        justify-content: center;
        gap: 6px;
        font-size: 34px;
        font-weight: 300;
        line-height: 1;
        font-variant-numeric: tabular-nums;
      }
      .score b {
        font-weight: 300;
        color: color-mix(in srgb, var(--primary-text-color) 60%, transparent);
      }
      .score b.lead {
        color: var(--primary-text-color);
        font-weight: 600;
      }
      .score i {
        font-style: normal;
        color: color-mix(in srgb, var(--primary-text-color) 35%, transparent);
        font-size: 22px;
      }
      .clk {
        font-size: 12px;
        color: color-mix(in srgb, var(--primary-text-color) 75%, transparent);
        margin-top: 6px;
        font-weight: 600;
      }
      .when {
        text-align: center;
        font-size: 15px;
        font-weight: 650;
        letter-spacing: -0.1px;
      }
      .ft {
        margin-top: auto;
        display: flex;
        flex-direction: column;
        gap: 6px;
        align-items: center;
        text-align: center;
        min-width: 0;
      }
      .tv {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 12.5px;
        font-weight: 600;
        padding: 5px 11px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
        border: 1px solid color-mix(in srgb, var(--primary-text-color) 8%, transparent);
        max-width: 100%;
        box-sizing: border-box;
        min-width: 0;
      }
      .tv ha-icon {
        --mdc-icon-size: 15px;
        color: color-mix(in srgb, var(--primary-text-color) 70%, transparent);
        flex: none;
      }
      .tv .cn,
      .tv > span {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .tv u {
        text-decoration: none;
        flex: none;
        font-size: 11px;
        opacity: 0.6;
        font-variant-numeric: tabular-nums;
      }
      .tv.jf {
        background: rgba(170, 92, 195, 0.25);
        border-color: rgba(170, 92, 195, 0.5);
      }
      .tv em {
        flex: none;
        font-style: normal;
        font-size: 10.5px;
        opacity: 0.7;
        letter-spacing: 0.6px;
        text-transform: uppercase;
      }
      .sub {
        font-size: 12px;
        color: color-mix(in srgb, var(--primary-text-color) 60%, transparent);
      }
      .wp {
        width: 100%;
        height: 5px;
        border-radius: 4px;
        background: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
        overflow: hidden;
      }
      .wp span {
        display: block;
        height: 100%;
        background: linear-gradient(90deg, rgb(var(--c2)), var(--primary-text-color));
        border-radius: 4px;
        transition: width 1s ease;
      }
      .form {
        margin: 2px -18px -16px;
        padding: 10px 10px 12px 8px;
        border-top: 1px solid color-mix(in srgb, var(--primary-text-color) 7%, transparent);
        background: color-mix(in srgb, var(--primary-background-color) 30%, transparent);
        display: grid;
        grid-template-columns: auto 1fr;
        align-items: center;
        gap: 6px;
        opacity: 0;
        transition: opacity 0.5s ease;
        min-height: 38px;
      }
      .form.in {
        opacity: 1;
      }
      .fl {
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 1.2px;
        text-transform: uppercase;
        color: color-mix(in srgb, var(--primary-text-color) 50%, transparent);
        writing-mode: vertical-rl;
        transform: rotate(180deg);
      }
      .fr {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 4px;
      }
      .fg {
        container-type: inline-size;
        position: relative;
        container-type: inline-size;
        padding: 6px 4px 6px 7px;
        border-radius: 8px;
        background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
        overflow: hidden;
        min-width: 0;
      }
      .fg::before {
        content: "";
        position: absolute;
        left: 0;
        top: 6px;
        bottom: 6px;
        width: 2px;
        border-radius: 2px;
      }
      .fg.w::before {
        background: #5cf2a5;
        box-shadow: 0 0 8px rgba(92, 242, 165, 0.7);
      }
      .fg.l::before {
        background: #ff6b6b;
        box-shadow: 0 0 8px rgba(255, 107, 107, 0.6);
      }
      .fo {
        display: flex;
        align-items: center;
        gap: 3px;
        font-size: 11px;
        font-weight: 600;
        color: color-mix(in srgb, var(--primary-text-color) 75%, transparent);
        white-space: nowrap;
        overflow: hidden;
      }
      .fo img {
        width: 14px;
        height: 14px;
        object-fit: contain;
        flex: none;
      }
      @container (max-width: 52px) {
        .fo img {
          display: none;
        }
      }
      .fo i {
        font-style: normal;
        font-weight: 400;
        color: color-mix(in srgb, var(--primary-text-color) 45%, transparent);
        font-size: 10px;
      }
      .fo span {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .fs {
        margin-top: 3px;
        font-size: 12.5px;
        letter-spacing: -0.3px;
        font-weight: 650;
        overflow: hidden;
        text-overflow: clip;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }
      .fs i {
        font-style: normal;
        margin: 0 1px;
        opacity: 0.6;
      }
      .fg.w .fs {
        color: color-mix(in srgb, #7dffbc 55%, var(--primary-text-color));
      }
      .fg.l .fs {
        color: color-mix(in srgb, #ff9b9b 55%, var(--primary-text-color));
      }
      @container (max-width: 58px) {
        .fs {
          font-size: 11.5px;
          letter-spacing: -0.4px;
        }
      }
      @container (max-width: 52px) {
        .fo {
          gap: 2px;
        }
      }
    `],customElements.define("glowline-game-card",Me),It("glowline-game-card","Glowline Game","TeamTracker game card: pregame, live score, final, and the last 3 results.");const Oe=["running","prepare","pause","printing"];function Ne(t){const e=Math.max(0,Math.round(t));return e>=60?`${Math.floor(e/60)} h ${e%60} min left`:`${e} min left`}class Pe extends Ct{static getConfigElement(){return Yt([{name:"progress_entity",label:"Print progress sensor",required:!0,selector:{entity:{domain:"sensor"}}},{name:"name",label:"Name (default: the printer's device name)",selector:{text:{}}},{type:"expandable",name:"",title:"Other sensors (default: found from the progress sensor)",schema:[{name:"status_entity",label:"Print status",selector:{entity:{domain:"sensor"}}},{name:"stage_entity",label:"Current stage",selector:{entity:{domain:"sensor"}}},{name:"remaining_entity",label:"Remaining time (minutes)",selector:{entity:{domain:"sensor"}}},{name:"file_entity",label:"File name",selector:{entity:{domain:"sensor"}}}]}])}static getStubConfig(t){const e=t?Object.keys(t.states).find(t=>t.endsWith("_print_progress")):void 0;return{type:"custom:glowline-printer-card",progress_entity:e??"sensor.example_printer_print_progress"}}validate(t){if(!t.progress_entity)throw new Error("Set progress_entity to the printer's progress sensor.")}getCardSize(){return 2}getGridOptions(){return{columns:12,rows:2}}render(){if(!this.hass||!this._config)return q;const t=this.hass,e=this._config,i=(i,n)=>e[i]??function(t,e,i){const n=`${e.replace(/_print_progress$/,"")}_${i}`;return t.states[n]?n:void 0}(t,e.progress_entity,n),n=e=>e?t.states[e]:void 0,a=Ht(n(e.progress_entity))??0,s=n(i("status_entity","print_status"))?.state??"unknown",r=(n(i("stage_entity","current_stage"))?.state??"").replace(/_/g," "),o=Ht(n(i("remaining_entity","remaining_time")))??0,l=n(i("file_entity","gcode_filename"))?.state,c=Oe.includes(s),d=c?"pause"===s?"Paused":"Printing":"finish"===s?"Print finished":"failed"===s?"Print failed":"Idle",p=t.entities?.[e.progress_entity],h=p?.device_id?t.devices?.[p.device_id]?.name:void 0,m=e.name??h??"3D printer",u=c?[Ne(o),r].filter(Boolean).join(" · "):l&&!["unknown","unavailable",""].includes(l)?l:"Ready for the next print";return I`<ha-card class="clickable" @click=${()=>Ot(this,e.progress_entity)}>
      <div class="pr ${c?"live":""}">
        <div class="ring" style="--p:${c||"finish"===s?a:0}">
          <div class="in"><ha-icon icon="mdi:printer-3d-nozzle"></ha-icon></div>
        </div>
        <div class="tx">
          <div class="k ellipsis">${m}</div>
          <div class="t">${d}${c?` · ${Math.round(a)}%`:""}</div>
          <div class="s">${u}</div>
        </div>
      </div>
    </ha-card>`}}function Te(t,e=.12,i=!1){const n=t.flat().filter(t=>void 0!==t);if(!n.length)return;let a=Math.min(...n),s=Math.max(...n);i&&a>=0&&(a=0);const r=Math.max(1,.1*Math.abs((s+a)/2));if(s-a<r){const t=(s+a)/2;a=i&&0===a?0:t-r/2,s=i&&0===a?Math.max(s,r):t+r/2}const o=(s-a)*e;return[i&&0===a?0:a-o,s+o]}function je(t,e){const i=[];for(const n of t??[]){const t=e?n.a?.[e]:n.s,a="number"==typeof t?t:parseFloat(t),s=1e3*(n.lu??n.lc??0);Number.isFinite(a)&&s&&i.push({t:s,v:a})}return i}Pe.styles=[dt,s`
      .pr {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 16px 18px;
        height: 100%;
        box-sizing: border-box;
      }
      .ring {
        width: 64px;
        height: 64px;
        border-radius: 50%;
        flex: none;
        display: grid;
        place-items: center;
        background: conic-gradient(var(--gl-cyan) calc(var(--p) * 1%), var(--gl-w10) 0);
      }
      .pr.live .ring {
        animation: glowp 2.6s ease-in-out infinite;
      }
      @keyframes glowp {
        0%,
        100% {
          box-shadow: 0 0 0 0 rgba(126, 231, 255, 0);
        }
        50% {
          box-shadow: 0 0 24px 2px rgba(126, 231, 255, 0.45);
        }
      }
      .in {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--card-background-color) 85%, #10142a);
        display: grid;
        place-items: center;
      }
      .in ha-icon {
        --mdc-icon-size: 24px;
        color: var(--gl-cyan);
      }
      .tx {
        min-width: 0;
      }
      .k {
        font-size: 12px;
        letter-spacing: 1.4px;
        text-transform: uppercase;
        color: color-mix(in srgb, var(--primary-text-color) 60%, transparent);
        font-weight: 600;
      }
      .t {
        font-size: 17px;
        font-weight: 650;
        margin-top: 2px;
      }
      .s {
        font-size: 13px;
        color: color-mix(in srgb, var(--primary-text-color) 68%, transparent);
        margin-top: 2px;
        word-break: break-word;
      }
    `],customElements.define("glowline-printer-card",Pe),It("glowline-printer-card","Glowline Printer","3D printer progress ring, stage and time left (Bambu Lab).");const Le=["#ff7a59","#a78bfa","#4ade80","#f472b6","#38bdf8","#facc15"],Re=500,Ue=3e5;function He(t){return t.entities.map((t,e)=>{const i="string"==typeof t?{entity:t}:t;return{...i,color:i.color??Le[e%Le.length]}})}class De extends Ct{constructor(){super(...arguments),this._samples={},this._fetchedAt=0}static getConfigElement(){return Yt([{name:"name",label:"Title",selector:{text:{}}},{name:"entities",label:"Entities",required:!0,selector:{entity:{multiple:!0}}},{name:"hours_to_show",label:"Hours to show (default 24)",selector:{number:{min:1,max:168,mode:"box"}}}])}static getStubConfig(t){const e=t?Object.keys(t.states).find(e=>"temperature"===t.states[e].attributes.device_class):void 0;return{type:"custom:glowline-graph-card",name:"Temperatures · 24 h",entities:[e??"sensor.example_temperature"]}}validate(t){if(!Array.isArray(t.entities)||!t.entities.length)throw new Error("List at least one entity under entities.")}getCardSize(){return 3}getGridOptions(){return{columns:12,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>this._fetch(),Ue)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer)}updated(t){t.has("_config")&&(this._fetchedAt=0),this.hass&&Date.now()-this._fetchedAt>Ue&&this._fetch(),this._placeTip()}_placeTip(){const t=this.renderRoot.querySelector(".tip"),e=t?.parentElement;if(!t||!e)return;const i=e.clientWidth,n=t.offsetWidth,a=(Number(t.dataset.x)||0)*i;let s=a+10;s+n>i-4&&(s=a-10-n),t.style.left=`${Math.max(4,Math.min(s,i-n-4))}px`}async _fetch(){if(!this.hass?.callWS||!this._config)return;this._fetchedAt=Date.now();const t=this._config.hours_to_show??24,e=new Date(Date.now()-36e5*t).toISOString(),i=He(this._config),n=i.filter(t=>!t.attribute).map(t=>t.entity),a=[...new Set(i.filter(t=>t.attribute).map(t=>t.entity))],s=(t,i)=>t.length?this.hass.callWS({type:"history/history_during_period",start_time:e,entity_ids:t,minimal_response:!i,no_attributes:!i,significant_changes_only:!i}).catch(()=>({})):Promise.resolve({}),[r,o]=await Promise.all([s(n,!1),s(a,!0)]),l={};for(const t of i)l[`${t.entity}|${t.attribute??""}`]=je((t.attribute?o:r)[t.entity],t.attribute);this._samples=l}_move(t,e){const i=t.currentTarget.getBoundingClientRect(),n=Math.min(1,Math.max(0,(t.clientX-i.left)/i.width));this._hover=Math.round(n*(e-1))}_current(t){const e=this.hass.states[t.entity];if(!e)return;const i=t.attribute?e.attributes[t.attribute]:e.state,n="number"==typeof i?i:parseFloat(i);return Number.isFinite(n)?n:void 0}_unit(t){const e=this.hass.states[t.entity];return"temperature"===t.attribute?e?.attributes.temperature_unit??this.hass.config.unit_system.temperature:t.attribute?"":e?.attributes.unit_of_measurement??""}render(){if(!this.hass||!this._config)return q;const t=this._config,e=He(t),i=t.hours_to_show??24,n=Math.max(2,Math.round(i*(t.points_per_hour??2))),a=Date.now(),s=a-36e5*i,r=t.height??120,o=e.map(t=>{const e=[...this._samples[`${t.entity}|${t.attribute??""}`]??[]],i=this._current(t);return void 0!==i&&e.push({t:a-1,v:i}),function(t,e,i,n){const a=(i-e)/n,s=new Array(n).fill(0),r=new Array(n).fill(0);let o;for(const i of[...t].sort((t,e)=>t.t-e.t)){if(!Number.isFinite(i.v))continue;if(i.t<e){o=i.v;continue}const t=Math.min(n-1,Math.floor((i.t-e)/a));s[t]+=i.v,r[t]++}const l=[];let c=o;for(let t=0;t<n;t++)r[t]&&(c=s[t]/r[t]),l.push(c);return l}(e,s,a,n)}),l=this._unit(e[0]),c=e.map(t=>"secondary"===t.y_axis||void 0===t.y_axis&&this._unit(t)!==l),d=o.filter((t,e)=>!c[e]),p=o.filter((t,e)=>c[e]),h=i=>!!t.from_zero&&["ms","%","s"].includes(this._unit(e[i])),m=Te(d,.12,e.some((t,e)=>!c[e]&&h(e))&&e.every((t,e)=>c[e]||h(e))),u=Te(p,.12,e.some((t,e)=>c[e])&&e.every((t,e)=>!c[e]||h(e))),g=e[0],f=this._current(g),b=void 0===f?"–":String(Math.round(100*f)/100),y=o.map((t,e)=>{const i=c[e]?u:m;if(!i)return{line:"",area:""};const n=function(t,e,i,n){const[a,s]=e,r=t.length,o=[];return t.forEach((t,e)=>{void 0!==t&&o.push([1===r?i:e/(r-1)*i,n-(t-a)/(s-a)*n])}),o}(t,i,Re,r-6).map(([t,e])=>[t,e+3]),a=function(t){if(t.length<2)return"";const e=t=>Math.round(100*t)/100;let i=`M${e(t[0][0])},${e(t[0][1])}`;for(let n=0;n<t.length-1;n++){const a=t[n-1]??t[n],s=t[n],r=t[n+1],o=t[n+2]??r,l=[s[0]+(r[0]-a[0])/6,s[1]+(r[1]-a[1])/6],c=[r[0]-(o[0]-s[0])/6,r[1]-(o[1]-s[1])/6];i+=` C${e(l[0])},${e(l[1])} ${e(c[0])},${e(c[1])} ${e(r[0])},${e(r[1])}`}return i}(n);return{line:a,area:a?`${a} L${n[n.length-1][0]},${r} L${n[0][0]},${r} Z`:""}}),v=this._hover,x=void 0===v?0:v/(n-1)*Re,_=(t,i)=>void 0===t?"–":`${Math.round(10*t)/10} ${this._unit(e[i])}`.trim(),w=void 0===v?"":new Date(s+v/(n-1)*(a-s)).toLocaleTimeString(this.hass.locale?.language,{hour:"numeric",minute:"2-digit"}),$=this._focus??this._pinned,k=t=>void 0!==$&&$!==t?"faded":"",S=(t,e)=>{const i=(t=>c[t]?u:m)(e);return void 0!==t&&i?r-6+3-(t-i[0])/(i[1]-i[0])*(r-6):void 0};return I`<ha-card class="clickable" @click=${()=>Ot(this,g.entity)}>
      <div class="hd">
        ${t.name?I`<div class="name ellipsis">${t.name}</div>`:q}
        <div class="val"><span>${b}</span><small>${this._unit(g)}</small></div>
      </div>
      <div class="plotwrap" @pointermove=${t=>this._move(t,n)} @pointerleave=${()=>this._hover=void 0}>
      <svg class="plot" viewBox="0 0 ${Re} ${r}" preserveAspectRatio="none" style="height:${r}px" aria-hidden="true">
        <defs>
          ${e.map((t,i)=>B`<linearGradient id="g${i}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color=${t.color} stop-opacity=${e.length>2?".14":".3"}></stop><stop offset="1" stop-color=${t.color} stop-opacity="0"></stop></linearGradient>`)}
        </defs>
        ${y.map((t,e)=>t.area?B`<path class=${k(e)} d=${t.area} fill="url(#g${e})"></path>`:q)}
        ${y.map((t,i)=>t.line?B`<path class="ln ${k(i)}" d=${t.line} stroke=${e[i].color}></path>`:q)}
        ${void 0!==v?B`<line class="cur" x1=${x} x2=${x} y1="0" y2=${r}></line>`:q}
      </svg>
      ${void 0!==v?I`${o.map((t,i)=>{const n=S(t[v],i);return void 0===n?q:I`<i class="dot" style="left:${x/Re*100}%;top:${n}px;background:${e[i].color}"></i>`})}
            <div class="tip" data-x=${x/Re} style="left:${x/Re*100}%">
              <div class="tt">${w}</div>
              ${e.map((t,e)=>I`<span class="n"><i style="background:${t.color}"></i>${t.name??Tt(this.hass,t.entity)}</span><b>${_(o[e][v],e)}</b>`)}
            </div>`:q}
      </div>
      ${e.length>1?I`<div class="lg">
            ${e.map((t,e)=>I`<span
                  class="${k(e)} ${this._pinned===e?"pin":""}"
                  role="button"
                  tabindex="0"
                  aria-pressed=${this._pinned===e?"true":"false"}
                  @mouseenter=${()=>this._focus=e}
                  @mouseleave=${()=>this._focus=void 0}
                  @click=${t=>{t.stopPropagation(),this._pinned=this._pinned===e?void 0:e}}
                  ><i style="background:${t.color}"></i>${t.name??Tt(this.hass,t.entity)}</span
                >`)}
          </div>`:q}
    </ha-card>`}}De.styles=[dt,s`
      ha-card {
        display: flex;
        flex-direction: column;
      }
      .hd {
        padding: 14px 16px 0;
      }
      .name {
        font-size: 13px;
        font-weight: 600;
        letter-spacing: 1.4px;
        text-transform: uppercase;
        color: color-mix(in srgb, var(--primary-text-color) 70%, transparent);
      }
      .val {
        margin-top: 6px;
        display: flex;
        align-items: baseline;
        gap: 4px;
      }
      .val span {
        font-size: 26px;
        font-weight: 300;
        line-height: 1;
        font-variant-numeric: tabular-nums;
      }
      .val small {
        font-size: 13px;
        color: var(--gl-muted);
      }
      .lg {
        order: 2;
        display: flex;
        flex-wrap: wrap;
        justify-content: space-around;
        gap: 4px 14px;
        padding: 10px 16px 6px;
        font-size: 11px;
        color: color-mix(in srgb, var(--primary-text-color) 75%, transparent);
      }
      .faded {
        opacity: 0.12;
      }
      .ln,
      .lg span,
      path {
        transition: opacity 0.2s ease;
      }
      .lg span.faded {
        opacity: 0.45;
      }
      .lg span.pin {
        font-weight: 600;
      }
      .lg span {
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .lg i {
        width: 8px;
        height: 8px;
        border-radius: 50%;
      }
      .plotwrap {
        order: 3;
        position: relative;
        margin-top: auto;
        touch-action: pan-y;
      }
      .plot {
        display: block;
        width: 100%;
      }
      .cur {
        stroke: color-mix(in srgb, var(--primary-text-color) 35%, transparent);
        stroke-width: 1;
        vector-effect: non-scaling-stroke;
      }
      .dot {
        position: absolute;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        box-shadow: 0 0 0 2px var(--card-background-color, #fff);
        pointer-events: none;
      }
      /* Sized to its content (an absolute box would otherwise shrink to the
         space right of its anchor), as a name | value grid. */
      .tip {
        position: absolute;
        top: 4px;
        width: max-content;
        max-width: calc(100% - 8px);
        box-sizing: border-box;
        display: grid;
        grid-template-columns: minmax(0, auto) auto;
        column-gap: 12px;
        padding: 6px 9px;
        border-radius: 10px;
        background: color-mix(in srgb, var(--card-background-color, #fff) 92%, transparent);
        box-shadow: 0 6px 20px -6px rgba(0, 0, 0, 0.35);
        font-size: 11px;
        line-height: 1.5;
        white-space: nowrap;
        pointer-events: none;
        z-index: 1;
      }
      .tip .tt {
        grid-column: 1 / -1;
        color: var(--gl-muted);
      }
      .tip .n {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .tip i {
        display: inline-block;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        margin-right: 6px;
      }
      .tip b {
        text-align: right;
        font-variant-numeric: tabular-nums;
      }
      .ln {
        fill: none;
        stroke-width: 3;
        stroke-linecap: round;
        stroke-linejoin: round;
        vector-effect: non-scaling-stroke;
      }
      @media (prefers-reduced-motion: no-preference) {
        .plotwrap {
          animation: gl-rise 0.8s ease-out;
        }
        @keyframes gl-rise {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
        }
      }
    `],xt([kt()],De.prototype,"_samples",void 0),xt([kt()],De.prototype,"_hover",void 0),xt([kt()],De.prototype,"_focus",void 0),xt([kt()],De.prototype,"_pinned",void 0),customElements.define("glowline-graph-card",De),It("glowline-graph-card","Glowline Graph","Smooth history lines with a faded fill, a legend and the current value.");const We=1,Ge=4,Ie=8,Be=16,Fe=32,qe=128,Ve=4096,Ye=16384,Je=(t,e)=>0!==((t.attributes.supported_features??0)&e);class Ke extends Ct{static getConfigElement(){return Yt([{name:"entity",label:"Media player",required:!0,selector:{entity:{domain:"media_player"}}},{name:"name",label:"Name",selector:{text:{}}},{name:"volume",label:"Show the volume slider",selector:{boolean:{}}}])}static getStubConfig(t){const e=t?Object.keys(t.states).find(t=>t.startsWith("media_player.")):void 0;return{type:"custom:glowline-media-card",entity:e??"media_player.example"}}validate(t){if(!t.entity)throw new Error("Set entity to a media player.")}getCardSize(){return 2}getGridOptions(){return{columns:12,rows:"auto",min_rows:1}}_call(t,e={}){this.haptic(),this.hass.callService("media_player",t,{entity_id:this._config.entity,...e})}render(){if(!this.hass||!this._config)return q;const t=this._config,e=this.hass.states[t.entity];if(!e)return I`<ha-card class="miss">${t.entity} not found</ha-card>`;const i="playing"===e.state,n=["playing","paused","on","idle","buffering"].includes(e.state),a=t.name??ce(this.hass,t.entity),s=e.attributes.entity_picture,r=e.attributes.volume_level,o=!!e.attributes.is_volume_muted,l=(t,e,i)=>I`<button class="b" aria-label=${e} title=${e} @click=${(t=>e=>{e.stopPropagation(),t()})(i)}><ha-icon .icon=${t}></ha-icon></button>`,c=n?[Je(e,Be)?l("mdi:skip-previous","Previous",()=>this._call("media_previous_track")):q,Je(e,We)||Je(e,Ye)?l(i?"mdi:pause":"mdi:play",i?"Pause":"Play",()=>this._call("media_play_pause")):Je(e,Ve)&&i?l("mdi:stop","Stop",()=>this._call("media_stop")):q,Je(e,Fe)?l("mdi:skip-next","Next",()=>this._call("media_next_track")):q]:[],d=n&&!1!==t.volume&&Je(e,Ge)&&void 0!==r,p=!n&&"off"===e.state&&Je(e,qe)?l("mdi:power","Turn on",()=>this._call("turn_on")):q;return I`<ha-card class="clickable ${i?"playing":""}" @click=${()=>Ot(this,t.entity)}>
      <div class="row">
        <div class="ic" style=${s?`background-image:url(${s})`:""}>
          ${s?q:I`<ha-icon .icon=${e.attributes.icon??(i?"mdi:play-circle":"mdi:speaker")}></ha-icon>`}
        </div>
        <div class="tx">
          <div class="n ellipsis">${a}</div>
          <div class="s ellipsis">${function(t){const e=t.attributes;return["playing","paused"].includes(t.state)&&e.media_title?[e.media_title,e.media_artist??e.media_series_title].filter(Boolean).join(" · "):e.app_name&&"off"!==t.state?e.app_name:"idle"===t.state?"Idle":"on"===t.state?"On":t.state.charAt(0).toUpperCase()+t.state.slice(1)}(e)}${d?I` · ${Math.round(100*r)}%`:q}</div>
        </div>
        ${p}
      </div>
      ${c.length||d?I`<div class="ctl">
            ${c}
            ${d?I`${Je(e,Ie)?l(o?"mdi:volume-off":"mdi:volume-high",o?"Unmute":"Mute",()=>this._call("volume_mute",{is_volume_muted:!o})):q}
                  <input
                    class="vol"
                    type="range"
                    min="0"
                    max="100"
                    aria-label="Volume"
                    .value=${String(Math.round(100*r))}
                    style="--v:${Math.round(100*r)}%"
                    @click=${t=>t.stopPropagation()}
                    @change=${t=>this._call("volume_set",{volume_level:Number(t.target.value)/100})}
                  />`:q}
          </div>`:q}
    </ha-card>`}}Ke.styles=[dt,s`
      ha-card {
        padding: 12px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        box-sizing: border-box;
        height: 100%;
        justify-content: center;
      }
      .miss {
        color: var(--secondary-text-color);
      }
      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
      }
      .ic {
        width: 40px;
        height: 40px;
        flex: none;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: color-mix(in srgb, var(--gl-purple) 20%, transparent) center / cover;
      }
      .ic ha-icon {
        --mdc-icon-size: 22px;
        color: var(--gl-purple);
      }
      ha-card:not(.playing) .ic {
        background-color: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
      }
      ha-card:not(.playing) .ic ha-icon {
        color: color-mix(in srgb, var(--primary-text-color) 60%, transparent);
      }
      .tx {
        min-width: 0;
        flex: 1;
      }
      .n {
        font-size: 14px;
        font-weight: 600;
      }
      .s {
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-top: 2px;
      }
      .ctl {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .b {
        flex: none;
        width: 42px;
        height: 42px;
        border: 0;
        border-radius: 12px;
        display: grid;
        place-items: center;
        cursor: pointer;
        color: var(--primary-text-color);
        background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
      }
      .b:hover {
        background: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
      }
      .b:focus-visible,
      .vol:focus-visible {
        outline: 2px solid var(--gl-purple);
        outline-offset: 2px;
      }
      .b ha-icon {
        --mdc-icon-size: 20px;
      }
      .vol {
        flex: 1;
        min-width: 60px;
        height: 42px;
        margin: 0;
        border-radius: 12px;
        appearance: none;
        -webkit-appearance: none;
        cursor: pointer;
        background: linear-gradient(
          90deg,
          color-mix(in srgb, var(--gl-purple) 45%, transparent) var(--v),
          color-mix(in srgb, var(--primary-text-color) 6%, transparent) var(--v)
        );
      }
      .vol::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 4px;
        height: 22px;
        border-radius: 2px;
        background: var(--primary-text-color);
      }
      .vol::-moz-range-thumb {
        width: 4px;
        height: 22px;
        border: 0;
        border-radius: 2px;
        background: var(--primary-text-color);
      }
    `],customElements.define("glowline-media-card",Ke),It("glowline-media-card","Glowline Media","A compact media player: art, what's playing, transport and volume.");const Ze=["people","lock","garage","lights","climate","media","vacuum","printer","latency"];class Xe extends Ct{constructor(){super(...arguments),this._go=t=>{this.haptic("light"),Mt(t.startsWith("/")?t:`${location.pathname.replace(/\/[^/]*$/,"")}/${t}`)}}static getConfigElement(){return Yt([{name:"chips",label:"Chips (a list; leave empty for automatic chips)",helper:"Each chip has a type: people, lock, garage, lights, climate, media, vacuum, printer, latency, entity or area.",selector:{object:{}}},{name:"hidden_entities",label:"Leave out these entities",selector:{entity:{multiple:!0}}},Vt])}static getStubConfig(){return{type:"custom:glowline-chips-card"}}getCardSize(){return 1}getGridOptions(){return{columns:"full",rows:1}}render(){if(!this.hass||!this._config)return q;const t=function(t,e,i,n){const a=e.hidden_entities??[],s=e.chips??Ze.map(t=>({type:t})),r=[],o=e=>t.states[e];for(const[l,c]of s.entries()){const s=`${c.type}-${l}`,d=(t,e)=>c.entities??(c.entity?[c.entity]:e());switch(c.type){case"people":{const e=d("person",()=>ne(t,"person",a));if(!e.length)break;const n=e.filter(t=>"home"===o(t)?.state).length;r.push({key:s,icon:c.icon??(n?"mdi:home-account":"mdi:home-outline"),text:c.name??(n?`${n} home`:"Away"),color:n?"var(--gl-win)":void 0,tap:()=>i(e[0])});break}case"lock":{const e=d("lock",()=>se(t,a));if(!e.length)break;const n=e.filter(t=>o(t)&&"locked"!==o(t).state);r.push({key:s,icon:c.icon??(n.length?"mdi:lock-open-variant":"mdi:lock"),text:c.name??(1===e.length?`${c.label??Tt(t,e[0])} ${o(e[0])?.state??"unknown"}`:n.length?1===n.length?`${Tt(t,n[0])} unlocked`:`${n.length} unlocked`:"Doors locked"),alert:n.length>0,tap:()=>i(n[0]??e[0])});break}case"garage":{const e=d("cover",()=>ae(t,a));if(!e.length)break;const n=e.filter(t=>o(t)&&"closed"!==o(t).state);r.push({key:s,icon:c.icon??(n.length?"mdi:garage-open-variant":"mdi:garage-variant"),text:c.name??(n.length?`${n.length} garage open`:"Garage closed"),alert:n.length>0,tap:()=>i(n[0]??e[0])});break}case"lights":{const n=c.entities?c.entities.filter(t=>"on"===o(t)?.state):ie(t,a);r.push({key:s,icon:c.icon??(n.length?"mdi:lightbulb-group":"mdi:lightbulb-group-off-outline"),text:c.name??`${n.length} lights on`,color:n.length?`rgb(${gt(t.themes?.darkMode,e.active_color).join(",")})`:void 0,tap:n.length?()=>i(n[0]):void 0});break}case"climate":{const e=c.entity??re(t,ne(t,"climate",a)),n=e?o(e):void 0;if(!n)break;const l=te(n),d=n.attributes.hvac_action;r.push({key:s,icon:c.icon??("heating"===d?"mdi:fire":"cooling"===d?"mdi:snowflake":"mdi:thermostat"),text:c.name??`${void 0===l?"–":Math.round(l)}°${n.attributes.temperature?` · set ${Math.round(n.attributes.temperature)}°`:""}`,color:"heating"===d?"var(--gl-amber)":"cooling"===d?"var(--gl-cyan)":void 0,tap:()=>i(e)});break}case"media":{const e=d("media_player",()=>le(t,ne(t,"media_player",a))),n=e.filter(t=>"playing"===o(t)?.state),l=e.filter(t=>["paused","on","idle"].includes(o(t)?.state??"")),p=n[0]??l[0];if(!p)break;const h=o(p);r.push({key:s,icon:c.icon??(n.length?"mdi:play-circle":"mdi:television-play"),text:c.name??h.attributes.media_title??h.attributes.app_name??("tv"===h.attributes.device_class||/\btv\b/i.test(ce(t,p))?"TV on":`${ce(t,p)} on`),color:"var(--gl-purple)",tap:()=>i(p)});break}case"vacuum":{const e=d("vacuum",()=>ne(t,"vacuum",a)).filter(t=>o(t));if(!e.length)break;const n=e.filter(t=>["cleaning","returning"].includes(o(t).state)),l=e.filter(t=>"error"===o(t).state),p=l[0]??n[0]??e[0],h=o(p).state.replace(/_/g," ");r.push({key:s,icon:c.icon??"mdi:robot-vacuum",text:c.name??(l.length?"Vacuum stuck":h.charAt(0).toUpperCase()+h.slice(1)),alert:l.length>0,color:n.length?"var(--gl-cyan)":void 0,tap:()=>i(p)});break}case"printer":{const e=c.entity??Object.keys(t.states).find(t=>t.endsWith("_print_progress")&&!a.includes(t));if(!e)break;const n=o(e.replace(/_print_progress$/,"_print_status"))?.state,l=Ht(o(e)),d=n?["running","prepare","pause","printing"].includes(n):!!l,p=d?`Printing ${Math.round(l??0)}%`:"finish"===n?"Print done":"failed"===n?"Print failed":"Printer idle";r.push({key:s,icon:c.icon??"mdi:printer-3d-nozzle",text:c.name??p,alert:"failed"===n,color:d?"var(--gl-cyan)":void 0,tap:()=>i(e)});break}case"latency":{const t=c.entity,e=t?Ht(o(t)):void 0;if(!t||void 0===e)break;r.push({key:s,icon:c.icon??"mdi:web",text:c.name??`${Math.round(e)} ms`,alert:e>150,tap:()=>i(t)});break}case"entity":{const t=c.entity,e=t?o(t):void 0;if(!e)break;const n=e.attributes.unit_of_measurement?` ${e.attributes.unit_of_measurement}`:"";r.push({key:s,icon:c.icon??e.attributes.icon??"mdi:"+("sensor"===Nt(t)?"gauge":"toggle-switch"),text:c.name??`${e.state}${n}`,tap:()=>i(t)});break}case"area":{const e=c.area?t.areas?.[c.area]:void 0;if(!e&&!c.name)break;const i=c.path??c.area??"";r.push({key:s,icon:c.icon??pe(t,c.area,"mdi:texture-box"),text:c.name??e.name,active:!!i&&location.pathname.endsWith(`/${i.replace(/^\//,"")}`),room:!0,accent:c.accent??(c.area?$e(t,c.area):void 0),tap:()=>n(i)});break}}}return r}(this.hass,this._config,t=>Ot(this,t),this._go);return t.length?I`<div class="row" role="list">
      ${t.map(t=>I`<button
          class="chip ${t.alert?"alert":""} ${t.active?"active":""} ${t.room?"room":""}"
          role="listitem"
          @click=${t.tap}
          ?disabled=${!t.tap}
          aria-current=${t.active?"page":"false"}
          style=${t.accent?`--acc:${t.accent}`:""}
        >
          <ha-icon .icon=${t.icon} style=${t.color?`color:${t.color}`:""}></ha-icon><span>${t.text}</span>
        </button>`)}
    </div>`:q}updated(){const t=this.shadowRoot?.querySelector(".chip.active"),e=t?.parentElement;if(!t||!e||e.scrollWidth<=e.clientWidth)return;const i=t.offsetLeft-e.offsetLeft;(i<e.scrollLeft||i+t.offsetWidth>e.scrollLeft+.9*e.clientWidth)&&(e.scrollLeft=Math.max(0,i-e.clientWidth/2+t.offsetWidth/2))}}Xe.styles=[dt,s`
      .row {
        display: flex;
        flex-wrap: nowrap;
        gap: 6px;
        overflow-x: auto;
        scrollbar-width: none;
        padding: 2px 2px 4px;
        -webkit-overflow-scrolling: touch;
        mask-image: linear-gradient(90deg, #000 92%, transparent);
        -webkit-mask-image: linear-gradient(90deg, #000 92%, transparent);
      }
      .row::-webkit-scrollbar {
        display: none;
      }
      .chip {
        flex: none;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 34px;
        padding: 0 11px;
        border: none;
        border-radius: 10px;
        background: var(--gl-card);
        color: var(--gl-text);
        font: 600 12.5px var(--gl-font);
        cursor: pointer;
        white-space: nowrap;
        max-width: 240px;
      }
      .chip.room {
        gap: 6px;
      }
      .chip span {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .chip:disabled {
        cursor: default;
      }
      .chip ha-icon {
        --mdc-icon-size: 16px;
        flex: none;
      }
      .chip.alert {
        background: rgba(255, 80, 80, 0.16);
        box-shadow: inset 0 0 0 1px rgba(255, 99, 99, 0.55);
        animation: gl-alert 1.8s infinite;
      }
      .chip.alert ha-icon {
        color: var(--gl-loss);
      }
      .chip.active {
        background: color-mix(in srgb, var(--gl-primary) 22%, var(--gl-card));
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--gl-primary) 70%, transparent);
      }
      .chip.active[style*="--acc"] {
        background: color-mix(in srgb, rgb(var(--acc)) 24%, var(--gl-card));
        box-shadow: inset 0 0 0 1px rgba(var(--acc), 0.75);
      }
      .chip.active[style*="--acc"] ha-icon {
        color: rgb(var(--acc));
      }
      .chip:focus-visible {
        outline: 2px solid var(--gl-primary);
        outline-offset: 2px;
      }
    `],customElements.define("glowline-chips-card",Xe),It("glowline-chips-card","Glowline Chips","Status chips: people, locks, garage, lights, climate, media and more.");const Qe=[{type:"grid",name:"",schema:[{name:"title",label:"Title",selector:{text:{}}},{name:"icon",label:"Icon",selector:{icon:{}}},{name:"min_width",label:"Minimum card width",selector:{number:{min:80,max:600,step:10,mode:"box",unit_of_measurement:"px"}}},{name:"gap",label:"Gap",selector:{number:{min:0,max:48,step:1,mode:"box",unit_of_measurement:"px"}}}]},{name:"fit",label:"Stretch cards to fill the row",selector:{boolean:{}}}];class ti extends lt{constructor(){super(...arguments),this._config={type:"custom:glowline-grid-card",cards:[]}}setConfig(t){this._config=t,this._stack?.setConfig(this._stackConfig())}connectedCallback(){super.connectedCallback(),this._load()}_stackConfig(){return{type:"vertical-stack",cards:this._config.cards??[]}}async _load(){if(this._stack)return;await Gt();const t=await Wt();t?.createCardElement({type:"vertical-stack",cards:[]}),await customElements.whenDefined("hui-vertical-stack-card");const e=await customElements.get("hui-vertical-stack-card").getConfigElement();e.setConfig(this._stackConfig());const i=new CSSStyleSheet;i.replaceSync("ha-form { display: none; }"),e.shadowRoot?e.shadowRoot.adoptedStyleSheets=[...e.shadowRoot.adoptedStyleSheets,i]:e.updateComplete?.then(()=>e.shadowRoot&&(e.shadowRoot.adoptedStyleSheets=[...e.shadowRoot.adoptedStyleSheets,i])),e.addEventListener("config-changed",t=>{t.stopPropagation(),this._emit({...this._config,cards:t.detail.config.cards??[]})}),this._stack=e}_formChanged(t){t.stopPropagation(),this._emit({...this._config,...t.detail.value})}_emit(t){const e={...t};for(const t of Object.keys(e))""!==e[t]&&void 0!==e[t]||delete e[t];this._config=e,zt(this,"config-changed",{config:e})}render(){if(!this.hass)return q;this._stack&&(this._stack.hass=this.hass,this._stack.lovelace=this.lovelace);const t={...this._config};return delete t.cards,delete t.type,I`<ha-form
        .hass=${this.hass}
        .data=${t}
        .schema=${Qe}
        .computeLabel=${t=>t.label??t.name}
        @value-changed=${this._formChanged}
      ></ha-form>
      <div class="cards">${this._stack??q}</div>`}}ti.tag="glowline-grid-editor",ti.styles=s`
    :host {
      display: block;
    }
    .cards {
      margin-top: 16px;
    }
  `,xt([$t({attribute:!1})],ti.prototype,"hass",void 0),xt([$t({attribute:!1})],ti.prototype,"lovelace",void 0),xt([kt()],ti.prototype,"_config",void 0),xt([kt()],ti.prototype,"_stack",void 0),customElements.get(ti.tag)||customElements.define(ti.tag,ti);class ei extends Ct{constructor(){super(...arguments),this._cards=[]}static getConfigElement(){return document.createElement(ti.tag)}static getStubConfig(){return{type:"custom:glowline-grid-card",title:"Section",cards:[]}}validate(t){if(!Array.isArray(t.cards))throw new Error("Set cards to a list of cards.")}getCardSize(){return Math.max(1,2*Math.ceil((this._config?.cards.length??1)/2))}getGridOptions(){return{columns:"full"}}willUpdate(t){const e=JSON.stringify(this._config?.cards);if(this._config&&e!==this._built&&(this._built=e,this._build()),t.has("hass"))for(const t of this._cards)t.hass=this.hass}async _build(){const t=await Wt();t&&(this._cards=this._config.cards.map(e=>{const i=t.createCardElement(e);return i.hass=this.hass,i.addEventListener("ll-rebuild",t=>{t.stopPropagation(),this._built=void 0,this.requestUpdate()}),i}))}render(){if(!this._config)return q;const t=this._config;return I`${t.title?I`<div class="head">${t.icon?I`<ha-icon .icon=${t.icon}></ha-icon>`:q}<span>${t.title}</span></div>`:q}
      <div class="grid" style="--min:${t.min_width??160}px;--gap:${t.gap??12}px;--fill:${t.fit?"auto-fit":"auto-fill"}">${this._cards}</div>`}}ei.trackEntities=!1,ei.styles=[dt,s`
      .grid {
        display: grid;
        grid-template-columns: repeat(var(--fill, auto-fill), minmax(min(var(--min), 100%), 1fr));
        gap: var(--gap);
        grid-auto-flow: row dense;
      }
      .grid > * {
        min-width: 0;
      }
      .head {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 4px 2px 12px;
        font-size: 24px;
        font-weight: 600;
        letter-spacing: -0.2px;
        color: color-mix(in srgb, var(--primary-text-color) 80%, transparent);
      }
      .head ha-icon {
        color: color-mix(in srgb, var(--primary-text-color) 55%, transparent);
      }
    `],xt([kt()],ei.prototype,"_cards",void 0),customElements.define("glowline-grid-card",ei),It("glowline-grid-card","Glowline Grid","Auto-fill grid of cards with an optional section title.");class ii extends Ct{static getConfigElement(){return Yt([{name:"entity",label:"Camera",required:!0,selector:{entity:{domain:"camera"}}},{name:"badge",label:"Badge text",helper:"Shown in the corner; leave empty for CAMERA.",selector:{text:{}}}])}static getStubConfig(t){return{type:"custom:glowline-camera-card",entity:Object.keys(t.states).find(t=>t.startsWith("camera."))??"camera.example"}}validate(t){if(!t.entity?.startsWith("camera."))throw new Error("Set entity to a camera.")}getCardSize(){return 4}getGridOptions(){return{columns:"full"}}willUpdate(t){this._config&&this._config.entity!==this._built&&(this._built=this._config.entity,this._build()),t.has("hass")&&this._inner&&(this._inner.hass=this.hass)}async _build(){const t=await Wt();if(!t)return;const e=t.createCardElement({type:"picture-entity",entity:this._config.entity,camera_view:"auto",show_name:!1,show_state:!1,tap_action:{action:"more-info"}});e.hass=this.hass,this._inner=e}render(){if(!this._config)return q;const t=!1===this._config.badge?void 0:this._config.badge??"CAMERA";return I`<div class="wrap">
      ${this._inner??q}${t?I`<span class="badge" aria-hidden="true">● ${t}</span>`:q}
    </div>`}}ii.trackEntities=!1,ii.styles=[dt,s`
      .wrap {
        position: relative;
        border-radius: var(--ha-card-border-radius, 12px);
        overflow: hidden;
      }
      .badge {
        position: absolute;
        top: 14px;
        left: 14px;
        padding: 5px 10px;
        border-radius: 999px;
        font: 700 11px var(--gl-font);
        letter-spacing: 1.2px;
        color: #fff;
        background: rgba(255, 59, 92, 0.85);
        pointer-events: none;
        animation: gl-breathe 2s ease-in-out infinite;
      }
      @keyframes gl-breathe {
        0%,
        100% {
          opacity: 0.75;
        }
        50% {
          opacity: 1;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .badge {
          animation: none;
        }
      }
    `],xt([kt()],ii.prototype,"_inner",void 0),customElements.define("glowline-camera-card",ii),It("glowline-camera-card","Glowline Camera","Live camera view with a CAMERA badge.");const ni=t=>"string"==typeof t?{entity:t}:t;function ai(t={}){const e=t.count??t.lights?.map(t=>ni(t).entity);return{...t.accent?{accent:t.accent}:{},...t.icon?{icon:t.icon}:{},...e?{lights:e}:{},...t.temperature?{temperature_entity:t.temperature}:{},...t.humidity?{humidity_entity:t.humidity}:{},...t.presence?{occupancy:t.presence}:{},...t.alerts?{alerts:t.alerts}:{}}}const si=["hero","rooms","game_day","climate","security","media","around"],ri={hero:"Greeting and status",rooms:"Rooms and favorites",game_day:"Game day",climate:"Climate",security:"Security",media:"Now playing",around:"Around the house"},oi={grid_options:{columns:"full"}},li=(t,e)=>({type:"heading",heading:t,icon:e,heading_style:"title"}),ci=(t,e,i=24)=>({type:"custom:glowline-graph-card",name:t,hours_to_show:i,entities:e,...oi});function di(t,e){const i=t.entities?.[e],n=i?.area_id??(i?.device_id?t.devices?.[i.device_id]?.area_id:void 0);return n?t.areas?.[n]?.name:void 0}function pi(t,e){const i=e=>{const i=t.states[e]?.attributes??{};return i.event_id?`event|${i.event_id}`:i.opponent_abbr&&i.date?`${i.league}|${[i.team_abbr,i.opponent_abbr].sort().join("-")}|${i.date}`:`id|${e}`},n=e=>!!t.states[`input_text.${e.split(".")[1]}_last_3`],a=new Map;for(const t of e){const e=i(t),s=a.get(e);(!s||!n(s)&&n(t))&&a.set(e,t)}const s=new Set(a.values());return e.filter(t=>s.has(t))}function hi(t,e){const i=new Set(e.map(ni).map(e=>t.states[e.entity]?.attributes.unit_of_measurement));return i.size>1?"Network & server · 6 h":"Network · 6 h"}const mi=t=>({type:"custom:glowline-media-card",entity:t,...oi});function ui(t,e){const i=t.entities?.[e],n=i?.device_id?t.devices?.[i.device_id]:void 0;return n?.model?{name:[n.manufacturer,n.model].filter(Boolean).join(" ")}:{}}const gi=["#38bdf8","#a78bfa","#4ade80","#f472b6"],fi=["heat","cool","heat_cool","auto","dry","fan_only","off"],bi=(t,e)=>{const i=t.states[e]?.attributes??{};return!!(4&(Number(i.supported_features)||0))&&!["garage","gate","door"].includes(String(i.device_class))};function yi(t,e,i,n){if("undefined"==typeof customElements||!customElements.get("universal-remote-card"))return[];const a=e=>t.entities?.[e]?.device_id,s="string"==typeof e.remote?{entity:e.remote}:e.remote,r=s?.entity??i.find(t=>a(t)&&n.some(e=>a(e)===a(t)));if(!r||!t.states[r])return[];const o=s?.media_player??n.find(t=>a(t)===a(r))??n[0];return[{type:"custom:universal-remote-card",platform:"Android TV",remote_id:r,...o?{media_player_id:o}:{},rows:[["back","home","tv"],["touchpad"],["volume_down","volume_mute","volume_up"]],...oi}]}const vi=(t,e)=>"lock"===Nt(e)||"cover"===Nt(e)&&["garage","gate","door"].includes(String(t.states[e]?.attributes.device_class));function xi(t,e){const i=Nt(e),n=["switch","input_boolean"].includes(i),a="lock"===i?[{type:"lock-commands"}]:"cover"===i?[{type:"cover-open-close"},...bi(t,e)?[{type:"cover-position"}]:[]]:"vacuum"===i?[{type:"vacuum-commands",commands:["start_pause","stop","return_home","locate"]}]:"fan"===i&&void 0!==t.states[e]?.attributes.percentage?[{type:"fan-speed"}]:"climate"===i?[{type:"target-temperature"}]:[];return{type:"tile",entity:e,...a.length?{features:a,features_position:"bottom",vertical:!1}:{},grid_options:{columns:n?6:"full"},...vi(t,e)?{card_mod:{style:"{% if states(config.entity) in ['unlocked','unlocking','open','opening','jammed','on'] %}\nha-card { box-shadow: 0 0 0 1px rgba(255,99,99,.45), 0 10px 34px -10px rgba(255,99,99,.6); }\nha-tile-icon { border-radius: 50%; animation: gl-pulse 1.8s infinite; }\n@keyframes gl-pulse { 0% { box-shadow: 0 0 0 0 rgba(255,99,99,.55) } 70% { box-shadow: 0 0 0 12px rgba(255,99,99,0) } 100% { box-shadow: 0 0 0 0 rgba(255,99,99,0) } }\n@media (prefers-reduced-motion: reduce) { ha-tile-icon { animation: none; } }\n{% endif %}"}}:{}}}function _i(t,e){const i=e.hidden_areas??[];if(e.areas?.length)return e.areas.filter(e=>t.areas?.[e]&&!i.includes(e));const n=e=>{const i=t.areas[e].floor_id;return i?t.floors?.[i]?.level??0:999};return Object.keys(t.areas??{}).filter(n=>!i.includes(n)&&(i=>Rt(t,i,e.hidden_entities).some(e=>["light","switch","media_player","climate","fan","cover","lock","camera","vacuum"].includes(Nt(e))||"sensor"===Nt(e)&&["temperature","humidity"].includes(Ut(t.states[e])??"")))(n)).sort((e,i)=>n(e)-n(i)||t.areas[e].name.localeCompare(t.areas[i].name))}function wi(t,e,i,n){const a=i.map(t=>t.entity).filter(t=>"scene"===Nt(t));return i.map(({entity:i,name:s,icon:r})=>{const o=s??ce(t,i,n),l=r??t.states[i].attributes.icon??function(t){return ue.find(([e])=>e.test(t))?.[1]}(o),c=n??we(t,i),d=c?e.rooms?.[c]:void 0,p=d?.count??d?.lights?.map(t=>ni(t).entity);return{type:"custom:glowline-scene-card",entity:i,name:o,...l?{icon:l}:{},group:a,...c?{accent:d?.accent??$e(t,c)}:{},...p?.length?{lights:p.filter(t=>"light"===Nt(t))}:{}}})}function $i(t,e,i){const n=he(t),a=e.filter(e=>!n.has(e)&&"unavailable"!==t.states[e]?.state),s=a.filter(t=>"climate"===Nt(t)),r=me(t,a,t=>["climate","fan"].includes(Nt(t))),o=a.filter(t=>"fan"===Nt(t)||"switch"===Nt(t)&&/heater|fan/i.test(t)&&!r.has(t)),l=[],c=re(t,s),d=e=>t.states[e]?.attributes.hvac_modes??[],p=c&&(d(c).some(t=>["cool","heat_cool","auto"].includes(t))||null!=(h=c,t.states[h]?.attributes.temperature??t.states[h]?.attributes.target_temp_low));var h;if(c&&p)l.push(function(t,e){const i=t.states[e]?.attributes.hvac_modes??[],n=fi.filter(t=>i.includes(t));return{type:"thermostat",entity:e,...n.length>1?{features:[{type:"climate-hvac-modes",hvac_modes:n}]}:{},...oi}}(t,c));else if(c){const e=["off","fan_only","heat","dry"].filter(t=>d(c).includes(t));l.push({...xi(t,c),features:e.length>1?[{type:"climate-hvac-modes",hvac_modes:e}]:[],features_position:"bottom"})}for(const e of s)e!==c&&l.push(xi(t,e));for(const e of o)l.push(xi(t,e));return i&&l.push(i),l}function ki(t,e){const i=e.hidden_entities??[],n=Lt(t,i).filter(e=>"unavailable"!==t.states[e].state),a=_i(t,e),s=[],r={type:"custom:glowline-chips-card",hidden_entities:i.length?i:void 0,...oi};(e.latency_entities?.length||e.media_players?.length)&&(r.chips=[...["people","lock","garage","lights","climate","media","vacuum","printer"].map(t=>"media"===t&&e.media_players?.length?{type:t,entities:e.media_players}:"lock"===t&&e.locks?.length?{type:t,entities:e.locks,...1===e.locks.length&&e.names?.[e.locks[0]]?{label:e.names[e.locks[0]]}:{}}:{type:t}),...(e.latency_entities??[]).slice(0,1).map(ni).map(({entity:t})=>({type:"latency",entity:t}))]),s.push({id:"hero",type:"grid",column_span:4,cards:[{type:"custom:glowline-hero-card",weather_entity:e.weather_entity,media_players:e.media_players,hidden_entities:i.length?i:void 0,...oi},r]});const o=[];a.length&&(o.push(li("Rooms","mdi:floor-plan")),o.push({type:"custom:glowline-grid-card",min_width:160,cards:a.map(t=>({type:"custom:glowline-room-card",area:t,navigation_path:t,...ai(e.rooms?.[t]),hidden_entities:i.length?i:void 0})),...oi}));const l=(e.favorites??[]).map(ni).filter(e=>t.states[e.entity]);l.length&&o.push(li("Favorites","mdi:star-outline"),...function(t,e,i){const n=i.filter(t=>["scene","script"].includes(Nt(t.entity))),a=i.filter(t=>"light"===Nt(t.entity)),s=i.filter(t=>!n.includes(t)&&!a.includes(t)),r=[];n.length&&r.push({type:"custom:glowline-grid-card",min_width:150,cards:wi(t,e,n),...oi}),a.length&&r.push({type:"custom:glowline-grid-card",min_width:160,cards:a.map(({entity:e,name:i,icon:n})=>({type:"custom:glowline-light-card",entity:e,name:i??ce(t,e),...n?{icon:n}:{}})),...oi});for(const e of s)r.push({...xi(t,e.entity),...e.name?{name:e.name}:{},...e.icon?{icon:e.icon}:{}});return r}(t,e,l)),o.length&&s.push({id:"rooms",type:"grid",column_span:2,cards:o});const c=!1===e.game_day?[]:function(t,e){if(e.teams)return e.teams;const i=e.hidden_entities??[];return Lt(t,i).filter(e=>{if("sensor"!==Nt(e))return!1;const i=t.entities?.[e],n=t.states[e].attributes;return"teamtracker"===i?.platform||void 0!==n.team_abbr&&void 0!==n.league&&void 0!==n.sport})}(t,e);c.length&&s.push({id:"game_day",type:"grid",column_span:4,cards:[li("Game day","mdi:trophy-outline"),{type:"custom:glowline-grid-card",min_width:250,fit:!0,cards:pi(t,c).map(t=>({type:"custom:glowline-game-card",entity:t,...e.logo_url?{logo_url:e.logo_url}:{}})),...oi}]});const d=fe(t,n),p=e.temperatures?e.temperatures.map(ni).filter(e=>t.states[e.entity]).map(({entity:e,name:i})=>({entity:e,name:i??di(t,e)})):a.map(e=>d.find(i=>jt(t,i)===e)).filter(t=>!!t).slice(0,5).map(e=>({entity:e,name:di(t,e)}));p.length&&e.weather_entity&&t.states[e.weather_entity]&&p.push({entity:e.weather_entity,attribute:"temperature",name:"Outside"});const h=$i(t,n,p.length?ci("Temperatures · 24 h",p):void 0);h.length&&s.push({id:"climate",type:"grid",column_span:1,cards:[li("Climate","mdi:thermostat"),...h]});const m=ae(t,i),u=me(t,n,t=>"vacuum"===Nt(t)),g=e.cameras?.filter(e=>t.states[e])??n.filter(t=>"camera"===Nt(t)&&!u.has(t)),f=se(t,i).filter(t=>n.includes(t)),b=[...g.slice(0,2).map(t=>({type:"custom:glowline-camera-card",entity:t,...oi})),...[...f,...[...m].sort((e,i)=>ve(ce(t,e),ce(t,i)))].map(e=>({...xi(t,e),name:ce(t,e),grid_options:{columns:6}}))];b.length&&s.push({id:"security",type:"grid",column_span:1,cards:[li("Security","mdi:shield-home-outline"),...b]});const y=e.media_players?.filter(e=>t.states[e])??le(t,n,"home").slice(0,3);y.length&&s.push({id:"media",type:"grid",column_span:1,cards:[li("Now playing","mdi:play-circle-outline"),...y.map(t=>mi(t))]});const v=n.filter(t=>"vacuum"===Nt(t)).sort((e,i)=>ve(ce(t,e),ce(t,i))),x=n.filter(t=>t.endsWith("_print_progress")),_=[...v.map(e=>({...xi(t,e),name:ce(t,e)})),...x.map(e=>({type:"custom:glowline-printer-card",progress_entity:e,...ui(t,e),...oi})),...e.latency_entities?.length?[{...ci(hi(t,e.latency_entities),e.latency_entities.slice(0,4).map((t,e)=>({...ni(t),y_axis:"primary",color:gi[e]})),6),from_zero:!0}]:[]];_.length&&s.push({id:"around",type:"grid",column_span:1,cards:[li("Around the house","mdi:home-variant-outline"),..._]});const w=e.names??{},$=t=>t.map(t=>({...t,...t.entity&&w[t.entity]?{name:w[t.entity]}:{},...t.cards?{cards:$(t.cards)}:{}}));for(const t of s)t.cards=$(t.cards);return{title:"Home",path:"home",icon:"mdi:home",type:"sections",max_columns:4,dense_section_placement:!0,top_margin:!1,sections:zi(Ei(s,e),e.active_color)}}const Si=["door","garage_door","window","opening","moisture","motion","occupancy","presence"];function Ai(t,e,i){const n=e.hidden_entities??[],a=he(t),s=Rt(t,i,n).filter(e=>!["unavailable","unknown"].includes(t.states[e].state)&&(!a.has(e)||e.endsWith("_print_progress"))),r=e=>ce(t,e,i),o=t=>s.filter(e=>Nt(e)===t),l=[],c=e.rooms?.[i]??{},d=(c.scenes?.map(ni)??o("scene").map(t=>({entity:t}))).filter(e=>t.states[e.entity]);l.push({type:"grid",column_span:3,cards:[{type:"custom:glowline-chips-card",chips:[{type:"area",name:"Home",icon:"mdi:home-variant",path:"home"},..._i(t,e).map(t=>({type:"area",area:t,path:t,...e.rooms?.[t]?.accent?{accent:e.rooms[t].accent}:{},...e.rooms?.[t]?.icon?{icon:e.rooms[t].icon}:{}}))],...oi},{type:"custom:glowline-room-card",area:i,variant:"banner",...ai(c),hidden_entities:n.length?n:void 0,...oi},...d.length?[{type:"custom:glowline-grid-card",min_width:140,cards:wi(t,e,d,i),...oi}]:[]]});const p=Rt(t,i,n).filter(t=>"light"===Nt(t)&&!a.has(t)),h=c.lights?.map(ni).filter(e=>t.states[e.entity])??ye(t,p).map(ni);h.length&&l.push({type:"grid",column_span:2,cards:[li("Lights","mdi:lightbulb-group-outline"),{type:"custom:glowline-grid-card",min_width:160,cards:h.map(({entity:t,name:e,icon:i})=>({type:"custom:glowline-light-card",entity:t,name:e??r(t),...i?{icon:i}:{}})),...oi}]});const m=c.temperature??fe(t,s)[0],u=c.humidity??((t,e,i)=>e.filter(e=>"sensor"===Nt(e)&&Ut(t.states[e])===i&&void 0!==Ht(t.states[e])))(t,s,"humidity")[0],g=[...m?[{entity:m,name:"Temperature",color:"#ff7a59"}]:[],...u?[{entity:u,name:"Humidity",color:"#38bdf8",...m?{y_axis:"secondary"}:{}}]:[]],f=c.graph??(!!m&&!!u),b=$i(t,s,f&&g.length?ci("Climate · 24 h",g):void 0),y=c.media?.filter(e=>t.states[e])??le(t,o("media_player"),"room").slice(0,4),v=[...y.map(t=>mi(t)),...yi(t,c,o("remote"),y)],x=me(t,s,t=>"vacuum"===Nt(t)),_=me(t,s.filter(t=>t.endsWith("_print_progress")),()=>!0),w=c.cameras?.filter(e=>t.states[e])??o("camera").filter(t=>!x.has(t)&&!a.has(t)&&!_.has(t)),$=c.access?.map(ni).filter(e=>t.states[e.entity])??[...o("lock"),...o("cover")].map(ni),k=o("vacuum"),S=s.filter(t=>t.endsWith("_print_progress")),A=me(t,s,t=>["climate","fan","media_player","vacuum","light","camera","lock","cover"].includes(Nt(t))),E=new Set(h.map(t=>t.entity)),C=s.filter(t=>!E.has(t)&&!A.has(t)).filter(e=>{const i=Nt(e),n=Ut(t.states[e])??"";return!!["switch","input_boolean","humidifier"].includes(i)||("binary_sensor"===i?Si.includes(n):"sensor"===i&&"battery"===n&&(Ht(t.states[e])??100)<20)}).sort((t,e)=>ve(r(t),r(e))).map(ni),z=c.devices?.map(ni).filter(e=>t.states[e.entity])??C,M=z.map(({entity:e,name:i,icon:n})=>{const a=i??r(e),s=n??("switch"===Nt(e)&&/\bzone\b/i.test(a)?"mdi:sprinkler-variant":void 0);return{...xi(t,e),name:a,...s?{icon:s}:{},grid_options:{columns:6}}}),O=(t,e,i)=>i.length?[li(t,e),...i]:[],N=[...O("Media","mdi:speaker",v),...O("Camera","mdi:cctv",w.map(t=>({type:"custom:glowline-camera-card",entity:t,...oi}))),...O("Cleaning","mdi:robot-vacuum",k.map(e=>({...xi(t,e),name:ce(t,e)}))),...O("3D printer","mdi:printer-3d",S.flatMap(e=>function(t,e){const i=t.entities?.[e]?.device_id,n=i?Object.keys(t.states).filter(e=>t.entities?.[e]?.device_id===i&&"unavailable"!==t.states[e].state):[];return[{type:"custom:glowline-printer-card",progress_entity:e,...ui(t,e),...oi},...n.filter(t=>"camera"===Nt(t)).map(t=>({type:"custom:glowline-camera-card",entity:t,...oi})),...n.filter(t=>"light"===Nt(t)).map(e=>({type:"tile",entity:e,name:ce(t,e),grid_options:{columns:"full"}}))]}(t,e))),...O("Devices","mdi:devices",M)],P=[...o("climate").length?[li("Climate","mdi:thermostat")]:[],...b,...O("Access","mdi:shield-home-outline",$.map(({entity:e,name:i,icon:n})=>({...xi(t,e),name:i??r(e),...n?{icon:n}:{},...oi})))];return P.length&&l.push({type:"grid",column_span:1,cards:P}),N.length&&l.push({type:"grid",column_span:h.length||P.length?1:3,cards:N}),{...Mi(t,e,i),type:"sections",max_columns:3,dense_section_placement:!0,top_margin:!1,sections:zi(l,e.active_color)}}function Ei(t,e){const i=new Set(e.hidden_sections??[]),n=(e.section_order??[]).filter(t=>si.includes(t)),a=t=>{const e=t.id?n.indexOf(t.id):-1;return e>=0?e:n.length+(t.id?si.indexOf(t.id):si.length)};return t.filter(t=>!t.id||!i.has(t.id)).map((t,e)=>({s:t,r:a(t),i:e})).sort((t,e)=>t.r-e.r||t.i-e.i).map(({s:t})=>{const{id:e,...i}=t;return i})}const Ci=["custom:glowline-light-card","custom:glowline-room-card","custom:glowline-hero-card","custom:glowline-chips-card"];function zi(t,e){if(void 0===e||""===e||Array.isArray(e)&&!e.length)return t;const i=t=>t.map(t=>({...t,...Ci.includes(t.type)&&void 0===t.active_color?{active_color:e}:{},...Array.isArray(t.cards)?{cards:i(t.cards)}:{}}));return t.map(t=>({...t,cards:i(t.cards)}))}function Mi(t,e,i){const n=t.areas[i];return{title:n.name,path:i,icon:e.rooms?.[i]?.icon??n.icon??void 0,subview:!0}}const Oi=si.map(t=>({value:t,label:ri[t]}));class Ni extends HTMLElement{static async generate(t,e){return customElements.get("card-mod")||console.warn("Glowline: card-mod is not installed, so open locks and garage doors won't glow. Install card-mod from the Marketplace (HACS)."),function(t,e){const i={...e,type:"custom:glowline"};return{views:[{title:"Home",path:"home",icon:"mdi:home",strategy:{...i,view:"home"}},..._i(t,e).map(n=>({...Mi(t,e,n),strategy:{...i,view:n}}))]}}(e,t)}static getCreateSuggestions(){return{title:"Glowline",icon:"mdi:home-lightbulb-outline"}}static async getConfigElement(){return Yt([{name:"areas",label:"Areas, in order (default: all areas)",selector:{area:{multiple:!0}}},{name:"hidden_areas",label:"Hide these areas",selector:{area:{multiple:!0}}},{name:"favorites",label:"Favorites (scenes, lights, anything)",selector:{entity:{multiple:!0}}},{name:"teams",label:"Teams (TeamTracker sensors; default: all)",selector:{entity:{multiple:!0,domain:"sensor",integration:"teamtracker"}}},{name:"game_day",label:"Show the game day section",selector:{boolean:{}}},{name:"section_order",label:"Home sections to show first, in order",helper:"Drag to reorder. Sections you leave out follow in the default order.",selector:{select:{multiple:!0,reorder:!0,mode:"list",options:Oi}}},{name:"hidden_sections",label:"Hide these Home sections",selector:{select:{multiple:!0,mode:"list",options:Oi}}},Vt,{name:"weather_entity",label:"Weather",selector:{entity:{domain:"weather"}}},{name:"latency_entities",label:"Network latency sensors",selector:{entity:{multiple:!0,domain:"sensor"}}},{name:"hidden_entities",label:"Hide these entities",selector:{entity:{multiple:!0}}}])}}class Pi extends HTMLElement{static async generate(t,e){return function(t,e){const{view:i,...n}=e;return"home"!==i&&t.areas?.[i]?Ai(t,n,i):ki(t,n)}(e,t)}}customElements.get("ll-strategy-dashboard-glowline")||customElements.define("ll-strategy-dashboard-glowline",Ni),customElements.get("ll-strategy-view-glowline")||customElements.define("ll-strategy-view-glowline",Pi);const Ti=window;Ti.customStrategies=Ti.customStrategies??[],Ti.customStrategies.some(t=>"glowline"===t.type&&"dashboard"===t.strategyType)||Ti.customStrategies.push({type:"glowline",strategyType:"dashboard",name:"Glowline",description:"A glowing home view with one sub-view per area.",documentationURL:"https://github.com/NathanBland/glowline-dashboard"}),console.log("%c GLOWLINE %c 0.1.0-beta.5 ","color:#10131f;background:#7dffbc;font-weight:700;border-radius:4px 0 0 4px","color:#7dffbc;background:#10131f;border-radius:0 4px 4px 0");

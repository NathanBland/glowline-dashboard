/*! Glowline 0.1.0 | MIT | https://github.com/NathanBland/glowline-dashboard
 * Includes Lit, Copyright (c) 2017 Google LLC, BSD-3-Clause. See NOTICE.md. */
const e=globalThis,t=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),n=new WeakMap;let a=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const i=this.t;if(t&&void 0===e){const t=void 0!==i&&1===i.length;t&&(e=n.get(i)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&n.set(i,e))}return e}toString(){return this.cssText}};const r=(e,...t)=>{const n=1===e.length?e[0]:t.reduce((t,i,n)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[n+1],e[0]);return new a(n,e,i)},s=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new a("string"==typeof e?e:e+"",void 0,i))(t)})(e):e,{is:o,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:p,getPrototypeOf:h}=Object,u=globalThis,m=u.trustedTypes,g=m?m.emptyScript:"",f=u.reactiveElementPolyfillSupport,b=(e,t)=>e,y={toAttribute(e,t){switch(t){case Boolean:e=e?g:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},v=(e,t)=>!o(e,t),x={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:v};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let _=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=x){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),n=this.getPropertyDescriptor(e,i,t);void 0!==n&&l(this.prototype,e,n)}}static getPropertyDescriptor(e,t,i){const{get:n,set:a}=c(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:n,set(t){const r=n?.call(this);a?.call(this,t),this.requestUpdate(e,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??x}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const e=h(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const e=this.properties,t=[...d(e),...p(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(s(e))}else void 0!==e&&t.push(s(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,n)=>{if(t)i.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const t of n){const n=document.createElement("style"),a=e.litNonce;void 0!==a&&n.setAttribute("nonce",a),n.textContent=t.cssText,i.appendChild(n)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,i);if(void 0!==n&&!0===i.reflect){const a=(void 0!==i.converter?.toAttribute?i.converter:y).toAttribute(t,i.type);this._$Em=e,null==a?this.removeAttribute(n):this.setAttribute(n,a),this._$Em=null}}_$AK(e,t){const i=this.constructor,n=i._$Eh.get(e);if(void 0!==n&&this._$Em!==n){const e=i.getPropertyOptions(n),a="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:y;this._$Em=n;const r=a.fromAttribute(t,e.type);this[n]=r??this._$Ej?.get(n)??r,this._$Em=null}}requestUpdate(e,t,i,n=!1,a){if(void 0!==e){const r=this.constructor;if(!1===n&&(a=this[e]),i??=r.getPropertyOptions(e),!((i.hasChanged??v)(a,t)||i.useDefault&&i.reflect&&a===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:n,wrapped:a},r){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??t??this[e]),!0!==a||void 0!==r)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===n&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,n=this[t];!0!==e||this._$AL.has(t)||void 0===n||this.C(t,void 0,i,n)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};_.elementStyles=[],_.shadowRootOptions={mode:"open"},_[b("elementProperties")]=new Map,_[b("finalized")]=new Map,f?.({ReactiveElement:_}),(u.reactiveElementVersions??=[]).push("2.1.2");const w=globalThis,$=e=>e,k=w.trustedTypes,A=k?k.createPolicy("lit-html",{createHTML:e=>e}):void 0,S="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+E,z=`<${C}>`,O=document,P=()=>O.createComment(""),M=e=>null===e||"object"!=typeof e&&"function"!=typeof e,N=Array.isArray,T="[ \t\n\f\r]",j=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,U=/-->/g,H=/>/g,L=RegExp(`>|${T}(?:([^\\s"'>=/]+)(${T}*=${T}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),R=/'/g,D=/"/g,G=/^(?:script|style|textarea|title)$/i,W=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),I=W(1),B=W(2),F=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),V=new WeakMap,Y=O.createTreeWalker(O,129);function J(e,t){if(!N(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(t):t}const Z=(e,t)=>{const i=e.length-1,n=[];let a,r=2===t?"<svg>":3===t?"<math>":"",s=j;for(let t=0;t<i;t++){const i=e[t];let o,l,c=-1,d=0;for(;d<i.length&&(s.lastIndex=d,l=s.exec(i),null!==l);)d=s.lastIndex,s===j?"!--"===l[1]?s=U:void 0!==l[1]?s=H:void 0!==l[2]?(G.test(l[2])&&(a=RegExp("</"+l[2],"g")),s=L):void 0!==l[3]&&(s=L):s===L?">"===l[0]?(s=a??j,c=-1):void 0===l[1]?c=-2:(c=s.lastIndex-l[2].length,o=l[1],s=void 0===l[3]?L:'"'===l[3]?D:R):s===D||s===R?s=L:s===U||s===H?s=j:(s=L,a=void 0);const p=s===L&&e[t+1].startsWith("/>")?" ":"";r+=s===j?i+z:c>=0?(n.push(o),i.slice(0,c)+S+i.slice(c)+E+p):i+E+(-2===c?t:p)}return[J(e,r+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),n]};class K{constructor({strings:e,_$litType$:t},i){let n;this.parts=[];let a=0,r=0;const s=e.length-1,o=this.parts,[l,c]=Z(e,t);if(this.el=K.createElement(l,i),Y.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(n=Y.nextNode())&&o.length<s;){if(1===n.nodeType){if(n.hasAttributes())for(const e of n.getAttributeNames())if(e.endsWith(S)){const t=c[r++],i=n.getAttribute(e).split(E),s=/([.?@])?(.*)/.exec(t);o.push({type:1,index:a,name:s[2],strings:i,ctor:"."===s[1]?ie:"?"===s[1]?ne:"@"===s[1]?ae:te}),n.removeAttribute(e)}else e.startsWith(E)&&(o.push({type:6,index:a}),n.removeAttribute(e));if(G.test(n.tagName)){const e=n.textContent.split(E),t=e.length-1;if(t>0){n.textContent=k?k.emptyScript:"";for(let i=0;i<t;i++)n.append(e[i],P()),Y.nextNode(),o.push({type:2,index:++a});n.append(e[t],P())}}}else if(8===n.nodeType)if(n.data===C)o.push({type:2,index:a});else{let e=-1;for(;-1!==(e=n.data.indexOf(E,e+1));)o.push({type:7,index:a}),e+=E.length-1}a++}}static createElement(e,t){const i=O.createElement("template");return i.innerHTML=e,i}}function Q(e,t,i=e,n){if(t===F)return t;let a=void 0!==n?i._$Co?.[n]:i._$Cl;const r=M(t)?void 0:t._$litDirective$;return a?.constructor!==r&&(a?._$AO?.(!1),void 0===r?a=void 0:(a=new r(e),a._$AT(e,i,n)),void 0!==n?(i._$Co??=[])[n]=a:i._$Cl=a),void 0!==a&&(t=Q(e,a._$AS(e,t.values),a,n)),t}class X{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,n=(e?.creationScope??O).importNode(t,!0);Y.currentNode=n;let a=Y.nextNode(),r=0,s=0,o=i[0];for(;void 0!==o;){if(r===o.index){let t;2===o.type?t=new ee(a,a.nextSibling,this,e):1===o.type?t=new o.ctor(a,o.name,o.strings,this,e):6===o.type&&(t=new re(a,this,e)),this._$AV.push(t),o=i[++s]}r!==o?.index&&(a=Y.nextNode(),r++)}return Y.currentNode=O,n}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class ee{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,n){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Q(this,e,t),M(e)?e===q||null==e||""===e?(this._$AH!==q&&this._$AR(),this._$AH=q):e!==this._$AH&&e!==F&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>N(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==q&&M(this._$AH)?this._$AA.nextSibling.data=e:this.T(O.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,n="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=K.createElement(J(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(t);else{const e=new X(n,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=V.get(e.strings);return void 0===t&&V.set(e.strings,t=new K(e)),t}k(e){N(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,n=0;for(const a of e)n===t.length?t.push(i=new ee(this.O(P()),this.O(P()),this,this.options)):i=t[n],i._$AI(a),n++;n<t.length&&(this._$AR(i&&i._$AB.nextSibling,n),t.length=n)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=$(e).nextSibling;$(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class te{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,n,a){this.type=1,this._$AH=q,this._$AN=void 0,this.element=e,this.name=t,this._$AM=n,this.options=a,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=q}_$AI(e,t=this,i,n){const a=this.strings;let r=!1;if(void 0===a)e=Q(this,e,t,0),r=!M(e)||e!==this._$AH&&e!==F,r&&(this._$AH=e);else{const n=e;let s,o;for(e=a[0],s=0;s<a.length-1;s++)o=Q(this,n[i+s],t,s),o===F&&(o=this._$AH[s]),r||=!M(o)||o!==this._$AH[s],o===q?e=q:e!==q&&(e+=(o??"")+a[s+1]),this._$AH[s]=o}r&&!n&&this.j(e)}j(e){e===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ie extends te{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===q?void 0:e}}class ne extends te{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==q)}}class ae extends te{constructor(e,t,i,n,a){super(e,t,i,n,a),this.type=5}_$AI(e,t=this){if((e=Q(this,e,t,0)??q)===F)return;const i=this._$AH,n=e===q&&i!==q||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,a=e!==q&&(i===q||n);n&&this.element.removeEventListener(this.name,this,i),a&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class re{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){Q(this,e)}}const se=w.litHtmlPolyfillSupport;se?.(K,ee),(w.litHtmlVersions??=[]).push("3.3.3");const oe=globalThis;class le extends _{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const n=i?.renderBefore??t;let a=n._$litPart$;if(void 0===a){const e=i?.renderBefore??null;n._$litPart$=a=new ee(t.insertBefore(P(),e),e,void 0,i??{})}return a._$AI(e),a})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return F}}le._$litElement$=!0,le.finalized=!0,oe.litElementHydrateSupport?.({LitElement:le});const ce=oe.litElementPolyfillSupport;ce?.({LitElement:le}),(oe.litElementVersions??=[]).push("4.2.2");const de=r`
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
`,pe=[255,184,108];function he(e){const t=e?.attributes.rgb_color;return t&&3===t.length?Math.min(...t)>225?pe:t:pe}function ue(e){if(!e.length)return pe;const t=e.reduce((e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],[0,0,0]);return t.map(t=>Math.round(t/e.length))}const me=e=>String(Math.round(10*e)/10),ge=(e,t=1)=>`rgba(${e[0]},${e[1]},${e[2]},${(e=>String(Math.round(1e3*e)/1e3))(t)})`,fe=e=>Math.max(0,Math.min(1,(e??255)/255));function be(e,t,i,n){var a,r=arguments.length,s=r<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,i,n);else for(var o=e.length-1;o>=0;o--)(a=e[o])&&(s=(r<3?a(s):r>3?a(t,i,s):a(t,i))||s);return r>3&&s&&Object.defineProperty(t,i,s),s}"function"==typeof SuppressedError&&SuppressedError;const ye={attribute:!0,type:String,converter:y,reflect:!1,hasChanged:v},ve=(e=ye,t,i)=>{const{kind:n,metadata:a}=i;let r=globalThis.litPropertyMetadata.get(a);if(void 0===r&&globalThis.litPropertyMetadata.set(a,r=new Map),"setter"===n&&((e=Object.create(e)).wrapped=!0),r.set(i.name,e),"accessor"===n){const{name:n}=i;return{set(i){const a=t.get.call(this);t.set.call(this,i),this.requestUpdate(n,a,e,!0,i)},init(t){return void 0!==t&&this.C(n,void 0,e,t),t}}}if("setter"===n){const{name:n}=i;return function(i){const a=this[n];t.call(this,i),this.requestUpdate(n,a,e,!0,i)}}throw Error("Unsupported decorator location: "+n)};function xe(e){return(t,i)=>"object"==typeof i?ve(e,t,i):((e,t,i)=>{const n=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),n?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}function _e(e){return xe({...e,state:!0,attribute:!1})}class we extends le{setConfig(e){if(!e)throw new Error("Invalid configuration");this.validate(e),this._config=e}validate(e){}getCardSize(){return 2}gesture(e,t){let i,n=!1;const a=()=>{void 0!==i&&window.clearTimeout(i),i=void 0};return{down:e=>{0===e.button&&(n=!1,t&&(i=window.setTimeout(()=>{n=!0,t()},500)))},up:()=>{a(),n||e(),n=!1},cancel:()=>{a(),n=!1},key:t=>{"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),e())}}}haptic(e="light"){this.dispatchEvent(new CustomEvent("haptic",{detail:e,bubbles:!0,composed:!0}))}}function $e(e,t,i={}){e.dispatchEvent(new CustomEvent(t,{detail:i,bubbles:!0,composed:!0}))}function ke(e){history.pushState(null,"",e),$e(window,"location-changed",{replace:!1})}function Ae(e,t){$e(e,"hass-more-info",{entityId:t})}we.styles=[de],be([xe({attribute:!1})],we.prototype,"hass",void 0),be([_e()],we.prototype,"_config",void 0);const Se=e=>e.split(".",1)[0],Ee=e=>e.split(".",2)[1]??"";function Ce(e,t){return e.states[t]?.attributes.friendly_name??Ee(t).replace(/_/g," ")}function ze(e,t){const i=e.entities?.[t];if(i)return i.area_id?i.area_id:i.device_id?e.devices?.[i.device_id]?.area_id??void 0:void 0}function Oe(e,t=[]){return Object.keys(e.states).filter(i=>{if(t.includes(i))return!1;const n=e.entities?.[i];return!n||!n.hidden&&!n.entity_category})}function Pe(e,t,i=[]){return Oe(e,i).filter(i=>ze(e,i)===t)}const Me=e=>e?.attributes.device_class;function Ne(e){if(!e)return;const t=parseFloat(e.state);return Number.isFinite(t)?t:void 0}function Te(e,t){const i=e.locale?.time_format,n="12"===i||"24"!==i&&void 0;return t.toLocaleTimeString(e.locale?.language||void 0,{hour:"numeric",minute:"2-digit",hour12:n})}async function je(){const e=window;return e.loadCardHelpers?e.loadCardHelpers():void 0}function Ue(e,t,i){const n=window;n.customCards=n.customCards||[],n.customCards.some(t=>t.type===e)||n.customCards.push({type:e,name:t,description:i,preview:!0,documentationURL:"https://github.com/NathanBland/glowline-dashboard"})}class He extends le{constructor(){super(...arguments),this.schema=[],this._config={},this._ready=!1}setConfig(e){this._config=e}connectedCallback(){super.connectedCallback(),async function(){if(customElements.get("ha-form"))return;const e=await je(),t=e?.createCardElement({type:"entities",entities:[]});await(t?.constructor?.getConfigElement?.())}().then(()=>this._ready=!0)}render(){return this.hass&&this._ready?I`<ha-form
      .hass=${this.hass}
      .data=${this._config}
      .schema=${this.schema}
      .computeLabel=${e=>e.label??e.name}
      .computeHelper=${e=>e.helper}
      @value-changed=${this._changed}
    ></ha-form>`:q}_changed(e){e.stopPropagation();const t={...e.detail.value};for(const e of Object.keys(t))""!==t[e]&&void 0!==t[e]||delete t[e];this._config=t,$e(this,"config-changed",{config:t})}}function Le(e){const t=document.createElement("glowline-form-editor");return t.schema=e,t}He.styles=r`
    :host {
      display: block;
    }
  `,be([xe({attribute:!1})],He.prototype,"hass",void 0),be([xe({attribute:!1})],He.prototype,"schema",void 0),be([_e()],He.prototype,"_config",void 0),be([_e()],He.prototype,"_ready",void 0),customElements.get("glowline-form-editor")||customElements.define("glowline-form-editor",He);const Re=["occupancy","motion","presence"],De=["door","garage_door","window","opening","moisture","smoke","gas","carbon_monoxide"];function Ge(e,t,i={}){const n=function(e,t,i={}){const n=t?Pe(e,t,i.hidden_entities):[],a=e=>n.filter(t=>Se(t)===e),r=a("climate")[0],s=et(e);return{lights:i.lights??rt(e,a("light").filter(t=>!["unavailable","unknown"].includes(e.states[t]?.state)&&!s.has(t))),temperature:i.temperature_entity??at(e,a("sensor"))[0]??r,humidity:i.humidity_entity??(o="humidity",a("sensor").find(t=>Me(e.states[t])===o&&void 0!==Ne(e.states[t]))),occupancy:i.occupancy??a("binary_sensor").filter(t=>Re.includes(Me(e.states[t])??"")),media:i.media??a("media_player"),alerts:i.alerts??a("binary_sensor").filter(t=>De.includes(Me(e.states[t])??""))};var o}(e,t,i),a=n.lights.filter(t=>"on"===e.states[t]?.state),r=a.length?a.reduce((t,i)=>t+fe(e.states[i].attributes.brightness),0)/a.length:0;return{lights:n.lights,on:a,rgb:ue(a.map(t=>he(e.states[t]))),f:r,temperature:n.temperature,humidity:n.humidity,occupancy:n.occupancy,occupied:n.occupancy.some(t=>"on"===e.states[t]?.state),media:n.media,playing:n.media.some(t=>"playing"===e.states[t]?.state),alerts:n.alerts.filter(t=>"on"===e.states[t]?.state)}}function We(e){if(e){if("climate"===Se(e.entity_id)){const t=parseFloat(e.attributes.current_temperature);return Number.isFinite(t)?t:void 0}return Ne(e)}}const Ie=e=>{const t=e?Date.parse(e.state):NaN;return Number.isNaN(t)?0:t};function Be(e,t=[]){return Oe(e,t).filter(t=>"light"===Se(t)&&"on"===e.states[t].state)}function Fe(e,t,i=[]){return Oe(e,i).filter(e=>Se(e)===t)}const qe=(e,t=[])=>Fe(e,"cover",t).filter(t=>["garage","gate"].includes(Me(e.states[t])??""));function Ve(e,t=[]){const i=Fe(e,"lock",t),n=qe(e,t),a=t=>e.entities?.[t]?.device_id,r=new Set(n.map(a).filter(Boolean));return i.filter(e=>!r.has(a(e)))}function Ye(e,t){const i=t=>{const i=e.states[t];return i&&"unavailable"!==i.state?("off"!==i.state?2:0)+(void 0!==We(i)?1:0):-1};return[...t].sort((e,t)=>i(t)-i(e))[0]}const Je=/^[0-9a-f]{6,}[-_]|[0-9a-f]{8}-[0-9a-f]{4}|music[-_ ]assistant|\+/i;function Ze(e,t,i="all"){const n=t.filter(t=>{const i=e.states[t];if("media_player"!==Se(t)||!i||["unavailable","unknown"].includes(i.state))return!1;const n=e.entities?.[t]?.platform??"";return!["browser_mod","browser"].includes(n)&&!Je.test(i.attributes.friendly_name??t.split(".")[1])}),a=t=>{const i=e.entities?.[t];return i?.device_id?e.devices?.[i.device_id]:void 0},r=t=>!!e.states[t].attributes.group_members?.length||/group/i.test(a(t)?.model??""),s=t=>{const i=e.states[t],n=i.attributes,s=`${n.friendly_name??""} ${a(t)?.model??""}`;let o=0;return["playing","paused"].includes(i.state)&&(o+=8),"tv"===n.device_class||/\btv\b|television/i.test(s)?o+=5:r(t)?o+=/^all\b/i.test(n.friendly_name??"")?5:4:(["speaker","receiver"].includes(n.device_class??"")||/speaker|sonos|soundbar|homepod|echo|audio/i.test(s))&&(o+=2),ze(e,t)&&(o+=1),a(t)&&!a(t)?.manufacturer&&(o-=3),"off"===i.state&&(o-=1),o},o=function(e,t){const i=new Set;for(const n of t)for(const t of e.states[n]?.attributes.group_members??[])t!==n&&i.add(t);return i}(e,n);let l=n.filter(e=>!o.has(e)).sort((e,t)=>s(t)-s(e));const c=new Set;if(l=l.filter(t=>{const i=(t=>(e.states[t].attributes.friendly_name??t).toLowerCase().replace(/\s+-\s+.*$|\s*\(.*\)$/,"").replace(/\s+(streamer|cast)$/,"").trim())(t);return!c.has(i)&&(c.add(i),!0)}),"room"===i){const t=l.find(r);if(t)return l.filter(i=>i===t||["playing","paused"].includes(e.states[i].state))}if("home"===i){const t=l.filter(t=>ze(e,t));if(t.length){const i=new Set;l=t.filter(t=>{const n=ze(e,t);return!(i.has(n)&&!["playing","paused"].includes(e.states[t].state))&&(i.add(n),!0)})}}return l}function Ke(e,t,i){const n=e.states[t],a=e.entities?.[t],r=a?.device_id?e.devices?.[a.device_id]:void 0,s=(r?.name_by_user??r?.name??"").trim();let o=(n?.attributes.friendly_name??t.split(".")[1].replace(/_/g," ")).replace(/\s+/g," ").trim();if(s&&o.toLowerCase().startsWith(s.toLowerCase())){const e=o.slice(s.length).trim();o=e&&!/^(light|lamp|bulb|switch|plug|outlet|fan|speaker|media player)$/i.test(e)?e:s}o=o.replace(/\s+-\s+[\w ]*\d[\w ]*$/,"").replace(/\s+-\s+(cast|airplay|dlna)$/i,"");const l=i?e.areas?.[i]?.name:void 0;if(l&&o.toLowerCase().startsWith(l.toLowerCase())){const e=o.slice(l.length).replace(/^\s*[-:–]?\s*/,"");e&&(o=e)}return o.charAt(0).toUpperCase()+o.slice(1)}const Qe=[[/living|lounge|family|den\b/i,"mdi:sofa-outline"],[/kitchen/i,"mdi:fridge-outline"],[/bed|nursery|guest/i,"mdi:bed-outline"],[/office|study|desk/i,"mdi:desk"],[/bath|toilet|powder|shower/i,"mdi:shower"],[/entry|hall|foyer|mudroom/i,"mdi:door"],[/porch|front/i,"mdi:home-outline"],[/garage/i,"mdi:garage-variant"],[/up|stairs/i,"mdi:stairs"],[/base|cellar/i,"mdi:home-floor-b"],[/outside|outdoor|yard|garden/i,"mdi:pine-tree"],[/patio|deck|terrace|balcony/i,"mdi:flower-outline"],[/pantry|storage|closet/i,"mdi:archive-outline"],[/laundry|utility/i,"mdi:washing-machine"],[/dining/i,"mdi:silverware-fork-knife"],[/lab|server|network/i,"mdi:server"],[/gym|fitness/i,"mdi:dumbbell"],[/attic/i,"mdi:home-roof"]];function Xe(e,t,i="mdi:sofa-outline"){const n=t?e.areas?.[t]:void 0;return n?.icon?n.icon:Qe.find(([e])=>e.test(n?.name??t??""))?.[1]??i}function et(e){const t=new Set(Object.keys(e.states).filter(e=>e.endsWith("_print_progress")).map(t=>e.entities?.[t]?.device_id).filter(Boolean));return new Set(Object.values(e.entities??{}).filter(e=>e.device_id&&t.has(e.device_id)).map(e=>e.entity_id))}function tt(e,t,i){const n=t=>e.entities?.[t]?.device_id,a=new Set(Object.keys(e.states).filter(i).map(n).filter(Boolean));return new Set(t.filter(e=>a.has(n(e))))}const it=[[/\boff\b/i,"mdi:power"],[/night|sleep|bedtime/i,"mdi:weather-night"],[/very dim/i,"mdi:brightness-4"],[/dim|low/i,"mdi:brightness-6"],[/cozy|warm|relax|chill/i,"mdi:fireplace"],[/all on|bright|full|default/i,"mdi:brightness-7"],[/movie|tv|cinema|film/i,"mdi:movie-open-outline"],[/read|focus|work/i,"mdi:book-open-variant"],[/morning|wake|sunrise/i,"mdi:weather-sunset-up"],[/party|disco|color/i,"mdi:party-popper"],[/dinner|dining|meal/i,"mdi:silverware-fork-knife"],[/red/i,"mdi:lightbulb-night-outline"]];const nt=/cpu|processor|chamber|nozzle|\bbed\b|battery|core|gpu|water|heatsink|board|soc\b|chip/i;function at(e,t){const i=e.config?.unit_system?.temperature??"°F",[n,a]="°C"===i?[-30,45]:[-20,115],r=et(e);return t.filter(t=>{const s=e.states[t];if("sensor"!==Se(t)||"temperature"!==Me(s)||r.has(t))return!1;const o=Ne(s);if(void 0===o||o<n||o>a)return!1;const l=s.attributes.unit_of_measurement;return(!l||l===i)&&!nt.test(`${s.attributes.friendly_name??""} ${t}`)})}function rt(e,t){const i=new Set;for(const n of t){const t=e.states[n]?.attributes.entity_id;if(Array.isArray(t))for(const e of t)e!==n&&i.add(e)}return t.filter(e=>!i.has(e))}class st extends we{static getConfigElement(){return Le([{name:"name",label:"Name in the greeting (default: your user name)",selector:{text:{}}},{name:"weather_entity",label:"Weather",selector:{entity:{domain:"weather"}}},{name:"temperature_entities",label:"Inside temperature (averaged)",selector:{entity:{multiple:!0,domain:["sensor","climate"]}}},{name:"locks",label:"Door locks",selector:{entity:{multiple:!0,domain:"lock"}}},{name:"garage_doors",label:"Garage doors",selector:{entity:{multiple:!0,domain:"cover"}}},{name:"media_players",label:"Media players",selector:{entity:{multiple:!0,domain:"media_player"}}}])}static getStubConfig(){return{type:"custom:glowline-hero-card"}}connectedCallback(){super.connectedCallback();const e=()=>{this.requestUpdate(),this._timer=window.setTimeout(e,6e4-Date.now()%6e4+50)};this._timer=window.setTimeout(e,6e4-Date.now()%6e4+50)}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._timer)}getCardSize(){return 5}getGridOptions(){return{columns:"full",min_columns:6}}render(){if(!this.hass||!this._config)return q;const e=this.hass,t=this._config,i=t.hidden_entities??[],n=new Date,a=n.getHours(),r=Te(e,n),[s,o]=r.split(/\s(?=[AaPp]\.?[Mm])/),l=n.toLocaleDateString(e.locale?.language,{weekday:"long",month:"long",day:"numeric"}),c=t.name??e.user?.name?.split(" ")[0],d=t.weather_entity??Fe(e,"weather",i)[0],p=d?e.states[d]:void 0,h=e.states["sun.sun"],u="below_horizon"===h?.state,m=(p?.state??"").replace("partlycloudy","partly cloudy").replace("clear-night","clear").replace(/-/g," "),g=p?.attributes.temperature_unit??"°",f=Math.round(p?.attributes.temperature),b=Math.round(p?.attributes.wind_speed??0),y=h?"above_horizon"===h.state?{up:!1,at:h.attributes.next_setting}:{up:!0,at:h.attributes.next_rising}:void 0,v=Be(e,i).length,x=t.locks??Ve(e,i),_=x.filter(t=>e.states[t]&&"locked"!==e.states[t].state).length,w=(t.garage_doors??qe(e,i)).filter(t=>e.states[t]&&"closed"!==e.states[t].state).length,$=(t.temperature_entities??Fe(e,"climate",i).filter(t=>void 0!==We(e.states[t]))).map(t=>We(e.states[t])).filter(e=>void 0!==e),k=$.length?Math.round($.reduce((e,t)=>e+t,0)/$.length):void 0,A=(t.media_players??Ze(e,Fe(e,"media_player",i))).map(t=>e.states[t]).find(e=>"playing"===e?.state),S=[I`<span class="bit amb"
        ><span>${v?I`<b>${v}</b> light${1===v?"":"s"} on`:"All lights off"}</span></span
      >`];if(x.length&&S.push(_?I`<span class="bit bad"><span><em>${1===_?"A door is":`${_} doors are`} unlocked</em></span></span>`:I`<span class="bit ok"><span>Doors locked</span></span>`),(t.garage_doors??qe(e,i)).length&&S.push(w?I`<span class="bit bad"><span><em>${w} garage door${1===w?"":"s"} open</em></span></span>`:I`<span class="bit ok"><span>Garage closed</span></span>`),void 0!==k&&S.push(I`<span class="bit cool"><span><b>${k}°</b> inside</span></span>`),A){const e=A.attributes.media_title??A.attributes.app_name;S.push(I`<span class="bit vio"><span>${e?I`Playing <b>${e}</b>`:"TV on"}</span></span>`)}return I`<ha-card>
      <div class="wrap">
        <div class="hero" style="--hue:${function(e){return e<6?"150,120,255":e<11?"255,170,90":e<17?"70,190,255":e<21?"255,110,160":"130,110,255"}(a)}">
          <div class="blob b1"></div>
          <div class="blob b2"></div>
          <div class="when">
            <div class="date">${l}</div>
            <div class="greet">${function(e){return e<5?"Good night":e<12?"Good morning":e<17?"Good afternoon":e<22?"Good evening":"Good night"}(a)}${c?`, ${c}`:""}</div>
            <div class="clock">${s}<span>${o??""}</span></div>
          </div>
          ${p?I`<div class="wx clickable" @click=${()=>Ae(this,p.entity_id)}>
                <div class="wnow">
                  <ha-icon class="wicon" .icon=${function(e,t){return`mdi:${{"clear-night":"weather-night",cloudy:"weather-cloudy",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:t?"weather-night-partly-cloudy":"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:t?"weather-night":"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant",exceptional:"alert-circle-outline"}[e]??"weather-cloudy"}`}(p.state,u)}></ha-icon>
                  <div class="wtemp">${Number.isNaN(f)?"–":f}<sup>${g}</sup></div>
                </div>
                <div class="wdesc">
                  <div class="wcond">${m||"Weather"}</div>
                  <div class="wmeta">
                    <span><ha-icon icon="mdi:water-percent"></ha-icon>${p.attributes.humidity??"–"}%</span>
                    <span><ha-icon icon="mdi:weather-windy"></ha-icon>${b} ${p.attributes.wind_speed_unit??""}</span>
                    ${y?.at?I`<span
                          ><ha-icon .icon=${y.up?"mdi:weather-sunset-up":"mdi:weather-sunset-down"}></ha-icon
                          >${Te(e,new Date(y.at))}</span
                        >`:q}
                  </div>
                </div>
              </div>`:q}
          <div class="summary">${S}</div>
        </div>
      </div>
    </ha-card>`}}st.styles=[de,r`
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
    `],customElements.define("glowline-hero-card",st),Ue("glowline-hero-card","Glowline Hero","Greeting, big clock, weather and a home summary.");class ot extends we{constructor(){super(...arguments),this._open=()=>{const e=this._config,t=e.navigation_path??(e.area?e.area:void 0);t&&(this.haptic("light"),ke(t.startsWith("/")?t:`${location.pathname.replace(/\/[^/]*$/,"")}/${t}`))},this._lightsOff=()=>{const e=Ge(this.hass,this._config.area,this._config);e.on.length&&(!1===this._config.confirm_hold||confirm(`Turn off the ${this._name} lights?`))&&(this.haptic("warning"),this.hass.callService("light","turn_off",{entity_id:e.on}))}}static getConfigElement(){return Le([{name:"area",label:"Area",selector:{area:{}}},{type:"grid",name:"",schema:[{name:"name",label:"Name",selector:{text:{}}},{name:"icon",label:"Icon",selector:{icon:{}}}]},{name:"variant",label:"Style",selector:{select:{mode:"dropdown",options:[{value:"tile",label:"Tile"},{value:"banner",label:"Banner (room header)"}]}}},{name:"navigation_path",label:"Open on tap (default: the area's view)",selector:{text:{}}},{type:"expandable",name:"",title:"Entities (default: from the area)",schema:[{name:"lights",label:"Lights",selector:{entity:{multiple:!0,domain:"light"}}},{name:"temperature_entity",label:"Temperature",selector:{entity:{domain:["sensor","climate"]}}},{name:"humidity_entity",label:"Humidity",selector:{entity:{domain:"sensor"}}},{name:"occupancy",label:"Occupancy / motion",selector:{entity:{multiple:!0,domain:"binary_sensor"}}},{name:"media",label:"Media players",selector:{entity:{multiple:!0,domain:"media_player"}}},{name:"alerts",label:"Alerts (doors, leaks)",selector:{entity:{multiple:!0,domain:"binary_sensor"}}}]},{name:"confirm_hold",label:"Ask before hold turns the lights off",selector:{boolean:{}}}])}static getStubConfig(e){return{type:"custom:glowline-room-card",area:e?Object.keys(e.areas??{})[0]:void 0}}validate(e){if(!e.area&&!e.lights)throw new Error("Set an area (or a list of lights).")}getCardSize(){return"banner"===this._config?.variant?3:2}getGridOptions(){return"banner"===this._config?.variant?{columns:"full"}:{columns:6,rows:2,min_rows:2}}get _name(){const e=this._config;return e.name??(e.area&&this.hass?.areas?.[e.area]?.name)??"Room"}get _icon(){const e=this._config;return e.icon??(this.hass?Xe(this.hass,e.area):"mdi:sofa-outline")}render(){return this.hass&&this._config?"banner"===this._config.variant?this._banner():this._tile():q}_climate(e){const t=We(e.temperature?this.hass.states[e.temperature]:void 0),i=Ne(e.humidity?this.hass.states[e.humidity]:void 0);return{t:void 0===t?void 0:Math.round(t),h:void 0===i?void 0:Math.round(i)}}_tile(){const e=Ge(this.hass,this._config.area,this._config),t=e.on.length,{t:i,h:n}=this._climate(e),a=this.gesture(this._open,this._lightsOff),r=e.alerts.map(e=>Ce(this.hass,e));return I`<ha-card
      class="clickable"
      tabindex="0"
      role="button"
      aria-label=${`${this._name}: ${t?`${t} lights on`:"lights off"}`}
      @pointerdown=${a.down}
      @pointerup=${a.up}
      @pointerleave=${a.cancel}
      @pointercancel=${a.cancel}
      @keydown=${a.key}
      @contextmenu=${e=>e.preventDefault()}
    >
      <div class="room ${t?"lit":""}" style="--rgb:${e.rgb.join(",")};--f:${e.f.toFixed(3)}">
        <div class="glow"></div>
        <div class="top">
          <div class="ic"><ha-icon .icon=${this._icon}></ha-icon></div>
          <div class="badges">
            ${r.length?I`<span class="al" title=${r.join(", ")}>${1===r.length?"Open":`${r.length} open`}</span>`:q}
            ${e.playing?I`<span class="pl"><ha-icon icon="mdi:play"></ha-icon></span>`:q}
            ${e.occupied?I`<span class="occ" title="Occupied"></span>`:q}
          </div>
        </div>
        <div class="name">${this._name}</div>
        <div class="stat">
          <span class="lt">${e.lights.length?t?I`<b>${t}</b> on`:"Lights off":""}</span>
        </div>
        <div class="cl">
          ${void 0!==i?I`<span><ha-icon icon="mdi:thermometer"></ha-icon>${i}°</span>`:q}
          ${void 0!==n?I`<span><ha-icon icon="mdi:water-percent"></ha-icon>${n}%</span>`:q}
        </div>
      </div>
    </ha-card>`}_banner(){const e=Ge(this.hass,this._config.area,this._config),{t:t,h:i}=this._climate(e),n=e.on.length?e.rgb.join(","):this._config.accent??"120,140,170";return I`<ha-card>
      <div class="bn" style="--rgb:${n}">
        <div class="bg"></div>
        <div class="bic"><ha-icon .icon=${this._icon}></ha-icon></div>
        <div class="tx"><div class="kick">Room</div><div class="nm">${this._name}</div></div>
        <div class="facts">
          ${e.lights.length?I`<div class="f">
                <ha-icon icon="mdi:lightbulb-group"></ha-icon><b>${e.on.length}</b><span>of ${e.lights.length} lights on</span>
              </div>`:q}
          ${void 0!==t?I`<div class="f"><ha-icon icon="mdi:thermometer"></ha-icon><b>${t}°</b><span>temperature</span></div>`:q}
          ${void 0!==i?I`<div class="f"><ha-icon icon="mdi:water-percent"></ha-icon><b>${i}%</b><span>humidity</span></div>`:q}
          ${e.occupancy.length?I`<div class="f">
                <ha-icon .icon=${e.occupied?"mdi:motion-sensor":"mdi:motion-sensor-off"}></ha-icon
                ><b>${e.occupied?"Occupied":"Empty"}</b><span>presence</span>
              </div>`:q}
        </div>
      </div>
    </ha-card>`}}ot.styles=[de,r`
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
        background: color-mix(in srgb, var(--primary-text-color) 14%, transparent);
        transition: all 0.5s ease;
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
        color: var(--gl-loss);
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
        background: radial-gradient(90% 140% at 0% 0%, rgba(var(--rgb), 0.28), transparent 60%);
        transition: background 1s ease;
        animation: gl-breathe 7s ease-in-out infinite;
      }
      .bic {
        grid-area: ic;
        width: 62px;
        height: 62px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: rgba(var(--rgb), 0.92);
        color: #10131f;
        box-shadow: 0 12px 34px -8px rgba(var(--rgb), 0.9);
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
    `],customElements.define("glowline-room-card",ot),Ue("glowline-room-card","Glowline Room","Room tile with brightness-scaled neon, badges and climate.");class lt extends we{constructor(){super(...arguments),this._toggle=()=>{this.haptic("light"),this.hass.callService("light","toggle",{entity_id:this._config.entity})},this._slide=e=>{this._drag=Number(e.target.value)},this._commit=e=>{const t=Number(e.target.value);this._drag=void 0,this.hass.callService("light","turn_on",{entity_id:this._config.entity,brightness_pct:t})}}static getConfigElement(){return Le([{name:"entity",label:"Light",required:!0,selector:{entity:{domain:"light"}}},{type:"grid",name:"",schema:[{name:"name",label:"Name",selector:{text:{}}},{name:"icon",label:"Icon",selector:{icon:{}}}]}])}static getStubConfig(e){return{type:"custom:glowline-light-card",entity:(e?Object.keys(e.states).find(e=>e.startsWith("light.")):void 0)??"light.example"}}validate(e){if(!e.entity||"light"!==Se(e.entity))throw new Error("Set entity to a light.")}getCardSize(){return 2}getGridOptions(){return{columns:6,rows:2,min_columns:4}}render(){if(!this.hass||!this._config)return q;const e=this.hass.states[this._config.entity],t=this._config.name??Ce(this.hass,this._config.entity);if(!e)return I`<ha-card><div class="row muted">${t}: not found</div></ha-card>`;const i="on"===e.state,n=fe(e.attributes.brightness),a=this._drag??(i?Math.max(1,Math.round(100*n)):0),r=(e.attributes.supported_color_modes??[]).some(e=>"onoff"!==e),s=he(e),o=this.gesture(this._toggle,()=>Ae(this,this._config.entity));return I`<ha-card style=${i?function(e,t){return`background:linear-gradient(145deg, ${ge(e,.05+.2*t)} 0%, ${ge(e,.02+.06*t)} 55%, color-mix(in srgb, var(--primary-text-color) 9%, transparent) 100%);box-shadow:inset 0 0 0 1px ${ge(e,.35+.55*t)}, 0 0 ${me(3+15*t)}px ${me(2*t-3)}px ${ge(e,.15+.5*t)}, 0 0 ${me(6+40*t)}px -10px ${ge(e,.1+.55*t)};--gl-rgb:${e.join(",")};`}(s,void 0!==this._drag?a/100:n):""} class=${i?"on":""}>
      <div
        class="row clickable"
        tabindex="0"
        role="switch"
        aria-checked=${i?"true":"false"}
        aria-label=${t}
        @pointerdown=${o.down}
        @pointerup=${o.up}
        @pointerleave=${o.cancel}
        @pointercancel=${o.cancel}
        @keydown=${o.key}
        @contextmenu=${e=>e.preventDefault()}
      >
        <div class="ic"><ha-icon .icon=${this._config.icon??e.attributes.icon??(i?"mdi:lightbulb":"mdi:lightbulb-outline")}></ha-icon></div>
        <div class="tx">
          <div class="nm ellipsis">${t}</div>
          <div class="st muted">${"unavailable"===e.state?"Unavailable":i?r?`${a}%`:"On":"Off"}</div>
        </div>
      </div>
      ${r?I`<input
            class="slider"
            type="range"
            min="1"
            max="100"
            .value=${String(a||1)}
            aria-label=${`${t} brightness`}
            @input=${this._slide}
            @change=${this._commit}
          />`:q}
    </ha-card>`}}lt.styles=[de,r`
      ha-card {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 10px;
        padding: 12px 14px 14px;
        --gl-rgb: 255, 184, 108;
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
        background: rgba(var(--gl-rgb), 0.3);
        color: rgb(var(--gl-rgb));
      }
      .ic ha-icon {
        --mdc-icon-size: 22px;
      }
      .tx {
        min-width: 0;
      }
      .nm {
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
        background: var(--primary-text-color);
        box-shadow: -100vw 0 0 100vw var(--fill);
      }
      .slider::-moz-range-thumb {
        width: 4px;
        height: 28px;
        border: none;
        border-radius: 2px;
        background: var(--primary-text-color);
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
    `],be([_e()],lt.prototype,"_drag",void 0),customElements.define("glowline-light-card",lt),Ue("glowline-light-card","Glowline Light","Light tile with a brightness slider and the alive neon.");class ct extends we{constructor(){super(...arguments),this._run=()=>{this.haptic("success");const e=Se(this._config.entity);this.hass.callService(e,"turn_on",{entity_id:this._config.entity})}}static getConfigElement(){return Le([{name:"entity",label:"Scene or script",required:!0,selector:{entity:{domain:["scene","script"]}}},{type:"grid",name:"",schema:[{name:"name",label:"Label",selector:{text:{}}},{name:"icon",label:"Icon",selector:{icon:{}}}]},{name:"group",label:"Group (the newest scene here is highlighted; default: scenes in the same area)",selector:{entity:{multiple:!0,domain:"scene"}}},{name:"accent",label:"Highlight color (r,g,b)",selector:{text:{}}}])}static getStubConfig(e){return{type:"custom:glowline-scene-card",entity:(e?Object.keys(e.states).find(e=>e.startsWith("scene.")):void 0)??"scene.example"}}validate(e){if(!e.entity)throw new Error("Set entity to a scene.")}getCardSize(){return 1}getGridOptions(){return{columns:6,rows:1}}_group(){const e=this._config;if(e.group?.length)return e.group;const t=ze(this.hass,e.entity);return t?Pe(this.hass,t).filter(e=>"scene"===Se(e)):[e.entity]}render(){if(!this.hass||!this._config)return q;const e=this._config,t="scene"===Se(e.entity)&&function(e,t,i,n=Date.now()){const a=Ie(e.states[t]);return!(!a||n-a>=432e5)&&i.every(i=>i===t||Ie(e.states[i])<=a)}(this.hass,e.entity,this._group()),i=this.gesture(this._run);return I`<ha-card>
      <div
        class="sc clickable ${t?"on":""}"
        style="--acc:${e.accent??"125,180,255"}"
        tabindex="0"
        role="button"
        aria-pressed=${t?"true":"false"}
        @pointerdown=${i.down}
        @pointerup=${i.up}
        @pointerleave=${i.cancel}
        @keydown=${i.key}
      >
        <ha-icon .icon=${e.icon??this.hass.states[e.entity]?.attributes.icon??"mdi:palette-outline"}></ha-icon>
        <span class="ellipsis">${e.name??Ce(this.hass,e.entity)}</span>
      </div>
    </ha-card>`}}ct.styles=[de,r`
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
    `],customElements.define("glowline-scene-card",ct),Ue("glowline-scene-card","Glowline Scene","Scene button that highlights the newest scene in its group.");const dt=e=>new Date(e.getFullYear(),e.getMonth(),e.getDate()).getTime();function pt(e,t="136,136,136"){let i=(e??"").replace("#","").trim();if(3===i.length&&(i=[...i].map(e=>e+e).join("")),!/^[0-9a-f]{6}$/i.test(i))return t;const n=parseInt(i,16);return`${n>>16&255},${n>>8&255},${255&n}`}class ht extends we{static getConfigElement(){return Le([{name:"entity",label:"TeamTracker sensor",required:!0,selector:{entity:{domain:"sensor",integration:"teamtracker"}}},{name:"name",label:"Team name (shown when there is no game)",selector:{text:{}}},{name:"colors",label:"Background colors, e.g. #1d428a, #c8102e (default: team colors)",selector:{text:{}}},{name:"last3",label:"Show the last 3 results",selector:{boolean:{}}},{name:"last3_entity",label:"Last 3 helper, filled by the blueprint (default: input_text.<sensor>_last_3)",selector:{entity:{domain:"input_text"}}},{name:"jellyfin_entity",label:"Jellyfin next-channel sensor (optional)",selector:{entity:{domain:"sensor"}}}])}static getStubConfig(e){return{type:"custom:glowline-game-card",entity:(e?Object.keys(e.states).find(t=>t.startsWith("sensor.")&&e.states[t].attributes.team_abbr):void 0)??"sensor.example_team"}}validate(e){if(!e.entity)throw new Error("Set entity to a TeamTracker sensor.")}getCardSize(){return 4}getGridOptions(){return{columns:6,min_columns:6,rows:4}}_colors(e){const t=this._config.colors,i=Array.isArray(t)?t:"string"==typeof t?t.split(","):e.team_colors??[];return[pt(i[0],"51,51,68"),pt(i[1],"153,153,170")]}_last3Entity(){return this._config.last3_entity??`input_text.${Ee(this._config.entity)}_last_3`}_last3(){return!1===this._config.last3?[]:(e=this.hass.states[this._last3Entity()]?.state,!e||["unknown","unavailable"].includes(e)?[]:e.split("|").map(e=>e.split(",").map(e=>e.trim())).filter(e=>e.length>=5&&/^[WLT]$/i.test(e[0])).map(e=>({win:"W"===e[0].toUpperCase(),ours:e[1],theirs:e[2],atHome:"vs"===e[3],opp:e[4],date:e[5]??""})).slice(-3));var e}render(){if(!this.hass||!this._config)return q;const e=this.hass,t=e.states[this._config.entity],i=t?.attributes??{},n=t?.state??"NOT_FOUND",[a,r]=this._colors(i),s="home"===i.team_homeaway,o=i.date?new Date(i.date):void 0,l=new Date,c=function(e,t,i){if("PRE"!==e||!t)return!1;const n=(t.getTime()-i.getTime())/36e5;return n<3&&n>-1}(n,o,l),d=parseInt(i.team_score),p=parseInt(i.opponent_score),h=(e,t)=>e?I`<img src=${e} alt=${t??""} loading="lazy" />`:I`<div class="ph">${t??"?"}</div>`;let u,m,g=q;if("IN"===n){u=I`<span class="pill live">LIVE</span>`,m=I`<div class="score">
          <b class=${d>p?"lead":""}>${Number.isNaN(d)?0:d}</b><i>–</i
          ><b class=${p>d?"lead":""}>${Number.isNaN(p)?0:p}</b>
        </div>
        <div class="clk">${i.clock??""}</div>`;const e=parseFloat(i.team_win_probability);g=Number.isNaN(e)?I`<div class="sub">${(i.last_play??i.down_distance_text??"").slice(0,110)}</div>`:I`<div class="wp"><span style="width:${Math.round(100*e)}%"></span></div>
            <div class="sub">${Math.round(100*e)}% win probability${i.last_play?` · ${String(i.last_play).slice(0,80)}`:""}</div>`}else if("POST"===n){const e=!0===i.team_winner||!1!==i.team_winner&&d>p;u=I`<span class="pill res ${e?"w":"l"}">${e?"WIN":"LOSS"}</span>`,m=I`<div class="score fin">
          <b class=${e?"lead":""}>${Number.isNaN(d)?"–":d}</b><i>–</i
          ><b class=${e?"":"lead"}>${Number.isNaN(p)?"–":p}</b>
        </div>
        <div class="clk">Final</div>`,g=I`<div class="sub">${i.venue??""}</div>`}else"PRE"===n?(u=c?I`<span class="pill soon">STARTS SOON</span>`:I`<span class="pill kick">${i.kickoff_in??""}</span>`,m=I`<div class="vs">${s?"vs":"@"}</div>`,g=I`<div class="sub">${[i.venue,i.odds].filter(Boolean).join(" · ")}</div>`):(u=I`<span class="pill kick">${"BYE"===n?"Bye week":"No game scheduled"}</span>`,m=I`<div class="vs">–</div>`);const f=this._config.jellyfin_entity??`sensor.jellyfin_next_channel_${Ee(this._config.entity)}`,b=e.states[f],y=b&&!["unknown","unavailable","none",""].includes(b.state)&&"POST"!==n,v=String(i.tv_network??"").split("/").slice(0,2).join(" · "),x=y?I`<div
          class="tv jf"
          title=${`${b.attributes.channel_name_raw??b.state}${b.attributes.program_name?` · ${b.attributes.program_name}`:""}`}
        >
          <ha-icon icon="mdi:television-classic"></ha-icon><span class="cn">${b.state}</span>${b.attributes.channel_number?I`<u>${b.attributes.channel_number}</u>`:q}<em>Jellyfin</em>
        </div>`:v&&"POST"!==n?I`<div class="tv"><ha-icon icon="mdi:television-classic"></ha-icon><span>${v}</span></div>`:q,_=this._last3();return I`<ha-card class="clickable" @click=${()=>Ae(this,this._config.entity)}>
      <div class="g ${n.toLowerCase()}" style="--c1:${a};--c2:${r}">
        <div class="bg"></div>
        <div class="hd"><span class="lg">${i.league??""}</span>${u}</div>
        <div class="mu">
          <div class="tm">
            ${h(i.team_logo,i.team_abbr)}
            <div class="nm">${i.team_name??this._config.name??""}</div>
            <div class="rc">${i.team_record??""}</div>
          </div>
          <div class="md">${m}</div>
          <div class="tm">
            ${"NOT_FOUND"===n||"BYE"===n?q:h(i.opponent_logo,i.opponent_abbr)}
            <div class="nm">${i.opponent_name??""}</div>
            <div class="rc">${i.opponent_record??""}</div>
          </div>
        </div>
        ${"PRE"===n&&o?I`<div class="when">${function(e,t,i,n){const a=Math.round((dt(e)-dt(t))/864e5),r=i(e);return 0===a?`${e.getHours()>=17?"Tonight":"Today"} · ${r}`:1===a?`Tomorrow · ${r}`:a>1&&a<7?`${e.toLocaleDateString(n,{weekday:"long"})} · ${r}`:`${e.toLocaleDateString(n,{month:"short",day:"numeric"})} · ${r}`}(o,l,t=>Te(e,t),e.locale?.language)}</div>`:q}
        <div class="ft">${x}${g}</div>
        ${!1===this._config.last3?q:I`<div class="form ${_.length?"in":""}">
              ${_.length?I`<div class="fl">Last ${_.length}</div>
                    <div class="fr">
                      ${_.map(e=>I`<div class="fg ${e.win?"w":"l"}" title=${e.date}>
                          <div class="fo">
                            <i>${e.atHome?"vs":"@"}</i><span>${e.opp}</span>
                          </div>
                          <div class="fs" aria-label=${e.win?"Win":"Loss"}>${e.ours}<i>–</i>${e.theirs}</div>
                        </div>`)}
                    </div>`:q}
            </div>`}
      </div>
    </ha-card>`}}ht.styles=[de,r`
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
    `],customElements.define("glowline-game-card",ht),Ue("glowline-game-card","Glowline Game","TeamTracker game card: pregame, live score, final, and the last 3 results.");const ut=["running","prepare","pause","printing"];function mt(e){const t=Math.max(0,Math.round(e));return t>=60?`${Math.floor(t/60)} h ${t%60} min left`:`${t} min left`}class gt extends we{static getConfigElement(){return Le([{name:"progress_entity",label:"Print progress sensor",required:!0,selector:{entity:{domain:"sensor"}}},{name:"name",label:"Name (default: the printer's device name)",selector:{text:{}}},{type:"expandable",name:"",title:"Other sensors (default: found from the progress sensor)",schema:[{name:"status_entity",label:"Print status",selector:{entity:{domain:"sensor"}}},{name:"stage_entity",label:"Current stage",selector:{entity:{domain:"sensor"}}},{name:"remaining_entity",label:"Remaining time (minutes)",selector:{entity:{domain:"sensor"}}},{name:"file_entity",label:"File name",selector:{entity:{domain:"sensor"}}}]}])}static getStubConfig(e){const t=e?Object.keys(e.states).find(e=>e.endsWith("_print_progress")):void 0;return{type:"custom:glowline-printer-card",progress_entity:t??"sensor.example_printer_print_progress"}}validate(e){if(!e.progress_entity)throw new Error("Set progress_entity to the printer's progress sensor.")}getCardSize(){return 2}getGridOptions(){return{columns:12,rows:2}}render(){if(!this.hass||!this._config)return q;const e=this.hass,t=this._config,i=(i,n)=>t[i]??function(e,t,i){const n=`${t.replace(/_print_progress$/,"")}_${i}`;return e.states[n]?n:void 0}(e,t.progress_entity,n),n=t=>t?e.states[t]:void 0,a=Ne(n(t.progress_entity))??0,r=n(i("status_entity","print_status"))?.state??"unknown",s=(n(i("stage_entity","current_stage"))?.state??"").replace(/_/g," "),o=Ne(n(i("remaining_entity","remaining_time")))??0,l=n(i("file_entity","gcode_filename"))?.state,c=ut.includes(r),d=c?"pause"===r?"Paused":"Printing":"finish"===r?"Print finished":"failed"===r?"Print failed":"Idle",p=e.entities?.[t.progress_entity],h=p?.device_id?e.devices?.[p.device_id]?.name:void 0,u=t.name??h??"3D printer",m=c?[mt(o),s].filter(Boolean).join(" · "):l&&!["unknown","unavailable",""].includes(l)?l:"Ready for the next print";return I`<ha-card class="clickable" @click=${()=>Ae(this,t.progress_entity)}>
      <div class="pr ${c?"live":""}">
        <div class="ring" style="--p:${c||"finish"===r?a:0}">
          <div class="in"><ha-icon icon="mdi:printer-3d-nozzle"></ha-icon></div>
        </div>
        <div class="tx">
          <div class="k ellipsis">${u}</div>
          <div class="t">${d}${c?` · ${Math.round(a)}%`:""}</div>
          <div class="s">${m}</div>
        </div>
      </div>
    </ha-card>`}}function ft(e,t=.12){const i=e.flat().filter(e=>void 0!==e);if(!i.length)return;let n=Math.min(...i),a=Math.max(...i);a===n&&(n-=1,a+=1);const r=(a-n)*t;return[n-r,a+r]}function bt(e,t){const i=[];for(const n of e??[]){const e=t?n.a?.[t]:n.s,a="number"==typeof e?e:parseFloat(e),r=1e3*(n.lu??n.lc??0);Number.isFinite(a)&&r&&i.push({t:r,v:a})}return i}gt.styles=[de,r`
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
    `],customElements.define("glowline-printer-card",gt),Ue("glowline-printer-card","Glowline Printer","3D printer progress ring, stage and time left (Bambu Lab).");const yt=["#ff7a59","#a78bfa","#4ade80","#f472b6","#38bdf8","#facc15"],vt=3e5;function xt(e){return e.entities.map((e,t)=>{const i="string"==typeof e?{entity:e}:e;return{...i,color:i.color??yt[t%yt.length]}})}class _t extends we{constructor(){super(...arguments),this._samples={},this._fetchedAt=0}static getConfigElement(){return Le([{name:"name",label:"Title",selector:{text:{}}},{name:"entities",label:"Entities",required:!0,selector:{entity:{multiple:!0}}},{name:"hours_to_show",label:"Hours to show (default 24)",selector:{number:{min:1,max:168,mode:"box"}}}])}static getStubConfig(e){const t=e?Object.keys(e.states).find(t=>"temperature"===e.states[t].attributes.device_class):void 0;return{type:"custom:glowline-graph-card",name:"Temperatures · 24 h",entities:[t??"sensor.example_temperature"]}}validate(e){if(!Array.isArray(e.entities)||!e.entities.length)throw new Error("List at least one entity under entities.")}getCardSize(){return 3}getGridOptions(){return{columns:12,rows:3,min_rows:2}}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>this._fetch(),vt)}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer)}updated(e){e.has("_config")&&(this._fetchedAt=0),this.hass&&Date.now()-this._fetchedAt>vt&&this._fetch()}async _fetch(){if(!this.hass?.callWS||!this._config)return;this._fetchedAt=Date.now();const e=this._config.hours_to_show??24,t=new Date(Date.now()-36e5*e).toISOString(),i=xt(this._config),n=i.filter(e=>!e.attribute).map(e=>e.entity),a=[...new Set(i.filter(e=>e.attribute).map(e=>e.entity))],r=(e,i)=>e.length?this.hass.callWS({type:"history/history_during_period",start_time:t,entity_ids:e,minimal_response:!i,no_attributes:!i,significant_changes_only:!i}).catch(()=>({})):Promise.resolve({}),[s,o]=await Promise.all([r(n,!1),r(a,!0)]),l={};for(const e of i)l[`${e.entity}|${e.attribute??""}`]=bt((e.attribute?o:s)[e.entity],e.attribute);this._samples=l}_current(e){const t=this.hass.states[e.entity];if(!t)return;const i=e.attribute?t.attributes[e.attribute]:t.state,n="number"==typeof i?i:parseFloat(i);return Number.isFinite(n)?n:void 0}_unit(e){const t=this.hass.states[e.entity];return"temperature"===e.attribute?t?.attributes.temperature_unit??this.hass.config.unit_system.temperature:e.attribute?"":t?.attributes.unit_of_measurement??""}render(){if(!this.hass||!this._config)return q;const e=this._config,t=xt(e),i=e.hours_to_show??24,n=Math.max(2,Math.round(i*(e.points_per_hour??2))),a=Date.now(),r=a-36e5*i,s=e.height??120,o=t.map(e=>{const t=[...this._samples[`${e.entity}|${e.attribute??""}`]??[]],i=this._current(e);return void 0!==i&&t.push({t:a-1,v:i}),function(e,t,i,n){const a=(i-t)/n,r=new Array(n).fill(0),s=new Array(n).fill(0);let o;for(const i of[...e].sort((e,t)=>e.t-t.t)){if(!Number.isFinite(i.v))continue;if(i.t<t){o=i.v;continue}const e=Math.min(n-1,Math.floor((i.t-t)/a));r[e]+=i.v,s[e]++}const l=[];let c=o;for(let e=0;e<n;e++)s[e]&&(c=r[e]/s[e]),l.push(c);return l}(t,r,a,n)}),l=this._unit(t[0]),c=t.map(e=>"secondary"===e.y_axis||void 0===e.y_axis&&this._unit(e)!==l),d=o.filter((e,t)=>!c[t]),p=o.filter((e,t)=>c[t]),h=ft(d),u=ft(p),m=t[0],g=this._current(m),f=void 0===g?"–":String(Math.round(100*g)/100),b=o.map((e,t)=>{const i=c[t]?u:h;if(!i)return{line:"",area:""};const n=function(e,t,i,n){const[a,r]=t,s=e.length,o=[];return e.forEach((e,t)=>{void 0!==e&&o.push([1===s?i:t/(s-1)*i,n-(e-a)/(r-a)*n])}),o}(e,i,500,s-6).map(([e,t])=>[e,t+3]),a=function(e){if(e.length<2)return"";const t=e=>Math.round(100*e)/100;let i=`M${t(e[0][0])},${t(e[0][1])}`;for(let n=0;n<e.length-1;n++){const a=e[n-1]??e[n],r=e[n],s=e[n+1],o=e[n+2]??s,l=[r[0]+(s[0]-a[0])/6,r[1]+(s[1]-a[1])/6],c=[s[0]-(o[0]-r[0])/6,s[1]-(o[1]-r[1])/6];i+=` C${t(l[0])},${t(l[1])} ${t(c[0])},${t(c[1])} ${t(s[0])},${t(s[1])}`}return i}(n);return{line:a,area:a?`${a} L${n[n.length-1][0]},${s} L${n[0][0]},${s} Z`:""}});return I`<ha-card class="clickable" @click=${()=>Ae(this,m.entity)}>
      <div class="hd">
        ${e.name?I`<div class="name ellipsis">${e.name}</div>`:q}
        <div class="val"><span>${f}</span><small>${this._unit(m)}</small></div>
      </div>
      <svg class="plot" viewBox="0 0 ${500} ${s}" preserveAspectRatio="none" style="height:${s}px" aria-hidden="true">
        <defs>
          ${t.map((e,i)=>B`<linearGradient id="g${i}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color=${e.color} stop-opacity=${t.length>2?".14":".3"}></stop><stop offset="1" stop-color=${e.color} stop-opacity="0"></stop></linearGradient>`)}
        </defs>
        ${b.map((e,t)=>e.area?B`<path d=${e.area} fill="url(#g${t})"></path>`:q)}
        ${b.map((e,i)=>e.line?B`<path class="ln" d=${e.line} stroke=${t[i].color}></path>`:q)}
      </svg>
      ${t.length>1?I`<div class="lg">
            ${t.map(e=>I`<span><i style="background:${e.color}"></i>${e.name??Ce(this.hass,e.entity)}</span>`)}
          </div>`:q}
    </ha-card>`}}_t.styles=[de,r`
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
      .lg span {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .lg i {
        width: 8px;
        height: 8px;
        border-radius: 50%;
      }
      .plot {
        order: 3;
        display: block;
        width: 100%;
        margin-top: auto;
      }
      .ln {
        fill: none;
        stroke-width: 3;
        stroke-linecap: round;
        stroke-linejoin: round;
        vector-effect: non-scaling-stroke;
      }
      @media (prefers-reduced-motion: no-preference) {
        .plot {
          animation: gl-rise 0.8s ease-out;
        }
        @keyframes gl-rise {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
        }
      }
    `],be([_e()],_t.prototype,"_samples",void 0),customElements.define("glowline-graph-card",_t),Ue("glowline-graph-card","Glowline Graph","Smooth history lines with a faded fill, a legend and the current value.");const wt=1,$t=4,kt=8,At=16,St=32,Et=128,Ct=4096,zt=16384,Ot=(e,t)=>0!==((e.attributes.supported_features??0)&t);class Pt extends we{static getConfigElement(){return Le([{name:"entity",label:"Media player",required:!0,selector:{entity:{domain:"media_player"}}},{name:"name",label:"Name",selector:{text:{}}},{name:"volume",label:"Show the volume slider",selector:{boolean:{}}}])}static getStubConfig(e){const t=e?Object.keys(e.states).find(e=>e.startsWith("media_player.")):void 0;return{type:"custom:glowline-media-card",entity:t??"media_player.example"}}validate(e){if(!e.entity)throw new Error("Set entity to a media player.")}getCardSize(){return 2}getGridOptions(){return{columns:12,rows:2,min_rows:1}}_call(e,t={}){this.haptic(),this.hass.callService("media_player",e,{entity_id:this._config.entity,...t})}render(){if(!this.hass||!this._config)return q;const e=this._config,t=this.hass.states[e.entity];if(!t)return I`<ha-card class="miss">${e.entity} not found</ha-card>`;const i="playing"===t.state,n=["playing","paused","on","idle","buffering"].includes(t.state),a=e.name??Ke(this.hass,e.entity),r=t.attributes.entity_picture,s=t.attributes.volume_level,o=!!t.attributes.is_volume_muted,l=(e,t,i)=>I`<button class="b" aria-label=${t} title=${t} @click=${(e=>t=>{t.stopPropagation(),e()})(i)}><ha-icon .icon=${e}></ha-icon></button>`,c=n?[Ot(t,At)?l("mdi:skip-previous","Previous",()=>this._call("media_previous_track")):q,Ot(t,wt)||Ot(t,zt)?l(i?"mdi:pause":"mdi:play",i?"Pause":"Play",()=>this._call("media_play_pause")):Ot(t,Ct)&&i?l("mdi:stop","Stop",()=>this._call("media_stop")):q,Ot(t,St)?l("mdi:skip-next","Next",()=>this._call("media_next_track")):q]:[],d=n&&!1!==e.volume&&Ot(t,$t)&&void 0!==s,p=!n&&"off"===t.state&&Ot(t,Et)?l("mdi:power","Turn on",()=>this._call("turn_on")):q;return I`<ha-card class="clickable ${i?"playing":""}" @click=${()=>Ae(this,e.entity)}>
      <div class="row">
        <div class="ic" style=${r?`background-image:url(${r})`:""}>
          ${r?q:I`<ha-icon .icon=${t.attributes.icon??(i?"mdi:play-circle":"mdi:speaker")}></ha-icon>`}
        </div>
        <div class="tx">
          <div class="n ellipsis">${a}</div>
          <div class="s ellipsis">${function(e){const t=e.attributes;return["playing","paused"].includes(e.state)&&t.media_title?[t.media_title,t.media_artist??t.media_series_title].filter(Boolean).join(" · "):t.app_name&&"off"!==e.state?t.app_name:"idle"===e.state?"Idle":"on"===e.state?"On":e.state.charAt(0).toUpperCase()+e.state.slice(1)}(t)}${d?I` · ${Math.round(100*s)}%`:q}</div>
        </div>
        ${p}
      </div>
      ${c.length||d?I`<div class="ctl">
            ${c}
            ${d?I`${Ot(t,kt)?l(o?"mdi:volume-off":"mdi:volume-high",o?"Unmute":"Mute",()=>this._call("volume_mute",{is_volume_muted:!o})):q}
                  <input
                    class="vol"
                    type="range"
                    min="0"
                    max="100"
                    aria-label="Volume"
                    .value=${String(Math.round(100*s))}
                    style="--v:${Math.round(100*s)}%"
                    @click=${e=>e.stopPropagation()}
                    @change=${e=>this._call("volume_set",{volume_level:Number(e.target.value)/100})}
                  />`:q}
          </div>`:q}
    </ha-card>`}}Pt.styles=[de,r`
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
    `],customElements.define("glowline-media-card",Pt),Ue("glowline-media-card","Glowline Media","A compact media player: art, what's playing, transport and volume.");const Mt=["people","lock","garage","lights","climate","media","vacuum","printer","latency"];class Nt extends we{constructor(){super(...arguments),this._go=e=>{this.haptic("light"),ke(e.startsWith("/")?e:`${location.pathname.replace(/\/[^/]*$/,"")}/${e}`)}}static getConfigElement(){return Le([{name:"chips",label:"Chips (a list; leave empty for automatic chips)",helper:"Each chip has a type: people, lock, garage, lights, climate, media, vacuum, printer, latency, entity or area.",selector:{object:{}}},{name:"hidden_entities",label:"Leave out these entities",selector:{entity:{multiple:!0}}}])}static getStubConfig(){return{type:"custom:glowline-chips-card"}}getCardSize(){return 1}getGridOptions(){return{columns:"full",rows:1}}render(){if(!this.hass||!this._config)return q;const e=function(e,t,i,n){const a=t.hidden_entities??[],r=t.chips??Mt.map(e=>({type:e})),s=[],o=t=>e.states[t];for(const[t,l]of r.entries()){const r=`${l.type}-${t}`,c=(e,t)=>l.entities??(l.entity?[l.entity]:t());switch(l.type){case"people":{const t=c("person",()=>Fe(e,"person",a));if(!t.length)break;const n=t.filter(e=>"home"===o(e)?.state).length;s.push({key:r,icon:l.icon??(n?"mdi:home-account":"mdi:home-outline"),text:l.name??(n?`${n} home`:"Away"),color:n?"var(--gl-win)":void 0,tap:()=>i(t[0])});break}case"lock":{const t=c("lock",()=>Ve(e,a));if(!t.length)break;const n=t.filter(e=>o(e)&&"locked"!==o(e).state);s.push({key:r,icon:l.icon??(n.length?"mdi:lock-open-variant":"mdi:lock"),text:l.name??(1===t.length?`${Ce(e,t[0])} ${o(t[0])?.state??"unknown"}`:n.length?1===n.length?`${Ce(e,n[0])} unlocked`:`${n.length} unlocked`:"Doors locked"),alert:n.length>0,tap:()=>i(n[0]??t[0])});break}case"garage":{const t=c("cover",()=>qe(e,a));if(!t.length)break;const n=t.filter(e=>o(e)&&"closed"!==o(e).state);s.push({key:r,icon:l.icon??(n.length?"mdi:garage-open-variant":"mdi:garage-variant"),text:l.name??(n.length?`${n.length} garage open`:"Garage closed"),alert:n.length>0,tap:()=>i(n[0]??t[0])});break}case"lights":{const t=l.entities?l.entities.filter(e=>"on"===o(e)?.state):Be(e,a);s.push({key:r,icon:l.icon??(t.length?"mdi:lightbulb-group":"mdi:lightbulb-group-off-outline"),text:l.name??`${t.length} lights on`,color:t.length?"var(--gl-amber)":void 0,tap:t.length?()=>i(t[0]):void 0});break}case"climate":{const t=l.entity??Ye(e,Fe(e,"climate",a)),n=t?o(t):void 0;if(!n)break;const c=We(n),d=n.attributes.hvac_action;s.push({key:r,icon:l.icon??("heating"===d?"mdi:fire":"cooling"===d?"mdi:snowflake":"mdi:thermostat"),text:l.name??`${void 0===c?"–":Math.round(c)}°${n.attributes.temperature?` · set ${Math.round(n.attributes.temperature)}°`:""}`,color:"heating"===d?"var(--gl-amber)":"cooling"===d?"var(--gl-cyan)":void 0,tap:()=>i(t)});break}case"media":{const t=c("media_player",()=>Ze(e,Fe(e,"media_player",a))),n=t.filter(e=>"playing"===o(e)?.state),d=t.filter(e=>["paused","on","idle"].includes(o(e)?.state??"")),p=n[0]??d[0];if(!p)break;const h=o(p);s.push({key:r,icon:l.icon??(n.length?"mdi:play-circle":"mdi:television-play"),text:l.name??h.attributes.media_title??h.attributes.app_name??`${Ke(e,p)} on`,color:"var(--gl-purple)",tap:()=>i(p)});break}case"vacuum":{const t=c("vacuum",()=>Fe(e,"vacuum",a)).filter(e=>o(e));if(!t.length)break;const n=t.filter(e=>["cleaning","returning"].includes(o(e).state)),d=t.filter(e=>"error"===o(e).state),p=d[0]??n[0]??t[0],h=o(p).state.replace(/_/g," ");s.push({key:r,icon:l.icon??"mdi:robot-vacuum",text:l.name??(d.length?"Vacuum stuck":h.charAt(0).toUpperCase()+h.slice(1)),alert:d.length>0,color:n.length?"var(--gl-cyan)":void 0,tap:()=>i(p)});break}case"printer":{const t=l.entity??Object.keys(e.states).find(e=>e.endsWith("_print_progress")&&!a.includes(e));if(!t)break;const n=o(t.replace(/_print_progress$/,"_print_status"))?.state,c=Ne(o(t)),d=n?["running","prepare","pause","printing"].includes(n):!!c,p=d?`Printing ${Math.round(c??0)}%`:"finish"===n?"Print done":"failed"===n?"Print failed":"Printer idle";s.push({key:r,icon:l.icon??"mdi:printer-3d-nozzle",text:l.name??p,alert:"failed"===n,color:d?"var(--gl-cyan)":void 0,tap:()=>i(t)});break}case"latency":{const e=l.entity,t=e?Ne(o(e)):void 0;if(!e||void 0===t)break;s.push({key:r,icon:l.icon??"mdi:access-point-network",text:l.name??`${Math.round(t)} ms`,alert:t>150,tap:()=>i(e)});break}case"entity":{const e=l.entity,t=e?o(e):void 0;if(!t)break;const n=t.attributes.unit_of_measurement?` ${t.attributes.unit_of_measurement}`:"";s.push({key:r,icon:l.icon??t.attributes.icon??"mdi:"+("sensor"===Se(e)?"gauge":"toggle-switch"),text:l.name??`${t.state}${n}`,tap:()=>i(e)});break}case"area":{const t=l.area?e.areas?.[l.area]:void 0;if(!t&&!l.name)break;const i=l.path??l.area??"";s.push({key:r,icon:l.icon??Xe(e,l.area,"mdi:texture-box"),text:l.name??t.name,active:!!i&&location.pathname.endsWith(`/${i.replace(/^\//,"")}`),tap:()=>n(i)});break}}}return s}(this.hass,this._config,e=>Ae(this,e),this._go);return e.length?I`<div class="row" role="list">
      ${e.map(e=>I`<button
          class="chip ${e.alert?"alert":""} ${e.active?"active":""}"
          role="listitem"
          @click=${e.tap}
          ?disabled=${!e.tap}
          aria-current=${e.active?"page":"false"}
        >
          <ha-icon .icon=${e.icon} style=${e.color?`color:${e.color}`:""}></ha-icon><span>${e.text}</span>
        </button>`)}
    </div>`:q}}Nt.styles=[de,r`
      .row {
        display: flex;
        flex-wrap: nowrap;
        gap: 8px;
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
        height: 40px;
        padding: 0 14px;
        border: none;
        border-radius: 10px;
        background: var(--gl-card);
        color: var(--gl-text);
        font: 600 13px var(--gl-font);
        cursor: pointer;
        white-space: nowrap;
        max-width: 240px;
      }
      .chip span {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .chip:disabled {
        cursor: default;
      }
      .chip ha-icon {
        --mdc-icon-size: 18px;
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
      .chip:focus-visible {
        outline: 2px solid var(--gl-primary);
        outline-offset: 2px;
      }
    `],customElements.define("glowline-chips-card",Nt),Ue("glowline-chips-card","Glowline Chips","Status chips: people, locks, garage, lights, climate, media and more.");class Tt extends we{constructor(){super(...arguments),this._cards=[]}validate(e){if(!Array.isArray(e.cards))throw new Error("Set cards to a list of cards.")}getCardSize(){return Math.max(1,2*Math.ceil((this._config?.cards.length??1)/2))}getGridOptions(){return{columns:"full"}}willUpdate(e){const t=JSON.stringify(this._config?.cards);if(this._config&&t!==this._built&&(this._built=t,this._build()),e.has("hass"))for(const e of this._cards)e.hass=this.hass}async _build(){const e=await je();e&&(this._cards=this._config.cards.map(t=>{const i=e.createCardElement(t);return i.hass=this.hass,i.addEventListener("ll-rebuild",e=>{e.stopPropagation(),this._built=void 0,this.requestUpdate()}),i}))}render(){if(!this._config)return q;const e=this._config;return I`${e.title?I`<div class="head">${e.icon?I`<ha-icon .icon=${e.icon}></ha-icon>`:q}<span>${e.title}</span></div>`:q}
      <div class="grid" style="--min:${e.min_width??160}px;--gap:${e.gap??12}px;--fill:${e.fit?"auto-fit":"auto-fill"}">${this._cards}</div>`}}Tt.styles=[de,r`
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
    `],be([_e()],Tt.prototype,"_cards",void 0),customElements.define("glowline-grid-card",Tt),Ue("glowline-grid-card","Glowline Grid","Auto-fill grid of cards with an optional section title.");const jt={grid_options:{columns:"full"}},Ut=(e,t)=>({type:"heading",heading:e,icon:t,heading_style:"title"}),Ht=(e,t,i=24)=>({type:"custom:glowline-graph-card",name:e,hours_to_show:i,entities:t,...jt});function Lt(e,t){const i=e.entities?.[t],n=i?.area_id??(i?.device_id?e.devices?.[i.device_id]?.area_id:void 0);return n?e.areas?.[n]?.name:void 0}function Rt(e,t){const i=t=>{const i=e.states[t]?.attributes??{};return i.event_id?`event|${i.event_id}`:i.opponent_abbr&&i.date?`${i.league}|${[i.team_abbr,i.opponent_abbr].sort().join("-")}|${i.date}`:`id|${t}`},n=t=>!!e.states[`input_text.${t.split(".")[1]}_last_3`],a=new Map;for(const e of t){const t=i(e),r=a.get(t);(!r||!n(r)&&n(e))&&a.set(t,e)}const r=new Set(a.values());return t.filter(e=>r.has(e))}const Dt=e=>({type:"custom:glowline-media-card",entity:e,...jt});function Gt(e,t){const i=e.entities?.[t],n=i?.device_id?e.devices?.[i.device_id]:void 0;return n?.model?{name:[n.manufacturer,n.model].filter(Boolean).join(" ")}:{}}const Wt=["heat","cool","heat_cool","auto","dry","fan_only","off"];function It(e,t){const i=Se(t),n=["lock","cover","switch","input_boolean"].includes(i),a="lock"===i?[{type:"lock-commands"}]:"cover"===i?[{type:"cover-open-close"}]:"vacuum"===i?[{type:"vacuum-commands",commands:["start_pause","stop","return_home"]}]:"fan"===i&&void 0!==e.states[t]?.attributes.percentage?[{type:"fan-speed"}]:"climate"===i?[{type:"target-temperature"}]:[];return{type:"tile",entity:t,...a.length?{features:a,features_position:"bottom",vertical:!1}:{},grid_options:{columns:n?6:"full"}}}function Bt(e,t){const i=t.hidden_areas??[];if(t.areas?.length)return t.areas.filter(t=>e.areas?.[t]&&!i.includes(t));const n=t=>{const i=e.areas[t].floor_id;return i?e.floors?.[i]?.level??0:999};return Object.keys(e.areas??{}).filter(n=>!i.includes(n)&&(i=>Pe(e,i,t.hidden_entities).some(t=>["light","switch","media_player","climate","fan","cover","lock","camera","vacuum"].includes(Se(t))||"sensor"===Se(t)&&["temperature","humidity"].includes(Me(e.states[t])??"")))(n)).sort((t,i)=>n(t)-n(i)||e.areas[t].name.localeCompare(e.areas[i].name))}function Ft(e,t,i){const n=et(e),a=t.filter(t=>!n.has(t)&&"unavailable"!==e.states[t]?.state),r=a.filter(e=>"climate"===Se(e)),s=tt(e,a,e=>["climate","fan"].includes(Se(e))),o=a.filter(e=>"fan"===Se(e)||"switch"===Se(e)&&/heater|fan/i.test(e)&&!s.has(e)),l=[],c=Ye(e,r);c&&l.push(function(e,t){const i=e.states[t]?.attributes.hvac_modes??[],n=Wt.filter(e=>i.includes(e));return{type:"thermostat",entity:t,...n.length>1?{features:[{type:"climate-hvac-modes",hvac_modes:n}]}:{},...jt}}(e,c));for(const t of r)t!==c&&l.push(It(e,t));for(const t of o)l.push(It(e,t));return i&&l.push(i),l}function qt(e,t){const i=t.hidden_entities??[],n=Oe(e,i).filter(t=>"unavailable"!==e.states[t].state),a=Bt(e,t),r=[],s={type:"custom:glowline-chips-card",hidden_entities:i.length?i:void 0,...jt};(t.latency_entities?.length||t.media_players?.length)&&(s.chips=[...["people","lock","garage","lights","climate","media","vacuum","printer"].map(e=>"media"===e&&t.media_players?.length?{type:e,entities:t.media_players}:{type:e}),...(t.latency_entities??[]).map(e=>({type:"latency",entity:e}))]),r.push({type:"grid",column_span:4,cards:[{type:"custom:glowline-hero-card",weather_entity:t.weather_entity,media_players:t.media_players,hidden_entities:i.length?i:void 0,...jt},s]});const o=[];a.length&&(o.push(Ut("Rooms","mdi:floor-plan")),o.push({type:"custom:glowline-grid-card",min_width:160,cards:a.map(e=>({type:"custom:glowline-room-card",area:e,navigation_path:e,hidden_entities:i.length?i:void 0})),...jt}));const l=(t.favorites??[]).filter(t=>e.states[t]);l.length&&o.push(Ut("Favorites","mdi:star-outline"),...function(e,t){const i=t.filter(e=>["scene","script"].includes(Se(e))),n=t.filter(e=>"light"===Se(e)),a=t.filter(t=>!i.includes(t)&&!n.includes(t)&&e.states[t]),r=[];i.length&&r.push({type:"custom:glowline-grid-card",min_width:150,cards:i.map(e=>({type:"custom:glowline-scene-card",entity:e,group:i.filter(e=>"scene"===Se(e))})),...jt}),n.length&&r.push({type:"custom:glowline-grid-card",min_width:160,cards:n.map(t=>({type:"custom:glowline-light-card",entity:t,name:Ke(e,t)})),...jt});for(const t of a)r.push(It(e,t));return r}(e,l)),o.length&&r.push({type:"grid",column_span:2,cards:o});const c=!1===t.game_day?[]:function(e,t){if(t.teams)return t.teams;const i=t.hidden_entities??[];return Oe(e,i).filter(t=>{if("sensor"!==Se(t))return!1;const i=e.entities?.[t],n=e.states[t].attributes;return"teamtracker"===i?.platform||void 0!==n.team_abbr&&void 0!==n.league&&void 0!==n.sport})}(e,t);c.length&&r.push({type:"grid",column_span:4,cards:[Ut("Game day","mdi:trophy-outline"),{type:"custom:glowline-grid-card",min_width:250,fit:!0,cards:Rt(e,c).map(e=>({type:"custom:glowline-game-card",entity:e})),...jt}]});const d=at(e,n),p=a.map(t=>d.find(i=>ze(e,i)===t)).filter(e=>!!e).slice(0,5).map(t=>({entity:t,name:Lt(e,t)}));p.length&&t.weather_entity&&e.states[t.weather_entity]&&p.push({entity:t.weather_entity,attribute:"temperature",name:"Outside"});const h=Ft(e,n,p.length?Ht("Temperatures · 24 h",p):void 0);h.length&&r.push({type:"grid",column_span:1,cards:[Ut("Climate","mdi:thermostat"),...h]});const u=qe(e,i),m=tt(e,n,e=>"vacuum"===Se(e)),g=n.filter(e=>"camera"===Se(e)&&!m.has(e)),f=Ve(e,i).filter(e=>n.includes(e)),b=[...g.slice(0,2).map(e=>({type:"picture-entity",entity:e,camera_view:"auto",show_state:!1,show_name:!1,...jt})),...[...f,...u].map(t=>It(e,t))];b.length&&r.push({type:"grid",column_span:1,cards:[Ut("Security","mdi:shield-home-outline"),...b]});const y=t.media_players?.filter(t=>e.states[t])??Ze(e,n,"home").slice(0,3);y.length&&r.push({type:"grid",column_span:1,cards:[Ut("Now playing","mdi:play-circle-outline"),...y.map(e=>Dt(e))]});const v=n.filter(e=>"vacuum"===Se(e)),x=n.filter(e=>e.endsWith("_print_progress")),_=[...v.map(t=>({...It(e,t),name:Ke(e,t)})),...x.map(t=>({type:"custom:glowline-printer-card",progress_entity:t,...Gt(e,t),...jt})),...t.latency_entities?.length?[Ht("Network · 6 h",t.latency_entities.slice(0,4),6)]:[]];return _.length&&r.push({type:"grid",column_span:1,cards:[Ut("Around the house","mdi:home-variant-outline"),..._]}),{title:"Home",path:"home",icon:"mdi:home",type:"sections",max_columns:4,dense_section_placement:!0,top_margin:!1,sections:r}}const Vt=["switch","cover","lock","fan","vacuum","input_boolean","humidifier"];function Yt(e,t,i){const n=t.hidden_entities??[],a=et(e),r=Pe(e,i,n).filter(t=>!["unavailable","unknown"].includes(e.states[t].state)&&(!a.has(t)||t.endsWith("_print_progress"))),s=e.areas[i],o=t=>Ke(e,t,i),l=e=>r.filter(t=>Se(t)===e),c=[],d=l("scene");c.push({type:"grid",column_span:3,cards:[{type:"custom:glowline-chips-card",chips:[{type:"area",name:"Home",icon:"mdi:home-variant",path:"home"},...Bt(e,t).map(e=>({type:"area",area:e,path:e}))],...jt},{type:"custom:glowline-room-card",area:i,variant:"banner",hidden_entities:n.length?n:void 0,...jt},...d.length?[{type:"custom:glowline-grid-card",min_width:140,cards:d.map(t=>{const i=o(t),n=e.states[t].attributes.icon??function(e){return it.find(([t])=>t.test(e))?.[1]}(i);return{type:"custom:glowline-scene-card",entity:t,name:i,...n?{icon:n}:{},group:d}}),...jt}]:[]]});const p=l("light");p.length&&c.push({type:"grid",column_span:2,cards:[Ut("Lights","mdi:lightbulb-group-outline"),{type:"custom:glowline-grid-card",min_width:160,cards:p.map(e=>({type:"custom:glowline-light-card",entity:e,name:o(e)})),...jt}]});const h=at(e,r)[0],u=((e,t,i)=>t.filter(t=>"sensor"===Se(t)&&Me(e.states[t])===i&&void 0!==Ne(e.states[t])))(e,r,"humidity")[0],m=[...h?[{entity:h,name:"Temperature",color:"#ff7a59"}]:[],...u?[{entity:u,name:"Humidity",color:"#38bdf8",...h?{y_axis:"secondary"}:{}}]:[]],g=Ft(e,r,m.length?Ht("Climate · 24 h",m):void 0);g.length&&c.push({type:"grid",column_span:1,cards:g});const f=Ze(e,l("media_player"),"room").slice(0,4).map(e=>Dt(e)),b=tt(e,r,e=>["climate","fan","media_player","vacuum","light","camera"].includes(Se(e))),y=[...l("camera").map(e=>({type:"picture-entity",entity:e,camera_view:"auto",show_state:!1,show_name:!1,...jt})),...r.filter(e=>Vt.includes(Se(e))&&"fan"!==Se(e)&&!b.has(e)).map(t=>({...It(e,t),name:o(t)})),...r.filter(e=>e.endsWith("_print_progress")).map(t=>({type:"custom:glowline-printer-card",progress_entity:t,...Gt(e,t),...jt}))],v=[...f.length?[Ut("Media","mdi:speaker"),...f]:[],...y.length?[Ut("Devices","mdi:devices"),...y]:[]];return v.length&&c.push({type:"grid",column_span:1,cards:v}),{title:s.name,path:i,icon:s.icon??void 0,type:"sections",max_columns:3,dense_section_placement:!0,top_margin:!1,subview:!0,sections:c}}class Jt extends HTMLElement{static async generate(e,t){return function(e,t){return{views:[qt(e,t),...Bt(e,t).map(i=>Yt(e,t,i))]}}(t,e)}static async getConfigElement(){return Le([{name:"areas",label:"Areas, in order (default: all areas)",selector:{area:{multiple:!0}}},{name:"hidden_areas",label:"Hide these areas",selector:{area:{multiple:!0}}},{name:"favorites",label:"Favorites (scenes, lights, anything)",selector:{entity:{multiple:!0}}},{name:"teams",label:"Teams (TeamTracker sensors; default: all)",selector:{entity:{multiple:!0,domain:"sensor",integration:"teamtracker"}}},{name:"game_day",label:"Show the game day section",selector:{boolean:{}}},{name:"weather_entity",label:"Weather",selector:{entity:{domain:"weather"}}},{name:"latency_entities",label:"Network latency sensors",selector:{entity:{multiple:!0,domain:"sensor"}}},{name:"hidden_entities",label:"Hide these entities",selector:{entity:{multiple:!0}}}])}}customElements.define("ll-strategy-dashboard-glowline",Jt);const Zt=window;Zt.customStrategies=Zt.customStrategies??[],Zt.customStrategies.push({type:"glowline",strategyType:"dashboard",name:"Glowline",description:"A glowing home view with one sub-view per area.",documentationURL:"https://github.com/NathanBland/glowline-dashboard"}),console.log("%c GLOWLINE %c 0.1.0 ","color:#10131f;background:#7dffbc;font-weight:700;border-radius:4px 0 0 4px","color:#7dffbc;background:#10131f;border-radius:0 4px 4px 0");

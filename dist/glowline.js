const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),n=new WeakMap;let a=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=n.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&n.set(i,t))}return t}toString(){return this.cssText}};const r=(t,...e)=>{const n=1===t.length?t[0]:e.reduce((e,i,n)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[n+1],t[0]);return new a(n,t,i)},s=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new a("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:o,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:p,getOwnPropertySymbols:d,getPrototypeOf:h}=Object,g=globalThis,m=g.trustedTypes,u=m?m.emptyScript:"",f=g.reactiveElementPolyfillSupport,b=(t,e)=>t,y={toAttribute(t,e){switch(e){case Boolean:t=t?u:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},v=(t,e)=>!o(t,e),x={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:v};Symbol.metadata??=Symbol("metadata"),g.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=x){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),n=this.getPropertyDescriptor(t,i,e);void 0!==n&&l(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){const{get:n,set:a}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:n,set(e){const r=n?.call(this);a?.call(this,e),this.requestUpdate(t,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??x}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const t=h(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const t=this.properties,e=[...p(t),...d(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(s(t))}else void 0!==t&&e.push(s(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,n)=>{if(e)i.adoptedStyleSheets=n.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of n){const n=document.createElement("style"),a=t.litNonce;void 0!==a&&n.setAttribute("nonce",a),n.textContent=e.cssText,i.appendChild(n)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,i);if(void 0!==n&&!0===i.reflect){const a=(void 0!==i.converter?.toAttribute?i.converter:y).toAttribute(e,i.type);this._$Em=t,null==a?this.removeAttribute(n):this.setAttribute(n,a),this._$Em=null}}_$AK(t,e){const i=this.constructor,n=i._$Eh.get(t);if(void 0!==n&&this._$Em!==n){const t=i.getPropertyOptions(n),a="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:y;this._$Em=n;const r=a.fromAttribute(e,t.type);this[n]=r??this._$Ej?.get(n)??r,this._$Em=null}}requestUpdate(t,e,i,n=!1,a){if(void 0!==t){const r=this.constructor;if(!1===n&&(a=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??v)(a,e)||i.useDefault&&i.reflect&&a===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:n,wrapped:a},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==a||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===n&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,n=this[e];!0!==t||this._$AL.has(e)||void 0===n||this.C(e,void 0,i,n)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[b("elementProperties")]=new Map,w[b("finalized")]=new Map,f?.({ReactiveElement:w}),(g.reactiveElementVersions??=[]).push("2.1.2");const _=globalThis,$=t=>t,k=_.trustedTypes,A=k?k.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+E,z=`<${C}>`,N=document,O=()=>N.createComment(""),P=t=>null===t||"object"!=typeof t&&"function"!=typeof t,T=Array.isArray,M="[ \t\n\f\r]",U=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,j=/-->/g,H=/>/g,R=RegExp(`>|${M}(?:([^\\s"'>=/]+)(${M}*=${M}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),D=/'/g,L=/"/g,I=/^(?:script|style|textarea|title)$/i,G=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),W=Symbol.for("lit-noChange"),B=Symbol.for("lit-nothing"),F=new WeakMap,q=N.createTreeWalker(N,129);function V(t,e){if(!T(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(e):e}const J=(t,e)=>{const i=t.length-1,n=[];let a,r=2===e?"<svg>":3===e?"<math>":"",s=U;for(let e=0;e<i;e++){const i=t[e];let o,l,c=-1,p=0;for(;p<i.length&&(s.lastIndex=p,l=s.exec(i),null!==l);)p=s.lastIndex,s===U?"!--"===l[1]?s=j:void 0!==l[1]?s=H:void 0!==l[2]?(I.test(l[2])&&(a=RegExp("</"+l[2],"g")),s=R):void 0!==l[3]&&(s=R):s===R?">"===l[0]?(s=a??U,c=-1):void 0===l[1]?c=-2:(c=s.lastIndex-l[2].length,o=l[1],s=void 0===l[3]?R:'"'===l[3]?L:D):s===L||s===D?s=R:s===j||s===H?s=U:(s=R,a=void 0);const d=s===R&&t[e+1].startsWith("/>")?" ":"";r+=s===U?i+z:c>=0?(n.push(o),i.slice(0,c)+S+i.slice(c)+E+d):i+E+(-2===c?e:d)}return[V(t,r+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),n]};class Y{constructor({strings:t,_$litType$:e},i){let n;this.parts=[];let a=0,r=0;const s=t.length-1,o=this.parts,[l,c]=J(t,e);if(this.el=Y.createElement(l,i),q.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(n=q.nextNode())&&o.length<s;){if(1===n.nodeType){if(n.hasAttributes())for(const t of n.getAttributeNames())if(t.endsWith(S)){const e=c[r++],i=n.getAttribute(t).split(E),s=/([.?@])?(.*)/.exec(e);o.push({type:1,index:a,name:s[2],strings:i,ctor:"."===s[1]?tt:"?"===s[1]?et:"@"===s[1]?it:X}),n.removeAttribute(t)}else t.startsWith(E)&&(o.push({type:6,index:a}),n.removeAttribute(t));if(I.test(n.tagName)){const t=n.textContent.split(E),e=t.length-1;if(e>0){n.textContent=k?k.emptyScript:"";for(let i=0;i<e;i++)n.append(t[i],O()),q.nextNode(),o.push({type:2,index:++a});n.append(t[e],O())}}}else if(8===n.nodeType)if(n.data===C)o.push({type:2,index:a});else{let t=-1;for(;-1!==(t=n.data.indexOf(E,t+1));)o.push({type:7,index:a}),t+=E.length-1}a++}}static createElement(t,e){const i=N.createElement("template");return i.innerHTML=t,i}}function K(t,e,i=t,n){if(e===W)return e;let a=void 0!==n?i._$Co?.[n]:i._$Cl;const r=P(e)?void 0:e._$litDirective$;return a?.constructor!==r&&(a?._$AO?.(!1),void 0===r?a=void 0:(a=new r(t),a._$AT(t,i,n)),void 0!==n?(i._$Co??=[])[n]=a:i._$Cl=a),void 0!==a&&(e=K(t,a._$AS(t,e.values),a,n)),e}class Z{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,n=(t?.creationScope??N).importNode(e,!0);q.currentNode=n;let a=q.nextNode(),r=0,s=0,o=i[0];for(;void 0!==o;){if(r===o.index){let e;2===o.type?e=new Q(a,a.nextSibling,this,t):1===o.type?e=new o.ctor(a,o.name,o.strings,this,t):6===o.type&&(e=new nt(a,this,t)),this._$AV.push(e),o=i[++s]}r!==o?.index&&(a=q.nextNode(),r++)}return q.currentNode=N,n}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,n){this.type=2,this._$AH=B,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=K(this,t,e),P(t)?t===B||null==t||""===t?(this._$AH!==B&&this._$AR(),this._$AH=B):t!==this._$AH&&t!==W&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>T(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==B&&P(this._$AH)?this._$AA.nextSibling.data=t:this.T(N.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,n="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=Y.createElement(V(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(e);else{const t=new Z(n,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=F.get(t.strings);return void 0===e&&F.set(t.strings,e=new Y(t)),e}k(t){T(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,n=0;for(const a of t)n===e.length?e.push(i=new Q(this.O(O()),this.O(O()),this,this.options)):i=e[n],i._$AI(a),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=$(t).nextSibling;$(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class X{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,n,a){this.type=1,this._$AH=B,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=a,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=B}_$AI(t,e=this,i,n){const a=this.strings;let r=!1;if(void 0===a)t=K(this,t,e,0),r=!P(t)||t!==this._$AH&&t!==W,r&&(this._$AH=t);else{const n=t;let s,o;for(t=a[0],s=0;s<a.length-1;s++)o=K(this,n[i+s],e,s),o===W&&(o=this._$AH[s]),r||=!P(o)||o!==this._$AH[s],o===B?t=B:t!==B&&(t+=(o??"")+a[s+1]),this._$AH[s]=o}r&&!n&&this.j(t)}j(t){t===B?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class tt extends X{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===B?void 0:t}}class et extends X{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==B)}}class it extends X{constructor(t,e,i,n,a){super(t,e,i,n,a),this.type=5}_$AI(t,e=this){if((t=K(this,t,e,0)??B)===W)return;const i=this._$AH,n=t===B&&i!==B||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,a=t!==B&&(i===B||n);n&&this.element.removeEventListener(this.name,this,i),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class nt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){K(this,t)}}const at=_.litHtmlPolyfillSupport;at?.(Y,Q),(_.litHtmlVersions??=[]).push("3.3.3");const rt=globalThis;class st extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const n=i?.renderBefore??e;let a=n._$litPart$;if(void 0===a){const t=i?.renderBefore??null;n._$litPart$=a=new Q(e.insertBefore(O(),t),t,void 0,i??{})}return a._$AI(t),a})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}}st._$litElement$=!0,st.finalized=!0,rt.litElementHydrateSupport?.({LitElement:st});const ot=rt.litElementPolyfillSupport;ot?.({LitElement:st}),(rt.litElementVersions??=[]).push("4.2.2");const lt=r`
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
`,ct=[255,184,108];function pt(t){const e=t?.attributes.rgb_color;return e&&3===e.length?Math.min(...e)>225?ct:e:ct}function dt(t){if(!t.length)return ct;const e=t.reduce((t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],[0,0,0]);return e.map(e=>Math.round(e/t.length))}const ht=t=>String(Math.round(10*t)/10),gt=(t,e=1)=>`rgba(${t[0]},${t[1]},${t[2]},${(t=>String(Math.round(1e3*t)/1e3))(e)})`,mt=t=>Math.max(0,Math.min(1,(t??255)/255));function ut(t,e,i,n){var a,r=arguments.length,s=r<3?e:null===n?n=Object.getOwnPropertyDescriptor(e,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,n);else for(var o=t.length-1;o>=0;o--)(a=t[o])&&(s=(r<3?a(s):r>3?a(e,i,s):a(e,i))||s);return r>3&&s&&Object.defineProperty(e,i,s),s}"function"==typeof SuppressedError&&SuppressedError;const ft={attribute:!0,type:String,converter:y,reflect:!1,hasChanged:v},bt=(t=ft,e,i)=>{const{kind:n,metadata:a}=i;let r=globalThis.litPropertyMetadata.get(a);if(void 0===r&&globalThis.litPropertyMetadata.set(a,r=new Map),"setter"===n&&((t=Object.create(t)).wrapped=!0),r.set(i.name,t),"accessor"===n){const{name:n}=i;return{set(i){const a=e.get.call(this);e.set.call(this,i),this.requestUpdate(n,a,t,!0,i)},init(e){return void 0!==e&&this.C(n,void 0,t,e),e}}}if("setter"===n){const{name:n}=i;return function(i){const a=this[n];e.call(this,i),this.requestUpdate(n,a,t,!0,i)}}throw Error("Unsupported decorator location: "+n)};function yt(t){return(e,i)=>"object"==typeof i?bt(t,e,i):((t,e,i)=>{const n=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),n?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function vt(t){return yt({...t,state:!0,attribute:!1})}class xt extends st{setConfig(t){if(!t)throw new Error("Invalid configuration");this.validate(t),this._config=t}validate(t){}getCardSize(){return 2}gesture(t,e){let i,n=!1;const a=()=>{void 0!==i&&window.clearTimeout(i),i=void 0};return{down:t=>{0===t.button&&(n=!1,e&&(i=window.setTimeout(()=>{n=!0,e()},500)))},up:()=>{a(),n||t(),n=!1},cancel:()=>{a(),n=!1},key:e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),t())}}}haptic(t="light"){this.dispatchEvent(new CustomEvent("haptic",{detail:t,bubbles:!0,composed:!0}))}}function wt(t,e,i={}){t.dispatchEvent(new CustomEvent(e,{detail:i,bubbles:!0,composed:!0}))}function _t(t){history.pushState(null,"",t),wt(window,"location-changed",{replace:!1})}function $t(t,e){wt(t,"hass-more-info",{entityId:e})}xt.styles=[lt],ut([yt({attribute:!1})],xt.prototype,"hass",void 0),ut([vt()],xt.prototype,"_config",void 0);const kt=t=>t.split(".",1)[0],At=t=>t.split(".",2)[1]??"";function St(t,e){return t.states[e]?.attributes.friendly_name??At(e).replace(/_/g," ")}function Et(t,e){const i=t.entities?.[e];if(i)return i.area_id?i.area_id:i.device_id?t.devices?.[i.device_id]?.area_id??void 0:void 0}function Ct(t,e=[]){return Object.keys(t.states).filter(i=>{if(e.includes(i))return!1;const n=t.entities?.[i];return!n||!n.hidden&&!n.entity_category})}function zt(t,e,i=[]){return Ct(t,i).filter(i=>Et(t,i)===e)}const Nt=t=>t?.attributes.device_class;function Ot(t){if(!t)return;const e=parseFloat(t.state);return Number.isFinite(e)?e:void 0}function Pt(t,e){const i=t.locale?.time_format,n="12"===i||"24"!==i&&void 0;return e.toLocaleTimeString(t.locale?.language||void 0,{hour:"numeric",minute:"2-digit",hour12:n})}async function Tt(){const t=window;return t.loadCardHelpers?t.loadCardHelpers():void 0}function Mt(t,e,i){const n=window;n.customCards=n.customCards||[],n.customCards.some(e=>e.type===t)||n.customCards.push({type:t,name:e,description:i,preview:!0,documentationURL:"https://github.com/NathanBland/glowline"})}class Ut extends st{constructor(){super(...arguments),this.schema=[],this._config={},this._ready=!1}setConfig(t){this._config=t}connectedCallback(){super.connectedCallback(),async function(){if(customElements.get("ha-form"))return;const t=await Tt(),e=t?.createCardElement({type:"entities",entities:[]});await(e?.constructor?.getConfigElement?.())}().then(()=>this._ready=!0)}render(){return this.hass&&this._ready?G`<ha-form
      .hass=${this.hass}
      .data=${this._config}
      .schema=${this.schema}
      .computeLabel=${t=>t.label??t.name}
      .computeHelper=${t=>t.helper}
      @value-changed=${this._changed}
    ></ha-form>`:B}_changed(t){t.stopPropagation();const e={...t.detail.value};for(const t of Object.keys(e))""!==e[t]&&void 0!==e[t]||delete e[t];this._config=e,wt(this,"config-changed",{config:e})}}function jt(t){const e=document.createElement("glowline-form-editor");return e.schema=t,e}Ut.styles=r`
    :host {
      display: block;
    }
  `,ut([yt({attribute:!1})],Ut.prototype,"hass",void 0),ut([yt({attribute:!1})],Ut.prototype,"schema",void 0),ut([vt()],Ut.prototype,"_config",void 0),ut([vt()],Ut.prototype,"_ready",void 0),customElements.get("glowline-form-editor")||customElements.define("glowline-form-editor",Ut);const Ht=["occupancy","motion","presence"],Rt=["door","garage_door","window","opening","moisture","smoke","gas","carbon_monoxide"];function Dt(t,e,i={}){const n=function(t,e,i={}){const n=e?zt(t,e,i.hidden_entities):[],a=t=>n.filter(e=>kt(e)===t),r=e=>a("sensor").find(i=>Nt(t.states[i])===e&&void 0!==Ot(t.states[i])),s=a("climate")[0];return{lights:i.lights??a("light"),temperature:i.temperature_entity??r("temperature")??s,humidity:i.humidity_entity??r("humidity"),occupancy:i.occupancy??a("binary_sensor").filter(e=>Ht.includes(Nt(t.states[e])??"")),media:i.media??a("media_player"),alerts:i.alerts??a("binary_sensor").filter(e=>Rt.includes(Nt(t.states[e])??""))}}(t,e,i),a=n.lights.filter(e=>"on"===t.states[e]?.state),r=a.length?a.reduce((e,i)=>e+mt(t.states[i].attributes.brightness),0)/a.length:0;return{lights:n.lights,on:a,rgb:dt(a.map(e=>pt(t.states[e]))),f:r,temperature:n.temperature,humidity:n.humidity,occupancy:n.occupancy,occupied:n.occupancy.some(e=>"on"===t.states[e]?.state),media:n.media,playing:n.media.some(e=>"playing"===t.states[e]?.state),alerts:n.alerts.filter(e=>"on"===t.states[e]?.state)}}function Lt(t){if(t){if("climate"===kt(t.entity_id)){const e=parseFloat(t.attributes.current_temperature);return Number.isFinite(e)?e:void 0}return Ot(t)}}const It=t=>{const e=t?Date.parse(t.state):NaN;return Number.isNaN(e)?0:e};function Gt(t,e=[]){return Ct(t,e).filter(e=>"light"===kt(e)&&"on"===t.states[e].state)}function Wt(t,e,i=[]){return Ct(t,i).filter(t=>kt(t)===e)}const Bt=(t,e=[])=>Wt(t,"cover",e).filter(e=>["garage","gate"].includes(Nt(t.states[e])??""));class Ft extends xt{static getConfigElement(){return jt([{name:"name",label:"Name in the greeting (default: your user name)",selector:{text:{}}},{name:"weather_entity",label:"Weather",selector:{entity:{domain:"weather"}}},{name:"temperature_entities",label:"Inside temperature (averaged)",selector:{entity:{multiple:!0,domain:["sensor","climate"]}}},{name:"locks",label:"Door locks",selector:{entity:{multiple:!0,domain:"lock"}}},{name:"garage_doors",label:"Garage doors",selector:{entity:{multiple:!0,domain:"cover"}}},{name:"media_players",label:"Media players",selector:{entity:{multiple:!0,domain:"media_player"}}}])}static getStubConfig(){return{type:"custom:glowline-hero-card"}}connectedCallback(){super.connectedCallback();const t=()=>{this.requestUpdate(),this._timer=window.setTimeout(t,6e4-Date.now()%6e4+50)};this._timer=window.setTimeout(t,6e4-Date.now()%6e4+50)}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._timer)}getCardSize(){return 5}getGridOptions(){return{columns:"full",min_columns:6}}render(){if(!this.hass||!this._config)return B;const t=this.hass,e=this._config,i=e.hidden_entities??[],n=new Date,a=n.getHours(),r=Pt(t,n),[s,o]=r.split(/\s(?=[AaPp]\.?[Mm])/),l=n.toLocaleDateString(t.locale?.language,{weekday:"long",month:"long",day:"numeric"}),c=e.name??t.user?.name?.split(" ")[0],p=e.weather_entity??Wt(t,"weather",i)[0],d=p?t.states[p]:void 0,h=t.states["sun.sun"],g="below_horizon"===h?.state,m=(d?.state??"").replace("partlycloudy","partly cloudy").replace("clear-night","clear").replace(/-/g," "),u=d?.attributes.temperature_unit??"°",f=Math.round(d?.attributes.temperature),b=Math.round(d?.attributes.wind_speed??0),y=h?"above_horizon"===h.state?{up:!1,at:h.attributes.next_setting}:{up:!0,at:h.attributes.next_rising}:void 0,v=Gt(t,i).length,x=e.locks??Wt(t,"lock",i),w=x.filter(e=>t.states[e]&&"locked"!==t.states[e].state).length,_=(e.garage_doors??Bt(t,i)).filter(e=>t.states[e]&&"closed"!==t.states[e].state).length,$=(e.temperature_entities??Wt(t,"climate",i).filter(e=>void 0!==Lt(t.states[e]))).map(e=>Lt(t.states[e])).filter(t=>void 0!==t),k=$.length?Math.round($.reduce((t,e)=>t+e,0)/$.length):void 0,A=(e.media_players??Wt(t,"media_player",i)).map(e=>t.states[e]).find(t=>"playing"===t?.state),S=[G`<span class="bit amb"
        ><span>${v?G`<b>${v}</b> light${1===v?"":"s"} on`:"All lights off"}</span></span
      >`];if(x.length&&S.push(w?G`<span class="bit bad"><span><em>${1===w?"A door is":`${w} doors are`} unlocked</em></span></span>`:G`<span class="bit ok"><span>Doors locked</span></span>`),(e.garage_doors??Bt(t,i)).length&&S.push(_?G`<span class="bit bad"><span><em>${_} garage door${1===_?"":"s"} open</em></span></span>`:G`<span class="bit ok"><span>Garage closed</span></span>`),void 0!==k&&S.push(G`<span class="bit cool"><span><b>${k}°</b> inside</span></span>`),A){const t=A.attributes.media_title??A.attributes.app_name;S.push(G`<span class="bit vio"><span>${t?G`Playing <b>${t}</b>`:"TV on"}</span></span>`)}return G`<ha-card>
      <div class="wrap">
        <div class="hero" style="--hue:${function(t){return t<6?"150,120,255":t<11?"255,170,90":t<17?"70,190,255":t<21?"255,110,160":"130,110,255"}(a)}">
          <div class="blob b1"></div>
          <div class="blob b2"></div>
          <div class="when">
            <div class="date">${l}</div>
            <div class="greet">${function(t){return t<5?"Good night":t<12?"Good morning":t<17?"Good afternoon":t<22?"Good evening":"Good night"}(a)}${c?`, ${c}`:""}</div>
            <div class="clock">${s}<span>${o??""}</span></div>
          </div>
          ${d?G`<div class="wx clickable" @click=${()=>$t(this,d.entity_id)}>
                <div class="wnow">
                  <ha-icon class="wicon" .icon=${function(t,e){return`mdi:${{"clear-night":"weather-night",cloudy:"weather-cloudy",fog:"weather-fog",hail:"weather-hail",lightning:"weather-lightning","lightning-rainy":"weather-lightning-rainy",partlycloudy:e?"weather-night-partly-cloudy":"weather-partly-cloudy",pouring:"weather-pouring",rainy:"weather-rainy",snowy:"weather-snowy","snowy-rainy":"weather-snowy-rainy",sunny:e?"weather-night":"weather-sunny",windy:"weather-windy","windy-variant":"weather-windy-variant",exceptional:"alert-circle-outline"}[t]??"weather-cloudy"}`}(d.state,g)}></ha-icon>
                  <div class="wtemp">${Number.isNaN(f)?"–":f}<sup>${u}</sup></div>
                </div>
                <div class="wdesc">
                  <div class="wcond">${m||"Weather"}</div>
                  <div class="wmeta">
                    <span><ha-icon icon="mdi:water-percent"></ha-icon>${d.attributes.humidity??"–"}%</span>
                    <span><ha-icon icon="mdi:weather-windy"></ha-icon>${b} ${d.attributes.wind_speed_unit??""}</span>
                    ${y?.at?G`<span
                          ><ha-icon .icon=${y.up?"mdi:weather-sunset-up":"mdi:weather-sunset-down"}></ha-icon
                          >${Pt(t,new Date(y.at))}</span
                        >`:B}
                  </div>
                </div>
              </div>`:B}
          <div class="summary">${S}</div>
        </div>
      </div>
    </ha-card>`}}Ft.styles=[lt,r`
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
    `],customElements.define("glowline-hero-card",Ft),Mt("glowline-hero-card","Glowline Hero","Greeting, big clock, weather and a home summary.");class qt extends xt{constructor(){super(...arguments),this._open=()=>{const t=this._config,e=t.navigation_path??(t.area?t.area:void 0);e&&(this.haptic("light"),_t(e.startsWith("/")?e:`${location.pathname.replace(/\/[^/]*$/,"")}/${e}`))},this._lightsOff=()=>{const t=Dt(this.hass,this._config.area,this._config);t.on.length&&(!1===this._config.confirm_hold||confirm(`Turn off the ${this._name} lights?`))&&(this.haptic("warning"),this.hass.callService("light","turn_off",{entity_id:t.on}))}}static getConfigElement(){return jt([{name:"area",label:"Area",selector:{area:{}}},{type:"grid",name:"",schema:[{name:"name",label:"Name",selector:{text:{}}},{name:"icon",label:"Icon",selector:{icon:{}}}]},{name:"variant",label:"Style",selector:{select:{mode:"dropdown",options:[{value:"tile",label:"Tile"},{value:"banner",label:"Banner (room header)"}]}}},{name:"navigation_path",label:"Open on tap (default: the area's view)",selector:{text:{}}},{type:"expandable",name:"",title:"Entities (default: from the area)",schema:[{name:"lights",label:"Lights",selector:{entity:{multiple:!0,domain:"light"}}},{name:"temperature_entity",label:"Temperature",selector:{entity:{domain:["sensor","climate"]}}},{name:"humidity_entity",label:"Humidity",selector:{entity:{domain:"sensor"}}},{name:"occupancy",label:"Occupancy / motion",selector:{entity:{multiple:!0,domain:"binary_sensor"}}},{name:"media",label:"Media players",selector:{entity:{multiple:!0,domain:"media_player"}}},{name:"alerts",label:"Alerts (doors, leaks)",selector:{entity:{multiple:!0,domain:"binary_sensor"}}}]},{name:"confirm_hold",label:"Ask before hold turns the lights off",selector:{boolean:{}}}])}static getStubConfig(t){return{type:"custom:glowline-room-card",area:t?Object.keys(t.areas??{})[0]:void 0}}validate(t){if(!t.area&&!t.lights)throw new Error("Set an area (or a list of lights).")}getCardSize(){return"banner"===this._config?.variant?3:2}getGridOptions(){return"banner"===this._config?.variant?{columns:"full"}:{columns:6,rows:2,min_rows:2}}get _name(){const t=this._config;return t.name??(t.area&&this.hass?.areas?.[t.area]?.name)??"Room"}get _icon(){const t=this._config;return t.icon??(t.area&&this.hass?.areas?.[t.area]?.icon)??"mdi:sofa-outline"}render(){return this.hass&&this._config?"banner"===this._config.variant?this._banner():this._tile():B}_climate(t){const e=Lt(t.temperature?this.hass.states[t.temperature]:void 0),i=Ot(t.humidity?this.hass.states[t.humidity]:void 0);return{t:void 0===e?void 0:Math.round(e),h:void 0===i?void 0:Math.round(i)}}_tile(){const t=Dt(this.hass,this._config.area,this._config),e=t.on.length,{t:i,h:n}=this._climate(t),a=this.gesture(this._open,this._lightsOff),r=t.alerts.map(t=>St(this.hass,t));return G`<ha-card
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
      <div class="room ${e?"lit":""}" style="--rgb:${t.rgb.join(",")};--f:${t.f.toFixed(3)}">
        <div class="glow"></div>
        <div class="top">
          <div class="ic"><ha-icon .icon=${this._icon}></ha-icon></div>
          <div class="badges">
            ${r.length?G`<span class="al" title=${r.join(", ")}>${1===r.length?"Open":`${r.length} open`}</span>`:B}
            ${t.playing?G`<span class="pl"><ha-icon icon="mdi:play"></ha-icon></span>`:B}
            ${t.occupied?G`<span class="occ" title="Occupied"></span>`:B}
          </div>
        </div>
        <div class="name">${this._name}</div>
        <div class="stat">
          <span class="lt">${t.lights.length?e?G`<b>${e}</b> on`:"Lights off":""}</span>
        </div>
        <div class="cl">
          ${void 0!==i?G`<span><ha-icon icon="mdi:thermometer"></ha-icon>${i}°</span>`:B}
          ${void 0!==n?G`<span><ha-icon icon="mdi:water-percent"></ha-icon>${n}%</span>`:B}
        </div>
      </div>
    </ha-card>`}_banner(){const t=Dt(this.hass,this._config.area,this._config),{t:e,h:i}=this._climate(t),n=t.on.length?t.rgb.join(","):this._config.accent??"120,140,170";return G`<ha-card>
      <div class="bn" style="--rgb:${n}">
        <div class="bg"></div>
        <div class="bic"><ha-icon .icon=${this._icon}></ha-icon></div>
        <div class="tx"><div class="kick">Room</div><div class="nm">${this._name}</div></div>
        <div class="facts">
          ${t.lights.length?G`<div class="f">
                <ha-icon icon="mdi:lightbulb-group"></ha-icon><b>${t.on.length}</b><span>of ${t.lights.length} lights on</span>
              </div>`:B}
          ${void 0!==e?G`<div class="f"><ha-icon icon="mdi:thermometer"></ha-icon><b>${e}°</b><span>temperature</span></div>`:B}
          ${void 0!==i?G`<div class="f"><ha-icon icon="mdi:water-percent"></ha-icon><b>${i}%</b><span>humidity</span></div>`:B}
          ${t.occupancy.length?G`<div class="f">
                <ha-icon .icon=${t.occupied?"mdi:motion-sensor":"mdi:motion-sensor-off"}></ha-icon
                ><b>${t.occupied?"Occupied":"Empty"}</b><span>presence</span>
              </div>`:B}
        </div>
      </div>
    </ha-card>`}}qt.styles=[lt,r`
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
    `],customElements.define("glowline-room-card",qt),Mt("glowline-room-card","Glowline Room","Room tile with brightness-scaled neon, badges and climate.");class Vt extends xt{constructor(){super(...arguments),this._toggle=()=>{this.haptic("light"),this.hass.callService("light","toggle",{entity_id:this._config.entity})},this._slide=t=>{this._drag=Number(t.target.value)},this._commit=t=>{const e=Number(t.target.value);this._drag=void 0,this.hass.callService("light","turn_on",{entity_id:this._config.entity,brightness_pct:e})}}static getConfigElement(){return jt([{name:"entity",label:"Light",required:!0,selector:{entity:{domain:"light"}}},{type:"grid",name:"",schema:[{name:"name",label:"Name",selector:{text:{}}},{name:"icon",label:"Icon",selector:{icon:{}}}]}])}static getStubConfig(t){return{type:"custom:glowline-light-card",entity:(t?Object.keys(t.states).find(t=>t.startsWith("light.")):void 0)??"light.example"}}validate(t){if(!t.entity||"light"!==kt(t.entity))throw new Error("Set entity to a light.")}getCardSize(){return 2}getGridOptions(){return{columns:6,rows:2,min_columns:4}}render(){if(!this.hass||!this._config)return B;const t=this.hass.states[this._config.entity],e=this._config.name??St(this.hass,this._config.entity);if(!t)return G`<ha-card><div class="row muted">${e}: not found</div></ha-card>`;const i="on"===t.state,n=mt(t.attributes.brightness),a=this._drag??(i?Math.max(1,Math.round(100*n)):0),r=(t.attributes.supported_color_modes??[]).some(t=>"onoff"!==t),s=pt(t),o=this.gesture(this._toggle,()=>$t(this,this._config.entity));return G`<ha-card style=${i?function(t,e){return`background:linear-gradient(145deg, ${gt(t,.05+.2*e)} 0%, ${gt(t,.02+.06*e)} 55%, color-mix(in srgb, var(--primary-text-color) 9%, transparent) 100%);box-shadow:inset 0 0 0 1px ${gt(t,.35+.55*e)}, 0 0 ${ht(3+15*e)}px ${ht(2*e-3)}px ${gt(t,.15+.5*e)}, 0 0 ${ht(6+40*e)}px -10px ${gt(t,.1+.55*e)};--gl-rgb:${t.join(",")};`}(s,void 0!==this._drag?a/100:n):""} class=${i?"on":""}>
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
        <div class="ic"><ha-icon .icon=${this._config.icon??t.attributes.icon??(i?"mdi:lightbulb":"mdi:lightbulb-outline")}></ha-icon></div>
        <div class="tx">
          <div class="nm ellipsis">${e}</div>
          <div class="st muted">${"unavailable"===t.state?"Unavailable":i?r?`${a}%`:"On":"Off"}</div>
        </div>
      </div>
      ${r?G`<input
            class="slider"
            type="range"
            min="1"
            max="100"
            .value=${String(a||1)}
            aria-label=${`${e} brightness`}
            @input=${this._slide}
            @change=${this._commit}
          />`:B}
    </ha-card>`}}Vt.styles=[lt,r`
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
      .slider:focus-visible {
        outline: 2px solid var(--gl-primary);
        outline-offset: 2px;
      }
    `],ut([vt()],Vt.prototype,"_drag",void 0),customElements.define("glowline-light-card",Vt),Mt("glowline-light-card","Glowline Light","Light tile with a brightness slider and the alive neon.");class Jt extends xt{constructor(){super(...arguments),this._run=()=>{this.haptic("success");const t=kt(this._config.entity);this.hass.callService(t,"turn_on",{entity_id:this._config.entity})}}static getConfigElement(){return jt([{name:"entity",label:"Scene or script",required:!0,selector:{entity:{domain:["scene","script"]}}},{type:"grid",name:"",schema:[{name:"name",label:"Label",selector:{text:{}}},{name:"icon",label:"Icon",selector:{icon:{}}}]},{name:"group",label:"Group (the newest scene here is highlighted; default: scenes in the same area)",selector:{entity:{multiple:!0,domain:"scene"}}},{name:"accent",label:"Highlight color (r,g,b)",selector:{text:{}}}])}static getStubConfig(t){return{type:"custom:glowline-scene-card",entity:(t?Object.keys(t.states).find(t=>t.startsWith("scene.")):void 0)??"scene.example"}}validate(t){if(!t.entity)throw new Error("Set entity to a scene.")}getCardSize(){return 1}getGridOptions(){return{columns:6,rows:1}}_group(){const t=this._config;if(t.group?.length)return t.group;const e=Et(this.hass,t.entity);return e?zt(this.hass,e).filter(t=>"scene"===kt(t)):[t.entity]}render(){if(!this.hass||!this._config)return B;const t=this._config,e="scene"===kt(t.entity)&&function(t,e,i,n=Date.now()){const a=It(t.states[e]);return!(!a||n-a>=432e5)&&i.every(i=>i===e||It(t.states[i])<=a)}(this.hass,t.entity,this._group()),i=this.gesture(this._run);return G`<ha-card>
      <div
        class="sc clickable ${e?"on":""}"
        style="--acc:${t.accent??"125,180,255"}"
        tabindex="0"
        role="button"
        aria-pressed=${e?"true":"false"}
        @pointerdown=${i.down}
        @pointerup=${i.up}
        @pointerleave=${i.cancel}
        @keydown=${i.key}
      >
        <ha-icon .icon=${t.icon??this.hass.states[t.entity]?.attributes.icon??"mdi:palette-outline"}></ha-icon>
        <span class="ellipsis">${t.name??St(this.hass,t.entity)}</span>
      </div>
    </ha-card>`}}Jt.styles=[lt,r`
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
    `],customElements.define("glowline-scene-card",Jt),Mt("glowline-scene-card","Glowline Scene","Scene button that highlights the newest scene in its group.");const Yt=t=>new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime();const Kt=(t,e)=>`https://a.espncdn.com/i/teamlogos/${t.toLowerCase()}/500/${e.toLowerCase()}.png`;function Zt(t,e="136,136,136"){let i=(t??"").replace("#","").trim();if(3===i.length&&(i=[...i].map(t=>t+t).join("")),!/^[0-9a-f]{6}$/i.test(i))return e;const n=parseInt(i,16);return`${n>>16&255},${n>>8&255},${255&n}`}class Qt extends xt{constructor(){super(...arguments),this._fetched=[],this._loading=!1}static getConfigElement(){return jt([{name:"entity",label:"TeamTracker sensor",required:!0,selector:{entity:{domain:"sensor",integration:"teamtracker"}}},{name:"name",label:"Team name (shown when there is no game)",selector:{text:{}}},{name:"colors",label:"Background colors, e.g. #1d428a, #c8102e (default: team colors)",selector:{text:{}}},{name:"last3",label:"Show the last 3 results",selector:{boolean:{}}},{name:"last3_entity",label:"Last 3 helper (optional; default: fetched from ESPN)",selector:{entity:{domain:"input_text"}}},{name:"jellyfin_entity",label:"Jellyfin next-channel sensor (optional)",selector:{entity:{domain:"sensor"}}}])}static getStubConfig(t){return{type:"custom:glowline-game-card",entity:(t?Object.keys(t.states).find(e=>e.startsWith("sensor.")&&t.states[e].attributes.team_abbr):void 0)??"sensor.example_team"}}validate(t){if(!t.entity)throw new Error("Set entity to a TeamTracker sensor.")}getCardSize(){return 4}getGridOptions(){return{columns:6,min_columns:6,rows:4}}updated(){this._maybeFetch()}_colors(t){const e=this._config.colors,i=Array.isArray(e)?e:"string"==typeof e?e.split(","):t.team_colors??[];return[Zt(i[0],"51,51,68"),Zt(i[1],"153,153,170")]}async _maybeFetch(){const t=this._config;if(!this.hass||!1===t.last3||t.last3_entity||this._loading)return;const e=this.hass.states[t.entity],i=e?.attributes??{},n=function(t,e){if(!t||!e)return;const i={NCAAF:"college-football",NCAAM:"mens-college-basketball",NCAAW:"womens-college-basketball",NCAAVB:"college-volleyball",WNBA:"wnba"}[e.toUpperCase()]??e.toLowerCase();return`${t.toLowerCase()}/${i}`}(i.sport,i.league);if(!e||!n||!i.team_abbr)return;const a="glowline-last3:"+t.entity,r=`${e.state}|${i.date??""}`;let s;try{s=JSON.parse(localStorage.getItem(a)??"null")??void 0}catch{s=void 0}if(s&&this._fetched!==s.games&&JSON.stringify(this._fetched)!==JSON.stringify(s.games)&&(this._fetched=s.games),function(t,e,i,n){return!t||"IN"!==e&&"POST"!==e&&("PRE"===e&&t.stamp!==i||n-t.at>432e5)}(s,e.state,r,Date.now())){this._loading=!0;try{const t=`https://site.api.espn.com/apis/site/v2/sports/${n}/teams/${encodeURIComponent(i.team_abbr.toLowerCase())}/schedule`,e=await fetch(t);if(!e.ok)throw new Error(String(e.status));const s=function(t,e){const i=t?.events??[],n=e.toUpperCase(),a=i.map(t=>({ev:t,c:t?.competitions?.[0]})).filter(({c:t})=>t?.status?.type?.completed).sort((t,e)=>Date.parse(t.c.date??t.ev.date)-Date.parse(e.c.date??e.ev.date)),r=[];for(const{ev:t,c:e}of a){const i=e.competitors??[],a=i.find(t=>t?.team?.abbreviation?.toUpperCase()===n),s=i.find(t=>t!==a);if(!a||!s)continue;const o=t=>String(t?.score?.displayValue??t?.score?.value??t?.score??""),l=new Date(e.date??t.date);r.push({win:!0===a.winner||void 0===a.winner&&Number(o(a))>Number(o(s)),ours:o(a),theirs:o(s),atHome:"home"===a.homeAway,opp:s.team?.abbreviation??"?",date:`${l.getMonth()+1}/${l.getDate()}`,logo:s.team?.logos?.[0]?.href??s.team?.logo})}return r.slice(-3)}(await e.json(),i.team_abbr),o={stamp:r,at:Date.now(),games:s};localStorage.setItem(a,JSON.stringify(o)),this._fetched=s}catch{s&&localStorage.setItem(a,JSON.stringify({...s,at:Date.now()}))}finally{this._loading=!1}}}_last3(t){const e=this._config;return!1===e.last3?[]:e.last3_entity?(i=this.hass.states[e.last3_entity]?.state,n=t.league,!i||["unknown","unavailable"].includes(i)?[]:i.split("|").map(t=>t.split(",").map(t=>t.trim())).filter(t=>t.length>=5&&/^[WLT]$/i.test(t[0])).map(t=>({win:"W"===t[0].toUpperCase(),ours:t[1],theirs:t[2],atHome:"vs"===t[3],opp:t[4],date:t[5]??"",logo:n?Kt(n,t[4]):void 0})).slice(-3)):this._fetched;var i,n}render(){if(!this.hass||!this._config)return B;const t=this.hass,e=t.states[this._config.entity],i=e?.attributes??{},n=e?.state??"NOT_FOUND",[a,r]=this._colors(i),s="home"===i.team_homeaway,o=i.date?new Date(i.date):void 0,l=new Date,c=function(t,e,i){if("PRE"!==t||!e)return!1;const n=(e.getTime()-i.getTime())/36e5;return n<3&&n>-1}(n,o,l),p=parseInt(i.team_score),d=parseInt(i.opponent_score),h=(t,e)=>t?G`<img src=${t} alt=${e??""} loading="lazy" />`:G`<div class="ph">${e??"?"}</div>`;let g,m,u=B;if("IN"===n){g=G`<span class="pill live">LIVE</span>`,m=G`<div class="score">
          <b class=${p>d?"lead":""}>${Number.isNaN(p)?0:p}</b><i>–</i
          ><b class=${d>p?"lead":""}>${Number.isNaN(d)?0:d}</b>
        </div>
        <div class="clk">${i.clock??""}</div>`;const t=parseFloat(i.team_win_probability);u=Number.isNaN(t)?G`<div class="sub">${(i.last_play??i.down_distance_text??"").slice(0,110)}</div>`:G`<div class="wp"><span style="width:${Math.round(100*t)}%"></span></div>
            <div class="sub">${Math.round(100*t)}% win probability${i.last_play?` · ${String(i.last_play).slice(0,80)}`:""}</div>`}else if("POST"===n){const t=!0===i.team_winner||!1!==i.team_winner&&p>d;g=G`<span class="pill res ${t?"w":"l"}">${t?"WIN":"LOSS"}</span>`,m=G`<div class="score fin">
          <b class=${t?"lead":""}>${Number.isNaN(p)?"–":p}</b><i>–</i
          ><b class=${t?"":"lead"}>${Number.isNaN(d)?"–":d}</b>
        </div>
        <div class="clk">Final</div>`,u=G`<div class="sub">${i.venue??""}</div>`}else"PRE"===n?(g=c?G`<span class="pill soon">STARTS SOON</span>`:G`<span class="pill kick">${i.kickoff_in??""}</span>`,m=G`<div class="vs">${s?"vs":"@"}</div>`,u=G`<div class="sub">${[i.venue,i.odds].filter(Boolean).join(" · ")}</div>`):(g=G`<span class="pill kick">${"BYE"===n?"Bye week":"No game scheduled"}</span>`,m=G`<div class="vs">–</div>`);const f=this._config.jellyfin_entity??`sensor.jellyfin_next_channel_${At(this._config.entity)}`,b=t.states[f],y=b&&!["unknown","unavailable","none",""].includes(b.state)&&"POST"!==n,v=String(i.tv_network??"").split("/").slice(0,2).join(" · "),x=y?G`<div
          class="tv jf"
          title=${`${b.attributes.channel_name_raw??b.state}${b.attributes.program_name?` · ${b.attributes.program_name}`:""}`}
        >
          <ha-icon icon="mdi:television-classic"></ha-icon><span class="cn">${b.state}</span>${b.attributes.channel_number?G`<u>${b.attributes.channel_number}</u>`:B}<em>Jellyfin</em>
        </div>`:v&&"POST"!==n?G`<div class="tv"><ha-icon icon="mdi:television-classic"></ha-icon><span>${v}</span></div>`:B,w=this._last3(i);return G`<ha-card class="clickable" @click=${()=>$t(this,this._config.entity)}>
      <div class="g ${n.toLowerCase()}" style="--c1:${a};--c2:${r}">
        <div class="bg"></div>
        <div class="hd"><span class="lg">${i.league??""}</span>${g}</div>
        <div class="mu">
          <div class="tm">
            ${h(i.team_logo,i.team_abbr)}
            <div class="nm">${i.team_name??this._config.name??""}</div>
            <div class="rc">${i.team_record??""}</div>
          </div>
          <div class="md">${m}</div>
          <div class="tm">
            ${"NOT_FOUND"===n||"BYE"===n?B:h(i.opponent_logo,i.opponent_abbr)}
            <div class="nm">${i.opponent_name??""}</div>
            <div class="rc">${i.opponent_record??""}</div>
          </div>
        </div>
        ${"PRE"===n&&o?G`<div class="when">${function(t,e,i,n){const a=Math.round((Yt(t)-Yt(e))/864e5),r=i(t);return 0===a?`${t.getHours()>=17?"Tonight":"Today"} · ${r}`:1===a?`Tomorrow · ${r}`:a>1&&a<7?`${t.toLocaleDateString(n,{weekday:"long"})} · ${r}`:`${t.toLocaleDateString(n,{month:"short",day:"numeric"})} · ${r}`}(o,l,e=>Pt(t,e),t.locale?.language)}</div>`:B}
        <div class="ft">${x}${u}</div>
        ${!1===this._config.last3?B:G`<div class="form ${w.length?"in":""}">
              ${w.length?G`<div class="fl">Last ${w.length}</div>
                    <div class="fr">
                      ${w.map(t=>G`<div class="fg ${t.win?"w":"l"}" title=${t.date}>
                          <div class="fo">
                            <i>${t.atHome?"vs":"@"}</i>${t.logo?G`<img src=${t.logo} alt="" loading="lazy" @error=${t=>t.target.remove()} />`:B}<span>${t.opp}</span>
                          </div>
                          <div class="fs"><b>${t.win?"W":"L"}</b>${t.ours}–${t.theirs}</div>
                        </div>`)}
                    </div>`:B}
            </div>`}
      </div>
    </ha-card>`}}Qt.styles=[lt,r`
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
        padding: 10px 14px 12px;
        border-top: 1px solid color-mix(in srgb, var(--primary-text-color) 7%, transparent);
        background: color-mix(in srgb, var(--primary-background-color) 30%, transparent);
        display: grid;
        grid-template-columns: auto 1fr;
        align-items: center;
        gap: 10px;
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
        gap: 6px;
      }
      .fg {
        position: relative;
        padding: 6px 7px 6px 9px;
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
        gap: 4px;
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
      .fo img {
        width: 16px;
        height: 16px;
        object-fit: contain;
      }
      .fs {
        margin-top: 3px;
        font-size: 12.5px;
        letter-spacing: -0.2px;
        overflow: hidden;
        text-overflow: ellipsis;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        color: color-mix(in srgb, var(--primary-text-color) 90%, transparent);
      }
      .fs b {
        font-weight: 800;
        margin-right: 4px;
        font-size: 11px;
      }
      .fg.w .fs b {
        color: var(--gl-win);
      }
      .fg.l .fs b {
        color: var(--gl-loss);
      }
    `],ut([vt()],Qt.prototype,"_fetched",void 0),customElements.define("glowline-game-card",Qt),Mt("glowline-game-card","Glowline Game","TeamTracker game card: pregame, live score, final, and the last 3 results.");const Xt=["running","prepare","pause","printing"];function te(t){const e=Math.max(0,Math.round(t));return e>=60?`${Math.floor(e/60)} h ${e%60} min left`:`${e} min left`}class ee extends xt{static getConfigElement(){return jt([{name:"progress_entity",label:"Print progress sensor",required:!0,selector:{entity:{domain:"sensor"}}},{name:"name",label:"Name (default: the printer's device name)",selector:{text:{}}},{type:"expandable",name:"",title:"Other sensors (default: found from the progress sensor)",schema:[{name:"status_entity",label:"Print status",selector:{entity:{domain:"sensor"}}},{name:"stage_entity",label:"Current stage",selector:{entity:{domain:"sensor"}}},{name:"remaining_entity",label:"Remaining time (minutes)",selector:{entity:{domain:"sensor"}}},{name:"file_entity",label:"File name",selector:{entity:{domain:"sensor"}}}]}])}static getStubConfig(t){const e=t?Object.keys(t.states).find(t=>t.endsWith("_print_progress")):void 0;return{type:"custom:glowline-printer-card",progress_entity:e??"sensor.example_printer_print_progress"}}validate(t){if(!t.progress_entity)throw new Error("Set progress_entity to the printer's progress sensor.")}getCardSize(){return 2}getGridOptions(){return{columns:12,rows:2}}render(){if(!this.hass||!this._config)return B;const t=this.hass,e=this._config,i=(i,n)=>e[i]??function(t,e,i){const n=`${e.replace(/_print_progress$/,"")}_${i}`;return t.states[n]?n:void 0}(t,e.progress_entity,n),n=e=>e?t.states[e]:void 0,a=Ot(n(e.progress_entity))??0,r=n(i("status_entity","print_status"))?.state??"unknown",s=(n(i("stage_entity","current_stage"))?.state??"").replace(/_/g," "),o=Ot(n(i("remaining_entity","remaining_time")))??0,l=n(i("file_entity","gcode_filename"))?.state,c=Xt.includes(r),p=c?"pause"===r?"Paused":"Printing":"finish"===r?"Print finished":"failed"===r?"Print failed":"Idle",d=t.entities?.[e.progress_entity],h=d?.device_id?t.devices?.[d.device_id]?.name:void 0,g=e.name??h??"3D printer",m=c?[te(o),s].filter(Boolean).join(" · "):l&&!["unknown","unavailable",""].includes(l)?l:"Ready for the next print";return G`<ha-card class="clickable" @click=${()=>$t(this,e.progress_entity)}>
      <div class="pr ${c?"live":""}">
        <div class="ring" style="--p:${c||"finish"===r?a:0}">
          <div class="in"><ha-icon icon="mdi:printer-3d-nozzle"></ha-icon></div>
        </div>
        <div class="tx">
          <div class="k ellipsis">${g}</div>
          <div class="t">${p}${c?` · ${Math.round(a)}%`:""}</div>
          <div class="s">${m}</div>
        </div>
      </div>
    </ha-card>`}}ee.styles=[lt,r`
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
    `],customElements.define("glowline-printer-card",ee),Mt("glowline-printer-card","Glowline Printer","3D printer progress ring, stage and time left (Bambu Lab).");const ie=["people","lock","garage","lights","climate","media","vacuum","printer","latency"];class ne extends xt{constructor(){super(...arguments),this._go=t=>{this.haptic("light"),_t(t.startsWith("/")?t:`${location.pathname.replace(/\/[^/]*$/,"")}/${t}`)}}static getConfigElement(){return jt([{name:"chips",label:"Chips (a list; leave empty for automatic chips)",helper:"Each chip has a type: people, lock, garage, lights, climate, media, vacuum, printer, latency, entity or area.",selector:{object:{}}},{name:"hidden_entities",label:"Leave out these entities",selector:{entity:{multiple:!0}}}])}static getStubConfig(){return{type:"custom:glowline-chips-card"}}getCardSize(){return 1}getGridOptions(){return{columns:"full",rows:1}}render(){if(!this.hass||!this._config)return B;const t=function(t,e,i,n){const a=e.hidden_entities??[],r=e.chips??ie.map(t=>({type:t})),s=[],o=e=>t.states[e];for(const[e,l]of r.entries()){const r=`${l.type}-${e}`,c=(t,e)=>l.entities??(l.entity?[l.entity]:e());switch(l.type){case"people":{const e=c("person",()=>Wt(t,"person",a));if(!e.length)break;const n=e.filter(t=>"home"===o(t)?.state).length;s.push({key:r,icon:l.icon??(n?"mdi:home-account":"mdi:home-outline"),text:l.name??(n?`${n} home`:"Away"),color:n?"var(--gl-win)":void 0,tap:()=>i(e[0])});break}case"lock":{const e=c("lock",()=>Wt(t,"lock",a));if(!e.length)break;const n=e.filter(t=>o(t)&&"locked"!==o(t).state);s.push({key:r,icon:l.icon??(n.length?"mdi:lock-open-variant":"mdi:lock"),text:l.name??(n.length?1===n.length?St(t,n[0]):`${n.length} unlocked`:"Locked"),alert:n.length>0,tap:()=>i(n[0]??e[0])});break}case"garage":{const e=c("cover",()=>Bt(t,a));if(!e.length)break;const n=e.filter(t=>o(t)&&"closed"!==o(t).state);s.push({key:r,icon:l.icon??(n.length?"mdi:garage-open-variant":"mdi:garage-variant"),text:l.name??(n.length?(1===n.length?"Garage":`${n.length} doors`)+" open":"Closed"),alert:n.length>0,tap:()=>i(n[0]??e[0])});break}case"lights":{const e=l.entities?l.entities.filter(t=>"on"===o(t)?.state):Gt(t,a);s.push({key:r,icon:l.icon??(e.length?"mdi:lightbulb-group":"mdi:lightbulb-group-off-outline"),text:l.name??(e.length?`${e.length} on`:"Off"),color:e.length?"var(--gl-amber)":void 0,tap:e.length?()=>i(e[0]):void 0});break}case"climate":{const e=l.entity??Wt(t,"climate",a)[0],n=e?o(e):void 0;if(!n)break;const c=Lt(n),p=n.attributes.hvac_action;s.push({key:r,icon:l.icon??("heating"===p?"mdi:fire":"cooling"===p?"mdi:snowflake":"mdi:thermostat"),text:l.name??`${void 0===c?"–":Math.round(c)}°${n.attributes.temperature?` → ${Math.round(n.attributes.temperature)}°`:""}`,color:"heating"===p?"var(--gl-amber)":"cooling"===p?"var(--gl-cyan)":void 0,tap:()=>i(e)});break}case"media":{const e=c("media_player",()=>Wt(t,"media_player",a)).filter(t=>"playing"===o(t)?.state);if(!e.length)break;const n=o(e[0]);s.push({key:r,icon:l.icon??"mdi:play-circle",text:l.name??n.attributes.media_title??n.attributes.app_name??St(t,e[0]),color:"var(--gl-purple)",tap:()=>i(e[0])});break}case"vacuum":{const e=c("vacuum",()=>Wt(t,"vacuum",a)),n=e.filter(t=>["cleaning","returning"].includes(o(t)?.state??"")),p=e.filter(t=>"error"===o(t)?.state);if(!n.length&&!p.length)break;s.push({key:r,icon:l.icon??"mdi:robot-vacuum",text:l.name??(p.length?"Vacuum stuck":"returning"===o(n[0]).state?"Returning":"Cleaning"),alert:p.length>0,color:"var(--gl-cyan)",tap:()=>i(p[0]??n[0])});break}case"printer":{const e=l.entity??Object.keys(t.states).find(t=>t.endsWith("_print_progress")&&!a.includes(t));if(!e)break;const n=o(e.replace(/_print_progress$/,"_print_status"))?.state,c=Ot(o(e));if(n&&!["running","prepare","pause","printing"].includes(n))break;if(!n&&!c)break;s.push({key:r,icon:l.icon??"mdi:printer-3d-nozzle",text:l.name??`${Math.round(c??0)}%`,color:"var(--gl-cyan)",tap:()=>i(e)});break}case"latency":{const t=l.entity,e=t?Ot(o(t)):void 0;if(!t||void 0===e)break;s.push({key:r,icon:l.icon??"mdi:access-point-network",text:l.name??`${Math.round(e)} ms`,alert:e>150,tap:()=>i(t)});break}case"entity":{const t=l.entity,e=t?o(t):void 0;if(!e)break;const n=e.attributes.unit_of_measurement?` ${e.attributes.unit_of_measurement}`:"";s.push({key:r,icon:l.icon??e.attributes.icon??"mdi:"+("sensor"===kt(t)?"gauge":"toggle-switch"),text:l.name??`${e.state}${n}`,tap:()=>i(t)});break}case"area":{const e=l.area?t.areas?.[l.area]:void 0;if(!e&&!l.name)break;const i=l.path??l.area??"";s.push({key:r,icon:l.icon??e?.icon??"mdi:texture-box",text:l.name??e.name,active:!!i&&location.pathname.endsWith(`/${i.replace(/^\//,"")}`),tap:()=>n(i)});break}}}return s}(this.hass,this._config,t=>$t(this,t),this._go);return t.length?G`<div class="row" role="list">
      ${t.map(t=>G`<button
          class="chip ${t.alert?"alert":""} ${t.active?"active":""}"
          role="listitem"
          @click=${t.tap}
          ?disabled=${!t.tap}
          aria-current=${t.active?"page":"false"}
        >
          <ha-icon .icon=${t.icon} style=${t.color?`color:${t.color}`:""}></ha-icon><span>${t.text}</span>
        </button>`)}
    </div>`:B}}ne.styles=[lt,r`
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
    `],customElements.define("glowline-chips-card",ne),Mt("glowline-chips-card","Glowline Chips","Status chips: people, locks, garage, lights, climate, media and more.");class ae extends xt{constructor(){super(...arguments),this._cards=[]}validate(t){if(!Array.isArray(t.cards))throw new Error("Set cards to a list of cards.")}getCardSize(){return Math.max(1,2*Math.ceil((this._config?.cards.length??1)/2))}getGridOptions(){return{columns:"full"}}willUpdate(t){const e=JSON.stringify(this._config?.cards);if(this._config&&e!==this._built&&(this._built=e,this._build()),t.has("hass"))for(const t of this._cards)t.hass=this.hass}async _build(){const t=await Tt();t&&(this._cards=this._config.cards.map(e=>{const i=t.createCardElement(e);return i.hass=this.hass,i.addEventListener("ll-rebuild",t=>{t.stopPropagation(),this._built=void 0,this.requestUpdate()}),i}))}render(){if(!this._config)return B;const t=this._config;return G`${t.title?G`<div class="head">${t.icon?G`<ha-icon .icon=${t.icon}></ha-icon>`:B}<span>${t.title}</span></div>`:B}
      <div class="grid" style="--min:${t.min_width??160}px;--gap:${t.gap??12}px;--fill:${t.fit?"auto-fit":"auto-fill"}">${this._cards}</div>`}}ae.styles=[lt,r`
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
    `],ut([vt()],ae.prototype,"_cards",void 0),customElements.define("glowline-grid-card",ae),Mt("glowline-grid-card","Glowline Grid","Auto-fill grid of cards with an optional section title.");const re={grid_options:{columns:"full"}},se=(t,e)=>({type:"heading",heading:t,icon:e,heading_style:"title"});function oe(t,e){const i=e.hidden_areas??[];if(e.areas?.length)return e.areas.filter(e=>t.areas?.[e]&&!i.includes(e));const n=e=>{const i=t.areas[e].floor_id;return i?t.floors?.[i]?.level??0:999};return Object.keys(t.areas??{}).filter(t=>!i.includes(t)).sort((e,i)=>n(e)-n(i)||t.areas[e].name.localeCompare(t.areas[i].name))}const le=(t,e,i)=>e.filter(e=>"sensor"===kt(e)&&Nt(t.states[e])===i&&void 0!==Ot(t.states[e]));function ce(t,e,i){const n=t.filter(t=>"climate"===kt(t)),a=t.filter(t=>"fan"===kt(t)||"switch"===kt(t)&&/heater|fan/i.test(t)),r=[];for(const t of n)r.push({type:"thermostat",entity:t,...re});for(const t of a)r.push({type:"tile",entity:t,grid_options:{columns:12}});return i.length&&r.push({type:"history-graph",title:e,hours_to_show:24,entities:i.slice(0,6),...re}),r}function pe(t,e){const i=e.hidden_entities??[],n=Ct(t,i),a=oe(t,e),r=[],s={type:"custom:glowline-chips-card",hidden_entities:i.length?i:void 0,...re};e.latency_entities?.length&&(s.chips=[...["people","lock","garage","lights","climate","media","vacuum","printer"].map(t=>({type:t})),...e.latency_entities.map(t=>({type:"latency",entity:t}))]),r.push({type:"grid",column_span:4,cards:[{type:"custom:glowline-hero-card",weather_entity:e.weather_entity,hidden_entities:i.length?i:void 0,...re},s]});const o=[];a.length&&(o.push(se("Rooms","mdi:floor-plan")),o.push({type:"custom:glowline-grid-card",min_width:160,cards:a.map(t=>({type:"custom:glowline-room-card",area:t,navigation_path:t,hidden_entities:i.length?i:void 0})),...re}));const l=(e.favorites??[]).filter(e=>t.states[e]);l.length&&o.push(se("Favorites","mdi:star-outline"),...function(t,e){const i=e.filter(t=>["scene","script"].includes(kt(t))),n=e.filter(t=>"light"===kt(t)),a=e.filter(e=>!i.includes(e)&&!n.includes(e)&&t.states[e]),r=[];i.length&&r.push({type:"custom:glowline-grid-card",min_width:150,cards:i.map(t=>({type:"custom:glowline-scene-card",entity:t,group:i.filter(t=>"scene"===kt(t))})),...re}),n.length&&r.push({type:"custom:glowline-grid-card",min_width:160,cards:n.map(t=>({type:"custom:glowline-light-card",entity:t})),...re});for(const t of a)r.push({type:"tile",entity:t,grid_options:{columns:12}});return r}(t,l)),o.length&&r.push({type:"grid",column_span:2,cards:o});const c=ce(n,"Temperature, last 24 hours",le(t,n,"temperature"));c.length&&r.push({type:"grid",column_span:2,cards:[se("Climate","mdi:thermostat"),...c]});const p=!1===e.game_day?[]:function(t,e){if(e.teams)return e.teams;const i=e.hidden_entities??[];return Ct(t,i).filter(e=>{if("sensor"!==kt(e))return!1;const i=t.entities?.[e],n=t.states[e].attributes;return"teamtracker"===i?.platform||void 0!==n.team_abbr&&void 0!==n.league&&void 0!==n.sport})}(t,e);p.length&&r.push({type:"grid",column_span:4,cards:[se("Game day","mdi:trophy-outline"),{type:"custom:glowline-grid-card",min_width:250,fit:!0,cards:p.map(t=>({type:"custom:glowline-game-card",entity:t})),...re}]});const d=n.filter(t=>"camera"===kt(t)),h=n.filter(t=>"lock"===kt(t)),g=Bt(t,i),m=[...d.slice(0,2).map(t=>({type:"picture-entity",entity:t,camera_view:"auto",show_state:!1,...re})),...[...h,...g].map(t=>({type:"tile",entity:t,grid_options:{columns:12}}))];m.length&&r.push({type:"grid",column_span:2,cards:[se("Security","mdi:shield-home-outline"),...m]});const u=n.filter(t=>"media_player"===kt(t)).slice(0,4);u.length&&r.push({type:"grid",column_span:2,cards:[se("Now playing","mdi:play-circle-outline"),...u.map(t=>({type:"media-control",entity:t,...re}))]});const f=n.filter(t=>"vacuum"===kt(t)),b=n.filter(t=>t.endsWith("_print_progress")),y=[...f.map(t=>({type:"tile",entity:t,grid_options:{columns:12}})),...b.map(t=>({type:"custom:glowline-printer-card",progress_entity:t,...re})),...(e.latency_entities??[]).map(t=>({type:"tile",entity:t,grid_options:{columns:12}}))];return y.length&&r.push({type:"grid",column_span:2,cards:[se("Around the house","mdi:home-variant-outline"),...y]}),{title:"Home",path:"home",icon:"mdi:home",type:"sections",max_columns:4,dense_section_placement:!0,top_margin:!1,sections:r}}const de=["switch","cover","lock","fan","remote","vacuum","input_boolean","humidifier","button","select"];function he(t,e){return{views:[pe(t,e),...oe(t,e).map(i=>function(t,e,i){const n=e.hidden_entities??[],a=zt(t,i,n),r=t.areas[i],s=t=>a.filter(e=>kt(e)===t),o=[];o.push({type:"grid",column_span:4,cards:[{type:"custom:glowline-chips-card",chips:oe(t,e).map(t=>({type:"area",area:t,path:t})),...re},{type:"custom:glowline-room-card",area:i,variant:"banner",hidden_entities:n.length?n:void 0,...re}]});const l=s("scene"),c=s("light"),p=[];l.length&&p.push(se("Scenes","mdi:palette-outline"),{type:"custom:glowline-grid-card",min_width:150,cards:l.map(t=>({type:"custom:glowline-scene-card",entity:t,group:l})),...re}),c.length&&p.push(se("Lights","mdi:lightbulb-group-outline"),{type:"custom:glowline-grid-card",min_width:160,cards:c.map(t=>({type:"custom:glowline-light-card",entity:t})),...re}),p.length&&o.push({type:"grid",column_span:2,cards:p});const d=[...le(t,a,"temperature"),...le(t,a,"humidity")],h=ce(a,"Last 24 hours",d);h.length&&o.push({type:"grid",column_span:2,cards:[se("Climate","mdi:thermostat"),...h]});const g=[...s("camera").map(t=>({type:"picture-entity",entity:t,camera_view:"auto",show_state:!1,...re})),...s("media_player").map(t=>({type:"media-control",entity:t,...re})),...a.filter(t=>de.includes(kt(t))&&!("fan"===kt(t))).map(t=>({type:"tile",entity:t,grid_options:{columns:12}})),...a.filter(t=>t.endsWith("_print_progress")).map(t=>({type:"custom:glowline-printer-card",progress_entity:t,...re}))];return g.length&&o.push({type:"grid",column_span:2,cards:[se("Devices","mdi:devices"),...g]}),{title:r.name,path:i,icon:r.icon??void 0,type:"sections",max_columns:4,dense_section_placement:!0,top_margin:!1,subview:!0,sections:o}}(t,e,i))]}}class ge extends HTMLElement{static async generate(t,e){return he(e,t)}static async getConfigElement(){return jt([{name:"areas",label:"Areas, in order (default: all areas)",selector:{area:{multiple:!0}}},{name:"hidden_areas",label:"Hide these areas",selector:{area:{multiple:!0}}},{name:"favorites",label:"Favorites (scenes, lights, anything)",selector:{entity:{multiple:!0}}},{name:"teams",label:"Teams (TeamTracker sensors; default: all)",selector:{entity:{multiple:!0,domain:"sensor",integration:"teamtracker"}}},{name:"game_day",label:"Show the game day section",selector:{boolean:{}}},{name:"weather_entity",label:"Weather",selector:{entity:{domain:"weather"}}},{name:"latency_entities",label:"Network latency sensors",selector:{entity:{multiple:!0,domain:"sensor"}}},{name:"hidden_entities",label:"Hide these entities",selector:{entity:{multiple:!0}}}])}}customElements.define("ll-strategy-dashboard-glowline",ge),console.log("%c GLOWLINE %c 0.1.0 ","color:#10131f;background:#7dffbc;font-weight:700;border-radius:4px 0 0 4px","color:#7dffbc;background:#10131f;border-radius:0 4px 4px 0");

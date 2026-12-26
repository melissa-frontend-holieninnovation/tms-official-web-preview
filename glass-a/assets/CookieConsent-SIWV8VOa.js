const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/NavMenu-B_IRQCBo.js","assets/index-D-p4k28N.js","assets/index-C8OI3_Hp.css","assets/index-Ck1jhAMU.js","assets/motion-84cQwhJy.js","assets/forceLogout-Cc5KBXnf.js","assets/CookieConsentBar-X3zbhNIs.js"])))=>i.map(i=>d[i]);
var oe=Object.defineProperty;var ae=(e,t,n)=>t in e?oe(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var D=(e,t,n)=>ae(e,typeof t!="symbol"?t+"":t,n);import{r as p,z as ie,A as se,S as le,g as l,L as j,j as r,B as ce,d as T,k as P,q as de,n as pe,c as ue,D as B,F as fe,G as ge,J as he,_ as K,f as xe,h as me,y as ve,K as be,M as we,O as _,Q as z,T as Ce,U as ye,V as Le,W as ke}from"./index-D-p4k28N.js";import{c as Fe}from"./forceLogout-Cc5KBXnf.js";function Ee(){if(console&&console.warn){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];E(t[0])&&(t[0]=`react-i18next:: ${t[0]}`),console.warn(...t)}}const U={};function N(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];E(t[0])&&U[t[0]]||(E(t[0])&&(U[t[0]]=new Date),Ee(...t))}const q=(e,t)=>()=>{if(e.isInitialized)t();else{const n=()=>{setTimeout(()=>{e.off("initialized",n)},0),t()};e.on("initialized",n)}},V=(e,t,n)=>{e.loadNamespaces(t,q(e,n))},Z=(e,t,n,a)=>{E(n)&&(n=[n]),n.forEach(i=>{e.options.ns.indexOf(i)<0&&e.options.ns.push(i)}),e.loadLanguages(t,q(e,a))},He=function(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};const a=t.languages[0],i=t.options?t.options.fallbackLng:!1,o=t.languages[t.languages.length-1];if(a.toLowerCase()==="cimode")return!0;const u=(s,f)=>{const c=t.services.backendConnector.state[`${s}|${f}`];return c===-1||c===2};return n.bindI18n&&n.bindI18n.indexOf("languageChanging")>-1&&t.services.backendConnector.backend&&t.isLanguageChangingTo&&!u(t.isLanguageChangingTo,e)?!1:!!(t.hasResourceBundle(a,e)||!t.services.backendConnector.backend||t.options.resources&&!t.options.partialBundledLanguages||u(a,e)&&(!i||u(o,e)))},je=function(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};return!t.languages||!t.languages.length?(N("i18n.languages were undefined or empty",t.languages),!0):t.options.ignoreJSONStructure!==void 0?t.hasLoadedNamespace(e,{lng:n.lng,precheck:(i,o)=>{if(n.bindI18n&&n.bindI18n.indexOf("languageChanging")>-1&&i.services.backendConnector.backend&&i.isLanguageChangingTo&&!o(i.isLanguageChangingTo,e))return!1}}):He(e,t,n)},E=e=>typeof e=="string",Se=e=>typeof e=="object"&&e!==null,$e=p.createContext();class Ae{constructor(){D(this,"getUsedNamespaces",()=>Object.keys(this.usedNamespaces));this.usedNamespaces={}}addUsedNamespaces(t){t.forEach(n=>{this.usedNamespaces[n]||(this.usedNamespaces[n]=!0)})}}const Ne=(e,t)=>{const n=p.useRef();return p.useEffect(()=>{n.current=e},[e,t]),n.current},J=(e,t,n,a)=>e.getFixedT(t,n,a),Me=(e,t,n,a)=>p.useCallback(J(e,t,n,a),[e,t,n,a]),O=function(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{i18n:n}=t,{i18n:a,defaultNS:i}=p.useContext($e)||{},o=n||a||se();if(o&&!o.reportNamespaces&&(o.reportNamespaces=new Ae),!o){N("You will need to pass in an i18next instance by using initReactI18next");const v=(L,k)=>E(k)?k:Se(k)&&E(k.defaultValue)?k.defaultValue:Array.isArray(L)?L[L.length-1]:L,y=[v,{},!1];return y.t=v,y.i18n={},y.ready=!1,y}o.options.react&&o.options.react.wait!==void 0&&N("It seems you are still using the old wait option, you may migrate to the new useSuspense behaviour.");const u={...ie(),...o.options.react,...t},{useSuspense:s,keyPrefix:f}=u;let c=e||i||o.options&&o.options.defaultNS;c=E(c)?[c]:c||["translation"],o.reportNamespaces.addUsedNamespaces&&o.reportNamespaces.addUsedNamespaces(c);const g=(o.isInitialized||o.initializedStoreOnce)&&c.every(v=>je(v,o,u)),h=Me(o,t.lng||null,u.nsMode==="fallback"?c:c[0],f),x=()=>h,m=()=>J(o,t.lng||null,u.nsMode==="fallback"?c:c[0],f),[b,d]=p.useState(x);let F=c.join();t.lng&&(F=`${t.lng}${F}`);const H=Ne(F),w=p.useRef(!0);p.useEffect(()=>{const{bindI18n:v,bindI18nStore:y}=u;w.current=!0,!g&&!s&&(t.lng?Z(o,t.lng,c,()=>{w.current&&d(m)}):V(o,c,()=>{w.current&&d(m)})),g&&H&&H!==F&&w.current&&d(m);const L=()=>{w.current&&d(m)};return v&&o&&o.on(v,L),y&&o&&o.store.on(y,L),()=>{w.current=!1,v&&o&&v.split(" ").forEach(k=>o.off(k,L)),y&&o&&y.split(" ").forEach(k=>o.store.off(k,L))}},[o,F]),p.useEffect(()=>{w.current&&g&&d(x)},[o,f,g]);const S=[b,o,g];if(S.t=b,S.i18n=o,S.ready=g,g||!g&&!s)return S;throw new Promise(v=>{t.lng?Z(o,t.lng,c,()=>v()):V(o,c,()=>v())})};function W(e){return(/^\/(videos|sam-loops|routing-review)\//.test(e)?"/tms-official-web-preview/front-page":"/tms-official-web-preview/glass-a")+e}const vt="#007FFF",bt="#003DF2",M="#EA8118",X="#3E3A39",$="'Magistral', 'Inter', sans-serif",C="'Inter', 'Roboto', sans-serif",wt=[.22,1,.36,1],Ct=le`
  @font-face {
    font-family: 'Magistral';
    font-style: italic;
    font-weight: 700;
    src: local('Magistral'), url('${W("/fonts/magistral-bold-italic.woff")}') format('woff');
    font-display: swap;
  }
  @font-face {
    font-family: 'Magistral';
    font-style: normal;
    font-weight: 900;
    src: local('Magistral'), url('${W("/fonts/magistral-black.woff")}') format('woff');
    font-display: swap;
  }

  :root, [data-theme='dark'] {
    --v29-primary: #007FFF;
    --v29-eyebrow-text: #3399FF;
    --v29-accent-art: ${M};
    --v29-accent-text: var(--v29-accent-art);
    --v29-accent-display: var(--v29-accent-art);
    /* Title accents per Melissa's reference (3 Dec): one orange or blue phrase per title. */
    --v29-title-accent-orange: var(--v29-accent-art);
    --v29-small-accent-orange: var(--v29-accent-art);
    --v29-title-accent-blue: #3399FF;
    --v29-pinned-title-accent: var(--v29-title-accent-orange);
    --v29-primary-hover: #003DF2;
    --v29-on-primary: #FFFFFF;
    --v29-page: #071120;
    --v29-raised: #0C1B33;
    --v29-card: #102341;
    --v29-text: #F4F7FB;
    --v29-muted: #93A3BC;
    --v29-line: rgba(0, 127, 255, 0.24);
    --v29-line-soft: rgba(147, 163, 188, 0.16);
    --v29-nav: rgba(7, 17, 32, 0.82);
    --v29-surface-alt: #0A1830;
    --v29-card-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.05),
      0 1px 3px rgba(0, 0, 0, 0.2);
    --v29-card-shadow-hover:
      inset 0 1px 0 rgba(255, 255, 255, 0.1),
      0 12px 30px -8px rgba(0, 0, 0, 0.6),
      0 4px 12px -2px rgba(107, 132, 161, 0.2);
    --v29-popover-shadow: 0 18px 40px -12px rgba(0, 0, 0, 0.65);
    /* Fleet-web workspace panel shadow (tokens.ts SHADOW_DARK.lg there). */
    --v29-shell-shadow:
      0 4px 12px rgba(0, 0, 0, 0.55),
      0 2px 4px rgba(0, 0, 0, 0.4);
    /* Semantic status pair — dark values are lightened to clear WCAG AA on
       the navy cards (#102341). */
    --v29-danger: #F26B6F;
    --v29-danger-bg: rgba(229, 72, 77, 0.16);
    --v29-warning: var(--v29-accent-art);
    --v29-warning-bg: rgba(234, 129, 24, 0.16);
    /* Native-select caret (chevron-down, lucide geometry) — a data-URI per
       theme because background-image cannot take currentColor. Muted ink. */
    --v29-select-caret: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2393A3BC' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  }
  [data-theme='light'] {
    --v29-primary: #007FFF;
    --v29-eyebrow-text: #003DF2;
    --v29-accent-text: var(--v29-navy);
    --v29-accent-display: var(--v29-accent-art);
    --v29-title-accent-orange: var(--v29-accent-art);
    /* Small letters on white only: the brand amber is too weak there (2.74 to 1). */
    --v29-small-accent-orange: #D9700F;
    --v29-title-accent-blue: #007FFF;
    --v29-pinned-title-accent: var(--v29-accent-art);
    --v29-primary-hover: #003DF2;
    --v29-on-primary: #FFFFFF;
    --v29-page: #FFFFFF;
    --v29-raised: #F5F5F7;
    --v29-card: #FFFFFF;
    --v29-text: ${X};
    --v29-muted: #686E7A;
    --v29-line: rgba(0, 61, 242, 0.16);
    --v29-line-soft: rgba(62, 58, 57, 0.12);
    --v29-nav: rgba(255, 255, 255, 0.86);
    --v29-surface-alt: #F5F5F7;
    --v29-card-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.7),
      0 1px 3px rgba(11, 15, 26, 0.05);
    --v29-card-shadow-hover:
      inset 0 1px 0 rgba(255, 255, 255, 0.7),
      0 12px 30px -8px rgba(11, 15, 26, 0.08),
      0 4px 12px -2px rgba(11, 15, 26, 0.03);
    --v29-popover-shadow: 0 18px 40px -12px rgba(15, 23, 42, 0.28);
    /* Fleet-web workspace panel shadow (tokens.ts SHADOW.lg there). */
    --v29-shell-shadow:
      0 4px 12px rgba(10, 31, 68, 0.08),
      0 2px 4px rgba(10, 31, 68, 0.04);
    --v29-danger: #B42318;
    --v29-danger-bg: rgba(229, 72, 77, 0.12);
    --v29-warning: #B25E09;
    --v29-warning-bg: rgba(234, 129, 24, 0.14);
    --v29-select-caret: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236E7480' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  }

  /* Fixed brand ink for DARK TEXT ON AN ALWAYS-WHITE SUB-SURFACE — the guest
     /track search field and the Not-Found card, which are always
     --v29-on-primary (white) regardless of theme, so their text must always
     be dark. Declared OUTSIDE the light/dark blocks on purpose: it does not
     invert (a fixed swatch, like the logo), because the surface it sits on
     never inverts either. The /track hero BAND itself uses the theme's own
     --v29-primary (brand blue, flat, no gradient) — this token is not a
     surface background. */
  :root {
    --walkthrough-width: 1440px;
    --page-gutter: clamp(20px, 4vw, 48px);
    --section-space: clamp(40px, 5vw, 72px);
    --section-content-gap: clamp(22px, 3vw, 40px);
    --v29-navy: #0D1F3C;

    /* Filled primary action — owner decision OD-2 (2026-10-01): on the
       Official Website and Consignee web the solid primary is #003DF2 with a
       white label (7.1:1), in both themes. #007FFF (--v29-primary) stays the
       brand / accent / focus / tint colour. Hover is not decided yet (OD-2
       OPEN), so the interim hover keeps this fill and only lifts. */
    --v29-primary-fill: #003DF2;

    /* Control geometry — house web-adapt at portal 42px height, not macOS
       System Settings pixels. This-Mac Settings (26.5.1 Light) measure:
       24pt push buttons 4.5pt, Search 14pt capsule, pop-ups 20pt circles,
       fill-only ΔL≈19. Do not paste those onto these tokens. Partition
       (fields squarer, buttons rounder, tags squarer still):
       - fields: --v29-radius-field 6px
       - buttons + native <select>: --v29-radius-button 13px
       - panels: --v29-radius-container 12px
       Stroke: --v29-line-soft is a 1px web hairline (~12% light ink), not
       Settings fill-only (~7.5% if a CSS stroke is required). Do not mint
       a third gray. Geometry does not invert with theme. */
    --v29-field-border: color-mix(in srgb, var(--v29-muted) 85%, var(--v29-page));
    --v29-radius-field: 6px;
    --v29-radius-button: 13px;
    /* Panels / popovers — existing 12px popover-panel tier. */
    --v29-radius-container: 12px;
    /* Status tag radius — fleet tag law (StatusIndicator: border:none +
       RADIUS.sm = 4px there). Tags are squarer than any control. */
    --v29-radius-tag: 4px;
  }

  html { overflow-x: hidden; }
  body { margin: 0; background: var(--v29-page); color: var(--v29-text); font-family: ${C}; -webkit-font-smoothing: antialiased; }
  
  /* Make sure the main content is readable */
  * { box-sizing: border-box; }
`,yt=l.div`
  background: var(--v29-page);
  color: var(--v29-text);
  font-family: ${C};
  -webkit-font-smoothing: antialiased;
  transition: background 0.3s ease, color 0.3s ease;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`,Lt=l.div`
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 clamp(20px, 4vw, 48px);
  width: 100%;
`,kt=l.section`
  position: relative;
  padding: clamp(72px, 11vh, 128px) 0;
  background: ${e=>e.$alt?"var(--v29-surface-alt)":"transparent"};
`,Ft=l.p`
  font-family: ${C};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--v29-eyebrow-text);
  margin: 0 0 14px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  &::before {
    content: '';
    display: block;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${M};
    ${e=>e.$glow&&`box-shadow: 0 0 6px ${M};`}
  }
`,Et=l.h2`
  font-family: ${$};
  font-style: italic;
  font-weight: 700;
  font-size: clamp(1.9rem, 1.3rem + 2.6vw, 3rem);
  letter-spacing: 0.01em;
  line-height: 1.08;
  margin: 0 0 16px;
  color: var(--v29-text);
`,Ht=l.p`
  font-size: clamp(1rem, 0.95rem + 0.3vw, 1.125rem);
  line-height: 1.65;
  color: var(--v29-muted);
  max-width: 56ch;
  margin: 0;
`,jt=l(j)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 15px 30px;
  border-radius: 8px;
  background: var(--v29-primary-fill);
  color: #fff;
  font-family: ${$};
  font-style: italic;
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  transition: background 0.2s ease, transform 0.2s ease;
  &:hover {
    background: var(--v29-primary-fill);
    transform: translateY(-1px);
  }
`;l.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 15px 30px;
  border-radius: 8px;
  border: 1.5px solid rgba(255, 255, 255, 0.55);
  background: transparent;
  color: #fff;
  font-family: ${$};
  font-style: italic;
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease;
  &:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: #fff;
  }
`;const Re="M120.795 33.919H120.802L114.517 27.6346C114.103 27.2206 113.546 26.9902 112.961 26.9902H106.147L110.01 30.853H110.007L113.073 33.9221L106.147 40.8478H112.961C113.543 40.8478 114.103 40.6174 114.517 40.2035L120.798 33.919H120.795Z",Oe="data:image/svg+xml,%3csvg%20width='50'%20height='48'%20viewBox='0%200%2050%2048'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_92_17068)'%3e%3cpath%20d='M11.6425%2039.3715H34.8459V14.2129H9.565V37.2912C9.565%2038.4369%2010.4939%2039.3686%2011.6425%2039.3686V39.3715Z'%20fill='%2300FFE1'/%3e%3cpath%20d='M49.0411%200.0194683L49.0466%200.013906H49.0411H49.0383H49.0328L49.0466%200H26.0992C24.6111%200%2023.1845%200.58961%2022.1331%201.64368L9.565%2014.2118H23.6544V14.2257H34.832L34.8459%2039.3676L47.3418%2026.8718C48.432%2025.7815%2049.0466%2024.302%2049.0439%2022.7584L49.0383%200.0194683H49.0411Z'%20fill='%23007FFF'/%3e%3cpath%20d='M31.6722%204.74023L26.9358%209.47658H39.5902L39.6013%2022.0391L44.321%2017.3196V4.74023H31.6722Z'%20fill='white'/%3e%3cpath%20d='M28.7572%2018.9852C29.4886%2018.9852%2030.081%2019.5776%2030.081%2020.309V42.9534C30.0782%2043.7043%2029.7778%2044.4246%2029.2467%2044.9559L27.0273%2047.1752C26.5044%2047.6981%2025.798%2047.9901%2025.0609%2047.9901H2.89776C1.36255%2047.9901%200.116577%2046.7441%200.116577%2045.2089V32.638C0.116577%2031.5228%200.291791%2030.4102%200.633877%2029.3478L3.40393%2020.7735C3.7488%2019.7055%204.74168%2018.9824%205.86528%2018.9824H28.7544L28.7572%2018.9852Z'%20fill='%23007FFF'/%3e%3cpath%20d='M28.5579%2018.7285H9.36496V37.0343C9.36496%2038.1801%2010.2939%2039.1118%2011.4425%2039.1118H29.879V30.0395V20.0523C29.879%2019.3209%2029.2866%2018.7285%2028.5551%2018.7285H28.5579Z'%20fill='%23003DF2'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_92_17068'%3e%3crect%20width='49.16'%20height='47.9895'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e",Ie=l.img`
  height: ${e=>e.$height}px;
  width: auto;
  display: block;
  user-select: none;
  -webkit-user-drag: none;
`,De=l.svg`
  height: ${e=>e.$height}px;
  width: auto;
  display: block;
  color: ${e=>e.theme.text.primary};
  user-select: none;

  /* Allow parent to override the wordmark color by setting --brand-logo-color.
     Used by surfaces (e.g. /demo) that pin a palette regardless of theme. */
  color: var(--brand-logo-color, ${e=>e.theme.text.primary});
`,Te=({height:e,ariaLabel:t})=>r.jsxs(De,{$height:e,viewBox:"0 0 176 54",role:"img","aria-label":t,xmlns:"http://www.w3.org/2000/svg",children:[r.jsxs("g",{clipPath:"url(#sendit-go-clip)",children:[r.jsx("path",{d:"M65.9433 17.1938H78.3877C78.9324 17.1938 79.832 17.0631 79.832 16.316C79.832 15.762 79.253 15.5659 78.5807 15.3387L71.3811 12.7738C69.0715 11.9926 68.1408 10.265 68.1408 7.85585C68.1408 7.13994 68.2373 6.06607 68.3961 5.31592C69.1338 1.73326 70.8084 -0.000488281 74.9793 -0.000488281L89.3878 0.0648774L88.2019 5.72991L77.0897 5.63964C76.545 5.63964 75.3591 5.63964 75.3591 6.51741C75.3591 7.33292 76.4485 7.42942 77.0275 7.62551L83.231 9.76702C86.023 10.6448 87.3366 12.0455 87.3366 14.685C87.3366 15.3698 87.209 16.4437 87.0471 17.2249C86.244 21.1313 84.8029 22.8588 80.3113 22.8588H64.7854L65.9402 17.1938H65.9433Z",fill:"currentColor"}),r.jsx("path",{d:"M94.8598 22.8617C90.7698 22.8617 88.8835 21.296 88.8835 17.6542C88.8835 16.4714 88.98 15.3851 89.3629 13.6607C90.9939 6.37393 93.0701 5.73584 100.419 5.73584C105.692 5.73584 108.406 6.53579 108.406 10.4017C108.406 11.2328 108.31 12.3191 108.086 13.2124C107.606 15.1298 106.775 16.4091 104.537 16.4091H95.3018C95.2365 16.6644 95.2053 16.8885 95.2053 17.0815C95.2053 18.1678 96.0675 18.5195 97.9538 18.5195H106.165L105.237 22.8648H94.8536L94.8598 22.8617ZM100.771 12.4436C101.795 12.4436 101.922 12.0296 102.016 11.6437C102.047 11.516 102.047 11.2297 102.047 11.1643C102.047 10.1745 100.385 10.078 99.4915 10.078C97.5741 10.078 96.5842 10.3332 96.136 12.4436H100.771Z",fill:"currentColor"}),r.jsx("path",{d:"M110.741 9.43997C111.286 6.88448 112.755 5.92578 114.99 5.92578H122.849C126.173 5.92578 128.346 7.68443 128.346 10.6881C128.346 11.1675 128.281 11.871 128.187 12.3192L125.949 22.8648H119.687L121.604 13.9191C121.7 13.4086 121.763 12.8328 121.763 12.4499C121.763 10.8842 120.869 10.4049 118.824 10.4049H118.059C117.1 10.4049 116.717 10.7255 116.524 11.6842L114.127 22.868H107.865L110.741 9.44619V9.43997Z",fill:"currentColor"}),r.jsx("path",{d:"M135.601 22.8616C131.256 22.8616 129.435 20.3061 129.435 16.6612C129.435 15.7678 129.532 14.7749 129.722 13.754C130.746 8.63987 132.501 5.92564 138.574 5.92564H143.302L144.547 0.00537109H150.81L146.723 19.3474C146.244 21.5854 144.999 22.8616 142.44 22.8616H135.601ZM142.347 10.3985H139.47C137.267 10.3985 136.401 12.7641 136.084 14.3921C135.925 15.0955 135.891 15.7336 135.891 16.3406C135.891 17.5234 136.339 18.3856 137.905 18.3856H139.057C140.336 18.3856 140.719 18.065 141.005 16.7888L142.347 10.3985Z",fill:"currentColor"}),r.jsx("path",{d:"M154.327 5.44385H160.59L156.854 22.856H150.592L154.327 5.44385Z",fill:"currentColor"}),r.jsx("path",{d:"M154.679 3.7505L155.479 0.012207H161.741L160.941 3.7505H154.679Z",fill:"currentColor"}),r.jsx("path",{d:"M167.036 22.8684C164.226 22.8684 161.763 21.4615 161.763 18.4578C161.763 18.0438 161.795 17.4991 161.891 17.1162L163.401 9.91667H161.004L161.963 5.44379H164.359L165.511 0.012207H171.774L170.622 5.44379H175.447L174.488 9.91667H169.663L168.761 14.2401C168.633 14.7817 168.568 15.6782 168.568 16.1264C168.568 17.468 169.43 18.3955 171.699 18.3955H172.689L171.73 22.8684H167.033H167.036Z",fill:"currentColor"}),r.jsx("path",{d:"M102.356 43.8573C102.356 44.6946 102.3 45.6128 102.076 46.7023C100.765 52.8373 98.6456 53.7026 92.2304 53.7026C87.1817 53.7026 84.7849 52.3642 84.7849 48.4858C84.7849 47.6485 84.8409 46.6743 85.065 45.5848C86.3475 39.4498 88.4672 38.5845 94.8824 38.5845C99.9311 38.5845 102.356 39.9509 102.356 43.8542V43.8573ZM90.3908 47.7886C90.3908 49.043 90.976 49.7963 92.7907 49.7963C95.2995 49.7963 96.0247 48.6539 96.5009 46.4221C96.641 45.8089 96.7531 44.9716 96.7531 44.4985C96.7531 43.2441 96.1679 42.4909 94.3532 42.4909C91.8444 42.4909 91.1192 43.6332 90.6429 45.865C90.5029 46.4782 90.3908 47.3155 90.3908 47.7886Z",fill:"currentColor"}),r.jsx("path",{d:"M75.2291 46.5436C75.005 47.5023 74.4634 47.9505 73.5016 47.9505H71.9701C69.2839 47.9505 68.0389 47.2781 68.0389 44.9468C68.0389 44.2464 68.1696 43.0605 68.3906 42.0084C69.315 37.5324 70.8496 36.7014 74.3669 36.7014L104.454 36.692L107.227 33.9186L104.485 31.1764H104.488L104.448 31.1328L73.1187 31.1422C65.1285 31.1422 62.4143 33.6665 60.9762 41.3672C60.6899 42.8986 60.5623 44.3367 60.5623 45.616C60.5623 50.6647 63.1209 53.5097 69.0007 53.5097H77.4359C79.6739 53.5097 81.2396 52.2304 81.719 49.9955L83.0948 41.1805H75.8734L75.2322 46.5467L75.2291 46.5436Z",fill:"currentColor"}),r.jsx("path",{d:Re,fill:"#007FFF"}),r.jsx("path",{d:"M13.4487 44.0648H39.4176V15.9077H11.1235V41.7365C11.1235 43.0189 12.1632 44.0617 13.4487 44.0617V44.0648Z",fill:"#00FFE1"}),r.jsx("path",{d:"M55.3045 0.0237417L55.3108 0.0175164H55.3045H55.3014H55.2952L55.3108 0.00195312H29.6283C27.963 0.00195312 26.3662 0.661836 25.1896 1.84153L11.1235 15.9076H26.8922V15.9232H39.402L39.4176 44.0616L53.4027 30.0764C54.6229 28.8563 55.3108 27.2003 55.3077 25.4728L55.3014 0.0237417H55.3045Z",fill:"#007FFF"}),r.jsx("path",{d:"M35.866 5.30615L30.5652 10.607H44.7278L44.7402 24.6669L50.0224 19.3847V5.30615H35.866Z",fill:"white"}),r.jsx("path",{d:"M32.6042 21.2492C33.4228 21.2492 34.0858 21.9122 34.0858 22.7308V48.0741C34.0827 48.9145 33.7465 49.7206 33.152 50.3152L30.6681 52.7991C30.0829 53.3842 29.2923 53.7111 28.4674 53.7111H3.6627C1.94452 53.7111 0.550049 52.3166 0.550049 50.5984V36.5292C0.550049 35.281 0.746146 34.036 1.129 32.847L4.22921 23.2506C4.61517 22.0554 5.72639 21.2461 6.9839 21.2461H32.601L32.6042 21.2492Z",fill:"#007FFF"}),r.jsx("path",{d:"M32.604 21.2495H11.1235V41.737C11.1235 43.0194 12.1632 44.0622 13.4487 44.0622H34.0825V33.9087V22.7311C34.0825 21.9125 33.4195 21.2495 32.6008 21.2495H32.604Z",fill:"#003DF2"})]}),r.jsx("defs",{children:r.jsx("clipPath",{id:"sendit-go-clip",children:r.jsx("rect",{width:"174.9",height:"53.7151",fill:"white",transform:"translate(0.550049)"})})})]}),G=({variant:e="full",height:t=32,ariaLabel:n="SenditGo"})=>e==="mark"?r.jsx(Ie,{src:Oe,alt:n,$height:t,draggable:!1}):r.jsx(Te,{height:t,ariaLabel:n}),Y=Object.freeze({production:"https://app.senditgo.com",uat:"https://review-build.invalid",development:"https://review-build.invalid"}),Pe="/fleet/login",Be="/company/login",_e=Object.freeze({development:"https://review-build.invalid/company/login"});function Q(e,t,n){const a=Object.prototype.hasOwnProperty.call(Y,t)?Y[t]:null;if(!a||typeof e!="string"||e.trim()==="")return null;let i;try{i=new URL(e.trim())}catch{return null}return i.protocol!=="https:"||i.username||i.password||i.origin!==a||i.pathname!==n||i.search!==""||i.hash!==""?null:`${i.origin}${i.pathname}`}function ze(e,t){return Q(e,t,Pe)}function Ue(e,t){return Q(e,t,Be)}function Ve(e){const t=[];if(e.portalLoginOn&&t.push({role:"shipper",href:ce,external:!1}),e.loginDestinationsOn){const n=ze(e.carrierLoginUrl,e.mode);n&&t.push({role:"carrier",href:n,external:!0});const a=Ue(e.consigneeLoginUrl,e.mode);a&&t.push({role:"consignee",href:a,external:!0})}return t}function St(e,t){return typeof e!="string"||!e.startsWith("/")||e.startsWith("//")||e.startsWith("/\\")||[...e].some(n=>n.charCodeAt(0)<32)?t:e}function ee(){const e=T("portalLogin"),t=T("loginDestinations");return Ve({portalLoginOn:e,loginDestinationsOn:t,carrierLoginUrl:void 0,consigneeLoginUrl:_e.review,mode:"review"})}function I(e,t){const[n,a]=p.useState();return p.useEffect(()=>{if(!t||n)return;let i=!0;return e().then(o=>{i&&a(()=>o)},()=>{}),()=>{i=!1}},[e,t,n]),n}const te=xe`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  background: var(--v29-primary-fill);
  color: var(--v29-on-primary);
  font-family: ${$};
  font-style: italic;
  font-weight: 700;
  font-size: 12px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.2s ease;
  &:hover {
    transform: translateY(-1px);
  }
  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
  }
  @media (max-width: 480px) {
    min-height: 44px;
  }
`,Ze=l(j)`
  ${te}
`,ne=l.div`
  position: relative;
`,We=l.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--v29-line);
  background: var(--v29-primary);
  color: var(--v29-on-primary);
  font-family: ${C};
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: box-shadow 0.2s ease;
  &:hover {
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--v29-primary) 20%, transparent);
  }
  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
  }
  @media (max-width: 480px) {
    width: 44px;
    height: 44px;
  }
`,re=()=>K(()=>import("./NavMenu-B_IRQCBo.js"),__vite__mapDeps([0,1,2,3,4,5])).then(e=>e.default),Ge=l.div`
  padding: 8px 10px 10px;
  border-bottom: 1px solid var(--v29-line-soft);
  margin-bottom: 6px;
  font-size: 13px;
  font-weight: 600;
  color: var(--v29-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,A=`
  display: flex;
  align-items: center;
  width: 100%;
  padding: 9px 10px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--v29-text);
  font-size: 14px;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  &:hover {
    background: color-mix(in srgb, var(--v29-primary) 8%, transparent);
  }
  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: -2px;
  }
`,Ye=l(j)`
  ${A}
  font-family: ${C};
`,Ke=l.button`
  ${A}
  font-family: ${C};
`,qe=l.button`
  ${te}
  svg {
    width: 12px;
    height: 12px;
    transition: transform 0.2s ease;
  }
  &[aria-expanded='true'] svg {
    transform: rotate(180deg);
  }
`,Je=l.a`
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  padding: 0 4px;
  font-family: ${C};
  font-size: 14px;
  font-weight: 600;
  color: var(--v29-text);
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
    border-radius: 4px;
  }
  @media (max-width: 480px) {
    min-height: 44px;
  }
`,Xe=l(j)`
  ${A}
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  font-family: ${C};
`,Qe=l.a`
  ${A}
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  font-family: ${C};
`,et=l.span`
  font-weight: 600;
`,tt=l.span`
  font-size: 12px;
  /* the full text colour: the muted grey drops below AA on the hover tint */
  color: var(--v29-text);
  opacity: 0.85;
`,nt=({destinations:e})=>{const{t}=O(),[n,a]=p.useState(!1),i=p.useRef(null),o=p.useRef(null),u=I(re,e.length>1);if(p.useEffect(()=>{if(!n)return;const s=c=>{var g;(g=i.current)!=null&&g.contains(c.target)||a(!1)},f=c=>{var g;c.key==="Escape"&&(a(!1),(g=o.current)==null||g.focus())};return document.addEventListener("pointerdown",s),document.addEventListener("keydown",f),()=>{document.removeEventListener("pointerdown",s),document.removeEventListener("keydown",f)}},[n]),e.length===0)return null;if(e.length===1){const[s]=e;return s.external?r.jsx(Je,{href:s.href,"data-login-role":s.role,children:t(`common:loginRole.${s.role}.login`)}):r.jsx(Ze,{to:s.href,"data-login-role":s.role,children:t("common:signIn")})}return r.jsxs(ne,{ref:i,onBlur:s=>{var f;n&&!((f=i.current)!=null&&f.contains(s.relatedTarget))&&a(!1)},children:[r.jsxs(qe,{ref:o,type:"button","aria-expanded":n,"aria-controls":"nav-signin-destinations",onClick:()=>a(s=>!s),children:[t("common:signIn"),r.jsx("svg",{viewBox:"0 0 12 12","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:r.jsx("path",{d:"M2.5 4.5 6 8l3.5-3.5",strokeLinecap:"round",strokeLinejoin:"round"})})]}),u&&r.jsx(u,{open:n,id:"nav-signin-destinations",children:e.map(s=>{const f=r.jsxs(r.Fragment,{children:[r.jsx(et,{children:t(`common:loginRole.${s.role}.label`)}),r.jsx(tt,{children:t(`common:loginRole.${s.role}.hint`)})]});return s.external?r.jsx(Qe,{href:s.href,"data-login-role":s.role,children:f},s.role):r.jsx(Xe,{to:s.href,"data-login-role":s.role,onClick:()=>a(!1),children:f},s.role)})})]})},rt=l.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 9px 10px;
  font-size: 14px;
  color: var(--v29-muted);
`,ot=l.button`
  border: none;
  background: transparent;
  padding: 2px 6px;
  border-radius: 6px;
  font-family: ${C};
  font-size: 13px;
  font-weight: ${e=>e.$active?700:400};
  color: ${e=>e.$active?"var(--v29-primary)":"var(--v29-muted)"};
  cursor: pointer;
  &:hover {
    color: var(--v29-primary);
  }
  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 1px;
  }
`,at=()=>{const{t:e,i18n:t}=O(),n=P(d=>d.token),a=P(d=>d.name),[i,o]=p.useState(!1),u=de(pe.LIST),s=p.useRef(null),f=ue(),c=ee(),g=I(re,n!==null);if(p.useEffect(()=>{if(!i)return;const d=H=>{var w;(w=s.current)!=null&&w.contains(H.target)||o(!1)},F=H=>{H.key==="Escape"&&o(!1)};return document.addEventListener("pointerdown",d),document.addEventListener("keydown",F),()=>{document.removeEventListener("pointerdown",d),document.removeEventListener("keydown",F)}},[i]),!n)return r.jsx(nt,{destinations:c});const h=(a??"?").trim().charAt(0).toUpperCase()||"?",x=t.language,m=B.length>1,b=d=>{he(d)};return r.jsxs(ne,{ref:s,children:[r.jsx(We,{"aria-label":e("common:accountMenu"),"aria-expanded":i,onClick:()=>o(d=>!d),children:h}),g&&r.jsxs(g,{open:i,children:[r.jsx(Ge,{children:a}),u&&r.jsx(Ye,{to:"/portal/orders",onClick:()=>o(!1),children:e("common:orders")}),m&&r.jsxs(rt,{children:[r.jsx("span",{children:e("common:language")}),r.jsx("span",{children:B.map(d=>r.jsx(ot,{$active:x===d,onClick:()=>b(d),children:fe[d]},d))})]}),r.jsx(Ke,{onClick:()=>{o(!1),Fe(),f(ge(),{replace:!0})},children:e("common:signOut")})]})]})},it=l.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px clamp(20px, 4vw, 48px);
  background: var(--v29-nav);
  backdrop-filter: saturate(140%) blur(18px);
  -webkit-backdrop-filter: saturate(140%) blur(18px);
  border-bottom: 1px solid var(--v29-line-soft);

  --brand-logo-color: #ffffff;
  [data-theme='light'] & {
    --brand-logo-color: ${X};
  }

  @media (max-width: 720px) {
    padding: 12px 20px;
  }
`,st=l.div`
  display: flex;
  align-items: center;
  gap: 16px;
  @media (max-width: 480px) {
    gap: 8px;
  }
`,lt=l.span`
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  min-width: 44px;
  .nav-mark {
    display: none;
  }
  @media (max-width: 480px) {
    min-height: 44px;
    ${({$compact:e})=>e?`
      .nav-wordmark { display: none; }
      .nav-mark { display: inline-flex; }
    `:""}
  }
`,ct=l.button`
  appearance: none;
  border: 1px solid var(--v29-line);
  background: transparent;
  color: var(--v29-primary);
  width: 38px;
  height: 38px;
  border-radius: 8px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.15s ease, border-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
  }

  @media (max-width: 480px) {
    width: 44px;
    height: 44px;
    flex-shrink: 0;
  }

  &:hover {
    border-color: var(--v29-primary);
    transform: translateY(-1px);
  }
  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
  }
`,dt=l(j)`
  display: inline-flex;
  align-items: center;
  padding: 10px 20px;
  border-radius: 8px;
  font-family: ${$};
  font-style: italic;
  font-weight: 700;
  font-size: 12px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
  @media (max-width: 480px) {
    min-height: 44px;
    ${({$hideOnNarrow:e})=>e?"display: none;":""}
  }
  @media (max-width: 380px) {
    padding: 10px 12px;
    letter-spacing: 0.06em;
  }
  ${({$ghost:e})=>e?`
    border: 1.5px solid var(--v29-line);
    background: transparent;
    color: var(--v29-text);
    &:hover {
      border-color: var(--v29-primary);
      background: color-mix(in srgb, var(--v29-primary) 8%, transparent);
      transform: translateY(-1px);
    }
  `:`
    border: none;
    background: var(--v29-primary-fill);
    color: var(--v29-on-primary);
    &:hover {
      transform: translateY(-1px);
    }
  `}
  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
  }
`,pt=l.a`
  position: fixed;
  z-index: 101;
  top: 8px;
  left: 12px;
  padding: 12px 16px;
  border-radius: 8px;
  background: var(--v29-primary-fill);
  color: var(--v29-on-primary);
  transform: translateY(calc(-100% - 12px));
  &:focus {
    transform: none;
    outline: 2px solid var(--v29-text);
    outline-offset: 2px;
  }
`,$t=({theme:e,onToggleTheme:t,audience:n="public",mainId:a,homeNavRef:i,onBrand:o})=>{const{t:u}=O(),{pathname:s}=me(),f=ve(),c=s.startsWith("/portal")&&f,g=ee(),h=g.length>0,x=g.some(d=>d.role==="shipper"),m=n==="receiver",b=be("/contact")!==null;return r.jsxs(r.Fragment,{children:[a&&r.jsx(pt,{tabIndex:0,href:`#${a}`,children:u("common:skipToContent")}),r.jsxs(it,{ref:i,"data-home-nav":i?!0:void 0,children:[r.jsx(j,{to:"/","aria-label":u("common:brandHome"),onClick:d=>{!d.metaKey&&!d.ctrlKey&&!d.shiftKey&&!d.altKey&&(o==null||o())},style:{display:"inline-flex"},children:r.jsxs(lt,{$compact:h&&!m,children:[r.jsx("span",{className:"nav-wordmark","aria-hidden":"true",children:r.jsx(G,{height:28,ariaLabel:""})}),r.jsx("span",{className:"nav-mark","aria-hidden":"true",children:r.jsx(G,{height:28,variant:"mark",ariaLabel:""})})]})}),r.jsxs(st,{children:[r.jsx(ct,{onClick:t,"aria-label":u("common:toggleTheme"),children:e==="dark"?r.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[r.jsx("circle",{cx:"12",cy:"12",r:"5"}),r.jsx("path",{d:"M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"})]}):r.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:r.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}),!c&&!m&&r.jsx(dt,{to:b?"/#console":"/contact",$ghost:x,$hideOnNarrow:x,children:u(b?"common:seeItInAction":"common:getEarlyAccess")}),!m&&(h||f)&&r.jsx(at,{})]})]})]})},ut=()=>K(()=>import("./CookieConsentBar-X3zbhNIs.js"),__vite__mapDeps([6,1,2,3,4,5])).then(e=>e.default);function ft(){const[e,t]=p.useState(()=>typeof window>"u"?!1:z(window.innerWidth));return p.useEffect(()=>{const n=window.matchMedia(`(max-width: ${Ce}px)`),a=()=>t(z(window.innerWidth));return a(),n.addEventListener("change",a),()=>n.removeEventListener("change",a)},[]),e}const R="senditgo:edit-cookie-preferences",gt=l.button`
  background: transparent;
  font: inherit;
  font-weight: 600;
  color: var(--v29-text);
  cursor: pointer;
  padding: 0;
  min-height: 44px;
  margin-bottom: 8px;
  border: 0;
  text-decoration: underline;
  text-underline-offset: 3px;
`;function At(){return r.jsx(gt,{type:"button",onClick:()=>window.dispatchEvent(new Event(R)),children:"Change cookie preferences"})}const Nt=()=>{const[e,t]=p.useState(we),[n,a]=p.useState(!1),i=p.useRef(null),o=ft(),u=p.useRef(null),s=I(ut,e===null),f=p.useRef(!1);p.useEffect(()=>{const h=()=>{var b;const m=(b=i.current)==null?void 0:b.querySelector("button");!f.current||!m||(f.current=!1,m.focus())};s&&requestAnimationFrame(h);const x=()=>{u.current=document.activeElement instanceof HTMLElement?document.activeElement:null,t(null),a(!0),f.current=!0,requestAnimationFrame(h)};return window.addEventListener(R,x),()=>window.removeEventListener(R,x)},[s]),p.useEffect(()=>{if(e!==null)return;const h=window.setTimeout(()=>a(!0),1100);return()=>window.clearTimeout(h)},[e]);const c=e===null&&n&&s!==void 0;p.useEffect(()=>{if(!c){_(document.documentElement.style,document.body);return}const h=i.current;if(!h)return;const x=()=>{ye(document.documentElement.style,document.body,Le(h.offsetHeight))};x();const m=new ResizeObserver(x);return m.observe(h),()=>{m.disconnect(),_(document.documentElement.style,document.body)}},[c,o]);const g=h=>{var x;t(h),(x=u.current)==null||x.focus(),u.current=null,ke(h)};return s?r.jsx(s,{ref:i,visible:c,stack:o,onDecide:g}):null};export{vt as B,Lt as C,$ as D,Ft as E,Et as H,Ht as L,M as O,yt as P,bt as R,Ct as S,C as U,jt as a,wt as b,$t as c,Nt as d,At as e,Re as f,kt as g,W as p,St as s,O as u};

import"./request-DQ60lJfk.js";import{R as Y,f as L,s as G}from"./firebase-CEqa7uQV.js";import{d as J,i as q,l as P,r as l,j as o,I as R,g as n,s as A}from"./index-Co6929fK.js";import{P as K,p as Q}from"./PortalShell-BK0L8cxC.js";import{u as Z,s as ee,E as te,L as oe,D as B,U as h}from"./CookieConsent-B4Fth4NW.js";import"./index-DZgmwYj1.js";import"./forceLogout-DWx1af09.js";import"./index-jPvTCT1d.js";class x extends Error{}x.prototype.name="InvalidTokenError";function re(t){return decodeURIComponent(atob(t).replace(/(.)/g,(a,i)=>{let s=i.charCodeAt(0).toString(16).toUpperCase();return s.length<2&&(s="0"+s),"%"+s}))}function ne(t){let a=t.replace(/-/g,"+").replace(/_/g,"/");switch(a.length%4){case 0:break;case 2:a+="==";break;case 3:a+="=";break;default:throw new Error("base64 string is not of the correct length")}try{return re(a)}catch{return atob(a)}}function ae(t,a){if(typeof t!="string")throw new x("Invalid token specified: must be a string");a||(a={});const i=a.header===!0?0:1,s=t.split(".")[i];if(typeof s!="string")throw new x(`Invalid token specified: missing part #${i+1}`);let f;try{f=ne(s)}catch(m){throw new x(`Invalid token specified: invalid base64 for part #${i+1} (${m.message})`)}try{return JSON.parse(f)}catch(m){throw new x(`Invalid token specified: invalid json for part #${i+1} (${m.message})`)}}const ie={name:"SenditGo"},F="portal-recaptcha-container",se=n.div`
  display: flex;
  justify-content: center;
  padding-top: clamp(8px, 6vh, 64px);
`,le=n.div`
  width: 100%;
  max-width: 440px;
  padding: 36px 32px 32px;
  border-radius: 16px;
  background: var(--v29-card);
  border: 1px solid var(--v29-line-soft);
  box-shadow: var(--v29-card-shadow);
`,ce=n.h1`
  font-family: ${B};
  font-style: italic;
  font-weight: 700;
  font-size: 28px;
  letter-spacing: 0.01em;
  line-height: 1.15;
  margin: 0 0 10px;
  color: var(--v29-text);
`,N=n.label`
  display: block;
  font-family: ${h};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--v29-muted);
  margin: 26px 0 8px;
`,C=`
  font-family: ${h};
  font-size: 15px;
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--v29-page);
  border: 1px solid var(--v29-line-soft);
  color: var(--v29-text);
  transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
  &::placeholder { color: var(--v29-muted); }
  &:focus {
    outline: none;
    background: var(--v29-card);
    border-color: var(--v29-primary);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--v29-primary) 20%, transparent);
  }
`,de=n.div`
  display: flex;
  gap: 10px;
`,pe=n.span`
  ${C};
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  color: var(--v29-muted);
  user-select: none;
`,ue=n.input`
  ${C};
  flex: 1;
  min-width: 0;
`,fe=n.input`
  ${C};
  width: 100%;
  text-align: center;
  font-size: 22px;
  letter-spacing: 0.45em;
  font-variant-numeric: tabular-nums;
`,U=n.span`
  display: inline-block;
  width: 14px;
  height: 14px;
  margin-right: 8px;
  border-radius: 50%;
  border: 2px solid color-mix(in srgb, var(--v29-on-primary) 35%, transparent);
  border-top-color: var(--v29-on-primary);
  animation: portal-login-spin 0.7s linear infinite;
  vertical-align: -2px;

  @keyframes portal-login-spin {
    to { transform: rotate(360deg); }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,z=n.button`
  width: 100%;
  margin-top: 26px;
  padding: 15px 30px;
  border: none;
  border-radius: 8px;
  background: var(--v29-primary);
  color: var(--v29-on-primary);
  font-family: ${B};
  font-style: italic;
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease;
  &:hover:not(:disabled) {
    background: var(--v29-primary-hover);
    transform: translateY(-1px);
  }
  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
  }
  &:disabled {
    opacity: 0.65;
    cursor: not-allowed;
  }
`,O=n.button`
  border: none;
  background: transparent;
  padding: 4px 6px;
  font-family: ${h};
  font-size: 13px;
  color: var(--v29-primary);
  cursor: pointer;
  border-radius: 6px;
  &:hover {
    text-decoration: underline;
  }
  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 1px;
  }
  &:disabled {
    color: var(--v29-muted);
    cursor: not-allowed;
    text-decoration: none;
  }
`,me=n.div`
  display: flex;
  justify-content: space-between;
  margin-top: 14px;
`,_=n.p`
  margin: 14px 0 0;
  font-family: ${h};
  font-size: 13.5px;
  color: var(--v29-danger);
`,ge=n.p`
  margin: 6px 0 0;
  font-family: ${h};
  font-size: 13.5px;
  color: var(--v29-muted);
`;n.div`
  margin-top: 18px;
  text-align: center;
`;const Ce=()=>{var $;const{t}=Z(),a=J(),i=q(),s=P(e=>e.login),f=P(e=>e.token),[m,y]=l.useState("phone"),[w,V]=l.useState(""),[k,j]=l.useState(""),[c,v]=l.useState(!1),[b,d]=l.useState(null),p=l.useRef(null),S=l.useRef(null),E=ee(($=i.state)==null?void 0:$.from,"/portal/orders");l.useEffect(()=>{f&&a(E,{replace:!0})},[f]),l.useEffect(()=>()=>{var e;(e=p.current)==null||e.clear(),p.current=null},[]);const T=()=>`+61${w.replace(/[^\d]/g,"").replace(/^0/,"")}`,M=e=>{const r=ae(e.data.token),g=Number.isFinite(r.exp)?r.exp-Math.floor(Date.now()/1e3):86400,D={maxAge:Math.max(60,g),secure:!R,sameSite:"strict"};A("X-Token",e.data.token,D),A("X-Refresh-Token",e.data.refresh,D),s({token:e.data.token,refresh:e.data.refresh,uid:r.uid,name:e.data.name||r.name||"",companyUid:r.companyUid,permission:e.data.permission??[]}),a(E,{replace:!0})},H=e=>{const r=e==null?void 0:e.code;return typeof r=="number"&&r>0?t(`statusCode:${r}`,t("portal:login.loginFailed")):t("portal:login.loginFailed")},I=async()=>{var r,u;if(d(null),w.replace(/[^\d]/g,"").length<8){d(t("portal:login.invalidPhone"));return}v(!0);try{(r=p.current)==null||r.clear(),p.current=new Y(L,F,{size:"invisible"}),S.current=await G(L,T(),p.current),j(""),y("otp")}catch(g){console.error("[portal login] send code failed",g.code),d(t("portal:login.sendFailed")),(u=p.current)==null||u.clear(),p.current=null}finally{v(!1)}},W=async e=>{e.preventDefault(),await I()},X=async e=>{if(e.preventDefault(),d(null),k.replace(/[^\d]/g,"").length!==6){d(t("portal:login.invalidOtp"));return}if(!S.current){y("phone");return}v(!0);try{const u=await(await S.current.confirm(k)).user.getIdToken(),g=await Q({token:u});M(g)}catch(r){const u=r==null?void 0:r.code;d(typeof u=="string"?t("portal:login.otpFailed"):H(r))}finally{v(!1)}};return o.jsx(K,{children:o.jsx(se,{children:o.jsxs(le,{children:[o.jsx(te,{children:t("portal:common.eyebrow")}),o.jsx(ce,{children:t("portal:login.title",{brand:ie.name})}),o.jsx(oe,{children:t("portal:login.lead")}),m==="phone"?o.jsxs("form",{onSubmit:W,noValidate:!0,children:[o.jsx(N,{htmlFor:"portal-login-mobile",children:t("portal:login.mobileLabel")}),o.jsxs(de,{children:[o.jsx(pe,{"aria-hidden":"true",children:"+61"}),o.jsx(ue,{id:"portal-login-mobile",type:"tel",inputMode:"tel",autoComplete:"tel",placeholder:t("portal:login.mobilePlaceholder"),value:w,onChange:e=>V(e.target.value)})]}),b&&o.jsx(_,{role:"alert",children:b}),o.jsxs(z,{type:"submit",disabled:c,"aria-busy":c,children:[c&&o.jsx(U,{"aria-hidden":"true"}),t("portal:login.sendCode")]})]}):o.jsxs("form",{onSubmit:X,noValidate:!0,children:[o.jsx(N,{htmlFor:"portal-login-otp",children:t("portal:login.otpLabel")}),o.jsx(fe,{id:"portal-login-otp",type:"text",inputMode:"numeric",autoComplete:"one-time-code",maxLength:6,placeholder:"••••••",value:k,onChange:e=>j(e.target.value.replace(/[^\d]/g,""))}),o.jsx(ge,{children:t("portal:login.otpHint",{phone:T()})}),b&&o.jsx(_,{role:"alert",children:b}),o.jsxs(z,{type:"submit",disabled:c,"aria-busy":c,children:[c&&o.jsx(U,{"aria-hidden":"true"}),t("portal:login.verify")]}),o.jsxs(me,{children:[o.jsx(O,{type:"button",disabled:c,onClick:()=>{y("phone"),j(""),d(null)},children:t("portal:login.changeNumber")}),o.jsx(O,{type:"button",disabled:c,onClick:()=>{I()},children:t("portal:login.resend")})]})]}),R,o.jsx("div",{id:F})]})})})};export{Ce as LoginPage};

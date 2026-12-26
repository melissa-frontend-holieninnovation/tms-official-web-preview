import{j as e,f as h,g as d,L as ht,r as f,d as q,e as P,h as mt,i as Y,N as L,k as ft}from"./index-CAdIhrU3.js";import{u as b,U as y}from"./CookieConsent-BtP_DuRa.js";import{B as kt}from"./BrandChevron-dwjTZMTs.js";import{T as k,f as J,a as bt,C as z,b as H,S as E,R as Q,E as tt,N as et,D as jt,H as vt,F as yt,c as nt,d as rt,e as st,g as $t,m as w,h as N,i as A,j as D,k as at,s as it,r as ot,l as ct,n as wt,V as St,u as V,M as R,o as Tt,p as Ct,q as It,t as Et,v as Mt,w as Lt}from"./NextStopMapCard-Dqh1VhQk.js";import{z as l}from"./index-jPvTCT1d.js";import{a as Rt}from"./index-DZgmwYj1.js";import"./forceLogout-DHlEuRSm.js";import"./company-BVIr5WnM.js";import"./rotate-ccw-D3F62Zam.js";const _t={check:e.jsx("path",{d:"M5 10.5L8.4 14L15 6.5",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"}),truck:e.jsxs(e.Fragment,{children:[e.jsx("path",{d:"M11 13V5H3V13H11ZM11 13H17V10.5L14.5 8H11V13Z",strokeWidth:"1.7",strokeLinejoin:"round"}),e.jsx("path",{d:"M6 16C6.82843 16 7.5 15.3284 7.5 14.5C7.5 13.6716 6.82843 13 6 13C5.17157 13 4.5 13.6716 4.5 14.5C4.5 15.3284 5.17157 16 6 16Z",strokeWidth:"1.5"}),e.jsx("path",{d:"M14 16C14.8284 16 15.5 15.3284 15.5 14.5C15.5 13.6716 14.8284 13 14 13C13.1716 13 12.5 13.6716 12.5 14.5C12.5 15.3284 13.1716 16 14 16Z",strokeWidth:"1.5"})]}),box:e.jsxs(e.Fragment,{children:[e.jsx("path",{d:"M4 6.5L10 3L16 6.5V13.5L10 17L4 13.5V6.5Z",strokeWidth:"1.7"}),e.jsx("path",{d:"M4.5 6.5L10 9.5M10 9.5L15.5 6.5M10 9.5V16.5",strokeWidth:"1.7"})]}),flag:e.jsx("path",{d:"M6 17V3M6 4H14L12.5 7L14 10H6",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"})},Pt=({icon:t,className:n})=>e.jsx("svg",{className:n,viewBox:"0 0 20 20",fill:"none",stroke:"currentColor","aria-hidden":"true",focusable:"false",children:_t[t]}),S=.4,T=.5;function I(t,n){return 100/(t-1+2*n)}function G(t,n,r){return(r+t)*I(n,r)}function C(t,n,r){return(r+t+.5)*I(n,r)}function v(t){return`${Math.round(t*1e3)/1e3}%`}const $=t=>h`
  @media (max-width: ${bt}px) {
    ${t}
  }
`,zt=d.div`
  position: relative;
  width: 100%;
  max-width: 1100px;
  height: 130px;
  margin: 0 auto;
  font-family: ${y};
  ${$(h`
    height: 112px;
  `)}
`,Ht=d.div`
  position: absolute;
  inset: 0 34px;
  ${$(h`
    inset: 0;
  `)}
`,Nt=d.ol`
  position: absolute;
  inset: 0;
  margin: 0;
  padding: 0;
  list-style: none;
`,At=d.div`
  position: absolute;
  top: 29px;
  left: 0;
  right: 0;
  --point-depth: 9px;
  height: 18px;
  border-radius: 6px;
  overflow: hidden;
  background: var(--trk-rail-future);
  ${$(h`
    top: 28px;
    --point-depth: 7px;
    height: 14px;
    border-radius: 5px;
  `)}
`,lt=d.span`
  position: absolute;
  inset-block: 0;
  left: calc(var(--seg-l) - var(--underlap));
  width: calc(var(--seg-w) + var(--underlap));
  --underlap: ${({$underPoint:t})=>t?"var(--point-depth)":"0px"};
  background: ${({$fill:t})=>t};
  ${$(h`
    left: calc(var(--seg-lm) - var(--underlap));
    width: calc(var(--seg-wm) + var(--underlap));
  `)}
`,Dt=d(lt)`
  &[data-final="true"] { clip-path: none; }
  clip-path: polygon(0 0, calc(100% - var(--point-depth)) 0, 100% 50%,
    calc(100% - var(--point-depth)) 100%, 0 100%);
`,Vt=d(kt)`
  position: absolute;
  top: 50%;
  right: 4px;
  color: ${k.onPrimary};
  width: 13.75px;
  height: 13px;
  transform: translateY(-50%);
  pointer-events: none;

  ${$(h`
    right: 3px;
    width: 10.58px;
    height: 10px;
  `)}
`,Ft=d.li`
  position: static;
  height: 0;
  margin: 0;
`,Bt={done:h`
    background: ${k.blue};
    color: ${k.onPrimary};
  `,"current-blue":h`
    background: ${k.blue};
    color: ${k.onPrimary};
  `,"current-amber":h`
    background: ${k.amber};
    color: ${k.onPrimary};
  `,future:h`
    background: var(--trk-marker-future);
    color: var(--trk-icon-future);
  `},Ot=d.span`
  position: absolute;
  top: 38px;
  left: var(--x);
  width: ${({$current:t})=>t?46:42}px;
  height: ${({$current:t})=>t?46:42}px;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  box-shadow: 0 0 0 ${({$current:t})=>t?5:4}px var(--trk-halo);
  display: flex;
  align-items: center;
  justify-content: center;
  ${({$variant:t})=>Bt[t]}

  svg {
    width: 20px;
    height: 20px;
  }

  ${({$current:t})=>$(h`
      top: 35px;
      left: var(--x-m);
      width: ${t?32:28}px;
      height: ${t?32:28}px;
      box-shadow: 0 0 0 3px var(--trk-halo);

      svg {
        width: 16px;
        height: 16px;
      }
    `)}
`,Gt=d.span`
  position: absolute;
  top: 72px;
  left: var(--x);
  width: min(160px, calc(var(--col) - 8px));
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  text-align: center;

  .label {
    font-size: 13px;
    font-weight: 600;
    line-height: 1.25;
    color: var(--trk-label-ink);
  }

  .date {
    font-size: 12px;
    line-height: 1.25;
    color: var(--trk-muted);
  }

  ${({$state:t})=>$(h`
      top: 62px;
      left: var(--x-m);
      /* +8px so "Order created" (65.8px at 10px) stays on one line down to
         360px; neighbouring labels are short enough to share the overlap */
      width: calc(var(--col-m) + 8px);
      gap: 3px;

      .label {
        font-size: 10px;
        font-weight: ${t==="current"?600:400};
        color: ${t==="future"?"var(--trk-muted)":"var(--trk-label-ink)"};
      }

      .date {
        font-size: 10px;
      }
    `)}
`,Wt=d.span`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
`;function Kt(t){return t.state==="done"?k.blue:t.state==="current"?t.tone==="amber"?"var(--trk-rail-current-amber)":"var(--trk-rail-current-blue)":"var(--trk-rail-future)"}function Ut(t){return t.state==="current"?t.tone==="amber"?"current-amber":"current-blue":t.state}const dt=({milestones:t,timezone:n,label:r})=>{const{t:a}=b(),s=t.length,c=I(s,S),x=I(s,T),p=t.findIndex(o=>o.state!=="done"),i=p===-1?s:p,m=(o,u=o)=>{const g=o===0?0:C(o-1,s,S),j=u===s-1?100:C(u,s,S),O=o===0?0:C(o-1,s,T),gt=u===s-1?100:C(u,s,T);return{"--seg-l":v(g),"--seg-w":v(j-g),"--seg-lm":v(O),"--seg-wm":v(gt-O)}};return e.jsx(zt,{"data-testid":"milestone-rail","data-count":s,children:e.jsxs(Ht,{style:{"--col":v(c),"--col-m":v(x)},children:[e.jsxs(At,{"aria-hidden":"true","data-testid":"milestone-rail-track",children:[t.slice(i).map((o,u)=>e.jsx(lt,{"data-testid":"milestone-rail-segment","data-state":o.state,$underPoint:i>0&&u===0,$fill:Kt(o),style:m(i+u)},o.key)),i>0&&e.jsx(Dt,{"data-testid":"milestone-rail-complete","data-final":i===s,$fill:k.blue,style:m(0,i-1),children:i<s&&e.jsx(Vt,{})})]}),e.jsx(Nt,{"aria-label":r,children:t.map((o,u)=>{const g=o.state==="current";return e.jsxs(Ft,{"data-testid":"milestone","data-key":o.key,"data-state":o.state,"data-tone":g?o.tone:void 0,"aria-current":g?"step":void 0,style:{"--x":v(G(u,s,S)),"--x-m":v(G(u,s,T))},children:[e.jsx(Ot,{"aria-hidden":"true","data-testid":"milestone-marker",$variant:Ut(o),$current:g,children:e.jsx(Pt,{icon:o.icon})}),e.jsxs(Gt,{$state:o.state,children:[e.jsx("span",{className:"label",children:a(o.labelKey)}),e.jsx("span",{className:"date",children:o.at?J(o.at,n):"—"}),e.jsx(Wt,{children:a(`tracking:guest.milestoneState.${o.state}`)})]})]},o.key)})})]})})},Zt=d(N)`
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 24px 28px 22px;
  ${w(h`
    gap: 12px;
    padding: 16px 14px 14px;
  `)}
`,Xt=d.div`
  display: grid;
  grid-template-columns: minmax(0, 480fr) minmax(0, 792fr);
  gap: 16px;
  /* content-driven heights (2026-10-20): each card is as tall as its own
     content, so a long history no longer stretches Details into empty space
     (213px at 1440 with seven events). Neither card has a fixed height. */
  align-items: start;
  @media (max-width: 1024px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }
`;d.p`
  align-self: flex-start;
  margin: 0;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px dashed var(--trk-border);
  font-family: ${y};
  font-size: 12px;
  font-weight: 600;
  color: var(--trk-muted);
`;const F=()=>null,qt=({shipment:t,asOf:n})=>{const{t:r}=b(),a=rt(t,"public");return e.jsxs(Zt,{"data-testid":"summary-card","aria-label":r("tracking:guest.summary.progress"),children:[e.jsx(st,{shipment:t,taxonomy:"public"}),a&&e.jsx(dt,{milestones:a,timezone:t.timezone,label:r("tracking:guest.summary.progress")}),e.jsx($t,{shipment:t,now:n})]})},ut=({result:t,onRetry:n,backTo:r})=>{const{t:a}=b(),s=t.kind;return e.jsx(yt,{testId:`lookup-${s}`,text:a(`tracking:guest.error.${s}`),onRetry:s==="unavailable"?n:void 0,children:r&&e.jsx(nt,{as:ht,to:r,children:a("tracking:guest.result.back")})})},Yt=({loading:t,result:n,onRetry:r,nextStopMapOn:a,asOf:s})=>e.jsx(z,{children:e.jsx(H,{children:e.jsxs(E,{children:[e.jsx(F,{}),t&&e.jsx(Q,{}),!t&&(n==null?void 0:n.kind)==="ok"&&e.jsxs(e.Fragment,{children:[e.jsx(qt,{shipment:n.shipment,asOf:s}),e.jsx(tt,{shipment:n.shipment}),e.jsx(et,{enabled:a,shipment:n.shipment,audience:"public",layout:"wide"}),e.jsxs(Xt,{children:[e.jsx(jt,{shipment:n.shipment}),e.jsx(vt,{shipment:n.shipment})]})]}),!t&&n&&n.kind!=="ok"&&e.jsx(ut,{result:n,onRetry:r,backTo:"/track"})]})})}),Jt={baseURL:void 0},pt=Rt.create(Jt),Qt=async t=>{const n=t.data;if(Number(n==null?void 0:n.code)>0)throw n;return n};pt.interceptors.response.use(Qt,t=>Promise.reject(t));const te="/api/v2/guest/shipment/track",W=["created","scheduled","ready_for_pickup","in_transit","delivered","completed","cancelled"],ee=["order_created","scheduled","picked_up","arrived","signed","completed","rescheduled","item_exception","cancelled"],ne=["rescheduled","items_missing","items_damaged","wrong_delivery","cancelled"],M=l.object({suburb:l.string(),state:l.string(),postcode:l.string()}),xt=l.object({orderId:l.string(),carrierName:l.string().nullable(),stage:l.enum(W),badge:l.enum([...W,"exception"]),proofType:l.enum(["signature","contactless","qrcode"]).nullable(),estimatedDelivery:l.object({date:l.string(),timeWindow:l.enum(["AM","PM"]).nullable()}).nullable(),shipDate:l.string().nullable(),origin:M.nullable(),destination:M.nullable(),packages:l.object({current:l.number().int(),affected:l.number().int()}),timezone:l.string().nullable().transform(t=>t??""),exceptions:l.array(l.object({type:l.enum(ne),occurredAt:l.string().nullable(),count:l.number().int().optional()})),travelHistory:l.array(l.object({time:l.string(),activity:l.enum(ee),location:M.nullable()}))}),re=/name|phone|mobile|email|street|address|driver|^lat|lat$|lng|latitude|longitude|coordinate|polyline|^path$|gps|position|route|^stops?$|^plan|vehicle|plate|signature|photo|image|price|pricing|^uid$|uid$/i,se=new Set(["carrierName"]);function _(t,n=""){return Array.isArray(t)?t.flatMap((r,a)=>_(r,`${n}[${a}]`)):t&&typeof t=="object"?Object.entries(t).flatMap(([r,a])=>{const s=n?`${n}.${r}`:r;return[...!se.has(r)&&re.test(r)?[s]:[],..._(a,s)]}):[]}function ae(t){const n=t.trim();return/^[A-Za-z0-9]{1,9}$/.test(n)?n.toUpperCase():null}function K(t){const n=Number(t==null?void 0:t.code);if(n===39)return{kind:"notFound"};if(n===7)return{kind:"format"};if(n!==0)return{kind:"unavailable"};if(_(t==null?void 0:t.data).length>0)return{kind:"unavailable"};const r=xt.safeParse(t==null?void 0:t.data);return r.success?{kind:"ok",shipment:r.data}:{kind:"unavailable"}}async function ie(t){var n;try{const r=await pt.post(te,{orderId:t});return K(r)}catch(r){return((n=r==null?void 0:r.response)==null?void 0:n.status)===429?{kind:"rateLimited"}:r&&typeof r=="object"&&"code"in r&&typeof r.code=="number"?K(r):{kind:"unavailable"}}}function B(t){const[n,r]=f.useState(()=>t!=null&&t.shipment?{kind:"done",orderId:t.orderId,result:{kind:"ok",shipment:t.shipment}}:{kind:"idle"}),a=f.useRef(0),s=f.useRef(!0);f.useEffect(()=>(s.current=!0,()=>{s.current=!1}),[]);const c=f.useCallback(async p=>{const i=++a.current,m=ae(p);if(!m){const u={kind:"format"};return r({kind:"done",orderId:p.trim(),result:u}),u}r({kind:"loading",orderId:m});const o=await ie(m);return!s.current||i!==a.current?null:(r({kind:"done",orderId:m,result:o}),o)},[]),x=f.useRef(t&&!t.shipment?t.orderId:null);return f.useEffect(()=>{if(x.current){const p=x.current;x.current=null,c(p)}},[c]),{state:n,lookup:c}}const Le=()=>{const{t}=b(),n=q(),{state:r,lookup:a}=B(),[s,c]=f.useState(""),x=async()=>{const i=await a(s);(i==null?void 0:i.kind)==="ok"&&(ot("public",i.shipment.orderId),n("/track/result",{state:{orderId:i.shipment.orderId,shipment:i.shipment}}))},p=r.kind==="done"?r.result:null;return e.jsxs(A,{title:t("tracking:guest.pageTitle.entry"),audience:"public",children:[e.jsx(D,{eyebrow:t("tracking:guest.entry.eyebrow"),title:t("tracking:guest.entry.title"),subtitle:t("tracking:guest.entry.subtitle")}),e.jsx(z,{children:e.jsx(H,{children:e.jsxs(E,{style:{paddingTop:24},children:[e.jsx(F,{}),e.jsx(at,{value:s,onChange:c,onSubmit:x,busy:r.kind==="loading",message:it(p,t)})]})})})]})},oe=d.div`
  display: grid;
  /* 567:463 / 567:507: the status column is 830px, flush with the search bar */
  grid-template-columns: minmax(0, 830px) minmax(0, 1fr);
  gap: 14px;
  align-items: start;
  @media (max-width: 1024px) {
    grid-template-columns: minmax(0, 1fr);
  }
`,ce=d.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`,le=d(N)`
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 24px 26px;
  ${w(h`
    gap: 12px;
    padding: 16px 14px 14px;
  `)}
`,de=d.p`
  margin: -6px 0 4px;
  font-family: ${y};
  font-size: 26px;
  font-weight: 700;
  line-height: 31px;
  color: var(--trk-ink);
  ${w(h`
    font-size: 20px;
    line-height: 24px;
  `)}
`,U=d.p`
  margin: -8px 0 0;
  font-family: ${y};
  font-size: ${({$strong:t})=>t?18:14}px;
  font-weight: ${({$strong:t})=>t?600:400};
  line-height: 1.3;
  color: ${({$strong:t})=>t?"var(--trk-ink)":"var(--trk-muted)"};
  ${({$strong:t})=>w(h`
      font-size: ${t?15:12}px;
    `)}
`,Z=d(N)`
  padding: 22px;
  ${w(h`
    padding: 16px;
  `)}
`,X=d(R).attrs({as:"h2"})`
  display: block;
  margin: 0;
`,ue=d.dl`
  margin: 10px 0 0;

  div {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    min-height: 38px;
  }

  dt {
    font-family: ${y};
    font-size: 12px;
    color: var(--trk-muted);
  }

  dd {
    margin: 0;
    font-family: ${y};
    font-size: 13px;
    text-align: right;
    color: var(--trk-ink);
  }
`,pe=d.p`
  margin: 12px 0 14px;
  font-family: ${y};
  font-size: 14px;
  line-height: 1.45;
  color: var(--trk-muted);
`,xe=d(nt)`
  width: 100%;
`,ge=d.div`
  width: min(100%, 830px);
`,he=d.details`
  summary {
    cursor: pointer;
    font-family: ${y};
    font-size: 14px;
    font-weight: 600;
    color: var(--trk-link);
    min-height: 44px;
    display: flex;
    align-items: center;
    border-radius: 6px;

    &:focus-visible {
      outline: 2px solid #007fff;
      outline-offset: 2px;
    }
  }

  ol {
    margin-top: 6px;
  }
`;function me(t,n){const r=V(t,n),a=Lt(t).filter(([c])=>c!=="shipDate"),s=a.findIndex(([c])=>c==="packages");return a.splice(s<0?a.length:s,0,["eta",r.label,r.value]),a}const fe=({shipment:t,nextStopMapOn:n,nextStopPanel:r,asOf:a})=>{const{t:s}=b(),c=V(t,a),x=me(t,a),p=rt(t,"consignee"),i=t.travelHistory[t.travelHistory.length-1]??null,m=t.timezone,o=t.travelHistory.length;return e.jsxs(oe,{children:[e.jsxs(E,{children:[e.jsxs(le,{"data-testid":"consignee-status-card",children:[e.jsx(st,{shipment:t,taxonomy:"consignee"}),e.jsx(R,{children:c.label}),e.jsx(de,{"data-testid":"eta-value",children:c.value}),p&&e.jsx(dt,{milestones:p,timezone:m,label:s("tracking:guest.summary.progress")}),e.jsx(R,{children:s("tracking:guest.latest.label")}),e.jsx(U,{$strong:!0,"data-testid":"latest-value",children:s(i?`tracking:guest.activity.${i.activity}`:"tracking:guest.latest.none")}),i&&e.jsx(U,{children:[J(i.time,m,!0),Tt(i.time,m),Ct(i.location)].filter(Boolean).join(" · ")}),o>0&&e.jsxs(he,{"data-testid":"consignee-history",children:[e.jsx("summary",{children:s("tracking:guest.consignee.historyToggle",{count:o})}),e.jsx(It,{shipment:t})]})]}),e.jsx(tt,{shipment:t,showContact:!1}),r??e.jsx(et,{enabled:n,shipment:t,audience:"receiver",layout:"column"})]}),e.jsxs(ce,{children:[e.jsxs(Z,{"data-testid":"consignee-details-card","aria-labelledby":"trk-c1-details",children:[e.jsx(X,{id:"trk-c1-details",children:s("tracking:guest.details.title")}),e.jsx(ue,{children:x.map(([u,g,j])=>e.jsxs("div",{"data-row":u,children:[e.jsx("dt",{children:g}),e.jsx("dd",{children:j})]},u))})]}),e.jsxs(Z,{"data-testid":"consignee-help-card","aria-labelledby":"trk-c1-help",children:[e.jsx(X,{id:"trk-c1-help",children:s("tracking:guest.help.title")}),e.jsx(pe,{children:s("tracking:guest.help.body")}),e.jsx(xe,{href:Et(`Delivery question — ${t.orderId}`),children:s("tracking:guest.help.contact")})]})]})]})},ke=({shipment:t,loading:n})=>{const{t:r}=b();return e.jsx(St,{role:"status","aria-live":"polite","data-testid":"consignee-announcer",children:n?r("tracking:guest.error.loading"):t?e.jsx(be,{shipment:t}):""})},be=({shipment:t})=>{const{t:n}=b(),r=V(t),a=Mt(t,"consignee");return e.jsx(e.Fragment,{children:n("tracking:guest.consignee.resultStatus",{status:n(a.labelKey),label:r.label,value:r.value})})},je=()=>{const{t}=b(),n=P("nextStopMap"),[r]=f.useState(()=>ct("consignee")),{state:a,lookup:s}=B(r?{orderId:r}:null),[c,x]=f.useState(r??""),p=async u=>{const g=await s(u);g&&(g.kind==="ok"?ot("consignee",g.shipment.orderId):(g.kind==="notFound"||g.kind==="format")&&wt("consignee"))};f.useEffect(()=>{a.kind==="done"&&a.result.kind==="ok"&&x(a.result.shipment.orderId)},[a]);const i=a.kind==="done"?a.result:null,m=a.kind==="done"?a.orderId:c,o=(i==null?void 0:i.kind)==="format"?it(i,t):null;return e.jsxs(A,{title:t("tracking:guest.pageTitle.consignee"),audience:"receiver",children:[e.jsx(D,{eyebrow:t("tracking:guest.consignee.eyebrow"),title:t("tracking:guest.consignee.title"),subtitle:t("tracking:guest.consignee.subtitle")}),e.jsx(z,{children:e.jsx(H,{children:e.jsxs(E,{style:{paddingTop:18},children:[e.jsx(F,{}),e.jsx(ge,{children:e.jsx(at,{value:c,onChange:x,onSubmit:()=>void p(c),busy:a.kind==="loading",message:o})}),e.jsx(ke,{loading:a.kind==="loading",shipment:(i==null?void 0:i.kind)==="ok"?i.shipment:null}),a.kind==="loading"&&e.jsx(Q,{}),(i==null?void 0:i.kind)==="ok"&&e.jsx(fe,{shipment:i.shipment,nextStopMapOn:n}),i&&i.kind!=="ok"&&i.kind!=="format"&&e.jsx(ut,{result:i,onRetry:()=>void p(m)})]})})})]})},ve=()=>{const{t}=b(),n=Y(),r=q(),a=ft(),s=P("nextStopMap"),c=n.state??null,[x]=f.useState(()=>{const u=typeof(c==null?void 0:c.orderId)=="string"?c.orderId:null;if(u){const j=a==="PUSH"?xt.safeParse(c==null?void 0:c.shipment):null;return{orderId:u,shipment:j!=null&&j.success?j.data:null}}const g=ct("public");return g?{orderId:g,shipment:null}:null}),{state:p,lookup:i}=B(x);if(f.useEffect(()=>{(c==null?void 0:c.shipment)!==void 0&&x&&r(n.pathname,{replace:!0,state:{orderId:x.orderId}})},[]),!x)return e.jsx(L,{to:"/track",replace:!0});const m=p.kind!=="done",o=p.kind==="done"?p.result:null;return e.jsxs(A,{title:t("tracking:guest.pageTitle.result"),audience:"public",children:[e.jsx(D,{backTo:{to:"/track",label:t("tracking:guest.result.back")},title:t("tracking:guest.result.title"),subtitle:t("tracking:guest.result.subtitle"),focusTitle:!0}),e.jsx(Yt,{loading:m,result:o,onRetry:()=>void i(x.orderId),nextStopMapOn:s})]})},Re=()=>{const{token:t=""}=mt(),{search:n}=Y(),r=P("consigneeTrack");return t==="result"?e.jsx(ve,{}):t==="delivery"?r?e.jsx(je,{}):e.jsx(L,{to:{pathname:"/track",search:n},replace:!0}):e.jsx(L,{to:{pathname:"/track",search:n},replace:!0})};export{Le as TrackEntryPage,Re as TrackResultPage};

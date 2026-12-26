const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/NextStopMapCanvas-DxVWo4rY.js","assets/index-D-p4k28N.js","assets/index-C8OI3_Hp.css","assets/CookieConsent-SIWV8VOa.js","assets/forceLogout-Cc5KBXnf.js","assets/company-BVIr5WnM.js","assets/rotate-ccw-DXKNAMtV.js","assets/index-ibl8YJur.js"])))=>i.map(i=>d[i]);
var ft=Object.defineProperty;var xt=(t,a,r)=>a in t?ft(t,a,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[a]=r;var X=(t,a,r)=>xt(t,typeof a!="symbol"?a+"":a,r);import{g as s,f as d,u as gt,r as x,j as e,H as ht,L as kt,E as mt,R as bt,_ as vt}from"./index-D-p4k28N.js";import{S as yt,P as wt,c as jt,d as $t,u as b,U as p,D as G}from"./CookieConsent-SIWV8VOa.js";import{C as St}from"./company-BVIr5WnM.js";import{c as N,R as Et}from"./rotate-ccw-DXKNAMtV.js";import{z as f}from"./index-ibl8YJur.js";const Tt=N("AlertTriangle",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z",key:"c3ski4"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]),Ct=N("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]),zt=N("Check",[["polyline",{points:"20 6 9 17 4 12",key:"10jjfj"}]]),_t=N("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]),Dt=N("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]),J="Australia/Sydney";function Nt(t){if(!t)return J;try{return new Intl.DateTimeFormat("en-AU",{timeZone:t}).format(0),t}catch{return J}}function V(t,a,r){const i={};for(const n of new Intl.DateTimeFormat("en-AU",{timeZone:Nt(a),...r}).formatToParts(t))i[n.type]=n.value;return i}const At=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function $(t,a,r=!1){const i=V(new Date(t),a,{weekday:"short",day:"numeric",month:"numeric",year:"numeric"}),n=At[Number(i.month)-1]??i.month;return`${i.weekday}, ${Number(i.day)} ${n}${r?` ${i.year}`:""}`}function I(t,a){const r=V(new Date(t),a,{hour:"numeric",minute:"2-digit",hour12:!0});return`${r.hour}:${r.minute} ${(r.dayPeriod??"").toUpperCase()}`.trim()}function st(t,a){const r=V(t,a,{year:"numeric",month:"2-digit",day:"2-digit"});return`${r.year}-${r.month}-${r.day}`}function L(t,a=!1){return $(`${t}T12:00:00.000Z`,"UTC",a)}function Lt(t,a,r=new Date){const i=st(r,a);if(t===i)return"today";const[n,o,l]=i.split("-").map(Number),c=new Date(Date.UTC(n,o-1,l+1)).toISOString().slice(0,10);return t===c?"tomorrow":null}function Ft(t,a,r=new Date){const[i,n,o]=st(r,a).split("-").map(Number),[l,c,h]=t.split("-").map(Number);return Math.round((Date.UTC(l,c-1,h)-Date.UTC(i,n-1,o))/864e5)}function R(t){return t?`${t.suburb}, ${t.state}`:null}function lt(t){return t?`${t.suburb} ${t.state} ${t.postcode}`.trim():null}const Mt=d`
  --trk-page: #ffffff;
  --trk-band: #ffffff;
  --trk-card: #ffffff;
  --trk-section: #f8fafc;
  --trk-border: #e5e7eb;
  --trk-ink: #071120;
  --trk-label-ink: #0b1020;
  /* #6E7480 in the reference; darkened to clear 4.5:1 on white and on the
     #f8fafc section fill (5.6 / 5.3) — AA, recorded as a deviation. */
  --trk-muted: #646a76;
  /* interaction only (hover); not a surface */
  --trk-tint: #eaf4ff;
  --trk-table-head: var(--trk-section);
  --trk-link: #003df2;
  --trk-history-date: #003df2;
  --trk-halo: #ffffff;
  --trk-rail-future: #f4f7fb;
  --trk-rail-current-amber: #fff2e5;
  --trk-rail-current-blue: #eaf4ff;
  --trk-marker-future: #dbe0e9;
  --trk-icon-future: #536173;
  --trk-chip-amber-bg: var(--v29-navy);
  --trk-amber-ink: var(--v29-accent-art);
  --trk-chip-blue-bg: #eaf4ff;
  --trk-blue-ink: #003df2;
  --trk-chip-red-bg: #fdecec;
  --trk-red-ink: #b42318;
  /* #007FFF as 10px text on the tint is 3.6:1; the label uses the primary
     ink instead. #007FFF stays on marks, tints and focus rings. */
  --trk-eta-label-mobile: #003df2;
`,It=d`
  --trk-page: var(--v29-page);
  --trk-band: var(--v29-raised);
  --trk-card: var(--v29-card);
  --trk-border: var(--v29-line-soft);
  --trk-ink: var(--v29-text);
  --trk-label-ink: var(--v29-text);
  --trk-muted: var(--v29-muted);
  --trk-tint: rgba(0, 127, 255, 0.14);
  --trk-section: rgba(147, 163, 188, 0.08);
  --trk-table-head: var(--trk-section);
  --trk-link: #6fb4ff;
  --trk-history-date: #6fb4ff;
  --trk-halo: var(--v29-card);
  --trk-rail-future: rgba(147, 163, 188, 0.18);
  --trk-rail-current-amber: rgba(234, 129, 24, 0.38);
  --trk-rail-current-blue: rgba(0, 127, 255, 0.22);
  --trk-marker-future: #2a3d5c;
  --trk-icon-future: #93a3bc;
  --trk-chip-amber-bg: rgba(234, 129, 24, 0.16);
  --trk-amber-ink: var(--v29-accent-art);
  --trk-chip-blue-bg: rgba(0, 127, 255, 0.16);
  --trk-blue-ink: #6fb4ff;
  --trk-chip-red-bg: rgba(229, 72, 77, 0.16);
  --trk-red-ink: #f26b6f;
  --trk-eta-label-mobile: #6fb4ff;
`,m={blue:"#007FFF",primaryFill:"#003DF2",amber:"#EA8118",onPrimary:"#FFFFFF"},Rt=640,Pt=s.div`
  ${Mt}
  [data-theme='dark'] & {
    ${It}
  }
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  background: var(--trk-page);
  color: var(--trk-ink);

  /* The shared SiteNav is fixed and its height varies by breakpoint (69–74px),
     so paint the band colour up under it: no strip of page colour between the
     header and the title band at any width (visible in dark theme, where band
     and page differ; in light both are white). */
  &::before {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    top: -80px;
    height: 80px;
    background: var(--trk-band);
  }
`,Bt=["in_transit","delivered","completed"],Ht=["delivered","completed"];function H(t,...a){for(const r of a){const i=t.travelHistory.find(n=>n.activity===r);if(i)return i.time}return null}function O(t){const a=t.travelHistory[t.travelHistory.length-1];return a?a.time:null}function Ot(t){return t==="delivered"?"flag":t==="inTransit"?"truck":"box"}function W(t,a,r,i,n={}){return t.map((o,l)=>{const c=l<a?"done":l===a?"current":"future",h=c==="done"?"check":c==="current"&&r==="amber"?"truck":Ot(o);return{key:o,labelKey:`tracking:guest.milestone.${c==="current"&&n[o]?n[o]:o}`,state:c,tone:c==="current"?r:"blue",icon:h,at:c==="future"?null:i[o]??null}})}const Q=["orderCreated","pickedUp","inTransit","delivered"],tt=["preparing","inTransit","delivered"];function Ut(t,a){const{stage:r}=t;if(r==="cancelled")return null;const i=H(t,"order_created"),n=H(t,"picked_up"),o=H(t,"signed","completed","arrived"),l=Ht.includes(r),c=Bt.includes(r);if(a==="public"){const v=l?Q.length:c?2:1;return W(Q,v,v===2?"amber":"blue",{orderCreated:i,pickedUp:c||l?n:null,inTransit:l?n:O(t),delivered:o},{pickedUp:"awaitingPickup"})}const h=l?tt.length:c?1:0;return W(tt,h,h===1?"amber":"blue",{preparing:c||l?i:O(t),inTransit:l?n:O(t),delivered:o})}function Kt(t,a){const r=Ut(t,a);if(!r)return{labelKey:"tracking:guest.chip.cancelled",tone:"red"};const i=r.find(n=>n.state==="current");return i?{labelKey:i.labelKey,tone:i.tone}:{labelKey:"tracking:guest.milestone.delivered",tone:"blue"}}const Z={public:"sg-track-lookup",consignee:"sg-track-delivery-lookup"},Yt=["sendit-go.track.recentlyTracked.v1"];function lr(t,a){try{sessionStorage.setItem(Z[t],a)}catch{}}function cr(t){try{return sessionStorage.getItem(Z[t])}catch{return null}}function dr(t){try{sessionStorage.removeItem(Z[t])}catch{}}function Gt(){try{for(const t of Yt)localStorage.removeItem(t)}catch{}}const u=t=>d`
  @media (max-width: ${Rt}px) {
    ${t}
  }
`,M=s.span`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
`,Vt=s.main`
  flex: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  /* the shared SiteNav is fixed: 16px + 41px CTA + 16px + 1px hairline */
  padding-top: 74px;
  @media (max-width: 720px) {
    padding-top: 69px;
  }
`,Zt=s.div`
  width: 100%;
  max-width: calc(1288px + 2 * clamp(16px, 5.3vw, 76px));
  margin: 0 auto;
  padding: 0 clamp(16px, 5.3vw, 76px);
  ${u(d`
    padding: 0 16px;
  `)}
`,ur=({title:t,audience:a,children:r})=>{const{mode:i,toggleTheme:n}=gt();return x.useEffect(()=>{Gt()},[]),e.jsxs(e.Fragment,{children:[e.jsx(yt,{}),e.jsxs(ht,{children:[e.jsx("title",{children:t}),e.jsx("meta",{name:"robots",content:"noindex"})]}),e.jsxs(wt,{children:[e.jsx(jt,{theme:i,onToggleTheme:n,audience:a}),e.jsx(Vt,{children:e.jsx(Pt,{children:r})}),e.jsx($t,{})]})]})},qt=s.section`
  background: var(--trk-band);
  /* white band on a white page: a hairline marks where the header ends */
  border-bottom: 1px solid var(--trk-border);
  padding: 28px 0 21px;
  ${u(d`
    padding: 20px 0 18px;
  `)}
`,Xt=s.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  padding-left: 4px;
  ${u(d`
    gap: 8px;
    padding-left: 2px;
  `)}
`,Jt=s(kt)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: ${p};
  font-size: 14px;
  font-weight: 600;
  line-height: 17px;
  color: var(--trk-link);
  text-decoration: none;
  border-radius: 4px;

  svg {
    width: 14px;
    height: 14px;
  }

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid ${m.blue};
    outline-offset: 2px;
  }

  ${u(d`
    font-size: 12px;
    line-height: 15px;
    min-height: 44px;
    margin: -14px 0;
  `)}
`,Wt=s.p`
  margin: 0;
  font-family: ${p};
  font-size: 12px;
  font-weight: 700;
  line-height: 15px;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  /* #007FFF as 12px text on the band is 3.6:1; text uses the primary ink */
  color: var(--trk-link);
`,Qt=s.h1`
  margin: 0;
  font-family: ${G};
  font-style: italic;
  font-weight: 700;
  font-size: 62px;
  /* the reference's 98px text box at 62px (567:846) */
  line-height: 98px;
  color: var(--trk-ink);

  &:focus {
    outline: none;
  }

  ${u(d`
    font-size: 40px;
    line-height: 49px;
  `)}
`,te=s.p`
  margin: 0;
  font-family: ${p};
  font-size: 18px;
  line-height: 22px;
  color: var(--trk-muted);
  ${u(d`
    font-size: 13px;
    line-height: 17px;
    max-width: 340px;
  `)}
`,pr=({title:t,subtitle:a,eyebrow:r,backTo:i,focusTitle:n})=>{const o=x.useRef(null);return x.useEffect(()=>{var l;n&&((l=o.current)==null||l.focus())},[n]),e.jsx(qt,{"data-testid":"track-title-band",children:e.jsx(Zt,{children:e.jsxs(Xt,{children:[i&&e.jsxs(Jt,{to:i.to,children:[e.jsx(Ct,{"aria-hidden":"true"}),i.label]}),r&&e.jsx(Wt,{children:r}),e.jsx(Qt,{ref:o,tabIndex:n?-1:void 0,children:t}),e.jsx(te,{children:a})]})})})},fr=s.div`
  padding: 0 0 48px;
  ${u(d`
    padding: 16px 0 32px;
  `)}
`,xr=s.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  ${u(d`
    gap: 14px;
  `)}
`,C=s.section`
  background: var(--trk-card);
  border: 1px solid var(--trk-border);
  border-radius: 14px;
  padding: 22px 26px 27px;
  min-width: 0;
  ${u(d`
    border-radius: 12px;
    padding: 16px;
  `)}
`,q=s.h2`
  margin: 0 0 18px;
  font-family: ${G};
  font-style: italic;
  font-weight: 700;
  font-size: 30px;
  /* the reference's 47px title box (567:873 / 567:893) */
  line-height: 47px;
  color: var(--trk-ink);
  ${u(d`
    font-size: 22px;
    line-height: 1.25;
    margin-bottom: 10px;
  `)}
`,z=s.span`
  font-family: ${p};
  font-size: 11px;
  font-weight: 700;
  line-height: 13px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--trk-muted);
  ${u(d`
    font-size: 10px;
    line-height: 12px;
  `)}
`,ee={amber:d`
    background: var(--trk-chip-amber-bg);
    color: var(--trk-amber-ink);
    --dot: ${m.amber};
  `,blue:d`
    background: var(--trk-chip-blue-bg);
    color: var(--trk-blue-ink);
    --dot: ${m.blue};
  `,red:d`
    background: var(--trk-chip-red-bg);
    color: var(--trk-red-ink);
    --dot: var(--trk-red-ink);
  `},re=s.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 999px;
  font-family: ${p};
  font-size: 14px;
  font-weight: 600;
  line-height: 17px;
  white-space: nowrap;
  ${({$tone:t})=>ee[t]}

  &::before {
    content: '';
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--dot);
    flex-shrink: 0;
  }

  ${u(d`
    gap: 6px;
    padding: 6px 10px;
    font-size: 11px;
    line-height: 13px;

    &::before {
      width: 8px;
      height: 8px;
    }
  `)}
`,ae=({shipment:t,taxonomy:a})=>{const{t:r}=b(),i=Kt(t,a);return e.jsx(re,{$tone:i.tone,"data-testid":"status-chip","data-tone":i.tone,children:r(i.labelKey)})},ie=s.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 60px;
  ${u(d`
    min-height: 54px;
    align-items: flex-start;
  `)}
`,ne=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,oe=s.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,se=s.span`
  font-family: ${p};
  font-size: 30px;
  font-weight: 700;
  line-height: 36px;
  color: var(--trk-ink);
  letter-spacing: 0.01em;
  ${u(d`
    font-size: 20px;
    line-height: 24px;
  `)}
`,le=s.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: ${m.blue};
  cursor: pointer;

  svg {
    width: 20px;
    height: 20px;
  }

  &:hover {
    background: var(--trk-tint);
  }

  &:focus-visible {
    outline: 2px solid ${m.blue};
    outline-offset: 2px;
  }

  ${u(d`
    width: 44px;
    height: 44px;
    margin: -10px -10px -10px -6px;

    svg {
      width: 18px;
      height: 18px;
    }
  `)}
`,gr=({shipment:t,taxonomy:a})=>{const{t:r}=b(),[i,n]=x.useState("idle"),o=async()=>{try{await navigator.clipboard.writeText(t.orderId),n("copied")}catch{n("failed")}window.setTimeout(()=>n("idle"),4e3)};return e.jsxs(ie,{children:[e.jsxs(ne,{children:[e.jsx(z,{children:r("tracking:guest.summary.trackingNumber")}),e.jsxs(oe,{children:[e.jsx(se,{"data-testid":"tracking-number",children:t.orderId}),e.jsx(le,{type:"button",onClick:o,"aria-label":r("tracking:guest.summary.copy"),children:i==="copied"?e.jsx(zt,{"aria-hidden":"true"}):e.jsx(_t,{"aria-hidden":"true"})}),e.jsx(M,{role:"status","aria-live":"polite",children:i==="copied"?r("tracking:guest.summary.copied"):i==="failed"?r("tracking:guest.summary.copyFailed"):""})]})]}),e.jsx(ae,{shipment:t,taxonomy:a})]})},ce=s.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 1px minmax(0, 1fr);
  column-gap: 96px;
  align-items: start;
  min-height: 96px;
  padding: 12px 20px;
  border-radius: 10px;
  /* neutral section fill for every state (no blue panel wash); the cancelled
     state keeps its muted label, the live state its blue micro-label accent */
  background: var(--trk-section);
  border: 1px solid var(--trk-border);
  ${({$neutral:t})=>u(d`
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: 12px;
      min-height: 0;
      padding: 0;
      background: transparent;
      border: 0;
      --eta-mobile-bg: var(--trk-section);
      --eta-mobile-label: ${t?"var(--trk-muted)":"var(--trk-eta-label-mobile)"};
    `)}
`,de=s.span`
  align-self: center;
  width: 1px;
  height: 60px;
  background: var(--trk-border);
  ${u(d`
    display: none;
  `)}
`,et=s.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;

  .value {
    font-family: ${p};
    font-size: 20px;
    font-weight: 700;
    line-height: 24px;
    color: var(--trk-ink);
  }

  .sub {
    font-family: ${p};
    font-size: 13px;
    line-height: 16px;
    color: var(--trk-muted);
  }

  ${({$primary:t})=>u(d`
      gap: 3px;
      ${t?d`
            padding: 10px 12px 12px;
            border-radius: 9px;
            background: var(--eta-mobile-bg);
            ${z} {
              color: var(--eta-mobile-label);
            }
            .value {
              font-size: 17px;
              line-height: 21px;
            }
          `:d`
            .value {
              font-size: 15px;
              font-weight: 600;
              line-height: 18px;
            }
          `}
      .sub {
        font-size: 11px;
        line-height: 14px;
      }
    `)}
`;function ue(t){return t.travelHistory[t.travelHistory.length-1]??null}function pe(t){const a=t.travelHistory.find(r=>r.activity==="signed")??t.travelHistory.find(r=>r.activity==="completed")??t.travelHistory.find(r=>r.activity==="arrived");return(a==null?void 0:a.time)??null}function fe(t){var a,r;return((a=t.travelHistory.find(i=>i.activity==="cancelled"))==null?void 0:a.time)??((r=t.exceptions.find(i=>i.type==="cancelled"))==null?void 0:r.occurredAt)??null}function xe(t,a=new Date){const{t:r}=b(),i=t.timezone,n=lt(t.destination);if(t.stage==="delivered"||t.stage==="completed"){const g=pe(t);return{label:r("tracking:guest.eta.deliveredLabel"),value:g?`${$(g,i)}, ${I(g,i)}`:r("tracking:guest.eta.deliveredLabel"),sub:[g?$(g,i,!0):null,n].filter(Boolean).join(" · "),neutral:!1}}if(t.stage==="cancelled"){const g=fe(t);return{label:r("tracking:guest.eta.cancelledLabel"),value:g?$(g,i,!0):r("tracking:guest.eta.cancelledLabel"),sub:r("tracking:guest.eta.cancelledNote"),neutral:!0}}const o=t.estimatedDelivery;if(!o)return{label:r("tracking:guest.eta.label"),value:r("tracking:guest.eta.toBeConfirmed"),sub:[r("tracking:guest.eta.toBeConfirmedNote"),n].filter(Boolean).join(" · "),neutral:!1};const l=Ft(o.date,i,a);if(l<0)return{label:r("tracking:guest.eta.label"),value:r("tracking:guest.eta.toBeConfirmed"),sub:[r("tracking:guest.eta.previouslyExpected",{date:L(o.date,!0)}),n].filter(Boolean).join(" · "),neutral:!1};const c=Lt(o.date,i,a),h=o.timeWindow??"",v=c?r(`tracking:guest.eta.${c}${h}`):h?r(`tracking:guest.eta.day${h}`,{day:L(o.date,l>7)}):L(o.date,l>7);return{label:r("tracking:guest.eta.label"),value:v,sub:[L(o.date,!0),n].filter(Boolean).join(" · "),neutral:!1}}const hr=({shipment:t,now:a})=>{const{t:r}=b(),i=xe(t,a),n=ue(t),o=t.timezone;return e.jsxs(ce,{"data-testid":"eta-panel",$neutral:i.neutral,children:[e.jsxs(et,{$primary:!0,children:[e.jsx(z,{children:i.label}),e.jsx("span",{className:"value","data-testid":"eta-value",children:i.value}),i.sub&&e.jsx("span",{className:"sub",children:i.sub})]}),e.jsx(de,{"aria-hidden":"true"}),e.jsxs(et,{children:[e.jsx(z,{children:r("tracking:guest.latest.label")}),e.jsx("span",{className:"value","data-testid":"latest-value",children:r(n?`tracking:guest.activity.${n.activity}`:"tracking:guest.latest.none")}),n&&e.jsx("span",{className:"sub",children:[$(n.time,o,!0),I(n.time,o),R(n.location)].filter(Boolean).join(" · ")})]})]})},ge=s.dl`
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 18px;
  ${u(d`
    gap: 0;
  `)}
`,he=s.div`
  display: grid;
  grid-template-columns: 183px minmax(0, 1fr);
  align-items: center;
  min-height: 24px;

  dt {
    margin: 0;
    display: flex;
  }

  dd {
    margin: 0;
    font-family: ${p};
    font-size: 14px;
    line-height: 17px;
    color: var(--trk-ink);
  }

  ${u(d`
    grid-template-columns: auto minmax(0, 1fr);
    gap: 12px;
    min-height: 32px;
    padding: 6px 0;

    dd {
      font-size: 12px;
      line-height: 15px;
      text-align: right;
    }

    /* the app frame (567:1070) leaves the number to the summary above */
    &[data-row='trackingNumber'] {
      display: none;
    }
  `)}
`;function ke(t){const{t:a}=b(),r=t.timezone,i=[];i.push(["trackingNumber",a("tracking:guest.details.trackingNumber"),t.orderId]),i.push(["shipDate",a("tracking:guest.details.shipDate"),t.shipDate?$(t.shipDate,r,!0):t.stage==="cancelled"?"—":a("tracking:guest.details.notShipped")]),t.carrierName&&i.push(["carrier",a("tracking:guest.details.carrier"),t.carrierName]),i.push(["origin",a("tracking:guest.details.origin"),R(t.origin)??"—"]),i.push(["destination",a("tracking:guest.details.destination"),lt(t.destination)??"—"]);const n=a("tracking:guest.details.packageCount",{count:t.packages.current}),o=t.packages.affected>0?` · ${a("tracking:guest.details.affected",{count:t.packages.affected})}`:"";return i.push(["packages",a("tracking:guest.details.packages"),`${n}${o}`]),t.proofType&&i.push(["proof",a("tracking:guest.details.proof"),a(`tracking:guest.details.proofType.${t.proofType}`)]),i}const kr=({shipment:t})=>{const{t:a}=b(),r=ke(t);return e.jsxs(C,{"data-testid":"details-card","aria-labelledby":"trk-details-title",children:[e.jsx(q,{id:"trk-details-title",children:a("tracking:guest.details.title")}),e.jsx(ge,{children:r.map(([i,n,o])=>e.jsxs(he,{"data-row":i,children:[e.jsx("dt",{children:e.jsx(z,{children:n})}),e.jsx("dd",{children:o})]},i))})]})},me=s.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0 12px;
  /* header lands 12px under the 47px title, as in 567:894 */
  margin: -18px 0 -12px;
  table-layout: fixed;
  font-family: ${p};

  th {
    height: 32px;
    padding: 0 12px;
    background: var(--trk-table-head);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    text-align: left;
    color: var(--trk-muted);
  }

  td {
    height: 54px;
    padding: 0 12px;
    font-size: 13px;
    line-height: 16px;
    vertical-align: middle;
    color: var(--trk-ink);
  }

  td.when {
    color: var(--trk-history-date);
  }

  td.where {
    color: var(--trk-muted);
  }

  tr.latest td {
    background: var(--trk-section);
  }

  tr.latest td.what {
    font-weight: 600;
  }

  /* 567:898 column starts at 0 / 208 / 546 of a 740 row */
  col.when {
    width: 28.1%;
  }

  col.what {
    width: 45.7%;
  }

  ${u(d`
    display: none;
  `)}
`,be=s.ol`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  font-family: ${p};

  li {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 6px 0;
  }

  .what {
    font-size: 12px;
    font-weight: 600;
    line-height: 15px;
    color: var(--trk-ink);
  }

  .when {
    font-size: 10px;
    line-height: 13px;
    color: var(--trk-muted);
  }
`,ve=s.div`
  display: none;
  ${u(d`
    display: block;
  `)}
`,ye=({shipment:t,testId:a})=>{const{t:r}=b(),i=t.timezone,n=[...t.travelHistory].reverse();return e.jsx(be,{"data-testid":a,children:n.map((o,l)=>e.jsxs("li",{children:[e.jsx("span",{className:"what",children:r(`tracking:guest.activity.${o.activity}`)}),e.jsx("span",{className:"when",children:[$(o.time,i),I(o.time,i),R(o.location)].filter(Boolean).join(" · ")})]},`${o.time}-${o.activity}-${l}`))})},we=s.p`
  margin: 0;
  font-family: ${p};
  font-size: 14px;
  color: var(--trk-muted);
`,mr=({shipment:t})=>{const{t:a}=b(),r=t.timezone,i=[...t.travelHistory].reverse();return e.jsxs(C,{"data-testid":"history-card","aria-labelledby":"trk-history-title",children:[e.jsx(q,{id:"trk-history-title",children:a("tracking:guest.history.title")}),i.length===0?e.jsx(we,{children:a("tracking:guest.history.empty")}):e.jsxs(e.Fragment,{children:[e.jsxs(me,{"data-testid":"history-table",children:[e.jsxs("colgroup",{children:[e.jsx("col",{className:"when"}),e.jsx("col",{className:"what"}),e.jsx("col",{className:"where"})]}),e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{scope:"col",children:a("tracking:guest.history.date")}),e.jsx("th",{scope:"col",children:a("tracking:guest.history.activity")}),e.jsx("th",{scope:"col",children:a("tracking:guest.history.location")})]})}),e.jsx("tbody",{children:i.map((n,o)=>e.jsxs("tr",{className:o===0?"latest":void 0,children:[e.jsxs("td",{className:"when",children:[$(n.time,r,!0),e.jsx("br",{}),I(n.time,r)]}),e.jsx("td",{className:"what",children:a(`tracking:guest.activity.${n.activity}`)}),e.jsx("td",{className:"where",children:R(n.location)??"—"})]},`${n.time}-${n.activity}-${o}`))})]}),e.jsx(ve,{children:e.jsx(ye,{shipment:t,testId:"history-list"})})]})]})},je=s.h2`
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 10px;
  font-family: ${p};
  font-size: 16px;
  font-weight: 700;
  line-height: 20px;
  color: var(--trk-ink);

  svg {
    width: 20px;
    height: 20px;
    color: ${m.amber};
    flex-shrink: 0;
  }
`,$e=s.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-family: ${p};
  font-size: 14px;
  line-height: 1.45;
  color: var(--trk-ink);

  .when {
    color: var(--trk-muted);
    font-size: 13px;
  }
`;function Se(t){return`mailto:${St.supportEmail}?subject=${encodeURIComponent(t)}`}const ct=s.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 46px;
  padding: 0 18px;
  border-radius: 8px;
  border: 1px solid var(--trk-border);
  background: var(--trk-card);
  font-family: ${p};
  font-size: 14px;
  font-weight: 600;
  color: var(--trk-ink);
  text-decoration: none;
  cursor: pointer;

  &:hover {
    border-color: ${m.blue};
  }

  &:focus-visible {
    outline: 2px solid ${m.blue};
    outline-offset: 2px;
  }
`,Ee=s.div`
  margin-top: 12px;
`,br=({shipment:t,showContact:a=!0})=>{const{t:r}=b(),i=t.exceptions.filter(o=>o.type!=="cancelled"||t.stage!=="cancelled");if(i.length===0)return null;const n=t.timezone;return e.jsxs(C,{"data-testid":"exceptions-card","aria-labelledby":"trk-exceptions-title",role:"region",children:[e.jsxs(je,{id:"trk-exceptions-title",children:[e.jsx(Tt,{"aria-hidden":"true"}),r("tracking:guest.exceptions.title")]}),e.jsx($e,{children:i.map((o,l)=>e.jsxs("li",{children:[r(`tracking:guest.exceptions.${o.type}`,{count:o.count??1})," ",o.occurredAt&&e.jsx("span",{className:"when",children:$(o.occurredAt,n,!0)})]},`${o.type}-${l}`))}),a&&e.jsx(Ee,{children:e.jsx(ct,{href:Se(`Delivery update — ${t.orderId}`),children:r("tracking:guest.exceptions.contact")})})]})},Te=s.form`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  max-width: 830px;
  min-height: 58px;
  padding: 5px 5px 5px 18px;
  border-radius: 10px;
  border: 1px solid var(--trk-border);
  background: var(--trk-card);

  &:focus-within {
    border-color: ${m.blue};
    box-shadow: 0 0 0 3px rgba(0, 127, 255, 0.18);
  }

  > svg {
    width: 22px;
    height: 22px;
    color: var(--trk-muted);
    flex-shrink: 0;
  }

  ${u(d`
    padding-left: 12px;
  `)}
`,Ce=s.input`
  flex: 1;
  min-width: 0;
  height: 46px;
  border: 0;
  outline: none;
  background: transparent;
  font-family: ${p};
  font-size: 17px;
  color: var(--trk-ink);
  text-transform: uppercase;

  &::placeholder {
    text-transform: none;
    color: var(--trk-muted);
  }
`,ze=mt`
  to {
    transform: rotate(360deg);
  }
`,_e=s.span`
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.35);
  border-top-color: #ffffff;
  animation: ${ze} 0.8s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    border-color: #ffffff;
  }
`,De=s.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 48px;
  min-width: 144px;
  padding: 0 22px;
  border: 0;
  border-radius: 8px;
  background: ${m.primaryFill};
  color: ${m.onPrimary};
  font-family: ${G};
  font-style: italic;
  font-weight: 700;
  font-size: 12px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover:not([aria-disabled='true']) {
    transform: translateY(-1px);
  }

  &[aria-disabled='true'] {
    cursor: progress;
  }

  &:focus-visible {
    outline: 2px solid ${m.blue};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    &:hover:not([aria-disabled='true']) {
      transform: none;
    }
  }

  ${u(d`
    min-width: 96px;
    padding: 0 16px;
  `)}
`,Ne=s.p`
  margin: 8px 0 0;
  font-family: ${p};
  font-size: 13px;
  line-height: 1.4;
  color: ${({$tone:t})=>t==="error"?"var(--trk-red-ink)":t==="notice"?"var(--trk-ink)":"var(--trk-muted)"};
  font-weight: ${({$tone:t})=>t==="notice"?600:400};
`;function vr(t,a){return!t||t.kind==="ok"?null:{tone:t.kind==="format"||t.kind==="notFound"?"error":"notice",text:a(`tracking:guest.error.${t.kind}`)}}const yr=({value:t,onChange:a,onSubmit:r,busy:i,message:n})=>{const{t:o}=b(),l=(n==null?void 0:n.tone)??"hint";return e.jsxs("div",{children:[e.jsxs(Te,{role:"search",noValidate:!0,onSubmit:c=>{c.preventDefault(),!i&&r()},children:[e.jsx(Dt,{"aria-hidden":"true"}),e.jsx(Ce,{id:"trk-order-id",name:"orderId",value:t,onChange:c=>a(c.target.value),placeholder:o("tracking:guest.entry.placeholder"),"aria-label":o("tracking:guest.entry.inputLabel"),"aria-describedby":"trk-order-id-hint","aria-invalid":l==="error"?!0:void 0,autoComplete:"off",autoCapitalize:"characters",spellCheck:!1,maxLength:32}),e.jsxs(De,{type:"submit","aria-disabled":i||void 0,"aria-busy":i||void 0,children:[i&&e.jsx(_e,{"aria-hidden":"true"}),o(i?"tracking:guest.entry.submitBusy":"tracking:guest.entry.submit")]})]}),e.jsx(Ne,{id:"trk-order-id-hint",role:n?"alert":void 0,$tone:l,children:(n==null?void 0:n.text)??o("tracking:guest.entry.hint")}),e.jsx(M,{role:"status","aria-live":"polite",children:i?o("tracking:guest.entry.busyStatus"):""})]})},F=s.span`
  display: block;
  width: ${({$w:t})=>t};
  height: ${({$h:t})=>t??14}px;
  border-radius: 6px;
  background: var(--trk-rail-future);
`,Ae=s(C)`
  display: flex;
  flex-direction: column;
  gap: 18px;
`,wr=()=>{const{t}=b();return e.jsxs(Ae,{"aria-busy":"true","aria-label":t("tracking:guest.error.loading"),"data-testid":"result-loading",children:[e.jsx(F,{$w:"140px",$h:11}),e.jsx(F,{$w:"260px",$h:30}),e.jsx(F,{$w:"100%",$h:16}),e.jsx(F,{$w:"100%",$h:72})]})},Le=s.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
  font-family: ${p};
  font-size: 15px;
  line-height: 1.5;
  color: var(--trk-ink);

  p {
    margin: 0;
  }
`,jr=({text:t,onRetry:a,testId:r,children:i})=>{const{t:n}=b();return e.jsx(C,{"data-testid":r,role:"alert",children:e.jsxs(Le,{children:[e.jsx("p",{children:t}),a&&e.jsxs(ct,{as:"button",type:"button",onClick:a,children:[e.jsx(Et,{"aria-hidden":"true",width:16,height:16}),n("tracking:guest.error.retry")]}),i]})})},U=f.tuple([f.number().min(-180).max(180),f.number().min(-90).max(90)]),K=f.string().datetime({offset:!0}),Fe=["not_next_stop","verification_required","gps_unavailable","driver_offline","trip_completed","expired","resequenced"];f.object({eligible:f.literal(!1),reason:f.enum(Fe)}).strict();f.object({eligible:f.literal(!0),expiresAt:K,driver:f.object({position:U,capturedAt:K,heading:f.number().min(0).max(360).nullable().optional()}).strict(),destination:f.object({position:U}).strict(),approach:f.object({coordinates:f.array(U).min(2).max(1e3),source:f.string().min(1)}).strict().nullable().optional(),eta:f.object({minutes:f.number().int().min(0).max(240),computedAt:K}).strict().nullable().optional(),driverDisplay:f.object({initials:f.string().regex(/^[A-Z]{1,2}$/)}).strict().nullable().optional()}).strict();const Me=async()=>({kind:"unsupported"}),Ie=2*60*1e3;function dt(t,a){return a-Date.parse(t.driver.capturedAt)>Ie}function Re(t,a){return a>=Date.parse(t.expiresAt)}const rt=30*1e3,Pe=60*1e3,Be=15*1e3,He=2**31-1,Oe=2;async function Ue(){return Me}const at=()=>({wasEligible:!1,freshStreak:0,recovering:!1,staleData:null});function Ke(t,a,r){switch(t.kind){case"unsupported":return{view:{status:"off"},keepPolling:!1};case"not_eligible":switch(t.reason){case"gps_unavailable":case"driver_offline":return r.wasEligible=!0,r.freshStreak=0,{view:{status:"unavailable",reason:t.reason},keepPolling:!0};case"expired":case"resequenced":return r.wasEligible?{view:{status:"ended",reason:t.reason},keepPolling:!0}:{view:{status:"off"},keepPolling:!0};case"trip_completed":return{view:{status:"off"},keepPolling:!1};default:return{view:{status:"off"},keepPolling:!0}}case"eligible":return r.wasEligible=!0,Re(t.data,a)?{view:{status:"ended",reason:"expired"},keepPolling:!0}:dt(t.data,a)?(r.freshStreak=0,r.recovering=!0,r.staleData=t.data,{view:{status:"stale",data:t.data},keepPolling:!0}):(r.freshStreak+=1,r.recovering&&r.freshStreak<Oe?{view:{status:"stale",data:r.staleData??t.data},keepPolling:!0}:(r.recovering=!1,r.staleData=null,{view:{status:"live",data:t.data},keepPolling:!0}));case"refused":return{view:r.wasEligible?{status:"error",reason:"refused"}:{status:"off"},keepPolling:!1};case"rate_limited":return{view:r.wasEligible?{status:"rate_limited",retryAfter:a+Pe}:{status:"off"},keepPolling:!1};default:return{view:r.wasEligible?{status:"error",reason:"failed"}:{status:"off"},keepPolling:!1}}}function Ye({enabled:t,orderId:a,stage:r,accessToken:i,source:n}){const[o,l]=x.useState({status:"off"}),[c,h]=x.useState(0),v=x.useRef(o);v.current=o;const g=x.useRef(at()),j=t&&r==="in_transit";x.useEffect(()=>{g.current=at()},[j,a,i]);const w=`${j}|${a}|${i??""}`,_=x.useRef(w);x.useEffect(()=>{if(_.current!==w&&(_.current=w,l({status:"off"})),!j){l({status:"off"});return}let S=!0,E,T;const D=k=>{l(k)},y=k=>{if(T&&clearTimeout(T),k.status!=="live"&&k.status!=="stale")return;const A=Date.parse(k.data.expiresAt)-Date.now();T=setTimeout(()=>{S&&D({status:"ended",reason:"expired"})},Math.min(Math.max(0,A),He))},B=async()=>{if(typeof document<"u"&&document.hidden){E=setTimeout(B,rt);return}let k;try{k=await(n??await Ue())({orderId:a,accessToken:i})}catch{k={kind:"error"}}if(!S)return;const{view:A,keepPolling:pt}=Ke(k,Date.now(),g.current);D(A),y(A),pt&&(E=setTimeout(B,rt))};B();const ut=setInterval(()=>{const k=v.current;k.status==="live"&&dt(k.data,Date.now())&&(g.current.freshStreak=0,g.current.recovering=!0,g.current.staleData=k.data,D({status:"stale",data:k.data}))},Be);return()=>{S=!1,E&&clearTimeout(E),T&&clearTimeout(T),clearInterval(ut)}},[j,a,i,n,c,w]);const P=x.useCallback(()=>h(S=>S+1),[]);return{view:_.current===w?o:{status:"off"},retry:P}}const Ge=x.lazy(()=>vt(()=>import("./NextStopMapCanvas-DxVWo4rY.js"),__vite__mapDeps([0,1,2,3,4,5,6,7]))),Ve=s.div`
  display: grid;
  gap: 16px;
  grid-template-columns: minmax(0, 1fr);
  ${({$wide:t})=>t&&d`
      @media (min-width: 900px) {
        grid-template-columns: minmax(0, 360fr) minmax(0, 808fr);
        align-items: stretch;
      }
    `}
`,it=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`,Ze=s(z)`
  color: var(--trk-link);
`,qe=s.p`
  margin: 0;
  font-family: ${p};
  font-size: 24px;
  font-weight: 700;
  line-height: 30px;
  color: var(--trk-ink);
`,nt=s.p`
  margin: 0;
  font-family: ${p};
  font-size: 13px;
  line-height: 18px;
  color: var(--trk-muted);
`,ot=s.p`
  margin: 0;
  font-family: ${p};
  font-size: 15px;
  line-height: 21px;
  color: var(--trk-ink);
`;s.p`
  align-self: flex-start;
  margin: 4px 0 0;
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px dashed var(--trk-border);
  font-family: ${p};
  font-size: 12px;
  font-weight: 600;
  color: var(--trk-muted);
`;const Xe=s.div`
  height: ${({$wide:t})=>t?"342px":"300px"};
  ${u(d`
    height: 220px;
  `)}
`,Je=s.div`
  height: 100%;
  border-radius: 12px;
  border: 1px solid var(--trk-border);
  background: var(--trk-section);
`,We=s.button`
  align-self: flex-start;
  min-height: 36px;
  padding: 6px 14px;
  border: 1px solid var(--trk-border);
  border-radius: 8px;
  background: var(--trk-card);
  color: var(--trk-ink);
  font-family: ${p};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  &:focus-visible {
    outline: 2px solid ${m.blue};
    outline-offset: 2px;
  }
  @media (pointer: coarse) {
    min-height: 44px;
  }
`;class Qe extends bt.Component{constructor(){super(...arguments);X(this,"state",{failed:!1})}static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?this.props.fallback:this.props.children}}function tr(t,a){const[r,i]=x.useState(()=>Date.now());return x.useEffect(()=>{if(!a)return;i(Date.now());const n=setInterval(()=>i(Date.now()),t);return()=>clearInterval(n)},[t,a]),r}function Y(t,a){return Math.max(0,Math.round((a-Date.parse(t))/6e4))}const $r=({enabled:t,shipment:a,audience:r,layout:i,accessToken:n,source:o})=>{const{t:l}=b(),{view:c,retry:h}=Ye({enabled:t,orderId:a.orderId,stage:a.stage,accessToken:n,source:o}),v=tr(15*1e3,c.status!=="off"),g=!1,j=y=>`tracking:guest.nextStop.${r}.${y}`,w=y=>{switch(y.status){case"live":return y.data.eta?l("tracking:guest.nextStop.etaMinutes",{count:y.data.eta.minutes}):l("tracking:guest.nextStop.etaSoon");case"stale":return l("tracking:guest.nextStop.stale",{count:Math.max(1,Y(y.data.driver.capturedAt,v))});case"unavailable":return l("tracking:guest.nextStop.unavailable");case"ended":return l("tracking:guest.nextStop.ended");case"error":return l(y.reason==="refused"?"tracking:guest.nextStop.errorRefused":"tracking:guest.nextStop.errorFailed");case"rate_limited":return l("tracking:guest.nextStop.rateLimited");default:return""}},[_,P]=x.useState(""),S=x.useRef("off");if(x.useEffect(()=>{c.status!==S.current&&(S.current=c.status,P(c.status==="off"?"":w(c)))},[c]),c.status==="off")return null;if(c.status==="ended"||c.status==="error"||c.status==="rate_limited"){const y=c.status==="error"||c.status==="rate_limited"&&v>=c.retryAfter;return e.jsxs(C,{"data-testid":"next-stop-card","data-state":c.status,"aria-label":l("tracking:guest.nextStop.liveLocation"),children:[e.jsx(M,{role:"status","aria-live":"polite",children:_}),e.jsxs(it,{children:[e.jsx(z,{children:l("tracking:guest.nextStop.liveLocation")}),e.jsx(ot,{"data-testid":"next-stop-message",children:w(c)}),y&&e.jsx(We,{type:"button",onClick:h,children:l("tracking:guest.nextStop.retry")})]})]})}const E=c.status==="live",T=i==="wide"&&E,D=e.jsx(nt,{"data-testid":"next-stop-map-unavailable",children:l(j("mapUnavailable"))});return e.jsxs(C,{"data-testid":"next-stop-card","data-state":c.status,"aria-labelledby":"trk-next-stop-title",children:[e.jsx(M,{role:"status","aria-live":"polite",children:_}),e.jsxs(Ve,{$wide:T,children:[e.jsxs(it,{children:[e.jsx(Ze,{children:l(j(E?"eyebrowLive":"eyebrowNext"))}),e.jsx(q,{id:"trk-next-stop-title",children:l(j("title"))}),c.status==="live"?e.jsxs(e.Fragment,{children:[e.jsx(qe,{"data-testid":"next-stop-eta",children:w(c)}),e.jsx(nt,{children:Y(c.data.driver.capturedAt,v)===0?l("tracking:guest.nextStop.updatedNow"):l("tracking:guest.nextStop.updated",{count:Y(c.data.driver.capturedAt,v)})})]}):e.jsx(ot,{"data-testid":"next-stop-message",children:w(c)}),g]}),E&&e.jsx(Qe,{fallback:D,children:e.jsx(Xe,{$wide:i==="wide",children:e.jsx(x.Suspense,{fallback:e.jsx(Je,{"aria-hidden":"true"}),children:e.jsx(Ge,{data:c.data,title:l(j("mapRegion"))})})})})]})]})};export{Tt as A,fr as C,kr as D,br as E,jr as F,mr as H,z as M,$r as N,wr as R,xr as S,m as T,M as V,Rt as a,Zt as b,ct as c,Ut as d,gr as e,$ as f,hr as g,C as h,ur as i,pr as j,yr as k,cr as l,u as m,dr as n,I as o,R as p,ye as q,lr as r,vr as s,Se as t,xe as u,Kt as v,ke as w,zt as x,Ct as y,Pt as z};

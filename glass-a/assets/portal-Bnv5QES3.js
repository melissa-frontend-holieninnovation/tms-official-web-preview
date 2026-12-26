import{j as e,g as n,E as vt,r as p,R as pr,e as Br,h as Kr,k as qr,l as Hr,d as ft,L as ve,m as jt,c as Wr,P as S,n as U,o as yt,q as te}from"./index-D-p4k28N.js";import{u as z,E as se,H as ae,L as oe,U as m,D as bt}from"./CookieConsent-SIWV8VOa.js";import{P as le,A as Fe,r as Vr,g as kt,a as wt,b as Gr,c as St,d as It,e as Ot,v as Qr,f as xr,h as $t,i as Ct,s as Yr}from"./PortalShell-BIJ3Ztec.js";import{c as G,R as Rt}from"./rotate-ccw-DXKNAMtV.js";import{s as de}from"./request-BpQOSpHv.js";import{A as Zr,x as tr,y as Jr,N as Tt,z as Et}from"./NextStopMapCard-DFmpilfY.js";import"./forceLogout-Cc5KBXnf.js";import"./index-DhXgJQ-f.js";import"./index-ibl8YJur.js";import"./company-BVIr5WnM.js";const Lt=G("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]),Pt=G("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]),At=G("FilePlus",[["path",{d:"M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z",key:"1nnpy2"}],["polyline",{points:"14 2 14 8 20 8",key:"1ew0cm"}],["line",{x1:"12",x2:"12",y1:"18",y2:"12",key:"1tsf04"}],["line",{x1:"9",x2:"15",y1:"15",y2:"15",key:"110plj"}]]),Nt=G("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]),Ft=G("Save",[["path",{d:"M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z",key:"1owoqh"}],["polyline",{points:"17 21 17 13 7 13 7 21",key:"1md35c"}],["polyline",{points:"7 3 7 8 15 8",key:"8nz8an"}]]),hr=G("Send",[["path",{d:"m22 2-7 20-4-9-9-4Z",key:"1q3vgg"}],["path",{d:"M22 2 11 13",key:"nzbqef"}]]),Dt=G("ShieldCheck",[["path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10",key:"1irkt0"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]),Ut=G("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]),zt=G("UserPlus",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]]),_t=G("XCircle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]),Mt=[{id:"on-account",status:"available"},{id:"stripe-card",status:"pending"}],Bt=n.header`
  margin-bottom: 34px;
`,mr=n.h3`
  font-family: ${m};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--v29-muted);
  margin: 40px 0 14px;
`,Kt=n.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 16px;
`,qt=n.div`
  border-radius: 16px;
  border: 1px solid var(--v29-line-soft);
  background: var(--v29-card);
  box-shadow: var(--v29-card-shadow);
  padding: 22px 24px;
`,Ht=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 10px;
`,Wt=n.h4`
  font-family: ${m};
  font-size: 16px;
  font-weight: 700;
  color: var(--v29-text);
  margin: 0;
`,Vt=n.p`
  font-family: ${m};
  font-size: 14px;
  line-height: 1.65;
  color: var(--v29-muted);
  margin: 0;
`,Gt=n.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: 999px;
  font-family: ${m};
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }

  ${({$status:r})=>r==="available"?"color: var(--v29-primary); background: color-mix(in srgb, var(--v29-primary) 10%, transparent);":"color: var(--v29-muted); background: var(--v29-line-soft);"}
`,Qt=n.ol`
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: billing-step;
  display: grid;
  gap: 12px;
`,Yt=n.li`
  display: flex;
  gap: 14px;
  align-items: flex-start;
  font-family: ${m};
  font-size: 14px;
  line-height: 1.65;
  color: var(--v29-muted);
  max-width: 72ch;

  strong {
    color: var(--v29-text);
    font-weight: 600;
  }

  &::before {
    counter-increment: billing-step;
    content: counter(billing-step);
    flex-shrink: 0;
    width: 26px;
    height: 26px;
    margin-top: 1px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: color-mix(in srgb, var(--v29-primary) 10%, transparent);
    color: var(--v29-primary);
    font-size: 13px;
    font-weight: 700;
  }
`,Zt=n.div`
  margin-top: 28px;
  border-radius: 12px;
  background: var(--v29-raised);
  padding: 18px 20px;
  font-family: ${m};
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--v29-muted);
  max-width: 78ch;

  strong {
    color: var(--v29-text);
    font-weight: 600;
  }
`,Es=()=>{const{t:r}=z("portal");return e.jsxs(le,{children:[e.jsxs(Bt,{children:[e.jsx(se,{children:r("common.eyebrow")}),e.jsx(ae,{children:r("billing.title")}),e.jsx(oe,{children:r("billing.lead")})]}),e.jsx(mr,{children:r("billing.methodsTitle")}),e.jsx(Kt,{children:Mt.map(t=>e.jsxs(qt,{children:[e.jsxs(Ht,{children:[e.jsx(Wt,{children:r(`billing.methods.${t.id}.name`)}),e.jsx(Gt,{$status:t.status,children:r(`billing.status.${t.status}`)})]}),e.jsx(Vt,{children:r(`billing.methods.${t.id}.body`)})]},t.id))}),e.jsx(mr,{children:r("billing.howTitle")}),e.jsx(Qt,{children:["secure","intent","confirm","receipt"].map(t=>e.jsx(Yt,{children:e.jsxs("span",{children:[e.jsx("strong",{children:r(`billing.how.${t}.title`)})," — ",r(`billing.how.${t}.body`)]})},t))}),e.jsxs(Zt,{children:[e.jsx("strong",{children:r("billing.readinessTitle")})," ",r("billing.readinessBody")]})]})},fe=n.header`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 22px;

  h2 {
    margin-bottom: 10px;
    font-size: 40px;
    line-height: 1.05;
  }

  p {
    max-width: 68ch;
  }

  @media (max-width: 720px) {
    align-items: stretch;
    flex-direction: column;

    h2 {
      font-size: 32px;
    }
  }
`,Se=n.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  flex-wrap: wrap;
`,k=n.section`
  border-radius: var(--v29-radius-container);
  border: 1px solid var(--v29-line-soft);
  background: var(--v29-card);
  box-shadow: var(--v29-card-shadow);
  overflow: hidden;
`,O=n.div`
  padding: 22px 24px;

  @media (max-width: 720px) {
    padding: 20px;
  }
`,Jt=n.div`
  display: flex;
  align-items: flex-end;
  gap: 14px;
  flex-wrap: wrap;
  padding: 18px;
  border-bottom: 1px solid var(--v29-line-soft);
  background: var(--v29-raised);
`,R=n.label`
  display: grid;
  gap: 6px;
  min-width: 180px;
  font-family: ${m};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--v29-muted);
`,V=n.span.attrs({"aria-hidden":!0})`
  color: var(--v29-danger);
  margin-left: 2px;
`,D=n.input`
  width: 100%;
  min-height: 42px;
  padding: 10px 12px;
  border-radius: var(--v29-radius-field);
  border: 1px solid var(--v29-line-soft);
  background: var(--v29-page);
  color: var(--v29-text);
  font-family: ${m};
  font-size: 14px;
  letter-spacing: 0;

  &:focus {
    outline: none;
    border-color: var(--v29-primary);
    box-shadow: 0 0 0 3px
      color-mix(in srgb, var(--v29-primary) 18%, transparent);
  }
`,Xr=n.select`
  appearance: none;
  min-height: 42px;
  padding: 10px 40px 10px 12px;
  border-radius: var(--v29-radius-button);
  border: 1px solid var(--v29-line-soft);
  background: var(--v29-page) var(--v29-select-caret) no-repeat right 12px
    center / 16px 16px;
  color: var(--v29-text);
  font-family: ${m};
  font-size: 14px;

  &:focus {
    outline: none;
    border-color: var(--v29-primary);
    box-shadow: 0 0 0 3px
      color-mix(in srgb, var(--v29-primary) 18%, transparent);
  }
`,Xt=n.textarea`
  width: 100%;
  min-height: 96px;
  padding: 12px;
  border-radius: var(--v29-radius-field);
  border: 1px solid var(--v29-line-soft);
  background: var(--v29-page);
  color: var(--v29-text);
  font-family: ${m};
  font-size: 14px;
  line-height: 1.5;
  resize: vertical;

  &:focus {
    outline: none;
    border-color: var(--v29-primary);
    box-shadow: 0 0 0 3px
      color-mix(in srgb, var(--v29-primary) 18%, transparent);
  }
`,J=n.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 42px;
  padding: 10px 18px;
  border: none;
  border-radius: var(--v29-radius-button);
  background: var(--v29-primary);
  color: var(--v29-on-primary);
  font-family: ${bt};
  font-style: italic;
  font-weight: 700;
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  text-decoration: none;
  transition: background 0.2s ease, transform 0.2s ease;

  svg {
    width: 16px;
    height: 16px;
  }

  &:hover:not(:disabled) {
    background: var(--v29-primary-hover);
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
  }

  &:disabled {
    background: var(--v29-line-soft);
    color: var(--v29-muted);
    cursor: not-allowed;
  }
`,$=n.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 42px;
  padding: 10px 16px;
  border-radius: var(--v29-radius-button);
  border: 1px solid var(--v29-line-soft);
  background: transparent;
  color: var(--v29-text);
  font-family: ${m};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  transition: border-color 0.2s ease, background 0.2s ease;

  svg {
    width: 16px;
    height: 16px;
  }

  &:hover:not(:disabled) {
    border-color: var(--v29-primary);
    background: color-mix(in srgb, var(--v29-primary) 8%, transparent);
  }

  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
  }

  &:disabled {
    color: var(--v29-muted);
    cursor: not-allowed;
  }
`,we=n($)`
  border-color: var(--v29-danger);
  color: var(--v29-danger);

  &:hover:not(:disabled) {
    border-color: var(--v29-danger);
    background: var(--v29-danger-bg);
  }

  &:focus-visible {
    outline-color: var(--v29-danger);
  }
`,en=n.label`
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 40px;
  padding: 4px 6px;
  border-radius: 7px;
  font-family: ${m};
  font-size: 14px;
  color: var(--v29-text);
  cursor: pointer;

  &:hover {
    background: color-mix(in srgb, var(--v29-primary) 6%, transparent);
  }

  input {
    width: 16px;
    height: 16px;
    accent-color: var(--v29-primary);
    cursor: pointer;
  }

  input:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
  }
`,T=n.h3`
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 14px;
  font-family: ${m};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--v29-muted);

  svg {
    width: 16px;
    height: 16px;
  }
`,M=n.div`
  padding: 54px 24px;
  text-align: center;
  font-family: ${m};
  color: var(--v29-muted);
  font-size: 15px;
`,rn=n.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;

  @media (max-width: 780px) {
    grid-template-columns: 1fr;
  }
`,ur=n.div`
  display: grid;
  gap: 6px;
  font-family: ${m};

  strong {
    color: var(--v29-text);
    font-size: 15px;
  }

  span {
    color: var(--v29-muted);
    font-size: 14px;
    line-height: 1.5;
  }
`,tn=n.table`
  width: 100%;
  min-width: 680px;
  border-collapse: collapse;
  font-family: ${m};
  font-size: 14px;

  th,
  td {
    padding: 12px 14px;
    border-bottom: 1px solid var(--v29-line-soft);
    text-align: left;
  }

  th {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--v29-muted);
    background: var(--v29-raised);
  }

  td {
    color: var(--v29-text);
  }
`,De=n.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 16px;
  margin: 0;

  div {
    display: grid;
    gap: 5px;
  }

  dt {
    font-family: ${m};
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--v29-muted);
  }

  dd {
    margin: 0;
    font-family: ${m};
    font-size: 14px;
    color: var(--v29-text);
  }
`,Ae=n.p`
  margin: 0;
  padding: 14px 16px;
  border-radius: var(--v29-radius-container);
  background: color-mix(in srgb, var(--v29-primary) 9%, transparent);
  color: var(--v29-text);
  font-family: ${m};
  font-size: 14px;
  line-height: 1.55;
`,nn=vt`
  0%, 100% { opacity: 0.55; }
  50% { opacity: 1; }
`,q=n.div`
  height: 52px;
  margin: 10px 18px;
  border-radius: var(--v29-radius-field);
  background: var(--v29-line-soft);
  animation: ${nn} 1.4s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,_=n.p`
  margin: 0;
  font-family: ${m};
  font-size: 14px;
  line-height: 1.55;
  color: ${r=>r.$danger?"var(--v29-danger)":"var(--v29-muted)"};
`,gr={senderName:"",senderMobile:"",senderAddress:"",senderPostcode:"",recipientName:"",recipientMobile:"",recipientAddress:"",recipientPostcode:"",packages:"1",weight:"",reference:"",notes:""},vr=n.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;

  @media (max-width: 780px) {
    grid-template-columns: 1fr;
  }
`,We=n.div`
  grid-column: 1 / -1;
`,sn=n.form`
  display: grid;
  gap: 18px;
`,an=r=>{const t=Number(r.packages);return!!(r.senderName.trim()&&r.senderAddress.trim()&&r.recipientName.trim()&&r.recipientAddress.trim()&&Number.isFinite(t)&&t>0)},Ls=()=>{const{t:r}=z(),[t,i]=p.useState(gr),[a,x]=p.useState("idle"),o=v=>g=>{i(h=>({...h,[v]:g.target.value})),x("idle")},u=v=>{v.preventDefault(),x(an(t)?"ready":"error")},c=()=>{i(gr),x("idle")};return e.jsxs(le,{children:[e.jsx(fe,{children:e.jsxs("div",{children:[e.jsx(se,{children:r("portal:common.eyebrow")}),e.jsx(ae,{children:r("portal:createOrder.title")}),e.jsx(oe,{children:r("portal:createOrder.lead")})]})}),e.jsxs(sn,{onSubmit:u,children:[e.jsx(k,{children:e.jsx(O,{children:e.jsx(Ae,{children:r("portal:createOrder.backendNotice")})})}),e.jsx(k,{children:e.jsxs(O,{children:[e.jsx(T,{children:r("portal:createOrder.sectionContact")}),e.jsxs(vr,{children:[e.jsxs(R,{children:[r("portal:createOrder.senderName"),e.jsx(V,{children:"*"}),e.jsx(D,{"aria-required":"true",value:t.senderName,onChange:o("senderName")})]}),e.jsxs(R,{children:[r("portal:createOrder.senderMobile"),e.jsx(D,{inputMode:"tel",value:t.senderMobile,onChange:o("senderMobile")})]}),e.jsx(We,{children:e.jsxs(R,{children:[r("portal:createOrder.senderAddress"),e.jsx(V,{children:"*"}),e.jsx(D,{"aria-required":"true",value:t.senderAddress,onChange:o("senderAddress")})]})}),e.jsxs(R,{children:[r("portal:createOrder.senderPostcode"),e.jsx(D,{value:t.senderPostcode,onChange:o("senderPostcode")})]}),e.jsxs(R,{children:[r("portal:createOrder.recipientName"),e.jsx(V,{children:"*"}),e.jsx(D,{"aria-required":"true",value:t.recipientName,onChange:o("recipientName")})]}),e.jsxs(R,{children:[r("portal:createOrder.recipientMobile"),e.jsx(D,{inputMode:"tel",value:t.recipientMobile,onChange:o("recipientMobile")})]}),e.jsx(We,{children:e.jsxs(R,{children:[r("portal:createOrder.recipientAddress"),e.jsx(V,{children:"*"}),e.jsx(D,{"aria-required":"true",value:t.recipientAddress,onChange:o("recipientAddress")})]})}),e.jsxs(R,{children:[r("portal:createOrder.recipientPostcode"),e.jsx(D,{value:t.recipientPostcode,onChange:o("recipientPostcode")})]})]})]})}),e.jsx(k,{children:e.jsxs(O,{children:[e.jsx(T,{children:r("portal:createOrder.sectionPackage")}),e.jsxs(vr,{children:[e.jsxs(R,{children:[r("portal:createOrder.packages"),e.jsx(V,{children:"*"}),e.jsx(D,{"aria-required":"true",inputMode:"numeric",min:"1",type:"number",value:t.packages,onChange:o("packages")})]}),e.jsxs(R,{children:[r("portal:createOrder.weight"),e.jsx(D,{inputMode:"decimal",min:"0",step:"0.1",type:"number",value:t.weight,onChange:o("weight")})]}),e.jsxs(R,{children:[r("portal:createOrder.reference"),e.jsx(D,{value:t.reference,onChange:o("reference")})]}),e.jsx(We,{children:e.jsxs(R,{children:[r("portal:createOrder.notes"),e.jsx(Xt,{value:t.notes,onChange:o("notes")})]})})]})]})}),e.jsxs(Se,{children:[e.jsxs($,{type:"button",onClick:c,children:[e.jsx(Rt,{"aria-hidden":"true"}),r("common:clearForm")]}),e.jsxs(J,{type:"submit",children:[e.jsx(At,{"aria-hidden":"true"}),r("portal:createOrder.prepareDraft")]})]}),a==="error"&&e.jsx(_,{$danger:!0,role:"alert",children:r("portal:createOrder.required")}),a==="ready"&&e.jsx(k,{children:e.jsxs(O,{children:[e.jsx(T,{children:r("portal:createOrder.draftReady")}),e.jsxs(De,{children:[e.jsxs("div",{children:[e.jsx("dt",{children:r("portal:createOrder.senderName")}),e.jsx("dd",{children:t.senderName})]}),e.jsxs("div",{children:[e.jsx("dt",{children:r("portal:createOrder.recipientName")}),e.jsx("dd",{children:t.recipientName})]}),e.jsxs("div",{children:[e.jsx("dt",{children:r("portal:createOrder.packages")}),e.jsx("dd",{children:t.packages})]}),e.jsxs("div",{children:[e.jsx("dt",{children:r("portal:createOrder.reference")}),e.jsx("dd",{children:t.reference.trim()||"-"})]})]})]})})]})]})},on=r=>{const t=new FormData;return t.append("file",r),de.post(Fe.IMPORTS,t)},ln=r=>de.get(Vr(Fe.IMPORT_JOB,{jobId:r})),dn=(r,t="all")=>de.get(Vr(Fe.IMPORT_JOB_ROWS,{jobId:r}),{params:{status:t}}),cn=()=>de.get(Fe.IMPORTS_TEMPLATE),ne=n.div`
  overflow-x: auto;
`,ie=n.table`
  width: 100%;
  min-width: 720px;
  border-collapse: collapse;
  font-family: ${m};
  font-size: 14px;

  th,
  td {
    padding: 13px 16px;
    border-bottom: 1px solid var(--v29-line-soft);
    text-align: left;
    vertical-align: top;
  }

  th {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--v29-muted);
    background: var(--v29-raised);
    white-space: nowrap;
  }

  td {
    color: var(--v29-text);
  }

  tbody tr:last-child td {
    border-bottom: none;
  }
`,fr=n.div`
  display: grid;
  gap: 18px;
`,pn=n.div`
  display: grid;
  gap: 14px;
`,xn=n.div`
  position: relative;
  display: grid;
  gap: 8px;
`,hn=n.label`
  font-family: ${m};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--v29-muted);
  cursor: pointer;
`,mn=n.input`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
`,un=n.div`
  display: grid;
  gap: 10px;
  justify-items: start;
`,gn=n.div`
  display: flex;
  align-items: center;
  gap: 10px;
  box-sizing: border-box;
  min-height: 42px;
  max-width: 100%;
  padding: 10px 12px;
  border-radius: var(--v29-radius-field);
  border: 1px solid var(--v29-line-soft);
  background: var(--v29-page);
  font-family: ${m};
  font-size: 14px;
  color: var(--v29-text);

  span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  svg {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
    color: var(--v29-muted);
  }
`,vn=n.p`
  margin: 0;
  font-family: ${m};
  font-size: 14px;
  line-height: 1.55;
  color: var(--v29-danger);
`,fn=n.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
`,jn=n.div`
  display: grid;
  gap: 4px;
  font-family: ${m};

  strong {
    font-size: 15px;
    color: var(--v29-text);
  }

  span {
    font-size: 13px;
    color: var(--v29-muted);
  }
`,yn=n.div`
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  margin-bottom: 14px;
  border-radius: 11px;
  background: var(--v29-raised);
  border: 1px solid var(--v29-line-soft);
`,Ve=n.button`
  appearance: none;
  cursor: pointer;
  border: none;
  border-radius: 7px;
  padding: 7px 12px;
  font-family: ${m};
  font-size: 13px;
  font-weight: 600;
  color: ${r=>r.$active?"var(--v29-primary)":"var(--v29-muted)"};
  background: ${r=>r.$active?"var(--v29-card)":"transparent"};
  box-shadow: ${r=>r.$active?"var(--v29-card-shadow)":"none"};

  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
  }
`,bn=n.span`
  display: inline-block;
  padding: 3px 8px;
  border: none;
  border-radius: var(--v29-radius-tag);
  font-family: ${m};
  font-size: 12px;
  font-weight: 600;
  color: ${r=>r.$invalid?"var(--v29-danger)":"var(--v29-primary)"};
  background: ${r=>r.$invalid?"var(--v29-danger-bg)":"color-mix(in srgb, var(--v29-primary) 10%, transparent)"};
`,kn=n.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 180px;
  max-width: 320px;
  color: var(--v29-muted);
  font-size: 13px;
  line-height: 1.4;

  span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  span:first-child {
    color: var(--v29-text);
  }
`,wn=n.button`
  border: none;
  background: transparent;
  min-height: 36px;
  padding: 0 8px;
  border-radius: var(--v29-radius-button);
  color: var(--v29-muted);
  font-family: ${m};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    color: var(--v29-text);
  }

  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
  }
`,Sn=r=>typeof r=="object"&&r!==null&&"code"in r&&"message"in r,jr="import-orders-csv-file",yr="import-orders-choose-file",br="import-orders-csv-label",Ps=()=>{const{t:r}=z(),t=p.useRef(null),i=p.useRef(!1),[a,x]=p.useState(""),[o,u]=p.useState({kind:"idle"}),[c,v]=p.useState(""),g=l=>{if(Sn(l)){const L=l.data&&typeof l.data=="object"?l.data.missing:void 0;if(l.message==="missing columns")return r("portal:importOrders.missingColumns",{columns:(L??[]).join(", ")});if(l.message==="no rows")return r("portal:importOrders.noRows");if(l.code===130)return r("portal:importOrders.fileFormat")}return r("portal:importOrders.uploadFailed")},h=async(l,L)=>{const[P,b]=await Promise.all([ln(l),dn(l,L)]);u({kind:"ready",summary:P.data,rows:b.data.rows,filter:L})},w=async l=>{var P;const L=(P=l.target.files)==null?void 0:P[0];if(!L){l.target.value="";return}if(i.current){l.target.value="";return}i.current=!0,v(""),x(L.name),u({kind:"uploading"});try{const b=await on(L);await h(b.data.jobId,"all")}catch(b){u({kind:"error",message:g(b)})}finally{i.current=!1,l.target.value=""}},f=async l=>{if(!(o.kind!=="ready"||o.filter===l))try{await h(o.summary.jobId,l)}catch{u({kind:"error",message:r("portal:importOrders.jobMissing")})}},I=async()=>{try{const l=await cn(),L=new Blob([l.data.csv],{type:"text/csv;charset=utf-8"}),P=URL.createObjectURL(L),b=document.createElement("a");b.href=P,b.download=l.data.filename,b.click(),URL.revokeObjectURL(P),v("")}catch{const l=r("portal:importOrders.templateFailed");if(o.kind==="ready"){v(l);return}u({kind:"error",message:l})}},E=()=>{x(""),v(""),u({kind:"idle"})};return e.jsxs(le,{children:[e.jsx(fe,{children:e.jsxs("div",{children:[e.jsx(se,{children:r("portal:common.eyebrow")}),e.jsx(ae,{children:r("portal:importOrders.title")}),e.jsx(oe,{children:r("portal:importOrders.lead")})]})}),e.jsxs(fr,{children:[e.jsx(k,{children:e.jsx(O,{children:e.jsx(Ae,{children:r("portal:importOrders.backendNotice")})})}),e.jsx(k,{children:e.jsx(O,{children:e.jsxs(pn,{children:[e.jsx(T,{children:r("portal:importOrders.columnsTitle")}),e.jsx(Ae,{children:r("portal:importOrders.columnsBody")}),e.jsxs(xn,{children:[e.jsx(hn,{id:br,htmlFor:jr,children:r("portal:importOrders.uploadLabel")}),e.jsx(mn,{id:jr,ref:t,accept:".csv,text/csv",type:"file",tabIndex:-1,"aria-labelledby":`${br} ${yr}`,onChange:w}),e.jsxs(un,{children:[e.jsx(J,{id:yr,type:"button",onClick:()=>{var l;return(l=t.current)==null?void 0:l.click()},children:r("portal:importOrders.chooseFile")}),a?e.jsxs(gn,{"aria-live":"polite",children:[e.jsx(Ut,{"aria-hidden":"true"}),e.jsx("span",{title:a,children:a})]}):null,e.jsx($,{type:"button",onClick:I,children:r("portal:importOrders.downloadTemplate")})]})]}),(o.kind==="error"||c)&&e.jsx(vn,{role:"alert",children:o.kind==="error"?o.message:c})]})})}),e.jsx(k,{children:e.jsxs(O,{children:[e.jsx(T,{children:r("portal:importOrders.previewTitle")}),o.kind==="uploading"&&e.jsxs("div",{"aria-busy":"true","aria-label":r("common:loading"),children:[e.jsx(q,{}),e.jsx(q,{})]}),(o.kind==="idle"||o.kind==="error")&&e.jsx(M,{children:r("portal:importOrders.previewEmpty")}),o.kind==="ready"&&e.jsxs(fr,{children:[e.jsxs(fn,{children:[e.jsxs(jn,{children:[e.jsx("strong",{children:r("portal:importOrders.sessionTitle",{id:o.summary.jobId})}),e.jsxs("span",{children:[r("portal:importOrders.sessionFile",{name:o.summary.fileName})," · ",r("portal:importOrders.sessionCounts",{valid:o.summary.validRows,invalid:o.summary.invalidRows,total:o.summary.totalRows})]})]}),e.jsx(wn,{type:"button",onClick:E,children:r("portal:importOrders.clearSession")})]}),e.jsxs(yn,{"aria-label":r("portal:importOrders.previewTitle"),children:[e.jsx(Ve,{type:"button","aria-pressed":o.filter==="all",$active:o.filter==="all",onClick:()=>{f("all")},children:r("portal:importOrders.filterAll")}),o.summary.validRows>0&&e.jsx(Ve,{type:"button","aria-pressed":o.filter==="valid",$active:o.filter==="valid",onClick:()=>{f("valid")},children:r("portal:importOrders.filterValid")}),o.summary.invalidRows>0&&e.jsx(Ve,{type:"button","aria-pressed":o.filter==="invalid",$active:o.filter==="invalid",onClick:()=>{f("invalid")},children:r("portal:importOrders.filterInvalid")})]}),e.jsx(ne,{children:e.jsxs(ie,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{scope:"col",children:r("portal:orders.colStatus")}),e.jsx("th",{scope:"col",children:r("portal:importOrders.colInvoice")}),e.jsx("th",{scope:"col",children:r("portal:importOrders.colRoute")}),e.jsx("th",{scope:"col",children:r("portal:importOrders.colPickup")}),e.jsx("th",{scope:"col",children:r("portal:importOrders.colDelivery")}),e.jsx("th",{scope:"col",children:r("portal:importOrders.colQty")}),e.jsx("th",{scope:"col",children:r("portal:importOrders.colWeight")}),e.jsx("th",{scope:"col",children:r("portal:importOrders.colReason")})]})}),e.jsx("tbody",{children:o.rows.map(l=>e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx(bn,{$invalid:l.status==="invalid",children:l.status==="invalid"?r("portal:importOrders.rowInvalid"):r("portal:importOrders.rowValid")})}),e.jsx("td",{children:l.invoiceNumber||"—"}),e.jsx("td",{children:e.jsxs(kn,{title:`${l.senderAddress} → ${l.recipientAddress}`,"aria-label":`${l.senderName} ${r("portal:orders.routeTo")} ${l.recipientName}`,children:[e.jsxs("span",{"aria-hidden":"true",children:[l.senderName," · ",l.senderAddress]}),e.jsxs("span",{"aria-hidden":"true",children:["→ ",l.recipientName," · ",l.recipientAddress]})]})}),e.jsx("td",{children:l.pickupDate||"—"}),e.jsx("td",{children:l.deliveryDate||"—"}),e.jsx("td",{children:l.qty||"—"}),e.jsx("td",{children:l.weight||"—"}),e.jsx("td",{children:l.rejectReasons.length?l.rejectReasons.join(", "):"—"})]},l.rowId))})]})})]})]})})]})]})},In={1:"neutral",2:"neutral",3:"active",4:"active",5:"active",6:"active",7:"active",8:"active",9:"danger",10:"done",11:"done",12:"warning",13:"done",14:"danger",15:"done",16:"danger"},On=n.span`
  display: inline-block;
  max-width: 100%;
  padding: 3px 8px;
  border: none;
  border-radius: var(--v29-radius-tag);
  font-family: ${m};
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  vertical-align: middle;

  ${({$tone:r})=>{switch(r){case"active":return"color: var(--v29-primary); background: color-mix(in srgb, var(--v29-primary) 10%, transparent);";case"done":return"color: var(--v29-on-primary); background: var(--v29-primary);";case"warning":return"color: var(--v29-warning); background: var(--v29-warning-bg);";case"danger":return"color: var(--v29-danger); background: var(--v29-danger-bg);";default:return"color: var(--v29-muted); background: var(--v29-line-soft);"}}}
`,et=r=>In[r]??"neutral",Ne=({statusId:r})=>{const{t}=z();return e.jsx(On,{$tone:et(r),children:t(`salesOrderStatusId:${r}`,String(r))})},Ue=["orderCreated","scheduled","readyForPickup","inTransit","delivered","completed"],$n={1:0,2:1,3:2,4:3,5:3,6:3,7:3,8:3,9:0,10:4,11:4,12:5,13:5,14:0,15:5,16:0};function Cn(r,t){return r==="cancelled"?"tracking:headline.cancelled":r==="exception"?"tracking:headline.exception":`tracking:headline.${Ue[t]??"inTransit"}`}function rt(r){const t=et(r),i=t==="danger"?"cancelled":t==="warning"?"exception":"normal",a=$n[r]??0;return{stepIndex:a,variant:i,showStepper:i!=="cancelled",headlineKey:Cn(i,a)}}const Rn=new Intl.DateTimeFormat("en-AU",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});function Tn(r){const t=new Date(`${r}T00:00:00Z`);return Number.isNaN(t.getTime())?r:Rn.format(t)}const kr=n.div`
  margin: 0 0 16px;
`,En=n.img`
  display: block;
  width: 100%;
  max-width: 320px;
  height: auto;
  border-radius: 8px;
  border: 1px solid var(--v29-line-soft);
`,Ln=n.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 320px;
  min-height: 120px;
  padding: 16px;
  border-radius: 8px;
  border: 1px dashed var(--v29-line-soft);
  background: var(--v29-raised);
  color: var(--v29-muted);
  font-family: ${m};
  font-size: 13px;
  text-align: center;
`,Pn=({pod:r})=>{const{t}=z(),[i,a]=p.useState(!1);return r?e.jsx(k,{children:e.jsxs(O,{children:[e.jsx(T,{children:t("tracking:pod.title","Proof of Delivery")}),r.photoUrl&&!i&&e.jsx(kr,{children:e.jsx(En,{src:r.photoUrl,alt:t("tracking:pod.photoAlt"),onError:()=>a(!0)})}),r.photoUrl&&i&&e.jsx(kr,{children:e.jsx(Ln,{children:t("tracking:pod.photoUnavailable")})}),e.jsxs(De,{children:[e.jsxs("div",{children:[e.jsx("dt",{children:t("tracking:activity.deliveredSigned")}),e.jsx("dd",{children:Tn(r.deliveredAt)})]}),r.signedByInitial&&e.jsxs("div",{children:[e.jsx("dt",{children:t("tracking:pod.signedBy","Signed By")}),e.jsx("dd",{children:r.signedByInitial})]})]})]})}):null},An=n.ul`
  display: grid;
  gap: 12px;
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
`,Nn=n.li`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding: 14px 16px;
  border-radius: 8px;
  border-left: 3px solid var(--v29-warning);
  background: var(--v29-warning-bg);
`,Fn=n.p`
  margin: 0;
  flex: 1 1 260px;
  font-family: ${m};
  font-size: 14px;
  line-height: 1.5;
  color: var(--v29-text);
`,Dn=n($)`
  /* Shrink-and-wrap on a narrow phone rather than push past the row edge —
   * the row has no horizontal scroll, so a fixed-width button would overflow
   * the ~248px available inside SurfaceBody at 320px (ux-review §6). */
  flex: 0 1 auto;
  max-width: 100%;
  white-space: normal;
  /* Warning tie is the amber BORDER (+ the panel's amber icon/title/row),
   * while the LABEL keeps SecondaryButton's neutral --v29-text. Neutral text
   * clears WCAG AA over the amber row tint in every state and both themes
   * (~14:1) — unlike amber-on-tint, which computed to ~4.09:1 at rest and
   * reverted to the same sub-AA value on hover (ux-review §5). */
  border-color: var(--v29-warning);

  &:hover:not(:disabled) {
    border-color: var(--v29-warning);
    /* A solid-ish amber wash (mixed into the card, not the translucent row
     * tint) so the neutral label still clears AA on hover. */
    background: color-mix(in srgb, var(--v29-warning) 12%, var(--v29-card));
  }

  &:focus-visible {
    outline-color: var(--v29-warning);
  }
`,Un=n(T)`
  color: var(--v29-warning);

  svg {
    color: var(--v29-warning);
  }
`,wr="tracking-exceptions-title",zn=({items:r})=>{const{t}=z();return r.length===0?null:e.jsx(k,{"aria-labelledby":wr,children:e.jsxs(O,{children:[e.jsxs(Un,{id:wr,children:[e.jsx(Zr,{"aria-hidden":"true"}),t("tracking:exception.badgeLabel",{count:r.length})]}),e.jsx(An,{children:r.map((i,a)=>e.jsxs(Nn,{children:[e.jsx(Fn,{children:t(`tracking:exception.${i.subReasonKey}.reason`)}),i.supportHref&&e.jsx(Dn,{as:"a",href:i.supportHref,children:t("tracking:help.contactSupport")})]},`${i.subReasonKey}-${a}`))})]})})};function _n(r,t){return r<t?"done":r===t&&t<Ue.length-1?"current":r===t?"done":"future"}const Mn=n.ol`
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
  container-type: inline-size;
`,Bn=n.li`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  min-width: 0;
  text-align: center;

  &:not(:first-child)::before {
    content: '';
    position: absolute;
    top: 11px;
    left: -50%;
    width: 100%;
    height: 2px;
    background: ${({$state:r})=>r==="future"?"var(--v29-line-soft)":"var(--v29-primary)"};
  }
`,Kn=n.span`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  font-family: ${m};
  font-size: 11px;
  font-weight: 700;
  box-sizing: border-box;

  ${({$state:r})=>{switch(r){case"done":return"background: var(--v29-primary); color: var(--v29-on-primary); border: 2px solid var(--v29-primary);";case"current":return"background: var(--v29-warning-bg); color: var(--v29-warning); border: 2px solid var(--v29-warning);";default:return"background: var(--v29-line-soft); color: var(--v29-muted); border: 2px solid transparent;"}}}
`,qn=n.span`
  font-family: ${m};
  font-size: 11px;
  line-height: 1.3;
  width: 100%;
  overflow-wrap: anywhere;
  color: ${({$state:r})=>r==="future"?"var(--v29-muted)":"var(--v29-text)"};
  font-weight: ${({$state:r})=>r==="current"?700:500};

  @container (max-width: 340px) {
    ${({$compactVisible:r})=>r?"width: max-content;":`
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    `}
  }
`,Hn=({step:r})=>{const{t}=z();return r.showStepper?e.jsx(Mn,{children:Ue.map((i,a)=>{const x=_n(a,r.stepIndex);return e.jsxs(Bn,{$state:x,"aria-current":x==="current"?"step":void 0,children:[e.jsx(Kn,{$state:x,"aria-hidden":"true",children:x==="future"?a+1:e.jsx(tr,{size:13,strokeWidth:3})}),e.jsx(qn,{$state:x,$compactVisible:a===r.stepIndex,children:t(`tracking:step.${i}`)})]},i)})}):null},Wn=n.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
`,Vn=n.span`
  display: block;
  font-family: ${m};
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--v29-muted);
`,Gn=n.span`
  display: block;
  margin-top: 4px;
  font-family: ${m};
  font-size: 20px;
  font-weight: 700;
  color: var(--v29-text);
  word-break: break-word;
`,Qn=n.p`
  margin: 12px 0 0;
  font-family: ${m};
  font-size: 15px;
  line-height: 1.5;
  color: var(--v29-text);
`,Sr=n.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin: 12px 0 0;
  padding: 14px 16px;
  border-radius: 8px;
  border-left: 3px solid
    ${({$tone:r})=>r==="danger"?"var(--v29-danger)":"var(--v29-warning)"};
  background: ${({$tone:r})=>r==="danger"?"var(--v29-danger-bg)":"var(--v29-warning-bg)"};
  font-family: ${m};
  font-size: 15px;
  line-height: 1.5;
  color: var(--v29-text);

  svg {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
    margin-top: 1px;
    color: ${({$tone:r})=>r==="danger"?"var(--v29-danger)":"var(--v29-warning)"};
  }
`,Yn=n(_)`
  margin-top: 6px;
`,Zn=n.div`
  margin-top: 14px;
`,Jn=n.div`
  margin-top: 18px;
`,Xn=new Intl.DateTimeFormat("en-AU",{day:"numeric",month:"short",year:"numeric"});function ei(r){const t=new Date(r);return Number.isNaN(t.getTime())?r:Xn.format(t)}const ri=({salesOrderId:r,statusId:t,eta:i,latestEvent:a})=>{const{t:x}=z(),o=t!=null?rt(t):void 0;return e.jsx(k,{children:e.jsxs(O,{children:[e.jsxs(Wn,{children:[e.jsxs("div",{children:[e.jsx(Vn,{children:x("portal:orders.colOrderId")}),e.jsx(Gn,{children:r})]}),t!=null&&e.jsx(Ne,{statusId:t})]}),o&&(o.variant==="cancelled"?e.jsxs(Sr,{$tone:"danger",role:"alert",children:[e.jsx(_t,{"aria-hidden":"true"}),e.jsx("span",{children:x(o.headlineKey)})]}):o.variant==="exception"?e.jsxs(Sr,{$tone:"warning",role:"status",children:[e.jsx(Zr,{"aria-hidden":"true"}),e.jsx("span",{children:x(o.headlineKey)})]}):e.jsx(Qn,{children:x(o.headlineKey)})),a&&e.jsxs(Yn,{children:[x(a.activityKey)," · ",ei(a.date)," ·"," ",a.locationLabel]}),i&&e.jsx(Zn,{children:e.jsx(De,{children:e.jsxs("div",{children:[e.jsx("dt",{children:x("tracking:facts.estimatedDelivery")}),e.jsx("dd",{children:i.window?`${i.dateLabel} (${i.window})`:i.dateLabel})]})})}),o&&e.jsx(Jn,{children:e.jsx(Hn,{step:o})})]})})},Ir=3,Or=new Intl.DateTimeFormat("en-AU",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}),ti=new Intl.DateTimeFormat("en-AU",{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"});function Ge(r,t){const i=new Date(`${r}T00:00:00Z`);return Number.isNaN(i.getTime())?r:t.format(i)}function ni(r){return[...r].sort((t,i)=>t.date===i.date?0:t.date>i.date?-1:1)}function ii(r){const t=[];return r.forEach(i=>{const a=t[t.length-1];a&&a.date===i.date?a.events.push(i):t.push({date:i.date,events:[i]})}),t}const si=n.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0 0 18px;
`,ai=n.span`
  font-family: ${m};
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--v29-muted);
`,oi=n.span`
  font-family: ${m};
  font-size: 14px;
  color: var(--v29-text);
`,li=n(ne)`
  @media (max-width: 640px) {
    display: none;
  }
`,di=n(ie)`
  min-width: 560px;
`,ci=n.span`
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
`,$r=n.span`
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--v29-primary) 12%, transparent);
  color: var(--v29-primary);
  font-family: ${m};
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
`,pi=n.div`
  display: none;

  @media (max-width: 640px) {
    display: grid;
    gap: 4px;
  }
`,xi=n.p`
  margin: 14px 0 4px;
  padding: 8px 2px 4px;
  font-family: ${m};
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--v29-muted);
  border-bottom: 1px solid var(--v29-line-soft);

  &:first-child {
    margin-top: 0;
  }
`,hi=n.div`
  display: grid;
  gap: 4px;
  padding: 10px 2px;
  border-bottom: 1px solid var(--v29-line-soft);
  font-family: ${m};

  &:last-child {
    border-bottom: none;
  }
`,mi=n.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  color: var(--v29-text);
  font-size: 14px;
  font-weight: 600;
`,ui=n.p`
  margin: 0;
  color: var(--v29-muted);
  font-size: 13px;
`,gi=n.div`
  margin-top: 16px;
`,vi=({events:r,eta:t})=>{const{t:i}=z(),[a,x]=p.useState(!1),o=p.useMemo(()=>ni(r??[]),[r]),u=o.length>Ir,c=a?o:o.slice(0,Ir),v=p.useMemo(()=>ii(c),[c]);return o.length===0&&!t?null:e.jsx(k,{children:e.jsxs(O,{children:[e.jsx(T,{children:i("tracking:timeline.title","Shipment History")}),t&&e.jsxs(si,{children:[e.jsx(ai,{children:i("tracking:facts.estimatedDelivery")}),e.jsxs(oi,{children:[t.dateLabel,t.window?` · ${t.window}`:""]})]}),o.length>0&&e.jsxs(e.Fragment,{children:[e.jsx(li,{children:e.jsxs(di,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{scope:"col",children:i("tracking:timeline.colTime","Time")}),e.jsx("th",{scope:"col",children:i("tracking:timeline.colActivity","Activity")}),e.jsx("th",{scope:"col",children:i("tracking:timeline.colLocation","Location")})]})}),e.jsx("tbody",{children:v.map((g,h)=>e.jsxs(pr.Fragment,{children:[e.jsx("tr",{children:e.jsx("th",{colSpan:3,children:Ge(g.date,Or)})}),g.events.map((w,f)=>{const I=h===0&&f===0;return e.jsxs("tr",{children:[e.jsx("td",{children:Ge(w.date,ti)}),e.jsx("td",{children:e.jsxs(ci,{children:[i(w.activityKey),I&&e.jsx($r,{children:i("tracking:timeline.latest","Latest")})]})}),e.jsx("td",{children:w.locationLabel})]},`${w.date}-${w.activityKey}-${f}`)})]},g.date))})]})}),e.jsx(pi,{children:v.map((g,h)=>e.jsxs(pr.Fragment,{children:[e.jsx(xi,{children:Ge(g.date,Or)}),g.events.map((w,f)=>{const I=h===0&&f===0;return e.jsxs(hi,{children:[e.jsxs(mi,{children:[i(w.activityKey),I&&e.jsx($r,{children:i("tracking:timeline.latest","Latest")})]}),e.jsx(ui,{children:w.locationLabel})]},`${w.date}-${w.activityKey}-${f}`)})]},g.date))}),u&&e.jsx(gi,{children:e.jsx($,{type:"button","aria-expanded":a,onClick:()=>x(g=>!g),children:a?e.jsxs(e.Fragment,{children:[e.jsx(Pt,{"aria-hidden":"true"}),i("tracking:timeline.showLess","Show Less")]}):e.jsxs(e.Fragment,{children:[e.jsx(Lt,{"aria-hidden":"true"}),i("tracking:timeline.viewFullHistory","View Full History")]})})})]})]})})},fi=n.div`
  display: grid;
  gap: 18px;
`,ji=n.div`
  overflow-x: auto;
`,yi=n.div`
  margin-top: 14px;
`,Cr=new Intl.NumberFormat("en-AU",{style:"currency",currency:"AUD"});function bi(r){return r.destinationStreet??r.destinationSuburbStatePostcode}const ki=({projection:r,level:t,onRequestTier2:i,eta:a,timeline:x,pod:o,exceptions:u})=>{const{t:c}=z(),v=r.salesOrderStatusId,g=bi(r),h=r.packages??[],w=!!(r.shipperName||r.recipientName),f=h.some(l=>l.weightKg!=null),I=h.some(l=>l.pricing!=null),E=h.some(l=>l.salesOrderStatusId!=null);return e.jsxs(fi,{children:[e.jsx(ri,{salesOrderId:r.salesOrderId,statusId:v,eta:a}),u&&e.jsx(zn,{items:u}),e.jsx(k,{children:e.jsx(O,{children:e.jsxs(De,{children:[r.shipDate&&e.jsxs("div",{children:[e.jsx("dt",{children:c("tracking:facts.shipDate")}),e.jsx("dd",{children:r.shipDate})]}),r.originCityCountry&&e.jsxs("div",{children:[e.jsx("dt",{children:c("tracking:facts.origin")}),e.jsx("dd",{children:r.originCityCountry})]}),g&&e.jsxs("div",{children:[e.jsx("dt",{children:c("tracking:facts.destination")}),e.jsx("dd",{children:g})]}),e.jsxs("div",{children:[e.jsx("dt",{children:c("tracking:facts.packages")}),e.jsx("dd",{children:r.packageCount})]}),r.totalWeightKg!=null&&e.jsxs("div",{children:[e.jsx("dt",{children:c("tracking:facts.weight")}),e.jsx("dd",{children:c("portal:orders.weightKg",{weight:r.totalWeightKg})})]}),r.totalPricing!=null&&e.jsxs("div",{children:[e.jsx("dt",{children:c("portal:orders.packagePrice")}),e.jsx("dd",{children:Cr.format(r.totalPricing)})]}),r.comment&&e.jsxs("div",{children:[e.jsx("dt",{children:c("portal:orders.comment")}),e.jsx("dd",{children:r.comment})]})]})})}),x&&e.jsx(vi,{events:x}),o&&e.jsx(Pn,{pod:o}),t==="guest_t1"&&i&&e.jsx(k,{children:e.jsxs(O,{children:[e.jsx(T,{children:c("tracking:tier2.gateTitle")}),e.jsx(Ae,{children:c("tracking:tier2.gateBody")}),e.jsx(yi,{children:e.jsx(J,{type:"button",onClick:i,children:c("tracking:tier2.verifyButton")})})]})}),w&&e.jsxs(rn,{children:[r.shipperName&&e.jsx(k,{children:e.jsxs(O,{children:[e.jsx(T,{children:c("portal:orders.sender")}),e.jsxs(ur,{children:[e.jsx("strong",{children:r.shipperName}),r.senderPhone&&e.jsx("span",{children:r.senderPhone})]})]})}),r.recipientName&&e.jsx(k,{children:e.jsxs(O,{children:[e.jsx(T,{children:c("portal:orders.recipient")}),e.jsxs(ur,{children:[e.jsx("strong",{children:r.recipientName}),r.recipientPhone&&e.jsx("span",{children:r.recipientPhone})]})]})})]}),h.length>0&&e.jsx(k,{children:e.jsxs(O,{children:[e.jsx(T,{children:c("portal:orders.packagesTitle")}),e.jsx(ji,{children:e.jsxs(tn,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{scope:"col",children:c("portal:orders.packageId")}),f&&e.jsx("th",{scope:"col",children:c("portal:orders.packageWeight")}),I&&e.jsx("th",{scope:"col",children:c("portal:orders.packagePrice")}),E&&e.jsx("th",{scope:"col",children:c("portal:orders.colStatus")})]})}),e.jsx("tbody",{children:h.map(l=>e.jsxs("tr",{children:[e.jsx("td",{children:l.sid}),f&&e.jsx("td",{children:l.weightKg!=null?c("portal:orders.weightKg",{weight:l.weightKg}):"—"}),I&&e.jsx("td",{children:l.pricing!=null?Cr.format(l.pricing):"—"}),E&&e.jsx("td",{children:l.salesOrderStatusId!=null?e.jsx(Ne,{statusId:l.salesOrderStatusId}):"—"})]},l.sid))})]})})]})})]})};function wi({isAuthenticated:r,isOwner:t,orderScope:i,guestTier:a}){return t?"owner":i==="sub"||i==="all"?"staff":"guest_t1"}const Si=new Set(["NSW","VIC","QLD","WA","SA","TAS","NT","ACT"]);function Rr(r){const t=typeof(r==null?void 0:r.address)=="string"?r.address.trim():"",i=typeof(r==null?void 0:r.postcode)=="string"?r.postcode.trim():"";if(!t)return{};const a=t.split(",").map(v=>v.trim()).filter(Boolean),x=a.length>1?a[a.length-1]:a[0],o=a.length>1?a.slice(0,-1).join(", "):void 0,u=[t,i].filter(Boolean).join(" ").trim()||void 0,c=[x,i].filter(Boolean).join(" ").trim()||void 0;return{street:o,suburbState:x,full:u,coarse:c}}function Tr(r){if(!r)return;const t=r.split(" ").filter(Boolean),i=t[t.length-1];return i&&Si.has(i.toUpperCase())?t.slice(0,-1).join(" ").trim()||void 0:r}function Ii(r,t){const i=10**t;return Math.round(r*i)/i}function Er(r,t){const i=r.filter(a=>typeof a=="number");if(i.length)return Ii(i.reduce((a,x)=>a+x,0),t)}function Oi(r,t){let i={sid:r.sid,salesOrderStatusId:r.salesOrderStatusId};return t!=="guest_t1"&&typeof r.weight=="number"&&(i={...i,weightKg:r.weight}),t==="owner"&&typeof r.pricing=="number"&&(i={...i,pricing:r.pricing}),i}function $i(r,t){var u,c,v,g;const i=r.packages??[],a=Rr(r.sender),x=Rr(r.recipient);let o={salesOrderId:r.salesOrderId,salesOrderStatusId:r.salesOrderStatusId,shipDate:r.pickupDate,packageCount:i.length,originCityCountry:Tr(a.suburbState)?`${Tr(a.suburbState)}, Australia`:void 0,destinationSuburbStatePostcode:x.coarse,packages:i.map(h=>Oi(h,t))};return t!=="guest_t1"&&(o={...o,destinationStreet:x.full,shipperName:(u=r.sender)==null?void 0:u.name,recipientName:(c=r.recipient)==null?void 0:c.name,totalWeightKg:Er(i.map(h=>h.weight),1)}),t==="owner"&&(o={...o,senderPhone:(v=r.sender)==null?void 0:v.mobile,recipientPhone:(g=r.recipient)==null?void 0:g.mobile,comment:r.comment,totalPricing:Er(i.map(h=>h.pricing),2)}),o}const Ci=n(Et)`
  flex: none;
  &::before { display: none; }
`,Ri=n(ve)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 42px;
  padding: 10px 16px;
  border-radius: 8px;
  border: 1px solid var(--v29-line);
  color: var(--v29-text);
  font-family: ${m};
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;

  svg {
    width: 16px;
    height: 16px;
  }

  &:hover {
    border-color: var(--v29-primary);
  }

  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
  }
`;function Ti(r){const t=r==null?void 0:r.createdByUid;return typeof t=="string"?t:void 0}const As=()=>{const{t:r}=z(),{salesOrderId:t=""}=Br(),i=Kr(),[a,x]=p.useState({kind:"loading"}),o=qr(I=>I.uid),u=Hr(),c=ft("nextStopMap"),v=p.useCallback(()=>{x({kind:"loading"}),kt(t).then(I=>x({kind:"ready",detail:I.data})).catch(()=>x({kind:"error"}))},[t]);p.useEffect(()=>{v()},[v]);const g=a.kind==="ready"?a.detail:null,h=Ti(g),f=wi({isAuthenticated:!0,isOwner:!!(o&&h&&h===o),orderScope:u});return e.jsxs(le,{children:[e.jsxs(fe,{children:[e.jsxs("div",{children:[e.jsx(se,{children:r("portal:common.eyebrow")}),e.jsx(ae,{children:r("portal:orders.detailTitle",{id:t})}),e.jsx(oe,{children:r("portal:orders.detailLead")})]}),e.jsxs(Ri,{to:{pathname:"/portal/orders",search:i.search},children:[e.jsx(Jr,{"aria-hidden":"true"}),r("portal:orders.backToOrders")]})]}),a.kind==="loading"&&e.jsx(k,{children:e.jsx(O,{"aria-busy":"true","aria-label":r("common:loading"),children:e.jsx(q,{})})}),a.kind==="error"&&e.jsx(k,{children:e.jsxs(M,{role:"alert",children:[r("portal:orders.detailLoadFailed"),e.jsx($,{type:"button",onClick:v,children:r("common:retry")})]})}),g&&e.jsx(ki,{projection:$i(g,f),level:f}),c&&(f==="owner"||f==="staff")&&(g==null?void 0:g.salesOrderId)===t&&Ue[rt(g.salesOrderStatusId??0).stepIndex]==="inTransit"&&e.jsx(Ci,{children:e.jsx(Tt,{enabled:!0,shipment:{orderId:t,stage:"in_transit"},audience:"public",layout:"wide"})})]})},Qe=5,Ei=[1,2,3,8,11,12,13,9,14,16],Li=n(ne)`
  @media (max-width: 640px) {
    display: none;
  }
`,Pi=n(ie)`
  tbody tr {
    cursor: pointer;
    transition: background 0.15s ease;
  }
  tbody tr:hover,
  tbody tr:focus-within {
    background: color-mix(in srgb, var(--v29-primary) 5%, transparent);
  }
`,Lr=n(ve)`
  color: var(--v29-text);
  font-weight: 600;
  white-space: nowrap;
  text-decoration: none;

  &:hover {
    color: var(--v29-primary);
    text-decoration-color: currentColor;
  }
  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
    border-radius: 4px;
  }
`,Ai=n.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 200px;
  max-width: 340px;
  color: var(--v29-muted);
  font-size: 13px;
  line-height: 1.4;

  span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  span:first-child {
    color: var(--v29-text);
  }
`,tt=n.span`
  font-variant-numeric: tabular-nums;
`,Pr=n(tt)`
  display: inline-block;
  min-width: 132px;
  white-space: nowrap;
`,Ni=n.p`
  margin: 0;
  font-family: ${m};
  font-size: 13px;
  color: var(--v29-muted);
`,Fi=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 18px;
  border-top: 1px solid var(--v29-line-soft);
  background: var(--v29-raised);

  @media (max-width: 640px) {
    align-items: stretch;
    flex-direction: column;
  }
`,Di=n.div`
  display: flex;
  gap: 8px;
`,Ui=n.button`
  border: none;
  background: transparent;
  min-height: 42px;
  padding: 0 10px;
  border-radius: var(--v29-radius-button);
  color: var(--v29-muted);
  font-family: ${m};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.15s ease;

  &:hover {
    color: var(--v29-text);
  }

  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
  }
`,zi=n.div`
  display: none;

  @media (max-width: 640px) {
    display: grid;
  }
`,_i=n.article`
  display: grid;
  gap: 12px;
  padding: 16px 18px;
  border-bottom: 1px solid var(--v29-line-soft);
  font-family: ${m};
  cursor: pointer;
  transition: background 0.15s ease;

  &:hover,
  &:focus-within,
  &:active {
    background: color-mix(in srgb, var(--v29-primary) 5%, transparent);
  }
`,Mi=n.div`
  display: grid;
  justify-items: start;
  gap: 8px;
  min-width: 0;
`,Bi=n.div`
  display: grid;
  gap: 4px;
  color: var(--v29-muted);
  font-size: 14px;
  line-height: 1.45;

  span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  span:first-child {
    color: var(--v29-text);
  }
`,Ki=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: var(--v29-muted);
  font-size: 13px;
`,qi=n.div`
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  margin-bottom: 18px;
  border-radius: 11px;
  background: var(--v29-raised);
  border: 1px solid var(--v29-line-soft);
`,Ar=n.button`
  appearance: none;
  cursor: pointer;
  border: none;
  border-radius: 7px;
  padding: 9px 16px;
  font-family: ${m};
  font-size: 13.5px;
  font-weight: 600;
  white-space: nowrap;
  color: ${r=>r.$active?"var(--v29-primary)":"var(--v29-muted)"};
  background: ${r=>r.$active?"var(--v29-card)":"transparent"};
  box-shadow: ${r=>r.$active?"var(--v29-card-shadow)":"none"};
  transition: color 0.15s ease, background 0.15s ease;

  &:hover {
    color: ${r=>r.$active?"var(--v29-primary)":"var(--v29-text)"};
  }
  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
  }
`,Ns=()=>{const{t:r}=z(),[t,i]=jt(),[a,x]=p.useState({kind:"loading"}),o=Number(t.get("page")??"1"),u=Number.isFinite(o)&&o>0?Math.floor(o):1,c=t.get("q")??"",v=t.get("status")??"",g=v?Number(v):void 0,h=g!==void 0&&Number.isFinite(g)?g:void 0,[w,f]=p.useState(c),I=Wr(),E=Kr(),l=d=>({pathname:`/portal/orders/${d}`,search:E.search}),L=Hr(),P=L!=="own",b=t.get("scope")==="company"?"company":"mine",y=P?b:"mine";p.useEffect(()=>{f(c)},[c]);const A=p.useCallback(()=>{x({kind:"loading"}),wt({page:u,limit:Qe,salesOrderStatusId:h,searchCol:c?1:void 0,content:c||void 0,sortCol:1,sort:!1,scope:y==="company"?L:"own"}).then(N=>{x({kind:"ready",rows:N.data.salesOrders??[],total:N.data.total??0})}).catch(()=>{x({kind:"error"})})},[u,c,h,y,L]);p.useEffect(()=>{A()},[A]);const H=d=>{const N=d.page??u,F=d.query??c,pe=d.status??v,xe=d.tab??y,Q=new URLSearchParams;N>1&&Q.set("page",String(N)),F.trim()&&Q.set("q",F.trim()),pe&&Q.set("status",pe),xe==="company"&&Q.set("scope","company"),i(Q)},je=()=>{const d=w.trim();d!==c&&H({page:1,query:d})},Ie=d=>{d.preventDefault(),je()},ce=()=>{f(""),H({page:1,query:"",status:""})},Oe=!!(c||v),X=(d,N)=>{var F;d.defaultPrevented||d.metaKey||d.ctrlKey||d.shiftKey||d.altKey||(F=window.getSelection())!=null&&F.toString()||I(l(N))},B=d=>{d!==y&&H({page:1,tab:d})},K=p.useRef(null),Y=p.useRef(null),$e=d=>{var F;if(!P||d.key!=="ArrowLeft"&&d.key!=="ArrowRight")return;d.preventDefault();const N=y==="mine"?"company":"mine";B(N),(F=(N==="mine"?K:Y).current)==null||F.focus()},ee=a.kind==="ready"?a.total:0,W=ee===0?0:(u-1)*Qe+1,re=Math.min(u*Qe,ee),Ce=u>1,Re=re<ee;return e.jsxs(le,{children:[e.jsx(fe,{children:e.jsxs("div",{children:[e.jsx(se,{children:r("portal:common.eyebrow")}),e.jsx(ae,{id:"orders-heading",children:r("portal:orders.title")}),e.jsx(oe,{children:r("portal:orders.lead")})]})}),P&&e.jsxs(qi,{role:"tablist","aria-labelledby":"orders-heading",onKeyDown:$e,children:[e.jsx(Ar,{ref:K,type:"button",role:"tab",id:"orders-tab-mine","aria-selected":y==="mine","aria-controls":"orders-panel",tabIndex:y==="mine"?0:-1,$active:y==="mine",onClick:()=>B("mine"),children:r("portal:admin.scopeOwn")}),e.jsx(Ar,{ref:Y,type:"button",role:"tab",id:"orders-tab-company","aria-selected":y==="company","aria-controls":"orders-panel",tabIndex:y==="company"?0:-1,$active:y==="company",onClick:()=>B("company"),children:r("portal:admin.scopeCompany")})]}),e.jsxs(k,{id:"orders-panel",role:P?"tabpanel":void 0,"aria-labelledby":P?y==="mine"?"orders-tab-mine":"orders-tab-company":void 0,children:[e.jsx("form",{onSubmit:Ie,children:e.jsxs(Jt,{children:[e.jsxs(R,{children:[r("portal:orders.searchLabel"),e.jsx(D,{type:"search",inputMode:"search",value:w,placeholder:r("portal:orders.searchPlaceholder"),onChange:d=>f(d.target.value),onBlur:je})]}),e.jsxs(R,{children:[r("portal:orders.statusLabel"),e.jsxs(Xr,{value:v,onChange:d=>H({page:1,status:d.target.value}),children:[e.jsx("option",{value:"",children:r("portal:orders.allStatuses")}),Ei.map(d=>e.jsx("option",{value:d,children:r(`salesOrderStatusId:${d}`,String(d))},d))]})]}),Oe&&e.jsx(Ui,{type:"button",onClick:ce,children:r("portal:orders.clearFilters")})]})}),a.kind==="loading"&&e.jsxs("div",{"aria-busy":"true","aria-label":r("common:loading"),children:[e.jsx(q,{}),e.jsx(q,{}),e.jsx(q,{})]}),a.kind==="error"&&e.jsxs(M,{role:"alert",children:[r("portal:orders.loadFailed"),e.jsx("br",{}),e.jsx($,{onClick:A,children:r("common:retry")})]}),a.kind==="ready"&&a.rows.length===0&&e.jsx(M,{children:c||v?e.jsxs(e.Fragment,{children:[r("portal:orders.emptyFiltered"),e.jsx($,{type:"button",onClick:ce,children:r("portal:orders.clearFilters")})]}):r("portal:orders.empty")}),a.kind==="ready"&&a.rows.length>0&&e.jsxs(e.Fragment,{children:[e.jsx(Li,{children:e.jsxs(Pi,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{scope:"col",children:r("portal:orders.colOrderId")}),e.jsx("th",{scope:"col",children:r("portal:orders.colRoute")}),e.jsx("th",{scope:"col",children:r("portal:orders.colCreated")}),e.jsx("th",{scope:"col",children:r("portal:orders.colPackages")}),e.jsx("th",{scope:"col",children:r("portal:orders.colStatus")})]})}),e.jsx("tbody",{children:a.rows.map(d=>e.jsxs("tr",{onClick:N=>X(N,d.salesOrderId),children:[e.jsx("td",{children:e.jsx(Lr,{to:l(d.salesOrderId),children:d.salesOrderId})}),e.jsx("td",{children:e.jsxs(Ai,{title:`${d.pickup} → ${d.delivery}`,"aria-label":`${d.pickup} ${r("portal:orders.routeTo")} ${d.delivery}`,children:[e.jsx("span",{"aria-hidden":"true",children:d.pickup}),e.jsxs("span",{"aria-hidden":"true",children:["→ ",d.delivery]})]})}),e.jsx("td",{children:e.jsx(Pr,{children:d.createdTime})}),e.jsx("td",{children:e.jsx(tt,{children:d.packages})}),e.jsx("td",{children:e.jsx(Ne,{statusId:d.salesOrderStatusId})})]},d.salesOrderId))})]})}),e.jsx(zi,{children:a.rows.map(d=>e.jsxs(_i,{onClick:N=>X(N,d.salesOrderId),children:[e.jsxs(Mi,{children:[e.jsx(Lr,{to:l(d.salesOrderId),children:d.salesOrderId}),e.jsx(Ne,{statusId:d.salesOrderStatusId})]}),e.jsxs(Bi,{"aria-label":`${d.pickup} ${r("portal:orders.routeTo")} ${d.delivery}`,children:[e.jsx("span",{"aria-hidden":"true",children:d.pickup}),e.jsxs("span",{"aria-hidden":"true",children:["→ ",d.delivery]})]}),e.jsxs(Ki,{children:[e.jsx(Pr,{children:d.createdTime}),e.jsxs("span",{children:[d.packages," ",r("portal:orders.packageAbbrev")]})]})]},d.salesOrderId))})]}),a.kind==="ready"&&a.rows.length>0&&e.jsxs(Fi,{children:[e.jsx(Ni,{children:r("portal:orders.showingRange",{from:W,to:re,total:ee})}),e.jsxs(Di,{children:[e.jsx($,{type:"button",disabled:!Ce,onClick:()=>H({page:u-1}),children:r("portal:orders.prevPage")}),e.jsx($,{type:"button",disabled:!Re,onClick:()=>H({page:u+1}),children:r("portal:orders.nextPage")})]})]})]})]})},Hi=[{id:"orders",labelKey:"portal:admin.groupOrders",codes:Object.values(U)},{id:"users",labelKey:"portal:admin.groupUsers",codes:[S.USER_LIST,S.USER_ADD,S.USER_EDIT,S.USER_SUSPEND]},{id:"roles",labelKey:"portal:admin.groupRoles",codes:[S.ROLE_LIST,S.ROLE_ADD,S.ROLE_EDIT,S.ROLE_DELETE]}],Wi=n.form`
  display: grid;
  gap: 18px;
`,Vi=n.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 18px;
`,Gi=n.fieldset`
  margin: 0;
  padding: 0;
  border: none;
  display: grid;
  gap: 2px;
  align-content: start;
`,Qi=n.legend`
  padding: 0 0 8px;
  font-family: ${m};
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--v29-muted);
`,Yi=n(ve)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: ${m};
  font-size: 14px;
  font-weight: 600;
  color: var(--v29-primary);
  text-decoration: none;

  svg {
    width: 16px;
    height: 16px;
  }

  &:hover {
    text-decoration: underline;
  }
`,Fs=()=>{const{t:r}=z(),t=Wr(),{roleId:i}=Br(),a=i!==void 0,[x,o]=p.useState(a?{kind:"loading"}:{kind:"ready",role:null}),[u,c]=p.useState(""),[v,g]=p.useState(new Set),[h,w]=p.useState(!1),[f,I]=p.useState(null),E=p.useRef(0),l=p.useCallback(()=>{if(!a)return;const b=++E.current;o({kind:"loading"}),Gr().then(y=>{if(E.current!==b)return;const A=y.data.roles.find(H=>H.roleId===Number(i));if(!A){o({kind:"not-found"});return}if(A.isSystem){o({kind:"locked"});return}c(A.roleName),g(new Set(A.permissions)),o({kind:"ready",role:A})}).catch(()=>{E.current===b&&o({kind:"error"})})},[a,i]);p.useEffect(()=>{l()},[l]),p.useEffect(()=>{a||(c(""),g(new Set),o({kind:"ready",role:null}),I(null))},[a]);const L=b=>{g(y=>{const A=new Set(y);return A.has(b)?A.delete(b):A.add(b),A}),I(null)},P=b=>{if(b.preventDefault(),!u.trim()||v.size===0){I(r("portal:admin.roleFormRequired"));return}w(!0),I(null);const y={roleName:u.trim(),permissions:Array.from(v)};(a?St(Number(i),y):It(y)).then(()=>t("/portal/admin/users")).catch(()=>{I(r("portal:admin.roleFormSaveFailed")),w(!1)})};return e.jsxs(le,{children:[e.jsxs(fe,{children:[e.jsxs("div",{children:[e.jsx(se,{children:r("portal:common.eyebrow")}),e.jsx(ae,{children:r(a?"portal:admin.roleFormEditTitle":"portal:admin.roleFormCreateTitle")}),e.jsx(oe,{children:r("portal:admin.roleFormLead")})]}),e.jsxs(Yi,{to:"/portal/admin/users",children:[e.jsx(Jr,{"aria-hidden":"true"}),r("portal:admin.backToAdmin")]})]}),x.kind==="loading"&&e.jsx(k,{children:e.jsx(M,{"aria-busy":"true",children:r("common:loading")})}),x.kind==="error"&&e.jsx(k,{children:e.jsxs(M,{role:"alert",children:[r("portal:admin.roleFormLoadFailed"),e.jsx($,{type:"button",onClick:l,children:r("common:retry")})]})}),x.kind==="not-found"&&e.jsx(k,{children:e.jsx(M,{children:r("portal:admin.roleFormNotFound")})}),x.kind==="locked"&&e.jsx(k,{children:e.jsx(M,{children:r("portal:admin.roleFormSystem")})}),x.kind==="ready"&&e.jsxs(Wi,{onSubmit:P,children:[e.jsx(k,{children:e.jsx(O,{children:e.jsxs(R,{children:[e.jsxs("span",{children:[r("portal:admin.roleName"),e.jsx(V,{children:"*"})]}),e.jsx(D,{"aria-required":"true",value:u,onChange:b=>{c(b.target.value),I(null)}})]})})}),e.jsx(k,{children:e.jsxs(O,{children:[e.jsx(T,{children:r("portal:admin.permissions")}),e.jsx(Vi,{children:Hi.map(b=>e.jsxs(Gi,{children:[e.jsx(Qi,{children:r(b.labelKey)}),b.codes.map(y=>e.jsxs(en,{children:[e.jsx("input",{type:"checkbox",checked:v.has(y),onChange:()=>L(y)}),r(`portal:permissions.${y}`,y)]},y))]},b.id))})]})}),e.jsxs(Se,{children:[e.jsx($,{as:ve,to:"/portal/admin/users",children:r("common:cancel")}),e.jsxs(J,{type:"submit",disabled:h,children:[e.jsx(Ft,{"aria-hidden":"true"}),r(a?"portal:admin.saveChanges":"portal:admin.createRole")]})]}),f&&e.jsx(_,{$danger:!0,role:"alert",children:f})]})]})},Zi=yt(),Ji=[U.LIST,U.ADD,U.IMPORT,U.LIST_ALL,S.USER_LIST,S.USER_ADD,S.USER_EDIT,S.USER_SUSPEND],Xi=[U.LIST,U.ADD,U.LIST_SUB],es=[U.LIST,U.LIST_OWN],Je=[{id:"owner",nameKey:"portal:roles.owner.name",descriptionKey:"portal:roles.owner.desc",permissions:Zi,scope:"all"},{id:"manager",nameKey:"portal:roles.manager.name",descriptionKey:"portal:roles.manager.desc",permissions:Ji,scope:"all"},{id:"staff",nameKey:"portal:roles.staff.name",descriptionKey:"portal:roles.staff.desc",permissions:Xi,scope:"sub"},{id:"viewer",nameKey:"portal:roles.viewer.name",descriptionKey:"portal:roles.viewer.desc",permissions:es,scope:"own"}],nr=[{id:"viewOrders",labelKey:"portal:roles.capabilities.viewOrders",group:"orders",codes:[U.LIST]},{id:"createOrders",labelKey:"portal:roles.capabilities.createOrders",group:"orders",codes:[U.ADD]},{id:"importOrders",labelKey:"portal:roles.capabilities.importOrders",group:"orders",codes:[U.IMPORT]},{id:"companyOrders",labelKey:"portal:roles.capabilities.companyOrders",group:"orders",codes:[U.LIST_ALL,U.LIST_SUB]},{id:"inviteMembers",labelKey:"portal:roles.capabilities.inviteMembers",group:"team",codes:[S.USER_ADD]},{id:"suspendMembers",labelKey:"portal:roles.capabilities.suspendMembers",group:"team",codes:[S.USER_SUSPEND]},{id:"manageRoles",labelKey:"portal:roles.capabilities.manageRoles",group:"team",codes:[S.ROLE_ADD,S.ROLE_EDIT,S.ROLE_DELETE]}],rs=(r,t)=>t.codes.some(i=>r.permissions.includes(i)),ts=[S.ROLE_ADD,S.ROLE_EDIT,S.ROLE_DELETE],Xe=r=>!!r&&ts.some(t=>r.permissions.includes(t)),nt=r=>r.statusId===void 0||r.statusId===1,er=(r,t)=>r.find(i=>i.roleId===t),ns=(r,t,i)=>r.filter(a=>a.uid!==i&&nt(a)&&Xe(er(t,a.roleId))).length,Nr=(r,t,i,a)=>{const x=t.roleId??r.roleId,o=t.statusId??r.statusId??1,u=nt(r)&&Xe(er(a,r.roleId)),c=o===1&&Xe(er(a,x));return u&&!c&&ns(i,a,r.uid)===0},Fr=r=>!!r&&typeof r=="object"&&r.reason==="lastOwner",is=(r,t)=>nr.filter(i=>i.codes.some(a=>r.includes(a))&&!i.codes.some(a=>t.includes(a))),ss=r=>r.length===0?"":r.length===1?r[0]:`${r.slice(0,-1).join(", ")} and ${r[r.length-1]}`,as=r=>!!r.isSystem,os=(r,t)=>t.codes.some(i=>r.includes(i)),ls=(r,t)=>r.length===t.length&&r.every(i=>t.includes(i)),Dr=r=>Je.find(t=>ls(t.permissions,r)),ir="/api/company/rbac/invites",ds=()=>de.get(ir).then(Qr(Yr.ApiInviteListResponse,"getInviteList")),Ur=r=>de.post(ir,r).then(Qr(Yr.ApiInvite,"postInvite")),zr=r=>de.delete(`${ir}/${r}`),cs=n.div`
  display: grid;
  gap: 8px;
`,ps=n.details`
  font-family: ${m};
  font-size: 13px;

  summary {
    cursor: pointer;
    color: var(--v29-primary);
    font-weight: 700;
  }

  summary:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
  }
`,xs=n.ul`
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 6px;

  li {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--v29-text);
  }

  svg {
    width: 15px;
    height: 15px;
    color: var(--v29-primary);
    flex-shrink: 0;
  }
`,hs=n.span`
  display: inline-flex;
  color: ${r=>r.$active?"var(--v29-primary)":"var(--v29-muted)"};

  svg {
    width: 16px;
    height: 16px;
  }
`,ms=n.div`
  margin-top: 26px;
  padding-top: 22px;
  border-top: 1px solid var(--v29-line-soft);
`,Ye=({value:r,onChange:t,roleOptions:i,placeholder:a,ariaLabel:x,ariaRequired:o})=>{const{t:u}=z(),c=i.find(h=>String(h.roleId)===r),v=c?Dr(c.permissions):void 0,g=c?nr.filter(h=>os(c.permissions,h)):[];return e.jsxs(cs,{children:[e.jsxs(Xr,{"aria-label":x,"aria-required":o,value:r,onChange:h=>t(h.target.value),children:[a&&e.jsx("option",{value:"",children:a}),i.map(h=>{const w=Dr(h.permissions);return e.jsx("option",{value:h.roleId,children:w?u(w.nameKey):h.roleName},h.roleId)})]}),c&&e.jsxs(e.Fragment,{children:[v&&e.jsx(_,{children:u(v.descriptionKey)}),e.jsxs(ps,{children:[e.jsx("summary",{children:u("portal:admin.permissions")}),e.jsx(xs,{children:g.map(h=>e.jsxs("li",{children:[e.jsx(tr,{"aria-hidden":"true"}),u(h.labelKey)]},h.id))})]})]})]})},us=n.div`
  display: grid;
  gap: 18px;
`,_r=n.div`
  display: grid;
  grid-template-columns: ${r=>r.$single?"1fr":"minmax(0, 1.3fr) minmax(280px, 0.7fr)"};
  gap: 18px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`,Mr=n.form`
  display: grid;
  gap: 14px;
`,gs=n.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`,rr=n.span`
  display: inline-flex;
  align-items: center;
  min-height: 28px;
  padding: 5px 9px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--v29-primary) 9%, transparent);
  color: var(--v29-primary);
  font-family: ${m};
  font-size: 12px;
  font-weight: 700;
`,Pe=n(rr)`
  background: var(--v29-line-soft);
  color: var(--v29-muted);
`,Ze=n.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;

  button,
  a {
    min-height: 34px;
    padding: 6px 12px;
    font-size: 13px;
  }
`,vs=n.div`
  display: flex;
  gap: 8px;
`,fs=n.span`
  display: inline-flex;
  align-items: center;
  min-height: 42px;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid var(--v29-line-soft);
  background: var(--v29-raised);
  color: var(--v29-muted);
  font-family: ${m};
  font-size: 14px;
  user-select: none;
`,js=new Intl.DateTimeFormat("en-AU",{day:"numeric",month:"short",year:"numeric"}),ys=r=>{const t=new Date(r);return Number.isNaN(t.getTime())?r:js.format(t)},Ds=()=>{const{t:r}=z(),t=qr(s=>s.uid),i=te(S.USER_ADD),a=te(S.USER_EDIT),x=te(S.USER_SUSPEND),o=te(S.ROLE_LIST),u=te(S.ROLE_ADD),c=te(S.ROLE_EDIT),v=te(S.ROLE_DELETE),g=o||i||a||x,[h,w]=p.useState({kind:"loading"}),[f,I]=p.useState({kind:"loading"}),[E,l]=p.useState({name:"",email:"",roleId:""}),[L,P]=p.useState(!1),[b,y]=p.useState(null),[A,H]=p.useState(null),[je,Ie]=p.useState(""),[ce,Oe]=p.useState(!1),[X,B]=p.useState(null),[K,Y]=p.useState(null),[$e,ee]=p.useState(null),[W,re]=p.useState(null),[Ce,Re]=p.useState(!1),[d,N]=p.useState(null),[F,pe]=p.useState({kind:"loading"}),[xe,Q]=p.useState({mobile:"",roleId:""}),[it,sr]=p.useState(!1),[Te,he]=p.useState(null),[Ee,me]=p.useState(null),[ar,Le]=p.useState(null),ze=p.useRef(0),_e=p.useRef(0),Me=p.useRef(0),ue=p.useCallback(()=>{const s=++ze.current;w({kind:"loading"}),Ot().then(j=>{ze.current===s&&w({kind:"ready",users:j.data.users})}).catch(()=>{ze.current===s&&w({kind:"error"})})},[]),Z=p.useCallback(()=>{const s=++_e.current;I({kind:"loading"}),Gr().then(j=>{_e.current===s&&I({kind:"ready",roles:j.data.roles})}).catch(()=>{_e.current===s&&I({kind:"error"})})},[]),ge=p.useCallback(()=>{const s=++Me.current;pe({kind:"loading"}),ds().then(j=>{Me.current===s&&pe({kind:"ready",invites:j.data.invites})}).catch(()=>{Me.current===s&&pe({kind:"error"})})},[]);p.useEffect(()=>{ue()},[ue]),p.useEffect(()=>{g&&Z()},[g,Z]),p.useEffect(()=>{ge()},[ge]);const Be=f.kind==="ready"?f.roles:[],or=s=>j=>{l(C=>({...C,[s]:j.target.value})),y(null)},st=s=>{l(j=>({...j,roleId:s})),y(null)},at=s=>{s.preventDefault();const j=Number(E.roleId);if(!E.name.trim()||!j){y({kind:"error",text:r("portal:admin.addUserRequired")});return}P(!0),y(null),$t({name:E.name.trim(),email:E.email.trim(),roleId:j}).then(C=>{y({kind:"success",text:r("portal:admin.addUserSuccess",{name:C.data.name})}),l({name:"",email:"",roleId:""}),ue(),g&&Z()}).catch(()=>y({kind:"error",text:r("portal:admin.addUserFailed")})).finally(()=>P(!1))},ot=s=>{H(s.uid),Ie(String(s.roleId)),B(null),Y(null)},lt=(s,j)=>{Oe(!0),xr({uid:s.uid,roleId:j}).then(C=>{B({kind:"success",text:r("portal:admin.userUpdated",{name:C.data.name,role:C.data.roleName})}),H(null),Y(null),ue(),g&&Z()}).catch(C=>B({kind:"error",text:Fr(C)?r("portal:admin.lastOwnerBlock"):r("portal:admin.userUpdateFailed")})).finally(()=>Oe(!1))},lr=s=>{const j=Number(je);if(!j){B({kind:"error",text:r("portal:admin.rolesUnavailable")});return}const C=f.kind==="ready"?f.roles:[],ye=h.kind==="ready"?h.users:[];if(Nr(s,{roleId:j},ye,C)){B({kind:"error",text:r("portal:admin.lastOwnerBlock")});return}const be=s.uid===t,gt=(K==null?void 0:K.uid)===s.uid;if(be&&!gt&&j!==s.roleId){const qe=C.find(ke=>ke.roleId===s.roleId),He=C.find(ke=>ke.roleId===j),cr=is((qe==null?void 0:qe.permissions)??[],(He==null?void 0:He.permissions)??[]);if(cr.length>0){Y({uid:s.uid,message:r("portal:admin.selfDemoteConfirm",{capabilities:ss(cr.map(ke=>r(ke.labelKey)))})});return}}lt(s,j)},Ke=s=>s.statusId===void 0||s.statusId===1,dr=s=>{const j=Ke(s)?2:1,C=f.kind==="ready"?f.roles:[],ye=h.kind==="ready"?h.users:[];if(Nr(s,{statusId:j},ye,C)){B({kind:"error",text:r("portal:admin.lastOwnerBlock")});return}ee(s.uid),xr({uid:s.uid,statusId:j}).then(()=>{B(null),ue()}).catch(be=>B({kind:"error",text:Fr(be)?r("portal:admin.lastOwnerBlock"):r("portal:admin.userUpdateFailed")})).finally(()=>ee(null))},dt=s=>{s.preventDefault();const j=Number(xe.roleId),C=xe.mobile.replace(/[^\d]/g,"");if(!C||!j){he({kind:"error",text:r("portal:admin.inviteRequired","Enter a mobile number and pick a role.")});return}const ye=`+61${C.replace(/^0/,"")}`;sr(!0),he(null),Ur({phone:ye,roleId:j}).then(be=>{he({kind:"success",text:r("portal:admin.inviteSentNotice",{phone:be.data.phone,defaultValue:"Invite sent to {{phone}}."})}),Q({mobile:"",roleId:""}),ge()}).catch(()=>he({kind:"error",text:r("portal:admin.inviteSendFailed","We couldn't send that invite. Try again.")})).finally(()=>sr(!1))},ct=s=>{Le(s.id),me(null),Ur({phone:s.phone,roleId:s.roleId}).then(()=>zr(s.id)).then(()=>{me(null),ge()}).catch(()=>me({kind:"error",text:r("portal:admin.inviteResendFailed","We couldn't resend that invite. Try again.")})).finally(()=>Le(null))},pt=s=>{Le(s.id),me(null),zr(s.id).then(()=>{me(null),ge()}).catch(()=>me({kind:"error",text:r("portal:admin.inviteRevokeFailed","We couldn't revoke that invite. Try again.")})).finally(()=>Le(null))},xt=s=>{if(N(null),s.memberCount>0){re({roleId:s.roleId,kind:"blocked",memberCount:s.memberCount});return}re({roleId:s.roleId,kind:"confirm"})},ht=s=>{Re(!0),Ct(s.roleId).then(()=>{N({kind:"success",text:r("portal:admin.roleDeleted")}),re(null),Z()}).catch(()=>N({kind:"error",text:r("portal:admin.deleteFailed")})).finally(()=>Re(!1))},mt=a||x?5:4,ut=i?5:4;return e.jsxs(le,{children:[e.jsx(fe,{children:e.jsxs("div",{children:[e.jsx(se,{children:r("portal:common.eyebrow")}),e.jsx(ae,{children:r("portal:admin.title")}),e.jsx(oe,{children:r("portal:admin.lead")})]})}),e.jsxs(us,{children:[e.jsxs(_r,{$single:!i,children:[e.jsx(k,{children:e.jsxs(O,{children:[e.jsx(T,{children:r("portal:admin.usersTitle")}),h.kind==="loading"&&e.jsxs("div",{"aria-busy":"true","aria-label":r("common:loading"),children:[e.jsx(q,{}),e.jsx(q,{}),e.jsx(q,{})]}),h.kind==="error"&&e.jsxs(M,{role:"alert",children:[r("portal:admin.usersLoadFailed"),e.jsx($,{type:"button",onClick:ue,children:r("common:retry")})]}),h.kind==="ready"&&h.users.length===0&&e.jsx(M,{children:r("portal:admin.usersEmpty")}),h.kind==="ready"&&h.users.length>0&&e.jsx(ne,{children:e.jsxs(ie,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{scope:"col",children:r("portal:admin.name")}),e.jsx("th",{scope:"col",children:r("portal:admin.email")}),e.jsx("th",{scope:"col",children:r("portal:admin.role")}),e.jsx("th",{scope:"col",children:r("portal:admin.status")}),(a||x)&&e.jsx("th",{scope:"col",children:r("portal:admin.actions")})]})}),e.jsxs("tbody",{children:[h.users.map(s=>e.jsxs("tr",{children:[e.jsxs("td",{children:[s.name," ",s.uid===t&&e.jsx(Pe,{children:r("portal:admin.you")})]}),e.jsx("td",{children:s.email||"-"}),e.jsx("td",{children:A===s.uid?e.jsx(Ye,{ariaLabel:r("portal:admin.role"),value:je,onChange:j=>{Ie(j),Y(null),B(null)},roleOptions:Be}):s.roleName||"-"}),e.jsx("td",{children:Ke(s)?e.jsx(rr,{children:r("portal:admin.active")}):e.jsx(Pe,{children:r("portal:admin.suspended")})}),(a||x)&&e.jsx("td",{children:e.jsx(Ze,{children:A===s.uid?e.jsxs(e.Fragment,{children:[(K==null?void 0:K.uid)===s.uid&&e.jsx(_,{$danger:!0,role:"alert",children:K.message}),(K==null?void 0:K.uid)===s.uid?e.jsx(we,{type:"button",disabled:ce,onClick:()=>lr(s),children:r("portal:admin.saveUser")}):e.jsx(J,{type:"button",disabled:ce,onClick:()=>lr(s),children:r("portal:admin.saveUser")}),e.jsx($,{type:"button",disabled:ce,onClick:()=>{H(null),Y(null)},children:r("common:cancel")})]}):e.jsxs(e.Fragment,{children:[a&&e.jsx($,{type:"button",onClick:()=>ot(s),children:r("portal:admin.editUser")}),x&&(Ke(s)?e.jsx(we,{type:"button",disabled:$e===s.uid,onClick:()=>dr(s),children:r("portal:admin.suspend")}):e.jsx($,{type:"button",disabled:$e===s.uid,onClick:()=>dr(s),children:r("portal:admin.reactivate")}))]})})})]},s.uid)),X&&e.jsx("tr",{children:e.jsx("td",{colSpan:mt,children:e.jsx(_,{$danger:X.kind==="error",role:X.kind==="error"?"alert":"status",children:X.text})})})]})]})})]})}),i&&e.jsx(k,{children:e.jsxs(O,{children:[e.jsx(T,{children:r("portal:admin.addUserTitle")}),e.jsxs(Mr,{onSubmit:at,children:[e.jsxs(R,{children:[e.jsxs("span",{children:[r("portal:admin.name"),e.jsx(V,{children:"*"})]}),e.jsx(D,{"aria-required":"true",value:E.name,onChange:or("name")})]}),e.jsxs(R,{children:[r("portal:admin.email"),e.jsx(D,{inputMode:"email",type:"email",value:E.email,onChange:or("email")})]}),e.jsxs(R,{children:[e.jsxs("span",{children:[r("portal:admin.role"),e.jsx(V,{children:"*"})]}),e.jsx(Ye,{ariaRequired:!0,value:E.roleId,onChange:st,roleOptions:Be,placeholder:r("portal:admin.selectRole")})]}),f.kind==="error"&&e.jsxs(_,{$danger:!0,role:"alert",children:[r("portal:admin.rolesUnavailable")," ",e.jsx($,{type:"button",onClick:Z,children:r("common:retry")})]}),e.jsx(Se,{children:e.jsxs(J,{type:"submit",disabled:L,children:[e.jsx(hr,{"aria-hidden":"true"}),r("portal:admin.addUser")]})}),b&&e.jsx(_,{$danger:b.kind==="error",role:b.kind==="error"?"alert":"status",children:b.text})]})]})})]}),e.jsxs(_r,{$single:!i,children:[e.jsx(k,{children:e.jsxs(O,{children:[e.jsxs(T,{children:[e.jsx(zt,{"aria-hidden":"true"}),r("portal:admin.pending")]}),F.kind==="loading"&&e.jsxs("div",{"aria-busy":"true","aria-label":r("common:loading"),children:[e.jsx(q,{}),e.jsx(q,{})]}),F.kind==="error"&&e.jsxs(M,{role:"alert",children:[r("portal:admin.invitesLoadFailed","We couldn't load invites."),e.jsx($,{type:"button",onClick:ge,children:r("common:retry")})]}),F.kind==="ready"&&F.invites.length===0&&e.jsx(M,{children:r("portal:admin.invitesEmpty","No pending invites.")}),F.kind==="ready"&&F.invites.length>0&&e.jsx(ne,{children:e.jsxs(ie,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{scope:"col",children:r("portal:admin.invitePhone")}),e.jsx("th",{scope:"col",children:r("portal:admin.role")}),e.jsx("th",{scope:"col",children:r("portal:admin.status")}),e.jsx("th",{scope:"col",children:r("portal:admin.expiresOn","Expires")}),i&&e.jsx("th",{scope:"col",children:r("portal:admin.actions")})]})}),e.jsxs("tbody",{children:[F.invites.map(s=>e.jsxs("tr",{children:[e.jsx("td",{children:s.phone}),e.jsx("td",{children:s.roleName||"-"}),e.jsx("td",{children:e.jsx(Pe,{children:r("portal:admin.pending")})}),e.jsx("td",{children:ys(s.expiresAt)}),i&&e.jsx("td",{children:e.jsxs(Ze,{children:[e.jsx($,{type:"button",disabled:ar===s.id,onClick:()=>ct(s),children:r("portal:admin.resend")}),e.jsx(we,{type:"button",disabled:ar===s.id,onClick:()=>pt(s),children:r("portal:admin.revoke")})]})})]},s.id)),Ee&&e.jsx("tr",{children:e.jsx("td",{colSpan:ut,children:e.jsx(_,{$danger:Ee.kind==="error",role:Ee.kind==="error"?"alert":"status",children:Ee.text})})})]})]})})]})}),i&&e.jsx(k,{children:e.jsxs(O,{children:[e.jsx(T,{children:r("portal:admin.inviteSectionTitle","Invite by Phone")}),e.jsxs(Mr,{onSubmit:dt,children:[e.jsxs(R,{children:[e.jsxs("span",{children:[r("portal:admin.invitePhone"),e.jsx(V,{children:"*"})]}),e.jsxs(vs,{children:[e.jsx(fs,{"aria-hidden":"true",children:"+61"}),e.jsx(D,{type:"tel",inputMode:"tel",autoComplete:"tel","aria-required":"true",value:xe.mobile,onChange:s=>{Q(j=>({...j,mobile:s.target.value})),he(null)}})]})]}),e.jsxs(R,{children:[e.jsxs("span",{children:[r("portal:admin.role"),e.jsx(V,{children:"*"})]}),e.jsx(Ye,{ariaRequired:!0,value:xe.roleId,onChange:s=>{Q(j=>({...j,roleId:s})),he(null)},roleOptions:Be,placeholder:r("portal:admin.selectRole")})]}),f.kind==="error"&&e.jsxs(_,{$danger:!0,role:"alert",children:[r("portal:admin.rolesUnavailable")," ",e.jsx($,{type:"button",onClick:Z,children:r("common:retry")})]}),e.jsx(Se,{children:e.jsxs(J,{type:"submit",disabled:it,children:[e.jsx(hr,{"aria-hidden":"true"}),r("portal:admin.sendInvite","Send Invite")]})}),Te&&e.jsx(_,{$danger:Te.kind==="error",role:Te.kind==="error"?"alert":"status",children:Te.text})]})]})})]}),o&&e.jsx(k,{children:e.jsxs(O,{children:[e.jsxs(T,{children:[e.jsx(Dt,{"aria-hidden":"true"}),r("portal:admin.rolesTitle")]}),f.kind==="loading"&&e.jsxs("div",{"aria-busy":"true","aria-label":r("common:loading"),children:[e.jsx(q,{}),e.jsx(q,{})]}),f.kind==="error"&&e.jsxs(M,{role:"alert",children:[r("portal:admin.rolesLoadFailed"),e.jsx($,{type:"button",onClick:Z,children:r("common:retry")})]}),f.kind==="ready"&&f.roles.length===0&&e.jsx(M,{children:r("portal:admin.rolesEmpty")}),f.kind==="ready"&&f.roles.length>0&&e.jsx(ne,{children:e.jsxs(ie,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{scope:"col",children:r("portal:admin.role")}),e.jsx("th",{scope:"col",children:r("portal:admin.permissions")}),e.jsx("th",{scope:"col",children:r("portal:admin.members")}),(c||v)&&e.jsx("th",{scope:"col",children:r("portal:admin.actions")})]})}),e.jsx("tbody",{children:f.roles.map(s=>e.jsxs("tr",{children:[e.jsxs("td",{children:[s.roleName," ",s.isSystem&&e.jsx(Pe,{children:r("portal:admin.systemRole")})]}),e.jsx("td",{children:e.jsx(gs,{children:s.permissions.map(j=>e.jsx(rr,{children:r(`portal:permissions.${j}`,j)},j))})}),e.jsx("td",{children:s.memberCount}),(c||v)&&e.jsx("td",{children:as(s)?null:e.jsx(Ze,{children:(W==null?void 0:W.roleId)===s.roleId&&W.kind==="confirm"?e.jsxs(e.Fragment,{children:[e.jsx(_,{$danger:!0,children:r("portal:admin.deleteConfirm")}),e.jsx(we,{type:"button",disabled:Ce,onClick:()=>ht(s),children:r("portal:admin.confirmDelete")}),e.jsx($,{type:"button",disabled:Ce,onClick:()=>re(null),children:r("common:cancel")})]}):e.jsxs(e.Fragment,{children:[c&&e.jsx($,{as:ve,to:`/portal/admin/roles/${s.roleId}`,children:r("portal:admin.editRole")}),v&&e.jsx(we,{type:"button",onClick:()=>xt(s),children:r("portal:admin.deleteRole")}),(W==null?void 0:W.roleId)===s.roleId&&W.kind==="blocked"&&e.jsx(_,{$danger:!0,role:"alert",children:r("portal:admin.deleteBlocked",{count:W.memberCount})})]})})})]},s.roleId))})]})}),e.jsxs(ms,{children:[e.jsx(T,{children:r("portal:admin.permissions")}),e.jsx(ne,{children:e.jsxs(ie,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{scope:"col"}),Je.map(s=>e.jsx("th",{scope:"col",children:r(s.nameKey)},s.id))]})}),e.jsx("tbody",{children:nr.map(s=>e.jsxs("tr",{children:[e.jsx("th",{scope:"row",children:r(s.labelKey)}),Je.map(j=>{const C=rs(j,s);return e.jsx("td",{children:e.jsx(hs,{$active:C,children:C?e.jsx(tr,{"aria-hidden":"true"}):e.jsx("span",{"aria-hidden":"true",children:"–"})})},j.id)})]},s.id))})]})})]}),d&&e.jsx(_,{$danger:d.kind==="error",role:d.kind==="error"?"alert":"status",children:d.text}),u&&e.jsx(Se,{children:e.jsxs(J,{as:ve,to:"/portal/admin/roles/new",children:[e.jsx(Nt,{"aria-hidden":"true"}),r("portal:admin.createRole")]})})]})})]})]})};export{Es as BillingPage,Ls as CreateOrderPage,Ps as ImportOrdersPage,As as OrderDetailPage,Ns as OrdersPage,Fs as RoleFormPage,Ds as UsersRolesPage};

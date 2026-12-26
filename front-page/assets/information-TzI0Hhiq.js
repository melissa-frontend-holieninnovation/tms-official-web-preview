import{j as e,b as xe,L as me,w as se,r as c,p as Q,t as B,g as n,c as Fe}from"./index-BaZRjUkY.js";import{p as v,U as u,e as Oe}from"./CookieConsent-J4DjrfyO.js";import{C as T,E,P as W,L as R,S as t}from"./ComplianceLayout-CQr5GLqC.js";import{C as o}from"./company-BVIr5WnM.js";import"./forceLogout-7qEo_jAB.js";import"./SiteFooter-CreNnsGb.js";const yi=()=>e.jsxs(T,{children:[e.jsx(E,{children:"About us"}),e.jsx(W,{children:"About SenditGo"}),e.jsx(R,{children:"SenditGo is transport management software for local and last-mile delivery fleets. Dispatchers use it to plan routes, assign orders to drivers, track deliveries and check proof of delivery."}),e.jsxs(t,{style:{paddingTop:40},children:[e.jsx("h2",{children:"SenditGo in Australia"}),e.jsxs("p",{children:["In Australia, SenditGo is a registered business name of ",xe.name," ","(",e.jsx("a",{href:xe.sameAs,children:"ABN 16 633 010 723"}),")."]}),e.jsxs("p",{children:["For enquiries about personal information shared on this website, see our ",e.jsx("a",{href:v(se),children:"website Privacy Policy"}),"."]})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"Built around the delivery day."}),e.jsx("p",{children:"Build runs, assign orders and review the day in Order Management. Drivers follow their run and record delivery details in the SenditGo driver app, while dispatchers keep track of progress in one place."})]}),e.jsxs(t,{children:[e.jsx("h2",{id:"sam",children:"Meet SAM, your planning engine."}),e.jsx("p",{children:"SAM stands for Smart Adaptive Model. It brings your delivery requirements and available vehicles together to help you build a workable route plan."}),e.jsx("p",{children:"Delivery locations and time windows, your warehouse and vehicle capacity give the plan its starting point. You review the proposed plan in Order Management and stay in control of what goes out."})]}),e.jsxs(t,{children:[e.jsx("h2",{id:"reassign-a-delivery",children:"How do you reassign a delivery once a driver is on the road?"}),e.jsx("p",{children:"In Order Management, select the delivery and choose where it fits on the receiving driver’s run. You can see how the change affects each driver’s distance and driving time before you confirm. If the receiving driver is already close to their next stop, that stop stays locked."}),e.jsxs("p",{children:["In the ",e.jsx(me,{to:"/#fleet-walkthrough",children:"dispatch walkthrough"}),", an order moves from Sophie Taylor’s run to Olivia Parker’s. Dispatch keeps Olivia’s other stops in order, then opens the delivery in Order Status to see its new run sheet and stop number."]})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"How can dispatch check electronic proof of delivery?"}),e.jsx("p",{children:"Drivers record delivery details in the app as they complete their stops. Once the day is closed, dispatch can open a driver’s run in Insight to see which deliveries have proof and check the fleet’s overall coverage."})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"Talk through your operation."}),e.jsxs("p",{children:["Tell us about your fleet, your delivery day and what you need from your next system. ",e.jsx(me,{to:"/contact",children:"Talk to us"})," about a demo, pricing or integrations."]})]})]}),Ne=["demo","pricing","solution","integrations","general"],ye={name:"fleet_size",label:"How many vehicles?",type:"select",required:!0,options:["1–5","6–20","21–50","51–200","More than 200"]},U={name:"company",label:"Company",type:"text",required:!0,autoComplete:"organization"},Z={demo:{type:"demo",label:"Book a product demo",lede:"Tell us a little about your operation and we will bring the right screens.",fields:[U,ye,{name:"preferred_time",label:"When suits you?",type:"text",required:!1,hint:"A day and a rough time is enough. We will confirm by email."}]},pricing:{type:"pricing",label:"Plans and pricing",lede:"Pricing depends on how many vehicles you run, so start there.",fields:[U,ye,{name:"start_date",label:"When are you looking to start?",type:"text",required:!1}]},solution:{type:"solution",label:"Find the right solution",lede:"Describe the job you are trying to do and we will tell you honestly whether we fit.",fields:[U,{name:"operation",label:"What does your delivery day look like?",type:"textarea",required:!0,hint:"Types of drops, how many a day, what goes wrong most often."}]},integrations:{type:"integrations",label:"Integrations",lede:"Tell us what you already run and we will tell you how it connects.",fields:[U,{name:"system_name",label:"Which system?",type:"text",required:!0,hint:"The order, warehouse or accounting system you want connected."},{name:"integration_need",label:"What should move between them?",type:"textarea",required:!1}]},general:{type:"general",label:"General",lede:"Anything else — we read every one.",fields:[{name:"message",label:"Your message",type:"textarea",required:!0}]}},Re=Ne.map(r=>({value:r,label:Z[r].label}));function N(r){return r?Z[r].fields:[]}function ge(r,h,x){const s=[];r||s.push("enquiry_type"),x.name.trim()||s.push("name"),Ce(x.email)||s.push("email");for(const a of N(r))a.required&&!(h[a.name]??"").trim()&&s.push(a.name);return s}function Ce(r){const h=r.trim();return h.length>4&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(h)}function Ye(r,h,x){const s=r?Z[r]:null,a=[];a.push(`Enquiry: ${s?s.label:"Not specified"}`);for(const m of N(r)){const S=(h[m.name]??"").trim();S&&m.name!=="message"&&a.push(`${m.label} ${S}`)}const b=(h.message??x??"").trim();return b&&(a.push(""),a.push(b)),a.join(`
`)}const ie="support@2019group.com.au";async function Ge({type:r,name:h,email:x,mobile:s,values:a}){var y;const b=void 0;if(!b)throw new Error("Online enquiry submission is unavailable.");const m=Object.fromEntries(N(r).map(({name:p})=>{var A;return[p,(A=a[p])==null?void 0:A.trim()]}).filter(([,p])=>p)),S=await fetch(b.path,{method:"POST",mode:"same-origin",credentials:"omit",redirect:"error",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({name:h.trim(),email:x.trim(),mobile:s.trim(),enquiry_type:r,...m}),signal:AbortSignal.timeout(15e3)});if(S.ok&&((y=S.headers.get("content-type"))==null?void 0:y.split(";")[0].trim().toLowerCase())==="application/json"){const p=await S.json();if(p&&typeof p=="object"&&"status"in p&&"mode"in p&&p.status==="accepted"&&p.mode===b.mode)return b.mode}throw new Error("The enquiry service did not confirm the expected receipt.")}const ze=n(t)`
  padding-top: 44px;
`,Le=n.form`
  display: grid;
  gap: 16px;
  font-family: ${u};
  max-width: 640px;
`,Me=n.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`,F=n.div`
  display: grid;
  gap: 6px;
`,O=n.label`
  font-size: 13px;
  font-weight: 600;
  color: var(--v29-text);
`,ae=`
  width: 100%;
  padding: 13px 15px;
  border-radius: var(--v29-radius-field, 12px);
  font-size: 16px;
  font-family: inherit;
  background: var(--v29-page);
  border: 1px solid var(--v29-field-border);
  color: var(--v29-text);
  &::placeholder { color: var(--v29-muted); }
  &:focus {
    outline: none;
    background: var(--v29-card);
    border-color: var(--v29-primary);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--v29-primary) 20%, transparent);
  }
  &[aria-invalid='true'] {
    border-color: var(--v29-danger, #c0392b);
  }
`,H=n.input`
  ${ae}
`,fe=n.textarea`
  ${ae};
  min-height: 120px;
  resize: vertical;
`,je=n.select`
  ${ae};
  appearance: none;
  background-image: var(--v29-select-caret);
  background-repeat: no-repeat;
  background-position: right 14px center;
  padding-right: 42px;
`,_e=n.p`
  margin: 0;
  font-size: 12.5px;
  color: var(--v29-muted);
`,L=n.p`
  margin: 0;
  font-size: 13px;
  color: var(--v29-muted);
`,re=n.p`
  margin: 0;
  font-size: 13.5px;
  color: var(--v29-danger, #c0392b);
`,ve=n.p`
  margin: 0;
  font-size: 14px;
  color: var(--v29-success, #1b7f4b);
`,Be=n.p`
  && {
    margin: 0;
    padding: 14px 16px;
    border: 2px dashed #8a5a00;
    background: #fff4d6;
    color: #4a3000;
    font-size: 15px;
    font-weight: 600;
  }
`,Ue=r=>{var h;return(h=r==null?void 0:r.scrollIntoView)==null?void 0:h.call(r,{block:"center"})},be=n.button`
  justify-self: start;
  &[type='submit'] {
    justify-self: end;
    @media (max-width: 560px) {
      justify-self: stretch;
    }
  }
  padding: 13px 26px;
  border-radius: var(--v29-radius-button, 8px);
  background: var(--v29-primary-fill);
  color: var(--v29-on-primary);
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  min-height: 44px;
  &:hover:not(:disabled) {
    background: var(--v29-primary-fill);
    transform: translateY(-1px);
  }
  &:disabled {
    opacity: 0.65;
    cursor: not-allowed;
  }
  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
  }
`,gi=()=>{var ue;const[r,h]=c.useState(""),[x,s]=c.useState(""),[a,b]=c.useState(""),[m,S]=c.useState(""),[y,p]=c.useState({}),[A,Y]=c.useState(!1),j=A?ge(r,y,{name:x,email:a}):[],[l,w]=c.useState("idle"),[I,q]=c.useState(""),D=c.useRef(null),G=c.useRef(!1),k=c.useRef(!1),P=void 0,g=c.useId(),oe=c.useRef(null),le=c.useRef(null),J=(ue=N(r)[0])==null?void 0:ue.name;c.useEffect(()=>{var d;if(!r||!J)return;const i=(d=le.current)==null?void 0:d.querySelector(`[name="${J}"]`);i==null||i.focus()},[r,J]);const Te=i=>{h(i),p({}),Y(!1),w("idle")},de=i=>{var d,$;($=(d=oe.current)==null?void 0:d.querySelector(`[name="${i}"]`))==null||$.focus()},Ee=i=>`${g}-${i==="enquiry_type"?"type":i}`,We={enquiry_type:"Enquiry type",name:"Your name",email:"Email",...Object.fromEntries(N(r).map(i=>[i.name,i.label]))},ce=i=>i==="email"?"Enter a valid email address.":i==="enquiry_type"?"Choose what your enquiry is about.":"This field is required.",z=i=>`${g}-${i}-error`,M=i=>j.includes(i)&&e.jsx(re,{id:z(i),children:ce(i)}),Ie=async i=>{if(i.preventDefault(),G.current||l==="captured"||l==="accepted")return;const d=ge(r,y,{name:x,email:a});if(Y(!0),d.length>0){B("form_validation_error",r||"contact"),de(d[0]);return}if(r){if(!P){w("draft");return}B("enquiry_submit_attempt",r),G.current=!0,w("sending");try{const $=await Ge({type:r,name:x,email:a,mobile:m,values:y});$==="smtp"&&B("generate_lead",r),w($==="local"?"captured":"accepted")}catch{w("error")}finally{G.current=!1}}},X=(i,d)=>p($=>({...$,[i]:d})),he=r?Z[r]:null,pe=[Ye(r,y,""),"",`Name: ${x.trim()}`,`Email: ${a.trim()}`,...m.trim()?[`Phone: ${m.trim()}`]:[]].join(`
`),De=async()=>{var i,d;try{await navigator.clipboard.writeText(pe),q("Enquiry details copied.")}catch{(i=D.current)==null||i.focus(),(d=D.current)==null||d.select(),q("Copy the selected enquiry details, then open your email app.")}};return e.jsxs(T,{children:[e.jsx(E,{children:"Contact"}),e.jsx(W,{children:"Talk to us."}),e.jsx(R,{children:"Tell us what the enquiry is about and we will only ask for what that actually needs. We reply by email, usually within a working day."}),e.jsxs(ze,{children:[e.jsx("h2",{children:"Send us a message"}),e.jsxs(L,{children:[(P==null?void 0:P.mode)==="local"&&"This test form records a test receipt. Use email to reach the team.",!P&&"Prepare your enquiry below, then send it from your email app."," ","Email ",e.jsx("a",{href:`mailto:${ie}`,children:ie})," to contact the team directly."]}),e.jsxs(Le,{onChangeCapture:()=>{k.current||(k.current=!0,B("form_start","contact"))},method:"dialog",ref:oe,onSubmit:Ie,onChange:()=>{w("idle"),q("")},noValidate:!0,children:[j.length>0&&e.jsxs("div",{role:"alert",children:[e.jsx(re,{children:"Please check the following fields:"}),e.jsx("ul",{children:j.map(i=>e.jsx("li",{children:e.jsxs("a",{href:`#${Ee(i)}`,onClick:d=>{d.preventDefault(),de(i)},children:[We[i],": ",ce(i)]})},i))})]}),e.jsxs(F,{children:[e.jsx(O,{htmlFor:`${g}-type`,children:"What is your enquiry about?"}),e.jsxs(je,{id:`${g}-type`,disabled:l==="sending",name:"enquiry_type",value:r,"aria-invalid":j.includes("enquiry_type")||void 0,"aria-required":"true","aria-describedby":j.includes("enquiry_type")?z("enquiry_type"):void 0,onChange:i=>Te(i.target.value),children:[e.jsx("option",{value:"",children:"Choose one…"}),Re.map(i=>e.jsx("option",{value:i.value,children:i.label},i.value))]}),M("enquiry_type")]}),he&&e.jsx(L,{children:he.lede}),e.jsxs(Me,{children:[e.jsxs(F,{children:[e.jsx(O,{htmlFor:`${g}-name`,children:"Your name"}),e.jsx(H,{id:`${g}-name`,disabled:l==="sending",name:"name",type:"text",autoComplete:"name",value:x,"aria-invalid":j.includes("name")||void 0,"aria-required":"true","aria-describedby":j.includes("name")?z("name"):void 0,onChange:i=>s(i.target.value)}),M("name")]}),e.jsxs(F,{children:[e.jsx(O,{htmlFor:`${g}-email`,children:"Email"}),e.jsx(H,{id:`${g}-email`,disabled:l==="sending",name:"email",type:"email",autoComplete:"email",value:a,"aria-invalid":j.includes("email")||void 0,"aria-required":"true","aria-describedby":j.includes("email")?z("email"):void 0,onChange:i=>b(i.target.value)}),M("email")]})]}),e.jsxs(F,{children:[e.jsx(O,{htmlFor:`${g}-mobile`,children:"Phone (optional)"}),e.jsx(H,{id:`${g}-mobile`,disabled:l==="sending",name:"mobile",type:"tel",autoComplete:"tel",value:m,onChange:i=>S(i.target.value)})]}),e.jsx("div",{ref:le,style:{display:"grid",gap:16},children:N(r).map(i=>{const d=`${g}-${i.name}`,$=i.hint?`${d}-hint`:void 0,_=j.includes(i.name)||void 0,ee=[$,_?z(i.name):void 0].filter(Boolean).join(" ")||void 0;return e.jsxs(F,{children:[e.jsxs(O,{htmlFor:d,children:[i.label,!i.required&&" (optional)"]}),i.type==="textarea"?e.jsx(fe,{id:d,disabled:l==="sending",name:i.name,value:y[i.name]??"","aria-invalid":_,"aria-describedby":ee,"aria-required":i.required||void 0,onChange:C=>X(i.name,C.target.value)}):i.type==="select"?e.jsxs(je,{id:d,disabled:l==="sending",name:i.name,value:y[i.name]??"","aria-invalid":_,"aria-describedby":ee,"aria-required":i.required||void 0,onChange:C=>X(i.name,C.target.value),children:[e.jsx("option",{value:"",children:"Choose one…"}),(i.options??[]).map(C=>e.jsx("option",{value:C,children:C},C))]}):e.jsx(H,{id:d,disabled:l==="sending",name:i.name,type:i.type,autoComplete:i.autoComplete,value:y[i.name]??"","aria-invalid":_,"aria-describedby":ee,"aria-required":i.required||void 0,onChange:C=>X(i.name,C.target.value)}),M(i.name),i.hint&&e.jsx(_e,{id:$,children:i.hint})]},i.name)})}),e.jsxs(L,{children:["We collect your information to respond to your enquiry and contact you about SenditGo. Read our ",e.jsx("a",{href:v(se),children:"Privacy Policy"})," to learn how we handle your personal information."]}),e.jsx(be,{type:"submit",disabled:l==="sending"||l==="captured"||l==="accepted",children:l==="sending"?"Submitting…":"Submit"}),Q&&l==="draft"&&e.jsx(Be,{role:"status",ref:Ue,"data-review-notice":!0,children:"Review page: sending is switched off. Nothing was sent and nobody received these details."}),l==="captured"&&e.jsx(ve,{role:"status",children:"Test enquiry recorded. No email was sent."}),l==="accepted"&&e.jsx(ve,{role:"status",children:"Thank you. Our email service accepted your enquiry."}),l==="error"&&e.jsx(re,{role:"alert",children:"We couldn’t confirm your submission. Your details are still here. You can try again or contact the team by email."}),(l==="draft"||l==="error")&&e.jsxs(F,{children:[e.jsx(L,{role:"status",children:"Copy your enquiry details, then paste them into your email app and send the message."}),e.jsx(O,{htmlFor:`${g}-draft`,children:"Enquiry details"}),e.jsx(fe,{id:`${g}-draft`,ref:D,value:pe,readOnly:!0}),e.jsx(be,{type:"button",onClick:De,children:"Copy enquiry details"}),I&&e.jsx(L,{role:"status",children:I}),e.jsx("a",{href:`mailto:${ie}`,children:"Open email app"})]})]})]})]})},He=n.p`
  font-family: ${u};
  font-size: 13px;
  color: var(--v29-muted);
  margin: 0 0 32px;
  letter-spacing: 0.02em;
`,we=n.div`
  max-width: 100%;
  overflow-x: auto;
  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
  }
`,ke=n.p`
  @media (min-width: 561px) {
    display: none;
  }
`,Se=n.table`
  width: 100%;
  border-collapse: collapse;
  @media (max-width: 560px) {
    min-width: 520px;
  }
  margin: 8px 0 16px;
  font-family: ${u};
  font-size: 14.5px;
  line-height: 1.6;

  th,
  td {
    text-align: left;
    padding: 12px 14px;
    border-bottom: 1px solid var(--v29-line-soft);
    vertical-align: top;
    color: var(--v29-muted);
  }
  th {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--v29-muted);
  }
  td strong {
    color: var(--v29-text);
    font-weight: 600;
  }
`,fi=()=>e.jsxs(T,{children:[e.jsx(E,{children:"Privacy"}),e.jsx(W,{children:"Privacy policy."}),e.jsx(He,{children:"Last updated: 18 May 2026"}),e.jsxs(R,{children:["This policy explains what ",o.legalName," collects through the SenditGo driver app, why, how long we keep it, and the rights you have. The data controller is ",o.legalName]}),e.jsx(t,{children:e.jsxs("p",{children:["For public website visits, enquiries and expressions of interest, read the"," ",e.jsx("a",{href:v(se),children:"website Privacy Policy"}),". For a summary of the app’s data collection and protections, see"," ",e.jsx("a",{href:v("/data-safety"),children:"Data safety"}),". To remove your account and its associated data, see ",e.jsx("a",{href:v("/account-deletion"),children:"Delete account"}),"."]})}),e.jsxs(t,{children:[e.jsx("h2",{children:"1. Who we are"}),e.jsxs("p",{children:["SenditGo is operated by ",o.legalName,", a company registered in"," ",o.jurisdiction," with its principal address at ",o.address,". We are the developer of record on the App Store and Google Play and the entity responsible for handling personal information under the Australian Privacy Act 1988 (Cth). For any privacy question, reach us at"," ",e.jsx("a",{href:`mailto:${o.supportEmail}`,children:o.supportEmail}),"."]})]}),e.jsxs(t,{children:[e.jsx("h2",{id:"privacy-collection",children:"2. What we collect"}),e.jsx("p",{children:"We collect only the data needed to run a dispatch operation — no advertising profiles, no sale to third parties."}),e.jsx(ke,{id:"privacy-collection-hint",children:"Swipe or scroll sideways to read the table."}),e.jsx(we,{role:"region","aria-labelledby":"privacy-collection","aria-describedby":"privacy-collection-hint",tabIndex:0,children:e.jsxs(Se,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Category"}),e.jsx("th",{children:"Examples"}),e.jsx("th",{children:"Why"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("strong",{children:"Account"})}),e.jsx("td",{children:"Mobile number, name, email, employer (your operator)"}),e.jsx("td",{children:"Sign-in, identifying you to your operator"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("strong",{children:"Location"})}),e.jsx("td",{children:"GPS coordinates while a shift is active"}),e.jsx("td",{children:"Live driver tracking, ETA, geofence events"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("strong",{children:"Delivery content"})}),e.jsx("td",{children:"Photos, signatures, notes captured at the door"}),e.jsx("td",{children:"Proof of delivery for your operator and their customer"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("strong",{children:"Device & usage"})}),e.jsx("td",{children:"Device model, OS version, app version, crash logs"}),e.jsx("td",{children:"Stability, diagnostics, security"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("strong",{children:"Communications"})}),e.jsx("td",{children:"In-app messages between driver and dispatcher"}),e.jsx("td",{children:"Operational coordination"})]})]})]})})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"3. How we use it"}),e.jsxs("ul",{children:[e.jsx("li",{children:"To run the dispatch service: assign jobs, track progress, record proof of delivery."}),e.jsx("li",{children:"To keep the app secure: detect abuse, verify sign-ins, prevent fraud."}),e.jsx("li",{children:"To improve the product: diagnose crashes, measure feature usage in aggregate."}),e.jsx("li",{children:"To meet legal obligations under the Privacy Act 1988 (Cth) and applicable tax law."})]}),e.jsxs("p",{children:["We do ",e.jsx("strong",{children:"not"})," use your data for behavioural advertising and we do not sell it."]})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"4. Legal basis"}),e.jsx("p",{children:"Under the Australian Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs), we process personal information because it is necessary to perform the dispatch service you (or your employer on your behalf) signed up for, to comply with our legal obligations, and — for product improvement and security — for our legitimate interests in operating a reliable, safe service. Where required, we ask for consent and you can withdraw it at any time."})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"5. Who sees your data"}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Your operator"})," (the company running the SenditGo back-office that you drive for) — they see your shift activity, route, and proof-of-delivery records. They are a separate data controller for their business records."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Service providers"})," we use to run the platform: cloud hosting (currently AWS, region asia-east), map tiles (Mapbox), push notification delivery (Apple/Google), and crash reporting. Each is bound by a written data-processing agreement."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Authorities"})," if compelled by a valid legal order under Australian law."]})]}),e.jsxs("p",{children:["A current list of sub-processors is available on request via"," ",e.jsx("a",{href:`mailto:${o.supportEmail}`,children:o.supportEmail}),"."]})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"6. International transfers"}),e.jsx("p",{children:"Our primary infrastructure is hosted in the Asia-Pacific region. Limited categories of data (e.g. crash reports, push delivery metadata) may be processed by service providers operating from other jurisdictions; in every case the provider is bound by a data-processing agreement and we rely on standard contractual clauses or equivalent safeguards where required."})]}),e.jsxs(t,{children:[e.jsx("h2",{id:"privacy-retention",children:"7. How long we keep it"}),e.jsx(ke,{id:"privacy-retention-hint",children:"Swipe or scroll sideways to read the table."}),e.jsx(we,{role:"region","aria-labelledby":"privacy-retention","aria-describedby":"privacy-retention-hint",tabIndex:0,children:e.jsxs(Se,{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Data"}),e.jsx("th",{children:"Retention"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:"Active account data"}),e.jsx("td",{children:"Until you delete your account"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Location pings"}),e.jsx("td",{children:"90 days, then aggregated for trend reporting (no longer linked to you)"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Proof-of-delivery records"}),e.jsx("td",{children:"Retained by your operator per their own retention policy; typically 5–7 years for tax records"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Crash and diagnostic logs"}),e.jsx("td",{children:"180 days"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:"Backups"}),e.jsx("td",{children:"Rolling 90-day encrypted backups; deleted data expires within this window"})]})]})]})})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"8. Your rights"}),e.jsx("p",{children:"You can:"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Ask what we hold about you and request a copy."}),e.jsx("li",{children:"Correct anything inaccurate."}),e.jsxs("li",{children:["Delete your account and associated personal data — see the"," ",e.jsx("a",{href:v("/account-deletion"),children:"account deletion page"})," for the in-app and web paths."]}),e.jsx("li",{children:"Object to specific processing where we rely on legitimate interest."}),e.jsx("li",{children:"Lodge a complaint with the relevant supervisory authority."})]}),e.jsxs("p",{children:["To exercise any of these, email"," ",e.jsx("a",{href:`mailto:${o.supportEmail}`,children:o.supportEmail}),". We respond within 30 days."]})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"9. Children"}),e.jsx("p",{children:"SenditGo is a workplace app for professional drivers and dispatchers. It is not directed at, and we do not knowingly collect data from, anyone under 16."})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"10. Security"}),e.jsx("p",{children:"Traffic is encrypted in transit (TLS 1.2+). Production data is encrypted at rest. Access is restricted by role and audited. We rotate secrets and patch dependencies on a regular cycle. If we ever experience a breach affecting your personal data, we will notify you and the relevant authority in line with applicable law."})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"11. Changes to this policy"}),e.jsx("p",{children:"We will update this policy as the product and the law evolve. The “Last updated” date at the top of this page reflects the latest revision. Material changes will be highlighted in the app and on the home page before they take effect."})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"12. Contact"}),e.jsxs("p",{children:[o.legalName,e.jsx("br",{}),o.address,e.jsx("br",{}),"Email:"," ",e.jsx("a",{href:`mailto:${o.supportEmail}`,children:o.supportEmail})]})]})]}),Ve=n.article`
  header { margin-bottom: clamp(32px, 5vw, 52px); }
  section { padding-bottom: clamp(24px, 4vw, 36px); }
  section:last-child { padding-bottom: 0; }
  h2 { line-height: 1.3; }
  address { font-style: normal; line-height: 1.7; }
  a { overflow-wrap: anywhere; }
  a:focus-visible, button:focus-visible {
    outline: 2px solid var(--v29-eyebrow-text);
    outline-offset: 3px;
  }
  .review-links { margin: 16px 0 0; font-size: 14px; }
  .review-links a { color: var(--v29-text); text-underline-offset: 3px; }
`,Ke=n.table`
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
  margin-bottom: 16px;
  font-size: 15px;
  line-height: 1.6;
  color: var(--v29-muted);
  th, td {
    text-align: start;
    vertical-align: top;
    padding: 12px 0;
    border-bottom: 1px solid var(--v29-line-soft);
    overflow-wrap: break-word;
  }
  th { color: var(--v29-text); font-weight: 600; }
  tr > :first-child { width: 31%; padding-right: clamp(12px, 2vw, 24px); }
`;function ji(){const r=void 0;return e.jsx(T,{children:e.jsxs(Ve,{children:[e.jsxs("header",{children:[e.jsx(E,{children:"SenditGo website · Interim policy"}),e.jsx(W,{children:"Privacy Policy"}),e.jsx(R,{children:"How we handle your personal information when you visit the website, register interest in SenditGo or make an enquiry."}),Q&&e.jsx("p",{className:"review-links",children:e.jsx("a",{href:v("/design-review/privacy-policy/policy.txt"),children:"Open plain text"})})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"1. Who we are"}),e.jsx("p",{children:"2019 Group Pty Ltd (ABN 16 633 010 723) is the contact for privacy enquiries about the public SenditGo website. Our contact details are in section 9."}),e.jsxs("p",{children:["This policy covers the public website and expressions of interest. Separate information is available for the ",e.jsx("a",{href:v("/privacy"),children:"driver app and delivery services"}),". We handle personal information in accordance with applicable privacy laws, including the Australian Privacy Act 1988 and Australian Privacy Principles, and the New Zealand Privacy Act 2020 where it applies."]})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"2. What we collect"}),e.jsxs(Ke,{"aria-label":"Information collected through the website",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{scope:"col",children:"When"}),e.jsx("th",{scope:"col",children:"What we collect"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("th",{scope:"row",children:"You enquire or register interest"}),e.jsx("td",{children:"Your name, email address, enquiry type and the details you submit. Depending on your enquiry, these can include your business name, fleet size, delivery operations, software systems and preferred dates. Providing a phone number is optional."})]}),e.jsxs("tr",{children:[e.jsx("th",{scope:"row",children:"You browse"}),e.jsx("td",{children:"Our hosting and font providers receive technical information, such as your IP address and browser details, to deliver the pages you request."})]})]})]}),e.jsx("p",{children:"You can browse without identifying yourself. We need your contact details to respond to an enquiry. Please leave out sensitive information, individual delivery records, tracking numbers and personal information about other people."})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"3. How we use it"}),e.jsx("p",{children:"We use your information to respond to your enquiry, assess interest in SenditGo and follow up about the early access, trial or launch information you requested. We also use information to operate, secure and improve the website and meet our legal obligations."}),e.jsx("p",{children:"We do not sell personal information or use it for behavioural advertising."})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"4. Cookies and third-party services"}),e.jsxs("p",{children:["The website stores your theme and cookie choices in your browser. ",Fe?"Optional analytics cookies (Google Analytics) are set only if you accept them.":"The marketing pages do not currently use optional analytics cookies."," You can change your preference at any time."]}),e.jsx(Oe,{}),e.jsx("p",{children:"Google Fonts receives technical information to deliver typefaces. The delivery demonstrations are recordings served by the website. Watching them does not send a location or tracking number to a map provider."})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"5. Who we share it with and where it goes"}),e.jsxs("p",{children:["Authorised personnel and service providers may handle personal information to host the website, process enquiries and send email. ",r?"If you submit the form, the website sends your details to our enquiry service.":"The form prepares your enquiry. You choose when to send the details from your email app."]}),e.jsx("p",{children:"Service providers or support staff may process information overseas. We handle overseas disclosures in accordance with applicable privacy requirements and may also disclose information where required or authorised by law."})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"6. Marketing"}),e.jsx("p",{children:"Enquiring about SenditGo allows us to respond to that request. We send other news or offers about SenditGo or 2019 Group services only if you separately agree to receive them."}),e.jsx("p",{children:"You can unsubscribe using the instructions in a marketing message or contact us using the details in section 9. We process applicable marketing unsubscribe requests free of charge within five working days."})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"7. Security and retention"}),e.jsx("p",{children:"We take reasonable steps to protect personal information from loss, misuse and unauthorised access. We retain enquiry and expression of interest records for as long as needed to respond, manage the relationship and meet legal obligations. You can ask us to delete your information."})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"8. Your rights and complaints"}),e.jsx("p",{children:"Use the details in section 9 to request access, ask us to correct your information or make a privacy complaint. We aim to respond to complaints within 30 days. We handle access and correction requests within applicable statutory time limits. In New Zealand, we usually respond to access requests within 20 working days, subject to any lawful extension."}),e.jsxs("p",{children:["If you are dissatisfied with our response, in Australia you can ",e.jsx("a",{href:"https://www.oaic.gov.au/privacy/privacy-complaints/lodge-a-privacy-complaint-with-us",children:"contact the Office of the Australian Information Commissioner"})," on 1300 363 992. In New Zealand, contact the ",e.jsx("a",{href:"https://www.privacy.org.nz/",children:"Office of the Privacy Commissioner"})," on 0800 803 909."]}),e.jsx("p",{children:"If a data breach meets applicable notification requirements, we will notify affected individuals and the relevant regulators as required by law."})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"9. Contact us"}),e.jsx("p",{children:"For privacy enquiries, access and correction requests or complaints, contact:"}),e.jsxs("address",{children:["2019 Group Pty Ltd (ABN 16 633 010 723)",e.jsx("br",{}),"Unit 311, 55 Miller Street, Pyrmont NSW 2009",e.jsx("br",{}),e.jsx("a",{href:"mailto:support@2019group.com.au",children:"support@2019group.com.au"})]})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"10. Changes to this policy"}),e.jsx("p",{children:"We will update this policy as our website and information-handling practices change. The current version will be available on this page."})]})]})})}async function Qe(r){throw Q?new Error("This preview does not collect enquiries."):new Error("VITE_CONTACT_FORM_URL is not configured for this build.")}const Ze=n.form`
  display: grid;
  gap: 14px;
  font-family: ${u};
`,Je=n.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,V=n.label`
  display: grid;
  gap: 6px;
  font: 600 13px ${u};
  color: var(--v29-text);
`,Ae=`
  width: 100%;
  padding: 14px 16px;
  border-radius: var(--v29-radius-field);
  font-size: 16px;
  font-weight: 400;
  font-family: ${u};
  transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;

  &:focus {
    outline: none;
  }
`,te=n.input`
  ${Ae};
  background: var(--v29-page);
  border: 1px solid var(--v29-field-border);
  color: var(--v29-text);

  &::placeholder {
    color: var(--v29-muted);
  }
  &:focus {
    background: var(--v29-card);
    border-color: var(--v29-primary);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--v29-primary) 20%, transparent);
  }
`,Xe=n.textarea`
  ${Ae};
  background: var(--v29-page);
  border: 1px solid var(--v29-field-border);
  color: var(--v29-text);
  min-height: 120px;
  resize: vertical;

  &::placeholder {
    color: var(--v29-muted);
  }
  &:focus {
    background: var(--v29-card);
    border-color: var(--v29-primary);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--v29-primary) 20%, transparent);
  }
`,ei=n.button`
  justify-self: end;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 13px 26px;
  border-radius: 8px;
  background: var(--v29-primary-fill);
  color: #fff;
  font-family: ${u};
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.01em;
  border: none;
  cursor: pointer;
  transition: transform 0.15s ease, background 0.15s ease;

  &:hover:not(:disabled) {
    background: var(--v29-primary-fill);
    transform: translateY(-1px);
  }
  &:disabled {
    opacity: 0.65;
    cursor: not-allowed;
  }
`,qe=n.p`
  margin: 4px 0 0;
  font-family: ${u};
  font-size: 14px;
  color: ${r=>r.$kind==="success"?"var(--v29-success, #1B7F4B)":"var(--v29-danger, #C0392B)"};
`,ii=n.p`
  margin: -8px 0 0;
  font-family: ${u};
  font-size: 13px;
  color: var(--v29-danger, #C0392B);
`,ri=({source:r,extra:h,submitLabel:x="Send message",successMessage:s="Thanks — your message is on its way. If you don't hear back within a working day, email us directly.",messagePlaceholder:a="Your message",hideMessage:b=!1})=>{const[m,S]=c.useState(""),[y,p]=c.useState(""),[A,Y]=c.useState(""),[j,l]=c.useState(""),[w,I]=c.useState("idle"),[q,D]=c.useState([]),G=async k=>{if(k.preventDefault(),w==="sending")return;const P=[];if(m.trim()||P.push("name"),y.trim()||P.push("mobile"),Ce(A)||P.push("email"),D(P),!(P.length>0)){I("sending");try{await Qe({name:m,mobile:y,email:A,message:b?"(no message)":j,source:r,extra:h}),I("sent"),D([]),S(""),p(""),Y(""),l("")}catch{I("error")}}};return e.jsxs(Ze,{onSubmit:G,noValidate:!0,children:[e.jsxs(Je,{children:[e.jsxs(V,{children:["Name",e.jsx(te,{type:"text",name:"name","aria-invalid":q.includes("name")||void 0,required:!0,value:m,onChange:k=>S(k.target.value),autoComplete:"name"})]}),e.jsxs(V,{children:["Mobile",e.jsx(te,{type:"tel",name:"mobile","aria-invalid":q.includes("mobile")||void 0,required:!0,value:y,onChange:k=>p(k.target.value),autoComplete:"tel"})]})]}),e.jsxs(V,{children:["Email",e.jsx(te,{type:"email",name:"email","aria-invalid":q.includes("email")||void 0,required:!0,value:A,onChange:k=>Y(k.target.value),autoComplete:"email"})]}),!b&&e.jsxs(V,{children:["Message",e.jsx(Xe,{name:"message",placeholder:a,value:j,onChange:k=>l(k.target.value)})]}),e.jsx(ei,{type:"submit",disabled:w==="sending",children:w==="sending"?"Sending…":x}),q.length>0&&e.jsxs(ii,{role:"alert",children:[q.includes("name")&&"Please add your name. ",q.includes("mobile")&&"Please add a contact number. ",q.includes("email")&&"Please check the email address. "]}),w==="sent"&&e.jsx(qe,{$kind:"success",children:s}),w==="error"&&e.jsx(qe,{$kind:"error",children:"Something went wrong. Please email us at info@holieninnovation.com.tw instead."})]})},ti=n.ol`
  counter-reset: step;
  list-style: none;
  margin: 0 0 24px;
  padding: 0;
  display: grid;
  gap: 12px;
`,K=n.li`
  display: flex;
  gap: 12px;
  align-items: flex-start;
  font-family: ${u};
  font-size: 15px;
  line-height: 1.65;
  color: var(--v29-muted);

  strong {
    color: var(--v29-text);
    font-weight: 600;
  }

  &::before {
    counter-increment: step;
    content: counter(step);
    flex-shrink: 0;
    width: 24px;
    height: 24px;
    margin-top: 1px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--v29-primary-fill);
    color: #FFF;
    font-family: ${u};
    font-size: 13px;
    font-weight: 600;
    display: grid;
    place-items: center;
  }

  strong {
    color: var(--v29-text);
    font-weight: 600;
  }
`,ni=n.div`
  background: var(--v29-card);
  border-radius: 14px;
  padding: 16px 20px;
  font-family: ${u};
  font-size: 14.5px;
  line-height: 1.65;
  color: var(--v29-muted);
  margin: 0 0 16px;
  box-shadow: 0 4px 24px -8px rgba(0, 0, 0, 0.15);
  border: 1px solid var(--v29-line-soft);
`,si=n.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin: 12px 0 16px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`,Pe=n.div`
  border-radius: 14px;
  padding: 20px 22px;
  background: var(--v29-card);
  box-shadow: 0 4px 24px -8px rgba(0, 0, 0, 0.15);
  border: 1px solid var(--v29-line-soft);

  h3 {
    margin: 0 0 10px;
    font-family: ${u};
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--v29-muted);
  }
  ul {
    margin: 0;
    padding-left: 18px;
    font-family: ${u};
    font-size: 14px;
    line-height: 1.6;
    color: var(--v29-muted);
  }
  li {
    margin-bottom: 6px;
  }
`,ai=n.div`
  background: var(--v29-card);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 24px -8px rgba(0, 0, 0, 0.15);
  border: 1px solid var(--v29-line-soft);
`,vi=()=>Q?e.jsxs(T,{children:[e.jsx(E,{children:"Account support"}),e.jsx(W,{children:"Delete your account."}),e.jsx(t,{children:e.jsxs("p",{children:["For help with your account, email ",e.jsx("a",{href:`mailto:${o.supportEmail}`,children:o.supportEmail}),"."]})})]}):e.jsxs(T,{children:[e.jsx(E,{children:"Account deletion"}),e.jsx(W,{children:"Delete your SenditGo account."}),e.jsx(R,{children:"You can delete your SenditGo account at any time. We confirm completion in writing within 30 days, and your data is removed in line with the summary on this page."}),e.jsxs(t,{children:[e.jsx("h2",{children:"From inside the app (fastest)"}),e.jsx("p",{children:"If you can still sign in, deleting from the app is the quickest path. The request is processed automatically and you get an email confirmation once it completes."}),e.jsxs(ti,{children:[e.jsxs(K,{children:["Open the ",e.jsx("strong",{children:"SenditGo"})," driver app and sign in."]}),e.jsxs(K,{children:["Open ",e.jsx("strong",{children:"Profile"})," from the bottom navigation, then"," ",e.jsx("strong",{children:"Settings"}),"."]}),e.jsxs(K,{children:["Choose ",e.jsx("strong",{children:"Delete account"}),"."]}),e.jsx(K,{children:"Confirm the prompt. Your account is signed out and the deletion is queued immediately."})]}),e.jsx(ni,{children:"Don’t see “Delete account” in your app? You may be on an older version — update from the App Store or Google Play, or use the web form below. Both routes complete the same deletion."})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"If you can’t access the app"}),e.jsx("p",{children:"Lost device, locked out, or no longer have the SIM that received OTPs? Fill in the form below and we’ll verify your identity by email before processing the deletion."}),e.jsx(ai,{children:e.jsx(ri,{source:"senditgo-account-deletion",extra:{request:"delete"},submitLabel:"Request deletion",successMessage:"Thanks — we've logged your deletion request. Watch your inbox for a verification email within 2 business days.",messagePlaceholder:"Anything that helps us verify you — phone number used in the app, company, approximate sign-up date."})})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"What gets deleted vs. retained"}),e.jsx("p",{children:"Plain-language summary so you know what to expect. The full retention rules live in the privacy policy."}),e.jsxs(si,{children:[e.jsxs(Pe,{$kind:"deleted",children:[e.jsx("h3",{children:"Deleted"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Account profile (name, phone, email, photo)"}),e.jsx("li",{children:"Sign-in history and device sessions"}),e.jsx("li",{children:"Personal preferences and in-app settings"}),e.jsx("li",{children:"Driver ratings and shift notes attached to your account"})]})]}),e.jsxs(Pe,{$kind:"retained",children:[e.jsx("h3",{children:"Retained (with reason)"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Proof-of-delivery records — kept by your operator for their business and tax records, not by us."}),e.jsx("li",{children:"Anonymised route & timing aggregates — no longer linked to you personally."}),e.jsx("li",{children:"Records we’re legally required to keep (e.g. financial transactions) — retained for the statutory period only."})]})]})]})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"Timeline & confirmation"}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Immediate:"})," your account is signed out and queued for removal. New sign-ins are blocked."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Within 30 days:"})," personal data is purged from production systems. You receive an email confirmation."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Within 90 days:"})," rolling encrypted backups expire and your data is gone from those too."]})]})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"Need help?"}),e.jsxs("p",{children:["Email ",e.jsx("a",{href:`mailto:${o.supportEmail}`,children:o.supportEmail})," ","— include the phone number you signed in with so we can locate the account. We answer every deletion request individually."]})]})]}),oi=n.div.attrs({role:"region",tabIndex:0})`
  overflow-x: auto;

  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: -2px;
  }
`,li=n.table`
  width: 100%;
  border-collapse: collapse;
  margin: 8px 0 16px;
  font-family: ${u};
  font-size: 14.5px;
  line-height: 1.6;

  th, td {
    text-align: left;
    padding: 14px 16px;
    border-bottom: 1px solid var(--v29-line-soft);
    vertical-align: top;
    color: var(--v29-muted);
  }
  th {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--v29-muted);
  }
  tbody tr:last-child td {
    border-bottom: none;
  }
  strong {
    color: var(--v29-text);
    font-weight: 600;
  }
`;function $e({labelledBy:r,children:h}){const x=s=>{const a=s.currentTarget;s.target!==a||a.scrollWidth<=a.clientWidth||s.altKey||s.ctrlKey||s.metaKey||s.shiftKey||(s.key==="ArrowLeft"||s.key==="ArrowRight")&&(s.preventDefault(),a.scrollLeft+=s.key==="ArrowRight"?40:-40)};return e.jsx(oi,{"aria-labelledby":r,onKeyDown:x,children:e.jsx(li,{children:h})})}const f=n.span`
  display: inline-flex;
  font-family: ${u};
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 4px 10px;
  border-radius: 999px;
  /* Pills must stay on a single line — wrapping ("Active shift /
     only") reads as unintentional and looks unprofessional next to
     the firm one-word badges around it. */
  white-space: nowrap;
  background: ${r=>r.$tone==="yes"?"var(--v29-primary-fill)":r.$tone==="no"?"rgba(234, 129, 24, 0.12)":"var(--v29-line-soft)"};
  color: ${r=>r.$tone==="yes"?"#FFFFFF":r.$tone==="no"?"var(--v29-warning)":"var(--v29-text)"};
`,di=n.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin: 12px 0 32px;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`,ne=n.div`
  background: var(--v29-card);
  border-radius: 16px;
  padding: 20px 22px;
  font-family: ${u};
  box-shadow: 0 4px 24px -8px rgba(0, 0, 0, 0.15);
  border: 1px solid var(--v29-line-soft);

  strong {
    display: block;
    color: var(--v29-text);
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 6px;
    letter-spacing: 0.01em;
  }
  span {
    font-size: 13.5px;
    color: var(--v29-muted);
    line-height: 1.6;
  }
`,bi=()=>e.jsxs(T,{children:[e.jsx(E,{children:"Data Safety Disclosure"}),e.jsx(W,{children:"What we collect, why, and who receives it."}),e.jsxs(R,{children:["This Disclosure sets out the categories of personal data that"," ",o.legalName," (“Senditgo”, “we” or “us”) collects through the SenditGo driver application, the purposes for which it is processed, and the third parties with whom it is shared. It is published in conjunction with, and maintained to mirror, the data declarations made in our Apple App Store and Google Play listings, in accordance with the Australian Privacy Act 1988 (Cth), the Australian Privacy Principles, and applicable store policies."]}),e.jsxs(di,{children:[e.jsxs(ne,{children:[e.jsx("strong",{children:"No third-party advertising"}),e.jsx("span",{children:"Senditgo does not serve third-party advertising within the application and does not construct advertising or behavioural profiles from user data."})]}),e.jsxs(ne,{children:[e.jsx("strong",{children:"No sale of personal data"}),e.jsx("span",{children:"Senditgo does not sell, rent, or otherwise transfer personal data to data brokers, marketing intermediaries, or unaffiliated third parties."})]}),e.jsxs(ne,{children:[e.jsx("strong",{children:"Encryption in transit and at rest"}),e.jsx("span",{children:"Communications between the application and our servers are protected by TLS 1.2 or higher. Production data is encrypted at rest under managed keys."})]})]}),e.jsxs(t,{children:[e.jsx("h2",{id:"data-collected",children:"Data we collect"}),e.jsxs($e,{labelledBy:"data-collected",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Type"}),e.jsx("th",{children:"Purpose"}),e.jsx("th",{children:"Required?"}),e.jsx("th",{children:"Linked to you"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("strong",{children:"Mobile number"})}),e.jsx("td",{children:"Account creation, OTP sign-in"}),e.jsx("td",{children:e.jsx(f,{$tone:"yes",children:"Required"})}),e.jsx("td",{children:e.jsx(f,{$tone:"yes",children:"Yes"})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("strong",{children:"Name & email"})}),e.jsx("td",{children:"Identifying you to your operator, contact"}),e.jsx("td",{children:e.jsx(f,{$tone:"yes",children:"Required"})}),e.jsx("td",{children:e.jsx(f,{$tone:"yes",children:"Yes"})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("strong",{children:"Precise location"})}),e.jsx("td",{children:"Live driver tracking, ETA, geofence events"}),e.jsx("td",{children:e.jsx(f,{$tone:"opt",children:"Active shift only"})}),e.jsx("td",{children:e.jsx(f,{$tone:"yes",children:"Yes"})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("strong",{children:"Photos & signatures"})}),e.jsx("td",{children:"Proof of delivery captured at the door"}),e.jsx("td",{children:e.jsx(f,{$tone:"opt",children:"Per delivery"})}),e.jsx("td",{children:e.jsx(f,{$tone:"yes",children:"Yes"})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("strong",{children:"In-app messages"})}),e.jsx("td",{children:"Driver ↔ dispatcher coordination"}),e.jsx("td",{children:e.jsx(f,{$tone:"opt",children:"Optional"})}),e.jsx("td",{children:e.jsx(f,{$tone:"yes",children:"Yes"})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("strong",{children:"Device & app info"})}),e.jsx("td",{children:"Crash reports, performance diagnostics"}),e.jsx("td",{children:e.jsx(f,{$tone:"yes",children:"Required"})}),e.jsx("td",{children:e.jsx(f,{$tone:"opt",children:"Pseudonymous"})})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("strong",{children:"Push notification token"})}),e.jsx("td",{children:"Job assignments, dispatcher messages"}),e.jsx("td",{children:e.jsx(f,{$tone:"opt",children:"Optional"})}),e.jsx("td",{children:e.jsx(f,{$tone:"yes",children:"Yes"})})]})]})]})]}),e.jsxs(t,{children:[e.jsx("h2",{id:"data-recipients",children:"Who we share data with"}),e.jsxs($e,{labelledBy:"data-recipients",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Recipient"}),e.jsx("th",{children:"What they receive"}),e.jsx("th",{children:"Why"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("strong",{children:"Your operator"})}),e.jsx("td",{children:"Shift activity, route, proof-of-delivery records"}),e.jsx("td",{children:"Running their dispatch operation; their legitimate business records"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("strong",{children:"Cloud hosting (AWS)"})}),e.jsx("td",{children:"All production data, encrypted"}),e.jsx("td",{children:"Infrastructure provider, bound by data-processing agreement"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("strong",{children:"Map tiles (Mapbox)"})}),e.jsx("td",{children:"Anonymised location to fetch map tiles"}),e.jsx("td",{children:"Render maps inside the app"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("strong",{children:"Push delivery (Apple/Google)"})}),e.jsx("td",{children:"Push token + payload metadata"}),e.jsx("td",{children:"Deliver notifications to your device"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("strong",{children:"Crash reporting"})}),e.jsx("td",{children:"Crash stack trace, device model, OS version"}),e.jsx("td",{children:"Diagnose and fix bugs"})]}),e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("strong",{children:"Authorities"})}),e.jsx("td",{children:"Only what a valid legal order under Australian law requires"}),e.jsx("td",{children:"Legal compliance"})]})]})]})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"User controls"}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Location."})," Precise location is collected only while a shift is active. Users may revoke the operating system location permission at any time, in which case the application reverts to a reduced-precision mode."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Push notifications."})," Notifications are optional and may be disabled in system settings without affecting other functionality."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Account and data deletion."})," Deletion is available both in-application and via the web. See the dedicated"," ",e.jsx("a",{href:v("/account-deletion"),children:"account deletion"})," page for the relevant procedure."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Access, correction, and complaint."})," Users may exercise their statutory rights under the Australian Privacy Act 1988 (Cth) — including the right to lodge a complaint with the Office of the Australian Information Commissioner (OAIC) — as described in the ",e.jsx("a",{href:v("/privacy"),children:"privacy policy"}),"."]})]})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"Publication and reconciliation"}),e.jsxs("p",{children:["This page constitutes the authoritative record of Senditgo’s data declarations. Identical content is published in the"," ",e.jsx("strong",{children:"Data Safety"})," section of our Google Play listing and in the ",e.jsx("strong",{children:"Privacy Nutrition Labels"})," on our Apple App Store listing. Where a discrepancy is identified between this page and the store declarations, the matter may be reported to"," ",e.jsx("a",{href:`mailto:${o.supportEmail}`,children:o.supportEmail})," ","and Senditgo will reconcile the records within fourteen (14) days."]})]}),e.jsxs(t,{children:[e.jsx("h2",{children:"Further information"}),e.jsxs("p",{children:["For a fuller description of how personal data is collected, the legal bases on which it is processed, retention periods, international transfers, and the rights available to users, please refer to the",e.jsx("a",{href:v("/privacy"),children:" Senditgo Privacy Policy"}),". General enquiries may be directed to"," ",e.jsx("a",{href:`mailto:${o.supportEmail}`,children:o.supportEmail}),"."]})]})]});function wi(){return e.jsx(T,{mainClassName:"error-page",children:e.jsxs("div",{children:[e.jsxs("h1",{children:["We couldn’t find ",e.jsxs("span",{children:["this page",e.jsx("em",{children:"."})]})]}),e.jsxs("section",{children:[e.jsx("a",{href:v("/"),children:"Go Home"}),e.jsx("a",{href:v("/contact"),children:"Contact us"})]})]})})}export{vi as AccountDeletion,yi as Company,gi as Contact,bi as DataSafety,wi as NotFoundPage,fi as Privacy,ji as WebsitePrivacy};

import{j as e,g as a,L as u}from"./index-Dmnv7AIE.js";import{C as p,E as g,P as v,L as m,S as o}from"./ComplianceLayout-DRyK-Jb1.js";import{U as d,D as x}from"./CookieConsent-CkvM4Rvo.js";import"./SiteFooter-Cft7wfwi.js";import"./forceLogout-C3vznVOt.js";const t="[PLACEHOLDER — Yi]",s={eyebrow:"About",title:`${t} — the one line that says what SenditGo is for`,belief:`${t} — one sentence on what we believe about delivery work and why this company exists.`,blocks:[{heading:"Where we started",body:`${t} — the origin: what was broken for fleet operators, and what made it worth building software for.`},{heading:"How we work",body:`${t} — how the team builds and supports the product, and what a customer can expect from us day to day.`},{heading:"Where we are going",body:`${t} — the direction over the next few years, in plain terms and without dates we cannot keep.`}],valuesHeading:"What we hold to",values:[{heading:`${t} — value one`,body:`${t} — one or two lines on what it means in practice.`},{heading:`${t} — value two`,body:`${t} — one or two lines on what it means in practice.`},{heading:`${t} — value three`,body:`${t} — one or two lines on what it means in practice.`},{heading:`${t} — value four`,body:`${t} — one or two lines on what it means in practice.`}],closing:{heading:"Work with us",body:`${t} — the closing invitation, and where to go next.`}},f=a.p`
  margin: 0 0 24px;
  padding: 12px 16px;
  border-left: 3px solid ${"var(--v29-primary)"};
  background: color-mix(in srgb, var(--v29-primary) 8%, transparent);
  font-family: ${d};
  font-size: 13.5px;
  color: var(--v29-text);
`,w=a.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 8px;
  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`,b=a.div`
  padding: 20px;
  border-radius: var(--v29-radius-container, 16px);
  background: var(--v29-card);
  box-shadow: var(--v29-card-shadow);
  h3 {
    margin: 0 0 8px;
    font-family: ${d};
    font-size: 15px;
    font-weight: 700;
    color: var(--v29-text);
  }
  p {
    margin: 0;
    font-family: ${d};
    font-size: 14px;
    line-height: 1.6;
    color: var(--v29-muted);
  }
`,E=()=>e.jsxs(p,{children:[e.jsx(g,{children:s.eyebrow}),e.jsx(v,{children:s.title}),e.jsxs(f,{children:["This page is a structure waiting for its words. Every line marked"," ",e.jsx("strong",{children:t})," is a slot, not copy."]}),e.jsx(m,{children:s.belief}),s.blocks.map(n=>e.jsxs(o,{children:[e.jsx("h2",{children:n.heading}),e.jsx("p",{children:n.body})]},n.heading)),e.jsxs(o,{children:[e.jsx("h2",{children:s.valuesHeading}),e.jsx(w,{children:s.values.map((n,y)=>e.jsxs(b,{children:[e.jsx("h3",{children:n.heading}),e.jsx("p",{children:n.body})]},y))})]}),e.jsxs(o,{children:[e.jsx("h2",{children:s.closing.heading}),e.jsx("p",{children:s.closing.body})]})]}),r="[PLACEHOLDER — Yi]",i={eyebrow:"About",title:"Moving delivery forward.",opening:"We believe running a delivery operation should feel clear, connected and manageable — even when everything around it is moving.",beliefSlot:`${r}: final one-line company belief / purpose statement.`,whoWeAre:"SenditGo builds technology for the people who plan, manage and carry out delivery every day. We bring the moving parts of an operation together so teams can spend less time working around disconnected systems and more time getting things where they need to go.",reality:{heading:"Built for the reality of delivery",body:["Delivery doesn't happen in a perfect environment. Plans change. Orders change. Drivers move. Customers are waiting. Managers need to make decisions with the information they have right now.","SenditGo exists to make that work simpler.","Our aim is to give operators and drivers a shared view of what is happening — from orders and shifts to routes, delivery progress and proof of delivery — and make the next action easier to understand."],slot:`${r}: what problem do we ultimately want SenditGo to solve for the industry? 1–2 sentences.`},heading:{heading:"Where we're heading",body:"We see a future where delivery operations don't have to be held together by spreadsheets, manual handovers and information scattered between different systems.",slot:`${r}: long-term ambition for SenditGo.`,pull:"We want reliable, intelligent delivery technology to feel like part of the operation itself — quietly helping people make better decisions, respond faster and keep goods moving."},origin:{heading:"It started with a real operational problem",body:["SenditGo began by looking closely at the everyday problems inside transportation and logistics: information living in different places, repeated manual work, limited visibility and software that doesn't always reflect what happens in the field.","Instead of treating those as separate problems, we started building a connected system around the operation as a whole.","Today, that means bringing fleet management, delivery operations and the driver experience together across web and mobile."],slot:`${r}: 2–3 factual sentences about the real origin of SenditGo. No legal-company history required.`},howWeBuild:{heading:"How we choose to build",intro:"These are not HR slogans. Each one should tell a customer something about the kind of company they are dealing with.",values:[{heading:"Solve the real problem",body:"We start with what people are actually trying to get done. Technology matters when it improves the work, not simply because it is new."},{heading:"Make complexity feel simple",body:"Logistics is complex enough. We do the difficult work behind the scenes so the experience in front of the user can stay clear."},{heading:"Build for the people doing the work",body:"Drivers, operators and managers experience the same operation differently. We listen to the people using the product and design around the realities of their day."},{heading:"Own the outcome",body:"Shipping a feature isn't the finish line. We care about whether what we build works in practice and makes the operation better."},{heading:"Improve together",body:"Good products come from different perspectives. We share what we know, challenge ideas constructively and keep learning from customers and one another."}],extraSlot:{heading:`${r}: optional SenditGo-specific value`,body:`${r}: adapted from responsibility / resourcefulness / partnership / global perspective — in SenditGo words, not a parent-company paste.`}},standard:{heading:"The standard we're working toward",slot:`${r}: a short statement describing what success looks like for SenditGo.`,example:"Delivery technology that people can trust without having to think about it.",body:"When the system is doing its job, teams have the information they need, drivers know what comes next, managers can respond to change, and the technology stays out of the way."},stillBuilding:{heading:"And we're still building",body:"What we have today is one part of a much longer journey.",slot:`${r}: what SenditGo wants to become over the next several years, without dates, market-size claims or unreleased product promises.`,close:"We'll continue listening to the people running real operations, improving what already exists and exploring where better technology can remove the next source of friction."},invite:{heading:"Come build what moves next",body:"The best delivery systems aren't built from assumptions. They're shaped by the people running operations, solving problems and moving things every day.",slot:`${r}: final CTA depending on what this page should drive.`}},j=a.h1`
  font-family: ${x};
  font-style: italic;
  font-weight: 700;
  font-size: clamp(1.9rem, 1.3rem + 2.6vw, 3rem);
  letter-spacing: 0.01em;
  line-height: 1.08;
  margin: 0 0 16px;
  color: var(--v29-text);
`,k=a.p`
  margin: 0 0 28px;
  padding: 12px 16px;
  border-left: 3px solid var(--v29-primary);
  background: color-mix(in srgb, var(--v29-primary) 8%, transparent);
  font-family: ${d};
  font-size: 13.5px;
  color: var(--v29-text);
`,l=a.p`
  margin: 16px 0 0;
  padding: 12px 16px;
  border-left: 3px solid color-mix(in srgb, var(--v29-muted) 50%, transparent);
  background: color-mix(in srgb, var(--v29-muted) 8%, transparent);
  font-family: ${d};
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--v29-muted);
`,h=a.blockquote`
  margin: 20px 0 0;
  padding: 4px 0 4px 20px;
  border-left: 3px solid var(--v29-primary);
  font-family: ${x};
  font-size: 20px;
  font-weight: 900;
  line-height: 1.35;
  color: var(--v29-text);
`,$=a.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 16px;
  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`,c=a.div`
  padding: 20px;
  border-radius: var(--v29-radius-container, 16px);
  background: var(--v29-card);
  box-shadow: var(--v29-card-shadow);
  h3 {
    margin: 0 0 8px;
    font-family: ${d};
    font-size: 15px;
    font-weight: 700;
    color: var(--v29-text);
  }
  p {
    margin: 0;
    font-family: ${d};
    font-size: 14px;
    line-height: 1.6;
    color: var(--v29-muted);
  }
`,W=a.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
`,S=a(u)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 20px;
  border-radius: 999px;
  background: var(--v29-primary);
  color: var(--v29-on-primary);
  font-family: ${d};
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  &:hover {
    background: var(--v29-primary-hover);
  }
`,D=()=>e.jsxs(p,{children:[e.jsxs(k,{children:["Demo only — ",e.jsx("code",{children:"/about-v1"}),". Live ",e.jsx("code",{children:"/about"})," is unchanged and still dark."]}),e.jsx(g,{children:i.eyebrow}),e.jsx(j,{children:i.title}),e.jsx(m,{children:i.opening}),e.jsx(l,{children:i.beliefSlot}),e.jsx(o,{children:e.jsx("p",{children:i.whoWeAre})}),e.jsxs(o,{children:[e.jsx("h2",{children:i.reality.heading}),i.reality.body.map(n=>e.jsx("p",{children:n},n)),e.jsx(l,{children:i.reality.slot})]}),e.jsxs(o,{children:[e.jsx("h2",{children:i.heading.heading}),e.jsx("p",{children:i.heading.body}),e.jsx(l,{children:i.heading.slot}),e.jsx(h,{children:i.heading.pull})]}),e.jsxs(o,{children:[e.jsx("h2",{children:i.origin.heading}),i.origin.body.map(n=>e.jsx("p",{children:n},n)),e.jsx(l,{children:i.origin.slot})]}),e.jsxs(o,{children:[e.jsx("h2",{children:i.howWeBuild.heading}),e.jsx("p",{children:i.howWeBuild.intro}),e.jsxs($,{children:[i.howWeBuild.values.map(n=>e.jsxs(c,{children:[e.jsx("h3",{children:n.heading}),e.jsx("p",{children:n.body})]},n.heading)),e.jsxs(c,{children:[e.jsx("h3",{children:i.howWeBuild.extraSlot.heading}),e.jsx("p",{children:i.howWeBuild.extraSlot.body})]})]})]}),e.jsxs(o,{children:[e.jsx("h2",{children:i.standard.heading}),e.jsx(l,{children:i.standard.slot}),e.jsx(h,{children:i.standard.example}),e.jsx("p",{style:{marginTop:16},children:i.standard.body})]}),e.jsxs(o,{children:[e.jsx("h2",{children:i.stillBuilding.heading}),e.jsx("p",{children:i.stillBuilding.body}),e.jsx(l,{children:i.stillBuilding.slot}),e.jsx("p",{children:i.stillBuilding.close})]}),e.jsxs(o,{children:[e.jsx("h2",{children:i.invite.heading}),e.jsx("p",{children:i.invite.body}),e.jsx(l,{children:i.invite.slot}),e.jsx(W,{children:e.jsx(S,{to:"/contact",children:"Talk to us"})})]})]});export{E as About,D as AboutV1};

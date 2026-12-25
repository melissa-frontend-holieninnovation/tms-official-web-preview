import{r as c,j as t,L as l,w as d,g as o}from"./index-DRVV8W6m.js";import{b as p,U as a}from"./CookieConsent-B-W27mEe.js";import{A as v}from"./index-Bgc58Ovu.js";import{g as x}from"./motion-BzEHV-Dj.js";import"./forceLogout-B2qXnbxs.js";const f=o(x.div)`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 100;
  background: var(--v29-card);
  border-top: 1px solid var(--v29-line-soft);
  box-shadow: var(--v29-popover-shadow);
  font-family: ${a};
  color: var(--v29-text);
  padding: 12px clamp(16px, 3vw, 32px) max(12px, env(safe-area-inset-bottom, 0px));
  display: flex;
  justify-content: center;
`,m=o.div`
  width: 100%;
  max-width: 1180px;
  display: flex;
  align-items: ${e=>e.$stack?"stretch":"center"};
  justify-content: space-between;
  flex-direction: ${e=>e.$stack?"column":"row"};
  gap: ${e=>e.$stack?"12px":"20px"};
  text-align: ${e=>e.$stack?"center":"left"};
`,h=o.p`
  margin: 0;
  font-size: 13px;
  line-height: 1.45;
  color: var(--v29-muted);
  /* Banner copy follows the GOV.UK pattern: a short heading line, one sentence, equal buttons.
     Provider details live in the Privacy Policy. */
  .lede {
    display: block;
    font-weight: 600;
    color: var(--v29-text);
  }
  a {
    white-space: nowrap;
    color: var(--v29-primary);
    text-decoration: none;
    &:hover {
      text-decoration: underline;
    }
    &:focus-visible {
      outline: 2px solid var(--v29-primary);
      outline-offset: 2px;
    }
  }
`,u=o.div`
  display: flex;
  align-items: center;
  justify-content: ${e=>e.$stack?"center":"flex-end"};
  gap: 8px;
  flex-shrink: 0;
`,i=o.button`
  appearance: none;
  border: none;
  cursor: pointer;
  min-height: 44px;
  padding: 8px 18px;
  border-radius: var(--v29-radius-button);
  font-family: ${a};
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.02em;
  transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;

  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
  }

  ${e=>e.$variant==="accept"?`
    background: var(--v29-primary-fill);
    color: var(--v29-on-primary);
    &:hover { background: var(--v29-primary-hover); }
  `:`
    background: transparent;
    color: var(--v29-muted);
    border: 1px solid var(--v29-line-soft);
    &:hover { color: var(--v29-text); border-color: var(--v29-muted); }
  `}
`,y=c.forwardRef(({visible:e,stack:n,onDecide:r},s)=>t.jsx(v,{children:e&&t.jsx(f,{ref:s,role:"region","aria-label":"Cookie consent",initial:{y:"100%"},animate:{y:0},exit:{y:"100%"},transition:{duration:.35,ease:p},children:t.jsxs(m,{$stack:n,children:[t.jsxs(h,{children:[t.jsx("span",{className:"lede",children:"Cookies on SenditGo"})," We’d like to use analytics cookies to understand how people use this site and improve it. ",t.jsx(l,{to:d,children:"Privacy Policy"})]}),t.jsxs(u,{$stack:n,children:[t.jsx(i,{$variant:"decline",type:"button",onClick:()=>r("declined"),children:"Decline"}),t.jsx(i,{$variant:"accept",type:"button",onClick:()=>r("accepted"),children:"Accept"})]})]})},"consent")}));y.displayName="CookieConsentBar";export{y as default};

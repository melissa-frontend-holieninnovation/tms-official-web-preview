import{j as e,w as r,g as t}from"./index-DBRzkKVn.js";import{U as a,B as n}from"./CookieConsent-Do0vT4ZZ.js";function i(o){return"/tms-official-web-preview/front-page/".replace(/\/$/,"")+o}const s=t.footer`
  background: var(--v29-page);
  border-top: 1px solid var(--v29-line-soft);
  padding: 16px 0;
  font-family: ${a};
`,l=t.div`
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 16px 32px;
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 clamp(20px, 4vw, 48px);
  @media (max-width: 720px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,p=t.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  font-size: 13px;
  color: var(--v29-muted);
  p {
    margin: 0;
    max-width: 42ch;
    line-height: 1.6;
  }
`,d=t.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px 24px;
  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    font-size: 13px;
    font-weight: 600;
    color: var(--v29-muted);
    text-decoration: none;
    transition: color 0.2s ease;
    &:hover {
      color: var(--v29-eyebrow-text);
    }
    &:focus-visible {
      outline: 2px solid ${n};
      outline-offset: 3px;
    }
  }
  @media (max-width: 720px) {
    justify-content: flex-start;
  }
`,f=()=>e.jsx(s,{children:e.jsxs(l,{children:[e.jsxs(p,{children:[e.jsx("p",{children:"© 2026 SenditGo. All rights reserved."}),e.jsx("p",{children:"SenditGo is a registered business name of 2019 Group Pty Ltd in Australia."})]}),e.jsxs(d,{"aria-label":"Footer",children:[e.jsx("a",{href:i("/company"),children:"About SenditGo"}),e.jsx("a",{href:i(r),children:"Privacy Policy"}),e.jsx("a",{href:i("/contact"),children:"Contact Us"})]})]})});export{f as S,i as p};

import{a as Q}from"./index-DZgmwYj1.js";import{z as t}from"./index-jPvTCT1d.js";import{s as c}from"./request-CGCMQGb-.js";import{i as M,l as V,x as W,j as d,g as m,y as G,z as K,u as H}from"./index-HA6O5Esu.js";import{u as J,U as O,S as Y,P as X,c as tt,d as et}from"./CookieConsent-Cv-mHfZz.js";const h={VERIFY_TOKEN:"/api/company/verifyToken",SALES_ORDER_LIST:"/api/company/salesOrderList",SALES_ORDER:"/api/company/salesOrder/:salesOrderId",IMPORTS:"/api/company/imports",IMPORTS_TEMPLATE:"/api/company/imports/template",IMPORT_JOB:"/api/company/imports/:jobId",IMPORT_JOB_ROWS:"/api/company/imports/:jobId/rows",RBAC_ROLES:"/api/company/rbac/roles",RBAC_ROLE:"/api/company/rbac/roles/:roleId",ASSISTANT:"/api/company/assistant"};function E(e,s){return Object.entries(s).reduce((r,[a,n])=>r.replace(`:${a}`,encodeURIComponent(n)),e)}function st(e,s){let r={...e};for(let a of s)delete r[a];return r}var rt=/:([a-zA-Z_][a-zA-Z0-9_]*)/g;function at(e){let s=e.url,r=e.params;return r&&(s=s.replace(rt,(a,n)=>n in r?`${r[n]}`:a)),s}function k(e,s,r){return e.find(a=>a.method===s&&a.path===r)}function nt(e){let s=new FormData;for(let r in e)s.append(r,e[r]);return{data:s}}var v=class extends Error{constructor(e,s,r,a){super(e),this.config=s,this.data=r,this.cause=a}},it={name:"form-data",request:async(e,s)=>{if(typeof s.data!="object"||Array.isArray(s.data))throw new v("Zodios: multipart/form-data body must be an object",s);let r=nt(s.data);return{...s,data:r.data,headers:{...s.headers,...r.headers}}}};function ot(){return it}var pt={name:"form-url",request:async(e,s)=>{if(typeof s.data!="object"||Array.isArray(s.data))throw new v("Zodios: application/x-www-form-urlencoded body must be an object",s);return{...s,data:new URLSearchParams(s.data).toString(),headers:{...s.headers,"Content-Type":"application/x-www-form-urlencoded"}}}};function lt(){return pt}function L(e,s){return{request:async(r,a)=>({...a,headers:{...a.headers,[e]:s}})}}function q(e){return[!0,"response","all"].includes(e)}function $(e){return[!0,"request","all"].includes(e)}function dt({validate:e,transform:s,sendDefaults:r}){return{name:"zod-validation",request:$(e)?async(a,n)=>{let i=k(a,n.method,n.url);if(!i)throw new Error(`No endpoint found for ${n.method} ${n.url}`);let{parameters:o}=i;if(!o)return n;let u={...n,queries:{...n.queries},headers:{...n.headers},params:{...n.params}},x={Query:p=>{var l;return(l=u.queries)==null?void 0:l[p]},Body:p=>u.data,Header:p=>{var l;return(l=u.headers)==null?void 0:l[p]},Path:p=>{var l;return(l=u.params)==null?void 0:l[p]}},b={Query:(p,l)=>u.queries[p]=l,Body:(p,l)=>u.data=l,Header:(p,l)=>u.headers[p]=l,Path:(p,l)=>u.params[p]=l},f=$(s);for(let p of o){let{name:l,schema:z,type:j}=p,R=x[j](l);if(r||R!==void 0){let S=await z.safeParseAsync(R);if(!S.success)throw new v(`Zodios: Invalid ${j} parameter '${l}'`,n,R,S.error);f&&b[j](l,S.data)}}return u}:void 0,response:q(e)?async(a,n,i)=>{var o,u,x,b;let f=k(a,n.method,n.url);if(!f)throw new Error(`No endpoint found for ${n.method} ${n.url}`);if((u=(o=i.headers)==null?void 0:o["content-type"])!=null&&u.includes("application/json")||(b=(x=i.headers)==null?void 0:x["content-type"])!=null&&b.includes("application/vnd.api+json")){let p=await f.response.safeParseAsync(i.data);if(!p.success)throw new v(`Zodios: Invalid response from endpoint '${f.method} ${f.path}'
status: ${i.status} ${i.statusText}
cause:
${p.error.message}
received:
${JSON.stringify(i.data,null,2)}`,n,i.data,p.error);q(s)&&(i.data=p.data)}return i}:void 0}}var T=class{constructor(e,s){this.plugins=[],this.key=`${e}-${s}`}indexOf(e){return this.plugins.findIndex(s=>(s==null?void 0:s.name)===e)}use(e){if(e.name){let s=this.indexOf(e.name);if(s!==-1)return this.plugins[s]=e,{key:this.key,value:s}}return this.plugins.push(e),{key:this.key,value:this.plugins.length-1}}eject(e){if(typeof e=="string"){let s=this.indexOf(e);if(s===-1)throw new Error(`Plugin with name '${e}' not found`);this.plugins[s]=void 0}else{if(e.key!==this.key)throw new Error(`Plugin with key '${e.key}' is not registered for endpoint '${this.key}'`);this.plugins[e.value]=void 0}}async interceptRequest(e,s){let r=s;for(let a of this.plugins)a!=null&&a.request&&(r=await a.request(e,r));return r}async interceptResponse(e,s,r){let a=r;for(let n=this.plugins.length-1;n>=0;n--){let i=this.plugins[n];i&&(a=a.then(i!=null&&i.response?o=>i.response(e,s,o):void 0,i!=null&&i.error?o=>i.error(e,s,o):void 0))}return a}count(){return this.plugins.reduce((e,s)=>s?e+1:e,0)}};function C(e){let s=new Set;for(let a of e){let n=`${a.method} ${a.path}`;if(s.has(n))throw new Error(`Zodios: Duplicate path '${n}'`);s.add(n)}let r=new Set;for(let a of e)if(a.alias){if(r.has(a.alias))throw new Error(`Zodios: Duplicate alias '${a.alias}'`);r.add(a.alias)}for(let a of e)if(a.parameters&&a.parameters.filter(n=>n.type==="Body").length>1)throw new Error(`Zodios: Multiple body parameters in endpoint '${a.path}'`)}function ut(e){return C(e),e}var ct=class{constructor(e,s,r){this.endpointPlugins=new Map;let a;if(!e)throw Array.isArray(s)?new Error("Zodios: missing base url"):new Error("Zodios: missing api description");let n;if(typeof e=="string"&&Array.isArray(s))n=e,this.api=s,a=r||{};else if(Array.isArray(e)&&!Array.isArray(s))this.api=e,a=s||{};else throw new Error("Zodios: api must be an array");C(this.api),this.options={validate:!0,transform:!0,sendDefaults:!1,...a},this.options.axiosInstance?this.axiosInstance=this.options.axiosInstance:this.axiosInstance=Q.create({...this.options.axiosConfig}),n&&(this.axiosInstance.defaults.baseURL=n),this.injectAliasEndpoints(),this.initPlugins(),[!0,"all","request","response"].includes(this.options.validate)&&this.use(dt(this.options))}initPlugins(){this.endpointPlugins.set("any-any",new T("any","any")),this.api.forEach(e=>{let s=new T(e.method,e.path);switch(e.requestFormat){case"binary":s.use(L("Content-Type","application/octet-stream"));break;case"form-data":s.use(ot());break;case"form-url":s.use(lt());break;case"text":s.use(L("Content-Type","text/plain"));break}this.endpointPlugins.set(`${e.method}-${e.path}`,s)})}getAnyEndpointPlugins(){return this.endpointPlugins.get("any-any")}findAliasEndpointPlugins(e){let s=this.api.find(r=>r.alias===e);if(s)return this.endpointPlugins.get(`${s.method}-${s.path}`)}findEnpointPlugins(e,s){return this.endpointPlugins.get(`${e}-${s}`)}get baseURL(){return this.axiosInstance.defaults.baseURL}get axios(){return this.axiosInstance}use(...e){if(typeof e[0]=="object")return this.getAnyEndpointPlugins().use(e[0]);if(typeof e[0]=="string"&&typeof e[1]=="object"){let s=this.findAliasEndpointPlugins(e[0]);if(!s)throw new Error(`Zodios: no alias '${e[0]}' found to register plugin`);return s.use(e[1])}else if(typeof e[0]=="string"&&typeof e[1]=="string"&&typeof e[2]=="object"){let s=this.findEnpointPlugins(e[0],e[1]);if(!s)throw new Error(`Zodios: no endpoint '${e[0]} ${e[1]}' found to register plugin`);return s.use(e[2])}throw new Error("Zodios: invalid plugin registration")}eject(e){var s;if(typeof e=="string"){this.getAnyEndpointPlugins().eject(e);return}(s=this.endpointPlugins.get(e.key))==null||s.eject(e)}injectAliasEndpoints(){this.api.forEach(e=>{e.alias&&(["post","put","patch","delete"].includes(e.method)?this[e.alias]=(s,r)=>this.request({...r,method:e.method,url:e.path,data:s}):this[e.alias]=s=>this.request({...s,method:e.method,url:e.path}))})}async request(e){let s=e,r=this.getAnyEndpointPlugins(),a=this.findEnpointPlugins(s.method,s.url);s=await r.interceptRequest(this.api,s),a&&(s=await a.interceptRequest(this.api,s));let n=this.axiosInstance.request({...st(s,["params","queries"]),url:at(s),params:s.queries});return a&&(n=a.interceptResponse(this.api,s,n)),n=r.interceptResponse(this.api,s,n),(await n).data}async get(e,...[s]){return this.request({...s,method:"get",url:e})}async post(e,s,...[r]){return this.request({...r,method:"post",url:e,data:s})}async put(e,s,...[r]){return this.request({...r,method:"put",url:e,data:s})}async patch(e,s,...[r]){return this.request({...r,method:"patch",url:e,data:s})}async delete(e,s,...[r]){return this.request({...r,method:"delete",url:e,data:s})}},mt=ct;const N=t.object({name:t.string().optional(),score:t.number().nullish(),roles:t.array(t.number().int()).optional(),roleId:t.number().int().optional(),statusId:t.number().int().optional(),comment:t.string().optional(),token:t.string(),refresh:t.string(),permissionId:t.number().int().optional(),permission:t.array(t.string())}).passthrough(),ht=t.object({salesOrderId:t.string(),salesOrderStatusId:t.number().int(),pickup:t.string().optional(),delivery:t.string().optional(),createdTime:t.string().optional(),price:t.number().optional(),packages:t.number().int().optional(),pickedup:t.number().int().optional(),timeZone:t.string().optional(),drivers:t.array(t.object({driverId:t.string(),driver:t.string(),chatroomId:t.string()}).partial().passthrough()).nullish(),createdByUid:t.string().optional(),consigneePhone:t.string().optional()}).passthrough(),F=t.object({total:t.number().int(),page:t.number().int().optional(),salesOrders:t.array(ht)}).passthrough(),A=t.object({name:t.string(),firstName:t.string(),middleName:t.string(),lastName:t.string(),mobile:t.string(),address:t.string(),postcode:t.string(),cityId:t.number().int()}).partial().passthrough(),B=t.object({sid:t.string(),weight:t.number().optional(),height:t.number().optional(),width:t.number().optional(),length:t.number().optional(),pricing:t.number().optional(),salesOrderStatusId:t.number().int().optional()}).passthrough(),gt=t.object({salesOrderId:t.string(),salesOrderStatusId:t.number().int().optional(),sender:A.optional(),recipient:A.optional(),createDate:t.string().optional(),pickupDate:t.string().optional(),deliveryDate:t.string().optional(),comment:t.string().optional(),fleetUid:t.string().optional(),driverId:t.string().optional(),driver:t.string().optional(),timeZone:t.string().optional(),chatroomId:t.string().optional(),packages:t.array(B).optional()}).passthrough(),w=t.object({roleId:t.number().int(),roleName:t.string(),permissions:t.array(t.string()),memberCount:t.number().int(),isSystem:t.boolean().optional()}).passthrough(),Z=t.object({roles:t.array(w)}).passthrough(),_=t.object({roleName:t.string().min(1),permissions:t.array(t.string()).min(1)}).passthrough();t.object({}).partial().passthrough();const I=t.object({uid:t.string(),name:t.string(),email:t.string().optional(),roleId:t.number().int(),roleName:t.string().optional(),statusId:t.number().int().optional()}).passthrough(),D=t.object({total:t.number().int(),users:t.array(I)}).passthrough(),yt=t.object({name:t.string(),email:t.string().optional(),roleId:t.number().int()}).passthrough(),ft=t.object({uid:t.string(),roleId:t.number().int().optional(),statusId:t.number().int().optional()}).passthrough(),P=t.object({id:t.number().int(),phone:t.string(),roleId:t.number().int(),roleName:t.string().optional(),invitedAt:t.string(),expiresAt:t.string()}).passthrough(),U=t.object({invites:t.array(P)}).passthrough(),xt=t.object({phone:t.string(),roleId:t.number().int()}).passthrough(),bt=t.object({id:t.number().int(),actor:t.string(),action:t.string(),target:t.string(),when:t.string()}).passthrough(),vt=t.object({entries:t.array(bt)}).passthrough(),g={ApiVerifyTokenResponse:N,ApiSalesOrderListResponse:F,ApiSalesOrderDetail:gt,ApiRole:w,ApiRoleListResponse:Z,ApiAssistantUser:I,ApiAssistantListResponse:D,ApiInvite:P,ApiInviteListResponse:U},At=ut([{method:"get",path:"/company/assistant",alias:"getAssistantList",requestFormat:"json",response:D},{method:"post",path:"/company/assistant",alias:"postAssistant",requestFormat:"json",parameters:[{name:"body",type:"Body",schema:yt}],response:I},{method:"put",path:"/company/assistant",alias:"putAssistant",requestFormat:"json",parameters:[{name:"body",type:"Body",schema:ft}],response:I},{method:"get",path:"/company/rbac/audit",alias:"getAuditLog",requestFormat:"json",response:vt},{method:"get",path:"/company/rbac/invites",alias:"getInviteList",requestFormat:"json",response:U},{method:"post",path:"/company/rbac/invites",alias:"postInvite",requestFormat:"json",parameters:[{name:"body",type:"Body",schema:xt}],response:P},{method:"delete",path:"/company/rbac/invites/:inviteId",alias:"deleteInvite",requestFormat:"json",parameters:[{name:"inviteId",type:"Path",schema:t.number().int()}],response:t.object({}).partial().passthrough()},{method:"get",path:"/company/rbac/roles",alias:"getRoleList",description:`Path mirrors the company app&#x27;s RBAC_ROLES constant so the real tenant API drops in. The portal expects &#x60;permissions&#x60; (grant codes) and &#x60;memberCount&#x60; embedded per role — the delete guard reads memberCount, so no separate delete-check round-trip is needed at portal scale. Permission note: the portal calls this holding perm_role_ls, but ALSO holding only perm_asst_add / perm_asst_edt (the add-user and edit-user role selects need options) — the backend must let the read-list ride those write codes, or the selects render optionless for such grants.
`,requestFormat:"json",response:Z},{method:"post",path:"/company/rbac/roles",alias:"postRole",requestFormat:"json",parameters:[{name:"body",type:"Body",schema:_}],response:w},{method:"put",path:"/company/rbac/roles/:roleId",alias:"putRole",requestFormat:"json",parameters:[{name:"body",type:"Body",schema:_},{name:"roleId",type:"Path",schema:t.number().int()}],response:w},{method:"delete",path:"/company/rbac/roles/:roleId",alias:"deleteRole",requestFormat:"json",parameters:[{name:"roleId",type:"Path",schema:t.number().int()}],response:t.object({}).partial().passthrough()},{method:"get",path:"/company/salesOrder/:salesOrderId",alias:"getSalesOrder",requestFormat:"json",parameters:[{name:"salesOrderId",type:"Path",schema:t.string()}],response:t.object({salesOrderId:t.string(),salesOrderStatusId:t.number().int().optional(),sender:A.optional(),recipient:A.optional(),createDate:t.string().optional(),pickupDate:t.string().optional(),deliveryDate:t.string().optional(),comment:t.string().optional(),fleetUid:t.string().optional(),driverId:t.string().optional(),driver:t.string().optional(),timeZone:t.string().optional(),chatroomId:t.string().optional(),packages:t.array(B).optional()}).passthrough()},{method:"get",path:"/company/salesOrderList",alias:"getSalesOrderList",requestFormat:"json",parameters:[{name:"page",type:"Query",schema:t.number().int()},{name:"limit",type:"Query",schema:t.number().int().optional()},{name:"salesOrderStatusId",type:"Query",schema:t.number().int().optional()},{name:"searchCol",type:"Query",schema:t.number().int().optional()},{name:"content",type:"Query",schema:t.string().optional()},{name:"sortCol",type:"Query",schema:t.number().int().optional()},{name:"sort",type:"Query",schema:t.boolean().optional()},{name:"scope",type:"Query",schema:t.enum(["own","sub","all"]).optional()}],response:F},{method:"post",path:"/company/verifyToken",alias:"postVerifyToken",requestFormat:"json",parameters:[{name:"body",type:"Body",schema:t.object({token:t.string()}).passthrough()}],response:N}]);new mt(At);function y(e,s){return r=>{const a=e.safeParse(r.data);if(a.success)return{...r,data:a.data};const n=o=>!o||typeof o!="object"?{type:typeof o}:{keys:Object.keys(o)},i={endpoint:s,issues:a.error.issues,received:n(r.data)};return console.error("[api drift]",i),r}}const Ft=e=>c.post(h.VERIFY_TOKEN,e).then(y(g.ApiVerifyTokenResponse,"postVerifyToken")).then(s=>(c.defaults.headers.common.Token=s.data.token,c.defaults.headers.common["X-Refresh-Token"]=s.data.refresh,s)),Bt=e=>c.get(h.SALES_ORDER_LIST,{params:e}).then(y(g.ApiSalesOrderListResponse,"getSalesOrderList")),Zt=e=>c.get(E(h.SALES_ORDER,{salesOrderId:e})).then(y(g.ApiSalesOrderDetail,"getSalesOrder")),Dt=()=>c.get(h.RBAC_ROLES).then(y(g.ApiRoleListResponse,"getRoleList")),Ut=e=>c.post(h.RBAC_ROLES,e).then(y(g.ApiRole,"postRole")),zt=(e,s)=>c.put(E(h.RBAC_ROLE,{roleId:String(e)}),s).then(y(g.ApiRole,"putRole")),Qt=e=>c.delete(E(h.RBAC_ROLE,{roleId:String(e)})),Mt=()=>c.get(h.ASSISTANT).then(y(g.ApiAssistantListResponse,"getAssistantList")),Vt=e=>c.post(h.ASSISTANT,e).then(y(g.ApiAssistantUser,"postAssistant")),Wt=e=>c.put(h.ASSISTANT,e).then(y(g.ApiAssistantUser,"putAssistant")),wt=m.nav`
  position: sticky;
  top: 92px;
  align-self: start;
  display: grid;
  gap: 18px;
  padding: 16px 12px 18px 0;
  border-right: 1px solid var(--v29-line-soft);

  @media (max-width: 980px) {
    position: static;
    display: flex;
    align-items: flex-start;
    gap: 20px;
    padding: 12px 0;
    border-right: none;
    border-bottom: 1px solid var(--v29-line-soft);
    overflow-x: auto;
  }

  @media (max-width: 640px) {
    flex-wrap: wrap;
    gap: 6px;
    padding: 8px 0;
    overflow-x: visible;
  }
`,It=m.div`
  padding: 0 8px 2px;
  font-family: ${O};
  font-size: 13px;
  font-weight: 700;
  color: var(--v29-text);

  @media (max-width: 980px) {
    display: none;
  }
`,jt=m.div`
  display: grid;
  gap: 7px;
  min-width: 0;

  @media (max-width: 980px) {
    flex: 0 0 auto;
    min-width: max-content;
  }

  @media (max-width: 640px) {
    display: contents;
  }
`,Rt=m.span`
  padding: 0 8px;
  font-family: ${O};
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--v29-muted);

  @media (max-width: 640px) {
    display: none;
  }
`,St=m.div`
  display: grid;
  gap: 2px;

  @media (max-width: 980px) {
    display: flex;
    gap: 4px;
  }

  @media (max-width: 640px) {
    display: contents;
  }
`,Ot=m(G)`
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding: 9px 10px;
  border-radius: 7px;
  border: 1px solid transparent;
  font-family: ${O};
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none;
  text-decoration: none;
  color: var(--v29-muted);
  white-space: nowrap;
  transition: color 0.15s ease, border-color 0.15s ease,
    background 0.15s ease;

  &:hover {
    color: var(--v29-text);
    background: var(--v29-raised);
  }
  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
  }
  &.active,
  &[data-active='true'] {
    color: var(--v29-primary);
    border-color: color-mix(in srgb, var(--v29-primary) 18%, transparent);
    background: color-mix(in srgb, var(--v29-primary) 10%, transparent);
  }
`,Et=()=>{const{t:e}=J("portal"),{pathname:s}=M(),r=V(i=>i.permissionList),a=s==="/portal/orders"||s.startsWith("/portal/orders/")&&s!=="/portal/orders/new"&&s!=="/portal/orders/import",n=W.map(i=>({...i,items:i.items.filter(o=>o.permission===null||r.includes(o.permission))})).filter(i=>i.items.length>0);return n.length===0?null:d.jsxs(wt,{"aria-label":e("nav.ariaLabel"),children:[d.jsx(It,{children:e("nav.platform")}),n.map(i=>d.jsxs(jt,{children:[d.jsx(Rt,{children:e(i.labelKey)}),d.jsx(St,{children:i.items.map(o=>d.jsx(Ot,{to:o.path,end:o.path==="/portal/orders","data-active":o.path==="/portal/orders"&&a?"true":void 0,children:e(o.labelKey)},o.id))})]},i.id))]})},Pt=m.main`
  flex: 1;
  width: 100%;
  padding: ${e=>e.$authenticated?"72px 0 0":"120px clamp(20px, 4vw, 48px) 96px"};

  @media (max-width: 720px) {
    padding: ${e=>e.$authenticated?"72px 0 0":"96px 20px 64px"};
  }
`,kt=m.div`
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 28px clamp(20px, 3vw, 44px) 56px;

  @media (max-width: 980px) {
    padding: 18px 20px 48px;
  }
`,Lt=m.div`
  display: grid;
  grid-template-columns: 236px minmax(0, 1fr);
  gap: 28px;
  border-radius: 12px;
  border: 1px solid var(--v29-line-soft);
  background: var(--v29-card);
  box-shadow: var(--v29-shell-shadow);
  padding: 24px clamp(20px, 2.4vw, 32px) 32px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
    gap: 18px;
    padding: 16px 18px 24px;
  }
`,qt=m.div`
  min-width: 0;
`,Gt=({children:e,publicChrome:s=!1})=>{const r=K(),{mode:a,toggleTheme:n}=H(),i=r&&!s;return d.jsxs(d.Fragment,{children:[d.jsx(Y,{}),d.jsxs(X,{children:[d.jsx(tt,{theme:a,onToggleTheme:n}),d.jsx(Pt,{$authenticated:i,children:i?d.jsx(kt,{children:d.jsxs(Lt,{children:[d.jsx(Et,{}),d.jsx(qt,{children:e})]})}):e}),d.jsx(et,{})]})]})};export{h as A,Gt as P,Bt as a,Dt as b,zt as c,Ut as d,Mt as e,Wt as f,Zt as g,Vt as h,Qt as i,Ft as p,E as r,g as s,y as v};

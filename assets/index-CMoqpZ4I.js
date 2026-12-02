const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/NextStopMapCanvas-BzSTwBVh.js","assets/client-BPLEaVck.js","assets/FleetImpact-DMFUWWKE.js","assets/FleetImpact-Dy1YYjeg.css","assets/check-CbZPWvHN.js"])))=>i.map(i=>d[i]);
var Sm=Object.defineProperty;var Em=(t,e,n)=>e in t?Sm(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var pt=(t,e,n)=>Em(t,typeof e!="symbol"?e+"":e,n);import{c as ot,r as S,g as Ga,R as W,j as s,p as ft,b as jm}from"./client-BPLEaVck.js";import{x as Xu,y as _m,z as Tm,A as Im,L as Rm,E as Mi,G as Cm,H as at,J as B,K as f,U as j,M as Za,N as Rr,Q as Bs,V as Fe,X as Qu,Y as Ye,h as Wl,w as eh,Z as en,_ as tn,u as zs,S as Hs,$ as Ya,t as th,a0 as Tn,a1 as Am,a2 as Ur,a3 as Om,a4 as ql,f as Pm,a5 as Nm,j as Lm,k as $m,r as Kl,m as Dm,P as Mm,n as Fm,C as Um,a6 as Bm,F as zm,p as Hm,q as Vm,a7 as nh,a8 as Wm,R as rh,a9 as Ja,aa as qm,ab as bt,ac as Km,ad as Gm,T as Zm,B as Ym,ae as Jm,af as ge,ag as Xm}from"./FleetImpact-DMFUWWKE.js";import{A as Xa,C as Vs}from"./check-CbZPWvHN.js";const Qa=ot("AlertTriangle",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z",key:"c3ski4"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]),Qm=ot("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]),eg=ot("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]),tg=ot("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]),ng=ot("FilePlus",[["path",{d:"M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z",key:"1nnpy2"}],["polyline",{points:"14 2 14 8 20 8",key:"1ew0cm"}],["line",{x1:"12",x2:"12",y1:"18",y2:"12",key:"1tsf04"}],["line",{x1:"9",x2:"15",y1:"15",y2:"15",key:"110plj"}]]),rg=ot("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]),ig=ot("Save",[["path",{d:"M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z",key:"1owoqh"}],["polyline",{points:"17 21 17 13 7 13 7 21",key:"1md35c"}],["polyline",{points:"7 3 7 8 15 8",key:"8nz8an"}]]),sg=ot("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]),Gl=ot("Send",[["path",{d:"m22 2-7 20-4-9-9-4Z",key:"1q3vgg"}],["path",{d:"M22 2 11 13",key:"nzbqef"}]]),og=ot("ShieldCheck",[["path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10",key:"1irkt0"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]),ag=ot("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]),lg=ot("UserPlus",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]]),cg=ot("XCircle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);function ih(){const t=S.useRef(!1);return Xu(()=>(t.current=!0,()=>{t.current=!1}),[]),t}function dg(){const t=ih(),[e,n]=S.useState(0),r=S.useCallback(()=>{t.current&&n(e+1)},[e]);return[S.useCallback(()=>_m.postRender(r),[r]),e]}class ug extends S.Component{getSnapshotBeforeUpdate(e){const n=this.props.childRef.current;if(n&&e.isPresent&&!this.props.isPresent){const r=this.props.sizeRef.current;r.height=n.offsetHeight||0,r.width=n.offsetWidth||0,r.top=n.offsetTop,r.left=n.offsetLeft}return null}componentDidUpdate(){}render(){return this.props.children}}function hg({children:t,isPresent:e}){const n=S.useId(),r=S.useRef(null),i=S.useRef({width:0,height:0,top:0,left:0});return S.useInsertionEffect(()=>{const{width:o,height:a,top:l,left:c}=i.current;if(e||!r.current||!o||!a)return;r.current.dataset.motionPopId=n;const d=document.createElement("style");return document.head.appendChild(d),d.sheet&&d.sheet.insertRule(`
          [data-motion-pop-id="${n}"] {
            position: absolute !important;
            width: ${o}px !important;
            height: ${a}px !important;
            top: ${l}px !important;
            left: ${c}px !important;
          }
        `),()=>{document.head.removeChild(d)}},[e]),S.createElement(ug,{isPresent:e,childRef:r,sizeRef:i},S.cloneElement(t,{ref:r}))}const fo=({children:t,initial:e,isPresent:n,onExitComplete:r,custom:i,presenceAffectsLayout:o,mode:a})=>{const l=Tm(pg),c=S.useId(),d=S.useMemo(()=>({id:c,initial:e,isPresent:n,custom:i,onExitComplete:u=>{l.set(u,!0);for(const h of l.values())if(!h)return;r&&r()},register:u=>(l.set(u,!1),()=>l.delete(u))}),o?void 0:[n]);return S.useMemo(()=>{l.forEach((u,h)=>l.set(h,!1))},[n]),S.useEffect(()=>{!n&&!l.size&&r&&r()},[n]),a==="popLayout"&&(t=S.createElement(hg,{isPresent:n},t)),S.createElement(Im.Provider,{value:d},t)};function pg(){return new Map}function fg(t){return S.useEffect(()=>()=>t(),[])}const Mn=t=>t.key||"";function mg(t,e){t.forEach(n=>{const r=Mn(n);e.set(r,n)})}function gg(t){const e=[];return S.Children.forEach(t,n=>{S.isValidElement(n)&&e.push(n)}),e}const el=({children:t,custom:e,initial:n=!0,onExitComplete:r,exitBeforeEnter:i,presenceAffectsLayout:o=!0,mode:a="sync"})=>{const l=S.useContext(Rm).forceRender||dg()[0],c=ih(),d=gg(t);let u=d;const h=S.useRef(new Map).current,p=S.useRef(u),m=S.useRef(new Map).current,x=S.useRef(!0);if(Xu(()=>{x.current=!1,mg(d,m),p.current=u}),fg(()=>{x.current=!0,m.clear(),h.clear()}),x.current)return S.createElement(S.Fragment,null,u.map(E=>S.createElement(fo,{key:Mn(E),isPresent:!0,initial:n?void 0:!1,presenceAffectsLayout:o,mode:a},E)));u=[...u];const y=p.current.map(Mn),k=d.map(Mn),_=y.length;for(let E=0;E<_;E++){const v=y[E];k.indexOf(v)===-1&&!h.has(v)&&h.set(v,void 0)}return a==="wait"&&h.size&&(u=[]),h.forEach((E,v)=>{if(k.indexOf(v)!==-1)return;const b=m.get(v);if(!b)return;const I=y.indexOf(v);let C=E;if(!C){const D=()=>{h.delete(v);const F=Array.from(m.keys()).filter(L=>!k.includes(L));if(F.forEach(L=>m.delete(L)),p.current=d.filter(L=>{const z=Mn(L);return z===v||F.includes(z)}),!h.size){if(c.current===!1)return;l(),r&&r()}};C=S.createElement(fo,{key:Mn(b),isPresent:!1,onExitComplete:D,custom:e,presenceAffectsLayout:o,mode:a},b),h.set(v,C)}u.splice(I,0,C)}),u=u.map(E=>{const v=E.key;return h.has(v)?E:S.createElement(fo,{key:Mn(E),isPresent:!0,presenceAffectsLayout:o,mode:a},E)}),S.createElement(S.Fragment,null,h.size?u:u.map(E=>S.cloneElement(E)))},xg="modulepreload",yg=function(t){return"/tms-official-web-preview/"+t},Zl={},vg=function(e,n,r){let i=Promise.resolve();if(n&&n.length>0){let a=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));i=a(n.map(d=>{if(d=yg(d),d in Zl)return;Zl[d]=!0;const u=d.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${h}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":xg,u||(p.as="script"),p.crossOrigin="",p.href=d,c&&p.setAttribute("nonce",c),document.head.appendChild(p),u)return new Promise((m,x)=>{p.addEventListener("load",m),p.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${d}`)))})}))}function o(a){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=a,window.dispatchEvent(l),!l.defaultPrevented)throw a}return i.then(a=>{for(const l of a||[])l.status==="rejected"&&o(l.reason);return e().catch(o)})};var mo,Yl;function bg(){if(Yl)return mo;Yl=1;var t=typeof Element<"u",e=typeof Map=="function",n=typeof Set=="function",r=typeof ArrayBuffer=="function"&&!!ArrayBuffer.isView;function i(o,a){if(o===a)return!0;if(o&&a&&typeof o=="object"&&typeof a=="object"){if(o.constructor!==a.constructor)return!1;var l,c,d;if(Array.isArray(o)){if(l=o.length,l!=a.length)return!1;for(c=l;c--!==0;)if(!i(o[c],a[c]))return!1;return!0}var u;if(e&&o instanceof Map&&a instanceof Map){if(o.size!==a.size)return!1;for(u=o.entries();!(c=u.next()).done;)if(!a.has(c.value[0]))return!1;for(u=o.entries();!(c=u.next()).done;)if(!i(c.value[1],a.get(c.value[0])))return!1;return!0}if(n&&o instanceof Set&&a instanceof Set){if(o.size!==a.size)return!1;for(u=o.entries();!(c=u.next()).done;)if(!a.has(c.value[0]))return!1;return!0}if(r&&ArrayBuffer.isView(o)&&ArrayBuffer.isView(a)){if(l=o.length,l!=a.length)return!1;for(c=l;c--!==0;)if(o[c]!==a[c])return!1;return!0}if(o.constructor===RegExp)return o.source===a.source&&o.flags===a.flags;if(o.valueOf!==Object.prototype.valueOf&&typeof o.valueOf=="function"&&typeof a.valueOf=="function")return o.valueOf()===a.valueOf();if(o.toString!==Object.prototype.toString&&typeof o.toString=="function"&&typeof a.toString=="function")return o.toString()===a.toString();if(d=Object.keys(o),l=d.length,l!==Object.keys(a).length)return!1;for(c=l;c--!==0;)if(!Object.prototype.hasOwnProperty.call(a,d[c]))return!1;if(t&&o instanceof Element)return!1;for(c=l;c--!==0;)if(!((d[c]==="_owner"||d[c]==="__v"||d[c]==="__o")&&o.$$typeof)&&!i(o[d[c]],a[d[c]]))return!1;return!0}return o!==o&&a!==a}return mo=function(a,l){try{return i(a,l)}catch(c){if((c.message||"").match(/stack|recursion/i))return console.warn("react-fast-compare cannot handle circular refs"),!1;throw c}},mo}var wg=bg();const kg=Ga(wg);var go,Jl;function Sg(){if(Jl)return go;Jl=1;var t=function(e,n,r,i,o,a,l,c){if(!e){var d;if(n===void 0)d=new Error("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");else{var u=[r,i,o,a,l,c],h=0;d=new Error(n.replace(/%s/g,function(){return u[h++]})),d.name="Invariant Violation"}throw d.framesToPop=1,d}};return go=t,go}var Eg=Sg();const Xl=Ga(Eg);var xo,Ql;function jg(){return Ql||(Ql=1,xo=function(e,n,r,i){var o=r?r.call(i,e,n):void 0;if(o!==void 0)return!!o;if(e===n)return!0;if(typeof e!="object"||!e||typeof n!="object"||!n)return!1;var a=Object.keys(e),l=Object.keys(n);if(a.length!==l.length)return!1;for(var c=Object.prototype.hasOwnProperty.bind(n),d=0;d<a.length;d++){var u=a[d];if(!c(u))return!1;var h=e[u],p=n[u];if(o=r?r.call(i,h,p,u):void 0,o===!1||o===void 0&&h!==p)return!1}return!0}),xo}var _g=jg();const Tg=Ga(_g);var sh=(t=>(t.BASE="base",t.BODY="body",t.HEAD="head",t.HTML="html",t.LINK="link",t.META="meta",t.NOSCRIPT="noscript",t.SCRIPT="script",t.STYLE="style",t.TITLE="title",t.FRAGMENT="Symbol(react.fragment)",t))(sh||{}),yo={link:{rel:["amphtml","canonical","alternate"]},script:{type:["application/ld+json"]},meta:{charset:"",name:["generator","robots","description"],property:["og:type","og:title","og:url","og:image","og:image:alt","og:description","twitter:url","twitter:title","twitter:description","twitter:image","twitter:image:alt","twitter:card","twitter:site"]}},ec=Object.values(sh),Ws={accesskey:"accessKey",charset:"charSet",class:"className",contenteditable:"contentEditable",contextmenu:"contextMenu","http-equiv":"httpEquiv",itemprop:"itemProp",tabindex:"tabIndex"},oh=Object.entries(Ws).reduce((t,[e,n])=>(t[n]=e,t),{}),mt="data-rh",mr={DEFAULT_TITLE:"defaultTitle",DEFER:"defer",ENCODE_SPECIAL_CHARACTERS:"encodeSpecialCharacters",ON_CHANGE_CLIENT_STATE:"onChangeClientState",TITLE_TEMPLATE:"titleTemplate",PRIORITIZE_SEO_TAGS:"prioritizeSeoTags"},gr=(t,e)=>{for(let n=t.length-1;n>=0;n-=1){const r=t[n];if(Object.prototype.hasOwnProperty.call(r,e))return r[e]}return null},Ig=t=>{let e=gr(t,"title");const n=gr(t,mr.TITLE_TEMPLATE);if(Array.isArray(e)&&(e=e.join("")),n&&e)return n.replace(/%s/g,()=>e);const r=gr(t,mr.DEFAULT_TITLE);return e||r||void 0},Rg=t=>gr(t,mr.ON_CHANGE_CLIENT_STATE)||(()=>{}),vo=(t,e)=>e.filter(n=>typeof n[t]<"u").map(n=>n[t]).reduce((n,r)=>({...n,...r}),{}),Cg=(t,e)=>e.filter(n=>typeof n.base<"u").map(n=>n.base).reverse().reduce((n,r)=>{if(!n.length){const i=Object.keys(r);for(let o=0;o<i.length;o+=1){const l=i[o].toLowerCase();if(t.indexOf(l)!==-1&&r[l])return n.concat(r)}}return n},[]),Ag=t=>console&&typeof console.warn=="function"&&console.warn(t),Br=(t,e,n)=>{const r={};return n.filter(i=>Array.isArray(i[t])?!0:(typeof i[t]<"u"&&Ag(`Helmet: ${t} should be of type "Array". Instead found type "${typeof i[t]}"`),!1)).map(i=>i[t]).reverse().reduce((i,o)=>{const a={};o.filter(c=>{let d;const u=Object.keys(c);for(let p=0;p<u.length;p+=1){const m=u[p],x=m.toLowerCase();e.indexOf(x)!==-1&&!(d==="rel"&&c[d].toLowerCase()==="canonical")&&!(x==="rel"&&c[x].toLowerCase()==="stylesheet")&&(d=x),e.indexOf(m)!==-1&&(m==="innerHTML"||m==="cssText"||m==="itemprop")&&(d=m)}if(!d||!c[d])return!1;const h=c[d].toLowerCase();return r[d]||(r[d]={}),a[d]||(a[d]={}),r[d][h]?!1:(a[d][h]=!0,!0)}).reverse().forEach(c=>i.push(c));const l=Object.keys(a);for(let c=0;c<l.length;c+=1){const d=l[c],u={...r[d],...a[d]};r[d]=u}return i},[]).reverse()},Og=(t,e)=>{if(Array.isArray(t)&&t.length){for(let n=0;n<t.length;n+=1)if(t[n][e])return!0}return!1},Pg=t=>({baseTag:Cg(["href"],t),bodyAttributes:vo("bodyAttributes",t),defer:gr(t,mr.DEFER),encode:gr(t,mr.ENCODE_SPECIAL_CHARACTERS),htmlAttributes:vo("htmlAttributes",t),linkTags:Br("link",["rel","href"],t),metaTags:Br("meta",["name","charset","http-equiv","property","itemprop"],t),noscriptTags:Br("noscript",["innerHTML"],t),onChangeClientState:Rg(t),scriptTags:Br("script",["src","innerHTML"],t),styleTags:Br("style",["cssText"],t),title:Ig(t),titleAttributes:vo("titleAttributes",t),prioritizeSeoTags:Og(t,mr.PRIORITIZE_SEO_TAGS)}),ah=t=>Array.isArray(t)?t.join(""):t,Ng=(t,e)=>{const n=Object.keys(t);for(let r=0;r<n.length;r+=1)if(e[n[r]]&&e[n[r]].includes(t[n[r]]))return!0;return!1},bo=(t,e)=>Array.isArray(t)?t.reduce((n,r)=>(Ng(r,e)?n.priority.push(r):n.default.push(r),n),{priority:[],default:[]}):{default:t,priority:[]},tc=(t,e)=>({...t,[e]:void 0}),Lg=["noscript","script","style"],aa=(t,e=!0)=>e===!1?String(t):String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;"),lh=t=>Object.keys(t).reduce((e,n)=>{const r=typeof t[n]<"u"?`${n}="${t[n]}"`:`${n}`;return e?`${e} ${r}`:r},""),$g=(t,e,n,r)=>{const i=lh(n),o=ah(e);return i?`<${t} ${mt}="true" ${i}>${aa(o,r)}</${t}>`:`<${t} ${mt}="true">${aa(o,r)}</${t}>`},Dg=(t,e,n=!0)=>e.reduce((r,i)=>{const o=i,a=Object.keys(o).filter(d=>!(d==="innerHTML"||d==="cssText")).reduce((d,u)=>{const h=typeof o[u]>"u"?u:`${u}="${aa(o[u],n)}"`;return d?`${d} ${h}`:h},""),l=o.innerHTML||o.cssText||"",c=Lg.indexOf(t)===-1;return`${r}<${t} ${mt}="true" ${a}${c?"/>":`>${l}</${t}>`}`},""),ch=(t,e={})=>Object.keys(t).reduce((n,r)=>{const i=Ws[r];return n[i||r]=t[r],n},e),Mg=(t,e,n)=>{const r={key:e,[mt]:!0},i=ch(n,r);return[W.createElement("title",i,e)]},Ji=(t,e)=>e.map((n,r)=>{const i={key:r,[mt]:!0};return Object.keys(n).forEach(o=>{const l=Ws[o]||o;if(l==="innerHTML"||l==="cssText"){const c=n.innerHTML||n.cssText;i.dangerouslySetInnerHTML={__html:c}}else i[l]=n[o]}),W.createElement(t,i)}),lt=(t,e,n=!0)=>{switch(t){case"title":return{toComponent:()=>Mg(t,e.title,e.titleAttributes),toString:()=>$g(t,e.title,e.titleAttributes,n)};case"bodyAttributes":case"htmlAttributes":return{toComponent:()=>ch(e),toString:()=>lh(e)};default:return{toComponent:()=>Ji(t,e),toString:()=>Dg(t,e,n)}}},Fg=({metaTags:t,linkTags:e,scriptTags:n,encode:r})=>{const i=bo(t,yo.meta),o=bo(e,yo.link),a=bo(n,yo.script);return{priorityMethods:{toComponent:()=>[...Ji("meta",i.priority),...Ji("link",o.priority),...Ji("script",a.priority)],toString:()=>`${lt("meta",i.priority,r)} ${lt("link",o.priority,r)} ${lt("script",a.priority,r)}`},metaTags:i.default,linkTags:o.default,scriptTags:a.default}},Ug=t=>{const{baseTag:e,bodyAttributes:n,encode:r=!0,htmlAttributes:i,noscriptTags:o,styleTags:a,title:l="",titleAttributes:c,prioritizeSeoTags:d}=t;let{linkTags:u,metaTags:h,scriptTags:p}=t,m={toComponent:()=>[],toString:()=>""};return d&&({priorityMethods:m,linkTags:u,metaTags:h,scriptTags:p}=Fg(t)),{priority:m,base:lt("base",e,r),bodyAttributes:lt("bodyAttributes",n,r),htmlAttributes:lt("htmlAttributes",i,r),link:lt("link",u,r),meta:lt("meta",h,r),noscript:lt("noscript",o,r),script:lt("script",p,r),style:lt("style",a,r),title:lt("title",{title:l,titleAttributes:c},r)}},la=Ug,Fi=[],tl=!!(typeof window<"u"&&window.document&&window.document.createElement),ca=class{constructor(t,e){pt(this,"instances",[]);pt(this,"canUseDOM",tl);pt(this,"context");pt(this,"value",{setHelmet:t=>{this.context.helmet=t},helmetInstances:{get:()=>this.canUseDOM?Fi:this.instances,add:t=>{(this.canUseDOM?Fi:this.instances).push(t)},remove:t=>{const e=(this.canUseDOM?Fi:this.instances).indexOf(t);(this.canUseDOM?Fi:this.instances).splice(e,1)}}});this.context=t,this.canUseDOM=e||!1,e||(t.helmet=la({baseTag:[],bodyAttributes:{},htmlAttributes:{},linkTags:[],metaTags:[],noscriptTags:[],scriptTags:[],styleTags:[],title:"",titleAttributes:{}}))}},Bg=parseInt(W.version.split(".")[0],10),da=Bg>=19,zg={},dh=W.createContext(zg),Hn,uh=(Hn=class extends S.Component{constructor(n){super(n);pt(this,"helmetData");da?this.helmetData=null:this.helmetData=new ca(this.props.context||{},Hn.canUseDOM)}render(){return da?W.createElement(W.Fragment,null,this.props.children):W.createElement(dh.Provider,{value:this.helmetData.value},this.props.children)}},pt(Hn,"canUseDOM",tl),Hn),sr=(t,e)=>{const n=document.head||document.querySelector("head"),r=n.querySelectorAll(`${t}[${mt}]`),i=[].slice.call(r),o=[];let a;return e&&e.length&&e.forEach(l=>{const c=document.createElement(t);for(const d in l)if(Object.prototype.hasOwnProperty.call(l,d))if(d==="innerHTML")c.innerHTML=l.innerHTML;else if(d==="cssText"){const u=l.cssText;c.appendChild(document.createTextNode(u))}else{const u=d,h=typeof l[u]>"u"?"":l[u];c.setAttribute(d,h)}c.setAttribute(mt,"true"),i.some((d,u)=>(a=u,c.isEqualNode(d)))?i.splice(a,1):o.push(c)}),i.forEach(l=>{var c;return(c=l.parentNode)==null?void 0:c.removeChild(l)}),o.forEach(l=>n.appendChild(l)),{oldTags:i,newTags:o}},ua=(t,e)=>{const n=document.getElementsByTagName(t)[0];if(!n)return;const r=n.getAttribute(mt),i=r?r.split(","):[],o=[...i],a=Object.keys(e);for(const l of a){const c=e[l]||"";n.getAttribute(l)!==c&&n.setAttribute(l,c),i.indexOf(l)===-1&&i.push(l);const d=o.indexOf(l);d!==-1&&o.splice(d,1)}for(let l=o.length-1;l>=0;l-=1)n.removeAttribute(o[l]);i.length===o.length?n.removeAttribute(mt):n.getAttribute(mt)!==a.join(",")&&n.setAttribute(mt,a.join(","))},Hg=(t,e)=>{typeof t<"u"&&document.title!==t&&(document.title=ah(t)),ua("title",e)},nc=(t,e)=>{const{baseTag:n,bodyAttributes:r,htmlAttributes:i,linkTags:o,metaTags:a,noscriptTags:l,onChangeClientState:c,scriptTags:d,styleTags:u,title:h,titleAttributes:p}=t;ua("body",r),ua("html",i),Hg(h,p);const m={baseTag:sr("base",n),linkTags:sr("link",o),metaTags:sr("meta",a),noscriptTags:sr("noscript",l),scriptTags:sr("script",d),styleTags:sr("style",u)},x={},y={};Object.keys(m).forEach(k=>{const{newTags:_,oldTags:E}=m[k];_.length&&(x[k]=_),E.length&&(y[k]=m[k].oldTags)}),e&&e(),c(t,x,y)},zr=null,Vg=t=>{zr&&cancelAnimationFrame(zr),t.defer?zr=requestAnimationFrame(()=>{nc(t,()=>{zr=null})}):(nc(t),zr=null)},Wg=Vg,rc=class extends S.Component{constructor(){super(...arguments);pt(this,"rendered",!1)}shouldComponentUpdate(e){return!Tg(e,this.props)}componentDidUpdate(){this.emitChange()}componentWillUnmount(){const{helmetInstances:e}=this.props.context;e.remove(this),this.emitChange()}emitChange(){const{helmetInstances:e,setHelmet:n}=this.props.context;let r=null;const i=Pg(e.get().map(o=>{const{context:a,...l}=o.props;return l}));uh.canUseDOM?Wg(i):la&&(r=la(i)),n(r)}init(){if(this.rendered)return;this.rendered=!0;const{helmetInstances:e}=this.props.context;e.add(this),this.emitChange()}render(){return this.init(),null}},Xi=[],ic=t=>{const e={};for(const n of Object.keys(t))e[oh[n]||n]=t[n];return e},Nn=t=>{const e={};for(const n of Object.keys(t)){const r=Ws[n];e[r||n]=t[n]}return e},sc=(t,e)=>{if(!tl)return;const n=document.getElementsByTagName(t)[0];if(!n)return;const r="data-rh-managed",i=n.getAttribute(r),o=i?i.split(","):[],a=Object.keys(e);for(const l of o)a.includes(l)||n.removeAttribute(l);for(const l of a){const c=e[l];c==null||c===!1?n.removeAttribute(l):c===!0?n.setAttribute(l,""):n.setAttribute(l,String(c))}a.length>0?n.setAttribute(r,a.join(",")):n.removeAttribute(r)},wo=()=>{const t={},e={};for(const n of Xi){const{htmlAttributes:r,bodyAttributes:i}=n.props;r&&Object.assign(t,ic(r)),i&&Object.assign(e,ic(i))}sc("html",t),sc("body",e)},qg=class extends S.Component{componentDidMount(){Xi.push(this),wo()}componentDidUpdate(){wo()}componentWillUnmount(){const t=Xi.indexOf(this);t!==-1&&Xi.splice(t,1),wo()}resolveTitle(){const{title:t,titleTemplate:e,defaultTitle:n}=this.props;return t&&e?e.replace(/%s/g,()=>Array.isArray(t)?t.join(""):t):t||n||void 0}renderTitle(){const t=this.resolveTitle();if(t===void 0)return null;const e=this.props.titleAttributes||{};return W.createElement("title",Nn(e),t)}renderBase(){const{base:t}=this.props;return t?W.createElement("base",Nn(t)):null}renderMeta(){const{meta:t}=this.props;return!t||!Array.isArray(t)?null:t.map((e,n)=>W.createElement("meta",{key:n,...Nn(e)}))}renderLink(){const{link:t}=this.props;return!t||!Array.isArray(t)?null:t.map((e,n)=>W.createElement("link",{key:n,...Nn(e)}))}renderScript(){const{script:t}=this.props;return!t||!Array.isArray(t)?null:t.map((e,n)=>{const{innerHTML:r,...i}=e,o=Nn(i);return r&&(o.dangerouslySetInnerHTML={__html:r}),W.createElement("script",{key:n,...o})})}renderStyle(){const{style:t}=this.props;return!t||!Array.isArray(t)?null:t.map((e,n)=>{const{cssText:r,...i}=e,o=Nn(i);return r&&(o.dangerouslySetInnerHTML={__html:r}),W.createElement("style",{key:n,...o})})}renderNoscript(){const{noscript:t}=this.props;return!t||!Array.isArray(t)?null:t.map((e,n)=>{const{innerHTML:r,...i}=e,o=Nn(i);return r&&(o.dangerouslySetInnerHTML={__html:r}),W.createElement("noscript",{key:n,...o})})}render(){return W.createElement(W.Fragment,null,this.renderTitle(),this.renderBase(),this.renderMeta(),this.renderLink(),this.renderScript(),this.renderStyle(),this.renderNoscript())}},oa,ha=(oa=class extends S.Component{shouldComponentUpdate(t){return!kg(tc(this.props,"helmetData"),tc(t,"helmetData"))}mapNestedChildrenToProps(t,e){if(!e)return null;switch(t.type){case"script":case"noscript":return{innerHTML:e};case"style":return{cssText:e};default:throw new Error(`<${t.type} /> elements are self-closing and can not contain children. Refer to our API for more information.`)}}flattenArrayTypeChildren(t,e,n,r){return{...e,[t.type]:[...e[t.type]||[],{...n,...this.mapNestedChildrenToProps(t,r)}]}}mapObjectTypeChildren(t,e,n,r){switch(t.type){case"title":return{...e,[t.type]:r,titleAttributes:{...n}};case"body":return{...e,bodyAttributes:{...n}};case"html":return{...e,htmlAttributes:{...n}};default:return{...e,[t.type]:{...n}}}}mapArrayTypeChildrenToProps(t,e){let n={...e};return Object.keys(t).forEach(r=>{n={...n,[r]:t[r]}}),n}warnOnInvalidChildren(t,e){return Xl(ec.some(n=>t.type===n),typeof t.type=="function"?"You may be attempting to nest <Helmet> components within each other, which is not allowed. Refer to our API for more information.":`Only elements types ${ec.join(", ")} are allowed. Helmet does not support rendering <${t.type}> elements. Refer to our API for more information.`),Xl(!e||typeof e=="string"||Array.isArray(e)&&!e.some(n=>typeof n!="string"),`Helmet expects a string as a child of <${t.type}>. Did you forget to wrap your children in braces? ( <${t.type}>{\`\`}</${t.type}> ) Refer to our API for more information.`),!0}mapChildrenToProps(t,e){let n={};return W.Children.forEach(t,r=>{if(!r||!r.props)return;const{children:i,...o}=r.props,a=Object.keys(o).reduce((c,d)=>(c[oh[d]||d]=o[d],c),{});let{type:l}=r;switch(typeof l=="symbol"?l=l.toString():this.warnOnInvalidChildren(r,i),l){case"Symbol(react.fragment)":e=this.mapChildrenToProps(i,e);break;case"link":case"meta":case"noscript":case"script":case"style":n=this.flattenArrayTypeChildren(r,n,a,i);break;default:e=this.mapObjectTypeChildren(r,e,a,i);break}}),this.mapArrayTypeChildrenToProps(n,e)}render(){const{children:t,...e}=this.props;let n={...e},{helmetData:r}=e;if(t&&(n=this.mapChildrenToProps(t,n)),r&&!(r instanceof ca)){const i=r;r=new ca(i.context,!0),delete n.helmetData}return da?W.createElement(qg,{...n}):r?W.createElement(rc,{...n,context:r.value}):W.createElement(dh.Consumer,null,i=>W.createElement(rc,{...n,context:i}))}},pt(oa,"defaultProps",{defer:!0,encodeSpecialCharacters:!0,prioritizeSeoTags:!1}),oa);const me={LIST:"ord_ls",ADD:"ord_add",IMPORT:"ord_imp",LIST_OWN:"ord_ls_own",LIST_SUB:"ord_ls_sub",LIST_ALL:"ord_ls_all"},re={ROLE_LIST:"perm_role_ls",ROLE_ADD:"perm_role_add",ROLE_EDIT:"perm_role_edt",ROLE_DELETE:"perm_role_del",USER_LIST:"perm_asst_ls",USER_ADD:"perm_asst_add",USER_EDIT:"perm_asst_edt",USER_SUSPEND:"perm_asst_blk"};function hh(){return[...Object.values(me),...Object.values(re)]}function Kg(){return hh()}const Gg=Cm`
  :root {
    --app-background: ${Mi.colors.light.background};
    --app-text: ${Mi.colors.light.text.primary};
  }
  :root[data-theme='dark'] {
    --app-background: ${Mi.colors.dark.background};
    --app-text: ${Mi.colors.dark.text.primary};
  }
  body {
    background-color: var(--app-background);
    color: var(--app-text);
  }
`;function Zg(){if(console&&console.warn){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];Vn(e[0])&&(e[0]=`react-i18next:: ${e[0]}`),console.warn(...e)}}const oc={};function pa(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];Vn(e[0])&&oc[e[0]]||(Vn(e[0])&&(oc[e[0]]=new Date),Zg(...e))}const ph=(t,e)=>()=>{if(t.isInitialized)e();else{const n=()=>{setTimeout(()=>{t.off("initialized",n)},0),e()};t.on("initialized",n)}},ac=(t,e,n)=>{t.loadNamespaces(e,ph(t,n))},lc=(t,e,n,r)=>{Vn(n)&&(n=[n]),n.forEach(i=>{t.options.ns.indexOf(i)<0&&t.options.ns.push(i)}),t.loadLanguages(e,ph(t,r))},Yg=function(t,e){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};const r=e.languages[0],i=e.options?e.options.fallbackLng:!1,o=e.languages[e.languages.length-1];if(r.toLowerCase()==="cimode")return!0;const a=(l,c)=>{const d=e.services.backendConnector.state[`${l}|${c}`];return d===-1||d===2};return n.bindI18n&&n.bindI18n.indexOf("languageChanging")>-1&&e.services.backendConnector.backend&&e.isLanguageChangingTo&&!a(e.isLanguageChangingTo,t)?!1:!!(e.hasResourceBundle(r,t)||!e.services.backendConnector.backend||e.options.resources&&!e.options.partialBundledLanguages||a(r,t)&&(!i||a(o,t)))},Jg=function(t,e){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};return!e.languages||!e.languages.length?(pa("i18n.languages were undefined or empty",e.languages),!0):e.options.ignoreJSONStructure!==void 0?e.hasLoadedNamespace(t,{lng:n.lng,precheck:(i,o)=>{if(n.bindI18n&&n.bindI18n.indexOf("languageChanging")>-1&&i.services.backendConnector.backend&&i.isLanguageChangingTo&&!o(i.isLanguageChangingTo,t))return!1}}):Yg(t,e,n)},Vn=t=>typeof t=="string",Xg=t=>typeof t=="object"&&t!==null,Qg=/&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g,ex={"&amp;":"&","&#38;":"&","&lt;":"<","&#60;":"<","&gt;":">","&#62;":">","&apos;":"'","&#39;":"'","&quot;":'"',"&#34;":'"',"&nbsp;":" ","&#160;":" ","&copy;":"©","&#169;":"©","&reg;":"®","&#174;":"®","&hellip;":"…","&#8230;":"…","&#x2F;":"/","&#47;":"/"},tx=t=>ex[t],nx=t=>t.replace(Qg,tx);let fa={bindI18n:"languageChanged",bindI18nStore:"",transEmptyNodeValue:"",transSupportBasicHtmlNodes:!0,transWrapTextNodes:"",transKeepBasicHtmlNodesFor:["br","strong","i","p"],useSuspense:!0,unescape:nx};const rx=function(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};fa={...fa,...t}},ix=()=>fa;let fh;const sx=t=>{fh=t},ox=()=>fh,ax={type:"3rdParty",init(t){rx(t.options.react),sx(t)}},lx=S.createContext();class cx{constructor(){pt(this,"getUsedNamespaces",()=>Object.keys(this.usedNamespaces));this.usedNamespaces={}}addUsedNamespaces(e){e.forEach(n=>{this.usedNamespaces[n]||(this.usedNamespaces[n]=!0)})}}const dx=(t,e)=>{const n=S.useRef();return S.useEffect(()=>{n.current=t},[t,e]),n.current},mh=(t,e,n,r)=>t.getFixedT(e,n,r),ux=(t,e,n,r)=>S.useCallback(mh(t,e,n,r),[t,e,n,r]),Z=function(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const{i18n:n}=e,{i18n:r,defaultNS:i}=S.useContext(lx)||{},o=n||r||ox();if(o&&!o.reportNamespaces&&(o.reportNamespaces=new cx),!o){pa("You will need to pass in an i18next instance by using initReactI18next");const b=(C,D)=>Vn(D)?D:Xg(D)&&Vn(D.defaultValue)?D.defaultValue:Array.isArray(C)?C[C.length-1]:C,I=[b,{},!1];return I.t=b,I.i18n={},I.ready=!1,I}o.options.react&&o.options.react.wait!==void 0&&pa("It seems you are still using the old wait option, you may migrate to the new useSuspense behaviour.");const a={...ix(),...o.options.react,...e},{useSuspense:l,keyPrefix:c}=a;let d=t||i||o.options&&o.options.defaultNS;d=Vn(d)?[d]:d||["translation"],o.reportNamespaces.addUsedNamespaces&&o.reportNamespaces.addUsedNamespaces(d);const u=(o.isInitialized||o.initializedStoreOnce)&&d.every(b=>Jg(b,o,a)),h=ux(o,e.lng||null,a.nsMode==="fallback"?d:d[0],c),p=()=>h,m=()=>mh(o,e.lng||null,a.nsMode==="fallback"?d:d[0],c),[x,y]=S.useState(p);let k=d.join();e.lng&&(k=`${e.lng}${k}`);const _=dx(k),E=S.useRef(!0);S.useEffect(()=>{const{bindI18n:b,bindI18nStore:I}=a;E.current=!0,!u&&!l&&(e.lng?lc(o,e.lng,d,()=>{E.current&&y(m)}):ac(o,d,()=>{E.current&&y(m)})),u&&_&&_!==k&&E.current&&y(m);const C=()=>{E.current&&y(m)};return b&&o&&o.on(b,C),I&&o&&o.store.on(I,C),()=>{E.current=!1,b&&o&&b.split(" ").forEach(D=>o.off(D,C)),I&&o&&I.split(" ").forEach(D=>o.store.off(D,C))}},[o,k]),S.useEffect(()=>{E.current&&u&&y(p)},[o,c,u]);const v=[x,o,u];if(v.t=x,v.i18n=o,v.ready=u,u||!u&&!l)return v;throw new Promise(b=>{e.lng?lc(o,e.lng,d,()=>b()):ac(o,d,()=>b())})},gh={portalLogin:"FF_PORTAL_LOGIN",guestTrack:"FF_GUEST_TRACK",aboutPage:"FF_ABOUT_PAGE",aboutV1:"FF_ABOUT_V1",homeAudienceSwitch:"FF_HOME_AUDIENCE_SWITCH",consigneeTrack:"FF_CONSIGNEE_TRACK",loginDestinations:"FF_LOGIN_DESTINATIONS",nextStopMap:"FF_NEXT_STOP_MAP"},xh="/portal/login";function In(t){if(typeof window>"u")return!1;const e=gh[t],n=new URLSearchParams(window.location.search);if(n.has(e))return n.get(e)==="true";try{return localStorage.getItem(e)==="true"}catch{return!1}}function hx(){if(typeof window>"u")return;const t=new URLSearchParams(window.location.search);for(const e of Object.values(gh))if(t.has(e))try{localStorage.setItem(e,t.get(e)==="true"?"true":"false")}catch{}}function kr(t){return In(t)}function nl(){return In("portalLogin")?xh:"/"}const cc=Object.freeze({production:"https://app.senditgo.com",uat:"https://tms-uat.senditgo.com",development:"https://tms-dev.holieninnovation.com.tw"}),px="/fleet/login",fx="/company/login",mx=Object.freeze({development:"https://tms-dev.holieninnovation.com.tw/company/login"});function yh(t,e,n){const r=Object.prototype.hasOwnProperty.call(cc,e)?cc[e]:null;if(!r||typeof t!="string"||t.trim()==="")return null;let i;try{i=new URL(t.trim())}catch{return null}return i.protocol!=="https:"||i.username||i.password||i.origin!==r||i.pathname!==n||i.search!==""||i.hash!==""?null:`${i.origin}${i.pathname}`}function gx(t,e){return yh(t,e,px)}function xx(t,e){return yh(t,e,fx)}function yx(t){const e=[];if(t.portalLoginOn&&e.push({role:"shipper",href:xh,external:!1}),t.loginDestinationsOn){const n=gx(t.carrierLoginUrl,t.mode);n&&e.push({role:"carrier",href:n,external:!0});const r=xx(t.consigneeLoginUrl,t.mode);r&&e.push({role:"consignee",href:r,external:!0})}return e}function vx(t,e){return typeof t!="string"||!t.startsWith("/")||t.startsWith("//")||t.startsWith("/\\")||[...t].some(n=>n.charCodeAt(0)<32)?e:t}function vh(){const t=kr("portalLogin"),e=kr("loginDestinations");return yx({portalLoginOn:t,loginDestinationsOn:e,carrierLoginUrl:"https://app.senditgo.com/fleet/login",consigneeLoginUrl:mx.production,mode:"production"})}const q=t=>typeof t=="string",Hr=()=>{let t,e;const n=new Promise((r,i)=>{t=r,e=i});return n.resolve=t,n.reject=e,n},dc=t=>t==null?"":""+t,bx=(t,e,n)=>{t.forEach(r=>{e[r]&&(n[r]=e[r])})},wx=/###/g,uc=t=>t&&t.indexOf("###")>-1?t.replace(wx,"."):t,hc=t=>!t||q(t),Qr=(t,e,n)=>{const r=q(e)?e.split("."):e;let i=0;for(;i<r.length-1;){if(hc(t))return{};const o=uc(r[i]);!t[o]&&n&&(t[o]=new n),Object.prototype.hasOwnProperty.call(t,o)?t=t[o]:t={},++i}return hc(t)?{}:{obj:t,k:uc(r[i])}},pc=(t,e,n)=>{const{obj:r,k:i}=Qr(t,e,Object);if(r!==void 0||e.length===1){r[i]=n;return}let o=e[e.length-1],a=e.slice(0,e.length-1),l=Qr(t,a,Object);for(;l.obj===void 0&&a.length;)o=`${a[a.length-1]}.${o}`,a=a.slice(0,a.length-1),l=Qr(t,a,Object),l&&l.obj&&typeof l.obj[`${l.k}.${o}`]<"u"&&(l.obj=void 0);l.obj[`${l.k}.${o}`]=n},kx=(t,e,n,r)=>{const{obj:i,k:o}=Qr(t,e,Object);i[o]=i[o]||[],i[o].push(n)},cs=(t,e)=>{const{obj:n,k:r}=Qr(t,e);if(n)return n[r]},Sx=(t,e,n)=>{const r=cs(t,n);return r!==void 0?r:cs(e,n)},bh=(t,e,n)=>{for(const r in e)r!=="__proto__"&&r!=="constructor"&&(r in t?q(t[r])||t[r]instanceof String||q(e[r])||e[r]instanceof String?n&&(t[r]=e[r]):bh(t[r],e[r],n):t[r]=e[r]);return t},or=t=>t.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g,"\\$&");var Ex={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","/":"&#x2F;"};const jx=t=>q(t)?t.replace(/[&<>"'\/]/g,e=>Ex[e]):t;class _x{constructor(e){this.capacity=e,this.regExpMap=new Map,this.regExpQueue=[]}getRegExp(e){const n=this.regExpMap.get(e);if(n!==void 0)return n;const r=new RegExp(e);return this.regExpQueue.length===this.capacity&&this.regExpMap.delete(this.regExpQueue.shift()),this.regExpMap.set(e,r),this.regExpQueue.push(e),r}}const Tx=[" ",",","?","!",";"],Ix=new _x(20),Rx=(t,e,n)=>{e=e||"",n=n||"";const r=Tx.filter(a=>e.indexOf(a)<0&&n.indexOf(a)<0);if(r.length===0)return!0;const i=Ix.getRegExp(`(${r.map(a=>a==="?"?"\\?":a).join("|")})`);let o=!i.test(t);if(!o){const a=t.indexOf(n);a>0&&!i.test(t.substring(0,a))&&(o=!0)}return o},ma=function(t,e){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:".";if(!t)return;if(t[e])return t[e];const r=e.split(n);let i=t;for(let o=0;o<r.length;){if(!i||typeof i!="object")return;let a,l="";for(let c=o;c<r.length;++c)if(c!==o&&(l+=n),l+=r[c],a=i[l],a!==void 0){if(["string","number","boolean"].indexOf(typeof a)>-1&&c<r.length-1)continue;o+=c-o+1;break}i=a}return i},ds=t=>t&&t.replace("_","-"),Cx={type:"logger",log(t){this.output("log",t)},warn(t){this.output("warn",t)},error(t){this.output("error",t)},output(t,e){console&&console[t]&&console[t].apply(console,e)}};let Ax=class ga{constructor(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};this.init(e,n)}init(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};this.prefix=n.prefix||"i18next:",this.logger=e||Cx,this.options=n,this.debug=n.debug}log(){for(var e=arguments.length,n=new Array(e),r=0;r<e;r++)n[r]=arguments[r];return this.forward(n,"log","",!0)}warn(){for(var e=arguments.length,n=new Array(e),r=0;r<e;r++)n[r]=arguments[r];return this.forward(n,"warn","",!0)}error(){for(var e=arguments.length,n=new Array(e),r=0;r<e;r++)n[r]=arguments[r];return this.forward(n,"error","")}deprecate(){for(var e=arguments.length,n=new Array(e),r=0;r<e;r++)n[r]=arguments[r];return this.forward(n,"warn","WARNING DEPRECATED: ",!0)}forward(e,n,r,i){return i&&!this.debug?null:(q(e[0])&&(e[0]=`${r}${this.prefix} ${e[0]}`),this.logger[n](e))}create(e){return new ga(this.logger,{prefix:`${this.prefix}:${e}:`,...this.options})}clone(e){return e=e||this.options,e.prefix=e.prefix||this.prefix,new ga(this.logger,e)}};var It=new Ax;class qs{constructor(){this.observers={}}on(e,n){return e.split(" ").forEach(r=>{this.observers[r]||(this.observers[r]=new Map);const i=this.observers[r].get(n)||0;this.observers[r].set(n,i+1)}),this}off(e,n){if(this.observers[e]){if(!n){delete this.observers[e];return}this.observers[e].delete(n)}}emit(e){for(var n=arguments.length,r=new Array(n>1?n-1:0),i=1;i<n;i++)r[i-1]=arguments[i];this.observers[e]&&Array.from(this.observers[e].entries()).forEach(a=>{let[l,c]=a;for(let d=0;d<c;d++)l(...r)}),this.observers["*"]&&Array.from(this.observers["*"].entries()).forEach(a=>{let[l,c]=a;for(let d=0;d<c;d++)l.apply(l,[e,...r])})}}class fc extends qs{constructor(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{ns:["translation"],defaultNS:"translation"};super(),this.data=e||{},this.options=n,this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.options.ignoreJSONStructure===void 0&&(this.options.ignoreJSONStructure=!0)}addNamespaces(e){this.options.ns.indexOf(e)<0&&this.options.ns.push(e)}removeNamespaces(e){const n=this.options.ns.indexOf(e);n>-1&&this.options.ns.splice(n,1)}getResource(e,n,r){let i=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};const o=i.keySeparator!==void 0?i.keySeparator:this.options.keySeparator,a=i.ignoreJSONStructure!==void 0?i.ignoreJSONStructure:this.options.ignoreJSONStructure;let l;e.indexOf(".")>-1?l=e.split("."):(l=[e,n],r&&(Array.isArray(r)?l.push(...r):q(r)&&o?l.push(...r.split(o)):l.push(r)));const c=cs(this.data,l);return!c&&!n&&!r&&e.indexOf(".")>-1&&(e=l[0],n=l[1],r=l.slice(2).join(".")),c||!a||!q(r)?c:ma(this.data&&this.data[e]&&this.data[e][n],r,o)}addResource(e,n,r,i){let o=arguments.length>4&&arguments[4]!==void 0?arguments[4]:{silent:!1};const a=o.keySeparator!==void 0?o.keySeparator:this.options.keySeparator;let l=[e,n];r&&(l=l.concat(a?r.split(a):r)),e.indexOf(".")>-1&&(l=e.split("."),i=n,n=l[1]),this.addNamespaces(n),pc(this.data,l,i),o.silent||this.emit("added",e,n,r,i)}addResources(e,n,r){let i=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{silent:!1};for(const o in r)(q(r[o])||Array.isArray(r[o]))&&this.addResource(e,n,o,r[o],{silent:!0});i.silent||this.emit("added",e,n,r)}addResourceBundle(e,n,r,i,o){let a=arguments.length>5&&arguments[5]!==void 0?arguments[5]:{silent:!1,skipCopy:!1},l=[e,n];e.indexOf(".")>-1&&(l=e.split("."),i=r,r=n,n=l[1]),this.addNamespaces(n);let c=cs(this.data,l)||{};a.skipCopy||(r=JSON.parse(JSON.stringify(r))),i?bh(c,r,o):c={...c,...r},pc(this.data,l,c),a.silent||this.emit("added",e,n,r)}removeResourceBundle(e,n){this.hasResourceBundle(e,n)&&delete this.data[e][n],this.removeNamespaces(n),this.emit("removed",e,n)}hasResourceBundle(e,n){return this.getResource(e,n)!==void 0}getResourceBundle(e,n){return n||(n=this.options.defaultNS),this.options.compatibilityAPI==="v1"?{...this.getResource(e,n)}:this.getResource(e,n)}getDataByLanguage(e){return this.data[e]}hasLanguageSomeTranslations(e){const n=this.getDataByLanguage(e);return!!(n&&Object.keys(n)||[]).find(i=>n[i]&&Object.keys(n[i]).length>0)}toJSON(){return this.data}}var wh={processors:{},addPostProcessor(t){this.processors[t.name]=t},handle(t,e,n,r,i){return t.forEach(o=>{this.processors[o]&&(e=this.processors[o].process(e,n,r,i))}),e}};const mc={};class us extends qs{constructor(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};super(),bx(["resourceStore","languageUtils","pluralResolver","interpolator","backendConnector","i18nFormat","utils"],e,this),this.options=n,this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.logger=It.create("translator")}changeLanguage(e){e&&(this.language=e)}exists(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{interpolation:{}};if(e==null)return!1;const r=this.resolve(e,n);return r&&r.res!==void 0}extractFromKey(e,n){let r=n.nsSeparator!==void 0?n.nsSeparator:this.options.nsSeparator;r===void 0&&(r=":");const i=n.keySeparator!==void 0?n.keySeparator:this.options.keySeparator;let o=n.ns||this.options.defaultNS||[];const a=r&&e.indexOf(r)>-1,l=!this.options.userDefinedKeySeparator&&!n.keySeparator&&!this.options.userDefinedNsSeparator&&!n.nsSeparator&&!Rx(e,r,i);if(a&&!l){const c=e.match(this.interpolator.nestingRegexp);if(c&&c.length>0)return{key:e,namespaces:q(o)?[o]:o};const d=e.split(r);(r!==i||r===i&&this.options.ns.indexOf(d[0])>-1)&&(o=d.shift()),e=d.join(i)}return{key:e,namespaces:q(o)?[o]:o}}translate(e,n,r){if(typeof n!="object"&&this.options.overloadTranslationOptionHandler&&(n=this.options.overloadTranslationOptionHandler(arguments)),typeof n=="object"&&(n={...n}),n||(n={}),e==null)return"";Array.isArray(e)||(e=[String(e)]);const i=n.returnDetails!==void 0?n.returnDetails:this.options.returnDetails,o=n.keySeparator!==void 0?n.keySeparator:this.options.keySeparator,{key:a,namespaces:l}=this.extractFromKey(e[e.length-1],n),c=l[l.length-1],d=n.lng||this.language,u=n.appendNamespaceToCIMode||this.options.appendNamespaceToCIMode;if(d&&d.toLowerCase()==="cimode"){if(u){const b=n.nsSeparator||this.options.nsSeparator;return i?{res:`${c}${b}${a}`,usedKey:a,exactUsedKey:a,usedLng:d,usedNS:c,usedParams:this.getUsedParamsDetails(n)}:`${c}${b}${a}`}return i?{res:a,usedKey:a,exactUsedKey:a,usedLng:d,usedNS:c,usedParams:this.getUsedParamsDetails(n)}:a}const h=this.resolve(e,n);let p=h&&h.res;const m=h&&h.usedKey||a,x=h&&h.exactUsedKey||a,y=Object.prototype.toString.apply(p),k=["[object Number]","[object Function]","[object RegExp]"],_=n.joinArrays!==void 0?n.joinArrays:this.options.joinArrays,E=!this.i18nFormat||this.i18nFormat.handleAsObject,v=!q(p)&&typeof p!="boolean"&&typeof p!="number";if(E&&p&&v&&k.indexOf(y)<0&&!(q(_)&&Array.isArray(p))){if(!n.returnObjects&&!this.options.returnObjects){this.options.returnedObjectHandler||this.logger.warn("accessing an object - but returnObjects options is not enabled!");const b=this.options.returnedObjectHandler?this.options.returnedObjectHandler(m,p,{...n,ns:l}):`key '${a} (${this.language})' returned an object instead of string.`;return i?(h.res=b,h.usedParams=this.getUsedParamsDetails(n),h):b}if(o){const b=Array.isArray(p),I=b?[]:{},C=b?x:m;for(const D in p)if(Object.prototype.hasOwnProperty.call(p,D)){const F=`${C}${o}${D}`;I[D]=this.translate(F,{...n,joinArrays:!1,ns:l}),I[D]===F&&(I[D]=p[D])}p=I}}else if(E&&q(_)&&Array.isArray(p))p=p.join(_),p&&(p=this.extendTranslation(p,e,n,r));else{let b=!1,I=!1;const C=n.count!==void 0&&!q(n.count),D=us.hasDefaultValue(n),F=C?this.pluralResolver.getSuffix(d,n.count,n):"",L=n.ordinal&&C?this.pluralResolver.getSuffix(d,n.count,{ordinal:!1}):"",z=C&&!n.ordinal&&n.count===0&&this.pluralResolver.shouldUseIntlApi(),M=z&&n[`defaultValue${this.options.pluralSeparator}zero`]||n[`defaultValue${F}`]||n[`defaultValue${L}`]||n.defaultValue;!this.isValidLookup(p)&&D&&(b=!0,p=M),this.isValidLookup(p)||(I=!0,p=a);const ce=(n.missingKeyNoValueFallbackToKey||this.options.missingKeyNoValueFallbackToKey)&&I?void 0:p,he=D&&M!==p&&this.options.updateMissing;if(I||b||he){if(this.logger.log(he?"updateKey":"missingKey",d,c,a,he?M:p),o){const be=this.resolve(a,{...n,keySeparator:!1});be&&be.res&&this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.")}let de=[];const oe=this.languageUtils.getFallbackCodes(this.options.fallbackLng,n.lng||this.language);if(this.options.saveMissingTo==="fallback"&&oe&&oe[0])for(let be=0;be<oe.length;be++)de.push(oe[be]);else this.options.saveMissingTo==="all"?de=this.languageUtils.toResolveHierarchy(n.lng||this.language):de.push(n.lng||this.language);const Ee=(be,Te,O)=>{const pe=D&&O!==p?O:ce;this.options.missingKeyHandler?this.options.missingKeyHandler(be,c,Te,pe,he,n):this.backendConnector&&this.backendConnector.saveMissing&&this.backendConnector.saveMissing(be,c,Te,pe,he,n),this.emit("missingKey",be,c,Te,p)};this.options.saveMissing&&(this.options.saveMissingPlurals&&C?de.forEach(be=>{const Te=this.pluralResolver.getSuffixes(be,n);z&&n[`defaultValue${this.options.pluralSeparator}zero`]&&Te.indexOf(`${this.options.pluralSeparator}zero`)<0&&Te.push(`${this.options.pluralSeparator}zero`),Te.forEach(O=>{Ee([be],a+O,n[`defaultValue${O}`]||M)})}):Ee(de,a,M))}p=this.extendTranslation(p,e,n,h,r),I&&p===a&&this.options.appendNamespaceToMissingKey&&(p=`${c}:${a}`),(I||b)&&this.options.parseMissingKeyHandler&&(this.options.compatibilityAPI!=="v1"?p=this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey?`${c}:${a}`:a,b?p:void 0):p=this.options.parseMissingKeyHandler(p))}return i?(h.res=p,h.usedParams=this.getUsedParamsDetails(n),h):p}extendTranslation(e,n,r,i,o){var a=this;if(this.i18nFormat&&this.i18nFormat.parse)e=this.i18nFormat.parse(e,{...this.options.interpolation.defaultVariables,...r},r.lng||this.language||i.usedLng,i.usedNS,i.usedKey,{resolved:i});else if(!r.skipInterpolation){r.interpolation&&this.interpolator.init({...r,interpolation:{...this.options.interpolation,...r.interpolation}});const d=q(e)&&(r&&r.interpolation&&r.interpolation.skipOnVariables!==void 0?r.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables);let u;if(d){const p=e.match(this.interpolator.nestingRegexp);u=p&&p.length}let h=r.replace&&!q(r.replace)?r.replace:r;if(this.options.interpolation.defaultVariables&&(h={...this.options.interpolation.defaultVariables,...h}),e=this.interpolator.interpolate(e,h,r.lng||this.language||i.usedLng,r),d){const p=e.match(this.interpolator.nestingRegexp),m=p&&p.length;u<m&&(r.nest=!1)}!r.lng&&this.options.compatibilityAPI!=="v1"&&i&&i.res&&(r.lng=this.language||i.usedLng),r.nest!==!1&&(e=this.interpolator.nest(e,function(){for(var p=arguments.length,m=new Array(p),x=0;x<p;x++)m[x]=arguments[x];return o&&o[0]===m[0]&&!r.context?(a.logger.warn(`It seems you are nesting recursively key: ${m[0]} in key: ${n[0]}`),null):a.translate(...m,n)},r)),r.interpolation&&this.interpolator.reset()}const l=r.postProcess||this.options.postProcess,c=q(l)?[l]:l;return e!=null&&c&&c.length&&r.applyPostProcessor!==!1&&(e=wh.handle(c,e,n,this.options&&this.options.postProcessPassResolved?{i18nResolved:{...i,usedParams:this.getUsedParamsDetails(r)},...r}:r,this)),e}resolve(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r,i,o,a,l;return q(e)&&(e=[e]),e.forEach(c=>{if(this.isValidLookup(r))return;const d=this.extractFromKey(c,n),u=d.key;i=u;let h=d.namespaces;this.options.fallbackNS&&(h=h.concat(this.options.fallbackNS));const p=n.count!==void 0&&!q(n.count),m=p&&!n.ordinal&&n.count===0&&this.pluralResolver.shouldUseIntlApi(),x=n.context!==void 0&&(q(n.context)||typeof n.context=="number")&&n.context!=="",y=n.lngs?n.lngs:this.languageUtils.toResolveHierarchy(n.lng||this.language,n.fallbackLng);h.forEach(k=>{this.isValidLookup(r)||(l=k,!mc[`${y[0]}-${k}`]&&this.utils&&this.utils.hasLoadedNamespace&&!this.utils.hasLoadedNamespace(l)&&(mc[`${y[0]}-${k}`]=!0,this.logger.warn(`key "${i}" for languages "${y.join(", ")}" won't get resolved as namespace "${l}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")),y.forEach(_=>{if(this.isValidLookup(r))return;a=_;const E=[u];if(this.i18nFormat&&this.i18nFormat.addLookupKeys)this.i18nFormat.addLookupKeys(E,u,_,k,n);else{let b;p&&(b=this.pluralResolver.getSuffix(_,n.count,n));const I=`${this.options.pluralSeparator}zero`,C=`${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;if(p&&(E.push(u+b),n.ordinal&&b.indexOf(C)===0&&E.push(u+b.replace(C,this.options.pluralSeparator)),m&&E.push(u+I)),x){const D=`${u}${this.options.contextSeparator}${n.context}`;E.push(D),p&&(E.push(D+b),n.ordinal&&b.indexOf(C)===0&&E.push(D+b.replace(C,this.options.pluralSeparator)),m&&E.push(D+I))}}let v;for(;v=E.pop();)this.isValidLookup(r)||(o=v,r=this.getResource(_,k,v,n))}))})}),{res:r,usedKey:i,exactUsedKey:o,usedLng:a,usedNS:l}}isValidLookup(e){return e!==void 0&&!(!this.options.returnNull&&e===null)&&!(!this.options.returnEmptyString&&e==="")}getResource(e,n,r){let i=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};return this.i18nFormat&&this.i18nFormat.getResource?this.i18nFormat.getResource(e,n,r,i):this.resourceStore.getResource(e,n,r,i)}getUsedParamsDetails(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};const n=["defaultValue","ordinal","context","replace","lng","lngs","fallbackLng","ns","keySeparator","nsSeparator","returnObjects","returnDetails","joinArrays","postProcess","interpolation"],r=e.replace&&!q(e.replace);let i=r?e.replace:e;if(r&&typeof e.count<"u"&&(i.count=e.count),this.options.interpolation.defaultVariables&&(i={...this.options.interpolation.defaultVariables,...i}),!r){i={...i};for(const o of n)delete i[o]}return i}static hasDefaultValue(e){const n="defaultValue";for(const r in e)if(Object.prototype.hasOwnProperty.call(e,r)&&n===r.substring(0,n.length)&&e[r]!==void 0)return!0;return!1}}const ko=t=>t.charAt(0).toUpperCase()+t.slice(1);class gc{constructor(e){this.options=e,this.supportedLngs=this.options.supportedLngs||!1,this.logger=It.create("languageUtils")}getScriptPartFromCode(e){if(e=ds(e),!e||e.indexOf("-")<0)return null;const n=e.split("-");return n.length===2||(n.pop(),n[n.length-1].toLowerCase()==="x")?null:this.formatLanguageCode(n.join("-"))}getLanguagePartFromCode(e){if(e=ds(e),!e||e.indexOf("-")<0)return e;const n=e.split("-");return this.formatLanguageCode(n[0])}formatLanguageCode(e){if(q(e)&&e.indexOf("-")>-1){if(typeof Intl<"u"&&typeof Intl.getCanonicalLocales<"u")try{let i=Intl.getCanonicalLocales(e)[0];if(i&&this.options.lowerCaseLng&&(i=i.toLowerCase()),i)return i}catch{}const n=["hans","hant","latn","cyrl","cans","mong","arab"];let r=e.split("-");return this.options.lowerCaseLng?r=r.map(i=>i.toLowerCase()):r.length===2?(r[0]=r[0].toLowerCase(),r[1]=r[1].toUpperCase(),n.indexOf(r[1].toLowerCase())>-1&&(r[1]=ko(r[1].toLowerCase()))):r.length===3&&(r[0]=r[0].toLowerCase(),r[1].length===2&&(r[1]=r[1].toUpperCase()),r[0]!=="sgn"&&r[2].length===2&&(r[2]=r[2].toUpperCase()),n.indexOf(r[1].toLowerCase())>-1&&(r[1]=ko(r[1].toLowerCase())),n.indexOf(r[2].toLowerCase())>-1&&(r[2]=ko(r[2].toLowerCase()))),r.join("-")}return this.options.cleanCode||this.options.lowerCaseLng?e.toLowerCase():e}isSupportedCode(e){return(this.options.load==="languageOnly"||this.options.nonExplicitSupportedLngs)&&(e=this.getLanguagePartFromCode(e)),!this.supportedLngs||!this.supportedLngs.length||this.supportedLngs.indexOf(e)>-1}getBestMatchFromCodes(e){if(!e)return null;let n;return e.forEach(r=>{if(n)return;const i=this.formatLanguageCode(r);(!this.options.supportedLngs||this.isSupportedCode(i))&&(n=i)}),!n&&this.options.supportedLngs&&e.forEach(r=>{if(n)return;const i=this.getLanguagePartFromCode(r);if(this.isSupportedCode(i))return n=i;n=this.options.supportedLngs.find(o=>{if(o===i)return o;if(!(o.indexOf("-")<0&&i.indexOf("-")<0)&&(o.indexOf("-")>0&&i.indexOf("-")<0&&o.substring(0,o.indexOf("-"))===i||o.indexOf(i)===0&&i.length>1))return o})}),n||(n=this.getFallbackCodes(this.options.fallbackLng)[0]),n}getFallbackCodes(e,n){if(!e)return[];if(typeof e=="function"&&(e=e(n)),q(e)&&(e=[e]),Array.isArray(e))return e;if(!n)return e.default||[];let r=e[n];return r||(r=e[this.getScriptPartFromCode(n)]),r||(r=e[this.formatLanguageCode(n)]),r||(r=e[this.getLanguagePartFromCode(n)]),r||(r=e.default),r||[]}toResolveHierarchy(e,n){const r=this.getFallbackCodes(n||this.options.fallbackLng||[],e),i=[],o=a=>{a&&(this.isSupportedCode(a)?i.push(a):this.logger.warn(`rejecting language code not found in supportedLngs: ${a}`))};return q(e)&&(e.indexOf("-")>-1||e.indexOf("_")>-1)?(this.options.load!=="languageOnly"&&o(this.formatLanguageCode(e)),this.options.load!=="languageOnly"&&this.options.load!=="currentOnly"&&o(this.getScriptPartFromCode(e)),this.options.load!=="currentOnly"&&o(this.getLanguagePartFromCode(e))):q(e)&&o(this.formatLanguageCode(e)),r.forEach(a=>{i.indexOf(a)<0&&o(this.formatLanguageCode(a))}),i}}let Ox=[{lngs:["ach","ak","am","arn","br","fil","gun","ln","mfe","mg","mi","oc","pt","pt-BR","tg","tl","ti","tr","uz","wa"],nr:[1,2],fc:1},{lngs:["af","an","ast","az","bg","bn","ca","da","de","dev","el","en","eo","es","et","eu","fi","fo","fur","fy","gl","gu","ha","hi","hu","hy","ia","it","kk","kn","ku","lb","mai","ml","mn","mr","nah","nap","nb","ne","nl","nn","no","nso","pa","pap","pms","ps","pt-PT","rm","sco","se","si","so","son","sq","sv","sw","ta","te","tk","ur","yo"],nr:[1,2],fc:2},{lngs:["ay","bo","cgg","fa","ht","id","ja","jbo","ka","km","ko","ky","lo","ms","sah","su","th","tt","ug","vi","wo","zh"],nr:[1],fc:3},{lngs:["be","bs","cnr","dz","hr","ru","sr","uk"],nr:[1,2,5],fc:4},{lngs:["ar"],nr:[0,1,2,3,11,100],fc:5},{lngs:["cs","sk"],nr:[1,2,5],fc:6},{lngs:["csb","pl"],nr:[1,2,5],fc:7},{lngs:["cy"],nr:[1,2,3,8],fc:8},{lngs:["fr"],nr:[1,2],fc:9},{lngs:["ga"],nr:[1,2,3,7,11],fc:10},{lngs:["gd"],nr:[1,2,3,20],fc:11},{lngs:["is"],nr:[1,2],fc:12},{lngs:["jv"],nr:[0,1],fc:13},{lngs:["kw"],nr:[1,2,3,4],fc:14},{lngs:["lt"],nr:[1,2,10],fc:15},{lngs:["lv"],nr:[1,2,0],fc:16},{lngs:["mk"],nr:[1,2],fc:17},{lngs:["mnk"],nr:[0,1,2],fc:18},{lngs:["mt"],nr:[1,2,11,20],fc:19},{lngs:["or"],nr:[2,1],fc:2},{lngs:["ro"],nr:[1,2,20],fc:20},{lngs:["sl"],nr:[5,1,2,3],fc:21},{lngs:["he","iw"],nr:[1,2,20,21],fc:22}],Px={1:t=>+(t>1),2:t=>+(t!=1),3:t=>0,4:t=>t%10==1&&t%100!=11?0:t%10>=2&&t%10<=4&&(t%100<10||t%100>=20)?1:2,5:t=>t==0?0:t==1?1:t==2?2:t%100>=3&&t%100<=10?3:t%100>=11?4:5,6:t=>t==1?0:t>=2&&t<=4?1:2,7:t=>t==1?0:t%10>=2&&t%10<=4&&(t%100<10||t%100>=20)?1:2,8:t=>t==1?0:t==2?1:t!=8&&t!=11?2:3,9:t=>+(t>=2),10:t=>t==1?0:t==2?1:t<7?2:t<11?3:4,11:t=>t==1||t==11?0:t==2||t==12?1:t>2&&t<20?2:3,12:t=>+(t%10!=1||t%100==11),13:t=>+(t!==0),14:t=>t==1?0:t==2?1:t==3?2:3,15:t=>t%10==1&&t%100!=11?0:t%10>=2&&(t%100<10||t%100>=20)?1:2,16:t=>t%10==1&&t%100!=11?0:t!==0?1:2,17:t=>t==1||t%10==1&&t%100!=11?0:1,18:t=>t==0?0:t==1?1:2,19:t=>t==1?0:t==0||t%100>1&&t%100<11?1:t%100>10&&t%100<20?2:3,20:t=>t==1?0:t==0||t%100>0&&t%100<20?1:2,21:t=>t%100==1?1:t%100==2?2:t%100==3||t%100==4?3:0,22:t=>t==1?0:t==2?1:(t<0||t>10)&&t%10==0?2:3};const Nx=["v1","v2","v3"],Lx=["v4"],xc={zero:0,one:1,two:2,few:3,many:4,other:5},$x=()=>{const t={};return Ox.forEach(e=>{e.lngs.forEach(n=>{t[n]={numbers:e.nr,plurals:Px[e.fc]}})}),t};class Dx{constructor(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};this.languageUtils=e,this.options=n,this.logger=It.create("pluralResolver"),(!this.options.compatibilityJSON||Lx.includes(this.options.compatibilityJSON))&&(typeof Intl>"u"||!Intl.PluralRules)&&(this.options.compatibilityJSON="v3",this.logger.error("Your environment seems not to be Intl API compatible, use an Intl.PluralRules polyfill. Will fallback to the compatibilityJSON v3 format handling.")),this.rules=$x(),this.pluralRulesCache={}}addRule(e,n){this.rules[e]=n}clearCache(){this.pluralRulesCache={}}getRule(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(this.shouldUseIntlApi()){const r=ds(e==="dev"?"en":e),i=n.ordinal?"ordinal":"cardinal",o=JSON.stringify({cleanedCode:r,type:i});if(o in this.pluralRulesCache)return this.pluralRulesCache[o];let a;try{a=new Intl.PluralRules(r,{type:i})}catch{if(!e.match(/-|_/))return;const c=this.languageUtils.getLanguagePartFromCode(e);a=this.getRule(c,n)}return this.pluralRulesCache[o]=a,a}return this.rules[e]||this.rules[this.languageUtils.getLanguagePartFromCode(e)]}needsPlural(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const r=this.getRule(e,n);return this.shouldUseIntlApi()?r&&r.resolvedOptions().pluralCategories.length>1:r&&r.numbers.length>1}getPluralFormsOfKey(e,n){let r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};return this.getSuffixes(e,r).map(i=>`${n}${i}`)}getSuffixes(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const r=this.getRule(e,n);return r?this.shouldUseIntlApi()?r.resolvedOptions().pluralCategories.sort((i,o)=>xc[i]-xc[o]).map(i=>`${this.options.prepend}${n.ordinal?`ordinal${this.options.prepend}`:""}${i}`):r.numbers.map(i=>this.getSuffix(e,i,n)):[]}getSuffix(e,n){let r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};const i=this.getRule(e,r);return i?this.shouldUseIntlApi()?`${this.options.prepend}${r.ordinal?`ordinal${this.options.prepend}`:""}${i.select(n)}`:this.getSuffixRetroCompatible(i,n):(this.logger.warn(`no plural rule found for: ${e}`),"")}getSuffixRetroCompatible(e,n){const r=e.noAbs?e.plurals(n):e.plurals(Math.abs(n));let i=e.numbers[r];this.options.simplifyPluralSuffix&&e.numbers.length===2&&e.numbers[0]===1&&(i===2?i="plural":i===1&&(i=""));const o=()=>this.options.prepend&&i.toString()?this.options.prepend+i.toString():i.toString();return this.options.compatibilityJSON==="v1"?i===1?"":typeof i=="number"?`_plural_${i.toString()}`:o():this.options.compatibilityJSON==="v2"||this.options.simplifyPluralSuffix&&e.numbers.length===2&&e.numbers[0]===1?o():this.options.prepend&&r.toString()?this.options.prepend+r.toString():r.toString()}shouldUseIntlApi(){return!Nx.includes(this.options.compatibilityJSON)}}const yc=function(t,e,n){let r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:".",i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:!0,o=Sx(t,e,n);return!o&&i&&q(n)&&(o=ma(t,n,r),o===void 0&&(o=ma(e,n,r))),o},So=t=>t.replace(/\$/g,"$$$$");class Mx{constructor(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};this.logger=It.create("interpolator"),this.options=e,this.format=e.interpolation&&e.interpolation.format||(n=>n),this.init(e)}init(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};e.interpolation||(e.interpolation={escapeValue:!0});const{escape:n,escapeValue:r,useRawValueToEscape:i,prefix:o,prefixEscaped:a,suffix:l,suffixEscaped:c,formatSeparator:d,unescapeSuffix:u,unescapePrefix:h,nestingPrefix:p,nestingPrefixEscaped:m,nestingSuffix:x,nestingSuffixEscaped:y,nestingOptionsSeparator:k,maxReplaces:_,alwaysFormat:E}=e.interpolation;this.escape=n!==void 0?n:jx,this.escapeValue=r!==void 0?r:!0,this.useRawValueToEscape=i!==void 0?i:!1,this.prefix=o?or(o):a||"{{",this.suffix=l?or(l):c||"}}",this.formatSeparator=d||",",this.unescapePrefix=u?"":h||"-",this.unescapeSuffix=this.unescapePrefix?"":u||"",this.nestingPrefix=p?or(p):m||or("$t("),this.nestingSuffix=x?or(x):y||or(")"),this.nestingOptionsSeparator=k||",",this.maxReplaces=_||1e3,this.alwaysFormat=E!==void 0?E:!1,this.resetRegExp()}reset(){this.options&&this.init(this.options)}resetRegExp(){const e=(n,r)=>n&&n.source===r?(n.lastIndex=0,n):new RegExp(r,"g");this.regexp=e(this.regexp,`${this.prefix}(.+?)${this.suffix}`),this.regexpUnescape=e(this.regexpUnescape,`${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`),this.nestingRegexp=e(this.nestingRegexp,`${this.nestingPrefix}(.+?)${this.nestingSuffix}`)}interpolate(e,n,r,i){let o,a,l;const c=this.options&&this.options.interpolation&&this.options.interpolation.defaultVariables||{},d=m=>{if(m.indexOf(this.formatSeparator)<0){const _=yc(n,c,m,this.options.keySeparator,this.options.ignoreJSONStructure);return this.alwaysFormat?this.format(_,void 0,r,{...i,...n,interpolationkey:m}):_}const x=m.split(this.formatSeparator),y=x.shift().trim(),k=x.join(this.formatSeparator).trim();return this.format(yc(n,c,y,this.options.keySeparator,this.options.ignoreJSONStructure),k,r,{...i,...n,interpolationkey:y})};this.resetRegExp();const u=i&&i.missingInterpolationHandler||this.options.missingInterpolationHandler,h=i&&i.interpolation&&i.interpolation.skipOnVariables!==void 0?i.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables;return[{regex:this.regexpUnescape,safeValue:m=>So(m)},{regex:this.regexp,safeValue:m=>this.escapeValue?So(this.escape(m)):So(m)}].forEach(m=>{for(l=0;o=m.regex.exec(e);){const x=o[1].trim();if(a=d(x),a===void 0)if(typeof u=="function"){const k=u(e,o,i);a=q(k)?k:""}else if(i&&Object.prototype.hasOwnProperty.call(i,x))a="";else if(h){a=o[0];continue}else this.logger.warn(`missed to pass in variable ${x} for interpolating ${e}`),a="";else!q(a)&&!this.useRawValueToEscape&&(a=dc(a));const y=m.safeValue(a);if(e=e.replace(o[0],y),h?(m.regex.lastIndex+=a.length,m.regex.lastIndex-=o[0].length):m.regex.lastIndex=0,l++,l>=this.maxReplaces)break}}),e}nest(e,n){let r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},i,o,a;const l=(c,d)=>{const u=this.nestingOptionsSeparator;if(c.indexOf(u)<0)return c;const h=c.split(new RegExp(`${u}[ ]*{`));let p=`{${h[1]}`;c=h[0],p=this.interpolate(p,a);const m=p.match(/'/g),x=p.match(/"/g);(m&&m.length%2===0&&!x||x.length%2!==0)&&(p=p.replace(/'/g,'"'));try{a=JSON.parse(p),d&&(a={...d,...a})}catch(y){return this.logger.warn(`failed parsing options string in nesting for key ${c}`,y),`${c}${u}${p}`}return a.defaultValue&&a.defaultValue.indexOf(this.prefix)>-1&&delete a.defaultValue,c};for(;i=this.nestingRegexp.exec(e);){let c=[];a={...r},a=a.replace&&!q(a.replace)?a.replace:a,a.applyPostProcessor=!1,delete a.defaultValue;let d=!1;if(i[0].indexOf(this.formatSeparator)!==-1&&!/{.*}/.test(i[1])){const u=i[1].split(this.formatSeparator).map(h=>h.trim());i[1]=u.shift(),c=u,d=!0}if(o=n(l.call(this,i[1].trim(),a),a),o&&i[0]===e&&!q(o))return o;q(o)||(o=dc(o)),o||(this.logger.warn(`missed to resolve ${i[1]} for nesting ${e}`),o=""),d&&(o=c.reduce((u,h)=>this.format(u,h,r.lng,{...r,interpolationkey:i[1].trim()}),o.trim())),e=e.replace(i[0],o),this.regexp.lastIndex=0}return e}}const Fx=t=>{let e=t.toLowerCase().trim();const n={};if(t.indexOf("(")>-1){const r=t.split("(");e=r[0].toLowerCase().trim();const i=r[1].substring(0,r[1].length-1);e==="currency"&&i.indexOf(":")<0?n.currency||(n.currency=i.trim()):e==="relativetime"&&i.indexOf(":")<0?n.range||(n.range=i.trim()):i.split(";").forEach(a=>{if(a){const[l,...c]=a.split(":"),d=c.join(":").trim().replace(/^'+|'+$/g,""),u=l.trim();n[u]||(n[u]=d),d==="false"&&(n[u]=!1),d==="true"&&(n[u]=!0),isNaN(d)||(n[u]=parseInt(d,10))}})}return{formatName:e,formatOptions:n}},ar=t=>{const e={};return(n,r,i)=>{let o=i;i&&i.interpolationkey&&i.formatParams&&i.formatParams[i.interpolationkey]&&i[i.interpolationkey]&&(o={...o,[i.interpolationkey]:void 0});const a=r+JSON.stringify(o);let l=e[a];return l||(l=t(ds(r),i),e[a]=l),l(n)}};class Ux{constructor(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};this.logger=It.create("formatter"),this.options=e,this.formats={number:ar((n,r)=>{const i=new Intl.NumberFormat(n,{...r});return o=>i.format(o)}),currency:ar((n,r)=>{const i=new Intl.NumberFormat(n,{...r,style:"currency"});return o=>i.format(o)}),datetime:ar((n,r)=>{const i=new Intl.DateTimeFormat(n,{...r});return o=>i.format(o)}),relativetime:ar((n,r)=>{const i=new Intl.RelativeTimeFormat(n,{...r});return o=>i.format(o,r.range||"day")}),list:ar((n,r)=>{const i=new Intl.ListFormat(n,{...r});return o=>i.format(o)})},this.init(e)}init(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{interpolation:{}};this.formatSeparator=n.interpolation.formatSeparator||","}add(e,n){this.formats[e.toLowerCase().trim()]=n}addCached(e,n){this.formats[e.toLowerCase().trim()]=ar(n)}format(e,n,r){let i=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};const o=n.split(this.formatSeparator);if(o.length>1&&o[0].indexOf("(")>1&&o[0].indexOf(")")<0&&o.find(l=>l.indexOf(")")>-1)){const l=o.findIndex(c=>c.indexOf(")")>-1);o[0]=[o[0],...o.splice(1,l)].join(this.formatSeparator)}return o.reduce((l,c)=>{const{formatName:d,formatOptions:u}=Fx(c);if(this.formats[d]){let h=l;try{const p=i&&i.formatParams&&i.formatParams[i.interpolationkey]||{},m=p.locale||p.lng||i.locale||i.lng||r;h=this.formats[d](l,m,{...u,...i,...p})}catch(p){this.logger.warn(p)}return h}else this.logger.warn(`there was no format function for ${d}`);return l},e)}}const Bx=(t,e)=>{t.pending[e]!==void 0&&(delete t.pending[e],t.pendingCount--)};class zx extends qs{constructor(e,n,r){let i=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};super(),this.backend=e,this.store=n,this.services=r,this.languageUtils=r.languageUtils,this.options=i,this.logger=It.create("backendConnector"),this.waitingReads=[],this.maxParallelReads=i.maxParallelReads||10,this.readingCalls=0,this.maxRetries=i.maxRetries>=0?i.maxRetries:5,this.retryTimeout=i.retryTimeout>=1?i.retryTimeout:350,this.state={},this.queue=[],this.backend&&this.backend.init&&this.backend.init(r,i.backend,i)}queueLoad(e,n,r,i){const o={},a={},l={},c={};return e.forEach(d=>{let u=!0;n.forEach(h=>{const p=`${d}|${h}`;!r.reload&&this.store.hasResourceBundle(d,h)?this.state[p]=2:this.state[p]<0||(this.state[p]===1?a[p]===void 0&&(a[p]=!0):(this.state[p]=1,u=!1,a[p]===void 0&&(a[p]=!0),o[p]===void 0&&(o[p]=!0),c[h]===void 0&&(c[h]=!0)))}),u||(l[d]=!0)}),(Object.keys(o).length||Object.keys(a).length)&&this.queue.push({pending:a,pendingCount:Object.keys(a).length,loaded:{},errors:[],callback:i}),{toLoad:Object.keys(o),pending:Object.keys(a),toLoadLanguages:Object.keys(l),toLoadNamespaces:Object.keys(c)}}loaded(e,n,r){const i=e.split("|"),o=i[0],a=i[1];n&&this.emit("failedLoading",o,a,n),!n&&r&&this.store.addResourceBundle(o,a,r,void 0,void 0,{skipCopy:!0}),this.state[e]=n?-1:2,n&&r&&(this.state[e]=0);const l={};this.queue.forEach(c=>{kx(c.loaded,[o],a),Bx(c,e),n&&c.errors.push(n),c.pendingCount===0&&!c.done&&(Object.keys(c.loaded).forEach(d=>{l[d]||(l[d]={});const u=c.loaded[d];u.length&&u.forEach(h=>{l[d][h]===void 0&&(l[d][h]=!0)})}),c.done=!0,c.errors.length?c.callback(c.errors):c.callback())}),this.emit("loaded",l),this.queue=this.queue.filter(c=>!c.done)}read(e,n,r){let i=arguments.length>3&&arguments[3]!==void 0?arguments[3]:0,o=arguments.length>4&&arguments[4]!==void 0?arguments[4]:this.retryTimeout,a=arguments.length>5?arguments[5]:void 0;if(!e.length)return a(null,{});if(this.readingCalls>=this.maxParallelReads){this.waitingReads.push({lng:e,ns:n,fcName:r,tried:i,wait:o,callback:a});return}this.readingCalls++;const l=(d,u)=>{if(this.readingCalls--,this.waitingReads.length>0){const h=this.waitingReads.shift();this.read(h.lng,h.ns,h.fcName,h.tried,h.wait,h.callback)}if(d&&u&&i<this.maxRetries){setTimeout(()=>{this.read.call(this,e,n,r,i+1,o*2,a)},o);return}a(d,u)},c=this.backend[r].bind(this.backend);if(c.length===2){try{const d=c(e,n);d&&typeof d.then=="function"?d.then(u=>l(null,u)).catch(l):l(null,d)}catch(d){l(d)}return}return c(e,n,l)}prepareLoading(e,n){let r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},i=arguments.length>3?arguments[3]:void 0;if(!this.backend)return this.logger.warn("No backend was added via i18next.use. Will not load resources."),i&&i();q(e)&&(e=this.languageUtils.toResolveHierarchy(e)),q(n)&&(n=[n]);const o=this.queueLoad(e,n,r,i);if(!o.toLoad.length)return o.pending.length||i(),null;o.toLoad.forEach(a=>{this.loadOne(a)})}load(e,n,r){this.prepareLoading(e,n,{},r)}reload(e,n,r){this.prepareLoading(e,n,{reload:!0},r)}loadOne(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"";const r=e.split("|"),i=r[0],o=r[1];this.read(i,o,"read",void 0,void 0,(a,l)=>{a&&this.logger.warn(`${n}loading namespace ${o} for language ${i} failed`,a),!a&&l&&this.logger.log(`${n}loaded namespace ${o} for language ${i}`,l),this.loaded(e,a,l)})}saveMissing(e,n,r,i,o){let a=arguments.length>5&&arguments[5]!==void 0?arguments[5]:{},l=arguments.length>6&&arguments[6]!==void 0?arguments[6]:()=>{};if(this.services.utils&&this.services.utils.hasLoadedNamespace&&!this.services.utils.hasLoadedNamespace(n)){this.logger.warn(`did not save key "${r}" as the namespace "${n}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");return}if(!(r==null||r==="")){if(this.backend&&this.backend.create){const c={...a,isUpdate:o},d=this.backend.create.bind(this.backend);if(d.length<6)try{let u;d.length===5?u=d(e,n,r,i,c):u=d(e,n,r,i),u&&typeof u.then=="function"?u.then(h=>l(null,h)).catch(l):l(null,u)}catch(u){l(u)}else d(e,n,r,i,l,c)}!e||!e[0]||this.store.addResource(e[0],n,r,i)}}}const vc=()=>({debug:!1,initImmediate:!0,ns:["translation"],defaultNS:["translation"],fallbackLng:["dev"],fallbackNS:!1,supportedLngs:!1,nonExplicitSupportedLngs:!1,load:"all",preload:!1,simplifyPluralSuffix:!0,keySeparator:".",nsSeparator:":",pluralSeparator:"_",contextSeparator:"_",partialBundledLanguages:!1,saveMissing:!1,updateMissing:!1,saveMissingTo:"fallback",saveMissingPlurals:!0,missingKeyHandler:!1,missingInterpolationHandler:!1,postProcess:!1,postProcessPassResolved:!1,returnNull:!1,returnEmptyString:!0,returnObjects:!1,joinArrays:!1,returnedObjectHandler:!1,parseMissingKeyHandler:!1,appendNamespaceToMissingKey:!1,appendNamespaceToCIMode:!1,overloadTranslationOptionHandler:t=>{let e={};if(typeof t[1]=="object"&&(e=t[1]),q(t[1])&&(e.defaultValue=t[1]),q(t[2])&&(e.tDescription=t[2]),typeof t[2]=="object"||typeof t[3]=="object"){const n=t[3]||t[2];Object.keys(n).forEach(r=>{e[r]=n[r]})}return e},interpolation:{escapeValue:!0,format:t=>t,prefix:"{{",suffix:"}}",formatSeparator:",",unescapePrefix:"-",nestingPrefix:"$t(",nestingSuffix:")",nestingOptionsSeparator:",",maxReplaces:1e3,skipOnVariables:!0}}),bc=t=>(q(t.ns)&&(t.ns=[t.ns]),q(t.fallbackLng)&&(t.fallbackLng=[t.fallbackLng]),q(t.fallbackNS)&&(t.fallbackNS=[t.fallbackNS]),t.supportedLngs&&t.supportedLngs.indexOf("cimode")<0&&(t.supportedLngs=t.supportedLngs.concat(["cimode"])),t),Ui=()=>{},Hx=t=>{Object.getOwnPropertyNames(Object.getPrototypeOf(t)).forEach(n=>{typeof t[n]=="function"&&(t[n]=t[n].bind(t))})};class si extends qs{constructor(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=arguments.length>1?arguments[1]:void 0;if(super(),this.options=bc(e),this.services={},this.logger=It,this.modules={external:[]},Hx(this),n&&!this.isInitialized&&!e.isClone){if(!this.options.initImmediate)return this.init(e,n),this;setTimeout(()=>{this.init(e,n)},0)}}init(){var e=this;let n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=arguments.length>1?arguments[1]:void 0;this.isInitializing=!0,typeof n=="function"&&(r=n,n={}),!n.defaultNS&&n.defaultNS!==!1&&n.ns&&(q(n.ns)?n.defaultNS=n.ns:n.ns.indexOf("translation")<0&&(n.defaultNS=n.ns[0]));const i=vc();this.options={...i,...this.options,...bc(n)},this.options.compatibilityAPI!=="v1"&&(this.options.interpolation={...i.interpolation,...this.options.interpolation}),n.keySeparator!==void 0&&(this.options.userDefinedKeySeparator=n.keySeparator),n.nsSeparator!==void 0&&(this.options.userDefinedNsSeparator=n.nsSeparator);const o=u=>u?typeof u=="function"?new u:u:null;if(!this.options.isClone){this.modules.logger?It.init(o(this.modules.logger),this.options):It.init(null,this.options);let u;this.modules.formatter?u=this.modules.formatter:typeof Intl<"u"&&(u=Ux);const h=new gc(this.options);this.store=new fc(this.options.resources,this.options);const p=this.services;p.logger=It,p.resourceStore=this.store,p.languageUtils=h,p.pluralResolver=new Dx(h,{prepend:this.options.pluralSeparator,compatibilityJSON:this.options.compatibilityJSON,simplifyPluralSuffix:this.options.simplifyPluralSuffix}),u&&(!this.options.interpolation.format||this.options.interpolation.format===i.interpolation.format)&&(p.formatter=o(u),p.formatter.init(p,this.options),this.options.interpolation.format=p.formatter.format.bind(p.formatter)),p.interpolator=new Mx(this.options),p.utils={hasLoadedNamespace:this.hasLoadedNamespace.bind(this)},p.backendConnector=new zx(o(this.modules.backend),p.resourceStore,p,this.options),p.backendConnector.on("*",function(m){for(var x=arguments.length,y=new Array(x>1?x-1:0),k=1;k<x;k++)y[k-1]=arguments[k];e.emit(m,...y)}),this.modules.languageDetector&&(p.languageDetector=o(this.modules.languageDetector),p.languageDetector.init&&p.languageDetector.init(p,this.options.detection,this.options)),this.modules.i18nFormat&&(p.i18nFormat=o(this.modules.i18nFormat),p.i18nFormat.init&&p.i18nFormat.init(this)),this.translator=new us(this.services,this.options),this.translator.on("*",function(m){for(var x=arguments.length,y=new Array(x>1?x-1:0),k=1;k<x;k++)y[k-1]=arguments[k];e.emit(m,...y)}),this.modules.external.forEach(m=>{m.init&&m.init(this)})}if(this.format=this.options.interpolation.format,r||(r=Ui),this.options.fallbackLng&&!this.services.languageDetector&&!this.options.lng){const u=this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);u.length>0&&u[0]!=="dev"&&(this.options.lng=u[0])}!this.services.languageDetector&&!this.options.lng&&this.logger.warn("init: no languageDetector is used and no lng is defined"),["getResource","hasResourceBundle","getResourceBundle","getDataByLanguage"].forEach(u=>{this[u]=function(){return e.store[u](...arguments)}}),["addResource","addResources","addResourceBundle","removeResourceBundle"].forEach(u=>{this[u]=function(){return e.store[u](...arguments),e}});const c=Hr(),d=()=>{const u=(h,p)=>{this.isInitializing=!1,this.isInitialized&&!this.initializedStoreOnce&&this.logger.warn("init: i18next is already initialized. You should call init just once!"),this.isInitialized=!0,this.options.isClone||this.logger.log("initialized",this.options),this.emit("initialized",this.options),c.resolve(p),r(h,p)};if(this.languages&&this.options.compatibilityAPI!=="v1"&&!this.isInitialized)return u(null,this.t.bind(this));this.changeLanguage(this.options.lng,u)};return this.options.resources||!this.options.initImmediate?d():setTimeout(d,0),c}loadResources(e){let r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:Ui;const i=q(e)?e:this.language;if(typeof e=="function"&&(r=e),!this.options.resources||this.options.partialBundledLanguages){if(i&&i.toLowerCase()==="cimode"&&(!this.options.preload||this.options.preload.length===0))return r();const o=[],a=l=>{if(!l||l==="cimode")return;this.services.languageUtils.toResolveHierarchy(l).forEach(d=>{d!=="cimode"&&o.indexOf(d)<0&&o.push(d)})};i?a(i):this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach(c=>a(c)),this.options.preload&&this.options.preload.forEach(l=>a(l)),this.services.backendConnector.load(o,this.options.ns,l=>{!l&&!this.resolvedLanguage&&this.language&&this.setResolvedLanguage(this.language),r(l)})}else r(null)}reloadResources(e,n,r){const i=Hr();return typeof e=="function"&&(r=e,e=void 0),typeof n=="function"&&(r=n,n=void 0),e||(e=this.languages),n||(n=this.options.ns),r||(r=Ui),this.services.backendConnector.reload(e,n,o=>{i.resolve(),r(o)}),i}use(e){if(!e)throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");if(!e.type)throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");return e.type==="backend"&&(this.modules.backend=e),(e.type==="logger"||e.log&&e.warn&&e.error)&&(this.modules.logger=e),e.type==="languageDetector"&&(this.modules.languageDetector=e),e.type==="i18nFormat"&&(this.modules.i18nFormat=e),e.type==="postProcessor"&&wh.addPostProcessor(e),e.type==="formatter"&&(this.modules.formatter=e),e.type==="3rdParty"&&this.modules.external.push(e),this}setResolvedLanguage(e){if(!(!e||!this.languages)&&!(["cimode","dev"].indexOf(e)>-1))for(let n=0;n<this.languages.length;n++){const r=this.languages[n];if(!(["cimode","dev"].indexOf(r)>-1)&&this.store.hasLanguageSomeTranslations(r)){this.resolvedLanguage=r;break}}}changeLanguage(e,n){var r=this;this.isLanguageChangingTo=e;const i=Hr();this.emit("languageChanging",e);const o=c=>{this.language=c,this.languages=this.services.languageUtils.toResolveHierarchy(c),this.resolvedLanguage=void 0,this.setResolvedLanguage(c)},a=(c,d)=>{d?(o(d),this.translator.changeLanguage(d),this.isLanguageChangingTo=void 0,this.emit("languageChanged",d),this.logger.log("languageChanged",d)):this.isLanguageChangingTo=void 0,i.resolve(function(){return r.t(...arguments)}),n&&n(c,function(){return r.t(...arguments)})},l=c=>{!e&&!c&&this.services.languageDetector&&(c=[]);const d=q(c)?c:this.services.languageUtils.getBestMatchFromCodes(c);d&&(this.language||o(d),this.translator.language||this.translator.changeLanguage(d),this.services.languageDetector&&this.services.languageDetector.cacheUserLanguage&&this.services.languageDetector.cacheUserLanguage(d)),this.loadResources(d,u=>{a(u,d)})};return!e&&this.services.languageDetector&&!this.services.languageDetector.async?l(this.services.languageDetector.detect()):!e&&this.services.languageDetector&&this.services.languageDetector.async?this.services.languageDetector.detect.length===0?this.services.languageDetector.detect().then(l):this.services.languageDetector.detect(l):l(e),i}getFixedT(e,n,r){var i=this;const o=function(a,l){let c;if(typeof l!="object"){for(var d=arguments.length,u=new Array(d>2?d-2:0),h=2;h<d;h++)u[h-2]=arguments[h];c=i.options.overloadTranslationOptionHandler([a,l].concat(u))}else c={...l};c.lng=c.lng||o.lng,c.lngs=c.lngs||o.lngs,c.ns=c.ns||o.ns,c.keyPrefix!==""&&(c.keyPrefix=c.keyPrefix||r||o.keyPrefix);const p=i.options.keySeparator||".";let m;return c.keyPrefix&&Array.isArray(a)?m=a.map(x=>`${c.keyPrefix}${p}${x}`):m=c.keyPrefix?`${c.keyPrefix}${p}${a}`:a,i.t(m,c)};return q(e)?o.lng=e:o.lngs=e,o.ns=n,o.keyPrefix=r,o}t(){return this.translator&&this.translator.translate(...arguments)}exists(){return this.translator&&this.translator.exists(...arguments)}setDefaultNamespace(e){this.options.defaultNS=e}hasLoadedNamespace(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(!this.isInitialized)return this.logger.warn("hasLoadedNamespace: i18next was not initialized",this.languages),!1;if(!this.languages||!this.languages.length)return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty",this.languages),!1;const r=n.lng||this.resolvedLanguage||this.languages[0],i=this.options?this.options.fallbackLng:!1,o=this.languages[this.languages.length-1];if(r.toLowerCase()==="cimode")return!0;const a=(l,c)=>{const d=this.services.backendConnector.state[`${l}|${c}`];return d===-1||d===0||d===2};if(n.precheck){const l=n.precheck(this,a);if(l!==void 0)return l}return!!(this.hasResourceBundle(r,e)||!this.services.backendConnector.backend||this.options.resources&&!this.options.partialBundledLanguages||a(r,e)&&(!i||a(o,e)))}loadNamespaces(e,n){const r=Hr();return this.options.ns?(q(e)&&(e=[e]),e.forEach(i=>{this.options.ns.indexOf(i)<0&&this.options.ns.push(i)}),this.loadResources(i=>{r.resolve(),n&&n(i)}),r):(n&&n(),Promise.resolve())}loadLanguages(e,n){const r=Hr();q(e)&&(e=[e]);const i=this.options.preload||[],o=e.filter(a=>i.indexOf(a)<0&&this.services.languageUtils.isSupportedCode(a));return o.length?(this.options.preload=i.concat(o),this.loadResources(a=>{r.resolve(),n&&n(a)}),r):(n&&n(),Promise.resolve())}dir(e){if(e||(e=this.resolvedLanguage||(this.languages&&this.languages.length>0?this.languages[0]:this.language)),!e)return"rtl";const n=["ar","shu","sqr","ssh","xaa","yhd","yud","aao","abh","abv","acm","acq","acw","acx","acy","adf","ads","aeb","aec","afb","ajp","apc","apd","arb","arq","ars","ary","arz","auz","avl","ayh","ayl","ayn","ayp","bbz","pga","he","iw","ps","pbt","pbu","pst","prp","prd","ug","ur","ydd","yds","yih","ji","yi","hbo","men","xmn","fa","jpr","peo","pes","prs","dv","sam","ckb"],r=this.services&&this.services.languageUtils||new gc(vc());return n.indexOf(r.getLanguagePartFromCode(e))>-1||e.toLowerCase().indexOf("-arab")>1?"rtl":"ltr"}static createInstance(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=arguments.length>1?arguments[1]:void 0;return new si(e,n)}cloneInstance(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:Ui;const r=e.forkResourceStore;r&&delete e.forkResourceStore;const i={...this.options,...e,isClone:!0},o=new si(i);return(e.debug!==void 0||e.prefix!==void 0)&&(o.logger=o.logger.clone(e)),["store","services","language"].forEach(l=>{o[l]=this[l]}),o.services={...this.services},o.services.utils={hasLoadedNamespace:o.hasLoadedNamespace.bind(o)},r&&(o.store=new fc(this.store.data,i),o.services.resourceStore=o.store),o.translator=new us(o.services,i),o.translator.on("*",function(l){for(var c=arguments.length,d=new Array(c>1?c-1:0),u=1;u<c;u++)d[u-1]=arguments[u];o.emit(l,...d)}),o.init(i,n),o.translator.options=i,o.translator.backendConnector.services.utils={hasLoadedNamespace:o.hasLoadedNamespace.bind(o)},o}toJSON(){return{options:this.options,store:this.store,language:this.language,languages:this.languages,resolvedLanguage:this.resolvedLanguage}}}const ze=si.createInstance();ze.createInstance=si.createInstance;ze.createInstance;ze.dir;ze.init;ze.loadResources;ze.reloadResources;ze.use;ze.changeLanguage;ze.getFixedT;ze.t;ze.exists;ze.setDefaultNamespace;ze.hasLoadedNamespace;ze.loadNamespaces;ze.loadLanguages;const Vx="Sign In",Wx="Sign Out",qx="Orders",Kx="Language",Gx="Loading",Zx="Retry",Yx="Cancel",Jx="Get early access",Xx="Account Menu",Qx="Skip to main content",ey="SenditGo home",ty="Toggle theme",ny="Clear form",ry={shipper:{label:"Shipper",hint:"Create, import and track your orders"},carrier:{label:"Carrier",hint:"SenditGo Carrier fleet console",login:"Carrier login"},consignee:{label:"Consignee",hint:"Sign in to SenditGo Consignee",login:"Consignee login"}},iy="Carrier login",sy={signIn:Vx,signOut:Wx,orders:qx,language:Kx,loading:Gx,retry:Zx,cancel:Yx,getEarlyAccess:Jx,accountMenu:Xx,skipToContent:Qx,brandHome:ey,toggleTheme:ty,clearForm:ny,loginRole:ry,carrierLogin:iy},oy={eyebrow:"Tenant Portal"},ay={ariaLabel:"Platform Navigation",platform:"Platform",groups:{operations:"Operations",finance:"Finance",admin:"Admin"},orders:"Orders",createOrder:"Create Order",importOrders:"Import Orders",billing:"Billing",usersRoles:"Users & Roles"},ly={title:"Sign in to {{brand}}",lead:"Track orders, create shipments, and manage your team.",mobileLabel:"Mobile Number",mobilePlaceholder:"412 345 678",sendCode:"Send Code",otpLabel:"Verification Code",otpHint:"Enter the 6-digit code sent to {{phone}}.",verify:"Verify & Sign In",resend:"Resend Code",changeNumber:"Change Number",invalidPhone:"Enter a valid mobile number.",invalidOtp:"Enter the 6-digit code.",otpFailed:"That code didn't match. Check it and try again.",sendFailed:"We couldn't send the code. Try again in a moment.",loginFailed:"Sign-in failed. Try again.",devSignIn:"Dev Sign-In (Mock)"},cy={title:"Orders",lead:"Find shipments, review status, and open the tracking detail without leaving the platform.",searchLabel:"Search",searchPlaceholder:"Order ID",statusLabel:"Status",allStatuses:"All statuses",applyFilters:"Apply",clearFilters:"Clear",colOrderId:"Order ID",colRoute:"Route",colCreated:"Created",colPackages:"Packages",colStatus:"Status",colActions:"Actions",viewDetails:"View",empty:"No orders match this view.",loadFailed:"We couldn't load your orders.",showingRange:"Showing {{from}}-{{to}} of {{total}}",prevPage:"Previous",nextPage:"Next",detailTitle:"Order {{id}}",detailLead:"Tracking detail, contact handoff, driver assignment, and package state.",detailLoadFailed:"We couldn't load this order.",backToOrders:"Back to orders",sender:"Sender",recipient:"Recipient",timeline:"Timeline",driver:"Driver",comment:"Comment",packagesTitle:"Packages",packageId:"Package ID",packageSize:"Size",packageWeight:"Weight",packagePrice:"Price",packageAbbrev:"pkgs",notAssigned:"Not assigned",none:"None",routeTo:"to",emptyFiltered:"No orders match these filters.",pickup:"Pickup",delivery:"Delivery",timezone:"Timezone",sizeCm:"{{length}} x {{width}} x {{height}} cm",weightKg:"{{weight}} kg"},dy={title:"Create Order",lead:"Prepare a shipment draft with sender, recipient, package, and delivery notes.",sectionContact:"Contact Details",sectionPackage:"Package",senderName:"Sender Name",senderAddress:"Sender Address",senderMobile:"Sender Mobile",senderPostcode:"Sender Postcode",recipientName:"Recipient Name",recipientAddress:"Recipient Address",recipientMobile:"Recipient Mobile",recipientPostcode:"Recipient Postcode",packages:"Packages",weight:"Weight (kg)",reference:"Reference",notes:"Driver Notes",prepareDraft:"Prepare Draft",draftReady:"Your draft is complete and validated.",required:"Complete sender, recipient, addresses, and at least one package.",backendNotice:"Online order creation is coming soon. You can prepare and validate a draft here today."},uy={title:"Import Orders",lead:"Upload a fleet-template CSV to open a preview session. Commit is not live yet.",uploadLabel:"CSV File",chooseFile:"Choose file",downloadTemplate:"Download template",columnsTitle:"Template",columnsBody:"Use the fleet import template (invoice, customer, sender and recipient address parts, SKU, qty, weight, and size). A 6-column file will not open a session.",previewTitle:"Preview session",sessionTitle:"Session {{id}}",sessionFile:"{{name}}",sessionCounts:"{{valid}} valid · {{invalid}} invalid · {{total}} rows",rowsParsed:"{{count}} row parsed",rowsParsed_other:"{{count}} rows parsed",backendNotice:"Online batch import is not live yet. Upload opens a mock preview session from the fleet CSV template — it does not create orders or price them.",previewEmpty:"Upload a fleet-template CSV to open a preview session.",noRows:"That file has no order rows. Add at least one row below the header and try again.",missingColumns:"The file is missing required columns: {{columns}}.",parseFailed:"We couldn't read that file. Export it as CSV and try again.",fileFormat:"Use a .csv exported from the fleet template.",uploadFailed:"We couldn't open a preview session. Try again.",templateFailed:"We couldn't download the template. Try again.",jobMissing:"That preview session is no longer available. Upload the file again.",clearSession:"Clear session",filterAll:"All",filterValid:"Valid",filterInvalid:"Invalid",colInvoice:"Invoice",colRoute:"Route",colPickup:"Pickup",colDelivery:"Delivery",colQty:"Qty",colWeight:"Weight",colReason:"Reason",rowValid:"Valid",rowInvalid:"Invalid"},hy={title:"Users & Roles",lead:"Manage who can sign in to the portal and what each role can do.",usersTitle:"Users",name:"Name",email:"Email",role:"Role",status:"Status",actions:"Actions",active:"Active",inactive:"Inactive",you:"You",usersEmpty:"No users yet — add your first teammate.",usersLoadFailed:"We couldn't load users.",editUser:"Edit",saveUser:"Save",userUpdated:"{{name}}'s role is now {{role}}.",userUpdateFailed:"We couldn't update that user. Try again.",addUserTitle:"Add User",addUser:"Add User",addUserRequired:"Enter a name and pick a role.",addUserSuccess:"{{name}} has been added.",addUserFailed:"We couldn't add that user. Try again.",rolesTitle:"Roles",permissions:"Permissions",members:"Members",rolesEmpty:"No roles yet — create your first role.",rolesLoadFailed:"We couldn't load roles.",createRole:"Create Role",editRole:"Edit",deleteRole:"Delete",deleteConfirm:"Delete this role?",confirmDelete:"Confirm Delete",roleDeleted:"Role deleted.",deleteFailed:"We couldn't delete that role. Try again.",deleteBlocked_one:"Reassign {{count}} user before deleting this role.",deleteBlocked_other:"Reassign {{count}} users before deleting this role.",systemRole:"Built-in",roleFormCreateTitle:"Create Role",roleFormEditTitle:"Edit Role",roleFormLead:"Name the role and choose what it can do.",roleName:"Role Name",roleFormRequired:"Enter a role name and pick at least one permission.",roleFormSaveFailed:"We couldn't save the role. Try again.",roleFormLoadFailed:"We couldn't load that role.",roleFormNotFound:"This role was not found.",backToAdmin:"Back to Users & Roles",saveChanges:"Save Changes",groupOrders:"Orders",groupUsers:"Users",groupRoles:"Roles",selectRole:"Select a role",rolesUnavailable:"We couldn't load roles for selection.",roleFormSystem:"Built-in roles can't be edited.",invitePhone:"Mobile Number",pending:"Pending",resend:"Resend",revoke:"Revoke",suspend:"Suspend",reactivate:"Reactivate",suspended:"Suspended",activityTitle:"Activity",audit:{roleChanged:"{{actor}} changed {{target}}'s role to {{role}}",suspended:"{{actor}} suspended {{target}}",reactivated:"{{actor}} reactivated {{target}}",invited:"{{actor}} invited {{phone}} as {{role}}",inviteRevoked:"{{actor}} revoked the invite for {{phone}}",inviteResent:"{{actor}} resent the invite to {{phone}}",roleCreated:"{{actor}} created the role {{role}}",roleUpdated:"{{actor}} updated the role {{role}}",roleDeleted:"{{actor}} deleted the role {{role}}"},lastOwnerBlock:"You're the only owner. Assign another owner first.",selfDemoteConfirm:"You'll lose {{capabilities}}.",scopeOwn:"My Orders",scopeCompany:"Company Orders",inviteSectionTitle:"Invite by Phone",sendInvite:"Send Invite",inviteRequired:"Enter a valid +61 mobile number and choose a role.",inviteSentNotice:"Invite sent to {{phone}}.",inviteSendFailed:"We couldn't send that invite. Try again.",inviteResendFailed:"We couldn't resend that invite. Try again.",inviteRevokeFailed:"We couldn't revoke that invite. Try again.",invitesLoadFailed:"We couldn't load pending invites.",invitesEmpty:"No pending invites.",expiresOn:"Expires"},py={title:"Billing & Payments",lead:"How your account is billed, and the payment methods we support.",methodsTitle:"Payment Methods",status:{available:"Available",pending:"Coming Soon"},methods:{"on-account":{name:"On Account / Invoice",body:"Orders placed in the portal are billed to your company account and settled by invoice — no payment step at order time."},"stripe-card":{name:"Card Payments via Stripe",body:"Pay for orders by card, processed by Stripe. The portal integration is prepared and switches on once the payment API and account keys are issued."}},howTitle:"How Card Payments Will Work",how:{secure:{title:"Card details stay with Stripe",body:"Card numbers are entered in Stripe-hosted secure fields (Stripe Elements) and never touch SenditGo servers, keeping PCI compliance scope with Stripe."},intent:{title:"The backend creates the payment",body:"For each payment, the SenditGo backend creates a Stripe PaymentIntent for the order total and hands the portal its client secret."},confirm:{title:"The portal confirms it",body:"The portal confirms the payment with the per-environment publishable key; bank verification (3-D Secure) is handled by Stripe automatically when required."},receipt:{title:"Receipts flow back to the order",body:"Stripe notifies the backend by webhook, and the payment status and receipt attach to the order in your history."}},readinessTitle:"Integration status:",readinessBody:"The portal side is prepared — provider registry, per-environment key slots, and this page. Card payments switch on when the backend payment API is live and the Stripe keys are configured; on-account billing continues unchanged either way."},fy={ord_ls:"View Orders",ord_add:"Create Order",ord_imp:"Batch Import Orders",ord_ls_own:"View Own Orders",ord_ls_sub:"View Team Orders",ord_ls_all:"View All Company Orders",perm_role_ls:"View Roles",perm_role_add:"Create Role",perm_role_edt:"Edit Role",perm_role_del:"Delete Role",perm_asst_ls:"View Users",perm_asst_add:"Add Users",perm_asst_edt:"Edit Users",perm_asst_blk:"Suspend / Reactivate Users"},my={owner:{name:"Owner",desc:"Full access — manage orders company-wide, invite and suspend teammates, and manage roles."},manager:{name:"Manager",desc:"Runs orders company-wide and manages the team; cannot change roles or permissions."},staff:{name:"Staff",desc:"Views and creates orders for their team; cannot manage users or roles."},viewer:{name:"Viewer",desc:"Read-only access to their own orders."},capabilities:{viewOrders:"View orders",createOrders:"Create orders",importOrders:"Import orders",companyOrders:"View company-wide orders",inviteMembers:"Invite members",suspendMembers:"Suspend members",manageRoles:"Manage roles"}},gy={common:oy,nav:ay,login:ly,orders:cy,createOrder:dy,importOrders:uy,admin:hy,billing:py,permissions:fy,roles:my},xy={1:"Payment pending",2:"To be scheduled",3:"Awaiting pickup",4:"In transit- supplier to fulfilment center",5:"In fulfilment center",6:"In transit- fulfilment center to customer",7:"Arrived at customer fulfilment center",8:"In transit",9:"Canceled",10:"Delivered",11:"Delivered & Signed",12:"Delivered with Exceptions",13:"Completed",14:"Full cancellation",15:"Complete Manually",16:"Delete Pending Confirmation"},yy={1:"Param Invalid.",2:"Param Required.",3:"Firebase Conn Error.",4:"Phone Number Required.",5:"Account Data Not Exist.",6:"Parse Error.",7:"Param Format Error.",8:"Email Or Password Not Correct.",9:"No Permission.",10:"Role Permission Name Duplicate.",11:"Role Permission Not Exist.",12:"Mobile Had Been Registered.",13:"Email Had Been Registered.",14:"Confirm Password Is Not Correct.",15:"Delivery Not Found.",16:"Delivery Duplicate Signature.",17:"Duplicate System Setting Keyword.",18:"Duplicate Chatroom Service Score.",19:"Chat Partner Haven'T Joined The Chatroom.",20:"Company/Fleet Is Not Exist.",21:"The Chatroom Has Reached The Maximum.",22:"Account Hasn'T Review Data.",23:"Record Not Found.",24:"Abnormal Account.",25:"Delivery Duplicate Score.",26:"Ip Format Error.",27:"Fleet Code Not Exist.",28:"Account In Audit.",29:"Fleet Code Has Benn Used.",30:"Fleet Not Found.",31:"Company Not Found.",32:"Fleet Has Been Loaned.",33:"Account Already Exists.",34:"Vehicle Is Using.",35:"Vehicle Not Found.",36:"Warehouse Not Found.",37:"The Address Format Is Incorrect.",38:"The Warehouse Route Setting Is Incorrect.",39:"Salesorder Not Found.",40:"Company Code Is Already In Use.",41:"Department Does Not Exist.",42:"Account Has Been Disabled.",43:"Salesorder Packages Have Not Been Completed Yet.",44:"Order Repeat Rating.",45:"Package Does Not Exist.",46:"Fleet Company Information Not Found.",47:"Team Rental Record Does Not Exist.",48:"The Driver'S Time Zone Is Incorrectly Read.",49:"Converting Driver'S Time Zone Is Incorrect.",50:"Keyword Does Not Exist.",51:"The City Does Not Exist.",52:"Json Format Conversion Failed.",53:"Errchangeroledriver.",54:"Errchangerolefleetdriver.",55:"Erraccountnotactive.",56:"Wrong License Type.",57:"Errchangerolemember.",58:"Errchangerolecompanymember.",59:"Errsalesordernotwaitforpay.",60:"Errdeliveryidincorrect.",61:"Platform Not Exist.",62:"Delivery Signature Record Not Exist.",63:"Delivery Plan Not Exist.",64:"Could Not Retrieve Coordinates From Geocoding Apis.",65:"Failed To Create An Order In Toll Shipment Api.",66:"Audit Accounts Not Exist.",67:"Audit Data Incomplete Or Content Mismatch.",68:"Could Not Parse Audit Data From Register Or Update.",69:"Invalid Review Status Id.",70:"The Phone Number Has Been Registered On This Role..",71:"Scheduledatetype Id Not Exist.",72:"Booking Date Invalid.",73:"Self-Account Removal Is Not Allowed.",74:"Cannot Modify Delivery Plan: Execution Has Already Started.",75:"Driver Is Not Available: Either Not Found, Currently Busy, Or Inactive.",76:"Simulation Start Time Must Be At Least 15 Minutes Before Current Local Time.",77:"Simulation Details Not Exist.",78:"An Error Occurred During The Simulation Calculation Process.",79:"Simulation Is Currently In Progress.",80:"Failed To Activate Simulation Result.",81:"Simulation Has Already Been Assigned And Cannot Be Modified Further.",82:"No Drivers Have Bookings Scheduled For Date.",83:"This Location Is Currently Not Available For Booking.",84:"Operation Failed Because The Delivery Plan Has Been Deleted.",85:"Route Injection Details Not Exist.",86:"Route Injection Calculating Failed.",87:"Route Injection Details Is Not Applicable.",88:"Route Injection Has Not Been Subscribed Or Failed During Subscription.",89:"Route Injection Failed: Python Server Calculating Failed.",92:"This route has a pending warehouse return. Please wait for the driver to complete it before making changes.",93:"Permission denied",100:"Database connection error.",101:"Database Write Error.",134:"This account has already been deleted.",142:"The warehouse-return stop must stay last when reordering.",200:"Token Not Exist.",201:"Token Parse Failed.",202:"Token Invalid.",203:"Token Expired.",204:"Logged out due to login at another location.",300:"Redis Connection Error.",301:"Redis Write Error.",401:"File Open Error.",402:"File Write Error.",403:"File Decode Error.",404:"File Format Error.",405:"File Close Error.",406:"File Delete Error.",500:"Aws Credential Error.",501:"Upload File Failed.",600:"Recaptcha Failed.",601:"Geocoding Failed.",700:"Websocket Write Error.",701:"Websocket Conn Failed.",800:"Netsuite Request Failed.",801:"Netsuite Response Error.",900:"Rabbitmq Conn Failed.",901:"Rabbitmq Read Message Failed.",902:"Rabbitmq Publish Message Failed.",1e3:"Pyserver Conn Failed.",1001:"PyServer Route Failed",1002:"Calculate Delivery Fee Failed",2010:"Payment Not Exist",2011:"Payment Not Pending",3e3:"Partial Success"},vy={orderCreated:"Order Created",scheduled:"Scheduled",readyForPickup:"Ready for Pickup",inTransit:"In transit",delivered:"Delivered",completed:"Completed"},by={orderCreated:"Your order is confirmed and being prepared.",scheduled:"Your shipment is scheduled for pickup.",readyForPickup:"Your shipment is ready for pickup.",inTransit:"Your shipment is on its way.",delivered:"Your shipment has been delivered.",completed:"This shipment is complete.",exception:"Delivered — with an exception to review.",cancelled:"This shipment has been cancelled and will not be processed."},wy={orderCreated:"Order Created",packageReceived:"Package Received",packageReceivedInTransit:"Package Received - In Transit",pickedUpFromSender:"Picked Up from Sender",departedOriginCountry:"Departed Origin Country",customsProcessing:"Customs Processing",customsCleared:"Customs Cleared",departedHub:"Departed Hub",arrivedRegionalHub:"Arrived at Regional Hub",arrivedLocalFacility:"Arrived at Local Facility",outForDelivery:"In transit",outForDeliveryPartial:"In transit (partial shipment)",deliveredSigned:"Delivered & Signed",cancelledByCustomer:"Order Cancelled by Customer"},ky={badgeLabel_one:"{{count}} Exception",badgeLabel_other:"{{count}} Exceptions",delay:{reason:"This shipment has been rescheduled. The estimated delivery date may change."},failedAttempt:{reason:"A delivery attempt was unsuccessful."},addressProblem:{reason:"We couldn't confirm the delivery address for this shipment."},customsHold:{reason:"This shipment is on hold for a customs or compliance check."}},Sy={service:"Service",shipDate:"Ship Date",origin:"Origin",destination:"Destination",weight:"Weight",shipper:"Shipper",recipient:"Recipient",packages:"Packages",estimatedDelivery:"Estimated Delivery"},Ey={gateTitle:"Verify to See Full Details",gateBody:"Confirm the mobile number linked to this shipment to see recipient details and proof of delivery.",verifyButton:"Verify",verified:"Verified — showing full shipment details.",verifyFailed:"That code didn't match. Check it and try again.",linkExpired:"That verification link has expired. Request a new one to see full details.",linkUsed:"That verification link has already been used.",linkInvalid:"That verification link isn't valid for this shipment."},jy={title:"Travel History",colTime:"Time",colActivity:"Activity",colLocation:"Location",latest:"Latest",viewFullHistory:"View Full History",showLess:"Show Less"},_y={title:"Proof of Delivery",photoAlt:"Delivery photo",signedBy:"Signed by {{initial}}",photoUnavailable:"Delivery photo unavailable"},Ty={title:"Get Help",contactSupport:"Contact Support",startReturn:"Start a Return"},Iy={pageTitle:{entry:"Track a delivery — SenditGo",result:"Tracking result — SenditGo",consignee:"Track your delivery — SenditGo"},entry:{eyebrow:"Delivery tracking",title:"Track a delivery.",subtitle:"Enter your tracking number to see the latest delivery status. No account needed.",inputLabel:"Tracking number",placeholder:"Tracking number",submit:"Track",hint:"Tracking numbers are up to 9 letters and numbers, with no spaces or dashes.",submitBusy:"Tracking…",busyStatus:"Looking up your delivery…"},result:{back:"Track another delivery",title:"Tracking result.",subtitle:"Get the latest delivery status and tracking details for your shipment."},consignee:{eyebrow:"For recipients",title:"Track your delivery.",subtitle:"No account is required to see the current delivery status.",historyTitle:"Delivery history",historyToggle_one:"View details ({{count}} update)",historyToggle_other:"View details ({{count}} updates)",resultStatus:"{{status}}. {{label}}: {{value}}"},summary:{trackingNumber:"Tracking number",copy:"Copy tracking number",copied:"Tracking number copied",progress:"Delivery progress",copyFailed:"Couldn't copy. Select the tracking number to copy it."},chip:{cancelled:"Cancelled"},milestone:{orderCreated:"Order created",pickedUp:"Picked up",awaitingPickup:"Awaiting pickup",inTransit:"In transit",delivered:"Delivered",preparing:"Preparing"},milestoneState:{done:"completed",current:"current step",future:"not started"},eta:{label:"Estimated delivery",deliveredLabel:"Delivered",cancelledLabel:"Cancelled",today:"Today",tomorrow:"Tomorrow",toBeConfirmed:"To be confirmed",toBeConfirmedNote:"We'll show a date once the delivery is scheduled.",cancelledNote:"This delivery was cancelled and will not arrive.",todayAM:"This morning",todayPM:"This afternoon",tomorrowAM:"Tomorrow morning",tomorrowPM:"Tomorrow afternoon",dayAM:"{{day}}, morning",dayPM:"{{day}}, afternoon",previouslyExpected:"Previously expected {{date}}"},latest:{label:"Latest update",none:"No updates yet"},activity:{order_created:"Order created",scheduled:"Delivery scheduled",picked_up:"Picked up",arrived:"Arrived at destination",signed:"Delivery signed for",completed:"Delivery completed",rescheduled:"Delivery rescheduled",item_exception:"Item issue reported",cancelled:"Order cancelled"},details:{title:"Delivery details",trackingNumber:"Tracking number",shipDate:"Ship date",carrier:"Carrier",origin:"Origin",destination:"Destination",packages:"Packages",proof:"Proof of delivery",notShipped:"Not shipped yet",packageCount_one:"{{count}} package",packageCount_other:"{{count}} packages",affected_one:"{{count}} affected by an issue",affected_other:"{{count}} affected by an issue",proofType:{signature:"Signed for on delivery",contactless:"Contactless delivery",qrcode:"Confirmed by QR scan"}},history:{title:"Tracking history",date:"Date & time",activity:"Activity",location:"Location",empty:"No tracking updates yet."},exceptions:{title:"Delivery updates",rescheduled_one:"Delivery was rescheduled.",rescheduled_other:"Delivery was rescheduled {{count}} times.",items_missing:"Some items were reported missing.",items_damaged:"Some items were reported damaged.",wrong_delivery:"An item was reported as delivered to the wrong place.",cancelled:"The delivery was cancelled.",help:"Questions about this delivery? Our support team can help.",contact:"Contact support"},help:{title:"Need help?",body:"If you have any questions about this delivery, our team is here to help.",contact:"Contact support"},error:{format:"Check the tracking number. It should be up to 9 letters and numbers, with no spaces or dashes.",notFound:"We couldn't find a delivery with that tracking number. Check the number and try again.",rateLimited:"Too many lookups in a short time. Wait a minute, then try again.",unavailable:"Tracking is unavailable right now. Please try again shortly.",retry:"Try again",loading:"Loading delivery status"},nextStop:{public:{eyebrowLive:"Live map · next stop",eyebrowNext:"This address is the next stop",title:"The driver is on the way",mapRegion:"Map of the driver approaching the delivery address",mapUnavailable:"Map unavailable. The arrival time is shown here."},receiver:{eyebrowLive:"Live map · you're next",eyebrowNext:"You're the next stop",title:"Your driver is on the way",mapRegion:"Map of your driver approaching your delivery address",mapUnavailable:"Map unavailable. Your arrival time is shown here."},liveLocation:"Live location",etaMinutes_one:"About {{count}} minute away",etaMinutes_other:"About {{count}} minutes away",etaSoon:"Arriving soon",updatedNow:"Location updated just now",updated_one:"Location updated {{count}} minute ago",updated_other:"Location updated {{count}} minutes ago",stale_one:"Live location paused · last update {{count}} minute ago",stale_other:"Live location paused · last update {{count}} minutes ago",unavailable:"Live location is unavailable right now.",ended:"Live location has ended for this delivery.",errorRefused:"Live location is unavailable right now.",errorFailed:"Couldn't load the live location.",rateLimited:"Too many requests. Wait a minute, then try again.",retry:"Try again",sample:"Sample location · not a real driver",recenter:"Recenter"}},Ry={step:vy,headline:by,activity:wy,exception:ky,facts:Sy,tier2:Ey,timeline:jy,pod:_y,help:Ty,guest:Iy},xa=["en"],Cy={en:"EN"},Ay=(()=>{try{const t=localStorage.getItem("lang");return t&&xa.includes(t)?t:"en"}catch{return"en"}})();ze.use(ax).init({lng:Ay,fallbackLng:"en",interpolation:{escapeValue:!1},resources:{en:{common:sy,portal:gy,statusCode:yy,salesOrderStatusId:xy,tracking:Ry}}});function Oy(t){ze.changeLanguage(t);try{localStorage.setItem("lang",t)}catch{}}const wc=t=>{let e;const n=new Set,r=(d,u)=>{const h=typeof d=="function"?d(e):d;if(!Object.is(h,e)){const p=e;e=u??(typeof h!="object"||h===null)?h:Object.assign({},e,h),n.forEach(m=>m(e,p))}},i=()=>e,l={setState:r,getState:i,getInitialState:()=>c,subscribe:d=>(n.add(d),()=>n.delete(d))},c=e=t(r,i,l);return l},Py=(t=>t?wc(t):wc),Ny=t=>t;function Ly(t,e=Ny){const n=W.useSyncExternalStore(t.subscribe,W.useCallback(()=>e(t.getState()),[t,e]),()=>e(t.getInitialState()));return W.useDebugValue(n),n}const kc=t=>{const e=Py(t),n=r=>Ly(e,r);return Object.assign(n,e),n},$y=(t=>t?kc(t):kc);function Dy(t,e){let n;try{n=t()}catch{return}return{getItem:i=>{var o;const a=c=>c===null?null:JSON.parse(c,void 0),l=(o=n.getItem(i))!=null?o:null;return l instanceof Promise?l.then(a):a(l)},setItem:(i,o)=>n.setItem(i,JSON.stringify(o,void 0)),removeItem:i=>n.removeItem(i)}}const ya=t=>e=>{try{const n=t(e);return n instanceof Promise?n:{then(r){return ya(r)(n)},catch(r){return this}}}catch(n){return{then(r){return this},catch(r){return ya(r)(n)}}}},My=(t,e)=>(n,r,i)=>{let o={storage:Dy(()=>window.localStorage),partialize:k=>k,version:0,merge:(k,_)=>({..._,...k}),...e},a=!1,l=0;const c=new Set,d=new Set;let u=o.storage;if(!u)return t((...k)=>{console.warn(`[zustand persist middleware] Unable to update item '${o.name}', the given storage is currently unavailable.`),n(...k)},r,i);const h=()=>{const k=o.partialize({...r()});return u.setItem(o.name,{state:k,version:o.version})},p=i.setState;i.setState=(...k)=>(p(...k),h());const m=t((...k)=>(n(...k),h()),r,i);i.getInitialState=()=>m;let x;const y=()=>{var k,_;if(!u)return;const E=++l;a=!1,c.forEach(b=>{var I;return b((I=r())!=null?I:m)});const v=((_=o.onRehydrateStorage)==null?void 0:_.call(o,(k=r())!=null?k:m))||void 0;return ya(u.getItem.bind(u))(o.name).then(b=>{if(b)if(typeof b.version=="number"&&b.version!==o.version){if(o.migrate){const I=o.migrate(b.state,b.version);return I instanceof Promise?I.then(C=>[!0,C]):[!0,I]}console.error("State loaded from storage couldn't be migrated since no migrate function was provided")}else return[!1,b.state];return[!1,void 0]}).then(b=>{var I;if(E!==l)return;const[C,D]=b;if(x=o.merge(D,(I=r())!=null?I:m),n(x,!0),C)return h()}).then(()=>{E===l&&(v==null||v(r(),void 0),x=r(),a=!0,d.forEach(b=>b(x)))}).catch(b=>{E===l&&(v==null||v(void 0,b))})};return i.persist={setOptions:k=>{o={...o,...k},k.storage&&(u=k.storage)},clearStorage:()=>{++l,u==null||u.removeItem(o.name)},getOptions:()=>o,rehydrate:()=>y(),hasHydrated:()=>a,onHydrate:k=>(c.add(k),()=>{c.delete(k)}),onFinishHydration:k=>(d.add(k),()=>{d.delete(k)})},o.skipHydration||y(),x||m},Fy=My;function kh(t,e){return function(){return t.apply(e,arguments)}}const{toString:Uy}=Object.prototype,{getPrototypeOf:Gt}=Object,{iterator:Ei,toStringTag:Sh}=Symbol,Zt=(({hasOwnProperty:t})=>(e,n)=>t.call(e,n))(Object.prototype),Eh=t=>typeof t=="string"&&(t==="__proto__"||t==="constructor"||t==="prototype"),Ks=(t,e,n)=>t===Object.prototype||!n&&e===null,By=t=>{if(!Object.isExtensible(t))return!1;const e=Object.getOwnPropertyNames(t);return Object.getOwnPropertySymbols&&e.push(...Object.getOwnPropertySymbols(t)),e.every(n=>{if(Eh(n))return!1;const r=Object.getOwnPropertyDescriptor(t,n);return!!r&&r.configurable&&r.writable===!0})},rl=(t,e)=>{let n=t;const r=[];for(;n!=null;){if(r.indexOf(n)!==-1)return!1;r.push(n);const i=Gt(n);if(Ks(n,i,n===t))return!1;if(Zt(n,e))return!0;n=i}return!1},zy=(t,e)=>t!=null&&rl(t,e)?t[e]:void 0,Hy=t=>{if(t==null||typeof t!="object"&&typeof t!="function")return t;const e=Gt(t);if(e===null&&By(t))return t;const n=Object.create(null),r=Object.create(null),i=[];let o=t;for(;o!=null&&i.indexOf(o)===-1;){i.push(o);const a=o===t?e:Gt(o);if(Ks(o,a,o===t))break;const l=Object.getOwnPropertyNames(o);Object.getOwnPropertySymbols&&l.push(...Object.getOwnPropertySymbols(o));for(const c of l)Eh(c)||Zt(r,c)||(n[c]=t[c],r[c]=!0);o=a}return n},il=(t=>e=>{const n=Uy.call(e);return t[n]||(t[n]=n.slice(8,-1).toLowerCase())})(Object.create(null)),dt=t=>(t=t.toLowerCase(),e=>il(e)===t),Gs=t=>e=>typeof e===t,{isArray:Gn}=Array,Zn=Gs("undefined");function Cr(t){return t!==null&&!Zn(t)&&t.constructor!==null&&!Zn(t.constructor)&&et(t.constructor.isBuffer)&&t.constructor.isBuffer(t)}const jh=dt("ArrayBuffer");function Vy(t){let e;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?e=ArrayBuffer.isView(t):e=t&&t.buffer&&jh(t.buffer),e}const Wy=Gs("string"),et=Gs("function"),qy=Gs("number"),Ar=t=>t!==null&&typeof t=="object",Ky=t=>t===!0||t===!1,Qi=t=>{if(!Ar(t))return!1;const e=Gt(t);return(e===null||e===Object.prototype||Gt(e)===null)&&(Ks(t,e,!0)||!Zt(t,Sh)&&!Zt(t,Ei))},Gy=t=>{if(!Ar(t)||Cr(t))return!1;try{return Object.keys(t).length===0&&Object.getPrototypeOf(t)===Object.prototype}catch{return!1}},Zy=dt("Date"),Yy=dt("File"),Jy=t=>!!(t&&typeof t.uri<"u"),Xy=t=>t&&typeof t.getParts<"u",Qy=dt("Blob"),ev=dt("FileList"),tv=dt("Set"),nv=t=>Ar(t)&&et(t.pipe);function rv(){return typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}}const Sc=rv(),Ec=typeof Sc.FormData<"u"?Sc.FormData:void 0,iv=t=>{if(!t)return!1;if(Ec&&t instanceof Ec)return!0;const e=Gt(t);if(!e||e===Object.prototype||!et(t.append))return!1;const n=il(t);return n==="formdata"||n==="object"&&et(t.toString)&&t.toString()==="[object FormData]"},sv=dt("URLSearchParams"),[ov,av,lv,cv]=["ReadableStream","Request","Response","Headers"].map(dt),dv=t=>t.trim?t.trim():t.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function ji(t,e,{allOwnKeys:n=!1}={}){if(t===null||typeof t>"u")return;let r,i;if(typeof t!="object"&&(t=[t]),Gn(t))for(r=0,i=t.length;r<i;r++)e.call(null,t[r],r,t);else{if(Cr(t))return;const o=n?Object.getOwnPropertyNames(t):Object.keys(t),a=o.length;let l;for(r=0;r<a;r++)l=o[r],e.call(null,t[l],l,t)}}function uv(t,e){if(Cr(t))return null;e=e.toLowerCase();const n=Object.keys(t);let r=n.length,i;for(;r-- >0;)if(i=n[r],e===i.toLowerCase())return i;return null}const Un=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,_h=t=>!Zn(t)&&t!==Un;function va(...t){const{caseless:e,skipUndefined:n}=_h(this)&&this||{},r={},i=e?Object.create(null):null,o=(a,l)=>{if(l==="__proto__"||l==="constructor"||l==="prototype")return;let c=l;if(i&&typeof l=="string"){const u=l.toLowerCase(),h=i[u];h!==void 0&&Zt(r,h)?c=h:i[u]=l}const d=Zt(r,c)?r[c]:void 0;Qi(d)&&Qi(a)?r[c]=va(d,a):Qi(a)?r[c]=va({},a):Gn(a)?r[c]=a.slice():(!n||!Zn(a))&&(r[c]=a)};for(let a=0,l=t.length;a<l;a++){const c=t[a];if(!c||Cr(c)||(ji(c,o),typeof c!="object"||Gn(c)||!Object.getOwnPropertySymbols))continue;const d=Object.getOwnPropertySymbols(c);for(let u=0;u<d.length;u++){const h=d[u];Sv.call(c,h)&&o(c[h],h)}}return r}const hv=(t,e,n,{allOwnKeys:r}={})=>(ji(e,(i,o)=>{n&&et(i)?Object.defineProperty(t,o,{__proto__:null,value:kh(i,n),writable:!0,enumerable:!0,configurable:!0}):Object.defineProperty(t,o,{__proto__:null,value:i,writable:!0,enumerable:!0,configurable:!0})},{allOwnKeys:r}),t),pv=t=>(t.charCodeAt(0)===65279&&(t=t.slice(1)),t),fv=(t,e,n,r)=>{t.prototype=Object.create(e.prototype,r),Object.defineProperty(t.prototype,"constructor",{__proto__:null,value:t,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(t,"super",{__proto__:null,value:e.prototype}),n&&Object.assign(t.prototype,n)},mv=(t,e,n,r)=>{let i,o,a;const l={};if(e=e||{},t==null)return e;do{for(i=Object.getOwnPropertyNames(t),o=i.length;o-- >0;)a=i[o],(!r||r(a,t,e))&&!l[a]&&(e[a]=t[a],l[a]=!0);t=n!==!1&&Gt(t)}while(t&&(!n||n(t,e))&&t!==Object.prototype);return e},gv=(t,e,n)=>{t=String(t),(n===void 0||n>t.length)&&(n=t.length),n-=e.length;const r=t.indexOf(e,n);return r!==-1&&r===n},xv=t=>{if(!t)return null;if(Gn(t))return t;let e=t.length;if(!Number.isSafeInteger(e)||e<0||e>4294967295)return null;const n=new Set,r=new Set;let i=t;for(;i!=null&&n.size<e;){if(r.has(i))return null;r.add(i);const a=Gt(i);if(Ks(i,a,i===t))break;Object.getOwnPropertyNames(i).forEach(l=>{const c=+l;Number.isInteger(c)&&c>=0&&c<e&&String(c)===l&&Zt(i,l)&&n.add(c)}),i=a}if(n.size!==e)return null;const o=new Array(e);for(;e-- >0;)o[e]=t[e];return o},yv=(t=>e=>t&&e instanceof t)(typeof Uint8Array<"u"&&Gt(Uint8Array)),vv=(t,e)=>{const r=(t&&t[Ei]).call(t);let i;for(;(i=r.next())&&!i.done;){const o=i.value;e.call(t,o[0],o[1])}},bv=(t,e)=>{let n;const r=[];for(;(n=t.exec(e))!==null;)r.push(n);return r},wv=dt("HTMLFormElement"),kv=t=>t.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(n,r,i){return r.toUpperCase()+i}),{propertyIsEnumerable:Sv}=Object.prototype,Ev=dt("RegExp"),Th=(t,e)=>{const n=Object.getOwnPropertyDescriptors(t),r={};ji(n,(i,o)=>{let a;(a=e(i,o,t))!==!1&&(r[o]=a||i)}),Object.defineProperties(t,r)},jv=t=>{Th(t,(e,n)=>{if(et(t)&&["arguments","caller","callee"].includes(n))return!1;const r=t[n];if(et(r)){if(e.enumerable=!1,"writable"in e){e.writable=!1;return}e.set||(e.set=()=>{throw Error("Can not rewrite read-only method '"+n+"'")})}})},_v=(t,e)=>{const n={},r=i=>{i.forEach(o=>{n[o]=!0})};return Gn(t)?r(t):r(String(t).split(e)),n},Tv=()=>{},Iv=(t,e)=>t!=null&&Number.isFinite(t=+t)?t:e;function Rv(t){return!!(t&&et(t.append)&&t[Sh]==="FormData"&&t[Ei])}const Cv=t=>{const e=new WeakSet,n=r=>{if(Ar(r)){if(e.has(r))return;if(Cr(r))return r;if(!("toJSON"in r)){e.add(r);let i;if(tv(r)){i=[];for(const o of r){const a=n(o);!Zn(a)&&i.push(a)}}else i=Gn(r)?[]:{},ji(r,(o,a)=>{const l=n(o);!Zn(l)&&(i[a]=l)});return e.delete(r),i}}return r};return n(t)},Av=dt("AsyncFunction"),Ov=t=>t&&(Ar(t)||et(t))&&et(t.then)&&et(t.catch),Ih=((t,e)=>t?setImmediate:e?((n,r)=>(Un.addEventListener("message",({source:i,data:o})=>{i===Un&&o===n&&r.length&&r.shift()()},!1),i=>{r.push(i),Un.postMessage(n,"*")}))(`axios@${Math.random()}`,[]):n=>setTimeout(n))(typeof setImmediate=="function",et(Un.postMessage)),Pv=typeof queueMicrotask<"u"?queueMicrotask.bind(Un):typeof process<"u"&&process.nextTick||Ih,Rh=t=>t!=null&&et(t[Ei]),Nv=t=>t!=null&&rl(t,Ei)&&Rh(t),g={isArray:Gn,isArrayBuffer:jh,isBuffer:Cr,isFormData:iv,isArrayBufferView:Vy,isString:Wy,isNumber:qy,isBoolean:Ky,isObject:Ar,isPlainObject:Qi,isEmptyObject:Gy,isReadableStream:ov,isRequest:av,isResponse:lv,isHeaders:cv,isUndefined:Zn,isDate:Zy,isFile:Yy,isReactNativeBlob:Jy,isReactNative:Xy,isBlob:Qy,isRegExp:Ev,isFunction:et,isStream:nv,isURLSearchParams:sv,isTypedArray:yv,isFileList:ev,forEach:ji,merge:va,extend:hv,trim:dv,stripBOM:pv,inherits:fv,toFlatObject:mv,kindOf:il,kindOfTest:dt,endsWith:gv,toArray:xv,forEachEntry:vv,matchAll:bv,isHTMLForm:wv,hasOwnProperty:Zt,hasOwnProp:Zt,hasOwnInPrototypeChain:rl,getSafeProp:zy,toSafeFlatObject:Hy,reduceDescriptors:Th,freezeMethods:jv,toObjectSet:_v,toCamelCase:kv,noop:Tv,toFiniteNumber:Iv,findKey:uv,global:Un,isContextDefined:_h,isSpecCompliantForm:Rv,toJSONObject:Cv,isAsyncFn:Av,isThenable:Ov,setImmediate:Ih,asap:Pv,isIterable:Rh,isSafeIterable:Nv},Lv=g.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),$v=t=>{const e=Object.create(null);let n,r,i;return t&&t.split(`
`).forEach(function(a){i=a.indexOf(":"),n=a.substring(0,i).trim().toLowerCase(),r=a.substring(i+1).trim();const l=g.hasOwnProp(e,n);!n||l&&g.hasOwnProp(Lv,n)||(n==="set-cookie"?l?e[n].push(r):e[n]=[r]:e[n]=l?e[n]+", "+r:r)}),e};function Dv(t){let e=0,n=t.length;for(;e<n;){const r=t.charCodeAt(e);if(r!==9&&r!==32)break;e+=1}for(;n>e;){const r=t.charCodeAt(n-1);if(r!==9&&r!==32)break;n-=1}return e===0&&n===t.length?t:t.slice(e,n)}const Mv=new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+","g"),Fv=new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+","g");function sl(t,e){return g.isArray(t)?t.map(n=>sl(n,e)):Dv(String(t).replace(e,""))}const Uv=t=>sl(t,Mv),Bv=t=>sl(t,Fv);function Ch(t){const e=Object.create(null);return g.forEach(t.toJSON(),(n,r)=>{e[r]=Bv(n)}),e}const jc=Symbol("internals");function Vr(t){return t&&String(t).trim().toLowerCase()}function es(t){return t===!1||t==null?t:g.isArray(t)?t.map(es):Uv(String(t))}function zv(t){const e=Object.create(null),n=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let r;for(;r=n.exec(t);)e[r[1]]=r[2];return e}const Hv=/^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;function Eo(t){let e=0,n=t.length;for(;e<n;){const r=t.charCodeAt(e);if(r!==9&&r!==32)break;e+=1}for(;n>e;){const r=t.charCodeAt(n-1);if(r!==9&&r!==32)break;n-=1}return e===0&&n===t.length?t:t.slice(e,n)}function Vv(t){const e=t.length-1;if(e<1||t.charCodeAt(0)!==34||t.charCodeAt(e)!==34)return t;let n="";for(let r=1;r<e;r++){const i=t.charCodeAt(r);if(i===34||i===92&&(r+=1,r>=e))return t;n+=t[r]}return n}function Wv(t){const e=Object.create(null),n=String(t);let r=0,i=!1,o=!1;function a(l){const c=Eo(n.slice(r,l)),d=c.indexOf("=");if(d<1)return;const u=Eo(c.slice(0,d));if(!Hv.test(u))return;const h=u.toLowerCase();if(h==="__proto__"||h==="constructor"||h==="prototype")return;const p=Eo(c.slice(d+1));e[h]=Vv(p)}for(let l=0;l<n.length;l++){const c=n.charCodeAt(l);i?o?o=!1:c===92?o=!0:c===34&&(i=!1):c===34?i=!0:(c===44||c===59)&&(a(l),r=l+1)}return a(n.length),e}const qv=t=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(t.trim()),Kv="__Proto__",_c=t=>t==="__proto__"?Kv:t;function jo(t,e,n,r,i){if(g.isFunction(r))return r.call(t,e,n);if(i&&(e=n),!!g.isString(e)){if(g.isString(r))return e.indexOf(r)!==-1;if(g.isRegExp(r))return r.test(e)}}function Gv(t){return t.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(e,n,r)=>n.toUpperCase()+r)}function Zv(t,e){const n=g.toCamelCase(" "+e);["get","set","has"].forEach(r=>{Object.defineProperty(t,r+n,{__proto__:null,value:function(i,o,a){return this[r].call(this,e,i,o,a)},configurable:!0})})}let $e=class{constructor(e){e&&this.set(e)}set(e,n,r){const i=this;function o(l,c,d){const u=Vr(c);if(!u)return;const h=g.findKey(i,u);(!h||i[h]===void 0||d===!0||d===void 0&&i[h]!==!1)&&(i[_c(h||c)]=es(l))}const a=(l,c)=>g.forEach(l,(d,u)=>o(d,u,c));if(g.isPlainObject(e)||e instanceof this.constructor)a(e,n);else if(g.isString(e)&&(e=e.trim())&&!qv(e))a($v(e),n);else if(g.isObject(e)&&g.isSafeIterable(e)){let l=Object.create(null),c,d;for(const u of e){if(!g.isArray(u))throw new TypeError("Object iterator must return a key-value pair");d=u[0],g.hasOwnProp(l,d)?(c=l[d],l[d]=g.isArray(c)?[...c,u[1]]:[c,u[1]]):l[d]=u[1]}a(l,n)}else e!=null&&o(n,e,r);return this}get(e,n){if(e=Vr(e),e){const r=g.findKey(this,e);if(r){const i=this[r];if(!n)return i;if(n===!0)return zv(i);if(g.isFunction(n))return n.call(this,i,r);if(g.isRegExp(n))return n.exec(i);throw new TypeError("parser must be boolean|regexp|function")}}}has(e,n){if(e=Vr(e),e){const r=g.findKey(this,e);return!!(r&&this[r]!==void 0&&(!n||jo(this,this[r],r,n)))}return!1}delete(e,n){const r=this;let i=!1;function o(a){if(a=Vr(a),a){const l=g.findKey(r,a);l&&(!n||jo(r,r[l],l,n))&&(delete r[l],i=!0)}}return g.isArray(e)?e.forEach(o):o(e),i}clear(e){const n=Object.keys(this);let r=n.length,i=!1;for(;r--;){const o=n[r];(!e||jo(this,this[o],o,e,!0))&&(delete this[o],i=!0)}return i}normalize(e){const n=this,r=Object.create(null);return g.forEach(this,(i,o)=>{const a=g.findKey(r,o);if(a){n[a]=es(i),delete n[o];return}const l=_c(e?Gv(o):String(o).trim());l!==o&&delete n[o],n[l]=es(i),r[l]=!0}),this}concat(...e){return this.constructor.concat(this,...e)}toJSON(e){const n=Object.create(null);return g.forEach(this,(r,i)=>{r!=null&&r!==!1&&(n[i]=e&&g.isArray(r)?r.join(", "):r)}),n}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([e,n])=>e+": "+n).join(`
`)}getSetCookie(){const e=this.get("set-cookie");return g.isArray(e)?e:e==null||e===!1?[]:[e]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(e){return e instanceof this?e:new this(e)}static parseParameters(e){return Wv(e)}static concat(e,...n){const r=new this(e);return n.forEach(i=>r.set(i)),r}static accessor(e){const r=(this[jc]=this[jc]={accessors:{}}).accessors,i=this.prototype;function o(a){const l=Vr(a);r[l]||(Zv(i,a),r[l]=!0)}return g.isArray(e)?e.forEach(o):o(e),this}};$e.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);g.reduceDescriptors($e.prototype,({value:t},e)=>{let n=e[0].toUpperCase()+e.slice(1);return{get:()=>t,set(r){this[n]=r}}});g.freezeMethods($e);const hs="[REDACTED ****]";function Yv(t){if(g.hasOwnProp(t,"toJSON"))return!0;let e=Object.getPrototypeOf(t);for(;e&&e!==Object.prototype;){if(g.hasOwnProp(e,"toJSON"))return!0;e=Object.getPrototypeOf(e)}return!1}function Jv(t,e){const n=new Set(e.map(o=>String(o).toLowerCase())),r=[],i=o=>{if(o===null||typeof o!="object"||g.isBuffer(o))return o;if(r.indexOf(o)!==-1)return;o instanceof $e&&(o=o.toJSON()),r.push(o);let a;if(g.isArray(o))a=[],o.forEach((l,c)=>{const d=i(l);g.isUndefined(d)||(a[c]=d)});else{if(!g.isPlainObject(o)&&Yv(o))return r.pop(),o;a=Object.create(null);for(const[l,c]of Object.entries(o)){const d=n.has(l.toLowerCase())?hs:i(c);g.isUndefined(d)||(a[l]=d)}}return r.pop(),a};return i(t)}function Tc(t){try{return String(t)}catch{return""}}function Xv(t){return t.errors.map(n=>{try{return n&&n.message?Tc(n.message):Tc(n)}catch{return""}}).filter(Boolean).join("; ")||t.name||"AggregateError"}const Qv=`
Caused by: `,ba=Symbol("causeStack");function eb(t,e){const n=g.hasOwnProp(t,ba)&&t[ba];return n&&e.endsWith(n)?e.length-n.length:-1}function tb(t,e){try{const n=e&&e.stack;if(typeof n!="string"||!n)return;const r=t.stack;if(typeof r!="string"||!r)return;const i=Qv+n;t.stack=r+i,Object.defineProperty(t,ba,{__proto__:null,value:i})}catch{}}let A=class Ah extends Error{static from(e,n,r,i,o,a){let l=e.message;!l&&g.isArray(e.errors)&&e.errors.length&&(l=Xv(e));const c=new Ah(l,n||e.code,r,i,o);return Object.defineProperty(c,"cause",{__proto__:null,value:e,writable:!0,enumerable:!1,configurable:!0}),c.name=e.name,tb(c,e),e.status!=null&&c.status==null&&(c.status=e.status),a&&Object.assign(c,a),c}constructor(e,n,r,i,o){super(e),Object.defineProperty(this,"message",{__proto__:null,value:e,enumerable:!0,writable:!0,configurable:!0}),this.name="AxiosError",this.isAxiosError=!0,n&&(this.code=n),r&&(this.config=r),i&&(this.request=i),o&&(this.response=o,this.status=o.status)}toJSON(){const e=this.config,n=e&&g.hasOwnProp(e,"redact")?e.redact:void 0,r=g.isArray(n)&&n.length>0?Jv(e,n):g.toJSONObject(e);return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:r,code:this.code,status:this.status}}};A.ERR_BAD_OPTION_VALUE="ERR_BAD_OPTION_VALUE";A.ERR_BAD_OPTION="ERR_BAD_OPTION";A.ECONNABORTED="ECONNABORTED";A.ETIMEDOUT="ETIMEDOUT";A.ECONNREFUSED="ECONNREFUSED";A.ERR_NETWORK="ERR_NETWORK";A.ERR_FR_TOO_MANY_REDIRECTS="ERR_FR_TOO_MANY_REDIRECTS";A.ERR_DEPRECATED="ERR_DEPRECATED";A.ERR_BAD_RESPONSE="ERR_BAD_RESPONSE";A.ERR_BAD_REQUEST="ERR_BAD_REQUEST";A.ERR_CANCELED="ERR_CANCELED";A.ERR_NOT_SUPPORT="ERR_NOT_SUPPORT";A.ERR_INVALID_URL="ERR_INVALID_URL";A.ERR_FORM_DATA_DEPTH_EXCEEDED="ERR_FORM_DATA_DEPTH_EXCEEDED";const nb=null,Oh=100;function wa(t){return g.isPlainObject(t)||g.isArray(t)}function Ph(t){return g.endsWith(t,"[]")?t.slice(0,-2):t}function _o(t,e,n){return t?t.concat(e).map(function(i,o){return i=Ph(i),!n&&o?"["+i+"]":i}).join(n?".":""):e}function rb(t){return g.isArray(t)&&!t.some(wa)}const ib=g.toFlatObject(g,{},null,function(e){return/^is[A-Z]/.test(e)});function Zs(t,e,n){if(!g.isObject(t))throw new TypeError("target must be an object");e=e||new FormData;const r=(E,v)=>{const b=g.getSafeProp(n,E);return g.isUndefined(b)?v:b},i=r("metaTokens",!0),o=r("visitor")||y,a=r("dots",!1),l=r("indexes",!1),c=r("Blob")||typeof Blob<"u"&&Blob,d=r("maxDepth",Oh),u=c&&g.isSpecCompliantForm(e),h=[];if(!g.isFunction(o))throw new TypeError("visitor must be a function");function p(E){if(E===null)return"";if(g.isDate(E))return E.toISOString();if(g.isBoolean(E))return E.toString();if(!u&&g.isBlob(E))throw new A("Blob is not supported. Use a Buffer instead.");if(g.isArrayBuffer(E)||g.isTypedArray(E)){if(u&&typeof c=="function")return new c([E]);throw new A("Blob is not supported. Use a Buffer instead.",A.ERR_NOT_SUPPORT)}return E}function m(E){if(E>d)throw new A("Object is too deeply nested ("+E+" levels). Max depth: "+d,A.ERR_FORM_DATA_DEPTH_EXCEEDED)}function x(E,v){if(d===1/0)return JSON.stringify(E);const b=[];return JSON.stringify(E,function(C,D){if(!g.isObject(D))return D;for(;b.length&&b[b.length-1]!==this;)b.pop();return b.push(D),m(v+b.length-1),D})}function y(E,v,b){let I=E;if(g.isReactNative(e)&&g.isReactNativeBlob(E))return e.append(_o(b,v,a),p(E)),!1;if(E&&!b&&typeof E=="object"){if(g.endsWith(v,"{}"))v=i?v:v.slice(0,-2),E=x(E,1);else if(g.isArray(E)&&rb(E)||(g.isFileList(E)||g.endsWith(v,"[]"))&&(I=g.toArray(E)))return v=Ph(v),I.forEach(function(D,F){!(g.isUndefined(D)||D===null)&&e.append(l===!0?_o([v],F,a):l===null?v:v+"[]",p(D))}),!1}return wa(E)?!0:(e.append(_o(b,v,a),p(E)),!1)}const k=Object.assign(ib,{defaultVisitor:y,convertValue:p,isVisitable:wa});function _(E,v,b=0){if(!g.isUndefined(E)){if(m(b),h.indexOf(E)!==-1)throw new Error("Circular reference detected in "+v.join("."));h.push(E),g.forEach(E,function(C,D){(!(g.isUndefined(C)||C===null)&&o.call(e,C,g.isString(D)?D.trim():D,v,k))===!0&&_(C,v?v.concat(D):[D],b+1)}),h.pop()}}if(!g.isObject(t))throw new TypeError("data must be an object");return _(t),e}function Ic(t){const e={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+"};return encodeURIComponent(t).replace(/[!'()~]|%20/g,function(r){return e[r]})}function ol(t,e){this._pairs=[],t&&Zs(t,this,e)}const Nh=ol.prototype;Nh.append=function(e,n){this._pairs.push([e,n])};Nh.toString=function(e){const n=e?r=>e.call(this,r,Ic):Ic;return this._pairs.map(function(i){return n(i[0])+"="+n(i[1])},"").join("&")};function sb(t){return encodeURIComponent(t).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")}function Lh(t,e,n){if(!e)return t;t=t||"";const r=g.isFunction(n)?{serialize:n}:n,i=g.getSafeProp(r,"encode")||sb,o=g.getSafeProp(r,"serialize");let a;if(o?a=o(e,r):a=g.isURLSearchParams(e)?e.toString():new ol(e,r).toString(i),a){const l=t.indexOf("#");l!==-1&&(t=t.slice(0,l)),t+=(t.indexOf("?")===-1?"?":"&")+a}return t}const Wr=Symbol("internals");function $h(t){return t?t.length:0}function Rc(t){if(t)for(;t.length&&t[t.length-1]===null;)t.pop()}function ob(t){return typeof t=="string"&&t!==""&&String(Number(t))===t?Number(t):t}function qr(t,e){const n=t.handlers,r=$h(n);n!==e.handlersRef?(e.handlersRef=n,e.handlerEntries.clear()):r!==e.handlersLength&&(r?e.handlerEntries.forEach(function(o,a){n[o.index]!==o.handler&&e.handlerEntries.delete(a)}):e.handlerEntries.clear()),e.handlersLength=r}class Cc{constructor(){this.handlers=[],this[Wr]={handlersRef:this.handlers,handlersLength:this.handlers.length,handlerEntries:new Map,iterationDepth:0,nextId:0}}use(e,n,r){const i={fulfilled:e,rejected:n,synchronous:r?r.synchronous:!1,runWhen:r?r.runWhen:null},o=this[Wr];this.handlers==null&&(this.handlers=[]),qr(this,o);const a=o.nextId++;return this.handlers.push(i),o.handlerEntries.set(a,{handler:i,index:this.handlers.length-1}),o.handlersLength=this.handlers.length,a}eject(e){const n=this[Wr];qr(this,n);const r=ob(e),i=n.handlerEntries.get(r);if(i){if(n.handlerEntries.delete(r),this.handlers[i.index]!==i.handler)return;this.handlers[i.index]=null,n.iterationDepth||(Rc(this.handlers),n.handlersLength=this.handlers.length)}}clear(){this.handlers&&(this.handlers=[],qr(this,this[Wr]))}forEach(e){const n=this[Wr];qr(this,n),n.iterationDepth++;try{g.forEach(this.handlers,function(i){i!==null&&e(i)})}finally{--n.iterationDepth||(qr(this,n),Rc(this.handlers),n.handlersLength=$h(this.handlers))}}}const al={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1,legacyInterceptorReqResOrdering:!0,advertiseZstdAcceptEncoding:!1,validateStatusUndefinedResolves:!0,encodeBasicAuthUsername:!1},ab=typeof URLSearchParams<"u"?URLSearchParams:ol,lb=typeof FormData<"u"?FormData:null,cb=typeof Blob<"u"?Blob:null,db={isBrowser:!0,classes:{URLSearchParams:ab,FormData:lb,Blob:cb},protocols:["http","https","file","blob","url","data"]},ll=typeof window<"u"&&typeof document<"u",ka=typeof navigator=="object"&&navigator||void 0,ub=ll&&(!ka||["ReactNative","NativeScript","NS"].indexOf(ka.product)<0),hb=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",pb=ll&&window.location.href||"http://localhost",fb=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:ll,hasStandardBrowserEnv:ub,hasStandardBrowserWebWorkerEnv:hb,navigator:ka,origin:pb},Symbol.toStringTag,{value:"Module"})),Pe={...fb,...db};function mb(t,e){return Zs(t,new Pe.classes.URLSearchParams,{visitor:function(n,r,i,o){return Pe.isNode&&g.isBuffer(n)?(this.append(r,n.toString("base64")),!1):o.defaultVisitor.apply(this,arguments)},...e})}const Ac=Oh;function Dh(t){if(t>Ac)throw new A("FormData field is too deeply nested ("+t+" levels). Max depth: "+Ac,A.ERR_FORM_DATA_DEPTH_EXCEEDED)}function gb(t){const e=[],n=/[^.[\]]+|\[([^.[\]]*)]/g;let r;for(;(r=n.exec(t))!==null;)Dh(e.length),e.push(r[0]==="[]"?"":r[1]||r[0]);return e}function Mh(t){const e={},n=Object.keys(t);let r;const i=n.length;let o;for(r=0;r<i;r++)o=n[r],e[o]=t[o];return e}function Fh(t){if(!g.isArray(t))return t;const e=Object.keys(t);return e.length!==t.length||e.some((n,r)=>n!==String(r))?Mh(t):t}function xb(t){const e=[t];for(;e.length;){const n=e.pop();Object.keys(n).forEach(r=>{const i=n[r]=Fh(n[r]);(g.isArray(i)||g.isPlainObject(i))&&e.push(i)})}return t}function Uh(t){function e(n,r,i,o){Dh(o);let a=n[o++];if(a==="__proto__")return!0;const l=Number.isFinite(+a),c=o>=n.length;return a=!a&&g.isArray(i)?i.length:a,c?(g.hasOwnProp(i,a)?(i[a]=Fh(i[a]),i[a]=g.isArray(i[a])?i[a].concat(r):[i[a],r]):i[a]=r,!l):((!g.hasOwnProp(i,a)||!g.isObject(i[a]))&&(i[a]=[]),e(n,r,i[a],o)&&g.isArray(i[a])&&(i[a]=Mh(i[a])),!l)}if(g.isFormData(t)&&g.isFunction(t.entries)){const n={};return g.forEachEntry(t,(r,i)=>{e(gb(r),i,n,0)}),xb(n)}return null}const Bh=Object.freeze(["get","delete","head","options","post","put","patch","purge","link","unlink","query"]),lr=(t,e)=>t!=null&&g.hasOwnProp(t,e)?t[e]:void 0;function yb(t,e,n){if(g.isString(t))try{return(e||JSON.parse)(t),g.trim(t)}catch(r){if(r.name!=="SyntaxError")throw r}return(n||JSON.stringify)(t)}const _i={transitional:al,adapter:["xhr","http","fetch"],transformRequest:[function(e,n){const r=n.getContentType()||"",i=r.indexOf("application/json")>-1,o=g.isObject(e);if(o&&g.isHTMLForm(e)&&(e=new FormData(e)),g.isFormData(e))return i?JSON.stringify(Uh(e)):e;if(g.isArrayBuffer(e)||g.isBuffer(e)||g.isStream(e)||g.isFile(e)||g.isBlob(e)||g.isReadableStream(e))return e;if(g.isArrayBufferView(e))return e.buffer;if(g.isURLSearchParams(e))return n.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),e.toString();let l;if(o){const c=lr(this,"formSerializer");if(r.indexOf("application/x-www-form-urlencoded")>-1)return mb(e,c).toString();if((l=g.isFileList(e))||r.indexOf("multipart/form-data")>-1){const d=lr(this,"env"),u=d&&d.FormData;return Zs(l?{"files[]":e}:e,u&&new u,c)}}return o||i?(n.setContentType("application/json",!1),yb(e)):e}],transformResponse:[function(e){const n=lr(this,"transitional")||_i.transitional,r=n&&n.forcedJSONParsing,i=lr(this,"responseType"),o=i==="json";if(g.isResponse(e)||g.isReadableStream(e))return e;if(e&&g.isString(e)&&(r&&!i||o)){const l=!(n&&n.silentJSONParsing)&&o;try{return JSON.parse(e,lr(this,"parseReviver"))}catch(c){if(l)throw c.name==="SyntaxError"?A.from(c,A.ERR_BAD_RESPONSE,this,null,lr(this,"response")):c}}return e}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:Pe.classes.FormData,Blob:Pe.classes.Blob},validateStatus:function(e){return e>=200&&e<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};g.forEach(Bh,t=>{_i.headers[t]={}});function To(t,e){const n=this||_i,r=e||n,i=$e.from(r.headers);let o=r.data;return g.forEach(t,function(l){o=l.call(n,o,i.normalize(),e?e.status:void 0)}),i.normalize(),o}function zh(t){return!!(t&&t.__CANCEL__)}let Ti=class extends A{constructor(e,n,r){super(e??"canceled",A.ERR_CANCELED,n,r),this.name="CanceledError",this.__CANCEL__=!0}};function Hh(t,e,n){const r=n.config.validateStatus;!n.status||!r||r(n.status)?t(n):e(new A("Request failed with status code "+n.status,n.status>=400&&n.status<500?A.ERR_BAD_REQUEST:A.ERR_BAD_RESPONSE,n.config,n.request,n))}const vb=/[\t\n\r]/g;function Vh(t){if(typeof t!="string")return t;let e=0;for(;e<t.length&&t.charCodeAt(e)<=32;)e++;return t.slice(e).replace(vb,"")}function Io(t){const e=/^([-+\w]{1,25}):(?:\/\/)?/.exec(t);return e&&e[1].toLowerCase()||""}const Oc=t=>{try{return decodeURIComponent(t)}catch{return t}},Wh=Pe.hasStandardBrowserEnv?{write(t,e,n,r,i,o,a){if(typeof document>"u")return;const l=[`${t}=${encodeURIComponent(e)}`];g.isNumber(n)&&l.push(`expires=${new Date(n).toUTCString()}`),g.isString(r)&&l.push(`path=${r}`),g.isString(i)&&l.push(`domain=${i}`),o===!0&&l.push("secure"),g.isString(a)&&l.push(`SameSite=${a}`),document.cookie=l.join("; ")},read(t){if(typeof document>"u")return null;const e=document.cookie;if(!e)return null;const n=e.split(";");for(let r=0;r<n.length;r++){const i=n[r].replace(/^\s+/,""),o=i.indexOf("=");if(o!==-1&&i.slice(0,o)===t)return Oc(i.slice(o+1))}return null},async readAsync(t){try{const e=typeof window<"u"&&window.cookieStore;if(e&&g.isFunction(e.get)){const n=await e.get(t);return n?Oc(n.value):null}}catch{}return this.read(t)},remove(t){this.write(t,"",Date.now()-864e5,"/")}}:{write(){},read(){return null},async readAsync(){return null},remove(){}};function bb(t,e){t=t||10;const n=new Array(t),r=new Array(t);let i=0,o=0,a;return e=e!==void 0?e:1e3,function(c){const d=Date.now(),u=r[o];a||(a=d),n[i]=c,r[i]=d;let h=o,p=0;for(;h!==i;)p+=n[h++],h=h%t;if(i=(i+1)%t,i===o&&(o=(o+1)%t),d-a<e)return;const m=u&&d-u;return m?Math.round(p*1e3/m):void 0}}function wb(t,e){let n=0,r=1e3/e,i,o;const a=(u,h=Date.now())=>{n=h,i=null,o&&(clearTimeout(o),o=null),t(...u)};return[(...u)=>{const h=Date.now(),p=h-n;p>=r?a(u,h):(i=u,o||(o=setTimeout(()=>{o=null,a(i)},r-p)))},()=>i&&a(i),(...u)=>a(u)]}const ps=(t,e,n=3)=>{let r=0;const i=bb(50,250);return wb(o=>{if(!o||!g.isNumber(o.loaded))return;const a=o.loaded,l=o.lengthComputable?o.total:void 0,c=Math.max(0,l!=null?Math.min(a,l):a),d=Math.max(0,c-r),u=i(d);r=Math.max(r,c);const h={loaded:c,total:l,progress:l?c/l:void 0,bytes:d,rate:u||void 0,estimated:u&&l?(l-c)/u:void 0,event:o,lengthComputable:l!=null,[e?"download":"upload"]:!0};t(h)},n)},Pc=(t,e)=>{const n=t!=null;return[r=>e[0]({lengthComputable:n,total:t,loaded:r}),e[1]]},Nc=(t,e=g.asap)=>(...n)=>e(()=>t(...n)),kb=Pe.hasStandardBrowserEnv?(t=>e=>(e=new URL(e,document.baseURI||Pe.origin),t.protocol===e.protocol&&t.host===e.host&&t.port===e.port))(new URL(Pe.origin)):()=>!0;function Sb(t){return typeof t!="string"?!1:/^([a-z][a-z\d+\-.]*:)?\/\//i.test(t)}function Eb(t,e){if(!e)return t;let n=t.length;for(;n>0&&t.charCodeAt(n-1)===47;)n--;return t.slice(0,n)+"/"+e.replace(/^\/+/,"")}const jb=/^https?:(?!\/\/)/i;function _b(t){return t&&t.replace(/(^|&)([^=&]*=)?[^&]+/g,(e,n,r="")=>`${n}${r}${hs}`)}function Tb(t){const e=t.replace(/^(https?:\/{0,2})[^/?#]*@/i,`$1${hs}@`),n=e.indexOf("#"),i=(n===-1?e:e.slice(0,n)).replace(/([?&][^=&#]*=)[^&#]*/g,`$1${hs}`);return n===-1?i:`${i}#${_b(e.slice(n+1))}`}function Lc(t,e){if(typeof t=="string"){const n=Vh(t);if(jb.test(n))throw new A(`Invalid URL ${JSON.stringify(Tb(n))}: missing "//" after protocol`,A.ERR_INVALID_URL,e)}}function qh(t,e,n,r){Lc(e,r);let i=!Sb(e);return t&&(i||n===!1)?(Lc(t,r),Eb(t,e)):e}function Ib(t){const e=[{value:t}],n=new WeakSet,r=new WeakSet;for(;e.length;){const{value:i,done:o}=e.pop();if(!g.isPlainObject(i)&&!g.isArray(i))continue;if(o){n.delete(i);continue}if(n.has(i))throw new A("Circular reference detected in params",A.ERR_BAD_OPTION_VALUE);if(r.has(i))continue;r.add(i),n.add(i),e.push({value:i,done:!0});const a=Object.keys(i);Object.getOwnPropertySymbols&&Object.getOwnPropertyDescriptor&&Object.getOwnPropertySymbols(i).forEach(l=>{const c=Object.getOwnPropertyDescriptor(i,l);c&&c.enumerable&&a.push(l)}),a.forEach(l=>{if(l==="__proto__"||l==="constructor"||l==="prototype"){const c=Object.getOwnPropertyDescriptor(i,l);c&&g.hasOwnProp(c,"value")&&e.push({value:c.value})}else e.push({value:i[l]})})}}const $c=t=>t instanceof $e?{...t}:t,Sa=t=>Object.getOwnPropertySymbols&&Object.getOwnPropertyDescriptor?Object.keys(t).concat(Object.getOwnPropertySymbols(t).filter(e=>{const n=Object.getOwnPropertyDescriptor(t,e);return n&&n.enumerable})):Object.keys(t);function Rb(t,e){const n=[],r=new WeakMap,i={};function o(l,c){if(!g.isPlainObject(c))return g.isArray(c)?c.slice():c;const d=g.isPlainObject(l)?l:i;let u=r.get(c);if(u||(u=new WeakMap,r.set(c,u)),u.has(d))return u.get(d);const h={};return u.set(d,h),n.push({base:d,source:c,result:h}),h}const a=g.isUndefined(e)?o(void 0,t):o(t,e);for(;n.length;){const{base:l,source:c,result:d}=n.pop(),u=new Set(Sa(l)),h=new Set(Sa(c));new Set([...u,...h]).forEach(m=>{if(m==="__proto__"||m==="constructor"||m==="prototype")return;const x=h.has(m),y=x?c[m]:void 0,k=(!x||g.isPlainObject(y))&&u.has(m)?l[m]:void 0;d[m]=x?o(k,y):o(void 0,k)})}return Ib(a),a}function kn(t,e,n,r){return g.isPlainObject(t)&&g.isPlainObject(e)?g.merge.call({caseless:r},t,e):g.isPlainObject(e)?g.merge({},e):g.isArray(e)?e.slice():e}function Kh(t,e,n,r){if(g.isUndefined(e)){if(!g.isUndefined(t))return kn(void 0,t,n,r)}else return kn(t,e,n,r)}function Ro(t,e){if(!g.isUndefined(e))return kn(void 0,e)}function xe(t,e){if(g.isUndefined(e)){if(!g.isUndefined(t))return kn(void 0,t)}else return kn(void 0,e)}function Cb(t,e,n){const r=g.hasOwnProp(e,"transitional")?e.transitional:void 0;if(!g.isUndefined(r))if(g.isPlainObject(r)){if(g.hasOwnProp(r,n))return r[n]}else return;const i=g.hasOwnProp(t,"transitional")?t.transitional:void 0;if(g.isPlainObject(i)&&g.hasOwnProp(i,n))return i[n]}function Ea(t,e,n,r,i){if(g.hasOwnProp(i,n))return kn(t,e);if(g.hasOwnProp(r,n))return kn(void 0,t)}function Ab(t,e,n){return Kh($c(t),$c(e),n,!0)}const Ob=Object.freeze({__proto__:null,value:Object.prototype.hasOwnProperty,enumerable:!1,writable:!0,configurable:!0}),Dc={url:Ro,method:Ro,data:Ro,baseURL:xe,transformRequest:xe,transformResponse:xe,params:Rb,paramsSerializer:xe,timeout:xe,timeoutErrorMessage:xe,withCredentials:xe,withXSRFToken:xe,adapter:xe,responseType:xe,xsrfCookieName:xe,xsrfHeaderName:xe,onUploadProgress:xe,onDownloadProgress:xe,decompress:xe,maxContentLength:xe,maxBodyLength:xe,beforeRedirect:xe,transport:xe,httpAgent:xe,httpsAgent:xe,cancelToken:xe,socketPath:xe,allowedSocketPaths:xe,responseEncoding:xe,validateStatus:Ea,headers:Ab};function Yn(t,e){t=t||{},e=e||{};const n=Object.create(null);Object.defineProperty(n,"hasOwnProperty",Ob);const r=Sa({...t,...e});for(let i=0,o=r.length;i<o;i++){const a=r[i];if(a==="__proto__"||a==="constructor"||a==="prototype")continue;const l=g.hasOwnProp(Dc,a)?Dc[a]:Kh,c=g.hasOwnProp(t,a)?t[a]:void 0,d=g.hasOwnProp(e,a)?e[a]:void 0,u=l===Ea?l(c,d,a,t,e):l(c,d,a);g.isUndefined(u)&&l!==Ea||(n[a]=u)}return g.hasOwnProp(e,"validateStatus")&&g.isUndefined(e.validateStatus)&&Cb(t,e,"validateStatusUndefinedResolves")===!1&&(g.hasOwnProp(t,"validateStatus")?n.validateStatus=kn(void 0,t.validateStatus):delete n.validateStatus),n}const Pb=["content-type","content-length"];function Nb(t,e,n){if(n!=="content-only"){t.set(e);return}Object.entries(e||{}).forEach(([r,i])=>{Pb.includes(r.toLowerCase())&&t.set(r,i)})}const Mc=t=>encodeURIComponent(t).replace(/%([0-9A-F]{2})/gi,(e,n)=>String.fromCharCode(parseInt(n,16))),Lb=t=>Wh.read(t);function Gh(t,e=Lb){const n=Yn({},t),r=m=>g.hasOwnProp(n,m)?n[m]:void 0,i=r("data");let o=r("withXSRFToken");const a=r("xsrfHeaderName"),l=r("xsrfCookieName");let c=r("headers");const d=r("auth"),u=r("baseURL"),h=r("allowAbsoluteUrls"),p=r("url");if(n.headers=c=$e.from(c),n.url=Lh(qh(u,p,h,n),r("params"),r("paramsSerializer")),d){const m=g.getSafeProp(d,"username")||"",x=g.getSafeProp(d,"password")||"",y=r("transitional"),k=y&&g.hasOwnProp(y,"encodeBasicAuthUsername")&&y.encodeBasicAuthUsername===!0;try{c.set("Authorization","Basic "+btoa((k?Mc(m):m)+":"+(x?Mc(x):"")))}catch(_){throw A.from(_,A.ERR_BAD_OPTION_VALUE,t)}}if(g.isFormData(i)){const m=g.getSafeProp(i,"getHeaders");Pe.hasStandardBrowserEnv||Pe.hasStandardBrowserWebWorkerEnv||g.isReactNative(i)?c.setContentType(void 0):g.isFunction(m)&&Nb(c,m.call(i),r("formDataHeaderPolicy"))}if(Pe.hasStandardBrowserEnv&&(g.isFunction(o)&&(o=o(n)),o===!0||o==null&&kb(n.url))){const x=a&&l&&e(l);x&&c.set(a,x)}return n}const $b=typeof XMLHttpRequest<"u",Db=$b&&function(t){return new Promise(function(n,r){let i;try{const F=Pe.hasStandardBrowserEnv&&typeof window<"u"&&window.cookieStore;i=F&&g.isFunction(F.get)}catch{}let o;const a=Gh(t,i?F=>(o=F,null):void 0);let l=a.data;const c=$e.from(a.headers).normalize();let{responseType:d,onUploadProgress:u,onDownloadProgress:h}=a,p,m,x,y,k,_,E;function v(){clearTimeout(m);try{k&&k()}catch(F){setTimeout(()=>{throw F})}try{_&&_()}catch(F){setTimeout(()=>{throw F})}b&&(y&&b.removeEventListener("progress",y),b.upload&&(x&&b.upload.removeEventListener("progress",x),k&&b.upload.removeEventListener("loadend",k))),a.cancelToken&&a.cancelToken.unsubscribe(p),a.signal&&a.signal.removeEventListener("abort",p)}let b=new XMLHttpRequest;b.open(a.method.toUpperCase(),a.url,!0),b.timeout=a.timeout;function I(F){if(!b)return;if(b.status===0&&(Io(Vh(a.url))||Io(Pe.origin))!=="file"&&!(b.responseURL&&b.responseURL.startsWith("file:"))){r(new A("Request aborted",A.ECONNABORTED,t,b)),v(),b=null;return}try{F?E&&E(F):_&&_()}catch(Y){setTimeout(()=>{throw Y})}if(!b)return;const L=$e.from("getAllResponseHeaders"in b&&b.getAllResponseHeaders()),M={data:!d||d==="text"||d==="json"?b.responseText:b.response,status:b.status,statusText:b.statusText,headers:L,config:t,request:b};Hh(function(ce){n(ce),v()},function(ce){r(ce),v()},M),b=null}if("onloadend"in b?b.onloadend=I:b.onreadystatechange=function(){!b||b.readyState!==4||b.status===0&&!(b.responseURL&&b.responseURL.startsWith("file:"))||setTimeout(I)},b.onabort=function(){b&&(r(new A("Request aborted",A.ECONNABORTED,t,b)),v(),b=null)},b.onerror=function(L){const z=L&&L.message?L.message:"Network Error",M=new A(z,A.ERR_NETWORK,t,b);M.event=L||null,r(M),v(),b=null},b.ontimeout=function(){if(!b)return;let L=a.timeout?"timeout of "+a.timeout+"ms exceeded":"timeout exceeded";const z=a.transitional||al;a.timeoutErrorMessage&&(L=a.timeoutErrorMessage),r(new A(L,z.clarifyTimeoutError?A.ETIMEDOUT:A.ECONNABORTED,t,b)),v(),b=null},l===void 0&&c.setContentType(null),g.isUndefined(a.withCredentials)||(b.withCredentials=!!a.withCredentials),d&&d!=="json"&&(b.responseType=a.responseType),h&&([y,_,E]=ps(h,!0),b.addEventListener("progress",y)),u&&b.upload&&([x,k]=ps(u),b.upload.addEventListener("progress",x),b.upload.addEventListener("loadend",k)),a.cancelToken||a.signal){if(p=F=>{if(!b)return;r(!F||F.type?new Ti(null,t,b):F);const L=b;v(),b=null,L.abort()},a.cancelToken&&a.cancelToken.subscribe(p),!b)return;a.signal&&(a.signal.aborted?p():a.signal.addEventListener("abort",p))}if(!b)return;const C=Io(a.url);if(C&&!Pe.protocols.includes(C)){r(new A("Unsupported protocol "+C+":",A.ERR_BAD_REQUEST,t)),v();return}const D=()=>{b&&("setRequestHeader"in b&&g.forEach(Ch(c),function(L,z){b.setRequestHeader(z,L)}),b.send(l||null))};if(o){const F=typeof performance<"u"&&g.isFunction(performance.now)?()=>performance.now():Date.now,L=b.timeout>0?F()+Number(b.timeout):void 0,z=()=>{if(!b)return;const M=b;M.ontimeout(),M.abort()};if(L!==void 0){const M=()=>{const Y=L-F();Y>0?m=setTimeout(M,Math.min(Y,2147483647)):z()};M()}Wh.readAsync(o).then(M=>{if(b){if(L!==void 0&&F()>=L){z();return}if(M){const Y=g.hasOwnProp(a,"xsrfHeaderName")&&a.xsrfHeaderName;c.set(Y,M)}D()}}).catch(M=>{b&&(r(A.from(M,null,t,b)),v(),b=null)})}else D()})},Mb=(t,e)=>{if(t=t?t.filter(Boolean):[],!e&&!t.length)return;const n=new AbortController;let r=!1;const i=function(c){if(!r){r=!0,a();const d=c instanceof Error?c:this.reason;n.abort(d instanceof A?d:new Ti(d instanceof Error?d.message:d))}};let o=e&&setTimeout(()=>{o=null,i(new A(`timeout of ${e}ms exceeded`,A.ETIMEDOUT))},e);const a=()=>{t&&(o&&clearTimeout(o),o=null,t.forEach(c=>{const d=g.getSafeProp(c,"unsubscribe");g.isFunction(d)?d.call(c,i):c.removeEventListener("abort",i)}),t=null)};t.forEach(c=>{if(!r){if(c.aborted){i.call(c);return}c.addEventListener("abort",i,{once:!0})}});const{signal:l}=n;return l.unsubscribe=()=>g.asap(a),l},Fb=function*(t,e){let n=t.byteLength;if(n<e){yield t;return}let r=0,i;for(;r<n;)i=r+e,yield t.slice(r,i),r=i},Ub=async function*(t,e){for await(const n of Bb(t))yield*Fb(n,e)},Bb=async function*(t){if(t[Symbol.asyncIterator]){yield*t;return}const e=t.getReader();try{for(;;){const{done:n,value:r}=await e.read();if(n)break;yield r}}finally{await e.cancel()}},Fc=(t,e,n,r)=>{const i=Ub(t,e);let o=0,a,l=c=>{a||(a=!0,r&&r(c))};return new ReadableStream({async pull(c){try{const{done:d,value:u}=await i.next();if(d){l(),c.close();return}let h=u.byteLength;if(n){let p=o+=h;n(p)}c.enqueue(new Uint8Array(u))}catch(d){throw l(d),d}},cancel(c){return l(c),i.return()}},{highWaterMark:2})},hn=`\r
`,Uc=t=>String(t).replace(/\r\n|\r|\n/g,hn),Bc=t=>String(t).replace(/[\r\n"]/g,e=>e==="\r"?"%0D":e===`
`?"%0A":"%22"),Kr=(t,e)=>{let n=0;for(let r=0;r<t.length;r++){const i=t.charCodeAt(r);e&&(i===13||i===10)?(i===13&&t.charCodeAt(r+1)===10&&r++,n+=2):i<128?n++:i<2048?n+=2:i>=55296&&i<=56319&&t.charCodeAt(r+1)>=56320&&t.charCodeAt(r+1)<=57343?(n+=4,r++):n+=3}return n};class ts extends TypeError{constructor(e,n){super(e),this.name="FormDataError",this.reason=n}}function zb(t,e,n,r,i){if(!g.isFunction(e))throw new ts("Blob is not supported","blob");if(!g.isString(i)||!/^[A-Za-z0-9'()+_,./:=? -]{1,70}$/.test(i)||/ $/.test(i))throw new ts("Invalid multipart boundary","boundary");const o="--"+i+"--"+hn;let a=o.length;const l=[],c=u=>{if(a+u>n)throw r()};c(0);for(const[u,h]of t){const p=g.isString(h),m=p?Kr(h,!0):h.size;if(!Number.isFinite(m)||m<0)throw new ts("Unsupported FormData part size","part");c(m+Kr(u,!0)+(!p&&h.name?Kr(h.name,!1):0)+(!p&&h.type?Kr(h.type,!1):0));let x="--"+i+hn+'Content-Disposition: form-data; name="'+Bc(Uc(u))+'"';p||(x+='; filename="'+Bc(g.isString(h.name)?h.name:"blob")+'"'+hn+"Content-Type: "+String(h.type||"application/octet-stream").replace(/[\r\n]/g,"")),x+=hn+hn;const y=Kr(x,!1)+m+hn.length;c(y),a+=y,l.push({header:x,value:h,isString:p})}const d=[];for(const u of l)d.push(u.header,u.isString?Uc(u.value):u.value,hn);return d.push(o),new e(d,{type:"multipart/form-data; boundary="+i})}function Hb(t,e,n,r,i){if(!g.isFunction(e))throw new A("Blob is not supported",A.ERR_NOT_SUPPORT);if(i===void 0)if(g.isFunction(Pe.generateString))i="axios-"+Pe.generateString(36,"0123456789abcdef");else{const o=g.global.crypto;if(!o||!g.isFunction(o.getRandomValues))throw new A("Random byte generation is not supported",A.ERR_NOT_SUPPORT);const a=new Uint8Array(18);o.getRandomValues(a),i="axios-"+Array.from(a,l=>("0"+l.toString(16)).slice(-2)).join("")}try{return zb(t,e,n,r,i)}catch(o){if(o instanceof ts){const a=o.reason==="boundary"?A.ERR_BAD_OPTION_VALUE:A.ERR_BAD_REQUEST;throw new A(o.message,a)}throw o}}const zc=t=>t>=48&&t<=57||t>=65&&t<=70||t>=97&&t<=102,Zh=(t,e,n)=>e+2<n&&zc(t.charCodeAt(e+1))&&zc(t.charCodeAt(e+2)),Hc=t=>t<=57?t-48:(t&223)-55,Vb=t=>t>=65&&t<=90||t>=97&&t<=122||t>=48&&t<=57||t===43||t===47||t===45||t===95,Wb=t=>t===9||t===10||t===12||t===13||t===32,qb=t=>{const e=Math.floor(t/4),n=t%4;return e*3+(n===2?1:n===3?2:0)},Kb=t=>{const e=t.length;let n=0;return e>0&&t.charCodeAt(e-1)===61&&(n++,e>1&&t.charCodeAt(e-2)===61&&n++),Math.floor((e-n)*3/4)},Gb=t=>{const e=t.length;let n=0,r=0,i=!1;for(let o=0;o<e;o++){let a=t.charCodeAt(o);if(a===37&&Zh(t,o,e)&&(a=Hc(t.charCodeAt(o+1))*16+Hc(t.charCodeAt(o+2)),o+=2),!Wb(a)){if(a===61){r++;continue}if(!Vb(a)||r>0){i=!0;continue}n++}}return i||r>2||r>0&&(n+r)%4!==0||n%4===1?Kb(t):qb(n)},Zb=(t,e,n)=>{if(!t||typeof t!="string"||!/^data:/i.test(t))return 0;const r=t.indexOf(",");if(r<0)return 0;const i=t.slice(5,r),o=t.slice(r+1);if(n.test(i))return e(o);let l=0;for(let c=0,d=o.length;c<d;c++){const u=o.charCodeAt(c);if(u===37&&Zh(o,c,d))l+=1,c+=2;else if(u<128)l+=1;else if(u<2048)l+=2;else if(u>=55296&&u<=56319&&c+1<d){const h=o.charCodeAt(c+1);h>=56320&&h<=57343?(l+=4,c++):l+=3}else l+=3}return l};function Yb(t){const e=typeof t=="string"?t.indexOf("#"):-1;return Zb(e===-1?t:t.slice(0,e),Gb,/; *base64[\t\n\f\r ]*$/i)}const cl="1.21.0",Vc=64*1024,Wc={cache:"default",redirect:"follow",referrer:"about:client",referrerPolicy:"",mode:"cors",integrity:"",keepalive:!1,priority:"auto",window:null},{isFunction:Bi}=g,Jb=t=>encodeURIComponent(t).replace(/%([0-9A-F]{2})/gi,(e,n)=>String.fromCharCode(parseInt(n,16))),qc=t=>{if(!g.isString(t))return t;try{return decodeURIComponent(t)}catch{return t}},zi=(t,...e)=>{try{return!!t(...e)}catch{return!1}},Xb=t=>{const e=t.indexOf("://");let n=t;return e!==-1&&(n=n.slice(e+3)),n.includes("@")||n.includes(":")},Qb=t=>{const e=g.global!==void 0&&g.global!==null?g.global:globalThis,{ReadableStream:n,TextEncoder:r}=e;t=g.merge.call({skipUndefined:!0},{Request:e.Request,Response:e.Response,Blob:e.Blob},t);const i=g.hasOwnProp(t,"fetch")?t.fetch:void 0,{Request:o,Response:a,Blob:l}=t,c=i?Bi(i):typeof fetch=="function",d=Bi(o),u=Bi(a);if(!c)return!1;const h=c&&Bi(n),p=c&&(typeof r=="function"?(v=>b=>v.encode(b))(new r):async v=>new Uint8Array(await new o(v).arrayBuffer())),m=d&&h&&zi(()=>{let v=!1;const b=new o(Pe.origin,{body:new n,method:"POST",get duplex(){return v=!0,"half"}}),I=b.headers.has("Content-Type");return b.body!=null&&b.body.cancel(),v&&!I}),x=u&&h&&zi(()=>g.isReadableStream(new a("").body)),y=Object.assign(Object.create(null),Wc);d&&!zi(()=>new o(Pe.origin,y))&&(delete y.cache,zi(()=>new o(Pe.origin,y))||(y.cache=Wc.cache));const k={stream:x&&(v=>v.body)};c&&["text","arrayBuffer","blob","formData","stream"].forEach(v=>{!k[v]&&(k[v]=(b,I)=>{let C=b&&b[v];if(C)return C.call(b);throw new A(`Response type '${v}' is not supported`,A.ERR_NOT_SUPPORT,I)})});const _=async v=>{if(v==null)return 0;if(g.isBlob(v))return v.size;if(g.isArrayBufferView(v)||g.isArrayBuffer(v))return v.byteLength;if(g.isURLSearchParams(v)&&(v=v+""),g.isString(v))return(await p(v)).byteLength},E=async(v,b)=>{const I=g.toFiniteNumber(v.getContentLength());return I??_(b)};return async v=>{let{url:b,method:I,data:C,signal:D,cancelToken:F,timeout:L,onDownloadProgress:z,onUploadProgress:M,responseType:Y,headers:ce,withCredentials:he="same-origin",fetchOptions:de,maxContentLength:oe,maxBodyLength:Ee,maxRedirects:be}=Gh(v);const Te=g.isNumber(oe)&&oe>-1,O=g.isNumber(Ee)&&Ee>-1,pe=ne=>g.hasOwnProp(v,ne)?v[ne]:void 0;let Ie=i||fetch;Y=Y?(Y+"").toLowerCase():"text";let Ue=Mb([D,F&&F.toAbortSignal()],L),fe=null;const Be=Ue&&Ue.unsubscribe&&(()=>{Ue.unsubscribe()});let $t,rn=null,sn=null;const jt=()=>new A("Request body larger than maxBodyLength limit",A.ERR_BAD_REQUEST,v,fe);try{let ne;const Ne=pe("auth");if(Ne){const J=g.getSafeProp(Ne,"username")||"",De=g.getSafeProp(Ne,"password")||"";ne={username:J,password:De}}let He;if(Xb(b)){if(He=new URL(b,Pe.origin),!ne&&(He.username||He.password)){const J=qc(He.username),De=qc(He.password);ne={username:J,password:De}}(He.username||He.password)&&(He.username="",He.password="",b=He.href)}if(ne&&(ce.delete("authorization"),ce.set("Authorization","Basic "+btoa(Jb((ne.username||"")+":"+(ne.password||""))))),Te&&He&&He.protocol==="data:"&&Yb(He.href)>oe)throw new A("maxContentLength size of "+oe+" exceeded",A.ERR_BAD_RESPONSE,v,fe);const Dt=g.isSpecCompliantForm(C)&&$e.from(pe("headers")).getContentType();let on;if(g.isString(Dt)&&/^multipart\/form-data(?:\s*;|$)/i.test(Dt.trim())){const J=$e.parseParameters(Dt);g.hasOwnProp(J,"boundary")&&(on=J.boundary)}if(g.isSpecCompliantForm(C)&&I!=="get"&&I!=="head"&&(O||M&&m||on!==void 0)&&(C=Hb(C,l,O?Ee:1/0,jt,on),ce.setContentType(on===void 0?C.type:Dt),$t=C.size),O&&I!=="get"&&I!=="head"){const J=await _(C);if(typeof J=="number"&&isFinite(J)&&($t=J,J>Ee))throw jt()}const an=O&&(g.isReadableStream(C)||g.isStream(C)),ir=(J,De,Mt)=>Fc(J,Vc,ht=>{if(O&&ht>Ee)throw rn=jt();De&&De(ht)},Mt);if(m&&I!=="get"&&I!=="head"&&(M||an)){if($t=$t??await E(ce,C),$t!==0||an){let J=new o(b,{method:"POST",body:C,duplex:"half"}),De;if(g.isFormData(C)&&(De=J.headers.get("content-type"))&&ce.setContentType(De),J.body){const[Mt,ht]=M&&Pc($t,ps(Nc(M)))||[];C=ir(J.body,Mt,ht)}}}else if(an&&!d&&h&&I!=="get"&&I!=="head")C=ir(C);else if(an&&d&&!m&&I!=="get"&&I!=="head")throw new A("Stream request bodies are not supported by the current fetch implementation",A.ERR_NOT_SUPPORT,v,fe);g.isString(he)||(he=he?"include":"omit");const ln=d&&"credentials"in o.prototype;if(g.isFormData(C)){const J=ce.getContentType();J&&/^multipart\/form-data/i.test(J)&&!/boundary=/i.test(J)&&ce.delete("content-type")}ce.set("User-Agent","axios/"+cl,!1);const Re=de==null?de:Object.assign(Object.create(null),de);Re&&(delete Re.body,delete Re.headers,delete Re.method,delete Re.signal,delete Re.duplex,delete Re.credentials);const Ve=Object.assign(Object.create(null),Re,{signal:Ue,method:I.toUpperCase(),headers:Ch(ce.normalize()),body:C,duplex:"half",credentials:ln?he:void 0});d&&(g.forEach(y,(J,De)=>{Ve[De]===void 0&&(Ve[De]=J)}),Ve.signal===void 0&&(Ve.signal=null),Ve.body===void 0&&(Ve.body=null)),be===0&&(Ve.redirect="manual",Re&&(Re.redirect="manual")),fe=d&&new o(b,Ve);let nt=await(d?Ie(fe,Re):Ie(b,Ve));const Nr=$e.from(nt.headers);if(Te){const J=g.toFiniteNumber(Nr.getContentLength());if(J!=null&&J>oe)throw new A("maxContentLength size of "+oe+" exceeded",A.ERR_BAD_RESPONSE,v,fe)}const Lr=x&&(Y==="stream"||Y==="response");if(x&&nt.body&&(z||Te||Lr&&Be)){const J={};["status","statusText","headers"].forEach(Pn=>{J[Pn]=nt[Pn]});const De=g.toFiniteNumber(Nr.getContentLength()),[Mt,ht]=z&&Pc(De,ps(Nc(z),!0))||[];let $r=0;const uo=Pn=>{if(Te&&($r=Pn,$r>oe))throw sn=new A("maxContentLength size of "+oe+" exceeded",A.ERR_BAD_RESPONSE,v,fe);Mt&&Mt(Pn)};nt=new a(Fc(nt.body,Vc,uo,()=>{ht&&ht(),Be&&Be()}),J)}Y=Y||"text";let ut=await k[g.findKey(k,Y)||"text"](nt,v);if(Te&&!x&&!Lr){let J;if(ut!=null&&(typeof ut.byteLength=="number"?J=ut.byteLength:typeof ut.size=="number"?J=ut.size:typeof ut=="string"&&(J=typeof r=="function"?new r().encode(ut).byteLength:ut.length)),typeof J=="number"&&J>oe)throw new A("maxContentLength size of "+oe+" exceeded",A.ERR_BAD_RESPONSE,v,fe)}return!Lr&&Be&&Be(),await new Promise((J,De)=>{Hh(J,De,{data:ut,headers:$e.from(nt.headers),status:nt.status,statusText:nt.statusText,config:v,request:fe})})}catch(ne){if(Be&&Be(),Ue&&Ue.aborted&&Ue.reason instanceof A){const Ne=Ue.reason;throw Ne.config=v,fe&&(Ne.request=fe),ne!==Ne&&Object.defineProperty(Ne,"cause",{__proto__:null,value:ne,writable:!0,enumerable:!1,configurable:!0}),Ne}if(rn)throw fe&&!rn.request&&(rn.request=fe),rn;if(sn)throw sn;if(ne instanceof A)throw fe&&!ne.request&&(ne.request=fe),ne;if(ne&&ne.name==="TypeError"&&/Load failed|fetch/i.test(ne.message)){const Ne=new A("Network Error",A.ERR_NETWORK,v,fe,ne&&ne.response);throw Object.defineProperty(Ne,"cause",{__proto__:null,value:ne.cause||ne,writable:!0,enumerable:!1,configurable:!0}),Ne}throw A.from(ne,ne&&ne.code,v,fe,ne&&ne.response)}}},ew=new Map,Yh=t=>{const e=Object.create(null),n=t&&g.hasOwnProp(t,"env")&&t.env;["fetch","Request","Response","Blob"].forEach(m=>{n&&g.hasOwnProp(n,m)&&(e[m]=n[m])});const{fetch:r,Request:i,Response:o,Blob:a}=e,l=[i,o,r,a];let c=l.length,d=c,u,h,p=ew;for(;d--;)u=l[d],h=p.get(u),h===void 0&&p.set(u,h=d?new Map:Qb(e)),p=h;return h};Yh();const dl={http:nb,xhr:Db,fetch:{get:Yh}};g.forEach(dl,(t,e)=>{if(t){try{Object.defineProperty(t,"name",{__proto__:null,value:e})}catch{}Object.defineProperty(t,"adapterName",{__proto__:null,value:e})}});const Kc=t=>`- ${t}`,tw=t=>g.isFunction(t)||t===null||t===!1;function nw(t,e){t=g.isArray(t)?t:[t];const{length:n}=t;let r,i;const o={};for(let a=0;a<n;a++){r=t[a];let l;if(i=r,!tw(r)&&(i=dl[(l=String(r)).toLowerCase()],i===void 0))throw new A(`Unknown adapter '${l}'`);if(i&&(g.isFunction(i)||(i=i.get(e))))break;o[l||"#"+a]=i}if(!i){const a=Object.entries(o).map(([c,d])=>`adapter ${c} `+(d===!1?"is not supported by the environment":"is not available in the build"));let l=n?a.length>1?`since :
`+a.map(Kc).join(`
`):" "+Kc(a[0]):"as no adapter specified";throw new A("There is no suitable adapter to dispatch the request "+l,A.ERR_NOT_SUPPORT)}return i}const Jh={getAdapter:nw,adapters:dl};function Co(t){if(t.cancelToken&&t.cancelToken.throwIfRequested(),t.signal&&t.signal.aborted)throw new Ti(null,t)}function Gc(t){return Math.max(0,Date.now()-t)}function Ao(t){const e=g.toSafeFlatObject(t);Co(e),e.headers=$e.from(g.getSafeProp(e,"headers")),e.data=To.call(e,e.transformRequest),["post","put","patch"].indexOf(e.method)!==-1&&e.headers.setContentType("application/x-www-form-urlencoded",!1);const n=Jh.getAdapter(e.adapter||_i.adapter,e),r=Date.now();return n(e).then(function(o){Co(e),o.duration=Gc(r),e.response=o;try{o.data=To.call(e,e.transformResponse,o)}finally{delete e.response}return o.headers=$e.from(o.headers),o},function(o){if(!zh(o)&&(Co(e),o&&o.response)){o.response.duration=Gc(r),e.response=o.response;try{o.response.data=To.call(e,e.transformResponse,o.response)}finally{delete e.response}o.response.headers=$e.from(o.response.headers)}return Promise.reject(o)})}const Ys={};["object","boolean","number","function","string","symbol"].forEach((t,e)=>{Ys[t]=function(r){return typeof r===t||"a"+(e<1?"n ":" ")+t}});const Zc={};Ys.transitional=function(e,n,r){function i(o,a){return"[Axios v"+cl+"] Transitional option '"+o+"'"+a+(r?". "+r:"")}return(o,a,l)=>{if(e===!1)throw new A(i(a," has been removed"+(n?" in "+n:"")),A.ERR_DEPRECATED);return n&&!Zc[a]&&(Zc[a]=!0,console.warn(i(a," has been deprecated since v"+n+" and will be removed in the near future"))),e?e(o,a,l):!0}};Ys.spelling=function(e){return(n,r)=>(console.warn(`${r} is likely a misspelling of ${e}`),!0)};function rw(t,e,n){if(typeof t!="object"||t===null)throw new A("options must be an object",A.ERR_BAD_OPTION_VALUE);const r=Object.keys(t);let i=r.length;for(;i-- >0;){const o=r[i],a=Object.prototype.hasOwnProperty.call(e,o)?e[o]:void 0;if(a){const l=t[o],c=l===void 0||a(l,o,t);if(c!==!0)throw new A("option "+o+" must be "+c,A.ERR_BAD_OPTION_VALUE);continue}if(n!==!0)throw new A("Unknown option "+o,A.ERR_BAD_OPTION)}}const ns={assertOptions:rw,validators:Ys},Me=ns.validators,Oo=t=>{if(t==null||g.isPlainObject(t)||t instanceof $e)return!0;try{return g.isObject(t)&&g.getSafeProp(t,Symbol.toStringTag)==="AxiosHeaders"&&["toJSON","set","get","has","delete","clear","normalize","concat","toString",Symbol.iterator].every(e=>g.isFunction(g.getSafeProp(t,e)))}catch{return!1}};let Wn=class{constructor(e){this.defaults=e||{},this.interceptors={request:new Cc,response:new Cc}}async request(e,n){try{return await this._request(e,n)}catch(r){if(r instanceof Error)try{let i={};Error.captureStackTrace?Error.captureStackTrace(i):i=new Error;const o=i.stack;let a="";if(typeof o=="string"){const l=o.indexOf(`
`);a=l===-1?"":o.slice(l+1)}if(!r.stack)r.stack=a;else if(a){const l=a.indexOf(`
`),c=l===-1?-1:a.indexOf(`
`,l+1),d=c===-1?a:a.slice(c+1),u=String(r.stack),h=eb(r,u),p=h===-1?u:u.slice(0,h),m=h===-1?"":u.slice(h);p.endsWith(d)||(r.stack=p+`
`+a+m)}}catch{}throw r}}_request(e,n){typeof e=="string"?(n=n||{},n.url=e):n=e||{},n=Yn(this.defaults,n);const{transitional:r,paramsSerializer:i,headers:o}=n;r!==void 0&&ns.assertOptions(r,{silentJSONParsing:Me.transitional(Me.boolean),forcedJSONParsing:Me.transitional(Me.boolean),clarifyTimeoutError:Me.transitional(Me.boolean),legacyInterceptorReqResOrdering:Me.transitional(Me.boolean),advertiseZstdAcceptEncoding:Me.transitional(Me.boolean),validateStatusUndefinedResolves:Me.transitional(Me.boolean),encodeBasicAuthUsername:Me.transitional(Me.boolean)},!1),i!=null&&(g.isFunction(i)?n.paramsSerializer={serialize:i}:ns.assertOptions(i,{encode:Me.function,serialize:Me.function},!0)),n.allowAbsoluteUrls!==void 0||(g.hasOwnProp(this.defaults,"allowAbsoluteUrls")&&this.defaults.allowAbsoluteUrls!==void 0?n.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:n.allowAbsoluteUrls=!0),ns.assertOptions(n,{baseUrl:Me.spelling("baseURL"),withXsrfToken:Me.spelling("withXSRFToken")},!0),n.method=(g.getSafeProp(n,"method")||g.getSafeProp(this.defaults,"method")||"get").toLowerCase();const a=g.getSafeProp(o,"common"),l=g.getSafeProp(o,n.method),c=o&&g.merge(Oo(a)?a:void 0,Oo(l)?l:void 0);o&&g.forEach(Bh.concat("common"),k=>{Oo(g.getSafeProp(o,k))&&delete o[k]}),n.headers=$e.concat(c,o);const d=[];let u=!0;this.interceptors.request.forEach(function(_){if(typeof _.runWhen=="function"&&_.runWhen(n)===!1)return;u=u&&_.synchronous;const E=n.transitional||al;E&&E.legacyInterceptorReqResOrdering?d.unshift(_.fulfilled,_.rejected):d.push(_.fulfilled,_.rejected)});const h=[];this.interceptors.response.forEach(function(_){h.push(_.fulfilled,_.rejected)});let p,m=0,x;if(!u){const k=[Ao.bind(this),void 0];for(k.unshift(...d),k.push(...h),x=k.length,p=Promise.resolve(n);m<x;)p=p.then(k[m++],k[m++]);return p}x=d.length;let y=n;for(;m<x;){const k=d[m++],_=d[m++];try{y=k?k(y):y}catch(E){if(!_){p=Promise.reject(E);break}try{const v=_.call(this,E);g.isThenable(v)&&(p=Promise.resolve(v).then(()=>Ao.call(this,y)))}catch(v){p=Promise.reject(v)}break}}if(!p)try{p=Ao.call(this,y)}catch(k){p=Promise.reject(k)}for(m=0,x=h.length;m<x;)p=p.then(h[m++],h[m++]);return p}getUri(e){e=Yn(this.defaults,e);const n=qh(e.baseURL,e.url,e.allowAbsoluteUrls,e);return Lh(n,e.params,e.paramsSerializer)}};g.forEach(["delete","get","head","options"],function(e){Wn.prototype[e]=async function(n,r){return this.request(Yn(r||{},{method:e,url:n,data:r&&g.hasOwnProp(r,"data")?r.data:void 0}))}});g.forEach(["post","put","patch","query"],function(e){function n(r){return async function(o,a,l){return this.request(Yn(l||{},{method:e,headers:r?{"Content-Type":"multipart/form-data"}:{},url:o,data:a}))}}Wn.prototype[e]=n(),e!=="query"&&(Wn.prototype[e+"Form"]=n(!0))});let iw=class Xh{constructor(e){if(typeof e!="function")throw new TypeError("executor must be a function.");let n;this.promise=new Promise(function(o){n=o});const r=this;this.promise.then(i=>{if(!r._listeners)return;let o=r._listeners.length;for(;o-- >0;)r._listeners[o](i);r._listeners=null}),this.promise.then=i=>{let o;const a=new Promise(l=>{r.subscribe(l),o=l}).then(i);return a.cancel=function(){r.unsubscribe(o)},a},e(function(o,a,l){r.reason||(r.reason=new Ti(o,a,l),n(r.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(e){if(this.reason){e(this.reason);return}this._listeners?this._listeners.push(e):this._listeners=[e]}unsubscribe(e){if(!this._listeners)return;const n=this._listeners.indexOf(e);n!==-1&&this._listeners.splice(n,1)}toAbortSignal(){const e=new AbortController,n=r=>{e.abort(r)};return this.subscribe(n),e.signal.unsubscribe=()=>this.unsubscribe(n),e.signal}static source(){let e;return{token:new Xh(function(i){e=i}),cancel:e}}};function sw(t){return function(n){return t.apply(null,n)}}function ow(t){return g.isObject(t)&&t.isAxiosError===!0}const rs={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,ContentTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,UnprocessableContent:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerReturnsAnUnknownError:520,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(rs).forEach(([t,e])=>{rs[e]===void 0&&(rs[e]=t)});function Qh(t){const e=new Wn(t),n=kh(Wn.prototype.request,e);return g.extend(n,Wn.prototype,e,{allOwnKeys:!0}),g.extend(n,e,null,{allOwnKeys:!0}),n.create=function(i){return Qh(Yn(t,i))},n}const ve=Qh(_i);ve.Axios=Wn;ve.CanceledError=Ti;ve.CancelToken=iw;ve.isCancel=zh;ve.VERSION=cl;ve.toFormData=Zs;ve.AxiosError=A;ve.Cancel=ve.CanceledError;ve.all=function(e){return Promise.all(e)};ve.spread=sw;ve.isAxiosError=ow;ve.mergeConfig=Yn;ve.AxiosHeaders=$e;ve.formToJSON=t=>Uh(g.isHTMLForm(t)?new FormData(t):t);ve.getAdapter=Jh.getAdapter;ve.HttpStatusCode=rs;ve.default=ve;const{Axios:EA,AxiosError:jA,CanceledError:_A,isCancel:TA,CancelToken:IA,VERSION:RA,all:CA,Cancel:AA,isAxiosError:OA,spread:PA,toFormData:NA,AxiosHeaders:LA,HttpStatusCode:$A,formToJSON:DA,getAdapter:MA,mergeConfig:FA,create:UA}=ve,fs=!1,aw="senditgo",lw="AIzaSyCCFkpD6mTpO7D4V2vPAx6qnABbrQFjmPw",cw="tms-prod-5b64f.firebaseapp.com",dw="tms-prod-5b64f",uw="tms-prod-5b64f.firebasestorage.app",hw="8390929152",pw="1:8390929152:web:f53f3ad71de3cf8f2ca1e5",fw="G-0P0BSKZQN0";function ms(t){const e=document.cookie.split("; ").find(n=>n.startsWith(`${encodeURIComponent(t)}=`));if(e)return decodeURIComponent(e.slice(e.indexOf("=")+1))}function gs(t,e,n={}){const{maxAge:r,path:i="/",secure:o=!1,sameSite:a="strict"}=n;let l=`${encodeURIComponent(t)}=${encodeURIComponent(e)}`;l+=`; path=${i}`,l+=`; samesite=${a}`,typeof r=="number"&&(l+=`; max-age=${Math.floor(r)}`),o&&(l+="; Secure"),document.cookie=l}function Yc(t,e="/"){document.cookie=`${encodeURIComponent(t)}=; path=${e}; max-age=0`}function ep(){Yc("X-Token"),Yc("X-Refresh-Token"),ct.getState().logout()}function yn(){ep();const t=nl();window.location.pathname!==t&&(window.location.href=t)}const mw=7,tp=200,np=[5,201,202,204],gw=["/api/company/verifyToken","/api/company/refreshToken"],xw={baseURL:void 0},se=ve.create(xw);let xr=!1,ja=[];function rp(t){ja.push(t)}function xs(t){ja.forEach(e=>e(t)),ja=[]}async function ip(){var t,e;try{const n=se.defaults.headers.common["X-Refresh-Token"]||ms("X-Refresh-Token");if(!n)return null;const r=await ve.post(`${fs?"/apis":""}/api/company/refreshToken`,{refreshToken:n},{headers:{"Content-type":"application/json;charset-UTF-8","X-Refresh-Token":n}});if(((t=r.data)==null?void 0:t.code)===0&&((e=r.data)!=null&&e.data)){const{token:i,refresh:o}=r.data.data;se.defaults.headers.common.Token=i,se.defaults.headers.common["X-Refresh-Token"]=o;const a={sameSite:"strict",maxAge:86400,secure:!fs};return gs("X-Token",i,a),gs("X-Refresh-Token",o,a),i}return null}catch{return null}}function yw(t){if(typeof FormData<"u"&&t.data instanceof FormData?(t.headers.delete("Content-Type"),t.headers.delete("Content-type")):t.headers["Content-type"]="application/json;charset-UTF-8",!t.headers.get("Token")){const n=se.defaults.headers.common.Token||ms("X-Token");n&&t.headers.set("Token",n)}if(!t.headers.get("X-Refresh-Token")){const n=se.defaults.headers.common["X-Refresh-Token"]||ms("X-Refresh-Token");n&&t.headers.set("X-Refresh-Token",n)}return t}se.interceptors.request.use(yw,t=>Promise.reject(t));const sp=t=>gw.some(e=>t===e||t.endsWith(e)),op=(t,e)=>t===mw&&["session","login","another","terminated","kicked"].some(n=>e.includes(n)),vw=async t=>{var i;const e=t.data,n=Number(e==null?void 0:e.code),r=t.config;if(n>0){const o=(r==null?void 0:r.url)||"";if(!sp(o)){const a=((i=e==null?void 0:e.message)==null?void 0:i.toLowerCase())||"";if(op(n,a))return yn(),new Promise(()=>{});if(n===tp){const l=r;if(l._retried)return yn(),new Promise(()=>{});if(!xr){xr=!0;const c=await ip();return xr=!1,c?(xs(c),l._retried=!0,l.headers.Token=c,se(l)):(xs(null),yn(),new Promise(()=>{}))}return new Promise((c,d)=>{rp(u=>{if(!u){d(e);return}l._retried=!0,l.headers.Token=u,c(se(l))})})}if(np.includes(n))return yn(),new Promise(()=>{})}throw e}return e},bw=async t=>{var a,l;const e=t,n=(a=e.response)==null?void 0:a.data,r=Number(n==null?void 0:n.code),i=e.config,o=(i==null?void 0:i.url)||"";if(n&&!sp(o)){const c=((l=n==null?void 0:n.message)==null?void 0:l.toLowerCase())||"";if(op(r,c))return yn(),new Promise(()=>{});if(r===tp&&i){const d=i;if(d._retried)return yn(),new Promise(()=>{});if(!xr){xr=!0;const u=await ip();return xr=!1,u?(xs(u),d._retried=!0,d.headers.Token=u,se(d)):(xs(null),yn(),new Promise(()=>{}))}return new Promise((u,h)=>{rp(p=>{if(!p){h(t);return}d._retried=!0,d.headers.Token=p,u(se(d))})})}if(np.includes(r))return yn(),new Promise(()=>{})}return Promise.reject(t)};se.interceptors.response.use(vw,bw);const ww=()=>{};var Jc={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ap=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let i=t.charCodeAt(r);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},kw=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const i=t[n++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){const o=t[n++];e[r++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){const o=t[n++],a=t[n++],l=t[n++],c=((i&7)<<18|(o&63)<<12|(a&63)<<6|l&63)-65536;e[r++]=String.fromCharCode(55296+(c>>10)),e[r++]=String.fromCharCode(56320+(c&1023))}else{const o=t[n++],a=t[n++];e[r++]=String.fromCharCode((i&15)<<12|(o&63)<<6|a&63)}}return e.join("")},lp={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<t.length;i+=3){const o=t[i],a=i+1<t.length,l=a?t[i+1]:0,c=i+2<t.length,d=c?t[i+2]:0,u=o>>2,h=(o&3)<<4|l>>4;let p=(l&15)<<2|d>>6,m=d&63;c||(m=64,a||(p=64)),r.push(n[u],n[h],n[p],n[m])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(ap(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):kw(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<t.length;){const o=n[t.charAt(i++)],l=i<t.length?n[t.charAt(i)]:0;++i;const d=i<t.length?n[t.charAt(i)]:64;++i;const h=i<t.length?n[t.charAt(i)]:64;if(++i,o==null||l==null||d==null||h==null)throw new Sw;const p=o<<2|l>>4;if(r.push(p),d!==64){const m=l<<4&240|d>>2;if(r.push(m),h!==64){const x=d<<6&192|h;r.push(x)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class Sw extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Ew=function(t){const e=ap(t);return lp.encodeByteArray(e,!0)},cp=function(t){return Ew(t).replace(/\./g,"")},dp=function(t){try{return lp.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jw(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _w=()=>jw().__FIREBASE_DEFAULTS__,Tw=()=>{if(typeof process>"u"||typeof Jc>"u")return;const t=Jc.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},Iw=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&dp(t[1]);return e&&JSON.parse(e)},ul=()=>{try{return ww()||_w()||Tw()||Iw()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},Rw=t=>{var e,n;return(n=(e=ul())==null?void 0:e.emulatorHosts)==null?void 0:n[t]},up=()=>{var t;return(t=ul())==null?void 0:t.config},hp=t=>{var e;return(e=ul())==null?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pp{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ge(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Cw(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ge())}function Aw(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Ow(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function Pw(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Nw(){const t=Ge();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function Lw(){try{return typeof indexedDB=="object"}catch{return!1}}function $w(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var o;e(((o=i.error)==null?void 0:o.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dw="FirebaseError";class Rn extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=Dw,Object.setPrototypeOf(this,Rn.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Ii.prototype.create)}}class Ii{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},i=`${this.service}/${e}`,o=this.errors[e],a=o?Mw(o,r):"Error",l=`${this.serviceName}: ${a} (${i}).`;return new Rn(i,l,r)}}function Mw(t,e){try{let n=0,r="";for(;n<t.length;){const i=t.indexOf("{$",n);if(i===-1){r+=t.substring(n);break}const o=t.indexOf("}",i+2);if(o===-1){r+=t.substring(n);break}const a=t.substring(i+2,o),l=e[a];r+=t.substring(n,i)+(l!=null?String(l):`<${a}?>`),n=o+1}return r}catch{return t}}function Fw(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function Sr(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const i of n){if(!r.includes(i))return!1;const o=t[i],a=e[i];if(Xc(o)&&Xc(a)){if(!Sr(o,a))return!1}else if(o!==a)return!1}for(const i of r)if(!n.includes(i))return!1;return!0}function Xc(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Or(t){const e=[];for(const[n,r]of Object.entries(t))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Uw(t,e){const n=new Bw(t,e);return n.subscribe.bind(n)}class Bw{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,r){let i;if(e===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");zw(e,["next","error","complete"])?i=e:i={next:e,error:n,complete:r},i.next===void 0&&(i.next=Po),i.error===void 0&&(i.error=Po),i.complete===void 0&&(i.complete=Po);const o=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),o}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function zw(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function Po(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tr(t){return t&&t._delegate?t._delegate:t}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hl(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Hw(t){return(await fetch(t,{credentials:"include"})).ok}class Er{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fn="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vw{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new pp;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(qw(e))try{this.getOrInitializeService({instanceIdentifier:Fn})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const o=this.getOrInitializeService({instanceIdentifier:i});r.resolve(o)}catch{}}}}clearInstance(e=Fn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Fn){return this.instances.has(e)}getOptions(e=Fn){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[o,a]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(o);r===l&&a.resolve(i)}return i}onInit(e,n){const r=this.normalizeInstanceIdentifier(n),i=this.onInitCallbacks.get(r)??new Set;i.add(e),this.onInitCallbacks.set(r,i);const o=this.instances.get(r);return o&&e(o,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const i of r)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Ww(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Fn){return this.component?this.component.multipleInstances?e:Fn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Ww(t){return t===Fn?void 0:t}function qw(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kw{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new Vw(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ue;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(ue||(ue={}));const Gw={debug:ue.DEBUG,verbose:ue.VERBOSE,info:ue.INFO,warn:ue.WARN,error:ue.ERROR,silent:ue.SILENT},Zw=ue.INFO,Yw={[ue.DEBUG]:"log",[ue.VERBOSE]:"log",[ue.INFO]:"info",[ue.WARN]:"warn",[ue.ERROR]:"error"},Jw=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),i=Yw[e];if(i)console[i](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class fp{constructor(e){this.name=e,this._logLevel=Zw,this._logHandler=Jw,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ue))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Gw[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ue.DEBUG,...e),this._logHandler(this,ue.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ue.VERBOSE,...e),this._logHandler(this,ue.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ue.INFO,...e),this._logHandler(this,ue.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ue.WARN,...e),this._logHandler(this,ue.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ue.ERROR,...e),this._logHandler(this,ue.ERROR,...e)}}const Xw=(t,e)=>e.some(n=>t instanceof n);let Qc,ed;function Qw(){return Qc||(Qc=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function e0(){return ed||(ed=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const mp=new WeakMap,_a=new WeakMap,gp=new WeakMap,No=new WeakMap,pl=new WeakMap;function t0(t){const e=new Promise((n,r)=>{const i=()=>{t.removeEventListener("success",o),t.removeEventListener("error",a)},o=()=>{n(bn(t.result)),i()},a=()=>{r(t.error),i()};t.addEventListener("success",o),t.addEventListener("error",a)});return e.then(n=>{n instanceof IDBCursor&&mp.set(n,t)}).catch(()=>{}),pl.set(e,t),e}function n0(t){if(_a.has(t))return;const e=new Promise((n,r)=>{const i=()=>{t.removeEventListener("complete",o),t.removeEventListener("error",a),t.removeEventListener("abort",a)},o=()=>{n(),i()},a=()=>{r(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",o),t.addEventListener("error",a),t.addEventListener("abort",a)});_a.set(t,e)}let Ta={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return _a.get(t);if(e==="objectStoreNames")return t.objectStoreNames||gp.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return bn(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function r0(t){Ta=t(Ta)}function i0(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call(Lo(this),e,...n);return gp.set(r,e.sort?e.sort():[e]),bn(r)}:e0().includes(t)?function(...e){return t.apply(Lo(this),e),bn(mp.get(this))}:function(...e){return bn(t.apply(Lo(this),e))}}function s0(t){return typeof t=="function"?i0(t):(t instanceof IDBTransaction&&n0(t),Xw(t,Qw())?new Proxy(t,Ta):t)}function bn(t){if(t instanceof IDBRequest)return t0(t);if(No.has(t))return No.get(t);const e=s0(t);return e!==t&&(No.set(t,e),pl.set(e,t)),e}const Lo=t=>pl.get(t);function o0(t,e,{blocked:n,upgrade:r,blocking:i,terminated:o}={}){const a=indexedDB.open(t,e),l=bn(a);return r&&a.addEventListener("upgradeneeded",c=>{r(bn(a.result),c.oldVersion,c.newVersion,bn(a.transaction),c)}),n&&a.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),l.then(c=>{o&&c.addEventListener("close",()=>o()),i&&c.addEventListener("versionchange",d=>i(d.oldVersion,d.newVersion,d))}).catch(()=>{}),l}const a0=["get","getKey","getAll","getAllKeys","count"],l0=["put","add","delete","clear"],$o=new Map;function td(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if($o.get(e))return $o.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,i=l0.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||a0.includes(n)))return;const o=async function(a,...l){const c=this.transaction(a,i?"readwrite":"readonly");let d=c.store;return r&&(d=d.index(l.shift())),(await Promise.all([d[n](...l),i&&c.done]))[0]};return $o.set(e,o),o}r0(t=>({...t,get:(e,n,r)=>td(e,n)||t.get(e,n,r),has:(e,n)=>!!td(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class c0{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(d0(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function d0(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Ia="@firebase/app",nd="0.16.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yt=new fp("@firebase/app"),u0="@firebase/app-compat",h0="@firebase/analytics-compat",p0="@firebase/analytics",f0="@firebase/app-check-compat",m0="@firebase/app-check",g0="@firebase/auth",x0="@firebase/auth-compat",y0="@firebase/database",v0="@firebase/data-connect",b0="@firebase/database-compat",w0="@firebase/functions",k0="@firebase/functions-compat",S0="@firebase/installations",E0="@firebase/installations-compat",j0="@firebase/messaging",_0="@firebase/messaging-compat",T0="@firebase/performance",I0="@firebase/performance-compat",R0="@firebase/remote-config",C0="@firebase/remote-config-compat",A0="@firebase/storage",O0="@firebase/storage-compat",P0="@firebase/firestore",N0="@firebase/ai",L0="@firebase/firestore-compat",$0="firebase",D0="12.19.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ra="[DEFAULT]",M0={[Ia]:"fire-core",[u0]:"fire-core-compat",[p0]:"fire-analytics",[h0]:"fire-analytics-compat",[m0]:"fire-app-check",[f0]:"fire-app-check-compat",[g0]:"fire-auth",[x0]:"fire-auth-compat",[y0]:"fire-rtdb",[v0]:"fire-data-connect",[b0]:"fire-rtdb-compat",[w0]:"fire-fn",[k0]:"fire-fn-compat",[S0]:"fire-iid",[E0]:"fire-iid-compat",[j0]:"fire-fcm",[_0]:"fire-fcm-compat",[T0]:"fire-perf",[I0]:"fire-perf-compat",[R0]:"fire-rc",[C0]:"fire-rc-compat",[A0]:"fire-gcs",[O0]:"fire-gcs-compat",[P0]:"fire-fst",[L0]:"fire-fst-compat",[N0]:"fire-vertex","fire-js":"fire-js",[$0]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ys=new Map,F0=new Map,Ca=new Map;function rd(t,e){try{t.container.addComponent(e)}catch(n){Yt.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function oi(t){const e=t.name;if(Ca.has(e))return Yt.debug(`There were multiple attempts to register component ${e}.`),!1;Ca.set(e,t);for(const n of ys.values())rd(n,t);for(const n of F0.values())rd(n,t);return!0}function xp(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function _t(t){return t==null?!1:t.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const U0={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Wt=new Ii("app","Firebase",U0);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class B0{constructor(e,n,r){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Er("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Wt.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ri=D0;function yp(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r={name:Ra,automaticDataCollectionEnabled:!0,...e},i=r.name;if(typeof i!="string"||!i)throw Wt.create("bad-app-name",{appName:String(i)});if(n||(n=up()),!n)throw Wt.create("no-options");const o=ys.get(i);if(o)if(Sr(n,o.options)){if(Sr(r,o.config))return o;throw Wt.create("duplicate-app",{appName:i,mismatchedParam:"config",oldValue:JSON.stringify(o.config),newValue:JSON.stringify(r)})}else throw Wt.create("duplicate-app",{appName:i,mismatchedParam:"options",oldValue:JSON.stringify(o.options),newValue:JSON.stringify(n)});const a=new Kw(i);for(const c of Ca.values())a.addComponent(c);const l=new B0(n,r,a);return ys.set(i,l),l}function z0(t=Ra){const e=ys.get(t);if(!e&&t===Ra&&up())return yp();if(!e)throw Wt.create("no-app",{appName:t});return e}function yr(t,e,n){let r=M0[t]??t;n&&(r+=`-${n}`);const i=r.match(/\s|\//),o=e.match(/\s|\//);if(i||o){const a=[`Unable to register library "${r}" with version "${e}":`];i&&a.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&o&&a.push("and"),o&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Yt.warn(a.join(" "));return}oi(new Er(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const H0="firebase-heartbeat-database",V0=1,ai="firebase-heartbeat-store";let Do=null;function vp(){return Do||(Do=o0(H0,V0,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(ai)}catch(n){console.warn(n)}}}}).catch(t=>{throw Wt.create("idb-open",{originalErrorMessage:t.message})})),Do}async function W0(t){try{const n=(await vp()).transaction(ai),r=await n.objectStore(ai).get(bp(t));return await n.done,r}catch(e){if(e instanceof Rn)Yt.warn(e.message);else{const n=Wt.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Yt.warn(n.message)}}}async function id(t,e){try{const r=(await vp()).transaction(ai,"readwrite");await r.objectStore(ai).put(e,bp(t)),await r.done}catch(n){if(n instanceof Rn)Yt.warn(n.message);else{const r=Wt.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});Yt.warn(r.message)}}}function bp(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const q0=1024,K0=30;class G0{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new Y0(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,n;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),o=sd();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===o||this._heartbeatsCache.heartbeats.some(a=>a.date===o))return;if(this._heartbeatsCache.heartbeats.push({date:o,agent:i}),this._heartbeatsCache.heartbeats.length>K0){const a=J0(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){Yt.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=sd(),{heartbeatsToSend:r,unsentEntries:i}=Z0(this._heartbeatsCache.heartbeats),o=cp(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),o}catch(n){return Yt.warn(n),""}}}function sd(){return new Date().toISOString().substring(0,10)}function Z0(t,e=q0){const n=[];let r=t.slice();for(const i of t){const o=n.find(a=>a.agent===i.agent);if(o){if(o.dates.push(i.date),od(n)>e){o.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),od(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class Y0{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Lw()?$w().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await W0(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return id(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return id(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function od(t){return cp(JSON.stringify({version:2,heartbeats:t})).length}function J0(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let r=1;r<t.length;r++)t[r].date<n&&(n=t[r].date,e=r);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function X0(t){oi(new Er("platform-logger",e=>new c0(e),"PRIVATE")),oi(new Er("heartbeat",e=>new G0(e),"PRIVATE")),yr(Ia,nd,t),yr(Ia,nd,"esm2020"),yr("fire-js","")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */X0("");var Q0="firebase",ek="12.19.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */yr(Q0,ek,"app");function wp(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const tk=wp,kp=new Ii("auth","Firebase",wp());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vs=new fp("@firebase/auth");function is(t,...e){vs.logLevel<=ue.WARN&&vs.warn(`Auth (${Ri}): ${t}`,...e)}function ss(t,...e){vs.logLevel<=ue.ERROR&&vs.error(`Auth (${Ri}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jt(t,...e){throw ml(t,...e)}function it(t,...e){return ml(t,...e)}function fl(t,e,n){const r={...tk(),[e]:n};return new Ii("auth","Firebase",r).create(e,{appName:t.name})}function wn(t){return fl(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function ml(t,...e){if(typeof t!="string"){const n=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=t.name),t._errorFactory.create(n,...r)}return kp.create(t,...e)}function $(t,e,...n){if(!t)throw ml(e,...n)}function qt(t){const e="INTERNAL ASSERTION FAILED: "+t;throw ss(e),new Error(e)}function Xt(t,e){t||qt(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Aa(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.href)||""}function Sp(){return ad()==="http:"||ad()==="https:"}function ad(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nk(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Sp()||Ow()||"connection"in navigator)?navigator.onLine:!0}function rk(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ci{constructor(e,n){this.shortDelay=e,this.longDelay=n,Xt(n>e,"Short delay should be less than long delay!"),this.isMobile=Cw()||Pw()}get(){return nk()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gl(t,e){Xt(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ep{static initialize(e,n,r){this.fetchImpl=e,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;qt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;qt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;qt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ik={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sk=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],ok=new Ci(3e4,6e4);function Nt(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function kt(t,e,n,r,i={}){return jp(t,i,async()=>{let o={},a={};r&&(e==="GET"?a=r:o={body:JSON.stringify(r)});const l=Or({...a,key:t.config.apiKey}).slice(1),c=await t._getAdditionalHeaders();c["Content-Type"]="application/json",t.languageCode&&(c["X-Firebase-Locale"]=t.languageCode);const d={method:e,headers:c,...o};return Aw()||(d.referrerPolicy="strict-origin-when-cross-origin"),t.emulatorConfig&&hl(t.emulatorConfig.host)&&(d.credentials="include"),Ep.fetch()(await _p(t,t.config.apiHost,n,l),d)})}async function jp(t,e,n){t._canInitEmulator=!1;const r={...ik,...e};try{const i=new lk(t),o=await Promise.race([n(),i.promise]);i.clearNetworkTimeout();const a=await o.json();if("needConfirmation"in a)throw Zr(t,"account-exists-with-different-credential",a);if(o.ok&&!("errorMessage"in a))return a;{const l=o.ok?a.errorMessage:a.error.message,[c,d]=l.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw Zr(t,"credential-already-in-use",a);if(c==="EMAIL_EXISTS")throw Zr(t,"email-already-in-use",a);if(c==="USER_DISABLED")throw Zr(t,"user-disabled",a);const u=r[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw fl(t,u,d);Jt(t,u)}}catch(i){if(i instanceof Rn)throw i;Jt(t,"network-request-failed",{message:String(i)})}}async function Js(t,e,n,r,i={}){const o=await kt(t,e,n,r,i);return"mfaPendingCredential"in o&&Jt(t,"multi-factor-auth-required",{_serverResponse:o}),o}async function _p(t,e,n,r){const i=`${e}${n}?${r}`,o=t,a=o.config.emulator?gl(t.config,i):`${t.config.apiScheme}://${i}`;return sk.includes(n)&&(await o._persistenceManagerAvailable,o._getPersistenceType()==="COOKIE")?o._getPersistence()._getFinalTarget(a).toString():a}function ak(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class lk{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(it(this.auth,"network-request-failed")),ok.get())})}}function Zr(t,e,n){const r={appName:t.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const i=it(t,e,r);return i.customData._tokenResponse=n,i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ld(t){return t!==void 0&&t.getResponse!==void 0}function cd(t){return t!==void 0&&t.enterprise!==void 0}class Tp{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return ak(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ck(t){return(await kt(t,"GET","/v1/recaptchaParams")).recaptchaSiteKey||""}async function Ip(t,e){return kt(t,"GET","/v2/recaptchaConfig",Nt(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function dk(t,e){return kt(t,"POST","/v1/accounts:delete",e)}async function bs(t,e){return kt(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ei(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function uk(t,e=!1){const n=tr(t),r=await n.getIdToken(e),i=xl(r);$(i&&i.exp&&i.auth_time&&i.iat,n.auth,"internal-error");const o=typeof i.firebase=="object"?i.firebase:void 0,a=o==null?void 0:o.sign_in_provider;return{claims:i,token:r,authTime:ei(Mo(i.auth_time)),issuedAtTime:ei(Mo(i.iat)),expirationTime:ei(Mo(i.exp)),signInProvider:a||null,signInSecondFactor:(o==null?void 0:o.sign_in_second_factor)||null}}function Mo(t){return Number(t)*1e3}function xl(t){const[e,n,r]=t.split(".");if(e===void 0||n===void 0||r===void 0)return ss("JWT malformed, contained fewer than 3 sections"),null;try{const i=dp(n);return i?JSON.parse(i):(ss("Failed to decode base64 JWT payload"),null)}catch(i){return ss("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function dd(t){const e=xl(t);return $(e,"internal-error"),$(typeof e.exp<"u","internal-error"),$(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function li(t,e,n=!1){if(n)return e;try{return await e}catch(r){throw r instanceof Rn&&hk(r)&&t.auth.currentUser===t&&await t.auth.signOut(),r}}function hk({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pk{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Oa{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=ei(this.lastLoginAt),this.creationTime=ei(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ws(t){var h;const e=t.auth,n=await t.getIdToken(),r=await li(t,bs(e,{idToken:n}));$(r==null?void 0:r.users.length,e,"internal-error");const i=r.users[0];t._notifyReloadListener(i);const o=(h=i.providerUserInfo)!=null&&h.length?Rp(i.providerUserInfo):[],a=mk(t.providerData,o),l=t.isAnonymous,c=!(t.email&&i.passwordHash)&&!(a!=null&&a.length),d=l?c:!1,u={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:a,metadata:new Oa(i.createdAt,i.lastLoginAt),isAnonymous:d};Object.assign(t,u)}async function fk(t){const e=tr(t);await ws(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function mk(t,e){return[...t.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function Rp(t){return t.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function gk(t,e){const n=await jp(t,{},async()=>{const r=Or({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:o}=t.config,a=await _p(t,i,"/v1/token",`key=${o}`),l=await t._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";const c={method:"POST",headers:l,body:r};return t.emulatorConfig&&hl(t.emulatorConfig.host)&&(c.credentials="include"),Ep.fetch()(a,c)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function xk(t,e){return kt(t,"POST","/v2/accounts:revokeToken",Nt(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vr{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){$(e.idToken,"internal-error"),$(typeof e.idToken<"u","internal-error"),$(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):dd(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){$(e.length!==0,"internal-error");const n=dd(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:($(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:r,refreshToken:i,expiresIn:o}=await gk(e,n);this.updateTokensAndExpiration(r,i,Number(o))}updateTokensAndExpiration(e,n,r){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,n){const{refreshToken:r,accessToken:i,expirationTime:o}=n,a=new vr;return r&&($(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&($(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),o&&($(typeof o=="number","internal-error",{appName:e}),a.expirationTime=o),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new vr,this.toJSON())}_performRefresh(){return qt("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cn(t,e){$(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class gt{constructor({uid:e,auth:n,stsTokenManager:r,...i}){this.providerId="firebase",this.proactiveRefresh=new pk(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new Oa(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const n=await li(this,this.stsTokenManager.getToken(this.auth,e));return $(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return uk(this,e)}reload(){return fk(this)}_assign(e){this!==e&&($(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new gt({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){$(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),n&&await ws(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(_t(this.auth.app))return Promise.reject(wn(this.auth));const e=await this.getIdToken();return await li(this,dk(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const r=n.displayName??void 0,i=n.email??void 0,o=n.phoneNumber??void 0,a=n.photoURL??void 0,l=n.tenantId??void 0,c=n._redirectEventId??void 0,d=n.createdAt??void 0,u=n.lastLoginAt??void 0,{uid:h,emailVerified:p,isAnonymous:m,providerData:x,stsTokenManager:y}=n;$(h&&y,e,"internal-error");const k=vr.fromJSON(this.name,y);$(typeof h=="string",e,"internal-error"),cn(r,e.name),cn(i,e.name),$(typeof p=="boolean",e,"internal-error"),$(typeof m=="boolean",e,"internal-error"),cn(o,e.name),cn(a,e.name),cn(l,e.name),cn(c,e.name),cn(d,e.name),cn(u,e.name);const _=new gt({uid:h,auth:e,email:i,emailVerified:p,displayName:r,isAnonymous:m,photoURL:a,phoneNumber:o,tenantId:l,stsTokenManager:k,createdAt:d,lastLoginAt:u});return x&&Array.isArray(x)&&(_.providerData=x.map(E=>({...E}))),c&&(_._redirectEventId=c),_}static async _fromIdTokenResponse(e,n,r=!1){const i=new vr;i.updateFromServerResponse(n);const o=new gt({uid:n.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await ws(o),o}static async _fromGetAccountInfoResponse(e,n,r){const i=n.users[0];$(i.localId!==void 0,"internal-error");const o=i.providerUserInfo!==void 0?Rp(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!(o!=null&&o.length),l=new vr;l.updateFromIdToken(r);const c=new gt({uid:i.localId,auth:e,stsTokenManager:l,isAnonymous:a}),d={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:o,metadata:new Oa(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(o!=null&&o.length)};return Object.assign(c,d),c}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ud=new Map;function Kt(t){Xt(t instanceof Function,"Expected a class definition");let e=ud.get(t);return e?(Xt(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,ud.set(t,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cp{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}Cp.type="NONE";const hd=Cp;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function os(t,e,n){return`firebase:${t}:${e}:${n}`}class qn{constructor(e,n,r){this.persistence=e,this.auth=n,this.userKey=r;const{config:i,name:o}=this.auth;this.fullUserKey=os(this.userKey,i.apiKey,o),this.fullPersistenceKey=os("persistence",i.apiKey,o),this.boundEventHandler=n._onStorageEvent.bind(n);try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await bs(this.auth,{idToken:e}).catch(()=>{});return n?gt._fromGetAccountInfoResponse(this.auth,n,e):null}return gt._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,n,r="authUser"){if(!n.length)return new qn(Kt(hd),e,r);const i=(await Promise.all(n.map(async d=>{try{if(await d._isAvailable())return d}catch{return}}))).filter(d=>d);let o=i[0]||Kt(hd);const a=os(r,e.config.apiKey,e.name);let l=null;for(const d of n)try{const u=await d._get(a);if(u){let h;if(typeof u=="string"){const p=await bs(e,{idToken:u}).catch(()=>{});if(!p)break;h=await gt._fromGetAccountInfoResponse(e,p,u)}else h=gt._fromJSON(e,u);d!==o&&(l=h),o=d;break}}catch{}const c=i.filter(d=>d._shouldAllowMigration);return!o._shouldAllowMigration||!c.length?new qn(o,e,r):(o=c[0],l&&await o._set(a,l.toJSON()),await Promise.all(n.map(async d=>{if(d!==o)try{await d._remove(a)}catch{}})),new qn(o,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pd(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Np(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Ap(e))return"Firefox";if(e.includes("silk/"))return"Silk";if($p(e))return"Blackberry";if(Dp(e))return"Webos";if(Op(e))return"Safari";if((e.includes("chrome/")||Pp(e))&&!e.includes("edge/"))return"Chrome";if(Lp(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=t.match(n);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function Ap(t=Ge()){return/firefox\//i.test(t)}function Op(t=Ge()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Pp(t=Ge()){return/crios\//i.test(t)}function Np(t=Ge()){return/iemobile/i.test(t)}function Lp(t=Ge()){return/android/i.test(t)}function $p(t=Ge()){return/blackberry/i.test(t)}function Dp(t=Ge()){return/webos/i.test(t)}function yl(t=Ge()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function yk(t=Ge()){var e;return yl(t)&&!!((e=window.navigator)!=null&&e.standalone)}function vk(){return Nw()&&document.documentMode===10}function Mp(t=Ge()){return yl(t)||Lp(t)||Dp(t)||$p(t)||/windows phone/i.test(t)||Np(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fp(t,e=[]){let n;switch(t){case"Browser":n=pd(Ge());break;case"Worker":n=`${pd(Ge())}-${t}`;break;default:n=t}const r=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${Ri}/${r}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bk{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const r=o=>new Promise((a,l)=>{try{const c=e(o);a(c)}catch(c){l(c)}});r.onAbort=n,this.queue.push(r);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const r of this.queue)await r(e),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const i of n)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function wk(t,e={}){return kt(t,"GET","/v2/passwordPolicy",Nt(t,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kk=6;class Sk{constructor(e){var r;const n=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??kk,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((r=e.allowedNonAlphanumericCharacters)==null?void 0:r.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,n),this.validatePasswordCharacterOptions(e,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(e,n){const r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=e.length>=r),i&&(n.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,n,r,i,o){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=o))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ek{constructor(e,n,r,i){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new fd(this),this.idTokenSubscription=new fd(this),this.beforeStateQueue=new bk(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=kp,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(o=>this._resolvePersistenceManagerAvailable=o)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=Kt(n)),this._initializationPromise=this.queue(async()=>{var r,i,o;if(!this._deleted){try{this.persistenceManager=await qn.create(this,e)}catch(a){is(`Failed to initialize persistence: ${a}`),this.persistenceManager=await qn.create(this,[])}finally{(r=this._resolvePersistenceManagerAvailable)==null||r.call(this)}if(!this._deleted){if((i=this._popupRedirectResolver)!=null&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(n)}catch(a){is(`Failed to initialize current user: ${a}`),await this.directlySetCurrentUser(null).catch(()=>{})}this.lastNotifiedUid=((o=this.currentUser)==null?void 0:o.uid)||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await bs(this,{idToken:e}),r=await gt._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var o;if(_t(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(l,l))}):this.directlySetCurrentUser(null)}const n=await this.assertedPersistence.getCurrentUser();let r=n,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=(o=this.redirectUser)==null?void 0:o._redirectEventId,l=r==null?void 0:r._redirectEventId,c=await this.tryRedirectSignIn(e);(!a||a===l)&&(c!=null&&c.user)&&(r=c.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(a){r=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return $(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await ws(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=rk()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(_t(this.app))return Promise.reject(wn(this));const n=e?tr(e):null;return n&&$(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&$(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return _t(this.app)?Promise.reject(wn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return _t(this.app)?Promise.reject(wn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Kt(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await wk(this),n=new Sk(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Ii("auth","Firebase",e())}onAuthStateChanged(e,n,r){return this.registerStateListener(this.authStateSubscription,e,n,r)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,r){return this.registerStateListener(this.idTokenSubscription,e,n,r)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await xk(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,n){const r=await this.getOrInitRedirectPersistenceManager(n);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&Kt(e)||this._popupRedirectResolver;$(n,this,"argument-error"),this.redirectPersistenceManager=await qn.create(this,[Kt(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,r;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)==null?void 0:n._redirectEventId)===e?this._currentUser:((r=this.redirectUser)==null?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((n=this.currentUser)==null?void 0:n.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,r,i){if(this._deleted)return()=>{};const o=typeof n=="function"?n:n.next.bind(n);let a=!1;const l=this._isInitialized?Promise.resolve():this._initializationPromise;if($(l,this,"internal-error"),l.then(()=>{a||o(this.currentUser)}).catch(c=>{if(!a)if(typeof n!="function"&&n.error)n.error(c);else if(r)r(c);else throw c}),typeof n=="function"){const c=e.addObserver(n,r,i);return()=>{a=!0,c()}}else{const c=e.addObserver(n);return()=>{a=!0,c()}}}async directlySetCurrentUser(e){if(this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,this.persistenceManager)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(n){const r=(n==null?void 0:n.message)||String(n),i=fl(this,"internal-error",`An internal AuthError has occurred: ${r}`);throw i.customData={originalError:n},i}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return $(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Fp(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var i;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await((i=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:i.getHeartbeatsHeader());n&&(e["X-Firebase-Client"]=n);const r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){var n;if(_t(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((n=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:n.getToken());return e!=null&&e.error&&is(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function Cn(t){return tr(t)}class fd{constructor(e){this.auth=e,this.observer=null,this.addObserver=Uw(n=>this.observer=n)}get next(){return $(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ai={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function jk(t){Ai=t}function vl(t){return Ai.loadJS(t)}function _k(){return Ai.recaptchaV2Script}function Tk(){return Ai.recaptchaEnterpriseScript}function Ik(){return Ai.gapiScript}function Up(t){return`__${t}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rk=500,Ck=6e4,Hi=1e12;class Ak{constructor(e){this.auth=e,this.counter=Hi,this._widgets=new Map}render(e,n){const r=this.counter;return this._widgets.set(r,new Nk(e,this.auth.name,n||{})),this.counter++,r}reset(e){var r;const n=e||Hi;(r=this._widgets.get(n))==null||r.delete(),this._widgets.delete(n)}getResponse(e){var r;const n=e||Hi;return((r=this._widgets.get(n))==null?void 0:r.getResponse())||""}async execute(e){var r;const n=e||Hi;return(r=this._widgets.get(n))==null||r.execute(),""}}class Ok{constructor(){this.enterprise=new Pk}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class Pk{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class Nk{constructor(e,n,r){this.params=r,this.timerId=null,this.deleted=!1,this.responseToken=null,this.clickHandler=()=>{this.execute()};const i=typeof e=="string"?document.getElementById(e):e;$(i,"argument-error",{appName:n}),this.container=i,this.isVisible=this.params.size!=="invisible",this.isVisible?this.execute():this.container.addEventListener("click",this.clickHandler)}getResponse(){return this.checkIfDeleted(),this.responseToken}delete(){this.checkIfDeleted(),this.deleted=!0,this.timerId&&(clearTimeout(this.timerId),this.timerId=null),this.container.removeEventListener("click",this.clickHandler)}execute(){this.checkIfDeleted(),!this.timerId&&(this.timerId=window.setTimeout(()=>{this.responseToken=Lk(50);const{callback:e,"expired-callback":n}=this.params;if(e)try{e(this.responseToken)}catch{}this.timerId=window.setTimeout(()=>{if(this.timerId=null,this.responseToken=null,n)try{n()}catch{}this.isVisible&&this.execute()},Ck)},Rk))}checkIfDeleted(){if(this.deleted)throw new Error("reCAPTCHA mock was already deleted!")}}function Lk(t){const e=[],n="1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";for(let r=0;r<t;r++)e.push(n.charAt(Math.floor(Math.random()*n.length)));return e.join("")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $k="recaptcha-enterprise",ti="NO_RECAPTCHA",md="onFirebaseAuthREInstanceReady";class Vt{constructor(e){this.type=$k,this.auth=Cn(e)}async verify(e="verify",n=!1){async function r(o){if(!n){if(o.tenantId==null&&o._agentRecaptchaConfig!=null)return o._agentRecaptchaConfig.siteKey;if(o.tenantId!=null&&o._tenantRecaptchaConfigs[o.tenantId]!==void 0)return o._tenantRecaptchaConfigs[o.tenantId].siteKey}return new Promise(async(a,l)=>{Ip(o,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)l(new Error("recaptcha Enterprise site key undefined"));else{const d=new Tp(c);return o.tenantId==null?o._agentRecaptchaConfig=d:o._tenantRecaptchaConfigs[o.tenantId]=d,a(d.siteKey)}}).catch(c=>{l(c)})})}function i(o,a,l){const c=window.grecaptcha;cd(c)?c.enterprise.ready(()=>{c.enterprise.execute(o,{action:e}).then(d=>{a(d)}).catch(()=>{a(ti)})}):l(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Ok().execute("siteKey",{action:"verify"}):new Promise((o,a)=>{r(this.auth).then(async l=>{if(!n&&cd(window.grecaptcha)&&Vt.scriptInjectionDeferred)await Vt.scriptInjectionDeferred.promise,i(l,o,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let c=Tk();c.length!==0&&(c+=l+`&onload=${md}`),Vt.scriptInjectionDeferred=new pp,window[md]=()=>{var d;(d=Vt.scriptInjectionDeferred)==null||d.resolve()},vl(c).then(()=>{var d;return(d=Vt.scriptInjectionDeferred)==null?void 0:d.promise}).then(()=>{i(l,o,a)}).catch(d=>{a(d)})}}).catch(l=>{a(l)})})}}Vt.scriptInjectionDeferred=null;async function Fo(t,e,n,r=!1,i=!1){const o=new Vt(t);let a;if(i)a=ti;else try{a=await o.verify(n)}catch{a=await o.verify(n,!0)}const l={...e};if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in l){const c=l.phoneEnrollmentInfo.phoneNumber,d=l.phoneEnrollmentInfo.recaptchaToken;Object.assign(l,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:d,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in l){const c=l.phoneSignInInfo.recaptchaToken;Object.assign(l,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return l}return r?Object.assign(l,{captchaResp:a}):Object.assign(l,{captchaResponse:a}),Object.assign(l,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(l,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),l}async function Uo(t,e,n,r,i){var o;if((o=t._getRecaptchaConfig())!=null&&o.isProviderEnabled("PHONE_PROVIDER")){const a=await Fo(t,e,n);return r(t,a).catch(async l=>{var c;if(((c=t._getRecaptchaConfig())==null?void 0:c.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(l.code==="auth/missing-recaptcha-token"||l.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${n} flow.`);const d=await Fo(t,e,n,!1,!0);return r(t,d)}return Promise.reject(l)})}else{const a=await Fo(t,e,n,!1,!0);return r(t,a)}}async function Dk(t){const e=Cn(t),n=await Ip(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new Tp(n);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new Vt(e).verify()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mk(t,e){const n=xp(t,"auth");if(n.isInitialized()){const i=n.getImmediate(),o=n.getOptions();if(Sr(o,e??{}))return i;Jt(i,"already-initialized")}return n.initialize({options:e})}function Fk(t,e){const n=(e==null?void 0:e.persistence)||[],r=(Array.isArray(n)?n:[n]).map(Kt);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function Uk(t,e,n){const r=Cn(t);$(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const i=!1,o=Bp(e),{host:a,port:l}=Bk(e),c=l===null?"":`:${l}`,d={url:`${o}//${a}${c}/`},u=Object.freeze({host:a,port:l,protocol:o.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!r._canInitEmulator){$(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),$(Sr(d,r.config.emulator)&&Sr(u,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=d,r.emulatorConfig=u,r.settings.appVerificationDisabledForTesting=!0,hl(a)?Hw(`${o}//${a}${c}`):zk()}function Bp(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function Bk(t){const e=Bp(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){const o=i[1];return{host:o,port:gd(r.substr(o.length+1))}}else{const[o,a]=r.split(":");return{host:o,port:gd(a)}}}function gd(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function zk(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bl{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return qt("not implemented")}_getIdTokenResponse(e){return qt("not implemented")}_linkToIdToken(e,n){return qt("not implemented")}_getReauthenticationResolver(e){return qt("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function br(t,e){return Js(t,"POST","/v1/accounts:signInWithIdp",Nt(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hk="http://localhost";class Jn extends bl{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Jn(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):Jt("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i,...o}=n;if(!r||!i)return null;const a=new Jn(r,i);return a.idToken=o.idToken||void 0,a.accessToken=o.accessToken||void 0,a.secret=o.secret,a.nonce=o.nonce,a.pendingToken=o.pendingToken||null,a}_getIdTokenResponse(e){const n=this.buildRequest();return br(e,n)}_linkToIdToken(e,n){const r=this.buildRequest();return r.idToken=n,br(e,r)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,br(e,n)}buildRequest(){const e={requestUri:Hk,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=Or(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function xd(t,e){return kt(t,"POST","/v1/accounts:sendVerificationCode",Nt(t,e))}async function Vk(t,e){return Js(t,"POST","/v1/accounts:signInWithPhoneNumber",Nt(t,e))}async function Wk(t,e){const n=await Js(t,"POST","/v1/accounts:signInWithPhoneNumber",Nt(t,e));if(n.temporaryProof)throw Zr(t,"account-exists-with-different-credential",n);return n}const qk={USER_NOT_FOUND:"user-not-found"};async function Kk(t,e){const n={...e,operation:"REAUTH"};return Js(t,"POST","/v1/accounts:signInWithPhoneNumber",Nt(t,n),qk)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ni extends bl{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,n){return new ni({verificationId:e,verificationCode:n})}static _fromTokenResponse(e,n){return new ni({phoneNumber:e,temporaryProof:n})}_getIdTokenResponse(e){return Vk(e,this._makeVerificationRequest())}_linkToIdToken(e,n){return Wk(e,{idToken:n,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return Kk(e,this._makeVerificationRequest())}_makeVerificationRequest(){const{temporaryProof:e,phoneNumber:n,verificationId:r,verificationCode:i}=this.params;return e&&n?{temporaryProof:e,phoneNumber:n}:{sessionInfo:r,code:i}}toJSON(){const e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));const{verificationId:n,verificationCode:r,phoneNumber:i,temporaryProof:o}=e;return!r&&!n&&!i&&!o?null:new ni({verificationId:n,verificationCode:r,phoneNumber:i,temporaryProof:o})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zp{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Oi extends zp{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pn extends Oi{constructor(){super("facebook.com")}static credential(e){return Jn._fromParams({providerId:pn.PROVIDER_ID,signInMethod:pn.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return pn.credentialFromTaggedObject(e)}static credentialFromError(e){return pn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return pn.credential(e.oauthAccessToken)}catch{return null}}}pn.FACEBOOK_SIGN_IN_METHOD="facebook.com";pn.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fn extends Oi{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Jn._fromParams({providerId:fn.PROVIDER_ID,signInMethod:fn.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return fn.credentialFromTaggedObject(e)}static credentialFromError(e){return fn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r}=e;if(!n&&!r)return null;try{return fn.credential(n,r)}catch{return null}}}fn.GOOGLE_SIGN_IN_METHOD="google.com";fn.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mn extends Oi{constructor(){super("github.com")}static credential(e){return Jn._fromParams({providerId:mn.PROVIDER_ID,signInMethod:mn.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return mn.credentialFromTaggedObject(e)}static credentialFromError(e){return mn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return mn.credential(e.oauthAccessToken)}catch{return null}}}mn.GITHUB_SIGN_IN_METHOD="github.com";mn.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gn extends Oi{constructor(){super("twitter.com")}static credential(e,n){return Jn._fromParams({providerId:gn.PROVIDER_ID,signInMethod:gn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return gn.credentialFromTaggedObject(e)}static credentialFromError(e){return gn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=e;if(!n||!r)return null;try{return gn.credential(n,r)}catch{return null}}}gn.TWITTER_SIGN_IN_METHOD="twitter.com";gn.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jr{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,r,i=!1){const o=await gt._fromIdTokenResponse(e,r,i),a=yd(r);return new jr({user:o,providerId:a,_tokenResponse:r,operationType:n})}static async _forOperation(e,n,r){await e._updateTokensIfNecessary(r,!0);const i=yd(r);return new jr({user:e,providerId:i,_tokenResponse:r,operationType:n})}}function yd(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ks extends Rn{constructor(e,n,r,i){super(n.code,n.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,ks.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,n,r,i){return new ks(e,n,r,i)}}function Hp(t,e,n,r){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(o=>{throw o.code==="auth/multi-factor-auth-required"?ks._fromErrorAndOperation(t,o,e,r):o})}async function Gk(t,e,n=!1){const r=await li(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return jr._forOperation(t,"link",r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Zk(t,e,n=!1){const{auth:r}=t;if(_t(r.app))return Promise.reject(wn(r));const i="reauthenticate";try{const o=await li(t,Hp(r,i,e,t),n);$(o.idToken,r,"internal-error");const a=xl(o.idToken);$(a,r,"internal-error");const{sub:l}=a;return $(t.uid===l,r,"user-mismatch"),jr._forOperation(t,i,o)}catch(o){throw(o==null?void 0:o.code)==="auth/user-not-found"&&Jt(r,"user-mismatch"),o}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Vp(t,e,n=!1){if(_t(t.app))return Promise.reject(wn(t));const r="signIn",i=await Hp(t,r,e),o=await jr._fromIdTokenResponse(t,r,i);return n||await t._updateCurrentUser(o.user),o}async function Yk(t,e){return Vp(Cn(t),e)}function Jk(t,e,n,r){return tr(t).onIdTokenChanged(e,n,r)}function Xk(t,e,n){return tr(t).beforeAuthStateChanged(e,n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vd(t,e){return kt(t,"POST","/v2/accounts/mfaEnrollment:start",Nt(t,e))}const Ss="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wp{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(Ss,"1"),this.storage.removeItem(Ss),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qk=1e3,e1=10;class qp extends Wp{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Mp(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),i=this.localCache[n];r!==i&&e(n,i,r)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((a,l,c)=>{this.notifyListeners(a,c)});return}const r=e.key;n?this.detachListener():this.stopPolling();const i=()=>{const a=this.storage.getItem(r);!n&&this.localCache[r]===a||this.notifyListeners(r,a)},o=this.storage.getItem(r);vk()&&o!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,e1):i()}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const i of Array.from(r))i(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:r}),!0)})},Qk)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}qp.type="LOCAL";const t1=qp;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kp extends Wp{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}Kp.type="SESSION";const Gp=Kp;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function n1(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xs{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(i=>i.isListeningto(e));if(n)return n;const r=new Xs(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:r,eventType:i,data:o}=n.data,a=this.handlersMap[i];if(!(a!=null&&a.size))return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:i});const l=Array.from(a).map(async d=>d(n.origin,o)),c=await n1(l);n.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:c})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Xs.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wl(t="",e=10){let n="";for(let r=0;r<e;r++)n+=Math.floor(Math.random()*10);return t+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class r1{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,r=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let o,a;return new Promise((l,c)=>{const d=wl("",20);i.port1.start();const u=setTimeout(()=>{c(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(h){const p=h;if(p.data.eventId===d)switch(p.data.status){case"ack":clearTimeout(u),o=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(o),l(p.data.response);break;default:clearTimeout(u),clearTimeout(o),c(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:d,data:n},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Oe(){return window}function i1(t){Oe().location.href=t}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kl(){return typeof Oe().WorkerGlobalScope<"u"&&typeof Oe().importScripts=="function"}async function s1(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function o1(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)==null?void 0:t.controller)||null}function a1(){return kl()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zp="firebaseLocalStorageDb",l1=1,Es="firebaseLocalStorage",Yp="fbase_key";class Pi{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function Qs(t,e){return t.transaction([Es],e?"readwrite":"readonly").objectStore(Es)}function c1(){const t=indexedDB.deleteDatabase(Zp);return new Pi(t).toPromise()}function Jp(){const t=indexedDB.open(Zp,l1);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(Es,{keyPath:Yp})}catch(i){n(i)}}),t.addEventListener("success",async()=>{const r=t.result;r.objectStoreNames.contains(Es)?e(r):(r.close(),await c1(),e(await Jp()))})})}async function bd(t,e,n){const r=Qs(t,!0).put({[Yp]:e,value:n});return new Pi(r).toPromise()}async function d1(t,e){const n=Qs(t,!1).get(e),r=await new Pi(n).toPromise();return r===void 0?null:r.value}function wd(t,e){const n=Qs(t,!0).delete(e);return new Pi(n).toPromise()}const u1=800,h1=3;class Xp{registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow))}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow))}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopPolling(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&(this.isClosing=!1,Object.keys(this.listeners).length>0&&this.startPolling())},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.dbPromise?this.dbPromise:(this.dbPromise=Jp(),this.dbPromise.catch(()=>{this.dbPromise=null}),this.dbPromise)}async _withRetries(e){let n=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(n++>h1)throw r;if(this.dbPromise){const i=this.dbPromise;this.dbPromise=null;try{(await i).close()}catch{}}}}async initializeServiceWorkerMessaging(){return kl()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Xs._getInstance(a1()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var n,r;if(this.activeServiceWorker=await s1(),!this.activeServiceWorker)return;this.sender=new r1(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(n=e[0])!=null&&n.fulfilled&&(r=e[0])!=null&&r.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||o1()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{return indexedDB?(await this._withRetries(async e=>{await bd(e,Ss,"1"),await wd(e,Ss)}),!0):!1}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>bd(r,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(r=>d1(r,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>wd(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){if(this.isClosing)return[];try{const e=await this._withRetries(i=>{const o=Qs(i,!1).getAll();return new Pi(o).toPromise()});if(this.isClosing)return[];if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(e.length!==0)for(const{fbase_key:i,value:o}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(o)&&(this.notifyListeners(i,o),n.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}catch(e){return this.isClosing||is(`Firebase Auth cross-tab polling failed with error: ${e}`),[]}}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const i of Array.from(r))i(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),u1)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.startPolling(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopPolling(),this.unregisterLifecycleListeners())}}Xp.type="LOCAL";const p1=Xp;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kd(t,e){return kt(t,"POST","/v2/accounts/mfaSignIn:start",Nt(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bo=Up("rcb"),f1=new Ci(3e4,6e4);class m1{constructor(){var e;this.hostLanguage="",this.counter=0,this.librarySeparatelyLoaded=!!((e=Oe().grecaptcha)!=null&&e.render)}load(e,n=""){return $(g1(n),e,"argument-error"),this.shouldResolveImmediately(n)&&ld(Oe().grecaptcha)?Promise.resolve(Oe().grecaptcha):new Promise((r,i)=>{const o=Oe().setTimeout(()=>{i(it(e,"network-request-failed"))},f1.get());Oe()[Bo]=()=>{Oe().clearTimeout(o),delete Oe()[Bo];const l=Oe().grecaptcha;if(!l||!ld(l)){i(it(e,"internal-error"));return}const c=l.render;l.render=(d,u)=>{const h=c(d,u);return this.counter++,h},this.hostLanguage=n,r(l)};const a=`${_k()}?${Or({onload:Bo,render:"explicit",hl:n})}`;vl(a).catch(()=>{clearTimeout(o),i(it(e,"internal-error"))})})}clearedOneInstance(){this.counter--}shouldResolveImmediately(e){var n;return!!((n=Oe().grecaptcha)!=null&&n.render)&&(e===this.hostLanguage||this.counter>0||this.librarySeparatelyLoaded)}}function g1(t){return t.length<=6&&/^\s*[a-zA-Z0-9\-]*\s*$/.test(t)}class x1{async load(e){return new Ak(e)}clearedOneInstance(){}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ri="recaptcha",y1={theme:"light",type:"image"};class v1{constructor(e,n,r={...y1}){this.parameters=r,this.type=ri,this.destroyed=!1,this.widgetId=null,this.tokenChangeListeners=new Set,this.renderPromise=null,this.recaptcha=null,this.auth=Cn(e),this.isInvisible=this.parameters.size==="invisible",$(typeof document<"u",this.auth,"operation-not-supported-in-this-environment");const i=typeof n=="string"?document.getElementById(n):n;$(i,this.auth,"argument-error"),this.container=i,this.parameters.callback=this.makeTokenCallback(this.parameters.callback),this._recaptchaLoader=this.auth.settings.appVerificationDisabledForTesting?new x1:new m1,this.validateStartingState()}async verify(){this.assertNotDestroyed();const e=await this.render(),n=this.getAssertedRecaptcha(),r=n.getResponse(e);return r||new Promise(i=>{const o=a=>{a&&(this.tokenChangeListeners.delete(o),i(a))};this.tokenChangeListeners.add(o),this.isInvisible&&n.execute(e)})}render(){try{this.assertNotDestroyed()}catch(e){return Promise.reject(e)}return this.renderPromise?this.renderPromise:(this.renderPromise=this.makeRenderPromise().catch(e=>{throw this.renderPromise=null,e}),this.renderPromise)}_reset(){this.assertNotDestroyed(),this.widgetId!==null&&this.getAssertedRecaptcha().reset(this.widgetId)}clear(){this.assertNotDestroyed(),this.destroyed=!0,this._recaptchaLoader.clearedOneInstance(),this.isInvisible||this.container.childNodes.forEach(e=>{this.container.removeChild(e)})}validateStartingState(){$(!this.parameters.sitekey,this.auth,"argument-error"),$(this.isInvisible||!this.container.hasChildNodes(),this.auth,"argument-error"),$(typeof document<"u",this.auth,"operation-not-supported-in-this-environment")}makeTokenCallback(e){return n=>{if(this.tokenChangeListeners.forEach(r=>r(n)),typeof e=="function")e(n);else if(typeof e=="string"){const r=Oe()[e];typeof r=="function"&&r(n)}}}assertNotDestroyed(){$(!this.destroyed,this.auth,"internal-error")}async makeRenderPromise(){if(await this.init(),!this.widgetId){let e=this.container;if(!this.isInvisible){const n=document.createElement("div");e.appendChild(n),e=n}this.widgetId=this.getAssertedRecaptcha().render(e,this.parameters)}return this.widgetId}async init(){$(Sp()&&!kl(),this.auth,"internal-error"),await b1(),this.recaptcha=await this._recaptchaLoader.load(this.auth,this.auth.languageCode||void 0);const e=await ck(this.auth);$(e,this.auth,"internal-error"),this.parameters.sitekey=e}getAssertedRecaptcha(){return $(this.recaptcha,this.auth,"internal-error"),this.recaptcha}}function b1(){let t=null;return new Promise(e=>{if(document.readyState==="complete"){e();return}t=()=>e(),window.addEventListener("load",t)}).catch(e=>{throw t&&window.removeEventListener("load",t),e})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class w1{constructor(e,n){this.verificationId=e,this.onConfirmation=n}confirm(e){const n=ni._fromVerification(this.verificationId,e);return this.onConfirmation(n)}}async function k1(t,e,n){if(_t(t.app))return Promise.reject(wn(t));const r=Cn(t),i=await S1(r,e,tr(n));return new w1(i,o=>Yk(r,o))}async function S1(t,e,n){var r;if(!t._getRecaptchaConfig())try{await Dk(t)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let i;if(typeof e=="string"?i={phoneNumber:e}:i=e,"session"in i){const o=i.session;if("phoneNumber"in i){$(o.type==="enroll",t,"internal-error");const a={idToken:o.credential,phoneEnrollmentInfo:{phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Uo(t,a,"mfaSmsEnrollment",async(u,h)=>{if(h.phoneEnrollmentInfo.captchaResponse===ti){$((n==null?void 0:n.type)===ri,u,"argument-error");const p=await zo(u,h,n);return vd(u,p)}return vd(u,h)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).phoneSessionInfo.sessionInfo}else{$(o.type==="signin",t,"internal-error");const a=((r=i.multiFactorHint)==null?void 0:r.uid)||i.multiFactorUid;$(a,t,"missing-multi-factor-info");const l={mfaPendingCredential:o.credential,mfaEnrollmentId:a,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Uo(t,l,"mfaSmsSignIn",async(h,p)=>{if(p.phoneSignInInfo.captchaResponse===ti){$((n==null?void 0:n.type)===ri,h,"argument-error");const m=await zo(h,p,n);return kd(h,m)}return kd(h,p)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).phoneResponseInfo.sessionInfo}}else{const o={phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Uo(t,o,"sendVerificationCode",async(d,u)=>{if(u.captchaResponse===ti){$((n==null?void 0:n.type)===ri,d,"argument-error");const h=await zo(d,u,n);return xd(d,h)}return xd(d,u)},"PHONE_PROVIDER").catch(d=>Promise.reject(d))).sessionInfo}}finally{n==null||n._reset()}}async function zo(t,e,n){$(n.type===ri,t,"argument-error");const r=await n.verify();$(typeof r=="string",t,"argument-error");const i={...e};if("phoneEnrollmentInfo"in i){const o=i.phoneEnrollmentInfo.phoneNumber,a=i.phoneEnrollmentInfo.captchaResponse,l=i.phoneEnrollmentInfo.clientType,c=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:o,recaptchaToken:r,captchaResponse:a,clientType:l,recaptchaVersion:c}}),i}else if("phoneSignInInfo"in i){const o=i.phoneSignInInfo.captchaResponse,a=i.phoneSignInInfo.clientType,l=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:o,clientType:a,recaptchaVersion:l}}),i}else return Object.assign(i,{recaptchaToken:r}),i}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function E1(t,e){return e?Kt(e):($(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sl extends bl{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return br(e,this._buildIdpRequest())}_linkToIdToken(e,n){return br(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return br(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function j1(t){return Vp(t.auth,new Sl(t),t.bypassAuthState)}function _1(t){const{auth:e,user:n}=t;return $(n,e,"internal-error"),Zk(n,new Sl(t),t.bypassAuthState)}async function T1(t){const{auth:e,user:n}=t;return $(n,e,"internal-error"),Gk(n,new Sl(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qp{constructor(e,n,r,i,o=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=o,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:r,postBody:i,tenantId:o,error:a,type:l}=e;if(a){this.reject(a);return}const c={auth:this.auth,requestUri:n,sessionId:r,tenantId:o||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(c))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return j1;case"linkViaPopup":case"linkViaRedirect":return T1;case"reauthViaPopup":case"reauthViaRedirect":return _1;default:Jt(this.auth,"internal-error")}}resolve(e){Xt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Xt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const I1=new Ci(2e3,1e4);class hr extends Qp{constructor(e,n,r,i,o){super(e,n,i,o),this.provider=r,this.authWindow=null,this.pollId=null,hr.currentPopupAction&&hr.currentPopupAction.cancel(),hr.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return $(e,this.auth,"internal-error"),e}async onExecution(){Xt(this.filter.length===1,"Popup operations only handle one event");const e=wl();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(it(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(it(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,hr.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,r;if((r=(n=this.authWindow)==null?void 0:n.window)!=null&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(it(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,I1.get())};e()}}hr.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const R1="pendingRedirect",as=new Map;class C1 extends Qp{constructor(e,n,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let e=as.get(this.auth._key());if(!e){try{const r=await A1(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(n){e=()=>Promise.reject(n)}as.set(this.auth._key(),e)}return this.bypassAuthState||as.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function A1(t,e){const n=N1(e),r=P1(t);if(!await r._isAvailable())return!1;const i=await r._get(n)==="true";return await r._remove(n),i}function O1(t,e){as.set(t._key(),e)}function P1(t){return Kt(t._redirectPersistence)}function N1(t){return os(R1,t.config.apiKey,t.name)}async function L1(t,e,n=!1){if(_t(t.app))return Promise.reject(wn(t));const r=Cn(t),i=E1(r,e),a=await new C1(r,i,n).execute();return a&&!n&&(delete a.user._redirectEventId,await r._persistUserIfCurrent(a.user),await r._setRedirectUser(null,e)),a}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $1=600*1e3;class D1{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(n=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!M1(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var r;if(e.error&&!ef(e)){const i=((r=e.error.code)==null?void 0:r.split("auth/")[1])||"internal-error";n.onError(it(this.auth,i))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const r=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=$1&&this.cachedEventUids.clear(),this.cachedEventUids.has(Sd(e))}saveEventToCache(e){this.cachedEventUids.add(Sd(e)),this.lastProcessedEventTime=Date.now()}}function Sd(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function ef({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function M1(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return ef(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function F1(t,e={}){return kt(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const U1=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,B1=/^https?/;async function z1(t){if(t.config.emulator)return;const{authorizedDomains:e}=await F1(t);for(const n of e)try{if(H1(n))return}catch{}Jt(t,"unauthorized-domain")}function H1(t){const e=Aa(),{protocol:n,hostname:r}=new URL(e);if(t.startsWith("chrome-extension://")){const a=new URL(t);return a.hostname===""&&r===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&a.hostname===r}if(!B1.test(n))return!1;if(U1.test(t))return r===t;const i=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(r)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const V1=new Ci(3e4,6e4);function Ed(){const t=Oe().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function W1(t){return new Promise((e,n)=>{var i,o,a;function r(){Ed(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Ed(),n(it(t,"network-request-failed"))},timeout:V1.get()})}if((o=(i=Oe().gapi)==null?void 0:i.iframes)!=null&&o.Iframe)e(gapi.iframes.getContext());else if((a=Oe().gapi)!=null&&a.load)r();else{const l=Up("iframefcb");return Oe()[l]=()=>{gapi.load?r():n(it(t,"network-request-failed"))},vl(`${Ik()}?onload=${l}`).catch(c=>n(c))}}).catch(e=>{throw ls=null,e})}let ls=null;function q1(t){return ls=ls||W1(t),ls}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const K1=new Ci(5e3,15e3),G1="__/auth/iframe",Z1="emulator/auth/iframe",Y1={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},J1=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function X1(t){const e=t.config;$(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?gl(e,Z1):`https://${t.config.authDomain}/${G1}`,r={apiKey:e.apiKey,appName:t.name,v:Ri},i=J1.get(t.config.apiHost);i&&(r.eid=i);const o=t._getFrameworks();return o.length&&(r.fw=o.join(",")),`${n}?${Or(r).slice(1)}`}async function Q1(t){const e=await q1(t),n=Oe().gapi;return $(n,t,"internal-error"),e.open({where:document.body,url:X1(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Y1,dontclear:!0},r=>new Promise(async(i,o)=>{await r.restyle({setHideOnLeave:!1});const a=it(t,"network-request-failed"),l=Oe().setTimeout(()=>{o(a)},K1.get());function c(){Oe().clearTimeout(l),i(r)}r.ping(c).then(c,()=>{o(a)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const eS={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},tS=500,nS=600,rS="_blank",iS="http://localhost";class jd{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function sS(t,e,n,r=tS,i=nS){const o=Math.max((window.screen.availHeight-i)/2,0).toString(),a=Math.max((window.screen.availWidth-r)/2,0).toString();let l="";const c={...eS,width:r.toString(),height:i.toString(),top:o,left:a},d=Ge().toLowerCase();n&&(l=Pp(d)?rS:n),Ap(d)&&(e=e||iS,c.scrollbars="yes");const u=Object.entries(c).reduce((p,[m,x])=>`${p}${m}=${x},`,"");if(yk(d)&&l!=="_self")return oS(e||"",l),new jd(null);const h=window.open(e||"",l,u);$(h,t,"popup-blocked");try{h.focus()}catch{}return new jd(h)}function oS(t,e){const n=document.createElement("a");n.href=t,n.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const aS="__/auth/handler",lS="emulator/auth/handler",cS=encodeURIComponent("fac");async function _d(t,e,n,r,i,o){$(t.config.authDomain,t,"auth-domain-config-required"),$(t.config.apiKey,t,"invalid-api-key");const a={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:r,v:Ri,eventId:i};if(e instanceof zp){e.setDefaultLanguage(t.languageCode),a.providerId=e.providerId||"",Fw(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(const[u,h]of Object.entries({}))a[u]=h}if(e instanceof Oi){const u=e.getScopes().filter(h=>h!=="");u.length>0&&(a.scopes=u.join(","))}t.tenantId&&(a.tid=t.tenantId);const l=a;for(const u of Object.keys(l))l[u]===void 0&&delete l[u];const c=await t._getAppCheckToken(),d=c?`#${cS}=${encodeURIComponent(c)}`:"";return`${dS(t)}?${Or(l).slice(1)}${d}`}function dS({config:t}){return t.emulator?gl(t,lS):`https://${t.authDomain}/${aS}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ho="webStorageSupport";class uS{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Gp,this._completeRedirectFn=L1,this._overrideRedirectResult=O1}async _openPopup(e,n,r,i){var a;Xt((a=this.eventManagers[e._key()])==null?void 0:a.manager,"_initialize() not called before _openPopup()");const o=await _d(e,n,r,Aa(),i);return sS(e,o,wl())}async _openRedirect(e,n,r,i){await this._originValidation(e);const o=await _d(e,n,r,Aa(),i);return i1(o),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:i,promise:o}=this.eventManagers[n];return i?Promise.resolve(i):(Xt(o,"If manager is not set, promise should be"),o)}const r=this.initAndGetManager(e);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(e){const n=await Q1(e),r=new D1(e);return n.register("authEvent",i=>($(i==null?void 0:i.authEvent,e,"invalid-auth-event"),{status:r.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=n,r}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Ho,{type:Ho},i=>{var a;const o=(a=i==null?void 0:i[0])==null?void 0:a[Ho];o!==void 0&&n(!!o),Jt(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=z1(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return Mp()||Op()||yl()}}const hS=uS;var Td="@firebase/auth",Id="1.13.6";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pS{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){$(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fS(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function mS(t){oi(new Er("auth",(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),o=e.getProvider("app-check-internal"),{apiKey:a,authDomain:l}=r.options;$(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});const c={apiKey:a,authDomain:l,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Fp(t)},d=new Ek(r,i,o,c);return Fk(d,n),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,r)=>{e.getProvider("auth-internal").initialize()})),oi(new Er("auth-internal",e=>{const n=Cn(e.getProvider("auth").getImmediate());return(r=>new pS(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),yr(Td,Id,fS(t)),yr(Td,Id,"esm2020")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gS=300,xS=hp("authIdTokenMaxAge")||gS;let Rd=null;const yS=t=>async e=>{const n=e&&await e.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>xS)return;const i=n==null?void 0:n.token;Rd!==i&&(Rd=i,await fetch(t,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function vS(t=z0()){const e=xp(t,"auth");if(e.isInitialized())return e.getImmediate();const n=Mk(t,{popupRedirectResolver:hS,persistence:[p1,t1,Gp]}),r=hp("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const o=new URL(r,location.origin);if(location.origin===o.origin){const a=yS(o.toString());Xk(n,a,()=>a(n.currentUser)),Jk(n,l=>a(l))}}const i=Rw("auth");return i&&Uk(n,`http://${i}`),n}function bS(){var t;return((t=document.getElementsByTagName("head"))==null?void 0:t[0])??document}jk({loadJS(t){return new Promise((e,n)=>{const r=document.createElement("script");r.setAttribute("src",t),r.onload=e,r.onerror=i=>{const o=it("internal-error");o.customData=i,n(o)},r.type="text/javascript",r.charset="UTF-8",bS().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});mS("Browser");const wS={apiKey:lw,authDomain:cw,projectId:dw,storageBucket:uw,messagingSenderId:hw,appId:pw,measurementId:fw},kS=yp(wS),js=vS(kS),SS=()=>typeof window>"u"?!1:["localhost","127.0.0.1","[::1]"].includes(window.location.hostname);SS()&&(js.settings.appVerificationDisabledForTesting=!0);function ES(t){return t.includes(me.LIST_ALL)?"all":t.includes(me.LIST_SUB)?"sub":"own"}const jS="/api/company/orders/claim";async function _S(t){try{return(await se.post(jS,{phone:t})).data.claimedOrderIds??[]}catch(e){return console.error("[portal auth] claimOrders failed",e),[]}}const ct=$y()(Fy(t=>({token:null,refresh:null,uid:null,name:null,companyUid:null,permissionList:[],login:e=>{var r,i;t({token:e.token,refresh:e.refresh,uid:e.uid,name:e.name,companyUid:e.companyUid??null,permissionList:e.permission.length>0?e.permission:Kg()});const n=((r=e.verifiedPhone)==null?void 0:r.trim())||((i=js.currentUser)==null?void 0:i.phoneNumber)||"";n&&_S(n)},logout:()=>t({token:null,refresh:null,uid:null,name:null,companyUid:null,permissionList:[]})}),{name:`${aw}:portal-auth`,onRehydrateStorage:()=>t=>{t!=null&&t.token&&!ms("X-Token")&&t.logout()}})),El=()=>ct(t=>t.token!==null),Ht=t=>ct(e=>e.permissionList.includes(t)),tf=()=>ct(t=>ES(t.permissionList)),nf=B`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  background: var(--v29-primary-fill);
  color: var(--v29-on-primary);
  font-family: ${at};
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
`,TS=f(Fe)`
  ${nf}
`,rf=f.div`
  position: relative;
`,IS=f.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--v29-line);
  background: var(--v29-primary);
  color: var(--v29-on-primary);
  font-family: ${j};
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
`,sf=f(Za.div)`
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  min-width: 220px;
  padding: 8px;
  border-radius: 12px;
  background: var(--v29-card);
  border: 1px solid var(--v29-line-soft);
  box-shadow: var(--v29-popover-shadow);
  font-family: ${j};
`,RS=f.div`
  padding: 8px 10px 10px;
  border-bottom: 1px solid var(--v29-line-soft);
  margin-bottom: 6px;
  font-size: 13px;
  font-weight: 600;
  color: var(--v29-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,eo=`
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
`,CS=f(Fe)`
  ${eo}
  font-family: ${j};
`,AS=f.button`
  ${eo}
  font-family: ${j};
`,OS=f.button`
  ${nf}
  svg {
    width: 12px;
    height: 12px;
    transition: transform 0.2s ease;
  }
  &[aria-expanded='true'] svg {
    transform: rotate(180deg);
  }
`,PS=f.a`
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  padding: 0 4px;
  font-family: ${j};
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
`,NS=f(Fe)`
  ${eo}
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  font-family: ${j};
`,LS=f.a`
  ${eo}
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  font-family: ${j};
`,$S=f.span`
  font-weight: 600;
`,DS=f.span`
  font-size: 12px;
  /* the full text colour: the muted grey drops below AA on the hover tint */
  color: var(--v29-text);
  opacity: 0.85;
`,MS=({destinations:t})=>{const{t:e}=Z(),[n,r]=S.useState(!1),i=S.useRef(null),o=S.useRef(null);if(S.useEffect(()=>{if(!n)return;const a=c=>{var d;(d=i.current)!=null&&d.contains(c.target)||r(!1)},l=c=>{var d;c.key==="Escape"&&(r(!1),(d=o.current)==null||d.focus())};return document.addEventListener("pointerdown",a),document.addEventListener("keydown",l),()=>{document.removeEventListener("pointerdown",a),document.removeEventListener("keydown",l)}},[n]),t.length===0)return null;if(t.length===1){const[a]=t;return a.external?s.jsx(PS,{href:a.href,"data-login-role":a.role,children:e(`common:loginRole.${a.role}.login`)}):s.jsx(TS,{to:a.href,"data-login-role":a.role,children:e("common:signIn")})}return s.jsxs(rf,{ref:i,onBlur:a=>{var l;n&&!((l=i.current)!=null&&l.contains(a.relatedTarget))&&r(!1)},children:[s.jsxs(OS,{ref:o,type:"button","aria-expanded":n,"aria-controls":"nav-signin-destinations",onClick:()=>r(a=>!a),children:[e("common:signIn"),s.jsx("svg",{viewBox:"0 0 12 12","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:s.jsx("path",{d:"M2.5 4.5 6 8l3.5-3.5",strokeLinecap:"round",strokeLinejoin:"round"})})]}),s.jsx(el,{children:n&&s.jsx(sf,{id:"nav-signin-destinations",initial:{opacity:0,y:-6},animate:{opacity:1,y:0},exit:{opacity:0,y:-6},transition:{duration:.18,ease:Bs},children:t.map(a=>{const l=s.jsxs(s.Fragment,{children:[s.jsx($S,{children:e(`common:loginRole.${a.role}.label`)}),s.jsx(DS,{children:e(`common:loginRole.${a.role}.hint`)})]});return a.external?s.jsx(LS,{href:a.href,"data-login-role":a.role,children:l},a.role):s.jsx(NS,{to:a.href,"data-login-role":a.role,onClick:()=>r(!1),children:l},a.role)})})})]})},FS=f.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 9px 10px;
  font-size: 14px;
  color: var(--v29-muted);
`,US=f.button`
  border: none;
  background: transparent;
  padding: 2px 6px;
  border-radius: 6px;
  font-family: ${j};
  font-size: 13px;
  font-weight: ${t=>t.$active?700:400};
  color: ${t=>t.$active?"var(--v29-primary)":"var(--v29-muted)"};
  cursor: pointer;
  &:hover {
    color: var(--v29-primary);
  }
  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 1px;
  }
`,BS=()=>{const{t,i18n:e}=Z(),n=ct(x=>x.token),r=ct(x=>x.name),[i,o]=S.useState(!1),a=Ht(me.LIST),l=S.useRef(null),c=Rr(),d=vh();if(S.useEffect(()=>{if(!i)return;const x=k=>{var _;(_=l.current)!=null&&_.contains(k.target)||o(!1)},y=k=>{k.key==="Escape"&&o(!1)};return document.addEventListener("pointerdown",x),document.addEventListener("keydown",y),()=>{document.removeEventListener("pointerdown",x),document.removeEventListener("keydown",y)}},[i]),!n)return s.jsx(MS,{destinations:d});const u=(r??"?").trim().charAt(0).toUpperCase()||"?",h=e.language,p=xa.length>1,m=x=>{Oy(x)};return s.jsxs(rf,{ref:l,children:[s.jsx(IS,{"aria-label":t("common:accountMenu"),"aria-expanded":i,onClick:()=>o(x=>!x),children:u}),s.jsx(el,{children:i&&s.jsxs(sf,{initial:{opacity:0,y:-6},animate:{opacity:1,y:0},exit:{opacity:0,y:-6},transition:{duration:.18,ease:Bs},children:[s.jsx(RS,{children:r}),a&&s.jsx(CS,{to:"/portal/orders",onClick:()=>o(!1),children:t("common:orders")}),p&&s.jsxs(FS,{children:[s.jsx("span",{children:t("common:language")}),s.jsx("span",{children:xa.map(x=>s.jsx(US,{$active:h===x,onClick:()=>m(x),children:Cy[x]},x))})]}),s.jsx(AS,{onClick:()=>{o(!1),ep(),c(nl(),{replace:!0})},children:t("common:signOut")})]})})]})},zS=f.nav`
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
    --brand-logo-color: ${Qu};
  }

  @media (max-width: 720px) {
    padding: 12px 20px;
  }
`,HS=f.div`
  display: flex;
  align-items: center;
  gap: 16px;
  @media (max-width: 480px) {
    gap: 8px;
  }
`,VS=f.span`
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  min-width: 44px;
  .nav-mark {
    display: none;
  }
  @media (max-width: 480px) {
    min-height: 44px;
    ${({$compact:t})=>t?`
      .nav-wordmark { display: none; }
      .nav-mark { display: inline-flex; }
    `:""}
  }
`,WS=f.button`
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
`,qS=f(Fe)`
  display: inline-flex;
  align-items: center;
  padding: 10px 20px;
  border-radius: 8px;
  font-family: ${at};
  font-style: italic;
  font-weight: 700;
  font-size: 12px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
  @media (max-width: 480px) {
    min-height: 44px;
    ${({$hideOnNarrow:t})=>t?"display: none;":""}
  }
  @media (max-width: 380px) {
    padding: 10px 12px;
    letter-spacing: 0.06em;
  }
  ${({$ghost:t})=>t?`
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
`,KS=f.a`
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
`,to=({theme:t,onToggleTheme:e,audience:n="public",mainId:r,homeNavRef:i})=>{const{t:o}=Z(),{pathname:a}=Ye(),l=El(),c=a.startsWith("/portal")&&l,d=vh(),u=d.length>0,h=d.some(m=>m.role==="shipper"),p=n==="receiver";return s.jsxs(s.Fragment,{children:[r&&s.jsx(KS,{tabIndex:0,href:`#${r}`,children:o("common:skipToContent")}),s.jsxs(zS,{ref:i,"data-home-nav":i?!0:void 0,children:[s.jsx(Fe,{to:"/","aria-label":o("common:brandHome"),style:{display:"inline-flex"},children:s.jsxs(VS,{$compact:u&&!p,children:[s.jsx("span",{className:"nav-wordmark","aria-hidden":"true",children:s.jsx(Wl,{height:28,ariaLabel:""})}),s.jsx("span",{className:"nav-mark","aria-hidden":"true",children:s.jsx(Wl,{height:28,variant:"mark",ariaLabel:""})})]})}),s.jsxs(HS,{children:[s.jsx(WS,{onClick:e,"aria-label":o("common:toggleTheme"),children:t==="dark"?s.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[s.jsx("circle",{cx:"12",cy:"12",r:"5"}),s.jsx("path",{d:"M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"})]}):s.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:s.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})})}),!c&&!p&&s.jsx(qS,{to:"/contact",$ghost:h,$hideOnNarrow:h,children:o("common:getEarlyAccess")}),!p&&(u||l)&&s.jsx(BS,{})]})]})]})},jl="senditgo-v38-cookie-consent",Cd="--cookie-consent-offset",of=720;function Ad(t){return t<=of}function GS(t){return t<=0?0:Math.round(t)}function af(t,e,n){if(n<=0){t.removeProperty(Cd),e.style.paddingBottom="";return}const r=`${n}px`;t.setProperty(Cd,r),e.style.paddingBottom=r}function Od(t,e){af(t,e,0)}const Pa="senditgo:analytics-consent",lf="senditgo-marketing-analytics-v1",ZS="G-NFTNG4CZBP",YS=!1;function cf(){return YS}function df(){try{const t=localStorage.getItem(jl);if(t==="declined"||t==="accepted"&&(!cf()||localStorage.getItem(lf)==="accepted"))return t}catch{}return null}let Na=!1;function JS(t){try{localStorage.setItem(jl,t),cf(),Na=!1}catch{Na=!0}window.dispatchEvent(new Event(Pa))}function XS(t){return!t.key||t.key===jl||t.key===lf}let Ft;function QS(t,e){t.replace(/\/+$/,""),!Na&&df()==="accepted"&&navigator.doNotTrack!=="1"&&Reflect.get(navigator,"globalPrivacyControl");{const n=Ft==null?void 0:Ft.contentWindow;n&&Reflect.set(n,"ga-disable-"+ZS,!0),Ft&&(Ft.onload=null),Ft==null||Ft.remove(),Ft=void 0;return}}const eE=f(Za.div)`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 100;
  background: var(--v29-card);
  border-top: 1px solid var(--v29-line-soft);
  box-shadow: var(--v29-popover-shadow);
  font-family: ${j};
  color: var(--v29-text);
  padding: 12px clamp(16px, 3vw, 32px) max(12px, env(safe-area-inset-bottom, 0px));
  display: flex;
  justify-content: center;
`,tE=f.div`
  width: 100%;
  max-width: 1180px;
  display: flex;
  align-items: ${t=>t.$stack?"stretch":"center"};
  justify-content: space-between;
  flex-direction: ${t=>t.$stack?"column":"row"};
  gap: ${t=>t.$stack?"12px":"20px"};
  text-align: ${t=>t.$stack?"center":"left"};
`,nE=f.p`
  margin: 0;
  font-size: 13px;
  line-height: 1.45;
  color: var(--v29-muted);
  max-width: 72ch;
  .lede {
    font-weight: 600;
    color: var(--v29-text);
  }
  a {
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
`,rE=f.div`
  display: flex;
  align-items: center;
  justify-content: ${t=>t.$stack?"center":"flex-end"};
  gap: 8px;
  flex-shrink: 0;
`,Pd=f.button`
  appearance: none;
  border: none;
  cursor: pointer;
  min-height: 44px;
  padding: 8px 18px;
  border-radius: var(--v29-radius-button);
  font-family: ${j};
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.02em;
  transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;

  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
  }

  ${t=>t.$variant==="accept"?`
    background: var(--v29-primary-fill);
    color: var(--v29-on-primary);
    &:hover { background: var(--v29-primary-hover); }
  `:`
    background: transparent;
    color: var(--v29-muted);
    border: 1px solid var(--v29-line-soft);
    &:hover { color: var(--v29-text); border-color: var(--v29-muted); }
  `}
`;function iE(){const[t,e]=S.useState(()=>typeof window>"u"?!1:Ad(window.innerWidth));return S.useEffect(()=>{const n=window.matchMedia(`(max-width: ${of}px)`),r=()=>e(Ad(window.innerWidth));return r(),n.addEventListener("change",r),()=>n.removeEventListener("change",r)},[]),t}const La="senditgo:edit-cookie-preferences",sE=f.button`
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
`;function oE(){return s.jsx(sE,{type:"button",onClick:()=>window.dispatchEvent(new Event(La)),children:"Change cookie preferences"})}const no=()=>{const[t,e]=S.useState(df),[n,r]=S.useState(!1),i=S.useRef(null),o=iE(),a=S.useRef(null);S.useEffect(()=>{const d=()=>{a.current=document.activeElement instanceof HTMLElement?document.activeElement:null,e(null),r(!0),requestAnimationFrame(()=>{var u,h;return(h=(u=i.current)==null?void 0:u.querySelector("button"))==null?void 0:h.focus()})};return window.addEventListener(La,d),()=>window.removeEventListener(La,d)},[]),S.useEffect(()=>{if(t!==null)return;const d=window.setTimeout(()=>r(!0),1100);return()=>window.clearTimeout(d)},[t]);const l=t===null&&n;S.useEffect(()=>{if(!l){Od(document.documentElement.style,document.body);return}const d=i.current;if(!d)return;const u=()=>{af(document.documentElement.style,document.body,GS(d.offsetHeight))};u();const h=new ResizeObserver(u);return h.observe(d),()=>{h.disconnect(),Od(document.documentElement.style,document.body)}},[l,o]);const c=d=>{var u;e(d),(u=a.current)==null||u.focus(),a.current=null,JS(d)};return s.jsx(el,{children:l&&s.jsx(eE,{ref:i,role:"region","aria-label":"Cookie consent",initial:{y:"100%"},animate:{y:0},exit:{y:"100%"},transition:{duration:.35,ease:Bs},children:s.jsxs(tE,{$stack:o,children:[s.jsxs(nE,{children:[s.jsx("span",{className:"lede",children:"Cookie preferences."})," ","Choose whether to allow optional analytics cookies."," We store your choice in this browser. Read our ",s.jsx(Fe,{to:eh,children:"Privacy Policy"}),"."]}),s.jsxs(rE,{$stack:o,children:[s.jsx(Pd,{$variant:"decline",type:"button",onClick:()=>c("declined"),children:"Decline"}),s.jsx(Pd,{$variant:"accept",type:"button",onClick:()=>c("accepted"),children:"Accept"})]})]})},"consent")})},aE=f.main`
  flex: 1;
  width: 100%;
  max-width: 760px;
  min-width: 0;
  margin: 0 auto;
  padding: 120px 32px 96px;

  @media (max-width: 720px) {
    padding: 96px 20px 64px;
  }
`,An=en,nn=f(Tn).attrs({as:"h1"})``,nr=tn,K=f(Am)`
  padding: 0 0 44px 0;

  h2 {
    font-size: 22px;
    font-weight: 700;
    margin: 0 0 14px;
    color: var(--v29-text);
  }
  p,
  li {
    font-size: 15px;
    line-height: 1.7;
    color: var(--v29-muted);
  }
  p {
    margin: 0 0 12px;
  }
  ul {
    margin: 0 0 12px;
    padding-left: 20px;
  }
  li {
    margin-bottom: 6px;
  }
  strong {
    color: var(--v29-text);
    font-weight: 600;
  }
  a {
    color: var(--v29-text);
    text-decoration: underline;
    text-decoration-color: var(--v29-line);
    text-underline-offset: 3px;
    text-decoration-thickness: 1px;
    transition: text-decoration-color 0.15s ease;
  }
  a:hover {
    text-decoration-color: var(--v29-text);
  }
`,Lt=({children:t})=>{const{mode:e,toggleTheme:n}=zs();return s.jsxs(s.Fragment,{children:[s.jsx(Hs,{}),s.jsxs(Ya,{children:[s.jsx(to,{theme:e,onToggleTheme:n,mainId:"main-content"}),s.jsx(aE,{id:"main-content",tabIndex:-1,children:t}),s.jsx(th,{}),s.jsx(no,{})]})]})};var lE=Object.defineProperty,_s=Object.getOwnPropertySymbols,uf=Object.prototype.hasOwnProperty,hf=Object.prototype.propertyIsEnumerable,Nd=(t,e,n)=>e in t?lE(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,$a=(t,e)=>{for(var n in e||(e={}))uf.call(e,n)&&Nd(t,n,e[n]);if(_s)for(var n of _s(e))hf.call(e,n)&&Nd(t,n,e[n]);return t},Da=(t,e)=>{var n={};for(var r in t)uf.call(t,r)&&e.indexOf(r)<0&&(n[r]=t[r]);if(t!=null&&_s)for(var r of _s(t))e.indexOf(r)<0&&hf.call(t,r)&&(n[r]=t[r]);return n};/**
 * @license QR Code generator library (TypeScript)
 * Copyright (c) Project Nayuki.
 * SPDX-License-Identifier: MIT
 */var Xn;(t=>{const e=class ee{constructor(c,d,u,h){if(this.version=c,this.errorCorrectionLevel=d,this.modules=[],this.isFunction=[],c<ee.MIN_VERSION||c>ee.MAX_VERSION)throw new RangeError("Version value out of range");if(h<-1||h>7)throw new RangeError("Mask value out of range");this.size=c*4+17;let p=[];for(let x=0;x<this.size;x++)p.push(!1);for(let x=0;x<this.size;x++)this.modules.push(p.slice()),this.isFunction.push(p.slice());this.drawFunctionPatterns();const m=this.addEccAndInterleave(u);if(this.drawCodewords(m),h==-1){let x=1e9;for(let y=0;y<8;y++){this.applyMask(y),this.drawFormatBits(y);const k=this.getPenaltyScore();k<x&&(h=y,x=k),this.applyMask(y)}}i(0<=h&&h<=7),this.mask=h,this.applyMask(h),this.drawFormatBits(h),this.isFunction=[]}static encodeText(c,d){const u=t.QrSegment.makeSegments(c);return ee.encodeSegments(u,d)}static encodeBinary(c,d){const u=t.QrSegment.makeBytes(c);return ee.encodeSegments([u],d)}static encodeSegments(c,d,u=1,h=40,p=-1,m=!0){if(!(ee.MIN_VERSION<=u&&u<=h&&h<=ee.MAX_VERSION)||p<-1||p>7)throw new RangeError("Invalid value");let x,y;for(x=u;;x++){const v=ee.getNumDataCodewords(x,d)*8,b=a.getTotalBits(c,x);if(b<=v){y=b;break}if(x>=h)throw new RangeError("Data too long")}for(const v of[ee.Ecc.MEDIUM,ee.Ecc.QUARTILE,ee.Ecc.HIGH])m&&y<=ee.getNumDataCodewords(x,v)*8&&(d=v);let k=[];for(const v of c){n(v.mode.modeBits,4,k),n(v.numChars,v.mode.numCharCountBits(x),k);for(const b of v.getData())k.push(b)}i(k.length==y);const _=ee.getNumDataCodewords(x,d)*8;i(k.length<=_),n(0,Math.min(4,_-k.length),k),n(0,(8-k.length%8)%8,k),i(k.length%8==0);for(let v=236;k.length<_;v^=253)n(v,8,k);let E=[];for(;E.length*8<k.length;)E.push(0);return k.forEach((v,b)=>E[b>>>3]|=v<<7-(b&7)),new ee(x,d,E,p)}getModule(c,d){return 0<=c&&c<this.size&&0<=d&&d<this.size&&this.modules[d][c]}getModules(){return this.modules}drawFunctionPatterns(){for(let u=0;u<this.size;u++)this.setFunctionModule(6,u,u%2==0),this.setFunctionModule(u,6,u%2==0);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);const c=this.getAlignmentPatternPositions(),d=c.length;for(let u=0;u<d;u++)for(let h=0;h<d;h++)u==0&&h==0||u==0&&h==d-1||u==d-1&&h==0||this.drawAlignmentPattern(c[u],c[h]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(c){const d=this.errorCorrectionLevel.formatBits<<3|c;let u=d;for(let p=0;p<10;p++)u=u<<1^(u>>>9)*1335;const h=(d<<10|u)^21522;i(h>>>15==0);for(let p=0;p<=5;p++)this.setFunctionModule(8,p,r(h,p));this.setFunctionModule(8,7,r(h,6)),this.setFunctionModule(8,8,r(h,7)),this.setFunctionModule(7,8,r(h,8));for(let p=9;p<15;p++)this.setFunctionModule(14-p,8,r(h,p));for(let p=0;p<8;p++)this.setFunctionModule(this.size-1-p,8,r(h,p));for(let p=8;p<15;p++)this.setFunctionModule(8,this.size-15+p,r(h,p));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let c=this.version;for(let u=0;u<12;u++)c=c<<1^(c>>>11)*7973;const d=this.version<<12|c;i(d>>>18==0);for(let u=0;u<18;u++){const h=r(d,u),p=this.size-11+u%3,m=Math.floor(u/3);this.setFunctionModule(p,m,h),this.setFunctionModule(m,p,h)}}drawFinderPattern(c,d){for(let u=-4;u<=4;u++)for(let h=-4;h<=4;h++){const p=Math.max(Math.abs(h),Math.abs(u)),m=c+h,x=d+u;0<=m&&m<this.size&&0<=x&&x<this.size&&this.setFunctionModule(m,x,p!=2&&p!=4)}}drawAlignmentPattern(c,d){for(let u=-2;u<=2;u++)for(let h=-2;h<=2;h++)this.setFunctionModule(c+h,d+u,Math.max(Math.abs(h),Math.abs(u))!=1)}setFunctionModule(c,d,u){this.modules[d][c]=u,this.isFunction[d][c]=!0}addEccAndInterleave(c){const d=this.version,u=this.errorCorrectionLevel;if(c.length!=ee.getNumDataCodewords(d,u))throw new RangeError("Invalid argument");const h=ee.NUM_ERROR_CORRECTION_BLOCKS[u.ordinal][d],p=ee.ECC_CODEWORDS_PER_BLOCK[u.ordinal][d],m=Math.floor(ee.getNumRawDataModules(d)/8),x=h-m%h,y=Math.floor(m/h);let k=[];const _=ee.reedSolomonComputeDivisor(p);for(let v=0,b=0;v<h;v++){let I=c.slice(b,b+y-p+(v<x?0:1));b+=I.length;const C=ee.reedSolomonComputeRemainder(I,_);v<x&&I.push(0),k.push(I.concat(C))}let E=[];for(let v=0;v<k[0].length;v++)k.forEach((b,I)=>{(v!=y-p||I>=x)&&E.push(b[v])});return i(E.length==m),E}drawCodewords(c){if(c.length!=Math.floor(ee.getNumRawDataModules(this.version)/8))throw new RangeError("Invalid argument");let d=0;for(let u=this.size-1;u>=1;u-=2){u==6&&(u=5);for(let h=0;h<this.size;h++)for(let p=0;p<2;p++){const m=u-p,y=(u+1&2)==0?this.size-1-h:h;!this.isFunction[y][m]&&d<c.length*8&&(this.modules[y][m]=r(c[d>>>3],7-(d&7)),d++)}}i(d==c.length*8)}applyMask(c){if(c<0||c>7)throw new RangeError("Mask value out of range");for(let d=0;d<this.size;d++)for(let u=0;u<this.size;u++){let h;switch(c){case 0:h=(u+d)%2==0;break;case 1:h=d%2==0;break;case 2:h=u%3==0;break;case 3:h=(u+d)%3==0;break;case 4:h=(Math.floor(u/3)+Math.floor(d/2))%2==0;break;case 5:h=u*d%2+u*d%3==0;break;case 6:h=(u*d%2+u*d%3)%2==0;break;case 7:h=((u+d)%2+u*d%3)%2==0;break;default:throw new Error("Unreachable")}!this.isFunction[d][u]&&h&&(this.modules[d][u]=!this.modules[d][u])}}getPenaltyScore(){let c=0;for(let p=0;p<this.size;p++){let m=!1,x=0,y=[0,0,0,0,0,0,0];for(let k=0;k<this.size;k++)this.modules[p][k]==m?(x++,x==5?c+=ee.PENALTY_N1:x>5&&c++):(this.finderPenaltyAddHistory(x,y),m||(c+=this.finderPenaltyCountPatterns(y)*ee.PENALTY_N3),m=this.modules[p][k],x=1);c+=this.finderPenaltyTerminateAndCount(m,x,y)*ee.PENALTY_N3}for(let p=0;p<this.size;p++){let m=!1,x=0,y=[0,0,0,0,0,0,0];for(let k=0;k<this.size;k++)this.modules[k][p]==m?(x++,x==5?c+=ee.PENALTY_N1:x>5&&c++):(this.finderPenaltyAddHistory(x,y),m||(c+=this.finderPenaltyCountPatterns(y)*ee.PENALTY_N3),m=this.modules[k][p],x=1);c+=this.finderPenaltyTerminateAndCount(m,x,y)*ee.PENALTY_N3}for(let p=0;p<this.size-1;p++)for(let m=0;m<this.size-1;m++){const x=this.modules[p][m];x==this.modules[p][m+1]&&x==this.modules[p+1][m]&&x==this.modules[p+1][m+1]&&(c+=ee.PENALTY_N2)}let d=0;for(const p of this.modules)d=p.reduce((m,x)=>m+(x?1:0),d);const u=this.size*this.size,h=Math.ceil(Math.abs(d*20-u*10)/u)-1;return i(0<=h&&h<=9),c+=h*ee.PENALTY_N4,i(0<=c&&c<=2568888),c}getAlignmentPatternPositions(){if(this.version==1)return[];{const c=Math.floor(this.version/7)+2,d=this.version==32?26:Math.ceil((this.version*4+4)/(c*2-2))*2;let u=[6];for(let h=this.size-7;u.length<c;h-=d)u.splice(1,0,h);return u}}static getNumRawDataModules(c){if(c<ee.MIN_VERSION||c>ee.MAX_VERSION)throw new RangeError("Version number out of range");let d=(16*c+128)*c+64;if(c>=2){const u=Math.floor(c/7)+2;d-=(25*u-10)*u-55,c>=7&&(d-=36)}return i(208<=d&&d<=29648),d}static getNumDataCodewords(c,d){return Math.floor(ee.getNumRawDataModules(c)/8)-ee.ECC_CODEWORDS_PER_BLOCK[d.ordinal][c]*ee.NUM_ERROR_CORRECTION_BLOCKS[d.ordinal][c]}static reedSolomonComputeDivisor(c){if(c<1||c>255)throw new RangeError("Degree out of range");let d=[];for(let h=0;h<c-1;h++)d.push(0);d.push(1);let u=1;for(let h=0;h<c;h++){for(let p=0;p<d.length;p++)d[p]=ee.reedSolomonMultiply(d[p],u),p+1<d.length&&(d[p]^=d[p+1]);u=ee.reedSolomonMultiply(u,2)}return d}static reedSolomonComputeRemainder(c,d){let u=d.map(h=>0);for(const h of c){const p=h^u.shift();u.push(0),d.forEach((m,x)=>u[x]^=ee.reedSolomonMultiply(m,p))}return u}static reedSolomonMultiply(c,d){if(c>>>8||d>>>8)throw new RangeError("Byte out of range");let u=0;for(let h=7;h>=0;h--)u=u<<1^(u>>>7)*285,u^=(d>>>h&1)*c;return i(u>>>8==0),u}finderPenaltyCountPatterns(c){const d=c[1];i(d<=this.size*3);const u=d>0&&c[2]==d&&c[3]==d*3&&c[4]==d&&c[5]==d;return(u&&c[0]>=d*4&&c[6]>=d?1:0)+(u&&c[6]>=d*4&&c[0]>=d?1:0)}finderPenaltyTerminateAndCount(c,d,u){return c&&(this.finderPenaltyAddHistory(d,u),d=0),d+=this.size,this.finderPenaltyAddHistory(d,u),this.finderPenaltyCountPatterns(u)}finderPenaltyAddHistory(c,d){d[0]==0&&(c+=this.size),d.pop(),d.unshift(c)}};e.MIN_VERSION=1,e.MAX_VERSION=40,e.PENALTY_N1=3,e.PENALTY_N2=3,e.PENALTY_N3=40,e.PENALTY_N4=10,e.ECC_CODEWORDS_PER_BLOCK=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],e.NUM_ERROR_CORRECTION_BLOCKS=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],t.QrCode=e;function n(l,c,d){if(c<0||c>31||l>>>c)throw new RangeError("Value out of range");for(let u=c-1;u>=0;u--)d.push(l>>>u&1)}function r(l,c){return(l>>>c&1)!=0}function i(l){if(!l)throw new Error("Assertion error")}const o=class je{constructor(c,d,u){if(this.mode=c,this.numChars=d,this.bitData=u,d<0)throw new RangeError("Invalid argument");this.bitData=u.slice()}static makeBytes(c){let d=[];for(const u of c)n(u,8,d);return new je(je.Mode.BYTE,c.length,d)}static makeNumeric(c){if(!je.isNumeric(c))throw new RangeError("String contains non-numeric characters");let d=[];for(let u=0;u<c.length;){const h=Math.min(c.length-u,3);n(parseInt(c.substring(u,u+h),10),h*3+1,d),u+=h}return new je(je.Mode.NUMERIC,c.length,d)}static makeAlphanumeric(c){if(!je.isAlphanumeric(c))throw new RangeError("String contains unencodable characters in alphanumeric mode");let d=[],u;for(u=0;u+2<=c.length;u+=2){let h=je.ALPHANUMERIC_CHARSET.indexOf(c.charAt(u))*45;h+=je.ALPHANUMERIC_CHARSET.indexOf(c.charAt(u+1)),n(h,11,d)}return u<c.length&&n(je.ALPHANUMERIC_CHARSET.indexOf(c.charAt(u)),6,d),new je(je.Mode.ALPHANUMERIC,c.length,d)}static makeSegments(c){return c==""?[]:je.isNumeric(c)?[je.makeNumeric(c)]:je.isAlphanumeric(c)?[je.makeAlphanumeric(c)]:[je.makeBytes(je.toUtf8ByteArray(c))]}static makeEci(c){let d=[];if(c<0)throw new RangeError("ECI assignment value out of range");if(c<128)n(c,8,d);else if(c<16384)n(2,2,d),n(c,14,d);else if(c<1e6)n(6,3,d),n(c,21,d);else throw new RangeError("ECI assignment value out of range");return new je(je.Mode.ECI,0,d)}static isNumeric(c){return je.NUMERIC_REGEX.test(c)}static isAlphanumeric(c){return je.ALPHANUMERIC_REGEX.test(c)}getData(){return this.bitData.slice()}static getTotalBits(c,d){let u=0;for(const h of c){const p=h.mode.numCharCountBits(d);if(h.numChars>=1<<p)return 1/0;u+=4+p+h.bitData.length}return u}static toUtf8ByteArray(c){c=encodeURI(c);let d=[];for(let u=0;u<c.length;u++)c.charAt(u)!="%"?d.push(c.charCodeAt(u)):(d.push(parseInt(c.substring(u+1,u+3),16)),u+=2);return d}};o.NUMERIC_REGEX=/^[0-9]*$/,o.ALPHANUMERIC_REGEX=/^[A-Z0-9 $%*+.\/:-]*$/,o.ALPHANUMERIC_CHARSET="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";let a=o;t.QrSegment=o})(Xn||(Xn={}));(t=>{(e=>{const n=class{constructor(i,o){this.ordinal=i,this.formatBits=o}};n.LOW=new n(0,1),n.MEDIUM=new n(1,0),n.QUARTILE=new n(2,3),n.HIGH=new n(3,2),e.Ecc=n})(t.QrCode||(t.QrCode={}))})(Xn||(Xn={}));(t=>{(e=>{const n=class{constructor(i,o){this.modeBits=i,this.numBitsCharCount=o}numCharCountBits(i){return this.numBitsCharCount[Math.floor((i+7)/17)]}};n.NUMERIC=new n(1,[10,12,14]),n.ALPHANUMERIC=new n(2,[9,11,13]),n.BYTE=new n(4,[8,16,16]),n.KANJI=new n(8,[8,10,12]),n.ECI=new n(7,[0,0,0]),e.Mode=n})(t.QrSegment||(t.QrSegment={}))})(Xn||(Xn={}));var pr=Xn;/**
 * @license qrcode.react
 * Copyright (c) Paul O'Shannessy
 * SPDX-License-Identifier: ISC
 */var cE={L:pr.QrCode.Ecc.LOW,M:pr.QrCode.Ecc.MEDIUM,Q:pr.QrCode.Ecc.QUARTILE,H:pr.QrCode.Ecc.HIGH},pf=128,ff="L",mf="#FFFFFF",gf="#000000",xf=!1,yf=1,dE=4,uE=0,hE=.1;function vf(t,e=0){const n=[];return t.forEach(function(r,i){let o=null;r.forEach(function(a,l){if(!a&&o!==null){n.push(`M${o+e} ${i+e}h${l-o}v1H${o+e}z`),o=null;return}if(l===r.length-1){if(!a)return;o===null?n.push(`M${l+e},${i+e} h1v1H${l+e}z`):n.push(`M${o+e},${i+e} h${l+1-o}v1H${o+e}z`);return}a&&o===null&&(o=l)})}),n.join("")}function bf(t,e){return t.slice().map((n,r)=>r<e.y||r>=e.y+e.h?n:n.map((i,o)=>o<e.x||o>=e.x+e.w?i:!1))}function pE(t,e,n,r){if(r==null)return null;const i=t.length+n*2,o=Math.floor(e*hE),a=i/e,l=(r.width||o)*a,c=(r.height||o)*a,d=r.x==null?t.length/2-l/2:r.x*a,u=r.y==null?t.length/2-c/2:r.y*a,h=r.opacity==null?1:r.opacity;let p=null;if(r.excavate){let x=Math.floor(d),y=Math.floor(u),k=Math.ceil(l+d-x),_=Math.ceil(c+u-y);p={x,y,w:k,h:_}}const m=r.crossOrigin;return{x:d,y:u,h:c,w:l,excavation:p,opacity:h,crossOrigin:m}}function fE(t,e){return e!=null?Math.max(Math.floor(e),0):t?dE:uE}function wf({value:t,level:e,minVersion:n,includeMargin:r,marginSize:i,imageSettings:o,size:a,boostLevel:l}){let c=W.useMemo(()=>{const x=(Array.isArray(t)?t:[t]).reduce((y,k)=>(y.push(...pr.QrSegment.makeSegments(k)),y),[]);return pr.QrCode.encodeSegments(x,cE[e],n,void 0,void 0,l)},[t,e,n,l]);const{cells:d,margin:u,numCells:h,calculatedImageSettings:p}=W.useMemo(()=>{let m=c.getModules();const x=fE(r,i),y=m.length+x*2,k=pE(m,a,x,o);return{cells:m,margin:x,numCells:y,calculatedImageSettings:k}},[c,a,o,r,i]);return{qrcode:c,margin:u,cells:d,numCells:h,calculatedImageSettings:p}}var mE=(function(){try{new Path2D().addPath(new Path2D)}catch{return!1}return!0})(),gE=W.forwardRef(function(e,n){const r=e,{value:i,size:o=pf,level:a=ff,bgColor:l=mf,fgColor:c=gf,includeMargin:d=xf,minVersion:u=yf,boostLevel:h,marginSize:p,imageSettings:m}=r,y=Da(r,["value","size","level","bgColor","fgColor","includeMargin","minVersion","boostLevel","marginSize","imageSettings"]),{style:k}=y,_=Da(y,["style"]),E=m==null?void 0:m.src,v=W.useRef(null),b=W.useRef(null),I=W.useCallback(he=>{v.current=he,typeof n=="function"?n(he):n&&(n.current=he)},[n]),[C,D]=W.useState(!1),{margin:F,cells:L,numCells:z,calculatedImageSettings:M}=wf({value:i,level:a,minVersion:u,boostLevel:h,includeMargin:d,marginSize:p,imageSettings:m,size:o});W.useEffect(()=>{if(v.current!=null){const he=v.current,de=he.getContext("2d");if(!de)return;let oe=L;const Ee=b.current,be=M!=null&&Ee!==null&&Ee.complete&&Ee.naturalHeight!==0&&Ee.naturalWidth!==0;be&&M.excavation!=null&&(oe=bf(L,M.excavation));const Te=window.devicePixelRatio||1;he.height=he.width=o*Te;const O=o/z*Te;de.scale(O,O),de.fillStyle=l,de.fillRect(0,0,z,z),de.fillStyle=c,mE?de.fill(new Path2D(vf(oe,F))):L.forEach(function(pe,Ie){pe.forEach(function(Ue,fe){Ue&&de.fillRect(fe+F,Ie+F,1,1)})}),M&&(de.globalAlpha=M.opacity),be&&de.drawImage(Ee,M.x+F,M.y+F,M.w,M.h)}}),W.useEffect(()=>{D(!1)},[E]);const Y=$a({height:o,width:o},k);let ce=null;return E!=null&&(ce=W.createElement("img",{src:E,key:E,style:{display:"none"},onLoad:()=>{D(!0)},ref:b,crossOrigin:M==null?void 0:M.crossOrigin})),W.createElement(W.Fragment,null,W.createElement("canvas",$a({style:Y,height:o,width:o,ref:I,role:"img"},_)),ce)});gE.displayName="QRCodeCanvas";var kf=W.forwardRef(function(e,n){const r=e,{value:i,size:o=pf,level:a=ff,bgColor:l=mf,fgColor:c=gf,includeMargin:d=xf,minVersion:u=yf,boostLevel:h,title:p,marginSize:m,imageSettings:x}=r,y=Da(r,["value","size","level","bgColor","fgColor","includeMargin","minVersion","boostLevel","title","marginSize","imageSettings"]),{margin:k,cells:_,numCells:E,calculatedImageSettings:v}=wf({value:i,level:a,minVersion:u,boostLevel:h,includeMargin:d,marginSize:m,imageSettings:x,size:o});let b=_,I=null;x!=null&&v!=null&&(v.excavation!=null&&(b=bf(_,v.excavation)),I=W.createElement("image",{href:x.src,height:v.h,width:v.w,x:v.x+k,y:v.y+k,preserveAspectRatio:"none",opacity:v.opacity,crossOrigin:v.crossOrigin}));const C=vf(b,k);return W.createElement("svg",$a({height:o,width:o,viewBox:`0 0 ${E} ${E}`,ref:n,role:"img"},y),!!p&&W.createElement("title",null,p),W.createElement("path",{fill:l,d:`M0,0 h${E}v${E}H0z`,shapeRendering:"crispEdges"}),W.createElement("path",{fill:c,d:C,shapeRendering:"crispEdges"}),I)});kf.displayName="QRCodeSVG";const cr="".trim(),dr="".trim(),xE=()=>{if(typeof navigator>"u")return"other";const t=navigator.userAgent||"",e=navigator.platform==="MacIntel"&&(navigator.maxTouchPoints??0)>1;return/iPad|iPhone|iPod/.test(t)||e?"ios":/Android/i.test(t)?"android":"other"},yE=f.div`
  display: grid;
  gap: 14px;
  width: 100%;
  max-width: 420px;
  margin: 32px auto 24px;
`,Vo=f.a`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 14px 28px;
  border-radius: 8px;
  background: var(--v29-primary-fill);
  color: #fff;
  font-family: ${j};
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  transition: transform 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
  box-shadow: 0 4px 14px color-mix(in srgb, var(--v29-primary) 25%, transparent);

  svg {
    width: 20px;
    height: 20px;
  }

  &:hover {
    background: var(--v29-primary-fill);
    transform: translateY(-1px);
    box-shadow: 0 6px 20px color-mix(in srgb, var(--v29-primary) 35%, transparent);
  }

  .small {
    display: block;
    font-size: 10px;
    color: rgba(255, 255, 255, 0.75);
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 2px;
  }
  .big {
    display: block;
    font-size: 17px;
    font-weight: 600;
    letter-spacing: -0.005em;
  }
`,Ld=f.span`
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #fff;
`,vE=f.p`
  font-family: ${j};
  font-size: 13px;
  color: var(--v29-muted);
  margin: 16px 0 0;
  text-align: center;
`,bE=f.div`
  margin: 40px auto 0;
  display: grid;
  justify-items: center;
  gap: 12px;
`,wE=f.div`
  background: #FFFFFF;
  padding: 14px;
  border-radius: 12px;
  border: 1px solid var(--v29-line-soft);
  box-shadow: 0 4px 24px -8px rgba(0, 0, 0, 0.15);
  line-height: 0;
`,kE=f.span`
  font-family: ${j};
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--v29-muted);
`,SE=()=>s.jsx("svg",{width:"28",height:"28",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:s.jsx("path",{d:"M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.49-.12-1.1.473-2.25 1.182-2.99.795-.85 2.142-1.49 2.982-1.58zM20.93 17.49c-.45 1.04-.66 1.5-1.24 2.42-.81 1.28-1.96 2.86-3.38 2.88-1.26.01-1.59-.82-3.3-.82s-2.07.81-3.3.83c-1.42.02-2.49-1.39-3.31-2.66-2.28-3.55-2.52-7.71-1.11-9.92.99-1.55 2.55-2.45 4.02-2.45 1.5 0 2.45.82 3.69.82 1.21 0 1.95-.82 3.69-.82 1.32 0 2.71.72 3.7 1.96-3.25 1.78-2.72 6.42-.49 7.74z"})}),EE=()=>s.jsx("svg",{width:"28",height:"28",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:s.jsx("path",{d:"M17.6 9.48l1.84-3.18a.4.4 0 0 0-.69-.4l-1.86 3.23a11.85 11.85 0 0 0-9.78 0L5.25 5.9a.4.4 0 0 0-.69.4l1.84 3.18A11.49 11.49 0 0 0 .5 19h23a11.49 11.49 0 0 0-5.9-9.52zM7 15.25a1.06 1.06 0 1 1 1.06-1.06A1.06 1.06 0 0 1 7 15.25zm10 0a1.06 1.06 0 1 1 1.06-1.06A1.06 1.06 0 0 1 17 15.25z"})}),jE=()=>{const[t,e]=S.useState("other");S.useEffect(()=>{const o=xE();e(o),o==="ios"&&cr?window.location.replace(cr):o==="android"&&dr&&window.location.replace(dr)},[]);const n=S.useMemo(()=>typeof window<"u"?`${window.location.origin}${ft("/install")}`:"https://senditgo.com/install",[]),r=!!(cr||dr),i=!cr&&t!=="android"||!dr&&t!=="ios";return s.jsxs(Lt,{children:[s.jsx(nn,{children:"SenditGo driver app"}),i&&s.jsx(nr,{children:"Early access is open now."}),s.jsxs(yE,{children:[cr&&s.jsxs(Vo,{href:cr,"aria-label":"Download on the App Store",children:[s.jsx(Ld,{children:s.jsx(SE,{})}),s.jsxs("span",{children:[s.jsx("span",{className:"small",children:"Download on the"}),s.jsx("span",{className:"big",children:"App Store"})]})]}),dr&&s.jsxs(Vo,{href:dr,"aria-label":"Get it on Google Play",children:[s.jsx(Ld,{children:s.jsx(EE,{})}),s.jsxs("span",{children:[s.jsx("span",{className:"small",children:"Get it on"}),s.jsx("span",{className:"big",children:"Google Play"})]})]}),i&&s.jsx(Vo,{href:ft("/contact"),children:"Get early access"})]}),r&&t==="other"&&s.jsxs(s.Fragment,{children:[s.jsx(vE,{children:"On a desktop? Scan the code below with your phone."}),s.jsxs(bE,{children:[s.jsx(wE,{children:s.jsx(kf,{value:n,size:144,level:"M",bgColor:"#FFFFFF",fgColor:Qu,"aria-label":"Scan to install the SenditGo driver app"})}),s.jsx(kE,{children:"Scan to install"})]})]})]})},Ke="[PLACEHOLDER — Yi]",dn={eyebrow:"About",title:`${Ke} — the one line that says what SenditGo is for`,belief:`${Ke} — one sentence on what we believe about delivery work and why this company exists.`,blocks:[{heading:"Where we started",body:`${Ke} — the origin: what was broken for fleet operators, and what made it worth building software for.`},{heading:"How we work",body:`${Ke} — how the team builds and supports the product, and what a customer can expect from us day to day.`},{heading:"Where we are going",body:`${Ke} — the direction over the next few years, in plain terms and without dates we cannot keep.`}],valuesHeading:"What we hold to",values:[{heading:`${Ke} — value one`,body:`${Ke} — one or two lines on what it means in practice.`},{heading:`${Ke} — value two`,body:`${Ke} — one or two lines on what it means in practice.`},{heading:`${Ke} — value three`,body:`${Ke} — one or two lines on what it means in practice.`},{heading:`${Ke} — value four`,body:`${Ke} — one or two lines on what it means in practice.`}],closing:{heading:"Work with us",body:`${Ke} — the closing invitation, and where to go next.`}},_E=f.p`
  margin: 0 0 24px;
  padding: 12px 16px;
  border-left: 3px solid ${"var(--v29-primary)"};
  background: color-mix(in srgb, var(--v29-primary) 8%, transparent);
  font-family: ${j};
  font-size: 13.5px;
  color: var(--v29-text);
`,TE=f.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 8px;
  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`,IE=f.div`
  padding: 20px;
  border-radius: var(--v29-radius-container, 16px);
  background: var(--v29-card);
  box-shadow: var(--v29-card-shadow);
  h3 {
    margin: 0 0 8px;
    font-family: ${j};
    font-size: 15px;
    font-weight: 700;
    color: var(--v29-text);
  }
  p {
    margin: 0;
    font-family: ${j};
    font-size: 14px;
    line-height: 1.6;
    color: var(--v29-muted);
  }
`,RE=()=>s.jsxs(Lt,{children:[s.jsx(An,{children:dn.eyebrow}),s.jsx(nn,{children:dn.title}),s.jsxs(_E,{children:["This page is a structure waiting for its words. Every line marked"," ",s.jsx("strong",{children:Ke})," is a slot, not copy."]}),s.jsx(nr,{children:dn.belief}),dn.blocks.map(t=>s.jsxs(K,{children:[s.jsx("h2",{children:t.heading}),s.jsx("p",{children:t.body})]},t.heading)),s.jsxs(K,{children:[s.jsx("h2",{children:dn.valuesHeading}),s.jsx(TE,{children:dn.values.map((t,e)=>s.jsxs(IE,{children:[s.jsx("h3",{children:t.heading}),s.jsx("p",{children:t.body})]},e))})]}),s.jsxs(K,{children:[s.jsx("h2",{children:dn.closing.heading}),s.jsx("p",{children:dn.closing.body})]})]}),Ut="[PLACEHOLDER — Yi]",ie={eyebrow:"About",title:"Moving delivery forward.",opening:"We believe running a delivery operation should feel clear, connected and manageable — even when everything around it is moving.",beliefSlot:`${Ut}: final one-line company belief / purpose statement.`,whoWeAre:"SenditGo builds technology for the people who plan, manage and carry out delivery every day. We bring the moving parts of an operation together so teams can spend less time working around disconnected systems and more time getting things where they need to go.",reality:{heading:"Built for the reality of delivery",body:["Delivery doesn't happen in a perfect environment. Plans change. Orders change. Drivers move. Customers are waiting. Managers need to make decisions with the information they have right now.","SenditGo exists to make that work simpler.","Our aim is to give operators and drivers a shared view of what is happening — from orders and shifts to routes, delivery progress and proof of delivery — and make the next action easier to understand."],slot:`${Ut}: what problem do we ultimately want SenditGo to solve for the industry? 1–2 sentences.`},heading:{heading:"Where we're heading",body:"We see a future where delivery operations don't have to be held together by spreadsheets, manual handovers and information scattered between different systems.",slot:`${Ut}: long-term ambition for SenditGo.`,pull:"We want reliable, intelligent delivery technology to feel like part of the operation itself — quietly helping people make better decisions, respond faster and keep goods moving."},origin:{heading:"It started with a real operational problem",body:["SenditGo began by looking closely at the everyday problems inside transportation and logistics: information living in different places, repeated manual work, limited visibility and software that doesn't always reflect what happens in the field.","Instead of treating those as separate problems, we started building a connected system around the operation as a whole.","Today, that means bringing fleet management, delivery operations and the driver experience together across web and mobile."],slot:`${Ut}: 2–3 factual sentences about the real origin of SenditGo. No legal-company history required.`},howWeBuild:{heading:"How we choose to build",intro:"These are not HR slogans. Each one should tell a customer something about the kind of company they are dealing with.",values:[{heading:"Solve the real problem",body:"We start with what people are actually trying to get done. Technology matters when it improves the work, not simply because it is new."},{heading:"Make complexity feel simple",body:"Logistics is complex enough. We do the difficult work behind the scenes so the experience in front of the user can stay clear."},{heading:"Build for the people doing the work",body:"Drivers, operators and managers experience the same operation differently. We listen to the people using the product and design around the realities of their day."},{heading:"Own the outcome",body:"Shipping a feature isn't the finish line. We care about whether what we build works in practice and makes the operation better."},{heading:"Improve together",body:"Good products come from different perspectives. We share what we know, challenge ideas constructively and keep learning from customers and one another."}],extraSlot:{heading:`${Ut}: optional SenditGo-specific value`,body:`${Ut}: adapted from responsibility / resourcefulness / partnership / global perspective — in SenditGo words, not a parent-company paste.`}},standard:{heading:"The standard we're working toward",slot:`${Ut}: a short statement describing what success looks like for SenditGo.`,example:"Delivery technology that people can trust without having to think about it.",body:"When the system is doing its job, teams have the information they need, drivers know what comes next, managers can respond to change, and the technology stays out of the way."},stillBuilding:{heading:"And we're still building",body:"What we have today is one part of a much longer journey.",slot:`${Ut}: what SenditGo wants to become over the next several years, without dates, market-size claims or unreleased product promises.`,close:"We'll continue listening to the people running real operations, improving what already exists and exploring where better technology can remove the next source of friction."},invite:{heading:"Come build what moves next",body:"The best delivery systems aren't built from assumptions. They're shaped by the people running operations, solving problems and moving things every day.",slot:`${Ut}: final CTA depending on what this page should drive.`}},CE=f.h1`
  font-family: ${at};
  font-style: italic;
  font-weight: 700;
  font-size: clamp(1.9rem, 1.3rem + 2.6vw, 3rem);
  letter-spacing: 0.01em;
  line-height: 1.08;
  margin: 0 0 16px;
  color: var(--v29-text);
`,AE=f.p`
  margin: 0 0 28px;
  padding: 12px 16px;
  border-left: 3px solid var(--v29-primary);
  background: color-mix(in srgb, var(--v29-primary) 8%, transparent);
  font-family: ${j};
  font-size: 13.5px;
  color: var(--v29-text);
`,Ln=f.p`
  margin: 16px 0 0;
  padding: 12px 16px;
  border-left: 3px solid color-mix(in srgb, var(--v29-muted) 50%, transparent);
  background: color-mix(in srgb, var(--v29-muted) 8%, transparent);
  font-family: ${j};
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--v29-muted);
`,$d=f.blockquote`
  margin: 20px 0 0;
  padding: 4px 0 4px 20px;
  border-left: 3px solid var(--v29-primary);
  font-family: ${at};
  font-size: 20px;
  font-weight: 900;
  line-height: 1.35;
  color: var(--v29-text);
`,OE=f.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 16px;
  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`,Dd=f.div`
  padding: 20px;
  border-radius: var(--v29-radius-container, 16px);
  background: var(--v29-card);
  box-shadow: var(--v29-card-shadow);
  h3 {
    margin: 0 0 8px;
    font-family: ${j};
    font-size: 15px;
    font-weight: 700;
    color: var(--v29-text);
  }
  p {
    margin: 0;
    font-family: ${j};
    font-size: 14px;
    line-height: 1.6;
    color: var(--v29-muted);
  }
`,PE=f.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
`,NE=f(Fe)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 20px;
  border-radius: 999px;
  background: var(--v29-primary);
  color: var(--v29-on-primary);
  font-family: ${j};
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  &:hover {
    background: var(--v29-primary-hover);
  }
`,LE=()=>s.jsxs(Lt,{children:[s.jsxs(AE,{children:["Demo only — ",s.jsx("code",{children:"/about-v1"}),". Live ",s.jsx("code",{children:"/about"})," is unchanged and still dark."]}),s.jsx(An,{children:ie.eyebrow}),s.jsx(CE,{children:ie.title}),s.jsx(nr,{children:ie.opening}),s.jsx(Ln,{children:ie.beliefSlot}),s.jsx(K,{children:s.jsx("p",{children:ie.whoWeAre})}),s.jsxs(K,{children:[s.jsx("h2",{children:ie.reality.heading}),ie.reality.body.map(t=>s.jsx("p",{children:t},t)),s.jsx(Ln,{children:ie.reality.slot})]}),s.jsxs(K,{children:[s.jsx("h2",{children:ie.heading.heading}),s.jsx("p",{children:ie.heading.body}),s.jsx(Ln,{children:ie.heading.slot}),s.jsx($d,{children:ie.heading.pull})]}),s.jsxs(K,{children:[s.jsx("h2",{children:ie.origin.heading}),ie.origin.body.map(t=>s.jsx("p",{children:t},t)),s.jsx(Ln,{children:ie.origin.slot})]}),s.jsxs(K,{children:[s.jsx("h2",{children:ie.howWeBuild.heading}),s.jsx("p",{children:ie.howWeBuild.intro}),s.jsxs(OE,{children:[ie.howWeBuild.values.map(t=>s.jsxs(Dd,{children:[s.jsx("h3",{children:t.heading}),s.jsx("p",{children:t.body})]},t.heading)),s.jsxs(Dd,{children:[s.jsx("h3",{children:ie.howWeBuild.extraSlot.heading}),s.jsx("p",{children:ie.howWeBuild.extraSlot.body})]})]})]}),s.jsxs(K,{children:[s.jsx("h2",{children:ie.standard.heading}),s.jsx(Ln,{children:ie.standard.slot}),s.jsx($d,{children:ie.standard.example}),s.jsx("p",{style:{marginTop:16},children:ie.standard.body})]}),s.jsxs(K,{children:[s.jsx("h2",{children:ie.stillBuilding.heading}),s.jsx("p",{children:ie.stillBuilding.body}),s.jsx(Ln,{children:ie.stillBuilding.slot}),s.jsx("p",{children:ie.stillBuilding.close})]}),s.jsxs(K,{children:[s.jsx("h2",{children:ie.invite.heading}),s.jsx("p",{children:ie.invite.body}),s.jsx(Ln,{children:ie.invite.slot}),s.jsx(PE,{children:s.jsx(NE,{to:"/contact",children:"Talk to us"})})]})]}),$E=()=>s.jsxs(Lt,{children:[s.jsx(An,{children:"About us"}),s.jsx(nn,{children:"One connected delivery operation."}),s.jsx(nr,{children:"SenditGo brings route planning, dispatch, live tracking and proof of delivery together for local and last-mile fleets."}),s.jsxs(K,{style:{paddingTop:40},children:[s.jsx("h2",{children:"Built around the delivery day."}),s.jsx("p",{children:"Build runs, assign orders and review the day in Order Management. Drivers follow their run and record delivery details, while dispatchers keep track of progress in one place."})]}),s.jsxs(K,{children:[s.jsx("h2",{id:"sam",children:"Meet SAM, your planning engine."}),s.jsx("p",{children:"SAM stands for Smart Adaptive Model. It brings your delivery requirements and available vehicles together to help you build a workable route plan."}),s.jsx("p",{children:"Delivery locations and time windows, your warehouse and vehicle capacity give the plan its starting point. You review the proposed plan in Order Management and stay in control of what goes out."})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"Talk through your operation."}),s.jsxs("p",{children:["Tell us about your fleet, your delivery day and what you need from your next system. ",s.jsx(Fe,{to:"/contact",children:"Talk to us"})," about a demo, pricing or integrations."]})]})]}),DE=["demo","pricing","solution","integrations","general"],Md={name:"fleet_size",label:"How many vehicles?",type:"select",required:!0,options:["1–5","6–20","21–50","51–200","More than 200"]},Vi={name:"company",label:"Company",type:"text",required:!0,autoComplete:"organization"},Sf={demo:{type:"demo",label:"Book a product demo",lede:"Tell us a little about your operation and we will bring the right screens.",fields:[Vi,Md,{name:"preferred_time",label:"When suits you?",type:"text",required:!1,hint:"A day and a rough time is enough. We will confirm by email."}]},pricing:{type:"pricing",label:"Plans and pricing",lede:"Pricing depends on how many vehicles you run, so start there.",fields:[Vi,Md,{name:"start_date",label:"When are you looking to start?",type:"text",required:!1}]},solution:{type:"solution",label:"Find the right solution",lede:"Describe the job you are trying to do and we will tell you honestly whether we fit.",fields:[Vi,{name:"operation",label:"What does your delivery day look like?",type:"textarea",required:!0,hint:"Types of drops, how many a day, what goes wrong most often."}]},integrations:{type:"integrations",label:"Integrations",lede:"Tell us what you already run and we will tell you how it connects.",fields:[Vi,{name:"system_name",label:"Which system?",type:"text",required:!0,hint:"The order, warehouse or accounting system you want connected."},{name:"integration_need",label:"What should move between them?",type:"textarea",required:!1}]},general:{type:"general",label:"General",lede:"Anything else — we read every one.",fields:[{name:"message",label:"Your message",type:"textarea",required:!0}]}};DE.map(t=>({value:t,label:Sf[t].label}));function Ma(t){return t?Sf[t].fields:[]}function ME(t,e,n){const r=[];t||r.push("enquiry_type"),n.name.trim()||r.push("name"),FE(n.email)||r.push("email");for(const i of Ma(t))i.required&&!(e[i.name]??"").trim()&&r.push(i.name);return r}function FE(t){const e=t.trim();return e.length>4&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)}const Fd="support@2019group.com.au";f.form`
  display: grid;
  gap: 16px;
  font-family: ${j};
  max-width: 640px;
`;f.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;f.div`
  display: grid;
  gap: 6px;
`;f.label`
  font-size: 13px;
  font-weight: 600;
  color: var(--v29-text);
`;const _l=`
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
`;f.input`
  ${_l}
`;f.textarea`
  ${_l};
  min-height: 120px;
  resize: vertical;
`;f.select`
  ${_l};
  appearance: none;
  background-image: var(--v29-select-caret);
  background-repeat: no-repeat;
  background-position: right 14px center;
  padding-right: 42px;
`;f.p`
  margin: 0;
  font-size: 12.5px;
  color: var(--v29-muted);
`;f.p`
  margin: 0;
  font-size: 13px;
  color: var(--v29-muted);
`;f.p`
  margin: 0;
  font-size: 13.5px;
  color: var(--v29-danger, #c0392b);
`;f.p`
  margin: 0;
  font-size: 14px;
  color: var(--v29-success, #1b7f4b);
`;f.button`
  justify-self: start;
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
`;const UE=()=>{var E;const[t,e]=S.useState(""),[n,r]=S.useState(""),[i,o]=S.useState(""),[a,l]=S.useState(""),[c,d]=S.useState({}),[u,h]=S.useState(!1);u&&ME(t,c,{name:n,email:i});const[p,m]=S.useState("idle"),[x,y]=S.useState("");S.useRef(null),S.useRef(!1),S.useId(),S.useRef(null);const k=S.useRef(null),_=(E=Ma(t)[0])==null?void 0:E.name;return S.useEffect(()=>{var b;if(!t||!_)return;const v=(b=k.current)==null?void 0:b.querySelector(`[name="${_}"]`);v==null||v.focus()},[t,_]),{...Object.fromEntries(Ma(t).map(v=>[v.name,v.label]))},s.jsxs(Lt,{children:[s.jsx(An,{children:"Contact"}),s.jsx(nn,{children:"Talk to us."}),s.jsx(K,{children:s.jsxs("p",{children:["Email ",s.jsx("a",{href:`mailto:${Fd}`,children:Fd})," to contact the SenditGo team."]})})]})},we={legalName:"Senditgo Co., Ltd.",jurisdiction:"Taiwan, R.O.C.",address:"24F.-6, No. 213, Chaofu Rd., Xitun Dist., Taichung City, Taiwan (R.O.C.)",supportEmail:"info@holieninnovation.com.tw"},BE=f.p`
  font-family: ${j};
  font-size: 13px;
  color: var(--v29-muted);
  margin: 0 0 32px;
  letter-spacing: 0.02em;
`,Ud=f.div`
  max-width: 100%;
  overflow-x: auto;
  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
  }
`,Bd=f.p`
  @media (min-width: 561px) {
    display: none;
  }
`,zd=f.table`
  width: 100%;
  border-collapse: collapse;
  @media (max-width: 560px) {
    min-width: 520px;
  }
  margin: 8px 0 16px;
  font-family: ${j};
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
`,zE=()=>s.jsxs(Lt,{children:[s.jsx(An,{children:"Privacy"}),s.jsx(nn,{children:"Privacy policy."}),s.jsx(BE,{children:"Last updated: 18 May 2026"}),s.jsxs(nr,{children:["This policy explains what ",we.legalName," collects through the SenditGo driver app, why, how long we keep it, and the rights you have. The data controller is ",we.legalName]}),s.jsx(K,{children:s.jsxs("p",{children:["For public website visits, enquiries and expressions of interest, read the"," ",s.jsx("a",{href:ft(eh),children:"website Privacy Policy"}),". For a summary of the app’s data collection and protections, see"," ",s.jsx("a",{href:ft("/data-safety"),children:"Data safety"}),". To remove your account and its associated data, see ",s.jsx("a",{href:ft("/account-deletion"),children:"Delete account"}),"."]})}),s.jsxs(K,{children:[s.jsx("h2",{children:"1. Who we are"}),s.jsxs("p",{children:["SenditGo is operated by ",we.legalName,", a company registered in"," ",we.jurisdiction," with its principal address at ",we.address,". We are the developer of record on the App Store and Google Play and the entity responsible for handling personal information under the Australian Privacy Act 1988 (Cth). For any privacy question, reach us at"," ",s.jsx("a",{href:`mailto:${we.supportEmail}`,children:we.supportEmail}),"."]})]}),s.jsxs(K,{children:[s.jsx("h2",{id:"privacy-collection",children:"2. What we collect"}),s.jsx("p",{children:"We collect only the data needed to run a dispatch operation — no advertising profiles, no sale to third parties."}),s.jsx(Bd,{id:"privacy-collection-hint",children:"Swipe or scroll sideways to read the table."}),s.jsx(Ud,{role:"region","aria-labelledby":"privacy-collection","aria-describedby":"privacy-collection-hint",tabIndex:0,children:s.jsxs(zd,{children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{children:"Category"}),s.jsx("th",{children:"Examples"}),s.jsx("th",{children:"Why"})]})}),s.jsxs("tbody",{children:[s.jsxs("tr",{children:[s.jsx("td",{children:s.jsx("strong",{children:"Account"})}),s.jsx("td",{children:"Mobile number, name, email, employer (your operator)"}),s.jsx("td",{children:"Sign-in, identifying you to your operator"})]}),s.jsxs("tr",{children:[s.jsx("td",{children:s.jsx("strong",{children:"Location"})}),s.jsx("td",{children:"GPS coordinates while a shift is active"}),s.jsx("td",{children:"Live driver tracking, ETA, geofence events"})]}),s.jsxs("tr",{children:[s.jsx("td",{children:s.jsx("strong",{children:"Delivery content"})}),s.jsx("td",{children:"Photos, signatures, notes captured at the door"}),s.jsx("td",{children:"Proof of delivery for your operator and their customer"})]}),s.jsxs("tr",{children:[s.jsx("td",{children:s.jsx("strong",{children:"Device & usage"})}),s.jsx("td",{children:"Device model, OS version, app version, crash logs"}),s.jsx("td",{children:"Stability, diagnostics, security"})]}),s.jsxs("tr",{children:[s.jsx("td",{children:s.jsx("strong",{children:"Communications"})}),s.jsx("td",{children:"In-app messages between driver and dispatcher"}),s.jsx("td",{children:"Operational coordination"})]})]})]})})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"3. How we use it"}),s.jsxs("ul",{children:[s.jsx("li",{children:"To run the dispatch service: assign jobs, track progress, record proof of delivery."}),s.jsx("li",{children:"To keep the app secure: detect abuse, verify sign-ins, prevent fraud."}),s.jsx("li",{children:"To improve the product: diagnose crashes, measure feature usage in aggregate."}),s.jsx("li",{children:"To meet legal obligations under the Privacy Act 1988 (Cth) and applicable tax law."})]}),s.jsxs("p",{children:["We do ",s.jsx("strong",{children:"not"})," use your data for behavioural advertising and we do not sell it."]})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"4. Legal basis"}),s.jsx("p",{children:"Under the Australian Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs), we process personal information because it is necessary to perform the dispatch service you (or your employer on your behalf) signed up for, to comply with our legal obligations, and — for product improvement and security — for our legitimate interests in operating a reliable, safe service. Where required, we ask for consent and you can withdraw it at any time."})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"5. Who sees your data"}),s.jsxs("ul",{children:[s.jsxs("li",{children:[s.jsx("strong",{children:"Your operator"})," (the company running the SenditGo back-office that you drive for) — they see your shift activity, route, and proof-of-delivery records. They are a separate data controller for their business records."]}),s.jsxs("li",{children:[s.jsx("strong",{children:"Service providers"})," we use to run the platform: cloud hosting (currently AWS, region asia-east), map tiles (Mapbox), push notification delivery (Apple/Google), and crash reporting. Each is bound by a written data-processing agreement."]}),s.jsxs("li",{children:[s.jsx("strong",{children:"Authorities"})," if compelled by a valid legal order under Australian law."]})]}),s.jsxs("p",{children:["A current list of sub-processors is available on request via"," ",s.jsx("a",{href:`mailto:${we.supportEmail}`,children:we.supportEmail}),"."]})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"6. International transfers"}),s.jsx("p",{children:"Our primary infrastructure is hosted in the Asia-Pacific region. Limited categories of data (e.g. crash reports, push delivery metadata) may be processed by service providers operating from other jurisdictions; in every case the provider is bound by a data-processing agreement and we rely on standard contractual clauses or equivalent safeguards where required."})]}),s.jsxs(K,{children:[s.jsx("h2",{id:"privacy-retention",children:"7. How long we keep it"}),s.jsx(Bd,{id:"privacy-retention-hint",children:"Swipe or scroll sideways to read the table."}),s.jsx(Ud,{role:"region","aria-labelledby":"privacy-retention","aria-describedby":"privacy-retention-hint",tabIndex:0,children:s.jsxs(zd,{children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{children:"Data"}),s.jsx("th",{children:"Retention"})]})}),s.jsxs("tbody",{children:[s.jsxs("tr",{children:[s.jsx("td",{children:"Active account data"}),s.jsx("td",{children:"Until you delete your account"})]}),s.jsxs("tr",{children:[s.jsx("td",{children:"Location pings"}),s.jsx("td",{children:"90 days, then aggregated for trend reporting (no longer linked to you)"})]}),s.jsxs("tr",{children:[s.jsx("td",{children:"Proof-of-delivery records"}),s.jsx("td",{children:"Retained by your operator per their own retention policy; typically 5–7 years for tax records"})]}),s.jsxs("tr",{children:[s.jsx("td",{children:"Crash and diagnostic logs"}),s.jsx("td",{children:"180 days"})]}),s.jsxs("tr",{children:[s.jsx("td",{children:"Backups"}),s.jsx("td",{children:"Rolling 90-day encrypted backups; deleted data expires within this window"})]})]})]})})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"8. Your rights"}),s.jsx("p",{children:"You can:"}),s.jsxs("ul",{children:[s.jsx("li",{children:"Ask what we hold about you and request a copy."}),s.jsx("li",{children:"Correct anything inaccurate."}),s.jsxs("li",{children:["Delete your account and associated personal data — see the"," ",s.jsx("a",{href:ft("/account-deletion"),children:"account deletion page"})," for the in-app and web paths."]}),s.jsx("li",{children:"Object to specific processing where we rely on legitimate interest."}),s.jsx("li",{children:"Lodge a complaint with the relevant supervisory authority."})]}),s.jsxs("p",{children:["To exercise any of these, email"," ",s.jsx("a",{href:`mailto:${we.supportEmail}`,children:we.supportEmail}),". We respond within 30 days."]})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"9. Children"}),s.jsx("p",{children:"SenditGo is a workplace app for professional drivers and dispatchers. It is not directed at, and we do not knowingly collect data from, anyone under 16."})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"10. Security"}),s.jsx("p",{children:"Traffic is encrypted in transit (TLS 1.2+). Production data is encrypted at rest. Access is restricted by role and audited. We rotate secrets and patch dependencies on a regular cycle. If we ever experience a breach affecting your personal data, we will notify you and the relevant authority in line with applicable law."})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"11. Changes to this policy"}),s.jsx("p",{children:"We will update this policy as the product and the law evolve. The “Last updated” date at the top of this page reflects the latest revision. Material changes will be highlighted in the app and on the home page before they take effect."})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"12. Contact"}),s.jsxs("p",{children:[we.legalName,s.jsx("br",{}),we.address,s.jsx("br",{}),"Email:"," ",s.jsx("a",{href:`mailto:${we.supportEmail}`,children:we.supportEmail})]})]})]}),HE=f.article`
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
`,VE=f.table`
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
`;function Hd(){const t=void 0;return s.jsx(Lt,{children:s.jsxs(HE,{children:[s.jsxs("header",{children:[s.jsx(An,{children:"SenditGo website · Interim policy"}),s.jsx(nn,{children:"Privacy Policy"}),s.jsx(nr,{children:"How we handle your personal information when you visit the website, register interest in SenditGo or make an enquiry."}),s.jsx("p",{className:"review-links",children:s.jsx("a",{href:ft("/design-review/privacy-policy/policy.txt"),children:"Open plain text"})})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"1. Who we are"}),s.jsx("p",{children:"2019 Group Pty Ltd (ABN 16 633 010 723) is the contact for privacy enquiries about the public SenditGo website. Our contact details are in section 9."}),s.jsxs("p",{children:["This policy covers the public website and expressions of interest. Separate information is available for the ",s.jsx("a",{href:ft("/privacy"),children:"driver app and delivery services"}),". We handle personal information in accordance with applicable privacy laws, including the Australian Privacy Act 1988 and Australian Privacy Principles, and the New Zealand Privacy Act 2020 where it applies."]})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"2. What we collect"}),s.jsxs(VE,{"aria-label":"Information collected through the website",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col",children:"When"}),s.jsx("th",{scope:"col",children:"What we collect"})]})}),s.jsxs("tbody",{children:[s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:"You enquire or register interest"}),s.jsx("td",{children:"Your name, email address, enquiry type and the details you submit. Depending on your enquiry, these can include your business name, fleet size, delivery operations, software systems and preferred dates. Providing a phone number is optional."})]}),s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:"You browse"}),s.jsx("td",{children:"Our hosting and font providers receive technical information, such as your IP address and browser details, to deliver the pages you request."})]})]})]}),s.jsx("p",{children:"You can browse without identifying yourself. We need your contact details to respond to an enquiry. Please leave out sensitive information, individual delivery records, tracking numbers and personal information about other people."})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"3. How we use it"}),s.jsx("p",{children:"We use your information to respond to your enquiry, assess interest in SenditGo and follow up about the early access, trial or launch information you requested. We also use information to operate, secure and improve the website and meet our legal obligations."}),s.jsx("p",{children:"We do not sell personal information or use it for behavioural advertising."})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"4. Cookies and third-party services"}),s.jsxs("p",{children:["The website stores your theme and cookie preferences in your browser. ","The marketing pages do not currently use optional analytics cookies."," You can change your preference at any time."]}),s.jsx(oE,{}),s.jsx("p",{children:"Google Fonts receives technical information to deliver typefaces. The delivery demonstrations are recordings served by the website. Watching them does not send a location or tracking number to a map provider."})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"5. Who we share it with and where it goes"}),s.jsxs("p",{children:["Authorised personnel and service providers may handle personal information to host the website, process enquiries and send email. ",t?"If you submit the form, the website sends your details to our enquiry service.":"The form prepares your enquiry. You choose when to send the details from your email app."]}),s.jsx("p",{children:"Service providers or support staff may process information overseas. We handle overseas disclosures in accordance with applicable privacy requirements and may also disclose information where required or authorised by law."})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"6. Marketing"}),s.jsx("p",{children:"Enquiring about SenditGo allows us to respond to that request. We send other news or offers about SenditGo or 2019 Group services only if you separately agree to receive them."}),s.jsx("p",{children:"You can unsubscribe using the instructions in a marketing message or contact us using the details in section 9. We process applicable marketing unsubscribe requests free of charge within five working days."})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"7. Security and retention"}),s.jsx("p",{children:"We take reasonable steps to protect personal information from loss, misuse and unauthorised access. We retain enquiry and expression of interest records for as long as needed to respond, manage the relationship and meet legal obligations. You can ask us to delete your information."})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"8. Your rights and complaints"}),s.jsx("p",{children:"Use the details in section 9 to request access, ask us to correct your information or make a privacy complaint. We aim to respond to complaints within 30 days. We handle access and correction requests within applicable statutory time limits. In New Zealand, we usually respond to access requests within 20 working days, subject to any lawful extension."}),s.jsxs("p",{children:["If you are dissatisfied with our response, in Australia you can ",s.jsx("a",{href:"https://www.oaic.gov.au/privacy/privacy-complaints/lodge-a-privacy-complaint-with-us",children:"contact the Office of the Australian Information Commissioner"})," on 1300 363 992. In New Zealand, contact the ",s.jsx("a",{href:"https://www.privacy.org.nz/",children:"Office of the Privacy Commissioner"})," on 0800 803 909."]}),s.jsx("p",{children:"If a data breach meets applicable notification requirements, we will notify affected individuals and the relevant regulators as required by law."})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"9. Contact us"}),s.jsx("p",{children:"For privacy enquiries, access and correction requests or complaints, contact:"}),s.jsxs("address",{children:["2019 Group Pty Ltd (ABN 16 633 010 723)",s.jsx("br",{}),"Unit 311, 55 Miller Street, Pyrmont NSW 2009",s.jsx("br",{}),s.jsx("a",{href:"mailto:support@2019group.com.au",children:"support@2019group.com.au"})]})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"10. Changes to this policy"}),s.jsx("p",{children:"We will update this policy as our website and information-handling practices change. The current version will be available on this page."})]})]})})}f.form`
  display: grid;
  gap: 14px;
  font-family: ${j};
`;f.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;f.label`
  display: grid;
  gap: 6px;
  font: 600 13px ${j};
  color: var(--v29-text);
`;const Ef=`
  width: 100%;
  padding: 14px 16px;
  border-radius: var(--v29-radius-field);
  font-size: 16px;
  font-weight: 400;
  font-family: ${j};
  transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;

  &:focus {
    outline: none;
  }
`;f.input`
  ${Ef};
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
`;f.textarea`
  ${Ef};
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
`;f.button`
  justify-self: end;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 13px 26px;
  border-radius: 8px;
  background: var(--v29-primary-fill);
  color: #fff;
  font-family: ${j};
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
`;f.p`
  margin: 4px 0 0;
  font-family: ${j};
  font-size: 14px;
  color: ${t=>t.$kind==="success"?"var(--v29-success, #1B7F4B)":"var(--v29-danger, #C0392B)"};
`;f.p`
  margin: -8px 0 0;
  font-family: ${j};
  font-size: 13px;
  color: var(--v29-danger, #C0392B);
`;f.ol`
  counter-reset: step;
  list-style: none;
  margin: 0 0 24px;
  padding: 0;
  display: grid;
  gap: 12px;
`;f.li`
  display: flex;
  gap: 12px;
  align-items: flex-start;
  font-family: ${j};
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
    font-family: ${j};
    font-size: 13px;
    font-weight: 600;
    display: grid;
    place-items: center;
  }

  strong {
    color: var(--v29-text);
    font-weight: 600;
  }
`;f.div`
  background: var(--v29-card);
  border-radius: 14px;
  padding: 16px 20px;
  font-family: ${j};
  font-size: 14.5px;
  line-height: 1.65;
  color: var(--v29-muted);
  margin: 0 0 16px;
  box-shadow: 0 4px 24px -8px rgba(0, 0, 0, 0.15);
  border: 1px solid var(--v29-line-soft);
`;f.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin: 12px 0 16px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;f.div`
  border-radius: 14px;
  padding: 20px 22px;
  background: var(--v29-card);
  box-shadow: 0 4px 24px -8px rgba(0, 0, 0, 0.15);
  border: 1px solid var(--v29-line-soft);

  h3 {
    margin: 0 0 10px;
    font-family: ${j};
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--v29-muted);
  }
  ul {
    margin: 0;
    padding-left: 18px;
    font-family: ${j};
    font-size: 14px;
    line-height: 1.6;
    color: var(--v29-muted);
  }
  li {
    margin-bottom: 6px;
  }
`;f.div`
  background: var(--v29-card);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 24px -8px rgba(0, 0, 0, 0.15);
  border: 1px solid var(--v29-line-soft);
`;const WE=()=>s.jsxs(Lt,{children:[s.jsx(An,{children:"Account support"}),s.jsx(nn,{children:"Delete your account."}),s.jsx(K,{children:s.jsxs("p",{children:["For help with your account, email ",s.jsx("a",{href:`mailto:${we.supportEmail}`,children:we.supportEmail}),"."]})})]}),qE=f.div.attrs({role:"region",tabIndex:0})`
  overflow-x: auto;

  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: -2px;
  }
`,KE=f.table`
  width: 100%;
  border-collapse: collapse;
  margin: 8px 0 16px;
  font-family: ${j};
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
`;function Vd({labelledBy:t,children:e}){const n=r=>{const i=r.currentTarget;r.target!==i||i.scrollWidth<=i.clientWidth||r.altKey||r.ctrlKey||r.metaKey||r.shiftKey||(r.key==="ArrowLeft"||r.key==="ArrowRight")&&(r.preventDefault(),i.scrollLeft+=r.key==="ArrowRight"?40:-40)};return s.jsx(qE,{"aria-labelledby":t,onKeyDown:n,children:s.jsx(KE,{children:e})})}const Je=f.span`
  display: inline-flex;
  font-family: ${j};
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
  background: ${t=>t.$tone==="yes"?"var(--v29-primary-fill)":t.$tone==="no"?"rgba(234, 129, 24, 0.12)":"var(--v29-line-soft)"};
  color: ${t=>t.$tone==="yes"?"#FFFFFF":t.$tone==="no"?"var(--v29-warning)":"var(--v29-text)"};
`,GE=f.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin: 12px 0 32px;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`,Wo=f.div`
  background: var(--v29-card);
  border-radius: 16px;
  padding: 20px 22px;
  font-family: ${j};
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
`,ZE=()=>s.jsxs(Lt,{children:[s.jsx(An,{children:"Data Safety Disclosure"}),s.jsx(nn,{children:"What we collect, why, and who receives it."}),s.jsxs(nr,{children:["This Disclosure sets out the categories of personal data that"," ",we.legalName," (“Senditgo”, “we” or “us”) collects through the SenditGo driver application, the purposes for which it is processed, and the third parties with whom it is shared. It is published in conjunction with, and maintained to mirror, the data declarations made in our Apple App Store and Google Play listings, in accordance with the Australian Privacy Act 1988 (Cth), the Australian Privacy Principles, and applicable store policies."]}),s.jsxs(GE,{children:[s.jsxs(Wo,{children:[s.jsx("strong",{children:"No third-party advertising"}),s.jsx("span",{children:"Senditgo does not serve third-party advertising within the application and does not construct advertising or behavioural profiles from user data."})]}),s.jsxs(Wo,{children:[s.jsx("strong",{children:"No sale of personal data"}),s.jsx("span",{children:"Senditgo does not sell, rent, or otherwise transfer personal data to data brokers, marketing intermediaries, or unaffiliated third parties."})]}),s.jsxs(Wo,{children:[s.jsx("strong",{children:"Encryption in transit and at rest"}),s.jsx("span",{children:"Communications between the application and our servers are protected by TLS 1.2 or higher. Production data is encrypted at rest under managed keys."})]})]}),s.jsxs(K,{children:[s.jsx("h2",{id:"data-collected",children:"Data we collect"}),s.jsxs(Vd,{labelledBy:"data-collected",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{children:"Type"}),s.jsx("th",{children:"Purpose"}),s.jsx("th",{children:"Required?"}),s.jsx("th",{children:"Linked to you"})]})}),s.jsxs("tbody",{children:[s.jsxs("tr",{children:[s.jsx("td",{children:s.jsx("strong",{children:"Mobile number"})}),s.jsx("td",{children:"Account creation, OTP sign-in"}),s.jsx("td",{children:s.jsx(Je,{$tone:"yes",children:"Required"})}),s.jsx("td",{children:s.jsx(Je,{$tone:"yes",children:"Yes"})})]}),s.jsxs("tr",{children:[s.jsx("td",{children:s.jsx("strong",{children:"Name & email"})}),s.jsx("td",{children:"Identifying you to your operator, contact"}),s.jsx("td",{children:s.jsx(Je,{$tone:"yes",children:"Required"})}),s.jsx("td",{children:s.jsx(Je,{$tone:"yes",children:"Yes"})})]}),s.jsxs("tr",{children:[s.jsx("td",{children:s.jsx("strong",{children:"Precise location"})}),s.jsx("td",{children:"Live driver tracking, ETA, geofence events"}),s.jsx("td",{children:s.jsx(Je,{$tone:"opt",children:"Active shift only"})}),s.jsx("td",{children:s.jsx(Je,{$tone:"yes",children:"Yes"})})]}),s.jsxs("tr",{children:[s.jsx("td",{children:s.jsx("strong",{children:"Photos & signatures"})}),s.jsx("td",{children:"Proof of delivery captured at the door"}),s.jsx("td",{children:s.jsx(Je,{$tone:"opt",children:"Per delivery"})}),s.jsx("td",{children:s.jsx(Je,{$tone:"yes",children:"Yes"})})]}),s.jsxs("tr",{children:[s.jsx("td",{children:s.jsx("strong",{children:"In-app messages"})}),s.jsx("td",{children:"Driver ↔ dispatcher coordination"}),s.jsx("td",{children:s.jsx(Je,{$tone:"opt",children:"Optional"})}),s.jsx("td",{children:s.jsx(Je,{$tone:"yes",children:"Yes"})})]}),s.jsxs("tr",{children:[s.jsx("td",{children:s.jsx("strong",{children:"Device & app info"})}),s.jsx("td",{children:"Crash reports, performance diagnostics"}),s.jsx("td",{children:s.jsx(Je,{$tone:"yes",children:"Required"})}),s.jsx("td",{children:s.jsx(Je,{$tone:"opt",children:"Pseudonymous"})})]}),s.jsxs("tr",{children:[s.jsx("td",{children:s.jsx("strong",{children:"Push notification token"})}),s.jsx("td",{children:"Job assignments, dispatcher messages"}),s.jsx("td",{children:s.jsx(Je,{$tone:"opt",children:"Optional"})}),s.jsx("td",{children:s.jsx(Je,{$tone:"yes",children:"Yes"})})]})]})]})]}),s.jsxs(K,{children:[s.jsx("h2",{id:"data-recipients",children:"Who we share data with"}),s.jsxs(Vd,{labelledBy:"data-recipients",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{children:"Recipient"}),s.jsx("th",{children:"What they receive"}),s.jsx("th",{children:"Why"})]})}),s.jsxs("tbody",{children:[s.jsxs("tr",{children:[s.jsx("td",{children:s.jsx("strong",{children:"Your operator"})}),s.jsx("td",{children:"Shift activity, route, proof-of-delivery records"}),s.jsx("td",{children:"Running their dispatch operation; their legitimate business records"})]}),s.jsxs("tr",{children:[s.jsx("td",{children:s.jsx("strong",{children:"Cloud hosting (AWS)"})}),s.jsx("td",{children:"All production data, encrypted"}),s.jsx("td",{children:"Infrastructure provider, bound by data-processing agreement"})]}),s.jsxs("tr",{children:[s.jsx("td",{children:s.jsx("strong",{children:"Map tiles (Mapbox)"})}),s.jsx("td",{children:"Anonymised location to fetch map tiles"}),s.jsx("td",{children:"Render maps inside the app"})]}),s.jsxs("tr",{children:[s.jsx("td",{children:s.jsx("strong",{children:"Push delivery (Apple/Google)"})}),s.jsx("td",{children:"Push token + payload metadata"}),s.jsx("td",{children:"Deliver notifications to your device"})]}),s.jsxs("tr",{children:[s.jsx("td",{children:s.jsx("strong",{children:"Crash reporting"})}),s.jsx("td",{children:"Crash stack trace, device model, OS version"}),s.jsx("td",{children:"Diagnose and fix bugs"})]}),s.jsxs("tr",{children:[s.jsx("td",{children:s.jsx("strong",{children:"Authorities"})}),s.jsx("td",{children:"Only what a valid legal order under Australian law requires"}),s.jsx("td",{children:"Legal compliance"})]})]})]})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"User controls"}),s.jsxs("ul",{children:[s.jsxs("li",{children:[s.jsx("strong",{children:"Location."})," Precise location is collected only while a shift is active. Users may revoke the operating system location permission at any time, in which case the application reverts to a reduced-precision mode."]}),s.jsxs("li",{children:[s.jsx("strong",{children:"Push notifications."})," Notifications are optional and may be disabled in system settings without affecting other functionality."]}),s.jsxs("li",{children:[s.jsx("strong",{children:"Account and data deletion."})," Deletion is available both in-application and via the web. See the dedicated"," ",s.jsx("a",{href:ft("/account-deletion"),children:"account deletion"})," page for the relevant procedure."]}),s.jsxs("li",{children:[s.jsx("strong",{children:"Access, correction, and complaint."})," Users may exercise their statutory rights under the Australian Privacy Act 1988 (Cth) — including the right to lodge a complaint with the Office of the Australian Information Commissioner (OAIC) — as described in the ",s.jsx("a",{href:ft("/privacy"),children:"privacy policy"}),"."]})]})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"Publication and reconciliation"}),s.jsxs("p",{children:["This page constitutes the authoritative record of Senditgo’s data declarations. Identical content is published in the"," ",s.jsx("strong",{children:"Data Safety"})," section of our Google Play listing and in the ",s.jsx("strong",{children:"Privacy Nutrition Labels"})," on our Apple App Store listing. Where a discrepancy is identified between this page and the store declarations, the matter may be reported to"," ",s.jsx("a",{href:`mailto:${we.supportEmail}`,children:we.supportEmail})," ","and Senditgo will reconcile the records within fourteen (14) days."]})]}),s.jsxs(K,{children:[s.jsx("h2",{children:"Further information"}),s.jsxs("p",{children:["For a fuller description of how personal data is collected, the legal bases on which it is processed, retention periods, international transfers, and the rights available to users, please refer to the",s.jsx("a",{href:ft("/privacy"),children:" Senditgo Privacy Policy"}),". General enquiries may be directed to"," ",s.jsx("a",{href:`mailto:${we.supportEmail}`,children:we.supportEmail}),"."]})]})]}),YE=f.div`
  background: var(--v29-page);
  color: var(--v29-text);
  font-family: ${j};
  -webkit-font-smoothing: antialiased;
  transition: background 0.3s ease, color 0.3s ease;

  &[data-motion-paused='true'] *,
  &[data-motion-paused='true'] *::before,
  &[data-motion-paused='true'] *::after {
    animation-play-state: paused !important;
  }
`,Tl=f.div`
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 var(--page-gutter);
`,Il=f.section`
  position: relative;
  padding: var(--section-space) 0;
  background: ${t=>t.$alt?"var(--v29-surface-alt)":"transparent"};
`,JE={eyebrow:"Fleet performance results",heading:"Shorter runs. Greater fleet control."},XE=f(Il)`
  padding-bottom: clamp(20px, 2.5vw, 36px);
`,QE=f.header`
  position: relative;
  min-height: 100vh;
  padding-bottom: var(--cookie-consent-offset, 0px);
  display: flex;
  align-items: center;
  background: #071120;
  --film-scrim: rgba(7, 17, 32, .775);
  [data-theme='light'] & {
    --film-scrim: linear-gradient(90deg, rgba(7, 17, 32, .69) 0%, rgba(7, 17, 32, .67) 49%, rgba(7, 17, 32, .32) 85%);
  }
  @media (max-width: 700px) {
    [data-theme='light'] & {
      --film-scrim: linear-gradient(180deg, rgba(7, 17, 32, .39), rgba(7, 17, 32, .68) 30%, rgba(7, 17, 32, .68) 76%, rgba(7, 17, 32, .42));
    }
  }
`,ej=f(Tl)`
  position: relative;
  z-index: 2;
  width: 100%;
  padding-top: 120px;
  padding-bottom: 72px;
`,tj=f(Za.div)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid rgba(0, 127, 255, 0.25);
  background: rgba(12, 27, 51, 0.6);
  backdrop-filter: blur(12px);
  color: #f4f7fb;
  font-family: ${j};
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  margin-bottom: 28px;
  align-self: flex-start;
  width: fit-content;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);

  /* Two lines on phones, breaking between the two sentences. */
  @media (max-width: 464px) {
    max-width: 308px;
    align-items: flex-start;
    border-radius: 18px;
    .dot {
      margin-top: 5px;
    }
  }

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${Ur};
    flex-shrink: 0;
    box-shadow: 0 0 8px ${Ur};
    animation: badge-pulse 2s infinite ease-in-out;
    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  }

  @keyframes badge-pulse {
    0% {
      transform: scale(1);
      box-shadow: 0 0 4px ${Ur};
      opacity: 1;
    }
    50% {
      transform: scale(1.4);
      box-shadow: 0 0 12px ${Ur};
      opacity: 0.8;
    }
    100% {
      transform: scale(1);
      box-shadow: 0 0 4px ${Ur};
      opacity: 1;
    }
  }
`,nj=f.h1`
  font-family: ${at};
  font-style: italic;
  font-weight: 700;
  /* The second term keeps "Fleet-wide" whole on a phone-width column. */
  font-size: clamp(2rem, min(1.6rem + 5.2vw, (100vw - 40px) / 8.45), 5rem);
  line-height: 1.04;
  letter-spacing: 0.005em;
  color: #fff;
  margin: 0 0 20px;
  max-width: 17ch;
  .go {
    color: ${Om};
  }
`,rj=f.p`
  font-size: clamp(1.05rem, 1rem + 0.35vw, 1.2rem);
  line-height: 1.6;
  color: #dbe5f1;
  max-width: 52ch;
  margin: 0 0 36px;
`,ij=f.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 48px;
  @media (max-width: 480px) {
    flex-direction: column;
    align-items: stretch;
    a {
      justify-content: center;
      min-height: 48px;
    }
  }
`,sj=f(Fe)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 15px 30px;
  border-radius: 8px;
  background: ${ql};
  color: #fff;
  font-family: ${at};
  font-style: italic;
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  transition: background 0.2s ease, transform 0.2s ease;
  &:hover {
    background: ${ql};
    transform: translateY(-1px);
  }
`,oj=f.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 15px 30px;
  border-radius: 8px;
  border: 1.5px solid rgba(255, 255, 255, 0.55);
  background: transparent;
  color: #fff;
  font-family: ${at};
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
`,Wd=f(Il)`
  scroll-margin-block-start: var(--nav-h, 73px);
  padding-block: var(--section-space);
`,qo=f(Tl)`
  max-width: var(--walkthrough-width);
`,aj=()=>{const t=Pm();S.useLayoutEffect(()=>{const o=()=>{var l;const a=window.location.hash.slice(1);if(["sam","sam-steps","console","fleet-walkthrough","fleet-toolkit","sam-options","fleet-recordings","routing-review","activity","fleet-insights","fleet-features","platform","delivery-proof","delivery-tracking"].includes(a)){const c=["fleet-walkthrough","fleet-recordings","fleet-insights"].includes(a)?"console":a==="fleet-toolkit"?"fleet-features":a==="sam-options"?"sam":a==="delivery-proof"?"platform":a;(l=document.getElementById(c))==null||l.scrollIntoView({block:"start",behavior:"instant"})}};return o(),window.addEventListener("hashchange",o),()=>window.removeEventListener("hashchange",o)},[]);const{mode:e,toggleTheme:n}=zs(),r=S.useRef(null),i=S.useRef(null);return s.jsxs(YE,{"data-motion-paused":t,children:[s.jsx(Hs,{}),s.jsx(to,{theme:e,onToggleTheme:n,homeNavRef:i,mainId:"main-content"}),s.jsxs("main",{id:"main-content",tabIndex:-1,children:[s.jsxs(QE,{children:[s.jsx(Nm,{opening:!0}),s.jsxs(ej,{children:[s.jsxs(tj,{initial:t?!1:{opacity:0,y:-12},animate:{opacity:1,y:0},transition:t?{duration:0}:{duration:.8,ease:Bs,delay:.08},children:[s.jsx("span",{className:"dot"}),"Intelligent transport management. Launching 2027."]}),s.jsxs(nj,{children:["Set the outcome. Fleet-wide intelligence handles the rest",s.jsx("span",{className:"go",children:"."})]}),s.jsx(rj,{children:"SenditGo’s AI, SAM, weighs thousands of combinations across every stop, window and driver, then hands back a dispatch-ready plan in seconds—with the routes, allocations and knock-on effects already considered."}),s.jsxs(ij,{children:[s.jsx(sj,{to:"/contact",children:"Get early access"}),s.jsx(oj,{onClick:o=>{var a;o.preventDefault(),(a=r.current)==null||a.scrollIntoView({behavior:t?"auto":"smooth",block:"start"})},href:"#console",children:"See it in action"})]})]})]}),s.jsx(Wd,{id:"sam","aria-labelledby":"sam-title",$alt:!0,children:s.jsxs(qo,{children:[s.jsx(Lm,{id:"sam-title"}),s.jsx($m,{duration:Kl.duration,sceneId:"dispatch-scene",reducedMotion:t,renderScene:o=>s.jsx(Dm,{stage:o,concept:Kl})})]})}),s.jsx(Il,{id:"console","aria-labelledby":"product-features-title",ref:r,children:s.jsx(qo,{children:s.jsx(Mm,{})})}),s.jsx(Fm,{navRef:i}),s.jsx(Wd,{id:"delivery-tracking","aria-label":"Delivery tracking",$alt:!0,children:s.jsx(qo,{children:s.jsx(Um,{})})}),s.jsx(XE,{id:"activity","aria-labelledby":"activity-title",children:s.jsxs(Tl,{children:[s.jsx(Bm,{id:"activity-title",className:"fleet-benefits-intro",...JE}),s.jsx(zm,{published:!0})]})}),s.jsx(Hm,{}),s.jsx(Vm,{})]}),s.jsx(th,{}),s.jsx(no,{})]})},Pr=f.header`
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
`,ii=f.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  flex-wrap: wrap;
`,ae=f.section`
  border-radius: var(--v29-radius-container);
  border: 1px solid var(--v29-line-soft);
  background: var(--v29-card);
  box-shadow: var(--v29-card-shadow);
  overflow: hidden;
`,ye=f.div`
  padding: 22px 24px;

  @media (max-width: 720px) {
    padding: 20px;
  }
`,lj=f.div`
  display: flex;
  align-items: flex-end;
  gap: 14px;
  flex-wrap: wrap;
  padding: 18px;
  border-bottom: 1px solid var(--v29-line-soft);
  background: var(--v29-raised);
`,Ae=f.label`
  display: grid;
  gap: 6px;
  min-width: 180px;
  font-family: ${j};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--v29-muted);
`,Tt=f.span.attrs({"aria-hidden":!0})`
  color: var(--v29-danger);
  margin-left: 2px;
`,We=f.input`
  width: 100%;
  min-height: 42px;
  padding: 10px 12px;
  border-radius: var(--v29-radius-field);
  border: 1px solid var(--v29-line-soft);
  background: var(--v29-page);
  color: var(--v29-text);
  font-family: ${j};
  font-size: 14px;
  letter-spacing: 0;

  &:focus {
    outline: none;
    border-color: var(--v29-primary);
    box-shadow: 0 0 0 3px
      color-mix(in srgb, var(--v29-primary) 18%, transparent);
  }
`,jf=f.select`
  appearance: none;
  min-height: 42px;
  padding: 10px 40px 10px 12px;
  border-radius: var(--v29-radius-button);
  border: 1px solid var(--v29-line-soft);
  background: var(--v29-page) var(--v29-select-caret) no-repeat right 12px
    center / 16px 16px;
  color: var(--v29-text);
  font-family: ${j};
  font-size: 14px;

  &:focus {
    outline: none;
    border-color: var(--v29-primary);
    box-shadow: 0 0 0 3px
      color-mix(in srgb, var(--v29-primary) 18%, transparent);
  }
`,cj=f.textarea`
  width: 100%;
  min-height: 96px;
  padding: 12px;
  border-radius: var(--v29-radius-field);
  border: 1px solid var(--v29-line-soft);
  background: var(--v29-page);
  color: var(--v29-text);
  font-family: ${j};
  font-size: 14px;
  line-height: 1.5;
  resize: vertical;

  &:focus {
    outline: none;
    border-color: var(--v29-primary);
    box-shadow: 0 0 0 3px
      color-mix(in srgb, var(--v29-primary) 18%, transparent);
  }
`,vn=f.button`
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
  font-family: ${at};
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
`,ke=f.button`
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
  font-family: ${j};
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
`,Gr=f(ke)`
  border-color: var(--v29-danger);
  color: var(--v29-danger);

  &:hover:not(:disabled) {
    border-color: var(--v29-danger);
    background: var(--v29-danger-bg);
  }

  &:focus-visible {
    outline-color: var(--v29-danger);
  }
`,dj=f.label`
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 40px;
  padding: 4px 6px;
  border-radius: 7px;
  font-family: ${j};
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
`,Le=f.h3`
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 14px;
  font-family: ${j};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--v29-muted);

  svg {
    width: 16px;
    height: 16px;
  }
`,Qe=f.div`
  padding: 54px 24px;
  text-align: center;
  font-family: ${j};
  color: var(--v29-muted);
  font-size: 15px;
`,uj=f.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;

  @media (max-width: 780px) {
    grid-template-columns: 1fr;
  }
`,qd=f.div`
  display: grid;
  gap: 6px;
  font-family: ${j};

  strong {
    color: var(--v29-text);
    font-size: 15px;
  }

  span {
    color: var(--v29-muted);
    font-size: 14px;
    line-height: 1.5;
  }
`,hj=f.table`
  width: 100%;
  min-width: 680px;
  border-collapse: collapse;
  font-family: ${j};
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
`,ro=f.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 16px;
  margin: 0;

  div {
    display: grid;
    gap: 5px;
  }

  dt {
    font-family: ${j};
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--v29-muted);
  }

  dd {
    margin: 0;
    font-family: ${j};
    font-size: 14px;
    color: var(--v29-text);
  }
`,Ts=f.p`
  margin: 0;
  padding: 14px 16px;
  border-radius: var(--v29-radius-container);
  background: color-mix(in srgb, var(--v29-primary) 9%, transparent);
  color: var(--v29-text);
  font-family: ${j};
  font-size: 14px;
  line-height: 1.55;
`,pj=nh`
  0%, 100% { opacity: 0.55; }
  50% { opacity: 1; }
`,rt=f.div`
  height: 52px;
  margin: 10px 18px;
  border-radius: var(--v29-radius-field);
  background: var(--v29-line-soft);
  animation: ${pj} 1.4s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Xe=f.p`
  margin: 0;
  font-family: ${j};
  font-size: 14px;
  line-height: 1.55;
  color: ${t=>t.$danger?"var(--v29-danger)":"var(--v29-muted)"};
`,_f=[{id:"operations",labelKey:"nav.groups.operations",items:[{id:"orders",labelKey:"nav.orders",path:"/portal/orders",permission:me.LIST},{id:"create-order",labelKey:"nav.createOrder",path:"/portal/orders/new",permission:me.ADD},{id:"import-orders",labelKey:"nav.importOrders",path:"/portal/orders/import",permission:me.IMPORT}]},{id:"finance",labelKey:"nav.groups.finance",items:[{id:"billing",labelKey:"nav.billing",path:"/portal/billing",permission:null}]},{id:"admin",labelKey:"nav.groups.admin",items:[{id:"users-roles",labelKey:"nav.usersRoles",path:"/portal/admin/users",permission:re.USER_LIST}]}],fj=f.nav`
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
`,mj=f.div`
  padding: 0 8px 2px;
  font-family: ${j};
  font-size: 13px;
  font-weight: 700;
  color: var(--v29-text);

  @media (max-width: 980px) {
    display: none;
  }
`,gj=f.div`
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
`,xj=f.span`
  padding: 0 8px;
  font-family: ${j};
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--v29-muted);

  @media (max-width: 640px) {
    display: none;
  }
`,yj=f.div`
  display: grid;
  gap: 2px;

  @media (max-width: 980px) {
    display: flex;
    gap: 4px;
  }

  @media (max-width: 640px) {
    display: contents;
  }
`,vj=f(Wm)`
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding: 9px 10px;
  border-radius: 7px;
  border: 1px solid transparent;
  font-family: ${j};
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
`,bj=()=>{const{t}=Z("portal"),{pathname:e}=Ye(),n=ct(o=>o.permissionList),r=e==="/portal/orders"||e.startsWith("/portal/orders/")&&e!=="/portal/orders/new"&&e!=="/portal/orders/import",i=_f.map(o=>({...o,items:o.items.filter(a=>a.permission===null||n.includes(a.permission))})).filter(o=>o.items.length>0);return i.length===0?null:s.jsxs(fj,{"aria-label":t("nav.ariaLabel"),children:[s.jsx(mj,{children:t("nav.platform")}),i.map(o=>s.jsxs(gj,{children:[s.jsx(xj,{children:t(o.labelKey)}),s.jsx(yj,{children:o.items.map(a=>s.jsx(vj,{to:a.path,end:a.path==="/portal/orders","data-active":a.path==="/portal/orders"&&r?"true":void 0,children:t(a.labelKey)},a.id))})]},o.id))]})},wj=f.main`
  flex: 1;
  width: 100%;
  padding: ${t=>t.$authenticated?"72px 0 0":"120px clamp(20px, 4vw, 48px) 96px"};

  @media (max-width: 720px) {
    padding: ${t=>t.$authenticated?"72px 0 0":"96px 20px 64px"};
  }
`,kj=f.div`
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 28px clamp(20px, 3vw, 44px) 56px;

  @media (max-width: 980px) {
    padding: 18px 20px 48px;
  }
`,Sj=f.div`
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
`,Ej=f.div`
  min-width: 0;
`,On=({children:t,publicChrome:e=!1})=>{const n=El(),{mode:r,toggleTheme:i}=zs(),o=n&&!e;return s.jsxs(s.Fragment,{children:[s.jsx(Hs,{}),s.jsxs(Ya,{children:[s.jsx(to,{theme:r,onToggleTheme:i}),s.jsx(wj,{$authenticated:o,children:o?s.jsx(kj,{children:s.jsxs(Sj,{children:[s.jsx(bj,{}),s.jsx(Ej,{children:t})]})}):t}),s.jsx(no,{})]})]})},Kd={senderName:"",senderMobile:"",senderAddress:"",senderPostcode:"",recipientName:"",recipientMobile:"",recipientAddress:"",recipientPostcode:"",packages:"1",weight:"",reference:"",notes:""},Gd=f.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;

  @media (max-width: 780px) {
    grid-template-columns: 1fr;
  }
`,Ko=f.div`
  grid-column: 1 / -1;
`,jj=f.form`
  display: grid;
  gap: 18px;
`,_j=t=>{const e=Number(t.packages);return!!(t.senderName.trim()&&t.senderAddress.trim()&&t.recipientName.trim()&&t.recipientAddress.trim()&&Number.isFinite(e)&&e>0)},Tj=()=>{const{t}=Z(),[e,n]=S.useState(Kd),[r,i]=S.useState("idle"),o=c=>d=>{n(u=>({...u,[c]:d.target.value})),i("idle")},a=c=>{c.preventDefault(),i(_j(e)?"ready":"error")},l=()=>{n(Kd),i("idle")};return s.jsxs(On,{children:[s.jsx(Pr,{children:s.jsxs("div",{children:[s.jsx(en,{children:t("portal:common.eyebrow")}),s.jsx(Tn,{children:t("portal:createOrder.title")}),s.jsx(tn,{children:t("portal:createOrder.lead")})]})}),s.jsxs(jj,{onSubmit:a,children:[s.jsx(ae,{children:s.jsx(ye,{children:s.jsx(Ts,{children:t("portal:createOrder.backendNotice")})})}),s.jsx(ae,{children:s.jsxs(ye,{children:[s.jsx(Le,{children:t("portal:createOrder.sectionContact")}),s.jsxs(Gd,{children:[s.jsxs(Ae,{children:[t("portal:createOrder.senderName"),s.jsx(Tt,{children:"*"}),s.jsx(We,{"aria-required":"true",value:e.senderName,onChange:o("senderName")})]}),s.jsxs(Ae,{children:[t("portal:createOrder.senderMobile"),s.jsx(We,{inputMode:"tel",value:e.senderMobile,onChange:o("senderMobile")})]}),s.jsx(Ko,{children:s.jsxs(Ae,{children:[t("portal:createOrder.senderAddress"),s.jsx(Tt,{children:"*"}),s.jsx(We,{"aria-required":"true",value:e.senderAddress,onChange:o("senderAddress")})]})}),s.jsxs(Ae,{children:[t("portal:createOrder.senderPostcode"),s.jsx(We,{value:e.senderPostcode,onChange:o("senderPostcode")})]}),s.jsxs(Ae,{children:[t("portal:createOrder.recipientName"),s.jsx(Tt,{children:"*"}),s.jsx(We,{"aria-required":"true",value:e.recipientName,onChange:o("recipientName")})]}),s.jsxs(Ae,{children:[t("portal:createOrder.recipientMobile"),s.jsx(We,{inputMode:"tel",value:e.recipientMobile,onChange:o("recipientMobile")})]}),s.jsx(Ko,{children:s.jsxs(Ae,{children:[t("portal:createOrder.recipientAddress"),s.jsx(Tt,{children:"*"}),s.jsx(We,{"aria-required":"true",value:e.recipientAddress,onChange:o("recipientAddress")})]})}),s.jsxs(Ae,{children:[t("portal:createOrder.recipientPostcode"),s.jsx(We,{value:e.recipientPostcode,onChange:o("recipientPostcode")})]})]})]})}),s.jsx(ae,{children:s.jsxs(ye,{children:[s.jsx(Le,{children:t("portal:createOrder.sectionPackage")}),s.jsxs(Gd,{children:[s.jsxs(Ae,{children:[t("portal:createOrder.packages"),s.jsx(Tt,{children:"*"}),s.jsx(We,{"aria-required":"true",inputMode:"numeric",min:"1",type:"number",value:e.packages,onChange:o("packages")})]}),s.jsxs(Ae,{children:[t("portal:createOrder.weight"),s.jsx(We,{inputMode:"decimal",min:"0",step:"0.1",type:"number",value:e.weight,onChange:o("weight")})]}),s.jsxs(Ae,{children:[t("portal:createOrder.reference"),s.jsx(We,{value:e.reference,onChange:o("reference")})]}),s.jsx(Ko,{children:s.jsxs(Ae,{children:[t("portal:createOrder.notes"),s.jsx(cj,{value:e.notes,onChange:o("notes")})]})})]})]})}),s.jsxs(ii,{children:[s.jsxs(ke,{type:"button",onClick:l,children:[s.jsx(rh,{"aria-hidden":"true"}),t("common:clearForm")]}),s.jsxs(vn,{type:"submit",children:[s.jsx(ng,{"aria-hidden":"true"}),t("portal:createOrder.prepareDraft")]})]}),r==="error"&&s.jsx(Xe,{$danger:!0,role:"alert",children:t("portal:createOrder.required")}),r==="ready"&&s.jsx(ae,{children:s.jsxs(ye,{children:[s.jsx(Le,{children:t("portal:createOrder.draftReady")}),s.jsxs(ro,{children:[s.jsxs("div",{children:[s.jsx("dt",{children:t("portal:createOrder.senderName")}),s.jsx("dd",{children:e.senderName})]}),s.jsxs("div",{children:[s.jsx("dt",{children:t("portal:createOrder.recipientName")}),s.jsx("dd",{children:e.recipientName})]}),s.jsxs("div",{children:[s.jsx("dt",{children:t("portal:createOrder.packages")}),s.jsx("dd",{children:e.packages})]}),s.jsxs("div",{children:[s.jsx("dt",{children:t("portal:createOrder.reference")}),s.jsx("dd",{children:e.reference.trim()||"-"})]})]})]})})]})]})},tt={VERIFY_TOKEN:"/api/company/verifyToken",SALES_ORDER_LIST:"/api/company/salesOrderList",SALES_ORDER:"/api/company/salesOrder/:salesOrderId",IMPORTS:"/api/company/imports",IMPORTS_TEMPLATE:"/api/company/imports/template",IMPORT_JOB:"/api/company/imports/:jobId",IMPORT_JOB_ROWS:"/api/company/imports/:jobId/rows",RBAC_ROLES:"/api/company/rbac/roles",RBAC_ROLE:"/api/company/rbac/roles/:roleId",ASSISTANT:"/api/company/assistant"};function Ni(t,e){return Object.entries(e).reduce((n,[r,i])=>n.replace(`:${r}`,encodeURIComponent(i)),t)}const Ij=t=>{const e=new FormData;return e.append("file",t),se.post(tt.IMPORTS,e)},Rj=t=>se.get(Ni(tt.IMPORT_JOB,{jobId:t})),Cj=(t,e="all")=>se.get(Ni(tt.IMPORT_JOB_ROWS,{jobId:t}),{params:{status:e}}),Aj=()=>se.get(tt.IMPORTS_TEMPLATE),Bn=f.div`
  overflow-x: auto;
`,zn=f.table`
  width: 100%;
  min-width: 720px;
  border-collapse: collapse;
  font-family: ${j};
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
`,Zd=f.div`
  display: grid;
  gap: 18px;
`,Oj=f.div`
  display: grid;
  gap: 14px;
`,Pj=f.div`
  position: relative;
  display: grid;
  gap: 8px;
`,Nj=f.label`
  font-family: ${j};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--v29-muted);
  cursor: pointer;
`,Lj=f.input`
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
`,$j=f.div`
  display: grid;
  gap: 10px;
  justify-items: start;
`,Dj=f.div`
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
  font-family: ${j};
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
`,Mj=f.p`
  margin: 0;
  font-family: ${j};
  font-size: 14px;
  line-height: 1.55;
  color: var(--v29-danger);
`,Fj=f.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
`,Uj=f.div`
  display: grid;
  gap: 4px;
  font-family: ${j};

  strong {
    font-size: 15px;
    color: var(--v29-text);
  }

  span {
    font-size: 13px;
    color: var(--v29-muted);
  }
`,Bj=f.div`
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  margin-bottom: 14px;
  border-radius: 11px;
  background: var(--v29-raised);
  border: 1px solid var(--v29-line-soft);
`,Go=f.button`
  appearance: none;
  cursor: pointer;
  border: none;
  border-radius: 7px;
  padding: 7px 12px;
  font-family: ${j};
  font-size: 13px;
  font-weight: 600;
  color: ${t=>t.$active?"var(--v29-primary)":"var(--v29-muted)"};
  background: ${t=>t.$active?"var(--v29-card)":"transparent"};
  box-shadow: ${t=>t.$active?"var(--v29-card-shadow)":"none"};

  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
  }
`,zj=f.span`
  display: inline-block;
  padding: 3px 8px;
  border: none;
  border-radius: var(--v29-radius-tag);
  font-family: ${j};
  font-size: 12px;
  font-weight: 600;
  color: ${t=>t.$invalid?"var(--v29-danger)":"var(--v29-primary)"};
  background: ${t=>t.$invalid?"var(--v29-danger-bg)":"color-mix(in srgb, var(--v29-primary) 10%, transparent)"};
`,Hj=f.div`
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
`,Vj=f.button`
  border: none;
  background: transparent;
  min-height: 36px;
  padding: 0 8px;
  border-radius: var(--v29-radius-button);
  color: var(--v29-muted);
  font-family: ${j};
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
`,Wj=t=>typeof t=="object"&&t!==null&&"code"in t&&"message"in t,Yd="import-orders-csv-file",Jd="import-orders-choose-file",Xd="import-orders-csv-label",qj=()=>{const{t}=Z(),e=S.useRef(null),n=S.useRef(!1),[r,i]=S.useState(""),[o,a]=S.useState({kind:"idle"}),[l,c]=S.useState(""),d=y=>{if(Wj(y)){const k=y.data&&typeof y.data=="object"?y.data.missing:void 0;if(y.message==="missing columns")return t("portal:importOrders.missingColumns",{columns:(k??[]).join(", ")});if(y.message==="no rows")return t("portal:importOrders.noRows");if(y.code===130)return t("portal:importOrders.fileFormat")}return t("portal:importOrders.uploadFailed")},u=async(y,k)=>{const[_,E]=await Promise.all([Rj(y),Cj(y,k)]);a({kind:"ready",summary:_.data,rows:E.data.rows,filter:k})},h=async y=>{var _;const k=(_=y.target.files)==null?void 0:_[0];if(!k){y.target.value="";return}if(n.current){y.target.value="";return}n.current=!0,c(""),i(k.name),a({kind:"uploading"});try{const E=await Ij(k);await u(E.data.jobId,"all")}catch(E){a({kind:"error",message:d(E)})}finally{n.current=!1,y.target.value=""}},p=async y=>{if(!(o.kind!=="ready"||o.filter===y))try{await u(o.summary.jobId,y)}catch{a({kind:"error",message:t("portal:importOrders.jobMissing")})}},m=async()=>{try{const y=await Aj(),k=new Blob([y.data.csv],{type:"text/csv;charset=utf-8"}),_=URL.createObjectURL(k),E=document.createElement("a");E.href=_,E.download=y.data.filename,E.click(),URL.revokeObjectURL(_),c("")}catch{const y=t("portal:importOrders.templateFailed");if(o.kind==="ready"){c(y);return}a({kind:"error",message:y})}},x=()=>{i(""),c(""),a({kind:"idle"})};return s.jsxs(On,{children:[s.jsx(Pr,{children:s.jsxs("div",{children:[s.jsx(en,{children:t("portal:common.eyebrow")}),s.jsx(Tn,{children:t("portal:importOrders.title")}),s.jsx(tn,{children:t("portal:importOrders.lead")})]})}),s.jsxs(Zd,{children:[s.jsx(ae,{children:s.jsx(ye,{children:s.jsx(Ts,{children:t("portal:importOrders.backendNotice")})})}),s.jsx(ae,{children:s.jsx(ye,{children:s.jsxs(Oj,{children:[s.jsx(Le,{children:t("portal:importOrders.columnsTitle")}),s.jsx(Ts,{children:t("portal:importOrders.columnsBody")}),s.jsxs(Pj,{children:[s.jsx(Nj,{id:Xd,htmlFor:Yd,children:t("portal:importOrders.uploadLabel")}),s.jsx(Lj,{id:Yd,ref:e,accept:".csv,text/csv",type:"file",tabIndex:-1,"aria-labelledby":`${Xd} ${Jd}`,onChange:h}),s.jsxs($j,{children:[s.jsx(vn,{id:Jd,type:"button",onClick:()=>{var y;return(y=e.current)==null?void 0:y.click()},children:t("portal:importOrders.chooseFile")}),r?s.jsxs(Dj,{"aria-live":"polite",children:[s.jsx(ag,{"aria-hidden":"true"}),s.jsx("span",{title:r,children:r})]}):null,s.jsx(ke,{type:"button",onClick:m,children:t("portal:importOrders.downloadTemplate")})]})]}),(o.kind==="error"||l)&&s.jsx(Mj,{role:"alert",children:o.kind==="error"?o.message:l})]})})}),s.jsx(ae,{children:s.jsxs(ye,{children:[s.jsx(Le,{children:t("portal:importOrders.previewTitle")}),o.kind==="uploading"&&s.jsxs("div",{"aria-busy":"true","aria-label":t("common:loading"),children:[s.jsx(rt,{}),s.jsx(rt,{})]}),(o.kind==="idle"||o.kind==="error")&&s.jsx(Qe,{children:t("portal:importOrders.previewEmpty")}),o.kind==="ready"&&s.jsxs(Zd,{children:[s.jsxs(Fj,{children:[s.jsxs(Uj,{children:[s.jsx("strong",{children:t("portal:importOrders.sessionTitle",{id:o.summary.jobId})}),s.jsxs("span",{children:[t("portal:importOrders.sessionFile",{name:o.summary.fileName})," · ",t("portal:importOrders.sessionCounts",{valid:o.summary.validRows,invalid:o.summary.invalidRows,total:o.summary.totalRows})]})]}),s.jsx(Vj,{type:"button",onClick:x,children:t("portal:importOrders.clearSession")})]}),s.jsxs(Bj,{"aria-label":t("portal:importOrders.previewTitle"),children:[s.jsx(Go,{type:"button","aria-pressed":o.filter==="all",$active:o.filter==="all",onClick:()=>{p("all")},children:t("portal:importOrders.filterAll")}),o.summary.validRows>0&&s.jsx(Go,{type:"button","aria-pressed":o.filter==="valid",$active:o.filter==="valid",onClick:()=>{p("valid")},children:t("portal:importOrders.filterValid")}),o.summary.invalidRows>0&&s.jsx(Go,{type:"button","aria-pressed":o.filter==="invalid",$active:o.filter==="invalid",onClick:()=>{p("invalid")},children:t("portal:importOrders.filterInvalid")})]}),s.jsx(Bn,{children:s.jsxs(zn,{children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col",children:t("portal:orders.colStatus")}),s.jsx("th",{scope:"col",children:t("portal:importOrders.colInvoice")}),s.jsx("th",{scope:"col",children:t("portal:importOrders.colRoute")}),s.jsx("th",{scope:"col",children:t("portal:importOrders.colPickup")}),s.jsx("th",{scope:"col",children:t("portal:importOrders.colDelivery")}),s.jsx("th",{scope:"col",children:t("portal:importOrders.colQty")}),s.jsx("th",{scope:"col",children:t("portal:importOrders.colWeight")}),s.jsx("th",{scope:"col",children:t("portal:importOrders.colReason")})]})}),s.jsx("tbody",{children:o.rows.map(y=>s.jsxs("tr",{children:[s.jsx("td",{children:s.jsx(zj,{$invalid:y.status==="invalid",children:y.status==="invalid"?t("portal:importOrders.rowInvalid"):t("portal:importOrders.rowValid")})}),s.jsx("td",{children:y.invoiceNumber||"—"}),s.jsx("td",{children:s.jsxs(Hj,{title:`${y.senderAddress} → ${y.recipientAddress}`,"aria-label":`${y.senderName} ${t("portal:orders.routeTo")} ${y.recipientName}`,children:[s.jsxs("span",{"aria-hidden":"true",children:[y.senderName," · ",y.senderAddress]}),s.jsxs("span",{"aria-hidden":"true",children:["→ ",y.recipientName," · ",y.recipientAddress]})]})}),s.jsx("td",{children:y.pickupDate||"—"}),s.jsx("td",{children:y.deliveryDate||"—"}),s.jsx("td",{children:y.qty||"—"}),s.jsx("td",{children:y.weight||"—"}),s.jsx("td",{children:y.rejectReasons.length?y.rejectReasons.join(", "):"—"})]},y.rowId))})]})})]})]})})]})]})};var te;(function(t){t.assertEqual=i=>i;function e(i){}t.assertIs=e;function n(i){throw new Error}t.assertNever=n,t.arrayToEnum=i=>{const o={};for(const a of i)o[a]=a;return o},t.getValidEnumValues=i=>{const o=t.objectKeys(i).filter(l=>typeof i[i[l]]!="number"),a={};for(const l of o)a[l]=i[l];return t.objectValues(a)},t.objectValues=i=>t.objectKeys(i).map(function(o){return i[o]}),t.objectKeys=typeof Object.keys=="function"?i=>Object.keys(i):i=>{const o=[];for(const a in i)Object.prototype.hasOwnProperty.call(i,a)&&o.push(a);return o},t.find=(i,o)=>{for(const a of i)if(o(a))return a},t.isInteger=typeof Number.isInteger=="function"?i=>Number.isInteger(i):i=>typeof i=="number"&&isFinite(i)&&Math.floor(i)===i;function r(i,o=" | "){return i.map(a=>typeof a=="string"?`'${a}'`:a).join(o)}t.joinValues=r,t.jsonStringifyReplacer=(i,o)=>typeof o=="bigint"?o.toString():o})(te||(te={}));var Fa;(function(t){t.mergeShapes=(e,n)=>({...e,...n})})(Fa||(Fa={}));const N=te.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),xn=t=>{switch(typeof t){case"undefined":return N.undefined;case"string":return N.string;case"number":return isNaN(t)?N.nan:N.number;case"boolean":return N.boolean;case"function":return N.function;case"bigint":return N.bigint;case"symbol":return N.symbol;case"object":return Array.isArray(t)?N.array:t===null?N.null:t.then&&typeof t.then=="function"&&t.catch&&typeof t.catch=="function"?N.promise:typeof Map<"u"&&t instanceof Map?N.map:typeof Set<"u"&&t instanceof Set?N.set:typeof Date<"u"&&t instanceof Date?N.date:N.object;default:return N.unknown}},R=te.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]),Kj=t=>JSON.stringify(t,null,2).replace(/"([^"]+)":/g,"$1:");class st extends Error{constructor(e){super(),this.issues=[],this.addIssue=r=>{this.issues=[...this.issues,r]},this.addIssues=(r=[])=>{this.issues=[...this.issues,...r]};const n=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,n):this.__proto__=n,this.name="ZodError",this.issues=e}get errors(){return this.issues}format(e){const n=e||function(o){return o.message},r={_errors:[]},i=o=>{for(const a of o.issues)if(a.code==="invalid_union")a.unionErrors.map(i);else if(a.code==="invalid_return_type")i(a.returnTypeError);else if(a.code==="invalid_arguments")i(a.argumentsError);else if(a.path.length===0)r._errors.push(n(a));else{let l=r,c=0;for(;c<a.path.length;){const d=a.path[c];c===a.path.length-1?(l[d]=l[d]||{_errors:[]},l[d]._errors.push(n(a))):l[d]=l[d]||{_errors:[]},l=l[d],c++}}};return i(this),r}static assert(e){if(!(e instanceof st))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,te.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=n=>n.message){const n={},r=[];for(const i of this.issues)i.path.length>0?(n[i.path[0]]=n[i.path[0]]||[],n[i.path[0]].push(e(i))):r.push(e(i));return{formErrors:r,fieldErrors:n}}get formErrors(){return this.flatten()}}st.create=t=>new st(t);const _r=(t,e)=>{let n;switch(t.code){case R.invalid_type:t.received===N.undefined?n="Required":n=`Expected ${t.expected}, received ${t.received}`;break;case R.invalid_literal:n=`Invalid literal value, expected ${JSON.stringify(t.expected,te.jsonStringifyReplacer)}`;break;case R.unrecognized_keys:n=`Unrecognized key(s) in object: ${te.joinValues(t.keys,", ")}`;break;case R.invalid_union:n="Invalid input";break;case R.invalid_union_discriminator:n=`Invalid discriminator value. Expected ${te.joinValues(t.options)}`;break;case R.invalid_enum_value:n=`Invalid enum value. Expected ${te.joinValues(t.options)}, received '${t.received}'`;break;case R.invalid_arguments:n="Invalid function arguments";break;case R.invalid_return_type:n="Invalid function return type";break;case R.invalid_date:n="Invalid date";break;case R.invalid_string:typeof t.validation=="object"?"includes"in t.validation?(n=`Invalid input: must include "${t.validation.includes}"`,typeof t.validation.position=="number"&&(n=`${n} at one or more positions greater than or equal to ${t.validation.position}`)):"startsWith"in t.validation?n=`Invalid input: must start with "${t.validation.startsWith}"`:"endsWith"in t.validation?n=`Invalid input: must end with "${t.validation.endsWith}"`:te.assertNever(t.validation):t.validation!=="regex"?n=`Invalid ${t.validation}`:n="Invalid";break;case R.too_small:t.type==="array"?n=`Array must contain ${t.exact?"exactly":t.inclusive?"at least":"more than"} ${t.minimum} element(s)`:t.type==="string"?n=`String must contain ${t.exact?"exactly":t.inclusive?"at least":"over"} ${t.minimum} character(s)`:t.type==="number"?n=`Number must be ${t.exact?"exactly equal to ":t.inclusive?"greater than or equal to ":"greater than "}${t.minimum}`:t.type==="date"?n=`Date must be ${t.exact?"exactly equal to ":t.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(t.minimum))}`:n="Invalid input";break;case R.too_big:t.type==="array"?n=`Array must contain ${t.exact?"exactly":t.inclusive?"at most":"less than"} ${t.maximum} element(s)`:t.type==="string"?n=`String must contain ${t.exact?"exactly":t.inclusive?"at most":"under"} ${t.maximum} character(s)`:t.type==="number"?n=`Number must be ${t.exact?"exactly":t.inclusive?"less than or equal to":"less than"} ${t.maximum}`:t.type==="bigint"?n=`BigInt must be ${t.exact?"exactly":t.inclusive?"less than or equal to":"less than"} ${t.maximum}`:t.type==="date"?n=`Date must be ${t.exact?"exactly":t.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(t.maximum))}`:n="Invalid input";break;case R.custom:n="Invalid input";break;case R.invalid_intersection_types:n="Intersection results could not be merged";break;case R.not_multiple_of:n=`Number must be a multiple of ${t.multipleOf}`;break;case R.not_finite:n="Number must be finite";break;default:n=e.defaultError,te.assertNever(t)}return{message:n}};let Tf=_r;function Gj(t){Tf=t}function Is(){return Tf}const Rs=t=>{const{data:e,path:n,errorMaps:r,issueData:i}=t,o=[...n,...i.path||[]],a={...i,path:o};if(i.message!==void 0)return{...i,path:o,message:i.message};let l="";const c=r.filter(d=>!!d).slice().reverse();for(const d of c)l=d(a,{data:e,defaultError:l}).message;return{...i,path:o,message:l}},Zj=[];function P(t,e){const n=Is(),r=Rs({issueData:e,data:t.data,path:t.path,errorMaps:[t.common.contextualErrorMap,t.schemaErrorMap,n,n===_r?void 0:_r].filter(i=>!!i)});t.common.issues.push(r)}class qe{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,n){const r=[];for(const i of n){if(i.status==="aborted")return V;i.status==="dirty"&&e.dirty(),r.push(i.value)}return{status:e.value,value:r}}static async mergeObjectAsync(e,n){const r=[];for(const i of n){const o=await i.key,a=await i.value;r.push({key:o,value:a})}return qe.mergeObjectSync(e,r)}static mergeObjectSync(e,n){const r={};for(const i of n){const{key:o,value:a}=i;if(o.status==="aborted"||a.status==="aborted")return V;o.status==="dirty"&&e.dirty(),a.status==="dirty"&&e.dirty(),o.value!=="__proto__"&&(typeof a.value<"u"||i.alwaysSet)&&(r[o.value]=a.value)}return{status:e.value,value:r}}}const V=Object.freeze({status:"aborted"}),fr=t=>({status:"dirty",value:t}),Ze=t=>({status:"valid",value:t}),Ua=t=>t.status==="aborted",Ba=t=>t.status==="dirty",ci=t=>t.status==="valid",di=t=>typeof Promise<"u"&&t instanceof Promise;function Cs(t,e,n,r){if(typeof e=="function"?t!==e||!0:!e.has(t))throw new TypeError("Cannot read private member from an object whose class did not declare it");return e.get(t)}function If(t,e,n,r,i){if(typeof e=="function"?t!==e||!0:!e.has(t))throw new TypeError("Cannot write private member to an object whose class did not declare it");return e.set(t,n),n}var U;(function(t){t.errToObj=e=>typeof e=="string"?{message:e}:e||{},t.toString=e=>typeof e=="string"?e:e==null?void 0:e.message})(U||(U={}));var Yr,Jr;class Ct{constructor(e,n,r,i){this._cachedPath=[],this.parent=e,this.data=n,this._path=r,this._key=i}get path(){return this._cachedPath.length||(this._key instanceof Array?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}}const Qd=(t,e)=>{if(ci(e))return{success:!0,data:e.value};if(!t.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;const n=new st(t.common.issues);return this._error=n,this._error}}};function G(t){if(!t)return{};const{errorMap:e,invalid_type_error:n,required_error:r,description:i}=t;if(e&&(n||r))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:i}:{errorMap:(a,l)=>{var c,d;const{message:u}=t;return a.code==="invalid_enum_value"?{message:u??l.defaultError}:typeof l.data>"u"?{message:(c=u??r)!==null&&c!==void 0?c:l.defaultError}:a.code!=="invalid_type"?{message:l.defaultError}:{message:(d=u??n)!==null&&d!==void 0?d:l.defaultError}},description:i}}class X{constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this)}get description(){return this._def.description}_getType(e){return xn(e.data)}_getOrReturnCtx(e,n){return n||{common:e.parent.common,data:e.data,parsedType:xn(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new qe,ctx:{common:e.parent.common,data:e.data,parsedType:xn(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){const n=this._parse(e);if(di(n))throw new Error("Synchronous parse encountered promise.");return n}_parseAsync(e){const n=this._parse(e);return Promise.resolve(n)}parse(e,n){const r=this.safeParse(e,n);if(r.success)return r.data;throw r.error}safeParse(e,n){var r;const i={common:{issues:[],async:(r=n==null?void 0:n.async)!==null&&r!==void 0?r:!1,contextualErrorMap:n==null?void 0:n.errorMap},path:(n==null?void 0:n.path)||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:xn(e)},o=this._parseSync({data:e,path:i.path,parent:i});return Qd(i,o)}async parseAsync(e,n){const r=await this.safeParseAsync(e,n);if(r.success)return r.data;throw r.error}async safeParseAsync(e,n){const r={common:{issues:[],contextualErrorMap:n==null?void 0:n.errorMap,async:!0},path:(n==null?void 0:n.path)||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:xn(e)},i=this._parse({data:e,path:r.path,parent:r}),o=await(di(i)?i:Promise.resolve(i));return Qd(r,o)}refine(e,n){const r=i=>typeof n=="string"||typeof n>"u"?{message:n}:typeof n=="function"?n(i):n;return this._refinement((i,o)=>{const a=e(i),l=()=>o.addIssue({code:R.custom,...r(i)});return typeof Promise<"u"&&a instanceof Promise?a.then(c=>c?!0:(l(),!1)):a?!0:(l(),!1)})}refinement(e,n){return this._refinement((r,i)=>e(r)?!0:(i.addIssue(typeof n=="function"?n(r,i):n),!1))}_refinement(e){return new wt({schema:this,typeName:H.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}optional(){return Rt.create(this,this._def)}nullable(){return _n.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return yt.create(this,this._def)}promise(){return Ir.create(this,this._def)}or(e){return fi.create([this,e],this._def)}and(e){return mi.create(this,e,this._def)}transform(e){return new wt({...G(this._def),schema:this,typeName:H.ZodEffects,effect:{type:"transform",transform:e}})}default(e){const n=typeof e=="function"?e:()=>e;return new bi({...G(this._def),innerType:this,defaultValue:n,typeName:H.ZodDefault})}brand(){return new Rl({typeName:H.ZodBranded,type:this,...G(this._def)})}catch(e){const n=typeof e=="function"?e:()=>e;return new wi({...G(this._def),innerType:this,catchValue:n,typeName:H.ZodCatch})}describe(e){const n=this.constructor;return new n({...this._def,description:e})}pipe(e){return Li.create(this,e)}readonly(){return ki.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}}const Yj=/^c[^\s-]{8,}$/i,Jj=/^[0-9a-z]+$/,Xj=/^[0-9A-HJKMNP-TV-Z]{26}$/,Qj=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,e_=/^[a-z0-9_-]{21}$/i,t_=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,n_=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,r_="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";let Zo;const i_=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,s_=/^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,o_=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,Rf="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",a_=new RegExp(`^${Rf}$`);function Cf(t){let e="([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";return t.precision?e=`${e}\\.\\d{${t.precision}}`:t.precision==null&&(e=`${e}(\\.\\d+)?`),e}function l_(t){return new RegExp(`^${Cf(t)}$`)}function Af(t){let e=`${Rf}T${Cf(t)}`;const n=[];return n.push(t.local?"Z?":"Z"),t.offset&&n.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${n.join("|")})`,new RegExp(`^${e}$`)}function c_(t,e){return!!((e==="v4"||!e)&&i_.test(t)||(e==="v6"||!e)&&s_.test(t))}class xt extends X{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==N.string){const o=this._getOrReturnCtx(e);return P(o,{code:R.invalid_type,expected:N.string,received:o.parsedType}),V}const r=new qe;let i;for(const o of this._def.checks)if(o.kind==="min")e.data.length<o.value&&(i=this._getOrReturnCtx(e,i),P(i,{code:R.too_small,minimum:o.value,type:"string",inclusive:!0,exact:!1,message:o.message}),r.dirty());else if(o.kind==="max")e.data.length>o.value&&(i=this._getOrReturnCtx(e,i),P(i,{code:R.too_big,maximum:o.value,type:"string",inclusive:!0,exact:!1,message:o.message}),r.dirty());else if(o.kind==="length"){const a=e.data.length>o.value,l=e.data.length<o.value;(a||l)&&(i=this._getOrReturnCtx(e,i),a?P(i,{code:R.too_big,maximum:o.value,type:"string",inclusive:!0,exact:!0,message:o.message}):l&&P(i,{code:R.too_small,minimum:o.value,type:"string",inclusive:!0,exact:!0,message:o.message}),r.dirty())}else if(o.kind==="email")n_.test(e.data)||(i=this._getOrReturnCtx(e,i),P(i,{validation:"email",code:R.invalid_string,message:o.message}),r.dirty());else if(o.kind==="emoji")Zo||(Zo=new RegExp(r_,"u")),Zo.test(e.data)||(i=this._getOrReturnCtx(e,i),P(i,{validation:"emoji",code:R.invalid_string,message:o.message}),r.dirty());else if(o.kind==="uuid")Qj.test(e.data)||(i=this._getOrReturnCtx(e,i),P(i,{validation:"uuid",code:R.invalid_string,message:o.message}),r.dirty());else if(o.kind==="nanoid")e_.test(e.data)||(i=this._getOrReturnCtx(e,i),P(i,{validation:"nanoid",code:R.invalid_string,message:o.message}),r.dirty());else if(o.kind==="cuid")Yj.test(e.data)||(i=this._getOrReturnCtx(e,i),P(i,{validation:"cuid",code:R.invalid_string,message:o.message}),r.dirty());else if(o.kind==="cuid2")Jj.test(e.data)||(i=this._getOrReturnCtx(e,i),P(i,{validation:"cuid2",code:R.invalid_string,message:o.message}),r.dirty());else if(o.kind==="ulid")Xj.test(e.data)||(i=this._getOrReturnCtx(e,i),P(i,{validation:"ulid",code:R.invalid_string,message:o.message}),r.dirty());else if(o.kind==="url")try{new URL(e.data)}catch{i=this._getOrReturnCtx(e,i),P(i,{validation:"url",code:R.invalid_string,message:o.message}),r.dirty()}else o.kind==="regex"?(o.regex.lastIndex=0,o.regex.test(e.data)||(i=this._getOrReturnCtx(e,i),P(i,{validation:"regex",code:R.invalid_string,message:o.message}),r.dirty())):o.kind==="trim"?e.data=e.data.trim():o.kind==="includes"?e.data.includes(o.value,o.position)||(i=this._getOrReturnCtx(e,i),P(i,{code:R.invalid_string,validation:{includes:o.value,position:o.position},message:o.message}),r.dirty()):o.kind==="toLowerCase"?e.data=e.data.toLowerCase():o.kind==="toUpperCase"?e.data=e.data.toUpperCase():o.kind==="startsWith"?e.data.startsWith(o.value)||(i=this._getOrReturnCtx(e,i),P(i,{code:R.invalid_string,validation:{startsWith:o.value},message:o.message}),r.dirty()):o.kind==="endsWith"?e.data.endsWith(o.value)||(i=this._getOrReturnCtx(e,i),P(i,{code:R.invalid_string,validation:{endsWith:o.value},message:o.message}),r.dirty()):o.kind==="datetime"?Af(o).test(e.data)||(i=this._getOrReturnCtx(e,i),P(i,{code:R.invalid_string,validation:"datetime",message:o.message}),r.dirty()):o.kind==="date"?a_.test(e.data)||(i=this._getOrReturnCtx(e,i),P(i,{code:R.invalid_string,validation:"date",message:o.message}),r.dirty()):o.kind==="time"?l_(o).test(e.data)||(i=this._getOrReturnCtx(e,i),P(i,{code:R.invalid_string,validation:"time",message:o.message}),r.dirty()):o.kind==="duration"?t_.test(e.data)||(i=this._getOrReturnCtx(e,i),P(i,{validation:"duration",code:R.invalid_string,message:o.message}),r.dirty()):o.kind==="ip"?c_(e.data,o.version)||(i=this._getOrReturnCtx(e,i),P(i,{validation:"ip",code:R.invalid_string,message:o.message}),r.dirty()):o.kind==="base64"?o_.test(e.data)||(i=this._getOrReturnCtx(e,i),P(i,{validation:"base64",code:R.invalid_string,message:o.message}),r.dirty()):te.assertNever(o);return{status:r.value,value:e.data}}_regex(e,n,r){return this.refinement(i=>e.test(i),{validation:n,code:R.invalid_string,...U.errToObj(r)})}_addCheck(e){return new xt({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...U.errToObj(e)})}url(e){return this._addCheck({kind:"url",...U.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...U.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...U.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...U.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...U.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...U.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...U.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...U.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...U.errToObj(e)})}datetime(e){var n,r;return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof(e==null?void 0:e.precision)>"u"?null:e==null?void 0:e.precision,offset:(n=e==null?void 0:e.offset)!==null&&n!==void 0?n:!1,local:(r=e==null?void 0:e.local)!==null&&r!==void 0?r:!1,...U.errToObj(e==null?void 0:e.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof(e==null?void 0:e.precision)>"u"?null:e==null?void 0:e.precision,...U.errToObj(e==null?void 0:e.message)})}duration(e){return this._addCheck({kind:"duration",...U.errToObj(e)})}regex(e,n){return this._addCheck({kind:"regex",regex:e,...U.errToObj(n)})}includes(e,n){return this._addCheck({kind:"includes",value:e,position:n==null?void 0:n.position,...U.errToObj(n==null?void 0:n.message)})}startsWith(e,n){return this._addCheck({kind:"startsWith",value:e,...U.errToObj(n)})}endsWith(e,n){return this._addCheck({kind:"endsWith",value:e,...U.errToObj(n)})}min(e,n){return this._addCheck({kind:"min",value:e,...U.errToObj(n)})}max(e,n){return this._addCheck({kind:"max",value:e,...U.errToObj(n)})}length(e,n){return this._addCheck({kind:"length",value:e,...U.errToObj(n)})}nonempty(e){return this.min(1,U.errToObj(e))}trim(){return new xt({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new xt({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new xt({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get minLength(){let e=null;for(const n of this._def.checks)n.kind==="min"&&(e===null||n.value>e)&&(e=n.value);return e}get maxLength(){let e=null;for(const n of this._def.checks)n.kind==="max"&&(e===null||n.value<e)&&(e=n.value);return e}}xt.create=t=>{var e;return new xt({checks:[],typeName:H.ZodString,coerce:(e=t==null?void 0:t.coerce)!==null&&e!==void 0?e:!1,...G(t)})};function d_(t,e){const n=(t.toString().split(".")[1]||"").length,r=(e.toString().split(".")[1]||"").length,i=n>r?n:r,o=parseInt(t.toFixed(i).replace(".","")),a=parseInt(e.toFixed(i).replace(".",""));return o%a/Math.pow(10,i)}class Sn extends X{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==N.number){const o=this._getOrReturnCtx(e);return P(o,{code:R.invalid_type,expected:N.number,received:o.parsedType}),V}let r;const i=new qe;for(const o of this._def.checks)o.kind==="int"?te.isInteger(e.data)||(r=this._getOrReturnCtx(e,r),P(r,{code:R.invalid_type,expected:"integer",received:"float",message:o.message}),i.dirty()):o.kind==="min"?(o.inclusive?e.data<o.value:e.data<=o.value)&&(r=this._getOrReturnCtx(e,r),P(r,{code:R.too_small,minimum:o.value,type:"number",inclusive:o.inclusive,exact:!1,message:o.message}),i.dirty()):o.kind==="max"?(o.inclusive?e.data>o.value:e.data>=o.value)&&(r=this._getOrReturnCtx(e,r),P(r,{code:R.too_big,maximum:o.value,type:"number",inclusive:o.inclusive,exact:!1,message:o.message}),i.dirty()):o.kind==="multipleOf"?d_(e.data,o.value)!==0&&(r=this._getOrReturnCtx(e,r),P(r,{code:R.not_multiple_of,multipleOf:o.value,message:o.message}),i.dirty()):o.kind==="finite"?Number.isFinite(e.data)||(r=this._getOrReturnCtx(e,r),P(r,{code:R.not_finite,message:o.message}),i.dirty()):te.assertNever(o);return{status:i.value,value:e.data}}gte(e,n){return this.setLimit("min",e,!0,U.toString(n))}gt(e,n){return this.setLimit("min",e,!1,U.toString(n))}lte(e,n){return this.setLimit("max",e,!0,U.toString(n))}lt(e,n){return this.setLimit("max",e,!1,U.toString(n))}setLimit(e,n,r,i){return new Sn({...this._def,checks:[...this._def.checks,{kind:e,value:n,inclusive:r,message:U.toString(i)}]})}_addCheck(e){return new Sn({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:U.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:U.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:U.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:U.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:U.toString(e)})}multipleOf(e,n){return this._addCheck({kind:"multipleOf",value:e,message:U.toString(n)})}finite(e){return this._addCheck({kind:"finite",message:U.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:U.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:U.toString(e)})}get minValue(){let e=null;for(const n of this._def.checks)n.kind==="min"&&(e===null||n.value>e)&&(e=n.value);return e}get maxValue(){let e=null;for(const n of this._def.checks)n.kind==="max"&&(e===null||n.value<e)&&(e=n.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&te.isInteger(e.value))}get isFinite(){let e=null,n=null;for(const r of this._def.checks){if(r.kind==="finite"||r.kind==="int"||r.kind==="multipleOf")return!0;r.kind==="min"?(n===null||r.value>n)&&(n=r.value):r.kind==="max"&&(e===null||r.value<e)&&(e=r.value)}return Number.isFinite(n)&&Number.isFinite(e)}}Sn.create=t=>new Sn({checks:[],typeName:H.ZodNumber,coerce:(t==null?void 0:t.coerce)||!1,...G(t)});class En extends X{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce&&(e.data=BigInt(e.data)),this._getType(e)!==N.bigint){const o=this._getOrReturnCtx(e);return P(o,{code:R.invalid_type,expected:N.bigint,received:o.parsedType}),V}let r;const i=new qe;for(const o of this._def.checks)o.kind==="min"?(o.inclusive?e.data<o.value:e.data<=o.value)&&(r=this._getOrReturnCtx(e,r),P(r,{code:R.too_small,type:"bigint",minimum:o.value,inclusive:o.inclusive,message:o.message}),i.dirty()):o.kind==="max"?(o.inclusive?e.data>o.value:e.data>=o.value)&&(r=this._getOrReturnCtx(e,r),P(r,{code:R.too_big,type:"bigint",maximum:o.value,inclusive:o.inclusive,message:o.message}),i.dirty()):o.kind==="multipleOf"?e.data%o.value!==BigInt(0)&&(r=this._getOrReturnCtx(e,r),P(r,{code:R.not_multiple_of,multipleOf:o.value,message:o.message}),i.dirty()):te.assertNever(o);return{status:i.value,value:e.data}}gte(e,n){return this.setLimit("min",e,!0,U.toString(n))}gt(e,n){return this.setLimit("min",e,!1,U.toString(n))}lte(e,n){return this.setLimit("max",e,!0,U.toString(n))}lt(e,n){return this.setLimit("max",e,!1,U.toString(n))}setLimit(e,n,r,i){return new En({...this._def,checks:[...this._def.checks,{kind:e,value:n,inclusive:r,message:U.toString(i)}]})}_addCheck(e){return new En({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:U.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:U.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:U.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:U.toString(e)})}multipleOf(e,n){return this._addCheck({kind:"multipleOf",value:e,message:U.toString(n)})}get minValue(){let e=null;for(const n of this._def.checks)n.kind==="min"&&(e===null||n.value>e)&&(e=n.value);return e}get maxValue(){let e=null;for(const n of this._def.checks)n.kind==="max"&&(e===null||n.value<e)&&(e=n.value);return e}}En.create=t=>{var e;return new En({checks:[],typeName:H.ZodBigInt,coerce:(e=t==null?void 0:t.coerce)!==null&&e!==void 0?e:!1,...G(t)})};class ui extends X{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==N.boolean){const r=this._getOrReturnCtx(e);return P(r,{code:R.invalid_type,expected:N.boolean,received:r.parsedType}),V}return Ze(e.data)}}ui.create=t=>new ui({typeName:H.ZodBoolean,coerce:(t==null?void 0:t.coerce)||!1,...G(t)});class Qn extends X{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==N.date){const o=this._getOrReturnCtx(e);return P(o,{code:R.invalid_type,expected:N.date,received:o.parsedType}),V}if(isNaN(e.data.getTime())){const o=this._getOrReturnCtx(e);return P(o,{code:R.invalid_date}),V}const r=new qe;let i;for(const o of this._def.checks)o.kind==="min"?e.data.getTime()<o.value&&(i=this._getOrReturnCtx(e,i),P(i,{code:R.too_small,message:o.message,inclusive:!0,exact:!1,minimum:o.value,type:"date"}),r.dirty()):o.kind==="max"?e.data.getTime()>o.value&&(i=this._getOrReturnCtx(e,i),P(i,{code:R.too_big,message:o.message,inclusive:!0,exact:!1,maximum:o.value,type:"date"}),r.dirty()):te.assertNever(o);return{status:r.value,value:new Date(e.data.getTime())}}_addCheck(e){return new Qn({...this._def,checks:[...this._def.checks,e]})}min(e,n){return this._addCheck({kind:"min",value:e.getTime(),message:U.toString(n)})}max(e,n){return this._addCheck({kind:"max",value:e.getTime(),message:U.toString(n)})}get minDate(){let e=null;for(const n of this._def.checks)n.kind==="min"&&(e===null||n.value>e)&&(e=n.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(const n of this._def.checks)n.kind==="max"&&(e===null||n.value<e)&&(e=n.value);return e!=null?new Date(e):null}}Qn.create=t=>new Qn({checks:[],coerce:(t==null?void 0:t.coerce)||!1,typeName:H.ZodDate,...G(t)});class As extends X{_parse(e){if(this._getType(e)!==N.symbol){const r=this._getOrReturnCtx(e);return P(r,{code:R.invalid_type,expected:N.symbol,received:r.parsedType}),V}return Ze(e.data)}}As.create=t=>new As({typeName:H.ZodSymbol,...G(t)});class hi extends X{_parse(e){if(this._getType(e)!==N.undefined){const r=this._getOrReturnCtx(e);return P(r,{code:R.invalid_type,expected:N.undefined,received:r.parsedType}),V}return Ze(e.data)}}hi.create=t=>new hi({typeName:H.ZodUndefined,...G(t)});class pi extends X{_parse(e){if(this._getType(e)!==N.null){const r=this._getOrReturnCtx(e);return P(r,{code:R.invalid_type,expected:N.null,received:r.parsedType}),V}return Ze(e.data)}}pi.create=t=>new pi({typeName:H.ZodNull,...G(t)});class Tr extends X{constructor(){super(...arguments),this._any=!0}_parse(e){return Ze(e.data)}}Tr.create=t=>new Tr({typeName:H.ZodAny,...G(t)});class Kn extends X{constructor(){super(...arguments),this._unknown=!0}_parse(e){return Ze(e.data)}}Kn.create=t=>new Kn({typeName:H.ZodUnknown,...G(t)});class Qt extends X{_parse(e){const n=this._getOrReturnCtx(e);return P(n,{code:R.invalid_type,expected:N.never,received:n.parsedType}),V}}Qt.create=t=>new Qt({typeName:H.ZodNever,...G(t)});class Os extends X{_parse(e){if(this._getType(e)!==N.undefined){const r=this._getOrReturnCtx(e);return P(r,{code:R.invalid_type,expected:N.void,received:r.parsedType}),V}return Ze(e.data)}}Os.create=t=>new Os({typeName:H.ZodVoid,...G(t)});class yt extends X{_parse(e){const{ctx:n,status:r}=this._processInputParams(e),i=this._def;if(n.parsedType!==N.array)return P(n,{code:R.invalid_type,expected:N.array,received:n.parsedType}),V;if(i.exactLength!==null){const a=n.data.length>i.exactLength.value,l=n.data.length<i.exactLength.value;(a||l)&&(P(n,{code:a?R.too_big:R.too_small,minimum:l?i.exactLength.value:void 0,maximum:a?i.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:i.exactLength.message}),r.dirty())}if(i.minLength!==null&&n.data.length<i.minLength.value&&(P(n,{code:R.too_small,minimum:i.minLength.value,type:"array",inclusive:!0,exact:!1,message:i.minLength.message}),r.dirty()),i.maxLength!==null&&n.data.length>i.maxLength.value&&(P(n,{code:R.too_big,maximum:i.maxLength.value,type:"array",inclusive:!0,exact:!1,message:i.maxLength.message}),r.dirty()),n.common.async)return Promise.all([...n.data].map((a,l)=>i.type._parseAsync(new Ct(n,a,n.path,l)))).then(a=>qe.mergeArray(r,a));const o=[...n.data].map((a,l)=>i.type._parseSync(new Ct(n,a,n.path,l)));return qe.mergeArray(r,o)}get element(){return this._def.type}min(e,n){return new yt({...this._def,minLength:{value:e,message:U.toString(n)}})}max(e,n){return new yt({...this._def,maxLength:{value:e,message:U.toString(n)}})}length(e,n){return new yt({...this._def,exactLength:{value:e,message:U.toString(n)}})}nonempty(e){return this.min(1,e)}}yt.create=(t,e)=>new yt({type:t,minLength:null,maxLength:null,exactLength:null,typeName:H.ZodArray,...G(e)});function ur(t){if(t instanceof Se){const e={};for(const n in t.shape){const r=t.shape[n];e[n]=Rt.create(ur(r))}return new Se({...t._def,shape:()=>e})}else return t instanceof yt?new yt({...t._def,type:ur(t.element)}):t instanceof Rt?Rt.create(ur(t.unwrap())):t instanceof _n?_n.create(ur(t.unwrap())):t instanceof At?At.create(t.items.map(e=>ur(e))):t}class Se extends X{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;const e=this._def.shape(),n=te.objectKeys(e);return this._cached={shape:e,keys:n}}_parse(e){if(this._getType(e)!==N.object){const d=this._getOrReturnCtx(e);return P(d,{code:R.invalid_type,expected:N.object,received:d.parsedType}),V}const{status:r,ctx:i}=this._processInputParams(e),{shape:o,keys:a}=this._getCached(),l=[];if(!(this._def.catchall instanceof Qt&&this._def.unknownKeys==="strip"))for(const d in i.data)a.includes(d)||l.push(d);const c=[];for(const d of a){const u=o[d],h=i.data[d];c.push({key:{status:"valid",value:d},value:u._parse(new Ct(i,h,i.path,d)),alwaysSet:d in i.data})}if(this._def.catchall instanceof Qt){const d=this._def.unknownKeys;if(d==="passthrough")for(const u of l)c.push({key:{status:"valid",value:u},value:{status:"valid",value:i.data[u]}});else if(d==="strict")l.length>0&&(P(i,{code:R.unrecognized_keys,keys:l}),r.dirty());else if(d!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{const d=this._def.catchall;for(const u of l){const h=i.data[u];c.push({key:{status:"valid",value:u},value:d._parse(new Ct(i,h,i.path,u)),alwaysSet:u in i.data})}}return i.common.async?Promise.resolve().then(async()=>{const d=[];for(const u of c){const h=await u.key,p=await u.value;d.push({key:h,value:p,alwaysSet:u.alwaysSet})}return d}).then(d=>qe.mergeObjectSync(r,d)):qe.mergeObjectSync(r,c)}get shape(){return this._def.shape()}strict(e){return U.errToObj,new Se({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(n,r)=>{var i,o,a,l;const c=(a=(o=(i=this._def).errorMap)===null||o===void 0?void 0:o.call(i,n,r).message)!==null&&a!==void 0?a:r.defaultError;return n.code==="unrecognized_keys"?{message:(l=U.errToObj(e).message)!==null&&l!==void 0?l:c}:{message:c}}}:{}})}strip(){return new Se({...this._def,unknownKeys:"strip"})}passthrough(){return new Se({...this._def,unknownKeys:"passthrough"})}extend(e){return new Se({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new Se({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:H.ZodObject})}setKey(e,n){return this.augment({[e]:n})}catchall(e){return new Se({...this._def,catchall:e})}pick(e){const n={};return te.objectKeys(e).forEach(r=>{e[r]&&this.shape[r]&&(n[r]=this.shape[r])}),new Se({...this._def,shape:()=>n})}omit(e){const n={};return te.objectKeys(this.shape).forEach(r=>{e[r]||(n[r]=this.shape[r])}),new Se({...this._def,shape:()=>n})}deepPartial(){return ur(this)}partial(e){const n={};return te.objectKeys(this.shape).forEach(r=>{const i=this.shape[r];e&&!e[r]?n[r]=i:n[r]=i.optional()}),new Se({...this._def,shape:()=>n})}required(e){const n={};return te.objectKeys(this.shape).forEach(r=>{if(e&&!e[r])n[r]=this.shape[r];else{let o=this.shape[r];for(;o instanceof Rt;)o=o._def.innerType;n[r]=o}}),new Se({...this._def,shape:()=>n})}keyof(){return Of(te.objectKeys(this.shape))}}Se.create=(t,e)=>new Se({shape:()=>t,unknownKeys:"strip",catchall:Qt.create(),typeName:H.ZodObject,...G(e)});Se.strictCreate=(t,e)=>new Se({shape:()=>t,unknownKeys:"strict",catchall:Qt.create(),typeName:H.ZodObject,...G(e)});Se.lazycreate=(t,e)=>new Se({shape:t,unknownKeys:"strip",catchall:Qt.create(),typeName:H.ZodObject,...G(e)});class fi extends X{_parse(e){const{ctx:n}=this._processInputParams(e),r=this._def.options;function i(o){for(const l of o)if(l.result.status==="valid")return l.result;for(const l of o)if(l.result.status==="dirty")return n.common.issues.push(...l.ctx.common.issues),l.result;const a=o.map(l=>new st(l.ctx.common.issues));return P(n,{code:R.invalid_union,unionErrors:a}),V}if(n.common.async)return Promise.all(r.map(async o=>{const a={...n,common:{...n.common,issues:[]},parent:null};return{result:await o._parseAsync({data:n.data,path:n.path,parent:a}),ctx:a}})).then(i);{let o;const a=[];for(const c of r){const d={...n,common:{...n.common,issues:[]},parent:null},u=c._parseSync({data:n.data,path:n.path,parent:d});if(u.status==="valid")return u;u.status==="dirty"&&!o&&(o={result:u,ctx:d}),d.common.issues.length&&a.push(d.common.issues)}if(o)return n.common.issues.push(...o.ctx.common.issues),o.result;const l=a.map(c=>new st(c));return P(n,{code:R.invalid_union,unionErrors:l}),V}}get options(){return this._def.options}}fi.create=(t,e)=>new fi({options:t,typeName:H.ZodUnion,...G(e)});const zt=t=>t instanceof xi?zt(t.schema):t instanceof wt?zt(t.innerType()):t instanceof yi?[t.value]:t instanceof jn?t.options:t instanceof vi?te.objectValues(t.enum):t instanceof bi?zt(t._def.innerType):t instanceof hi?[void 0]:t instanceof pi?[null]:t instanceof Rt?[void 0,...zt(t.unwrap())]:t instanceof _n?[null,...zt(t.unwrap())]:t instanceof Rl||t instanceof ki?zt(t.unwrap()):t instanceof wi?zt(t._def.innerType):[];class io extends X{_parse(e){const{ctx:n}=this._processInputParams(e);if(n.parsedType!==N.object)return P(n,{code:R.invalid_type,expected:N.object,received:n.parsedType}),V;const r=this.discriminator,i=n.data[r],o=this.optionsMap.get(i);return o?n.common.async?o._parseAsync({data:n.data,path:n.path,parent:n}):o._parseSync({data:n.data,path:n.path,parent:n}):(P(n,{code:R.invalid_union_discriminator,options:Array.from(this.optionsMap.keys()),path:[r]}),V)}get discriminator(){return this._def.discriminator}get options(){return this._def.options}get optionsMap(){return this._def.optionsMap}static create(e,n,r){const i=new Map;for(const o of n){const a=zt(o.shape[e]);if(!a.length)throw new Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);for(const l of a){if(i.has(l))throw new Error(`Discriminator property ${String(e)} has duplicate value ${String(l)}`);i.set(l,o)}}return new io({typeName:H.ZodDiscriminatedUnion,discriminator:e,options:n,optionsMap:i,...G(r)})}}function za(t,e){const n=xn(t),r=xn(e);if(t===e)return{valid:!0,data:t};if(n===N.object&&r===N.object){const i=te.objectKeys(e),o=te.objectKeys(t).filter(l=>i.indexOf(l)!==-1),a={...t,...e};for(const l of o){const c=za(t[l],e[l]);if(!c.valid)return{valid:!1};a[l]=c.data}return{valid:!0,data:a}}else if(n===N.array&&r===N.array){if(t.length!==e.length)return{valid:!1};const i=[];for(let o=0;o<t.length;o++){const a=t[o],l=e[o],c=za(a,l);if(!c.valid)return{valid:!1};i.push(c.data)}return{valid:!0,data:i}}else return n===N.date&&r===N.date&&+t==+e?{valid:!0,data:t}:{valid:!1}}class mi extends X{_parse(e){const{status:n,ctx:r}=this._processInputParams(e),i=(o,a)=>{if(Ua(o)||Ua(a))return V;const l=za(o.value,a.value);return l.valid?((Ba(o)||Ba(a))&&n.dirty(),{status:n.value,value:l.data}):(P(r,{code:R.invalid_intersection_types}),V)};return r.common.async?Promise.all([this._def.left._parseAsync({data:r.data,path:r.path,parent:r}),this._def.right._parseAsync({data:r.data,path:r.path,parent:r})]).then(([o,a])=>i(o,a)):i(this._def.left._parseSync({data:r.data,path:r.path,parent:r}),this._def.right._parseSync({data:r.data,path:r.path,parent:r}))}}mi.create=(t,e,n)=>new mi({left:t,right:e,typeName:H.ZodIntersection,...G(n)});class At extends X{_parse(e){const{status:n,ctx:r}=this._processInputParams(e);if(r.parsedType!==N.array)return P(r,{code:R.invalid_type,expected:N.array,received:r.parsedType}),V;if(r.data.length<this._def.items.length)return P(r,{code:R.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),V;!this._def.rest&&r.data.length>this._def.items.length&&(P(r,{code:R.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),n.dirty());const o=[...r.data].map((a,l)=>{const c=this._def.items[l]||this._def.rest;return c?c._parse(new Ct(r,a,r.path,l)):null}).filter(a=>!!a);return r.common.async?Promise.all(o).then(a=>qe.mergeArray(n,a)):qe.mergeArray(n,o)}get items(){return this._def.items}rest(e){return new At({...this._def,rest:e})}}At.create=(t,e)=>{if(!Array.isArray(t))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new At({items:t,typeName:H.ZodTuple,rest:null,...G(e)})};class gi extends X{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:n,ctx:r}=this._processInputParams(e);if(r.parsedType!==N.object)return P(r,{code:R.invalid_type,expected:N.object,received:r.parsedType}),V;const i=[],o=this._def.keyType,a=this._def.valueType;for(const l in r.data)i.push({key:o._parse(new Ct(r,l,r.path,l)),value:a._parse(new Ct(r,r.data[l],r.path,l)),alwaysSet:l in r.data});return r.common.async?qe.mergeObjectAsync(n,i):qe.mergeObjectSync(n,i)}get element(){return this._def.valueType}static create(e,n,r){return n instanceof X?new gi({keyType:e,valueType:n,typeName:H.ZodRecord,...G(r)}):new gi({keyType:xt.create(),valueType:e,typeName:H.ZodRecord,...G(n)})}}class Ps extends X{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:n,ctx:r}=this._processInputParams(e);if(r.parsedType!==N.map)return P(r,{code:R.invalid_type,expected:N.map,received:r.parsedType}),V;const i=this._def.keyType,o=this._def.valueType,a=[...r.data.entries()].map(([l,c],d)=>({key:i._parse(new Ct(r,l,r.path,[d,"key"])),value:o._parse(new Ct(r,c,r.path,[d,"value"]))}));if(r.common.async){const l=new Map;return Promise.resolve().then(async()=>{for(const c of a){const d=await c.key,u=await c.value;if(d.status==="aborted"||u.status==="aborted")return V;(d.status==="dirty"||u.status==="dirty")&&n.dirty(),l.set(d.value,u.value)}return{status:n.value,value:l}})}else{const l=new Map;for(const c of a){const d=c.key,u=c.value;if(d.status==="aborted"||u.status==="aborted")return V;(d.status==="dirty"||u.status==="dirty")&&n.dirty(),l.set(d.value,u.value)}return{status:n.value,value:l}}}}Ps.create=(t,e,n)=>new Ps({valueType:e,keyType:t,typeName:H.ZodMap,...G(n)});class er extends X{_parse(e){const{status:n,ctx:r}=this._processInputParams(e);if(r.parsedType!==N.set)return P(r,{code:R.invalid_type,expected:N.set,received:r.parsedType}),V;const i=this._def;i.minSize!==null&&r.data.size<i.minSize.value&&(P(r,{code:R.too_small,minimum:i.minSize.value,type:"set",inclusive:!0,exact:!1,message:i.minSize.message}),n.dirty()),i.maxSize!==null&&r.data.size>i.maxSize.value&&(P(r,{code:R.too_big,maximum:i.maxSize.value,type:"set",inclusive:!0,exact:!1,message:i.maxSize.message}),n.dirty());const o=this._def.valueType;function a(c){const d=new Set;for(const u of c){if(u.status==="aborted")return V;u.status==="dirty"&&n.dirty(),d.add(u.value)}return{status:n.value,value:d}}const l=[...r.data.values()].map((c,d)=>o._parse(new Ct(r,c,r.path,d)));return r.common.async?Promise.all(l).then(c=>a(c)):a(l)}min(e,n){return new er({...this._def,minSize:{value:e,message:U.toString(n)}})}max(e,n){return new er({...this._def,maxSize:{value:e,message:U.toString(n)}})}size(e,n){return this.min(e,n).max(e,n)}nonempty(e){return this.min(1,e)}}er.create=(t,e)=>new er({valueType:t,minSize:null,maxSize:null,typeName:H.ZodSet,...G(e)});class wr extends X{constructor(){super(...arguments),this.validate=this.implement}_parse(e){const{ctx:n}=this._processInputParams(e);if(n.parsedType!==N.function)return P(n,{code:R.invalid_type,expected:N.function,received:n.parsedType}),V;function r(l,c){return Rs({data:l,path:n.path,errorMaps:[n.common.contextualErrorMap,n.schemaErrorMap,Is(),_r].filter(d=>!!d),issueData:{code:R.invalid_arguments,argumentsError:c}})}function i(l,c){return Rs({data:l,path:n.path,errorMaps:[n.common.contextualErrorMap,n.schemaErrorMap,Is(),_r].filter(d=>!!d),issueData:{code:R.invalid_return_type,returnTypeError:c}})}const o={errorMap:n.common.contextualErrorMap},a=n.data;if(this._def.returns instanceof Ir){const l=this;return Ze(async function(...c){const d=new st([]),u=await l._def.args.parseAsync(c,o).catch(m=>{throw d.addIssue(r(c,m)),d}),h=await Reflect.apply(a,this,u);return await l._def.returns._def.type.parseAsync(h,o).catch(m=>{throw d.addIssue(i(h,m)),d})})}else{const l=this;return Ze(function(...c){const d=l._def.args.safeParse(c,o);if(!d.success)throw new st([r(c,d.error)]);const u=Reflect.apply(a,this,d.data),h=l._def.returns.safeParse(u,o);if(!h.success)throw new st([i(u,h.error)]);return h.data})}}parameters(){return this._def.args}returnType(){return this._def.returns}args(...e){return new wr({...this._def,args:At.create(e).rest(Kn.create())})}returns(e){return new wr({...this._def,returns:e})}implement(e){return this.parse(e)}strictImplement(e){return this.parse(e)}static create(e,n,r){return new wr({args:e||At.create([]).rest(Kn.create()),returns:n||Kn.create(),typeName:H.ZodFunction,...G(r)})}}class xi extends X{get schema(){return this._def.getter()}_parse(e){const{ctx:n}=this._processInputParams(e);return this._def.getter()._parse({data:n.data,path:n.path,parent:n})}}xi.create=(t,e)=>new xi({getter:t,typeName:H.ZodLazy,...G(e)});class yi extends X{_parse(e){if(e.data!==this._def.value){const n=this._getOrReturnCtx(e);return P(n,{received:n.data,code:R.invalid_literal,expected:this._def.value}),V}return{status:"valid",value:e.data}}get value(){return this._def.value}}yi.create=(t,e)=>new yi({value:t,typeName:H.ZodLiteral,...G(e)});function Of(t,e){return new jn({values:t,typeName:H.ZodEnum,...G(e)})}class jn extends X{constructor(){super(...arguments),Yr.set(this,void 0)}_parse(e){if(typeof e.data!="string"){const n=this._getOrReturnCtx(e),r=this._def.values;return P(n,{expected:te.joinValues(r),received:n.parsedType,code:R.invalid_type}),V}if(Cs(this,Yr)||If(this,Yr,new Set(this._def.values)),!Cs(this,Yr).has(e.data)){const n=this._getOrReturnCtx(e),r=this._def.values;return P(n,{received:n.data,code:R.invalid_enum_value,options:r}),V}return Ze(e.data)}get options(){return this._def.values}get enum(){const e={};for(const n of this._def.values)e[n]=n;return e}get Values(){const e={};for(const n of this._def.values)e[n]=n;return e}get Enum(){const e={};for(const n of this._def.values)e[n]=n;return e}extract(e,n=this._def){return jn.create(e,{...this._def,...n})}exclude(e,n=this._def){return jn.create(this.options.filter(r=>!e.includes(r)),{...this._def,...n})}}Yr=new WeakMap;jn.create=Of;class vi extends X{constructor(){super(...arguments),Jr.set(this,void 0)}_parse(e){const n=te.getValidEnumValues(this._def.values),r=this._getOrReturnCtx(e);if(r.parsedType!==N.string&&r.parsedType!==N.number){const i=te.objectValues(n);return P(r,{expected:te.joinValues(i),received:r.parsedType,code:R.invalid_type}),V}if(Cs(this,Jr)||If(this,Jr,new Set(te.getValidEnumValues(this._def.values))),!Cs(this,Jr).has(e.data)){const i=te.objectValues(n);return P(r,{received:r.data,code:R.invalid_enum_value,options:i}),V}return Ze(e.data)}get enum(){return this._def.values}}Jr=new WeakMap;vi.create=(t,e)=>new vi({values:t,typeName:H.ZodNativeEnum,...G(e)});class Ir extends X{unwrap(){return this._def.type}_parse(e){const{ctx:n}=this._processInputParams(e);if(n.parsedType!==N.promise&&n.common.async===!1)return P(n,{code:R.invalid_type,expected:N.promise,received:n.parsedType}),V;const r=n.parsedType===N.promise?n.data:Promise.resolve(n.data);return Ze(r.then(i=>this._def.type.parseAsync(i,{path:n.path,errorMap:n.common.contextualErrorMap})))}}Ir.create=(t,e)=>new Ir({type:t,typeName:H.ZodPromise,...G(e)});class wt extends X{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===H.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){const{status:n,ctx:r}=this._processInputParams(e),i=this._def.effect||null,o={addIssue:a=>{P(r,a),a.fatal?n.abort():n.dirty()},get path(){return r.path}};if(o.addIssue=o.addIssue.bind(o),i.type==="preprocess"){const a=i.transform(r.data,o);if(r.common.async)return Promise.resolve(a).then(async l=>{if(n.value==="aborted")return V;const c=await this._def.schema._parseAsync({data:l,path:r.path,parent:r});return c.status==="aborted"?V:c.status==="dirty"||n.value==="dirty"?fr(c.value):c});{if(n.value==="aborted")return V;const l=this._def.schema._parseSync({data:a,path:r.path,parent:r});return l.status==="aborted"?V:l.status==="dirty"||n.value==="dirty"?fr(l.value):l}}if(i.type==="refinement"){const a=l=>{const c=i.refinement(l,o);if(r.common.async)return Promise.resolve(c);if(c instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return l};if(r.common.async===!1){const l=this._def.schema._parseSync({data:r.data,path:r.path,parent:r});return l.status==="aborted"?V:(l.status==="dirty"&&n.dirty(),a(l.value),{status:n.value,value:l.value})}else return this._def.schema._parseAsync({data:r.data,path:r.path,parent:r}).then(l=>l.status==="aborted"?V:(l.status==="dirty"&&n.dirty(),a(l.value).then(()=>({status:n.value,value:l.value}))))}if(i.type==="transform")if(r.common.async===!1){const a=this._def.schema._parseSync({data:r.data,path:r.path,parent:r});if(!ci(a))return a;const l=i.transform(a.value,o);if(l instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:n.value,value:l}}else return this._def.schema._parseAsync({data:r.data,path:r.path,parent:r}).then(a=>ci(a)?Promise.resolve(i.transform(a.value,o)).then(l=>({status:n.value,value:l})):a);te.assertNever(i)}}wt.create=(t,e,n)=>new wt({schema:t,typeName:H.ZodEffects,effect:e,...G(n)});wt.createWithPreprocess=(t,e,n)=>new wt({schema:e,effect:{type:"preprocess",transform:t},typeName:H.ZodEffects,...G(n)});class Rt extends X{_parse(e){return this._getType(e)===N.undefined?Ze(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}Rt.create=(t,e)=>new Rt({innerType:t,typeName:H.ZodOptional,...G(e)});class _n extends X{_parse(e){return this._getType(e)===N.null?Ze(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}_n.create=(t,e)=>new _n({innerType:t,typeName:H.ZodNullable,...G(e)});class bi extends X{_parse(e){const{ctx:n}=this._processInputParams(e);let r=n.data;return n.parsedType===N.undefined&&(r=this._def.defaultValue()),this._def.innerType._parse({data:r,path:n.path,parent:n})}removeDefault(){return this._def.innerType}}bi.create=(t,e)=>new bi({innerType:t,typeName:H.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...G(e)});class wi extends X{_parse(e){const{ctx:n}=this._processInputParams(e),r={...n,common:{...n.common,issues:[]}},i=this._def.innerType._parse({data:r.data,path:r.path,parent:{...r}});return di(i)?i.then(o=>({status:"valid",value:o.status==="valid"?o.value:this._def.catchValue({get error(){return new st(r.common.issues)},input:r.data})})):{status:"valid",value:i.status==="valid"?i.value:this._def.catchValue({get error(){return new st(r.common.issues)},input:r.data})}}removeCatch(){return this._def.innerType}}wi.create=(t,e)=>new wi({innerType:t,typeName:H.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...G(e)});class Ns extends X{_parse(e){if(this._getType(e)!==N.nan){const r=this._getOrReturnCtx(e);return P(r,{code:R.invalid_type,expected:N.nan,received:r.parsedType}),V}return{status:"valid",value:e.data}}}Ns.create=t=>new Ns({typeName:H.ZodNaN,...G(t)});const u_=Symbol("zod_brand");class Rl extends X{_parse(e){const{ctx:n}=this._processInputParams(e),r=n.data;return this._def.type._parse({data:r,path:n.path,parent:n})}unwrap(){return this._def.type}}class Li extends X{_parse(e){const{status:n,ctx:r}=this._processInputParams(e);if(r.common.async)return(async()=>{const o=await this._def.in._parseAsync({data:r.data,path:r.path,parent:r});return o.status==="aborted"?V:o.status==="dirty"?(n.dirty(),fr(o.value)):this._def.out._parseAsync({data:o.value,path:r.path,parent:r})})();{const i=this._def.in._parseSync({data:r.data,path:r.path,parent:r});return i.status==="aborted"?V:i.status==="dirty"?(n.dirty(),{status:"dirty",value:i.value}):this._def.out._parseSync({data:i.value,path:r.path,parent:r})}}static create(e,n){return new Li({in:e,out:n,typeName:H.ZodPipeline})}}class ki extends X{_parse(e){const n=this._def.innerType._parse(e),r=i=>(ci(i)&&(i.value=Object.freeze(i.value)),i);return di(n)?n.then(i=>r(i)):r(n)}unwrap(){return this._def.innerType}}ki.create=(t,e)=>new ki({innerType:t,typeName:H.ZodReadonly,...G(e)});function Pf(t,e={},n){return t?Tr.create().superRefine((r,i)=>{var o,a;if(!t(r)){const l=typeof e=="function"?e(r):typeof e=="string"?{message:e}:e,c=(a=(o=l.fatal)!==null&&o!==void 0?o:n)!==null&&a!==void 0?a:!0,d=typeof l=="string"?{message:l}:l;i.addIssue({code:"custom",...d,fatal:c})}}):Tr.create()}const h_={object:Se.lazycreate};var H;(function(t){t.ZodString="ZodString",t.ZodNumber="ZodNumber",t.ZodNaN="ZodNaN",t.ZodBigInt="ZodBigInt",t.ZodBoolean="ZodBoolean",t.ZodDate="ZodDate",t.ZodSymbol="ZodSymbol",t.ZodUndefined="ZodUndefined",t.ZodNull="ZodNull",t.ZodAny="ZodAny",t.ZodUnknown="ZodUnknown",t.ZodNever="ZodNever",t.ZodVoid="ZodVoid",t.ZodArray="ZodArray",t.ZodObject="ZodObject",t.ZodUnion="ZodUnion",t.ZodDiscriminatedUnion="ZodDiscriminatedUnion",t.ZodIntersection="ZodIntersection",t.ZodTuple="ZodTuple",t.ZodRecord="ZodRecord",t.ZodMap="ZodMap",t.ZodSet="ZodSet",t.ZodFunction="ZodFunction",t.ZodLazy="ZodLazy",t.ZodLiteral="ZodLiteral",t.ZodEnum="ZodEnum",t.ZodEffects="ZodEffects",t.ZodNativeEnum="ZodNativeEnum",t.ZodOptional="ZodOptional",t.ZodNullable="ZodNullable",t.ZodDefault="ZodDefault",t.ZodCatch="ZodCatch",t.ZodPromise="ZodPromise",t.ZodBranded="ZodBranded",t.ZodPipeline="ZodPipeline",t.ZodReadonly="ZodReadonly"})(H||(H={}));const p_=(t,e={message:`Input not instance of ${t.name}`})=>Pf(n=>n instanceof t,e),Nf=xt.create,Lf=Sn.create,f_=Ns.create,m_=En.create,$f=ui.create,g_=Qn.create,x_=As.create,y_=hi.create,v_=pi.create,b_=Tr.create,w_=Kn.create,k_=Qt.create,S_=Os.create,E_=yt.create,j_=Se.create,__=Se.strictCreate,T_=fi.create,I_=io.create,R_=mi.create,C_=At.create,A_=gi.create,O_=Ps.create,P_=er.create,N_=wr.create,L_=xi.create,$_=yi.create,D_=jn.create,M_=vi.create,F_=Ir.create,eu=wt.create,U_=Rt.create,B_=_n.create,z_=wt.createWithPreprocess,H_=Li.create,V_=()=>Nf().optional(),W_=()=>Lf().optional(),q_=()=>$f().optional(),K_={string:(t=>xt.create({...t,coerce:!0})),number:(t=>Sn.create({...t,coerce:!0})),boolean:(t=>ui.create({...t,coerce:!0})),bigint:(t=>En.create({...t,coerce:!0})),date:(t=>Qn.create({...t,coerce:!0}))},G_=V;var w=Object.freeze({__proto__:null,defaultErrorMap:_r,setErrorMap:Gj,getErrorMap:Is,makeIssue:Rs,EMPTY_PATH:Zj,addIssueToContext:P,ParseStatus:qe,INVALID:V,DIRTY:fr,OK:Ze,isAborted:Ua,isDirty:Ba,isValid:ci,isAsync:di,get util(){return te},get objectUtil(){return Fa},ZodParsedType:N,getParsedType:xn,ZodType:X,datetimeRegex:Af,ZodString:xt,ZodNumber:Sn,ZodBigInt:En,ZodBoolean:ui,ZodDate:Qn,ZodSymbol:As,ZodUndefined:hi,ZodNull:pi,ZodAny:Tr,ZodUnknown:Kn,ZodNever:Qt,ZodVoid:Os,ZodArray:yt,ZodObject:Se,ZodUnion:fi,ZodDiscriminatedUnion:io,ZodIntersection:mi,ZodTuple:At,ZodRecord:gi,ZodMap:Ps,ZodSet:er,ZodFunction:wr,ZodLazy:xi,ZodLiteral:yi,ZodEnum:jn,ZodNativeEnum:vi,ZodPromise:Ir,ZodEffects:wt,ZodTransformer:wt,ZodOptional:Rt,ZodNullable:_n,ZodDefault:bi,ZodCatch:wi,ZodNaN:Ns,BRAND:u_,ZodBranded:Rl,ZodPipeline:Li,ZodReadonly:ki,custom:Pf,Schema:X,ZodSchema:X,late:h_,get ZodFirstPartyTypeKind(){return H},coerce:K_,any:b_,array:E_,bigint:m_,boolean:$f,date:g_,discriminatedUnion:I_,effect:eu,enum:D_,function:N_,instanceof:p_,intersection:R_,lazy:L_,literal:$_,map:O_,nan:f_,nativeEnum:M_,never:k_,null:v_,nullable:B_,number:Lf,object:j_,oboolean:q_,onumber:W_,optional:U_,ostring:V_,pipeline:H_,preprocess:z_,promise:F_,record:A_,set:P_,strictObject:__,string:Nf,symbol:x_,transformer:eu,tuple:C_,undefined:y_,union:T_,unknown:w_,void:S_,NEVER:G_,ZodIssueCode:R,quotelessJson:Kj,ZodError:st});function Z_(t,e){let n={...t};for(let r of e)delete n[r];return n}var Y_=/:([a-zA-Z_][a-zA-Z0-9_]*)/g;function J_(t){let e=t.url,n=t.params;return n&&(e=e.replace(Y_,(r,i)=>i in n?`${n[i]}`:r)),e}function tu(t,e,n){return t.find(r=>r.method===e&&r.path===n)}function X_(t){let e=new FormData;for(let n in t)e.append(n,t[n]);return{data:e}}var Ls=class extends Error{constructor(t,e,n,r){super(t),this.config=e,this.data=n,this.cause=r}},Q_={name:"form-data",request:async(t,e)=>{if(typeof e.data!="object"||Array.isArray(e.data))throw new Ls("Zodios: multipart/form-data body must be an object",e);let n=X_(e.data);return{...e,data:n.data,headers:{...e.headers,...n.headers}}}};function eT(){return Q_}var tT={name:"form-url",request:async(t,e)=>{if(typeof e.data!="object"||Array.isArray(e.data))throw new Ls("Zodios: application/x-www-form-urlencoded body must be an object",e);return{...e,data:new URLSearchParams(e.data).toString(),headers:{...e.headers,"Content-Type":"application/x-www-form-urlencoded"}}}};function nT(){return tT}function nu(t,e){return{request:async(n,r)=>({...r,headers:{...r.headers,[t]:e}})}}function ru(t){return[!0,"response","all"].includes(t)}function iu(t){return[!0,"request","all"].includes(t)}function rT({validate:t,transform:e,sendDefaults:n}){return{name:"zod-validation",request:iu(t)?async(r,i)=>{let o=tu(r,i.method,i.url);if(!o)throw new Error(`No endpoint found for ${i.method} ${i.url}`);let{parameters:a}=o;if(!a)return i;let l={...i,queries:{...i.queries},headers:{...i.headers},params:{...i.params}},c={Query:h=>{var p;return(p=l.queries)==null?void 0:p[h]},Body:h=>l.data,Header:h=>{var p;return(p=l.headers)==null?void 0:p[h]},Path:h=>{var p;return(p=l.params)==null?void 0:p[h]}},d={Query:(h,p)=>l.queries[h]=p,Body:(h,p)=>l.data=p,Header:(h,p)=>l.headers[h]=p,Path:(h,p)=>l.params[h]=p},u=iu(e);for(let h of a){let{name:p,schema:m,type:x}=h,y=c[x](p);if(n||y!==void 0){let k=await m.safeParseAsync(y);if(!k.success)throw new Ls(`Zodios: Invalid ${x} parameter '${p}'`,i,y,k.error);u&&d[x](p,k.data)}}return l}:void 0,response:ru(t)?async(r,i,o)=>{var a,l,c,d;let u=tu(r,i.method,i.url);if(!u)throw new Error(`No endpoint found for ${i.method} ${i.url}`);if((l=(a=o.headers)==null?void 0:a["content-type"])!=null&&l.includes("application/json")||(d=(c=o.headers)==null?void 0:c["content-type"])!=null&&d.includes("application/vnd.api+json")){let h=await u.response.safeParseAsync(o.data);if(!h.success)throw new Ls(`Zodios: Invalid response from endpoint '${u.method} ${u.path}'
status: ${o.status} ${o.statusText}
cause:
${h.error.message}
received:
${JSON.stringify(o.data,null,2)}`,i,o.data,h.error);ru(e)&&(o.data=h.data)}return o}:void 0}}var su=class{constructor(t,e){this.plugins=[],this.key=`${t}-${e}`}indexOf(t){return this.plugins.findIndex(e=>(e==null?void 0:e.name)===t)}use(t){if(t.name){let e=this.indexOf(t.name);if(e!==-1)return this.plugins[e]=t,{key:this.key,value:e}}return this.plugins.push(t),{key:this.key,value:this.plugins.length-1}}eject(t){if(typeof t=="string"){let e=this.indexOf(t);if(e===-1)throw new Error(`Plugin with name '${t}' not found`);this.plugins[e]=void 0}else{if(t.key!==this.key)throw new Error(`Plugin with key '${t.key}' is not registered for endpoint '${this.key}'`);this.plugins[t.value]=void 0}}async interceptRequest(t,e){let n=e;for(let r of this.plugins)r!=null&&r.request&&(n=await r.request(t,n));return n}async interceptResponse(t,e,n){let r=n;for(let i=this.plugins.length-1;i>=0;i--){let o=this.plugins[i];o&&(r=r.then(o!=null&&o.response?a=>o.response(t,e,a):void 0,o!=null&&o.error?a=>o.error(t,e,a):void 0))}return r}count(){return this.plugins.reduce((t,e)=>e?t+1:t,0)}};function Df(t){let e=new Set;for(let r of t){let i=`${r.method} ${r.path}`;if(e.has(i))throw new Error(`Zodios: Duplicate path '${i}'`);e.add(i)}let n=new Set;for(let r of t)if(r.alias){if(n.has(r.alias))throw new Error(`Zodios: Duplicate alias '${r.alias}'`);n.add(r.alias)}for(let r of t)if(r.parameters&&r.parameters.filter(i=>i.type==="Body").length>1)throw new Error(`Zodios: Multiple body parameters in endpoint '${r.path}'`)}function iT(t){return Df(t),t}var sT=class{constructor(t,e,n){this.endpointPlugins=new Map;let r;if(!t)throw Array.isArray(e)?new Error("Zodios: missing base url"):new Error("Zodios: missing api description");let i;if(typeof t=="string"&&Array.isArray(e))i=t,this.api=e,r=n||{};else if(Array.isArray(t)&&!Array.isArray(e))this.api=t,r=e||{};else throw new Error("Zodios: api must be an array");Df(this.api),this.options={validate:!0,transform:!0,sendDefaults:!1,...r},this.options.axiosInstance?this.axiosInstance=this.options.axiosInstance:this.axiosInstance=ve.create({...this.options.axiosConfig}),i&&(this.axiosInstance.defaults.baseURL=i),this.injectAliasEndpoints(),this.initPlugins(),[!0,"all","request","response"].includes(this.options.validate)&&this.use(rT(this.options))}initPlugins(){this.endpointPlugins.set("any-any",new su("any","any")),this.api.forEach(t=>{let e=new su(t.method,t.path);switch(t.requestFormat){case"binary":e.use(nu("Content-Type","application/octet-stream"));break;case"form-data":e.use(eT());break;case"form-url":e.use(nT());break;case"text":e.use(nu("Content-Type","text/plain"));break}this.endpointPlugins.set(`${t.method}-${t.path}`,e)})}getAnyEndpointPlugins(){return this.endpointPlugins.get("any-any")}findAliasEndpointPlugins(t){let e=this.api.find(n=>n.alias===t);if(e)return this.endpointPlugins.get(`${e.method}-${e.path}`)}findEnpointPlugins(t,e){return this.endpointPlugins.get(`${t}-${e}`)}get baseURL(){return this.axiosInstance.defaults.baseURL}get axios(){return this.axiosInstance}use(...t){if(typeof t[0]=="object")return this.getAnyEndpointPlugins().use(t[0]);if(typeof t[0]=="string"&&typeof t[1]=="object"){let e=this.findAliasEndpointPlugins(t[0]);if(!e)throw new Error(`Zodios: no alias '${t[0]}' found to register plugin`);return e.use(t[1])}else if(typeof t[0]=="string"&&typeof t[1]=="string"&&typeof t[2]=="object"){let e=this.findEnpointPlugins(t[0],t[1]);if(!e)throw new Error(`Zodios: no endpoint '${t[0]} ${t[1]}' found to register plugin`);return e.use(t[2])}throw new Error("Zodios: invalid plugin registration")}eject(t){var e;if(typeof t=="string"){this.getAnyEndpointPlugins().eject(t);return}(e=this.endpointPlugins.get(t.key))==null||e.eject(t)}injectAliasEndpoints(){this.api.forEach(t=>{t.alias&&(["post","put","patch","delete"].includes(t.method)?this[t.alias]=(e,n)=>this.request({...n,method:t.method,url:t.path,data:e}):this[t.alias]=e=>this.request({...e,method:t.method,url:t.path}))})}async request(t){let e=t,n=this.getAnyEndpointPlugins(),r=this.findEnpointPlugins(e.method,e.url);e=await n.interceptRequest(this.api,e),r&&(e=await r.interceptRequest(this.api,e));let i=this.axiosInstance.request({...Z_(e,["params","queries"]),url:J_(e),params:e.queries});return r&&(i=r.interceptResponse(this.api,e,i)),i=n.interceptResponse(this.api,e,i),(await i).data}async get(t,...[e]){return this.request({...e,method:"get",url:t})}async post(t,e,...[n]){return this.request({...n,method:"post",url:t,data:e})}async put(t,e,...[n]){return this.request({...n,method:"put",url:t,data:e})}async patch(t,e,...[n]){return this.request({...n,method:"patch",url:t,data:e})}async delete(t,e,...[n]){return this.request({...n,method:"delete",url:t,data:e})}},oT=sT;const Mf=w.object({name:w.string().optional(),score:w.number().nullish(),roles:w.array(w.number().int()).optional(),roleId:w.number().int().optional(),statusId:w.number().int().optional(),comment:w.string().optional(),token:w.string(),refresh:w.string(),permissionId:w.number().int().optional(),permission:w.array(w.string())}).passthrough(),aT=w.object({salesOrderId:w.string(),salesOrderStatusId:w.number().int(),pickup:w.string().optional(),delivery:w.string().optional(),createdTime:w.string().optional(),price:w.number().optional(),packages:w.number().int().optional(),pickedup:w.number().int().optional(),timeZone:w.string().optional(),drivers:w.array(w.object({driverId:w.string(),driver:w.string(),chatroomId:w.string()}).partial().passthrough()).nullish(),createdByUid:w.string().optional(),consigneePhone:w.string().optional()}).passthrough(),Ff=w.object({total:w.number().int(),page:w.number().int().optional(),salesOrders:w.array(aT)}).passthrough(),$s=w.object({name:w.string(),firstName:w.string(),middleName:w.string(),lastName:w.string(),mobile:w.string(),address:w.string(),postcode:w.string(),cityId:w.number().int()}).partial().passthrough(),Uf=w.object({sid:w.string(),weight:w.number().optional(),height:w.number().optional(),width:w.number().optional(),length:w.number().optional(),pricing:w.number().optional(),salesOrderStatusId:w.number().int().optional()}).passthrough(),lT=w.object({salesOrderId:w.string(),salesOrderStatusId:w.number().int().optional(),sender:$s.optional(),recipient:$s.optional(),createDate:w.string().optional(),pickupDate:w.string().optional(),deliveryDate:w.string().optional(),comment:w.string().optional(),fleetUid:w.string().optional(),driverId:w.string().optional(),driver:w.string().optional(),timeZone:w.string().optional(),chatroomId:w.string().optional(),packages:w.array(Uf).optional()}).passthrough(),Ds=w.object({roleId:w.number().int(),roleName:w.string(),permissions:w.array(w.string()),memberCount:w.number().int(),isSystem:w.boolean().optional()}).passthrough(),Bf=w.object({roles:w.array(Ds)}).passthrough(),ou=w.object({roleName:w.string().min(1),permissions:w.array(w.string()).min(1)}).passthrough();w.object({}).partial().passthrough();const Ms=w.object({uid:w.string(),name:w.string(),email:w.string().optional(),roleId:w.number().int(),roleName:w.string().optional(),statusId:w.number().int().optional()}).passthrough(),zf=w.object({total:w.number().int(),users:w.array(Ms)}).passthrough(),cT=w.object({name:w.string(),email:w.string().optional(),roleId:w.number().int()}).passthrough(),dT=w.object({uid:w.string(),roleId:w.number().int().optional(),statusId:w.number().int().optional()}).passthrough(),Cl=w.object({id:w.number().int(),phone:w.string(),roleId:w.number().int(),roleName:w.string().optional(),invitedAt:w.string(),expiresAt:w.string()}).passthrough(),Hf=w.object({invites:w.array(Cl)}).passthrough(),uT=w.object({phone:w.string(),roleId:w.number().int()}).passthrough(),hT=w.object({id:w.number().int(),actor:w.string(),action:w.string(),target:w.string(),when:w.string()}).passthrough(),pT=w.object({entries:w.array(hT)}).passthrough(),St={ApiVerifyTokenResponse:Mf,ApiSalesOrderListResponse:Ff,ApiSalesOrderDetail:lT,ApiRole:Ds,ApiRoleListResponse:Bf,ApiAssistantUser:Ms,ApiAssistantListResponse:zf,ApiInvite:Cl,ApiInviteListResponse:Hf},fT=iT([{method:"get",path:"/company/assistant",alias:"getAssistantList",requestFormat:"json",response:zf},{method:"post",path:"/company/assistant",alias:"postAssistant",requestFormat:"json",parameters:[{name:"body",type:"Body",schema:cT}],response:Ms},{method:"put",path:"/company/assistant",alias:"putAssistant",requestFormat:"json",parameters:[{name:"body",type:"Body",schema:dT}],response:Ms},{method:"get",path:"/company/rbac/audit",alias:"getAuditLog",requestFormat:"json",response:pT},{method:"get",path:"/company/rbac/invites",alias:"getInviteList",requestFormat:"json",response:Hf},{method:"post",path:"/company/rbac/invites",alias:"postInvite",requestFormat:"json",parameters:[{name:"body",type:"Body",schema:uT}],response:Cl},{method:"delete",path:"/company/rbac/invites/:inviteId",alias:"deleteInvite",requestFormat:"json",parameters:[{name:"inviteId",type:"Path",schema:w.number().int()}],response:w.object({}).partial().passthrough()},{method:"get",path:"/company/rbac/roles",alias:"getRoleList",description:`Path mirrors the company app&#x27;s RBAC_ROLES constant so the real tenant API drops in. The portal expects &#x60;permissions&#x60; (grant codes) and &#x60;memberCount&#x60; embedded per role — the delete guard reads memberCount, so no separate delete-check round-trip is needed at portal scale. Permission note: the portal calls this holding perm_role_ls, but ALSO holding only perm_asst_add / perm_asst_edt (the add-user and edit-user role selects need options) — the backend must let the read-list ride those write codes, or the selects render optionless for such grants.
`,requestFormat:"json",response:Bf},{method:"post",path:"/company/rbac/roles",alias:"postRole",requestFormat:"json",parameters:[{name:"body",type:"Body",schema:ou}],response:Ds},{method:"put",path:"/company/rbac/roles/:roleId",alias:"putRole",requestFormat:"json",parameters:[{name:"body",type:"Body",schema:ou},{name:"roleId",type:"Path",schema:w.number().int()}],response:Ds},{method:"delete",path:"/company/rbac/roles/:roleId",alias:"deleteRole",requestFormat:"json",parameters:[{name:"roleId",type:"Path",schema:w.number().int()}],response:w.object({}).partial().passthrough()},{method:"get",path:"/company/salesOrder/:salesOrderId",alias:"getSalesOrder",requestFormat:"json",parameters:[{name:"salesOrderId",type:"Path",schema:w.string()}],response:w.object({salesOrderId:w.string(),salesOrderStatusId:w.number().int().optional(),sender:$s.optional(),recipient:$s.optional(),createDate:w.string().optional(),pickupDate:w.string().optional(),deliveryDate:w.string().optional(),comment:w.string().optional(),fleetUid:w.string().optional(),driverId:w.string().optional(),driver:w.string().optional(),timeZone:w.string().optional(),chatroomId:w.string().optional(),packages:w.array(Uf).optional()}).passthrough()},{method:"get",path:"/company/salesOrderList",alias:"getSalesOrderList",requestFormat:"json",parameters:[{name:"page",type:"Query",schema:w.number().int()},{name:"limit",type:"Query",schema:w.number().int().optional()},{name:"salesOrderStatusId",type:"Query",schema:w.number().int().optional()},{name:"searchCol",type:"Query",schema:w.number().int().optional()},{name:"content",type:"Query",schema:w.string().optional()},{name:"sortCol",type:"Query",schema:w.number().int().optional()},{name:"sort",type:"Query",schema:w.boolean().optional()},{name:"scope",type:"Query",schema:w.enum(["own","sub","all"]).optional()}],response:Ff},{method:"post",path:"/company/verifyToken",alias:"postVerifyToken",requestFormat:"json",parameters:[{name:"body",type:"Body",schema:w.object({token:w.string()}).passthrough()}],response:Mf}]);new oT(fT);function Et(t,e){return n=>{const r=t.safeParse(n.data);if(r.success)return{...n,data:r.data};const i=a=>!a||typeof a!="object"?{type:typeof a}:{keys:Object.keys(a)},o={endpoint:e,issues:r.error.issues,received:i(n.data)};return console.error("[api drift]",o),n}}const mT=t=>se.post(tt.VERIFY_TOKEN,t).then(Et(St.ApiVerifyTokenResponse,"postVerifyToken")).then(e=>(se.defaults.headers.common.Token=e.data.token,se.defaults.headers.common["X-Refresh-Token"]=e.data.refresh,e)),gT=t=>se.get(tt.SALES_ORDER_LIST,{params:t}).then(Et(St.ApiSalesOrderListResponse,"getSalesOrderList")),xT=t=>se.get(Ni(tt.SALES_ORDER,{salesOrderId:t})).then(Et(St.ApiSalesOrderDetail,"getSalesOrder")),Vf=()=>se.get(tt.RBAC_ROLES).then(Et(St.ApiRoleListResponse,"getRoleList")),yT=t=>se.post(tt.RBAC_ROLES,t).then(Et(St.ApiRole,"postRole")),vT=(t,e)=>se.put(Ni(tt.RBAC_ROLE,{roleId:String(t)}),e).then(Et(St.ApiRole,"putRole")),bT=t=>se.delete(Ni(tt.RBAC_ROLE,{roleId:String(t)})),wT=()=>se.get(tt.ASSISTANT).then(Et(St.ApiAssistantListResponse,"getAssistantList")),kT=t=>se.post(tt.ASSISTANT,t).then(Et(St.ApiAssistantUser,"postAssistant")),au=t=>se.put(tt.ASSISTANT,t).then(Et(St.ApiAssistantUser,"putAssistant")),lu="Australia/Sydney";function ST(t){if(!t)return lu;try{return new Intl.DateTimeFormat("en-AU",{timeZone:t}).format(0),t}catch{return lu}}function Al(t,e,n){const r={};for(const i of new Intl.DateTimeFormat("en-AU",{timeZone:ST(e),...n}).formatToParts(t))r[i.type]=i.value;return r}const ET=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function vt(t,e,n=!1){const r=Al(new Date(t),e,{weekday:"short",day:"numeric",month:"numeric",year:"numeric"}),i=ET[Number(r.month)-1]??r.month;return`${r.weekday}, ${Number(r.day)} ${i}${n?` ${r.year}`:""}`}function $i(t,e){const n=Al(new Date(t),e,{hour:"numeric",minute:"2-digit",hour12:!0});return`${n.hour}:${n.minute} ${(n.dayPeriod??"").toUpperCase()}`.trim()}function Wf(t,e){const n=Al(t,e,{year:"numeric",month:"2-digit",day:"2-digit"});return`${n.year}-${n.month}-${n.day}`}function Wi(t,e=!1){return vt(`${t}T12:00:00.000Z`,"UTC",e)}function jT(t,e,n=new Date){const r=Wf(n,e);if(t===r)return"today";const[i,o,a]=r.split("-").map(Number),l=new Date(Date.UTC(i,o-1,a+1)).toISOString().slice(0,10);return t===l?"tomorrow":null}function _T(t,e,n=new Date){const[r,i,o]=Wf(n,e).split("-").map(Number),[a,l,c]=t.split("-").map(Number);return Math.round((Date.UTC(a,l-1,c)-Date.UTC(r,i-1,o))/864e5)}function Di(t){return t?`${t.suburb}, ${t.state}`:null}function qf(t){return t?`${t.suburb} ${t.state} ${t.postcode}`.trim():null}const Ol={public:"sg-track-lookup",consignee:"sg-track-delivery-lookup"},TT=["sendit-go.track.recentlyTracked.v1"];function Kf(t,e){try{sessionStorage.setItem(Ol[t],e)}catch{}}function Gf(t){try{return sessionStorage.getItem(Ol[t])}catch{return null}}function IT(t){try{sessionStorage.removeItem(Ol[t])}catch{}}function RT(){try{for(const t of TT)localStorage.removeItem(t)}catch{}}const CT=["in_transit","delivered","completed"],AT=["delivered","completed"];function Yo(t,...e){for(const n of e){const r=t.travelHistory.find(i=>i.activity===n);if(r)return r.time}return null}function Jo(t){const e=t.travelHistory[t.travelHistory.length-1];return e?e.time:null}function OT(t){return t==="delivered"?"flag":t==="inTransit"?"truck":"box"}function cu(t,e,n,r,i={}){return t.map((o,a)=>{const l=a<e?"done":a===e?"current":"future",c=l==="done"?"check":l==="current"&&n==="amber"?"truck":OT(o);return{key:o,labelKey:`tracking:guest.milestone.${l==="current"&&i[o]?i[o]:o}`,state:l,tone:l==="current"?n:"blue",icon:c,at:l==="future"?null:r[o]??null}})}const du=["orderCreated","pickedUp","inTransit","delivered"],uu=["preparing","inTransit","delivered"];function Pl(t,e){const{stage:n}=t;if(n==="cancelled")return null;const r=Yo(t,"order_created"),i=Yo(t,"picked_up"),o=Yo(t,"signed","completed","arrived"),a=AT.includes(n),l=CT.includes(n);if(e==="public"){const d=a?du.length:l?2:1;return cu(du,d,d===2?"amber":"blue",{orderCreated:r,pickedUp:l||a?i:null,inTransit:a?i:Jo(t),delivered:o},{pickedUp:"awaitingPickup"})}const c=a?uu.length:l?1:0;return cu(uu,c,c===1?"amber":"blue",{preparing:l||a?r:Jo(t),inTransit:a?i:Jo(t),delivered:o})}function Zf(t,e){const n=Pl(t,e);if(!n)return{labelKey:"tracking:guest.chip.cancelled",tone:"red"};const r=n.find(i=>i.state==="current");return r?{labelKey:r.labelKey,tone:r.tone}:{labelKey:"tracking:guest.milestone.delivered",tone:"blue"}}const PT=B`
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
`,NT=B`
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
  --trk-amber-ink: #f5a93b;
  --trk-chip-blue-bg: rgba(0, 127, 255, 0.16);
  --trk-blue-ink: #6fb4ff;
  --trk-chip-red-bg: rgba(229, 72, 77, 0.16);
  --trk-red-ink: #f26b6f;
  --trk-eta-label-mobile: #6fb4ff;
`,_e={blue:"#007FFF",primaryFill:"#003DF2",amber:"#EA8118",onPrimary:"#FFFFFF"},Yf=640,Jf=f.div`
  ${PT}
  [data-theme='dark'] & {
    ${NT}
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
`,le=t=>B`
  @media (max-width: ${Yf}px) {
    ${t}
  }
`,Si=f.span`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
`,LT=f.main`
  flex: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  /* the shared SiteNav is fixed: 16px + 41px CTA + 16px + 1px hairline */
  padding-top: 74px;
  @media (max-width: 720px) {
    padding-top: 69px;
  }
`,so=f.div`
  width: 100%;
  max-width: calc(1288px + 2 * clamp(16px, 5.3vw, 76px));
  margin: 0 auto;
  padding: 0 clamp(16px, 5.3vw, 76px);
  ${le(B`
    padding: 0 16px;
  `)}
`,Nl=({title:t,audience:e,children:n})=>{const{mode:r,toggleTheme:i}=zs();return S.useEffect(()=>{RT()},[]),s.jsxs(s.Fragment,{children:[s.jsx(Hs,{}),s.jsxs(ha,{children:[s.jsx("title",{children:t}),s.jsx("meta",{name:"robots",content:"noindex"})]}),s.jsxs(Ya,{children:[s.jsx(to,{theme:r,onToggleTheme:i,audience:e}),s.jsx(LT,{children:s.jsx(Jf,{children:n})}),s.jsx(no,{})]})]})},$T=f.section`
  background: var(--trk-band);
  /* white band on a white page: a hairline marks where the header ends */
  border-bottom: 1px solid var(--trk-border);
  padding: 28px 0 21px;
  ${le(B`
    padding: 20px 0 18px;
  `)}
`,DT=f.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  padding-left: 4px;
  ${le(B`
    gap: 8px;
    padding-left: 2px;
  `)}
`,MT=f(Fe)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: ${j};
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
    outline: 2px solid ${_e.blue};
    outline-offset: 2px;
  }

  ${le(B`
    font-size: 12px;
    line-height: 15px;
    min-height: 44px;
    margin: -14px 0;
  `)}
`,FT=f.p`
  margin: 0;
  font-family: ${j};
  font-size: 12px;
  font-weight: 700;
  line-height: 15px;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  /* #007FFF as 12px text on the band is 3.6:1; text uses the primary ink */
  color: var(--trk-link);
`,UT=f.h1`
  margin: 0;
  font-family: ${at};
  font-style: italic;
  font-weight: 700;
  font-size: 62px;
  /* the reference's 98px text box at 62px (567:846) */
  line-height: 98px;
  color: var(--trk-ink);

  &:focus {
    outline: none;
  }

  ${le(B`
    font-size: 40px;
    line-height: 49px;
  `)}
`,BT=f.p`
  margin: 0;
  font-family: ${j};
  font-size: 18px;
  line-height: 22px;
  color: var(--trk-muted);
  ${le(B`
    font-size: 13px;
    line-height: 17px;
    max-width: 340px;
  `)}
`,Ll=({title:t,subtitle:e,eyebrow:n,backTo:r,focusTitle:i})=>{const o=S.useRef(null);return S.useEffect(()=>{var a;i&&((a=o.current)==null||a.focus())},[i]),s.jsx($T,{"data-testid":"track-title-band",children:s.jsx(so,{children:s.jsxs(DT,{children:[r&&s.jsxs(MT,{to:r.to,children:[s.jsx(Xa,{"aria-hidden":"true"}),r.label]}),n&&s.jsx(FT,{children:n}),s.jsx(UT,{ref:o,tabIndex:i?-1:void 0,children:t}),s.jsx(BT,{children:e})]})})})},$l=f.div`
  padding: 0 0 48px;
  ${le(B`
    padding: 16px 0 32px;
  `)}
`,oo=f.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  ${le(B`
    gap: 14px;
  `)}
`,Ot=f.section`
  background: var(--trk-card);
  border: 1px solid var(--trk-border);
  border-radius: 14px;
  padding: 22px 26px 27px;
  min-width: 0;
  ${le(B`
    border-radius: 12px;
    padding: 16px;
  `)}
`,Dl=f.h2`
  margin: 0 0 18px;
  font-family: ${at};
  font-style: italic;
  font-weight: 700;
  font-size: 30px;
  /* the reference's 47px title box (567:873 / 567:893) */
  line-height: 47px;
  color: var(--trk-ink);
  ${le(B`
    font-size: 22px;
    line-height: 1.25;
    margin-bottom: 10px;
  `)}
`,Pt=f.span`
  font-family: ${j};
  font-size: 11px;
  font-weight: 700;
  line-height: 13px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--trk-muted);
  ${le(B`
    font-size: 10px;
    line-height: 12px;
  `)}
`,zT={amber:B`
    background: var(--trk-chip-amber-bg);
    color: var(--trk-amber-ink);
    --dot: ${_e.amber};
  `,blue:B`
    background: var(--trk-chip-blue-bg);
    color: var(--trk-blue-ink);
    --dot: ${_e.blue};
  `,red:B`
    background: var(--trk-chip-red-bg);
    color: var(--trk-red-ink);
    --dot: var(--trk-red-ink);
  `},HT=f.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 999px;
  font-family: ${j};
  font-size: 14px;
  font-weight: 600;
  line-height: 17px;
  white-space: nowrap;
  ${({$tone:t})=>zT[t]}

  &::before {
    content: '';
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--dot);
    flex-shrink: 0;
  }

  ${le(B`
    gap: 6px;
    padding: 6px 10px;
    font-size: 11px;
    line-height: 13px;

    &::before {
      width: 8px;
      height: 8px;
    }
  `)}
`,VT=({shipment:t,taxonomy:e})=>{const{t:n}=Z(),r=Zf(t,e);return s.jsx(HT,{$tone:r.tone,"data-testid":"status-chip","data-tone":r.tone,children:n(r.labelKey)})},WT=f.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 60px;
  ${le(B`
    min-height: 54px;
    align-items: flex-start;
  `)}
`,qT=f.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`,KT=f.div`
  display: flex;
  align-items: center;
  gap: 10px;
`,GT=f.span`
  font-family: ${j};
  font-size: 30px;
  font-weight: 700;
  line-height: 36px;
  color: var(--trk-ink);
  letter-spacing: 0.01em;
  ${le(B`
    font-size: 20px;
    line-height: 24px;
  `)}
`,ZT=f.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: ${_e.blue};
  cursor: pointer;

  svg {
    width: 20px;
    height: 20px;
  }

  &:hover {
    background: var(--trk-tint);
  }

  &:focus-visible {
    outline: 2px solid ${_e.blue};
    outline-offset: 2px;
  }

  ${le(B`
    width: 44px;
    height: 44px;
    margin: -10px -10px -10px -6px;

    svg {
      width: 18px;
      height: 18px;
    }
  `)}
`,Xf=({shipment:t,taxonomy:e})=>{const{t:n}=Z(),[r,i]=S.useState("idle"),o=async()=>{try{await navigator.clipboard.writeText(t.orderId),i("copied")}catch{i("failed")}window.setTimeout(()=>i("idle"),4e3)};return s.jsxs(WT,{children:[s.jsxs(qT,{children:[s.jsx(Pt,{children:n("tracking:guest.summary.trackingNumber")}),s.jsxs(KT,{children:[s.jsx(GT,{"data-testid":"tracking-number",children:t.orderId}),s.jsx(ZT,{type:"button",onClick:o,"aria-label":n("tracking:guest.summary.copy"),children:r==="copied"?s.jsx(Vs,{"aria-hidden":"true"}):s.jsx(tg,{"aria-hidden":"true"})}),s.jsx(Si,{role:"status","aria-live":"polite",children:r==="copied"?n("tracking:guest.summary.copied"):r==="failed"?n("tracking:guest.summary.copyFailed"):""})]})]}),s.jsx(VT,{shipment:t,taxonomy:e})]})},YT=f.div`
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
  ${({$neutral:t})=>le(B`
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
`,JT=f.span`
  align-self: center;
  width: 1px;
  height: 60px;
  background: var(--trk-border);
  ${le(B`
    display: none;
  `)}
`,hu=f.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;

  .value {
    font-family: ${j};
    font-size: 20px;
    font-weight: 700;
    line-height: 24px;
    color: var(--trk-ink);
  }

  .sub {
    font-family: ${j};
    font-size: 13px;
    line-height: 16px;
    color: var(--trk-muted);
  }

  ${({$primary:t})=>le(B`
      gap: 3px;
      ${t?B`
            padding: 10px 12px 12px;
            border-radius: 9px;
            background: var(--eta-mobile-bg);
            ${Pt} {
              color: var(--eta-mobile-label);
            }
            .value {
              font-size: 17px;
              line-height: 21px;
            }
          `:B`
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
`;function XT(t){return t.travelHistory[t.travelHistory.length-1]??null}function QT(t){const e=t.travelHistory.find(n=>n.activity==="signed")??t.travelHistory.find(n=>n.activity==="completed")??t.travelHistory.find(n=>n.activity==="arrived");return(e==null?void 0:e.time)??null}function e2(t){var e,n;return((e=t.travelHistory.find(r=>r.activity==="cancelled"))==null?void 0:e.time)??((n=t.exceptions.find(r=>r.type==="cancelled"))==null?void 0:n.occurredAt)??null}function ao(t,e=new Date){const{t:n}=Z(),r=t.timezone,i=qf(t.destination);if(t.stage==="delivered"||t.stage==="completed"){const u=QT(t);return{label:n("tracking:guest.eta.deliveredLabel"),value:u?`${vt(u,r)}, ${$i(u,r)}`:n("tracking:guest.eta.deliveredLabel"),sub:[u?vt(u,r,!0):null,i].filter(Boolean).join(" · "),neutral:!1}}if(t.stage==="cancelled"){const u=e2(t);return{label:n("tracking:guest.eta.cancelledLabel"),value:u?vt(u,r,!0):n("tracking:guest.eta.cancelledLabel"),sub:n("tracking:guest.eta.cancelledNote"),neutral:!0}}const o=t.estimatedDelivery;if(!o)return{label:n("tracking:guest.eta.label"),value:n("tracking:guest.eta.toBeConfirmed"),sub:[n("tracking:guest.eta.toBeConfirmedNote"),i].filter(Boolean).join(" · "),neutral:!1};const a=_T(o.date,r,e);if(a<0)return{label:n("tracking:guest.eta.label"),value:n("tracking:guest.eta.toBeConfirmed"),sub:[n("tracking:guest.eta.previouslyExpected",{date:Wi(o.date,!0)}),i].filter(Boolean).join(" · "),neutral:!1};const l=jT(o.date,r,e),c=o.timeWindow??"",d=l?n(`tracking:guest.eta.${l}${c}`):c?n(`tracking:guest.eta.day${c}`,{day:Wi(o.date,a>7)}):Wi(o.date,a>7);return{label:n("tracking:guest.eta.label"),value:d,sub:[Wi(o.date,!0),i].filter(Boolean).join(" · "),neutral:!1}}const t2=({shipment:t,now:e})=>{const{t:n}=Z(),r=ao(t,e),i=XT(t),o=t.timezone;return s.jsxs(YT,{"data-testid":"eta-panel",$neutral:r.neutral,children:[s.jsxs(hu,{$primary:!0,children:[s.jsx(Pt,{children:r.label}),s.jsx("span",{className:"value","data-testid":"eta-value",children:r.value}),r.sub&&s.jsx("span",{className:"sub",children:r.sub})]}),s.jsx(JT,{"aria-hidden":"true"}),s.jsxs(hu,{children:[s.jsx(Pt,{children:n("tracking:guest.latest.label")}),s.jsx("span",{className:"value","data-testid":"latest-value",children:n(i?`tracking:guest.activity.${i.activity}`:"tracking:guest.latest.none")}),i&&s.jsx("span",{className:"sub",children:[vt(i.time,o,!0),$i(i.time,o),Di(i.location)].filter(Boolean).join(" · ")})]})]})},n2=f.dl`
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 18px;
  ${le(B`
    gap: 0;
  `)}
`,r2=f.div`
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
    font-family: ${j};
    font-size: 14px;
    line-height: 17px;
    color: var(--trk-ink);
  }

  ${le(B`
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
`;function Qf(t){const{t:e}=Z(),n=t.timezone,r=[];r.push(["trackingNumber",e("tracking:guest.details.trackingNumber"),t.orderId]),r.push(["shipDate",e("tracking:guest.details.shipDate"),t.shipDate?vt(t.shipDate,n,!0):t.stage==="cancelled"?"—":e("tracking:guest.details.notShipped")]),t.carrierName&&r.push(["carrier",e("tracking:guest.details.carrier"),t.carrierName]),r.push(["origin",e("tracking:guest.details.origin"),Di(t.origin)??"—"]),r.push(["destination",e("tracking:guest.details.destination"),qf(t.destination)??"—"]);const i=e("tracking:guest.details.packageCount",{count:t.packages.current}),o=t.packages.affected>0?` · ${e("tracking:guest.details.affected",{count:t.packages.affected})}`:"";return r.push(["packages",e("tracking:guest.details.packages"),`${i}${o}`]),t.proofType&&r.push(["proof",e("tracking:guest.details.proof"),e(`tracking:guest.details.proofType.${t.proofType}`)]),r}const i2=({shipment:t})=>{const{t:e}=Z(),n=Qf(t);return s.jsxs(Ot,{"data-testid":"details-card","aria-labelledby":"trk-details-title",children:[s.jsx(Dl,{id:"trk-details-title",children:e("tracking:guest.details.title")}),s.jsx(n2,{children:n.map(([r,i,o])=>s.jsxs(r2,{"data-row":r,children:[s.jsx("dt",{children:s.jsx(Pt,{children:i})}),s.jsx("dd",{children:o})]},r))})]})},s2=f.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0 12px;
  /* header lands 12px under the 47px title, as in 567:894 */
  margin: -18px 0 -12px;
  table-layout: fixed;
  font-family: ${j};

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

  ${le(B`
    display: none;
  `)}
`,o2=f.ol`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  font-family: ${j};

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
`,a2=f.div`
  display: none;
  ${le(B`
    display: block;
  `)}
`,em=({shipment:t,testId:e})=>{const{t:n}=Z(),r=t.timezone,i=[...t.travelHistory].reverse();return s.jsx(o2,{"data-testid":e,children:i.map((o,a)=>s.jsxs("li",{children:[s.jsx("span",{className:"what",children:n(`tracking:guest.activity.${o.activity}`)}),s.jsx("span",{className:"when",children:[vt(o.time,r),$i(o.time,r),Di(o.location)].filter(Boolean).join(" · ")})]},`${o.time}-${o.activity}-${a}`))})},l2=f.p`
  margin: 0;
  font-family: ${j};
  font-size: 14px;
  color: var(--trk-muted);
`,c2=({shipment:t})=>{const{t:e}=Z(),n=t.timezone,r=[...t.travelHistory].reverse();return s.jsxs(Ot,{"data-testid":"history-card","aria-labelledby":"trk-history-title",children:[s.jsx(Dl,{id:"trk-history-title",children:e("tracking:guest.history.title")}),r.length===0?s.jsx(l2,{children:e("tracking:guest.history.empty")}):s.jsxs(s.Fragment,{children:[s.jsxs(s2,{"data-testid":"history-table",children:[s.jsxs("colgroup",{children:[s.jsx("col",{className:"when"}),s.jsx("col",{className:"what"}),s.jsx("col",{className:"where"})]}),s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col",children:e("tracking:guest.history.date")}),s.jsx("th",{scope:"col",children:e("tracking:guest.history.activity")}),s.jsx("th",{scope:"col",children:e("tracking:guest.history.location")})]})}),s.jsx("tbody",{children:r.map((i,o)=>s.jsxs("tr",{className:o===0?"latest":void 0,children:[s.jsxs("td",{className:"when",children:[vt(i.time,n,!0),s.jsx("br",{}),$i(i.time,n)]}),s.jsx("td",{className:"what",children:e(`tracking:guest.activity.${i.activity}`)}),s.jsx("td",{className:"where",children:Di(i.location)??"—"})]},`${i.time}-${i.activity}-${o}`))})]}),s.jsx(a2,{children:s.jsx(em,{shipment:t,testId:"history-list"})})]})]})},d2=f.h2`
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 10px;
  font-family: ${j};
  font-size: 16px;
  font-weight: 700;
  line-height: 20px;
  color: var(--trk-ink);

  svg {
    width: 20px;
    height: 20px;
    color: ${_e.amber};
    flex-shrink: 0;
  }
`,u2=f.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-family: ${j};
  font-size: 14px;
  line-height: 1.45;
  color: var(--trk-ink);

  .when {
    color: var(--trk-muted);
    font-size: 13px;
  }
`;function tm(t){return`mailto:${we.supportEmail}?subject=${encodeURIComponent(t)}`}const lo=f.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 46px;
  padding: 0 18px;
  border-radius: 8px;
  border: 1px solid var(--trk-border);
  background: var(--trk-card);
  font-family: ${j};
  font-size: 14px;
  font-weight: 600;
  color: var(--trk-ink);
  text-decoration: none;
  cursor: pointer;

  &:hover {
    border-color: ${_e.blue};
  }

  &:focus-visible {
    outline: 2px solid ${_e.blue};
    outline-offset: 2px;
  }
`,h2=f.div`
  margin-top: 12px;
`,nm=({shipment:t,showContact:e=!0})=>{const{t:n}=Z(),r=t.exceptions.filter(o=>o.type!=="cancelled"||t.stage!=="cancelled");if(r.length===0)return null;const i=t.timezone;return s.jsxs(Ot,{"data-testid":"exceptions-card","aria-labelledby":"trk-exceptions-title",role:"region",children:[s.jsxs(d2,{id:"trk-exceptions-title",children:[s.jsx(Qa,{"aria-hidden":"true"}),n("tracking:guest.exceptions.title")]}),s.jsx(u2,{children:r.map((o,a)=>s.jsxs("li",{children:[n(`tracking:guest.exceptions.${o.type}`,{count:o.count??1})," ",o.occurredAt&&s.jsx("span",{className:"when",children:vt(o.occurredAt,i,!0)})]},`${o.type}-${a}`))}),e&&s.jsx(h2,{children:s.jsx(lo,{href:tm(`Delivery update — ${t.orderId}`),children:n("tracking:guest.exceptions.contact")})})]})},p2=f.form`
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
    border-color: ${_e.blue};
    box-shadow: 0 0 0 3px rgba(0, 127, 255, 0.18);
  }

  > svg {
    width: 22px;
    height: 22px;
    color: var(--trk-muted);
    flex-shrink: 0;
  }

  ${le(B`
    padding-left: 12px;
  `)}
`,f2=f.input`
  flex: 1;
  min-width: 0;
  height: 46px;
  border: 0;
  outline: none;
  background: transparent;
  font-family: ${j};
  font-size: 17px;
  color: var(--trk-ink);
  text-transform: uppercase;

  &::placeholder {
    text-transform: none;
    color: var(--trk-muted);
  }
`,m2=nh`
  to {
    transform: rotate(360deg);
  }
`,g2=f.span`
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.35);
  border-top-color: #ffffff;
  animation: ${m2} 0.8s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    border-color: #ffffff;
  }
`,x2=f.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 48px;
  min-width: 144px;
  padding: 0 22px;
  border: 0;
  border-radius: 8px;
  background: ${_e.primaryFill};
  color: ${_e.onPrimary};
  font-family: ${at};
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
    outline: 2px solid ${_e.blue};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    &:hover:not([aria-disabled='true']) {
      transform: none;
    }
  }

  ${le(B`
    min-width: 96px;
    padding: 0 16px;
  `)}
`,y2=f.p`
  margin: 8px 0 0;
  font-family: ${j};
  font-size: 13px;
  line-height: 1.4;
  color: ${({$tone:t})=>t==="error"?"var(--trk-red-ink)":t==="notice"?"var(--trk-ink)":"var(--trk-muted)"};
  font-weight: ${({$tone:t})=>t==="notice"?600:400};
`;function rm(t,e){return!t||t.kind==="ok"?null:{tone:t.kind==="format"||t.kind==="notFound"?"error":"notice",text:e(`tracking:guest.error.${t.kind}`)}}const im=({value:t,onChange:e,onSubmit:n,busy:r,message:i})=>{const{t:o}=Z(),a=(i==null?void 0:i.tone)??"hint";return s.jsxs("div",{children:[s.jsxs(p2,{role:"search",noValidate:!0,onSubmit:l=>{l.preventDefault(),!r&&n()},children:[s.jsx(sg,{"aria-hidden":"true"}),s.jsx(f2,{id:"trk-order-id",name:"orderId",value:t,onChange:l=>e(l.target.value),placeholder:o("tracking:guest.entry.placeholder"),"aria-label":o("tracking:guest.entry.inputLabel"),"aria-describedby":"trk-order-id-hint","aria-invalid":a==="error"?!0:void 0,autoComplete:"off",autoCapitalize:"characters",spellCheck:!1,maxLength:32}),s.jsxs(x2,{type:"submit","aria-disabled":r||void 0,"aria-busy":r||void 0,children:[r&&s.jsx(g2,{"aria-hidden":"true"}),o(r?"tracking:guest.entry.submitBusy":"tracking:guest.entry.submit")]})]}),s.jsx(y2,{id:"trk-order-id-hint",role:i?"alert":void 0,$tone:a,children:(i==null?void 0:i.text)??o("tracking:guest.entry.hint")}),s.jsx(Si,{role:"status","aria-live":"polite",children:r?o("tracking:guest.entry.busyStatus"):""})]})},qi=f.span`
  display: block;
  width: ${({$w:t})=>t};
  height: ${({$h:t})=>t??14}px;
  border-radius: 6px;
  background: var(--trk-rail-future);
`,v2=f(Ot)`
  display: flex;
  flex-direction: column;
  gap: 18px;
`,sm=()=>{const{t}=Z();return s.jsxs(v2,{"aria-busy":"true","aria-label":t("tracking:guest.error.loading"),"data-testid":"result-loading",children:[s.jsx(qi,{$w:"140px",$h:11}),s.jsx(qi,{$w:"260px",$h:30}),s.jsx(qi,{$w:"100%",$h:16}),s.jsx(qi,{$w:"100%",$h:72})]})},b2=f.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
  font-family: ${j};
  font-size: 15px;
  line-height: 1.5;
  color: var(--trk-ink);

  p {
    margin: 0;
  }
`,w2=({text:t,onRetry:e,testId:n,children:r})=>{const{t:i}=Z();return s.jsx(Ot,{"data-testid":n,role:"alert",children:s.jsxs(b2,{children:[s.jsx("p",{children:t}),e&&s.jsxs(lo,{as:"button",type:"button",onClick:e,children:[s.jsx(rh,{"aria-hidden":"true",width:16,height:16}),i("tracking:guest.error.retry")]}),r]})})},Xo=w.tuple([w.number().min(-180).max(180),w.number().min(-90).max(90)]),Qo=w.string().datetime({offset:!0}),k2=["not_next_stop","verification_required","gps_unavailable","driver_offline","trip_completed","expired","resequenced"];w.object({eligible:w.literal(!1),reason:w.enum(k2)}).strict();w.object({eligible:w.literal(!0),expiresAt:Qo,driver:w.object({position:Xo,capturedAt:Qo,heading:w.number().min(0).max(360).nullable().optional()}).strict(),destination:w.object({position:Xo}).strict(),approach:w.object({coordinates:w.array(Xo).min(2).max(1e3),source:w.string().min(1)}).strict().nullable().optional(),eta:w.object({minutes:w.number().int().min(0).max(240),computedAt:Qo}).strict().nullable().optional(),driverDisplay:w.object({initials:w.string().regex(/^[A-Z]{1,2}$/)}).strict().nullable().optional()}).strict();const S2=async()=>({kind:"unsupported"}),E2=120*1e3;function om(t,e){return e-Date.parse(t.driver.capturedAt)>E2}function j2(t,e){return e>=Date.parse(t.expiresAt)}const pu=30*1e3,_2=60*1e3,T2=15*1e3,I2=2**31-1,R2=2;async function C2(){return S2}const fu=()=>({wasEligible:!1,freshStreak:0,recovering:!1,staleData:null});function A2(t,e,n){switch(t.kind){case"unsupported":return{view:{status:"off"},keepPolling:!1};case"not_eligible":switch(t.reason){case"gps_unavailable":case"driver_offline":return n.wasEligible=!0,n.freshStreak=0,{view:{status:"unavailable",reason:t.reason},keepPolling:!0};case"expired":case"resequenced":return n.wasEligible?{view:{status:"ended",reason:t.reason},keepPolling:!0}:{view:{status:"off"},keepPolling:!0};case"trip_completed":return{view:{status:"off"},keepPolling:!1};default:return{view:{status:"off"},keepPolling:!0}}case"eligible":return n.wasEligible=!0,j2(t.data,e)?{view:{status:"ended",reason:"expired"},keepPolling:!0}:om(t.data,e)?(n.freshStreak=0,n.recovering=!0,n.staleData=t.data,{view:{status:"stale",data:t.data},keepPolling:!0}):(n.freshStreak+=1,n.recovering&&n.freshStreak<R2?{view:{status:"stale",data:n.staleData??t.data},keepPolling:!0}:(n.recovering=!1,n.staleData=null,{view:{status:"live",data:t.data},keepPolling:!0}));case"refused":return{view:n.wasEligible?{status:"error",reason:"refused"}:{status:"off"},keepPolling:!1};case"rate_limited":return{view:n.wasEligible?{status:"rate_limited",retryAfter:e+_2}:{status:"off"},keepPolling:!1};default:return{view:n.wasEligible?{status:"error",reason:"failed"}:{status:"off"},keepPolling:!1}}}function O2({enabled:t,orderId:e,stage:n,accessToken:r,source:i}){const[o,a]=S.useState({status:"off"}),[l,c]=S.useState(0),d=S.useRef(o);d.current=o;const u=S.useRef(fu()),h=t&&n==="in_transit";S.useEffect(()=>{u.current=fu()},[h,e,r]);const p=`${h}|${e}|${r??""}`,m=S.useRef(p);S.useEffect(()=>{if(m.current!==p&&(m.current=p,a({status:"off"})),!h){a({status:"off"});return}let y=!0,k,_;const E=C=>{a(C)},v=C=>{if(_&&clearTimeout(_),C.status!=="live"&&C.status!=="stale")return;const D=Date.parse(C.data.expiresAt)-Date.now();_=setTimeout(()=>{y&&E({status:"ended",reason:"expired"})},Math.min(Math.max(0,D),I2))},b=async()=>{if(typeof document<"u"&&document.hidden){k=setTimeout(b,pu);return}let C;try{C=await(i??await C2())({orderId:e,accessToken:r})}catch{C={kind:"error"}}if(!y)return;const{view:D,keepPolling:F}=A2(C,Date.now(),u.current);E(D),v(D),F&&(k=setTimeout(b,pu))};b();const I=setInterval(()=>{const C=d.current;C.status==="live"&&om(C.data,Date.now())&&(u.current.freshStreak=0,u.current.recovering=!0,u.current.staleData=C.data,E({status:"stale",data:C.data}))},T2);return()=>{y=!1,k&&clearTimeout(k),_&&clearTimeout(_),clearInterval(I)}},[h,e,r,i,l,p]);const x=S.useCallback(()=>c(y=>y+1),[]);return{view:m.current===p?o:{status:"off"},retry:x}}const P2=S.lazy(()=>vg(()=>import("./NextStopMapCanvas-BzSTwBVh.js"),__vite__mapDeps([0,1,2,3,4]))),N2=f.div`
  display: grid;
  gap: 16px;
  grid-template-columns: minmax(0, 1fr);
  ${({$wide:t})=>t&&B`
      @media (min-width: 900px) {
        grid-template-columns: minmax(0, 360fr) minmax(0, 808fr);
        align-items: stretch;
      }
    `}
`,mu=f.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`,L2=f(Pt)`
  color: var(--trk-link);
`,$2=f.p`
  margin: 0;
  font-family: ${j};
  font-size: 24px;
  font-weight: 700;
  line-height: 30px;
  color: var(--trk-ink);
`,gu=f.p`
  margin: 0;
  font-family: ${j};
  font-size: 13px;
  line-height: 18px;
  color: var(--trk-muted);
`,xu=f.p`
  margin: 0;
  font-family: ${j};
  font-size: 15px;
  line-height: 21px;
  color: var(--trk-ink);
`;f.p`
  align-self: flex-start;
  margin: 4px 0 0;
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px dashed var(--trk-border);
  font-family: ${j};
  font-size: 12px;
  font-weight: 600;
  color: var(--trk-muted);
`;const D2=f.div`
  height: ${({$wide:t})=>t?"342px":"300px"};
  ${le(B`
    height: 220px;
  `)}
`,M2=f.div`
  height: 100%;
  border-radius: 12px;
  border: 1px solid var(--trk-border);
  background: var(--trk-section);
`,F2=f.button`
  align-self: flex-start;
  min-height: 36px;
  padding: 6px 14px;
  border: 1px solid var(--trk-border);
  border-radius: 8px;
  background: var(--trk-card);
  color: var(--trk-ink);
  font-family: ${j};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  &:focus-visible {
    outline: 2px solid ${_e.blue};
    outline-offset: 2px;
  }
  @media (pointer: coarse) {
    min-height: 44px;
  }
`;class U2 extends W.Component{constructor(){super(...arguments);pt(this,"state",{failed:!1})}static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?this.props.fallback:this.props.children}}function B2(t,e){const[n,r]=S.useState(()=>Date.now());return S.useEffect(()=>{if(!e)return;r(Date.now());const i=setInterval(()=>r(Date.now()),t);return()=>clearInterval(i)},[t,e]),n}function ea(t,e){return Math.max(0,Math.round((e-Date.parse(t))/6e4))}const Ml=({enabled:t,shipment:e,audience:n,layout:r,accessToken:i,source:o})=>{const{t:a}=Z(),{view:l,retry:c}=O2({enabled:t,orderId:e.orderId,stage:e.stage,accessToken:i,source:o}),d=B2(15*1e3,l.status!=="off"),u=!1,h=v=>`tracking:guest.nextStop.${n}.${v}`,p=v=>{switch(v.status){case"live":return v.data.eta?a("tracking:guest.nextStop.etaMinutes",{count:v.data.eta.minutes}):a("tracking:guest.nextStop.etaSoon");case"stale":return a("tracking:guest.nextStop.stale",{count:Math.max(1,ea(v.data.driver.capturedAt,d))});case"unavailable":return a("tracking:guest.nextStop.unavailable");case"ended":return a("tracking:guest.nextStop.ended");case"error":return a(v.reason==="refused"?"tracking:guest.nextStop.errorRefused":"tracking:guest.nextStop.errorFailed");case"rate_limited":return a("tracking:guest.nextStop.rateLimited");default:return""}},[m,x]=S.useState(""),y=S.useRef("off");if(S.useEffect(()=>{l.status!==y.current&&(y.current=l.status,x(l.status==="off"?"":p(l)))},[l]),l.status==="off")return null;if(l.status==="ended"||l.status==="error"||l.status==="rate_limited"){const v=l.status==="error"||l.status==="rate_limited"&&d>=l.retryAfter;return s.jsxs(Ot,{"data-testid":"next-stop-card","data-state":l.status,"aria-label":a("tracking:guest.nextStop.liveLocation"),children:[s.jsx(Si,{role:"status","aria-live":"polite",children:m}),s.jsxs(mu,{children:[s.jsx(Pt,{children:a("tracking:guest.nextStop.liveLocation")}),s.jsx(xu,{"data-testid":"next-stop-message",children:p(l)}),v&&s.jsx(F2,{type:"button",onClick:c,children:a("tracking:guest.nextStop.retry")})]})]})}const k=l.status==="live",_=r==="wide"&&k,E=s.jsx(gu,{"data-testid":"next-stop-map-unavailable",children:a(h("mapUnavailable"))});return s.jsxs(Ot,{"data-testid":"next-stop-card","data-state":l.status,"aria-labelledby":"trk-next-stop-title",children:[s.jsx(Si,{role:"status","aria-live":"polite",children:m}),s.jsxs(N2,{$wide:_,children:[s.jsxs(mu,{children:[s.jsx(L2,{children:a(h(k?"eyebrowLive":"eyebrowNext"))}),s.jsx(Dl,{id:"trk-next-stop-title",children:a(h("title"))}),l.status==="live"?s.jsxs(s.Fragment,{children:[s.jsx($2,{"data-testid":"next-stop-eta",children:p(l)}),s.jsx(gu,{children:ea(l.data.driver.capturedAt,d)===0?a("tracking:guest.nextStop.updatedNow"):a("tracking:guest.nextStop.updated",{count:ea(l.data.driver.capturedAt,d)})})]}):s.jsx(xu,{"data-testid":"next-stop-message",children:p(l)}),u]}),k&&s.jsx(U2,{fallback:E,children:s.jsx(D2,{$wide:r==="wide",children:s.jsx(S.Suspense,{fallback:s.jsx(M2,{"aria-hidden":"true"}),children:s.jsx(P2,{data:l.data,title:a(h("mapRegion"))})})})})]})]})},z2={1:"neutral",2:"neutral",3:"active",4:"active",5:"active",6:"active",7:"active",8:"active",9:"danger",10:"done",11:"done",12:"warning",13:"done",14:"danger",15:"done",16:"danger"},H2=f.span`
  display: inline-block;
  max-width: 100%;
  padding: 3px 8px;
  border: none;
  border-radius: var(--v29-radius-tag);
  font-family: ${j};
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  vertical-align: middle;

  ${({$tone:t})=>{switch(t){case"active":return"color: var(--v29-primary); background: color-mix(in srgb, var(--v29-primary) 10%, transparent);";case"done":return"color: var(--v29-on-primary); background: var(--v29-primary);";case"warning":return"color: var(--v29-warning); background: var(--v29-warning-bg);";case"danger":return"color: var(--v29-danger); background: var(--v29-danger-bg);";default:return"color: var(--v29-muted); background: var(--v29-line-soft);"}}}
`,am=t=>z2[t]??"neutral",Fs=({statusId:t})=>{const{t:e}=Z();return s.jsx(H2,{$tone:am(t),children:e(`salesOrderStatusId:${t}`,String(t))})},co=["orderCreated","scheduled","readyForPickup","inTransit","delivered","completed"],V2={1:0,2:1,3:2,4:3,5:3,6:3,7:3,8:3,9:0,10:4,11:4,12:5,13:5,14:0,15:5,16:0};function W2(t,e){return t==="cancelled"?"tracking:headline.cancelled":t==="exception"?"tracking:headline.exception":`tracking:headline.${co[e]??"inTransit"}`}function lm(t){const e=am(t),n=e==="danger"?"cancelled":e==="warning"?"exception":"normal",r=V2[t]??0;return{stepIndex:r,variant:n,showStepper:n!=="cancelled",headlineKey:W2(n,r)}}const q2=new Intl.DateTimeFormat("en-AU",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});function K2(t){const e=new Date(`${t}T00:00:00Z`);return Number.isNaN(e.getTime())?t:q2.format(e)}const yu=f.div`
  margin: 0 0 16px;
`,G2=f.img`
  display: block;
  width: 100%;
  max-width: 320px;
  height: auto;
  border-radius: 8px;
  border: 1px solid var(--v29-line-soft);
`,Z2=f.div`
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
  font-family: ${j};
  font-size: 13px;
  text-align: center;
`,Y2=({pod:t})=>{const{t:e}=Z(),[n,r]=S.useState(!1);return t?s.jsx(ae,{children:s.jsxs(ye,{children:[s.jsx(Le,{children:e("tracking:pod.title","Proof of Delivery")}),t.photoUrl&&!n&&s.jsx(yu,{children:s.jsx(G2,{src:t.photoUrl,alt:e("tracking:pod.photoAlt"),onError:()=>r(!0)})}),t.photoUrl&&n&&s.jsx(yu,{children:s.jsx(Z2,{children:e("tracking:pod.photoUnavailable")})}),s.jsxs(ro,{children:[s.jsxs("div",{children:[s.jsx("dt",{children:e("tracking:activity.deliveredSigned")}),s.jsx("dd",{children:K2(t.deliveredAt)})]}),t.signedByInitial&&s.jsxs("div",{children:[s.jsx("dt",{children:e("tracking:pod.signedBy","Signed By")}),s.jsx("dd",{children:t.signedByInitial})]})]})]})}):null},J2=f.ul`
  display: grid;
  gap: 12px;
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
`,X2=f.li`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding: 14px 16px;
  border-radius: 8px;
  border-left: 3px solid var(--v29-warning);
  background: var(--v29-warning-bg);
`,Q2=f.p`
  margin: 0;
  flex: 1 1 260px;
  font-family: ${j};
  font-size: 14px;
  line-height: 1.5;
  color: var(--v29-text);
`,eI=f(ke)`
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
`,tI=f(Le)`
  color: var(--v29-warning);

  svg {
    color: var(--v29-warning);
  }
`,vu="tracking-exceptions-title",nI=({items:t})=>{const{t:e}=Z();return t.length===0?null:s.jsx(ae,{"aria-labelledby":vu,children:s.jsxs(ye,{children:[s.jsxs(tI,{id:vu,children:[s.jsx(Qa,{"aria-hidden":"true"}),e("tracking:exception.badgeLabel",{count:t.length})]}),s.jsx(J2,{children:t.map((n,r)=>s.jsxs(X2,{children:[s.jsx(Q2,{children:e(`tracking:exception.${n.subReasonKey}.reason`)}),n.supportHref&&s.jsx(eI,{as:"a",href:n.supportHref,children:e("tracking:help.contactSupport")})]},`${n.subReasonKey}-${r}`))})]})})};function rI(t,e){return t<e?"done":t===e&&e<co.length-1?"current":t===e?"done":"future"}const iI=f.ol`
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
  container-type: inline-size;
`,sI=f.li`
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
    background: ${({$state:t})=>t==="future"?"var(--v29-line-soft)":"var(--v29-primary)"};
  }
`,oI=f.span`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  font-family: ${j};
  font-size: 11px;
  font-weight: 700;
  box-sizing: border-box;

  ${({$state:t})=>{switch(t){case"done":return"background: var(--v29-primary); color: var(--v29-on-primary); border: 2px solid var(--v29-primary);";case"current":return"background: var(--v29-warning-bg); color: var(--v29-warning); border: 2px solid var(--v29-warning);";default:return"background: var(--v29-line-soft); color: var(--v29-muted); border: 2px solid transparent;"}}}
`,aI=f.span`
  font-family: ${j};
  font-size: 11px;
  line-height: 1.3;
  width: 100%;
  overflow-wrap: anywhere;
  color: ${({$state:t})=>t==="future"?"var(--v29-muted)":"var(--v29-text)"};
  font-weight: ${({$state:t})=>t==="current"?700:500};

  @container (max-width: 340px) {
    ${({$compactVisible:t})=>t?"width: max-content;":`
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    `}
  }
`,lI=({step:t})=>{const{t:e}=Z();return t.showStepper?s.jsx(iI,{children:co.map((n,r)=>{const i=rI(r,t.stepIndex);return s.jsxs(sI,{$state:i,"aria-current":i==="current"?"step":void 0,children:[s.jsx(oI,{$state:i,"aria-hidden":"true",children:i==="future"?r+1:s.jsx(Vs,{size:13,strokeWidth:3})}),s.jsx(aI,{$state:i,$compactVisible:r===t.stepIndex,children:e(`tracking:step.${n}`)})]},n)})}):null},cI=f.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
`,dI=f.span`
  display: block;
  font-family: ${j};
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--v29-muted);
`,uI=f.span`
  display: block;
  margin-top: 4px;
  font-family: ${j};
  font-size: 20px;
  font-weight: 700;
  color: var(--v29-text);
  word-break: break-word;
`,hI=f.p`
  margin: 12px 0 0;
  font-family: ${j};
  font-size: 15px;
  line-height: 1.5;
  color: var(--v29-text);
`,bu=f.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin: 12px 0 0;
  padding: 14px 16px;
  border-radius: 8px;
  border-left: 3px solid
    ${({$tone:t})=>t==="danger"?"var(--v29-danger)":"var(--v29-warning)"};
  background: ${({$tone:t})=>t==="danger"?"var(--v29-danger-bg)":"var(--v29-warning-bg)"};
  font-family: ${j};
  font-size: 15px;
  line-height: 1.5;
  color: var(--v29-text);

  svg {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
    margin-top: 1px;
    color: ${({$tone:t})=>t==="danger"?"var(--v29-danger)":"var(--v29-warning)"};
  }
`,pI=f(Xe)`
  margin-top: 6px;
`,fI=f.div`
  margin-top: 14px;
`,mI=f.div`
  margin-top: 18px;
`,gI=new Intl.DateTimeFormat("en-AU",{day:"numeric",month:"short",year:"numeric"});function xI(t){const e=new Date(t);return Number.isNaN(e.getTime())?t:gI.format(e)}const yI=({salesOrderId:t,statusId:e,eta:n,latestEvent:r})=>{const{t:i}=Z(),o=e!=null?lm(e):void 0;return s.jsx(ae,{children:s.jsxs(ye,{children:[s.jsxs(cI,{children:[s.jsxs("div",{children:[s.jsx(dI,{children:i("portal:orders.colOrderId")}),s.jsx(uI,{children:t})]}),e!=null&&s.jsx(Fs,{statusId:e})]}),o&&(o.variant==="cancelled"?s.jsxs(bu,{$tone:"danger",role:"alert",children:[s.jsx(cg,{"aria-hidden":"true"}),s.jsx("span",{children:i(o.headlineKey)})]}):o.variant==="exception"?s.jsxs(bu,{$tone:"warning",role:"status",children:[s.jsx(Qa,{"aria-hidden":"true"}),s.jsx("span",{children:i(o.headlineKey)})]}):s.jsx(hI,{children:i(o.headlineKey)})),r&&s.jsxs(pI,{children:[i(r.activityKey)," · ",xI(r.date)," ·"," ",r.locationLabel]}),n&&s.jsx(fI,{children:s.jsx(ro,{children:s.jsxs("div",{children:[s.jsx("dt",{children:i("tracking:facts.estimatedDelivery")}),s.jsx("dd",{children:n.window?`${n.dateLabel} (${n.window})`:n.dateLabel})]})})}),o&&s.jsx(mI,{children:s.jsx(lI,{step:o})})]})})},wu=3,ku=new Intl.DateTimeFormat("en-AU",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}),vI=new Intl.DateTimeFormat("en-AU",{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"});function ta(t,e){const n=new Date(`${t}T00:00:00Z`);return Number.isNaN(n.getTime())?t:e.format(n)}function bI(t){return[...t].sort((e,n)=>e.date===n.date?0:e.date>n.date?-1:1)}function wI(t){const e=[];return t.forEach(n=>{const r=e[e.length-1];r&&r.date===n.date?r.events.push(n):e.push({date:n.date,events:[n]})}),e}const kI=f.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0 0 18px;
`,SI=f.span`
  font-family: ${j};
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--v29-muted);
`,EI=f.span`
  font-family: ${j};
  font-size: 14px;
  color: var(--v29-text);
`,jI=f(Bn)`
  @media (max-width: 640px) {
    display: none;
  }
`,_I=f(zn)`
  min-width: 560px;
`,TI=f.span`
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
`,Su=f.span`
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--v29-primary) 12%, transparent);
  color: var(--v29-primary);
  font-family: ${j};
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
`,II=f.div`
  display: none;

  @media (max-width: 640px) {
    display: grid;
    gap: 4px;
  }
`,RI=f.p`
  margin: 14px 0 4px;
  padding: 8px 2px 4px;
  font-family: ${j};
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--v29-muted);
  border-bottom: 1px solid var(--v29-line-soft);

  &:first-child {
    margin-top: 0;
  }
`,CI=f.div`
  display: grid;
  gap: 4px;
  padding: 10px 2px;
  border-bottom: 1px solid var(--v29-line-soft);
  font-family: ${j};

  &:last-child {
    border-bottom: none;
  }
`,AI=f.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  color: var(--v29-text);
  font-size: 14px;
  font-weight: 600;
`,OI=f.p`
  margin: 0;
  color: var(--v29-muted);
  font-size: 13px;
`,PI=f.div`
  margin-top: 16px;
`,NI=({events:t,eta:e})=>{const{t:n}=Z(),[r,i]=S.useState(!1),o=S.useMemo(()=>bI(t??[]),[t]),a=o.length>wu,l=r?o:o.slice(0,wu),c=S.useMemo(()=>wI(l),[l]);return o.length===0&&!e?null:s.jsx(ae,{children:s.jsxs(ye,{children:[s.jsx(Le,{children:n("tracking:timeline.title","Shipment History")}),e&&s.jsxs(kI,{children:[s.jsx(SI,{children:n("tracking:facts.estimatedDelivery")}),s.jsxs(EI,{children:[e.dateLabel,e.window?` · ${e.window}`:""]})]}),o.length>0&&s.jsxs(s.Fragment,{children:[s.jsx(jI,{children:s.jsxs(_I,{children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col",children:n("tracking:timeline.colTime","Time")}),s.jsx("th",{scope:"col",children:n("tracking:timeline.colActivity","Activity")}),s.jsx("th",{scope:"col",children:n("tracking:timeline.colLocation","Location")})]})}),s.jsx("tbody",{children:c.map((d,u)=>s.jsxs(W.Fragment,{children:[s.jsx("tr",{children:s.jsx("th",{colSpan:3,children:ta(d.date,ku)})}),d.events.map((h,p)=>{const m=u===0&&p===0;return s.jsxs("tr",{children:[s.jsx("td",{children:ta(h.date,vI)}),s.jsx("td",{children:s.jsxs(TI,{children:[n(h.activityKey),m&&s.jsx(Su,{children:n("tracking:timeline.latest","Latest")})]})}),s.jsx("td",{children:h.locationLabel})]},`${h.date}-${h.activityKey}-${p}`)})]},d.date))})]})}),s.jsx(II,{children:c.map((d,u)=>s.jsxs(W.Fragment,{children:[s.jsx(RI,{children:ta(d.date,ku)}),d.events.map((h,p)=>{const m=u===0&&p===0;return s.jsxs(CI,{children:[s.jsxs(AI,{children:[n(h.activityKey),m&&s.jsx(Su,{children:n("tracking:timeline.latest","Latest")})]}),s.jsx(OI,{children:h.locationLabel})]},`${h.date}-${h.activityKey}-${p}`)})]},d.date))}),a&&s.jsx(PI,{children:s.jsx(ke,{type:"button","aria-expanded":r,onClick:()=>i(d=>!d),children:r?s.jsxs(s.Fragment,{children:[s.jsx(eg,{"aria-hidden":"true"}),n("tracking:timeline.showLess","Show Less")]}):s.jsxs(s.Fragment,{children:[s.jsx(Qm,{"aria-hidden":"true"}),n("tracking:timeline.viewFullHistory","View Full History")]})})})]})]})})},LI=f.div`
  display: grid;
  gap: 18px;
`,$I=f.div`
  overflow-x: auto;
`,DI=f.div`
  margin-top: 14px;
`,Eu=new Intl.NumberFormat("en-AU",{style:"currency",currency:"AUD"});function MI(t){return t.destinationStreet??t.destinationSuburbStatePostcode}const FI=({projection:t,level:e,onRequestTier2:n,eta:r,timeline:i,pod:o,exceptions:a})=>{const{t:l}=Z(),c=t.salesOrderStatusId,d=MI(t),u=t.packages??[],h=!!(t.shipperName||t.recipientName),p=u.some(y=>y.weightKg!=null),m=u.some(y=>y.pricing!=null),x=u.some(y=>y.salesOrderStatusId!=null);return s.jsxs(LI,{children:[s.jsx(yI,{salesOrderId:t.salesOrderId,statusId:c,eta:r}),a&&s.jsx(nI,{items:a}),s.jsx(ae,{children:s.jsx(ye,{children:s.jsxs(ro,{children:[t.shipDate&&s.jsxs("div",{children:[s.jsx("dt",{children:l("tracking:facts.shipDate")}),s.jsx("dd",{children:t.shipDate})]}),t.originCityCountry&&s.jsxs("div",{children:[s.jsx("dt",{children:l("tracking:facts.origin")}),s.jsx("dd",{children:t.originCityCountry})]}),d&&s.jsxs("div",{children:[s.jsx("dt",{children:l("tracking:facts.destination")}),s.jsx("dd",{children:d})]}),s.jsxs("div",{children:[s.jsx("dt",{children:l("tracking:facts.packages")}),s.jsx("dd",{children:t.packageCount})]}),t.totalWeightKg!=null&&s.jsxs("div",{children:[s.jsx("dt",{children:l("tracking:facts.weight")}),s.jsx("dd",{children:l("portal:orders.weightKg",{weight:t.totalWeightKg})})]}),t.totalPricing!=null&&s.jsxs("div",{children:[s.jsx("dt",{children:l("portal:orders.packagePrice")}),s.jsx("dd",{children:Eu.format(t.totalPricing)})]}),t.comment&&s.jsxs("div",{children:[s.jsx("dt",{children:l("portal:orders.comment")}),s.jsx("dd",{children:t.comment})]})]})})}),i&&s.jsx(NI,{events:i}),o&&s.jsx(Y2,{pod:o}),e==="guest_t1"&&n&&s.jsx(ae,{children:s.jsxs(ye,{children:[s.jsx(Le,{children:l("tracking:tier2.gateTitle")}),s.jsx(Ts,{children:l("tracking:tier2.gateBody")}),s.jsx(DI,{children:s.jsx(vn,{type:"button",onClick:n,children:l("tracking:tier2.verifyButton")})})]})}),h&&s.jsxs(uj,{children:[t.shipperName&&s.jsx(ae,{children:s.jsxs(ye,{children:[s.jsx(Le,{children:l("portal:orders.sender")}),s.jsxs(qd,{children:[s.jsx("strong",{children:t.shipperName}),t.senderPhone&&s.jsx("span",{children:t.senderPhone})]})]})}),t.recipientName&&s.jsx(ae,{children:s.jsxs(ye,{children:[s.jsx(Le,{children:l("portal:orders.recipient")}),s.jsxs(qd,{children:[s.jsx("strong",{children:t.recipientName}),t.recipientPhone&&s.jsx("span",{children:t.recipientPhone})]})]})})]}),u.length>0&&s.jsx(ae,{children:s.jsxs(ye,{children:[s.jsx(Le,{children:l("portal:orders.packagesTitle")}),s.jsx($I,{children:s.jsxs(hj,{children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col",children:l("portal:orders.packageId")}),p&&s.jsx("th",{scope:"col",children:l("portal:orders.packageWeight")}),m&&s.jsx("th",{scope:"col",children:l("portal:orders.packagePrice")}),x&&s.jsx("th",{scope:"col",children:l("portal:orders.colStatus")})]})}),s.jsx("tbody",{children:u.map(y=>s.jsxs("tr",{children:[s.jsx("td",{children:y.sid}),p&&s.jsx("td",{children:y.weightKg!=null?l("portal:orders.weightKg",{weight:y.weightKg}):"—"}),m&&s.jsx("td",{children:y.pricing!=null?Eu.format(y.pricing):"—"}),x&&s.jsx("td",{children:y.salesOrderStatusId!=null?s.jsx(Fs,{statusId:y.salesOrderStatusId}):"—"})]},y.sid))})]})})]})})]})};function UI({isAuthenticated:t,isOwner:e,orderScope:n,guestTier:r}){return e?"owner":n==="sub"||n==="all"?"staff":"guest_t1"}const BI=new Set(["NSW","VIC","QLD","WA","SA","TAS","NT","ACT"]);function ju(t){const e=typeof(t==null?void 0:t.address)=="string"?t.address.trim():"",n=typeof(t==null?void 0:t.postcode)=="string"?t.postcode.trim():"";if(!e)return{};const r=e.split(",").map(c=>c.trim()).filter(Boolean),i=r.length>1?r[r.length-1]:r[0],o=r.length>1?r.slice(0,-1).join(", "):void 0,a=[e,n].filter(Boolean).join(" ").trim()||void 0,l=[i,n].filter(Boolean).join(" ").trim()||void 0;return{street:o,suburbState:i,full:a,coarse:l}}function _u(t){if(!t)return;const e=t.split(" ").filter(Boolean),n=e[e.length-1];return n&&BI.has(n.toUpperCase())?e.slice(0,-1).join(" ").trim()||void 0:t}function zI(t,e){const n=10**e;return Math.round(t*n)/n}function Tu(t,e){const n=t.filter(r=>typeof r=="number");if(n.length)return zI(n.reduce((r,i)=>r+i,0),e)}function HI(t,e){let n={sid:t.sid,salesOrderStatusId:t.salesOrderStatusId};return e!=="guest_t1"&&typeof t.weight=="number"&&(n={...n,weightKg:t.weight}),e==="owner"&&typeof t.pricing=="number"&&(n={...n,pricing:t.pricing}),n}function VI(t,e){var a,l,c,d;const n=t.packages??[],r=ju(t.sender),i=ju(t.recipient);let o={salesOrderId:t.salesOrderId,salesOrderStatusId:t.salesOrderStatusId,shipDate:t.pickupDate,packageCount:n.length,originCityCountry:_u(r.suburbState)?`${_u(r.suburbState)}, Australia`:void 0,destinationSuburbStatePostcode:i.coarse,packages:n.map(u=>HI(u,e))};return e!=="guest_t1"&&(o={...o,destinationStreet:i.full,shipperName:(a=t.sender)==null?void 0:a.name,recipientName:(l=t.recipient)==null?void 0:l.name,totalWeightKg:Tu(n.map(u=>u.weight),1)}),e==="owner"&&(o={...o,senderPhone:(c=t.sender)==null?void 0:c.mobile,recipientPhone:(d=t.recipient)==null?void 0:d.mobile,comment:t.comment,totalPricing:Tu(n.map(u=>u.pricing),2)}),o}const WI=f(Jf)`
  flex: none;
  &::before { display: none; }
`,qI=f(Fe)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 42px;
  padding: 10px 16px;
  border-radius: 8px;
  border: 1px solid var(--v29-line);
  color: var(--v29-text);
  font-family: ${j};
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
`;function KI(t){const e=t==null?void 0:t.createdByUid;return typeof e=="string"?e:void 0}const GI=()=>{const{t}=Z(),{salesOrderId:e=""}=Ja(),n=Ye(),[r,i]=S.useState({kind:"loading"}),o=ct(m=>m.uid),a=tf(),l=kr("nextStopMap"),c=S.useCallback(()=>{i({kind:"loading"}),xT(e).then(m=>i({kind:"ready",detail:m.data})).catch(()=>i({kind:"error"}))},[e]);S.useEffect(()=>{c()},[c]);const d=r.kind==="ready"?r.detail:null,u=KI(d),p=UI({isAuthenticated:!0,isOwner:!!(o&&u&&u===o),orderScope:a});return s.jsxs(On,{children:[s.jsxs(Pr,{children:[s.jsxs("div",{children:[s.jsx(en,{children:t("portal:common.eyebrow")}),s.jsx(Tn,{children:t("portal:orders.detailTitle",{id:e})}),s.jsx(tn,{children:t("portal:orders.detailLead")})]}),s.jsxs(qI,{to:{pathname:"/portal/orders",search:n.search},children:[s.jsx(Xa,{"aria-hidden":"true"}),t("portal:orders.backToOrders")]})]}),r.kind==="loading"&&s.jsx(ae,{children:s.jsx(ye,{"aria-busy":"true","aria-label":t("common:loading"),children:s.jsx(rt,{})})}),r.kind==="error"&&s.jsx(ae,{children:s.jsxs(Qe,{role:"alert",children:[t("portal:orders.detailLoadFailed"),s.jsx(ke,{type:"button",onClick:c,children:t("common:retry")})]})}),d&&s.jsx(FI,{projection:VI(d,p),level:p}),l&&(p==="owner"||p==="staff")&&(d==null?void 0:d.salesOrderId)===e&&co[lm(d.salesOrderStatusId??0).stepIndex]==="inTransit"&&s.jsx(WI,{children:s.jsx(Ml,{enabled:!0,shipment:{orderId:e,stage:"in_transit"},audience:"public",layout:"wide"})})]})},ZI=[{id:"on-account",status:"available"},{id:"stripe-card",status:"pending"}],YI=f.header`
  margin-bottom: 34px;
`,Iu=f.h3`
  font-family: ${j};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--v29-muted);
  margin: 40px 0 14px;
`,JI=f.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 16px;
`,XI=f.div`
  border-radius: 16px;
  border: 1px solid var(--v29-line-soft);
  background: var(--v29-card);
  box-shadow: var(--v29-card-shadow);
  padding: 22px 24px;
`,QI=f.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 10px;
`,eR=f.h4`
  font-family: ${j};
  font-size: 16px;
  font-weight: 700;
  color: var(--v29-text);
  margin: 0;
`,tR=f.p`
  font-family: ${j};
  font-size: 14px;
  line-height: 1.65;
  color: var(--v29-muted);
  margin: 0;
`,nR=f.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: 999px;
  font-family: ${j};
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

  ${({$status:t})=>t==="available"?"color: var(--v29-primary); background: color-mix(in srgb, var(--v29-primary) 10%, transparent);":"color: var(--v29-muted); background: var(--v29-line-soft);"}
`,rR=f.ol`
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: billing-step;
  display: grid;
  gap: 12px;
`,iR=f.li`
  display: flex;
  gap: 14px;
  align-items: flex-start;
  font-family: ${j};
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
`,sR=f.div`
  margin-top: 28px;
  border-radius: 12px;
  background: var(--v29-raised);
  padding: 18px 20px;
  font-family: ${j};
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--v29-muted);
  max-width: 78ch;

  strong {
    color: var(--v29-text);
    font-weight: 600;
  }
`,oR=()=>{const{t}=Z("portal");return s.jsxs(On,{children:[s.jsxs(YI,{children:[s.jsx(en,{children:t("common.eyebrow")}),s.jsx(Tn,{children:t("billing.title")}),s.jsx(tn,{children:t("billing.lead")})]}),s.jsx(Iu,{children:t("billing.methodsTitle")}),s.jsx(JI,{children:ZI.map(e=>s.jsxs(XI,{children:[s.jsxs(QI,{children:[s.jsx(eR,{children:t(`billing.methods.${e.id}.name`)}),s.jsx(nR,{$status:e.status,children:t(`billing.status.${e.status}`)})]}),s.jsx(tR,{children:t(`billing.methods.${e.id}.body`)})]},e.id))}),s.jsx(Iu,{children:t("billing.howTitle")}),s.jsx(rR,{children:["secure","intent","confirm","receipt"].map(e=>s.jsx(iR,{children:s.jsxs("span",{children:[s.jsx("strong",{children:t(`billing.how.${e}.title`)})," — ",t(`billing.how.${e}.body`)]})},e))}),s.jsxs(sR,{children:[s.jsx("strong",{children:t("billing.readinessTitle")})," ",t("billing.readinessBody")]})]})};class Xr extends Error{}Xr.prototype.name="InvalidTokenError";function aR(t){return decodeURIComponent(atob(t).replace(/(.)/g,(e,n)=>{let r=n.charCodeAt(0).toString(16).toUpperCase();return r.length<2&&(r="0"+r),"%"+r}))}function lR(t){let e=t.replace(/-/g,"+").replace(/_/g,"/");switch(e.length%4){case 0:break;case 2:e+="==";break;case 3:e+="=";break;default:throw new Error("base64 string is not of the correct length")}try{return aR(e)}catch{return atob(e)}}function cR(t,e){if(typeof t!="string")throw new Xr("Invalid token specified: must be a string");e||(e={});const n=e.header===!0?0:1,r=t.split(".")[n];if(typeof r!="string")throw new Xr(`Invalid token specified: missing part #${n+1}`);let i;try{i=lR(r)}catch(o){throw new Xr(`Invalid token specified: invalid base64 for part #${n+1} (${o.message})`)}try{return JSON.parse(i)}catch(o){throw new Xr(`Invalid token specified: invalid json for part #${n+1} (${o.message})`)}}const dR={name:"SenditGo"},Ru="portal-recaptcha-container",uR=f.div`
  display: flex;
  justify-content: center;
  padding-top: clamp(8px, 6vh, 64px);
`,hR=f.div`
  width: 100%;
  max-width: 440px;
  padding: 36px 32px 32px;
  border-radius: 16px;
  background: var(--v29-card);
  border: 1px solid var(--v29-line-soft);
  box-shadow: var(--v29-card-shadow);
`,pR=f.h1`
  font-family: ${at};
  font-style: italic;
  font-weight: 700;
  font-size: 28px;
  letter-spacing: 0.01em;
  line-height: 1.15;
  margin: 0 0 10px;
  color: var(--v29-text);
`,Cu=f.label`
  display: block;
  font-family: ${j};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--v29-muted);
  margin: 26px 0 8px;
`,Fl=`
  font-family: ${j};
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
`,fR=f.div`
  display: flex;
  gap: 10px;
`,mR=f.span`
  ${Fl};
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  color: var(--v29-muted);
  user-select: none;
`,gR=f.input`
  ${Fl};
  flex: 1;
  min-width: 0;
`,xR=f.input`
  ${Fl};
  width: 100%;
  text-align: center;
  font-size: 22px;
  letter-spacing: 0.45em;
  font-variant-numeric: tabular-nums;
`,Au=f.span`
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
`,Ou=f.button`
  width: 100%;
  margin-top: 26px;
  padding: 15px 30px;
  border: none;
  border-radius: 8px;
  background: var(--v29-primary);
  color: var(--v29-on-primary);
  font-family: ${at};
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
`,Pu=f.button`
  border: none;
  background: transparent;
  padding: 4px 6px;
  font-family: ${j};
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
`,yR=f.div`
  display: flex;
  justify-content: space-between;
  margin-top: 14px;
`,Nu=f.p`
  margin: 14px 0 0;
  font-family: ${j};
  font-size: 13.5px;
  color: var(--v29-danger);
`,vR=f.p`
  margin: 6px 0 0;
  font-family: ${j};
  font-size: 13.5px;
  color: var(--v29-muted);
`;f.div`
  margin-top: 18px;
  text-align: center;
`;const bR=()=>{var F;const{t}=Z(),e=Rr(),n=Ye(),r=ct(L=>L.login),i=ct(L=>L.token),[o,a]=S.useState("phone"),[l,c]=S.useState(""),[d,u]=S.useState(""),[h,p]=S.useState(!1),[m,x]=S.useState(null),y=S.useRef(null),k=S.useRef(null),_=vx((F=n.state)==null?void 0:F.from,"/portal/orders");S.useEffect(()=>{i&&e(_,{replace:!0})},[i]),S.useEffect(()=>()=>{var L;(L=y.current)==null||L.clear(),y.current=null},[]);const E=()=>`+61${l.replace(/[^\d]/g,"").replace(/^0/,"")}`,v=L=>{const z=cR(L.data.token),Y=Number.isFinite(z.exp)?z.exp-Math.floor(Date.now()/1e3):86400,he={maxAge:Math.max(60,Y),secure:!fs,sameSite:"strict"};gs("X-Token",L.data.token,he),gs("X-Refresh-Token",L.data.refresh,he),r({token:L.data.token,refresh:L.data.refresh,uid:z.uid,name:L.data.name||z.name||"",companyUid:z.companyUid,permission:L.data.permission??[]}),e(_,{replace:!0})},b=L=>{const z=L==null?void 0:L.code;return typeof z=="number"&&z>0?t(`statusCode:${z}`,t("portal:login.loginFailed")):t("portal:login.loginFailed")},I=async()=>{var z,M;if(x(null),l.replace(/[^\d]/g,"").length<8){x(t("portal:login.invalidPhone"));return}p(!0);try{(z=y.current)==null||z.clear(),y.current=new v1(js,Ru,{size:"invisible"}),k.current=await k1(js,E(),y.current),u(""),a("otp")}catch(Y){console.error("[portal login] send code failed",Y.code),x(t("portal:login.sendFailed")),(M=y.current)==null||M.clear(),y.current=null}finally{p(!1)}},C=async L=>{L.preventDefault(),await I()},D=async L=>{if(L.preventDefault(),x(null),d.replace(/[^\d]/g,"").length!==6){x(t("portal:login.invalidOtp"));return}if(!k.current){a("phone");return}p(!0);try{const M=await(await k.current.confirm(d)).user.getIdToken(),Y=await mT({token:M});v(Y)}catch(z){const M=z==null?void 0:z.code;x(typeof M=="string"?t("portal:login.otpFailed"):b(z))}finally{p(!1)}};return s.jsx(On,{children:s.jsx(uR,{children:s.jsxs(hR,{children:[s.jsx(en,{children:t("portal:common.eyebrow")}),s.jsx(pR,{children:t("portal:login.title",{brand:dR.name})}),s.jsx(tn,{children:t("portal:login.lead")}),o==="phone"?s.jsxs("form",{onSubmit:C,noValidate:!0,children:[s.jsx(Cu,{htmlFor:"portal-login-mobile",children:t("portal:login.mobileLabel")}),s.jsxs(fR,{children:[s.jsx(mR,{"aria-hidden":"true",children:"+61"}),s.jsx(gR,{id:"portal-login-mobile",type:"tel",inputMode:"tel",autoComplete:"tel",placeholder:t("portal:login.mobilePlaceholder"),value:l,onChange:L=>c(L.target.value)})]}),m&&s.jsx(Nu,{role:"alert",children:m}),s.jsxs(Ou,{type:"submit",disabled:h,"aria-busy":h,children:[h&&s.jsx(Au,{"aria-hidden":"true"}),t("portal:login.sendCode")]})]}):s.jsxs("form",{onSubmit:D,noValidate:!0,children:[s.jsx(Cu,{htmlFor:"portal-login-otp",children:t("portal:login.otpLabel")}),s.jsx(xR,{id:"portal-login-otp",type:"text",inputMode:"numeric",autoComplete:"one-time-code",maxLength:6,placeholder:"••••••",value:d,onChange:L=>u(L.target.value.replace(/[^\d]/g,""))}),s.jsx(vR,{children:t("portal:login.otpHint",{phone:E()})}),m&&s.jsx(Nu,{role:"alert",children:m}),s.jsxs(Ou,{type:"submit",disabled:h,"aria-busy":h,children:[h&&s.jsx(Au,{"aria-hidden":"true"}),t("portal:login.verify")]}),s.jsxs(yR,{children:[s.jsx(Pu,{type:"button",disabled:h,onClick:()=>{a("phone"),u(""),x(null)},children:t("portal:login.changeNumber")}),s.jsx(Pu,{type:"button",disabled:h,onClick:()=>{I()},children:t("portal:login.resend")})]})]}),fs,s.jsx("div",{id:Ru})]})})})},na=5,wR=[1,2,3,8,11,12,13,9,14,16],kR=f(Bn)`
  @media (max-width: 640px) {
    display: none;
  }
`,SR=f(zn)`
  tbody tr {
    cursor: pointer;
    transition: background 0.15s ease;
  }
  tbody tr:hover,
  tbody tr:focus-within {
    background: color-mix(in srgb, var(--v29-primary) 5%, transparent);
  }
`,Lu=f(Fe)`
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
`,ER=f.div`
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
`,cm=f.span`
  font-variant-numeric: tabular-nums;
`,$u=f(cm)`
  display: inline-block;
  min-width: 132px;
  white-space: nowrap;
`,jR=f.p`
  margin: 0;
  font-family: ${j};
  font-size: 13px;
  color: var(--v29-muted);
`,_R=f.div`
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
`,TR=f.div`
  display: flex;
  gap: 8px;
`,IR=f.button`
  border: none;
  background: transparent;
  min-height: 42px;
  padding: 0 10px;
  border-radius: var(--v29-radius-button);
  color: var(--v29-muted);
  font-family: ${j};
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
`,RR=f.div`
  display: none;

  @media (max-width: 640px) {
    display: grid;
  }
`,CR=f.article`
  display: grid;
  gap: 12px;
  padding: 16px 18px;
  border-bottom: 1px solid var(--v29-line-soft);
  font-family: ${j};
  cursor: pointer;
  transition: background 0.15s ease;

  &:hover,
  &:focus-within,
  &:active {
    background: color-mix(in srgb, var(--v29-primary) 5%, transparent);
  }
`,AR=f.div`
  display: grid;
  justify-items: start;
  gap: 8px;
  min-width: 0;
`,OR=f.div`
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
`,PR=f.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: var(--v29-muted);
  font-size: 13px;
`,NR=f.div`
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  margin-bottom: 18px;
  border-radius: 11px;
  background: var(--v29-raised);
  border: 1px solid var(--v29-line-soft);
`,Du=f.button`
  appearance: none;
  cursor: pointer;
  border: none;
  border-radius: 7px;
  padding: 9px 16px;
  font-family: ${j};
  font-size: 13.5px;
  font-weight: 600;
  white-space: nowrap;
  color: ${t=>t.$active?"var(--v29-primary)":"var(--v29-muted)"};
  background: ${t=>t.$active?"var(--v29-card)":"transparent"};
  box-shadow: ${t=>t.$active?"var(--v29-card-shadow)":"none"};
  transition: color 0.15s ease, background 0.15s ease;

  &:hover {
    color: ${t=>t.$active?"var(--v29-primary)":"var(--v29-text)"};
  }
  &:focus-visible {
    outline: 2px solid var(--v29-primary);
    outline-offset: 2px;
  }
`,LR=()=>{const{t}=Z(),[e,n]=qm(),[r,i]=S.useState({kind:"loading"}),o=Number(e.get("page")??"1"),a=Number.isFinite(o)&&o>0?Math.floor(o):1,l=e.get("q")??"",c=e.get("status")??"",d=c?Number(c):void 0,u=d!==void 0&&Number.isFinite(d)?d:void 0,[h,p]=S.useState(l),m=Rr(),x=Ye(),y=O=>({pathname:`/portal/orders/${O}`,search:x.search}),k=tf(),_=k!=="own",E=e.get("scope")==="company"?"company":"mine",v=_?E:"mine";S.useEffect(()=>{p(l)},[l]);const b=S.useCallback(()=>{i({kind:"loading"}),gT({page:a,limit:na,salesOrderStatusId:u,searchCol:l?1:void 0,content:l||void 0,sortCol:1,sort:!1,scope:v==="company"?k:"own"}).then(pe=>{i({kind:"ready",rows:pe.data.salesOrders??[],total:pe.data.total??0})}).catch(()=>{i({kind:"error"})})},[a,l,u,v,k]);S.useEffect(()=>{b()},[b]);const I=O=>{const pe=O.page??a,Ie=O.query??l,Ue=O.status??c,fe=O.tab??v,Be=new URLSearchParams;pe>1&&Be.set("page",String(pe)),Ie.trim()&&Be.set("q",Ie.trim()),Ue&&Be.set("status",Ue),fe==="company"&&Be.set("scope","company"),n(Be)},C=()=>{const O=h.trim();O!==l&&I({page:1,query:O})},D=O=>{O.preventDefault(),C()},F=()=>{p(""),I({page:1,query:"",status:""})},L=!!(l||c),z=(O,pe)=>{var Ie;O.defaultPrevented||O.metaKey||O.ctrlKey||O.shiftKey||O.altKey||(Ie=window.getSelection())!=null&&Ie.toString()||m(y(pe))},M=O=>{O!==v&&I({page:1,tab:O})},Y=S.useRef(null),ce=S.useRef(null),he=O=>{var Ie;if(!_||O.key!=="ArrowLeft"&&O.key!=="ArrowRight")return;O.preventDefault();const pe=v==="mine"?"company":"mine";M(pe),(Ie=(pe==="mine"?Y:ce).current)==null||Ie.focus()},de=r.kind==="ready"?r.total:0,oe=de===0?0:(a-1)*na+1,Ee=Math.min(a*na,de),be=a>1,Te=Ee<de;return s.jsxs(On,{children:[s.jsx(Pr,{children:s.jsxs("div",{children:[s.jsx(en,{children:t("portal:common.eyebrow")}),s.jsx(Tn,{id:"orders-heading",children:t("portal:orders.title")}),s.jsx(tn,{children:t("portal:orders.lead")})]})}),_&&s.jsxs(NR,{role:"tablist","aria-labelledby":"orders-heading",onKeyDown:he,children:[s.jsx(Du,{ref:Y,type:"button",role:"tab",id:"orders-tab-mine","aria-selected":v==="mine","aria-controls":"orders-panel",tabIndex:v==="mine"?0:-1,$active:v==="mine",onClick:()=>M("mine"),children:t("portal:admin.scopeOwn")}),s.jsx(Du,{ref:ce,type:"button",role:"tab",id:"orders-tab-company","aria-selected":v==="company","aria-controls":"orders-panel",tabIndex:v==="company"?0:-1,$active:v==="company",onClick:()=>M("company"),children:t("portal:admin.scopeCompany")})]}),s.jsxs(ae,{id:"orders-panel",role:_?"tabpanel":void 0,"aria-labelledby":_?v==="mine"?"orders-tab-mine":"orders-tab-company":void 0,children:[s.jsx("form",{onSubmit:D,children:s.jsxs(lj,{children:[s.jsxs(Ae,{children:[t("portal:orders.searchLabel"),s.jsx(We,{type:"search",inputMode:"search",value:h,placeholder:t("portal:orders.searchPlaceholder"),onChange:O=>p(O.target.value),onBlur:C})]}),s.jsxs(Ae,{children:[t("portal:orders.statusLabel"),s.jsxs(jf,{value:c,onChange:O=>I({page:1,status:O.target.value}),children:[s.jsx("option",{value:"",children:t("portal:orders.allStatuses")}),wR.map(O=>s.jsx("option",{value:O,children:t(`salesOrderStatusId:${O}`,String(O))},O))]})]}),L&&s.jsx(IR,{type:"button",onClick:F,children:t("portal:orders.clearFilters")})]})}),r.kind==="loading"&&s.jsxs("div",{"aria-busy":"true","aria-label":t("common:loading"),children:[s.jsx(rt,{}),s.jsx(rt,{}),s.jsx(rt,{})]}),r.kind==="error"&&s.jsxs(Qe,{role:"alert",children:[t("portal:orders.loadFailed"),s.jsx("br",{}),s.jsx(ke,{onClick:b,children:t("common:retry")})]}),r.kind==="ready"&&r.rows.length===0&&s.jsx(Qe,{children:l||c?s.jsxs(s.Fragment,{children:[t("portal:orders.emptyFiltered"),s.jsx(ke,{type:"button",onClick:F,children:t("portal:orders.clearFilters")})]}):t("portal:orders.empty")}),r.kind==="ready"&&r.rows.length>0&&s.jsxs(s.Fragment,{children:[s.jsx(kR,{children:s.jsxs(SR,{children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col",children:t("portal:orders.colOrderId")}),s.jsx("th",{scope:"col",children:t("portal:orders.colRoute")}),s.jsx("th",{scope:"col",children:t("portal:orders.colCreated")}),s.jsx("th",{scope:"col",children:t("portal:orders.colPackages")}),s.jsx("th",{scope:"col",children:t("portal:orders.colStatus")})]})}),s.jsx("tbody",{children:r.rows.map(O=>s.jsxs("tr",{onClick:pe=>z(pe,O.salesOrderId),children:[s.jsx("td",{children:s.jsx(Lu,{to:y(O.salesOrderId),children:O.salesOrderId})}),s.jsx("td",{children:s.jsxs(ER,{title:`${O.pickup} → ${O.delivery}`,"aria-label":`${O.pickup} ${t("portal:orders.routeTo")} ${O.delivery}`,children:[s.jsx("span",{"aria-hidden":"true",children:O.pickup}),s.jsxs("span",{"aria-hidden":"true",children:["→ ",O.delivery]})]})}),s.jsx("td",{children:s.jsx($u,{children:O.createdTime})}),s.jsx("td",{children:s.jsx(cm,{children:O.packages})}),s.jsx("td",{children:s.jsx(Fs,{statusId:O.salesOrderStatusId})})]},O.salesOrderId))})]})}),s.jsx(RR,{children:r.rows.map(O=>s.jsxs(CR,{onClick:pe=>z(pe,O.salesOrderId),children:[s.jsxs(AR,{children:[s.jsx(Lu,{to:y(O.salesOrderId),children:O.salesOrderId}),s.jsx(Fs,{statusId:O.salesOrderStatusId})]}),s.jsxs(OR,{"aria-label":`${O.pickup} ${t("portal:orders.routeTo")} ${O.delivery}`,children:[s.jsx("span",{"aria-hidden":"true",children:O.pickup}),s.jsxs("span",{"aria-hidden":"true",children:["→ ",O.delivery]})]}),s.jsxs(PR,{children:[s.jsx($u,{children:O.createdTime}),s.jsxs("span",{children:[O.packages," ",t("portal:orders.packageAbbrev")]})]})]},O.salesOrderId))})]}),r.kind==="ready"&&r.rows.length>0&&s.jsxs(_R,{children:[s.jsx(jR,{children:t("portal:orders.showingRange",{from:oe,to:Ee,total:de})}),s.jsxs(TR,{children:[s.jsx(ke,{type:"button",disabled:!be,onClick:()=>I({page:a-1}),children:t("portal:orders.prevPage")}),s.jsx(ke,{type:"button",disabled:!Te,onClick:()=>I({page:a+1}),children:t("portal:orders.nextPage")})]})]})]})]})},$R=[{id:"orders",labelKey:"portal:admin.groupOrders",codes:Object.values(me)},{id:"users",labelKey:"portal:admin.groupUsers",codes:[re.USER_LIST,re.USER_ADD,re.USER_EDIT,re.USER_SUSPEND]},{id:"roles",labelKey:"portal:admin.groupRoles",codes:[re.ROLE_LIST,re.ROLE_ADD,re.ROLE_EDIT,re.ROLE_DELETE]}],DR=f.form`
  display: grid;
  gap: 18px;
`,MR=f.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 18px;
`,FR=f.fieldset`
  margin: 0;
  padding: 0;
  border: none;
  display: grid;
  gap: 2px;
  align-content: start;
`,UR=f.legend`
  padding: 0 0 8px;
  font-family: ${j};
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--v29-muted);
`,BR=f(Fe)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: ${j};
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
`,Mu=()=>{const{t}=Z(),e=Rr(),{roleId:n}=Ja(),r=n!==void 0,[i,o]=S.useState(r?{kind:"loading"}:{kind:"ready",role:null}),[a,l]=S.useState(""),[c,d]=S.useState(new Set),[u,h]=S.useState(!1),[p,m]=S.useState(null),x=S.useRef(0),y=S.useCallback(()=>{if(!r)return;const E=++x.current;o({kind:"loading"}),Vf().then(v=>{if(x.current!==E)return;const b=v.data.roles.find(I=>I.roleId===Number(n));if(!b){o({kind:"not-found"});return}if(b.isSystem){o({kind:"locked"});return}l(b.roleName),d(new Set(b.permissions)),o({kind:"ready",role:b})}).catch(()=>{x.current===E&&o({kind:"error"})})},[r,n]);S.useEffect(()=>{y()},[y]),S.useEffect(()=>{r||(l(""),d(new Set),o({kind:"ready",role:null}),m(null))},[r]);const k=E=>{d(v=>{const b=new Set(v);return b.has(E)?b.delete(E):b.add(E),b}),m(null)},_=E=>{if(E.preventDefault(),!a.trim()||c.size===0){m(t("portal:admin.roleFormRequired"));return}h(!0),m(null);const v={roleName:a.trim(),permissions:Array.from(c)};(r?vT(Number(n),v):yT(v)).then(()=>e("/portal/admin/users")).catch(()=>{m(t("portal:admin.roleFormSaveFailed")),h(!1)})};return s.jsxs(On,{children:[s.jsxs(Pr,{children:[s.jsxs("div",{children:[s.jsx(en,{children:t("portal:common.eyebrow")}),s.jsx(Tn,{children:t(r?"portal:admin.roleFormEditTitle":"portal:admin.roleFormCreateTitle")}),s.jsx(tn,{children:t("portal:admin.roleFormLead")})]}),s.jsxs(BR,{to:"/portal/admin/users",children:[s.jsx(Xa,{"aria-hidden":"true"}),t("portal:admin.backToAdmin")]})]}),i.kind==="loading"&&s.jsx(ae,{children:s.jsx(Qe,{"aria-busy":"true",children:t("common:loading")})}),i.kind==="error"&&s.jsx(ae,{children:s.jsxs(Qe,{role:"alert",children:[t("portal:admin.roleFormLoadFailed"),s.jsx(ke,{type:"button",onClick:y,children:t("common:retry")})]})}),i.kind==="not-found"&&s.jsx(ae,{children:s.jsx(Qe,{children:t("portal:admin.roleFormNotFound")})}),i.kind==="locked"&&s.jsx(ae,{children:s.jsx(Qe,{children:t("portal:admin.roleFormSystem")})}),i.kind==="ready"&&s.jsxs(DR,{onSubmit:_,children:[s.jsx(ae,{children:s.jsx(ye,{children:s.jsxs(Ae,{children:[s.jsxs("span",{children:[t("portal:admin.roleName"),s.jsx(Tt,{children:"*"})]}),s.jsx(We,{"aria-required":"true",value:a,onChange:E=>{l(E.target.value),m(null)}})]})})}),s.jsx(ae,{children:s.jsxs(ye,{children:[s.jsx(Le,{children:t("portal:admin.permissions")}),s.jsx(MR,{children:$R.map(E=>s.jsxs(FR,{children:[s.jsx(UR,{children:t(E.labelKey)}),E.codes.map(v=>s.jsxs(dj,{children:[s.jsx("input",{type:"checkbox",checked:c.has(v),onChange:()=>k(v)}),t(`portal:permissions.${v}`,v)]},v))]},E.id))})]})}),s.jsxs(ii,{children:[s.jsx(ke,{as:Fe,to:"/portal/admin/users",children:t("common:cancel")}),s.jsxs(vn,{type:"submit",disabled:u,children:[s.jsx(ig,{"aria-hidden":"true"}),t(r?"portal:admin.saveChanges":"portal:admin.createRole")]})]}),p&&s.jsx(Xe,{$danger:!0,role:"alert",children:p})]})]})},zR=hh(),HR=[me.LIST,me.ADD,me.IMPORT,me.LIST_ALL,re.USER_LIST,re.USER_ADD,re.USER_EDIT,re.USER_SUSPEND],VR=[me.LIST,me.ADD,me.LIST_SUB],WR=[me.LIST,me.LIST_OWN],Ha=[{id:"owner",nameKey:"portal:roles.owner.name",descriptionKey:"portal:roles.owner.desc",permissions:zR,scope:"all"},{id:"manager",nameKey:"portal:roles.manager.name",descriptionKey:"portal:roles.manager.desc",permissions:HR,scope:"all"},{id:"staff",nameKey:"portal:roles.staff.name",descriptionKey:"portal:roles.staff.desc",permissions:VR,scope:"sub"},{id:"viewer",nameKey:"portal:roles.viewer.name",descriptionKey:"portal:roles.viewer.desc",permissions:WR,scope:"own"}],Ul=[{id:"viewOrders",labelKey:"portal:roles.capabilities.viewOrders",group:"orders",codes:[me.LIST]},{id:"createOrders",labelKey:"portal:roles.capabilities.createOrders",group:"orders",codes:[me.ADD]},{id:"importOrders",labelKey:"portal:roles.capabilities.importOrders",group:"orders",codes:[me.IMPORT]},{id:"companyOrders",labelKey:"portal:roles.capabilities.companyOrders",group:"orders",codes:[me.LIST_ALL,me.LIST_SUB]},{id:"inviteMembers",labelKey:"portal:roles.capabilities.inviteMembers",group:"team",codes:[re.USER_ADD]},{id:"suspendMembers",labelKey:"portal:roles.capabilities.suspendMembers",group:"team",codes:[re.USER_SUSPEND]},{id:"manageRoles",labelKey:"portal:roles.capabilities.manageRoles",group:"team",codes:[re.ROLE_ADD,re.ROLE_EDIT,re.ROLE_DELETE]}],qR=(t,e)=>e.codes.some(n=>t.permissions.includes(n)),KR=[re.ROLE_ADD,re.ROLE_EDIT,re.ROLE_DELETE],Va=t=>!!t&&KR.some(e=>t.permissions.includes(e)),dm=t=>t.statusId===void 0||t.statusId===1,Wa=(t,e)=>t.find(n=>n.roleId===e),GR=(t,e,n)=>t.filter(r=>r.uid!==n&&dm(r)&&Va(Wa(e,r.roleId))).length,Fu=(t,e,n,r)=>{const i=e.roleId??t.roleId,o=e.statusId??t.statusId??1,a=dm(t)&&Va(Wa(r,t.roleId)),l=o===1&&Va(Wa(r,i));return a&&!l&&GR(n,r,t.uid)===0},Uu=t=>!!t&&typeof t=="object"&&t.reason==="lastOwner",ZR=(t,e)=>Ul.filter(n=>n.codes.some(r=>t.includes(r))&&!n.codes.some(r=>e.includes(r))),YR=t=>t.length===0?"":t.length===1?t[0]:`${t.slice(0,-1).join(", ")} and ${t[t.length-1]}`,JR=t=>!!t.isSystem,XR=(t,e)=>e.codes.some(n=>t.includes(n)),QR=(t,e)=>t.length===e.length&&t.every(n=>e.includes(n)),Bu=t=>Ha.find(e=>QR(e.permissions,t)),Bl="/api/company/rbac/invites",eC=()=>se.get(Bl).then(Et(St.ApiInviteListResponse,"getInviteList")),zu=t=>se.post(Bl,t).then(Et(St.ApiInvite,"postInvite")),Hu=t=>se.delete(`${Bl}/${t}`),tC=f.div`
  display: grid;
  gap: 8px;
`,nC=f.details`
  font-family: ${j};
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
`,rC=f.ul`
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
`,iC=f.span`
  display: inline-flex;
  color: ${t=>t.$active?"var(--v29-primary)":"var(--v29-muted)"};

  svg {
    width: 16px;
    height: 16px;
  }
`,sC=f.div`
  margin-top: 26px;
  padding-top: 22px;
  border-top: 1px solid var(--v29-line-soft);
`,ra=({value:t,onChange:e,roleOptions:n,placeholder:r,ariaLabel:i,ariaRequired:o})=>{const{t:a}=Z(),l=n.find(u=>String(u.roleId)===t),c=l?Bu(l.permissions):void 0,d=l?Ul.filter(u=>XR(l.permissions,u)):[];return s.jsxs(tC,{children:[s.jsxs(jf,{"aria-label":i,"aria-required":o,value:t,onChange:u=>e(u.target.value),children:[r&&s.jsx("option",{value:"",children:r}),n.map(u=>{const h=Bu(u.permissions);return s.jsx("option",{value:u.roleId,children:h?a(h.nameKey):u.roleName},u.roleId)})]}),l&&s.jsxs(s.Fragment,{children:[c&&s.jsx(Xe,{children:a(c.descriptionKey)}),s.jsxs(nC,{children:[s.jsx("summary",{children:a("portal:admin.permissions")}),s.jsx(rC,{children:d.map(u=>s.jsxs("li",{children:[s.jsx(Vs,{"aria-hidden":"true"}),a(u.labelKey)]},u.id))})]})]})]})},oC=f.div`
  display: grid;
  gap: 18px;
`,Vu=f.div`
  display: grid;
  grid-template-columns: ${t=>t.$single?"1fr":"minmax(0, 1.3fr) minmax(280px, 0.7fr)"};
  gap: 18px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`,Wu=f.form`
  display: grid;
  gap: 14px;
`,aC=f.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`,qa=f.span`
  display: inline-flex;
  align-items: center;
  min-height: 28px;
  padding: 5px 9px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--v29-primary) 9%, transparent);
  color: var(--v29-primary);
  font-family: ${j};
  font-size: 12px;
  font-weight: 700;
`,Ki=f(qa)`
  background: var(--v29-line-soft);
  color: var(--v29-muted);
`,ia=f.div`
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
`,lC=f.div`
  display: flex;
  gap: 8px;
`,cC=f.span`
  display: inline-flex;
  align-items: center;
  min-height: 42px;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid var(--v29-line-soft);
  background: var(--v29-raised);
  color: var(--v29-muted);
  font-family: ${j};
  font-size: 14px;
  user-select: none;
`,dC=new Intl.DateTimeFormat("en-AU",{day:"numeric",month:"short",year:"numeric"}),uC=t=>{const e=new Date(t);return Number.isNaN(e.getTime())?t:dC.format(e)},hC=()=>{const{t}=Z(),e=ct(T=>T.uid),n=Ht(re.USER_ADD),r=Ht(re.USER_EDIT),i=Ht(re.USER_SUSPEND),o=Ht(re.ROLE_LIST),a=Ht(re.ROLE_ADD),l=Ht(re.ROLE_EDIT),c=Ht(re.ROLE_DELETE),d=o||n||r||i,[u,h]=S.useState({kind:"loading"}),[p,m]=S.useState({kind:"loading"}),[x,y]=S.useState({name:"",email:"",roleId:""}),[k,_]=S.useState(!1),[E,v]=S.useState(null),[b,I]=S.useState(null),[C,D]=S.useState(""),[F,L]=S.useState(!1),[z,M]=S.useState(null),[Y,ce]=S.useState(null),[he,de]=S.useState(null),[oe,Ee]=S.useState(null),[be,Te]=S.useState(!1),[O,pe]=S.useState(null),[Ie,Ue]=S.useState({kind:"loading"}),[fe,Be]=S.useState({mobile:"",roleId:""}),[$t,rn]=S.useState(!1),[sn,jt]=S.useState(null),[ne,Ne]=S.useState(null),[He,Dt]=S.useState(null),on=S.useRef(0),an=S.useRef(0),ir=S.useRef(0),ln=S.useCallback(()=>{const T=++on.current;h({kind:"loading"}),wT().then(Q=>{on.current===T&&h({kind:"ready",users:Q.data.users})}).catch(()=>{on.current===T&&h({kind:"error"})})},[]),Re=S.useCallback(()=>{const T=++an.current;m({kind:"loading"}),Vf().then(Q=>{an.current===T&&m({kind:"ready",roles:Q.data.roles})}).catch(()=>{an.current===T&&m({kind:"error"})})},[]),Ve=S.useCallback(()=>{const T=++ir.current;Ue({kind:"loading"}),eC().then(Q=>{ir.current===T&&Ue({kind:"ready",invites:Q.data.invites})}).catch(()=>{ir.current===T&&Ue({kind:"error"})})},[]);S.useEffect(()=>{ln()},[ln]),S.useEffect(()=>{d&&Re()},[d,Re]),S.useEffect(()=>{Ve()},[Ve]);const nt=p.kind==="ready"?p.roles:[],Nr=T=>Q=>{y(Ce=>({...Ce,[T]:Q.target.value})),v(null)},Lr=T=>{y(Q=>({...Q,roleId:T})),v(null)},ut=T=>{T.preventDefault();const Q=Number(x.roleId);if(!x.name.trim()||!Q){v({kind:"error",text:t("portal:admin.addUserRequired")});return}_(!0),v(null),kT({name:x.name.trim(),email:x.email.trim(),roleId:Q}).then(Ce=>{v({kind:"success",text:t("portal:admin.addUserSuccess",{name:Ce.data.name})}),y({name:"",email:"",roleId:""}),ln(),d&&Re()}).catch(()=>v({kind:"error",text:t("portal:admin.addUserFailed")})).finally(()=>_(!1))},J=T=>{I(T.uid),D(String(T.roleId)),M(null),ce(null)},De=(T,Q)=>{L(!0),au({uid:T.uid,roleId:Q}).then(Ce=>{M({kind:"success",text:t("portal:admin.userUpdated",{name:Ce.data.name,role:Ce.data.roleName})}),I(null),ce(null),ln(),d&&Re()}).catch(Ce=>M({kind:"error",text:Uu(Ce)?t("portal:admin.lastOwnerBlock"):t("portal:admin.userUpdateFailed")})).finally(()=>L(!1))},Mt=T=>{const Q=Number(C);if(!Q){M({kind:"error",text:t("portal:admin.rolesUnavailable")});return}const Ce=p.kind==="ready"?p.roles:[],Dr=u.kind==="ready"?u.users:[];if(Fu(T,{roleId:Q},Dr,Ce)){M({kind:"error",text:t("portal:admin.lastOwnerBlock")});return}const Mr=T.uid===e,km=(Y==null?void 0:Y.uid)===T.uid;if(Mr&&!km&&Q!==T.roleId){const ho=Ce.find(Fr=>Fr.roleId===T.roleId),po=Ce.find(Fr=>Fr.roleId===Q),Vl=ZR((ho==null?void 0:ho.permissions)??[],(po==null?void 0:po.permissions)??[]);if(Vl.length>0){ce({uid:T.uid,message:t("portal:admin.selfDemoteConfirm",{capabilities:YR(Vl.map(Fr=>t(Fr.labelKey)))})});return}}De(T,Q)},ht=T=>T.statusId===void 0||T.statusId===1,$r=T=>{const Q=ht(T)?2:1,Ce=p.kind==="ready"?p.roles:[],Dr=u.kind==="ready"?u.users:[];if(Fu(T,{statusId:Q},Dr,Ce)){M({kind:"error",text:t("portal:admin.lastOwnerBlock")});return}de(T.uid),au({uid:T.uid,statusId:Q}).then(()=>{M(null),ln()}).catch(Mr=>M({kind:"error",text:Uu(Mr)?t("portal:admin.lastOwnerBlock"):t("portal:admin.userUpdateFailed")})).finally(()=>de(null))},uo=T=>{T.preventDefault();const Q=Number(fe.roleId),Ce=fe.mobile.replace(/[^\d]/g,"");if(!Ce||!Q){jt({kind:"error",text:t("portal:admin.inviteRequired","Enter a mobile number and pick a role.")});return}const Dr=`+61${Ce.replace(/^0/,"")}`;rn(!0),jt(null),zu({phone:Dr,roleId:Q}).then(Mr=>{jt({kind:"success",text:t("portal:admin.inviteSentNotice",{phone:Mr.data.phone,defaultValue:"Invite sent to {{phone}}."})}),Be({mobile:"",roleId:""}),Ve()}).catch(()=>jt({kind:"error",text:t("portal:admin.inviteSendFailed","We couldn't send that invite. Try again.")})).finally(()=>rn(!1))},Pn=T=>{Dt(T.id),Ne(null),zu({phone:T.phone,roleId:T.roleId}).then(()=>Hu(T.id)).then(()=>{Ne(null),Ve()}).catch(()=>Ne({kind:"error",text:t("portal:admin.inviteResendFailed","We couldn't resend that invite. Try again.")})).finally(()=>Dt(null))},xm=T=>{Dt(T.id),Ne(null),Hu(T.id).then(()=>{Ne(null),Ve()}).catch(()=>Ne({kind:"error",text:t("portal:admin.inviteRevokeFailed","We couldn't revoke that invite. Try again.")})).finally(()=>Dt(null))},ym=T=>{if(pe(null),T.memberCount>0){Ee({roleId:T.roleId,kind:"blocked",memberCount:T.memberCount});return}Ee({roleId:T.roleId,kind:"confirm"})},vm=T=>{Te(!0),bT(T.roleId).then(()=>{pe({kind:"success",text:t("portal:admin.roleDeleted")}),Ee(null),Re()}).catch(()=>pe({kind:"error",text:t("portal:admin.deleteFailed")})).finally(()=>Te(!1))},bm=r||i?5:4,wm=n?5:4;return s.jsxs(On,{children:[s.jsx(Pr,{children:s.jsxs("div",{children:[s.jsx(en,{children:t("portal:common.eyebrow")}),s.jsx(Tn,{children:t("portal:admin.title")}),s.jsx(tn,{children:t("portal:admin.lead")})]})}),s.jsxs(oC,{children:[s.jsxs(Vu,{$single:!n,children:[s.jsx(ae,{children:s.jsxs(ye,{children:[s.jsx(Le,{children:t("portal:admin.usersTitle")}),u.kind==="loading"&&s.jsxs("div",{"aria-busy":"true","aria-label":t("common:loading"),children:[s.jsx(rt,{}),s.jsx(rt,{}),s.jsx(rt,{})]}),u.kind==="error"&&s.jsxs(Qe,{role:"alert",children:[t("portal:admin.usersLoadFailed"),s.jsx(ke,{type:"button",onClick:ln,children:t("common:retry")})]}),u.kind==="ready"&&u.users.length===0&&s.jsx(Qe,{children:t("portal:admin.usersEmpty")}),u.kind==="ready"&&u.users.length>0&&s.jsx(Bn,{children:s.jsxs(zn,{children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col",children:t("portal:admin.name")}),s.jsx("th",{scope:"col",children:t("portal:admin.email")}),s.jsx("th",{scope:"col",children:t("portal:admin.role")}),s.jsx("th",{scope:"col",children:t("portal:admin.status")}),(r||i)&&s.jsx("th",{scope:"col",children:t("portal:admin.actions")})]})}),s.jsxs("tbody",{children:[u.users.map(T=>s.jsxs("tr",{children:[s.jsxs("td",{children:[T.name," ",T.uid===e&&s.jsx(Ki,{children:t("portal:admin.you")})]}),s.jsx("td",{children:T.email||"-"}),s.jsx("td",{children:b===T.uid?s.jsx(ra,{ariaLabel:t("portal:admin.role"),value:C,onChange:Q=>{D(Q),ce(null),M(null)},roleOptions:nt}):T.roleName||"-"}),s.jsx("td",{children:ht(T)?s.jsx(qa,{children:t("portal:admin.active")}):s.jsx(Ki,{children:t("portal:admin.suspended")})}),(r||i)&&s.jsx("td",{children:s.jsx(ia,{children:b===T.uid?s.jsxs(s.Fragment,{children:[(Y==null?void 0:Y.uid)===T.uid&&s.jsx(Xe,{$danger:!0,role:"alert",children:Y.message}),(Y==null?void 0:Y.uid)===T.uid?s.jsx(Gr,{type:"button",disabled:F,onClick:()=>Mt(T),children:t("portal:admin.saveUser")}):s.jsx(vn,{type:"button",disabled:F,onClick:()=>Mt(T),children:t("portal:admin.saveUser")}),s.jsx(ke,{type:"button",disabled:F,onClick:()=>{I(null),ce(null)},children:t("common:cancel")})]}):s.jsxs(s.Fragment,{children:[r&&s.jsx(ke,{type:"button",onClick:()=>J(T),children:t("portal:admin.editUser")}),i&&(ht(T)?s.jsx(Gr,{type:"button",disabled:he===T.uid,onClick:()=>$r(T),children:t("portal:admin.suspend")}):s.jsx(ke,{type:"button",disabled:he===T.uid,onClick:()=>$r(T),children:t("portal:admin.reactivate")}))]})})})]},T.uid)),z&&s.jsx("tr",{children:s.jsx("td",{colSpan:bm,children:s.jsx(Xe,{$danger:z.kind==="error",role:z.kind==="error"?"alert":"status",children:z.text})})})]})]})})]})}),n&&s.jsx(ae,{children:s.jsxs(ye,{children:[s.jsx(Le,{children:t("portal:admin.addUserTitle")}),s.jsxs(Wu,{onSubmit:ut,children:[s.jsxs(Ae,{children:[s.jsxs("span",{children:[t("portal:admin.name"),s.jsx(Tt,{children:"*"})]}),s.jsx(We,{"aria-required":"true",value:x.name,onChange:Nr("name")})]}),s.jsxs(Ae,{children:[t("portal:admin.email"),s.jsx(We,{inputMode:"email",type:"email",value:x.email,onChange:Nr("email")})]}),s.jsxs(Ae,{children:[s.jsxs("span",{children:[t("portal:admin.role"),s.jsx(Tt,{children:"*"})]}),s.jsx(ra,{ariaRequired:!0,value:x.roleId,onChange:Lr,roleOptions:nt,placeholder:t("portal:admin.selectRole")})]}),p.kind==="error"&&s.jsxs(Xe,{$danger:!0,role:"alert",children:[t("portal:admin.rolesUnavailable")," ",s.jsx(ke,{type:"button",onClick:Re,children:t("common:retry")})]}),s.jsx(ii,{children:s.jsxs(vn,{type:"submit",disabled:k,children:[s.jsx(Gl,{"aria-hidden":"true"}),t("portal:admin.addUser")]})}),E&&s.jsx(Xe,{$danger:E.kind==="error",role:E.kind==="error"?"alert":"status",children:E.text})]})]})})]}),s.jsxs(Vu,{$single:!n,children:[s.jsx(ae,{children:s.jsxs(ye,{children:[s.jsxs(Le,{children:[s.jsx(lg,{"aria-hidden":"true"}),t("portal:admin.pending")]}),Ie.kind==="loading"&&s.jsxs("div",{"aria-busy":"true","aria-label":t("common:loading"),children:[s.jsx(rt,{}),s.jsx(rt,{})]}),Ie.kind==="error"&&s.jsxs(Qe,{role:"alert",children:[t("portal:admin.invitesLoadFailed","We couldn't load invites."),s.jsx(ke,{type:"button",onClick:Ve,children:t("common:retry")})]}),Ie.kind==="ready"&&Ie.invites.length===0&&s.jsx(Qe,{children:t("portal:admin.invitesEmpty","No pending invites.")}),Ie.kind==="ready"&&Ie.invites.length>0&&s.jsx(Bn,{children:s.jsxs(zn,{children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col",children:t("portal:admin.invitePhone")}),s.jsx("th",{scope:"col",children:t("portal:admin.role")}),s.jsx("th",{scope:"col",children:t("portal:admin.status")}),s.jsx("th",{scope:"col",children:t("portal:admin.expiresOn","Expires")}),n&&s.jsx("th",{scope:"col",children:t("portal:admin.actions")})]})}),s.jsxs("tbody",{children:[Ie.invites.map(T=>s.jsxs("tr",{children:[s.jsx("td",{children:T.phone}),s.jsx("td",{children:T.roleName||"-"}),s.jsx("td",{children:s.jsx(Ki,{children:t("portal:admin.pending")})}),s.jsx("td",{children:uC(T.expiresAt)}),n&&s.jsx("td",{children:s.jsxs(ia,{children:[s.jsx(ke,{type:"button",disabled:He===T.id,onClick:()=>Pn(T),children:t("portal:admin.resend")}),s.jsx(Gr,{type:"button",disabled:He===T.id,onClick:()=>xm(T),children:t("portal:admin.revoke")})]})})]},T.id)),ne&&s.jsx("tr",{children:s.jsx("td",{colSpan:wm,children:s.jsx(Xe,{$danger:ne.kind==="error",role:ne.kind==="error"?"alert":"status",children:ne.text})})})]})]})})]})}),n&&s.jsx(ae,{children:s.jsxs(ye,{children:[s.jsx(Le,{children:t("portal:admin.inviteSectionTitle","Invite by Phone")}),s.jsxs(Wu,{onSubmit:uo,children:[s.jsxs(Ae,{children:[s.jsxs("span",{children:[t("portal:admin.invitePhone"),s.jsx(Tt,{children:"*"})]}),s.jsxs(lC,{children:[s.jsx(cC,{"aria-hidden":"true",children:"+61"}),s.jsx(We,{type:"tel",inputMode:"tel",autoComplete:"tel","aria-required":"true",value:fe.mobile,onChange:T=>{Be(Q=>({...Q,mobile:T.target.value})),jt(null)}})]})]}),s.jsxs(Ae,{children:[s.jsxs("span",{children:[t("portal:admin.role"),s.jsx(Tt,{children:"*"})]}),s.jsx(ra,{ariaRequired:!0,value:fe.roleId,onChange:T=>{Be(Q=>({...Q,roleId:T})),jt(null)},roleOptions:nt,placeholder:t("portal:admin.selectRole")})]}),p.kind==="error"&&s.jsxs(Xe,{$danger:!0,role:"alert",children:[t("portal:admin.rolesUnavailable")," ",s.jsx(ke,{type:"button",onClick:Re,children:t("common:retry")})]}),s.jsx(ii,{children:s.jsxs(vn,{type:"submit",disabled:$t,children:[s.jsx(Gl,{"aria-hidden":"true"}),t("portal:admin.sendInvite","Send Invite")]})}),sn&&s.jsx(Xe,{$danger:sn.kind==="error",role:sn.kind==="error"?"alert":"status",children:sn.text})]})]})})]}),o&&s.jsx(ae,{children:s.jsxs(ye,{children:[s.jsxs(Le,{children:[s.jsx(og,{"aria-hidden":"true"}),t("portal:admin.rolesTitle")]}),p.kind==="loading"&&s.jsxs("div",{"aria-busy":"true","aria-label":t("common:loading"),children:[s.jsx(rt,{}),s.jsx(rt,{})]}),p.kind==="error"&&s.jsxs(Qe,{role:"alert",children:[t("portal:admin.rolesLoadFailed"),s.jsx(ke,{type:"button",onClick:Re,children:t("common:retry")})]}),p.kind==="ready"&&p.roles.length===0&&s.jsx(Qe,{children:t("portal:admin.rolesEmpty")}),p.kind==="ready"&&p.roles.length>0&&s.jsx(Bn,{children:s.jsxs(zn,{children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col",children:t("portal:admin.role")}),s.jsx("th",{scope:"col",children:t("portal:admin.permissions")}),s.jsx("th",{scope:"col",children:t("portal:admin.members")}),(l||c)&&s.jsx("th",{scope:"col",children:t("portal:admin.actions")})]})}),s.jsx("tbody",{children:p.roles.map(T=>s.jsxs("tr",{children:[s.jsxs("td",{children:[T.roleName," ",T.isSystem&&s.jsx(Ki,{children:t("portal:admin.systemRole")})]}),s.jsx("td",{children:s.jsx(aC,{children:T.permissions.map(Q=>s.jsx(qa,{children:t(`portal:permissions.${Q}`,Q)},Q))})}),s.jsx("td",{children:T.memberCount}),(l||c)&&s.jsx("td",{children:JR(T)?null:s.jsx(ia,{children:(oe==null?void 0:oe.roleId)===T.roleId&&oe.kind==="confirm"?s.jsxs(s.Fragment,{children:[s.jsx(Xe,{$danger:!0,children:t("portal:admin.deleteConfirm")}),s.jsx(Gr,{type:"button",disabled:be,onClick:()=>vm(T),children:t("portal:admin.confirmDelete")}),s.jsx(ke,{type:"button",disabled:be,onClick:()=>Ee(null),children:t("common:cancel")})]}):s.jsxs(s.Fragment,{children:[l&&s.jsx(ke,{as:Fe,to:`/portal/admin/roles/${T.roleId}`,children:t("portal:admin.editRole")}),c&&s.jsx(Gr,{type:"button",onClick:()=>ym(T),children:t("portal:admin.deleteRole")}),(oe==null?void 0:oe.roleId)===T.roleId&&oe.kind==="blocked"&&s.jsx(Xe,{$danger:!0,role:"alert",children:t("portal:admin.deleteBlocked",{count:oe.memberCount})})]})})})]},T.roleId))})]})}),s.jsxs(sC,{children:[s.jsx(Le,{children:t("portal:admin.permissions")}),s.jsx(Bn,{children:s.jsxs(zn,{children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col"}),Ha.map(T=>s.jsx("th",{scope:"col",children:t(T.nameKey)},T.id))]})}),s.jsx("tbody",{children:Ul.map(T=>s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:t(T.labelKey)}),Ha.map(Q=>{const Ce=qR(Q,T);return s.jsx("td",{children:s.jsx(iC,{$active:Ce,children:Ce?s.jsx(Vs,{"aria-hidden":"true"}):s.jsx("span",{"aria-hidden":"true",children:"–"})})},Q.id)})]},T.id))})]})})]}),O&&s.jsx(Xe,{$danger:O.kind==="error",role:O.kind==="error"?"alert":"status",children:O.text}),a&&s.jsx(ii,{children:s.jsxs(vn,{as:Fe,to:"/portal/admin/roles/new",children:[s.jsx(rg,{"aria-hidden":"true"}),t("portal:admin.createRole")]})})]})})]})]})},Bt=({children:t})=>{const e=El(),n=Ye();if(!e){const r=In("portalLogin");return s.jsx(bt,{to:nl(),replace:!0,state:r?{from:`${n.pathname}${n.search}`}:void 0})}return s.jsx(s.Fragment,{children:t})},$n=({children:t,code:e})=>Ht(e)?s.jsx(s.Fragment,{children:t}):s.jsx(bt,{to:"/portal",replace:!0}),pC={check:s.jsx("path",{d:"M5 10.5L8.4 14L15 6.5",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"}),truck:s.jsxs(s.Fragment,{children:[s.jsx("path",{d:"M11 13V5H3V13H11ZM11 13H17V10.5L14.5 8H11V13Z",strokeWidth:"1.7",strokeLinejoin:"round"}),s.jsx("path",{d:"M6 16C6.82843 16 7.5 15.3284 7.5 14.5C7.5 13.6716 6.82843 13 6 13C5.17157 13 4.5 13.6716 4.5 14.5C4.5 15.3284 5.17157 16 6 16Z",strokeWidth:"1.5"}),s.jsx("path",{d:"M14 16C14.8284 16 15.5 15.3284 15.5 14.5C15.5 13.6716 14.8284 13 14 13C13.1716 13 12.5 13.6716 12.5 14.5C12.5 15.3284 13.1716 16 14 16Z",strokeWidth:"1.5"})]}),box:s.jsxs(s.Fragment,{children:[s.jsx("path",{d:"M4 6.5L10 3L16 6.5V13.5L10 17L4 13.5V6.5Z",strokeWidth:"1.7"}),s.jsx("path",{d:"M4.5 6.5L10 9.5M10 9.5L15.5 6.5M10 9.5V16.5",strokeWidth:"1.7"})]}),flag:s.jsx("path",{d:"M6 17V3M6 4H14L12.5 7L14 10H6",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"})},fC=({icon:t,className:e})=>s.jsx("svg",{className:e,viewBox:"0 0 20 20",fill:"none",stroke:"currentColor","aria-hidden":"true",focusable:"false",children:pC[t]}),Gi=.4,Zi=.5;function Us(t,e){return 100/(t-1+2*e)}function qu(t,e,n){return(n+t)*Us(e,n)}function Yi(t,e,n){return(n+t+.5)*Us(e,n)}function un(t){return`${Math.round(t*1e3)/1e3}%`}const rr=t=>B`
  @media (max-width: ${Yf}px) {
    ${t}
  }
`,mC=f.div`
  position: relative;
  width: 100%;
  max-width: 1100px;
  height: 130px;
  margin: 0 auto;
  font-family: ${j};
  ${rr(B`
    height: 112px;
  `)}
`,gC=f.div`
  position: absolute;
  inset: 0 34px;
  ${rr(B`
    inset: 0;
  `)}
`,xC=f.ol`
  position: absolute;
  inset: 0;
  margin: 0;
  padding: 0;
  list-style: none;
`,yC=f.div`
  position: absolute;
  top: 29px;
  left: 0;
  right: 0;
  --point-depth: 9px;
  height: 18px;
  border-radius: 6px;
  overflow: hidden;
  background: var(--trk-rail-future);
  ${rr(B`
    top: 28px;
    --point-depth: 7px;
    height: 14px;
    border-radius: 5px;
  `)}
`,um=f.span`
  position: absolute;
  inset-block: 0;
  left: calc(var(--seg-l) - var(--underlap));
  width: calc(var(--seg-w) + var(--underlap));
  --underlap: ${({$underPoint:t})=>t?"var(--point-depth)":"0px"};
  background: ${({$fill:t})=>t};
  ${rr(B`
    left: calc(var(--seg-lm) - var(--underlap));
    width: calc(var(--seg-wm) + var(--underlap));
  `)}
`,vC=f(um)`
  &[data-final="true"] { clip-path: none; }
  clip-path: polygon(0 0, calc(100% - var(--point-depth)) 0, 100% 50%,
    calc(100% - var(--point-depth)) 100%, 0 100%);
`,bC=f(Km)`
  position: absolute;
  top: 50%;
  right: 4px;
  color: ${_e.onPrimary};
  width: 13.75px;
  height: 13px;
  transform: translateY(-50%);
  pointer-events: none;

  ${rr(B`
    right: 3px;
    width: 10.58px;
    height: 10px;
  `)}
`,wC=f.li`
  position: static;
  height: 0;
  margin: 0;
`,kC={done:B`
    background: ${_e.blue};
    color: ${_e.onPrimary};
  `,"current-blue":B`
    background: ${_e.blue};
    color: ${_e.onPrimary};
  `,"current-amber":B`
    background: ${_e.amber};
    color: ${_e.onPrimary};
  `,future:B`
    background: var(--trk-marker-future);
    color: var(--trk-icon-future);
  `},SC=f.span`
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
  ${({$variant:t})=>kC[t]}

  svg {
    width: 20px;
    height: 20px;
  }

  ${({$current:t})=>rr(B`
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
`,EC=f.span`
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

  ${({$state:t})=>rr(B`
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
`,jC=f.span`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
`;function _C(t){return t.state==="done"?_e.blue:t.state==="current"?t.tone==="amber"?"var(--trk-rail-current-amber)":"var(--trk-rail-current-blue)":"var(--trk-rail-future)"}function TC(t){return t.state==="current"?t.tone==="amber"?"current-amber":"current-blue":t.state}const hm=({milestones:t,timezone:e,label:n})=>{const{t:r}=Z(),i=t.length,o=Us(i,Gi),a=Us(i,Zi),l=t.findIndex(u=>u.state!=="done"),c=l===-1?i:l,d=(u,h=u)=>{const p=u===0?0:Yi(u-1,i,Gi),m=h===i-1?100:Yi(h,i,Gi),x=u===0?0:Yi(u-1,i,Zi),y=h===i-1?100:Yi(h,i,Zi);return{"--seg-l":un(p),"--seg-w":un(m-p),"--seg-lm":un(x),"--seg-wm":un(y-x)}};return s.jsx(mC,{"data-testid":"milestone-rail","data-count":i,children:s.jsxs(gC,{style:{"--col":un(o),"--col-m":un(a)},children:[s.jsxs(yC,{"aria-hidden":"true","data-testid":"milestone-rail-track",children:[t.slice(c).map((u,h)=>s.jsx(um,{"data-testid":"milestone-rail-segment","data-state":u.state,$underPoint:c>0&&h===0,$fill:_C(u),style:d(c+h)},u.key)),c>0&&s.jsx(vC,{"data-testid":"milestone-rail-complete","data-final":c===i,$fill:_e.blue,style:d(0,c-1),children:c<i&&s.jsx(bC,{})})]}),s.jsx(xC,{"aria-label":n,children:t.map((u,h)=>{const p=u.state==="current";return s.jsxs(wC,{"data-testid":"milestone","data-key":u.key,"data-state":u.state,"data-tone":p?u.tone:void 0,"aria-current":p?"step":void 0,style:{"--x":un(qu(h,i,Gi)),"--x-m":un(qu(h,i,Zi))},children:[s.jsx(SC,{"aria-hidden":"true","data-testid":"milestone-marker",$variant:TC(u),$current:p,children:s.jsx(fC,{icon:u.icon})}),s.jsxs(EC,{$state:u.state,children:[s.jsx("span",{className:"label",children:r(u.labelKey)}),s.jsx("span",{className:"date",children:u.at?vt(u.at,e):"—"}),s.jsx(jC,{children:r(`tracking:guest.milestoneState.${u.state}`)})]})]},u.key)})})]})})},IC=f(Ot)`
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 24px 28px 22px;
  ${le(B`
    gap: 12px;
    padding: 16px 14px 14px;
  `)}
`,RC=f.div`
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
`;f.p`
  align-self: flex-start;
  margin: 0;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px dashed var(--trk-border);
  font-family: ${j};
  font-size: 12px;
  font-weight: 600;
  color: var(--trk-muted);
`;const zl=()=>null,CC=({shipment:t,asOf:e})=>{const{t:n}=Z(),r=Pl(t,"public");return s.jsxs(IC,{"data-testid":"summary-card","aria-label":n("tracking:guest.summary.progress"),children:[s.jsx(Xf,{shipment:t,taxonomy:"public"}),r&&s.jsx(hm,{milestones:r,timezone:t.timezone,label:n("tracking:guest.summary.progress")}),s.jsx(t2,{shipment:t,now:e})]})},pm=({result:t,onRetry:e,backTo:n})=>{const{t:r}=Z(),i=t.kind;return s.jsx(w2,{testId:`lookup-${i}`,text:r(`tracking:guest.error.${i}`),onRetry:i==="unavailable"?e:void 0,children:n&&s.jsx(lo,{as:Fe,to:n,children:r("tracking:guest.result.back")})})},AC=({loading:t,result:e,onRetry:n,nextStopMapOn:r,asOf:i})=>s.jsx($l,{children:s.jsx(so,{children:s.jsxs(oo,{children:[s.jsx(zl,{}),t&&s.jsx(sm,{}),!t&&(e==null?void 0:e.kind)==="ok"&&s.jsxs(s.Fragment,{children:[s.jsx(CC,{shipment:e.shipment,asOf:i}),s.jsx(nm,{shipment:e.shipment}),s.jsx(Ml,{enabled:r,shipment:e.shipment,audience:"public",layout:"wide"}),s.jsxs(RC,{children:[s.jsx(i2,{shipment:e.shipment}),s.jsx(c2,{shipment:e.shipment})]})]}),!t&&e&&e.kind!=="ok"&&s.jsx(pm,{result:e,onRetry:n,backTo:"/track"})]})})}),OC={baseURL:void 0},fm=ve.create(OC),PC=async t=>{const e=t.data;if(Number(e==null?void 0:e.code)>0)throw e;return e};fm.interceptors.response.use(PC,t=>Promise.reject(t));const NC="/api/v2/guest/shipment/track",Ku=["created","scheduled","ready_for_pickup","in_transit","delivered","completed","cancelled"],LC=["order_created","scheduled","picked_up","arrived","signed","completed","rescheduled","item_exception","cancelled"],$C=["rescheduled","items_missing","items_damaged","wrong_delivery","cancelled"],sa=w.object({suburb:w.string(),state:w.string(),postcode:w.string()}),mm=w.object({orderId:w.string(),carrierName:w.string().nullable(),stage:w.enum(Ku),badge:w.enum([...Ku,"exception"]),proofType:w.enum(["signature","contactless","qrcode"]).nullable(),estimatedDelivery:w.object({date:w.string(),timeWindow:w.enum(["AM","PM"]).nullable()}).nullable(),shipDate:w.string().nullable(),origin:sa.nullable(),destination:sa.nullable(),packages:w.object({current:w.number().int(),affected:w.number().int()}),timezone:w.string().nullable().transform(t=>t??""),exceptions:w.array(w.object({type:w.enum($C),occurredAt:w.string().nullable(),count:w.number().int().optional()})),travelHistory:w.array(w.object({time:w.string(),activity:w.enum(LC),location:sa.nullable()}))}),DC=/name|phone|mobile|email|street|address|driver|^lat|lat$|lng|latitude|longitude|coordinate|polyline|^path$|gps|position|route|^stops?$|^plan|vehicle|plate|signature|photo|image|price|pricing|^uid$|uid$/i,MC=new Set(["carrierName"]);function Ka(t,e=""){return Array.isArray(t)?t.flatMap((n,r)=>Ka(n,`${e}[${r}]`)):t&&typeof t=="object"?Object.entries(t).flatMap(([n,r])=>{const i=e?`${e}.${n}`:n;return[...!MC.has(n)&&DC.test(n)?[i]:[],...Ka(r,i)]}):[]}function FC(t){const e=t.trim();return/^[A-Za-z0-9]{1,9}$/.test(e)?e.toUpperCase():null}function Gu(t){const e=Number(t==null?void 0:t.code);if(e===39)return{kind:"notFound"};if(e===7)return{kind:"format"};if(e!==0)return{kind:"unavailable"};if(Ka(t==null?void 0:t.data).length>0)return{kind:"unavailable"};const n=mm.safeParse(t==null?void 0:t.data);return n.success?{kind:"ok",shipment:n.data}:{kind:"unavailable"}}async function UC(t){var e;try{const n=await fm.post(NC,{orderId:t});return Gu(n)}catch(n){return((e=n==null?void 0:n.response)==null?void 0:e.status)===429?{kind:"rateLimited"}:n&&typeof n=="object"&&"code"in n&&typeof n.code=="number"?Gu(n):{kind:"unavailable"}}}function Hl(t){const[e,n]=S.useState(()=>t!=null&&t.shipment?{kind:"done",orderId:t.orderId,result:{kind:"ok",shipment:t.shipment}}:{kind:"idle"}),r=S.useRef(0),i=S.useRef(!0);S.useEffect(()=>(i.current=!0,()=>{i.current=!1}),[]);const o=S.useCallback(async l=>{const c=++r.current,d=FC(l);if(!d){const h={kind:"format"};return n({kind:"done",orderId:l.trim(),result:h}),h}n({kind:"loading",orderId:d});const u=await UC(d);return!i.current||c!==r.current?null:(n({kind:"done",orderId:d,result:u}),u)},[]),a=S.useRef(t&&!t.shipment?t.orderId:null);return S.useEffect(()=>{if(a.current){const l=a.current;a.current=null,o(l)}},[o]),{state:e,lookup:o}}const BC=()=>{const{t}=Z(),e=Rr(),{state:n,lookup:r}=Hl(),[i,o]=S.useState(""),a=async()=>{const c=await r(i);(c==null?void 0:c.kind)==="ok"&&(Kf("public",c.shipment.orderId),e("/track/result",{state:{orderId:c.shipment.orderId,shipment:c.shipment}}))},l=n.kind==="done"?n.result:null;return s.jsxs(Nl,{title:t("tracking:guest.pageTitle.entry"),audience:"public",children:[s.jsx(Ll,{eyebrow:t("tracking:guest.entry.eyebrow"),title:t("tracking:guest.entry.title"),subtitle:t("tracking:guest.entry.subtitle")}),s.jsx($l,{children:s.jsx(so,{children:s.jsxs(oo,{style:{paddingTop:24},children:[s.jsx(zl,{}),s.jsx(im,{value:i,onChange:o,onSubmit:a,busy:n.kind==="loading",message:rm(l,t)})]})})})]})},zC=f.div`
  display: grid;
  /* 567:463 / 567:507: the status column is 830px, flush with the search bar */
  grid-template-columns: minmax(0, 830px) minmax(0, 1fr);
  gap: 14px;
  align-items: start;
  @media (max-width: 1024px) {
    grid-template-columns: minmax(0, 1fr);
  }
`,HC=f.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`,VC=f(Ot)`
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 24px 26px;
  ${le(B`
    gap: 12px;
    padding: 16px 14px 14px;
  `)}
`,WC=f.p`
  margin: -6px 0 4px;
  font-family: ${j};
  font-size: 26px;
  font-weight: 700;
  line-height: 31px;
  color: var(--trk-ink);
  ${le(B`
    font-size: 20px;
    line-height: 24px;
  `)}
`,Zu=f.p`
  margin: -8px 0 0;
  font-family: ${j};
  font-size: ${({$strong:t})=>t?18:14}px;
  font-weight: ${({$strong:t})=>t?600:400};
  line-height: 1.3;
  color: ${({$strong:t})=>t?"var(--trk-ink)":"var(--trk-muted)"};
  ${({$strong:t})=>le(B`
      font-size: ${t?15:12}px;
    `)}
`,Yu=f(Ot)`
  padding: 22px;
  ${le(B`
    padding: 16px;
  `)}
`,Ju=f(Pt).attrs({as:"h2"})`
  display: block;
  margin: 0;
`,qC=f.dl`
  margin: 10px 0 0;

  div {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    min-height: 38px;
  }

  dt {
    font-family: ${j};
    font-size: 12px;
    color: var(--trk-muted);
  }

  dd {
    margin: 0;
    font-family: ${j};
    font-size: 13px;
    text-align: right;
    color: var(--trk-ink);
  }
`,KC=f.p`
  margin: 12px 0 14px;
  font-family: ${j};
  font-size: 14px;
  line-height: 1.45;
  color: var(--trk-muted);
`,GC=f(lo)`
  width: 100%;
`,ZC=f.div`
  width: min(100%, 830px);
`,YC=f.details`
  summary {
    cursor: pointer;
    font-family: ${j};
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
`;function JC(t,e){const n=ao(t,e),r=Qf(t).filter(([o])=>o!=="shipDate"),i=r.findIndex(([o])=>o==="packages");return r.splice(i<0?r.length:i,0,["eta",n.label,n.value]),r}const XC=({shipment:t,nextStopMapOn:e,nextStopPanel:n,asOf:r})=>{const{t:i}=Z(),o=ao(t,r),a=JC(t,r),l=Pl(t,"consignee"),c=t.travelHistory[t.travelHistory.length-1]??null,d=t.timezone,u=t.travelHistory.length;return s.jsxs(zC,{children:[s.jsxs(oo,{children:[s.jsxs(VC,{"data-testid":"consignee-status-card",children:[s.jsx(Xf,{shipment:t,taxonomy:"consignee"}),s.jsx(Pt,{children:o.label}),s.jsx(WC,{"data-testid":"eta-value",children:o.value}),l&&s.jsx(hm,{milestones:l,timezone:d,label:i("tracking:guest.summary.progress")}),s.jsx(Pt,{children:i("tracking:guest.latest.label")}),s.jsx(Zu,{$strong:!0,"data-testid":"latest-value",children:i(c?`tracking:guest.activity.${c.activity}`:"tracking:guest.latest.none")}),c&&s.jsx(Zu,{children:[vt(c.time,d,!0),$i(c.time,d),Di(c.location)].filter(Boolean).join(" · ")}),u>0&&s.jsxs(YC,{"data-testid":"consignee-history",children:[s.jsx("summary",{children:i("tracking:guest.consignee.historyToggle",{count:u})}),s.jsx(em,{shipment:t})]})]}),s.jsx(nm,{shipment:t,showContact:!1}),n??s.jsx(Ml,{enabled:e,shipment:t,audience:"receiver",layout:"column"})]}),s.jsxs(HC,{children:[s.jsxs(Yu,{"data-testid":"consignee-details-card","aria-labelledby":"trk-c1-details",children:[s.jsx(Ju,{id:"trk-c1-details",children:i("tracking:guest.details.title")}),s.jsx(qC,{children:a.map(([h,p,m])=>s.jsxs("div",{"data-row":h,children:[s.jsx("dt",{children:p}),s.jsx("dd",{children:m})]},h))})]}),s.jsxs(Yu,{"data-testid":"consignee-help-card","aria-labelledby":"trk-c1-help",children:[s.jsx(Ju,{id:"trk-c1-help",children:i("tracking:guest.help.title")}),s.jsx(KC,{children:i("tracking:guest.help.body")}),s.jsx(GC,{href:tm(`Delivery question — ${t.orderId}`),children:i("tracking:guest.help.contact")})]})]})]})},QC=({shipment:t,loading:e})=>{const{t:n}=Z();return s.jsx(Si,{role:"status","aria-live":"polite","data-testid":"consignee-announcer",children:e?n("tracking:guest.error.loading"):t?s.jsx(eA,{shipment:t}):""})},eA=({shipment:t})=>{const{t:e}=Z(),n=ao(t),r=Zf(t,"consignee");return s.jsx(s.Fragment,{children:e("tracking:guest.consignee.resultStatus",{status:e(r.labelKey),label:n.label,value:n.value})})},tA=()=>{const{t}=Z(),e=kr("nextStopMap"),[n]=S.useState(()=>Gf("consignee")),{state:r,lookup:i}=Hl(n?{orderId:n}:null),[o,a]=S.useState(n??""),l=async h=>{const p=await i(h);p&&(p.kind==="ok"?Kf("consignee",p.shipment.orderId):(p.kind==="notFound"||p.kind==="format")&&IT("consignee"))};S.useEffect(()=>{r.kind==="done"&&r.result.kind==="ok"&&a(r.result.shipment.orderId)},[r]);const c=r.kind==="done"?r.result:null,d=r.kind==="done"?r.orderId:o,u=(c==null?void 0:c.kind)==="format"?rm(c,t):null;return s.jsxs(Nl,{title:t("tracking:guest.pageTitle.consignee"),audience:"receiver",children:[s.jsx(Ll,{eyebrow:t("tracking:guest.consignee.eyebrow"),title:t("tracking:guest.consignee.title"),subtitle:t("tracking:guest.consignee.subtitle")}),s.jsx($l,{children:s.jsx(so,{children:s.jsxs(oo,{style:{paddingTop:18},children:[s.jsx(zl,{}),s.jsx(ZC,{children:s.jsx(im,{value:o,onChange:a,onSubmit:()=>void l(o),busy:r.kind==="loading",message:u})}),s.jsx(QC,{loading:r.kind==="loading",shipment:(c==null?void 0:c.kind)==="ok"?c.shipment:null}),r.kind==="loading"&&s.jsx(sm,{}),(c==null?void 0:c.kind)==="ok"&&s.jsx(XC,{shipment:c.shipment,nextStopMapOn:e}),c&&c.kind!=="ok"&&c.kind!=="format"&&s.jsx(pm,{result:c,onRetry:()=>void l(d)})]})})})]})},nA=()=>{const{t}=Z(),e=Ye(),n=Rr(),r=Gm(),i=kr("nextStopMap"),o=e.state??null,[a]=S.useState(()=>{const h=typeof(o==null?void 0:o.orderId)=="string"?o.orderId:null;if(h){const m=r==="PUSH"?mm.safeParse(o==null?void 0:o.shipment):null;return{orderId:h,shipment:m!=null&&m.success?m.data:null}}const p=Gf("public");return p?{orderId:p,shipment:null}:null}),{state:l,lookup:c}=Hl(a);if(S.useEffect(()=>{(o==null?void 0:o.shipment)!==void 0&&a&&n(e.pathname,{replace:!0,state:{orderId:a.orderId}})},[]),!a)return s.jsx(bt,{to:"/track",replace:!0});const d=l.kind!=="done",u=l.kind==="done"?l.result:null;return s.jsxs(Nl,{title:t("tracking:guest.pageTitle.result"),audience:"public",children:[s.jsx(Ll,{backTo:{to:"/track",label:t("tracking:guest.result.back")},title:t("tracking:guest.result.title"),subtitle:t("tracking:guest.result.subtitle"),focusTitle:!0}),s.jsx(AC,{loading:d,result:u,onRetry:()=>void c(a.orderId),nextStopMapOn:i})]})},rA=()=>{const{token:t=""}=Ja(),{search:e}=Ye(),n=kr("consigneeTrack");return t==="result"?s.jsx(nA,{}):t==="delivery"?n?s.jsx(tA,{}):s.jsx(bt,{to:{pathname:"/track",search:e},replace:!0}):s.jsx(bt,{to:{pathname:"/track",search:e},replace:!0})},iA=f.div`
  min-height: 100vh;
  background-color: var(--app-background);
  color: var(--app-text);
  transition: background-color 0.3s ease, color 0.3s ease;
`,sA="https://www.senditgo.com",Dn={"/":{title:"SenditGo — Transportation Management System",description:"SenditGo — intelligent transport management, launching 2027. Our AI, SAM, weighs thousands of combinations and hands back a dispatch-ready plan in seconds. Get early access."},"/install":{title:"SenditGo driver app",description:"SenditGo driver app for iOS and Android. Contact SenditGo about early access."},"/company":{title:"About SenditGo",description:"SenditGo brings route planning, dispatch, live tracking and proof of delivery together for local and last-mile fleets."},"/about":{title:"About SenditGo",description:"Who SenditGo is, how we work, and where we are going — intelligent transport management for local and last-mile fleets."},"/about-v1":{title:"About SenditGo — story demo",description:"Local demo of the SenditGo story About page. Not a shipping surface."},"/contact":{title:"Contact SenditGo",description:"Book a product demo, ask about plans and pricing, integrations, or find the right solution for your fleet."},"/privacy-policy":{title:"Website Privacy Policy — SenditGo",description:"How we handle information when you visit the SenditGo marketing website, register interest or make an enquiry."},"/privacy":{title:"Privacy Policy — SenditGo",description:"How SenditGo collects, uses, and protects personal and operational data across its fleet platform and driver app."},"/account-deletion":{title:"Account & Data Deletion — SenditGo",description:"How to request deletion of your SenditGo account and the associated data, and what gets removed."},"/data-safety":{title:"Data Safety — SenditGo",description:"How SenditGo handles, secures, and shares operational and location data across the platform and driver app."},"/portal/login":{title:"Sign In — SenditGo",description:"Sign in to the SenditGo portal."},"/portal/orders":{title:"Orders — SenditGo",description:"Track and manage your SenditGo orders."},"/portal/orders/new":{title:"Create Order — SenditGo",description:"Prepare a shipment draft in the SenditGo portal."},"/portal/orders/import":{title:"Import Orders — SenditGo",description:"Validate a CSV order batch before import."},"/portal/orders/:salesOrderId":{title:"Order Detail — SenditGo",description:"Review SenditGo order tracking, handoff, and package detail."},"/portal/billing":{title:"Billing & Payments — SenditGo",description:"How your SenditGo account is billed and paid."},"/portal/admin/users":{title:"Users & Roles — SenditGo",description:"Manage portal users, roles, and permissions in SenditGo."},"/portal/admin/roles/new":{title:"Create Role — SenditGo",description:"Create a portal role and choose its permissions."},"/portal/admin/roles/:roleId":{title:"Edit Role — SenditGo",description:"Edit a portal role and its permissions."}};function oA(t){const e=t.toLowerCase();return e.startsWith("/track/")?Dn["/track"]??Dn["/"]:e.startsWith("/portal/orders/")&&e!=="/portal/orders/new"&&e!=="/portal/orders/import"?Dn["/portal/orders/:salesOrderId"]:e.startsWith("/portal/admin/roles/")?e==="/portal/admin/roles/new"?Dn["/portal/admin/roles/new"]:Dn["/portal/admin/roles/:roleId"]:Dn[e]??Dn["/"]}function gm({notFound:t=!1}){const{pathname:e,search:n}=Ye(),r=e.replace(/\/+$/,"")||"/",i=r==="/design-review/privacy-policy"?"/privacy-policy":r,o=oA(i);if(S.useEffect(()=>{const h=()=>QS(r,o.title),p=m=>{XS(m)&&h()};return h(),window.addEventListener(Pa,h),window.addEventListener("storage",p),window.addEventListener("pageshow",h),()=>{window.removeEventListener(Pa,h),window.removeEventListener("storage",p),window.removeEventListener("pageshow",h)}},[r,o.title,n]),t)return s.jsxs(ha,{children:[s.jsx("title",{children:"Page not found | SenditGo"}),s.jsx("meta",{name:"robots",content:"noindex"})]});const a=`${sA}${i}`,l=e.toLowerCase(),c=l.startsWith("/portal"),d=l.startsWith("/track/"),u=l==="/about-v1";return s.jsxs(ha,{children:[s.jsx("title",{children:o.title}),s.jsx("meta",{name:"description",content:o.description}),s.jsx("link",{rel:"canonical",href:a}),(c||d||u)&&s.jsx("meta",{name:"robots",content:"noindex"}),s.jsx("meta",{property:"og:title",content:o.title}),s.jsx("meta",{property:"og:description",content:o.description}),s.jsx("meta",{property:"og:url",content:a}),s.jsx("meta",{name:"twitter:title",content:o.title}),s.jsx("meta",{name:"twitter:description",content:o.description})]})}function aA(){const{search:t}=Ye();return S.useEffect(()=>{hx()},[t]),null}function lA(){const{search:t}=Ye();return In("aboutPage")?s.jsx(RE,{}):s.jsx(bt,{to:{pathname:"/company",search:t},replace:!0})}function cA(){const{search:t}=Ye();return In("aboutV1")?s.jsx(LE,{}):s.jsx(bt,{to:{pathname:"/",search:t},replace:!0})}function dA(){const{search:t}=Ye();return In("guestTrack")?s.jsx(BC,{}):s.jsx(bt,{to:{pathname:"/",search:t},replace:!0})}function uA(){const{search:t}=Ye();return In("guestTrack")?s.jsx(rA,{}):s.jsx(bt,{to:{pathname:"/",search:t},replace:!0})}function hA(){return s.jsxs(Lt,{children:[s.jsx(gm,{notFound:!0}),s.jsx(nn,{children:"Page not found"}),s.jsx(K,{children:s.jsx(Fe,{to:"/",children:"Return to the SenditGo homepage"})})]})}function pA(){const{search:t}=Ye();return In("portalLogin")?s.jsx(bR,{}):s.jsx(bt,{to:{pathname:"/",search:t},replace:!0})}function fA(){var n;const t=ct(r=>r.permissionList),e=((n=_f.flatMap(r=>r.items).find(r=>r.permission===null||t.includes(r.permission)))==null?void 0:n.path)??"/portal/billing";return s.jsx(bt,{to:e,replace:!0})}function mA(){return s.jsxs(Zm,{children:[s.jsx(Gg,{}),s.jsx(iA,{children:s.jsxs(Ym,{basename:"/tms-official-web-preview/",children:[s.jsx(aA,{}),s.jsxs(Jm,{children:[s.jsxs(ge,{element:s.jsxs(s.Fragment,{children:[s.jsx(gm,{}),s.jsx(Xm,{})]}),children:[s.jsx(ge,{path:"/",element:s.jsx(aj,{})}),s.jsx(ge,{path:"/install",element:s.jsx(jE,{})}),s.jsx(ge,{path:"/company",element:s.jsx($E,{})}),s.jsx(ge,{path:"/about",element:s.jsx(lA,{})}),s.jsx(ge,{path:"/about-v1",element:s.jsx(cA,{})}),s.jsx(ge,{path:"/contact",element:s.jsx(UE,{})}),s.jsx(ge,{path:"/privacy",element:s.jsx(zE,{})}),s.jsx(ge,{path:"/privacy-policy",element:s.jsx(Hd,{})}),s.jsx(ge,{path:"/design-review/privacy-policy",element:s.jsx(Hd,{})}),s.jsx(ge,{path:"/account-deletion",element:s.jsx(WE,{})}),s.jsx(ge,{path:"/data-safety",element:s.jsx(ZE,{})}),s.jsx(ge,{path:"/portal/login",caseSensitive:!0,element:s.jsx(pA,{})}),s.jsx(ge,{path:"/track",caseSensitive:!0,element:s.jsx(dA,{})}),s.jsx(ge,{path:"/track/:token",caseSensitive:!0,element:s.jsx(uA,{})}),s.jsx(ge,{caseSensitive:!0,path:"/portal/orders",element:s.jsx(Bt,{children:s.jsx($n,{code:me.LIST,children:s.jsx(LR,{})})})}),s.jsx(ge,{caseSensitive:!0,path:"/portal/orders/new",element:s.jsx(Bt,{children:s.jsx($n,{code:me.ADD,children:s.jsx(Tj,{})})})}),s.jsx(ge,{caseSensitive:!0,path:"/portal/orders/import",element:s.jsx(Bt,{children:s.jsx($n,{code:me.IMPORT,children:s.jsx(qj,{})})})}),s.jsx(ge,{caseSensitive:!0,path:"/portal/orders/:salesOrderId",element:s.jsx(Bt,{children:s.jsx($n,{code:me.LIST,children:s.jsx(GI,{})})})}),s.jsx(ge,{caseSensitive:!0,path:"/portal/billing",element:s.jsx(Bt,{children:s.jsx(oR,{})})}),s.jsx(ge,{caseSensitive:!0,path:"/portal/admin/users",element:s.jsx(Bt,{children:s.jsx($n,{code:re.USER_LIST,children:s.jsx(hC,{})})})}),s.jsx(ge,{caseSensitive:!0,path:"/portal/admin/roles/new",element:s.jsx(Bt,{children:s.jsx($n,{code:re.ROLE_ADD,children:s.jsx(Mu,{})})})}),s.jsx(ge,{caseSensitive:!0,path:"/portal/admin/roles/:roleId",element:s.jsx(Bt,{children:s.jsx($n,{code:re.ROLE_EDIT,children:s.jsx(Mu,{})})})}),s.jsx(ge,{path:"/portal",caseSensitive:!0,element:s.jsx(Bt,{children:s.jsx(fA,{})})})]}),s.jsx(ge,{path:"*",element:s.jsx(hA,{})})]})]})})]})}async function gA(){}gA().then(()=>{jm.createRoot(document.getElementById("root")).render(s.jsx(W.StrictMode,{children:s.jsx(uh,{children:s.jsx(mA,{})})}))});

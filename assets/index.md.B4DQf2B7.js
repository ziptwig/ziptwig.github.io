import{R as H}from"./chunks/RedirectBenchmark.CazvjihU.js";import{L as U,a3 as z,d as M,o as D,c as P,j as n,a,E as r,k as u,a2 as O,_ as F}from"./chunks/framework.B_YY48X6.js";/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=i=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(i)?i:(i.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function K(i,e,t=[]){if(e==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:B(i),size:24,node:e,...t.length>0?{aliases:t}:{}}}/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=(...i)=>{const e=new Set;for(const t of i)if(typeof t=="string")for(const s of t.split(/\s+/))s&&e.add(s);return[...e].join(" ")};/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function x(i){return i!=null}function X(i,e={}){var w,y;const t=e.attributeNames??{},s=o=>t[o]??o,h=i.size??i.width??f.width,S=i.size??i.height??f.height,b=((w=i.aliases)==null?void 0:w.filter(o=>typeof o=="string"&&o.trim()!=="").map(o=>`lucide-${o}`))??[],_=[...i.name?[`lucide-${i.name}`]:[],...b],k=((y=e.className)==null?void 0:y.split(" ").filter(Boolean))??[],p=e.includeDefaultClasses===!1?N(...k):N("lucide",..._,...k);let l=e.strokeWidth??f["stroke-width"];if(e.absoluteStrokeWidth){const o=Number(l)*Number(i.size??i.width??f.width)/Number(e.size??e.width??f.width);Number.isFinite(o)&&(l=o)}return["svg",{...Object.entries(f).reduce((o,[d,c])=>(o[s(d)]=c,o),{}),..."color"in e&&e.color&&{[s("stroke")]:e.color},..."size"in e&&x(e.size)&&{[s("width")]:e.size,[s("height")]:e.size},..."width"in e&&x(e.width)&&{[s("width")]:e.width},..."height"in e&&x(e.height)&&{[s("height")]:e.height},[s("stroke-width")]:l,...p&&{[s("class")]:p},[s("viewBox")]:`0 0 ${h} ${S}`,...e.hasA11yProp===!1?{[s("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},i.node.map(o=>{const[d,c,v]=o,m=e.nonScalingStroke?{[s("vector-effect")]:"non-scaling-stroke",...c}:c;return v?[d,m,v]:[d,m]})]}/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y=i=>{if(i==null||typeof i!="object")return!1;for(const e in i)if(Object.prototype.hasOwnProperty.call(i,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&i[e]!=null)return!0;return!1};/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G=i=>i==="";/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J=Symbol("lucide-icons");function ee(){return U(J,{})}/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=(...i)=>{const e=i.find(t=>t!=null);return G(e)||e===!0},te=({name:i,iconNode:e,"icon-node":t,icon:s={name:i&&B(i),node:e??t??[],size:24,aliases:[]},absoluteStrokeWidth:h,"absolute-stroke-width":S,nonScalingStroke:b,"non-scaling-stroke":_,strokeWidth:k,"stroke-width":p,size:l,width:T=l,height:w=l,color:y,...o},{slots:d})=>{var L;const{size:c,color:v,strokeWidth:m=2,absoluteStrokeWidth:W=!1,nonScalingStroke:I=!1,class:j=""}=ee(),Z=A(h,S,W),$=A(b,_,I);delete o.class;const E=(L=d.default)==null?void 0:L.call(d),[,R,V=[]]=X(s,{color:y??v,width:T??l??c,height:w??l??c,strokeWidth:k??p??m,absoluteStrokeWidth:Z,nonScalingStroke:$,className:j,hasA11yProp:Y(o),attributes:o});return z("svg",R,[...V.map(([Q,q])=>z(Q,q)),...E??[]])};/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function g(i,e=[]){const t=typeof i=="string"?K(i,e):i;return(s,{slots:h})=>z(te,{...s,icon:t},h.default?{default:h.default}:void 0)}/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ie={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]},C=g(ie);/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ne={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z",key:"1hjely"}]]},oe=g(ne);/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const se={name:"coffee",size:24,node:[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]]},ae=g(se);/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const re={name:"eighth-notes",size:24,node:[["path",{d:"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19",key:"uy6ho8"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}],["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}]],aliases:["music"]},le=g(re);/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const de={name:"link-horizontal",size:24,node:[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]],aliases:["link-2"]},ce=g(de);/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ue={name:"tent",size:24,node:[["path",{d:"M3.5 21 14 3",key:"1szst5"}],["path",{d:"M20.5 21 10 3",key:"1310c3"}],["path",{d:"M15.5 21 12 15l-3.5 6",key:"1ddtfw"}],["path",{d:"M2 21h20",key:"1nyx9w"}]]},he=g(ue),fe={class:"landing"},ge={class:"intro","aria-labelledby":"headline"},ke={class:"lead"},pe={class:"actions","aria-label":"Start using ZipTwig"},we={href:"/api/"},ye={class:"ticket"},ve={translate:"no"},me={class:"stub"},Se={href:"/guide/links#use-a-custom-domain"},be={class:"performance","aria-labelledby":"speed"},_e={href:"/guide/performance#test-setup"},xe=M({__name:"Landing",setup(i){return(e,t)=>(D(),P("main",fe,[n("section",ge,[n("div",ke,[t[2]||(t[2]=n("h1",{id:"headline"},[a("Short links on"),n("br"),a("your own domain.")],-1)),t[3]||(t[3]=n("p",null,[a("ZipTwig is a URL shortener you "),n("a",{href:"/deploy/"},"host on your own server or Cloudflare Workers"),a(". Change where a short link goes after you share it, and decide whether to record visits.")],-1)),n("nav",pe,[t[1]||(t[1]=n("a",{class:"primary",href:"/guide/getting-started"},"Run locally",-1)),n("a",we,[r(u(oe),{size:19,"aria-hidden":"true"}),t[0]||(t[0]=a(" API reference",-1))])])]),n("figure",ye,[n("h2",null,[r(u(ce),{size:21,"aria-hidden":"true"}),t[4]||(t[4]=a(" Example links with ZipTwig",-1))]),n("ul",ve,[n("li",null,[r(u(ae),{size:22,"aria-hidden":"true"}),t[5]||(t[5]=n("span",null,[a("sip.test"),n("strong",null,"/menu")],-1))]),n("li",null,[r(u(le),{size:22,"aria-hidden":"true"}),t[6]||(t[6]=n("span",null,[a("amp.test"),n("strong",null,"/tickets")],-1))]),n("li",null,[r(u(he),{size:22,"aria-hidden":"true"}),t[7]||(t[7]=n("span",null,[a("trek.test"),n("strong",null,"/map")],-1))])]),n("figcaption",me,[n("a",Se,[t[8]||(t[8]=a("Use your own domain ",-1)),r(u(C),{size:18,"aria-hidden":"true"})])])])]),n("section",be,[n("div",null,[t[10]||(t[10]=n("h2",{id:"speed"},"Keep redirects fast with tracking on",-1)),t[11]||(t[11]=n("p",null,[a("ZipTwig served "),n("strong",null,"3,935 tracked redirects per second"),a(", 2.4 times as many as YOURLS, the next fastest server in this test.")],-1)),t[12]||(t[12]=n("p",null,"Eight clients opened the same link on one local Docker host. All four servers recorded every visit. The p95 time shows how quickly 95% of requests finished.",-1)),n("a",_e,[t[9]||(t[9]=a("See full results and methodology ",-1)),r(u(C),{size:18,"aria-hidden":"true"})])]),r(H)]),t[13]||(t[13]=O('<nav class="topics" aria-labelledby="next" data-v-80fec8ce><div data-v-80fec8ce><h2 id="next" data-v-80fec8ce>After your first link</h2><p data-v-80fec8ce>If you use Shlink, <a href="/guide/compatibility" data-v-80fec8ce>check how ZipTwig differs from the Shlink 5.2.1 API</a> and test your client before switching. You can <a href="/guide/migration" data-v-80fec8ce>import your links</a> into a separate database.</p></div><ul data-v-80fec8ce><li data-v-80fec8ce><a href="/guide/links#route-a-campaign-to-another-destination" data-v-80fec8ce>Route a campaign</a><span data-v-80fec8ce>Send email visitors to a different page using a query parameter.</span></li><li data-v-80fec8ce><a href="/guide/analytics#control-what-you-collect" data-v-80fec8ce>Choose what to track</a><span data-v-80fec8ce>Count visits without storing referrers or user agents.</span></li><li data-v-80fec8ce><a href="/guide/security#put-the-server-behind-a-reverse-proxy" data-v-80fec8ce>Go live on your domain</a><span data-v-80fec8ce>Set up HTTPS, trusted hosts and redirect caching.</span></li></ul></nav>',1))]))}}),ze=F(xe,[["__scopeId","data-v-80fec8ce"]]),Ae=JSON.parse('{"title":"ZipTwig","titleTemplate":"Self-hosted URL shortener","description":"Self-host short links with ZipTwig on SQLite, PostgreSQL, SQL Server, MySQL, MariaDB or Cloudflare D1. Migrate from Shlink or start with a new database.","frontmatter":{"layout":"page","sidebar":false,"title":"ZipTwig","titleTemplate":"Self-hosted URL shortener","description":"Self-host short links with ZipTwig on SQLite, PostgreSQL, SQL Server, MySQL, MariaDB or Cloudflare D1. Migrate from Shlink or start with a new database."},"headers":[],"relativePath":"index.md","filePath":"index.md"}'),Te={name:"index.md"},Ce=M({...Te,setup(i){return(e,t)=>(D(),P("div",null,[r(ze)]))}});export{Ae as __pageData,Ce as default};

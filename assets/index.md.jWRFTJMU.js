import{L as R,a3 as z,d as A,o as M,c as P,j as n,a,E as c,k as h,a2 as q,_ as U}from"./chunks/framework.B_YY48X6.js";/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D=t=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(t)?t:(t.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function O(t,e,i=[]){if(e==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:D(t),size:24,node:e,...i.length>0?{aliases:i}:{}}}/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L=(...t)=>{const e=new Set;for(const i of t)if(typeof i=="string")for(const s of i.split(/\s+/))s&&e.add(s);return[...e].join(" ")};/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function x(t){return t!=null}function F(t,e={}){var p,w;const i=e.attributeNames??{},s=o=>i[o]??o,u=t.size??t.width??f.width,S=t.size??t.height??f.height,_=((p=t.aliases)==null?void 0:p.filter(o=>typeof o=="string"&&o.trim()!=="").map(o=>`lucide-${o}`))??[],m=[...t.name?[`lucide-${t.name}`]:[],..._],g=((w=e.className)==null?void 0:w.split(" ").filter(Boolean))??[],k=e.includeDefaultClasses===!1?L(...g):L("lucide",...m,...g);let r=e.strokeWidth??f["stroke-width"];if(e.absoluteStrokeWidth){const o=Number(r)*Number(t.size??t.width??f.width)/Number(e.size??e.width??f.width);Number.isFinite(o)&&(r=o)}return["svg",{...Object.entries(f).reduce((o,[d,l])=>(o[s(d)]=l,o),{}),..."color"in e&&e.color&&{[s("stroke")]:e.color},..."size"in e&&x(e.size)&&{[s("width")]:e.size,[s("height")]:e.size},..."width"in e&&x(e.width)&&{[s("width")]:e.width},..."height"in e&&x(e.height)&&{[s("height")]:e.height},[s("stroke-width")]:r,...k&&{[s("class")]:k},[s("viewBox")]:`0 0 ${u} ${S}`,...e.hasA11yProp===!1?{[s("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},t.node.map(o=>{const[d,l,y]=o,v=e.nonScalingStroke?{[s("vector-effect")]:"non-scaling-stroke",...l}:l;return y?[d,v,y]:[d,v]})]}/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X=t=>{if(t==null||typeof t!="object")return!1;for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&t[e]!=null)return!0;return!1};/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G=t=>t==="";/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J=Symbol("lucide-icons");function K(){return R(J,{})}/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T=(...t)=>{const e=t.find(i=>i!=null);return G(e)||e===!0},Y=({name:t,iconNode:e,"icon-node":i,icon:s={name:t&&D(t),node:e??i??[],size:24,aliases:[]},absoluteStrokeWidth:u,"absolute-stroke-width":S,nonScalingStroke:_,"non-scaling-stroke":m,strokeWidth:g,"stroke-width":k,size:r,width:N=r,height:p=r,color:w,...o},{slots:d})=>{var C;const{size:l,color:y,strokeWidth:v=2,absoluteStrokeWidth:W=!1,nonScalingStroke:B=!1,class:I=""}=K(),j=T(u,S,W),$=T(_,m,B);delete o.class;const V=(C=d.default)==null?void 0:C.call(d),[,Z,E=[]]=F(s,{color:w??y,width:N??r??l,height:p??r??l,strokeWidth:g??k??v,absoluteStrokeWidth:j,nonScalingStroke:$,className:I,hasA11yProp:X(o),attributes:o});return z("svg",Z,[...E.map(([Q,H])=>z(Q,H)),...V??[]])};/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function b(t,e=[]){const i=typeof t=="string"?O(t,e):t;return(s,{slots:u})=>z(Y,{...s,icon:i},u.default?{default:u.default}:void 0)}/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ee={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]},te=b(ee);/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ie={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z",key:"1hjely"}]]},ne=b(ie);/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oe={name:"coffee",size:24,node:[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]]},se=b(oe);/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ae={name:"eighth-notes",size:24,node:[["path",{d:"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19",key:"uy6ho8"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}],["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}]],aliases:["music"]},re=b(ae);/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const de={name:"link-horizontal",size:24,node:[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]],aliases:["link-2"]},le=b(de);/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ce={name:"tent",size:24,node:[["path",{d:"M3.5 21 14 3",key:"1szst5"}],["path",{d:"M20.5 21 10 3",key:"1310c3"}],["path",{d:"M15.5 21 12 15l-3.5 6",key:"1ddtfw"}],["path",{d:"M2 21h20",key:"1nyx9w"}]]},ue=b(ce),he={class:"landing"},fe={class:"intro","aria-labelledby":"headline"},be={class:"lead"},ge={class:"actions","aria-label":"Start using ZipTwig"},ke={href:"/api/"},pe={class:"ticket"},we={translate:"no"},ye={class:"stub"},ve={href:"/guide/links#use-a-custom-domain"},Se=A({__name:"Landing",setup(t){return(e,i)=>(M(),P("main",he,[n("section",fe,[n("div",be,[i[2]||(i[2]=n("h1",{id:"headline"},[a("Short links on"),n("br"),a("your own domain.")],-1)),i[3]||(i[3]=n("p",null,[a("ZipTwig is a URL shortener you "),n("a",{href:"/deploy/"},"host on your own server or Cloudflare Workers"),a(". Change where a short link goes after you share it, and decide whether to record visits.")],-1)),n("nav",ge,[i[1]||(i[1]=n("a",{class:"primary",href:"/guide/getting-started"},"Run locally",-1)),n("a",ke,[c(h(ne),{size:19,"aria-hidden":"true"}),i[0]||(i[0]=a(" API reference",-1))])])]),n("figure",pe,[n("h2",null,[c(h(le),{size:21,"aria-hidden":"true"}),i[4]||(i[4]=a(" Example links with ZipTwig",-1))]),n("ul",we,[n("li",null,[c(h(se),{size:22,"aria-hidden":"true"}),i[5]||(i[5]=n("span",null,[a("sip.test"),n("strong",null,"/menu")],-1))]),n("li",null,[c(h(re),{size:22,"aria-hidden":"true"}),i[6]||(i[6]=n("span",null,[a("amp.test"),n("strong",null,"/tickets")],-1))]),n("li",null,[c(h(ue),{size:22,"aria-hidden":"true"}),i[7]||(i[7]=n("span",null,[a("trek.test"),n("strong",null,"/map")],-1))])]),n("figcaption",ye,[n("a",ve,[i[8]||(i[8]=a("Use your own domain ",-1)),c(h(te),{size:18,"aria-hidden":"true"})])])])]),i[9]||(i[9]=q('<nav class="topics" aria-labelledby="next" data-v-0bdecb62><div data-v-0bdecb62><h2 id="next" data-v-0bdecb62>After your first link</h2><p data-v-0bdecb62>If you use Shlink, <a href="/guide/compatibility" data-v-0bdecb62>check how ZipTwig differs from the Shlink 5.2.1 API</a> and test your client before switching. You can <a href="/guide/migration" data-v-0bdecb62>import your links</a> into a separate database.</p></div><ul data-v-0bdecb62><li data-v-0bdecb62><a href="/guide/links#route-a-campaign-to-another-destination" data-v-0bdecb62>Route a campaign</a><span data-v-0bdecb62>Send email visitors to a different page using a query parameter.</span></li><li data-v-0bdecb62><a href="/guide/analytics#control-what-you-collect" data-v-0bdecb62>Choose what to track</a><span data-v-0bdecb62>Count visits without storing referrers or user agents.</span></li><li data-v-0bdecb62><a href="/guide/security#put-the-server-behind-a-reverse-proxy" data-v-0bdecb62>Go live on your domain</a><span data-v-0bdecb62>Set up HTTPS, trusted hosts and redirect caching.</span></li></ul></nav>',1))]))}}),_e=U(Se,[["__scopeId","data-v-0bdecb62"]]),ze=JSON.parse('{"title":"ZipTwig","titleTemplate":"Self-hosted URL shortener","description":"Self-host short links with ZipTwig on SQLite, PostgreSQL, SQL Server, MySQL, MariaDB or Cloudflare D1. Migrate from Shlink or start with a new database.","frontmatter":{"layout":"page","sidebar":false,"title":"ZipTwig","titleTemplate":"Self-hosted URL shortener","description":"Self-host short links with ZipTwig on SQLite, PostgreSQL, SQL Server, MySQL, MariaDB or Cloudflare D1. Migrate from Shlink or start with a new database."},"headers":[],"relativePath":"index.md","filePath":"index.md"}'),me={name:"index.md"},Ne=A({...me,setup(t){return(e,i)=>(M(),P("div",null,[c(_e)]))}});export{ze as __pageData,Ne as default};

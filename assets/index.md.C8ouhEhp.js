import{L as R,a3 as z,d as A,o as M,c as P,j as n,a as s,E as c,k as h,a2 as q,_ as U}from"./chunks/framework.B_YY48X6.js";/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D=e=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e)?e:(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function O(e,t,i=[]){if(t==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:D(e),size:24,node:t,...i.length>0?{aliases:i}:{}}}/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L=(...e)=>{const t=new Set;for(const i of e)if(typeof i=="string")for(const a of i.split(/\s+/))a&&t.add(a);return[...t].join(" ")};/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function x(e){return e!=null}function F(e,t={}){var w,y;const i=t.attributeNames??{},a=o=>i[o]??o,u=e.size??e.width??f.width,_=e.size??e.height??f.height,m=((w=e.aliases)==null?void 0:w.filter(o=>typeof o=="string"&&o.trim()!=="").map(o=>`lucide-${o}`))??[],b=[...e.name?[`lucide-${e.name}`]:[],...m],k=((y=t.className)==null?void 0:y.split(" ").filter(Boolean))??[],p=t.includeDefaultClasses===!1?L(...k):L("lucide",...b,...k);let r=t.strokeWidth??f["stroke-width"];if(t.absoluteStrokeWidth){const o=Number(r)*Number(e.size??e.width??f.width)/Number(t.size??t.width??f.width);Number.isFinite(o)&&(r=o)}return["svg",{...Object.entries(f).reduce((o,[d,l])=>(o[a(d)]=l,o),{}),..."color"in t&&t.color&&{[a("stroke")]:t.color},..."size"in t&&x(t.size)&&{[a("width")]:t.size,[a("height")]:t.size},..."width"in t&&x(t.width)&&{[a("width")]:t.width},..."height"in t&&x(t.height)&&{[a("height")]:t.height},[a("stroke-width")]:r,...p&&{[a("class")]:p},[a("viewBox")]:`0 0 ${u} ${_}`,...t.hasA11yProp===!1?{[a("aria-hidden")]:"true"}:{},..."attributes"in t&&t.attributes},e.node.map(o=>{const[d,l,v]=o,S=t.nonScalingStroke?{[a("vector-effect")]:"non-scaling-stroke",...l}:l;return v?[d,S,v]:[d,S]})]}/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X=e=>{if(e==null||typeof e!="object")return!1;for(const t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&e[t]!=null)return!0;return!1};/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G=e=>e==="";/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J=Symbol("lucide-icons");function K(){return R(J,{})}/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T=(...e)=>{const t=e.find(i=>i!=null);return G(t)||t===!0},Y=({name:e,iconNode:t,"icon-node":i,icon:a={name:e&&D(e),node:t??i??[],size:24,aliases:[]},absoluteStrokeWidth:u,"absolute-stroke-width":_,nonScalingStroke:m,"non-scaling-stroke":b,strokeWidth:k,"stroke-width":p,size:r,width:N=r,height:w=r,color:y,...o},{slots:d})=>{var C;const{size:l,color:v,strokeWidth:S=2,absoluteStrokeWidth:W=!1,nonScalingStroke:B=!1,class:I=""}=K(),j=T(u,_,W),$=T(m,b,B);delete o.class;const V=(C=d.default)==null?void 0:C.call(d),[,Z,E=[]]=F(a,{color:y??v,width:N??r??l,height:w??r??l,strokeWidth:k??p??S,absoluteStrokeWidth:j,nonScalingStroke:$,className:I,hasA11yProp:X(o),attributes:o});return z("svg",Z,[...E.map(([Q,H])=>z(Q,H)),...V??[]])};/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function g(e,t=[]){const i=typeof e=="string"?O(e,t):e;return(a,{slots:u})=>z(Y,{...a,icon:i},u.default?{default:u.default}:void 0)}/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tt={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]},et=g(tt);/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const it={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z",key:"1hjely"}]]},nt=g(it);/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ot={name:"coffee",size:24,node:[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]]},at=g(ot);/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const st={name:"eighth-notes",size:24,node:[["path",{d:"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19",key:"uy6ho8"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}],["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}]],aliases:["music"]},rt=g(st);/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dt={name:"link-horizontal",size:24,node:[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]],aliases:["link-2"]},lt=g(dt);/**
 * @license @lucide/vue v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ct={name:"tent",size:24,node:[["path",{d:"M3.5 21 14 3",key:"1szst5"}],["path",{d:"M20.5 21 10 3",key:"1310c3"}],["path",{d:"M15.5 21 12 15l-3.5 6",key:"1ddtfw"}],["path",{d:"M2 21h20",key:"1nyx9w"}]]},ut=g(ct),ht={class:"landing"},ft={class:"intro","aria-labelledby":"headline"},gt={class:"lead"},kt={class:"actions","aria-label":"Start using ZipTwig"},pt={href:"/api/"},wt={class:"ticket"},yt={translate:"no"},vt={class:"stub"},St={href:"/guide/links#use-a-custom-domain"},_t=A({__name:"Landing",setup(e){return(t,i)=>(M(),P("main",ht,[n("section",ft,[n("div",gt,[i[2]||(i[2]=n("h1",{id:"headline"},[s("Short links on"),n("br"),s("your own domain.")],-1)),i[3]||(i[3]=n("p",null,[s("ZipTwig is a URL shortener you "),n("a",{href:"/deploy/"},"host on your own server or Cloudflare Workers"),s(". Change where a short link goes after you share it, and decide whether to record visits.")],-1)),n("nav",kt,[i[1]||(i[1]=n("a",{class:"primary",href:"/guide/getting-started"},"Run locally",-1)),n("a",pt,[c(h(nt),{size:19,"aria-hidden":"true"}),i[0]||(i[0]=s(" API reference",-1))])])]),n("figure",wt,[n("h2",null,[c(h(lt),{size:21,"aria-hidden":"true"}),i[4]||(i[4]=s(" Example links with ZipTwig",-1))]),n("ul",yt,[n("li",null,[c(h(at),{size:22,"aria-hidden":"true"}),i[5]||(i[5]=n("span",null,[s("sip.test"),n("strong",null,"/menu")],-1))]),n("li",null,[c(h(rt),{size:22,"aria-hidden":"true"}),i[6]||(i[6]=n("span",null,[s("amp.test"),n("strong",null,"/tickets")],-1))]),n("li",null,[c(h(ut),{size:22,"aria-hidden":"true"}),i[7]||(i[7]=n("span",null,[s("trek.test"),n("strong",null,"/map")],-1))])]),n("figcaption",vt,[n("a",St,[i[8]||(i[8]=s("Use your own domain ",-1)),c(h(et),{size:18,"aria-hidden":"true"})])])])]),i[9]||(i[9]=q('<nav class="topics" aria-labelledby="next" data-v-6afc7d53><div data-v-6afc7d53><h2 id="next" data-v-6afc7d53>After your first link</h2><p data-v-6afc7d53>If you use Shlink, <a href="/guide/compatibility" data-v-6afc7d53>check how ZipTwig differs from the Shlink 5.2.1 API</a> and test your client before switching. You can <a href="/guide/migration" data-v-6afc7d53>import your links</a> into a separate database.</p></div><ul data-v-6afc7d53><li data-v-6afc7d53><a href="/guide/links#route-a-campaign-to-another-destination" data-v-6afc7d53>Route a campaign</a><span data-v-6afc7d53>Send email visitors to a different page using a query parameter.</span></li><li data-v-6afc7d53><a href="/guide/analytics#control-what-you-collect" data-v-6afc7d53>Choose what to track</a><span data-v-6afc7d53>Count visits without storing referrers or user agents.</span></li><li data-v-6afc7d53><a href="/guide/security#put-the-server-behind-a-reverse-proxy" data-v-6afc7d53>Go live on your domain</a><span data-v-6afc7d53>Set up HTTPS, trusted hosts and redirect caching.</span></li></ul></nav>',1))]))}}),mt=U(_t,[["__scopeId","data-v-6afc7d53"]]),zt=JSON.parse('{"title":"ZipTwig","titleTemplate":"Self-hosted URL shortener","description":"Self-host short links with ZipTwig on SQLite, PostgreSQL, SQL Server, MySQL, MariaDB or Cloudflare D1. Migrate from Shlink or start with a new database.","frontmatter":{"layout":"page","sidebar":false,"title":"ZipTwig","titleTemplate":"Self-hosted URL shortener","description":"Self-host short links with ZipTwig on SQLite, PostgreSQL, SQL Server, MySQL, MariaDB or Cloudflare D1. Migrate from Shlink or start with a new database."},"headers":[],"relativePath":"index.md","filePath":"index.md"}'),bt={name:"index.md"},Nt=A({...bt,setup(e){return(t,i)=>(M(),P("div",null,[c(mt)]))}});export{zt as __pageData,Nt as default};

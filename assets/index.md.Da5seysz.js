import{R as q}from"./chunks/RedirectBenchmark.CazvjihU.js";import{L as U,a3 as x,d as N,o as D,c as P,j as o,a,E as r,k as h,a2 as O,_ as F}from"./chunks/framework.B_YY48X6.js";/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z=i=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(i)?i:(i.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function K(i,e,t=[]){if(e==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:Z(i),size:24,node:e,...t.length>0?{aliases:t}:{}}}/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=(...i)=>{const e=new Set;for(const t of i)if(typeof t=="string")for(const s of t.split(/\s+/))s&&e.add(s);return[...e].join(" ")};/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function z(i){return i!=null}function X(i,e={}){var k,m;const t=e.attributeNames??{},s=n=>t[n]??n,u=i.size??i.width??g.width,S=i.size??i.height??g.height,v=((k=i.aliases)==null?void 0:k.filter(n=>typeof n=="string"&&n.trim()!=="").map(n=>`lucide-${n}`))??[],_=[...i.name?[`lucide-${i.name}`]:[],...v],f=((m=e.className)==null?void 0:m.split(" ").filter(Boolean))??[],w=e.includeDefaultClasses===!1?A(...f):A("lucide",..._,...f);let l=e.strokeWidth??g["stroke-width"];if(e.absoluteStrokeWidth){const n=Number(l)*Number(i.size??i.width??g.width)/Number(e.size??e.width??g.width);Number.isFinite(n)&&(l=n)}return["svg",{...Object.entries(g).reduce((n,[d,c])=>(n[s(d)]=c,n),{}),..."color"in e&&e.color&&{[s("stroke")]:e.color},..."size"in e&&z(e.size)&&{[s("width")]:e.size,[s("height")]:e.size},..."width"in e&&z(e.width)&&{[s("width")]:e.width},..."height"in e&&z(e.height)&&{[s("height")]:e.height},[s("stroke-width")]:l,...w&&{[s("class")]:w},[s("viewBox")]:`0 0 ${u} ${S}`,...e.hasA11yProp===!1?{[s("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},i.node.map(n=>{const[d,c,y]=n,b=e.nonScalingStroke?{[s("vector-effect")]:"non-scaling-stroke",...c}:c;return y?[d,b,y]:[d,b]})]}/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y=i=>{if(i==null||typeof i!="object")return!1;for(const e in i)if(Object.prototype.hasOwnProperty.call(i,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&i[e]!=null)return!0;return!1};/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G=i=>i==="";/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J=Symbol("lucide-icons");function ee(){return U(J,{})}/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C=(...i)=>{const e=i.find(t=>t!=null);return G(e)||e===!0},te=({name:i,iconNode:e,"icon-node":t,icon:s={name:i&&Z(i),node:e??t??[],size:24,aliases:[]},absoluteStrokeWidth:u,"absolute-stroke-width":S,nonScalingStroke:v,"non-scaling-stroke":_,strokeWidth:f,"stroke-width":w,size:l,width:L=l,height:k=l,color:m,...n},{slots:d})=>{var T;const{size:c,color:y,strokeWidth:b=2,absoluteStrokeWidth:B=!1,nonScalingStroke:W=!1,class:j=""}=ee(),I=C(u,S,B),Q=C(v,_,W);delete n.class;const $=(T=d.default)==null?void 0:T.call(d),[,E,R=[]]=X(s,{color:m??y,width:L??l??c,height:k??l??c,strokeWidth:f??w??b,absoluteStrokeWidth:I,nonScalingStroke:Q,className:j,hasA11yProp:Y(n),attributes:n});return x("svg",E,[...R.map(([V,H])=>x(V,H)),...$??[]])};/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function p(i,e=[]){const t=typeof i=="string"?K(i,e):i;return(s,{slots:u})=>x(te,{...s,icon:t},u.default?{default:u.default}:void 0)}/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ie={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]},M=p(ie);/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oe={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z",key:"1hjely"}]]},ne=p(oe);/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const se={name:"coffee",size:24,node:[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]]},ae=p(se);/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const re={name:"eighth-notes",size:24,node:[["path",{d:"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19",key:"uy6ho8"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}],["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}]],aliases:["music"]},le=p(re);/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const de={name:"link-horizontal",size:24,node:[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]],aliases:["link-2"]},ce=p(de);/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const he={name:"tent",size:24,node:[["path",{d:"M3.5 21 14 3",key:"1szst5"}],["path",{d:"M20.5 21 10 3",key:"1310c3"}],["path",{d:"M15.5 21 12 15l-3.5 6",key:"1ddtfw"}],["path",{d:"M2 21h20",key:"1nyx9w"}]]},ue=p(he),ge={class:"landing"},pe={class:"intro","aria-labelledby":"headline"},fe={class:"lead"},we={class:"actions","aria-label":"Start using ZipTwig"},ke={href:"/api/"},me={class:"ticket"},ye={translate:"no"},be={class:"stub"},Se={href:"/guide/links#use-a-custom-domain"},ve={class:"performance","aria-labelledby":"speed"},_e={href:"/guide/performance#test-setup"},ze=N({__name:"Landing",setup(i){return(e,t)=>(D(),P("main",ge,[o("section",pe,[o("div",fe,[t[2]||(t[2]=o("h1",{id:"headline"},[a("Short links on"),o("br"),a("your own domain.")],-1)),t[3]||(t[3]=o("p",null,[a("ZipTwig is a URL shortener you "),o("a",{href:"/deploy/"},"host on your own server or Cloudflare Workers"),a(". Change where a short link goes after you share it, and decide whether to record visits.")],-1)),o("nav",we,[t[1]||(t[1]=o("a",{class:"primary",href:"/guide/getting-started"},"Run locally",-1)),o("a",ke,[r(h(ne),{size:19,"aria-hidden":"true"}),t[0]||(t[0]=a(" API reference",-1))])]),t[4]||(t[4]=o("a",{class:"launch-badge",href:"https://www.producthunt.com/products/ziptwig?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-ziptwig"},[o("img",{src:"https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1394476&theme=light",alt:"ZipTwig on Product Hunt",width:"250",height:"54",referrerpolicy:"no-referrer"})],-1))]),o("figure",me,[o("h2",null,[r(h(ce),{size:21,"aria-hidden":"true"}),t[5]||(t[5]=a(" Example links with ZipTwig",-1))]),o("ul",ye,[o("li",null,[r(h(ae),{size:22,"aria-hidden":"true"}),t[6]||(t[6]=o("span",null,[a("sip.test"),o("strong",null,"/menu")],-1))]),o("li",null,[r(h(le),{size:22,"aria-hidden":"true"}),t[7]||(t[7]=o("span",null,[a("amp.test"),o("strong",null,"/tickets")],-1))]),o("li",null,[r(h(ue),{size:22,"aria-hidden":"true"}),t[8]||(t[8]=o("span",null,[a("trek.test"),o("strong",null,"/map")],-1))])]),o("figcaption",be,[o("a",Se,[t[9]||(t[9]=a("Use your own domain ",-1)),r(h(M),{size:18,"aria-hidden":"true"})])])])]),o("section",ve,[o("div",null,[t[11]||(t[11]=o("h2",{id:"speed"},"Keep redirects fast with tracking on",-1)),t[12]||(t[12]=o("p",null,[a("ZipTwig served "),o("strong",null,"3,935 tracked redirects per second"),a(", 2.4 times as many as YOURLS, the next fastest server in this test.")],-1)),t[13]||(t[13]=o("p",null,"Eight clients opened the same link on one local Docker host. All four servers recorded every visit. The p95 time shows how quickly 95% of requests finished.",-1)),o("a",_e,[t[10]||(t[10]=a("See full results and methodology ",-1)),r(h(M),{size:18,"aria-hidden":"true"})])]),r(q)]),t[14]||(t[14]=O('<nav class="topics" aria-labelledby="next" data-v-87c718ee><div data-v-87c718ee><h2 id="next" data-v-87c718ee>After your first link</h2><p data-v-87c718ee>If you use Shlink, <a href="/guide/compatibility" data-v-87c718ee>check how ZipTwig differs from the Shlink 5.2.1 API</a> and test your client before switching. You can <a href="/guide/migration" data-v-87c718ee>import your links</a> into a separate database.</p></div><ul data-v-87c718ee><li data-v-87c718ee><a href="/guide/links#route-a-campaign-to-another-destination" data-v-87c718ee>Route a campaign</a><span data-v-87c718ee>Send email visitors to a different page using a query parameter.</span></li><li data-v-87c718ee><a href="/guide/analytics#control-what-you-collect" data-v-87c718ee>Choose what to track</a><span data-v-87c718ee>Count visits without storing referrers or user agents.</span></li><li data-v-87c718ee><a href="/guide/security#put-the-server-behind-a-reverse-proxy" data-v-87c718ee>Go live on your domain</a><span data-v-87c718ee>Set up HTTPS, trusted hosts and redirect caching.</span></li></ul></nav>',1))]))}}),xe=F(ze,[["__scopeId","data-v-87c718ee"]]),Ce=JSON.parse('{"title":"ZipTwig","titleTemplate":"Self-hosted URL shortener","description":"Self-host short links with ZipTwig on SQLite, PostgreSQL, SQL Server, MySQL, MariaDB or Cloudflare D1. Migrate from Shlink or start with a new database.","frontmatter":{"layout":"page","sidebar":false,"title":"ZipTwig","titleTemplate":"Self-hosted URL shortener","description":"Self-host short links with ZipTwig on SQLite, PostgreSQL, SQL Server, MySQL, MariaDB or Cloudflare D1. Migrate from Shlink or start with a new database.","head":[["link",{"rel":"canonical","href":"https://ziptwig.github.io/"}],["link",{"rel":"alternate","type":"text/markdown","href":"https://ziptwig.github.io/index.md"}],["link",{"rel":"describedby","href":"https://ziptwig.github.io/llms.txt"}],["link",{"rel":"ai-catalog","href":"https://ziptwig.github.io/.well-known/ai-catalog.json"}],["link",{"rel":"api-catalog","href":"https://ziptwig.github.io/.well-known/api-catalog"}],["meta",{"property":"og:url","content":"https://ziptwig.github.io/"}],["script",{"type":"application/ld+json"},"{\\"@context\\":\\"https://schema.org\\",\\"@type\\":\\"WebSite\\",\\"name\\":\\"ZipTwig\\",\\"description\\":\\"Self-host short links with ZipTwig on SQLite, PostgreSQL, SQL Server, MySQL, MariaDB or Cloudflare D1. Migrate from Shlink or start with a new database.\\",\\"url\\":\\"https://ziptwig.github.io/\\",\\"inLanguage\\":\\"en-US\\",\\"about\\":{\\"@type\\":\\"SoftwareApplication\\",\\"name\\":\\"ZipTwig\\",\\"applicationCategory\\":\\"DeveloperApplication\\"}}"]]},"headers":[],"relativePath":"index.md","filePath":"index.md"}'),Le={name:"index.md"},Me=N({...Le,setup(i){return(e,t)=>(D(),P("div",null,[r(xe)]))}});export{Ce as __pageData,Me as default};

import{R as V}from"./chunks/RedirectBenchmark.CazvjihU.js";import{L as q,a3 as E,d as T,o as L,c as D,j as t,a as n,E as r,k as h,r as H,a2 as O,_ as G,w as Y}from"./chunks/framework.B_YY48X6.js";/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=s=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s)?s:(s.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function K(s,e,i=[]){if(e==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:N(s),size:24,node:e,...i.length>0?{aliases:i}:{}}}/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=(...s)=>{const e=new Set;for(const i of s)if(typeof i=="string")for(const o of i.split(/\s+/))o&&e.add(o);return[...e].join(" ")};/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function S(s){return s!=null}function X(s,e={}){var y,w;const i=e.attributeNames??{},o=a=>i[a]??a,u=s.size??s.width??c.width,F=s.size??s.height??c.height,b=((y=s.aliases)==null?void 0:y.filter(a=>typeof a=="string"&&a.trim()!=="").map(a=>`lucide-${a}`))??[],C=[...s.name?[`lucide-${s.name}`]:[],...b],g=((w=e.className)==null?void 0:w.split(" ").filter(Boolean))??[],f=e.includeDefaultClasses===!1?x(...g):x("lucide",...C,...g);let l=e.strokeWidth??c["stroke-width"];if(e.absoluteStrokeWidth){const a=Number(l)*Number(s.size??s.width??c.width)/Number(e.size??e.width??c.width);Number.isFinite(a)&&(l=a)}return["svg",{...Object.entries(c).reduce((a,[d,k])=>(a[o(d)]=k,a),{}),..."color"in e&&e.color&&{[o("stroke")]:e.color},..."size"in e&&S(e.size)&&{[o("width")]:e.size,[o("height")]:e.size},..."width"in e&&S(e.width)&&{[o("width")]:e.width},..."height"in e&&S(e.height)&&{[o("height")]:e.height},[o("stroke-width")]:l,...f&&{[o("class")]:f},[o("viewBox")]:`0 0 ${u} ${F}`,...e.hasA11yProp===!1?{[o("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},s.node.map(a=>{const[d,k,m]=a,v=e.nonScalingStroke?{[o("vector-effect")]:"non-scaling-stroke",...k}:k;return m?[d,v,m]:[d,v]})]}/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J=s=>{if(s==null||typeof s!="object")return!1;for(const e in s)if(Object.prototype.hasOwnProperty.call(s,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&s[e]!=null)return!0;return!1};/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tt=s=>s==="";/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const it=Symbol("lucide-icons");function et(){return q(it,{})}/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=(...s)=>{const e=s.find(i=>i!=null);return tt(e)||e===!0},st=({name:s,iconNode:e,"icon-node":i,icon:o={name:s&&N(s),node:e??i??[],size:24,aliases:[]},absoluteStrokeWidth:u,"absolute-stroke-width":F,nonScalingStroke:b,"non-scaling-stroke":C,strokeWidth:g,"stroke-width":f,size:l,width:_=l,height:y=l,color:w,...a},{slots:d})=>{var B;const{size:k,color:m,strokeWidth:v=2,absoluteStrokeWidth:M=!1,nonScalingStroke:P=!1,class:I=""}=et(),Z=A(u,F,M),W=A(b,C,P);delete a.class;const $=(B=d.default)==null?void 0:B.call(d),[,Q,R=[]]=X(o,{color:w??m,width:_??l??k,height:y??l??k,strokeWidth:g??f??v,absoluteStrokeWidth:Z,nonScalingStroke:W,className:I,hasA11yProp:J(a),attributes:a});return E("svg",Q,[...R.map(([j,U])=>E(j,U)),...$??[]])};/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function p(s,e=[]){const i=typeof s=="string"?K(s,e):s;return(o,{slots:u})=>E(st,{...o,icon:i},u.default?{default:u.default}:void 0)}/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nt={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]},z=p(nt);/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const at={name:"arrow-up-right",size:24,node:[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]},ot=p(at);/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rt={name:"coffee",size:24,node:[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]]},lt=p(rt);/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dt={name:"eighth-notes",size:24,node:[["path",{d:"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19",key:"uy6ho8"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}],["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}]],aliases:["music"]},ht=p(dt);/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kt={name:"link-horizontal",size:24,node:[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]],aliases:["link-2"]},ut=p(kt);/**
 * @license @lucide/vue v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ct={name:"tent",size:24,node:[["path",{d:"M3.5 21 14 3",key:"1szst5"}],["path",{d:"M20.5 21 10 3",key:"1310c3"}],["path",{d:"M15.5 21 12 15l-3.5 6",key:"1ddtfw"}],["path",{d:"M2 21h20",key:"1nyx9w"}]]},pt=p(ct),gt={class:"landing"},ft={class:"intro","aria-labelledby":"headline"},yt={class:"lead"},wt={class:"actions","aria-label":"Start using ZipTwig"},mt={href:"https://github.com/ziptwig/ziptwig"},vt={class:"ticket"},Ft={translate:"no"},bt={class:"stub"},Ct={href:"/guide/links#use-a-custom-domain"},St={class:"quickstart","aria-labelledby":"docker"},zt={href:"/guide/getting-started#check-the-server"},Et={class:"vp-doc"},_t={class:"performance","aria-labelledby":"speed"},Bt={href:"/guide/performance#test-setup"},xt=T({__name:"Landing",setup(s){return(e,i)=>(L(),D("main",gt,[t("section",ft,[t("div",yt,[i[2]||(i[2]=t("h1",{id:"headline"},[n("Short links on"),t("br"),n("your own domain.")],-1)),i[3]||(i[3]=t("p",null,[n("ZipTwig is a URL shortener you "),t("a",{href:"/deploy/"},"host on your own server or Cloudflare Workers"),n(". Change where a short link goes after you share it, and decide whether to record visits.")],-1)),t("nav",wt,[i[1]||(i[1]=t("a",{class:"primary",href:"/guide/getting-started#docker"},"Try with Docker",-1)),t("a",mt,[i[0]||(i[0]=n("View on GitHub ",-1)),r(h(ot),{size:19,"aria-hidden":"true"})])]),i[4]||(i[4]=t("a",{class:"launch-badge",href:"https://www.producthunt.com/products/ziptwig?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-ziptwig"},[t("img",{src:"https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1394476&theme=light",alt:"ZipTwig on Product Hunt",width:"250",height:"54",referrerpolicy:"no-referrer"})],-1))]),t("figure",vt,[t("h2",null,[r(h(ut),{size:21,"aria-hidden":"true"}),i[5]||(i[5]=n(" Example links with ZipTwig",-1))]),t("ul",Ft,[t("li",null,[r(h(lt),{size:22,"aria-hidden":"true"}),i[6]||(i[6]=t("span",null,[n("sip.test"),t("strong",null,"/menu")],-1))]),t("li",null,[r(h(ht),{size:22,"aria-hidden":"true"}),i[7]||(i[7]=t("span",null,[n("amp.test"),t("strong",null,"/tickets")],-1))]),t("li",null,[r(h(pt),{size:22,"aria-hidden":"true"}),i[8]||(i[8]=t("span",null,[n("trek.test"),t("strong",null,"/map")],-1))])]),t("figcaption",bt,[t("a",Ct,[i[9]||(i[9]=n("Use your own domain ",-1)),r(h(z),{size:18,"aria-hidden":"true"})])])])]),t("section",St,[t("div",null,[i[11]||(i[11]=t("h2",{id:"docker"},"Run ZipTwig locally",-1)),i[12]||(i[12]=t("p",null,"Start Docker and run each step in the same Bash or Zsh session. You don’t need a registry login or a copy of the source.",-1)),i[13]||(i[13]=t("p",null,"Once the server is running, create a short link, check its destination and see the first visit in the report.",-1)),t("a",zt,[i[10]||(i[10]=n("Check the server and create a link ",-1)),r(h(z),{size:18,"aria-hidden":"true"})])]),t("div",Et,[H(e.$slots,"default",{},void 0,!0)])]),t("section",_t,[t("div",null,[i[15]||(i[15]=t("h2",{id:"speed"},"Keep redirects fast with tracking on",-1)),i[16]||(i[16]=t("p",null,[n("ZipTwig served "),t("strong",null,"3,935 tracked redirects per second"),n(", 2.4 times as many as YOURLS, the next fastest server in this test.")],-1)),i[17]||(i[17]=t("p",null,"Eight clients opened the same link on one local Docker host. All four servers recorded every visit. The p95 time shows how quickly 95% of requests finished.",-1)),t("a",Bt,[i[14]||(i[14]=n("See full results and methodology ",-1)),r(h(z),{size:18,"aria-hidden":"true"})])]),r(V)]),i[18]||(i[18]=O("",1))]))}}),At=G(xt,[["__scopeId","data-v-f18374dc"]]),Nt=JSON.parse('{"title":"ZipTwig","titleTemplate":"Self-hosted URL shortener","description":"Self-host short links with ZipTwig on SQLite, PostgreSQL, SQL Server, MySQL, MariaDB or Cloudflare D1. Migrate from Shlink or start with a new database.","frontmatter":{"layout":"page","sidebar":false,"title":"ZipTwig","titleTemplate":"Self-hosted URL shortener","description":"Self-host short links with ZipTwig on SQLite, PostgreSQL, SQL Server, MySQL, MariaDB or Cloudflare D1. Migrate from Shlink or start with a new database.","head":[["link",{"rel":"canonical","href":"https://ziptwig.github.io/"}],["link",{"rel":"alternate","type":"text/markdown","href":"https://ziptwig.github.io/index.md"}],["link",{"rel":"describedby","href":"https://ziptwig.github.io/llms.txt"}],["link",{"rel":"ai-catalog","href":"https://ziptwig.github.io/.well-known/ai-catalog.json"}],["link",{"rel":"api-catalog","href":"https://ziptwig.github.io/.well-known/api-catalog"}],["meta",{"property":"og:url","content":"https://ziptwig.github.io/"}],["script",{"type":"application/ld+json"},"{\\"@context\\":\\"https://schema.org\\",\\"@type\\":\\"WebSite\\",\\"name\\":\\"ZipTwig\\",\\"description\\":\\"Self-host short links with ZipTwig on SQLite, PostgreSQL, SQL Server, MySQL, MariaDB or Cloudflare D1. Migrate from Shlink or start with a new database.\\",\\"url\\":\\"https://ziptwig.github.io/\\",\\"inLanguage\\":\\"en-US\\",\\"about\\":{\\"@type\\":\\"SoftwareApplication\\",\\"name\\":\\"ZipTwig\\",\\"applicationCategory\\":\\"DeveloperApplication\\"}}"]]},"headers":[],"relativePath":"index.md","filePath":"index.md"}'),Tt={name:"index.md"},Mt=T({...Tt,setup(s){return(e,i)=>(L(),D("div",null,[r(At,null,{default:Y(()=>[...i[0]||(i[0]=[t("p",null,[t("strong",null,"1. Generate a local administrator key and set the address.")],-1),t("div",{class:"language-sh vp-adaptive-theme"},[t("button",{title:"Copy Code",class:"copy"}),t("span",{class:"lang"},"sh"),t("pre",{class:"shiki shiki-themes github-light github-dark vp-code",tabindex:"0"},[t("code",null,[t("span",{class:"line"},[t("span",{style:{"--shiki-light":"#D73A49","--shiki-dark":"#F97583"}},"export"),t("span",{style:{"--shiki-light":"#24292E","--shiki-dark":"#E1E4E8"}}," API_KEY"),t("span",{style:{"--shiki-light":"#D73A49","--shiki-dark":"#F97583"}},"="),t("span",{style:{"--shiki-light":"#032F62","--shiki-dark":"#9ECBFF"}},'"$('),t("span",{style:{"--shiki-light":"#6F42C1","--shiki-dark":"#B392F0"}},"od"),t("span",{style:{"--shiki-light":"#005CC5","--shiki-dark":"#79B8FF"}}," -An"),t("span",{style:{"--shiki-light":"#005CC5","--shiki-dark":"#79B8FF"}}," -N32"),t("span",{style:{"--shiki-light":"#005CC5","--shiki-dark":"#79B8FF"}}," -tx1"),t("span",{style:{"--shiki-light":"#032F62","--shiki-dark":"#9ECBFF"}}," /dev/urandom "),t("span",{style:{"--shiki-light":"#D73A49","--shiki-dark":"#F97583"}},"|"),t("span",{style:{"--shiki-light":"#6F42C1","--shiki-dark":"#B392F0"}}," tr"),t("span",{style:{"--shiki-light":"#005CC5","--shiki-dark":"#79B8FF"}}," -d"),t("span",{style:{"--shiki-light":"#032F62","--shiki-dark":"#9ECBFF"}},` ' \\n')"`)]),n(`
`),t("span",{class:"line"},[t("span",{style:{"--shiki-light":"#D73A49","--shiki-dark":"#F97583"}},"export"),t("span",{style:{"--shiki-light":"#24292E","--shiki-dark":"#E1E4E8"}}," DEFAULT_ORIGIN"),t("span",{style:{"--shiki-light":"#D73A49","--shiki-dark":"#F97583"}},"="),t("span",{style:{"--shiki-light":"#24292E","--shiki-dark":"#E1E4E8"}},"http://127.0.0.1:8787")])])])],-1),t("p",null,[t("strong",null,"2. Start the server with SQLite.")],-1),t("div",{class:"language-sh vp-adaptive-theme"},[t("button",{title:"Copy Code",class:"copy"}),t("span",{class:"lang"},"sh"),t("pre",{class:"shiki shiki-themes github-light github-dark vp-code",tabindex:"0"},[t("code",null,[t("span",{class:"line"},[t("span",{style:{"--shiki-light":"#24292E","--shiki-dark":"#E1E4E8"}},"image"),t("span",{style:{"--shiki-light":"#D73A49","--shiki-dark":"#F97583"}},"="),t("span",{style:{"--shiki-light":"#032F62","--shiki-dark":"#9ECBFF"}},"ghcr.io/ziptwig/ziptwig:v1.0.1")]),n(`
`),t("span",{class:"line"},[t("span",{style:{"--shiki-light":"#6F42C1","--shiki-dark":"#B392F0"}},"docker"),t("span",{style:{"--shiki-light":"#032F62","--shiki-dark":"#9ECBFF"}}," run"),t("span",{style:{"--shiki-light":"#005CC5","--shiki-dark":"#79B8FF"}}," -d"),t("span",{style:{"--shiki-light":"#005CC5","--shiki-dark":"#79B8FF"}}," --name"),t("span",{style:{"--shiki-light":"#032F62","--shiki-dark":"#9ECBFF"}}," ziptwig"),t("span",{style:{"--shiki-light":"#005CC5","--shiki-dark":"#79B8FF"}}," \\")]),n(`
`),t("span",{class:"line"},[t("span",{style:{"--shiki-light":"#005CC5","--shiki-dark":"#79B8FF"}},"  -p"),t("span",{style:{"--shiki-light":"#032F62","--shiki-dark":"#9ECBFF"}}," 127.0.0.1:8787:8080"),t("span",{style:{"--shiki-light":"#005CC5","--shiki-dark":"#79B8FF"}}," \\")]),n(`
`),t("span",{class:"line"},[t("span",{style:{"--shiki-light":"#005CC5","--shiki-dark":"#79B8FF"}},"  -e"),t("span",{style:{"--shiki-light":"#032F62","--shiki-dark":"#9ECBFF"}}," API_KEY"),t("span",{style:{"--shiki-light":"#005CC5","--shiki-dark":"#79B8FF"}}," -e"),t("span",{style:{"--shiki-light":"#032F62","--shiki-dark":"#9ECBFF"}}," DEFAULT_ORIGIN"),t("span",{style:{"--shiki-light":"#005CC5","--shiki-dark":"#79B8FF"}}," \\")]),n(`
`),t("span",{class:"line"},[t("span",{style:{"--shiki-light":"#005CC5","--shiki-dark":"#79B8FF"}},"  -v"),t("span",{style:{"--shiki-light":"#032F62","--shiki-dark":"#9ECBFF"}}," ziptwig-data:/var/lib/ziptwig"),t("span",{style:{"--shiki-light":"#005CC5","--shiki-dark":"#79B8FF"}}," \\")]),n(`
`),t("span",{class:"line"},[t("span",{style:{"--shiki-light":"#032F62","--shiki-dark":"#9ECBFF"}},'  "'),t("span",{style:{"--shiki-light":"#24292E","--shiki-dark":"#E1E4E8"}},"$image"),t("span",{style:{"--shiki-light":"#032F62","--shiki-dark":"#9ECBFF"}},'"')])])])],-1)])]),_:1})]))}});export{Nt as __pageData,Mt as default};

// The second opinion (E2 in index.html) with a stand-in for its worker and a virtual clock: when it is asked, what a yes and a no change,
// and that everything stays as it was when it is not there or too slow.   node ear2_unit.js [app.html]
const {chromium}=require("playwright");const fs=require("fs");
(async()=>{const b=await chromium.launch({args:["--disable-dev-shm-usage"]});const p=await b.newPage();p.on("pageerror",e=>{console.log("PAGEERR",e.message);fail++});let pass=0,fail=0;const T=(n,ok,x)=>{ok?pass++:fail++;console.log((ok?"PASS":"FAIL")+" "+n+(x?" – "+x:""))};
await p.route("**/ohr/**",r=>r.abort());await p.goto(process.argv[2]||"http://localhost:8770/index.html");await p.waitForTimeout(900);
await p.evaluate(()=>{window.__said=[];lsSayWord=i=>{window.__said.push(LS.expN[i])};lsBeep=()=>{};toast=()=>{};window.__NA=new Set();window.__t=0;lsNow=()=>window.__t;window.setTimeout=()=>0;lsUpdateFromHeard=()=>{};
 E2.ready=()=>!window.__e2off;window.__yes=[];window.__lat=200;window.__q=[];window.__asked=[];E2.ask=(o,f)=>{const h=o.heard[0];window.__asked.push(o.want+"/"+h);const y=window.__yes.includes(o.want+"/"+h);window.__q.push([window.__t+window.__lat,()=>f(y?9:-9,y?-1:-30)])};
 window.start=text=>{window.__asked=[];window.__q=[];window.__said=[];lsStart({id:"u"+Math.random(),level:"mittel",title:"T",text,lang:"de",q:[["?",["a","b","c"]]]});const L=LS;L.mode="mic";L.phase="reading";L.srLive=true;L.eng="ohr";LSLANG="de";LSOOV=new Set();LSALIAS=new Map();L.e2=e2New();L.e2.n=L.e2.buf.length;window.__in=["",""]};
 window.tick=()=>{const L=LS,[a,c]=window.__in;for(const z of window.__q.filter(z=>z[0]<=window.__t)){window.__q.splice(window.__q.indexOf(z),1);z[1]()}const f=a?a.split(" "):[],w=[...f,...(c?c.split(" "):[])];L._e2raw=w;const x=w.map((q,k)=>e2Fix(L,q,k));L.srFin=x.slice(0,f.length);L.srFinN=f.length;L.srAlt=x.map(()=>window.__NA);L.srText=x.join(" ");lsAdvance(heardTokens(L.srText))};
 window.run=ev=>{let i=0;for(let t=0;t<=ev[ev.length-1][0]+.001;t+=.05){window.__t=Math.round(t*1000);while(i<ev.length&&ev[i][0]<=t+.001)window.__in=[ev[i][1],ev[i++][2]||""];window.tick()}
  return LS.expN.map((x,k)=>(LS.retry&&k===LS.retry.idx?"!"+LS.retry.tries:({ok:"✓",fixed:"✓f",bad:"✗",miss:"_",skip:"∅"})[LS.wst[k]]||"?")+x).join(" ")}});
const R=(text,yes,ev,lat)=>p.evaluate(([t,y,e,l])=>{window.__yes=y;window.__lat=l||200;window.start(t);const s=window.run(e);return{s,asked:window.__asked,said:window.__said,text:LS.srText}},[text,yes,ev,lat]);
let r=await R("Die Kinder führen den Hund.",["führen/fühlen"],[[.3,"","die"],[.6,"","die kinder"],[1,"","die kinder fühlen"],[1.5,"","die kinder fühlen den"],[1.9,"","die kinder fühlen den hund"],[2.6,"die kinder fühlen den hund"]]);
T("a word the quick ear mixed up does not stop the reader and is written as it was read",r.s==="✓die ✓kinder ✓führen ✓den ✓hund"&&r.text.includes("führen"),r.s+" | "+r.text);
r=await R("Die Kinder führen den Hund.",[],[[.3,"","die"],[.6,"","die kinder"],[1,"","die kinder fühlen"],[2.2,"","die kinder fühlen"]]);
T("a real misreading still stops",r.s==="✓die ✓kinder !1führen ?den ?hund",r.s+" asked "+r.asked);
r=await R("Die Kinder führen den Hund.",[],[[.3,"","die"],[.6,"","die kinder"],[1,"","die kinder fühlen"],[1.6,"","die kinder fühlen"],[2.4,"","die kinder fühlen führen"],[3,"","die kinder fühlen führen den hund"],[4,"die kinder fühlen führen den hund"]]);
T("after a stop the word read right goes on",r.s==="✓die ✓kinder ✓fführen ✓den ✓hund",r.s);
await p.evaluate(()=>{window.__n=0;const a=E2.ask;window.__ask0=a;E2.ask=(o,f)=>{window.__n++;const y=o.want==="führen"&&window.__t>2300;window.__asked.push(o.want+"/"+o.heard[0]);window.__q.push([window.__t+200,()=>f(y?9:-9,y?-1:-30)])}});
r=await R("Die Kinder führen den Hund.",[],[[.3,"","die"],[.6,"","die kinder"],[1,"","die kinder fühlen"],[1.6,"","die kinder fühlen"],[2.5,"","die kinder fühlen fühlen"],[3.4,"","die kinder fühlen fühlen den hund"],[4.2,"die kinder fühlen fühlen den hund"]]);
T("second try read right but heard wrong again: accepted, no third try needed",/✓fführen ✓den ✓hund/.test(r.s)&&!r.said.length,r.s);
await p.evaluate(()=>{E2.ask=window.__ask0});
r=await R("Die Kinder führen den Hund.",["führen/fühlen"],[[.3,"","die"],[.6,"","die kinder"],[1,"","die kinder fühlen"],[2.2,"","die kinder fühlen"]],5000);
T("too slow: decided without it",r.s.includes("!1führen"),r.s);
r=await R("Der grosse Hund spielt im Garten.",["spielt/im"],[[.3,"","der"],[.6,"","der grosse"],[.9,"","der grosse hund"],[1.5,"","der grosse hund im"],[1.9,"","der grosse hund im garten"],[2.8,"der grosse hund im garten"]]);
T("a word the quick ear lost altogether is found again",r.s==="✓der ✓grosse ✓hund ✓spielt ✓im ✓garten",r.s+" asked "+r.asked);
r=await R("Der grosse Hund spielt im Garten.",[],[[.3,"","der"],[.6,"","der grosse"],[.9,"","der grosse hund"],[1.5,"","der grosse hund im"],[1.9,"","der grosse hund im garten"],[2.8,"der grosse hund im garten"]]);
T("a word that was really left out stops",r.s.includes("!1spielt"),r.s);
await p.evaluate(()=>{window.__e2off=true});r=await R("Die Kinder führen den Hund.",["führen/fühlen"],[[.3,"","die"],[.6,"","die kinder"],[1,"","die kinder fühlen"],[1.5,"","die kinder fühlen den"]]);
T("not loaded: exactly as before, never asked",r.s.includes("!1führen")&&!r.asked.length,r.s);
console.log(pass+" passed, "+fail+" failed");await b.close();process.exit(fail?1:0)})();

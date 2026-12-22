// The app opens from the device (sw.js): at once, without a connection, and still moves to a new version by itself.
// Runs its own small server on a copy of the page, so that «a new version is published» can be played through.
const {chromium}=require("playwright"),http=require("http"),fs=require("fs"),path=require("path");const DIR=path.join(__dirname,"../..");
(async()=>{let pass=0,fail=0;const T=(n,ok,x)=>{ok?pass++:fail++;console.log((ok?"PASS":"FAIL")+" "+n+(x?" – "+x:""))};
let html=fs.readFileSync(DIR+"/index.html","utf8"),ver=html.match(/^const APPV="([^"]*)"/m)[1],up=true,slow=0,hits=[];
const TYPES={html:"text/html; charset=utf-8",js:"text/javascript",woff2:"font/woff2",json:"application/json",png:"image/png",jpg:"image/jpeg",txt:"text/plain",webmanifest:"application/manifest+json"};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split("?")[0]).replace(/^\/app\//,"");hits.push(q.url);if(!up)return q.socket.destroy();setTimeout(()=>{if(u===""||u==="index.html"){r.writeHead(200,{"content-type":TYPES.html,"cache-control":"max-age=600"});return r.end(html)}
 if(u==="version.txt"){r.writeHead(200,{"content-type":"text/plain"});return r.end(ver)}if(/^(ohr|voice)\//.test(u)){r.writeHead(404);return r.end()}
 const f=path.join(DIR,u);fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{"content-type":TYPES[f.split(".").pop()]||"application/octet-stream"});r.end(e?"":d)})},slow)}).listen(0,"127.0.0.1");await new Promise(r=>srv.on("listening",r));
const URL=`http://127.0.0.1:${srv.address().port}/app/`;
const b=await chromium.launch({args:["--disable-dev-shm-usage"]}),ctx=await b.newContext({viewport:{width:390,height:844}});
await ctx.addInitScript(()=>{localStorage.setItem("pl-sw","test");localStorage.setItem("pl-family-asked","1");if(localStorage.getItem("lernquest.v1"))return;localStorage.setItem("lernquest.v1",JSON.stringify({name:"Nico",grade:6,gradeSet:true,region:"ost",wishes:[],progress:{},cards:{},history:{},coins:10,deck:[],tutor:{v:1,cur:null,profiles:[{id:"t",name:"Nico",setup:true,from:"de",to:"fr",level:"A1"}]}}))});
await ctx.route(/^https:/,r=>r.abort());
let p=await ctx.newPage();const errs=[];p.on("pageerror",e=>errs.push(e.message));const ready=()=>p.waitForFunction("typeof stateReady!=='undefined'&&stateReady");
await p.goto(URL);await ready();await p.waitForFunction(()=>navigator.serviceWorker.controller,null,{timeout:15000});await p.waitForTimeout(5000);
const cached=await p.evaluate(async()=>(await (await caches.open("pokelearn-app-1")).keys()).map(k=>k.url.replace(/.*\/app\//,"")));T("the page, the typefaces and the language course's program are on the device",["index.html","fonts/fredoka.woff2","fonts/nunito.woff2"].every(x=>cached.includes(x))&&cached.some(x=>/^tutor\/tutor\.js\?v=/.test(x)),cached.join(" "));
// a slow network does not slow the opening down
slow=1500;let t=Date.now();await p.reload();await ready();T("with a network that takes 1.5 s per answer it still opens at once",Date.now()-t<1200,Date.now()-t+" ms");slow=0;await p.waitForTimeout(2500);
// no network at all
up=false;t=Date.now();await p.reload();await ready();T("it opens without a connection",await p.locator("#dkHome").isVisible(),Date.now()-t+" ms");
T("with its own typefaces",await p.evaluate(async()=>{await document.fonts.ready;return document.fonts.check("600 20px Fredoka")&&[...document.fonts].some(f=>f.family.includes("Fredoka")&&f.status==="loaded")}));
await p.evaluate(()=>{const t=topicsFor("ma")[0];startRound("ma",t,"mittel")});T("and a maths round can be played",await p.locator("#qBody .ans, #qBody .opt, #qBody svg").first().isVisible());await p.evaluate(()=>leaveRound());
// a link with something behind the «?» gets the same page, and version.txt is never answered from the device
await p.goto(URL+"?x=1").catch(()=>{});await ready();T("a link with an addition opens too",await p.evaluate(()=>location.search)==="?x=1");
T("the version is always asked for on the network",await p.evaluate(()=>fetch("version.txt?u=1",{cache:"no-store"}).then(()=>false,()=>true)));
// a new version is published
up=true;await p.goto(URL);await ready();const old=ver;ver="20990101-0000";const next=html.replace(`const APPV="${old}"`,`const APPV="${ver}"`);
// first only version.txt has arrived: nothing may happen yet
await p.evaluate(()=>{window.__same=1;document.dispatchEvent(new Event("visibilitychange"))});await p.waitForTimeout(1500);T("version.txt alone (page not there yet): no reload",await p.evaluate(()=>window.__same===1&&APPV)===old);
html=next;await p.evaluate(()=>document.dispatchEvent(new Event("visibilitychange")));await p.waitForFunction(v=>typeof APPV!=="undefined"&&APPV===v,ver,{timeout:8000}).catch(()=>{});await ready();T("the new version is loaded within seconds, by itself",await p.evaluate(()=>APPV)===ver);
up=false;await p.reload();await ready();T("and it is the new one that opens without a connection",await p.evaluate(()=>APPV)===ver);up=true;
// a broken page on the device heals at the next opening
await p.evaluate(async()=>{const c=await caches.open("pokelearn-app-1");await c.put(new URL("index.html",location.href).href,new Response("<!doctype html><title>kaputt</title><body>x</body></html>",{headers:{"content-type":"text/html"}}))});
await p.reload();const broken=await p.title();await p.waitForTimeout(1500);await p.reload();await ready();T("a broken copy is replaced at the next opening",broken==="kaputt"&&await p.title()==="PokeLearn");
// a cut-off download is never kept
const good=html;html=html.slice(0,200000);await p.reload();await ready();await p.waitForTimeout(1200);html=good;up=false;await p.reload();await ready();T("a download that broke off is not kept",await p.title()==="PokeLearn");up=true;
T("no page errors",!errs.length,errs.join(" | ").slice(0,200));
console.log(`\n${pass} passed, ${fail} failed`);await b.close();srv.close();process.exit(fail?1:0)})();

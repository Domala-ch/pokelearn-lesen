// «Zuerst vorlesen lassen»: every sentence in the natural recording (or the PokeLearn voice), the word that is said is marked, it can be
// stopped at once; the list of recordings is known before anything else; word sounds do not start the big voice model for nothing.
//   node tools/qa/readaloud.js <url>
const {chromium}=require("playwright"),fs=require("fs"),path=require("path");(async()=>{const url=process.argv[2]||"http://localhost:8770/index.html",dir=path.join(__dirname,"../../audio/v/");let pass=0,fail=0;const T=(n,ok,x)=>{ok?pass++:fail++;console.log((ok?"PASS":"FAIL")+" "+n+(x!==undefined?" – "+x:""))};
const mp3=fs.readFileSync(path.join(dir,"punct-de-f.mp3"));const b=await chromium.launch({args:["--autoplay-policy=no-user-gesture-required"]});
const ctx=await b.newContext({viewport:{width:390,height:844}});await ctx.addInitScript(()=>{localStorage.setItem("pl-family-asked","1");localStorage.setItem("pl-fix-2212","1");window.__TU_REC="http://rec.test/t/";localStorage.setItem("lernquest.v1",JSON.stringify({name:"Nico",grade:6,gradeSet:true,region:"ost",deck:[],wishes:[],progress:{},cards:{},history:{},coins:1}))});
let drop=[],keys=[],vix=0,voice=0,offline=false;
await ctx.route("**/*",async r=>{const u=r.request().url(),H={"access-control-allow-origin":"*"};if(offline&&!u.includes("localhost"))return r.abort();if(u.endsWith("/t/index.json"))return r.fulfill({json:{k:Object.fromEntries(keys.map(k=>[k,1]))},headers:H});if(u.startsWith("http://rec.test/"))return r.fulfill({body:mp3,headers:H,contentType:"audio/mpeg"});
 if(u.includes("raw.github")&&u.includes("audio/v/")){vix++;return r.fulfill({body:fs.readFileSync(path.join(dir,path.basename(u.split("?")[0]))),headers:H})}if(/\/voice\//.test(u)){voice++;return r.abort()}if(/\/ohr\/|version\.txt|api\.github/.test(u))return r.abort();return r.continue()});
const open=async()=>{const p=await ctx.newPage();p.on("pageerror",e=>{console.log("PAGEERR",e.message);fail++});await p.goto(url);await p.waitForFunction("typeof stateReady!=='undefined'&&stateReady");await p.evaluate(()=>{window.__play=[];const o=playPCM;playPCM=(a,sr,x)=>{window.__play.push(a.length);return o(a.subarray(0,Math.min(a.length,sr*.6)),sr,x)}});return p};
let p=await open();const S=await p.evaluate(()=>LSB.map(t=>lsSents(toks(t.text),lsSidx(toks(t.text))).map(q=>[q.t,sayKey(q.t,"de")])));keys=S.flat().map(x=>x[1]);
T("the sentences together are the whole text",await p.evaluate(()=>LSB.every(t=>lsSents(toks(t.text),lsSidx(toks(t.text))).map(q=>q.t).join(" ").replace(/\s/g,"")===joinPlain(toks(t.text)).replace(/\s/g,""))));
const bank=new Set(JSON.parse(fs.readFileSync(path.join(dir,"bank-says.json"))).items.map(x=>x.k));T("all of them are on the list to be recorded",keys.every(k=>bank.has(k)),keys.length);
keys=keys.filter((k,i)=>i!==1);await p.evaluate(()=>{showView("lesen");lsStart(LSB[0])});
await p.evaluate(()=>{LIVE.ok=()=>true;LIVE.synth=async t=>{window.__syn=(window.__syn||[]).concat(t);const a=new Float32Array(12000).fill(.02);a.sr=24000;return a};window.__marks=new Set();setInterval(()=>{const e=document.querySelector("#lsText .say");if(e)__marks.add(e.dataset.wi)},25);window.__dev=0;speechSynthesis.speak=()=>{window.__dev++}});
await p.locator('[data-la="tts"]').click();await p.waitForFunction(n=>__play.length>=n,S[0].length,{timeout:30000});await p.waitForSelector('[data-la="mic"]',{timeout:9000});
const r=await p.evaluate(()=>({n:__play.length,syn:__syn,dev:__dev,marks:__marks.size,left:document.querySelectorAll("#lsText .say").length,phase:LS.phase}));
T("every sentence is spoken, only the unrecorded one by the voice on the device, none by the plain device voice",r.n===S[0].length&&r.syn.length===1&&r.syn[0]===S[0][1][0]&&!r.dev,JSON.stringify({sentences:r.n,device:r.syn.length,plain:r.dev}));
T("the word that is said is marked",r.marks>r.n&&r.left===0,r.marks+" words seen marked");T("afterwards the text is ready to be read",r.phase==="ready");
await p.locator('[data-la="tts"]').click();await p.waitForFunction(()=>__play.length>9||LS.phase==="tts");await p.waitForTimeout(500);const n=await p.evaluate(()=>__play.length);await p.locator('[data-la="ttsStop"]').click();await p.waitForTimeout(1200);T("«Vorlesen stoppen» stops it at once",await p.evaluate(n=>__play.length===n&&LS.phase==="ready",n));
await p.close();
// ---- the list of recordings
p=await open();await p.waitForTimeout(1500);T("the list of recordings is on the device",await p.evaluate(async()=>vidxKnown&&!!(await (await caches.open("pl-vidx")).match("i"))));await p.close();offline=true;p=await open();await p.waitForTimeout(1200);
T("and known without a connection",await p.evaluate(()=>vidxKnown&&Object.keys(VIDX.words||{}).length>1000));await p.close();offline=false;
voice=0;p=await open();await p.evaluate(()=>{const t=topicsFor("fr").find(t=>/^(zahlen|farben|tiere)$/.test(t.key))||topicsFor("fr")[0];wordsWarm((FR.farben||[]).map(x=>x.split("|")[0]),"fr")});await p.waitForTimeout(2500);T("recorded words do not start the big voice model",voice===0&&!(await p.evaluate(()=>LIVE.on())),voice);
// ---- memory: decoded recordings are limited
const m=await p.evaluate(async()=>{for(let i=0;i<14;i++)await recLoad("http://rec.test/t/x"+i+".mp3").then(b=>{});const one=(await recLoad("http://rec.test/t/x1.mp3")).length*4/1048576;return{one,held:Object.keys(RECBUF).length*one}});T("decoded sound stays below its limit",m.held<=46+m.one,Math.round(m.held)+" MB held");
console.log(`\n${pass} passed, ${fail} failed`);await b.close();process.exit(fail?1:0)})()

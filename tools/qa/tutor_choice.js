// Lena or Leo: each person chooses a tutor; face, voice, name and wording follow, and lessons are written for the chosen one
const {chromium}=require("playwright"),crypto=require("crypto");
const APP=process.argv[2]||"http://localhost:8770/index.html",ROOT=APP.replace(/[^/]*$/,"");
const course=(id,name,from,to,o)=>Object.assign({id,name,kid:true,from,to,va:"",level:"A1",lv0:false,setup:true,placed:true,why:"",interests:"",mins:15,unit:0,units:{},srs:[],errs:[],gr:[],sk:{},dial:0,rec:[],est:[],streak:0,last:"",lessons:0,next:null,slow:true,mute:false,day:{k:"",pts:0}},o||{});
(async()=>{const b=await chromium.launch({args:["--disable-dev-shm-usage"]});let pass=0,fail=0;const T=(n,ok,x)=>{ok?pass++:fail++;console.log((ok?"PASS":"FAIL")+" "+n+(x?" – "+x:""))};
async function open(tutor,setup){const ctx=await b.newContext({viewport:{width:393,height:852}});
 await ctx.addInitScript(st=>{if(localStorage.getItem("lernquest.v1"))return;localStorage.setItem("pl-family-asked","1");window.__TU_FAST=true;localStorage.setItem("pl-claude-key","test");localStorage.setItem("lernquest.v1",JSON.stringify(st))},{name:"Nico",grade:6,gradeSet:true,region:"ost",wishes:[],progress:{},cards:{},history:{},coins:10,deck:[],tutor});
 const p=await ctx.newPage();p.errs=[];p.got=[];p.on("pageerror",e=>{p.errs.push(e.message);console.log("PAGEERR",e.message)});p.on("request",r=>p.got.push(r.url()));p.on("dialog",d=>d.accept());await p.route("**/ohr/**",r=>r.abort());await p.route("**/voice/**",r=>r.abort());
 await p.goto(APP);await p.waitForFunction("typeof stateReady!=='undefined'&&stateReady");
 // the voice on the device is replaced by a recorder: which voice was asked for
 await p.evaluate(`sample=(${require("./tutor_mock.js").toString()})();window.__TU_NOREC=true;window.__voices=[];LIVE.ok=()=>true;LIVE.synth=async(t,l,s,v)=>{__voices.push(v);return null};LIVE.warm=(L,l,s,pr,v)=>{__voices.push(v)}`);
 if(setup)await p.evaluate(setup);await p.locator("#tuHome").click();await p.waitForSelector("#tuRoot .tu-body *",{timeout:30000});await p.waitForTimeout(300);return p}
const txt=(p,s)=>p.evaluate(s=>{const e=document.querySelector(s);return e?e.innerText.replace(/\s+/g," ").trim():""},s);
const calls=(p,needle)=>p.evaluate(n=>sample.log.filter(x=>x.p.includes(n)).length,needle);
const last=(p,needle)=>p.evaluate(n=>{const l=sample.log.filter(x=>x.p.includes(n));return l.length?l[l.length-1].p:""},needle);

/* ---- the home button and the choice ---- */
const slow=()=>{const j0=sample.json;sample.json=async(pr,o)=>{if(/writing one lesson|second teacher/.test(pr))await new Promise(r=>setTimeout(r,600));return j0(pr,o)}};
let p=await open({v:1,cur:null,profiles:[course("k1","Nico","de","fr")]},slow);
T("the entry is called «Sprachen lernen» and names both tutors",/Sprachen lernen/.test(await p.evaluate(()=>document.getElementById("tuHome").innerText))&&/Lena oder Leo/.test(await p.evaluate(()=>document.getElementById("tuHome").innerText)));
let pick=await p.evaluate(()=>[...document.querySelectorAll(".tu-tp")].map(b=>b.innerText.trim()+":"+b.getAttribute("aria-checked")));
T("the first screen offers Lena and Leo; Lena is the start",pick.join()==="Lena:true,Leo:false"&&/Mit wem lernst du\?/.test(await txt(p,".tu-tsec")),pick.join());
T("Lena's picture is shown",/lena\.jpg/.test(await p.evaluate(()=>document.querySelector("#tuStage .tu-still").src)));
await p.locator('.tu-tp[data-tu="leo"]').click();await p.waitForFunction(()=>document.querySelector('.tu-tp[data-tu="leo"]').classList.contains("on"));await p.waitForTimeout(900);
T("choosing Leo is kept with the person",await p.evaluate(()=>S.tutor.who==="leo"&&JSON.parse(localStorage.getItem("lernquest.v1")).tutor.who==="leo"));
T("Leo's picture and Leo's face are loaded",/leo\.jpg/.test(await p.evaluate(()=>document.querySelector("#tuStage .tu-still").src))&&p.got.some(u=>/tutor\/leo\/face\.json/.test(u))&&p.got.some(u=>/tutor\/leo\/mouth\.jpg/.test(u)));
T("he introduces himself as a man",/Ich bin Leo, dein Sprachtutor\./.test(await txt(p,".tu-sub")),await txt(p,".tu-sub"));
T("he speaks with a man's voice",await p.evaluate(()=>__voices.length>0&&__voices[__voices.length-1]==="M4"),await p.evaluate(()=>__voices.slice(-3).join()));
/* ---- texts and lessons follow ---- */
await p.locator(".tu-p[data-id]").click();await p.waitForSelector("#tuLs .tu-prep");let prep=await txt(p,"#tuLs");
T("texts name Leo and speak of him as «er»",/Leo (bereitet deine Lektion vor|prüft die Lektion noch einmal)/.test(prep)&&/Er schreibt die Lektion/.test(prep),prep);
await p.waitForSelector("#tuStart",{timeout:20000});let lp=await last(p,"writing one lesson");
T("the lesson is written for Leo: a man, who plays a male character",/THE TUTOR who speaks with the learner is called Leo and is a man/.test(lp)&&/plays a male character/.test(lp));
T("the lesson records its tutor",await p.evaluate(()=>S.tutor.profiles[0].next.les.tu==="leo"));
await p.locator("#tuMS").click();await p.waitForSelector("[data-i]");T("«Frei sprechen» speaks of Leo",/Unterhalte dich mit Leo .* Er passt sich deinem Niveau an\./.test(await txt(p,"#tuRoot .tu-body")),await txt(p,"#tuRoot .tu-body"));
await p.locator("[data-i]").first().click();await p.waitForFunction(()=>sample.log.some(x=>x.p.includes("in a spoken conversation")),null,{timeout:15000});let tp=await last(p,"in a spoken conversation");
T("in conversation Claude is Leo, a man",/^You are Leo \(a man\), a warm, patient French tutor/.test(tp)&&/you speak as a man/.test(tp),tp.slice(0,90));
/* ---- back to Lena: a prepared lesson of the other tutor is not used, a begun one is kept ---- */
await p.locator("#tuBack").click();await p.waitForSelector("#tuStart, #tuLs .tu-prep",{timeout:15000});await p.locator("#tuSw").click();await p.waitForSelector(".tu-tp");const w0=await calls(p,"writing one lesson");
await p.locator('.tu-tp[data-tu="lena"]').click();await p.waitForFunction(()=>S.tutor.who==="lena");await p.waitForTimeout(700);
T("Lena introduces herself as a woman, with a woman's voice",/Ich bin Lena, deine Sprachtutorin\./.test(await txt(p,".tu-sub"))&&await p.evaluate(()=>__voices[__voices.length-1]==="F3"),await txt(p,".tu-sub"));
await p.locator(".tu-p[data-id]").click();await p.waitForSelector("#tuLs .tu-prep",{timeout:8000}).then(()=>T("the lesson prepared for Leo is not offered with Lena",true),()=>T("the lesson prepared for Leo is not offered with Lena",false));
await p.waitForSelector("#tuStart",{timeout:20000});T("a new lesson is written for Lena",(await calls(p,"writing one lesson"))===w0+1&&await p.evaluate(()=>S.tutor.profiles[0].next.les.tu==="lena")&&/is called Lena and is a woman/.test(await last(p,"writing one lesson")));
await p.evaluate(()=>{S.tutor.profiles[0].next.pos={i:2,steps:["intro","warm","listen","check"],k:0};save()});await p.locator("#tuSw").click();await p.waitForSelector(".tu-tp");await p.locator('.tu-tp[data-tu="leo"]').click();await p.waitForFunction(()=>S.tutor.who==="leo");const w1=await calls(p,"writing one lesson");
await p.locator(".tu-p[data-id]").click();await p.waitForSelector("#tuStart",{timeout:8000});await p.waitForTimeout(500);
T("a lesson that is already begun is kept when the tutor changes",(await calls(p,"writing one lesson"))===w1&&/Lektion fortsetzen/.test(await txt(p,"#tuLs")),await txt(p,"#tuLs"));
T("no page errors",p.errs.length===0,p.errs.join(" | "));await p.context().close();

/* ---- other languages; a person without a course ---- */
p=await open({v:1,cur:null,who:"leo",profiles:[course("f1","Nico","fr","de",{kid:false}),course("f2","Nico","pt","de",{kid:false})]},slow);await p.waitForTimeout(900);
T("French: Leo is «content», not «contente»",/Content de te voir\./.test(await txt(p,".tu-sub")),await txt(p,".tu-sub"));
T("French chooser",/Avec qui apprends-tu\s\?/.test(await txt(p,".tu-tsec")),await txt(p,".tu-tsec"));
await p.locator(".tu-p[data-id]").nth(1).click();await p.waitForSelector("#tuLs .tu-prep");T("Portuguese: «O Leo», not «A Leo»",/O Leo está a (preparar a tua lição|rever a lição)/.test(await txt(p,"#tuLs"))&&/ele escreve/.test(await txt(p,"#tuLs")),await txt(p,"#tuLs"));await p.context().close();
p=await open(undefined,()=>{S.name="Papa"});await p.waitForSelector("#tuSave");
T("someone without a course chooses the tutor in the first form",await p.locator(".tu-form .tu-tp").count()===2);
await p.locator('.tu-form .tu-tp[data-tu="leo"]').click();await p.waitForFunction(()=>S.tutor.who==="leo");await p.waitForSelector('.tu-form .tu-tp[data-tu="leo"].on');
T("the form keeps what was entered and shows Leo",/leo\.jpg/.test(await p.evaluate(()=>document.querySelector("#tuStage .tu-still").src))&&await p.locator("#tuSave").count()===1);
T("no page errors (form)",p.errs.length===0,p.errs.join(" | "));await p.context().close();

/* ---- Leo has his own face ---- */
const get=async f=>{const r=await fetch(ROOT+f);return r.ok?crypto.createHash("md5").update(Buffer.from(await r.arrayBuffer())).digest("hex"):""};
const files=["base.jpg","mouth.jpg","eyes.jpg","mouth_mask.png","eyes_mask.png","face.json"],same=[];for(const f of files){const a=await get("tutor/lena/"+f),c=await get("tutor/leo/"+f);if(!c||a===c)same.push(f)}
T("Leo's pictures exist and are his own (not Lena's)",!same.length&&(await get("tutor/leo.jpg"))!==(await get("tutor/lena.jpg"))&&!!(await get("tutor/leo.jpg")),same.join(", "));
console.log(`\n${pass} passed, ${fail} failed`);await b.close();process.exit(fail?1:0)})();

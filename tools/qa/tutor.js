// walks through the tutor like a learner: profile → placement → overview → a whole lesson → practice modes
const {chromium}=require("playwright"),fs=require("fs"),path=require("path");
// VIEW=320x568 (or any size) walks the same way on another screen; every screenshot is also measured (see layout.js)
const [VW,VH]=(process.env.VIEW||"390x844").split("x").map(Number),LAY=require("./layout.js").audit,layout={};
const SHOTS=path.join(require("os").tmpdir(),"tutor-shots",VW+"x"+VH);fs.mkdirSync(SHOTS,{recursive:true});
(async()=>{const b=await chromium.launch({args:["--disable-dev-shm-usage","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]});let pass=0,fail=0;const T=(n,ok,x)=>{ok?pass++:fail++;console.log((ok?"PASS":"FAIL")+" "+n+(x?" – "+x:""))};
const ctx=await b.newContext({viewport:{width:VW,height:VH},deviceScaleFactor:VW>700?1:2});
await ctx.addInitScript(()=>{localStorage.setItem("pl-family-asked","1");window.__TU_FAST=true;localStorage.setItem("pl-claude-key","test");if(localStorage.getItem("lernquest.v1"))return;localStorage.setItem("lernquest.v1",JSON.stringify({name:"Nico",grade:6,gradeSet:true,region:"ost",wishes:[],progress:{},cards:{},history:{},coins:10,pin:"1234",deck:[]}));localStorage.setItem("pl-claude-key","test")});
const p=await ctx.newPage();const errs=[];p.on("pageerror",e=>{errs.push(e.message);console.log("PAGEERR",e.message)});p.on("console",m=>{if(m.type()==="error"&&!/Failed to load resource|ERR_/.test(m.text()))console.log("console:",m.text().slice(0,200))});
p.on("dialog",d=>d.accept());await p.route("**/ohr/**",r=>r.abort());await p.route("**/voice/**",r=>r.abort());
await p.goto(process.env.URL||"http://localhost:8770/index.html");await p.waitForFunction("typeof stateReady!=='undefined'&&stateReady",null,{timeout:30000});
await p.evaluate(`sample=(${require("./tutor_mock.js").toString()})();LIVE.fail("test");`);
const shot=async n=>{await p.waitForTimeout(250);await p.screenshot({path:path.join(SHOTS,n+".jpg"),type:"jpeg",quality:70});const pr=await p.evaluate(LAY,{root:"#tuRoot"});if(pr.length)layout[n]=pr};
const txt=sel=>p.locator(sel).innerText();const click=sel=>p.locator(sel).first().click();
T("home button visible",await p.locator("#tuHome").isVisible());
await click("#tuHome");await p.waitForSelector("#tuStage",{timeout:20000});
await p.waitForFunction("document.getElementById('tuStage').classList.contains('live')",null,{timeout:60000}).then(()=>T("3D face loaded",true),()=>T("3D face loaded",false));
await p.waitForSelector("#tuSave");await shot("01-first-course");T("without a course the language choice opens at once, for the signed-in child",await p.evaluate(()=>{const n=document.getElementById("tuName");return n.value==="Nico"&&n.offsetParent===null&&document.getElementById("tuKid").checked}));
// --- an adult's course: Portuguese speaker learning German, with placement ---
await p.uncheck("#tuKid");await click('[data-k="from"] [data-v="pt"]');
T("form switches to Portuguese",/quero aprender/i.test(await txt("#tuBody")));
await click('[data-k="to"] [data-v="de"]');await click('[data-k="_lv"] [data-v="2"]');await shot("02-setup-pt");await click("#tuSave");
await p.waitForSelector("#tuGo");T("placement offered",(await txt("#tuBody")).includes("teste"));await shot("03-place");await click("#tuGo");
// placement: answer A1 right (3), A2 right (2 of 3), B1 wrong → B1 is where the course starts
const answer=async right=>{await p.waitForSelector("#tuItem .opt:not([disabled])");const a=await p.evaluate(()=>{const q=document.querySelector("#tuItem .tu-qt").textContent.trim();const it=sample.log.find(x=>x.p.includes("placement test"));return q});
  const ok=await p.evaluate(({right})=>{const els=[...document.querySelectorAll("#tuItem .opt")];const all=window.__PLACE;const q=document.querySelector("#tuItem .tu-qt").textContent.replace(/\s+/g," ").trim();const it=all.find(x=>x.q.replace("___","").replace(/\s+/g," ").trim()===q);if(!it)return"noitem:"+q;const good=it.opts[it.a];const el=right?els.find(e=>e.textContent.replace(/\u00a0/g," ")===good):els.find(e=>e.textContent.replace(/\u00a0/g," ")!==good&&e.dataset.i!=="-1");el.click();return"ok"},{right});if(ok!=="ok")console.log("  placement:",ok);await p.waitForTimeout(330)};
await p.evaluate(async()=>{window.__PLACE=(await sample.json("placement test")).items});
for(const r of [1,1,1, 1,1,0, 0,0,1])await answer(!!r);
await p.waitForSelector(".tu-lvbig");T("placed at B1",(await txt(".tu-lvbig"))==="B1",await txt(".tu-lvbig"));T("the placement test went through the second check",await p.evaluate(()=>sample.log.some(x=>x.p.includes("A colleague wrote the placement test"))));await shot("04-placed");
await click("#tuGo2");await p.waitForSelector("#tuStart",{timeout:15000});T("overview in Portuguese with lesson ready",(await txt("#tuBody")).includes("Começar a lição"));await shot("05-home-pt");
const lp=await p.evaluate(()=>sample.log.filter(x=>x.p.includes("writing one lesson")).pop().p);
T("lesson prompt: German for a Portuguese speaker at B1",/expert German teacher/.test(lp)&&/native language Portuguese/.test(lp)&&/CEFR level B1/.test(lp)&&/ADAPTATION/.test(lp));
// --- a second course, a child's one: German → French, beginner ---
await click("#tuSw");await p.waitForSelector(".tu-p[data-id]");T("the list asks what to learn and offers the course by its language",/O que queres aprender hoje\?/.test(await txt("#tuBody"))&&/Alemão/.test(await txt(".tu-p[data-id]")),await txt("#tuBody"));await shot("05b-what");
await click("#tuAdd");await p.waitForSelector("#tuSave");await click('[data-k="from"] [data-v="de"]');await click('[data-k="to"] [data-v="fr"]');await click('[data-k="_lv"] [data-v="0"]');await click("#tuSave");
await p.waitForSelector("#tuStart",{timeout:15000});T("beginner goes straight to the overview",(await txt("#tuBody")).includes("Lektion starten"));await shot("06-home-de");
await p.evaluate(()=>{const C=window.__TU_CORE,f=C.helpAfter;window.__help=[];C.helpAfter=(pp,w)=>{window.__help.push(JSON.parse(JSON.stringify(w||null)));return f(pp,w)}});   // what the lesson reports about written sentences
await click("#tuStart");await p.waitForSelector("#tuGo");await shot("10-intro");await click("#tuGo");
// listen
await p.waitForSelector(".tu-dlg");T("dialogue hidden at first",await p.locator(".tu-hid").count()===6);await shot("11-listen");await click("#tuSh");T("text shown on request",await p.locator(".tu-hid").count()===0);await click("#tuTr");await shot("12-listen-text");await click("#tuGo");
// generic exercise solver: answers from the mock lesson; `wrongAt` makes chosen items wrong
const L=await p.evaluate(()=>sample.json("writing one lesson"));
const solve=async(right)=>{await p.waitForSelector("#tuItem");const info=await p.evaluate(()=>{const it=document.getElementById("tuItem");return{mc:!!it.querySelector(".opt"),order:!!it.querySelector(".tu-pool"),input:!!it.querySelector("#tuIn"),dict:!!it.querySelector("#tuPl"),q:((it.querySelector(".tu-qt")||{}).textContent||"").replace(/\u00a0/g," "),eyebrow:(it.querySelector(".eyebrow")||{}).textContent||""}});
  const all=[...L.check,...L.exercises];const norm=s=>s.replace(/_+/g,"").replace(/\s+/g," ").trim();
  if(info.mc){const cand=all.find(x=>x.opts&&norm(x.q)===norm(info.q));const voc=L.vocab.find(v=>v.t===info.q.trim()||v.n===info.q.trim());const good=cand?cand.opts[cand.a]:voc?(voc.t===info.q.trim()?voc.n:voc.t):null;
   await p.evaluate(({good,right})=>{const els=[...document.querySelectorAll("#tuItem .opt")];(right?els.find(e=>e.textContent.replace(/\u00a0/g," ")===good):els.find(e=>e.textContent.replace(/\u00a0/g," ")!==good)).click()},{good,right});}
  else if(info.order){   // word cards: an «order» task, or – at the start of a language – a sentence to say or to write from hearing
   const bare=t=>t.split(/\s+/).map(w=>w.replace(/^[«"“„(¿¡]+|[.,;:!?…»"”)]+$/g,"")).filter(w=>/[\p{L}\p{N}]/u.test(w)),pool=await p.evaluate(()=>[...document.querySelectorAll("#tuItem .tu-pool .tu-chip")].map(e=>e.textContent));
   const tr=L.exercises.find(x=>x.type==="translate"&&x.n===info.q.trim()),has=ws=>{const left=pool.slice();return ws.every(w=>{const i=left.indexOf(w);if(i<0)return false;left.splice(i,1);return true})};
   const heard=info.dict?L.dialogue.lines.map(x=>x.t).filter(t=>has(bare(t))).sort((a,b)=>bare(b).length-bare(a).length)[0]:null;
   const ws=bare(info.dict?heard:tr?tr.a[0]:L.exercises.find(x=>x.type==="order").a);info.cards=!!(info.dict||tr);info.extra=pool.length-ws.length;if(!right)ws.reverse();
   for(const w of ws){await p.evaluate(w=>{[...document.querySelectorAll("#tuItem .tu-pool .tu-chip")].find(e=>e.textContent===w).click()},w)}await click("#tuCheck")}
  else if(info.dict){const t=await p.evaluate(()=>window.TUTOR._.TU.__d||"");const line=L.dialogue.lines.map(x=>x.t);const cur=await p.evaluate(()=>window.__lastSaid);await p.fill("#tuIn",right?(cur||line[0]):"blabla faux");await click("#tuCheck")}
  else if(info.input){const ex=L.exercises.find(x=>(x.type==="gap"&&norm(x.q)===norm(info.q))||(x.type==="fix"&&x.q===info.q.trim())||(x.type==="translate"&&x.n===info.q.trim()));await p.fill("#tuIn",right?ex.a[0]:"je ne sais pas");await click("#tuCheck")}
  await p.waitForSelector(".tu-fb",{timeout:8000});const ok=await p.locator(".tu-fb.ok").count()>0;return{ok,info}};
// remember what Lena last said (for the dictation)
await p.evaluate(()=>{const s0=speechSynthesis.speak.bind(speechSynthesis);speechSynthesis.speak=u=>{window.__lastSaid=u.text;try{s0(u)}catch(e){}}});
const next=()=>click("#tuNext");
// check (2)
let r=await solve(true);T("comprehension: right answer accepted",r.ok);await shot("13-check");await next();r=await solve(false);T("comprehension: wrong answer marked",!r.ok);await next();
// words
await p.waitForSelector(".tu-voc");await shot("14-words");await click("#tuGo");for(let i=0;i<4;i++){r=await solve(true);if(i===0)await shot("15-words-quiz");await next()}
// grammar
await p.waitForSelector(".tu-gr");T("grammar table shown",await p.locator(".tu-tab tr").count()===4);await shot("16-grammar");await click("#tuGo");
// practice: 7 items, the 3rd and 4th wrong → support switches on, both come back at the end
const seen=[];let cards=null;for(let i=0;i<9;i++){const wrong=i===2||i===3;r=await solve(!wrong);seen.push(r.ok);if(r.info.cards)cards=r;if(i===0)await shot("17-ex-mc");if(i===2)await shot("18-ex-gap-wrong");if(i===3){T("support switches on after two misses",(await txt(".tu-fb")).includes("helfe"));await shot("19-ex-order-wrong")}if(i===4)await shot("20-ex-fix");if(i===5)await shot("21-ex-translate");await next()}
T("practice: wrong items were asked again",seen.length===9&&seen.filter(x=>!x).length===2,seen.map(x=>x?1:0).join(""));
T("start of a language: the sentence to say is built from word cards, two of them do not belong",!!cards&&cards.ok&&cards.info.extra===2&&!cards.info.input,cards?JSON.stringify(cards.info):"no cards seen");
// write: dictation, then the text
await p.waitForSelector("#tuPl");await p.waitForTimeout(600);await shot("22-dict");r=await solve(true);T("dictation: what was heard is accepted",r.ok,await p.evaluate(()=>window.__lastSaid));T("start of a language: the dictation is built from word cards",r.info.cards&&r.info.dict&&!r.info.input);await shot("23-dict-ok");await next();
await p.waitForSelector("textarea#tuIn");
{const bl=await p.locator("#tuBl .tu-chip").allTextContents();await p.locator("#tuBl .tu-chip",{hasText:"je m'appelle"}).first().click();const v1=await p.inputValue("#tuIn");await p.locator("#tuBl .tu-chip").first().click();
 T("start of a language: the lesson's chunks lie ready as building blocks and are written by a tap",bl.length>=3&&await p.locator("#tuBl").isVisible()&&/^je m'appelle $/.test(v1)&&(await p.inputValue("#tuIn")).startsWith("je m'appelle "+bl[0].replace(/\s*…$/,"")),JSON.stringify([bl.length,v1,await p.inputValue("#tuIn")]));await shot("24a-write-blocks")}
await p.fill("#tuIn","Salut! Je mapelle Nico.");await click("#tuCheck");T("too short text is not sent",await p.locator("textarea#tuIn").count()===1);
await p.fill("#tuIn","Salut ! Je mapelle Nico. je es de Zoug.");await shot("24-write");await click("#tuCheck");await p.waitForSelector(".tu-corr");T("writing: mistakes marked and explained",await p.locator(".tu-mine mark").count()===2&&await p.locator(".tu-fixes li").count()===2);await shot("25-write-corrected");await click("#tuGo");
// shadowing (no microphone in the test browser)
await p.waitForSelector("#tuSh");await shot("26-shadow");for(let i=0;i<3;i++){await p.waitForSelector("#tuSh");await click("#tuGo");await p.waitForTimeout(80)}
// role-play, typed
await p.waitForSelector("#tuMsgs");await p.waitForFunction("document.querySelectorAll('.tu-b.t').length===1");await shot("27-talk");
for(const m of ["Salut, je m'appelle Nico.","Je viens Zoug.","Oui, j'aime le foot !"]){await p.waitForFunction("!window.TUTOR._.TU.talk||!window.TUTOR._.TU.talk.busy");if(!(await p.locator("#tuMsgs").count()))break;await p.fill("#tuIn",m);await click("#tuSend");await p.waitForTimeout(350);if(m.includes("Zoug"))await shot("28-talk-fix")}
await p.waitForSelector(".tu-corr",{timeout:10000});T("conversation feedback shown",(await txt("#tuBody")).includes("Je viens de Zoug."));await shot("29-talk-feedback");await click("#tuGo");
// end
await p.waitForSelector(".tu-done");const end=await txt("#tuBody");T("lesson summary",/\d+ \/ \d+/.test(end)&&end.includes("Sparziel"),end.replace(/\n+/g," | ").slice(0,160));await shot("30-end");
{const hp=await p.evaluate(()=>window.__help);T("the lesson reports its sentences (two to say, one from hearing; all right, all built from cards) for the help next time",hp.length===1&&JSON.stringify(hp[0])==='{"n":3,"ok":3,"own":0}',JSON.stringify(hp))}
const st=await p.evaluate(()=>{const P=S.tutor.profiles.find(x=>x.to==="fr");return{unit:P.unit,dial:P.dial,sk:P.sk,srs:P.srs.length,gr:P.gr.length,errs:P.errs.length,coins:S.coins,lessons:P.lessons,rec:P.rec}});console.log("  state:",JSON.stringify(st));
T("progress saved: next unit, words, grammar notebook, skills",st.unit===1&&st.srs>=8&&st.gr===1&&st.lessons===1&&Object.keys(st.sk).length>=4);T("points for the child's savings goal",st.coins>10,String(st.coins));
await click("#tuGo");await p.waitForSelector(".tu-skills");await p.waitForTimeout(400);await shot("31-home-after");
// grammar notebook + drill
await click("#tuMG");await p.waitForSelector(".tu-gd");await p.locator(".tu-gd summary").first().click();await shot("40-grammar-book");await click("[data-d]");for(let i=0;i<14;i++){await p.waitForSelector("#tuItem,.tu-done");if(await p.locator(".tu-done").count())break;const it=await p.evaluate(()=>({mc:!!document.querySelector("#tuItem .opt"),pool:!!document.querySelector("#tuItem .tu-pool")}));
  if(it.mc)await click("#tuItem .opt");else if(it.pool){for(let k=0;k<6;k++){if(!(await p.locator("#tuItem .tu-pool .tu-chip").count()))break;await click("#tuItem .tu-pool .tu-chip")}await click("#tuCheck")}else{await p.fill("#tuIn","Je suis Nico.");await click("#tuCheck")}await p.waitForSelector(".tu-fb");if(i===0)await shot("40b-drill");await click("#tuNext")}
await p.waitForSelector(".tu-done",{timeout:8000}).then(()=>T("grammar drill runs to the result",true),()=>T("grammar drill runs to the result",false));await click("#tuGo");
// free writing
await p.waitForSelector("#tuMW");await click("#tuMW");await click(".tu-chips .tu-chip");await p.waitForSelector("textarea#tuIn");await shot("41-free-write");await click("#tuBack");
// words: nothing due yet
await p.waitForSelector("#tuMV");await click("#tuMV");T("word review: nothing due on day one",(await txt("#tuBody")).includes("nichts fällig"));await click("#tuGo");
// free talk
await p.waitForSelector("#tuMS");await click("#tuMS");await shot("42-free-talk-topics");await click(".tu-chips .tu-chip");await p.waitForFunction("document.querySelectorAll('.tu-b.t').length===1",null,{timeout:8000}).then(()=>T("free conversation: Lena opens",true),()=>T("free conversation: Lena opens",false));await shot("43-free-talk");
// leaving the tutor stops everything; the dictation page still opens
await p.evaluate(()=>showView("spielen"));T("back on the home page",await p.locator("#dkHome").isVisible());await p.evaluate(()=>showView("diktat"));T("dictation page still renders",(await p.locator("#dkView").innerText()).length>20);
T("no page errors",errs.length===0,errs.slice(0,2).join(" | "));
const lp2=Object.entries(layout);T(`every screen fits ${VW}×${VH}: nothing off the screen, cut off, too small to tap or to read`,!lp2.length,lp2.length+" screens");for(const [n,l] of lp2)console.log("  "+n+": "+l.join(" ¦ "));
console.log(`\n${pass} passed, ${fail} failed`);await b.close();process.exit(fail?1:0)})();

// Help with writing whole sentences (language course). At the start of a language a sentence is built from word cards; later it
// is written, with the words on request; later without. The stage follows the learner. Checked here: the rule, what the lesson
// writer is told, and the three forms of the task. (The walk through a whole lesson at the first stage is in tutor.js.)
const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch({args:["--disable-dev-shm-usage"]});let pass=0,fail=0;const T=(n,ok,x)=>{ok?pass++:fail++;console.log((ok?"PASS":"FAIL")+" "+n+(x?" – "+x:""))};
const ctx=await b.newContext({viewport:{width:390,height:844}});
await ctx.addInitScript(()=>{localStorage.setItem("pl-family-asked","1");window.__TU_FAST=true;localStorage.setItem("pl-claude-key","test");if(localStorage.getItem("lernquest.v1"))return;
 localStorage.setItem("lernquest.v1",JSON.stringify({name:"Nico",grade:6,gradeSet:true,region:"ost",wishes:[],progress:{},cards:{},history:{},coins:10,deck:[],
 tutor:{v:1,cur:null,profiles:[{id:"k1",name:"Nico",kid:false,from:"de",to:"pt",va:"br",level:"A1",lv0:false,setup:true,placed:true,why:"",interests:"",mins:10,unit:0,units:{},srs:[{t:"obrigado",n:"danke",box:1,due:0},{t:"a casa",n:"das Haus",box:1,due:0},{t:"amanhã",n:"morgen",box:1,due:0}],errs:[],gr:[],sk:{},dial:0,rec:[],est:[],streak:0,last:"",lessons:0,next:null,slow:true,mute:true,day:{k:"",pts:0}}]}}))});
const p=await ctx.newPage();p.on("pageerror",e=>{console.log("PAGEERR",e.message);fail++});p.on("dialog",d=>d.accept());await p.route("**/ohr/**",r=>r.abort());await p.route("**/voice/**",r=>r.abort());
await p.goto(process.argv[2]||"http://localhost:8770/index.html");await p.waitForFunction("typeof stateReady!=='undefined'&&stateReady");await p.evaluate(`sample=(${require("./tutor_mock.js").toString()})();LIVE.fail("x")`);
await p.locator("#tuHome").click();await p.waitForSelector(".tu-p[data-id]",{timeout:30000});await p.locator(".tu-p[data-id]").click();await p.waitForSelector("#tuLs",{timeout:20000});
// ---- the rule
const r=await p.evaluate(()=>{const C=window.__TU_CORE,mk=(lv,u,o)=>Object.assign(C.mk("T"),{level:lv,unit:u,setup:true},o||{}),st=(lv,u,o)=>C.helpStage(mk(lv,u,o)),out={};
 out.base=[0,1,2,3,7].map(u=>st("A1",u)).join("")+" "+st("A2",0)+st("A2",7)+" "+st("B1",0)+st("B2",3);
 out.shift=[st("A1",0,{hs:1}),st("A1",0,{hs:2}),st("B1",0,{hs:-1}),st("A1",5,{dial:-2}),st("A1",1,{dial:2}),st("A1",0,{hs:-2}),st("B2",0,{hs:2})].join("");
 const after=(lv,u,hs,w)=>{const a=mk(lv,u,{hs});const d=C.helpAfter(a,w);return d+"/"+a.hs+"/"+C.helpStage(a)};
 out.after=[after("A1",4,0,{n:3,ok:1,own:1}),after("A1",0,0,{n:3,ok:3,own:0}),after("A1",0,0,{n:2,ok:2,own:2}),after("A1",0,0,{n:3,ok:1,own:0}),after("B1",0,0,{n:3,ok:3,own:3}),after("A1",4,0,{n:1,ok:0,own:0}),after("A1",4,0,{n:4,ok:3,own:1}),after("B1",2,0,{n:4,ok:1,own:1})].join(" ");
 const a=mk("A1",0,{hs:2});C.setLevel(a,"A1");out.reset=a.hs;out.old=C.helpStage({level:"A1",unit:1,dial:0});
 const pr=(lv,u,o)=>C.lessonPrompt(mk(lv,u,Object.assign({from:"de",to:"pt",va:"br"},o||{})));
 out.prompt=[/START OF THE LANGUAGE[^\n]*exactly 6 new vocabulary items[^\n]*at most 5 words/.test(pr("A1",0)),/EARLY LEARNER[^\n]*at most 7 words/.test(pr("A1",4))&&!/START OF THE LANGUAGE/.test(pr("A1",4)),!/START OF THE LANGUAGE|EARLY LEARNER/.test(pr("B1",0)),/START OF THE LANGUAGE/.test(pr("B1",0,{hs:-2}))];return out});
T("the stage by level: cards for the first three goals of A1, then words on request, free from B1",r.base==="00011 11 22",r.base);
T("the stage follows the learner (hs, and lessons that went very well or badly), and stays within 0 … 2",r.shift==="1210102",r.shift);
T("after a lesson: most sentences missed → more help; written alone and right → less; cards alone change nothing; one sentence is no evidence",r.after==="-1/-1/0 0/0/0 1/1/1 0/0/0 0/0/2 0/0/1 0/0/1 -1/-1/1",r.after);
T("a new level or course starts without a shift; a learner from before this version counts as 0",r.reset===0&&r.old===0,JSON.stringify([r.reset,r.old]));
T("the lesson writer is told: 6 new words and short sentences at the start, short sentences a little later, nothing after that",r.prompt.every(Boolean),JSON.stringify(r.prompt));
// ---- the three forms of «say it in Portuguese»
const item={type:"translate",n:"Sie ist meine Freundin.",a:["Ela é minha amiga."],why:"",sk:"write",nojudge:true};
const set=o=>p.evaluate(o=>{Object.assign(window.TUTOR._.P(),o);window.TUTOR._.TU.support=false},o);
const run=(items,requeue)=>p.evaluate(([items,requeue])=>{window.__st=null;window.__TU_UI.runItems(items,{title:"Üben",requeue,onDone:st=>{window.__st=st.w}})},[items,requeue!==false]);
const chips=sel=>p.locator(sel).allTextContents(),tap=async(sel,words)=>{for(const w of words)await p.locator(sel,{hasText:new RegExp("^"+w+"$")}).first().click()};
const st=()=>p.evaluate(()=>window.__st),next=()=>p.locator("#tuNext").click();
// stage 0: cards
await set({level:"A1",unit:0,hs:0,dial:0});await run([item],false);await p.waitForSelector("#tuItem .tu-pool");
let pool=await chips("#tuItem .tu-pool .tu-chip");T("stage 0: the four words of the sentence and two others as cards, no field",pool.length===6&&["Ela","é","minha","amiga"].every(w=>pool.includes(w))&&await p.locator("#tuIn").count()===0&&await p.locator("#tuCheck").isDisabled(),pool.join(" | "));
T("the task says that not every word belongs to it",/Nicht alle Wörter/.test(await p.locator("#tuSt").innerText()));
await tap("#tuItem .tu-pool .tu-chip",["Ela","é","minha"]);await p.locator("#tuItem .tu-line .tu-chip",{hasText:"minha"}).click();T("a card can be taken back",(await chips("#tuItem .tu-line .tu-chip")).join(" ")==="Ela é"&&(await chips("#tuItem .tu-pool .tu-chip")).length===4);
await tap("#tuItem .tu-pool .tu-chip",["minha","amiga"]);await p.locator("#tuCheck").click();await p.waitForSelector(".tu-fb");T("stage 0: the sentence built from cards is right",await p.locator(".tu-fb.ok").count()===1);await next();
T("counted as a sentence, but not as one written alone",JSON.stringify(await st())==='{"n":1,"ok":1,"own":0}',JSON.stringify(await st()));
// a wrong build shows the solution; the second try is cards again
await run([item]);await p.waitForSelector("#tuItem .tu-pool");await tap("#tuItem .tu-pool .tu-chip",["amiga","Ela"]);await p.locator("#tuCheck").click();await p.waitForSelector(".tu-fb");
T("stage 0: a wrong build is marked and the sentence is shown",await p.locator(".tu-fb.no").count()===1&&/Ela é minha amiga/.test(await p.locator(".tu-fb").innerText()));await next();await p.waitForSelector("#tuItem .tu-pool");await tap("#tuItem .tu-pool .tu-chip",["Ela","é","minha","amiga"]);await p.locator("#tuCheck").click();await p.waitForSelector(".tu-fb.ok");await next();
T("a miss counts once, the second try does not repair it",JSON.stringify(await st())==='{"n":1,"ok":0,"own":0}',JSON.stringify(await st()));
// «Selbst schreiben» at stage 0
await run([item],false);await p.waitForSelector("#tuOwn");await p.locator("#tuOwn").click();await p.waitForSelector("#tuIn");await p.fill("#tuIn","ela é minha amiga");await p.locator("#tuCheck").click();await p.waitForSelector(".tu-fb.ok");await next();
T("stage 0: whoever writes the sentence alone gets it counted as written alone",JSON.stringify(await st())==='{"n":1,"ok":1,"own":1}',JSON.stringify(await st()));
// short answers are always written
await run([{type:"translate",n:"danke",a:["obrigado"],sk:"vocab",nojudge:true}],false);await p.waitForSelector("#tuIn");T("a single word is always written, never built",await p.locator("#tuItem .tu-pool .tu-chip").count()===0&&await p.locator("#tuHw").count()===0);await p.fill("#tuIn","obrigado");await p.locator("#tuCheck").click();await p.waitForSelector(".tu-fb");await next();
T("and is not counted as a sentence",JSON.stringify(await st())==='{"n":0,"ok":0,"own":0}',JSON.stringify(await st()));
// stage 1: written, the words on request
await set({level:"A1",unit:4,hs:0});await run([item]);await p.waitForSelector("#tuIn");T("stage 1: a field, and the words on request",await p.locator("#tuHw").isVisible()&&!(await p.locator("#tuWp").isVisible())&&/Wörter zeigen/.test(await p.locator("#tuHw").innerText()));
await p.locator("#tuHw").click();pool=await chips("#tuWp .tu-chip");await tap("#tuWp .tu-chip",["Ela","é"]);T("«Wörter zeigen»: the cards appear and a tap writes the word into the field",pool.length===6&&(await p.inputValue("#tuIn"))==="Ela é"&&await p.locator("#tuHw").count()===0&&await p.locator("#tuWp .tu-chip",{hasText:/^Ela$/}).isDisabled(),JSON.stringify([pool,await p.inputValue("#tuIn")]));
await p.fill("#tuIn","Ela é meu amigo");await p.locator("#tuCheck").click();await p.waitForSelector(".tu-fb.no");await next();await p.waitForSelector("#tuItem");
T("stage 1: after a miss the sentence comes back as cards",await p.locator("#tuItem .tu-pool .tu-chip").count()===6&&await p.locator("#tuIn").count()===0);await tap("#tuItem .tu-pool .tu-chip",["Ela","é","minha","amiga"]);await p.locator("#tuCheck").click();await p.waitForSelector(".tu-fb.ok");await next();
await run([item],false);await p.waitForSelector("#tuIn");await p.fill("#tuIn","Ela é minha amiga.");await p.locator("#tuCheck").click();await p.waitForSelector(".tu-fb.ok");await next();T("stage 1: written without the words → counted as written alone",JSON.stringify(await st())==='{"n":1,"ok":1,"own":1}',JSON.stringify(await st()));
await run([item],false);await p.waitForSelector("#tuHw");await p.locator("#tuHw").click();await tap("#tuWp .tu-chip",["Ela","é","minha","amiga"]);await p.locator("#tuCheck").click();await p.waitForSelector(".tu-fb.ok");await next();T("stage 1: written with the words → right, but not alone",JSON.stringify(await st())==='{"n":1,"ok":1,"own":0}',JSON.stringify(await st()));
// stage 2: written; help only on a second try
await set({level:"B1",unit:0,hs:0});await run([item]);await p.waitForSelector("#tuIn");T("stage 2: a field and nothing else",await p.locator("#tuHw").count()===0&&await p.locator("#tuItem .tu-pool .tu-chip").count()===0);
await p.fill("#tuIn","não sei");await p.locator("#tuCheck").click();await p.waitForSelector(".tu-fb.no");await next();await p.waitForSelector("#tuIn");T("stage 2: on the second try the words can be shown",await p.locator("#tuHw").isVisible());await p.fill("#tuIn","Ela é minha amiga");await p.locator("#tuCheck").click();await p.waitForSelector(".tu-fb.ok");await next();
// ---- dictation
const dict={type:"dict",t:"Ela é minha amiga.",sk:"write"};
await set({level:"A1",unit:0,hs:0});await run([dict],false);await p.waitForSelector("#tuItem .tu-pool");T("stage 0: the dictation is built from cards; it can be heard three times",/baue den Satz/.test(await p.locator("#tuItem .eyebrow").innerText())&&await p.locator("#tuPl").isVisible()&&await p.locator("#tuIn").count()===0);
await p.waitForTimeout(500);await tap("#tuItem .tu-pool .tu-chip",["Ela","é"]);T("hearing again is still there after a card was tapped",await p.locator("#tuPl").isEnabled()&&/2/.test(await p.locator("#tuLeft").innerText()),await p.locator("#tuLeft").innerText());
await tap("#tuItem .tu-pool .tu-chip",["minha","amiga"]);await p.locator("#tuCheck").click();await p.waitForSelector(".tu-fb.ok");await next();
await set({level:"A1",unit:4});await run([dict],false);await p.waitForSelector("#tuIn");T("stage 1: the dictation is written, the words on request",await p.locator("#tuHw").isVisible()&&await p.locator("#tuMicA").count()===0);await p.fill("#tuIn","ela é minha amiga");await p.locator("#tuCheck").click();await p.waitForSelector(".tu-fb.ok");await next();
// ---- one missing word: the hint is open at the start
const gap={type:"gap",q:"Ela ___ minha amiga.",a:["é"],hint:"sein",why:"",sk:"grammar"};
await set({level:"A1",unit:0});await run([gap],false);await p.waitForSelector("#tuIn");const h0=await p.locator("#tuHl").isVisible()&&await p.locator("#tuHb").count()===0;await p.fill("#tuIn","é");await p.locator("#tuCheck").click();await p.waitForSelector(".tu-fb");await next();
await set({level:"A1",unit:4});await run([gap],false);await p.waitForSelector("#tuIn");T("a gap: the hint is open at stage 0 and one tap away later",h0&&!(await p.locator("#tuHl").isVisible())&&await p.locator("#tuHb").isVisible());await p.fill("#tuIn","é");await p.locator("#tuCheck").click();await p.waitForSelector(".tu-fb");await next();
// ---- German the Swiss way in what was stored earlier
const ss=await p.evaluate(()=>{const C=window.__TU_CORE,a=Object.assign(C.mk("Alt"),{from:"de",to:"pt",setup:true,srs:[{t:"Como você se chama?",n:"Wie heißt du?",box:1,due:0}],gr:[{title:"heißen",explain:"«Ich heiße» …"}],next:{key:"x",les:{vocab:[{t:"Eu me chamo …",n:"Ich heiße …"}],dialogue:{lines:[{t:"Oi!",n:"Grüß dich!"}]}}}}),
 b=Object.assign(C.mk("Neu"),{from:"fr",to:"de",va:"de",setup:true,srs:[{t:"die Straße",n:"la rue",box:1,due:0}]});S.tutor.profiles.push(a,b);C.store();const out=[JSON.stringify([a.srs,a.gr,a.next]),b.srs[0].t];S.tutor.profiles.splice(-2,2);return out});
T("a lesson, words and notes stored earlier are shown the Swiss way (ss); German learned as in Germany keeps its ß",!/ß/.test(ss[0])&&/Wie heisst du\?/.test(ss[0])&&/Ich heisse …/.test(ss[0])&&/Grüss dich/.test(ss[0])&&ss[1]==="die Straße",ss[0].slice(0,120)+" … "+ss[1]);
// ---- nothing runs off a small screen
await p.setViewportSize({width:320,height:568});await set({level:"A1",unit:0});await run([{type:"translate",n:"Sie ist meine Freundin und sie ist Brasilianerin.",a:["Ela é minha amiga e ela é brasileira."],sk:"write",nojudge:true}],false);await p.waitForSelector("#tuItem .tu-pool");
const wide=()=>p.evaluate(()=>{const it=document.getElementById("tuItem"),W=document.documentElement.clientWidth;return[...it.querySelectorAll("button,p,div")].filter(e=>{if(e.closest(".tu-keys"))return false;   // the strip of special letters scrolls sideways on purpose
 const r=e.getBoundingClientRect();return r.width&&(r.right>W+1||r.left<-1)}).length+(document.documentElement.scrollWidth>W?100:0)});
T("320 px: ten cards and both buttons fit the screen",await p.locator("#tuItem .tu-pool .tu-chip").count()===10&&await wide()===0,String(await wide()));
await p.locator("#tuOwn").click();await p.waitForSelector("#tuHw");await p.locator("#tuHw").click();T("320 px: the field with microphone, check and the shown words fits the screen",await wide()===0,String(await wide()));
console.log(`\n${pass} passed, ${fail} failed`);await b.close();process.exit(fail?1:0)})();

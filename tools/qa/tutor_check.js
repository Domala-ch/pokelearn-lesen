// the second check: whatever Claude writes for learning is tidied by rule and proofread by a second pass before the learner sees it;
// an answer that is not on the list is looked at once more before it is called wrong
const {chromium}=require("playwright");
const APP=process.argv[2]||"http://localhost:8770/index.html";
const course=(id,name,from,to,o)=>Object.assign({id,name,kid:true,from,to,va:"",level:"A1",lv0:false,setup:true,placed:true,why:"",interests:"",mins:15,unit:0,units:{},srs:[],errs:[],gr:[],sk:{},dial:0,rec:[],est:[],streak:0,last:"",lessons:0,next:null,slow:true,mute:true,day:{k:"",pts:0}},o||{});
(async()=>{const b=await chromium.launch({args:["--disable-dev-shm-usage"]});let pass=0,fail=0;const T=(n,ok,x)=>{ok?pass++:fail++;console.log((ok?"PASS":"FAIL")+" "+n+(x?" – "+x:""))};
async function open(profiles,setup){const ctx=await b.newContext({viewport:{width:393,height:852}});
 await ctx.addInitScript(st=>{if(localStorage.getItem("lernquest.v1"))return;localStorage.setItem("pl-family-asked","1");window.__TU_FAST=true;localStorage.setItem("pl-claude-key","test");localStorage.setItem("lernquest.v1",JSON.stringify(st))},{name:"Nico",grade:6,gradeSet:true,region:"ost",wishes:[],progress:{},cards:{},history:{},coins:10,deck:[],tutor:{v:1,cur:null,profiles}});
 const p=await ctx.newPage();p.errs=[];p.on("pageerror",e=>{p.errs.push(e.message);console.log("PAGEERR",e.message)});p.on("dialog",d=>d.accept());await p.route("**/ohr/**",r=>r.abort());await p.route("**/voice/**",r=>r.abort());
 await p.goto(APP);await p.waitForFunction("typeof stateReady!=='undefined'&&stateReady");await p.evaluate(`sample=(${require("./tutor_mock.js").toString()})();LIVE.fail("x");window.pathOf=(pr,needle)=>{const l=pr.split("\\n").find(x=>x.includes(needle));return l?l.split(": ")[0]:""}`);
 if(setup)await p.evaluate(setup);await p.locator("#tuHome").click();await p.waitForSelector(".tu-p[data-id]",{timeout:30000});return p}
const txt=(p,s)=>p.evaluate(s=>{const e=document.querySelector(s);return e?e.innerText.replace(/\s+/g," ").trim():""},s);
const calls=(p,needle)=>p.evaluate(n=>sample.log.filter(x=>x.p.includes(n)).length,needle);
const les=p=>p.evaluate(()=>S.tutor.profiles[0].next&&S.tutor.profiles[0].next.les);

/* ---------- 1: a lesson with planted faults ---------- */
let p=await open([course("k1","Nico","de","fr")],()=>{const j0=sample.json;
 sample.json=async(pr,o)=>{const r=await j0(pr,o);if(pr.includes("writing one lesson")){
   r.goal="Nach dieser Lektion kannst du dich vorstellen";r.dialogue.lines[0].t="Salut ! Je m'apelle Léa.";r.dialogue.lines[1].n="Guten Tag, Léa. Ich heiße Noah.";r.grammar.explain="Mit **je suis** sagst du, wer du bist. Das Verb heißt «être».";
   r.check[0]={q:"Woher kommt Noah?",opts:["Aus Lausanne","Aus Zug","Aus Paris"],answer:"Aus Zug"};
   r.exercises=[{type:"mc",q:"Je ___ de Zoug.",opts:["es","suis","est"],answer:"es",why:"Zu «je» gehört «suis»."},
    {type:"mc",q:"Tu ___ Léa ?",opts:["es","est"],answer:"suis",why:"x"},{type:"mc",q:"Il ___ Noah.",opts:["est","es"],why:"x"},
    {type:"gap",q:"Je ___ de Zoug.",a:["suis"],hint:"suis",why:"je suis"},{type:"gap",q:"___ suis ___ Zoug.",a:["Je"],hint:"ich",why:"x"},
    {type:"order",a:"Aujourd'hui je vais à l'école.",n:"Heute gehe ich in die Schule."},
    {type:"fix",q:"Je es PLANTED.",a:["Je suis PLANTED."],why:"x"},{type:"fix",q:"Je es de Zoug.",a:["Je suis de Zoug."],why:"Bei «je» heißt es «suis»."},
    {type:"translate",n:"Ich heisse Noah.",a:["Je m'appelle Noah."],why:""}]}return r};
 sample.review=pr=>new Promise(res=>setTimeout(()=>res({changes:[
   {path:pathOf(pr,"m'apelle"),value:{who:"Léa",t:"Salut ! Je m'appelle Léa.",n:"Hallo! Ich heisse Léa."},why:"spelling"},
   {path:pathOf(pr,'"answer":"es"'),value:{type:"mc",q:"Je ___ de Zoug.",opts:["es","suis","est"],answer:"suis",why:"Zu «je» gehört «suis»."},why:"wrong key"},
   {path:pathOf(pr,'"type":"gap"'),value:{type:"gap",q:"Je ___ de Zoug.",a:["suis","viens"],hint:"sein",why:"je suis / je viens"},why:"second answer"},
   {path:pathOf(pr,'"type":"order"'),value:{type:"order",a:"Aujourd'hui je vais à l'école.",alt:["Je vais à l'école aujourd'hui.","Je vais au cinéma aujourd'hui."],n:"Heute gehe ich in die Schule."},why:"other order"},
   {path:pathOf(pr,"PLANTED"),value:null,why:"cannot be repaired"},{path:"nonsense[3]",value:{}},{path:"title",value:null},{path:"exercises[99]",value:{type:"mc"}}]}),1500))});
await p.locator(".tu-p[data-id]").click();await p.waitForSelector("#tuLs .tu-prep");
await p.waitForFunction(()=>/prüft die Lektion noch einmal/.test(document.getElementById("tuLs").innerText),null,{timeout:8000}).then(()=>T("while the second check runs, the lesson is not offered and the screen says so",true),()=>T("while the second check runs, the lesson is not offered and the screen says so",false));
T("no start button before the check is done",!(await p.locator("#tuStart").count()));
await p.waitForSelector("#tuStart",{timeout:20000});T("the lesson can begin after its first part",await p.evaluate(()=>{const L=S.tutor.profiles[0].next.les;return !!(L.open&&L.open.ex&&L.open.rest&&L.dialogue.lines.length>2&&!L.exercises.length)}));await p.waitForFunction(()=>!S.tutor.profiles[0].next.les.open,null,{timeout:20000});let L=await les(p);
T("the check is recorded with the number of corrections",L&&L.chk&&L.chk.n===5,JSON.stringify(L&&L.chk));
T("a spelling error in the new language is corrected",L.dialogue.lines[0].t.replace(/\u00a0/g," ")==="Salut ! Je m'appelle Léa.",L.dialogue.lines[0].t);
T("German explanations use Swiss spelling without asking (ß → ss)",L.dialogue.lines[1].n==="Guten Tag, Léa. Ich heisse Noah."&&!/ß/.test(JSON.stringify(L)),L.dialogue.lines[1].n);
T("formatting marks are removed",!/\*/.test(L.grammar.explain),L.grammar.explain);
T("the goal continues the sentence «Nach dieser Lektion kannst du …»",L.goal==="dich vorstellen.",L.goal);
T("French gets its no-break space before ? and !",/Léa\.$/.test(L.dialogue.lines[0].t)&&L.dialogue.lines[0].t.includes("Salut\u00a0!")&&L.dialogue.lines[2].t.includes("\u00a0?"),JSON.stringify(L.dialogue.lines[2].t));
let mc=L.exercises.filter(x=>x.type==="mc");T("a wrong answer key is corrected: the right option is «suis»",mc.length===1&&mc[0].opts[mc[0].a]==="suis",JSON.stringify(mc));
T("a multiple-choice task without a sound key is not shown (before: the first option counted as right)",!L.exercises.some(x=>/Léa \?|Il ___/.test(x.q||"")));
let gap=L.exercises.filter(x=>x.type==="gap");T("a gap with a second right answer accepts both; a gap with two blanks is dropped",gap.length===1&&gap[0].a.join()==="suis,viens",JSON.stringify(gap));
T("a hint that gives the answer away is removed or replaced",gap[0].hint==="sein",gap[0].hint);
let ord=L.exercises.find(x=>x.type==="order");T("another correct word order is accepted; a sentence with other words is not",ord&&ord.alt.length===1&&/aujourd'hui\.$/.test(ord.alt[0]),JSON.stringify(ord&&ord.alt));
T("a task that cannot be repaired is removed",!JSON.stringify(L).includes("PLANTED"));
T("corrections for paths that do not exist are ignored",L.title==="Sich vorstellen"&&L.exercises.length===5,L.exercises.length+" exercises");
let rp=await p.evaluate(()=>sample.log.filter(x=>x.p.includes("You are the second teacher")).map(x=>x.p).join("\n"));
T("the proofreader gets every item with its path, answers named by their text",/dialogue\.lines\[0\]: \{/.test(rp)&&/exercises\[0\]: \{"type":"mc".*"answer":"es"/.test(rp)&&!/"a":\d/.test(rp));
T("the proofreader knows the learner, the variety and the Swiss spelling",/French \(France\)/.test(rp)&&/always ss, never ß/.test(rp)&&/CEFR level A1/.test(rp)&&/suits a child of about 12/.test(rp));
T("the proofreader solves every exercise without the key",/solve it yourself first, without looking at the key/.test(rp));
let lp=await p.evaluate(()=>sample.log.filter(x=>x.p.includes("writing one lesson")).map(x=>x.p).join("\n"));
T("the lesson writer names right answers by their text and is told what correct means",/"answer":"<the one correct option, copied exactly from opts>"/.test(lp)&&/LANGUAGE QUALITY/.test(lp)&&/«Nach dieser Lektion kannst du …»/.test(lp));
T("each of the three parts was written and checked once",(await calls(p,"writing one lesson"))===3&&(await calls(p,"You are the second teacher"))===3);
T("the exercises are written and checked with the first part at hand",await p.evaluate(()=>sample.log.filter(x=>/THE FIRST PART OF THIS LESSON|FOR REFERENCE/.test(x.p)).length)===4);
T("whoever waits: less thinking is asked for",await p.evaluate(()=>sample.log.every(x=>x.o&&(x.o.modelTier==="quick"||/^(low|medium)$/.test(x.o.effort)))));
T("no page errors (lesson)",p.errs.length===0,p.errs.join(" | "));await p.context().close();

/* ---------- 2: the check cannot run ---------- */
p=await open([course("k1","Nico","de","fr")],()=>{let n=0;sample.review=()=>{n++;if(n<=3)throw Object.assign(new Error("x"),{code:"network"});return{changes:[]}}});
await p.locator(".tu-p[data-id]").click();await p.waitForSelector("#tuRetry",{timeout:20000});
T("without the second check no lesson is offered",!(await p.locator("#tuStart").count())&&/konnte nicht vorbereitet werden|Keine Verbindung zu Claude/.test(await txt(p,"#tuLs")),await txt(p,"#tuLs"));
T("nothing unchecked was stored",!(await les(p)));
await p.locator("#tuRetry").click();await p.waitForSelector("#tuStart",{timeout:20000});L=await les(p);
T("after «Nochmals versuchen» the checked lesson is offered",!!(L&&L.chk));
await p.waitForFunction(()=>!S.tutor.profiles[0].next.les.open,null,{timeout:20000});T("the first part was not written again – only its check was repeated",await p.evaluate(()=>sample.log.filter(x=>x.p.includes("writing one lesson")&&x.p.includes('"dialogue":{"scene"')).length)===1);await p.context().close();

/* ---------- 3: a lesson that was prepared before this check existed ---------- */
const old={title:"Alt",goal:"dich vorstellen.",dialogue:{scene:"x",lines:[{who:"A",t:"Salut !",n:"Hallo!"},{who:"B",t:"Bonjour.",n:"Guten Tag."},{who:"A",t:"Ça va ?",n:"Wie geht's?"}]},check:[{type:"mc",q:"Wer grüsst?",opts:["A","C"],a:0}],vocab:[{t:"salut",n:"hallo",ex:""},{t:"bonjour",n:"guten Tag",ex:""},{t:"ça va",n:"wie geht's",ex:""}],
 grammar:{title:"x",explain:"x",pattern:[["a","b"]],examples:[],tip:""},exercises:[{type:"mc",q:"Je ___.",opts:["suis","es"],a:0,why:""},{type:"gap",q:"Tu ___.",a:["es"],hint:"",why:""},{type:"translate",n:"Hallo!",a:["Salut !"],why:""}],write:{task:"x",model:"x"},shadow:[{t:"Salut !",n:"Hallo!"}],roleplay:{scene:"x",goals:["a"],phrases:[],opener:"Salut ?"}};
// (hs: 2 – a learner who writes sentences without help, which is what lessons were written for until then)
p=await open([course("k1","Nico","de","fr",{hs:2,next:{key:"de>fr:A1:0:0",les:old,at:1}})]);
await p.locator(".tu-p[data-id]").click();await p.waitForSelector("#tuStart",{timeout:20000});L=await les(p);
T("an older, unchecked lesson is checked before it is offered",L.title==="Alt"&&!!L.chk&&(await calls(p,"You are the second teacher"))===1&&(await calls(p,"writing one lesson"))===0,JSON.stringify(L.chk));await p.context().close();
// the same lesson waiting for someone at the very start of the language: it was written for free writing and with more new
// words than a beginner can hold – a new one is written (a lesson that was already begun is kept, see tutor_resume.js)
p=await open([course("k1","Nico","de","fr",{next:{key:"de>fr:A1:0:0",les:Object.assign({},old,{chk:{n:0,at:1}}),at:1}})]);
await p.locator(".tu-p[data-id]").click();await p.waitForSelector("#tuStart",{timeout:20000});L=await les(p);
T("a waiting lesson that was not written for a beginner's help is written anew for the start of a language",L.title!=="Alt"&&L.hs===0&&(await calls(p,"writing one lesson"))===3&&/START OF THE LANGUAGE/.test(await p.evaluate(()=>sample.log.find(x=>x.p.includes("writing one lesson")).p)),JSON.stringify([L.title,L.hs]));await p.context().close();

/* ---------- 4: grammar practice – checked, and a second look at answers that are not on the list ---------- */
p=await open([course("k1","Nico","de","fr",{lessons:1})],()=>{const j0=sample.json;sample.json=async(pr,o)=>{const r=await j0(pr,o);if(pr.includes("fresh grammar exercises"))return{exercises:[{type:"gap",q:"Je ___ de Zoug.",a:["suis"],hint:"sein",why:"je suis"},{type:"order",a:"Aujourd'hui je vais à l'école.",alt:["Je vais à l'école aujourd'hui."],n:"Heute gehe ich in die Schule."},{type:"fix",q:"Tu suis Léa ?",a:["Tu es Léa ?"],why:"tu es"},{type:"gap",q:"Tu ___ Noah ?",a:["es"],hint:"sein",why:"tu es"}]};return r};
 sample.judge=pr=>/Je viens de Zoug/.test(pr)?{ok:true,why:""}:{ok:false,why:"Bei «tu» heißt es «es»."}});
T("«1 Lektion» – not «1 Lektionen»",/· 1 Lektion($| ·)/.test(await txt(p,".tu-p[data-id] small")),await txt(p,".tu-p[data-id] small"));
await p.locator(".tu-p[data-id]").click();await p.waitForSelector("#tuMG");await p.locator("#tuMG").click();await p.locator("#tuNow").click();await p.waitForSelector("#tuItem",{timeout:20000});
T("grammar practice goes through the second check too",(await calls(p,"A colleague wrote the set of grammar exercises"))===1);
await p.fill("#tuIn","viens");await p.locator("#tuCheck").click();await p.waitForSelector(".tu-fb");
T("another correct answer counts as right («Auch richtig.»)",await p.evaluate(()=>document.querySelector(".tu-fb").classList.contains("ok"))&&/Auch richtig\./.test(await txt(p,".tu-fb")),await txt(p,".tu-fb"));
await p.locator("#tuNext").click();await p.waitForSelector("#tuItem .tu-pool");
for(const w of ["Je","vais","à","l'école","aujourd'hui"])await p.locator("#tuItem .tu-pool .tu-chip",{hasText:new RegExp("^"+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"$","i")}).first().click();
const before=await calls(p,"The learner's sentence:");await p.locator("#tuCheck").click();await p.waitForSelector(".tu-fb");
T("the other correct word order is right at once, without asking again",await p.evaluate(()=>document.querySelector(".tu-fb").classList.contains("ok"))&&(await calls(p,"The learner's sentence:"))===before,await txt(p,".tu-fb"));
await p.locator("#tuNext").click();await p.waitForSelector("#tuItem .tu-wrong");await p.fill("#tuIn","Tu est Léa ?");await p.locator("#tuCheck").click();await p.waitForSelector(".tu-fb");let fb=await txt(p,".tu-fb");
T("a wrong answer stays wrong, with the reason and the solution",await p.evaluate(()=>document.querySelector(".tu-fb").classList.contains("no"))&&/Bei «tu» heisst es «es»\./.test(fb)&&/Richtig ist: Tu es Léa/.test(fb),fb);
T("the reason is in Swiss spelling",!/ß/.test(fb));
await p.locator("#tuNext").click();await p.waitForSelector("#tuItem");await p.fill("#tuIn","es");const b2=await calls(p,"The learner's sentence:");await p.locator("#tuCheck").click();await p.waitForSelector(".tu-fb");
T("an answer on the list is right at once",(await calls(p,"The learner's sentence:"))===b2&&await p.evaluate(()=>document.querySelector(".tu-fb").classList.contains("ok")));
T("no page errors (practice)",p.errs.length===0,p.errs.join(" | "));await p.context().close();

/* ---------- 5: texts in French ---------- */
p=await open([course("f1","Nico","fr","de",{kid:false,placed:false,srs:[{t:"der Hund",n:"le chien",ex:"",box:3,due:1},{t:"die Katze",n:"le chat",ex:"",box:3,due:1}]})]);
T("French counts nothing as one: «0 leçon»",/· 0 leçon($| ·)/.test(await txt(p,".tu-p[data-id] small")),await txt(p,".tu-p[data-id] small"));
await p.locator(".tu-p[data-id]").click();await p.waitForSelector("#tuMV");await p.locator("#tuMV").click();await p.waitForSelector("#tuItem");let head=await p.evaluate(()=>document.querySelector("#tuItem .eyebrow").textContent);
T("a language name inside a French sentence is not capitalised",/^Comment dit-on cela en allemand\u00a0\?$/.test(head),head);
await p.fill("#tuIn","Hund");await p.locator("#tuCheck").click();await p.waitForSelector(".tu-fb");fb=await txt(p,".tu-fb");
T("a word without its article is accepted, and the full form is shown again",await p.evaluate(()=>document.querySelector(".tu-fb").classList.contains("ok"))&&/der Hund/.test(fb),fb);
T("no page errors (words)",p.errs.length===0,p.errs.join(" | "));await p.context().close();

console.log(`\n${pass} passed, ${fail} failed`);await b.close();process.exit(fail?1:0)})();

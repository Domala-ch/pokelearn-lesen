// A new lesson is quick: it begins after its first part, does not wait for recordings, the rest arrives meanwhile, and the next lesson is
// prepared during this one. What if the learner is faster, a part fails, or the app is closed in between?   node tools/qa/tutor_quick.js <url>
const {chromium}=require("playwright");
(async()=>{const APP=process.argv[2]||"http://localhost:8770/index.html",b=await chromium.launch({args:["--disable-dev-shm-usage"]});let pass=0,fail=0;const T=(n,ok,x)=>{ok?pass++:fail++;console.log((ok?"PASS":"FAIL")+" "+n+(x!==undefined?" – "+x:""))};
const prof=o=>Object.assign({id:"k1",name:"Nico",kid:true,from:"de",to:"fr",va:"fr",level:"A1",lv0:false,setup:true,placed:true,why:"",interests:"",mins:10,unit:0,units:{},srs:[],errs:[],gr:[],sk:{},dial:0,rec:[],est:[],streak:0,last:"",lessons:0,next:null,slow:true,mute:false,day:{k:"",pts:0}},o||{});
async function open(o,setup){const ctx=await b.newContext({viewport:{width:390,height:844}});await ctx.addInitScript(st=>{localStorage.setItem("pl-family-asked","1");window.__TU_FAST=true;localStorage.setItem("pl-claude-key","test");if(!localStorage.getItem("lernquest.v1"))localStorage.setItem("lernquest.v1",JSON.stringify(st))},{name:"Nico",grade:6,gradeSet:true,region:"ost",wishes:[],progress:{},cards:{},history:{},coins:10,deck:[],tutor:{v:1,cur:null,profiles:[prof(o)]}});
 const p=await ctx.newPage();p.errs=[];p.on("pageerror",e=>{p.errs.push(e.message);console.log("PAGEERR",e.message)});p.on("dialog",d=>d.accept());await p.route("**/ohr/**",r=>r.abort());await p.route("**/voice/**",r=>r.abort());p.go=()=>go(p,setup);await p.go();return p}
// window.slow: {ex: ms, rest: ms, …} per part; window.broken: a part that fails
async function go(p,setup){await p.goto(APP);await p.waitForFunction("typeof stateReady!=='undefined'&&stateReady");await p.evaluate(`sample=(${require("./tutor_mock.js").toString()})();LIVE.fail("x")`);
 await p.evaluate(()=>{window.slow={};window.broken="";const j0=sample.json;window.partOf=q=>{const s=q.split("Return JSON")[1]||"";return /"dialogue":\{"scene"/.test(s)?"core":/"exercises":\[/.test(s)?"ex":/"write":\{/.test(s)?"rest":""};
  sample.json=async(q,o)=>{const k=q.includes("writing one lesson")?partOf(q):"";if(k&&slow[k])await new Promise(r=>setTimeout(r,slow[k]));if(k&&broken===k)throw Object.assign(new Error("x"),{code:"network"});return j0(q,o)}});
 if(setup)await p.evaluate(setup);await p.locator("#tuHome").click();await p.waitForSelector(".tu-p[data-id]",{timeout:30000});await p.locator(".tu-p[data-id]").click()}
const click=(p,s)=>p.locator(s).first().click(),nx=p=>p.evaluate(()=>S.tutor.profiles[0].next),txt=(p,s)=>p.evaluate(s=>(document.querySelector(s)||{innerText:""}).innerText.replace(/\s+/g," ").trim(),s);
const answer=async p=>{await p.waitForSelector("#tuItem");const k=await p.evaluate(()=>({mc:!!document.querySelector("#tuItem .opt"),pool:!!document.querySelector("#tuItem .tu-pool")}));
 if(k.mc)await click(p,"#tuItem .opt");else if(k.pool){for(let i=0;i<10;i++){if(!(await p.locator("#tuItem .tu-pool .tu-chip").count()))break;await click(p,"#tuItem .tu-pool .tu-chip")}await click(p,"#tuCheck")}else{await p.fill("#tuIn","x");await click(p,"#tuCheck")}await p.waitForSelector(".tu-fb");await click(p,"#tuNext")};
const toPractice=async p=>{await click(p,"#tuStart");await p.waitForSelector("#tuGo");await click(p,"#tuGo");await p.waitForSelector(".tu-dlg");await click(p,"#tuGo");for(let i=0;i<2;i++)await answer(p);await p.waitForSelector(".tu-voc");await click(p,"#tuGo");for(let i=0;i<4;i++)await answer(p);await p.waitForSelector(".tu-gr");await click(p,"#tuGo")};

// 1: recordings are still on their way (a device that is connected to the family store) – the lesson can begin all the same
let p=await open({},()=>{window.__TU_COMING=true;slow.ex=6000;slow.rest=1500});let t0=Date.now();await p.waitForSelector("#tuStart",{timeout:20000});
T("the start button does not wait for the other parts or the recordings",Date.now()-t0<3000,Date.now()-t0+" ms");
T("a line says that the natural voice is still coming",/natürliche Stimme wird noch aufgenommen \(\d+ %\)/.test(await txt(p,"#tuRec")),await txt(p,"#tuRec"));
await toPractice(p);T("the learner is faster: a short wait instead of an empty page",/gleich fertig/.test(await txt(p,"#tuBody, .tu-wait")),await txt(p,".tu-wait"));
await p.waitForSelector("#tuItem",{timeout:20000});T("the exercises follow by themselves",true);
// 2: the next lesson is prepared meanwhile
await p.waitForFunction(()=>{const a=S.tutor.profiles[0].after;return a&&a.les&&!a.les.open},null,{timeout:20000}).catch(()=>{});const af=await p.evaluate(()=>S.tutor.profiles[0].after);
T("the next lesson is written and checked while this one is running",!!(af&&af.lk==="de>fr:A1:1"&&af.les.chk&&af.les.exercises.length>=3&&af.les.roleplay.opener),af&&af.lk);
T("its writer is told the words of this lesson",await p.evaluate(()=>sample.log.some(x=>/UNIT 2 of 8/.test(x.p)&&/Words already met[^\n]*salut/.test(x.p))));
const id=af&&af.les.id,n0=await p.evaluate(()=>sample.log.length);
await p.evaluate(()=>{const q=TUTOR._.P?TUTOR._.P():S.tutor.profiles[0];const C=window.__TU_CORE;C.afterLesson(q,.8);q.next=null;TUTOR._.TU.les=null;return C.prepare(q)});let N=await nx(p);
T("after the lesson the next one is there at once, without a new request",N&&N.les.id===id&&await p.evaluate(()=>!S.tutor.profiles[0].after)&&await p.evaluate(()=>sample.log.length)===n0);
T("no page errors",!p.errs.length,p.errs.join(" | "));await p.context().close();

// 3: the goal was not reached: the lesson ahead is kept, a new one on the same goal is written
p=await open();await p.waitForSelector("#tuStart",{timeout:20000});await p.waitForFunction(()=>!S.tutor.profiles[0].next.les.open);await toPractice(p);await p.waitForFunction(()=>S.tutor.profiles[0].after&&!S.tutor.profiles[0].after.les.open,null,{timeout:20000});
await p.evaluate(()=>{const C=window.__TU_CORE,q=S.tutor.profiles[0];C.afterLesson(q,.4);q.next=null;TUTOR._.TU.les=null;return C.prepare(q)});N=await nx(p);
T("goal not reached: the same goal again, the prepared lesson stays for later",N.key.startsWith("de>fr:A1:0:")&&(await p.evaluate(()=>S.tutor.profiles[0].after.lk))==="de>fr:A1:1",N.key);await p.context().close();

// 4: a part fails, then works
p=await open({},()=>{broken="ex"});await p.waitForSelector("#tuStart",{timeout:20000});await toPractice(p);await p.waitForSelector("#tuRetry",{timeout:20000});
T("a part that cannot be written: the reason and «try again», the lesson is not lost",/Verbindung/.test(await txt(p,".tu-warn")),await txt(p,".tu-warn"));
await p.evaluate(()=>{broken=""});await click(p,"#tuRetry");await p.waitForSelector("#tuItem",{timeout:20000});T("«try again» goes on with the exercises",(await nx(p)).les.exercises.length>=3);
T("no page errors",!p.errs.length,p.errs.join(" | "));await p.context().close();

// 5: the app is closed before the rest has arrived
p=await open({},()=>{slow.ex=slow.rest=60000});await p.waitForSelector("#tuStart",{timeout:20000});await p.waitForTimeout(900);let L=(await nx(p)).les;T("closed early: the first part is kept",!!(L.open&&L.open.ex&&L.open.rest));
await go(p);await p.waitForSelector("#tuStart",{timeout:20000});await p.waitForFunction(()=>!S.tutor.profiles[0].next.les.open,null,{timeout:20000}).catch(()=>{});const L2=(await nx(p)).les;
T("opened again: the same lesson, the missing parts are added",L2.id===L.id&&!L2.open&&L2.exercises.length>=3&&!!L2.roleplay.opener&&(await p.evaluate(()=>sample.log.filter(x=>x.p.includes("writing one lesson")).length))===2);
await toPractice(p);await p.waitForSelector("#tuItem",{timeout:20000});T("no page errors",!p.errs.length,p.errs.join(" | "));await p.context().close();
console.log(`\n${pass} passed, ${fail} failed`);await b.close();process.exit(fail?1:0)})();

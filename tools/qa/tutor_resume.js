// pause, stop and resume a lesson: the place and the answers so far survive leaving and reloading the app
const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch({args:["--disable-dev-shm-usage","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]});let pass=0,fail=0;const T=(n,ok,x)=>{ok?pass++:fail++;console.log((ok?"PASS":"FAIL")+" "+n+(x?" – "+x:""))};
const ctx=await b.newContext({viewport:{width:390,height:844}});
await ctx.addInitScript(()=>{localStorage.setItem("pl-family-asked","1");window.__TU_FAST=true;localStorage.setItem("pl-claude-key","test");if(localStorage.getItem("lernquest.v1"))return;localStorage.setItem("lernquest.v1",JSON.stringify({name:"Nico",grade:6,gradeSet:true,region:"ost",wishes:[],progress:{},cards:{},history:{},coins:10,deck:[],
 tutor:{v:1,cur:null,profiles:[{id:"k1",name:"Nico",kid:true,from:"de",to:"fr",va:"fr",level:"A1",lv0:false,setup:true,placed:true,why:"",interests:"",mins:10,unit:0,units:{},srs:[],errs:[],gr:[],sk:{},dial:0,rec:[],est:[],streak:0,last:"",lessons:0,next:null,slow:true,mute:false,day:{k:"",pts:0}}]}}))});
const p=await ctx.newPage();const errs=[];p.on("pageerror",e=>{errs.push(e.message);console.log("PAGEERR",e.message)});p.on("dialog",d=>d.accept());await p.route("**/ohr/**",r=>r.abort());await p.route("**/voice/**",r=>r.abort());
const open=async()=>{await p.goto(process.argv[2]||"http://localhost:8770/index.html");await p.waitForFunction("typeof stateReady!=='undefined'&&stateReady");await p.evaluate(`sample=(${require("./tutor_mock.js").toString()})();LIVE.fail("x")`);
 await p.locator("#tuHome").click();await p.waitForSelector(".tu-p[data-id]",{timeout:30000});await p.locator(".tu-p[data-id]").click();await p.waitForSelector("#tuStart",{timeout:20000})};
const click=s=>p.locator(s).first().click(),txt=s=>p.locator(s).first().innerText();
const answer=async()=>{await p.waitForSelector("#tuItem");const k=await p.evaluate(()=>({mc:!!document.querySelector("#tuItem .opt"),pool:!!document.querySelector("#tuItem .tu-pool")}));
 if(k.mc)await click("#tuItem .opt");else if(k.pool){for(let i=0;i<10;i++){if(!(await p.locator("#tuItem .tu-pool .tu-chip").count()))break;await click("#tuItem .tu-pool .tu-chip")}await click("#tuCheck")}else{await p.fill("#tuIn","x");await click("#tuCheck")}await p.waitForSelector(".tu-fb")};
await open();T("a fresh lesson says «starten»",(await txt("#tuStart")).includes("Lektion starten"));
await click("#tuStart");await p.waitForSelector("#tuGo");T("pause button is shown in a lesson",await p.locator("#tuPause").isVisible());await click("#tuGo");
await p.waitForSelector(".tu-dlg");await click("#tuGo");                                   // listen → check
for(let i=0;i<2;i++){await answer();await click("#tuNext")}                                 // check
await p.waitForSelector(".tu-voc");await click("#tuGo");for(let i=0;i<4;i++){await answer();await click("#tuNext")}   // words
await p.waitForSelector(".tu-gr");await click("#tuGo");                                   // grammar → practice
for(let i=0;i<3;i++){await answer();if(i<2)await click("#tuNext")}                          // three of seven answered
const before=await p.evaluate(()=>{const L=TUTOR._.TU.les;return{i:L.i,first:L.first,n:L.n,step:L.steps[L.i]}});
// pause → continue
await click("#tuPause");await p.waitForSelector("#tuPauseBox");T("pause shows where the lesson is",/Schritt \d+ von \d+/.test(await txt("#tuPauseBox")),(await txt("#tuPauseBox")).replace(/\n+/g," | ").slice(0,90));
await click("#tuGoOn");T("«Weitermachen» returns to the task",await p.locator("#tuPauseBox").count()===0&&await p.locator("#tuItem").count()===1);
// pause → stop for today
await click("#tuPause");await click("#tuStop");await p.waitForSelector("#tuStart");T("after stopping, the overview offers to continue",(await txt("#tuStart")).includes("Lektion fortsetzen")&&await p.locator("#tuRestart").count()===1);
// come back another day: reload everything
await open();T("still offered after closing and reopening the app",(await txt("#tuStart")).includes("Lektion fortsetzen"));
await click("#tuStart");await p.waitForSelector("#tuItem",{timeout:20000});
const after=await p.evaluate(()=>{const L=TUTOR._.TU.les;return{i:L.i,first:L.first,n:L.n,step:L.steps[L.i],count:document.querySelector(".tu-count span").textContent.trim()}});
T("resumes in the same step with the earlier results",after.step===before.step&&after.i===before.i&&after.first===before.first&&after.n===before.n,JSON.stringify({before,after}));
T("continues with the fourth task of seven",after.count==="4 / 7",after.count);
// the back arrow also keeps the place
await click("#tuBack");await p.waitForSelector("#tuStart");T("the back arrow keeps the place too",(await txt("#tuStart")).includes("Lektion fortsetzen"));
await click("#tuRestart");await p.waitForSelector("#tuGo");T("«Von vorne beginnen» starts at the goal again",await p.evaluate(()=>TUTOR._.TU.les.i===0&&!S.tutor.profiles[0].next.pos||TUTOR._.TU.les.i===0));
T("no page errors",errs.length===0,errs.join(" | "));console.log(`\n${pass} passed, ${fail} failed`);await b.close();process.exit(fail?1:0)})();

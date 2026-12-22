// the new parts outside the tutor – profile chooser, parents' family overview, school topics, the top line – on six screen sizes:
// nothing off the screen or cut off, everything big enough to tap and to read (see layout.js); and no main screen scrolls sideways,
// in German or in French. The tutor itself: VIEW=WxH node tutor.js
const {chromium}=require("playwright"),fs=require("fs"),path=require("path"),LAY=require("./layout.js").audit;
const APP=process.argv[2]||"http://localhost:8770/index.html",SIZES=(process.env.SIZES||"320x568,390x844,430x932,844x390,820x1180,1366x768").split(",");
const SHOTS=path.join(require("os").tmpdir(),"device-shots");fs.mkdirSync(SHOTS,{recursive:true});
(async()=>{const b=await chromium.launch({args:["--disable-dev-shm-usage"]});let pass=0,fail=0;const T=(n,ok,x)=>{ok?pass++:fail++;console.log((ok?"PASS":"FAIL")+" "+n+(x?" – "+x:""))};
for(const size of SIZES){const [W,H]=size.split("x").map(Number),ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:W>700?1:2});
 await ctx.addInitScript(()=>{if(localStorage.getItem("pl-family"))return;localStorage.setItem("pl-family-asked","1");
  localStorage.setItem("pl-family",JSON.stringify({v:1,cur:"p1",ask:false,epin:"1234",epinAt:5,profiles:[{id:"p1",first:true,name:"Nico",role:"kind",pin:"",at:1},{id:"m1",name:"Maximilian-Alexander",role:"eltern",pin:"x",at:2},{id:"k2",name:"Lia",role:"kind",pin:"",at:3}]}));
  const day=new Date().toISOString().slice(0,10);localStorage.setItem("lernquest.v1",JSON.stringify({name:"Nico",pid:"p1",grade:6,gradeSet:true,region:"ost",wishes:[],progress:{},cards:{},history:{[day]:{c:7,w:1}},coins:123456,streak:128,pin:"1234",deck:[],lastDay:day,correctTotal:70,wrongTotal:30,
   school:{fr:[{id:"a1",name:"passé composé mit avoir und être",desc:"x",m:[],at:1},{id:"a2",name:"Unité 5: Les vêtements et les couleurs",desc:"x",m:[],at:2}],math:[{id:"b1",name:"Brüche kürzen und erweitern",desc:"x",m:[],at:1}]},focus:{sch_a1:true,sch_a2:true,sch_b1:true},
   tutor:{v:1,cur:null,profiles:[{id:"t1",name:"Nico",kid:true,setup:true,from:"de",to:"fr",level:"A1",lessons:1}]}}));
  localStorage.setItem("lernquest.v1.k2",JSON.stringify({name:"Lia",pid:"k2",grade:4,gradeSet:true,coins:250,streak:1,lastDay:day,history:{},correctTotal:3,wrongTotal:1,tutor:{profiles:[{id:"t2",name:"Lia",kid:true,setup:true,from:"de",to:"en",level:"A1",lessons:1}]}}))});
 const p=await ctx.newPage();const errs=[];p.on("pageerror",e=>errs.push(e.message));await p.route("**/ohr/**",r=>r.abort());await p.route("**/voice/**",r=>r.abort());
 await p.goto(APP);await p.waitForFunction("typeof stateReady!=='undefined'&&stateReady");await p.waitForTimeout(500);
 const bad=[],look=async(name,roots)=>{await p.waitForTimeout(200);await p.screenshot({path:path.join(SHOTS,size+"-"+name+".jpg"),type:"jpeg",quality:70});for(const r of roots){if(!(await p.locator(r).count()))continue;const pr=await p.evaluate(LAY,{root:r});if(pr.length)bad.push(name+" "+r+": "+pr.join(" ¦ "))}};
 await look("home",["#famBtn","#tuHome","#schoolHome"]);
 await p.locator("#famBtn").click();await p.waitForSelector("#famOv .famrow");await look("who",["#famOv"]);
 await p.locator("#famNew").click();await p.waitForSelector("#famName");await p.locator('[data-r="eltern"]').click();await p.waitForSelector("#famEP");await p.locator("#famMake").click();await look("new-profile",["#famOv"]);
 await p.locator("#famBackL").click();await p.locator(".famrow[data-id]",{hasText:"Maximilian"}).click();await p.waitForSelector("#famPin");await look("pin",["#famOv"]);await p.locator("#famBackL").click();await p.locator("#famClose").click();
 await p.evaluate(()=>{showView("spielen");openTopics("fr")});await p.waitForSelector(".schoolcard");await p.locator(".schoolcard").scrollIntoViewIfNeeded();await look("school-topics",[".schoolcard"]);
 await p.evaluate(()=>showView("spielen"));await p.locator('nav [data-view="eltern"]').click();await p.waitForSelector("#pad");for(const k of "1234")await p.locator(`#pad [data-k="${k}"]`).click();await p.waitForSelector("#famCard");await p.locator("#famCard").scrollIntoViewIfNeeded();await look("parents-family",["#famCard"]);
 const fam=await p.locator("#famCard").innerText();
 if(size===SIZES[0]){T("parents' overview in correct German: «Serie: 1 Tag», «1 Lektion», a date as 20.12.2026",/Serie: 1 Tag(?!e)/.test(fam)&&/\(1 Lektion\)/.test(fam)&&/Zuletzt gelernt: \d{1,2}\.\d{1,2}\.\d{4}/.test(fam),fam.split("\n").filter(x=>/Serie|Sprachkurs|Zuletzt/.test(x)).join(" | ").slice(0,220))}
 // no screen may be wider than the device – in German and in the longer French texts
 const wide=[];for(const L of ["de","fr"]){await p.evaluate(l=>I18N.use(l),L);await p.waitForFunction(l=>I18N.lang()===l,L);
  for(const [name,fn] of [["home",`showView("spielen")`],["topics",`openTopics("de")`],["cards",`showView("karten")`],["wish",`showView("wunsch")`],["notebook",`showView("heft")`],["paper",`(()=>{try{ptOpen()}catch(e){showView("ptest")}})()`],["dictation",`(()=>{showView("diktat");dkRender()})()`],["reading",`(()=>{showView("lesen");LS=null;lsRender()})()`],["parents",`(()=>{unlocked=true;showView("eltern");renderEltern();document.querySelectorAll("#elternView details").forEach(d=>d.open=true)})()`]]){
   await p.evaluate(fn);await p.waitForTimeout(150);const w=await p.evaluate(()=>{const m=document.querySelector("main");return[m.scrollWidth,m.clientWidth,document.documentElement.scrollWidth,innerWidth]});if(w[0]>w[1]+1||w[2]>w[3]+1)wide.push(L+" "+name+" "+w.join("/"))}}
 // the main screens themselves, in both languages: nothing cut off, big enough to tap and to read
 for(const L of ["fr","de"]){await p.evaluate(l=>I18N.use(l),L);await p.waitForFunction(l=>I18N.lang()===l,L);await p.evaluate(()=>{celebrate=()=>{};R=null;unlocked=false;for(let i=0;i<9;i++)S.cards[i*2]=1+i%2;S.wishes=[{id:"w1",title:"Glurak ex",ok:true,cost:3500}];S.goal="w1";showView("spielen")});
  await look("m-home-"+L,["#home","nav"]);await p.evaluate(()=>openTopics("fr"));await look("m-topics-"+L,["#topics"]);await p.evaluate(()=>showView("karten"));await look("m-cards-"+L,["#v-karten"]);await p.evaluate(()=>showView("wunsch"));await look("m-wish-"+L,["#v-wunsch"]);await p.evaluate(()=>showView("heft"));await look("m-notebook-"+L,["#v-heft"]);
  await p.evaluate(()=>{showView("spielen");startRound("de",topicsFor("de").find(t=>/dass/.test(t.name)),"leicht")});await p.waitForSelector("#qBody .opt");await look("m-play-"+L,["#play"]);
  await p.evaluate(()=>{while(R&&R.i<R.seq.length){if(!R.done)answer(R.i?R.q.a[0]:"zzz");if(R.i===R.seq.length-1)break;document.getElementById("next").onclick()}});await p.waitForTimeout(250);await look("m-answer-"+L,["#play"]);await p.evaluate(()=>document.getElementById("next").onclick());await p.waitForTimeout(700);await look("m-summary-"+L,["#summary"]);await p.evaluate(()=>leaveRound())}
 await p.evaluate(()=>I18N.use("de"));T(`${size}: no screen is wider than the device, in German and in French`,!wide.length,wide.join(" ¦ "));
 T(`${size}: profile chooser, family overview, school topics and the top line fit`,!bad.length&&!errs.length,bad.length+" problems"+(errs.length?", page errors: "+errs.join(" | "):""));for(const l of bad)console.log("  "+l.slice(0,600));
 await ctx.close()}
console.log(`\n${pass} passed, ${fail} failed`);await b.close();process.exit(fail?1:0)})();

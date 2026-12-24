// How long do the usual actions take on a slow phone (processor slowed down six times, a full state of about 260 KB)?
//   node tools/qa/speed.js <url>
const {chromium}=require("playwright");(async()=>{const url=process.argv[2]||"http://localhost:8770/index.html",N=+process.argv[3]||6;const b=await chromium.launch({args:["--disable-dev-shm-usage","--autoplay-policy=no-user-gesture-required"]});
const today=new Date().toISOString().slice(0,10);const progress={},cards={},history={},genQ={};for(let i=0;i<900;i++)progress["fr:zahlen:"+i]={box:i%5,due:Date.now()-1,c:3,w:1};for(let i=0;i<120;i++)history[new Date(Date.now()-i*864e5).toISOString().slice(0,10)]={c:20,w:4};
for(let i=0;i<500;i++)genQ["g:de:kommas:"+i]={kind:"mc",q:"Setze das Komma richtig: Ich weiss dass du kommst Nummer "+i+" ___",a:["Ich weiss, dass du kommst."],opts:["Ich weiss, dass du kommst.","Ich weiss dass, du kommst.","Ich weiss dass du, kommst."],rule:"Vor dass steht ein Komma.",tn:"Kommas"};
const deck=[];for(let i=0;i<350;i++)deck.push({id:"d"+i,subj:["fr","en","de"][i%3],type:"vocab",front:"le mot "+i,back:"das Wort "+i,unit:"Unité "+(i%7)});
const st={name:"Nico",grade:6,gradeSet:true,region:"ost",coins:5200,rate:100,moneyV:3,pin:"1234",dailyGoal:20,sessions:12,progress,cards,history,genQ,deck,goal:null,standDone:true,wishes:[],done:[]};
const ctx=await b.newContext({viewport:{width:390,height:844}});await ctx.addInitScript(s=>{localStorage.setItem("pl-family-asked","1");localStorage.setItem("pl-fix-2212","1");localStorage.setItem("pl-hint","1");if(!localStorage.getItem("lernquest.v1"))localStorage.setItem("lernquest.v1",s)},JSON.stringify(st));
await ctx.route("**/*",r=>/raw\.github|api\.github/.test(r.request().url())?r.abort():r.continue());
const p=await ctx.newPage();const cdp=await ctx.newCDPSession(p);await cdp.send("Emulation.setCPUThrottlingRate",{rate:N});p.on("pageerror",e=>console.log("ERR",e.message));
for(let k=0;k<2;k++){const t0=Date.now();await p.goto(url,{waitUntil:"commit"});await p.waitForFunction("typeof stateReady!=='undefined'&&stateReady",null,{polling:20});console.log(k?"second start":"first start",Date.now()-t0,"ms");await p.waitForTimeout(2500)}
const m=await p.evaluate(async()=>{const out=[],fr=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0))),T=async(n,f,rep)=>{let mx=0,su=0;rep=rep||3;for(let i=0;i<rep;i++){const t=performance.now();const r=f(i);if(r&&r.then)await r;const js=performance.now()-t;await fr();const a=performance.now()-t;mx=Math.max(mx,a);su+=a}out.push([n,Math.round(su/rep),Math.round(mx)]);await new Promise(r=>setTimeout(r,120))};
 out.push(["state KB",Math.round(JSON.stringify(S).length/1024),0]);
 for(const v of ["heft","album","wunsch","diktat","lesen","eltern","spielen"])await T("page "+v,()=>showView(v),2);
 for(const s of ["de","fr","en","ma"])await T("subject "+s,()=>openTopics(s),2);
 await T("save()",()=>save(),4);
 const t=topicsFor("ma").find(t=>t.key==="kopf");await T("round start",()=>startRound("ma",t,"mittel"),3);
 await T("answer",()=>{if(R.done||R.i>=R.seq.length)startRound("ma",t,"mittel");answer(R.q.a[0])},4);
 startRound("ma",t,"mittel");await T("next question",()=>{R.i++;R.done=false;nextQ()},5);
 await T("deck round",()=>startRound("heft",{name:"Heft",ids:S.deck.map(d=>"heft:"+d.id),key:"h"},"mittel"),2);
 R=null;await T("reading opens",()=>{showView("lesen");lsStart(LSB[0]);},2);
 return out});m.forEach(x=>console.log(String(x[0]).padEnd(20),x[1],"ms  (max",x[2]+")"));await b.close()})()

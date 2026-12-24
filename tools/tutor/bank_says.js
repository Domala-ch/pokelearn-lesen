// Writes audio/v/bank-says.json: the tutor's fixed lines (all languages, Lena and Leo), so they are recorded once for everybody.
//   NODE_PATH=$(npm root -g) node tools/tutor/bank_says.js [url]      (after a change to SAY or UI in tutor/src/01-data.js)
const {chromium}=require("playwright");const fs=require("fs"),path=require("path");
(async()=>{const b=await chromium.launch({args:["--disable-dev-shm-usage"]});const p=await(await b.newContext()).newPage();
await p.addInitScript(()=>{localStorage.setItem("pl-family-asked","1");localStorage.setItem("lernquest.v1",JSON.stringify({name:"Xyzzy",grade:6,gradeSet:true,region:"ost",wishes:[],progress:{},cards:{},history:{},deck:[]}))});
await p.goto(process.argv[2]||"http://localhost:8770/index.html");await p.waitForFunction("typeof stateReady!=='undefined'&&stateReady");await p.evaluate(()=>new Promise(r=>{const s=document.createElement("script");s.src="tutor/tutor.js?bank";s.onload=r;document.head.appendChild(s)}));
const items=await p.evaluate(async()=>{const C=window.__TU_CORE,D=window.__TU_DATA,out=[],have=new Set();
 // the ready-made lessons first (tutor/course), lesson by lesson with everything that is said in them; the woman's voice, then the man's
 const CR=[];for(const id of C.COURSES){const [from,v]=id.split("-"),to=v==="br"?"pt":v;for(const who of ["lena","leo"]){C.store().who=who;for(let u=0;u<8;u++){const q=Object.assign(C.mk("Xyzzy",false),{from,to,va:v==="br"?"br":"",level:"A1",unit:u,setup:true});await C.courseLoad(q);const L=C.courseLes(q);if(!L)continue;
  CR.push([who,u,()=>{C.store().who=who;for(const [,x,l] of C.lessonSay(L,q)){const R=C.recList(String(x),l,q,L);if(R)for(const r of R)if(!have.has(r.k)&&r.t.length<=260){have.add(r.k);out.push({k:r.k,lang:r.rl,v:C.tutor().g,t:r.t})}}}])}}}
 CR.sort((a,b)=>(a[1]>1)-(b[1]>1)||(a[0]>b[0])-(a[0]<b[0])||a[1]-b[1]).forEach(x=>x[2]());window.__nCourse=out.length;
 for(const who of ["lena","leo"]){C.store().who=who;for(const from of D.LANGS){const to=D.LANGS.find(l=>l!==from);for(const va of from==="pt"?["","br"]:[""]){
  const add=(x,l,p)=>{const R=C.recList(String(x),l,p,null);if(R)for(const r of R)if(!have.has(r.k)){have.add(r.k);out.push({k:r.k,lang:r.rl,v:C.tutor().g,t:r.t})}};
  // the lines in this language, as its native speaker hears them (A1) and as a learner of it hears them (A2)
  for(const p of [Object.assign(C.mk("Xyzzy",false),{from,to,level:"A1"}),Object.assign(C.mk("Xyzzy",false),{from:to,to:from,level:"A2",va})])for(const k of ["greet","listen","check","words","practice","shadow","good","almost","again","bye","back"])C.fixedSay(p,k).forEach(([x,l])=>add(x,l,p));
  const q=Object.assign(C.mk("Xyzzy",false),{from,to,level:"A1"}),U=D.UI[from];add(C.tx(U.welcome1)+" "+C.tx(U.welcome2),from,q);add(C.tx(U.welcome1),from,q);add(U.who,from,q);add(C.fixedSay(q,"greet")[0][0]+" "+U.who,from,q)}}}
 // a few explanations with both languages in them: a sample to listen to, and a check of the recorder with very short stretches
 C.store().who="lena";for(const [to,x] of [["pt","Mit «ser» sagst du, wer jemand ist, und mit «estar», wie es jemandem gerade geht."],["pt","Wenn du dich vorstellst, sagst du «Eu chamo-me Tiago», oder kürzer «Sou o Tiago»."],["pt","Vor männlichen Wörtern steht «o», zum Beispiel «o café». Vor weiblichen steht «a», zum Beispiel «a cidade»."],["fr","Mit «je m'appelle» sagst du deinen Namen, und mit «je viens de», woher du kommst."],["en","Mit «there is» sagst du, dass es etwas gibt, zum Beispiel «There is a park near my house»."]]){
  const p=Object.assign(C.mk("Xyzzy",false),{from:"de",to,level:"A1"}),R=C.recList(x,"de",p,null)||[];for(const r of R)if(!have.has(r.k)){have.add(r.k);out.push({k:r.k,lang:r.rl,v:"f",t:r.t})}}
 // the built-in reading texts, sentence by sentence («Zuerst vorlesen lassen»), both voices
 for(const g of ["f","m"]){S.dkVoices=Object.assign({},S.dkVoices,{de:"st:"+g});for(const t of LSB){LS={text:t};S.lsQueue={};for(const x of lsSays())if(!have.has(x.k)){have.add(x.k);out.push(x)}}}LS=null;
 return out});
const f=path.join(__dirname,"../../audio/v/bank-says.json");fs.writeFileSync(f,JSON.stringify({items}));console.log(await p.evaluate(()=>window.__nCourse),"of ready-made lessons,",items.length,"stretches",JSON.stringify(items.filter(x=>x.v==="f").map(x=>x.lang+":"+x.t).slice(0,200)));await b.close()})();

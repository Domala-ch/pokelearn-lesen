// The tutor's voice is made ahead (language course): every text of a lesson is computed while the lesson is still being
// prepared, in the order of the lesson, at the speed it will be spoken at, and kept on the device – so nothing has to be
// computed at the moment it is said. The voice model is stood in for by a small worker that speaks the same protocol as
// voice/st3.js (the real worker is checked in voice_worker.js).
const {chromium}=require("playwright");
const FAKE=`const q=[];let busy=false,seq=0;const key=j=>j.lang+"|"+j.voice+"|"+j.speed+"|"+j.text,snd=t=>{const a=new Float32Array(2205+t.length*30);for(let i=0;i<a.length;i++)a[i]=Math.sin(i/9)*.2;return a};
async function pump(){if(busy)return;busy=true;while(q.length){q.sort((a,b)=>(b.prio-a.prio)||(a.seq-b.seq));const j=q.shift();await new Promise(r=>setTimeout(r,6));
 for(const id of j.ids)postMessage({type:"audio",id,audio:snd(j.text),sr:44100});if(j.back)postMessage({type:"made",text:j.text,lang:j.lang,voice:j.voice,speed:j.speed,audio:snd(j.text),sr:44100});postMessage({type:"tick"})}busy=false}
onmessage=e=>{const m=e.data||{};if(m.type!=="synth"&&m.type!=="warm")return;const speed=Math.round((m.speed||1)*100)/100,prio=m.type==="synth"?2:(m.prio||0);
 for(const it of (m.items||[{text:m.text,id:m.id}])){const j={text:it.text,lang:m.lang,voice:m.voice,speed,prio,seq:seq++,ids:it.id==null?[]:[it.id],back:!!m.back},x=q.find(y=>key(y)===key(j));
  if(x){x.prio=Math.max(x.prio,prio);x.ids.push(...j.ids);x.back=x.back||j.back}else q.push(j)}pump()};`;
(async()=>{const b=await chromium.launch({args:["--disable-dev-shm-usage","--autoplay-policy=no-user-gesture-required"]});let pass=0,fail=0;const T=(n,ok,x)=>{ok?pass++:fail++;console.log((ok?"PASS":"FAIL")+" "+n+(x?" – "+x:""))};
const ctx=await b.newContext({viewport:{width:390,height:844}});
await ctx.addInitScript(()=>{localStorage.setItem("pl-family-asked","1");window.__TU_FAST=true;localStorage.setItem("pl-claude-key","test");
 // everything the page sends to the voice worker
 const W0=window.Worker;window.__sent=[];window.Worker=class extends W0{constructor(u,o){super(u,o);this.__v=/st3/.test(String(u))}postMessage(m,t){if(this.__v)try{window.__sent.push(JSON.parse(JSON.stringify(m)))}catch(e){}return t?super.postMessage(m,t):super.postMessage(m)}};
 if(localStorage.getItem("lernquest.v1"))return;localStorage.setItem("lernquest.v1",JSON.stringify({name:"Nico",grade:6,gradeSet:true,region:"ost",wishes:[],progress:{},cards:{},history:{},coins:10,deck:[],
 tutor:{v:1,cur:null,profiles:[{id:"k1",name:"Nico",kid:false,from:"de",to:"fr",va:"",level:"A1",lv0:false,setup:true,placed:true,why:"",interests:"",mins:10,unit:0,units:{},srs:[],errs:[],gr:[],sk:{},dial:0,rec:[],est:[],streak:0,last:"",lessons:0,next:null,slow:true,mute:false,day:{k:"",pts:0}}]}}))});
const p=await ctx.newPage();p.on("pageerror",e=>{console.log("PAGEERR",e.message);fail++});p.on("dialog",d=>d.accept());await p.route("**/ohr/**",r=>r.abort());await p.route("**/raw.githubusercontent.com/**",r=>r.abort());
await p.route("**/voice/**",r=>/st3\.js/.test(r.request().url())?r.fulfill({contentType:"text/javascript",body:FAKE}):r.abort());
const URL=process.argv[2]||"http://localhost:8770/index.html";
const open=async()=>{await p.goto(URL);await p.waitForFunction("typeof stateReady!=='undefined'&&stateReady");await p.evaluate(`sample=(${require("./tutor_mock.js").toString()})()`);
 await p.evaluate(()=>{window.__made=[];sample.review=async()=>{await new Promise(r=>setTimeout(r,1500));window.__atCheck=window.__sent.filter(m=>m.back).flatMap(m=>m.items.map(i=>i.text));return{changes:[]}}});
 await p.locator("#tuHome").click();await p.waitForSelector(".tu-p[data-id]",{timeout:30000});await p.evaluate(()=>{window.TUTOR._.TU.onMade=k=>window.__made.push(k)});await p.locator(".tu-p[data-id]").click();await p.waitForSelector("#tuStart",{timeout:30000})};
const sent=()=>p.evaluate(()=>window.__sent),backs=l=>l.filter(m=>m.type==="warm"&&m.back),texts=l=>backs(l).flatMap(m=>m.items.map(i=>i.text)),synths=l=>l.filter(m=>m.type==="synth");
const settle=async()=>{let n=-1;for(let i=0;i<80;i++){const m=await p.evaluate(()=>window.__made.length);if(m===n&&m>0)return m;n=m;await p.waitForTimeout(400)}return n};
await open();
const L=await p.evaluate(()=>window.TUTOR._.P().next.les),say=await p.evaluate(()=>{const C=window.TUTOR._;return C.lessonSay(C.P().next.les,C.P())});
let s=await sent();const atCheck=await p.evaluate(()=>window.__atCheck||[]);
T("while the lesson is still being checked, its sentences are already being made",atCheck.length>=20&&atCheck.includes("Tu viens d'où?")&&atCheck.some(t=>t.includes("Zoé")),atCheck.length+" sentences asked for before the check was over");
const sp=[...new Set(backs(s).map(m=>m.speed))];T("they are made at the speed they will be spoken at (the new language 0.82 for a beginner, the learner's own at a natural pace), with the tutor's voice",sp.length===2&&backs(s).every(m=>m.voice==="F3"&&m.speed===(m.lang==="de"?1:.82)),JSON.stringify(sp));
const fr=backs(s).filter(m=>m.lang==="fr").flatMap(m=>m.items.map(i=>i.text)),ix=t=>fr.indexOf(t),o=[ix("Tu viens d'où?"),ix(L.vocab[0].t),ix(L.grammar.examples[0].t),fr.findIndex(t=>t.includes("Zoé"))];
T("in the order of the lesson: dialogue, words, grammar … the role-play last",o[0]>=0&&o[0]<o[1]&&o[1]<o[2]&&o[2]<o[3],JSON.stringify(o));
const want=[...new Set(say.flatMap(x=>x[1].split(/(?<=[.!?…])\s+/)))].length;const n1=await settle();
T("every text of the lesson is made (dialogue, words and examples, grammar, solutions, the tutor's own lines)",n1>=say.length*.9&&texts(await sent()).includes(L.vocab[2].ex)&&texts(await sent()).some(t=>/Sparziel|Ziel|Hör|Wörter/.test(t)),`${n1} made for ${say.length} texts`);
// ---- speaking: nothing has to be computed
await p.evaluate(()=>{window.__sent.length=0});await p.locator("#tuStart").click();await p.waitForSelector("#tuGo");await p.waitForTimeout(900);
const dur=await p.evaluate(async say=>{const C=window.TUTOR._,t0=performance.now(),r=[];for(const x of say){r.push(await Promise.race([C.say(x[1],x[2],{sub:false}),new Promise(z=>setTimeout(()=>z("slow"),4000))]))}return{ms:Math.round(performance.now()-t0),r:[...new Set(r)]}},say);
s=await sent();T("the whole lesson is spoken without a single sentence being computed at that moment",synths(s).length===0&&dur.r.join()==="ok",`${synths(s).length} computed now; ${say.length} texts spoken in ${dur.ms} ms; ${dur.r}`);
// a sentence nobody could foresee is computed at once – at the same speed – and kept
await p.evaluate(()=>window.TUTOR._.say("Ça, c'est une phrase nouvelle.","fr",{sub:false}));s=await sent();const ns=synths(s);
T("an unforeseen sentence is computed at once, at the same speed",ns.length===1&&ns[0].speed===.82&&ns[0].voice==="F3",JSON.stringify(ns.map(m=>[m.text,m.speed])));
await p.evaluate(()=>{window.__sent.length=0});await p.evaluate(()=>window.TUTOR._.say("Ça, c'est une phrase nouvelle.","fr",{sub:false}));T("and not a second time",synths(await sent()).length===0);
// ---- the step the learner is in comes first
await p.evaluate(()=>{const C=window.TUTOR._;C.P().slow=false;window.__sent.length=0;window.__made.length=0;C.warmLesson(C.P().next.les,C.P(),{step:"practice"})});await p.waitForTimeout(500);s=await sent();
const pr=f=>{const m=backs(s).find(m=>m.items.some(i=>f(i.text)));return m?m.prio:-1},late=pr(t=>t.includes("Zoé")),early=pr(t=>t==="Enchanté!");
T("at the other speed everything is made again (0.92), the current step and what follows first",backs(s).length>0&&backs(s).filter(m=>m.lang==="fr").every(m=>m.speed===.92)&&late>early&&early>0,JSON.stringify({"role-play (still to come)":late,"dialogue (already heard)":early}));
await settle();
// ---- muted: nothing is made
const mu=await p.evaluate(()=>{const C=window.TUTOR._;C.P().mute=true;window.__sent.length=0;const n=C.warmLesson(C.P().next.les,C.P());C.P().mute=false;C.P().slow=true;C.keep();return n});await p.waitForTimeout(300);
T("with the sound off nothing is made",mu===0&&(await sent()).length===0);
// ---- kept on the device: after the app was closed, nothing is made again
await p.waitForTimeout(600);await open();await p.waitForTimeout(1200);s=await sent();
T("after closing and opening the app the lesson's sentences are not made again",texts(s).filter(t=>say.some(x=>x[1].replace(/[\s\u00a0]+([?!])/g,"$1").includes(t))).length===0,texts(s).length+" asked for again: "+texts(s).slice(0,3).join(" | "));
await p.evaluate(()=>{window.__sent.length=0});await p.locator("#tuStart").click();await p.waitForSelector("#tuGo");await p.waitForTimeout(600);
const d2=await p.evaluate(async say=>{const C=window.TUTOR._,r=[];for(const x of say.slice(0,14))r.push(await Promise.race([C.say(x[1],x[2],{sub:false}),new Promise(z=>setTimeout(()=>z("slow"),4000))]));return[...new Set(r)]},say);
T("and they are spoken from the device's store",synths(await sent()).length===0&&d2.join()==="ok",synths(await sent()).length+" computed; "+d2);
const kept=await p.evaluate(async()=>{const K=await window.TUTOR._.bank.kept();return[K.size,Math.round((K.sum||0)/1024)]});T("the store knows what it holds",kept[0]>=40&&kept[1]>0,`${kept[0]} sentences, ${kept[1]} KB`);
console.log(`\n${pass} passed, ${fail} failed`);await b.close();process.exit(fail?1:0)})();

// Speaking a sentence with the microphone (language course): pauses for thinking must not end the listening or wipe what was
// said. The phone's speech recognition is stood in for by a scripted one that behaves in the four ways real devices do:
//   list      – one growing list of results, each stretch closed as "final" (Chrome on a computer)
//   ends      – the recognition ends after every pause and has to be started again (phones)
//   restarts  – the text silently begins again inside the same recognition, nothing is marked final (iPhone)
//   grows     – every final result repeats everything before it (Chrome on Android)
// The learner of this test writes sentences without help (hs: 2); at the very start of a language a sentence is built from
// word cards first, and «Selbst schreiben» leads to the field with the microphone – checked at the end.
const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch({args:["--disable-dev-shm-usage"]});let pass=0,fail=0;const T=(n,ok,x)=>{ok?pass++:fail++;console.log((ok?"PASS":"FAIL")+" "+n+(x?" – "+x:""))};
const ctx=await b.newContext({viewport:{width:390,height:844}});
await ctx.addInitScript(()=>{localStorage.setItem("pl-family-asked","1");window.__TU_FAST=true;localStorage.setItem("pl-claude-key","test");
 // the scripted recogniser
 const SR=class{constructor(){SR.cur=this;this.on=false;SR.made=(SR.made||0)+1}start(){if(this.on)throw new Error("already started");this.on=true;SR.starts=(SR.starts||0)+1}
  stop(){if(!this.on)return;this.on=false;setTimeout(()=>{if(this.onend)this.onend()},0)}abort(){this.stop()}};
 // say([["text",final?],…]) sends the recogniser's whole current list; end() is the phone ending the recognition by itself
 window.__sr={say(list){const r=SR.cur;if(!r||!r.on||!r.onresult)return false;const results=list.map(([t,f])=>Object.assign([{transcript:t,confidence:.9}],{isFinal:!!f}));r.onresult({resultIndex:Math.max(0,results.length-1),results});return true},
  end(){const r=SR.cur;if(r&&r.on){r.on=false;if(r.onend)r.onend()}},on:()=>!!(SR.cur&&SR.cur.on),starts:()=>SR.starts||0};
 window.SpeechRecognition=SR;window.webkitSpeechRecognition=SR;
 if(localStorage.getItem("lernquest.v1"))return;localStorage.setItem("lernquest.v1",JSON.stringify({name:"Nico",grade:6,gradeSet:true,region:"ost",wishes:[],progress:{},cards:{},history:{},coins:10,deck:[],
 tutor:{v:1,cur:null,profiles:[{id:"k1",name:"Nico",kid:false,from:"de",to:"pt",va:"br",level:"A1",lv0:false,setup:true,placed:true,why:"",interests:"",mins:10,unit:0,units:{},srs:[],errs:[],gr:[],sk:{},dial:0,hs:2,rec:[],est:[],streak:0,last:"",lessons:0,next:null,slow:true,mute:true,day:{k:"",pts:0}}]}}))});
const p=await ctx.newPage();p.on("pageerror",e=>{console.log("PAGEERR",e.message);fail++});p.on("dialog",d=>d.accept());await p.route("**/ohr/**",r=>r.abort());await p.route("**/voice/**",r=>r.abort());
await p.goto(process.argv[2]||"http://localhost:8770/index.html");await p.waitForFunction("typeof stateReady!=='undefined'&&stateReady");await p.evaluate(()=>{HEAR.can=()=>false});await p.evaluate(`sample=(${require("./tutor_mock.js").toString()})();LIVE.fail("x")`);
await p.locator("#tuHome").click();await p.waitForSelector(".tu-p[data-id]",{timeout:30000});await p.locator(".tu-p[data-id]").click();await p.waitForSelector("#tuLs",{timeout:20000});
const sleep=ms=>p.waitForTimeout(ms),say=l=>p.evaluate(l=>window.__sr.say(l),l),field=()=>p.inputValue("#tuIn"),micOn=()=>p.evaluate(()=>document.getElementById("tuMicA").classList.contains("on"));
// one task "say it in Portuguese", fresh for every way a device behaves
const task=async()=>{await p.evaluate(()=>{window.__done=null;window.__TU_UI.runItems([{type:"translate",n:"Sie ist meine Freundin und sie ist Brasilianerin.",a:["Ela é minha amiga e ela é brasileira."],sk:"write",nojudge:true}],{title:"Üben",requeue:false,onDone:st=>{window.__done=st}})});await p.waitForSelector("#tuMicA");await p.locator("#tuMicA").click();await p.waitForFunction(()=>window.__sr.on())};
const WANT="Ela é minha amiga e ela é brasileira";
// ---- list: one growing list, stretches closed as final
await task();await say([["Ela é",0]]);await say([["Ela é minha amiga",0]]);await say([["Ela é minha amiga",1]]);
await sleep(2600);T("a pause of two and a half seconds after a finished stretch: still listening",await micOn()&&await p.evaluate(()=>window.__sr.on()),await field());
await say([["Ela é minha amiga",1],["e ela",0]]);await say([["Ela é minha amiga",1],["e ela é brasileira",0]]);await say([["Ela é minha amiga",1],["e ela é brasileira",1]]);
T("list: the whole sentence stands in the field",(await field())===WANT,await field());
T("the hint says how to finish",/Tippe nochmals aufs Mikrofon/.test(await p.locator("#tuSt").innerText()));
await p.locator("#tuMicA").click();await sleep(150);T("tapping the microphone again stops listening and keeps the sentence",!(await micOn())&&(await field())===WANT,await field());
await p.locator("#tuCheck").click();await p.waitForSelector(".tu-fb");T("the spoken sentence counts as right",await p.locator(".tu-fb.ok").count()===1);
// ---- ends: the phone ends the recognition after every pause
await task();const s0=await p.evaluate(()=>window.__sr.starts());await say([["Ela é minha amiga",0]]);await sleep(700);await p.evaluate(()=>window.__sr.end());await sleep(300);
T("ends: the recognition is started again by itself",await p.evaluate(()=>window.__sr.on())&&await p.evaluate(()=>window.__sr.starts())===s0+1&&(await field())==="Ela é minha amiga",await field());
await sleep(1500);await say([["e ela",0]]);await say([["e ela é brasileira",0]]);await p.evaluate(()=>window.__sr.end());await sleep(200);
T("ends: what was said before the pause is still there",(await field())===WANT,await field());await p.locator("#tuMicA").click();await sleep(150);
// ---- restarts: the iPhone lets the text begin again without a word (the reported fault: "it deletes the sentence")
await task();await say([["Ela",0]]);await sleep(150);await say([["Ela é minha",0]]);await sleep(150);await say([["Ela é minha amiga",0]]);
await sleep(1300);await say([["É",0]]);T("restarts: the first words stay when the text begins again",(await field())==="Ela é minha amiga É",await field());
await sleep(150);await say([["É ela",0]]);await sleep(150);await say([["e ela é brasileira",0]]);
T("restarts: the whole sentence stands in the field",(await field())===WANT,await field());
// a correction while speaking is not a new beginning
await sleep(150);await say([["e ela é brasileiro",0]]);await sleep(150);await say([["e ela é brasileira",0]]);T("a correction by the recogniser replaces, it does not add",(await field())===WANT,await field());
await p.locator("#tuMicA").click();await sleep(150);
// a restart that begins with the same word
await task();await say([["Ela é minha amiga",0]]);await sleep(1200);await say([["ela",0]]);await sleep(120);await say([["ela é brasileira",0]]);
T("restarts with the same first word: nothing lost",(await field())==="Ela é minha amiga ela é brasileira",await field());await p.locator("#tuMicA").click();await sleep(150);
// ---- grows: every final result repeats what came before
await task();await say([["Ela é minha amiga",1]]);await sleep(300);await say([["Ela é minha amiga",1],["Ela é minha amiga e ela é brasileira",1]]);
T("grows: repeated results are not written twice",(await field())===WANT,await field());await p.locator("#tuMicA").click();await sleep(150);
// ---- going on after the microphone was off: the new words are added
await task();await say([["Ela é minha amiga",1]]);await p.locator("#tuMicA").click();await sleep(200);T("microphone off: the first part stays",(await field())==="Ela é minha amiga"&&!(await micOn()),await field());
await p.locator("#tuMicA").click();await p.waitForFunction(()=>window.__sr.on());await say([["e ela é brasileira",0]]);
T("microphone on again: the sentence goes on instead of being replaced",(await field())===WANT,await field());
// silence for a long time ends the listening by itself (5 s), with the text kept
await sleep(5600);T("after five seconds of silence the microphone goes off by itself, the text stays",!(await micOn())&&(await field())===WANT,await field());
// ---- repeating a sentence (shadowing): an unfinished sentence is waited for, a finished one is taken at once
const heard=()=>p.evaluate(()=>window.__heard);
const rep=async()=>{await p.evaluate(()=>{window.__heard=undefined;window.__TU_CORE.listen({code:"pt-BR",expect:"Ela é minha amiga e ela é brasileira.",quietMs:1400,finalMs:500,maxMs:12000}).then(r=>{window.__heard=r.text})});await p.waitForFunction(()=>window.__sr.on())};
await rep();await say([["Ela é minha amiga",1]]);await sleep(1500);T("repeating: half a sentence and a pause – still listening",(await heard())===undefined&&await p.evaluate(()=>window.__sr.on()));
await say([["Ela é minha amiga",1],["e ela é brasileira",1]]);await sleep(900);T("repeating: the full sentence is taken right away",(await heard())===WANT,String(await heard()));
// ---- at the start of a language: word cards first; whoever wants to say the sentence gets the field and the microphone
await p.evaluate(()=>{window.TUTOR._.P().hs=0});await p.evaluate(()=>{window.__TU_UI.runItems([{type:"translate",n:"Sie ist meine Freundin und sie ist Brasilianerin.",a:["Ela é minha amiga e ela é brasileira."],sk:"write",nojudge:true}],{title:"Üben",requeue:false,onDone:()=>{}})});
await p.waitForSelector("#tuOwn");T("start of a language: word cards, no field yet",await p.locator("#tuItem .tu-pool .tu-chip").count()>=8&&await p.locator("#tuIn").count()===0);
await p.locator("#tuOwn").click();await p.waitForSelector("#tuMicA");await p.locator("#tuMicA").click();await p.waitForFunction(()=>window.__sr.on());await say([["Ela é minha amiga",1]]);await sleep(2600);await say([["Ela é minha amiga",1],["e ela é brasileira",1]]);
T("«Selbst schreiben»: the sentence can be said into the field as before",(await field())===WANT&&await micOn(),await field());await p.locator("#tuCheck").click();await p.waitForSelector(".tu-fb");T("and it counts as right",await p.locator(".tu-fb.ok").count()===1);
console.log(`\n${pass} passed, ${fail} failed`);await b.close();process.exit(fail?1:0)})();

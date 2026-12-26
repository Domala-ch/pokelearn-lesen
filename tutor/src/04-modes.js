(function(){
"use strict";
if(window.TUTOR)return;
const C=window.__TU_CORE,D=window.__TU_DATA,U=window.__TU_UI;
const {TU,store,keep,P,t,tn,lbl,quo,natT,tgT,checkedEx,va,unitTitle,touchStreak,esc,pick,shuf,sleep,norm,words,align,faceLoad,faceState,getFace,say,sayLine,stopSay,setSub,warm,codeOf,listen,stopListen,micOK,hasKey,ask,whyFail,prepare,writePrompt,drillPrompt,fixEx,turnPrompt,feedbackPrompt,WLEN,skillAdd,afterLesson,setLevel,srsAdd,srsDue,errAdd,reward,$}=C;
const {LN,LEVELS,UNITS,GRAM}=D,{shell,bar,prog,go,h,body,wait,runItems,field,fieldWire,marked,fill,cap,IC}=U;
// the microphone button: it only looks switched on when every word is really being heard
const micState=(mb,st,on)=>x=>{mb.classList.toggle("on",x==="on");mb.classList.toggle("busy",x!=="on");if(st)st.textContent=x==="on"?(on||t("speakNow")):x==="load"?fill(t("hearLoad"),{n:HEAR.pct||0}):t("micWait")};
const lvI=()=>Math.max(0,LEVELS.indexOf(P().level));
const count=(title,right)=>`<div class="tu-count"><b>${esc(title)}</b><span>${right||""}</span></div>`;
const tl=()=>` lang="${P().to}"`;

/* ================= a lesson: listen → understand → words → grammar → practise → write → repeat aloud → speak ================= */
// everything Lena will say in a lesson is computed ahead, in the order it is needed (it starts while the learner is still on the overview)
// everything the tutor will say in the lesson is made ahead, in the order of the lesson (see lessonSay in 02-core.js)
const warmLesson=(L,step)=>{try{return C.warmLesson(L,P(),step?{step}:null)}catch(e){return 0}};
const errOf=x=>({better:x.type==="mc"||x.type==="gap"?x.q.replace(/_{3,}/,x.type==="mc"?x.opts[x.a]:x.a[0]):Array.isArray(x.a)?x.a[0]:x.a,why:x.why||""}),errKeep=x=>x.type!=="dict"&&!x.native&&!x.srs;
function lesson(L,resume){const p=P();stopSay();TU.screen="lesson";$("tuRoot").dataset.screen="lesson";TU.support=p.dial<=-2;
 const steps=["intro"];if(srsDue(p).length>=3)steps.push("warm");steps.push("listen","check","words","grammar","practice","write","shadow");if(hasKey()||C.scripted(L))steps.push("talk");steps.push("end");
 const LS=TU.les={L,steps,i:-1,first:0,n:0,by:{},w:{n:0,ok:0,own:0},errs:[],talk:null,write:null,shadow:null,sub:null};
 // after a break the lesson goes on where it stopped: the step, the answers so far, and how many tasks of the step were done
 const pos=resume&&p.next&&p.next.pos;if(pos&&Array.isArray(pos.steps)&&pos.i>0&&pos.i<pos.steps.length-1){Object.assign(LS,{steps:pos.steps,i:pos.i-1,first:pos.first||0,n:pos.n||0,by:pos.by||{},w:Object.assign({n:0,ok:0,own:0},pos.w),errs:pos.errs||[],talk:pos.talk||null,write:pos.write||null,shadow:pos.shadow===undefined?null:pos.shadow,sub:pos.sub||null,keepSub:true})}else if(p.next)delete p.next.pos;
 const savePos=()=>{if(TU.les!==LS||!p.next||p.next.les!==L)return;p.next.pos={steps:LS.steps,i:LS.i,first:LS.first,n:LS.n,by:LS.by,w:LS.w,errs:LS.errs,talk:LS.talk,write:LS.write,shadow:LS.shadow,sub:LS.sub};keep()};
 const run=(list,o)=>{const sub=LS.sub&&LS.sub.step===LS.i&&LS.sub.st?LS.sub:null;return runItems(list,Object.assign({},o,{skip:sub?sub.k:0,pre:sub?sub.st:null,onItem:(k,st)=>{LS.sub={step:LS.i,k,st:{first:st.first,by:st.by,w:st.w,errs:[...st.errs0,...st.wrong.filter(errKeep).map(errOf)]}};savePos()}}))};
 const on=name=>TU.les===LS&&LS.steps[LS.i]===name&&TU.screen==="lesson";
 const tally=st=>{LS.first+=st.first;LS.n+=st.n;for(const k in st.by){const b=LS.by[k]||(LS.by[k]=[0,0]);b[0]+=st.by[k][0];b[1]+=st.by[k][1]}if(st.w)for(const k in LS.w)LS.w[k]+=st.w[k]||0;LS.errs.push(...(st.errs0||[]),...st.wrong.filter(errKeep).map(errOf));LS.sub=null};
 const next=()=>{if(TU.les!==LS)return;stopSay();stopListen();LS.i++;if(LS.keepSub)LS.keepSub=false;else LS.sub=null;const s=LS.steps[LS.i];if(s!=="end")savePos();prog(LS.steps,LS.i);setSub("");bar(L.title||t("today"));
  warmLesson(L,s);                                    // what this step and the following ones need is made first
  const need=s==="practice"?"ex":s==="write"||s==="shadow"||s==="talk"?"rest":"";if(need&&L.open&&L.open[need])return hold(s,need);
  STEP[s]()};
 // rarely: the learner is faster than the lesson – the part is still being written or checked
 const hold=(s,need)=>{wait(t("prepPart"));C.complete(p,L,need).then(()=>{if(on(s)){faceState("idle");STEP[s]()}},e=>{if(!on(s))return;faceState("idle");
   h(`<div class="card tu-center"><p class="tu-warn">${esc(whyFail(e||{}))}</p><button class="btn primary" id="tuRetry">${esc(t("retry"))}</button></div>`);$("tuRetry").onclick=()=>hold(s,need)})};
 const STEP={
  intro(){h(`<div class="card tu-center"><p class="eyebrow">${esc(fill(t("lessonOf"),{a:Math.min(8,p.unit+1),b:8}))} · ${p.level}</p><h2 class="tu-h2">${esc(L.title||unitTitle(p,p.level,Math.min(7,p.unit)))}</h2><p class="tu-goal"><span>${esc(t("goal"))}</span> ${esc(L.goal)}</p><button class="btn primary" id="tuGo">${esc(t("go"))}</button></div>`);
   $("tuGo").onclick=next;say(t("goal")+" "+L.goal,p.from)},
  warm(){const all=p.srs,items=srsDue(p).slice(0,4).map(x=>{const ds=shuf(all.filter(y=>y!==x&&norm(y.t)!==norm(x.t))).slice(0,2).map(y=>y.t);return{type:"mc",head:fill(t("howSay"),{l:LN[p.from][p.to]}),q:x.n,native:true,opts:[x.t,...ds],a:0,sayT:x.t,sk:"vocab",srs:x}}).filter(x=>x.opts.length>=2);
   if(!items.length)return next();run(items,{title:t("stepWarm"),requeue:false,onDone:st=>{tally(st);next()}})},
  listen(){const lines=L.dialogue.lines,first=lines[0].who;let shown=false,tr=false,run=0;
   const paint=()=>{h(count(t("stepListen"))+`<p class="muted">${esc(L.dialogue.scene)}</p><p class="muted tu-s" id="tuLf"${shown?" hidden":""}>${esc(t("listenFirst"))}</p><div class="tu-dlg">${lines.map((x,i)=>`<button class="tu-ln${x.who===first?"":" r"}" data-i="${i}"><small>${esc(x.who)}</small><span${tl()} class="${shown?"":"tu-hid"}">${esc(x.t)}</span>${shown&&tr?`<em>${esc(x.n)}</em>`:""}</button>`).join("")}</div>
    <div class="row tu-wrap"><button class="btn" id="tuPl">${IC.play} ${esc(t(shown?"replay":"play"))}</button>${shown?`<button class="btn ghost" id="tuTr">${esc(t(tr?"hideTr":"showTr"))}</button>`:`<button class="btn ghost" id="tuSh">${esc(t("showText"))}</button>`}<button class="btn primary" id="tuGo">${esc(t("next"))}</button></div>`);
    $("tuPl").onclick=playAll;$("tuGo").onclick=next;const a=$("tuSh"),b=$("tuTr");if(a)a.onclick=()=>{shown=true;paint()};if(b)b.onclick=()=>{tr=!tr;paint()};
    body().querySelectorAll(".tu-ln").forEach(el=>el.onclick=()=>{run++;mark(+el.dataset.i);say(lines[+el.dataset.i].t,p.to,{sub:false}).then(()=>mark(-1))})};
   const mark=i=>body().querySelectorAll(".tu-ln").forEach((el,k)=>{el.classList.toggle("on",k===i);if(k===i)try{el.scrollIntoView({block:"nearest",behavior:"smooth"})}catch(e){}});
   const playAll=async()=>{const my=++run;warm(lines.slice(0,2).map(x=>x.t),p.to,2,true);for(let i=0;i<lines.length;i++){if(my!==run||!on("listen"))return;mark(i);const r=await say(lines[i].t,p.to,{sub:false,next:lines[i+1]&&lines[i+1].t});if(r==="stopped"||my!==run)return;await sleep(window.__TU_FAST?5:200)}if(on("listen"))mark(-1)};
   paint();warm(lines.slice(0,2).map(x=>x.t),p.to,2,true);sayLine("listen").then(r=>{if(r==="ok"&&on("listen"))playAll()})},
  check(){sayLine("check");run(L.check.slice(0,p.mins<=5?1:2).map(x=>Object.assign({},x,{native:true,sk:"listen"})),{title:t("stepCheck"),requeue:false,onDone:st=>{tally(st);next()}})},
  words(){h(count(t("stepWords"))+`<p class="muted tu-s">${esc(t("tapHear"))}</p><div class="tu-voc">${L.vocab.map((x,i)=>`<button class="tu-v" data-i="${i}"><b${tl()}>${esc(x.t)}</b><span>${esc(x.n)}</span>${x.ex?`<small${tl()}>${esc(x.ex)}</small>`:""}</button>`).join("")}</div><button class="btn primary" id="tuGo">${esc(t("next"))}</button>`);
   body().querySelectorAll(".tu-v").forEach(el=>el.onclick=()=>{const x=L.vocab[+el.dataset.i];say(x.t,p.to,{sub:false}).then(r=>{if(r==="ok"&&x.ex&&on("words"))say(x.ex,p.to,{sub:false})})});sayLine("words");
   $("tuGo").onclick=()=>{stopSay();const pool=shuf(L.vocab).slice(0,p.mins<=5?3:4),items=pool.map((x,i)=>{const others=shuf(L.vocab.filter(y=>y!==x));return i%2?{type:"mc",head:fill(t("howSay"),{l:LN[p.from][p.to]}),q:x.n,native:true,opts:[x.t,...others.slice(0,2).map(y=>y.t)],a:0,sayT:x.t,sk:"vocab"}:{type:"mc",head:t("meaning"),q:x.t,opts:[x.n,...others.slice(0,2).map(y=>y.n)],a:0,sayT:"",auto:x.t,sk:"vocab"}});
    run(items,{title:t("stepWords"),requeue:false,onDone:st=>{tally(st);next()}})}},
  grammar(){const g=L.grammar;h(count(t("stepGrammar"))+gramCard(g)+`<button class="btn primary" id="tuGo">${esc(t("next"))}</button>`);gramWire(g);$("tuGo").onclick=next;
   (async()=>{let r=await say((g.title?g.title+". ":"")+g.explain,p.from);for(const x of g.examples){if(r!=="ok"||!on("grammar"))return;r=await say(x.t,p.to,{tr:x.n})}})()},
  practice(){C.aheadLesson(p,L);sayLine("practice");run(L.exercises.map(x=>Object.assign({sk:x.type==="translate"?"write":"grammar"},x)),{title:t("stepPractice"),onDone:st=>{tally(st);next()}})},
  // writing: a sentence from hearing, then a small text of one's own. At the start of a language the sentence is short and
  // built from word cards, and the lesson's chunks lie ready as building blocks for the text (helpStage in 02-core.js)
  write(){const hs=C.helpStage(p),fits=max=>L.dialogue.lines.map(x=>x.t).filter(s=>{const n=words(s).length;return n>=3&&n<=max});let cand=hs===0?fits(5):[];if(!cand.length)cand=fits(lvI()<=0?7:11);
   const dict=shuf(cand).slice(0,p.mins<=10?1:2).map(s=>({type:"dict",t:s,sk:"write"}));
   const task=()=>{if(!on("write"))return;if(p.mins<=5||!L.write.task||!hasKey())return next();writeView({task:L.write.task,model:L.write.model,title:t("stepWrite"),skip:true,blocks:hs<=1?L.vocab.map(x=>x.t):null,open:hs===0,onDone:r=>{LS.write=r;next()}})};
   if(LS.sub&&LS.sub.step===LS.i&&LS.sub.dictDone)return task();
   if(dict.length)run(dict,{title:t("stepWrite"),requeue:false,onDone:st=>{tally(st);LS.sub={step:LS.i,dictDone:true};savePos();task()}});else task()},
  shadow(){const items=L.shadow.slice(0,p.mins<=5?2:3);let i=0,sum=0,tried=0;const fin=()=>{LS.shadow=tried?sum/tried:null;next()};
   const one=()=>{const x=items[i];if(!x)return fin();let tries=0,best=0,busy=false;
    h(count(t("stepShadow"),`${i+1} / ${items.length}`)+`<div class="card tu-q"><p class="eyebrow">${esc(t("shadowT"))}</p><p class="tu-qt tu-big" id="tuSh"${tl()}>${esc(x.t)}</p><p class="muted">${esc(x.n)}</p><p class="tu-s" id="tuSt">${esc(micOK()?t("tapMic"):t("noMic"))}</p><div class="tu-microw"><button class="btn ghost" id="tuRe">${IC.play}</button>${micOK()?`<button class="tu-mic" id="tuMic" aria-label="${esc(t("say"))}">${IC.mic}</button>`:""}<button class="btn" id="tuGo">${esc(t("next"))}</button></div></div>`);
    const st=$("tuSt"),mb=$("tuMic");$("tuRe").onclick=()=>{stopListen();say(x.t,p.to,{sub:false})};$("tuGo").onclick=()=>{if(tries){sum+=best;tried++}i++;one()};
    if(mb)mb.onclick=async()=>{if(busy)return stopListen();busy=true;
     const r=await listen({code:codeOf(p.to),expect:x.t,phrases:words(x.t),quietMs:1400,finalMs:500,maxMs:15000,onState:micState(mb,st),onText:s=>{st.textContent=s}});busy=false;if(!on("shadow")||!$("tuSh"))return;mb.classList.remove("on","busy");
     if(r.err==="denied"||r.err==="nomic"||r.err==="lang"){micFail(st,r);return}
     if(!r.text){st.textContent=t("tapMic");return}tries++;const A=align(x.t,r.text);best=Math.max(best,A.ratio);$("tuSh").innerHTML=marked(x.t,A.hit);
     const lvl=A.ratio>=.85?"goodPron":A.ratio>=.6?"okPron":"weakPron";st.textContent=`${lbl("heard")} ${quo(r.text)} – ${t(lvl)}`;const F=getFace();if(F)F.react(A.ratio>=.85?"praise":"nod");
     if(A.ratio>=.85||tries>=2)$("tuGo").classList.add("primary");if(A.ratio<.6&&tries<2)say(x.t,p.to,{sub:false})};
    say(x.t,p.to,{sub:false})};
   sayLine("shadow").then(()=>{if(on("shadow"))one()})},
  talk(){const rp=L.roleplay;sayLine("talk").then(()=>{if(!on("talk"))return;talk({mode:"role",scene:rp.scene,goals:rp.goals,phrases:rp.phrases,opener:rp.opener,openerN:rp.openerN,openerHint:rp.openerHint,turns:C.scripted(L)?rp.turns:null,max:p.mins<=5?3:[4,5,6,7][lvI()],onDone:r=>{LS.talk=r;next()}})})},
  end(){const acc=LS.n?LS.first/LS.n:1,lv0=p.level,u0=Math.min(7,p.unit);
   for(const k in LS.by)skillAdd(p,k,LS.by[k][0]/LS.by[k][1],LS.by[k][1]>=3?1:.6);
   if(LS.shadow!==null)skillAdd(p,"speak",LS.shadow);if(LS.talk)skillAdd(p,"speak",LS.talk.cope,1.3);
   errAdd(p,LS.errs.slice(0,4));
   srsAdd(p,L.vocab);const g=L.grammar;if(g.title){p.gr=p.gr.filter(x=>!(x.lv===lv0&&x.u===u0));p.gr.push({lv:lv0,u:u0,title:g.title,explain:g.explain,pattern:g.pattern,examples:g.examples,tip:g.tip,rule:GRAM[p.to][lv0][u0]});if(p.gr.length>40)p.gr.shift()}
   C.helpAfter(p,LS.w);                                // more or less help with writing sentences next time
   const res=afterLesson(p,acc);touchStreak(p);p.lessons++;p.next=null;const pts=reward(p,10+LS.first*2+(LS.talk?5:0)+(LS.write?5:0));TU.les=null;TU.support=false;keep();if(hasKey()||C.hasCourse(p))prepare(p).catch(()=>{});
   const msg=res.levelUp?fill(t("levelUp"),{lv:res.levelUp}):res.repeat?t("repeat"):res.move==="harder"?t("harder"):res.move==="easier"?t("easier"):"";
   const to=res.offer==="up"?LEVELS[LEVELS.indexOf(p.level)+1]:res.offer==="down"?LEVELS[LEVELS.indexOf(p.level)-1]:"";
   h(`<div class="card tu-center"><div class="tu-done">✓</div><h2 class="tu-h2">${esc(t("done"))}</h2><p class="tu-score"><b>${LS.first} / ${LS.n}</b> ${esc(t("score"))}</p>${pts?`<p class="tu-pts">${esc((typeof gainTxt==="function"?gainTxt(pts):"+"+pts)+" "+t("earned"))}</p>`:""}${msg?`<p class="tu-adapt">${esc(msg)}</p>`:""}
    ${to?`<div class="tu-offer"><p>${esc(fill(t(res.offer==="up"?"jumpQ":"downQ"),{lv:to}))}</p><div class="row"><button class="btn primary" id="tuOy">${esc(t(res.offer==="up"?"jumpYes":"downYes"))}</button><button class="btn ghost" id="tuOn">${esc(t("jumpNo"))}</button></div></div>`:""}
    <p class="muted tu-s">${esc(t("nextReady"))}</p><button class="btn primary" id="tuGo">${esc(t("home"))}</button></div>`);
   const F=getFace();if(F)F.react("praise");sayLine("bye");$("tuGo").onclick=()=>go("home");
   if(to){$("tuOn").onclick=()=>body().querySelector(".tu-offer").remove();$("tuOy").onclick=()=>{setLevel(p,to);keep();prepare(p).catch(()=>{});body().querySelector(".tu-offer").innerHTML=`<p><b>${esc(cap(LN[p.from][p.to]))} ${to}</b></p>`}}
   if(res.levelUp){try{celebrate(`${cap(LN[p.from][p.to])} ${res.levelUp}`,fill(t("levelUp"),{lv:res.levelUp}))}catch(e){}}}};
 if(LS.i>=0){bar(L.title||t("today"));prog(LS.steps,LS.i+1);h(`<div class="card tu-center"><p>${esc(C.line("back").text)}</p></div>`);sayLine("back").then(()=>{if(TU.les===LS)next()})}else next()}
// a break: Lena stops talking and listening; the learner goes on or leaves – the place is kept either way
function pause(){if(!TU.les||TU.screen!=="lesson"||$("tuPauseBox"))return;stopSay();stopListen();const LS=TU.les,el=document.createElement("div");el.className="tu-pause";el.id="tuPauseBox";
 el.innerHTML=`<div class="card tu-center"><h2 class="tu-h2">${esc(t("paused"))}</h2><p class="muted">${esc(fill(t("stepOf"),{a:LS.i+1,b:LS.steps.length}))}</p><p class="muted tu-s">${esc(t("stopNote"))}</p><button class="btn primary" id="tuGoOn">${esc(t("goOn"))}</button><button class="btn ghost" id="tuStop">${esc(t("stopSave"))}</button></div>`;
 $("tuRoot").appendChild(el);$("tuGoOn").onclick=()=>el.remove();$("tuStop").onclick=stopLesson}
function stopLesson(){const b=$("tuPauseBox");if(b)b.remove();stopSay();stopListen();TU.les=null;TU.talk=null;TU.support=false;keep();go("home")}

/* ================= grammar card (lesson and notebook) ================= */
function gramCard(g,plain){return `<div class="card tu-gr">${plain?"":`<h2 class="tu-h2">${esc(g.title)}</h2>`}<p>${esc(g.explain)}</p>${g.pattern&&g.pattern.length?`<table class="tu-tab"${tl()}>${g.pattern.map(r=>`<tr>${r.map((c,i)=>i?`<td>${esc(c)}</td>`:`<th>${esc(c)}</th>`).join("")}</tr>`).join("")}</table>`:""}
 ${g.examples&&g.examples.length?`<p class="eyebrow">${esc(t("examples"))}</p>${g.examples.map((x,i)=>`<button class="tu-ex" data-i="${i}">${IC.play}<span><b${tl()}>${esc(x.t)}</b><small>${esc(x.n)}</small></span></button>`).join("")}`:""}${g.tip?`<p class="tu-tip">${esc(g.tip)}</p>`:""}</div>`}
function gramWire(g,root){(root||body()).querySelectorAll(".tu-ex").forEach(el=>el.onclick=()=>say(g.examples[+el.dataset.i].t,P().to,{sub:false}))}

/* ================= writing: a short text that Lena corrects and explains ================= */
// o.blocks: chunks of the lesson that can be tapped into the text (shown at once with o.open, otherwise on request)
function writeView(o){const p=P(),bl=[...new Set((o.blocks||[]).map(b=>String(b||"").trim()).filter(Boolean))].slice(0,10),need=Math.max(3,Math.round(WLEN[p.level][0]*.6));if(!TU.les)bar(t("mWrite"));
 h((TU.les?count(o.title||t("mWrite")):"")+`<div class="card tu-q" id="tuItem"><p class="tu-qt">${esc(o.task)}</p><p class="eyebrow">${esc(t("wlen")[lvI()])}</p>${o.err?`<p class="tu-warn">${esc(o.err)}</p>`:""}${field({area:true,rows:5,ph:t("writePh"),value:o.value||""})}${bl.length?`<div id="tuBl"${o.open?"":" hidden"}><p class="muted tu-s">${esc(t("blocksT"))}</p><div class="tu-pool" lang="${p.to}">${bl.map(b=>`<button class="tu-chip">${esc(b)}</button>`).join("")}</div></div>`:""}<div class="row tu-wrap"><small class="muted" id="tuWc"></small><button class="btn primary" id="tuCheck">${esc(t("check"))}</button>${bl.length&&!o.open?`<button class="btn small ghost" id="tuBb">${esc(t("blocksShow"))}</button>`:""}${o.skip?`<button class="btn ghost" id="tuSk">${esc(t("skip"))}</button>`:""}</div></div>`);
 let warned=false;const el=fieldWire(),cnt=()=>{const n=words(el.value).length,short=n<need;$("tuWc").textContent=tn("nWords",n)+(short?" · "+fill(t("writeMin"),{n:need}):"");$("tuWc").classList.toggle("tu-warnc",warned&&short);return n};el.oninput=cnt;cnt();
 const sk=$("tuSk");if(sk)sk.onclick=()=>o.onDone(null);
 // a building block is added to the text; one that ends in «…» waits for the learner to finish it
 const bb=$("tuBb");if(bb)bb.onclick=()=>{o.open=true;$("tuBl").hidden=false;bb.remove()};
 if(bl.length)$("tuBl").querySelectorAll(".tu-chip").forEach(b=>b.onclick=()=>{const raw=b.textContent,open=/(…|\.\.\.)\s*$/.test(raw),w=raw.replace(/\s*(…|\.\.\.)\s*$/,""),v=el.value.replace(/\s+$/,"");el.value=(v?v+" ":"")+w+" ";cnt();if(open){el.focus();try{el.setSelectionRange(el.value.length,el.value.length)}catch(e){}}});
 $("tuCheck").onclick=async()=>{const text=el.value.trim();if(cnt()<need){warned=true;cnt();return el.focus()}
  const scr=TU.screen;wait(t("writeCheck"));let j=null;try{j=await ask(writePrompt(p,o.task+" ("+WLEN[p.level][1]+")",text),{maxTokens:1800,effort:"medium"})}catch(e){}
  if(TU.screen!==scr||!body().querySelector(".tu-wait"))return;faceState("idle");
  if(!j||typeof j.corrected!=="string")return writeView(Object.assign({},o,{value:text,err:whyFail()}));
  j.corrected=tgT(p,j.corrected);j.tip=natT(p,j.tip);j.strong=natT(p,j.strong);
  if(j.ontask===false)return writeView(Object.assign({},o,{value:text,err:j.tip||t("errLoad")}));
  // a correction is only shown if the marked words really stand in the learner's text and the better form is different
  const fixes=(Array.isArray(j.fixes)?j.fixes:[]).filter(f=>f&&typeof f.orig==="string"&&typeof f.better==="string").map(f=>({orig:f.orig,better:tgT(p,f.better),type:f.type,why:natT(p,f.why)})).filter(f=>f.orig.trim()&&f.better&&f.orig.trim()!==f.better&&text.includes(f.orig)).slice(0,8),sc=j.score||{},val=["content","grammar","vocab","spelling"].reduce((a,k)=>a+Math.max(0,Math.min(3,+sc[k]||0)),0)/12;
  skillAdd(p,"write",val,1.4);errAdd(p,fixes.filter(f=>f.type!=="sp").slice(0,3));if(LEVELS.includes(j.cefr)){p.est.push(j.cefr);if(p.est.length>6)p.est.shift()}keep();
  // mark the mistakes in the learner's own text
  const spans=[];for(const [i,f] of fixes.entries()){let k=-1,from=0;while((k=text.indexOf(f.orig,from))>=0){if(!spans.some(s=>k<s.b&&k+f.orig.length>s.a))break;from=k+1}if(k>=0)spans.push({a:k,b:k+f.orig.length,i})}
  spans.sort((x,y)=>x.a-y.a);let mine="",at=0;for(const s of spans){mine+=esc(text.slice(at,s.a))+`<mark>${esc(text.slice(s.a,s.b))}</mark>`;at=s.b}mine+=esc(text.slice(at));
  h((TU.les?count(o.title||t("mWrite")):"")+`<div class="card tu-corr">${j.strong?`<p class="tu-strong">${esc(j.strong)}</p>`:""}<p class="eyebrow">${esc(t("yourText"))}</p><p class="tu-mine"${tl()}>${mine}</p>
   <p class="eyebrow">${esc(t("corrected"))}</p><button class="tu-ex" id="tuRd">${IC.play}<span><b${tl()}>${esc(j.corrected)}</b></span></button>
   ${fixes.length?`<ul class="tu-fixes">${fixes.map(f=>`<li><span${tl()}><s>${esc(f.orig)}</s> → <b>${esc(f.better)}</b></span><i class="tu-tag">${esc(t("et")[f.type]||t("et").gr)}</i>${f.why?`<small>${esc(f.why)}</small>`:""}</li>`).join("")}</ul>`:`<p class="tu-strong">${esc(t("noErr"))}</p>`}
   ${j.tip?`<p class="tu-tip"><b>${esc(lbl("nextTip"))}</b> ${esc(j.tip)}</p>`:""}${o.model?`<details class="tu-model"><summary>${esc(t("modelAns"))}</summary><p${tl()}>${esc(o.model)}</p></details>`:""}</div><button class="btn primary" id="tuGo">${esc(t("next"))}</button>`);
  $("tuRd").onclick=()=>say(j.corrected,p.to,{sub:false});$("tuGo").onclick=()=>{stopSay();o.onDone({val,n:fixes.length})};const F=getFace();if(F)F.react(fixes.length<=1?"praise":"nod");if(j.strong&&!C.recComing())say(j.strong,p.from)}}
function freeWrite(){const p=P();TU.screen="write";$("tuRoot").dataset.screen="write";bar(t("mWrite"));
 h(`<div class="card tu-form"><p>${esc(t("writeSub"))}</p><p class="eyebrow">${esc(t("chooseTopic"))}</p><div class="tu-chips">${t("topics").slice(0,6).map((x,i)=>`<button class="tu-chip" data-i="${i}"${hasKey()?"":" disabled"}>${esc(x)}</button>`).join("")}</div>${hasKey()?"":`<p class="tu-warn">${esc(t("needKey"))}</p>`}</div>`);
 body().querySelectorAll(".tu-chip").forEach(b=>b.onclick=()=>{if(!hasKey())return;writeView({task:fill(t("writeTask"),{x:t("topics")[+b.dataset.i]}),onDone:r=>{if(r){touchStreak(p);reward(p,8);keep()}go("home")}})})}

/* ================= speaking with Lena ================= */
const tidySaid=x=>typeof x==="string"?x.trim():"";
// one failure is no reason to take the microphone away: it can be tapped again. The short word in brackets says what the device reported.
const micFail=(st,r)=>{st.textContent=t(r.err==="denied"?"micDenied":"micAgain")+(r.err!=="denied"&&TU.micErr?" ("+TU.micErr+")":"")};
function talk(o){const p=P(),k=TU.talk={mode:o.mode,scene:o.scene||"",goals:o.goals||[],phrases:o.phrases||[],topic:o.topic||"",max:o.max,hist:[],cope:[],turns:0,hint:"",busy:true,voice:false,fixes:[],done:false};let hearing=false;
 if(!TU.les)bar(t("freeTalk"));
 h((TU.les?count(t("roleT")):o.topicN?count(o.topicN):"")+`${o.mode==="role"?`<details class="card tu-scene"><summary><b>${esc(t("yourGoals"))}</b> <span>${esc(k.goals.join(" · "))}</span></summary><p>${esc(k.scene)}</p>${k.phrases.length?`<p class="eyebrow">${esc(t("useful"))}</p><div class="tu-phr">${k.phrases.map((x,i)=>`<button class="tu-chip" data-i="${i}" title="${esc(x.n)}"${tl()}>${esc(x.t)}</button>`).join("")}</div>`:""}</details>`:""}
  <div class="tu-msgs" id="tuMsgs"></div>
  <div class="tu-dock"><div class="tu-hintbox" id="tuHint" hidden></div><p class="muted tu-s" id="tuSt">${esc(micOK()?"":t("noMic"))}</p>
   <div class="tu-say">${micOK()?`<button class="tu-mic" id="tuMic" aria-label="${esc(t("say"))}">${IC.mic}</button>`:""}<div class="tu-type">${field({ph:t("writeMsg")})}<button class="tu-send" id="tuSend" aria-label="${esc(t("send"))}" title="${esc(t("send"))}">${IC.send}</button></div></div>
   <div class="row tu-wrap"><button class="btn small ghost" id="tuHelp">${esc(t("helpMe"))}</button><button class="btn small ghost" id="tuEnd">${esc(t("finish"))}</button></div></div>`);
 const msgs=$("tuMsgs"),st=$("tuSt"),inp=fieldWire(()=>send()),mb=$("tuMic"),mine=()=>TU.talk===k;
 const down=()=>{try{const m=document.querySelector("main");if(m)m.scrollTo({top:m.scrollHeight,behavior:"smooth"})}catch(e){}};
 const add=(who,text,tr)=>{const el=document.createElement("div");el.className="tu-b "+who;el.innerHTML=`<span${tl()}>${esc(text)}</span>${tr?`<em${lvI()<=1?"":" hidden"}>${esc(tr)}</em>`:""}`;if(who==="t")el.onclick=()=>{const e=el.querySelector("em");if(e)e.hidden=false;if(!k.busy&&!hearing)say(text,p.to,{sub:false})};msgs.appendChild(el);down();return el};
 const lena=async(text,tr)=>{k.hist.push({who:"t",text});add("t",text,tr);await say(text,p.to,{tr:lvI()<=1?tr:""})};
 body().querySelectorAll(".tu-phr .tu-chip").forEach(b=>b.onclick=()=>{if(!k.busy&&!hearing)say(k.phrases[+b.dataset.i].t,p.to,{tr:k.phrases[+b.dataset.i].n})});
 let why=null;
 async function reply(){let j=null;why=null;const dots=setTimeout(()=>{if(mine()&&k.busy){faceState("thinking");st.textContent=t("thinking")}},600);
  for(let a=0;a<2&&!j;a++){try{let early=false;
    const r=await sample(turnPrompt(p,k),{modelTier:"quick",maxTokens:1000,onText:({text})=>{if(early)return;const m=/"reply"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(text||"");if(!m)return;early=true;try{warm([JSON.parse('"'+m[1]+'"')],p.to,2,true)}catch(e){}}});
    const tx=String(r&&r.text||""),x=tx.indexOf("{"),y=tx.lastIndexOf("}");j=x>=0&&y>x?JSON.parse(tx.slice(x,y+1)):null;if(!j||!j.reply)j=null}catch(e){why=e;if(e&&e.code&&e.code!=="invalid_json")break}}
  clearTimeout(dots);if(mine()){st.textContent="";if(!j)faceState("idle")}return j}
 async function turn(text,spoken){if(S_)return step(text,spoken);text=String(text||"").trim();if(k.busy||k.done||!text)return;k.busy=true;{const b=$("tuRe");if(b)b.remove()}k.voice=!!spoken;k.turns++;k.hist.push({who:"u",text});const mineEl=add("u",text);$("tuHint").hidden=true;inp.value="";{const F=getFace();if(F)F.react("nod")}
  const j=await reply();if(!mine())return;
  if(!j){k.hist.pop();k.turns--;mineEl.remove();inp.value=text;st.textContent=whyFail(why||{});k.busy=false;return}
  j.reply=tgT(p,j.reply);j.tr=natT(p,j.tr);j.hint=tgT(p,j.hint);if(j.fix&&j.fix.better)j.fix={better:tgT(p,j.fix.better),why:natT(p,j.fix.why)};
  if(j.fix&&j.fix.better&&norm(j.fix.better)!==norm(text)){k.fixes.push({said:text,better:j.fix.better,why:j.fix.why||""});const f=document.createElement("div");f.className="tu-fix";f.innerHTML=`<b>${esc(lbl("better"))}</b> <span${tl()}>${esc(j.fix.better)}</span>${j.fix.why?`<small>${esc(j.fix.why)}</small>`:""}`;mineEl.appendChild(f);down()}
  if(["hard","ok","easy"].includes(j.cope))k.cope.push(j.cope);k.hint=String(j.hint||"");if(k.hint)warm([k.hint],p.to,.5);
  const over=!!j.done||k.turns>k.max;await lena(String(j.reply),String(j.tr||""));if(!mine())return;k.busy=false;if(over)return finish();if(k.voice&&micOK())hear()}
 // A role-play with lines written ahead: the tutor answers without a pause and with the recorded voice. What the learner said is looked at
 // by Claude at the same time; a correction appears under the learner's own words when it is there, it never holds up the conversation.
 const S_=o.turns&&o.turns.length?o.turns:null;if(S_)k.max=S_.length;
 async function look(text,q,el){if(!hasKey())return;let j=null;try{j=await ask(C.fixPrompt(p,k,q,text),{modelTier:"quick",maxTokens:500})}catch(e){}if(!j||!mine())return;if(["hard","ok","easy"].includes(j.cope))k.cope.push(j.cope);
  const x=j.fix;if(x&&typeof x.better==="string"&&norm(x.better)!==norm(text)){const b=tgT(p,x.better),w=natT(p,x.why||"");k.fixes.push({said:text,better:b,why:w});const f=document.createElement("div");f.className="tu-fix";f.innerHTML=`<b>${esc(lbl("better"))}</b> <span${tl()}>${esc(b)}</span>${w?`<small>${esc(w)}</small>`:""}`;if(el.isConnected)el.appendChild(f)}}
 async function step(text,spoken){text=String(text||"").trim();if(k.busy||k.done||!text)return;k.busy=true;k.voice=!!spoken;const q=k.hist.length?k.hist[k.hist.length-1].text:"",x=S_[k.turns];k.turns++;k.hist.push({who:"u",text});const el=add("u",text);$("tuHint").hidden=true;inp.value="";st.textContent="";{const F=getFace();if(F)F.react("nod")}
  k.looks=(k.looks||[]);k.looks.push(look(text,q,el));if(!x)return finish();k.hint=x.hint;await sleep(window.__TU_FAST?5:120);if(!mine())return;await lena(x.t,x.n);if(!mine())return;k.busy=false;if(k.turns>=S_.length)return finish();if(k.voice&&micOK())hear()}
 async function hear(){if(k.busy||k.done||!mb)return;if(hearing)return stopListen();hearing=true;
  const r=await listen({code:codeOf(p.to),phrases:[...k.phrases.flatMap(x=>words(x.t)),...words(k.hint),...(TU.les&&TU.les.L?TU.les.L.vocab.flatMap(x=>words(x.t)):[])],onState:micState(mb,st),onText:s=>{st.textContent=s},likely:[k.hint].filter(Boolean),quietMs:p.kid||lvI()<=1?2000:1700,finalMs:p.kid||lvI()<=1?2000:1400,maxMs:45000});hearing=false;if(!mine()||!$("tuMsgs"))return;mb.classList.remove("on","busy");
  if(r.err==="denied"||r.err==="nomic"||r.err==="lang"){micFail(st,r);return}st.textContent="";if(r.text)turn(r.text,true);else st.textContent=t("tapMic")}
 const send=()=>{stopListen();turn(inp.value,false)};$("tuSend").onclick=send;if(mb)mb.onclick=hear;
 $("tuHelp").onclick=()=>{if(k.busy)return;if(!k.hint){st.textContent=t("noHint");return}const el=$("tuHint");el.hidden=false;el.innerHTML=`${esc(lbl("hintIs"))} <b${tl()}>${esc(k.hint)}</b>`;k.cope.push("hard");stopListen();say(k.hint,p.to,{sub:false})};
 $("tuEnd").onclick=()=>finish();
 async function finish(){if(k.done)return;k.done=true;stopListen();stopSay();if(k.looks)await Promise.race([Promise.all(k.looks),sleep(4000)]);const mineN=k.hist.filter(x=>x.who==="u").length;if(!mineN){TU.talk=null;return o.onDone(null)}
  wait(t("feedbackWait"));let f=null,noF="";try{f=await ask(feedbackPrompt(p,k),{maxTokens:900,effort:"low"})}catch(e){noF=whyFail(e)}if(!mine())return;TU.talk=null;faceState("idle");f=f&&typeof f==="object"?f:{};
  f.msg=natT(p,f.msg);const N=x=>typeof x==="string"?natT(p,x):"",G=x=>typeof x==="string"?tgT(p,x):"";if(Array.isArray(f.strong))f.strong=f.strong.map(N).filter(Boolean);if(Array.isArray(f.focus))f.focus=f.focus.filter(x=>x&&x.better).map(x=>({said:tidySaid(x.said),better:G(x.better),why:N(x.why)}));if(Array.isArray(f.phrases))f.phrases=f.phrases.filter(x=>x&&x.t&&x.n).map(x=>({t:G(x.t),n:N(x.n)}));
  const cv={hard:.4,ok:.75,easy:1},cope=k.cope.length?k.cope.reduce((a,c)=>a+cv[c],0)/k.cope.length:.7;if(LEVELS.includes(f.cefr)){p.est.push(f.cefr);if(p.est.length>6)p.est.shift()}
  const focus=(Array.isArray(f.focus)&&f.focus.length?f.focus:k.fixes).filter(x=>x&&x.better).slice(0,3),strong=(Array.isArray(f.strong)?f.strong:[]).filter(x=>typeof x==="string").slice(0,3),phr=(Array.isArray(f.phrases)?f.phrases:[]).filter(x=>x&&x.t&&x.n).slice(0,3);
  errAdd(p,focus);srsAdd(p,phr);keep();
  h(count(t("feedback"))+`<div class="card tu-corr">${f.msg?`<p class="tu-strong">${esc(f.msg)}</p>`:""}${noF?`<p class="tu-warn">${esc(noF)}</p>`:""}${strong.length?`<p class="eyebrow">${esc(t("strong"))}</p><ul class="tu-list">${strong.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
   ${focus.length?`<p class="eyebrow">${esc(t("focus"))}</p><ul class="tu-fixes">${focus.map(x=>`<li><span${tl()}>${x.said?`<s>${esc(x.said)}</s> → `:""}<b>${esc(x.better)}</b></span>${x.why?`<small>${esc(x.why)}</small>`:""}</li>`).join("")}</ul>`:""}
   ${phr.length?`<p class="eyebrow">${esc(t("newWords"))}</p><ul class="tu-list">${phr.map(x=>`<li><b${tl()}>${esc(x.t)}</b> – ${esc(x.n)}</li>`).join("")}</ul>`:""}</div><button class="btn primary" id="tuGo">${esc(t("next"))}</button>`);
  const F=getFace();if(F)F.react("praise");if(f.msg&&!C.recComing())say(f.msg,p.from);$("tuGo").onclick=()=>{stopSay();o.onDone({cope,turns:mineN})}}
 // Lena opens: with the lesson's first line, or with her own in a free conversation
 (async()=>{if(o.opener){k.hint=o.openerHint||"";await lena(o.opener,o.openerN||"");if(mine())k.busy=false;return}start()})();
 // it did not start: say why, offer to try again – and the learner may just as well begin the conversation
 async function start(){k.busy=true;const old=$("tuRe");if(old)old.remove();st.textContent=t("thinking");faceState("thinking");const j=await reply();if(!mine())return;
  if(!j){k.busy=false;st.textContent=whyFail(why||{});const b=document.createElement("button");b.className="btn small";b.id="tuRe";b.textContent=t("retry");b.onclick=()=>{if(!k.busy&&!hearing)start()};$("tuHelp").before(b);return}
  k.hint=tgT(p,j.hint||"");await lena(tgT(p,j.reply),natT(p,j.tr||""));if(mine())k.busy=false}}
function freeTalk(){const p=P();TU.screen="talk";$("tuRoot").dataset.screen="talk";bar(t("freeTalk"));
 h(`<div class="card tu-form"><p>${esc(t("freeSub"))}</p><p class="eyebrow">${esc(t("chooseTopic"))}</p><div class="tu-chips">${t("topics").map((x,i)=>`<button class="tu-chip" data-i="${i}"${hasKey()?"":" disabled"}>${esc(x)}</button>`).join("")}</div>${hasKey()?"":`<p class="tu-warn">${esc(t("needKey"))}</p>`}</div>`);
 body().querySelectorAll(".tu-chip").forEach(b=>b.onclick=()=>{if(!hasKey())return;const i=+b.dataset.i,last=i===t("topics").length-1;TU.support=false;
  talk({mode:"free",topicN:t("topics")[i],topic:last?"a topic you choose that fits the learner's interests and age":t("topics")[i],max:[5,6,8,10][lvI()],onDone:r=>{if(r){skillAdd(p,"speak",r.cope,1.3);touchStreak(p);reward(p,8);keep()}go("home")}})})}

/* ================= grammar notebook and targeted practice ================= */
function grammar(){const p=P();TU.screen="gram";$("tuRoot").dataset.screen="gram";bar(t("gramBook"));const u=Math.min(7,p.unit),now={title:unitTitle(p,p.level,u),explain:GRAM[p.to][p.level][u],rule:"",_now:true},list=p.gr.slice().reverse();
 h(`<p class="muted">${esc(list.length?t("gramSub"):t("gramEmpty"))}</p>
  ${list.map((g,i)=>`<details class="tu-gd"><summary><span><b>${esc(g.title)}</b><small>${g.lv} · ${esc(fill(t("lessonOf"),{a:g.u+1,b:8}))}</small></span></summary>${gramCard(g,true)}<button class="btn primary" data-d="${i}">${esc(t("drill"))}</button></details>`).join("")}
  ${hasKey()?`<button class="btn${list.length?"":" primary"}" id="tuNow">${esc(lbl("drill"))} ${esc(now.title)}</button>`:`<p class="tu-warn">${esc(t("needKey"))}</p>`}`);
 body().querySelectorAll(".tu-gd").forEach((d,i)=>gramWire(list[i],d));
 const drill=async g=>{if(!hasKey())return;wait(t("drillPrep"));let ex=[],er=null;try{const j=await ask(drillPrompt(p,g),{maxTokens:3000,effort:"low"});ex=await checkedEx(p,j&&j.exercises,"exercises")}catch(e){er=e}if(TU.screen!=="gram"||!body().querySelector(".tu-wait"))return;faceState("idle");
  if(ex.length<3){h(`<div class="card tu-center"><p class="tu-warn">${esc(whyFail(er||{}))}</p><div class="row"><button class="btn primary" id="tuAg">${esc(t("retry"))}</button><button class="btn" id="tuGo">${esc(t("back"))}</button></div></div>`);$("tuGo").onclick=grammar;$("tuAg").onclick=()=>drill(g);return}
  TU.support=p.dial<=-2;runItems(ex.map(x=>Object.assign({sk:"grammar"},x)),{title:g.title,onDone:st=>{skillAdd(p,"grammar",st.n?st.first/st.n:1);errAdd(p,st.wrong.slice(0,3).map(errOf));touchStreak(p);const pts=reward(p,4+st.first);keep();result(st,pts,grammar)}})};
 body().querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>drill(list[+b.dataset.d]));const n=$("tuNow");if(n)n.onclick=()=>drill(now)}
function result(st,pts,again){h(`<div class="card tu-center"><div class="tu-done">✓</div><p class="tu-score"><b>${st.first} / ${st.n}</b> ${esc(t("score"))}</p>${pts?`<p class="tu-pts">${esc((typeof gainTxt==="function"?gainTxt(pts):"+"+pts)+" "+t("earned"))}</p>`:""}<div class="row"><button class="btn primary" id="tuGo">${esc(t("home"))}</button>${again?`<button class="btn ghost" id="tuAg">${esc(t("again"))}</button>`:""}</div></div>`);
 const F=getFace();if(F)F.react("praise");sayLine("good");$("tuGo").onclick=()=>go("home");const a=$("tuAg");if(a)a.onclick=again}

/* ================= words: spaced repetition ================= */
// a word is also accepted without its article – the full form is then shown again
const ART={de:/^(der|die|das|ein|eine)\s+/i,fr:/^(le|la|les|un|une|des)\s+|^l['’]/i,pt:/^(o|a|os|as|um|uma)\s+/i,en:/^(the|a|an|to)\s+/i};
function review(){const p=P();TU.screen="words";$("tuRoot").dataset.screen="words";bar(t("review"));const due=srsDue(p).slice(0,12);
 if(due.length<1){h(`<div class="card tu-center"><h2 class="tu-h2">${esc(t("review"))}</h2><p>${esc(p.srs.length?t("noDue"):t("wordsEmpty"))}</p><button class="btn primary" id="tuGo">${esc(t("home"))}</button></div>`);$("tuGo").onclick=()=>go("home");return}
 // young words are recognised, older ones are written from memory
 const items=due.map(x=>{const ds=shuf(p.srs.filter(y=>y!==x&&norm(y.t)!==norm(x.t))).slice(0,2).map(y=>y.t);return (x.box||1)<=2&&ds.length>=2?{type:"mc",head:fill(t("howSay"),{l:LN[p.from][p.to]}),q:x.n,native:true,opts:[x.t,...ds],a:0,sayT:x.t,sk:"vocab",srs:x}:{type:"translate",head:fill(t("howSay"),{l:LN[p.from][p.to]}),n:x.n,a:[...new Set([x.t,x.t.replace(ART[p.to],"")])].filter(Boolean),full:x.t,nojudge:true,sk:"vocab",srs:x}});
 TU.support=false;runItems(items,{title:t("review"),requeue:false,onDone:st=>{skillAdd(p,"vocab",st.n?st.first/st.n:1);touchStreak(p);const pts=reward(p,Math.min(10,st.first));keep();result(st,pts)}})}

window.__TU_MODES={micState,lesson,freeTalk,freeWrite,grammar,review,pause,stopLesson,warmLesson};
window.TUTOR={open(){shell();const F=getFace();if(F){F.pause(false);F.resize()}if(!TU.started){TU.started=1;const st=store();TU.P=null;go("who")}},
 leave(){stopSay();stopListen();const F=getFace();if(F)F.pause(true)},_:C};
})();

(function(){
"use strict";
if(window.TUTOR)return;
const C=window.__TU_CORE,D=window.__TU_DATA;
const {appL,TUTORS,tutor,tutorId,setTutor,tx,lessonFits,TU,store,keep,P,t,tn,tnL,lbl,va,unitTitle,mk,esc,pick,shuf,sleep,BASE,norm,words,same,matchAny,align,fold,faceLoad,getFace,say,sayLine,stopSay,setSub,warm,codeOf,listen,stopListen,micOK,micDenied,hasKey,ask,prepare,placePrompt,placeItems,placeBy,checkedEx,judgePrompt,judgeExPrompt,natT,tgT,SK,skillV,setLevel,srsDue,srsMark,$}=C;
const {LANGS,LN,VARIANTS,LEVELS,UI,UNITS,KEYS,SAY}=D;
const body=()=>$("tuBody");
const h=html=>{const b=body();b.innerHTML=html;try{const m=document.querySelector("main");if(m)m.scrollTop=0;window.scrollTo(0,0);b.scrollTop=0;side();fit()}catch(e){}};
/* ---- one screen ----
   On a phone every exercise fills the whole screen (class «one»): a small portrait on top, next to it the name of the step and what the tutor
   says, below it the task, and the button that is needed always in view – also above the keyboard. If something does not fit, the spacing and
   the portrait shrink step by step (d1–d3) before anything has to be scrolled; where there is plenty of room and it is about speaking or
   listening, the picture is large («big»). Tablets, computers and phones held sideways keep the tutor beside the work. */
const LISTS=["who","setup","home"],narrow=matchMedia("(max-width:699px) and (orientation:portrait),(max-width:559px)");
const isOne=()=>{const r=$("tuRoot");return !!r&&r.classList.contains("one")};
// the name of the step stands next to the portrait
function side(){const s=$("tuSide");if(!s)return;const c=body().querySelector(".tu-count");s.innerHTML=c?c.innerHTML:`<b>${esc(tutor().name)}</b>`}
let fitting=false;const IOS=/iP(hone|od|ad)/.test(navigator.userAgent);
function fit(){const r=$("tuRoot"),b=body();if(!r||!b||fitting)return;fitting=true;try{
  const c=r.classList,scr=r.dataset.screen,vv=window.visualViewport,one=narrow.matches&&!!scr&&!LISTS.includes(scr);
  c.toggle("one",one);c.remove("d1","d2","d3","roomy");b.style.paddingBottom="";if(!one){c.remove("kb","chat","told");r.style.removeProperty("--vt");r.style.removeProperty("--vh");return}
  const ht=vv?vv.height:innerHeight,kb=c.contains("typing")&&ht<(document.documentElement.clientHeight||innerHeight)*.8,talk=!!b.querySelector(".tu-dock");
  r.style.setProperty("--vt",(vv?vv.offsetTop:0)+"px");r.style.setProperty("--vh",ht+"px");c.toggle("kb",kb);c.toggle("chat",talk);c.toggle("told",!!$("tuNext"));
  // the row with the button that leads on stays at the lower edge
  b.querySelectorAll(".tu-act").forEach(e=>e.classList.remove("tu-act"));const go=$("tuNext")?null:[...b.querySelectorAll("#tuCheck,#tuGo,#tuGo2")].pop();if(go)(go.closest(".row,.tu-microw")||go).classList.add("tu-act");
  const over=()=>b.scrollHeight-b.clientHeight>1;
  if(talk){if(!kb&&ht>=700)c.add("roomy");else if(ht<620)c.add("d1");if(kb&&IOS)b.style.paddingBottom="22px";b.scrollTop=b.scrollHeight;return}
  // iOS lays a bar with arrows and a tick over the page above the keyboard: keep that strip free as long as there is room for it
  if(kb&&IOS)b.style.paddingBottom="60px";
  for(const d of["d1","d2"]){if(!over())break;c.add(d)}
  if(over())b.style.paddingBottom="";if(over())c.add("d3");
  if(!kb&&!c.contains("d1")&&($("tuMic")||scr==="lesson"&&TU.les&&["intro","end"].includes(TU.les.steps[TU.les.i]))){c.add("roomy");if(over())c.remove("roomy")}
 }catch(e){}finally{fitting=false}}
// what is scrolled: the work area, or the page
const scroller=()=>isOne()?body():document.querySelector("main");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const own=l=>cap(LN[l][l]);                       // a language in its own words
const fill=(s,o)=>String(s).replace(/\{(\w+)\}/g,(m,k)=>o[k]!==undefined?o[k]:m);
const IC={back:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
 play:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
 mic:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
 stop:'<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
 pause:'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4.5" height="14" rx="1.3"/><rect x="13.5" y="5" width="4.5" height="14" rx="1.3"/></svg>',
 snd:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9v6h4l5 4V5L7 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',
 mute:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9v6h4l5 4V5L7 9z"/><path d="M16 9l5 6M21 9l-5 6"/></svg>',
 pen:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
 talk:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
 write:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/></svg>',
 gram:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM9 9h6M9 13h4"/></svg>',
 cards:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="6" width="12" height="14" rx="2"/><path d="M8 3h10a2 2 0 0 1 2 2v12"/></svg>',
 // slow speech: a tortoise (on = she speaks more slowly)
 slowI:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3.500 15.500a6.800 6.300 0 0 1 13.600 0z"/><path d="M17.100 14.200c.6-1.900 3.900-2.200 4.300-.2.200 1.300-1.100 1.900-2.500 1.500"/><path d="M6.500 15.500v2.800M13.800 15.500v2.800M3.500 15.500l-1.300.9"/></svg>',
 send:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>'};

/* ================= frame: Lena on top, the work below ================= */
function shell(){if($("tuStage"))return;$("tuView").innerHTML=`<div class="tu" id="tuRoot"><div class="tu-top"><button class="tu-ic" id="tuBack">${IC.back}</button><div class="tu-ttl" id="tuTtl"></div><button class="tu-ic" id="tuPause" hidden>${IC.pause}</button><button class="tu-ic tu-spd" id="tuSpd" hidden></button><button class="tu-ic" id="tuSnd" hidden></button></div>
 <div class="tu-stage" id="tuStage" data-state="idle"><img class="tu-still" src="${BASE}${tutor().still}?v=${tutor().v}" alt=""><canvas id="tuCanvas"></canvas><div class="tu-dot" aria-hidden="true"><i></i><i></i><i></i></div><div class="tu-vload" id="tuVload" hidden></div><div class="tu-count tu-side" id="tuSide" aria-hidden="true"></div><div class="tu-sub" id="tuSub" hidden></div></div>
 <div class="tu-prog" id="tuProg" hidden></div><div class="tu-body" id="tuBody"></div></div>`;
 $("tuBack").onclick=back;$("tuPause").onclick=()=>window.__TU_MODES.pause();
 $("tuSnd").onclick=()=>{const p=P();if(!p)return;p.mute=!p.mute;if(p.mute)stopSay();keep();bar()};
 $("tuSpd").onclick=()=>{const p=P();if(!p)return;p.slow=p.slow===false;keep();bar();
  // another speed is another recording: make the rest of the lesson ahead at the new speed
  try{const LS=TU.les;if(LS&&LS.L)C.warmLesson(LS.L,p,{step:LS.steps[LS.i]});else{C.warmLines();if(p.next&&p.next.les)C.warmLesson(p.next.les,p)}}catch(e){}};
 // while the learner types, Lena makes room for the keyboard
 const r=$("tuRoot");r.addEventListener("focusin",e=>{if(e.target.matches("input[type=text],input:not([type]),textarea")){r.classList.add("typing");fit()}});r.addEventListener("focusout",()=>setTimeout(()=>{if(!r.contains(document.activeElement)||!document.activeElement.matches("input,textarea")){r.classList.remove("typing");fit()}},120));
 // new content, a hint that appears, feedback, the keyboard, a turned phone: fit again
 new MutationObserver(()=>fit()).observe(body(),{childList:true,subtree:true,attributes:true,attributeFilter:["hidden"]});
 for(const w of [window,window.visualViewport])if(w)w.addEventListener("resize",()=>fit());if(window.visualViewport)visualViewport.addEventListener("scroll",()=>{if(isOne())fit()});
 faceLoad();try{C.recIndex()}catch(e){}}
function bar(title){const p=P(),lab=(el,x)=>{el.title=x;el.setAttribute("aria-label",x)};if(title!==undefined)TU.title=title;$("tuTtl").textContent=TU.title||"";const s=$("tuSnd"),v=$("tuSpd"),pz=$("tuPause");lab($("tuBack"),t("back"));s.hidden=v.hidden=!p;pz.hidden=!(p&&TU.les&&TU.screen==="lesson");if(!p)return;lab(pz,t("pauseB"));
 s.innerHTML=p.mute?IC.mute:IC.snd;s.classList.toggle("off",!!p.mute);lab(s,p.mute?t("unmute"):t("mute"));v.innerHTML=IC.slowI;v.classList.toggle("on",p.slow!==false);v.classList.toggle("off",p.slow===false);v.setAttribute("aria-pressed",p.slow!==false);lab(v,lbl("speed")+" "+(p.slow===false?t("normal"):t("slow")))}
function prog(steps,i){const el=$("tuProg");if(!steps){el.hidden=true;return}el.hidden=false;el.innerHTML=steps.map((s,k)=>`<i class="${k<i?"done":k===i?"on":""}"></i>`).join("")}
function go(screen,arg){stopSay();stopListen();TU.screen=screen;$("tuRoot").dataset.screen=screen;$("tuBody").innerHTML="";if(screen!=="lesson")prog(null);setSub("");({who:vWho,setup:vSetup,place:vPlace,home:vHome})[screen](arg)}
function back(){const s=TU.screen;if(s==="who"){stopSay();try{showView("spielen")}catch(e){}return}
 if(s==="setup"){if(TU.edit&&TU.edit._from==="home")return go("home");if(store().profiles.some(p=>p.setup))return go("who");stopSay();try{showView("spielen")}catch(e){}return}if(s==="home")return go("who");
 if(s==="lesson"&&TU.les)return window.__TU_MODES.stopLesson();
 TU.talk=null;go(P()&&P().setup?"home":"who")}

/* ================= who is learning ================= */
const hue=s=>{let x=0;for(const c of String(s))x=(x*31+c.charCodeAt(0))%360;return x};
// the person who is signed in to the app (family profile): the courses here are this person's languages
const me=()=>{let c=null;try{c=typeof FAM!=="undefined"&&FAM.cur?FAM.cur():null}catch(e){}return{name:(c&&c.name)||(S.name&&S.name!=="Spieler"?S.name:""),kid:!(c&&c.role==="eltern"),known:!!(c&&c.name)}};
function newCourse(from){const m=me(),st=store(),old=st.profiles.find(p=>p.setup);TU.edit=Object.assign(mk(m.name,m.kid),{_new:true,_from:from||"",from:old?old.from:appL()});if(old&&TU.edit.to===TU.edit.from)TU.edit.to=LANGS.find(l=>l!==TU.edit.from);go("setup")}
// Lena or Leo: the choice belongs to the person and holds for all of that person's courses
const tutorPick=lang=>`<div class="tu-tpick" role="radiogroup" aria-label="${esc(UI[lang].tutorPick)}">${Object.values(TUTORS).map(x=>`<button class="tu-tp${x.id===tutorId()?" on":""}" role="radio" aria-checked="${x.id===tutorId()}" data-tu="${x.id}"><img src="${BASE}${x.still}?v=${x.v}" alt=""><b>${x.name}</b></button>`).join("")}</div>`;
function tutorWire(redraw){body().querySelectorAll("[data-tu]").forEach(b=>b.onclick=()=>{if(setTutor(b.dataset.tu)){TU.intro=1;redraw()}})}
function vWho(){TU.P=null;TU.edit=null;const st=store(),m=me(),ready=st.profiles.filter(p=>p.setup),lang=(ready[0]||{}).from||appL(),L=UI[lang];bar(L.tutor);
 // nothing chosen yet: straight to choosing the first language
 if(!ready.length){const b=st.profiles[0];if(b){TU.edit=Object.assign({},b,{_id:b.id,_new:true,name:b.name||m.name,kid:m.known?m.kid:b.kid});return go("setup")}return newCourse()}
 h(`<div><h1 class="tu-h1">${esc(L.who)}</h1><p class="muted">${esc(L.whoSub)}</p></div>
 <div class="tu-who">${ready.map(p=>`<button class="card tu-p" data-id="${p.id}"><span class="tu-av" style="background:hsl(${hue(p.to+p.from)} 55% 46%)">${esc(p.to.toUpperCase())}</span><span class="tu-pn"><b>${esc(cap(LN[p.from][p.to]))}</b><small>${m.name&&p.name&&p.name.toLowerCase()!==m.name.toLowerCase()?esc(p.name)+" · ":""}${esc(UI[p.from].level)} ${p.level} · ${esc(tnL(p.from,"nLessons",p.lessons||0))}${p.streak>1?` · ${esc(tnL(p.from,"nDays",p.streak))}`:""}${p.next&&p.next.pos?` · ${esc(UI[p.from].contLesson)}`:""}</small></span></button>`).join("")}
 <button class="card tu-p tu-add" id="tuAdd"><span class="tu-av">+</span><span class="tu-pn"><b>${esc(L.addP)}</b></span></button></div>
 <div class="tu-tsec"><p class="eyebrow">${esc(L.tutorPick)}</p>${tutorPick(lang)}</div>`);
 body().querySelectorAll(".tu-p[data-id]").forEach(b=>b.onclick=()=>pickP(st.profiles.find(x=>x.id===b.dataset.id)));
 $("tuAdd").onclick=()=>newCourse();tutorWire(vWho);
 // the newly chosen tutor introduces herself or himself; otherwise a greeting once
 if(TU.intro){TU.intro=0;TU.hello=1;setTimeout(()=>{if(TU.screen==="who"&&!P())say(tx(L.welcome1),lang)},300)}
 else if(!TU.hello){TU.hello=1;setTimeout(()=>{if(TU.screen==="who"&&!P())say((m.name?tx(SAY[lang].greet).replace("{n}",m.name)+" ":"")+L.who,lang)},600)}}
function pickP(p){TU.P=p;store().cur=p.id;TU.support=false;keep();go("home");setTimeout(()=>{if(P()===p)try{if(HEAR.can(p.to))HEAR.load(p.to)}catch(e){}},1500);try{C.recIndex(true).then(()=>{C.warmLines();C.sayPublish(p)});}catch(e){}}

/* ================= profile ================= */
function vSetup(){const e=TU.edit,L=UI[e.from],locked=!e._new&&e.lessons>0;bar(e._new?L.setupT:L.edit);
 const chips=(k,opts,cur,dis)=>`<div class="tu-chips" data-k="${k}">${opts.map(([v,l])=>`<button class="tu-chip${String(v)===String(cur)?" on":""}" data-v="${esc(v)}"${dis?" disabled":""}>${esc(l)}</button>`).join("")}</div>`;
 const lvSel=e._lv!==undefined?e._lv:(e.lv0&&e.level==="A1"?0:LEVELS.indexOf(e.level)+1),vs=VARIANTS[e.to];
 const who=me();if(!e.name&&who.name)e.name=who.name;
 h(`<div class="card tu-form"><label class="f"${who.known?" hidden":""}>${esc(L.name)} <input id="tuName" value="${esc(e.name)}" maxlength="24" autocomplete="off"></label>
 <div><p class="eyebrow">${esc(L.tutorPick)}</p>${tutorPick(e.from)}</div>
 <div><p class="eyebrow">${esc(L.iSpeak)}</p>${chips("from",LANGS.map(l=>[l,own(l)]),e.from,locked)}</div>
 <div><p class="eyebrow">${esc(L.iLearn)}</p>${chips("to",LANGS.filter(l=>l!==e.from).map(l=>[l,cap(LN[e.from][l])]),e.to,locked)}${locked?`<p class="muted tu-s">${esc(L.otherLang)}</p>`:""}</div>
 <div><p class="eyebrow">${esc(L.variant)}</p>${chips("va",vs,e.va||vs[0][0])}</div>
 <div><p class="eyebrow">${esc(L.myLevel)}</p><div class="tu-lv" data-k="_lv">${L.lv.map((x,i)=>`<button class="opt${i===lvSel?" on":""}" data-v="${i}"><b>${esc(L.lvTag[i])}</b> ${esc(x)}</button>`).join("")}</div></div>
 <label class="tu-check"><input type="checkbox" id="tuKid"${e.kid?" checked":""}><span><b>${esc(L.kid)}</b><small>${esc(L.kidSub)}</small></span></label>
 <div><p class="eyebrow">${esc(L.why)}</p>${chips("why",L.whyOpts.map(x=>[x,x]),e.why)}</div>
 <label class="f">${esc(L.interests)} <input id="tuInt" value="${esc(e.interests)}" maxlength="80" placeholder="${esc(L.interestsPh)}" autocomplete="off"></label>
 <div><p class="eyebrow">${esc(L.perDay)}</p>${chips("mins",[5,10,15,20].map(n=>[n,n+" "+L.min]),e.mins)}</div>
 <div class="row"><button class="btn primary" id="tuSave">${esc(L.save)}</button><button class="btn ghost" id="tuCancel">${esc(L.cancel)}</button></div>
 ${e._new?"":`<button class="btn small ghost tu-del" id="tuDel">${esc(L.del)}</button>`}</div>`);
 const grab=()=>{e.name=$("tuName").value.trim();e.interests=$("tuInt").value.trim();e.kid=$("tuKid").checked};
 body().querySelectorAll("[data-k] button").forEach(b=>b.onclick=()=>{grab();const k=b.parentNode.dataset.k;let v=b.dataset.v;if(k==="mins"||k==="_lv")v=+v;if(k==="why"&&e.why===v)v="";e[k]=v;
  if(k==="from"&&e.to===e.from)e.to=LANGS.find(l=>l!==e.from&&l!=="de")||"de";if(k==="from"||k==="to")e.va="";vSetup()});
 tutorWire(()=>{grab();if(TU.intro){TU.intro=0;say(tx(L.welcome1),e.from)}vSetup()});
 $("tuCancel").onclick=back;
 $("tuSave").onclick=()=>{grab();if(!e.name)e.name=me().name||"…";const st=store();let p=st.profiles.find(x=>x.id===(e._id||e.id));const isNew=!p||!p.setup;if(!p){p=mk(e.name,e.kid);st.profiles.push(p)}
  const lv=e._lv!==undefined?e._lv:lvSel,newLv=lv<=1?"A1":LEVELS[lv-1],pair=p.from+p.to;
  Object.assign(p,{name:e.name,kid:e.kid,from:e.from,to:e.to,va:e.va||VARIANTS[e.to][0][0],why:e.why,interests:e.interests,mins:e.mins,setup:true});
  if(isNew||pair!==p.from+p.to){setLevel(p,newLv);p.lv0=lv===0;p.unit=0}else if(e._lv!==undefined&&(newLv!==p.level||(lv===0)!==!!p.lv0)){setLevel(p,newLv);p.lv0=lv===0}
  TU.edit=null;TU.P=p;st.cur=p.id;keep();if(isNew&&lv>0&&hasKey())go("place");else{if(isNew)p.placed=true;go("home")}};
 const d=$("tuDel");if(d)d.onclick=()=>{const run=()=>{if(!confirm(L.delQ))return;const st=store();st.profiles=st.profiles.filter(x=>x.id!==e._id);if(st.cur===e._id)st.cur=null;TU.P=null;TU.edit=null;keep();go("who")};run()}}

/* ================= placement: where does the course start? ================= */
function vPlace(){const p=P();bar(t("placeT"));
 h(`<div class="card tu-center"><h2 class="tu-h2">${esc(t("placeT"))}</h2><p>${esc(t("placeSub"))}</p><div class="row"><button class="btn primary" id="tuGo">${esc(t("placeStart"))}</button><button class="btn ghost" id="tuNo">${esc(t("placeSkip"))}</button></div></div>`);
 say(t("welcome1")+" "+t("welcome2"),p.from);
 $("tuNo").onclick=()=>{p.placed=true;keep();go("home")};
 $("tuGo").onclick=async()=>{stopSay();wait(t("placePrep"));let by=null;try{by=placeBy(await checkedEx(p,placeItems(await ask(placePrompt(p),{maxTokens:3000,effort:"low"})),"placement"))}catch(e){}
  if(TU.screen!=="place")return;if(!by){p.placed=true;keep();return go("home")}
  // level by level, three questions each; the first level where fewer than two are right is where the course starts
  let li=0;const round=()=>{if(li>=LEVELS.length)return done(LEVELS.length-1,true);const lv=LEVELS[li];runItems(by[lv].slice(0,3).map(x=>Object.assign({dk:true,sk:"grammar"},x)),{silent:true,requeue:false,title:t("placeT"),onDone:st=>{if(st.first>=2){li++;round()}else done(li,false)}})};
  const done=(i,top)=>{setLevel(p,LEVELS[i]);p.lv0=false;p.placed=true;if(top)p.dial=1;keep();setSub("");
   h(`<div class="card tu-center"><p class="eyebrow">${esc(t("placeDone"))}</p><div class="tu-lvbig">${p.level}</div><p>${esc(t("placeWhy"))}</p><button class="btn primary" id="tuGo2">${esc(t("go"))}</button></div>`);const F=getFace();if(F)F.react("praise");$("tuGo2").onclick=()=>go("home")};
  round()}}
function wait(msg,sub){h(`<div class="card tu-center tu-wait"><div class="tu-spin"></div><p><b>${esc(msg)}</b></p>${sub?`<p class="muted">${esc(sub)}</p>`:""}</div>`);C.faceState("thinking")}

/* ================= overview ================= */
function vHome(){const p=P(),li=LEVELS.indexOf(p.level),due=srsDue(p).length;{const m=me();bar(`${m.name&&p.name&&p.name.toLowerCase()!==m.name.toLowerCase()?p.name+" · ":""}${cap(LN[p.from][p.to])} · ${p.level}`)}
 const u=Math.min(7,p.unit),title=unitTitle(p,p.level,u);
 h(`<div class="card tu-today"><p class="tu-meta"><span>${esc(fill(t("lessonOf"),{a:u+1,b:8}))} · ${p.level}</span><span>${esc(fill(t("minLeft"),{n:p.mins}))}</span></p><h2 class="tu-h2">${esc(title)}</h2>
  <div class="tu-path">${UNITS[p.level].map((x,i)=>`<i class="${i<p.unit?"done":i===u?"on":""}"></i>`).join("")}</div>
  <div id="tuLs"></div></div>
 <div class="tu-modes"><button class="card tu-m" id="tuMS">${IC.talk}<b>${esc(t("mSpeak"))}</b></button><button class="card tu-m" id="tuMW">${IC.write}<b>${esc(t("mWrite"))}</b></button><button class="card tu-m" id="tuMG">${IC.gram}<b>${esc(t("mGram"))}</b></button><button class="card tu-m" id="tuMV">${IC.cards}<b>${esc(t("mWords"))}</b>${due?`<span class="tu-badge">${due}</span>`:""}</button></div>
 <div class="card tu-skills"><p class="eyebrow">${esc(t("profile"))}</p><div class="tu-lvrow">${LEVELS.map((l,i)=>`<span class="${i<li?"done":i===li?"on":""}">${l}</span>`).join("")}</div>
  ${SK.map((k,i)=>{const v=skillV(p,k);return`<div class="tu-sk"><span>${esc(t("skN")[i])}</span><div class="tu-bar"><i style="width:${v===null?0:Math.round(v*100)}%"></i></div><small>${v===null?"–":Math.round(v*100)+" %"}</small></div>`}).join("")}
  <p class="muted tu-s">${esc(tn("nLessons",p.lessons))} · ${esc(tn("nWords",p.srs.length))}${p.streak>1?` · ${esc(tn("nDays",p.streak))}`:""}</p></div>
 <div class="row tu-links"><button class="btn small ghost" id="tuSw">${esc(t("switchP"))}</button><button class="btn small ghost" id="tuEd">${esc(t("edit"))}</button></div>`);
 $("tuSw").onclick=()=>go("who");$("tuEd").onclick=()=>{TU.edit=Object.assign({},p,{_id:p.id,_from:"home"});go("setup")};
 const U=window.__TU_MODES;$("tuMS").onclick=()=>U.freeTalk();$("tuMW").onclick=()=>U.freeWrite();$("tuMG").onclick=()=>U.grammar();$("tuMV").onclick=()=>U.review();
 lessonBox();
 if(TU.greeted[p.id]!==C.dayKey()){TU.greeted[p.id]=C.dayKey();sayLine("greet")}}
// the lesson button: ready, being prepared, or what is missing
// The lesson can begin at once. Its recordings need a few minutes: until they are there the voice on the device speaks, and a line says so.
let rwT=0;function recNote(p){clearTimeout(rwT);const el=$("tuRec");if(!el)return;const r=C.recComing()&&!p.mute&&p.next?C.recReady(p,p.next.les):1;el.hidden=r>=.97;if(r>=.97)return;
 el.textContent=fill(t("recNow"),{n:Math.round(r*100)});rwT=setTimeout(()=>C.recIndex(true).then(()=>{if(P()===p&&TU.screen==="home")recNote(p)}),15000)}
function lessonBox(){const p=P(),el=$("tuLs");if(!el||TU.screen!=="home")return;const U=window.__TU_MODES;
 if(!hasKey()&&!C.hasCourse(p)){el.innerHTML=`<p class="tu-warn">${esc(t("needKey"))}</p>`;return}
 const here=()=>P()===p&&$("tuLs")&&TU.screen==="home",ready=()=>{if(!here())return;const pos=p.next.pos;C.complete(p,p.next.les).catch(()=>{});try{if(TU.warmed!==p.next.key){TU.warmed=p.next.key;U.warmLesson(p.next.les,pos?undefined:"intro")}}catch(e){}$("tuLs").innerHTML=`<button class="btn primary tu-start" id="tuStart">${IC.play} ${esc(t(pos?"contLesson":"startLesson"))}</button>${pos?`<p class="muted tu-s tu-c">${esc(fill(t("stepOf"),{a:pos.i+1,b:pos.steps.length}))} <button class="tu-link" id="tuRestart">${esc(t("restartL"))}</button></p>`:""}<p class="muted tu-s tu-c" id="tuRec" hidden></p>`;recNote(p);$("tuStart").onclick=()=>U.lesson(p.next.les,!!pos);const rs=$("tuRestart");if(rs)rs.onclick=()=>{delete p.next.pos;keep();U.lesson(p.next.les)}};
 if(lessonFits(p)&&p.next.key.startsWith(C.lessonKey(p)+":"))return ready();
 const pr=prepare(p),g=TU.gen[p.id],show=()=>{if(here()&&$("tuPrepT"))$("tuPrepT").textContent=t(g&&g.phase==="check"?"checking":"prep")};
 el.innerHTML=`<div class="tu-prep"><div class="tu-spin"></div><div><b id="tuPrepT"></b><small>${esc(t("prepSub"))}</small></div></div>`;show();if(g)g.note=show;
 pr.then(ready,e=>{if(!here())return;const known=e&&["no_key","bad_key","credit","network","rate_limited"].includes(e.code),why=known?"":[e&&e.code,String(e&&e.message||"")].filter(Boolean).join(" · ").slice(0,170),again=C.takeCourse(p,true);
  $("tuLs").innerHTML=`<p class="tu-warn">${esc(known?C.whyFail(e):t("prepFail"))}</p>${why?`<p class="muted tu-s" style="overflow-wrap:anywhere">${esc(why)}</p>`:""}<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:12px"><button class="btn" id="tuRetry">${esc(t("retry"))}</button>${again?`<button class="btn" id="tuReady">${esc(t("takeReady"))}</button>`:""}</div>`;if(again)$("tuReady").onclick=()=>{C.takeCourse(p);lessonBox()};$("tuRetry").onclick=lessonBox})}

/* ================= exercises: one answer per task, checked at once, explained, and asked again later if it was wrong ================= */
const qHtml=q=>esc(q).replace(/_{3,}/g,'<span class="tu-gap"></span>');
function field(o){o=o||{};const p=P(),ks=(KEYS[p.to]||[]).filter(k=>!(p.to==="de"&&va(p)==="ch"&&k==="ß")),at=`id="tuIn" lang="${p.to}" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" placeholder="${esc(o.ph||t("typeHere"))}"`;
 return `<div class="tu-field">${o.area?`<textarea ${at} rows="${o.rows||4}">${esc(o.value||"")}</textarea>`:`<input type="text" ${at} value="${esc(o.value||"")}">`}${ks.length?`<div class="tu-keys">${ks.map(k=>`<button type="button" tabindex="-1">${k}</button>`).join("")}</div>`:""}</div>`}
function fieldWire(onEnter){const el=$("tuIn");if(!el)return el;body().querySelectorAll(".tu-keys button").forEach(b=>{b.onpointerdown=e=>e.preventDefault();b.onclick=()=>{const a=el.selectionStart??el.value.length,z=el.selectionEnd??a;el.value=el.value.slice(0,a)+b.textContent+el.value.slice(z);el.focus();try{el.setSelectionRange(a+1,a+1)}catch(e){}el.dispatchEvent(new Event("input"))}});
 if(onEnter&&el.tagName==="INPUT")el.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();onEnter()}};return el}
// the expected sentence with every word marked as heard/written or not
function marked(expected,hit){let k=0;return expected.split(/\s+/).map(tok=>{const n=words(tok).length;if(!n)return esc(tok);const ok=hit.slice(k,k+n).every(Boolean);k+=n;return`<span class="${ok?"w-ok":"w-no"}">${esc(tok)}</span>`}).join(" ")}
function runItems(items,o){o=o||{};const p=P(),skip=Math.min(items.length,o.skip||0),pre=o.pre||{},Q=items.slice(skip).map(x=>Object.assign({},x,{_try:0})),total=items.length,st={n:total,first:pre.first||0,by:JSON.parse(JSON.stringify(pre.by||{})),wrong:[],errs0:pre.errs||[],w:Object.assign({n:0,ok:0,own:0},pre.w)};let cur=null,streak=0,miss=0,idx=skip,live=true;
 const head=()=>`<div class="tu-count">${o.title?`<b>${esc(o.title)}</b>`:"<b></b>"}<span>${Math.min(idx,total)} / ${total}</span></div>`;
 const alive=()=>live&&body().contains(document.getElementById("tuItem"));
 function next(){stopSay();stopListen();if(!live)return;cur=Q.shift();if(!cur){live=false;setSub("");return o.onDone(st)}if(cur._try===0)idx++;setSub("");draw()}
 function result(ok,info){info=info||{};if(!alive())return;const first=cur._try===0;cur._try++;const k=cur.sk||o.sk||"grammar";
  if(first){const b=st.by[k]||(st.by[k]=[0,0]);b[1]++;if(ok){b[0]++;st.first++}else st.wrong.push(cur)}
  if(first&&cur._sent){st.w.n++;if(ok){st.w.ok++;if(!cur._cards&&!cur._help)st.w.own++}}      // sentences produced: how many right, how many of them without the words
  if(cur.srs)srsMark(cur.srs,ok&&first);
  if(first&&o.onItem)try{o.onItem(idx,st)}catch(e){}
  if(ok){streak++;miss=0;if(streak>=4)TU.support=false}else{cur._own=false;streak=0;miss++;if(miss>=2&&!TU.support&&!o.silent){TU.support=true;info.sup=true}if(o.requeue!==false&&cur._try<2)Q.push(cur)}
  try{if(body().contains(document.activeElement))document.activeElement.blur()}catch(e){}
  body().querySelectorAll("#tuItem input,#tuItem textarea,#tuItem button").forEach(e=>e.disabled=true);
  if(o.silent)return setTimeout(next,260);
  const F=getFace();if(F)F.react(ok?"praise":"oops");
  const fb=document.createElement("div");fb.className="tu-fb "+(ok?"ok":"no");
  fb.innerHTML=`<b>${esc(ok?pick(t("right")):t("almost"))}</b>${info.note?`<p>${esc(info.note)}</p>`:""}${info.html||""}${!ok&&info.sol?`<p>${esc(lbl("solution"))} <strong lang="${p.to}">${esc(info.sol)}</strong></p>`:""}${cur.why?`<p class="tu-why">${esc(cur.why)}</p>`:""}${info.sup?`<p class="tu-why">${esc(t("supportOn"))}</p>`:""}<button class="btn primary" id="tuNext">${esc(t("next"))}</button>`;
  body().appendChild(fb);try{fb.scrollIntoView({block:"nearest",behavior:"smooth"})}catch(e){}$("tuNext").onclick=next;
  if(info.say&&!p.mute)say(info.say,p.to,{sub:false});else if(ok&&!p.mute&&Math.random()<.3)sayLine("good")}
 // an answer that is not on the list: Claude looks at it once more (another correct solution counts). undefined = the task is gone
 async function second(x,v){if(o.silent||!hasKey())return{ok:false,why:""};const it=document.getElementById("tuItem"),b=$("tuCheck");if(b)b.disabled=true;let note=it&&it.querySelector(".tu-judge");if(it&&!note){note=document.createElement("p");note.className="muted tu-s tu-judge";it.appendChild(note)}if(note)note.textContent=t("judgeWait");C.faceState("thinking");
  let j=null;try{j=await Promise.race([ask(judgeExPrompt(p,x,v),{modelTier:"quick",maxTokens:500}),sleep(9000)])}catch(e){}C.faceState("idle");if(!alive()||cur!==x)return undefined;if(note)note.remove();return{ok:!!(j&&j.ok===true),why:j&&j.ok===false?natT(p,j.why||""):""}}
 function draw(){const x=cur,ty=x.type,card=inner=>h(head()+`<div class="card tu-q" id="tuItem">${inner}</div>`);
  // a card that is painted again after every tap keeps its place on the screen
  let drawn=false;const recard=inner=>{const it=drawn&&document.getElementById("tuItem");if(it)it.innerHTML=inner;else{card(inner);drawn=true}};
  if(ty==="mc"){const ord=x._o||(x._o=shuf(x.opts.map((_,i)=>i)));
   card(`${x.head?`<p class="eyebrow">${esc(x.head)}</p>`:""}<p class="tu-qt"${x.native?"":` lang="${p.to}"`}>${qHtml(x.q)}</p><div class="tu-opts">${ord.map(i=>`<button class="opt" data-i="${i}">${esc(x.opts[i])}</button>`).join("")}${x.dk?`<button class="opt tu-dk" data-i="-1">${esc(t("dontKnow"))}</button>`:""}</div>`);
   body().querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,ok=i===x.a;if(!o.silent)body().querySelectorAll(".opt").forEach(y=>{if(+y.dataset.i===x.a)y.classList.add("good");else if(y===b)y.classList.add("bad")});else b.classList.add("on");
    result(ok,{say:x.sayT!==undefined?x.sayT:(!x.native&&/_{3}/.test(x.q)?x.q.replace(/_{3,}/,x.opts[x.a]):"")})});if(x.auto&&!p.mute)say(x.auto,p.to,{sub:false});return}
  if(ty==="gap"){const open=TU.support||C.helpStage(p)===0;card(`<p class="tu-qt" lang="${p.to}">${qHtml(x.q)}</p>${x.hint?`<p class="tu-hintl" id="tuHl"${open?"":" hidden"}>${esc(lbl("hint"))} ${esc(x.hint)}</p>`:""}${field()}<div class="row">${x.hint&&!open?`<button class="btn small ghost" id="tuHb">${esc(t("hint"))}</button>`:""}<button class="btn primary" id="tuCheck">${esc(t("check"))}</button></div>`);
   const chk=async()=>{const v=$("tuIn").value.trim();if(!v)return $("tuIn").focus();const r=matchAny(v,x.a);if(r)return result(true,{note:r==="accent"?lbl("accNote")+" "+x.a[0]:"",say:x.q.replace(/_{3,}/,x.a[0])});
    const j=await second(x,v);if(j===undefined)return;if(j.ok){x.a.push(v);return result(true,{note:t("alsoRight"),say:x.q.replace(/_{3,}/,v)})}result(false,{sol:x.a[0],note:j.why,say:x.q.replace(/_{3,}/,x.a[0])})};
   fieldWire(chk);$("tuCheck").onclick=chk;const hb=$("tuHb");if(hb)hb.onclick=()=>{$("tuHl").hidden=false;hb.remove()};return}
  if(ty==="order"){let pool=shuf(x.w.map((w,i)=>({w,i})));if(pool.map(y=>y.w).join(" ")===x.w.join(" "))pool.reverse();const sel=[];
   const paint=()=>{card(`<p class="eyebrow">${esc(t("tapWords"))}</p>${x.n?`<p class="muted">${esc(x.n)}</p>`:""}<div class="tu-line" lang="${p.to}">${sel.map((y,i)=>`<button class="tu-chip on" data-s="${i}">${esc(y.w)}</button>`).join("")||"&nbsp;"}</div><div class="tu-pool" lang="${p.to}">${pool.map((y,i)=>`<button class="tu-chip" data-p="${i}">${esc(y.w)}</button>`).join("")}</div><div class="row"><button class="btn primary" id="tuCheck"${pool.length?" disabled":""}>${esc(t("check"))}</button></div>`);
    body().querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{sel.push(pool.splice(+b.dataset.p,1)[0]);paint()});body().querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{pool.push(sel.splice(+b.dataset.s,1)[0]);paint()});
    $("tuCheck").onclick=async()=>{const v=sel.map(y=>y.w).join(" "),hit=[x.a,...(x.alt||[])].find(a=>norm(a)===norm(v));if(hit)return result(true,{say:hit});
     const j=await second(x,v);if(j===undefined)return;if(j.ok){(x.alt=x.alt||[]).push(v);return result(true,{note:t("alsoRight"),say:v})}result(false,{sol:x.a,note:j.why,say:x.a})}};paint();return}
  if(ty==="fix"){card(`<p class="eyebrow">${esc(t("fixT"))}</p><p class="tu-qt tu-wrong" lang="${p.to}">${esc(x.q)}</p>${field({value:x.q})}<div class="row"><button class="btn primary" id="tuCheck">${esc(t("check"))}</button></div>`);
   const chk=async()=>{const v=$("tuIn").value.trim();if(!v)return;const r=matchAny(v,x.a);if(r)return result(true,{note:r==="accent"?lbl("accNote")+" "+x.a[0]:"",say:x.a[0]});
    if(norm(v)===norm(x.q))return result(false,{sol:x.a[0],say:x.a[0]});const j=await second(x,v);if(j===undefined)return;if(j.ok){x.a.push(v);return result(true,{note:t("alsoRight"),say:v})}result(false,{sol:x.a[0],note:j.why,say:x.a[0]})};fieldWire(chk);$("tuCheck").onclick=chk;return}
  // ---- a whole sentence to produce (said in the new language, or written from hearing): built from word cards at the start of a
  //      language, written later – see helpStage in 02-core.js. Single words and short chunks are always written. ----
  if(ty==="translate"||ty==="dict"){const dict=ty==="dict",model=dict?x.t:x.a[0],sent=words(model).length>=3,hs=sent?C.helpStage(p):2;
   const byCards=sent&&!x._own&&(hs===0||(hs===1&&x._try>0)),offer=sent&&(hs<=1||TU.support||x._try>0);
   if(x._try===0){x._sent=sent;x._cards=byCards}
   // the cards: the words of the model sentence and two that do not belong (taken from this lesson, or from the learner's words), mixed
   const bare=w=>w.replace(/^[«"“„(¿¡]+|[.,;:!?…»"”)]+$/g,""),key=w=>fold(norm(w));
   const deck=()=>{if(x._c)return x._c;const ws=model.split(/\s+/).map(bare).filter(w=>/[\p{L}\p{N}]/u.test(w)),used=new Set((dict?[x.t]:x.a).flatMap(a=>words(a).map(fold))),L=TU.les&&TU.les.L;
    const src=L?[...L.vocab.map(v=>v.t),...L.dialogue.lines.map(l=>l.t)]:(p.srs||[]).map(v=>v.t),extra=[];
    for(const w of shuf(src.flatMap(s=>String(s||"").split(/\s+/).map(bare)))){const k=key(w);if(extra.length>=2)break;if(k.length<2||used.has(k)||!/^[\p{L}'’-]+$/u.test(w))continue;used.add(k);extra.push(w)}
    return x._c={ws,extra}};
   let left=3;const play=()=>{if(left<=0)return;left--;const l=$("tuLeft"),b=$("tuPl");if(l)l.textContent=left?tn("dictLeft",left):"";if(!left&&b)b.disabled=true;say(x.t,p.to,{sub:false})};
   const top=h1=>`<p class="eyebrow">${esc(h1)}</p>`+(dict?`<div class="row"><button class="btn" id="tuPl"${left?"":" disabled"}>${IC.play} ${esc(t("play"))}</button><small class="muted" id="tuLeft">${left&&left<3?esc(tn("dictLeft",left)):""}</small></div>`:`<p class="tu-qt">${esc(x.n)}</p>`);
   // the answer is checked the same way however it was given
   const check=async(v,st)=>{stopListen();
    if(dict){const A=align(x.t,v),extra=words(v).length-words(x.t).length,ok=A.ratio===1&&extra<=0,acc=ok&&fold(norm(v))===fold(norm(x.t))&&norm(v)!==norm(x.t);return result(ok,{html:`<p class="tu-cmp" lang="${p.to}">${marked(x.t,A.hit)}</p>`,note:acc?t("accNote"):"",say:x.t})}
    const r=matchAny(v,x.a);if(r)return result(true,{note:r==="accent"?lbl("accNote")+" "+x.a[0]:x.full&&!same(v,x.full)?x.full:"",say:x.a[0]});
    if(x.nojudge||!hasKey())return result(false,{sol:x.a[0],say:x.a[0]});$("tuCheck").disabled=true;if(st)st.textContent=t("judgeWait");C.faceState("thinking");let j=null;try{j=await ask(judgePrompt(p,x,v),{modelTier:"quick",maxTokens:500})}catch(e){}C.faceState("idle");if(!alive()||cur!==x)return;
    if(!j||typeof j.ok!=="boolean")return result(align(x.a[0],v).ratio>=.9&&words(v).length<=words(x.a[0]).length+1,{sol:x.a[0],say:x.a[0]});if(st)st.textContent="";
    const bt=j.better?tgT(p,j.better):"";result(j.ok,{sol:bt||x.a[0],note:j.ok?"":natT(p,j.why||""),say:j.ok?v:(bt||x.a[0])})};
   if(byCards){const d=deck(),pool=shuf([...d.ws,...d.extra].map((w,i)=>({w,i}))),sel=[];
    const paint=()=>{recard(top(dict?t("dictBuild"):x.head||fill(t("sayIn"),{l:LN[p.from][p.to]}))+`<div class="tu-line" lang="${p.to}">${sel.map((y,i)=>`<button class="tu-chip on" data-s="${i}">${esc(y.w)}</button>`).join("")||"&nbsp;"}</div><div class="tu-pool" lang="${p.to}">${pool.map((y,i)=>`<button class="tu-chip" data-p="${i}">${esc(y.w)}</button>`).join("")}</div><p class="muted tu-s" id="tuSt">${d.extra.length?esc(t("notAll")):""}</p><div class="row tu-wrap"><button class="btn primary" id="tuCheck"${sel.length?"":" disabled"}>${esc(t("check"))}</button><button class="btn small ghost" id="tuOwn">${esc(t("ownWrite"))}</button></div>`);
     body().querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{sel.push(pool.splice(+b.dataset.p,1)[0]);paint()});body().querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{pool.push(sel.splice(+b.dataset.s,1)[0]);paint()});
     if(dict)$("tuPl").onclick=play;$("tuOwn").onclick=()=>{stopSay();x._own=true;if(x._try===0)x._cards=false;draw()};
     $("tuCheck").onclick=()=>check(sel.map(y=>y.w).join(" "),$("tuSt"))};
    paint();if(dict)setTimeout(()=>{if(alive()&&cur===x&&left===3)play()},350);return}
   card(top(dict?t("dictT"):x.head||fill(t("sayIn"),{l:LN[p.from][p.to]}))+`${field()}<p class="muted tu-s" id="tuSt"></p><div class="tu-pool" id="tuWp" lang="${p.to}" hidden></div><div class="row tu-wrap">${!dict&&micOK()?`<button class="tu-mic small" id="tuMicA" aria-label="${esc(t("say"))}">${IC.mic}</button>`:""}<button class="btn primary" id="tuCheck">${esc(t("check"))}</button>${offer?`<button class="btn small ghost" id="tuHw">${esc(t("showWords"))}</button>`:""}</div>`);
   const chk=()=>{const v=el.value.trim();if(!v)return el.focus();check(v,$("tuSt"))},el=fieldWire(chk),mb=$("tuMicA"),hw=$("tuHw");let on=false;
   // «show the words»: the cards appear under the field; a tap writes the word into the sentence
   if(hw)hw.onclick=()=>{x._help=true;hw.remove();const d=deck(),bx=$("tuWp");bx.innerHTML=shuf([...d.ws,...d.extra]).map(w=>`<button class="tu-chip">${esc(w)}</button>`).join("");bx.hidden=false;
    bx.querySelectorAll(".tu-chip").forEach(b=>b.onclick=()=>{const v=el.value.trim();el.value=(v?v+" ":"")+b.textContent;b.disabled=true})};
   if(mb)mb.onclick=async()=>{if(on)return stopListen();on=true;
    // Building a sentence in a new language takes pauses: the microphone stays on until it is tapped again, «check» is tapped,
    // or nothing was said for a good while. What is heard is added to what already stands in the field – tapping the microphone
    // once more goes on with the sentence instead of wiping it.
    const before=el.value.trim(),put=s=>{el.value=(before&&s?before+" ":before)+s};
    const r=await listen({code:codeOf(p.to),phrases:x.a.flatMap(words),expect:x.a,tol:.5,onState:window.__TU_MODES.micState(mb,$("tuSt"),t("speakOn")),onText:put,quietMs:4000,finalMs:5000,maxMs:60000});on=false;if(!alive()||cur!==x)return;mb.classList.remove("on","busy");$("tuSt").textContent=r.err==="denied"?t("micDenied"):"";if(r.text)put(r.text)};
   $("tuCheck").onclick=chk;if(dict){$("tuPl").onclick=play;setTimeout(()=>{if(alive()&&cur===x&&left===3)play()},350)}return}
  next()}
 next();return{stop:()=>{live=false}}}

window.__TU_UI={scroller,shell,bar,prog,go,back,h,body,wait,runItems,field,fieldWire,marked,qHtml,fill,cap,IC,lessonBox};
})();

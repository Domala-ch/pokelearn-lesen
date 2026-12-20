(function(){
"use strict";
if(window.TUTOR)return;
const {LANGS,LN,LNEN,VARIANTS,VARN,SRCODE,LEVELS,UI,SAY,UNITS,GRAM}=window.__TU_DATA;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid=()=>Math.random().toString(36).slice(2,9),DAY=864e5;
const dayKey=t=>{const d=new Date(t||Date.now());return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const BASE=new URL("tutor/",document.baseURI).href;

/* ================= profiles ================= */
const TU={screen:"who",P:null,les:null,talk:null,rev:null,edit:null,gen:{},greeted:{},busy:false};
function mk(name,kid){return{id:uid(),name:name||"",kid:!!kid,from:"de",to:kid?"fr":"en",va:"",level:"A1",lv0:true,setup:false,placed:false,why:"",interests:"",mins:kid?10:15,unit:0,units:{},srs:[],errs:[],gr:[],sk:{},dial:0,rec:[],est:[],streak:0,last:"",lessons:0,next:null,slow:true,mute:false,day:{k:"",pts:0}}}
function fixP(p){const d=mk();for(const k in d)if(p[k]===undefined)p[k]=d[k];return p}
function store(){if(!S.tutor||!Array.isArray(S.tutor.profiles)){const has=S.name&&S.name!=="Spieler";S.tutor={v:1,cur:null,profiles:has?[mk(S.name,!(typeof FAM!=="undefined"&&FAM.role()==="eltern"))]:[]}}S.tutor.profiles.forEach(fixP);return S.tutor}
const keep=()=>{try{save()}catch(e){}};
const P=()=>TU.P;
const t=k=>{const p=TU.edit||TU.P,l=UI[(p&&p.from)||"de"]||UI.de;return l[k]!==undefined?l[k]:UI.de[k]};
const lvI=p=>LEVELS.indexOf((p||P()).level);
const va=p=>{p=p||P();return p.va||VARIANTS[p.to][0][0]};
const unitTitle=(p,lv,u)=>UNITS[lv][u][LANGS.indexOf(p.from)];
const lessonKey=p=>p.from+">"+p.to+":"+p.level+":"+p.unit;
function touchStreak(p){const today=dayKey();if(p.last===today)return;p.streak=p.last===dayKey(Date.now()-DAY)?(p.streak||0)+1:1;p.last=today}

/* ================= words: compare what was heard or typed with what was expected ================= */
const fold=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss").replace(/œ/g,"oe").replace(/æ/g,"ae");
const norm=s=>String(s||"").toLowerCase().replace(/[’`´]/g,"'").replace(/[.,!?;:¿¡"«»“”„()\[\]…–—]/g," ").replace(/\s+/g," ").trim();
const words=s=>norm(s).split(" ").filter(Boolean);
// "ok": the same; "accent": the same except accents/ß; "": different
function same(a,b){const x=norm(a),y=norm(b);if(x===y)return"ok";return fold(x)===fold(y)?"accent":""}
function matchAny(ans,list){let best="";for(const a of list){const r=same(ans,a);if(r==="ok")return"ok";if(r)best=r}return best}
// which expected words were heard (longest common subsequence; accents and case do not count for speech)
function align(expected,heard){const E=words(expected).map(fold),H=words(heard).map(fold),n=E.length,m=H.length,dp=[];
 for(let i=0;i<=n;i++){dp.push(new Uint16Array(m+1))}
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)dp[i][j]=E[i]===H[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
 const hit=new Array(n).fill(false);let i=0,j=0;while(i<n&&j<m){if(E[i]===H[j]){hit[i]=true;i++;j++}else if(dp[i+1][j]>=dp[i][j+1])i++;else j++}
 return{hit,ratio:n?hit.filter(Boolean).length/n:0}}

/* ================= Lena's face ================= */
let FACE=null,FMOD=null,faceP=null;
function faceLoad(){if(faceP)return faceP;const cv=$("tuCanvas");if(!cv)return Promise.resolve(null);
 faceP=(async()=>{try{const m=await import(BASE+"face.js?v=4");const f=new m.TutorFace(cv);await f.load(BASE+"lena/?v=4");FACE=f;FMOD=m;const st=$("tuStage");if(st)st.classList.add("live");try{new ResizeObserver(()=>{if(FACE)FACE.resize()}).observe(cv)}catch(e){}return f}catch(e){FACE=null;return null}})();
 return faceP}
function faceState(s){if(FACE)FACE.setState(s);const el=$("tuStage");if(el)el.dataset.state=s}
window.addEventListener("resize",()=>{if(FACE)FACE.resize()});
document.addEventListener("visibilitychange",()=>{if(FACE)FACE.pause(document.visibilityState!=="visible"||!viewOn())});
const viewOn=()=>{const v=$("v-tutor");return !!(v&&v.classList.contains("on"))};

/* ================= Lena's voice: the PokeLearn voice on the device (same model as the dictations), always the woman's voice ================= */
const VOICE="F3",PAD=.12;
let sayTok=0,curCtl=null;
const liveOK=()=>{try{return typeof LIVE!=="undefined"&&LIVE.ok()}catch(e){return false}};
function speed(p){p=p||P()||{};const i=Math.max(0,LEVELS.indexOf(p.level));return p.slow===false?(i<=0?.92:1):(i<=0?.82:i===1?.88:.95)}
function setSub(text,tr){const el=$("tuSub");if(!el)return;if(!text){el.hidden=true;el.innerHTML="";return}el.hidden=false;el.classList.toggle("long",(String(text).length+(tr?String(tr).length:0))>64);el.innerHTML=`<span>${esc(text)}</span>${tr?`<small>${esc(tr)}</small>`:""}`}
function stopSay(){sayTok++;try{if(curCtl&&curCtl.stop)curCtl.stop()}catch(e){}curCtl=null;try{if(typeof PEL!=="undefined"&&PEL&&!PEL.paused)PEL.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}if(FACE)FACE.stopSpeaking();faceState("idle")}
const splitSay=text=>{const out=[];String(text).replace(/\s+/g," ").trim().split(/(?<=[.!?…])\s+/).forEach(s=>{if(!s)return;if(out.length&&(out[out.length-1].length<28||s.length<14))out[out.length-1]+=" "+s;else out.push(s)});return out.length?out:[String(text)]};
// a stand-in loudness curve for the device voice (its sound cannot be read): syllables at a normal pace
function fakePcm(text,rate){const sr=1000,dur=Math.max(.5,text.length/(15*(rate||1))),a=new Float32Array(Math.floor(dur*sr));for(let i=0;i<a.length;i++){const s=i/sr;a[i]=(.06+.05*Math.sin(s*31)+.03*Math.sin(s*77))*(Math.sin(s*Math.PI*2*4.2)>-.6?1:.05)}return{a,sr,dur}}
function devVoice(lang,code){try{const vs=speechSynthesis.getVoices().filter(v=>v.lang&&v.lang.toLowerCase().startsWith(lang));if(!vs.length)return null;
  const fem=/female|frau|femme|mulher|anna|petra|audrey|amelie|amélie|marie|joana|catarina|luciana|fernanda|samantha|serena|kate|karen|moira|helena|sara|ellen|flo|sandy|shelley|google/i,c=code.toLowerCase();
  return vs.find(v=>v.lang.toLowerCase()===c&&fem.test(v.name))||vs.find(v=>fem.test(v.name))||vs.find(v=>v.lang.toLowerCase()===c)||vs[0]}catch(e){return null}}
function devSpeak(text,lang,code,rate){return new Promise(res=>{try{if(!("speechSynthesis" in window))return res("none");const u=new SpeechSynthesisUtterance(text);const v=devVoice(lang,code);if(v)u.voice=v;u.lang=v?v.lang:code;u.rate=rate;let done=false;const fin=r=>{if(done)return;done=true;clearTimeout(to);res(r)};u.onend=()=>fin("ok");u.onerror=()=>fin("err");const to=setTimeout(()=>fin("ok"),window.__TU_FAST?30:text.length*120/rate+4000);speechSynthesis.speak(u)}catch(e){res("err")}})}
const codeOf=(lang,p)=>{p=p||P()||{};const m=SRCODE[lang]||{};return m[lang===p.to?va(p):Object.keys(m)[0]]||Object.values(m)[0]||lang};
/* ---- a natural flow of speech ----
   The voice is computed on the device and needs about as long as the sentence lasts. So that she does not stop to "think"
   between sentences: (1) everything that can be known ahead is computed ahead, (2) a long sentence is cut at a comma into
   pieces of similar length, so the next piece is ready while the current one is heard, (3) pieces that are ready are joined
   and played in one go, (4) the sound shaping is done ahead too, and (5) the waiting dots only show after half a second. */
function flow(text){const out=[];for(const s of splitSay(text)){if(s.length>46){const m=[...s.matchAll(/[,;:–—]\s+/g)].map(x=>x.index+x[0].length).filter(k=>k>=14&&s.length-k>=14);
   if(m.length){const mid=s.length/2,k=m.reduce((a,b)=>Math.abs(b-mid)<Math.abs(a-mid)?b:a);out.push(s.slice(0,k).trim(),s.slice(k).trim());continue}}out.push(s)}return out}
const READY=new Map();
function prep(text,lang){const sp=speed(),k=lang+"|"+sp+"|"+text;let e=READY.get(k);if(e)return e;e={done:false,a:null};
 e.pr=LIVE.synth(text,lang,sp,VOICE).then(async a=>{if(!a||!a.length){READY.delete(k);return null}const sr=a.sr||24000;let fx=a;try{fx=await voiceFx(a,sr)}catch(x){}e.a={raw:a,fx,sr};e.done=true;return e.a},()=>{READY.delete(k);return null});
 READY.set(k,e);if(READY.size>24)READY.delete(READY.keys().next().value);return e}
// prepare sentences ahead so Lena answers without a pause; with now=true they are made ready to play at once
function warm(texts,lang,prio,now){try{if(!liveOK()||!texts||(P()||{}).mute)return;const L=texts.filter(Boolean).flatMap(flow);if(!L.length)return;if(now)L.forEach(s=>prep(s,lang));else LIVE.warm(L,lang,speed(),prio||1,VOICE)}catch(e){}}
function warmLines(){const p=P();if(!p)return;const useTo=LEVELS.indexOf(p.level)>=1,lang=useTo?p.to:p.from,L=[];for(const k of ["listen","check","words","grammar","practice","shadow","talk","good","almost","bye","back"]){const v=SAY[lang][k];(Array.isArray(v)?v:[v]).forEach(x=>L.push(String(x).replace("{n}",p.name)))}warm(L,lang,.4)}
// while the voice model loads the first time, show how far it is
let vloadT=0;function voiceWatch(){if(vloadT)return;vloadT=setInterval(()=>{const el=$("tuVload");if(!el||!viewOn()){clearInterval(vloadT);vloadT=0;return}let st="";try{st=LIVE.stage()||""}catch(e){}const on=/lädt|compile|espeak/.test(st);el.hidden=!on;if(on)el.textContent=t("loadingVoice")+(/\d/.test(st)?" "+st.replace(/[^\d %]/g,"").trim():"")},700)}
// say(text, lang, {tr, sub:false, next}) – resolves when she has finished ("ok") or was interrupted ("stopped")
async function say(text,lang,o){o=o||{};text=String(text||"").trim();if(!text)return"ok";const tok=++sayTok,p=P()||{},code=codeOf(lang,p);
 if(o.sub!==false)setSub(text,o.tr);
 if(p.mute){faceState("idle");await sleep(window.__TU_FAST?10:Math.min(6000,900+text.length*45));return tok===sayTok?"ok":"stopped"}
 try{acUnlock()}catch(e){}
 const sp=speed(p);
 if(liveOK()){voiceWatch();const parts=flow(text),E=parts.map(s=>prep(s,lang));if(o.next)try{flow(String(o.next)).forEach(s=>prep(s,lang))}catch(e){}
  let i=0,started=false;const dots=setTimeout(()=>{if(tok===sayTok&&!started)faceState("thinking")},500);
  while(i<parts.length){const a=await Promise.race([E[i].pr,sleep(i?20000:12000).then(()=>"late")]);if(tok!==sayTok){clearTimeout(dots);return"stopped"}
   // the voice is not ready in time (first download, slow phone): the device voice takes over
   if(a==="late"||(!a&&!liveOK())){clearTimeout(dots);return sayDev(parts.slice(i).join(" "),lang,code,sp,tok)}
   if(!a){i++;continue}
   let j=i+1;while(j<parts.length&&E[j].done)j++;                       // everything that is ready is heard without a gap
   const seg=E.slice(i,j).map(e=>e.a),sr=seg[0].sr,gap=Math.round(sr*.17),txt=parts.slice(i,j).join(" ");
   const cat=k=>{if(seg.length===1)return seg[0][k];const out=new Float32Array(seg.reduce((n,x)=>n+x[k].length,0)+gap*(seg.length-1));let at=0;for(const x of seg){out.set(x[k],at);at+=x[k].length+gap}return out};
   const raw=cat("raw"),fx=cat("fx"),ctl={};curCtl=ctl;clearTimeout(dots);started=true;
   if(o.sub!==false&&!o.tr&&parts.length>1)setSub(txt);
   if(FACE&&FMOD){try{FACE.speak(FMOD.lipTrack(txt,lang,raw,sr),()=>ctl.clock?ctl.clock():-1)}catch(e){}}faceState("speaking");
   const r=await playPCM(fx,sr,{pad:i?.03:PAD,fx:false,ctl});if(tok!==sayTok||r==="interrupted")return"stopped";i=j}
  clearTimeout(dots);if(FACE)FACE.stopSpeaking();faceState("idle");return"ok"}
 return sayDev(text,lang,code,sp,tok)}
async function sayDev(text,lang,code,sp,tok){const f=fakePcm(text,sp),t0=performance.now();if(FACE&&FMOD){try{FACE.speak(FMOD.lipTrack(text,lang,f.a,f.sr),()=>(performance.now()-t0)/1000-.15)}catch(e){}}faceState("speaking");
 await devSpeak(text,lang,code,sp);if(tok!==sayTok)return"stopped";if(FACE)FACE.stopSpeaking();faceState("idle");return"ok"}
// Lena's fixed lines: in the learner's own language at A1, in the new language from A2 (with the translation below)
function line(key){const p=P(),useTo=LEVELS.indexOf(p.level)>=1,lang=useTo?p.to:p.from;let s=SAY[lang][key];if(Array.isArray(s))s=pick(s);s=String(s).replace("{n}",p.name);
 let tr="";if(useTo){let x=SAY[p.from][key];if(Array.isArray(x))x=x[0];tr=String(x).replace("{n}",p.name)}return{text:s,lang,tr}}
const sayLine=key=>{const l=line(key);return say(l.text,l.lang,{tr:l.tr})};

/* ================= listening: the device's speech recognition, one turn at a time =================
   Lessons from the reading part: several guesses per phrase, the expected words are given as hints where the browser
   supports it, the recogniser is restarted when it stops by itself, and a blocked microphone falls back to typing. */
const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;
let srBlocked=false,noPhrases=false,REC=null;
const micOK=()=>!!SRC&&!srBlocked;
function stopListen(){if(REC)REC.stop()}
function listen(o){o=o||{};return new Promise(res=>{if(!micOK())return res({text:"",err:srBlocked?"denied":"nomic"});stopSay();let r;try{r=new SRC()}catch(e){srBlocked=true;return res({text:"",err:"nomic"})}
 r.lang=o.code;r.continuous=true;r.interimResults=true;try{r.maxAlternatives=3}catch(e){}
 if(!noPhrases&&window.SpeechRecognitionPhrase&&"phrases" in r&&o.phrases&&o.phrases.length){try{const seen=new Set(),ph=[];o.phrases.forEach(w=>{const k=w.toLowerCase();if(w.length>=3&&!seen.has(k)&&ph.length<80){seen.add(k);ph.push(new SpeechRecognitionPhrase(w,3))}});r.phrases=ph}catch(e){noPhrases=true}}
 const fin=[];let inter="",done=false,last=0,lastFinal=0,timer=0,restarts=0;const t0=Date.now(),maxMs=o.maxMs||30000,quiet=o.quietMs||2000,fq=o.finalMs||Math.min(quiet,1000);
 const over=n=>!!text()&&((last&&n-last>quiet)||(lastFinal&&!inter&&n-lastFinal>fq));
 const text=()=>(fin.join(" ")+" "+inter).replace(/\s+/g," ").trim();
 // of several guesses take the one closest to what is expected (repeating a sentence); otherwise the recogniser's first
 const best=alts=>{if(!o.expect||alts.length<2)return alts[0].transcript;let bi=0,bs=-1;for(let a=0;a<alts.length;a++){const s=align(o.expect,alts[a].transcript).ratio+(a===0?.001:0);if(s>bs){bs=s;bi=a}}return alts[bi].transcript};
 const finish=err=>{if(done)return;done=true;clearInterval(timer);REC=null;try{r.onend=null;r.onresult=null;r.onerror=null;r.stop()}catch(e){}faceState("idle");res({text:text(),err:err||""})};
 r.onresult=e=>{inter="";for(let i=e.resultIndex;i<e.results.length;i++){const tr=best(e.results[i]);if(e.results[i].isFinal){fin.push(tr.trim());lastFinal=Date.now()}else inter+=tr}last=Date.now();if(o.onText)try{o.onText(text())}catch(x){}};
 r.onerror=e=>{const c=e.error;if(c==="phrases-not-supported"&&!noPhrases){noPhrases=true;return}
  if(c==="not-allowed"||c==="service-not-allowed"){srBlocked=true;finish("denied")}else if(c==="language-not-supported")finish("lang");else if(c==="audio-capture")finish("nomic")};
 // phones end the recognition after every short pause: keep listening until the learner has really been quiet (thinking pauses are normal)
 r.onend=()=>{if(done)return;if(inter){fin.push(inter.trim());inter=""}const n=Date.now();if(over(n))return finish();if(n-t0<maxMs&&restarts++<8){try{r.start()}catch(e){finish(text()?"":"nomic")}}else finish()};
 timer=setInterval(()=>{const n=Date.now();if(over(n)||n-t0>maxMs)finish()},120);
 REC={stop:()=>finish()};faceState("listening");try{r.start()}catch(e){finish("nomic")}})}

/* ================= adapting to the learner =================
   Three loops keep every learner at the edge of what they can do (Vygotsky's zone of proximal development; ~80 % success is the target):
   – inside a lesson: two misses in a row switch support on (hints shown, slower speech); four right in a row switch it off
   – between lessons: the results set a dial (−2 … +2) that makes the next lesson easier or harder, and say whether a goal is repeated
   – between levels: finishing a level, or clearly outgrowing it, moves the learner up; sustained difficulty offers a step back */
const SK=["listen","vocab","grammar","write","speak"];
function skillAdd(p,k,score,w){if(!(score>=0))return;const s=p.sk[k]||(p.sk[k]={v:score,n:0});const a=Math.min(.5,(w||1)*.3);s.v=s.n?s.v*(1-a)+score*a:score;s.n++}
const skillV=(p,k)=>p.sk[k]&&p.sk[k].n?p.sk[k].v:null;
function weakest(p){let w=null,wv=2;for(const k of SK){const v=skillV(p,k);if(v!==null&&v<wv){wv=v;w=k}}return wv<.72?w:null}
const DIAL={"-2":"The learner found the last lessons hard. Make this lesson clearly easier: sentences at the short end, only 6 new words, mostly recognition exercises (mc, order), a helpful hint on every gap, and reuse words the learner already met.",
 "-1":"The learner needed some help recently. Keep this lesson gentle: short sentences, 7 new words, hints on the gaps, more mc and order than translate.",
 "0":"The learner is coping well. Standard difficulty for this level.",
 "1":"The learner is doing very well. Make this lesson a little more demanding: slightly longer dialogue turns, more production (gap without giving the answer away, fix, translate) than recognition.",
 "2":"The learner finds this level easy. Stretch them towards the next level: richer vocabulary, longer turns, production exercises dominate, and let one structure of the next level appear naturally in the dialogue (without explaining it)."};
const SKEN={listen:"listening comprehension",vocab:"vocabulary",grammar:"grammar",write:"writing and spelling",speak:"speaking"};
// after a lesson: update the dial, decide whether the goal is repeated, and whether a change of level should be offered
function afterLesson(p,acc){const out={acc,pass:acc>=.7,move:"",offer:""};p.rec.push(Math.round(acc*100)/100);if(p.rec.length>6)p.rec.shift();
 const d0=p.dial;if(acc>=.9)p.dial=Math.min(2,p.dial+1);else if(acc<.6)p.dial=Math.max(-2,p.dial-1);else if(acc>=.75&&p.dial<0)p.dial++;
 out.move=p.dial>d0?"harder":p.dial<d0?"easier":"";
 const key=p.level+":"+p.unit,u=p.units[key]||(p.units[key]={n:0,best:0});u.n++;u.best=Math.max(u.best,acc);
 // a goal that was not reached is practised once more in a new situation; after the second try the course moves on and recycles the errors
 if(out.pass||u.n>=2){p.unit++;out.next=true}else out.repeat=true;
 const li=LEVELS.indexOf(p.level),last3=p.rec.slice(-3),est=p.est.slice(-3);
 if(p.unit>=8){if(li<LEVELS.length-1){p.level=LEVELS[li+1];p.unit=0;p.dial=Math.min(p.dial,0);p.rec=[];out.levelUp=p.level}else p.unit=7}
 else if(li<LEVELS.length-1&&last3.length===3&&last3.every(x=>x>=.9)&&p.dial===2&&est.filter(x=>LEVELS.indexOf(x)>li).length>=2)out.offer="up";
 else if(li>0&&last3.length===3&&last3.every(x=>x<.55)&&p.dial===-2)out.offer="down";
 p.lv0=false;return out}
function setLevel(p,lv){p.level=lv;p.unit=0;p.dial=0;p.rec=[];p.est=[];p.next=null;p.lv0=false}
// how the learner copes in a conversation, turn by turn
function copeNote(k){const c=k.cope.slice(-3);if(c.length<2)return"";const hard=c.filter(x=>x==="hard").length,easy=c.filter(x=>x==="easy").length;
 if(hard>=2)return"ADAPT NOW: the learner is struggling. Use very short, simple sentences, speak about concrete things, and ask yes/no or either-or questions.";
 if(easy>=2)return"ADAPT NOW: the learner copes easily. Raise the level a little: ask open questions, ask for reasons and details, use slightly richer language.";return""}

/* ================= Claude ================= */
const hasKey=()=>{try{return !STANDALONE||!!plKey()}catch(e){return true}};
async function ask(prompt,o){if(typeof sample==="undefined"||!sample)throw Object.assign(new Error("no claude"),{code:"no_key"});return sample.json(prompt,o||{})}
const LVRULE={A1:"present tense, only the most common 500 words, sentences of 4–7 words, concrete everyday things, speak like to a beginner",A2:"simple past and future allowed, about 1000 common words, sentences up to 10 words",B1:"natural everyday language with some subordinate clauses, common idioms made clear by context",B2:"natural, nuanced language with idiomatic expressions and varied structures"};
const WLEN={A1:[8,"2–3 short sentences"],A2:[20,"4–5 sentences"],B1:[45,"a short paragraph of about 60 words"],B2:[80,"a structured text of about 110 words"]};
const who=p=>`${p.name}, ${p.kid?"a child of about 11–13 in Switzerland":"an adult"}; native language ${LNEN[p.from]}; learning ${VARN[p.to][va(p)]}; CEFR level ${p.level}${p.lv0&&p.level==="A1"?" (complete beginner)":""}${p.why?"; learns for: "+p.why:""}${p.interests?"; interests: "+p.interests:""}`;
const state=p=>{const sk=SK.map(k=>skillV(p,k)===null?"":SKEN[k]+" "+Math.round(skillV(p,k)*100)+"%").filter(Boolean).join(", "),w=weakest(p);
 return `ADAPTATION: ${DIAL[String(p.dial)]}${sk?` Success so far: ${sk}.`:""}${w?` Weakest area: ${SKEN[w]} – give it extra, well-supported practice in this lesson.`:""}`};
const EXTYPES=(ui,tg)=>`{"type":"mc","q":"<${tg} sentence with ___>","opts":["","",""],"a":<index of the only correct option>,"why":"<${ui}, one sentence>"}
{"type":"gap","q":"<${tg} sentence with ___>","a":["<answer>","<other accepted answer, if any>"],"hint":"<${ui}: the base form or the meaning of the missing word>","why":"<${ui}, one sentence>"}
{"type":"order","a":"<correct ${tg} sentence of 4–8 words>","n":"<${ui} meaning>"}
{"type":"fix","q":"<${tg} sentence with exactly ONE typical learner error in the lesson's grammar>","a":["<the corrected sentence>"],"why":"<${ui}: what was wrong>"}
{"type":"translate","n":"<${ui} sentence>","a":["<${tg} model answer>","<alternative>"],"why":"<${ui}: the point to watch>"}
Rules: in "mc" exactly one option is correct and its position varies; in "gap" the blank is written ___ and only the given answers fit; in "fix" every word except the error stays the same.`;
function lessonPrompt(p){const ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)],lv=p.level,u=p.unit,nEx=p.mins<=5?5:p.mins<=10?7:p.mins<=15?9:11;
 const known=(p.srs||[]).slice(-40).map(x=>x.t).join("; "),weak=(p.errs||[]).slice(-6).map(x=>x.better+(x.why?" ("+x.why+")":"")).join(" | "),times=((p.units||{})[lv+":"+u]||{}).n||0;
 return `You are an expert ${tg} teacher writing one lesson for a self-study app in which a tutor speaks with the learner. The lesson trains all skills: listening, vocabulary, grammar, writing and speaking.
LEARNER: ${who(p)}.
UNIT ${u+1} of 8 at ${lv}: "${UNITS[lv][u][3]}". Grammar focus of this unit: ${GRAM[p.to][lv][u]}. Take the ONE structure from it that is most useful for the unit's goal as this lesson's grammar point.${times?` The learner has done this unit ${times} time(s) before without reaching the goal: use a NEW situation, new sentences and new exercises on the same goal, and explain the grammar from a different angle.`:""}
${state(p)}
${known?`Words already met (reuse some naturally, do not present them as new): ${known}.`:""}
${weak?`Earlier mistakes to recycle gently inside the exercises: ${weak}.`:""}
PRINCIPLES: understandable input slightly above the learner's level; high-frequency words; every dialogue line must be reusable in real life; exactly one grammar point, explained briefly and concretely with a clear pattern, contrasted with ${ui} where that helps; the exercises practise what the dialogue and the grammar introduced, going from recognising to producing; all ${tg} must be correct, natural ${vn} at ${lv}: ${LVRULE[lv]}. ${p.kid?"Topics, names and humour a 12-year-old enjoys; nothing about romance, alcohol, violence or frightening things.":"Adult everyday, travel and work situations."}
Explanations, translations, questions about the text, hints and reasons are written in ${ui}. The material to learn is written in ${tg}.
Return JSON in exactly this shape (no markdown, no comments):
{"title":"<lesson title in ${ui}>","goal":"<one can-do phrase in ${ui} that completes the sentence 'After this lesson you can …'>",
"dialogue":{"scene":"<one sentence in ${ui}: who is talking, where>","lines":[{"who":"<first name>","t":"<${tg}>","n":"<${ui}>"}]},
"check":[{"q":"<question about the dialogue, in ${ui}>","opts":["<${ui}>","<${ui}>","<${ui}>"],"a":0}],
"vocab":[{"t":"<${tg} word or chunk; nouns with their article>","n":"<${ui}>","ex":"<short ${tg} example sentence>"}],
"grammar":{"title":"<${ui}>","explain":"<2–4 short sentences in ${ui}>","pattern":[["<${ui} label or ${tg} form>","<${tg} form>"]],"examples":[{"t":"<${tg}>","n":"<${ui}>"}],"tip":"<one memory hook in ${ui}>"},
"exercises":[<the exercise objects described below>],
"write":{"task":"<${ui}: a small real-life writing task that uses this lesson's language, e.g. a message, a note, a short description>","model":"<a good ${tg} answer: ${WLEN[lv][1]}>"},
"shadow":[{"t":"<${tg} sentence from the lesson, 4–9 words>","n":"<${ui}>"}],
"roleplay":{"scene":"<${ui}: the situation, who the learner is, who the tutor plays>","goals":["<${ui}>","<${ui}>","<${ui}>"],"phrases":[{"t":"<${tg}>","n":"<${ui}>"}],"opener":"<the tutor's first line in ${tg}; it ends with a question>"}}
Sizes: dialogue 6–8 short turns between two speakers; check 2 questions with exactly one correct option whose position varies; vocab 6–10 items as the adaptation note says (default 8); grammar "pattern" is a small table of 3–6 rows with 2 columns that shows the forms at a glance; grammar 3 examples; shadow 3 sentences; roleplay 3 goals and 4 phrases; exercises exactly ${nEx}, ordered from easy to hard, at least ${Math.max(3,Math.round(nEx*.6))} of them on the grammar point, using these types (each type at least once):
${EXTYPES(ui,tg)}`}
function fixEx(list){const S_=x=>typeof x==="string"?x.trim():"",A=x=>Array.isArray(x)?x:[],out=[];
 for(const x of A(list)){const ty=S_(x&&x.type);
  if(ty==="mc"){const opts=A(x.opts).map(S_).filter(Boolean),a=+x.a|0;if(S_(x.q)&&opts.length>=2&&a>=0&&a<opts.length&&new Set(opts.map(norm)).size===opts.length)out.push({type:"mc",q:S_(x.q),opts,a,why:S_(x.why),lv:S_(x.lv)})}
  else if(ty==="gap"){const a=A(x.a).map(S_).filter(Boolean);if(S_(x.q).includes("___")&&a.length)out.push({type:"gap",q:S_(x.q).replace(/_{3,}/g,"___"),a,hint:S_(x.hint),why:S_(x.why)})}
  else if(ty==="order"){const a=S_(x.a),w=a.replace(/[.!?…]+$/,"").split(/\s+/).filter(Boolean);if(w.length>=3&&w.length<=10)out.push({type:"order",a,n:S_(x.n),w})}
  else if(ty==="fix"){const a=A(x.a).map(S_).filter(Boolean);if(S_(x.q)&&a.length&&!a.some(y=>norm(y)===norm(x.q)))out.push({type:"fix",q:S_(x.q),a,why:S_(x.why)})}
  else if(ty==="translate"){const a=A(x.a).map(S_).filter(Boolean);if(S_(x.n)&&a.length)out.push({type:"translate",n:S_(x.n),a,why:S_(x.why)})}}
 return out}
function fixLesson(j){if(!j||typeof j!=="object")return null;const S_=x=>typeof x==="string"?x.trim():"",A=x=>Array.isArray(x)?x:[];
 const d=j.dialogue||{},g=j.grammar||{},rp=j.roleplay||{},w=j.write||{},L={title:S_(j.title),goal:S_(j.goal),dialogue:{scene:S_(d.scene),lines:A(d.lines).map(x=>({who:S_(x.who),t:S_(x.t),n:S_(x.n)})).filter(x=>x.t)},
  check:A(j.check).map(x=>({type:"mc",q:S_(x.q),opts:A(x.opts).map(S_).filter(Boolean),a:+x.a|0})).filter(x=>x.q&&x.opts.length>=2&&x.a>=0&&x.a<x.opts.length),
  vocab:A(j.vocab).map(x=>({t:S_(x.t),n:S_(x.n),ex:S_(x.ex)})).filter(x=>x.t&&x.n),
  grammar:{title:S_(g.title),explain:S_(g.explain),pattern:A(g.pattern).map(r=>A(r).map(S_).slice(0,3)).filter(r=>r.length>=2&&r[0]).slice(0,7),examples:A(g.examples).map(x=>({t:S_(x.t),n:S_(x.n)})).filter(x=>x.t),tip:S_(g.tip)},
  exercises:fixEx(j.exercises),write:{task:S_(w.task),model:S_(w.model)},shadow:A(j.shadow).map(x=>({t:S_(x.t),n:S_(x.n)})).filter(x=>x.t).slice(0,4),
  roleplay:{scene:S_(rp.scene),goals:A(rp.goals).map(S_).filter(Boolean),phrases:A(rp.phrases).map(x=>({t:S_(x.t),n:S_(x.n)})).filter(x=>x.t),opener:S_(rp.opener)}};
 return L.dialogue.lines.length>=3&&L.exercises.length>=3&&L.vocab.length>=3?L:null}
// one lesson is always being prepared ahead; the same request is never sent twice
function prepare(p){const key=lessonKey(p)+":"+p.dial;if(p.next&&p.next.key===key&&p.next.les)return Promise.resolve(p.next.les);if(TU.gen[p.id]&&TU.gen[p.id].key===key)return TU.gen[p.id].pr;
 const pr=(async()=>{let last;for(let i=0;i<2;i++){try{const L=fixLesson(await ask(lessonPrompt(p),{maxTokens:8000}));if(L){p.next={key,les:L,at:Date.now()};keep();return L}last=Object.assign(new Error("bad lesson"),{code:"invalid_json"})}catch(e){last=e;if(e&&(e.code==="no_key"||e.code==="bad_key"))break}}throw last})();
 TU.gen[p.id]={key,pr};pr.then(()=>{},()=>{}).then(()=>{if(TU.gen[p.id]&&TU.gen[p.id].pr===pr)delete TU.gen[p.id]});return pr}
/* ---- placement: twelve graded questions, three per level; the first level that is not yet secure is where the course starts ---- */
function placePrompt(p){const ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)];
 return `Write a short placement test for a learner of ${vn} whose native language is ${ui}${p.kid?" (a child of about 12: child-friendly content)":""}. 12 multiple-choice items: exactly 3 for each CEFR level A1, A2, B1, B2, in this order. Each item is one ${tg} sentence with a gap ___ and 4 options in ${tg}; exactly one option is correct, and its position varies. Within a level, test two typical grammar structures and one typical word or expression of that level; distractors are typical learner errors. A learner at a lower level must not be able to guess the answer from the sentence.
Return JSON only: {"items":[{"lv":"A1","q":"<${tg} sentence with ___>","opts":["","","",""],"a":0}]}`}
function fixPlace(j){const it=fixEx((j&&j.items||[]).map(x=>Object.assign({},x,{type:"mc"}))).filter(x=>LEVELS.includes(x.lv)&&x.q.includes("___"));const by={};it.forEach(x=>(by[x.lv]=by[x.lv]||[]).push(x));return LEVELS.every(l=>(by[l]||[]).length>=2)?by:null}
/* ---- writing: a short text, corrected and explained ---- */
function writePrompt(p,task,text){const ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)];
 return `You are Lena, a kind and exact ${tg} teacher. Correct this short text by ${who(p)}.
TASK (given in ${ui}): ${task}
THE LEARNER WROTE: """${text}"""
Correct into natural ${vn}, changing as little as possible and keeping the learner's ideas and level. List every real error (spelling including accents and capital letters, grammar, word order, word choice); do not list matters of taste. Explanations in ${ui}, short and concrete, naming the rule. Praise something specific the learner did well (effort, a good structure, a good word), never talent.
Return JSON only: {"corrected":"<the whole corrected text>","fixes":[{"orig":"<the exact wrong word(s) as written by the learner>","better":"<the correct form>","type":"sp|gr|wo|vo","why":"<${ui}, at most 16 words>"}],"strong":"<${ui}: one specific thing done well>","tip":"<${ui}: the one thing to practise next>","score":{"content":0-3,"grammar":0-3,"vocab":0-3,"spelling":0-3},"cefr":"<A1|A2|B1|B2: the writing level shown>","ontask":true|false}
"type": sp = spelling, gr = grammar, wo = word order, vo = word choice. At most 8 fixes, the most useful first. If the text is not in ${tg} or not about the task, set "ontask" to false and explain kindly in "tip".`}
/* ---- grammar practice on one rule the learner has met ---- */
function drillPrompt(p,g){const ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)],weak=(p.errs||[]).slice(-5).map(x=>x.better).join(" | ");
 return `You are an expert ${tg} teacher. Write 8 fresh grammar exercises for ${who(p)}.
GRAMMAR POINT: ${g.title} – ${g.explain}${g.rule?" ("+g.rule+")":""}
${state(p)}${weak?`\nEarlier mistakes of this learner (recycle where they fit): ${weak}.`:""}
All ${tg} is correct, natural ${vn} at ${p.level}: ${LVRULE[p.level]}. New sentences from everyday life${p.kid?" of a 12-year-old":""}; ordered from easy to hard; reasons and hints in ${ui}. Use these types, each at least once:
${EXTYPES(ui,tg)}
Return JSON only: {"exercises":[ ... 8 items ... ]}`}

/* ---- conversation ---- */
function turnPrompt(p,k){const ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)],lv=p.level;
 const hist=k.hist.map(h=>(h.who==="t"?"Lena: ":p.name+": ")+h.text).join("\n")||"(nothing yet – you start)";
 return `You are Lena, a warm, patient ${tg} tutor in a spoken conversation with ${who(p)}.
${k.mode==="role"?`ROLE-PLAY: ${k.scene}\nWhat the learner should manage: ${k.goals.join("; ")}.${k.phrases.length?"\nPhrases from today's lesson: "+k.phrases.map(x=>x.t).join(" | "):""}`:`FREE CONVERSATION about: ${k.topic}. Be curious about the learner's own life and opinions.`}
HOW YOU SPEAK: only ${vn}; at ${lv}: ${LVRULE[lv]}. One or two short sentences, then exactly one question or prompt that keeps the learner talking. React to the content of what the learner said first (you are a person, not a marking machine). ${k.mode==="role"?"Stay in your role.":""}
${copeNote(k)}
CORRECTING: the learner's messages come from speech recognition, so ignore punctuation, capital letters and obvious recognition slips. If the last message contains an error that matters at ${lv}, give at most ONE correction in "fix" (the most useful one) and use the correct form naturally in your reply. If it was fine or only slightly unusual, "fix" is null. If the learner is stuck, silent, or answers in ${ui}, ask an easier question.
After ${k.max} learner turns, or when the goals are reached, close the conversation warmly in ${tg} (no further question) and set "done" to true.
CONVERSATION SO FAR:
${hist}
Return JSON only: {"reply":"<${tg}>","tr":"<${ui} translation of reply>","fix":null or {"better":"<the learner's last sentence in correct ${tg}>","why":"<${ui}, at most 14 words>"},"hint":"<what the learner could answer next: one ${tg} sentence of 3–8 words at ${lv}>","cope":"<how the learner coped in the last message: hard|ok|easy>","done":false}`}
function feedbackPrompt(p,k){const ui=LNEN[p.from],tg=LNEN[p.to];
 return `You are Lena, a ${tg} tutor. Give ${who(p)} feedback on this conversation. Be specific and kind; praise effort, strategies and concrete things said, never talent.
CONVERSATION:\n${k.hist.map(h=>(h.who==="t"?"Lena: ":p.name+": ")+h.text).join("\n")}
Return JSON only: {"msg":"<one warm sentence in ${ui}>","strong":["<${ui}: a concrete thing that went well>","<${ui}>"],"focus":[{"said":"<what the learner said>","better":"<correct ${tg}>","why":"<${ui}, short>"}],"phrases":[{"t":"<useful ${tg} phrase for next time>","n":"<${ui}>"}],"cefr":"<A1|A2|B1|B2: the speaking level shown>"}
At most 2 items in "focus" (only real errors; empty list if none) and at most 3 in "phrases".`}
function judgePrompt(p,x,ans){const ui=LNEN[p.from],tg=LNEN[p.to];
 return `A learner of ${tg} (level ${p.level}, native ${ui}) was asked to say in ${tg}: "${x.n}". Model answers: ${x.a.map(a=>'"'+a+'"').join(" / ")}. The learner answered: "${ans}" (ignore punctuation and a missing capital letter at the start).
Is the learner's answer correct ${tg} with the same meaning? Other correct wordings count as correct; spelling mistakes do not. Return JSON only: {"ok":true|false,"better":"<the best correct version closest to the learner's attempt>","why":"<${ui}, one short sentence: what to change, or empty if ok>"}`}

/* ================= spaced repetition of the words (Leitner boxes: 1, 2, 4, 8, 16, 35 days) ================= */
const BOX=[0,1,2,4,8,16,35];
function srsAdd(p,items){const have=new Set((p.srs||[]).map(x=>norm(x.t)));for(const v of items){if(!v.t||!v.n||have.has(norm(v.t)))continue;p.srs.push({t:v.t,n:v.n,ex:v.ex||"",box:1,due:Date.now()+DAY*.8});have.add(norm(v.t))}if(p.srs.length>400)p.srs=p.srs.slice(-400)}
const srsDue=p=>(p.srs||[]).filter(x=>x.due<=Date.now()).sort((a,b)=>a.due-b.due);
function srsMark(x,ok){x.box=ok?Math.min(BOX.length-1,(x.box||1)+1):1;x.due=Date.now()+(ok?BOX[x.box]*DAY:6e5)}
function errAdd(p,list){for(const e of list){if(!e||!e.better)continue;p.errs.push({better:String(e.better).slice(0,160),why:String(e.why||"").slice(0,120)})}if(p.errs.length>24)p.errs=p.errs.slice(-24)}
// points for the savings goal: only for a child's profile, with a daily ceiling
function reward(p,pts){if(!p.kid||!(pts>0))return 0;const k=dayKey();if(p.day.k!==k)p.day={k,pts:0};const n=Math.max(0,Math.min(pts,120-p.day.pts));if(!n)return 0;p.day.pts+=n;try{S.coins+=n;save();if(typeof renderHud==="function")renderHud()}catch(e){}return n}

window.__TU_CORE={TU,store,keep,P,t,lvI,va,unitTitle,lessonKey,touchStreak,mk,esc,uid,pick,shuf,sleep,dayKey,DAY,BASE,norm,words,same,matchAny,align,fold,
 faceLoad,faceState,getFace:()=>FACE,viewOn,say,sayLine,line,stopSay,setSub,warm,warmLines,flow,prep,speed,liveOK,codeOf,listen,stopListen,micOK,micDenied:()=>srBlocked,hasKey,ask,prepare,
 placePrompt,fixPlace,writePrompt,drillPrompt,fixEx,turnPrompt,feedbackPrompt,judgePrompt,WLEN,SK,skillAdd,skillV,afterLesson,setLevel,srsAdd,srsDue,srsMark,errAdd,reward,$};
})();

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
// the language the app itself is set to (German, French or English): what a new learner most likely speaks
const appL=()=>{try{const l=typeof I18N!=="undefined"?I18N.lang():"de";return UI[l]?l:"de"}catch(e){return"de"}};
function mk(name,kid){const from=appL(),to=kid?(from==="fr"?"de":"fr"):(from==="en"?"de":"en");return{id:uid(),name:name||"",kid:!!kid,from,to,va:"",level:"A1",lv0:true,setup:false,placed:false,why:"",interests:"",mins:kid?10:15,unit:0,units:{},srs:[],errs:[],gr:[],sk:{},dial:0,hs:0,rec:[],est:[],streak:0,last:"",lessons:0,next:null,slow:false,pace:1,mute:false,day:{k:"",pts:0}}}
// German is written the Swiss way in this app (ss, never ß). Lessons, words and notes that were stored before every new lesson
// was checked for it are set right once. (Only where German is the learner's own language: the language learned then has no ß.)
const deSS=o=>{if(typeof o==="string")return o.replace(/ß/g,"ss");if(Array.isArray(o)){for(let i=0;i<o.length;i++)o[i]=deSS(o[i])}else if(o&&typeof o==="object"){for(const k in o)o[k]=deSS(o[k])}return o};
function fixP(p){if(p.pace!==1){p.pace=1;p.slow=false}const d=mk();for(const k in d)if(p[k]===undefined)p[k]=d[k];if(p.ss!==1&&p.from==="de"&&p.to!=="de"){try{deSS(p.next);deSS(p.srs);deSS(p.gr);deSS(p.errs)}catch(e){}p.ss=1}return p}
function store(){if(!S.tutor||!Array.isArray(S.tutor.profiles)){const has=S.name&&S.name!=="Spieler";S.tutor={v:1,cur:null,profiles:has?[mk(S.name,!(typeof FAM!=="undefined"&&FAM.role()==="eltern"))]:[]}}S.tutor.profiles.forEach(fixP);return S.tutor}
const keep=()=>{try{save()}catch(e){}};
const P=()=>TU.P;
/* ---- the tutors: a woman and a man. Each person chooses one (kept with that person's courses); the face, the voice,
   the name in every text and the words a tutor uses about herself or himself follow the choice ---- */
const TUTORS={lena:{id:"lena",name:"Lena",g:"f",voice:"F3",dir:"lena/",still:"lena.jpg",v:"4"},leo:{id:"leo",name:"Leo",g:"m",voice:"M4",dir:"leo/",still:"leo.jpg",v:"1"}};
const tutorId=()=>{try{const s=S.tutor;return s&&TUTORS[s.who]?s.who:"lena"}catch(e){return"lena"}};
const tutor=()=>TUTORS[tutorId()];
// a text that depends on the tutor: {f, m} = said of a woman or of a man; {T} = the tutor's name
const tx=v=>{const tu=tutor();if(v&&typeof v==="object"&&!Array.isArray(v)&&("f" in v||"m" in v))v=v[tu.g]!==undefined?v[tu.g]:v.f;return typeof v==="string"?v.replace(/\{T\}/g,tu.name):v};
const t=k=>{const p=TU.edit||TU.P,l=UI[(p&&p.from)||appL()]||UI.de;return tx(l[k]!==undefined?l[k]:UI.de[k])};
const lvI=p=>LEVELS.indexOf((p||P()).level);
// texts that depend on a number ("1 Lektion", "2 Lektionen"; French counts 0 as one), labels before a colon, quotation marks
const uiLang=()=>{const p=TU.edit||TU.P;return (p&&p.from)||appL()};
const tnL=(l,k,n)=>{const f=(UI[l]||UI.de)[k];return String(f[(l==="fr"?n<2:n===1)?0:1]).replace("{n}",n)};
const tn=(k,n)=>tnL(uiLang(),k,n);
const lbl=k=>t(k)+(uiLang()==="fr"?"\u00a0:":":");
const quo=s=>{const q=t("quote");return q[0]+s+q[1]};
// Lena's fixed lines in the variant that is being learned (Brazilian Portuguese has its own)
const sayOf=(l,p)=>SAY[l==="pt"&&p&&p.to==="pt"&&(p.va||"")==="br"?"pt-br":l];
/* ---- what Claude writes is tidied by rule before it is shown: Swiss spelling (ss, never ß) in German explanations and in
   German as learned in the Swiss variant; French spacing before ? ! : ; and inside « »; no leftover formatting marks ---- */
const frSp=s=>s.replace(/ ([?!:;»])/g,"\u00a0$1").replace(/« /g,"«\u00a0");
const tidy=s=>String(s==null?"":s).replace(/\*\*|`/g,"").replace(/[ \t]+/g," ").trim();
const natT=(p,s)=>{s=tidy(s);if(p.from==="de")s=s.replace(/ß/g,"ss");if(p.from==="fr")s=frSp(s);return s};
const tgT=(p,s)=>{s=tidy(s);if(p.to==="de"&&(p.va||"ch")==="ch")s=s.replace(/ß/g,"ss");if(p.to==="fr")s=frSp(s);return s};
const mixT=(p,s)=>{s=tidy(s);if(p.from==="de"||(p.to==="de"&&(p.va||"ch")==="ch"))s=s.replace(/ß/g,"ss");return s};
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
let faceOf="",faceRO=null;
function faceLoad(){const tu=tutor();if(faceP&&faceOf===tu.id)return faceP;const cv=$("tuCanvas");if(!cv)return Promise.resolve(null);
 if(FACE){try{FACE.dispose()}catch(e){}FACE=null;const st=$("tuStage");if(st)st.classList.remove("live")}faceOf=tu.id;
 const mine=faceP=(async()=>{try{const m=await import(BASE+"face.js?v=4");const f=new m.TutorFace(cv);await f.load(BASE+tu.dir+"?v="+tu.v);if(faceP!==mine){f.dispose();return null}FACE=f;FMOD=m;const st=$("tuStage");if(st)st.classList.add("live");
   if(!faceRO){try{faceRO=new ResizeObserver(()=>{if(FACE)FACE.resize()});faceRO.observe(cv)}catch(e){}}return f}catch(e){if(faceP===mine)FACE=null;return null}})();
 return faceP}
// the learner picks the other tutor: face, still picture, voice and prepared sentences change at once
function setTutor(id){if(!TUTORS[id]||id===tutorId())return false;stopSay();store().who=id;keep();READY.clear();const im=document.querySelector("#tuStage .tu-still");if(im)im.src=BASE+TUTORS[id].still+"?v="+TUTORS[id].v;faceLoad();return true}
function faceState(s){if(FACE)FACE.setState(s);const el=$("tuStage");if(el)el.dataset.state=s}
window.addEventListener("resize",()=>{if(FACE)FACE.resize()});
document.addEventListener("visibilitychange",()=>{if(FACE)FACE.pause(document.visibilityState!=="visible"||!viewOn())});
const viewOn=()=>{const v=$("v-tutor");return !!(v&&v.classList.contains("on"))};

/* ================= the tutor's voice: the PokeLearn voice on the device (same model as the dictations) – a woman's voice for Lena, a man's for Leo ================= */
const PAD=.12;
let sayTok=0,curCtl=null;
const liveOK=()=>{try{return typeof LIVE!=="undefined"&&LIVE.ok()}catch(e){return false}};
// Everything is spoken at its natural pace; the tortoise slows the new language down when the learner asks for it. (Slowing down was the
// normal setting at first. It stretched every recording and took away what makes the voice sound natural: fixP switches it off once.)
function speed(p,lang){p=p||P()||{};if(p.slow!==true||lang&&lang===p.from&&lang!==p.to)return 1;const i=Math.max(0,LEVELS.indexOf(p.level));return i<=0?.82:i===1?.86:.9}
function setSub(text,tr){const el=$("tuSub");if(!el)return;if(!text){el.hidden=true;el.innerHTML="";return}el.hidden=false;el.classList.toggle("long",(String(text).length+(tr?String(tr).length:0))>64);el.innerHTML=`<span>${esc(text)}</span>${tr?`<small>${esc(tr)}</small>`:""}`}
function stopSay(){sayTok++;try{if(curCtl&&curCtl.stop)curCtl.stop()}catch(e){}curCtl=null;try{if(typeof PEL!=="undefined"&&PEL&&!PEL.paused)PEL.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}if(FACE)FACE.stopSpeaking();faceState("idle")}
const splitSay=text=>{const out=[];String(text).replace(/\s+/g," ").trim().split(/(?<=[.!?…])\s+/).forEach(s=>{if(!s)return;if(out.length&&(out[out.length-1].length<28||s.length<14))out[out.length-1]+=" "+s;else out.push(s)});return out.length?out:[String(text)]};
// a stand-in loudness curve for the device voice (its sound cannot be read): syllables at a normal pace
function fakePcm(text,rate){const sr=1000,dur=Math.max(.5,text.length/(15*(rate||1))),a=new Float32Array(Math.floor(dur*sr));for(let i=0;i<a.length;i++){const s=i/sr;a[i]=(.06+.05*Math.sin(s*31)+.03*Math.sin(s*77))*(Math.sin(s*Math.PI*2*4.2)>-.6?1:.05)}return{a,sr,dur}}
function devVoice(lang,code){try{const vs=speechSynthesis.getVoices().filter(v=>v.lang&&v.lang.toLowerCase().startsWith(lang));if(!vs.length)return null;
  const fem=/female|frau|femme|mulher|anna|petra|audrey|amelie|amélie|marie|joana|catarina|luciana|fernanda|samantha|serena|kate|karen|moira|helena|sara|ellen|flo|sandy|shelley|google/i,c=code.toLowerCase();
  const mal=/\bmale|mann|homme|homem|markus|yannick|viktor|martin|thomas|jacques|daniel|nicolas|joaquim|felipe|luciano|diogo|aaron|arthur|gordon|oliver|fred|alex|tom\b|reed|rocko|eddy|grandpa/i,want=tutor().g==="m"?v=>mal.test(v.name)&&!fem.test(v.name):v=>fem.test(v.name);
  return vs.find(v=>v.lang.toLowerCase()===c&&want(v))||vs.find(want)||vs.find(v=>v.lang.toLowerCase()===c)||vs[0]}catch(e){return null}}
function devSpeak(text,lang,code,rate){return new Promise(res=>{try{if(!("speechSynthesis" in window))return res("none");const u=new SpeechSynthesisUtterance(text);const v=devVoice(lang,code);if(v)u.voice=v;u.lang=v?v.lang:code;u.rate=rate;let done=false;const fin=r=>{if(done)return;done=true;clearTimeout(to);res(r)};u.onend=()=>fin("ok");u.onerror=()=>fin("err");const to=setTimeout(()=>fin("ok"),window.__TU_FAST?30:text.length*120/rate+4000);speechSynthesis.speak(u)}catch(e){res("err")}})}
const codeOf=(lang,p)=>{p=p||P()||{};const m=SRCODE[lang]||{};return m[lang===p.to?va(p):Object.keys(m)[0]]||Object.values(m)[0]||lang};
/* ---- a natural flow of speech ----
   The voice is computed on the device and needs about as long as the sentence lasts. So that she does not stop to "think"
   between sentences: (1) everything that can be known ahead is computed ahead, (2) a long sentence is cut at a comma into
   pieces of similar length, so the next piece is ready while the current one is heard, (3) pieces that are ready are joined
   and played in one go, (4) the sound shaping is done ahead too, and (5) the waiting dots only show after half a second. */
function flow(text){const out=[];for(const s of splitSay(text)){if(s.length>46){const m=[...s.matchAll(/[,;:–—]\s+/g)].map(x=>x.index+x[0].length).filter(k=>k>=14&&s.length-k>=14);
   if(m.length){const mid=s.length/2,k=m.reduce((a,b)=>Math.abs(b-mid)<Math.abs(a-mid)?b:a);out.push(s.slice(0,k).trim(),s.slice(k).trim());continue}}out.push(s)}return out}
/* ---- made ahead, kept on the device ----
   BANK holds finished sentences, ready to play (with the sound shaping done). What belongs to a lesson is also written to
   IndexedDB ("pokelearn-say"), so a lesson prepared earlier speaks at once after the app was closed – nothing is computed twice.
   In memory only the last 16 MB stay (a phone has little to spare next to the voice model); the rest is read from the device
   when it is spoken, which takes a few milliseconds. Kept: at most 50 MB and 30 days, the oldest go first. The key is language | voice | speed | text – the same for making
   ahead and for speaking (until 20 Dec the two used different speeds, so nothing made ahead was ever found). */
const BANK=new Map(),WANT=new Set(),GOT=new Set(),BANK_MEM=16e6,KEEP_MAX=50e6,KEEP_DAYS=30;let bankN=0,keptP=null,dbP=null;
const bkey=(text,lang,sp,vo)=>lang+"|"+vo+"|"+Math.round(sp*100)/100+"|"+text;
const rq=r=>new Promise(res=>{r.onsuccess=()=>res(r.result);r.onerror=()=>res(undefined)});
function sdb(){return dbP||(dbP=new Promise(res=>{try{const r=indexedDB.open("pokelearn-say",1);r.onupgradeneeded=()=>{const d=r.result;for(const n of ["a","m"])if(!d.objectStoreNames.contains(n))d.createObjectStore(n)};r.onsuccess=()=>res(r.result);r.onerror=()=>res(null);r.onblocked=()=>res(null)}catch(e){res(null)}}))}
// what lies on the device: key → [bytes, time]. Read once; old and surplus sentences are removed on the way.
function kept(){return keptP||(keptP=(async()=>{const m=new Map(),d=await sdb();if(!d)return m;
 try{const st=d.transaction("m").objectStore("m"),[ks,vs]=await Promise.all([rq(st.getAllKeys()),rq(st.getAll())]);(ks||[]).forEach((k,i)=>{if(Array.isArray(vs[i]))m.set(k,vs[i])})}catch(e){}
 keptTrim(m,d);return m})())}
function keptTrim(m,d){try{const now=Date.now(),gone=[];let sum=0;for(const [k,v] of [...m].sort((a,b)=>b[1][1]-a[1][1])){if(now-v[1]>KEEP_DAYS*864e5||sum+v[0]>KEEP_MAX){gone.push(k);m.delete(k)}else sum+=v[0]}
 m.sum=sum;if(gone.length){const tx=d.transaction(["a","m"],"readwrite");gone.forEach(k=>{tx.objectStore("a").delete(k);tx.objectStore("m").delete(k)})}}catch(e){}}
function bankMem(k,e){if(BANK.has(k))return;BANK.set(k,e);bankN+=e.a.length*4;while(bankN>BANK_MEM&&BANK.size>1){const f=BANK.keys().next().value;bankN-=BANK.get(f).a.length*4;BANK.delete(f)}}
async function bankGet(k){const h=BANK.get(k);if(h)return h;const K=await kept();if(!K.has(k))return null;const d=await sdb();if(!d)return null;
 try{const v=await rq(d.transaction("a").objectStore("a").get(k));if(!v||!v.p){K.delete(k);return null}const i=new Int16Array(v.p),a=new Float32Array(i.length);for(let n=0;n<i.length;n++)a[n]=i[n]/32767;const e={a,sr:v.sr};bankMem(k,e);return e}catch(e){return null}}
async function bankPut(k,a,sr,keepIt){bankMem(k,{a,sr});if(!keepIt)return;const K=await kept(),d=await sdb();if(!d||K.has(k))return;
 try{const i=new Int16Array(a.length);for(let n=0;n<a.length;n++){const v=a[n];i[n]=v>=1?32767:v<=-1?-32767:Math.round(v*32767)}const meta=[i.byteLength,Date.now()],tx=d.transaction(["a","m"],"readwrite");tx.objectStore("a").put({p:i.buffer,sr},k);tx.objectStore("m").put(meta,k);K.set(k,meta);K.sum=(K.sum||0)+meta[0];if(K.sum>KEEP_MAX)keptTrim(K,d)}catch(e){}}
// a sentence the voice made ahead arrives: shape the sound once, keep it
let madeOn=false;function bankWire(){if(madeOn||!liveOK()||!LIVE.onMade)return;madeOn=true;LIVE.onMade(m=>{try{const k=bkey(m.text,m.lang,m.speed,m.voice);if(BANK.has(k)||GOT.has(k)||!m.audio||!m.audio.length)return;const sr=m.sr||24000,fin=()=>GOT.delete(k);GOT.add(k);voiceFx(m.audio,sr).then(fx=>bankPut(k,fx,sr,true),()=>bankPut(k,m.audio,sr,true)).then(fin,fin);if(TU.onMade)try{TU.onMade(k)}catch(e){}}catch(e){}})}
/* ---- two languages in one sentence ----
   «Mit "ser" sagst du, wer jemand ist»: the explanation is in the learner's own language, the examples in it are in the new one.
   Every stretch is spoken in its own language, so a Portuguese word sounds Portuguese also inside a German sentence.
   The writer puts the words of the new language in quotation marks (see QUAL); which of the quoted words really belong to it, and
   words without marks in older lessons, are told apart with the words of the lesson itself. */
const QSPAN=/«\s*([^«»]+?)\s*»|„([^„“”"]+)[“”"]|“([^“”]+)”|"([^"]+)"|‹\s*([^‹›]+?)\s*›|(^|[\s(\/])['‘]([^'‘’]+)['’](?=$|[\s.,;:!?)\/])/g;
// everyday words of the four languages that are never taken for a word of the other one
const COMMON={de:"aber alle allein als also alt am an andere auch auf aus bald bei beide beim bin bis bist bitte brauchst da dabei damit dann das dass dein deine dem den denn der des dich die dies diese dieser dieses dir doch dort du durch ein eine einem einen einer eines er erst es etwas euch falls fast form für ganz gern gibt gross grosse gut hast hat heisst hier hin ich ihm ihn ihr ihre im immer in ist ja jede jeder jedes jetzt kann kannst kein keine klein kommt lang lerne machst mal man mehr mein meist mich mir mit muss musst nach nämlich neu nicht nichts nie nimmst noch nun nur ob oben oder ohne orte paar passt plus sagen sagst sagt satz sehr sein seine selbst sich sie sind so soll sondern statt steht stets tag total tun über um und uns unter viel vom von vor war was weg weil wenn wer werden wie wir wird wo wort zu zum zur zwei",
 fr:"a ai alors après as au aussi autre aux avec avoir bien bon c'est car ce ces cela cette chose comme comment dans de des deux devant dire dis dit donc du elle elles en encore est et être fait femme forme forte homme il ils je jour la le les leur lui ma mais masculin même mes moi mon mot ne nom non nos notre nous on ou où par pas petit peu plus pour quand que quel quelle qui quoi sa sans se ses si son sont sous sur ta te tes toi ton toujours tout toute tu un une utilise verbe verbes vers voir vos votre vous y",
 pt:"a ainda antes ao aos aqui as assim até bem com como da das de dela dele depois diz dizer do dois dos e ela ele eles em então entre era essa esse esta este eu faz foi forma há isso isto já lhe mais mas me mesmo meu minha muito na nas não nem no nos nós o onde os ou outra outro palavra palavras para pela pelo por porque pouco quando que quem se sem sempre ser seu sua são só também te tem teu toda todo tu tua um uma usa usas verbo verbos você",
 en:"a about after all also an and any are as at be because been before but by can come did do does don't for form from get go good had has have he her here him his how i if in into is it its just like man me mean means more most my new no not now of on one only or other our out over plus same say says see she so some such than that the their them then there these they this time to too two under up us use used verb verbs very was way we well what when where which who will with word words would you your"};
const CMN={};const common=l=>CMN[l]||(CMN[l]=new Set((COMMON[l]||"").split(" ")));
const LEXC=new WeakMap();let lexCur=null;
const unquote=s=>String(s||"").replace(QSPAN," ");
// the words of a lesson, by language
function lexOf(L){if(!L||typeof L!=="object")return null;let x=LEXC.get(L);if(x)return x;x={T:new Set(),N:new Set()};const A=a=>Array.isArray(a)?a:[],T=s=>words(s).forEach(w=>x.T.add(w)),N=s=>words(unquote(s)).forEach(w=>x.N.add(w));
 try{const g=L.grammar||{},r=L.roleplay||{},d=L.dialogue||{};A(d.lines).forEach(l=>{T(l.t);N(l.n)});A(L.vocab).forEach(v=>{T(v.t);T(v.ex);N(v.n)});A(g.examples).forEach(e=>{T(e.t);N(e.n)});A(L.shadow).forEach(e=>{T(e.t);N(e.n)});A(r.phrases).forEach(e=>{T(e.t);N(e.n)});T(r.opener);
  A(L.exercises).forEach(e=>{if(e.type==="translate"||e.type==="gap"||e.type==="fix")A(e.a).forEach(T);else if(e.type==="order")T(e.a);else if(e.type==="mc")A(e.opts).forEach(T);if(e.type!=="fix")T(e.type==="translate"?"":e.q);N(e.n)});
  A(L.check).forEach(c=>{N(c.q);A(c.opts).forEach(N)});N(L.goal);N(L.title);N(d.scene);N(r.scene);A(r.goals).forEach(N);A(g.pattern).forEach(row=>A(row).slice(1).forEach(T))}catch(e){}
 LEXC.set(L,x);return x}
const lexNow=()=>lexCur||(TU.les&&TU.les.L)||(P()&&P().next&&P().next.les)||null;
// characters only one of the languages has
const ONLY={de:/[äöüß]/i,pt:/[ãõ]|ção|nh[aeo]|lh[aeo]/i,fr:/[èœûëï]|[^r]ê/i};
// does a quoted stretch belong to the new language? Unknown words do; the learner's own words (a translation in quotes) do not
function isNew(s,nat,to,X,tr){const w=words(s);if(!w.length)return false;let n=0;const cn=common(nat),ct=common(to);
 for(const x of w){const inT=(X&&X.T.has(x))||ct.has(x),inN=(X&&X.N.has(x))||cn.has(x);if(inT&&!inN)n+=2;else if(inN&&!inT)n-=2;if(ONLY[to]&&ONLY[to].test(x))n+=2;if(ONLY[nat]&&ONLY[nat].test(x))n-=2}return tr?n>0:n>=0}
// what is read aloud: signs become pauses, endings («-ar») lose their hyphen
const spoken=s=>String(s).replace(/\u00a0/g," ").replace(/_{2,}/g," … ").replace(/\s*(?:→|=|⇒)\s*/g,": ").replace(/\s*[\/|]\s*/g,", ").replace(/\s*\+\s*/g,", ").replace(/\s*[()\[\]]\s*/g,", ").replace(/(^|[\s,«"„“])[-–~](?=\p{L})/gu,"$1").replace(/\s+/g," ").replace(/\s+([.,;:!?…])/g,"$1").replace(/([,;:])(?:\s*[,;:])+/g,"$1").replace(/,\s*([.!?…])/g,"$1").replace(/^[\s,;:.]+/,"").trim();
// a text as a list of stretches: [language, words]
function langSegs(text,lang,p,L){text=String(text||"");const nat=p&&p.from,to=p&&p.to;if(!p||lang!==nat||nat===to)return[[lang,spoken(text)||text]];
 const X=lexOf(L===undefined?lexNow():L),out=[],put=(l,s)=>{const q=out[out.length-1];if(q&&q[0]===l)q[1]+=s;else out.push([l,s])};
 // words without marks: only when they can hardly be anything else
 const plain=s=>{const cn=common(nat);s.split(/(\s+)/).forEach(tok=>{const w=words(tok);const bare=tok.replace(/^[^\p{L}]+|[^\p{L}]+$/gu,""),hit=w.length&&bare&&(to==="de"||bare===bare.toLowerCase())&&w.every(x=>(X&&X.T.has(x)&&!X.N.has(x)&&!cn.has(x))||(ONLY[to]&&ONLY[to].test(x)&&!cn.has(x)&&!(X&&X.N.has(x))&&x.length>=3&&to!=="fr"));
   if(/^\s+$/.test(tok)||!tok){const q=out[out.length-1];if(q)q[1]+=tok;return}if(hit){const a=tok.indexOf(bare),pre=tok.slice(0,a),post=tok.slice(a+bare.length);if(pre)put(nat,pre);put(to,bare);if(post)put(nat,post)}else put(nat,tok)})};
 let at=0,was=false;for(const m of text.matchAll(QSPAN)){const lead=m[6]||"",q=m[1]||m[2]||m[3]||m[4]||m[5]||m[7];const mid=text.slice(at,m.index);plain(mid+lead);
  // «ser» heisst «sein»: what stands after «means» is the translation
  was=isNew(q,nat,to,X,was&&/^\s*(?:=|heisst|bedeutet|meint|means|signifie|veut dire|significa|quer dizer)\s*$/i.test(mid));if(was)put(to,q+" ");else put(nat,q+" ");at=m.index+m[0].length}
 plain(text.slice(at));
 // punctuation goes with the stretch before it; a stretch that goes on ends with a comma, so the voice stays up
 const res=[];for(let [l,s] of out){let q=s.trim();const lead=q.match(/^[.,;:!?…)\]»“”"]+/);if(lead&&res.length){const c=(lead[0].match(/[.!?…]/)||lead[0].match(/[,;:]/)||[""])[0];if(c){const z=res[res.length-1];z[1]=/[.!?…]$/.test(z[1])?z[1]:z[1].replace(/[,;:]$/,"")+c}q=q.slice(lead[0].length)}
  q=spoken(q);if(!/[\p{L}\p{N}]/u.test(q))continue;const z=res[res.length-1];if(z&&z[0]===l)z[1]+=" "+q;else res.push([l,q])}
 res.forEach((x,i)=>{if(i<res.length-1&&!/[.,;:!?…]$/.test(x[1])){x[1]+=",";x[2]=1}});   // [2]: the comma is only for the melody, no real pause
 return res.length?res:[[lang,spoken(text)||text]]}
const GAPS=(a,b)=>a.m?.05:/[.!?…:]$/.test(a.t)?(a.l===b.l?.17:.22):.1;
// the pieces for the voice on the device (short, see flow) and for the recordings (whole sentences)
const segParts=(text,lang,p,cut,L)=>{const out=[];for(const [l,s,m] of langSegs(text,lang,p,L)){const c=cut(s);c.forEach((x,i)=>out.push({t:x,l,m:m&&i===c.length-1?1:0}))}return out};
const devParts=(text,lang,p,L)=>segParts(text,lang,p,flow,L),recParts=(text,lang,p,L)=>segParts(text,lang,p,splitSay,L);

/* ---- the natural voice: recordings ----
   The dictations are read by recordings of a large voice model (Qwen3-TTS), far more natural than the model that runs on the phone.
   A lesson is written ahead, so its sentences can be recorded the same way before it is opened: sayJobs() puts them on the public list
   of recordings to make (index.html, vjPublish), the recorder (tools/voice_render.py) stores each stretch as t/<key>.mp3 on the branch
   «stimme» and lists it in t/index.json. Lena has the woman's voice of the dictations, Leo the man's – the same person in every language.
   Whatever is recorded is heard as a recording, always; only a sentence that is not recorded (yet) is spoken on the device:
   live conversation and corrections of the learner's own texts cannot be known ahead and stay with the voice on the device.
   Nothing personal is ever listed: a sentence with the name of a person of this device is not recorded. */
const RECB=()=>window.__TU_REC||"https://raw.githubusercontent.com/Domala-ch/pokelearn-lesen/stimme/t/";
const ix0=()=>{try{return new Set(JSON.parse(localStorage.getItem("pl-say-ix")||"[]"))}catch(e){return new Set()}};   // the list as it was last time: known from the first moment
// a recording that was made again has a number (index.json, «r»): devices then fetch the new one instead of the one they kept
const rv0=()=>{try{return JSON.parse(localStorage.getItem("pl-say-r")||"{}")||{}}catch(e){return{}}};
const REC_={ix:ix0(),rv:rv0(),at:0,pr:null,got:new Map(),bad:new Set()};
const recOn=()=>{try{return STANDALONE&&window.__TU_NOREC!==true&&S.tuRec!==false}catch(e){return false}};
// a file of the branch «stimme». The public address may be up to five minutes behind; a device that is connected to the family's store
// can ask GitHub itself and has new recordings at once
async function recNet(f,fresh){let tk=null;try{const c=!window.__TU_REC&&SYNC.cfg&&SYNC.cfg();tk=c&&c.token}catch(e){}
 const api=()=>fetch("https://api.github.com/repos/Domala-ch/pokelearn-lesen/contents/t/"+f.split("?")[0]+"?ref=stimme",{headers:{Accept:"application/vnd.github.raw+json",Authorization:"Bearer "+tk},cache:"no-store"}),pub=()=>fetch(RECB()+f);
 let r=null;for(const g of tk?(fresh?[api,pub]:[pub,api]):[pub]){try{r=await g();if(r.ok)return r.arrayBuffer()}catch(e){}}throw new Error("rec "+(r?r.status:"offline"))}
function recIndex(force){if(!recOn())return Promise.resolve(REC_.ix);if(REC_.pr)return REC_.pr;if(!force&&Date.now()-REC_.at<45000)return Promise.resolve(REC_.ix);REC_.at=Date.now();
 return REC_.pr=recNet("index.json",true).then(m=>JSON.parse(new TextDecoder().decode(m))).then(j=>{if(j&&j.k){REC_.ix=new Set(Object.keys(j.k));REC_.rv=j.r||{};REC_.bad.clear();try{localStorage.setItem("pl-say-r",JSON.stringify(REC_.rv));localStorage.setItem("pl-say-ix",JSON.stringify([...REC_.ix]))}catch(e){}}},()=>{}).then(()=>{REC_.pr=null;return REC_.ix})}
// the names of the people on this device; a name that only addresses the learner («Hallo Nico!») is left out of the spoken words
const names=()=>{const s=new Set();try{store().profiles.forEach(p=>p.name&&s.add(p.name))}catch(e){}try{FAM.list().forEach(p=>p.name&&s.add(p.name))}catch(e){}try{if(S.name&&S.name!=="Spieler")s.add(S.name)}catch(e){}return[...s].map(x=>x.trim()).filter(x=>x.length>=2)};
const rxe=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
function pubText(text){let s=String(text||"");for(const n of names()){const N=rxe(n);s=s.replace(new RegExp("^(hallo|hi|hey|hello|guten (?:tag|morgen|abend)|good (?:morning|evening)|bonjour|bonsoir|salut|coucou|olá|oi|bom dia|boa (?:tarde|noite)),?\\s+"+N+"(?=\\s*[!.,?])","iu"),"$1").replace(new RegExp(",\\s*"+N+"(?=\\s*[.!?,])","giu"),"").replace(new RegExp("^"+N+",\\s*","iu"),"");
  if(new RegExp("(^|[^\\p{L}])"+N+"(?=$|[^\\p{L}])","iu").test(s))return null;}
 return /@|https?:|\d{5,}/.test(s)?null:s}
// Portuguese as in Brazil («br») and as in Portugal are recorded separately: the pronunciation is different
const recLang=(l,p)=>l==="pt"&&p&&p.to==="pt"&&va(p)==="br"?"br":l;
const recKey=(t,l)=>`${l}-${tutor().g}-${hashStr(t)}${t.length.toString(36)}`;
function recList(text,lang,p,L){const s=pubText(text);if(!s)return null;return recParts(s,lang,p,L).map(x=>{const rl=recLang(x.l,p);return Object.assign(x,{k:recKey(x.t,rl),rl})})}
const recHas=(text,lang,p,L)=>{const R=recOn()&&REC_.ix.size?recList(text,lang,p,L):null;return R&&R.length&&R.every(x=>REC_.ix.has(x.k)&&!REC_.bad.has(x.k))?R:null};
// a role-play whose tutor lines are written ahead (all new lessons): it can be spoken by recordings and never has to wait
const scripted=L=>!!(L&&L.roleplay&&Array.isArray(L.roleplay.turns)&&L.roleplay.turns.length>=3);
// one recording: from memory, from the device, or from the net (then kept on the device)
const mp3=new Map(),rid=k=>`r${REC_.rv[k]||""}|${k}`;
async function recBytes(k){const id=rid(k),d=await sdb(),K=await kept();if(d&&K.has(id)){try{const v=await rq(d.transaction("a").objectStore("a").get(id));if(v&&v.m)return v.m}catch(e){}}
 const m=await recNet(k+".mp3"+(REC_.rv[k]?"?r="+REC_.rv[k]:""));if(d)try{const meta=[m.byteLength,Date.now()],tx=d.transaction(["a","m"],"readwrite");tx.objectStore("a").put({m},id);tx.objectStore("m").put(meta,id);K.set(id,meta);K.sum=(K.sum||0)+meta[0];if(K.sum>KEEP_MAX)keptTrim(K,d)}catch(e){}return m}
function recBuf(k){const id=rid(k);let q=mp3.get(id);if(!q){q=recBytes(k);mp3.set(id,q);q.catch(()=>mp3.delete(id));if(mp3.size>120)mp3.delete(mp3.keys().next().value)}return q}
async function recGet(k){const id=rid(k),h=BANK.get(id);if(h)return h;const m=await recBuf(k),O=window.OfflineAudioContext||window.webkitOfflineAudioContext,c=O?new O(1,1,24000):acGet();
 const b=await new Promise((res,rej)=>{const q=c.decodeAudioData(m.slice(0),res,rej);if(q&&q.then)q.then(res,rej)}),x=b.getChannelData(0),sr=b.sampleRate;
 // the silence at both ends goes, the pauses between the stretches are set here
 let s=0,e=x.length;while(s<e&&Math.abs(x[s])<.012)s++;while(e>s&&Math.abs(x[e-1])<.008)e--;s=Math.max(0,s-Math.round(sr*.03));e=Math.min(x.length,e+Math.round(sr*.05));if(e-s<sr*.05)throw new Error("rec empty");
 const a=Float32Array.from(x.subarray(s,e)),f=Math.min(200,a.length>>2);for(let i=0;i<f;i++){a[i]*=i/f;a[a.length-1-i]*=i/f}const v={a,sr};bankMem(id,v);return v}
const recWarm=(R,deep)=>R.forEach(x=>{(deep?recGet(x.k):recBuf(x.k)).catch(()=>{})});
// the list of what should be recorded for this person: the lesson in hand and the next one, the words to repeat, the fixed lines
function sayJobs(p,only){p=p||P();if(!p||!p.setup)return[];const out=[],have=new Set(),add=(x,l,L)=>{const R=recList(x,l,p,L);if(R)for(const r of R)if(!have.has(r.k)&&r.t.length<=260){have.add(r.k);out.push({k:r.k,lang:r.rl,v:tutor().g,t:r.t})}};
 const Ls=only?[only]:[TU.les&&TU.les.L,p.next&&p.next.les,TU.draft&&TU.draft.id===p.id&&TU.draft.les,p.after&&p.after.les].filter((x,i,a)=>x&&a.indexOf(x)===i);
 for(const L of Ls)try{lessonSay(L,p).filter(x=>x[0]!=="talk"||scripted(L)).forEach(x=>add(x[1],x[2],L))}catch(e){}
 if(!only)for(const k of ["greet","good","bye","back"])fixedSay(p,k).forEach(([x,l])=>add(x,l,null));
 return out.slice(0,400)}
let sjT=0;function sayPublish(p){if(!recOn())return;clearTimeout(sjT);sjT=setTimeout(()=>{try{const q=p&&p===P()?p:P(),j=sayJobs(q);if(!j.length)return;localStorage.setItem("pl-says-"+q.id,JSON.stringify({at:Date.now(),items:j}));if(typeof vjPublish==="function")vjPublish();recPoll()}catch(e){}},400)}
// recordings arrive within minutes: look for them while something of the next lesson is still missing, and bring them onto the device
let rpT=0,rpN=0;function recPoll(){clearTimeout(rpT);if(!recOn())return;const p=P();if(!p||!viewOn()||document.visibilityState==="hidden"){rpN=0;return}
 recIndex().then(()=>{const j=sayJobs(p),miss=j.filter(x=>!REC_.ix.has(x.k));j.filter(x=>REC_.ix.has(x.k)).slice(0,300).reduce((q,x)=>q.then(()=>recBuf(x.k).catch(()=>{})),Promise.resolve());if(miss.length&&rpN++<40)rpT=setTimeout(recPoll,50000);else rpN=0})}
const READY=new Map();
function prep(text,lang,p){const sp=speed(p,lang),vo=tutor().voice,k=bkey(text,lang,sp,vo);let e=READY.get(k);if(e)return e;e={done:false,a:null};
 e.pr=bankGet(k).then(h=>h||LIVE.synth(text,lang,sp,vo).then(async a=>{if(!a||!a.length)return null;const sr=a.sr||24000;let fx=a;try{fx=await voiceFx(a,sr)}catch(x){}bankPut(k,fx,sr,WANT.has(k));return{a:fx,sr}}))
  .then(h=>{if(!h){READY.delete(k);return null}e.a={raw:h.a,fx:h.a,sr:h.sr};e.done=true;return e.a},()=>{READY.delete(k);return null});
 READY.set(k,e);if(READY.size>32)READY.delete(READY.keys().next().value);return e}
// prepare sentences ahead so the tutor speaks without a pause; with now=true they are made ready to play at once.
// Otherwise the voice makes them when nothing is needed right now – the higher prio first, within one call in the given order.
// Recordings come by themselves when this device may write the list of recordings (family store connected). Then nothing is computed
// ahead on the phone: that took battery and memory for a voice that is clearly less natural. Only what is needed right now and has no
// recording (live conversation, corrections) is still spoken by the voice on the device – and, in a lesson that was begun before its recordings
// arrived, the sentences of this step and the next (soon).
const recComing=()=>{try{return recOn()&&!window.__TU_REC&&!!(SYNC.cfg&&SYNC.cfg()&&SYNC.cfg().token)||window.__TU_COMING===true}catch(e){return false}};
function warm(texts,lang,prio,now,p,soon){try{p=p||P();if(!texts||!p||p.mute)return;const all=[...new Set(texts.filter(Boolean))],rest=[];
  for(const x of all){const R=recHas(x,lang,p);if(R)recWarm(R,now);else rest.push(x)}
  if(!liveOK()||!rest.length||(recComing()&&!now&&!soon))return;const seen=new Set(),L=rest.flatMap(x=>devParts(x,lang,p)).filter(x=>{const k=x.l+"|"+x.t;return seen.has(k)?false:seen.add(k)});if(now){L.forEach(s=>prep(s.t,s.l,p));return}
  bankWire();const vo=tutor().voice,key=s=>bkey(s.t,s.l,speed(p,s.l),vo);if(WANT.size>4000)WANT.clear();L.forEach(s=>WANT.add(key(s)));
  kept().then(K=>{const need=L.filter(s=>{const k=key(s);return !BANK.has(k)&&!K.has(k)&&!GOT.has(k)});if(!need.length||!LIVE.make)return;
   for(let i=0,n=0;i<need.length;n++){let j=i;while(j<need.length&&need[j].l===need[i].l)j++;LIVE.make(need.slice(i,j).map(x=>x.t),need[i].l,speed(p,need[i].l),vo,(prio||1)-n*1e-5);i=j}},()=>{})}catch(e){}}
// the tutor's fixed lines for the steps of a lesson, every variant
const fixedSay=(p,key)=>{const lang=LEVELS.indexOf(p.level)>=1?p.to:p.from,v=tx(sayOf(lang,p)[key]);return (Array.isArray(v)?v:[v]).filter(x=>x!=null&&x!=="").map(x=>[String(x).replace("{n}",p.name),lang])};
function warmLines(){const p=P();if(!p)return;const by={};for(const k of ["greet","listen","check","words","practice","shadow","talk","good","bye","back"])for(const [x,l] of fixedSay(p,k))(by[l]=by[l]||[]).push(x);for(const l in by)warm(by[l],l,.4)}
// what is said after a task is solved (the same rules as in the tasks themselves)
const solSay=x=>{const ty=x.type;if(ty==="mc")return x.sayT!==undefined?x.sayT:(!x.native&&/_{3}/.test(x.q)?x.q.replace(/_{3,}/,x.opts[x.a]):"");if(ty==="gap")return x.q.replace(/_{3,}/,x.a[0]);if(ty==="order")return x.a;if(ty==="fix"||ty==="translate")return x.a[0];if(ty==="dict")return x.t;return""};
// every text the tutor says in a lesson, in the order of the lesson: [step, text, language]
function lessonSay(L,p){const out=[],to=p.to,nat=p.from,arr=x=>Array.isArray(x)?x:[],add=(s,x,l)=>{x=String(x==null?"":x).trim();if(x)out.push([s,x,l])},fixed=(s,k)=>fixedSay(p,k).forEach(([x,l])=>add(s,x,l));
 add("intro",tx((UI[nat]||UI.de).goal)+" "+L.goal,nat);
 try{srsDue(p).slice(0,4).forEach(x=>add("warm",x.t,to))}catch(e){}
 fixed("listen","listen");arr(L.dialogue&&L.dialogue.lines).forEach(x=>add("listen",x.t,to));
 fixed("check","check");fixed("check","good");
 fixed("words","words");arr(L.vocab).forEach(x=>{add("words",x.t,to);add("words",x.ex,to)});
 const g=L.grammar||{};add("grammar",(g.title?g.title+". ":"")+(g.explain||""),nat);arr(g.examples).forEach(x=>add("grammar",x.t,to));
 fixed("practice","practice");arr(L.exercises).forEach(x=>{try{add("practice",solSay(x),to)}catch(e){}});
 fixed("shadow","shadow");arr(L.shadow).forEach(x=>add("shadow",x.t,to));
 fixed("talk","talk");const rp=L.roleplay||{};add("talk",rp.opener,to);arr(rp.turns).forEach(x=>add("talk",x&&x.t,to));[rp.openerHint,...arr(rp.turns).map(x=>x&&x.hint)].forEach(x=>add("talk",x,to));arr(rp.phrases).forEach(x=>add("talk",x&&x.t,to));
 fixed("end","bye");fixed("end","back");return out}
// Make a whole lesson ahead, in its order. o.step: the step the learner is in – it and what follows come first.
// o.base: 1 for the lesson that is open or next, lower for one that is only being prepared while another is running.
const STEPSEQ=["intro","warm","listen","check","words","grammar","practice","write","shadow","talk","end"];
function warmLesson(L,p,o){o=o||{};p=p||P();if(!L||!p||p!==P()||p.mute||!(liveOK()||recOn()))return 0;let list;try{list=lessonSay(L,p)}catch(e){return 0}
 lexCur=L;try{const base=o.base||1,at=o.step?STEPSEQ.indexOf(o.step==="write"?"shadow":o.step):-1,rank=s=>STEPSEQ.indexOf(s);
 // one call per run of the same language, so the order stays; a later item is a little less urgent than the one before
 let i=0;while(i<list.length){let j=i;while(j<list.length&&list[j][2]===list[i][2]&&rank(list[j][0])===rank(list[i][0]))j++;
  const r=rank(list[i][0]),ahead=at>=0&&r>=at,pr=(ahead?base+.6:at>=0?base-.3:base)-i*.001;warm(list.slice(i,j).map(x=>x[1]),list[i][2],pr,false,p,at>=0&&(r===at||r===at+1||(at===0&&r===2)));i=j}}finally{lexCur=null}
 sayPublish(p);return list.length}
// while the voice model loads the first time, show how far it is
let vloadT=0;function voiceWatch(){if(vloadT)return;vloadT=setInterval(()=>{const el=$("tuVload");if(!el||!viewOn()){clearInterval(vloadT);vloadT=0;return}let st="";try{st=LIVE.stage()||""}catch(e){}const on=/lädt|compile|espeak/.test(st);el.hidden=!on;if(on)el.textContent=t("loadingVoice")+(/\d/.test(st)?" "+st.replace(/[^\d %]/g,"").trim():"")},700)}
// a long explanation of many stretches with a few not recorded yet: only those few are made on the device, at the same loudness
const recMost=(text,lang,p)=>{if(!recOn()||!REC_.ix.size||!liveOK())return null;const R=recList(text,lang,p);if(!R||R.length<3)return null;let n=0;for(const x of R){x.dev=!(REC_.ix.has(x.k)&&!REC_.bad.has(x.k));if(x.dev)n++}return n&&n<=R.length*.4?R:null};
async function fillIn(x,p){const e=await prep(x.t,x.l,p).pr;if(!e)throw new Error("dev");const O=window.OfflineAudioContext||window.webkitOfflineAudioContext,n=Math.ceil(e.fx.length*24000/e.sr);if(e.sr===24000||!O)return{a:e.fx,sr:e.sr};
 const c=new O(1,n,24000),b=c.createBuffer(1,e.fx.length,e.sr),s=c.createBufferSource();b.copyToChannel(Float32Array.from(e.fx),0);s.buffer=b;s.connect(c.destination);s.start(0);return{a:(await c.startRendering()).getChannelData(0),sr:24000}}
const rmsOf=a=>{let e=0,n=0;for(let i=0;i<a.length;i+=3){const v=a[i]*a[i];if(v>1e-5){e+=v;n++}}return n?Math.sqrt(e/n):0};
function evenOut(G,R){if(!R.some(x=>x.dev))return G;const L=G.filter((g,i)=>!R[i].dev).map(g=>rmsOf(g.a)).sort((a,b)=>a-b),m=L[L.length>>1];return G.map((g,i)=>{if(!R[i].dev)return g;const k=Math.min(3,Math.max(.33,m/(rmsOf(g.a)||m)));return{sr:g.sr,a:g.a.map(v=>Math.max(-.98,Math.min(.98,v*k)))}})}
// say(text, lang, {tr, sub:false, next}) – resolves when she has finished ("ok") or was interrupted ("stopped")
async function say(text,lang,o){o=o||{};text=String(text||"").trim();if(!text)return"ok";const tok=++sayTok,p=P()||{},code=codeOf(lang,p);
 if(o.sub!==false)setSub(text,o.tr);
 if(p.mute){faceState("idle");await sleep(window.__TU_FAST?10:Math.min(6000,900+text.length*45));return tok===sayTok?"ok":"stopped"}
 try{acUnlock()}catch(e){}
 const sp=speed(p,lang);
 // the natural recordings, whenever they are there. The very first sentence waits a moment for the list of recordings.
 if(recOn()&&!REC_.ix.size){await Promise.race([recIndex(),sleep(2500)]);if(tok!==sayTok)return"stopped"}
 {const R=recHas(text,lang,p)||recMost(text,lang,p);if(R){const dots=setTimeout(()=>{if(tok===sayTok)faceState("thinking")},500);if(o.next)try{const N=recHas(String(o.next),lang,p);if(N)recWarm(N,true)}catch(e){}
   const G=await Promise.race([Promise.all(R.map(x=>x.dev?fillIn(x,p):recGet(x.k))).then(G=>evenOut(G,R)).catch(()=>null),sleep(R.some(x=>x.dev)?12000:5000).then(()=>null)]);clearTimeout(dots);if(tok!==sayTok)return"stopped";
   if(G){const sr=G[0].sr,gp=R.map((x,i)=>i<R.length-1?Math.round(sr*GAPS(x,R[i+1])):0),a=new Float32Array(G.reduce((n,g,i)=>n+g.a.length+gp[i],0));let at=0;G.forEach((g,i)=>{a.set(g.a,at);at+=g.a.length+gp[i]});
    // slower only on request (tortoise), and only as far as it still sounds natural
    let rate=1;try{if(sp<1&&PEL&&PEL._ok)rate=.86}catch(e){}const ctl={};curCtl=ctl;
    if(FACE&&FMOD){try{FACE.speak(FMOD.lipTrack(R.map(x=>x.t).join(" "),lang,a,sr),()=>ctl.clock?ctl.clock():-1)}catch(e){}}faceState("speaking");TU.lastVoice="rec";
    const r=await playPCM(a,sr,{pad:PAD,fx:false,ctl,rate});if(tok!==sayTok||r==="interrupted")return"stopped";if(FACE)FACE.stopSpeaking();faceState("idle");return"ok"}
   R.forEach(x=>{if(!x.dev&&!BANK.has(rid(x.k)))REC_.bad.add(x.k)})}}
 TU.lastVoice="dev";
 if(liveOK()){voiceWatch();const PT=devParts(text,lang,p),parts=PT.map(x=>x.t),E=PT.map(x=>prep(x.t,x.l));if(o.next)try{devParts(String(o.next),lang,p).forEach(x=>prep(x.t,x.l))}catch(e){}
  let i=0,started=false;const dots=setTimeout(()=>{if(tok===sayTok&&!started)faceState("thinking")},500);
  while(i<parts.length){const a=await Promise.race([E[i].pr,sleep(i?20000:12000).then(()=>"late")]);if(tok!==sayTok){clearTimeout(dots);return"stopped"}
   // the voice is not ready in time (first download, slow phone): the device voice takes over
   if(a==="late"||(!a&&!liveOK())){clearTimeout(dots);return sayDevs(PT.slice(i),p,tok)}
   if(!a){i++;continue}
   let j=i+1;while(j<parts.length&&E[j].done)j++;                       // everything that is ready is heard without a gap
   const seg=E.slice(i,j).map(e=>e.a),sr=seg[0].sr,gp=PT.slice(i,j).map((x,q)=>q<j-i-1?Math.round(sr*GAPS(x,PT[i+q+1])):0),txt=parts.slice(i,j).join(" ");
   const cat=k=>{if(seg.length===1)return seg[0][k];const out=new Float32Array(seg.reduce((n,x,q)=>n+x[k].length+gp[q],0));let at=0;seg.forEach((x,q)=>{out.set(x[k],at);at+=x[k].length+gp[q]});return out};
   const raw=cat("raw"),fx=cat("fx"),ctl={};curCtl=ctl;clearTimeout(dots);started=true;
   if(o.sub!==false&&!o.tr&&parts.length>1&&PT.every(x=>x.l===lang))setSub(txt);
   if(FACE&&FMOD){try{FACE.speak(FMOD.lipTrack(txt,lang,raw,sr),()=>ctl.clock?ctl.clock():-1)}catch(e){}}faceState("speaking");
   const r=await playPCM(fx,sr,{pad:i?.03:PAD,fx:false,ctl});if(tok!==sayTok||r==="interrupted")return"stopped";i=j}
  clearTimeout(dots);if(FACE)FACE.stopSpeaking();faceState("idle");return"ok"}
 return sayDevs(devParts(text,lang,p),p,tok)}
// the voice of the device itself: stretch by stretch, neighbours of one language together
async function sayDevs(PT,p,tok){for(let i=0;i<PT.length;){let j=i;while(j<PT.length&&PT[j].l===PT[i].l)j++;const r=await sayDev(PT.slice(i,j).map(x=>x.t).join(" "),PT[i].l,codeOf(PT[i].l,p),speed(p,PT[i].l),tok);if(r!=="ok")return r;i=j}return"ok"}
async function sayDev(text,lang,code,sp,tok){const f=fakePcm(text,sp),t0=performance.now();if(FACE&&FMOD){try{FACE.speak(FMOD.lipTrack(text,lang,f.a,f.sr),()=>(performance.now()-t0)/1000-.15)}catch(e){}}faceState("speaking");
 await devSpeak(text,lang,code,sp);if(tok!==sayTok)return"stopped";if(FACE)FACE.stopSpeaking();faceState("idle");return"ok"}
// Lena's fixed lines: in the learner's own language at A1, in the new language from A2 (with the translation below)
function line(key){const p=P(),useTo=LEVELS.indexOf(p.level)>=1,lang=useTo?p.to:p.from;let s=tx(sayOf(lang,p)[key]);if(Array.isArray(s))s=pick(s);s=String(s).replace("{n}",p.name);
 let tr="";if(useTo){let x=tx(SAY[p.from][key]);if(Array.isArray(x))x=x[0];tr=String(x).replace("{n}",p.name)}return{text:s,lang,tr}}
const sayLine=key=>{const l=line(key);return say(l.text,l.lang,{tr:l.tr})};

/* ================= listening: the device's speech recognition, one turn at a time =================
   Lessons from the reading part: several guesses per phrase, the expected words are given as hints where the browser
   supports it, the recogniser is restarted when it stops by itself, and a blocked microphone falls back to typing. */
const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;
let srBlocked=false,noPhrases=false,REC=null;
const hearOK=()=>{try{return HEAR.can(P()&&P().to)}catch(e){return false}};
const micOK=()=>hearOK()||(!!SRC&&!srBlocked);
function stopListen(){if(REC)REC.stop()}
/* The course listens with its own recogniser on the device (HEAR in index.html, ohr/hear.js), the same on phone, tablet and computer.
   Why not the phone's: it starts late and cuts off the first words, ends after every breath, is switched off for apps on the home
   screen, and writes a learner's sentence as something quite different. Here the sound is kept from the first moment (also while the
   recogniser is still loading), the text is written again from the whole recording several times a second, and what is expected
   (the sentence to repeat, the words of the lesson) decides only where the sound allows both.
   o.onState: "wait" microphone is opening · "load" recogniser is loading · "on" speak now. */
async function hearListen(o){const p=P(),lang=p.to,SR=16000,state=x=>{try{if(o.onState)o.onState(x)}catch(e){}},exp=o.expect?(Array.isArray(o.expect)?o.expect:[o.expect]).slice(0,4):null,voc=exp?null:(o.phrases||[]).slice(0,160);
 stopSay();let stop=false,M=null,B=[],n=0,off=0,seen=0,cost=0,text="",kept="",end=-1,quietEnd=false,err="";const t0=Date.now(),me=REC={stop:()=>{stop=true}};
 // when was the last sound of the voice? Loudness against the quietest moments so far. It knows at once that the learner has finished;
 // where the room is too loud for that, the place of the last word in the sound decides (tail).
 let floor=0,peak=0,voice=-1,run=0,said=0;const ear=y=>{for(let i=0;i<y.length;i+=320){let e=0;const m=Math.min(y.length,i+320);for(let k=i;k<m;k++)e+=y[k]*y[k];e=Math.sqrt(e/(m-i))+1e-6;floor=floor?(e<floor?floor+(e-floor)*.3:floor*1.004):Math.min(e,.01);peak=Math.max(peak*.9995,e);
  if(e>Math.max(floor*3,peak*.06,.0012)){run++;if(run>=2){voice=n-(y.length-m);said+=.02}}else run=0}};
 state("wait");faceState("listening");const loading=HEAR.load(lang);
 const bye=r=>{if(REC===me)REC=null;try{M&&M.stop()}catch(e){}faceState("idle");return r};
 try{M=await micOpen(y=>{B.push(y);n+=y.length;ear(y)})}catch(e){const nm=e&&e.name;const no=nm==="NotAllowedError"||nm==="SecurityError";try{console.warn("mic",nm,e&&e.message)}catch(x){}bye();TU.micErr=String(nm||e&&e.message||"?");if(!no&&!stop&&SRC&&!srBlocked)return srListen(o);return {text:"",err:no?"denied":"nomic"}}
 if(!HEAR.ready(lang)){state("load");let ok=null;loading.then(r=>{ok=r},()=>{ok=false});while(ok===null&&!stop){state("load");await sleep(200)}if(!ok){bye();return stop?{text:"",err:""}:SRC&&!srBlocked?srListen(o):{text:"",err:"nomic"}}}
 if(!stop)state("on");
 const pcm=()=>{const a=new Float32Array(n-off);let at=0,pos=0;for(const b of B){const from=Math.max(0,off-pos);if(from<b.length){a.set(from?b.subarray(from):b,at);at+=b.length-from}pos+=b.length}return a};
 const full=()=>tgT(p,(kept+" "+text).replace(/\s+/g," ").trim());
 const write=async last=>{const len=n-off;if(len<SR*.25)return;const at=n,r=await HEAR.text(pcm(),{expect:exp,vocab:voc,tol:o.tol===undefined?3:o.tol,final:!!last||voice>=0&&at-voice>SR*.3});if(r.err){err=r.err;try{console.warn("hear",err)}catch(e){}return}cost=r.ms;seen=at;const was=text;text=r.text||"";end=r.end;if(text!==was&&o.onText)try{o.onText(full())}catch(e){}};
 // the same sentence again, complete: no need to wait for a long silence
 const whole=()=>exp&&exp.some(e=>{const A=align(e,full());return A.ratio===1});
 // the suggested answer was said word for word (role-play): the learner has finished, a short silence is enough
 const asHint=()=>!exp&&o.likely&&o.likely.some(e=>words(e).length>=2&&align(e,full()).ratio===1&&words(full()).length===words(e).length);
 const quiet=(o.quietMs||1600)/1000,need=exp?Math.min(...exp.map(e=>words(e).length)):0;
 while(!stop){await sleep(110);if(REC!==me)break;const total=n/SR,seg=(n-off)/SR;
  // nothing new is being said and what was said is written down: no need to compute again
  const still=voice>=0?(n-voice)/SR:0,done=voice>=0&&seen-voice>SR*.28;
  if(!(done&&still>.28)&&(n-seen)/SR>=(still>.3?.05:Math.max(.35,cost/1000*1.1)))await write(false);if(err)break;
  const tail=!text?0:Math.max((seen-off)/SR-end,voice>=0&&seen-voice>SR*.28?(n-voice)/SR:0),more=need>=3&&words(full()).length<need*.7?1.2:0;
  // the recogniser sets a full stop or a question mark where a sentence sounds finished: then a short silence is enough
  const fin=!exp&&/[.?!]$/.test(text)&&words(text).length>=3;
  // Is somebody still speaking? At the start of a sentence the recogniser may write only «Il.» for seconds, although the voice goes on. In a
  // quiet room (the voice stands far above the background) listening then never ends; in a noisy one it waits a good deal longer.
  // (a word that was only imagined in the silence before the first sound does not count as an answer)
  const speaking=voice>=0&&(n-voice)/SR<.45||said<.2&&total<8,clear=peak>floor*12||said<.2,go=whole()||asHint();
  if(text&&!(speaking&&clear&&!go)&&tail>=(whole()?Math.min(.65,quiet):asHint()?Math.min(.8,quiet):fin&&!speaking?Math.min(1.1,quiet):quiet+more+(speaking?1.2:0))){quietEnd=true;break}
  if(!text&&!kept&&total>(o.silentMs||12000)/1000)break;if(!text&&kept&&seg>=quiet+.6)break;
  if(total>(o.maxMs||30000)/1000)break;
  // a long speech is written down piece by piece, cut at a breath
  if(!exp&&text&&((seg>11&&tail>.6)||seg>24)){await write(true);kept=(kept+" "+text).trim();text="";off=Math.max(off,n-Math.round(SR*.15));seen=n;end=-1;while(B.length&&off>B[0].length){off-=B[0].length;n-=B[0].length;seen-=B[0].length;B.shift()}}
 }
 try{M.stop()}catch(e){}if(!err&&(n-off)/SR>.3&&!(voice>=0&&seen-voice>SR*.28))await write(true);
 if(said<.1){text="";kept=""}      // nobody spoke: a word imagined in the silence is not an answer
 if(err&&!full()&&HEAR.st!=="ready"){bye();return SRC&&!srBlocked?srListen(o):{text:"",err:"nomic"}}
 return bye({text:full(),err:"",ms:Date.now()-t0})}
function listen(o){o=o||{};return hearOK()?hearListen(o):srListen(o)}
function srListen(o){o=Object.assign({},o||{});if(Array.isArray(o.expect))o.expect="";try{if(o.onState)o.onState("on")}catch(e){}return new Promise(res=>{if(!(SRC&&!srBlocked))return res({text:"",err:srBlocked?"denied":"nomic"});stopSay();let r;try{r=new SRC()}catch(e){srBlocked=true;return res({text:"",err:"nomic"})}
 r.lang=o.code;r.continuous=true;r.interimResults=true;try{r.maxAlternatives=3}catch(e){}
 if(!noPhrases&&window.SpeechRecognitionPhrase&&"phrases" in r&&o.phrases&&o.phrases.length){try{const seen=new Set(),ph=[];o.phrases.forEach(w=>{const k=w.toLowerCase();if(w.length>=3&&!seen.has(k)&&ph.length<80){seen.add(k);ph.push(new SpeechRecognitionPhrase(w,3))}});r.phrases=ph}catch(e){noPhrases=true}}
 /* What was heard. "cur" is the recogniser's current list of results, read as a whole every time (so a result that is sent again,
    or grows, is never counted twice). "kept" are the stretches before it. Phones begin a new list after every pause – some end
    the recognition (onend, then it is started again), an iPhone often just lets the text begin again inside the same recognition.
    Neither may wipe what was said before: a list that starts over is set aside first. Listening only ends after real silence;
    a sentence that is being repeated and is clearly not finished gets more patience. */
 const kept=[];let cur="",open=false,finSeen="",done=false,last=0,lastFinal=0,timer=0,restarts=0;const t0=Date.now(),maxMs=o.maxMs||30000,quiet=o.quietMs||2000,fq=o.finalMs||Math.min(quiet,1000),need=o.expect?words(o.expect).length:0;
 // two stretches side by side: words said twice at the seam (the recogniser repeats them, or the learner starts the phrase again) count once
 const join=(a,b)=>{if(!a)return b;if(!b)return a;const A=a.split(" "),B=b.split(" "),wa=words(a),wb=words(b);if(wa.length!==A.length||wb.length!==B.length)return a+" "+b;for(let k=Math.min(wa.length,wb.length);k>0;k--){if(wa.slice(-k).join(" ")===wb.slice(0,k).join(" "))return k===B.length?a:a+" "+B.slice(k).join(" ")}return a+" "+b};
 const text=()=>[...kept,cur].reduce((x,y)=>join(x,String(y||"").replace(/\s+/g," ").trim()),"");
 const short=()=>need>=3&&words(text()).length<need*.7;
 const over=n=>{if(!text())return false;const more=short()?2600:0;return (last&&n-last>Math.max(quiet,more))||(lastFinal&&!open&&n-lastFinal>Math.max(fq,more))};
 // does the list start over? Only after a pause (while someone speaks, results follow each other quickly and are corrections):
 // clearly shorter than before, or entirely different words
 const fresh=(a,b,gap)=>{if(!a||!b||gap<800)return false;const A=words(a),B=words(b);if(!A.length||!B.length)return false;let same=0;while(same<A.length&&same<B.length&&A[same]===B[same])same++;
  if(same===A.length)return false;return B.length<=A.length-2||B.length*2<=A.length||(same===0&&!B.some(w=>A.includes(w)))};
 // of several guesses take the one closest to what is expected (repeating a sentence); otherwise the recogniser's first
 const best=alts=>{if(!o.expect||alts.length<2)return alts[0].transcript;let bi=0,bs=-1;for(let a=0;a<alts.length;a++){const s=align(o.expect,alts[a].transcript).ratio+(a===0?.001:0);if(s>bs){bs=s;bi=a}}return alts[bi].transcript};
 const finish=err=>{if(done)return;done=true;clearInterval(timer);REC=null;try{r.onend=null;r.onresult=null;r.onerror=null;r.stop()}catch(e){}faceState("idle");res({text:text(),err:err||""})};
 r.onresult=e=>{let f="",it="";for(let i=0;i<e.results.length;i++){const R=e.results[i];if(!R||!R.length)continue;const tr=String(best(R)||"").replace(/\s+/g," ").trim();if(R.isFinal)f=join(f,tr);else it=(it+" "+tr).trim()}
  const n=Date.now(),next=join(f,it);if(fresh(cur,next,last?n-last:0))kept.push(cur);cur=next;open=!!it;if(f&&f!==finSeen){finSeen=f;lastFinal=n}last=n;if(o.onText)try{o.onText(text())}catch(x){}};
 r.onerror=e=>{const c=e.error;if(c==="phrases-not-supported"&&!noPhrases){noPhrases=true;return}
  if(c==="not-allowed"||c==="service-not-allowed"){srBlocked=true;finish("denied")}else if(c==="language-not-supported")finish("lang");else if(c==="audio-capture")finish("nomic")};
 // phones end the recognition after every short pause: keep listening until the learner has really been quiet (thinking pauses are normal)
 r.onend=()=>{if(done)return;if(cur){kept.push(cur);cur=""}open=false;finSeen="";const n=Date.now();if(over(n))return finish();if(n-t0<maxMs&&restarts++<12){try{r.start()}catch(e){finish(text()?"":"nomic")}}else finish()};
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
/* ---- help with writing whole sentences ----
   A new language is first recognised, then put together from given words, and only then recalled freely. Asking a beginner to
   write a whole sentence from memory overloads working memory and discourages, so the help is there at the start and fades:
     0  a sentence is built from word cards (the first three goals of A1) – nothing has to be remembered letter by letter
     1  a sentence is written; the words can be shown, and come by themselves on a second try (the rest of A1, and A2)
     2  a sentence is written without help (B1 and above)
   The stage follows the learner (p.hs, −2 … +2): whoever writes the sentences alone moves on earlier, whoever misses most of
   them gets more help again. Lessons that went very well or badly altogether (dial +2 / −2) move it one stage too. */
const helpBase=p=>{const li=lvI(p);return li<=0?(p.unit<3?0:1):li===1?1:2};
function helpStage(p){p=p||P();if(!p)return 2;return Math.max(0,Math.min(2,helpBase(p)+(p.hs||0)+(p.dial>=2?1:p.dial<=-2?-1:0)))}
// after a lesson. w = {n: sentences that had to be produced, ok: right at the first go, own: of those, written without the words}
function helpAfter(p,w){if(!w||!(w.n>=2))return 0;const s=helpStage(p),r=w.ok/w.n,d=r<.5&&s>0?-1:r>=.8&&w.own>=2&&s<2?1:0;p.hs=Math.max(-2,Math.min(2,(p.hs||0)+d));return d}
// what the lesson writer is told about it
const HELPN=["START OF THE LANGUAGE: the learner cannot yet recall or spell words of this language from memory. Introduce exactly 6 new vocabulary items. Every exercise sentence is made only of words that occur in this lesson's dialogue or vocabulary (plus names). At most 2 \"translate\" exercises, each ONE main clause of at most 5 words – the learner builds it from word cards. Dialogue turns have at most 6 words. The \"write\" task can be solved by combining and completing chunks from the vocabulary (the learner sees them as building blocks), and its model is 2 very short sentences.",
 "EARLY LEARNER: every \"translate\" exercise is ONE main clause of at most 7 words and uses only words from this lesson or from the words already met. The \"write\" task can be solved with this lesson's chunks.",""];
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
function setLevel(p,lv){p.after=null;p.level=lv;p.unit=0;p.dial=0;p.hs=0;p.rec=[];p.est=[];p.next=null;p.lv0=false}
// how the learner copes in a conversation, turn by turn
function copeNote(k){const c=k.cope.slice(-3);if(c.length<2)return"";const hard=c.filter(x=>x==="hard").length,easy=c.filter(x=>x==="easy").length;
 if(hard>=2)return"ADAPT NOW: the learner is struggling. Use very short, simple sentences, speak about concrete things, and ask yes/no or either-or questions.";
 if(easy>=2)return"ADAPT NOW: the learner copes easily. Raise the level a little: ask open questions, ask for reasons and details, use slightly richer language.";return""}

/* ================= Claude ================= */
const hasKey=()=>{try{return !STANDALONE||!!plKey()}catch(e){return true}};
const bad=m=>Object.assign(new Error(m||"bad answer"),{code:"invalid_json"});
let askErr=null;
async function ask(prompt,o){if(typeof sample==="undefined"||!sample)throw askErr=Object.assign(new Error("no claude"),{code:"no_key"});try{const j=await sample.json(prompt,o||{});askErr=null;return j}catch(e){askErr=e;throw e}}
// why it did not work, in the learner's own language (e: the error, otherwise the last one)
const whyFail=e=>{const c=(e||askErr||{}).code;return t({no_key:"needKey",bad_key:"errKey",credit:"errCredit",network:"errNet",rate_limited:"errBusy"}[c]||"errLoad")};
const LVRULE={A1:"present tense, only the most common 500 words, sentences of 4–7 words, concrete everyday things, speak like to a beginner",A2:"simple past and future allowed, about 1000 common words, sentences up to 10 words",B1:"natural everyday language with some subordinate clauses, common idioms made clear by context",B2:"natural, nuanced language with idiomatic expressions and varied structures"};
const WLEN={A1:[8,"2–3 short sentences"],A2:[20,"4–5 sentences"],B1:[45,"a short paragraph of about 60 words"],B2:[80,"a structured text of about 110 words"]};
// the learner's own language as this app writes it, and how the learner is addressed
const NAT={de:"German as it is written in Switzerland (always ss, never ß; quotation marks « »)",fr:"French",pt:"Portuguese (European spelling)",en:"English (British spelling)"};
const DU={de:"du",fr:"tu",pt:"tu",en:"you"};
const TN=()=>tutor().name,TW=()=>tutor().g==="m"?"a man":"a woman";
const who=p=>`${p.name}, ${p.kid?"a child of about 11–13 in Switzerland":"an adult"}; native language ${LNEN[p.from]}; learning ${VARN[p.to][va(p)]}; CEFR level ${p.level}${p.lv0&&p.level==="A1"?" (complete beginner)":""}${p.why?"; learns for: "+p.why:""}${p.interests?"; interests: "+p.interests:""}`;
const state=p=>{const sk=SK.map(k=>skillV(p,k)===null?"":SKEN[k]+" "+Math.round(skillV(p,k)*100)+"%").filter(Boolean).join(", "),w=weakest(p);
 return `ADAPTATION: ${DIAL[String(p.dial)]}${sk?` Success so far: ${sk}.`:""}${w?` Weakest area: ${SKEN[w]} – give it extra, well-supported practice in this lesson.`:""}`};
// what "correct" means, said in every prompt that writes teaching material
const QM={de:"« »",fr:"« »",pt:"« »",en:"“ ”"};
const QUAL=p=>{const ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)];return `LANGUAGE QUALITY – nothing may reach the learner with a mistake in it: all ${tg} is correct, natural ${vn} (spelling with every accent and capital letter, grammar, agreement) and never mixes in forms or words of another variety of ${tg}. Everything in ${ui} is correct ${NAT[p.from]} and addresses the learner as «${DU[p.from]}». Every translation says exactly what the ${tg} says: same meaning, same person, same tense, nothing added or left out.
READ ALOUD: the ${ui} texts are spoken by a voice that switches to a native ${tg} pronunciation for quoted words. So wherever a ${ui} text (goal, explain, tip, why, hint, task, scene) contains a ${tg} word, form or example, put exactly those ${tg} words in quotation marks ${QM[p.from]}, and use quotation marks for nothing else (a ${ui} translation stands without them). Never use the learner's own name or private details (surname, employer, address) in any text.`};
const EXTYPES=(ui,tg)=>`{"type":"mc","q":"<${tg} sentence with ___>","opts":["","",""],"answer":"<the one correct option, copied exactly from opts>","why":"<${ui}, one sentence>"}
{"type":"gap","q":"<${tg} sentence with exactly one ___>","a":["<answer>","<every other answer that is also correct here>"],"hint":"<${ui}: the base form or the meaning of the missing word – never the answer itself>","why":"<${ui}, one sentence>"}
{"type":"order","a":"<correct ${tg} sentence of 4–8 words, without a comma>","alt":["<every other correct order of exactly the same words, if there is one>"],"n":"<${ui} meaning>"}
{"type":"fix","q":"<${tg} sentence with exactly ONE typical learner error in the lesson's grammar>","a":["<the corrected sentence>","<another fully correct version, if there is one>"],"why":"<${ui}: what was wrong>"}
{"type":"translate","n":"<${ui} sentence>","a":["<${tg} model answer>","<alternative>"],"why":"<${ui}: the point to watch>"}
Rules: in "mc" exactly one option is correct and every other option is clearly wrong in this sentence (not merely less usual); in "gap" there is exactly one blank ___ and "a" holds every word that is correct there – if many words would fit, change the sentence until only the intended ones do; in "fix" every word except the error stays the same.`;
// A lesson is written in three parts, so that it can begin after the first: «core» (dialogue, words, grammar), then at the same time «ex» (the
// exercises) and «rest» (writing, repeating, role-play). Without a part the prompt asks for the whole lesson. ref: the core, for the other two
const LPART={core:["title","goal","dialogue","check","vocab","grammar"],ex:["exercises"],rest:["write","shadow","roleplay"]};
function lessonPrompt(p,part,ref){const want=x=>!part||part===x,ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)],lv=p.level,u=p.unit,nEx=p.mins<=5?5:p.mins<=10?7:p.mins<=15?9:11;
 const known=(p.srs||[]).slice(-40).map(x=>x.t).join("; "),weak=(p.errs||[]).slice(-6).map(x=>x.better+(x.why?" ("+x.why+")":"")).join(" | "),times=((p.units||{})[lv+":"+u]||{}).n||0;
 return `You are an expert ${tg} teacher writing one lesson for a self-study app in which a tutor speaks with the learner. The lesson trains all skills: listening, vocabulary, grammar, writing and speaking.
LEARNER: ${who(p)}.
UNIT ${u+1} of 8 at ${lv}: "${UNITS[lv][u][3]}". Grammar focus of this unit: ${GRAM[p.to][lv][u]}. Take the ONE structure from it that is most useful for the unit's goal as this lesson's grammar point.${times?` The learner has done this unit ${times} time(s) before without reaching the goal: use a NEW situation, new sentences and new exercises on the same goal, and explain the grammar from a different angle.`:""}
${state(p)}${HELPN[helpStage(p)]?"\n"+HELPN[helpStage(p)]:""}
${known?`Words already met (reuse some naturally, do not present them as new): ${known}.`:""}
${weak?`Earlier mistakes to recycle gently inside the exercises: ${weak}.`:""}
PRINCIPLES: understandable input slightly above the learner's level; high-frequency words; every dialogue line must be reusable in real life; exactly one grammar point, explained briefly and concretely with a clear pattern, contrasted with ${ui} where that helps; the exercises practise what the dialogue and the grammar introduced, going from recognising to producing; the level is ${lv}: ${LVRULE[lv]}. ${p.kid?"Topics, names and humour a 12-year-old enjoys; nothing about romance, alcohol, violence or frightening things.":"Adult everyday, travel and work situations."} The same people with the same names appear throughout the lesson.
THE TUTOR who speaks with the learner is called ${TN()} and is ${TW()}: in the role-play the tutor plays ${tutor().g==="m"?"a male":"a female"} character, and the tutor's lines (the opener) use the forms ${TW()} uses; where a text mentions the tutor, it says ${TN()}.
${QUAL(p)}
Explanations, translations, questions about the text, hints and reasons are written in ${ui}. The material to learn is written in ${tg}.
${ref?`THE FIRST PART OF THIS LESSON is written already. What you write now belongs to it: the same people, words and grammar point, nothing that contradicts it.
${listing(ref)}
`:""}Return JSON in exactly this shape (no markdown, no comments)${part?" – only this part of the lesson, nothing else":""}:
{${[want("core")&&`"title":"<lesson title in ${ui}>","goal":"<in ${ui}: the words that complete the sentence «${UI[p.from].goal} …» correctly, written as the continuation of that sentence and ending with a full stop>",
"dialogue":{"scene":"<one sentence in ${ui}: who is talking, where>","lines":[{"who":"<first name>","t":"<${tg}>","n":"<${ui}>"}]},
"check":[{"q":"<question about the dialogue, in ${ui}>","opts":["<${ui}>","<${ui}>","<${ui}>"],"answer":"<the one correct option, copied exactly from opts>"}],
"vocab":[{"t":"<${tg} word or chunk; nouns with their article>","n":"<${ui}>","ex":"<short ${tg} example sentence>"}],
"grammar":{"title":"<${ui}>","explain":"<2–4 short sentences in ${ui}>","pattern":[["<${ui} label or ${tg} form>","<${tg} form>"]],"examples":[{"t":"<${tg}>","n":"<${ui}>"}],"tip":"<one memory hook in ${ui}>"}`,want("ex")&&`"exercises":[<the exercise objects described below>]`,want("rest")&&`"write":{"task":"<${ui}: a small real-life writing task that uses this lesson's language, e.g. a message, a note, a short description>","model":"<a good ${tg} answer: ${WLEN[lv][1]}>"},
"shadow":[{"t":"<${tg} sentence from the lesson, 4–9 words>","n":"<${ui}>"}],
"roleplay":{"scene":"<${ui}: the situation, who the learner is, who the tutor plays>","goals":["<${ui}>","<${ui}>","<${ui}>"],"phrases":[{"t":"<${tg}>","n":"<${ui}>"}],"opener":"<the tutor's first line in ${tg}; it ends with a question>","openerN":"<${ui}>","openerHint":"<what the learner could answer, in ${tg}>","turns":[{"t":"<${tg}: the tutor's next line – one short reaction, then one question>","n":"<${ui}>","hint":"<${tg}: a possible answer of 2–7 words>"}]}`].filter(Boolean).join(",\n")}}
Sizes: ${[want("core")&&`dialogue 6–8 short turns between two speakers; check 2 questions that can be answered from the dialogue alone; vocab 6–10 items as the notes above say (default 8); grammar "pattern" is a small table of 3–6 rows with 2 columns that shows the forms at a glance; grammar 3 examples`,want("rest")&&`shadow 3 sentences; roleplay 3 goals, 4 phrases and exactly 5 "turns": the tutor's lines after the opener, spoken one after the other. They are recorded before the conversation, so each must fit whatever the learner has just answered to the line before (react in general terms, never repeat or assume a detail), lead naturally through the three goals, and stay in the role; the last one says goodbye, asks nothing, and its hint is empty`,want("ex")&&`exercises exactly ${nEx}, ordered from easy to hard, at least ${Math.max(3,Math.round(nEx*.6))} of them on the grammar point, using these types (each type at least once):
${EXTYPES(ui,tg)}`].filter(Boolean).join("; ")}
Before you answer, read every ${tg} sentence once more as a native speaker of ${vn} would${want("ex")?", and solve every exercise once more as a strict examiner would":""}.`}
// the same shapes as schemas for the interface: every field is required, nothing else can come
const SC=(()=>{const s={type:"string"},l=items=>({type:"array",items}),o=(...k)=>{const p={};for(const x of k)if(Array.isArray(x))p[x[0]]=x[1];else p[x]=s;return{type:"object",properties:p,required:Object.keys(p),additionalProperties:false}},tn=o("t","n");
 return{core:o("title","goal",["dialogue",o("scene",["lines",l(o("who","t","n"))])],["check",l(o("q",["opts",l(s)],"answer"))],["vocab",l(o("t","n","ex"))],["grammar",o("title","explain",["pattern",l(l(s))],["examples",l(tn)],"tip")]),
  ex:o(["exercises",l(o(["type",{type:"string",enum:["mc","gap","order","fix","translate"]}],"q",["opts",l(s)],"answer",["a",l(s)],["alt",l(s)],"n","hint","why"))]),
  rest:o(["write",o("task","model")],["shadow",l(tn)],["roleplay",o("scene",["goals",l(s)],["phrases",l(tn)],"opener","openerN","openerHint",["turns",l(o("t","n","hint"))])])}})();
const S_=x=>typeof x==="string"?x.trim():"",A_=x=>Array.isArray(x)?x:[];
// a multiple-choice item: the correct option is named by its text (a number only counts where no text is given); null if the item is not sound
function mcOf(x){const q=S_(x&&x.q),opts=A_(x&&x.opts).map(S_).filter(Boolean);if(!q||opts.length<2||new Set(opts.map(o=>o.replace(/\s+/g," "))).size!==opts.length)return null;
 let a=-1;if(typeof x.answer==="string"&&x.answer.trim()){const w=x.answer.trim();a=opts.indexOf(w);if(a<0)a=opts.findIndex(o=>norm(o)===norm(w)&&norm(w))}else if(/^\d+$/.test(String(x.a)))a=+x.a;
 return a>=0&&a<opts.length?{q,opts,a}:null}
function fixEx(list){const out=[],uniq=a=>[...new Set(a)];
 for(const x of A_(list)){const ty=S_(x&&x.type);
  if(ty==="mc"){const m=mcOf(x);if(m)out.push({type:"mc",q:m.q.replace(/_{3,}/g,"___"),opts:m.opts,a:m.a,why:S_(x.why),lv:S_(x.lv)})}
  else if(ty==="gap"){const q=S_(x.q).replace(/_{3,}/g,"___"),a=uniq(A_(x.a).map(S_).filter(Boolean));let hint=S_(x.hint);if(a.some(y=>norm(y)===norm(hint)))hint="";
   if((q.match(/___/g)||[]).length===1&&a.length)out.push({type:"gap",q,a,hint,why:S_(x.why)})}
  else if(ty==="order"){const a=S_(Array.isArray(x.a)?x.a[0]:x.a),w=a.replace(/[.!?…]+$/,"").split(/\s+/).filter(y=>/[\p{L}\p{N}]/u.test(y)),key=s=>words(s).sort().join(" ");
   if(w.length>=3&&w.length<=10)out.push({type:"order",a,alt:uniq(A_(x.alt).map(S_).filter(y=>y&&norm(y)!==norm(a)&&key(y)===key(a))),n:S_(x.n),w})}
  else if(ty==="fix"){const q=S_(x.q),a=uniq(A_(x.a).map(S_).filter(Boolean));if(q&&a.length&&!a.some(y=>norm(y)===norm(q)))out.push({type:"fix",q,a,why:S_(x.why)})}
  else if(ty==="translate"){const a=uniq(A_(x.a).map(S_).filter(Boolean));if(S_(x.n)&&a.length)out.push({type:"translate",n:S_(x.n),a,why:S_(x.why)})}}
 return out}
function fixLesson(j,part){if(!j||typeof j!=="object")return null;
 const d=j.dialogue||{},g=j.grammar||{},rp=j.roleplay||{},w=j.write||{},L={title:S_(j.title),goal:S_(j.goal),dialogue:{scene:S_(d.scene),lines:A_(d.lines).map(x=>({who:S_(x&&x.who),t:S_(x&&x.t),n:S_(x&&x.n)})).filter(x=>x.t)},
  check:A_(j.check).map(mcOf).filter(Boolean).map(m=>({type:"mc",q:m.q,opts:m.opts,a:m.a})),
  vocab:A_(j.vocab).map(x=>({t:S_(x&&x.t),n:S_(x&&x.n),ex:S_(x&&x.ex)})).filter((x,i,a)=>x.t&&x.n&&a.findIndex(y=>norm(y.t)===norm(x.t))===i),
  grammar:{title:S_(g.title),explain:S_(g.explain),pattern:A_(g.pattern).map(r=>A_(r).map(S_).slice(0,3)).filter(r=>r.length>=2&&r[0]).slice(0,7),examples:A_(g.examples).map(x=>({t:S_(x&&x.t),n:S_(x&&x.n)})).filter(x=>x.t),tip:S_(g.tip)},
  exercises:fixEx(j.exercises),write:{task:S_(w.task),model:S_(w.model)},shadow:A_(j.shadow).map(x=>({t:S_(x&&x.t),n:S_(x&&x.n)})).filter(x=>x.t).slice(0,4),
  roleplay:{scene:S_(rp.scene),goals:A_(rp.goals).map(S_).filter(Boolean),phrases:A_(rp.phrases).map(x=>({t:S_(x&&x.t),n:S_(x&&x.n)})).filter(x=>x.t),opener:S_(rp.opener),openerN:S_(rp.openerN),openerHint:S_(rp.openerHint),turns:A_(rp.turns).map(x=>({t:S_(x&&x.t),n:S_(x&&x.n),hint:S_(x&&x.hint)})).filter(x=>x.t).slice(0,7)}};
 if(j.chk&&typeof j.chk==="object")L.chk=j.chk;if(typeof j.tu==="string")L.tu=j.tu;if(j.pre)L.pre=1;
 if(j.open)L.open=j.open;const C=L.dialogue.lines.length>=3&&L.vocab.length>=3,E=L.exercises.length>=3;
 return (part==="core"?C:part==="ex"?E:part==="rest"?L.shadow.length&&L.roleplay.opener:C&&E)?L:null}
// rules that need no second opinion (see natT and tgT above): applied to every text Claude wrote for a lesson or an exercise
function lintLesson(p,L){const n=s=>natT(p,s),g=s=>tgT(p,s),pair=x=>({t:g(x.t),n:n(x.n)});
 const ex=x=>{const o=Object.assign({},x);if(o.why)o.why=n(o.why);if(o.hint)o.hint=n(o.hint);
  if(o.type==="mc"){o.q=g(o.q);o.opts=o.opts.map(g)}else if(o.type==="gap"||o.type==="fix"){o.q=g(o.q);o.a=o.a.map(g)}else if(o.type==="order"){o.a=g(o.a);o.alt=(o.alt||[]).map(g);o.n=n(o.n)}else if(o.type==="translate"){o.n=n(o.n);o.a=o.a.map(g)}return o};
 const out={exercises:(L.exercises||[]).map(ex)};if(L.title===undefined)return out;
 const G=L.grammar,R=L.roleplay,stem=UI[p.from].goal;let goal=n(L.goal).replace(/^[….\s]+/,"");if(goal.toLowerCase().startsWith(stem.toLowerCase()))goal=goal.slice(stem.length).replace(/^[\s,:…]+/,"");if(goal&&!/[.!?…]$/.test(goal))goal+=".";
 return Object.assign(out,{title:n(L.title).replace(/[.:]$/,""),goal,dialogue:{scene:n(L.dialogue.scene),lines:L.dialogue.lines.map(x=>({who:tidy(x.who),t:g(x.t),n:n(x.n)}))},
  check:L.check.map(x=>Object.assign({},x,{q:n(x.q),opts:x.opts.map(n)})),vocab:L.vocab.map(x=>({t:g(x.t),n:n(x.n),ex:g(x.ex)})),
  grammar:{title:n(G.title),explain:n(G.explain),pattern:G.pattern.map(r=>r.map(c=>mixT(p,c))),examples:G.examples.map(pair),tip:n(G.tip)},
  write:{task:n(L.write.task),model:g(L.write.model)},shadow:L.shadow.map(pair),roleplay:{scene:n(R.scene),goals:R.goals.map(n),phrases:R.phrases.map(pair),opener:g(R.opener),openerN:n(R.openerN||""),openerHint:g(R.openerHint||""),turns:(R.turns||[]).map(x=>({t:g(x.t),n:n(x.n),hint:g(x.hint)}))},chk:L.chk,tu:L.tu})}

/* ---- the second check ----
   Whatever Claude writes for learning – a lesson, a placement test, a set of exercises – is proofread by a second pass before the
   learner sees it. The second pass is a strict proofreader who solves every exercise without the key. It returns only what has to
   change, addressed by the path of the item; a fault that cannot be repaired removes the item. Without this check nothing is offered. */
const rawEx=x=>{const o=JSON.parse(JSON.stringify(x));delete o.w;if(Array.isArray(o.opts)){o.answer=o.opts[o.a];delete o.a}return o};   // the right option is named by its text, never by a number
function toRaw(L){const r=JSON.parse(JSON.stringify(L));if(r.check)r.check=r.check.map(rawEx);r.exercises=(r.exercises||[]).map(rawEx);return r}
function listing(r){const out=[],add=(k,v)=>out.push(k+": "+JSON.stringify(v));
 if(r.title!==undefined&&r.dialogue){add("title",r.title);add("goal",r.goal);add("dialogue.scene",r.dialogue.scene);r.dialogue.lines.forEach((x,i)=>add(`dialogue.lines[${i}]`,x));r.check.forEach((x,i)=>add(`check[${i}]`,x));r.vocab.forEach((x,i)=>add(`vocab[${i}]`,x));add("grammar",r.grammar)}
 r.exercises.forEach((x,i)=>add(`exercises[${i}]`,x));
 if(r.write){add("write",r.write);r.shadow.forEach((x,i)=>add(`shadow[${i}]`,x));add("roleplay",r.roleplay)}
 return out.join("\n")}
function reviewPrompt(p,raw,kind,ref){const ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)],what=kind==="lesson"?"lesson":kind==="placement"?"placement test":"set of grammar exercises";
 return `You are the second teacher: a strict proofreader who is a native speaker of ${vn} and also writes flawless ${NAT[p.from]}. A colleague wrote the ${what} below for this learner: ${who(p)}. Nothing may reach the learner with a mistake in it. Check every line:
1. ${tg} text: spelling (accents, capital letters, apostrophes, hyphens), grammar, agreement, word order, and whether a native speaker of ${vn} would really say it this way. It is ${vn} throughout – no forms or words of another variety of ${tg}.
2. ${ui} text: correct ${NAT[p.from]}, addressing the learner as «${DU[p.from]}»; every translation says exactly what the ${tg} says (same meaning, same person, same tense, nothing added or left out). Every ${tg} word or form inside a ${ui} text stands in quotation marks ${QM[p.from]}, and nothing else does.
3. Grammar explanation and table: factually right, not misleading, and in agreement with the examples.
4. Every exercise – solve it yourself first, without looking at the key:
 – "mc": the given answer is correct, and every other option is clearly wrong in this sentence.
 – "gap": every word that is correct in the blank is listed in "a". If a word that is not listed would also be correct, add it; if many would fit, rewrite the sentence so that only the listed ones do. The hint is true and is not the answer itself.
 – "order": the sentence is correct; "alt" lists every other correct order of exactly the same words, and nothing else.
 – "fix": "q" contains exactly one error; every sentence in "a" is fully correct.
 – "translate": "a" lists the most natural translations of "n"; all of them are correct.
5. Questions about the dialogue can be answered from the dialogue alone, and only the given answer is right.${kind==="lesson"?`
6. The level is ${p.level} (${LVRULE[p.level]}); the same people have the same names throughout${p.kid?"; everything suits a child of about 12":""}.`:kind==="placement"?`
6. Each item really tests its level ("lv"), and a learner below that level cannot guess the answer from the sentence.`:""}
${ref?`FOR REFERENCE – the first part of the same lesson, checked already. Where the material disagrees with it, the reference is right. Return no changes for the reference.
${listing(ref)}
`:""}Change only what is wrong and leave everything that is correct exactly as it is. Do not rephrase for taste.
THE MATERIAL – one item per line, as path: value
${listing(raw)}
Return JSON only: {"changes":[{"path":"<a path exactly as above>","value":<the complete corrected value in the same shape; null removes an item of check, vocab, exercises or shadow that cannot be repaired>,"why":"<English, a few words>"}]}
If everything is correct, return {"changes":[]}.`}
// applies the proofreader's corrections to the material; returns how many were applied. A path names a whole item
// ("exercises[2]", "grammar") or one field of it ("dialogue.lines[1].t", "exercises[2].a"); what does not exist is ignored
function applyChanges(raw,changes){const del=[];let n=0;
 for(const c of A_(changes).slice(0,60)){const path=String(c&&c.path||"").trim();if(!/^[a-z]+(\.[a-z]+|\[\d+\])*$/i.test(path)||c.value===undefined)continue;
  const tok=path.match(/[a-z]+|\[\d+\]/gi).map(x=>x[0]==="["?+x.slice(1,-1):x);let host=raw,ok=true;
  for(const k of tok.slice(0,-1)){host=host==null?undefined:host[k];if(host===null||typeof host!=="object"){ok=false;break}}
  const key=tok[tok.length-1];if(!ok||host[key]===undefined||(Array.isArray(host)&&(typeof key!=="number"||key>=host.length)))continue;const old=host[key];
  if(c.value===null){if(tok.length===2&&typeof key==="number"&&["check","vocab","exercises","shadow"].includes(tok[0])&&!del.some(d=>d[0]===host&&d[1]===key)){del.push([host,key]);n++}continue}
  if(typeof c.value!==typeof old||Array.isArray(c.value)!==Array.isArray(old))continue;
  if(old&&typeof old==="object"&&!Array.isArray(old)){for(const f of ["lv","type"])if(old[f]&&!c.value[f])c.value[f]=old[f]}
  host[key]=c.value;n++}
 del.sort((x,y)=>y[1]-x[1]).forEach(d=>d[0].splice(d[1],1));return n}
async function secondCheck(p,raw,kind,ref){const j=await ask(reviewPrompt(p,raw,kind,ref),{maxTokens:6000,effort:"medium"});if(!j||!Array.isArray(j.changes))throw bad();return applyChanges(raw,j.changes)}
// one lesson is always being prepared ahead; the same request is never sent twice. A lesson is written, tidied by rule, proofread
// by the second pass and tidied again – only then is it offered. les.chk records the check (n = how many corrections it made).
// … and for the help with writing the learner has now (a lesson from before that was noted counts as written for free writing)
const hsOf=L=>L.hs===undefined?2:L.hs;
const lessonFits=p=>{const n=p.next,L=n&&n.les;return !!(L&&(n.pos||(!(hasCourse(p)&&!L.pre&&(!CRS[courseId(p)]||courseLes(p)))&&L.chk&&(L.tu||"lena")===tutorId()&&hsOf(L)===helpStage(p))))};
/* ---- how a lesson is made ----
   One lesson in one piece took minutes: written, proofread as a whole, and only then offered. Now the core is written and proofread first and
   the lesson is offered; exercises, writing and role-play are written and proofread at the same time while the learner listens to the
   dialogue and learns the words. L.open names the parts that are still missing. Nothing is shown before its second check. */
const cutPart=(L,part)=>{const r=toRaw(L),o={exercises:[]};for(const k of LPART[part])o[k]=r[k];return o};
const cutJ=(j,part)=>{const o={};for(const k of LPART[part])o[k]=j[k];return o};
const tidyPart=(p,j,part)=>{const F=x=>x&&fixLesson(cutJ(x,part),part);let L=F(j);if(L)L=F(toRaw(lintLesson(p,L)));return L?cutPart(L,part):null};
// writes one part and has it checked. Three attempts, each a little different: another try with the same settings often fails the same way.
// ref: the core for the writer, refOk: a promise of the checked core for the proofreader
async function makePart(p,part,o){o=o||{};let last,d=o.kept||null;
 for(let i=0;i<3;i++){try{
   if(!d){if(o.phase)o.phase("write");const j=await ask(lessonPrompt(p,part,o.ref),{maxTokens:part==="core"?4500:4000,schema:i<2?SC[part]:undefined,effort:i?"medium":"low",modelTier:i<2?undefined:"spare"});d=tidyPart(p,j,part);if(!d){last=bad(part+": "+LPART[part].map(k=>k+" "+(Array.isArray(j&&j[k])?j[k].length:j&&j[k]?"ok":"–")).join(", "));continue}}
   if(o.draft)o.draft(d);if(o.phase)o.phase("check");const ref=o.refOk?await o.refOk():null,raw=JSON.parse(JSON.stringify(d)),n=await secondCheck(p,raw,"lesson",ref),ok=tidyPart(p,raw,part);
   if(!ok){d=null;last=bad(part+": check");continue}                                    // the check took too much away: the part is written anew
   return{raw:ok,n}}
  catch(e){last=e;if(e&&["no_key","bad_key","credit"].includes(e.code))break;if(e&&e.code==="rate_limited"&&!window.__TU_FAST)await sleep(Math.min(20,e.wait||4)*1000)}}
 throw last||bad()}
// the parts that are being written now, by lesson; a part arrives in the lesson itself, wherever it is shown or kept
const PARTS=new WeakMap();
function partIn(p,L,part,pr){let m=PARTS.get(L);if(!m)PARTS.set(L,m={});
 const q=m[part]=pr.then(r=>{const F=fixLesson(cutJ(r.raw,part),part),same=[L,p.next&&p.next.les,p.after&&p.after.les].filter((x,i,a)=>x&&x.open&&x.open[part]&&(x===L||x.id===L.id)&&a.indexOf(x)===i);
   for(const x of same){for(const k of LPART[part])x[k]=F[k];x.chk.n+=r.n;delete x.open[part];if(!Object.keys(x.open).length)delete x.open}
   keep();try{warmLesson(L,p,TU.les&&TU.les.L===L?{step:TU.les.steps[TU.les.i]}:{base:TU.les?.5:1})}catch(e){}return L});
 q.catch(()=>{if(m[part]===q)delete m[part]});return q}
// what is still missing of a lesson (after closing the app, or when a request failed) is asked for now; part: wait for this one only
function complete(p,L,part){if(!L||!L.open||(part&&!L.open[part]))return Promise.resolve(L);const m=PARTS.get(L)||{},ref=cutPart(L,"core");
 return Promise.all(Object.keys(L.open).filter(x=>!part||x===part).map(x=>m[x]||partIn(p,L,x,makePart(p,x,{ref,refOk:async()=>ref})))).then(()=>L)}
// p: the learner (for a lesson ahead: as he or she will be then), real: the profile it is for. Resolves as soon as the lesson can begin.
async function makeLesson(p,real,o){let side=null,of=null;const core=makePart(p,"core",{kept:o.kept,phase:o.phase,draft:d=>{if(of===d)return;of=d;if(o.draft)o.draft(fixLesson(cutJ(d,"core"),"core"));
   side={};for(const x of["ex","rest"]){side[x]=makePart(p,x,{ref:d,refOk:()=>core.then(r=>r.raw)});side[x].catch(()=>{})}}});
 const r=await core,L=fixLesson(cutJ(r.raw,"core"),"core");L.id=Math.random().toString(36).slice(2,9);L.open={ex:1,rest:1};L.chk={n:r.n,at:Date.now()};L.tu=o.tu;L.hs=o.hs;
 for(const x in side)partIn(real,L,x,side[x]).catch(()=>{});return L}
/* The next lesson is prepared while this one is still running (from the exercises on), for the case that the goal is reached – so it is ready,
   with its recordings, when it is wanted. It waits in p.after. */
const AHEAD={};
function nextStep(p){const li=LEVELS.indexOf(p.level),u=p.unit+1;return u<8?{level:p.level,unit:u}:li<LEVELS.length-1?{level:LEVELS[li+1],unit:0}:null}
function aheadLesson(p,L){try{const s=nextStep(p);if(!s||!hasKey())return;const q=Object.assign({},p,s,{next:null,after:null,dial:s.unit?p.dial:Math.min(p.dial,0),srs:[...(p.srs||[]),...L.vocab.map(x=>({t:x.t,n:x.n}))]}),lk=lessonKey(q),tu=tutorId(),hs=helpStage(q);
  if(hasCourse(q)&&(!CRS[courseId(q)]||CRS[courseId(q)].then||courseLes(q)))return;if(p.after&&p.after.lk===lk&&(p.after.les.tu||"lena")===tu){complete(q,p.after.les).catch(()=>{});return}if(AHEAD[p.id]&&AHEAD[p.id].lk===lk)return;
  const a=AHEAD[p.id]={lk,pr:makeLesson(q,p,{tu,hs}).then(N=>{p.after={lk,les:N,at:Date.now()};keep();sayPublish(p);return N})};a.pr.catch(()=>{}).then(()=>{if(AHEAD[p.id]===a)delete AHEAD[p.id]})}catch(e){}}
// takes the lesson that was prepared ahead, if it is the right one; one written with more help than is needed now still fits
function adopt(p){const a=p.after;if(!a||!a.les||a.lk!==lessonKey(p)||(a.les.tu||"lena")!==tutorId()||hsOf(a.les)>helpStage(p)||(p.next&&p.next.pos)){if(a&&a.lk===lessonKey(p))p.after=null;return null}
 a.les.hs=helpStage(p);p.next={key:a.lk+":"+p.dial,les:a.les,at:a.at};p.after=null;keep();return a.les}
/* ---- ready-made lessons ----
   The first lessons of a course are written, proofread and recorded in advance (tools/tutor/course, tutor/course/*.json). They open at once,
   without a request to Claude, and speak with the natural voice from the first sentence. Claude writes a lesson when a goal is repeated
   (new situation, the learner's own mistakes) and for every level that has no ready-made lessons yet. */
const COURSES=["de-br"],CRS={};
const courseId=p=>p.from+"-"+recLang(p.to,p);
const hasCourse=p=>!!p&&COURSES.includes(courseId(p));
function courseLoad(p){const id=courseId(p);if(!hasCourse(p))return Promise.resolve(null);if(CRS[id]&&!CRS[id].then)return Promise.resolve(CRS[id]);
 return CRS[id]||(CRS[id]=fetch("tutor/course/"+id+".json?v="+(typeof TUV==="string"?TUV:"")).then(r=>r.ok?r.json():null).then(j=>CRS[id]=j||{},()=>{CRS[id]={};setTimeout(()=>{delete CRS[id]},20000);return null}))}
function courseLes(p,again){const c=CRS[courseId(p)],a=c&&!c.then&&c[p.level],raw=a&&a[Math.min(7,p.unit)];if(!raw||(!again&&((p.units||{})[p.level+":"+p.unit]||{}).n))return null;
 // the tutor's name, and «obrigada / obrigado» for the woman and the man
 const m=tutor().g==="m",j=JSON.parse(JSON.stringify(raw).replace(/\{T\}/g,TN()));if(m&&p.to==="pt"){const f=x=>x&&x.replace(/Obrigada/g,"Obrigado").replace(/obrigada/g,"obrigado"),r=j.roleplay;r.opener=f(r.opener);r.turns.forEach(x=>{x.t=f(x.t)})}
 const L=fixLesson(j);if(!L)return null;L.chk={n:0,at:0};L.tu=tutorId();L.hs=helpStage(p);L.pre=1;return L}
function prepare(p){
 if(!(p.next&&p.next.pos)&&hasCourse(p)){const id=courseId(p);if(!CRS[id]||CRS[id].then)return courseLoad(p).then(()=>prepare(p));
  const key=lessonKey(p)+":"+p.dial,L=courseLes(p);if(L){if(!(p.next&&p.next.les&&p.next.les.pre&&p.next.key===key&&lessonFits(p))){p.next={key,les:L,at:Date.now()};keep()}try{warmLesson(p.next.les,p)}catch(e){}return Promise.resolve(p.next.les)}}const tu=tutorId(),hs=helpStage(p),key=lessonKey(p)+":"+p.dial,gk=key+"|"+tu+"|"+hs;let have=p.next&&p.next.key===key&&p.next.les;if(have&&lessonFits(p)){complete(p,have).catch(()=>{});return Promise.resolve(have)}if(have&&((have.tu||"lena")!==tu||hsOf(have)!==hs))have=null;if(TU.gen[p.id]&&TU.gen[p.id].key===gk)return TU.gen[p.id].pr;
 const g={key:gk,phase:"write",note:null},phase=x=>{g.phase=x;try{if(g.note)g.note(x)}catch(e){}},kept=TU.draft&&TU.draft.id===p.id&&TU.draft.key===gk?TU.draft.les:null;
 const done=L=>{TU.draft=null;p.next={key,les:L,at:Date.now()};keep();try{warmLesson(L,p,{base:TU.les?.5:1})}catch(e){}return L};
 g.pr=(async()=>{
  if(!have){let L=adopt(p);if(!L&&AHEAD[p.id]&&AHEAD[p.id].lk===lessonKey(p)){await AHEAD[p.id].pr.catch(()=>{});L=adopt(p)}if(L){try{warmLesson(L,p)}catch(e){}complete(p,L).catch(()=>{});return L}}
  // a lesson from before there was a second check: it is only checked
  else{phase("check");const raw=toRaw(have),n=await secondCheck(p,raw,"lesson");let L=fixLesson(raw);if(L)L=fixLesson(toRaw(lintLesson(p,L)));if(L){L.chk={n,at:Date.now()};L.tu=tu;L.hs=hs;return done(L)}}
  // the second pass changes little: the recordings begin with the sentences now, while they are being checked
  return done(await makeLesson(p,p,{tu,hs,phase,kept:kept&&cutPart(kept,"core"),draft:d=>{TU.draft={id:p.id,key:gk,les:d};try{warmLesson(d,p,{base:TU.les?.5:1})}catch(e){}}}))})();
 TU.gen[p.id]=g;g.pr.then(()=>{},()=>{}).then(()=>{if(TU.gen[p.id]===g)delete TU.gen[p.id]});return g.pr}
// Claude could not write the lesson: the ready-made one of this unit (Brazilian Portuguese) can be done once more
function takeCourse(p,test){const L=hasCourse(p)?courseLes(p,true):null;if(L&&!test){p.next={key:lessonKey(p)+":"+p.dial,les:L,at:Date.now()};keep()}return !!L}
// exercises outside a lesson (grammar practice, placement test) get the same second check
async function checkedEx(p,list,kind){const tidyEx=l=>fixEx(lintLesson(p,{exercises:fixEx(l)}).exercises.map(rawEx));let ex=tidyEx(list);if(!ex.length)return ex;const raw={exercises:ex.map(rawEx)};
 for(let i=0;;i++){try{await secondCheck(p,raw,kind);break}catch(e){if(i||(e&&(e.code==="no_key"||e.code==="bad_key")))throw e}}
 return tidyEx(raw.exercises)}
/* ---- placement: twelve graded questions, three per level; the first level that is not yet secure is where the course starts ---- */
function placePrompt(p){const ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)];
 return `Write a short placement test for a learner of ${vn} whose native language is ${ui}${p.kid?" (a child of about 12: child-friendly content)":""}. 12 multiple-choice items: exactly 3 for each CEFR level A1, A2, B1, B2, in this order. Each item is one ${tg} sentence with a gap ___ and 4 options in ${tg}; exactly one option is correct and every other option is clearly wrong in this sentence. Within a level, test two typical grammar structures and one typical word or expression of that level; distractors are typical learner errors. A learner at a lower level must not be able to guess the answer from the sentence. All ${tg} is correct, natural ${vn}.
Return JSON only: {"items":[{"lv":"A1","q":"<${tg} sentence with ___>","opts":["","","",""],"answer":"<the one correct option, copied exactly from opts>"}]}`}
const placeItems=j=>fixEx(A_(j&&j.items).map(x=>Object.assign({},x,{type:"mc"}))).filter(x=>LEVELS.includes(x.lv)&&x.q.includes("___"));
function placeBy(items){const by={};A_(items).filter(x=>LEVELS.includes(x.lv)).forEach(x=>(by[x.lv]=by[x.lv]||[]).push(x));return LEVELS.every(l=>(by[l]||[]).length>=2)?by:null}
/* ---- writing: a short text, corrected and explained ---- */
function writePrompt(p,task,text){const ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)];
 return `You are ${TN()}, a kind and exact ${tg} teacher. Correct this short text by ${who(p)}.
TASK (given in ${ui}): ${task}
THE LEARNER WROTE: """${text}"""
Correct into natural ${vn}, changing as little as possible and keeping the learner's ideas and level. List every real error (spelling including accents and capital letters, grammar, word order, word choice); do not list matters of taste, and never mark something as wrong that is correct ${vn}. Explanations in ${ui} – correct ${NAT[p.from]}, addressing the learner as «${DU[p.from]}» – short and concrete, naming the rule. Put ${tg} words inside ${ui} texts in quotation marks ${QM[p.from]}. Praise something specific the learner did well (effort, a good structure, a good word), never talent.
Return JSON only: {"corrected":"<the whole corrected text>","fixes":[{"orig":"<the exact wrong word(s), copied letter for letter from the learner's text>","better":"<the correct form>","type":"sp|gr|wo|vo","why":"<${ui}, at most 16 words>"}],"strong":"<${ui}: one specific thing done well>","tip":"<${ui}: the one thing to practise next>","score":{"content":0-3,"grammar":0-3,"vocab":0-3,"spelling":0-3},"cefr":"<A1|A2|B1|B2: the writing level shown>","ontask":true|false}
"type": sp = spelling, gr = grammar, wo = word order, vo = word choice. At most 8 fixes, the most useful first. If the text is not in ${tg} or not about the task, set "ontask" to false and explain kindly in "tip".
Before you answer, read "corrected" once more as a native speaker of ${vn}: it must not contain a single error, and every "better" must appear in it.`}
/* ---- grammar practice on one rule the learner has met ---- */
function drillPrompt(p,g){const ui=LNEN[p.from],tg=LNEN[p.to],weak=(p.errs||[]).slice(-5).map(x=>x.better).join(" | ");
 return `You are an expert ${tg} teacher. Write 8 fresh grammar exercises for ${who(p)}.
GRAMMAR POINT: ${g.title} – ${g.explain}${g.rule?" ("+g.rule+")":""}
${state(p)}${weak?`\nEarlier mistakes of this learner (recycle where they fit): ${weak}.`:""}
The level is ${p.level}: ${LVRULE[p.level]}. New sentences from everyday life${p.kid?" of a 12-year-old":""}; ordered from easy to hard; reasons and hints in ${ui}.
${QUAL(p)}
Use these types, each at least once:
${EXTYPES(ui,tg)}
Return JSON only: {"exercises":[ ... 8 items ... ]}`}

/* ---- conversation ---- */
function turnPrompt(p,k){const ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)],lv=p.level;
 const hist=k.hist.map(h=>(h.who==="t"?TN()+": ":p.name+": ")+h.text).join("\n")||"(nothing yet – you start)";
 return `You are ${TN()} (${TW()}), a warm, patient ${tg} tutor in a spoken conversation with ${who(p)}. Where ${tg} marks whether the speaker is a man or a woman, you speak as ${TW()}.
${k.mode==="role"?`ROLE-PLAY: ${k.scene}\nWhat the learner should manage: ${k.goals.join("; ")}.${k.phrases.length?"\nPhrases from today's lesson: "+k.phrases.map(x=>x.t).join(" | "):""}`:`FREE CONVERSATION about: ${k.topic}. Be curious about the learner's own life and opinions.`}
HOW YOU SPEAK: only ${vn} – flawless, as a native speaker says it, never forms of another variety; at ${lv}: ${LVRULE[lv]}. One or two short sentences, then exactly one question or prompt that keeps the learner talking. React to the content of what the learner said first (you are a person, not a marking machine). ${k.mode==="role"?"Stay in your role.":""}
${copeNote(k)}
CORRECTING: the learner's messages come from speech recognition, so ignore punctuation, capital letters and obvious recognition slips. If the last message contains an error that matters at ${lv}, give at most ONE correction in "fix" (the most useful one) and use the correct form naturally in your reply. If it was fine or only slightly unusual, "fix" is null – never correct something that is correct. If the learner is stuck, silent, or answers in ${ui}, ask an easier question.
After ${k.max} learner turns, or when the goals are reached, close the conversation warmly in ${tg} (no further question) and set "done" to true.
CONVERSATION SO FAR:
${hist}
Return JSON only: {"reply":"<${tg}>","tr":"<the exact translation of reply into ${NAT[p.from]}>","fix":null or {"better":"<the learner's last sentence in correct ${tg}>","why":"<${ui}, at most 14 words>"},"hint":"<what the learner could answer next: one correct ${tg} sentence of 3–8 words at ${lv}>","cope":"<how the learner coped in the last message: hard|ok|easy>","done":false}`}
// a scripted role-play: only the learner's last answer is looked at
function fixPrompt(p,k,q,text){const ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)];
 return `You check one spoken answer in a ${tg} role-play. Learner: ${who(p)}. Situation: ${k.scene}
The tutor said: ${q}
The learner answered (written down by speech recognition, so ignore punctuation, capital letters, accents and words that are obviously misheard): ${text}
If the answer contains an error in grammar or word choice that matters at ${p.level}, give the one most useful correction; otherwise "fix" is null. A short answer of one or two words is fine. Never correct something that is correct ${vn}.
Return JSON only: {"fix":null or {"better":"<the learner's answer in correct ${vn}>","why":"<${ui} – ${NAT[p.from]}, at most 12 words; ${tg} words in quotation marks ${QM[p.from]}>"},"cope":"<hard|ok|easy>"}`}
function feedbackPrompt(p,k){const ui=LNEN[p.from],tg=LNEN[p.to];
 return `You are ${TN()} (${TW()}), a ${tg} tutor. Give ${who(p)} feedback on this conversation. Be specific and kind; praise effort, strategies and concrete things said, never talent. Everything in ${ui} is correct ${NAT[p.from]} and addresses the learner as «${DU[p.from]}»; every ${tg} form you give is correct ${VARN[p.to][va(p)]} and stands in quotation marks ${QM[p.from]} inside a ${ui} text.
CONVERSATION:\n${k.hist.map(h=>(h.who==="t"?TN()+": ":p.name+": ")+h.text).join("\n")}
Return JSON only: {"msg":"<one warm sentence in ${ui}>","strong":["<${ui}: a concrete thing that went well>","<${ui}>"],"focus":[{"said":"<what the learner said>","better":"<correct ${tg}>","why":"<${ui}, short>"}],"phrases":[{"t":"<useful ${tg} phrase for next time>","n":"<${ui}>"}],"cefr":"<A1|A2|B1|B2: the speaking level shown>"}
At most 2 items in "focus" (only real errors; empty list if none) and at most 3 in "phrases".`}
function judgePrompt(p,x,ans){const ui=LNEN[p.from],tg=LNEN[p.to];
 return `A learner of ${VARN[p.to][va(p)]} (level ${p.level}, native ${ui}) was asked to say in ${tg}: "${x.n}". Model answers: ${x.a.map(a=>'"'+a+'"').join(" / ")}. The learner answered: "${ans}" (ignore punctuation and a missing capital letter at the start).
Is the learner's answer correct ${tg} with the same meaning? Other correct wordings count as correct; spelling mistakes do not. Return JSON only: {"ok":true|false,"better":"<the best correct version closest to the learner's attempt>","why":"<${NAT[p.from]}, one short sentence: what to change, or empty if ok>"}`}
// before an answer that is not on the list is called wrong, it is looked at once more: another correct solution counts
function judgeExPrompt(p,x,ans){const ui=LNEN[p.from],vn=VARN[p.to][va(p)],gap=x.type==="gap",sols=gap?x.a.map(a=>x.q.replace("___",a)):x.type==="order"?[x.a,...(x.alt||[])]:x.a;
 const task=gap?`fill the gap in "${x.q}"`:x.type==="fix"?`correct the one error in "${x.q}"`:`build a sentence from exactly these words: ${x.w.join(" / ")}`;
 return `A learner of ${vn} (level ${p.level}, native ${ui}) had to ${task}. Expected: ${sols.map(a=>'"'+a+'"').join(" / ")}. The learner's sentence: "${gap?x.q.replace("___",ans):ans}" (ignore punctuation and a missing capital letter at the start).
Is the learner's sentence completely correct ${vn} – spelling with every accent, grammar, word order – and does it solve the task with a meaning that fits? A different but fully correct solution counts as correct; a spelling mistake does not. Return JSON only: {"ok":true|false,"why":"<${NAT[p.from]}, one short sentence: what is wrong, or empty if ok>"}`}

/* ================= spaced repetition of the words (Leitner boxes: 1, 2, 4, 8, 16, 35 days) ================= */
const BOX=[0,1,2,4,8,16,35];
function srsAdd(p,items){const have=new Set((p.srs||[]).map(x=>norm(x.t)));for(const v of items){if(!v.t||!v.n||have.has(norm(v.t)))continue;p.srs.push({t:v.t,n:v.n,ex:v.ex||"",box:1,due:Date.now()+DAY*.8});have.add(norm(v.t))}if(p.srs.length>400)p.srs=p.srs.slice(-400)}
const srsDue=p=>(p.srs||[]).filter(x=>x.due<=Date.now()).sort((a,b)=>a.due-b.due);
function srsMark(x,ok){x.box=ok?Math.min(BOX.length-1,(x.box||1)+1):1;x.due=Date.now()+(ok?BOX[x.box]*DAY:6e5)}
function errAdd(p,list){for(const e of list){if(!e||!e.better)continue;p.errs.push({better:String(e.better).slice(0,160),why:String(e.why||"").slice(0,120)})}if(p.errs.length>24)p.errs=p.errs.slice(-24)}
// points for the savings goal: only for a child's profile, with a daily ceiling
function reward(p,pts){if(!p.kid||!(pts>0))return 0;const k=dayKey();if(p.day.k!==k)p.day={k,pts:0};const n=Math.max(0,Math.min(pts,120-p.day.pts));if(!n)return 0;p.day.pts+=n;try{S.coins+=n;save();if(typeof renderHud==="function")renderHud()}catch(e){}return n}

window.__TU_CORE={appL,helpStage,helpAfter,TUTORS,tutor,tutorId,setTutor,tx,lessonFits,tn,tnL,lbl,quo,sayOf,natT,tgT,checkedEx,placeItems,placeBy,judgeExPrompt,lintLesson,fixLesson,toRaw,reviewPrompt,applyChanges,lessonPrompt,TU,store,keep,P,t,lvI,va,unitTitle,lessonKey,touchStreak,mk,esc,uid,pick,shuf,sleep,dayKey,DAY,BASE,norm,words,same,matchAny,align,fold,
 langSegs,recParts,devParts,recList,recHas,whyFail,recIndex,fixedSay,sayJobs,sayPublish,recPoll,REC:REC_,pubText,fixPrompt,COURSES,hasCourse,courseLoad,courseLes,scripted,recComing,recReady:(p,L)=>{const j=sayJobs(p,L);return j.length?j.filter(x=>REC_.ix.has(x.k)).length/j.length:1},faceLoad,faceState,getFace:()=>FACE,viewOn,say,sayLine,line,stopSay,setSub,warm,warmLines,warmLesson,lessonSay,bank:{BANK,WANT,kept,key:bkey,get:bankGet},flow,prep,speed,liveOK,codeOf,listen,stopListen,micOK,micDenied:()=>srBlocked,hasKey,ask,prepare,takeCourse,complete,aheadLesson,
 placePrompt,writePrompt,drillPrompt,fixEx,turnPrompt,feedbackPrompt,judgePrompt,WLEN,SK,skillAdd,skillV,afterLesson,setLevel,srsAdd,srsDue,srsMark,errAdd,reward,$};
})();

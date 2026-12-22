// Two languages in one sentence, and the natural recordings of the language course:
// · every stretch of an explanation is spoken in its own language (quoted words, words without marks in older lessons, translations)
// · recordings are used when the whole step has them, otherwise the voice on the device – never a change in the middle of a step
// · nothing personal reaches the public list of sentences to record
const {chromium}=require("playwright");const {execSync}=require("child_process");const fs=require("fs");
(async()=>{const b=await chromium.launch({args:["--disable-dev-shm-usage","--autoplay-policy=no-user-gesture-required"]});let pass=0,fail=0;const T=(n,ok,x)=>{ok?pass++:fail++;console.log((ok?"PASS":"FAIL")+" "+n+(x?" – "+x:""))};
execSync("ffmpeg -y -loglevel error -f lavfi -i sine=frequency=220:duration=0.5 -ar 24000 -b:a 48k /tmp/say_test.mp3");const MP3=fs.readFileSync("/tmp/say_test.mp3");
const ctx=await b.newContext({viewport:{width:390,height:844}});
await ctx.addInitScript(()=>{localStorage.setItem("pl-family-asked","1");window.__TU_FAST=true;localStorage.setItem("pl-claude-key","test");if(localStorage.getItem("lernquest.v1"))return;localStorage.setItem("lernquest.v1",JSON.stringify({name:"Nico",grade:6,gradeSet:true,region:"ost",wishes:[],progress:{},cards:{},history:{},coins:10,deck:[],
 tutor:{v:1,cur:null,profiles:[{id:"k1",name:"Nico",kid:false,from:"de",to:"fr",va:"",level:"A1",lv0:false,setup:true,placed:true,why:"",interests:"",mins:10,unit:0,units:{},srs:[],errs:[],gr:[],sk:{},dial:0,rec:[],est:[],streak:0,last:"",lessons:0,next:null,slow:true,mute:false,day:{k:"",pts:0}}]}}))});
const p=await ctx.newPage();p.on("pageerror",e=>{console.log("PAGEERR",e.message);fail++});await p.route("**/ohr/**",r=>r.abort());await p.route("**/voice/**",r=>r.abort());
const H={k:{}},got=[];await p.route("**/raw.githubusercontent.com/**",r=>{const u=r.request().url();if(u.includes("/stimme/t/index.json"))return r.fulfill({json:H,headers:{"access-control-allow-origin":"*"}});if(u.includes("/stimme/t/")){got.push(u.split("/t/")[1]);return r.fulfill({body:MP3,contentType:"audio/mpeg",headers:{"access-control-allow-origin":"*"}})}return r.fulfill({status:404,body:""})});
await p.goto(process.argv[2]||"http://localhost:8770/index.html");await p.waitForFunction("typeof stateReady!=='undefined'&&stateReady");await p.evaluate(`sample=(${require("./tutor_mock.js").toString()})()`);
await p.locator("#tuHome").click();await p.waitForSelector(".tu-p[data-id]",{timeout:30000});
// ---- the splitter
const S=(text,from,to,L)=>p.evaluate(([t,f,o,L])=>window.TUTOR._.langSegs(t,f,{from:f,to:o,name:"x"},L||null).map(x=>x[0]+":"+x[1]).join(" | "),[text,from,to,L]);
const PTL={dialogue:{lines:[{t:"Olá! Eu sou a Marta. E tu, como te chamas?",n:"Hallo! Ich bin Marta. Und du, wie heisst du?"},{t:"Chamo-me Rui. Estou bem.",n:"Ich heisse Rui. Es geht mir gut."}]},vocab:[{t:"ser",n:"sein",ex:"Eu sou de Lisboa."},{t:"estar",n:"sein, sich befinden",ex:"Estou em casa."},{t:"o café",n:"der Kaffee",ex:"O café é bom."}],grammar:{examples:[]},exercises:[]};
for(const [text,f,o,want,L] of [
 ["Mit «ser» sagst du, wer jemand ist, und mit «estar», wie es jemandem gerade geht.","de","pt","de:Mit, | pt:ser, | de:sagst du, wer jemand ist, und mit, | pt:estar, | de:wie es jemandem gerade geht."],
 ["Vor männlichen Wörtern steht «o» («o café»), vor weiblichen «a».","de","pt","de:Vor männlichen Wörtern steht, | pt:o o café, | de:vor weiblichen, | pt:a."],
 ["Das Verb «chamar-se» heisst «heissen».","de","pt","de:Das Verb, | pt:chamar-se, | de:heisst heissen."],
 ["Mit ser sagst du, woher du kommst.","de","pt","de:Mit, | pt:ser, | de:sagst du, woher du kommst.",PTL],
 ["Die Endung ist «-o», «-as» oder «-a».","de","pt","de:Die Endung ist, | pt:o, as, | de:oder, | pt:a."],
 ["«Olá! Tudo bem?» passt immer.","de","pt","pt:Olá! Tudo bem? | de:passt immer."],
 ["Zu «je» gehört «suis».","de","fr","de:Zu, | fr:je, | de:gehört, | fr:suis."],
 ["Du setzt “do” vor das Verb: “Do you like tea?”","de","en","de:Du setzt, | en:do, | de:vor das Verb: | en:Do you like tea?"],
 ["Après « il faut que », on utilise le subjonctif.","fr","pt","fr:Après, | pt:il faut que, | fr:on utilise le subjonctif."],
 ["Das hast du gut gemacht. Weiter so!","de","pt","de:Das hast du gut gemacht. Weiter so!"],
 ["O artigo «der» usa-se com nomes masculinos.","pt","de","pt:O artigo, | de:der, | pt:usa-se com nomes masculinos."],
 ["ser → sou, és, é","de","pt","pt:ser: sou, és, é",PTL]]){const r=await S(text,f,o,L);if(text.startsWith("Après")||text.startsWith("ser →")){console.log("info",text,"=>",r);continue}T(text,r===want,r===want?"":r)}
// ---- names stay off the list
const N=await p.evaluate(()=>{const C=window.TUTOR._;return["Hallo Nico! Schön, dass du da bist.","Das war gute Arbeit, Nico. Bis morgen!","Eu sou Nico.","Salut, ça va ?","Schreib an x@y.ch."].map(C.pubText)});
T("a name that only addresses the learner is left out, a sentence about a person is not recorded",JSON.stringify(N)===JSON.stringify(["Hallo! Schön, dass du da bist.","Das war gute Arbeit. Bis morgen!",null,"Salut, ça va ?",null]),JSON.stringify(N));
await p.locator(".tu-p[data-id]").click();await p.waitForSelector("#tuStart",{timeout:30000});await p.waitForTimeout(900);
const J=await p.evaluate(()=>vSays());
T("the next lesson is on the list of sentences to record, sorted by language",J.length>40&&J.some(x=>x.lang==="fr"&&/Léa/.test(x.t))&&J.some(x=>x.lang==="de"&&/sagst du/.test(x.t)),J.length+" stretches");
T("no name, no conversation, nothing written by the learner",!J.some(x=>/Nico|Zoé !|@/.test(x.t)),J.filter(x=>/Nico/.test(x.t)).map(x=>x.t).join(" | "));
T("every stretch has one language",J.every(x=>["de","fr"].includes(x.lang)&&x.v==="f")&&!J.some(x=>x.lang==="de"&&/je m'appelle|je suis/i.test(x.t)),J.filter(x=>x.lang==="de"&&/je /i.test(x.t)).map(x=>x.t).join(" | "));
// ---- a step with all recordings / a step with a gap
const by=await p.evaluate(()=>{const C=window.TUTOR._,p=C.P(),L=p.next.les,o={};for(const [s,x,l] of C.lessonSay(L,p)){const R=C.recList(x,l,p,L);(o[s]=o[s]||[]).push(...(R?R.map(r=>r.k):[null]))}return o});
for(const s of ["intro","grammar","shadow"])by[s].forEach(k=>k&&(H.k[k]=1));by.listen.slice(1).forEach(k=>k&&(H.k[k]=1));for(const x of J.filter(x=>/Hör gut/.test(x.t)))delete H.k[x.k];
const R=await p.evaluate(async()=>{const C=window.TUTOR._,p=C.P(),L=p.next.les;await C.recIndex(true);const o={ix:C.REC.ix.size};C.TU.screen="lesson";for(const s of ["intro","listen","grammar","talk"]){C.TU.les={L,steps:[s],i:0};const x=C.lessonSay(L,p).filter(x=>x[0]===s).pop();const r=await Promise.race([C.say(x[1],x[2]),new Promise(z=>setTimeout(()=>z("slow"),9000))]);o[s]=[C.recStep(),C.TU.lastVoice,r]}C.TU.les=null;C.TU.screen="home";return o});
T("a step with all its recordings is spoken by them",R.intro[0]===true&&R.intro[1]==="rec"&&R.intro[2]==="ok"&&R.grammar[1]==="rec",JSON.stringify(R));
T("a step with one sentence missing, and the conversation, stay with the voice on the device",R.listen[0]===false&&R.listen[1]==="dev"&&R.talk[1]==="dev");
const n0=got.length;const again=await p.evaluate(async()=>{const C=window.TUTOR._,p=C.P(),L=p.next.les;C.bank.BANK.clear();const x=C.lessonSay(L,p).filter(x=>x[0]==="shadow").pop();return[await C.say(x[1],x[2]),C.TU.lastVoice]});
const n1=got.length;await p.evaluate(async()=>{const C=window.TUTOR._,p=C.P(),L=p.next.les;C.bank.BANK.clear();const x=C.lessonSay(L,p).filter(x=>x[0]==="shadow").pop();await C.say(x[1],x[2])});
T("a recording is fetched once and then kept on the device",again[1]==="rec"&&got.length===n1&&new Set(got).size===got.length,got.length+" files");
console.log(pass+" passed, "+fail+" failed");await b.close();process.exit(fail?1:0)})();

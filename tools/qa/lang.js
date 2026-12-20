// App language (German, French, English): the choice belongs to the profile, the whole app follows it at once and after a reload,
// German stays exactly as written, and learning material (tasks, answers, words, topic names) is never translated.
const {chromium}=require("playwright"),fs=require("fs"),path=require("path");
(async()=>{const b=await chromium.launch({args:["--disable-dev-shm-usage"]});let pass=0,fail=0;const T=(n,ok,x)=>{ok?pass++:fail++;console.log((ok?"PASS":"FAIL")+" "+n+(x?" – "+x:""))};
const APP=process.argv[2]||"http://localhost:8770/index.html",day=new Date().toISOString().slice(0,10),root=path.join(__dirname,"..","..");
// ---- the lists themselves
{const src=JSON.parse(fs.readFileSync(path.join(root,"tools/i18n/texts.json"),"utf8")),fr=JSON.parse(fs.readFileSync(path.join(root,"i18n/fr.json"),"utf8")),en=JSON.parse(fs.readFileSync(path.join(root,"i18n/en.json"),"utf8"));
 const n=o=>Object.keys(o.x).length+o.p.length;T("both lists hold every text of the source list",n(fr)===src.length&&n(en)===src.length,src.length+" texts");
 const vals=o=>Object.values(o.x).concat(o.p.map(a=>a[1]));
 const badFr=vals(fr).filter(t=>/[^\s\u00a0«(][?!;»]|[^\u00a0\s]:(\s|$)(?!\/)/.test(t.replace(/https?:\S+|\d:\d|[a-z]:[a-z]/g,"")));T("French: a no-break space stands before ? ! ; : and inside « »",badFr.filter(t=>/ [?!;:»]|« /.test(t)).length===0,badFr.filter(t=>/ [?!;:»]|« /.test(t)).slice(0,3).join(" ¦ "));
 const same=src.filter(e=>e[1]===e[0]&&e[2]===e[0]&&/[a-zäöü]{4,} [a-zäöü]{4,}/.test(e[0]));T("no German sentence was left as it is in both lists",same.length===0,same.slice(0,3).map(e=>e[0]).join(" ¦ "));
 const ph=src.filter(e=>{const k=new Set((e[0].match(/\{#?\d\}/g)||[]).map(a=>a.replace(/\D/g,"")));return [e[1],e[2]].some(t=>[...t.matchAll(/\{[~_*]?(\d)\}/g)].some(m=>!k.has(m[1])))});T("every value used in a translation exists in the German text",ph.length===0,ph.slice(0,2).map(e=>e[0]).join(" ¦ "))}
const seed=([day])=>{if(localStorage.getItem("lernquest.v1"))return;
 const deck=[["vocab","le chat","die Katze","fr","Unité 3"],["vocab","the dog","der Hund","en","Unit 2"],["spell","Fehler","","de","Merkwörter"],["spell","Karte","","de","Merkwörter"],["vocab","le mot","Wort","fr","Unité 3"]].map((x,i)=>({id:"d"+i,type:x[0],front:x[1],back:x[2],subj:x[3],unit:x[4]}));
 localStorage.setItem("lernquest.v1",JSON.stringify({name:"Nico",grade:6,gradeSet:true,region:"ost",wishes:[],progress:{},cards:{},history:{[day]:{c:7,w:1}},coins:500,pin:"1234",deck,correctTotal:70,wrongTotal:30,streak:3,lastDay:day,updatedAt:1000,tutor:{v:1,cur:null,profiles:[]}}));
 localStorage.setItem("pl-family",JSON.stringify({v:1,cur:"p1",ask:false,profiles:[{id:"p1",name:"Nico",role:"kind",first:true,at:1}]}));localStorage.setItem("pl-family-asked","1")};
const device=async(init,arg)=>{const ctx=await b.newContext({viewport:{width:390,height:844}});if(init)await ctx.addInitScript(init,arg);const p=await ctx.newPage();p.lists=[];p.on("request",r=>{if(/\/i18n\//.test(r.url()))p.lists.push(r.url())});
 p.on("pageerror",e=>{console.log("PAGEERR",e.message);fail++});p.on("dialog",d=>{p.lastDialog=d.message();d.accept()});
 for(const u of ["**/ohr/**","**/voice/**","https://api.anthropic.com/**","https://api.github.com/**"])await p.route(u,r=>r.abort());
 p.ready=()=>p.waitForFunction("typeof stateReady!=='undefined'&&stateReady");p.open=async()=>{await p.goto(APP);await p.ready();await p.waitForTimeout(250)};
 p.re=async fn=>{await Promise.all([p.waitForNavigation({waitUntil:"load"}),fn()]);await p.ready();await p.waitForTimeout(250)};p.lang=()=>p.evaluate(()=>({ui:I18N.lang(),html:document.documentElement.lang,s:S.lang||"de",h:document.querySelector("#home h1")?.innerText||""}));return p};
const pinPad=async(p,code)=>{await p.waitForSelector("#pad");for(const k of code.split(""))await p.locator(`#pad [data-k="${k}"]`).click()};
// ===== an existing German profile =====
let p=await device(seed,[day]);await p.open();let s=await p.lang();
T("a profile without a choice stays German and loads no list",s.ui==="de"&&s.html==="de"&&s.h==="Was üben wir heute?"&&p.lists.length===0,JSON.stringify(s)+" "+p.lists.length);
const homeText=()=>p.evaluate(()=>[document.querySelector("header").textContent,document.getElementById("home").textContent,document.querySelector("nav").textContent].join(" § "));const german=await homeText();
await p.locator("#famBtn").click();T("«Wer bist du?» offers German, French and English, each in its own language",(await p.locator("#famOv .langb").allInnerTexts()).join("|")==="Deutsch|Français|English"&&await p.locator('#famOv .langb.on').innerText()==="Deutsch");
await p.locator('#famOv [data-lang="fr"]').click();await p.waitForFunction(()=>I18N.lang()==="fr");
T("tapping a language turns the screen at once",(await p.locator("#famOv h1").innerText()).replace(/\u00a0/g," ")==="Qui es-tu ?"&&await p.locator("#famOv .langb.on").innerText()==="Français"&&(await p.locator("#famOv .langb").allInnerTexts()).join("|")==="Deutsch|Français|English",await p.locator("#famOv h1").innerText());
await p.locator("#famClose").click();s=await p.lang();T("closing keeps the language for the profile that is open",s.ui==="fr"&&s.s==="fr"&&s.h.replace(/\u00a0/g," ")==="Qu'est-ce qu'on exerce aujourd'hui ?",JSON.stringify(s));
T("navigation, header and home cards are French",(await p.locator("nav").innerText()).replace(/\s+/g," ").trim()==="Jouer Cartes Souhait Cahier Parents"&&(await p.locator("#dkHome").innerText()).includes("S'exercer à la dictée"),(await p.locator("nav").innerText()).replace(/\s+/g," "));
await p.open();s=await p.lang();T("after reopening, the app comes up in French straight away (list kept on the device)",s.ui==="fr"&&s.html==="fr"&&s.h.includes("exerce")&&await p.evaluate(()=>!!localStorage.getItem("pl-i18n-fr")&&localStorage.getItem("pl-lang-p1")==="fr"),JSON.stringify(s));
const n0=p.lists.length;await p.open();T("the list is not fetched again while the app has not changed",p.lists.length===n0,p.lists.length+" vs "+n0);
// --- learning material stays as it is
await p.evaluate(()=>{const t=topicsFor("de").find(x=>/das oder dass/.test(x.name))||topicsFor("de")[0];startRound("de",t,"leicht")});await p.waitForSelector("#qBody .opt,#qBody .ans");
let q=await p.evaluate(()=>({q:document.getElementById("qPrompt").innerText.trim(),src:(()=>{const d=document.createElement("div");d.innerHTML=R.q.q;return d.innerText.trim()})(),opts:[...document.querySelectorAll("#qBody .opt")].map(x=>x.innerText.trim()),want:R.q.opts||[],topic:document.getElementById("qTopic").innerText,a:R.q.a[0]}));
T("a task and its answers are shown exactly as written",q.q.replace(/\s+/g," ")===q.src.replace(/\s+/g," ")&&JSON.stringify(q.opts)===JSON.stringify(q.want.map(x=>{const d=x.replace(/<[^>]+>/g,"");return d.trim()})),q.q+" | "+q.opts.join("/"));
await p.evaluate(()=>{const o=[...document.querySelectorAll("#qBody .opt")].find(x=>x.textContent.trim()!==R.q.a[0]);(o||document.querySelector("#qBody .opt")).click()});await p.waitForSelector("#fb.show");
let fb=await p.evaluate(()=>({t:document.getElementById("fbTitle").innerText,x:document.getElementById("fbText").innerText,b:document.querySelector("#fbText b")?.innerText||"",next:document.getElementById("next").innerText}));
T("feedback: the app's words are French, the solution and the rule stay German",/Pas encore|Presque/.test(fb.t)&&fb.x.replace(/\u00a0/g," ").includes("Juste :")&&fb.b===q.a&&fb.next==="Continuer",JSON.stringify(fb));
await p.evaluate(()=>{R.i=R.seq.length;endRound()});await p.waitForTimeout(300);const sum=await p.locator("#summary").innerText();T("the round's summary is French",/Partie terminée/i.test(sum)&&/Ton paquet de cartes/i.test(sum)&&!/Runde geschafft|Dein Kartenpack/i.test(sum),sum.split("\n").slice(0,4).join(" | "));
const calm=()=>p.evaluate(()=>{const c=document.getElementById("cele");if(c)c.classList.remove("on")});await calm();await p.evaluate(()=>showView("heft"));await p.waitForTimeout(200);
const deck=await p.evaluate(()=>[...document.querySelectorAll("#v-heft .item b, #v-heft .item .t")].map(x=>x.innerText).join(" | ")||document.querySelector("#v-heft").innerText);
T("words in the deck are never translated (Fehler, Karte, Wort stay)",/Fehler/.test(deck)&&/Karte/.test(deck)&&/Wort/.test(deck)&&!/Erreur|Carte\b|\bMot\b/.test(deck),deck.slice(-160).replace(/\n/g," "));
await p.evaluate(()=>{const t=topicsFor("heft").find(x=>/Merkw/.test(x.name));vocabSheet(t,"heft")});const vs=await p.locator("#vocabSheet").innerText();
T("the word list: French frame, the words themselves untouched",/Liste de mots/i.test(vs)&&/Tout afficher/.test(vs)&&/\bFehler\b/.test(vs)&&/\bKarte\b/.test(vs)&&!/Erreur|\bcarte\b/i.test(vs),vs.replace(/\n+/g," | ").slice(0,200));
await p.evaluate(()=>document.getElementById("vocabSheet").remove());
const topics=await p.evaluate(()=>{const out=[];for(const g of [2,4,6,8]){S.grade=g;for(const k of gradeSubjects(g).filter(k=>SUBJ[k]&&k!=="mix")){try{openTopics(k)}catch(e){continue}const want=topicsFor(k).map(t=>String(t.name).replace(/<[^>]+>/g,"")),got=[...document.querySelectorAll("#topicList h3 [data-nt]")].map(x=>x.innerText);const set=new Set(want.map(w=>w.trim()));got.forEach(x=>{if(!set.has(x.trim()))out.push(g+" "+k+": "+x)});if(!got.length&&want.length)out.push(g+" "+k+": no names found")}}S.grade=6;showView("spielen");renderHome();return out});
T("topic names of every grade and subject stay as they are",topics.length===0,topics.slice(0,4).join(" ¦ "));
// --- no German left in the app's own texts, screen by screen (French, then English)
const CHROME=/\b(Zurück|Weiter|Speichern|Abbrechen|Einstellungen|Wunschliste|Erspartes|Tagesziel|Diktat üben|Lesen üben|Sprachen lernen|Spielen|Heft fotografieren|Abgleich|Elternbereich|Profil anlegen|Wer bist du|Schliessen|Hinzufügen|Löschen|Vorlesen|Stimme|Empfehlung|Schwierigkeit|Neues Diktat|Mein Deck|Sammelalbum|Deine Karten|Richtige Antworten|Trefferquote|Jetzt abgleichen)\b/;
const tour=async L=>{const bad=[];const look=async(name,fn)=>{try{await p.evaluate(fn)}catch(e){bad.push(name+": "+String(e.message).split("\n")[0].slice(0,80));return}await p.waitForTimeout(250);
  const t=await p.evaluate(()=>{const c=document.body.cloneNode(true);c.querySelectorAll("[data-nt],#qBody,#qPrompt,#qTopic,#fbText,#explainOut,#v-tutor,.lw,#lsText,script,style,.view:not(.on),#topicList .muted,#dkText,.dktext,.lsq").forEach(e=>e.remove());return c.innerText});
  const m=t.split("\n").filter(l=>CHROME.test(l));if(m.length)bad.push(name+": "+m.slice(0,3).join(" / "))};
 await look("home",`showView("spielen")`);await look("topics",`openTopics("de")`);await look("cards",`showView("karten")`);await look("wish",`showView("wunsch")`);await look("notebook",`showView("heft")`);
 await look("paper",`(()=>{try{ptOpen()}catch(e){showView("ptest")}})()`);await look("dictation",`(()=>{showView("diktat");dkRender()})()`);await look("reading",`(()=>{showView("lesen");LS=null;lsRender()})()`);
 await look("parents",`(()=>{unlocked=true;showView("eltern");renderEltern();document.querySelectorAll("#elternView details").forEach(d=>d.open=true)})()`);
 await look("who",`famOpen(false)`);await look("new profile",`document.querySelector("#famNew").click()`);await p.evaluate(()=>{const o=document.getElementById("famOv");if(o)o.remove();showView("spielen")});return bad};
let bad=await tour("fr");T("French: none of the app's own labels is left in German on any screen",bad.length===0,bad.slice(0,4).join(" ¦ "));
// --- parents' settings: English, and back to German without a trace
await p.evaluate(()=>{unlocked=true;showView("eltern");renderEltern()});await p.selectOption("#sLang","en");await p.waitForFunction(()=>I18N.lang()==="en");s=await p.lang();
T("the parents' settings change the language too",s.ui==="en"&&s.s==="en"&&(await p.locator("#sLang option").allInnerTexts()).join("|")==="Deutsch|Français|English"&&(await p.locator("#elternView h1").innerText())==="Nico at a glance",JSON.stringify(s)+" "+await p.locator("#elternView h1").innerText());
bad=await tour("en");T("English: none of the app's own labels is left in German on any screen",bad.length===0,bad.slice(0,4).join(" ¦ "));
T("message boxes of the browser are translated as well",await p.evaluate(()=>I18N.t("Einrichtungs-Link:")==="Setup link:"&&I18N.t("Wirklich alle löschen?")==="Really delete all?"));
await p.evaluate(()=>{unlocked=true;showView("eltern");renderEltern()});await p.selectOption("#sLang","de");await p.waitForFunction(()=>I18N.lang()==="de");await p.evaluate(()=>{unlocked=false;showView("spielen");renderHome()});await p.waitForTimeout(200);
const back=await homeText();const strip=t=>t.replace(/Fr\. \d+\.\d+/g,"").replace(/\d+/g,"").replace(/\s+/g," ");
T("back to German: every text is again exactly as it was written",strip(back)===strip(german)&&(await p.lang()).html==="de",(()=>{const a=strip(german),c=strip(back);let i=0;while(i<a.length&&a[i]===c[i])i++;return a.slice(Math.max(0,i-30),i+40)+" ≠ "+c.slice(Math.max(0,i-30),i+40)})());
// ===== family: each profile has its own language =====
await calm();await p.evaluate(()=>setAppLang("de"));await p.locator("#famBtn").click();await p.locator('#famOv [data-lang="fr"]').click();await p.waitForFunction(()=>I18N.lang()==="fr");await p.locator("#famNew").click();
T("the form for a new profile is in the chosen language",(await p.locator("#famOv h2").innerText())==="Nouveau profil"&&await p.locator("#famOv .langb.on").innerText()==="Français",await p.locator("#famOv h2").innerText());
await p.fill("#famName","Mama");await p.locator('[data-r="eltern"]').click();await p.fill("#famName","Mama");await p.fill("#famEP","1234");await p.re(()=>p.locator("#famMake").click());s=await p.lang();
T("the new profile starts in French",s.ui==="fr"&&s.s==="fr"&&await p.evaluate(()=>S.name==="Mama"),JSON.stringify(s));
await p.evaluate(()=>{const o=document.getElementById("famOv");if(o)o.remove();const g=document.getElementById("gradeSheet");if(g)g.remove()});
// the language course opens in the app's language for someone without a course
await p.evaluate(()=>{const b=document.getElementById("tuHome");b.hidden=false;b.click()});await p.waitForFunction(()=>window.TUTOR&&document.querySelector("#v-tutor .tu-h, #v-tutor h1, #v-tutor h2"),null,{timeout:15000}).catch(()=>{});
await p.waitForTimeout(600);const tu=await p.evaluate(()=>({txt:((document.getElementById("v-tutor")||{}).innerText||"").replace(/\u00a0/g," "),from:(()=>{try{return (TUTOR._.TU.edit||{}).from||""}catch(e){return String(e.message)}})()}));
T("a new language course starts from the app's language (French speaker)",tu.from==="fr"&&/Avec qui apprends-tu \?/.test(tu.txt)&&!/Ich spreche|Mit wem lernst du/.test(tu.txt),tu.from+" | "+tu.txt.replace(/\n+/g," ").slice(0,140));
await p.evaluate(()=>showView("eltern"));await pinPad(p,"1234");await p.waitForSelector("[data-famview]");const fc=(await p.locator("#famCard").innerText()).replace(/\u00a0/g," ");
T("the family card is French, with the child's figures",/Famille/i.test(fc)&&fc.includes("Nico")&&/Économies Fr\. \d/.test(fc)&&/série : 3 jours/.test(fc)&&/Voir/.test(fc),fc.replace(/\n+/g," | ").slice(0,220));
await p.re(()=>p.locator("[data-famview]").first().click());s=await p.lang();
T("looking at the child's profile, the parent keeps reading French – the child's own choice is not touched",s.ui==="fr"&&s.s==="de"&&(await p.locator(".fambar").innerText()).replace(/\u00a0/g," ").includes("Vue des parents : profil de")&&(await p.locator("#elternView h1").innerText())==="Aperçu de Nico",JSON.stringify(s)+" "+await p.locator(".fambar").innerText());
await p.re(()=>p.locator("#famBack").click());s=await p.lang();T("back in the parent's own profile: French",s.ui==="fr"&&s.s==="fr",JSON.stringify(s));
await p.locator("#famBtn").click();await p.re(()=>p.locator(".famrow[data-id]",{hasText:"Nico"}).click());s=await p.lang();
T("the child's profile is still German",s.ui==="de"&&s.s==="de"&&s.h==="Was üben wir heute?",JSON.stringify(s));
// ===== a brand-new device =====
p=await device();await p.open();await p.waitForSelector("#famOv .langb");
T("first start: the language can be chosen before anything else",(await p.locator("#famOv .langb").count())===3&&(await p.locator("#famOv h2").innerText())==="Neues Profil");
await p.locator('#famOv [data-lang="en"]').click();await p.waitForFunction(()=>I18N.lang()==="en");T("first start in English",(await p.locator("#famOv h2").innerText())==="New profile"&&(await p.locator("#famMake").innerText())==="Create profile");
await p.fill("#famName","Lia");await p.re(()=>p.locator("#famMake").click());s=await p.lang();const gs=await p.locator("#gradeSheet").innerText().catch(()=>"");
T("the first profile and its welcome are English",s.ui==="en"&&s.s==="en"&&/Welcome to PokeLearn/i.test(gs)&&/Which grade are you in\?/.test(gs),JSON.stringify(s)+" "+gs.replace(/\n+/g," | ").slice(0,120));
console.log(`\n${pass} passed, ${fail} failed`);await b.close();process.exit(fail?1:0)})();

// «Was hast du gerade in der Schule?»: the child adds its current topic (typed or from a photo); exercises on it come first
const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch({args:["--disable-dev-shm-usage"]});let pass=0,fail=0;const T=(n,ok,x)=>{ok?pass++:fail++;console.log((ok?"PASS":"FAIL")+" "+n+(x?" – "+x:""))};
const ctx=await b.newContext({viewport:{width:390,height:844}});
await ctx.addInitScript(()=>{localStorage.setItem("pl-family-asked","1");localStorage.setItem("pl-claude-key","test");if(localStorage.getItem("lernquest.v1"))return;localStorage.setItem("lernquest.v1",JSON.stringify({name:"Nico",grade:6,gradeSet:true,region:"ost",wishes:[],progress:{},cards:{},history:{},coins:10,pin:"1234",deck:[]}))});
const p=await ctx.newPage();const errs=[];p.on("pageerror",e=>{errs.push(e.message);console.log("PAGEERR",e.message)});await p.route("**/ohr/**",r=>r.abort());await p.route("**/voice/**",r=>r.abort());
const open=async()=>{await p.goto(process.argv[2]||"http://localhost:8770/index.html");await p.waitForFunction("typeof stateReady!=='undefined'&&stateReady");
 await p.evaluate(()=>{window.__asked=[];const json=async(prompt,o)=>{window.__asked.push({p:prompt,img:!!(o&&o.images&&o.images.length)});
   if(prompt.includes("nennt sein aktuelles Schulthema"))return{name:"Passé composé",desc:"Die Vergangenheit mit avoir und être bilden, z. B. j'ai mangé, je suis allé.",match:[]};
   if(prompt.includes("Das Foto zeigt Schulmaterial"))return{name:"Brüche kürzen",desc:"Brüche mit dem grössten gemeinsamen Teiler kürzen, z. B. 6/8 = 3/4.",match:[]};
   if(prompt.includes("Löse diese Aufgaben"))return{answers:Array(30).fill("ai")};
   if(prompt.includes("NEUE Übungsaufgaben"))return{items:["mangé une pomme","regardé un film","joué au foot","fini mes devoirs","acheté un livre","parlé avec Léa","écouté la radio","dansé hier soir","préparé le dîner","visité Lausanne","trouvé mes clés","oublié mon sac","chanté une chanson","dessiné un chat","nagé dans le lac","téléphoné à Noah"].map(x=>({kind:"mc",q:"Welche Form passt? J'___ "+x+".",opts:["ai","suis","as"],a:["ai"],hint:"avoir",rule:"Mit je heisst es j'ai."}))};return{}};
  const f=async(pr,o)=>({text:JSON.stringify(await json(pr,o))});f.json=json;f.limits=async()=>({images:{maxCount:4}});f.test=async()=>true;sample=f})};
await open();T("no «Jetzt in der Schule» on the home page before a topic exists",await p.locator("#schoolHome").isHidden());
await p.evaluate(()=>openTopics("fr"));await p.waitForSelector("#schIn");T("the subject page asks what is on at school",/was hast du gerade in der schule/i.test(await p.locator(".schoolcard").innerText()));
await p.fill("#schIn","wir haben gerade passe compose");await p.locator("#schAdd").click();await p.waitForSelector(".schchip");
let st=await p.evaluate(()=>({sch:S.school.fr.map(x=>x.name+"|"+x.desc.slice(0,20)),focus:Object.keys(S.focus||{}),first:document.querySelector("#topicList .lvtile h3").innerText}));
T("a typed topic is saved with a clear title",st.sch[0].startsWith("Passé composé|Die Vergangenheit"),JSON.stringify(st.sch));
T("it stands first on the subject page, marked «Jetzt in der Schule»",/Jetzt in der Schule/i.test(st.first)&&st.first.includes("Passé composé"),st.first.replace(/\n/g," "));
// a photo in maths
await p.evaluate(()=>openTopics("ma"));await p.waitForSelector("#schPhoto",{state:"attached"});await p.setInputFiles("#schPhoto",{name:"seite.png",mimeType:"image/png",buffer:Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==","base64")});
await p.waitForFunction("document.getElementById('schIn').value==='Brüche kürzen'",null,{timeout:8000});T("a photo is read and the topic proposed",(await p.locator("#schSt").innerText()).includes("Erkannt: Brüche kürzen")&&await p.evaluate(()=>window.__asked.some(x=>x.img)));
await p.locator("#schAdd").click();await p.waitForSelector(".schchip");T("the topic from the photo is saved for maths",await p.evaluate(()=>S.school.ma[0].name==="Brüche kürzen"&&S.school.ma[0].desc.includes("gemeinsamen Teiler")));
// home page: one tap starts a round on exactly this topic
await open();const home=await p.locator("#schoolHome").innerText();T("the home page lists the current school topics",/Jetzt in der Schule/i.test(home)&&home.includes("Passé composé")&&home.includes("Brüche kürzen"),home.replace(/\n+/g," | "));
await p.locator("#schoolHome button",{hasText:"Passé composé"}).click();await p.waitForFunction("typeof R!=='undefined'&&R&&document.getElementById('qTopic')&&document.getElementById('qTopic').textContent.includes('Passé composé')",null,{timeout:15000}).then(()=>T("one tap starts a round on this topic",true),()=>T("one tap starts a round on this topic",false));
const pr=await p.evaluate(()=>(window.__asked.find(x=>x.p.includes("NEUE Übungsaufgaben"))||{}).p||"");T("Claude is asked for exercises on exactly this topic",pr.includes("Thema: «Passé composé»")&&pr.includes("avoir und être")&&pr.includes("Französisch"),pr.slice(0,200).replace(/\n/g," "));
// removing a topic
await open();await p.evaluate(()=>openTopics("fr"));await p.waitForSelector("[data-schdel]");await p.locator("[data-schdel]").click();await p.waitForFunction("!document.querySelector('.schchip')");
T("a topic can be removed again",await p.evaluate(()=>S.school.fr.length===0&&!Object.keys(S.focus||{}).some(k=>k.startsWith("sch_")&&!S.school.ma.some(x=>"sch_"+x.id===k))));
// a topic with signs that mean something in a web page, written by hand (Claude not reachable), and with a German ß
await p.evaluate(()=>{sample.json=async()=>{throw new Error("offline")};openTopics("ma")});await p.waitForSelector("#schIn");await p.fill("#schIn","Zahlen < 100 & > 10 vergleichen, Maße");await p.locator("#schAdd").click();
await p.waitForFunction("S.school.ma.length===2");const tile=await p.evaluate(()=>({name:S.school.ma[0].name,shown:document.querySelector("#topicList .lvtile h3").innerText.replace(/\s+/g," "),chip:document.querySelector(".schchip").innerText.replace(/\s+/g," ")}));
T("a topic with < and & is shown whole, and ß becomes ss",tile.name==="Zahlen < 100 & > 10 vergleichen, Masse"&&tile.shown.includes("Zahlen < 100 & > 10 vergleichen, Masse")&&tile.chip.includes("< 100 & > 10"),JSON.stringify(tile));
// the seventh topic pushes the oldest out – together with what the oldest had switched on
await p.evaluate(()=>{S.school.de=[1,2,3,4,5,6].map(i=>({id:"d"+i,name:"Thema "+i,desc:"x",m:i===6?["dd2"]:[],at:i}));S.focus=S.focus||{};[1,2,3,4,5,6].forEach(i=>S.focus["sch_d"+i]=true);S.focus.dd2=true;save();openTopics("de")});
await p.waitForSelector("#schIn");await p.fill("#schIn","Thema sieben");await p.locator("#schAdd").click();await p.waitForFunction("S.school.de[0].name==='Thema sieben'");
T("at most six topics per subject; the oldest goes, with everything it had switched on",await p.evaluate(()=>S.school.de.length===6&&!S.school.de.some(x=>x.id==="d6")&&!S.focus.sch_d6&&!S.focus.dd2&&!!S.focus.sch_d1));
T("the home button keeps the arrow on the line of the title",await p.evaluate(()=>{showView("spielen");renderHome();const b=document.querySelector("#schoolHome .schhome span");return!!b&&/\u00a0›$/.test(b.textContent)}));
T("no page errors",errs.length===0,errs.join(" | "));console.log(`\n${pass} passed, ${fail} failed`);await b.close();process.exit(fail?1:0)})();

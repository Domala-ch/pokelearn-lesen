// family profiles: own stand per person, PIN, parents see the children – on one device and across devices (GitHub store simulated)
const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch({args:["--disable-dev-shm-usage"]});let pass=0,fail=0;const T=(n,ok,x)=>{ok?pass++:fail++;console.log((ok?"PASS":"FAIL")+" "+n+(x?" – "+x:""))};
const APP=process.argv[2]||"http://localhost:8770/index.html",day=new Date().toISOString().slice(0,10);
// a stand-in for the family's private store at GitHub (one gist), shared by both «devices»
const G={id:"g1",files:{},etag:1,writes:[],hist:[]};
const mockGit=async ctx=>ctx.route("https://api.github.com/**",async r=>{const q=r.request(),u=new URL(q.url()),m=q.method(),J=(o,st=200,h={})=>r.fulfill({status:st,contentType:"application/json",headers:{etag:'"'+G.etag+'"',"access-control-allow-origin":"*","access-control-expose-headers":"etag",...h},body:JSON.stringify(o)});
 if(m==="OPTIONS")return r.fulfill({status:204,headers:{"access-control-allow-origin":"*","access-control-allow-headers":"*","access-control-allow-methods":"*"}});
 const files=()=>Object.fromEntries(Object.entries(G.files).map(([k,v])=>[k,{filename:k,content:v,truncated:false}]));
 if(u.pathname==="/user")return J({login:"familie"});if(u.pathname==="/gists"&&m==="GET")return J(Object.keys(G.files).length?[{id:G.id,files:files()}]:[]);
 if(u.pathname==="/gists"&&m==="POST"){const d=JSON.parse(q.postData());for(const k in d.files)G.files[k]=d.files[k].content;G.etag++;return J({id:G.id,files:files()},201)}
 if(u.pathname==="/gists/"+G.id+"/commits")return J(G.hist.map(h=>({version:h.version})));const hv=G.hist.find(h=>u.pathname==="/gists/"+G.id+"/"+h.version);if(hv)return J({id:G.id,files:Object.fromEntries(Object.entries(hv.files).map(([k,v])=>[k,{filename:k,content:v,truncated:false}]))});
 if(u.pathname==="/gists/"+G.id&&m==="GET"){if(q.headers()["if-none-match"]==='"'+G.etag+'"')return r.fulfill({status:304,headers:{"access-control-allow-origin":"*"}});return J({id:G.id,files:files()})}
 if(u.pathname==="/gists/"+G.id&&m==="PATCH"){const d=JSON.parse(q.postData());for(const k in d.files){if(d.files[k]===null)delete G.files[k];else{G.files[k]=d.files[k].content;G.writes.push(k)}}G.etag++;return J({id:G.id,files:files()})}
 return r.fulfill({status:404,body:"{}"})});
const device=async(init)=>{const ctx=await b.newContext({viewport:{width:390,height:844}});await mockGit(ctx);await ctx.addInitScript(init||(()=>{}));const p=await ctx.newPage();p.on("pageerror",e=>{console.log("PAGEERR",e.message);fail++});p.on("dialog",d=>d.accept());
 await p.route("**/ohr/**",r=>r.abort());await p.route("**/voice/**",r=>r.abort());p.open=async()=>{await p.goto(APP);await p.waitForFunction("typeof stateReady!=='undefined'&&stateReady")};
 p.re=async fn=>{await Promise.all([p.waitForNavigation({waitUntil:"load"}),fn()]);await p.waitForFunction("typeof stateReady!=='undefined'&&stateReady")};p.st=()=>p.evaluate(()=>({name:S.name,coins:S.coins,cur:(FAM.cur()||{}).name||null,n:FAM.list().length,key:KEY,tutor:((S.tutor||{}).profiles||[]).map(x=>x.name+":"+(x.kid?"k":"a")+":"+(x.lessons||0)).join(",")}));return p};
const pinPad=async(p,code)=>{await p.waitForSelector("#pad");for(const k of code.split(""))await p.locator(`#pad [data-k="${k}"]`).click()};
const nico=day=>{if(localStorage.getItem("pl-family")||localStorage.getItem("lernquest.v1"))return;localStorage.setItem("lernquest.v1",JSON.stringify({name:"Nico",grade:6,gradeSet:true,region:"ost",wishes:[],progress:{},cards:{},history:{[day]:{c:7,w:1}},coins:500,pin:"1234",deck:[],correctTotal:70,wrongTotal:30,streak:3,lastDay:day,updatedAt:1000,
  tutor:{v:1,cur:null,profiles:[{id:"a",name:"Nico",kid:true,setup:true,from:"de",to:"fr",level:"A1",lessons:4},{id:"b",name:"Mama",kid:true,setup:true,from:"de",to:"pt",level:"A2",lessons:2}]}}))};
// ===== one device =====
let p=await device(`(${nico.toString()})("${day}")`);await p.open();let s=await p.st();
T("the data that was there becomes the first profile",s.cur==="Nico"&&s.coins===500&&s.key==="lernquest.v1",JSON.stringify(s));
const first=await p.locator("#famOv").innerText().catch(()=>"");T("after the update the device asks once who is using it, and offers the name from the language course",/Wer bist du/.test(first)&&first.includes("bisher")&&first.includes("Nico")&&await p.locator('.famrow[data-cand]',{hasText:"Mama"}).count()===1,first.replace(/\n+/g," | ").slice(0,160));
await p.locator(".famrow[data-id]",{hasText:"Nico"}).click();T("tapping the own profile closes the question",await p.locator("#famOv").count()===0);await p.open();T("it does not ask again on the next open",await p.locator("#famOv").count()===0&&(await p.st()).cur==="Nico");
T("profile button in the header",(await p.locator("#famBtn").innerText())==="N");
await p.locator("#famBtn").click();await p.locator('.famrow[data-cand]',{hasText:"Mama"}).click();T("the form comes with the name filled in",(await p.inputValue("#famName"))==="Mama");await p.locator('[data-r="eltern"]').click();await p.fill("#famP","4321");await p.fill("#famEP","0000");await p.locator("#famMake").click();
T("a parent profile needs the parents' PIN",await p.locator("#famErr").isVisible()&&(await p.locator("#famErr").innerText()).includes("Eltern-PIN"));
await p.fill("#famEP","1234");await p.re(()=>p.locator("#famMake").click());s=await p.st();
T("new profile starts with its own empty stand",s.cur==="Mama"&&s.name==="Mama"&&s.coins===0&&s.key!=="lernquest.v1",JSON.stringify(s));
T("her language course moved to her profile as an adult course",s.tutor==="Mama:a:2",s.tutor);
T("the child's stand is untouched",await p.evaluate(()=>{const o=JSON.parse(localStorage.getItem("lernquest.v1"));return o.coins===500&&o.tutor.profiles.length===1&&o.tutor.profiles[0].name==="Nico"}));
// real use: stay in the profile for a while and save (the app also keeps a local copy a moment after every save)
await p.evaluate(async()=>{S.coins=7;save();await new Promise(r=>setTimeout(r,1700))});await p.open();s=await p.st();T("after reopening, the profile still shows its own stand",s.name==="Mama"&&s.coins===7,JSON.stringify(s));
await p.locator('nav [data-view="eltern"]').click();await pinPad(p,"1234");await p.waitForSelector("[data-famview]");const card=await p.locator("#elternView").innerText();
T("parents see the child's progress in the Eltern area",/Familie/i.test(card)&&card.includes("Nico")&&card.includes("Fr. 5.00")&&card.includes("heute 7 richtig")&&card.includes("Französisch A1"),card.split("\n").filter(x=>/Nico|Erspartes|Sprachkurs/.test(x)).join(" | ").slice(0,200));
await p.re(()=>p.locator("[data-famview]").first().click());s=await p.st();
T("«Ansehen» opens the child's Eltern area without another PIN",s.cur==="Nico"&&s.coins===500&&await p.locator(".fambar").isVisible()&&(await p.locator("#elternView").innerText()).includes("Nico im Überblick"));
// a purchase undone from the parent's view: the child's money, not the parent's
await p.evaluate(()=>{S.done=[{title:"Testbox",cost:9950,chf:99.5,url:"",date:"6.12.2026"}];save();showView("wunsch")});await p.locator("[data-undo]").click();await pinPad(p,"1234");await p.locator("#undoYes").click();await p.waitForFunction(()=>S.done.length===0);
T("a purchase undone in the parent's view goes back to the child",(await p.st()).coins===10450&&(await p.st()).cur==="Nico");await p.evaluate(async()=>{S.coins=500;S.wishes=[];S.goal=null;save();await new Promise(r=>setTimeout(r,1700))});
await p.re(()=>p.locator("#famBack").click());s=await p.st();T("back to the parent's own profile",s.cur==="Mama"&&await p.locator(".fambar").count()===0);
await p.locator("#famBtn").click();await p.re(()=>p.locator(".famrow[data-id]",{hasText:"Nico"}).click());await p.evaluate(()=>new Promise(r=>setTimeout(r,1700)));await p.open();s=await p.st();T("switching to a profile without PIN shows that profile's own stand, also after a while",s.cur==="Nico"&&s.name==="Nico"&&s.coins===500,JSON.stringify(s));
await p.locator("#famBtn").click();await p.locator(".famrow[data-id]",{hasText:"Mama"}).click();await p.fill("#famPin","1111");await p.locator("#famOk").click();
T("a wrong profile PIN is refused",await p.locator("#famErr").isVisible()&&(await p.st()).cur==="Nico");
await p.fill("#famPin","4321");await p.re(()=>p.locator("#famOk").click());s=await p.st();T("the right PIN opens the profile with its own stand",s.cur==="Mama"&&s.name==="Mama"&&s.coins===7,JSON.stringify(s));
// ===== two devices with the family's store =====
G.files={};G.writes=[];
const d1=await device(`(${nico.toString()})("${day}");localStorage.setItem("pl-family-asked","1");localStorage.setItem("pl-sync",JSON.stringify({token:"t",gist:"g1",user:"familie"}))`);G.files["pokelearn-state.json"]=JSON.stringify({name:"Nico",coins:500,pin:"1234",history:{[day]:{c:7,w:1}},correctTotal:70,wrongTotal:30,streak:3,lastDay:day,updatedAt:1000,wishes:[],progress:{},cards:{},deck:[]});
await d1.open();await d1.locator("#famBtn").click();await d1.locator("#famNew").click();await d1.fill("#famName","Papa");await d1.locator('[data-r="eltern"]').click();await d1.fill("#famEP","1234");await d1.re(()=>d1.locator("#famMake").click());
await d1.evaluate(async()=>{S.coins=42;save();await SYNC.push();await new Promise(r=>setTimeout(r,300));await SYNC.push()});
const fam=JSON.parse(G.files["pokelearn-family.json"]||"{}"),papa=(fam.profiles||[]).find(x=>x.name==="Papa");
T("the store holds the family list and one file per profile",!!papa&&(fam.profiles||[]).length===2&&!!G.files["pokelearn-state-"+(papa||{}).id+".json"]&&JSON.parse(G.files["pokelearn-state.json"]).coins===500,Object.keys(G.files).join(", "));
// a second device that only knows the family's store (as after the set-up link)
const d2=await device(`if(!localStorage.getItem("pl-sync"))localStorage.setItem("pl-sync",JSON.stringify({token:"t",gist:"g1",user:"familie"}))`);await d2.open();
await d2.waitForFunction("document.querySelectorAll('#famOv .famrow[data-id]').length===2",null,{timeout:15000}).then(()=>T("a new device asks «Wer bist du?» and lists the family's profiles",true),()=>T("a new device asks «Wer bist du?» and lists the family's profiles",false));
await d2.re(()=>d2.locator(".famrow[data-id]",{hasText:"Papa"}).click());await d2.waitForFunction("S.coins===42",null,{timeout:15000}).then(()=>T("the chosen profile's stand arrives on the new device",true),()=>T("the chosen profile's stand arrives on the new device",false));
await d2.locator('nav [data-view="eltern"]').click();await pinPad(d2,"1234");await d2.waitForSelector("[data-famview]");const c2=await d2.locator("#elternView").innerText();
T("the parent sees the child's progress from the other device",c2.includes("Nico")&&c2.includes("Fr. 5.00")&&c2.includes("heute 7 richtig"));
G.writes=[];await d2.re(()=>d2.locator("[data-famview]").first().click());await d2.waitForFunction("S.coins===500",null,{timeout:15000}).then(()=>T("«Ansehen» loads the child's full stand",true),()=>T("«Ansehen» loads the child's full stand",false));
await d2.evaluate(async()=>{await SYNC.push();await new Promise(r=>setTimeout(r,300))});
T("looking at a child never overwrites the child's stand",JSON.parse(G.files["pokelearn-state.json"]).coins===500&&JSON.parse(G.files["pokelearn-state.json"]).name==="Nico",G.writes.join(","));
// ===== repair: a device on which the earlier fault copied the child's stand into the parent's new profile =====
G.files={};G.hist=[{version:"v2",files:{"pokelearn-state.json":JSON.stringify({name:"Nico",coins:500,tutor:{profiles:[{id:"a",name:"Nico",kid:true,setup:true}]}})}},{version:"v1",files:{"pokelearn-state.json":JSON.stringify({name:"Nico",coins:480,tutor:{profiles:[{id:"a",name:"Nico",kid:true,setup:true},{id:"b",name:"Mama",kid:false,setup:true,from:"de",to:"pt",level:"A2",lessons:2}]}})}}];
const d3=await device(`const st=${JSON.stringify({name:"Nico",grade:6,gradeSet:true,region:"ost",wishes:[],progress:{},cards:{},history:{},coins:500,pin:"1234",deck:[],updatedAt:2000,tutor:{v:1,cur:null,profiles:[{id:"a",name:"Nico",kid:true,setup:true}]}})};if(!localStorage.getItem("pl-family")){localStorage.setItem("lernquest.v1",JSON.stringify(st));localStorage.setItem("lernquest.v1.m1",JSON.stringify(Object.assign({},st,{updatedAt:3000})));localStorage.setItem("pl-family-asked","1");localStorage.setItem("pl-sync",JSON.stringify({token:"t",gist:"g1",user:"familie"}));
 localStorage.setItem("pl-family",JSON.stringify({v:1,cur:"m1",ask:false,profiles:[{id:"p1",first:true,name:"Nico",role:"kind",pin:"",at:1},{id:"m1",name:"Mama",role:"eltern",pin:"",at:2}]}))}`);
G.files["pokelearn-state.json"]=G.hist[0].files["pokelearn-state.json"];G.files["pokelearn-state-m1.json"]=JSON.stringify({name:"Nico",coins:500,updatedAt:3000});await d3.open();s=await d3.st();
T("repair: the parent's profile shows its own empty stand again, not the child's",s.cur==="Mama"&&s.name==="Mama"&&s.coins===0,JSON.stringify(s));
T("repair: the child's stand on the device is untouched",await d3.evaluate(()=>JSON.parse(localStorage.getItem("lernquest.v1")).coins===500));
await d3.waitForFunction("((S.tutor||{}).profiles||[]).length===1",null,{timeout:12000}).then(async()=>T("repair: the parent's language course comes back from the store's history",(await d3.st()).tutor==="Mama:a:2"),()=>T("repair: the parent's language course comes back from the store's history",false));
await d3.evaluate(async()=>{save();await SYNC.push();await new Promise(r=>setTimeout(r,400))});const mf=JSON.parse(G.files["pokelearn-state-m1.json"]);
T("repair: the store gets the parent's own stand, and the child's file stays the child's",mf.name==="Mama"&&mf.pid==="m1"&&JSON.parse(G.files["pokelearn-state.json"]).name==="Nico",mf.name+"/"+mf.pid);
// ===== the parents' PIN belongs to the family, not to one profile =====
G.files={};G.hist=[];G.writes=[];
const fam4=`const st=${JSON.stringify({name:"Nico",grade:6,gradeSet:true,region:"ost",wishes:[],progress:{},cards:{},history:{},coins:500,pin:"4821",deck:[],updatedAt:2000})};if(!localStorage.getItem("pl-family")){localStorage.setItem("lernquest.v1",JSON.stringify(st));localStorage.setItem("pl-family-asked","1");localStorage.setItem("pl-sync",JSON.stringify({token:"t",gist:"g1",user:"familie"}))}`;
const d4=await device(fam4);G.files["pokelearn-state.json"]=JSON.stringify({name:"Nico",coins:500,pin:"4821",updatedAt:2000,wishes:[],progress:{},cards:{},deck:[],history:{}});await d4.open();
await d4.locator("#famBtn").click();await d4.locator("#famNew").click();await d4.fill("#famName","Lia");await d4.re(()=>d4.locator("#famMake").click());
await d4.waitForSelector("#gradeSheet",{timeout:5000}).then(()=>T("a new child is asked for the school class",true),()=>T("a new child is asked for the school class",false));await d4.locator("#gOk").click();
await d4.locator('nav [data-view="eltern"]').click();await pinPad(d4,"1234");await d4.waitForTimeout(500);
T("a new child's profile does not open the parents' area with 1234",await d4.locator("[data-famview]").count()===0&&await d4.locator("#pad").isVisible());
await pinPad(d4,"4821");await d4.waitForSelector("[data-famview]",{timeout:5000}).then(()=>T("the family's PIN opens it",true),()=>T("the family's PIN opens it",false));
await d4.locator("#famBtn").click();await d4.locator("#famNew").click();await d4.fill("#famName","Papa");await d4.locator('[data-r="eltern"]').click();await d4.fill("#famEP","1234");await d4.locator("#famMake").click();
T("a parent profile cannot be made with 1234 from a child's new profile",await d4.locator("#famErr").isVisible());
await d4.fill("#famEP","4821");await d4.re(()=>d4.locator("#famMake").click());await d4.waitForTimeout(1300);
T("a parent's own profile is not asked for a school class",(await d4.st()).cur==="Papa"&&await d4.locator("#gradeSheet").count()===0);
await d4.locator('nav [data-view="eltern"]').click();await pinPad(d4,"4821");await d4.locator("summary",{hasText:"Name, Sprache, Tagesziel und PIN"}).click();await d4.waitForSelector("#sPin");const lab=await d4.evaluate(()=>document.getElementById("sPin").closest("label").innerText);
T("the settings say that the PIN is the family's",/Eltern-PIN/.test(lab)&&/ganze Familie/.test(lab),lab.replace(/\n/g," "));
await d4.fill("#sPin","9753");await d4.locator("#sSave").click();await d4.evaluate(async()=>{await SYNC.push();await new Promise(r=>setTimeout(r,300))});
T("the PIN travels with the family list",JSON.parse(G.files["pokelearn-family.json"]||"{}").epin==="9753",(G.files["pokelearn-family.json"]||"").slice(0,80));
await d4.locator("#famBtn").click();await d4.re(()=>d4.locator(".famrow[data-id]",{hasText:"Nico"}).click());await d4.locator('nav [data-view="eltern"]').click();await pinPad(d4,"4821");await d4.waitForTimeout(500);const old=await d4.locator("[data-famview]").count();await pinPad(d4,"9753");
await d4.waitForSelector("[data-famview]",{timeout:5000}).then(()=>T("a new PIN set in one profile is the PIN in every profile",old===0),()=>T("a new PIN set in one profile is the PIN in every profile",false));
const d5=await device(`if(!localStorage.getItem("pl-sync"))localStorage.setItem("pl-sync",JSON.stringify({token:"t",gist:"g1",user:"familie"}))`);await d5.open();
await d5.waitForFunction("FAM.epin()==='9753'",null,{timeout:15000}).then(()=>T("another device gets the family's PIN with the family list",true),()=>T("another device gets the family's PIN with the family list",false));
console.log(`\n${pass} passed, ${fail} failed`);await b.close();process.exit(fail?1:0)})();

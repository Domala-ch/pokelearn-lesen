// family profiles: own stand per person, PIN, parents see the children – on one device and across devices (GitHub store simulated)
const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch({args:["--disable-dev-shm-usage"]});let pass=0,fail=0;const T=(n,ok,x)=>{ok?pass++:fail++;console.log((ok?"PASS":"FAIL")+" "+n+(x?" – "+x:""))};
const APP=process.argv[2]||"http://localhost:8770/index.html",day=new Date().toISOString().slice(0,10);
// a stand-in for the family's private store at GitHub (one gist), shared by both «devices»
const G={id:"g1",files:{},etag:1,writes:[]};
const mockGit=async ctx=>ctx.route("https://api.github.com/**",async r=>{const q=r.request(),u=new URL(q.url()),m=q.method(),J=(o,st=200,h={})=>r.fulfill({status:st,contentType:"application/json",headers:{etag:'"'+G.etag+'"',"access-control-allow-origin":"*","access-control-expose-headers":"etag",...h},body:JSON.stringify(o)});
 if(m==="OPTIONS")return r.fulfill({status:204,headers:{"access-control-allow-origin":"*","access-control-allow-headers":"*","access-control-allow-methods":"*"}});
 const files=()=>Object.fromEntries(Object.entries(G.files).map(([k,v])=>[k,{filename:k,content:v,truncated:false}]));
 if(u.pathname==="/user")return J({login:"familie"});if(u.pathname==="/gists"&&m==="GET")return J(Object.keys(G.files).length?[{id:G.id,files:files()}]:[]);
 if(u.pathname==="/gists"&&m==="POST"){const d=JSON.parse(q.postData());for(const k in d.files)G.files[k]=d.files[k].content;G.etag++;return J({id:G.id,files:files()},201)}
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
await p.locator('nav [data-view="eltern"]').click();await pinPad(p,"1234");await p.waitForSelector("[data-famview]");const card=await p.locator("#elternView").innerText();
T("parents see the child's progress in the Eltern area",/Familie/i.test(card)&&card.includes("Nico")&&card.includes("Fr. 5.00")&&card.includes("heute 7 richtig")&&card.includes("Französisch A1"),card.split("\n").filter(x=>/Nico|Erspartes|Sprachkurs/.test(x)).join(" | ").slice(0,200));
await p.re(()=>p.locator("[data-famview]").first().click());s=await p.st();
T("«Ansehen» opens the child's Eltern area without another PIN",s.cur==="Nico"&&s.coins===500&&await p.locator(".fambar").isVisible()&&(await p.locator("#elternView").innerText()).includes("Nico im Überblick"));
await p.re(()=>p.locator("#famBack").click());s=await p.st();T("back to the parent's own profile",s.cur==="Mama"&&await p.locator(".fambar").count()===0);
await p.locator("#famBtn").click();await p.re(()=>p.locator(".famrow[data-id]",{hasText:"Nico"}).click());s=await p.st();T("switching to a profile without PIN",s.cur==="Nico"&&s.coins===500);
await p.locator("#famBtn").click();await p.locator(".famrow[data-id]",{hasText:"Mama"}).click();await p.fill("#famPin","1111");await p.locator("#famOk").click();
T("a wrong profile PIN is refused",await p.locator("#famErr").isVisible()&&(await p.st()).cur==="Nico");
await p.fill("#famPin","4321");await p.re(()=>p.locator("#famOk").click());T("the right PIN opens the profile",(await p.st()).cur==="Mama");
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
console.log(`\n${pass} passed, ${fail} failed`);await b.close();process.exit(fail?1:0)})();

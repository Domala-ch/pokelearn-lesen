// the tutor asks the signed-in person what to learn – not who is learning; the courses are this person's languages
const {chromium}=require("playwright");
const URL0=process.argv[2]||"http://localhost:8770/index.html";
const course=(id,name,from,to,o)=>Object.assign({id,name,kid:false,from,to,va:"",level:"A1",lv0:false,setup:true,placed:true,why:"",interests:"",mins:15,unit:0,units:{},srs:[],errs:[],gr:[],sk:{},dial:0,rec:[],est:[],streak:0,last:"",lessons:0,next:null,slow:true,mute:true,day:{k:"",pts:0}},o||{});
const state=(name,profiles)=>({name,grade:6,gradeSet:true,region:"ost",wishes:[],progress:{},cards:{},history:{},coins:10,deck:[],pid:name==="Nico"?"p1":"m1",tutor:profiles?{v:1,cur:null,profiles}:undefined});
(async()=>{const b=await chromium.launch({args:["--disable-dev-shm-usage"]});let pass=0,fail=0;const T=(n,ok,x)=>{ok?pass++:fail++;console.log((ok?"PASS":"FAIL")+" "+n+(x?" – "+x:""))};
// who: "papa" (a parent with an own profile) or "nico" (the child, first profile); tutor: that person's courses
async function open(who,profiles){const ctx=await b.newContext({viewport:{width:393,height:852}});
 await ctx.addInitScript(([who,st])=>{if(localStorage.getItem("pl-family"))return;localStorage.setItem("pl-family-asked","1");window.__TU_FAST=true;localStorage.setItem("pl-claude-key","test");
  localStorage.setItem("pl-family",JSON.stringify({v:1,cur:who==="papa"?"m1":"p1",ask:false,profiles:[{id:"p1",first:true,name:"Nico",role:"kind",pin:"",at:1},{id:"m1",name:"Papa",role:"eltern",pin:"",at:2}]}));
  localStorage.setItem(who==="papa"?"lernquest.v1.m1":"lernquest.v1",JSON.stringify(st))},[who,state(who==="papa"?"Papa":"Nico",profiles)]);
 const p=await ctx.newPage();p.errs=[];p.on("pageerror",e=>{p.errs.push(e.message);console.log("PAGEERR",e.message)});p.on("dialog",d=>d.accept());await p.route("**/ohr/**",r=>r.abort());await p.route("**/voice/**",r=>r.abort());
 await p.goto(URL0);await p.waitForFunction("typeof stateReady!=='undefined'&&stateReady");await p.evaluate(`sample=(${require("./tutor_mock.js").toString()})();LIVE.fail("x")`);
 await p.locator("#tuHome").click();await p.waitForSelector("#tuRoot .tu-body *",{timeout:30000});await p.waitForTimeout(400);return p}
const txt=(p,s)=>p.evaluate(s=>{const e=document.querySelector(s);return e?e.innerText.replace(/\s+/g," ").trim():""},s);
const fits=p=>p.evaluate(()=>{const W=innerWidth;let w=0;document.querySelectorAll("#tuRoot *").forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.right-W>w)w=r.right-W});return w<=1&&document.documentElement.scrollWidth<=W+1});

// 1 – a parent with one course
let p=await open("papa",[course("c1","Papa","de","pt")]);
let h1=await txt(p,".tu-h1");T("the question is what to learn today",h1==="Was willst du heute lernen?",h1);
let body=await txt(p,"#tuRoot .tu-body");T("it no longer asks who is learning",!/Wer lernt/.test(body)&&!/Neues Profil/.test(body));
let tile=await txt(p,".tu-p[data-id]");T("the choice is the language, not the person",/^PT Portugiesisch/.test(tile)&&!/Papa/.test(tile),tile);
T("the course shows its level",/Niveau A1/.test(tile),tile);
T("another language can be added",(await txt(p,"#tuAdd"))==="+ Weitere Sprache lernen",await txt(p,"#tuAdd"));
await p.waitForTimeout(900);let sub=await txt(p,".tu-sub");T("Lena greets by name and asks the same question",/Hallo Papa/.test(sub)&&/Was willst du heute lernen\?/.test(sub),sub);
T("fits the screen",await fits(p));
await p.locator("#tuAdd").click();await p.waitForSelector("#tuSave");
T("a new course does not ask for the name again",await p.evaluate(()=>{const e=document.getElementById("tuName");return!!e&&e.offsetParent===null&&e.value==="Papa"}));
T("the form is headed by the question",(await txt(p,"#tuTtl"))==="Was willst du lernen?",await txt(p,"#tuTtl"));
T("a new course has no delete button",!(await p.locator("#tuDel").count()));
T("a parent's new course is not a child's course",await p.evaluate(()=>!document.getElementById("tuKid").checked));
T("the language already learned is not preselected again",await p.evaluate(()=>{const o=document.querySelector('[data-k="to"] .on');return!!o&&o.dataset.v!=="pt"}),await p.evaluate(()=>(document.querySelector('[data-k="to"] .on')||{dataset:{}}).dataset.v));
await p.locator('[data-k="to"] [data-v="fr"]').click();await p.locator('[data-k="_lv"] [data-v="0"]').click();await p.locator("#tuSave").click();await p.waitForSelector("#tuStart",{timeout:20000});
let st=await p.evaluate(()=>S.tutor.profiles.map(x=>[x.name,x.from,x.to,x.kid,x.setup]));T("the new course belongs to the same person",st.length===2&&st[1].join()==="Papa,de,fr,false,true",JSON.stringify(st));
T("the overview offers the other language",(await txt(p,"#tuSw"))==="Andere Sprache",await txt(p,"#tuSw"));
await p.locator("#tuSw").click();await p.waitForSelector(".tu-p[data-id]");let tiles=await p.evaluate(()=>[...document.querySelectorAll(".tu-p[data-id] b")].map(e=>e.innerText));
T("both languages are offered",tiles.join()==="Portugiesisch,Französisch",tiles.join());
await p.locator(".tu-p[data-id]").first().click();await p.waitForSelector("#tuStart");T("choosing a language opens its course, named by the language",(await txt(p,"#tuTtl"))==="Portugiesisch · A1",await txt(p,"#tuTtl"));
await p.locator("#tuEd").click();await p.waitForSelector("#tuSave");T("an existing course is headed 'Kurs anpassen' and can be deleted",(await txt(p,"#tuTtl"))==="Kurs anpassen"&&(await p.locator("#tuDel").count())===1,await txt(p,"#tuTtl"));
T("no page errors (parent)",p.errs.length===0,p.errs.join(" | "));await p.context().close();

// 2 – a person without any course goes straight to choosing a language
p=await open("papa",null);
T("without a course the language choice opens at once",(await p.locator("#tuSave").count())===1&&!(await p.locator(".tu-h1").count())&&(await txt(p,"#tuTtl"))==="Was willst du lernen?",await txt(p,"#tuTtl"));
T("the name comes from the profile",await p.evaluate(()=>{const e=document.getElementById("tuName");return e.offsetParent===null&&e.value==="Papa"}));
await p.locator("#tuBack").click();await p.waitForTimeout(400);T("back leaves the tutor instead of showing an empty list",await p.evaluate(()=>!document.getElementById("v-tutor").classList.contains("on")));
T("nothing was saved for a course never chosen",await p.evaluate(()=>!S.tutor||!S.tutor.profiles.some(x=>x.setup)));
await p.locator("#tuHome").click();await p.waitForSelector("#tuSave");await p.locator('[data-k="_lv"] [data-v="0"]').click();await p.locator("#tuSave").click();await p.waitForSelector("#tuStart",{timeout:20000});
st=await p.evaluate(()=>S.tutor.profiles.filter(x=>x.setup).map(x=>[x.name,x.kid]));T("the first course is saved once, for this person",st.length===1&&st[0].join()==="Papa,false",JSON.stringify(st));
T("no page errors (no course)",p.errs.length===0,p.errs.join(" | "));await p.context().close();

// 3 – the child: own course, an older course under another name stays visible and is told apart, the app's language follows the course
p=await open("nico",[course("k1","Nico","de","fr",{kid:true,lessons:3,streak:2}),course("k2","Papa","de","pt"),course("k3","Nico","pt","de",{kid:true})]);
tiles=await p.evaluate(()=>[...document.querySelectorAll(".tu-p[data-id]")].map(e=>e.innerText.replace(/\s+/g," ").trim()));
T("the child sees the same question",(await txt(p,".tu-h1"))==="Was willst du heute lernen?");
T("the own course shows lessons and days in a row",/^FR Französisch Niveau A1 · 3 Lektionen · 2 Tage in Folge/.test(tiles[0]),tiles[0]);
T("a course under another name is marked with that name",/^PT Portugiesisch Papa · /.test(tiles[1]),tiles[1]);
T("a course from Portuguese is labelled in Portuguese",/^DE Alemão Nível A1/.test(tiles[2]),tiles[2]);
await p.locator("#tuAdd").click();await p.waitForSelector("#tuSave");T("a child's new course is a child's course",await p.evaluate(()=>document.getElementById("tuKid").checked));
T("the checkbox speaks of a course, not a profile",/Kurs für ein Kind/.test(await txt(p,".tu-check")),await txt(p,".tu-check"));
T("no page errors (child)",p.errs.length===0,p.errs.join(" | "));await p.context().close();

// 4 – someone who learns from Portuguese is asked in Portuguese
p=await open("papa",[course("c1","Papa","pt","de")]);
T("the question follows the person's own language",(await txt(p,".tu-h1"))==="O que queres aprender hoje?",await txt(p,".tu-h1"));
T("so does the add button",/Aprender outra língua/.test(await txt(p,"#tuAdd")),await txt(p,"#tuAdd"));await p.context().close();

console.log(`\n${pass} passed, ${fail} failed`);await b.close();process.exit(fail?1:0)})();

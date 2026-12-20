// a new version loads by itself – once, and only when nothing is going on (see APPV and version.txt)
const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch({args:["--disable-dev-shm-usage"]});let pass=0,fail=0;const T=(n,ok,x)=>{ok?pass++:fail++;console.log((ok?"PASS":"FAIL")+" "+n+(x?" – "+x:""))};
const APP=process.argv[2]||"http://localhost:8770/index.html";
async function open(){const ctx=await b.newContext({viewport:{width:390,height:844}});await ctx.addInitScript(()=>{localStorage.setItem("pl-family-asked","1");window.__TU_FAST=true;if(localStorage.getItem("lernquest.v1"))return;localStorage.setItem("lernquest.v1",JSON.stringify({name:"Nico",grade:6,gradeSet:true,region:"ost",wishes:[],progress:{},cards:{},history:{},coins:10,deck:[]}))});
 const p=await ctx.newPage();p.ver="";p.loads=0;p.on("load",()=>p.loads++);await p.route("**/ohr/**",r=>r.abort());await p.route("**/voice/**",r=>r.abort());await p.route("**/version.txt*",r=>r.fulfill({status:200,contentType:"text/plain",body:p.ver}));
 await p.goto(APP);await p.waitForFunction("typeof stateReady!=='undefined'&&stateReady");p.ver=await p.evaluate(()=>APPV);p.back=()=>p.evaluate(()=>document.dispatchEvent(new Event("visibilitychange")));return p}
let p=await open();await p.back();await p.waitForTimeout(1200);T("the same version: nothing happens",p.loads===1);
p.ver="20990101-0000";await p.back();await p.waitForFunction(()=>true);await p.waitForTimeout(2500);T("a new version: the page loads again by itself",p.loads===2,p.loads+" loads");
await p.waitForFunction("typeof stateReady!=='undefined'&&stateReady");await p.back();await p.waitForTimeout(1500);await p.waitForTimeout(5500);T("it does this once, not in a loop",p.loads===2,p.loads+" loads");await p.context().close();
p=await open();await p.locator("#tuHome").click();await p.waitForSelector("#tuSave",{timeout:30000});p.ver="20990101-0001";await p.back();await p.waitForTimeout(2000);
T("not while someone is choosing a course in the tutor",p.loads===1&&await p.locator("#tuSave").count()===1,p.loads+" loads");
await p.evaluate(()=>showView("spielen"));await p.locator("#famBtn").click();await p.waitForSelector("#famOv");await p.back();await p.waitForTimeout(1500);T("not while the profile chooser is open",p.loads===1,p.loads+" loads");
await p.locator("#famClose").click();await p.back();await p.waitForTimeout(2500);T("as soon as nothing is going on, the new version loads",p.loads===2,p.loads+" loads");await p.context().close();
console.log(`\n${pass} passed, ${fail} failed`);await b.close();process.exit(fail?1:0)})();

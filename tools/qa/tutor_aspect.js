// the face must keep its proportions when the frame changes height (overview → lesson → keyboard)
const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch({args:["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]});
const ctx=await b.newContext({viewport:{width:393,height:852},deviceScaleFactor:2});
await ctx.addInitScript(()=>{localStorage.setItem("pl-family-asked","1");window.__TU_FAST=true;localStorage.setItem("pl-claude-key","test");if(localStorage.getItem("lernquest.v1"))return;localStorage.setItem("lernquest.v1",JSON.stringify({name:"Nico",grade:6,gradeSet:true,region:"ost",wishes:[],progress:{},cards:{},history:{},coins:10,deck:[],
 tutor:{v:1,cur:null,profiles:[{id:"k1",name:"Nico",kid:true,from:"de",to:"fr",va:"fr",level:"A1",lv0:false,setup:true,placed:true,why:"",interests:"",mins:10,unit:0,units:{},srs:[],errs:[],gr:[],sk:{},dial:0,rec:[],est:[],streak:0,last:"",lessons:0,next:null,slow:true,mute:false,day:{k:"",pts:0}}]}}))});
const p=await ctx.newPage();p.on("pageerror",e=>console.log("PAGEERR",e.message));await p.route("**/ohr/**",r=>r.abort());await p.route("**/voice/**",r=>r.abort());
await p.goto("http://localhost:8770/index.html");await p.waitForFunction("typeof stateReady!=='undefined'&&stateReady");
await p.evaluate(`sample=(${require("./tutor_mock.js").toString()})();LIVE.fail("x")`);
await p.locator("#tuHome").click();await p.waitForFunction("document.getElementById('tuStage')&&document.getElementById('tuStage').classList.contains('live')",null,{timeout:60000});
const m=()=>p.evaluate(()=>{const c=document.getElementById("tuCanvas");return{css:+(c.clientWidth/c.clientHeight).toFixed(3),buf:+(c.width/c.height).toFixed(3),h:c.clientHeight}});
let ok=true;const chk=async n=>{await p.waitForTimeout(700);const x=await m();const good=Math.abs(x.css-x.buf)<0.02;ok=ok&&good;console.log((good?"PASS":"FAIL")+" "+n+" – frame "+x.css+" picture "+x.buf+" height "+x.h)};
await chk("who");await p.locator(".tu-p[data-id]").click();await p.waitForSelector("#tuStart",{timeout:15000});await chk("overview");
await p.locator("#tuStart").click();await p.waitForSelector("#tuGo");await chk("lesson");
await p.evaluate(()=>document.getElementById("tuRoot").classList.add("typing"));await chk("keyboard open");
await p.setViewportSize({width:852,height:393});await chk("landscape");
console.log(ok?"all good":"PROBLEM");await b.close();process.exit(ok?0:1)})();
